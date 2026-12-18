// Pictures kept outside the app (AGENTS rule 16, owner 18 Dec 2026, src/utils/remoteImages.ts):
//  1. src/data/remoteImageFiles.ts: every entry is for Bölmə 5+ only, has a size budget, and the budgets stay within the owner's 300 KB limit (18 Dec 2026; was the ~185 KB plan);
//  2. a `ready` picture has its file in images-remote/shared (webp, within budget); a file there that is not `ready` is a mistake;
//  3. nothing under images-remote is require()d, and no listed picture is also bundled under assets/ (it would grow the app);
//  4. every picture id the code uses (<RemoteImage id>, useRemoteImage, remoteImageUri) is in the list;
//  5. opening a lesson downloads the unit's pictures (DesignLesson), and <RemoteImage> has the offline/damaged fallback;
//  6. REMOTE_IMAGES_BASE is https, a fixed commit in this branch's history that holds every `ready` file;
//  7. the download code itself (src/utils/remoteImages.ts, run here on a disk-backed expo-file-system): the first lesson
//     downloads every ready picture of its unit from REMOTE_IMAGES_BASE into Paths.cache/images/shared/<commit> (the same bytes; an older library is removed),
//     the next one uses the cached copies (no request), offline it never throws, stops after a few failures and leaves no
//     file or “.part”; a cut-off download leaves nothing; a damaged copy is thrown away; a picture shown while missing is
//     tried again (at most once per RETRY_MS). `--live`: the same first download from the real REMOTE_IMAGES_BASE over the
//     network (not in CI: needs internet).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(path.join(d, f.name)) : [path.join(d, f.name)]) : [];
const BUDGET_KB = 300; // owner, 18 Dec 2026 (night): 215 → 300 KB (Tessa's listening layers, the salad and the sandwich); was the ~185 KB plan (SAHIB_QERARLARI_18DEK §7) + the spare plate

// 1. The list.
const entries = {};
for (const m of read('src/data/remoteImageFiles.ts').matchAll(/^\s+([a-z0-9_]+): \{ units: \[([\d, ]+)\], w: (\d+), h: (\d+), maxKB: (\d+), ready: (true|false) \},$/gm)) {
  entries[m[1]] = { units: m[2].split(',').map(n => +n.trim()), w: +m[3], h: +m[4], maxKB: +m[5], ready: m[6] === 'true' };
}
const ids = Object.keys(entries);
const declared = (read('src/data/remoteImageFiles.ts').match(/^\s+[a-z0-9_]+: \{ units:/gm) || []).length;
assert.equal(ids.length, declared, 'src/data/remoteImageFiles.ts: bir sətir bir şəkil formatındadır (id: { units: [..], w, h, maxKB, ready })');
for (const id of ids) {
  const e = entries[id];
  assert.ok(e.units.every(u => u >= 5), `${id}: yalnız Bölmə 5+ şəkilləri tətbiqdən kənarda saxlanır (Bölmə 1–4 tətbiqin içindədir)`);
  assert.ok(e.maxKB > 0 && e.w > 0 && e.h > 0, `${id}: ölçü və KB büdcəsi lazımdır`);
}
const total = ids.reduce((s, id) => s + entries[id].maxKB, 0);
assert.ok(total <= BUDGET_KB, `Şəkil büdcəsi ${total} KB > ${BUDGET_KB} KB (sahibin təsdiqlədiyi hədd 300 KB) — artırmaq üçün sahibin razılığı lazımdır`);

// 2. Files.
const dir = path.join(ROOT, 'images-remote', 'shared');
const onDisk = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f !== '.gitkeep' && f !== 'README.md') : [];
for (const f of onDisk) assert.ok(/^[a-z0-9_]+\.webp$/.test(f) && entries[f.replace(/\.webp$/, '')], `images-remote/shared/${f}: siyahıda yoxdur (src/data/remoteImageFiles.ts-ə əlavə et)`);
for (const id of ids) {
  const file = path.join(dir, `${id}.webp`);
  const there = fs.existsSync(file);
  if (entries[id].ready) {
    assert.ok(there, `${id}: ready: true, amma images-remote/shared/${id}.webp yoxdur`);
    const buf = fs.readFileSync(file);
    assert.ok(buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP', `${id}.webp: webp deyil`);
    assert.ok(buf.length <= entries[id].maxKB * 1024, `${id}.webp: ${(buf.length / 1024).toFixed(1)} KB > büdcə ${entries[id].maxKB} KB`);
  } else {
    assert.ok(!there, `${id}: fayl var, amma ready: false — hazırdırsa ready: true et və commit-i REMOTE_IMAGES_BASE-də yenilə`);
  }
}

// 3. Never inside the app.
const src = walk(path.join(ROOT, 'src')).filter(f => /\.(ts|tsx|js)$/.test(f));
for (const f of src) assert.ok(!/require\(\s*['"][^'"]*images-remote/.test(fs.readFileSync(f, 'utf8')), `${path.relative(ROOT, f)}: images-remote tətbiqə require olunmamalıdır (qayda 16)`);
for (const f of walk(path.join(ROOT, 'assets'))) {
  const base = path.basename(f).replace(/\.[a-z0-9]+$/i, '');
  assert.ok(!entries[base], `${path.relative(ROOT, f)}: “${base}” həm yüklənən siyahıda, həm tətbiqin içindədir — biri silinməlidir (tətbiq böyüməməlidir)`);
}

// 4. Every id the code uses exists.
const used = new Set();
for (const f of src) {
  const t = fs.readFileSync(f, 'utf8');
  if (/remoteImages\.ts$|RemoteImage\.tsx$|remoteImageFiles\.ts$/.test(f)) continue;
  for (const m of t.matchAll(/<RemoteImage\b[^>]*?\bid=\{?\s*['"]([A-Za-z0-9_]+)['"]/gs)) used.add([m[1], f]);
  for (const m of t.matchAll(/\b(?:useRemoteImage|remoteImageUri)\(\s*['"]([A-Za-z0-9_]+)['"]/g)) used.add([m[1], f]);
}
for (const [id, f] of used) assert.ok(entries[id], `${path.relative(ROOT, f)}: “${id}” şəkli src/data/remoteImageFiles.ts siyahısında yoxdur`);

// 5. Hook points.
assert.ok(/prefetchUnitImages\(lesson\.unit\)/.test(read('src/components/design/DesignLesson.tsx')), 'DesignLesson: dərs açılanda prefetchUnitImages(lesson.unit) çağırılmalıdır');
// React Compiler (app.json experiments.reactCompiler) memoizes a plain call by its arguments: the hook must return the
// store's snapshot itself, or a picture downloaded while its screen is open never appears (18 Dec 2026, web bundle).
{
  const lib = read('src/utils/remoteImages.ts');
  assert.ok(/const uri = useSyncExternalStore\(subscribe, get, get\);/.test(lib) && /const get = \(\) => remoteImageUri\(id\);/.test(lib),
    'useRemoteImage: ünvan useSyncExternalStore-un öz cavabı olmalıdır (React Compiler köhnə cavabı saxlayır — yüklənən şəkil görünmür)');
  assert.ok(/const at = `\$\{uri\}#\$\{useRemoteImagesVersion\(\)\}`;/.test(read('src/components/design/RemoteImage.tsx')),
    'RemoteImage: versiya render-də useRemoteImagesVersion() ilə oxunmalıdır (React Compiler köhnə versiyanı saxlayır)');
}
const comp = read('src/components/design/RemoteImage.tsx');
assert.ok(/fallback/.test(comp) && /onError/.test(comp), 'RemoteImage: şəkil yoxdur/zədəlidirsə fallback və onError olmalıdır (internetsiz tapşırıq həll olunmalıdır)');

// 6. The download address.
const cfg = read('src/config/remoteImages.ts');
const base = /REMOTE_IMAGES_BASE = '([^']+)'/.exec(cfg)?.[1];
assert.ok(base && base.startsWith('https://') && base.endsWith('/images-remote/shared'), 'REMOTE_IMAGES_BASE: https://…/images-remote/shared');
const sha = /\/([0-9a-f]{40})\//.exec(base)?.[1];
assert.ok(sha, 'REMOTE_IMAGES_BASE: budaq yox, sabit commit (40 simvol) olmalıdır');
const ready = ids.filter(id => entries[id].ready);
let note = 'hazır şəkil yoxdur';
if (ready.length) {
  let tree = null;
  try { tree = execFileSync('git', ['ls-tree', '-r', '--name-only', sha, 'images-remote/shared'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { /* not in this clone */ }
  if (tree === null) {
    assert.ok(!process.env.CI, `REMOTE_IMAGES_BASE commit-i ${sha.slice(0, 7)} tapılmadı — telefon şəkilləri yükləyə bilməyəcək`);
    console.log(`check-remote-images: commit ${sha.slice(0, 7)} bu klonda yoxdur — 6-cı yoxlama buraxıldı`);
  } else {
    const have = new Set(tree.split('\n'));
    const absent = ready.filter(id => !have.has(`images-remote/shared/${id}.webp`));
    assert.equal(absent.length, 0, `REMOTE_IMAGES_BASE commit-ində ${absent.length} fayl yoxdur (məs. ${absent[0]}) — şəkilləri commit et, sonra commit-i src/config/remoteImages.ts-də dəyiş`);
    try { execFileSync('git', ['merge-base', '--is-ancestor', sha, 'HEAD'], { cwd: ROOT, stdio: 'ignore' }); } catch (e) { assert.ok(e.status !== 1, `REMOTE_IMAGES_BASE commit-i ${sha.slice(0, 7)} bu budağın tarixçəsində yoxdur`); }
    note = `${ready.length} hazır`;
  }
}
// 7. The download code, run.
const behaviour = (() => {
  // No silent skip (AGENTS 10: green means the report): without typescript this throws “Cannot find module”, and
  // check-all lists the check under “Paket yoxdur”.
  const ts = require('typescript');
  const Module = require('node:module');
  const os = require('node:os');
  const cacheRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'remote-images-'));
  const net = { requests: [], serve: null };
  let now = 1_000_000;
  // expo-file-system (SDK 57: File / Directory / Paths) on the real disk: what the phone does, minus the phone.
  class Directory {
    constructor(...parts) { this.path = path.join(...parts.map(x => (typeof x === 'string' ? x : x.path))); }
    get uri() { return `file://${this.path}`; }
    get exists() { return fs.existsSync(this.path) && fs.statSync(this.path).isDirectory(); }
    get name() { return path.basename(this.path); }
    create() { fs.mkdirSync(this.path, { recursive: true }); }
    list() { return fs.readdirSync(this.path, { withFileTypes: true }).map(e => (e.isDirectory() ? new Directory(this.path, e.name) : new File(this.path, e.name))); }
    delete() { fs.rmSync(this.path, { recursive: true, force: true }); }
  }
  class File {
    constructor(...parts) { this.path = path.join(...parts.map(x => (typeof x === 'string' ? x : x.path))); }
    get uri() { return `file://${this.path}`; }
    get exists() { return fs.existsSync(this.path) && fs.statSync(this.path).isFile(); }
    get size() { return fs.statSync(this.path).size; }
    get name() { return path.basename(this.path); }
    delete() { fs.unlinkSync(this.path); }
    moveSync(to) { fs.renameSync(this.path, to.path); this.path = to.path; }
    static async downloadFileAsync(url, dest, opts) {
      net.requests.push(url);
      if (dest.exists && !opts?.idempotent) throw new Error('DestinationAlreadyExists');
      const r = await net.serve(url, dest);
      if (!r) throw new Error('UnableToDownload: no network');
      fs.writeFileSync(dest.path, r);
      return dest;
    }
  }
  const fakes = {
    'expo-file-system': { File, Directory, Paths: { cache: new Directory(cacheRoot) } },
    react: { useSyncExternalStore: () => 0, useEffect: () => {} },
  };
  const nativeLoad = Module._load;
  const nativeTs = require.extensions['.ts'];
  const nativeNow = Date.now;
  require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText, filename);
  Module._load = function (request, ...rest) { return fakes[request] ?? nativeLoad.call(this, request, ...rest); };
  Date.now = () => now;
  const fresh = () => {
    for (const k of Object.keys(require.cache)) if (/src[\\/](utils[\\/]remoteImages|config[\\/]remoteImages|data[\\/]remoteImageFiles)/.test(k)) delete require.cache[k];
    fs.rmSync(path.join(cacheRoot, 'images'), { recursive: true, force: true });
    net.requests = [];
    return require(path.join(ROOT, 'src/utils/remoteImages.ts'));
  };
  // The cache is per REMOTE_IMAGES_BASE commit (a picture redrawn under the same name is fetched again when the base moves).
  const tag = base.match(/\/([0-9a-f]{40})\//)?.[1]?.slice(0, 12);
  assert.ok(tag, 'REMOTE_IMAGES_BASE: commit oxunmadı (keş commit-ə görə saxlanır)');
  const libRoot = path.join(cacheRoot, 'images', 'shared'), shared = path.join(libRoot, tag);
  const leftovers = () => (fs.existsSync(shared) ? fs.readdirSync(shared) : []);
  const unit = 6;
  const want = ready.filter(id => entries[id].units.includes(unit));
  const local = url => { const id = url.slice(base.length + 1).replace(/\.webp$/, ''); return url === `${base}/${id}.webp` && entries[id]?.ready ? fs.readFileSync(path.join(dir, `${id}.webp`)) : null; };
  const live = process.argv.includes('--live');
  const real = url => { try { return execFileSync('curl', ['-sfL', '--max-time', '20', url], { maxBuffer: 1 << 22 }); } catch { return null; } };
  const run = async () => {
    // 7a. First lesson of the unit: every ready picture, from REMOTE_IMAGES_BASE, into the cache, the same bytes.
    let R = fresh(); net.serve = async url => (live ? real(url) : local(url));
    for (const id of want) assert.equal(R.remoteImageUri(id), undefined, `${id}: yüklənməmiş şəkil göstərilməməlidir`);
    await R.prefetchUnitImages(unit);
    assert.deepEqual([...net.requests].sort(), want.map(id => `${base}/${id}.webp`).sort(), 'ilk açılış: bölmənin hər hazır şəkli REMOTE_IMAGES_BASE-dən bir dəfə yüklənməlidir');
    for (const id of want) {
      assert.ok(R.remoteImageUri(id)?.endsWith(`/images/shared/${tag}/${id}.webp`), `${id}: yükləndikdən sonra keşdəki fayl (bu commit-in qovluğu) göstərilməlidir`);
      assert.ok(fs.readFileSync(path.join(shared, `${id}.webp`)).equals(fs.readFileSync(path.join(dir, `${id}.webp`))), `${id}: keşdəki fayl images-remote/shared-dəkinin eynisi olmalıdır${live ? ' (canlı yükləmə)' : ''}`);
    }
    assert.ok(!leftovers().some(f => f.endsWith('.part')), 'yükləmədən sonra .part qalmamalıdır');
    assert.ok(!Object.keys(entries).filter(id => !entries[id].ready).some(id => net.requests.some(u => u.endsWith(`/${id}.webp`))), 'ready: false şəkil yüklənməməlidir');
    // 7a'. A phone that kept an older library (the first unversioned cache, another commit's folder): the old bytes are
    // never shown — removed, and the pictures come again from REMOTE_IMAGES_BASE.
    {
      const old = fresh();
      fs.mkdirSync(path.join(libRoot, 'aaaaaaaaaaaa'), { recursive: true });
      fs.writeFileSync(path.join(libRoot, 'aaaaaaaaaaaa', `${want[0]}.webp`), 'old');
      fs.writeFileSync(path.join(libRoot, `${want[0]}.webp`), 'old');
      assert.equal(old.remoteImageUri(want[0]), undefined, 'köhnə kitabxananın faylı göstərilməməlidir');
      await old.prefetchUnitImages(unit);
      assert.deepEqual(fs.readdirSync(libRoot), [tag], 'köhnə commit-in qovluğu və köhnə fayllar keşdən silinməlidir');
      assert.ok(fs.readFileSync(path.join(shared, `${want[0]}.webp`)).equals(fs.readFileSync(path.join(dir, `${want[0]}.webp`))), 'yeni baytlar yüklənməlidir');
      R = old;
    }
    // 7b. Next lesson: the cached copies, no request.
    net.requests = []; net.serve = async () => { throw new Error('the network must not be asked'); };
    await R.prefetchUnitImages(unit);
    assert.equal(net.requests.length, 0, 'keşdə olan şəkil yenidən yüklənməməlidir');
    for (const id of want) assert.ok(R.remoteImageUri(id), `${id}: keşdən göstərilməlidir`);
    // 7c. A damaged copy is thrown away (and downloaded again next time).
    const v0 = R.remoteImagesVersion(); R.discardRemoteImage(want[0]);
    assert.equal(R.remoteImageUri(want[0]), undefined, 'zədəli şəkil atılmalıdır'); assert.ok(R.remoteImagesVersion() > v0, 'atılanda ekran yenilənməlidir');
    // 7d. Offline: no throw, a few tries at most, nothing on disk, nothing shown.
    R = fresh(); net.serve = async () => null;
    await R.prefetchUnitImages(unit);
    assert.ok(net.requests.length >= 1 && net.requests.length <= Math.max(3, Math.min(want.length, 4) + 2), `internetsiz: bir neçə cəhddən sonra dayanmalıdır (${net.requests.length} sorğu)`);
    assert.deepEqual(leftovers().filter(f => f !== '.'), [], 'internetsiz: keşdə fayl və ya .part qalmamalıdır');
    for (const id of want) assert.equal(R.remoteImageUri(id), undefined, `${id}: internetsiz göstərilməməlidir (ekran şəkilsiz işləyir)`);
    // 7e. A cut-off download (the connection drops mid-file): nothing kept.
    R = fresh(); net.serve = async (_url, dest) => { fs.writeFileSync(dest.path, Buffer.from('RIFF')); throw new Error('connection reset'); };
    await R.prefetchUnitImages(unit);
    assert.deepEqual(leftovers(), [], 'yarımçıq yükləmədən fayl qalmamalıdır');
    // 7f. Shown while missing: tried at once, then not again before RETRY_MS, then again (the network is back).
    // While the try runs the picture counts as coming (S2 waits for Tessa's set to appear in one step); a failed try ends
    // it at once (offline: the screen never waits for what is not coming).
    R = fresh(); net.serve = async () => null;
    R.ensureRemoteImage(want[0]);
    assert.equal(R.remoteImageComing(want[0]), true, 'yüklənən şəkil “gəlir” sayılmalıdır (S2 Tessanı bir addımda göstərir)');
    await new Promise(r => setImmediate(r)); for (let i = 0; i < 3; i++) await new Promise(r => setImmediate(r));
    assert.equal(R.remoteImageComing(want[0]), false, 'alınmayan yükləmədən sonra şəkil “gəlir” sayılmamalıdır (internetsiz gözləmə yoxdur)');
    assert.equal(net.requests.length, 1, 'göstərilən, amma olmayan şəkil dərhal yenidən yoxlanmalıdır');
    R.ensureRemoteImage(want[0]); await new Promise(r => setImmediate(r));
    assert.equal(net.requests.length, 1, `RETRY_MS (${R.RETRY_MS} ms) bitməmiş yenidən sorğu olmamalıdır`);
    now += R.RETRY_MS; net.serve = async url => local(url);
    R.ensureRemoteImage(want[0]); for (let i = 0; i < 5; i++) await new Promise(r => setImmediate(r));
    assert.ok(R.remoteImageUri(want[0]), 'internet qayıdanda göstərilən şəkil yüklənməlidir');
    // Any picture still waiting (the first `ready: false` one, not a fixed name that may become ready later).
    const waiting = ids.find(id => !entries[id].ready);
    if (waiting) {
      R.ensureRemoteImage(waiting);
      assert.ok(!net.requests.some(u => u.endsWith(`/${waiting}.webp`)), `ready: false şəkil (${waiting}) heç vaxt soruşulmur`);
    }
  };
  return run().then(() => `yükləmə/keş/internetsiz işləyir (${want.length} şəkil${live ? ', canlı: REMOTE_IMAGES_BASE-dən, baytlar eynidir' : ''})`)
    .finally(() => { Module._load = nativeLoad; require.extensions['.ts'] = nativeTs; Date.now = nativeNow; fs.rmSync(cacheRoot, { recursive: true, force: true }); });
})();

Promise.resolve(behaviour).then(b => {
  console.log(`PASS: yüklənən şəkillər — ${ids.length} planda (${total} KB büdcə), ${note}; ${b}; gözlənilir: ${ids.filter(i => !entries[i].ready).join(', ') || 'yoxdur'}`);
}).catch(error => { console.error(error); process.exitCode = 1; });
