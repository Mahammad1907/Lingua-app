// Pictures kept outside the app (AGENTS rule 16, owner 18 Dec 2026, src/utils/remoteImages.ts):
//  1. src/data/remoteImageFiles.ts: every entry is for Bölmə 5+ only, has a size budget, and the budgets stay within the approved ~185 KB plan;
//  2. a `ready` picture has its file in images-remote/shared (webp, within budget); a file there that is not `ready` is a mistake;
//  3. nothing under images-remote is require()d, and no listed picture is also bundled under assets/ (it would grow the app);
//  4. every picture id the code uses (<RemoteImage id>, useRemoteImage, remoteImageUri) is in the list;
//  5. opening a lesson downloads the unit's pictures (DesignLesson), and <RemoteImage> has the offline/damaged fallback;
//  6. REMOTE_IMAGES_BASE is https, a fixed commit in this branch's history that holds every `ready` file.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(path.join(d, f.name)) : [path.join(d, f.name)]) : [];
const BUDGET_KB = 185 + 30; // approved plan ~185 KB (SAHIB_QERARLARI_18DEK §7) + the optional spare plate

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
assert.ok(total <= BUDGET_KB, `Şəkil büdcəsi ${total} KB > ${BUDGET_KB} KB (sahibin təsdiqlədiyi plan ~185 KB) — artırmaq üçün sahibin razılığı lazımdır`);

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
console.log(`PASS: yüklənən şəkillər — ${ids.length} planda (${total} KB büdcə), ${note}; gözlənilir: ${ids.filter(i => !entries[i].ready).join(', ') || 'yoxdur'}`);
