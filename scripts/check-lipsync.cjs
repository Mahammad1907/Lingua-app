// Mouth timelines (16 Dec 2026, docs/ekran-v2/vizual/agiz/PLAN.md): every recording of İlora (girl), Lamir (boy) and
// Tessa (friend) — inside the app (audioFiles.ts) or downloaded (remoteAudioFiles.ts) — has a timeline in
// src/data/lipSync.ts, and every timeline is well formed. Red after a voicing batch: run `python3 scripts/build-lipsync.py`.
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, 'src/data', f), 'utf8');
const ROLES = ['girl', 'boy', 'friend'];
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
    for (const role of ROLES) {
      if (voices[role] === undefined) continue;
      recordings += 1;
      if (!lips.get(key)?.[role]) errors.push(`${file}: "${key}" (${role}) has no mouth timeline`);
    }
  }
}
let timelines = 0;
for (const [key, voices] of lips) {
  for (const [role, tl] of Object.entries(voices)) {
    timelines += 1;
    if (!ROLES.includes(role)) errors.push(`lipSync.ts: "${key}" has an unknown voice ${role}`);
    if (!/^(?:[XBAEOF][1-9]\d*)+$/.test(tl)) errors.push(`lipSync.ts: "${key}" (${role}) is not a timeline: ${tl.slice(0, 40)}`);
    else if (!tl.startsWith('X') || !tl.match(/X\d+$/)) errors.push(`lipSync.ts: "${key}" (${role}) must start and end with a closed mouth`);
  }
}
if (timelines !== recordings) errors.push(`lipSync.ts has ${timelines} timelines for ${recordings} recordings — rebuild it`);

if (errors.length) {
  console.error(`FAIL check-lipsync: ${errors.length}\n  ${errors.slice(0, 20).join('\n  ')}\nRun: python3 scripts/build-lipsync.py`);
  process.exit(1);
}
console.log(`check-lipsync: ${recordings} recordings of İlora, Lamir and Tessa — every one has a mouth timeline`);
