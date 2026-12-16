// V2 pilot switch test (Codex R1 Q4, 16 Dec 2026) — run by hand before a switch change or a release, not in check-all
// (it copies the repository and rebuilds the generated files, a few minutes). It never touches the working copy:
//   1. copies the tracked files (with your changes) to a temporary folder;
//   2. OFF: sets every unit of SCREENS_ON to false, rebuilds task words, the audio manifest and the lip-sync tables,
//      runs check-all — it must be green, and the lessons must be the original files;
//   3. ON again: restores the switch, rebuilds, and the generated files must be byte for byte the ones in the repository
//      (ON → OFF → ON is deterministic), and check-all is green again.
// Usage: node scripts/screens-switch-test.cjs  (NODE_PATH as for check-all; python3 for build-lipsync.py)
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..');
const GENERATED = ['src/data/taskWords.ts', 'audio/audio_manifest.json', 'src/data/audioFiles.ts', 'src/data/lipSync.ts'];
const PILOT = 'src/config/screensPilot.ts';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'screens-switch-'));
const run = (cmd, cwd = tmp) => execSync(cmd, { cwd, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', maxBuffer: 64 << 20 });
const read = (rel, base = tmp) => fs.readFileSync(path.join(base, rel), 'utf8');
const fails = [];

function rebuildAndCheck(label) {
  run('node scripts/build-task-words.cjs');
  run('node scripts/build-audio-manifest.cjs');
  run('python3 scripts/build-lipsync.py');
  let out;
  try { out = run('node scripts/check-all.cjs'); } catch (e) { out = `${e.stdout ?? ''}${e.stderr ?? ''}`; }
  const head = out.split('\n')[0];
  console.log(`${label}: ${head}`);
  if (!/ 0 səhv, 0 paket yoxdur/.test(head)) fails.push(`${label}: check-all yaşıl deyil — ${head}\n${out.split('\n').slice(1, 12).join('\n')}`);
}

try {
  console.log(`Nüsxə: ${tmp}`);
  run(`git ls-files -co --exclude-standard -z | tar --null -T - -cf - | tar -xf - -C ${JSON.stringify(tmp)}`, root);
  // The same packages as the working copy (the checks compile with its TypeScript; an older one targets ES5).
  if (fs.existsSync(path.join(root, 'node_modules'))) fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'), 'dir');
  const pilot = read(PILOT);
  const onLine = pilot.match(/export const SCREENS_ON[^\n]*\n/)[0];
  const offLine = onLine.replace(/(\d+)\s*:\s*true/g, '$1: false');
  if (offLine === onLine) throw new Error('SCREENS_ON-da yanılı bölmə yoxdur — sınamaq üçün açar yoxdur');

  // OFF
  fs.writeFileSync(path.join(tmp, PILOT), pilot.replace(onLine, offLine));
  rebuildAndCheck('OFF');
  const req = p => { delete require.cache[p]; return require(p); };
  const ts = require('typescript');
  require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: 1, target: 9, esModuleInterop: true, resolveJsonModule: true } }).outputText, f);
  const off = req(path.join(tmp, 'src/data/designLessons.ts'));
  const shown = off.designLessons.flatMap(l => [...l.cards, ...(l.pool ?? [])]).filter(c => c.screen);
  if (shown.length) fails.push(`OFF: ${shown.length} V2 kartı hələ görünür (${shown.map(c => c.id).join(', ')})`);
  const changedOff = GENERATED.filter(f => read(f) !== read(f, root));
  console.log(`OFF: dəyişən generated fayllar — ${changedOff.join(', ') || 'heç biri'}`);

  // ON again
  fs.writeFileSync(path.join(tmp, PILOT), pilot);
  rebuildAndCheck('ON');
  for (const f of GENERATED) if (read(f) !== read(f, root)) fails.push(`ON → OFF → ON: ${f} repodakı ilə eyni deyil`);
} catch (e) {
  fails.push(String(e.stack ?? e));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true }); // the node_modules link goes, the packages stay
}
if (fails.length) { console.error(`screens-switch-test: ${fails.length} FAIL\n  ${fails.join('\n  ')}`); process.exit(1); }
console.log('screens-switch-test: ok — OFF yaşıl və köhnə ekranlar, ON → OFF → ON generated faylları eynidir');
