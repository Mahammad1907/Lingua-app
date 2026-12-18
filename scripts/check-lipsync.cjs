// Mouth timelines (16 Dec 2026, docs/ekran-v2/vizual/agiz/PLAN.md): every recording of İlora (girl), Lamir (boy) and
// Tessa (friend) — inside the app (audioFiles.ts) or downloaded (remoteAudioFiles.ts) — has a timeline in
// src/data/lipSync.ts, and every timeline is well formed. Red after a voicing batch: run `python3 scripts/build-lipsync.py`.
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, 'src/data', f), 'utf8');
const ROLES = ['girl', 'boy', 'friend'];
// A pictured stranger's lines on a V2 screen (scripts/lib/lipsync-scene.json): only those lines, in that voice.
const SCENE = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(path.join(root, 'scripts/lib/lipsync-scene.json'), 'utf8'))).filter(([r]) => r === 'strangerF' || r === 'strangerM').map(([r, v]) => [r, new Set(v)]));
const timed = (key, role) => ROLES.includes(role) || Boolean(SCENE[role]?.has(key));
const LINE = /^ {2}("(?:[^"\\]|\\.)*"): \{(.*)\},$/;

function table(file, valuePattern) {
  const out = new Map();
  for (const line of read(file).split('\n')) {
    const m = line.match(LINE);
    if (!m) continue;
    const key = JSON.parse(m[1]);
    for (const [, role, value] of m[2].matchAll(valuePattern)) {
      if (!out.has(key)) out.set(key, {});
      out.get(key)[role] = value;
    }
  }
  return out;
}

const lips = table('lipSync.ts', /(\w+): '([^']*)'/g);
const errors = [];
let recordings = 0;
for (const [file, pattern] of [['audioFiles.ts', /(\w+): require\('([^']+)'\)/g], ['remoteAudioFiles.ts', /(\w+): '([^']+)'/g]]) {
  for (const [key, voices] of table(file, pattern)) {
    for (const role of Object.keys(voices)) {
      if (!timed(key, role)) continue;
      recordings += 1;
      if (!lips.get(key)?.[role]) errors.push(`${file}: "${key}" (${role}) has no mouth timeline`);
    }
  }
}
let timelines = 0;
for (const [key, voices] of lips) {
  for (const [role, tl] of Object.entries(voices)) {
    timelines += 1;
    if (!timed(key, role)) errors.push(`lipSync.ts: "${key}" has a voice ${role} it should not have (not a character, not in lipsync-scene.json)`);
    if (!/^(?:[XBAEOF][1-9]\d*)+$/.test(tl)) errors.push(`lipSync.ts: "${key}" (${role}) is not a timeline: ${tl.slice(0, 40)}`);
    else if (!tl.startsWith('X') || !tl.match(/X\d+$/)) errors.push(`lipSync.ts: "${key}" (${role}) must start and end with a closed mouth`);
  }
}
if (timelines !== recordings) errors.push(`lipSync.ts has ${timelines} timelines for ${recordings} recordings — rebuild it`);
// Every listed scene line must have its recording in that voice (else the pictured mouth would never move).
const inApp = table('audioFiles.ts', /(\w+): require\('([^']+)'\)/g), remote = table('remoteAudioFiles.ts', /(\w+): '([^']+)'/g);
for (const [role, lines] of Object.entries(SCENE)) for (const key of lines) if (!inApp.get(key)?.[role] && !remote.get(key)?.[role]) errors.push(`lipsync-scene.json: "${key}" has no ${role} recording`);

// The table must be what the recordings give (Codex R1 Q4, 16 Dec 2026): the build is deterministic (a tie between
// shapes goes to the first heard, never to set() order, which followed Python's random string hash), and a sample of
// recordings is analysed again and compared letter for letter — a recording replaced under the same text shows up.
// The sample needs python3 + numpy + ffmpeg; without them this part says so and is skipped (the rest still runs).
const { execFileSync } = require('node:child_process');
if (/max\(set\(/.test(fs.readFileSync(path.join(root, 'scripts/lipsync.py'), 'utf8'))) errors.push('scripts/lipsync.py: max(set(…)) picks a tie by the random hash — use dict.fromkeys (deterministic)');
const files = new Map();
for (const [file, pattern, base] of [['audioFiles.ts', /(\w+): require\('\.\.\/\.\.\/([^']+)'\)/g, ''], ['remoteAudioFiles.ts', /(\w+): '([^']+)'/g, 'audio-remote/en/']])
  for (const [key, voices] of table(file, pattern)) for (const role of Object.keys(voices)) if (timed(key, role)) files.set(`${key}\u0000${role}`, path.join(root, base + voices[role] + (voices[role].endsWith('.m4a') ? '' : '.m4a')));
const keys = [...files.keys()].sort();
const sample = keys.length ? [0, 1, 2, 3, 4, 5].map(i => keys[Math.floor(i * (keys.length - 1) / 5)]) : [];
let sampled = 0; let skipped = '';
try {
  const py = `import sys, json; sys.path.insert(0, ${JSON.stringify(path.join(root, 'scripts'))}); import lipsync as L
items = json.loads(sys.stdin.read()); print(json.dumps([L.timeline(p, t) for p, t in items]))`;
  const items = sample.filter(k => fs.existsSync(files.get(k))).map(k => [files.get(k), k.split('\u0000')[0]]);
  const got = JSON.parse(execFileSync('python3', ['-c', py], { input: JSON.stringify(items), encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } }));
  items.forEach(([, text], i) => {
    const role = sample.filter(k => fs.existsSync(files.get(k)))[i].split('\u0000')[1];
    sampled += 1;
    if (lips.get(text)?.[role] !== got[i]) errors.push(`lipSync.ts: "${text}" (${role}) is not what its recording gives now — rebuild it`);
  });
} catch (e) { skipped = String(e.stderr || e.message).split('\n').find(Boolean) ?? 'python3 / numpy / ffmpeg'; }

if (errors.length) {
  console.error(`FAIL check-lipsync: ${errors.length}\n  ${errors.slice(0, 20).join('\n  ')}\nRun: python3 scripts/build-lipsync.py`);
  process.exit(1);
}
console.log(`check-lipsync: ${recordings} recordings of İlora, Lamir, Tessa and the pictured strangers' lines — every one has a mouth timeline; ${sampled ? `${sampled} analysed again, the same` : `the re-analysis sample was skipped (${skipped})`}`);
