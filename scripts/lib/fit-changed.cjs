// Which tasks a change touches, for the selective fit check (scripts/audit-fit.cjs --changed; owner, 19 Dec 2026).
// It answers either { tasks: [...] } or { full: true, why } — the FULL check whenever it cannot pin the change to task
// ids: a shared component, the theme, fonts, an asset or picture, config, routes, a generated list without ids, a new
// file, a line outside a task's own block (a helper, a lesson's header, its vocabulary). Unsure = full. GitHub and the
// end of every phase run the full check anyway.
const { execFileSync } = require('child_process');

const TASK = String.raw`(?:u\d+)?d\d+[a-z]?_(?:c|p)\d+[a-z]?`;
const TASK_RE = new RegExp(`\\b${TASK}\\b`, 'g');
/** Never change how a screen looks: documents, sounds, the checks (the audit script itself excepted), CI. */
const IGNORED = [/^docs\//, /^audio\//, /\.md$/, /^\.github\//, /^scripts\/(?!audit-fit\.cjs$)/, /^\.claude\//];
/** Generated lists whose lines carry task ids (a line without one = full). */
const ID_LINES = new Set(['src/data/taskWords.ts', 'src/data/errorKindTags.ts']);
/** Mouth timelines (src/data/lipSync.ts, keyed by the spoken text) move a drawn mouth, never the layout. */
const NO_LAYOUT = new Set(['src/data/lipSync.ts']);
/** A lesson file (cards at indent 4 inside `cards: [`) and the V2 override lists (a card's key at indent 2). */
const LESSON_FILE = /^src\/data\/unit\d+\/lesson[\w]*\.ts$/;
const OVERRIDE_FILE = /^src\/data\/screens\/(?:unit\d+(?:_d\d+d\d+)?|askModes|w1Faza2|speakScene)\.ts$/;
const PILOT_FILE = 'src/config/screensPilot.ts';

const indent = l => l.length - l.trimStart().length;
const quiet = l => !l.trim() || /^\s*(?:\/\/|\/\*|\*)/.test(l);

/** The task whose block holds line i (0-based) of `lines`, or undefined when the line is outside every task's block. */
function ownerOf(lines, i, kind) {
  for (let j = i; j >= 0; j--) {
    const l = lines[j];
    if (kind === 'lesson') {
      const m = l.match(new RegExp(`\\bid:\\s*'(${TASK})'`));
      if (m) return m[1];
      if (!quiet(l) && indent(l) <= 2) return undefined;
    } else {
      const m = l.match(new RegExp(`^  '?(${TASK})(?:@review)?'?\\s*:`));
      if (m) return m[1];
      if (!quiet(l) && indent(l) === 0) return undefined;
    }
  }
  return undefined;
}

/** files: [{ path, status ('A' | 'M' | 'D' | 'R'), oldText, newText, oldLines: number[], newLines: number[] }] — the
 *  changed line numbers (1-based) on each side. */
function classify(files) {
  const tasks = new Set();
  const full = why => ({ full: true, why });
  for (const f of files) {
    const p = f.path;
    if (IGNORED.some(r => r.test(p)) || NO_LAYOUT.has(p)) continue;
    const sides = [[f.oldText ?? '', f.oldLines ?? []], [f.newText ?? '', f.newLines ?? []]];
    const changed = sides.flatMap(([t, ns]) => { const ls = t.split('\n'); return ns.map(n => ({ ls, i: n - 1, line: ls[n - 1] ?? '' })); });
    if (ID_LINES.has(p) || p === PILOT_FILE) {
      if (f.status !== 'M') return full(`${p}: yeni / silinmiş / adı dəyişmiş fayl`);
      for (const c of changed) {
        if (quiet(c.line)) continue;
        const ids = c.line.match(TASK_RE);
        if (!ids) return full(`${p}: dəyişən sətirdə tapşırıq kodu yoxdur (“${c.line.trim().slice(0, 60)}”)`);
        ids.forEach(id => tasks.add(id));
      }
      continue;
    }
    const kind = LESSON_FILE.test(p) ? 'lesson' : OVERRIDE_FILE.test(p) ? 'override' : undefined;
    if (!kind) return full(`${p}: ortaq fayl (komponent, tema, şrift, şəkil, konfiqurasiya və s.) — təsiri dəqiq bilinmir`);
    if (f.status !== 'M') return full(`${p}: yeni / silinmiş fayl`);
    for (const c of changed) {
      if (quiet(c.line)) continue;
      // A line at a key's own depth that is neither a key nor a closing brace (a `...spread`, a helper call) belongs to no
      // single task (Opus review, 19 Dec 2026).
      if (kind === 'override' && indent(c.line) === 2 && !new RegExp(`^  '?${TASK}(?:@review)?'?\\s*:`).test(c.line) && !/^  [}\]]/.test(c.line))
        return full(`${p}:${c.i + 1}: sətir heç bir tapşırığın açarı deyil (“${c.line.trim().slice(0, 60)}”)`);
      const id = ownerOf(c.ls, c.i, kind);
      if (!id) return full(`${p}:${c.i + 1}: dəyişiklik heç bir tapşırığın blokunda deyil (“${c.line.trim().slice(0, 60)}”)`);
      tasks.add(id);
    }
  }
  return { tasks: [...tasks].sort() };
}

/** The change against `base` (default HEAD: what is not committed yet), untracked files included. */
function changedTasks(base = 'HEAD') {
  // Paths are the repo's own: git and the files are read from its top, wherever the script was started (Opus review).
  const top = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8', cwd: __dirname }).trim();
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 64 << 20, cwd: top });
  const path = require('path');
  const show = (ref, p) => { try { return git('show', `${ref}:${p}`); } catch { return undefined; } };
  const fs = require('fs');
  const files = [];
  for (const row of git('diff', '--name-status', base, '--').split('\n').filter(Boolean)) {
    const [st, ...ps] = row.split('\t'); const p = ps[ps.length - 1];
    if (st[0] === 'R' || st[0] === 'C') { files.push({ path: p, status: 'R' }); continue; }
    const f = { path: p, status: st[0], oldLines: [], newLines: [] };
    if (st[0] === 'M') {
      f.oldText = show(base, p); f.newText = fs.existsSync(path.join(top, p)) ? fs.readFileSync(path.join(top, p), 'utf8') : '';
      for (const h of git('diff', '-U0', base, '--', p).matchAll(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/gm)) {
        const [o, on, n, nn] = [+h[1], h[2] === undefined ? 1 : +h[2], +h[3], h[4] === undefined ? 1 : +h[4]];
        for (let k = 0; k < on; k++) f.oldLines.push(o + k);
        for (let k = 0; k < nn; k++) f.newLines.push(n + k);
      }
    }
    files.push(f);
  }
  for (const p of git('ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean)) files.push({ path: p, status: 'A' });
  // Nothing differs from the base (e.g. run after the commit with the default HEAD): the selective check cannot know what
  // changed — the full check runs, never “nothing to check” (Opus review, 19 Dec 2026).
  if (!files.length) return { full: true, why: `${base} ilə fərq yoxdur — commit-dən sonra bazanı verin (--changed origin/<budaq>)` };
  return classify(files);
}

module.exports = { classify, changedTasks, ownerOf };
