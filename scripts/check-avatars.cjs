// Avatar standard (owner, 16 Dec 2026: no face cropped by eye; one rule for every character).
// 1) Every face in TaskScreens FACES takes its crop from faceBoxes.json (no hand-written x / y / side).
// 2) Every measured picture is unchanged since it was measured (sha1) — else run: python3 scripts/measure-faces.py
// 3) faceBoxes.json equals a fresh measurement (measure-faces.py --check): numbers edited by hand fail.
// 4) The measurements are sane, and the standard crop keeps the head's full width inside the circle.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), assert = require('assert');
const root = path.join(__dirname, '..');
const boxes = JSON.parse(fs.readFileSync(path.join(root, 'src/data/faceBoxes.json'), 'utf8'));
const ts = fs.readFileSync(path.join(root, 'src/components/design/TaskScreens.tsx'), 'utf8');
const std = fs.readFileSync(path.join(root, 'src/components/design/avatarStandard.ts'), 'utf8');

const block = ts.match(/const FACES = \{([\s\S]*?)\} as const;/);
assert(block, 'FACES not found in TaskScreens.tsx');
const entries = [...block[1].matchAll(/^\s*(\w+): \{([^\n]*)\},?$/gm)];
assert(entries.length > 0, 'FACES has no entries');
assert.strictEqual((block[1].match(/require\(/g) || []).length, entries.length, 'FACES: write each face on one line (the check reads them line by line)');
assert.deepStrictEqual(entries.map(e => e[1]).sort(), Object.keys(boxes).sort(), 'FACES and faceBoxes.json must list the same faces');
for (const [, key, body] of entries) {
  assert(!/\b(x|y|side)\s*:/.test(body), `FACES.${key}: crop written by hand — use box: FACE_BOXES.${key}`);
  assert(body.includes(`box: FACE_BOXES.${key}`), `FACES.${key}: no measured box (FACE_BOXES.${key})`);
  assert(boxes[key], `faceBoxes.json has no "${key}" — add it to scripts/measure-faces.py and run it`);
  const file = body.match(/require\('\.\.\/\.\.\/\.\.\/([^']+)'\)/)?.[1];
  assert.strictEqual(file, boxes[key].file, `FACES.${key}: picture differs from the measured one`);
}
const HEAD = +std.match(/HEAD: ([\d.]+)/)[1], TOP = +std.match(/TOP: ([\d.]+)/)[1];
assert(HEAD + TOP < 1, 'avatar standard: head and top space do not fit the circle');
for (const [key, b] of Object.entries(boxes)) {
  const sha = crypto.createHash('sha1').update(fs.readFileSync(path.join(root, b.file))).digest('hex');
  assert.strictEqual(sha, b.sha1, `${b.file} changed after it was measured — run python3 scripts/measure-faces.py`);
  assert(b.top >= 0 && b.chin > b.top && b.chin < b.h && b.axis > 0 && b.axis < b.w, `${key}: impossible head box`);
  // The head's full width (hair, ears; measured between top and chin) must fit inside the circle around the face axis.
  const r = (b.chin - b.top) / HEAD / 2;
  assert(b.axis - b.left <= r && b.right - b.axis <= r, `${key}: the standard crop cuts the hair at the sides (${b.left}–${b.right}, axis ${b.axis}, radius ${r.toFixed(1)})`);
}
// A fresh measurement must give the same numbers (needs Python 3 with Pillow; CI installs it).
const { spawnSync } = require('child_process');
const has = spawnSync('python3', ['-c', 'import PIL'], { encoding: 'utf8' });
if (has.status !== 0) { console.error("Cannot find module 'pillow' (python3 -m pip install pillow)"); process.exit(1); }
const again = spawnSync('python3', [path.join(__dirname, 'measure-faces.py'), '--check'], { encoding: 'utf8', cwd: root });
assert.strictEqual(again.status, 0, `measure-faces --check: ${(again.stdout + again.stderr).trim()}`);
console.log(`check-avatars: ok — ${entries.length} face(s), standard ${HEAD}/${TOP}`);
