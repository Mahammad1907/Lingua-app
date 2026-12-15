// Recordings kept outside the app (AGENTS rule 16, src/utils/remoteAudio.ts, 12 Dec 2026):
//  1. audio/audio_manifest.json, src/data/audioFiles.ts and src/data/remoteAudioFiles.ts are up to date;
//  2. Bölmə 1–4: every line has a file inside the app (assets/audio);
//  3. every voiced remote unit (audio-remote/<lang>/unitN) has a file for each of its lines; a unit not voiced yet is only listed;
//  4. nothing under audio-remote is require()d into the app (it would grow the app);
//  5. REMOTE_AUDIO_BASE points at a commit of this repository, in this branch's history, that holds every remote file the app lists.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
execFileSync('node', [path.join(__dirname, 'build-audio-manifest.cjs'), '--check'], { stdio: 'pipe' });

const entries = JSON.parse(fs.readFileSync(path.join(ROOT, 'audio', 'audio_manifest.json'), 'utf8')).entries;
const bundled = id => fs.existsSync(path.join(ROOT, 'assets', 'audio', `${id}.m4a`));
const config = fs.readFileSync(path.join(ROOT, 'src', 'config', 'remoteAudio.ts'), 'utf8');
const lang = /REMOTE_AUDIO_LANG = '([a-z]+)'/.exec(config)?.[1];
assert.ok(lang, 'src/config/remoteAudio.ts: REMOTE_AUDIO_LANG (məs. \'en\') yoxdur');
const remoteDir = path.join(ROOT, 'audio-remote', lang);
const stray = (fs.existsSync(path.join(ROOT, 'audio-remote')) ? fs.readdirSync(path.join(ROOT, 'audio-remote')) : []).filter(d => /^unit\d+$/.test(d));
assert.equal(stray.length, 0, `audio-remote/${stray[0]}: səslər dil qovluğunda olmalıdır (audio-remote/${lang}/…)`);
const voicedUnits = fs.existsSync(remoteDir) ? fs.readdirSync(remoteDir).filter(d => /^unit\d+$/.test(d)).map(d => +d.slice(4)) : [];
const remote = id => voicedUnits.some(u => fs.existsSync(path.join(remoteDir, `unit${u}`, `${id}.m4a`)));
const unitsOf = e => [...new Set(e.sources.map(s => +(/^a1_en_b(\d+)_/.exec(s)?.[1] ?? 0)).filter(Boolean))];

const missing = {};
for (const e of entries) {
  if (bundled(e.id) || remote(e.id)) continue;
  for (const u of unitsOf(e)) (missing[u] ??= []).push(e.text);
}
for (const u of Object.keys(missing).map(Number)) {
  assert.ok(u >= 5, `Bölmə ${u}: ${missing[u].length} sətrin səsi tətbiqdə yoxdur (məs. “${missing[u][0]}”)`);
  assert.ok(!voicedUnits.includes(u), `Bölmə ${u} səsləndirilib, amma ${missing[u].length} sətrin faylı yoxdur (məs. “${missing[u][0]}”) — audio-remote/${lang}/unit${u}`);
}

// 4. No require() of audio-remote anywhere in the app's code.
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(path.join(d, f.name)) : [path.join(d, f.name)]);
for (const f of walk(path.join(ROOT, 'src')).filter(f => /\.(ts|tsx|js)$/.test(f))) {
  assert.ok(!/require\(\s*['"][^'"]*audio-remote/.test(fs.readFileSync(f, 'utf8')), `${path.relative(ROOT, f)}: audio-remote tətbiqə require olunmamalıdır (qayda 16)`);
}

// 5. The download address: https, a fixed commit, and that commit holds every listed file.
const base = /REMOTE_AUDIO_BASE = `([^`]+)`/.exec(config)?.[1];
assert.ok(base && base.startsWith('https://') && base.endsWith('/audio-remote/${REMOTE_AUDIO_LANG}'), 'REMOTE_AUDIO_BASE: https://…/audio-remote/${REMOTE_AUDIO_LANG}');
const sha = /\/([0-9a-f]{40})\//.exec(base)?.[1];
assert.ok(sha, 'REMOTE_AUDIO_BASE: budaq yox, sabit commit (40 simvol) olmalıdır');
const listed = [...fs.readFileSync(path.join(ROOT, 'src', 'data', 'remoteAudioFiles.ts'), 'utf8').matchAll(/'(unit\d+\/[a-zA-Z]+_[0-9a-f]+)'/g)].map(m => m[1]);
const lsTree = () => { try { return execFileSync('git', ['ls-tree', '-r', '--name-only', sha, `audio-remote/${lang}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };
let tree = lsTree();
if (tree === null && process.env.CI) {
  // A shallow clone (GitHub Actions) lacks the commit: fetch only its trees, no audio files.
  try { execFileSync('git', ['fetch', '--quiet', '--depth=1', '--filter=blob:none', 'origin', sha], { cwd: ROOT, stdio: 'ignore', timeout: 120000 }); } catch { /* checked below */ }
  tree = lsTree();
}
if (tree === null) {
  assert.ok(!process.env.CI, `REMOTE_AUDIO_BASE commit-i ${sha.slice(0, 7)} GitHub-da tapılmadı — telefon faylları yükləyə bilməyəcək`);
  console.log(`check-remote-audio: commit ${sha.slice(0, 7)} bu klonda yoxdur — 5-ci yoxlama buraxıldı (git fetch)`);
} else {
  // 16 Dec 2026 (owner: “problem olmasın”): the commit must be in this branch's own history. After a squash merge or a
  // deleted branch GitHub can drop it and every phone loses the Bölmə 5–6 voices; this check turns red first. Fix: set
  // REMOTE_AUDIO_BASE to a commit of the current branch that holds audio-remote (e.g. the squash commit on main).
  const ancestor = () => { try { execFileSync('git', ['merge-base', '--is-ancestor', sha, 'HEAD'], { cwd: ROOT, stdio: 'ignore' }); return true; } catch (e) { return e.status === 1 ? false : null; } };
  let inHistory = ancestor();
  if (inHistory !== true && process.env.CI) {
    for (let i = 0; i < 2 && inHistory !== true; i++) { // one retry: a network slip must not turn CI red
      try { execFileSync('git', ['fetch', '--quiet', ...(i ? [] : ['--unshallow']), '--filter=blob:none', 'origin'], { cwd: ROOT, stdio: 'ignore', timeout: 300000 }); } catch { /* checked below */ }
      inHistory = ancestor();
    }
  }
  assert.ok(inHistory !== false, `REMOTE_AUDIO_BASE commit-i ${sha.slice(0, 7)} bu budağın tarixçəsində yoxdur (squash merge?) — src/config/remoteAudio.ts-də ünvanı bu budaqdakı commit-ə dəyiş, yoxsa Bölmə 5–6 səsləri yüklənməyəcək`);
  const have = new Set(tree.split('\n'));
  const absent = [...new Set(listed)].filter(p => !have.has(`audio-remote/${lang}/${p}.m4a`));
  assert.equal(absent.length, 0, `REMOTE_AUDIO_BASE commit-ində ${absent.length} fayl yoxdur (məs. ${absent[0]}) — yeni səsləri commit et, sonra commit-i src/config/remoteAudio.ts-də dəyiş`);
}

const waiting = Object.keys(missing).map(u => `Bölmə ${u}: ${missing[u].length}`).join(', ');
console.log(`PASS: səslər — tətbiqdə Bölmə 1–4, yüklənən ${voicedUnits.map(u => `Bölmə ${u}`).join(', ') || 'yoxdur'}${waiting ? `; səsləndirilməmiş: ${waiting}` : ''}`);
