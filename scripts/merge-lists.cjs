#!/usr/bin/env node
/**
 * Resolves merge conflicts in the shared ID lists that every screen group appends to
 * (owner, 19 Dec 2026: "ortaq ID siyahılarının birləşdirilməsini avtomatlaşdır").
 *
 * Use after `git merge --no-ff --no-commit <branch>` stops with conflicts:
 *   node scripts/merge-lists.cjs          resolve, `git add` the resolved files, print what is left
 *   node scripts/merge-lists.cjs --test   self-test in a temporary repository
 *
 * What it does (never drops a side):
 *   - LIST_FILES (index.ts, screensPilot.ts, check-screens.cjs, speakScene.ts, giveArt.ts): every conflict hunk becomes
 *     "our lines, then their lines that we do not have". A hunk whose two sides are one
 *     `new Set<string>([...])` line each becomes one line with the union of the spread items.
 *   - JSON_FILES (lipsync-scene.json): a 3-way merge of base / ours / theirs: objects by key,
 *     arrays as a union in order; two different values for the same key stop the script.
 *   - GENERATED files: take ours and print the rebuild commands (they are regenerated from data).
 *   - Any other conflicted file is left alone and listed; the exit code is 1 then.
 * It does not commit and does not run checks: rebuild, check-screens and check-all still come after.
 */
'use strict';
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const LIST_FILES = ['src/data/screens/index.ts', 'src/config/screensPilot.ts', 'scripts/check-screens.cjs',
  'src/data/screens/speakScene.ts', 'src/data/screens/giveArt.ts']; // map files: a key both sides set differently stays twice — tsc / check-screens catch it
const JSON_FILES = ['scripts/lib/lipsync-scene.json'];
const GENERATED = {
  'src/data/lipSync.ts': 'python3 scripts/build-lipsync.py',
  'src/data/audioFiles.ts': 'node scripts/build-audio-manifest.cjs',
  'src/data/remoteAudioFiles.ts': 'node scripts/build-audio-manifest.cjs',
  'src/data/taskWords.ts': 'node scripts/build-task-words.cjs',
};

const git = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8' });

const SET_LINE = /^(\s*export const \w+: ReadonlySet<string> = new Set<string>\(\[)(.*)(\]\);\s*)$/;

/** Resolve the conflict hunks of one text file. Returns the new text and how many hunks. */
function resolveText(text) {
  const lines = text.split('\n');
  const out = [];
  let hunks = 0;
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith('<<<<<<< ')) { out.push(lines[i]); continue; }
    const ours = [], theirs = [];
    let part = ours;
    for (i++; i < lines.length && !lines[i].startsWith('>>>>>>> '); i++) {
      if (lines[i].startsWith('||||||| ')) { part = null; continue; } // diff3 base: skipped
      if (lines[i] === '=======') { part = theirs; continue; }
      if (part) part.push(lines[i]);
    }
    if (i >= lines.length) throw new Error('unterminated conflict hunk');
    hunks++;
    const have = new Set(ours.map(l => l.trim()));
    const oi = ours.findIndex(l => SET_LINE.test(l)), ti = theirs.findIndex(l => SET_LINE.test(l));
    const so = oi >= 0 && ours[oi].match(SET_LINE), st = ti >= 0 && theirs[ti].match(SET_LINE);
    if (so && st && so[1] === st[1]) {
      // Both sides changed the one Set line: their new lines go in before it, the line gets both sides' items.
      const items = s => s.split(',').map(x => x.trim()).filter(Boolean);
      const all = [...items(so[2])];
      for (const x of items(st[2])) if (!all.includes(x)) all.push(x);
      const extra = theirs.filter((l, k) => k !== ti && l.trim() !== '' && !have.has(l.trim()));
      out.push(...ours.slice(0, oi), ...extra, so[1] + all.join(', ') + so[3], ...ours.slice(oi + 1));
      continue;
    }
    out.push(...ours);
    for (const l of theirs) if (l.trim() === '' || !have.has(l.trim())) out.push(l);
  }
  return { text: out.join('\n'), hunks };
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

/** 3-way JSON merge; throws on a real value clash. */
function mergeJson(base, ours, theirs, where = '$') {
  if (same(ours, theirs)) return ours;
  if (same(base, ours)) return theirs;
  if (same(base, theirs)) return ours;
  if (Array.isArray(ours) && Array.isArray(theirs)) {
    const out = [...ours];
    for (const x of theirs) if (!out.some(y => same(x, y))) out.push(x);
    return out;
  }
  if (isObj(ours) && isObj(theirs)) {
    const b = isObj(base) ? base : {};
    const out = {};
    for (const k of new Set([...Object.keys(ours), ...Object.keys(theirs)])) {
      if (!(k in theirs)) { if (!(k in b) || !same(b[k], ours[k])) out[k] = ours[k]; continue; } // they deleted an unchanged key
      if (!(k in ours)) { if (!(k in b) || !same(b[k], theirs[k])) out[k] = theirs[k]; continue; }
      out[k] = mergeJson(b[k], ours[k], theirs[k], `${where}.${k}`);
    }
    return out;
  }
  if (typeof base === 'string' && typeof ours === 'string' && typeof theirs === 'string' && ours.startsWith(base) && theirs.startsWith(base)) {
    return ours + theirs.slice(base.length); // both sides appended to the same text (e.g. a _why note)
  }
  throw new Error(`JSON clash at ${where}: ${JSON.stringify(ours)} vs ${JSON.stringify(theirs)}`);
}

function stage(cwd, n, file) {
  try { return git(['show', `:${n}:${file}`], cwd); } catch { return null; }
}

function run(cwd) {
  const conflicted = git(['diff', '--name-only', '--diff-filter=U'], cwd).split('\n').filter(Boolean);
  const left = [], rebuild = new Set();
  for (const f of conflicted) {
    const abs = path.join(cwd, f);
    try {
    if (LIST_FILES.includes(f)) {
      const { text, hunks } = resolveText(fs.readFileSync(abs, 'utf8'));
      fs.writeFileSync(abs, text);
      git(['add', f], cwd);
      console.log(`✓ ${f}: ${hunks} hissə birləşdi (hər iki tərəf saxlanıb)`);
    } else if (JSON_FILES.includes(f)) {
      const raw = [1, 2, 3].map(n => stage(cwd, n, f));
      const [b, o, t] = raw.map(s => (s == null ? {} : JSON.parse(s)));
      const indent = (raw[1] || '').match(/^\{\n(\s+)/)?.[1] ?? '  ';
      fs.writeFileSync(abs, JSON.stringify(mergeJson(b, o, t), null, indent) + '\n');
      git(['add', f], cwd);
      console.log(`✓ ${f}: JSON 3 tərəfli birləşdi`);
    } else if (GENERATED[f]) {
      git(['checkout', '--ours', '--', f], cwd);
      git(['add', f], cwd);
      rebuild.add(GENERATED[f]);
      console.log(`↻ ${f}: bizimki götürüldü — yenidən qur`);
    } else left.push(f);
    } catch (e) { console.log(`✗ ${f}: ${e.message.slice(0, 300)}`); left.push(f); }
  }
  if (rebuild.size) console.log('Yenidən qur:\n  ' + [...rebuild].join('\n  '));
  if (left.length) { console.log('Əl ilə həll et:\n  ' + left.join('\n  ')); return 1; }
  console.log(conflicted.length ? 'Siyahı toqquşmaları həll olundu. İndi: yenidən qurma, check-screens, check-all.' : 'Toqquşma yoxdur.');
  return 0;
}

function selfTest() {
  const assert = require('node:assert/strict');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'merge-lists-'));
  const w = (f, s) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), s); };
  const g = a => git(a, dir);
  g(['init', '-q', '-b', 'main']); g(['config', 'user.email', 't@t']); g(['config', 'user.name', 't']);
  const pilot = x => `const A: string[] = ['a'];\n${x}export const SCREENS_WAITING: ReadonlySet<string> = new Set<string>([...A${x ? ', ...' + x.match(/const (\w+)/)[1] : ''}]);\n`;
  w('src/config/screensPilot.ts', pilot(''));
  w('src/data/screens/index.ts', "import a from './a';\nSCREEN_OVERRIDES[2] = { ...a };\n");
  w('scripts/lib/lipsync-scene.json', JSON.stringify({ strangerF: ['Hi!'], meta: { v: 1 } }, null, 2) + '\n');
  w('src/data/lipSync.ts', '// gen 0\n');
  w('other.ts', 'x\n');
  g(['add', '.']); g(['commit', '-qm', 'base']);
  g(['checkout', '-qb', 'b']);
  w('src/config/screensPilot.ts', pilot("const G2: string[] = ['g2'];\n"));
  w('src/data/screens/index.ts', "import a from './a';\nimport g2 from './g2';\nSCREEN_OVERRIDES[2] = { ...a };\nSCREEN_OVERRIDES[2] = { ...SCREEN_OVERRIDES[2], ...g2 };\n");
  w('scripts/lib/lipsync-scene.json', JSON.stringify({ strangerF: ['Hi!', 'Bye!'], meta: { v: 1 }, girl: ['Yes.'] }, null, 2) + '\n');
  w('src/data/lipSync.ts', '// gen b\n');
  g(['commit', '-qam', 'b']);
  g(['checkout', '-q', 'main']);
  w('src/config/screensPilot.ts', pilot("const F5: string[] = ['f5'];\n"));
  w('src/data/screens/index.ts', "import a from './a';\nimport f5 from './f5';\nSCREEN_OVERRIDES[2] = { ...a };\nSCREEN_OVERRIDES[3] = { ...f5 };\n");
  w('scripts/lib/lipsync-scene.json', JSON.stringify({ strangerF: ['Hi!', 'Sure.'], meta: { v: 1 } }, null, 2) + '\n');
  w('src/data/lipSync.ts', '// gen main\n');
  g(['commit', '-qam', 'main']);
  try { g(['merge', '--no-ff', '--no-commit', 'b']); } catch { /* conflicts expected */ }
  const log = console.log; const said = []; console.log = s => said.push(s);
  const code = run(dir);
  console.log = log;
  assert.equal(code, 0, said.join('\n'));
  const pilotOut = fs.readFileSync(path.join(dir, 'src/config/screensPilot.ts'), 'utf8');
  assert.match(pilotOut, /const F5: string\[\] = \['f5'\];\nconst G2: string\[\] = \['g2'\];/);
  assert.match(pilotOut, /new Set<string>\(\[\.\.\.A, \.\.\.F5, \.\.\.G2\]\);/);
  assert.equal((pilotOut.match(/export const SCREENS_WAITING/g) || []).length, 1);
  assert.doesNotMatch(pilotOut, /<<<<<<<|=======|>>>>>>>/);
  const idx = fs.readFileSync(path.join(dir, 'src/data/screens/index.ts'), 'utf8');
  for (const s of ["import f5 from './f5';", "import g2 from './g2';", 'SCREEN_OVERRIDES[3] = { ...f5 };', 'SCREEN_OVERRIDES[2] = { ...SCREEN_OVERRIDES[2], ...g2 };']) assert.ok(idx.includes(s), s);
  const js = JSON.parse(fs.readFileSync(path.join(dir, 'scripts/lib/lipsync-scene.json'), 'utf8'));
  assert.deepEqual(js, { strangerF: ['Hi!', 'Sure.', 'Bye!'], meta: { v: 1 }, girl: ['Yes.'] });
  assert.equal(fs.readFileSync(path.join(dir, 'src/data/lipSync.ts'), 'utf8'), '// gen main\n');
  assert.equal(git(['diff', '--name-only', '--diff-filter=U'], dir).trim(), '');
  // A real JSON clash stops it; an unknown conflicted file is left for a person.
  assert.throws(() => mergeJson({ v: 1 }, { v: 2 }, { v: 3 }), /JSON clash at \$\.v/);
  assert.equal(mergeJson({ w: 'A.' }, { w: 'A. B.' }, { w: 'A. C.' }).w, 'A. B. C.');
  const r = resolveText('x\n<<<<<<< HEAD\nours\n||||||| base\nold\n=======\ntheirs\nours\n>>>>>>> b\ny');
  assert.equal(r.text, 'x\nours\ntheirs\ny');
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('merge-lists self-test: ok');
}

if (require.main === module) {
  if (process.argv.includes('--test')) selfTest();
  else process.exit(run(process.cwd()));
}
module.exports = { resolveText, mergeJson };
