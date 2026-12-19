#!/usr/bin/env node
// Ekran sığması — avtomatik qoruyucu (17 Dec 2026, owner: “gələcəkdə yeni ekranlarda sürüşmə, məzmunun kəsilməsi və
// düymələrin örtülməsi aşkar edilsin”). Runs the app's own screen check (src/app/audit.tsx — every card of every lesson,
// main and review version, fitted exactly as on a phone) in a browser at five phone sizes, on a web export:
//
//   CI=1 EXPO_OFFLINE=1 npx expo export --platform web --output-dir /tmp/web
//   node scripts/audit-fit.cjs /tmp/web [--sizes 360x640,375x667] [--pages 4] [--json out.json]
//   node scripts/audit-fit.cjs --compare out.json      (only compare saved results with the known list)
//   node scripts/audit-fit.cjs /tmp/web --only d8_c13,d1_c08        (selective: the lessons holding these tasks)
//   node scripts/audit-fit.cjs /tmp/web --changed [origin/branch]   (selective from git diff; full when unsure)
//
// Selective check (owner, 19 Dec 2026): only the lessons that hold the changed tasks, main and review version, all five
// sizes at once on the one export. scripts/lib/fit-changed.cjs decides from the diff: a change to a shared component,
// the theme, fonts, assets, config or anything it cannot pin to task ids makes it run the FULL check instead. GitHub
// (fit.yml) and the end of every phase always run the full check. Pool tasks are not fitted by the audit in either mode
// (lessonFlow takes lesson.cards).
//
// A card fails when it is still taller than its screen after every fitting step (it scrolls, or — with scrolling off —
// it would be cut), or when its picture had to shrink below the audit's “too small” line. The footer buttons sit outside
// the card's scroll area, so a card that fits never has its buttons covered. Known cards are listed in
// scripts/lib/fit-known.json with a written reason; that list only shrinks (like voice-identity-known.json): a NEW
// failing card is fixed, never added. Needs `playwright` (CI installs it without saving; it is not in package.json).
const fs = require('fs');
const path = require('path');
const http = require('http');

const args = process.argv.slice(2);
const VALUED = new Set(['--sizes', '--pages', '--json', '--compare', '--only']);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const changedAt = args.indexOf('--changed');
const changedBase = changedAt >= 0 && args[changedAt + 1] && !args[changedAt + 1].startsWith('--') ? args[changedAt + 1] : undefined;
const dist = args.find((a, i) => !a.startsWith('--') && !VALUED.has(args[i - 1]) && !(i === changedAt + 1 && a === changedBase));
const SIZES = opt('sizes', '360x640,360x740,375x667,390x844,430x932').split(',').map(s => s.split('x').map(Number));
const PAGES = Number(opt('pages', 4));
const known = JSON.parse(fs.readFileSync(path.join(__dirname, 'lib', 'fit-known.json'), 'utf8'));
// A row of the pending pass (?pending=1: a waiting pilot as it will be shown) has its own key: it never hides the shown
// card's row of the same task, and a problem in either fails the run (Opus review, 19 Dec 2026).
const keyOf = (size, r) => `${size} ${r.lessonId} ${r.id}${r.variant === 'review' ? ' (2-ci variant)' : ''}${r.pending ? ' (gözləyən)' : ''}`;

if (opt('compare')) compare(JSON.parse(fs.readFileSync(opt('compare'), 'utf8')));
else if (!dist || !fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('İstifadə: node scripts/audit-fit.cjs <web export qovluğu> [--sizes 360x640,...] [--pages 4] [--json fayl] | --compare fayl');
  process.exit(2);
} else run().catch(e => { console.error(e); process.exit(2); });

/** The app's fonts must load in the export (19 Dec 2026): a stale Metro cache once wrote font addresses that did not exist
 *  (`/assets/__tslow/...`), the browser fell back to a serif font and every fit result was measured with the wrong font.
 *  Every font the pages ask for must be in the export, or the check stops (never a silent wrong measure). */
function fontsPresent(root) {
  const html = fs.readdirSync(root).filter(f => f.endsWith('.html')).map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
  const urls = [...new Set([...html.matchAll(/["'(](\/[^"'()]+\.(?:ttf|otf|woff2?))/g)].map(m => m[1]))];
  const missing = urls.filter(u => !fs.existsSync(path.join(root, decodeURIComponent(u))));
  if (!urls.length) { console.error('Şrift yoxdur: export-un HTML-ində heç bir şrift ünvanı tapılmadı.'); process.exit(2); }
  if (missing.length) { console.error(`Şrift export-da yoxdur (${missing.length}): ${missing.slice(0, 3).join(', ')} — Metro keşini təmizləyin (expo export --clear).`); process.exit(2); }
  return urls.length;
}

async function run() {
  console.log(`Şriftlər: ${fontsPresent(path.resolve(dist))} fayl export-dadır.`);
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { console.error('playwright yoxdur: npm install --no-save playwright'); process.exit(2); }
  const server = serve(path.resolve(dist));
  await new Promise(res => server.listen(0, res));
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  let tasks;
  if (opt('only')) tasks = opt('only').split(',').filter(Boolean);
  else if (changedAt >= 0) {
    const pick = require('./lib/fit-changed.cjs').changedTasks(changedBase);
    if (pick.full) console.log(`Tam yoxlama: ${pick.why}`); else tasks = pick.tasks;
  }
  if (tasks && !tasks.length) { console.log('Seçmə yoxlama: dəyişən tapşırıq yoxdur — sığma yoxlanacaq heç nə yoxdur.'); await browser.close(); server.close(); return; }
  // Selective runs draw the tasks as they will be shown once opened (?pending=1: every unit on, nothing waiting), so a
  // waiting pilot is fitted, not its old card (Opus review, 19 Dec 2026).
  const query = tasks ? `&tasks=${tasks.join(',')}` : '';
  const { total, unknown, lessons } = await countRuns(browser, base, query);
  if (tasks && unknown.length) { console.log(`Tam yoxlama: ${unknown.join(', ')} heç bir dərsdə tapılmadı (təsir dəqiq bilinmir).`); tasks = undefined; }
  const q = tasks ? query : '';
  const all = tasks ? total : (await countRuns(browser, base, '')).total;
  const results = {}; const t0 = Date.now();
  if (tasks) {
    // Selective: all sizes at once, one page per size (a few lessons), on the same export.
    console.log(`Seçmə yoxlama: ${tasks.length} tapşırıq → ${lessons.length} dərs (${lessons.join(', ')}), ${all} keçid × ${SIZES.length} ölçü.`);
    // Both forms of the picked tasks: as shown now and as they will be once opened (a waiting pilot's own screen).
    const pall = (await countRuns(browser, base, q + '&pending=1')).total;
    const per = await Promise.all(SIZES.flatMap(([w, h]) => [runSlice(browser, base, w, h, 0, all, q), runSlice(browser, base, w, h, 0, pall, q + '&pending=1')]));
    SIZES.forEach(([w, h], i) => { const [a, b] = [per[2 * i], per[2 * i + 1]];
      results[`${w}x${h}`] = { checked: a.checked + b.checked, rows: [...a.rows, ...b.rows] };
      console.log(`${w}x${h}: ${a.checked} ekran + ${b.checked} gözləyən ekran, ${a.rows.length + b.rows.length} problem`); });
    console.log(`Vaxt: ${Math.round((Date.now() - t0) / 1000)} s`);
  } else {
    // The full check: every lesson as the learner has it, then (second pass) the lessons that hold a waiting override as
    // they will be once it opens (?pending=1) — a pilot is never opened unfitted (Opus review, 19 Dec 2026).
    const pend = (await countRuns(browser, base, '&pending=1')).total;
    for (const [w, h] of SIZES) {
      const size = `${w}x${h}`; const t0 = Date.now(); const step = Math.ceil(all / PAGES), pstep = Math.ceil(pend / PAGES);
      const parts = await Promise.all([
        ...Array.from({ length: PAGES }, (_, i) => runSlice(browser, base, w, h, i * step, Math.min(all, (i + 1) * step), '')),
        ...Array.from({ length: PAGES }, (_, i) => runSlice(browser, base, w, h, i * pstep, Math.min(pend, (i + 1) * pstep), '&pending=1')),
      ]);
      const rows = new Map();
      for (const r of parts.flatMap(p => p.rows)) rows.set(keyOf(size, r), r); // the two passes' keys differ (keyOf)
      const shown = parts.slice(0, PAGES).reduce((a, p) => a + p.checked, 0), waiting = parts.slice(PAGES).reduce((a, p) => a + p.checked, 0);
      results[size] = { checked: shown + waiting, rows: [...rows.values()] };
      console.log(`${size}: ${shown} ekran + ${waiting} gözləyən ekran, ${rows.size} problem (${Math.round((Date.now() - t0) / 1000)} s)`);
    }
  }
  await browser.close(); server.close();
  if (opt('json')) fs.writeFileSync(opt('json'), JSON.stringify(tasks ? { ...results, _lessons: lessons } : results, null, 1));
  compare(results, tasks ? new Set(lessons) : undefined);
}

/** Saved or fresh results against fit-known.json: a new failing card is an error; a fixed one is reported. */
function compare(saved, only) {
  // A selective run (its own lessons) is compared only with the known cards of those lessons.
  if (!only && saved._lessons) only = new Set(saved._lessons);
  const results = Object.fromEntries(Object.entries(saved).filter(([k]) => k !== '_lessons'));
  const sizes = Object.keys(results); const seen = new Set(); const fresh = [];
  for (const size of sizes) for (const r of results[size].rows) {
    const k = keyOf(size, r); seen.add(k);
    if (!known[k]) fresh.push(`${k} (${r.title}): ${describe(r)}`);
  }
  const mine = Object.keys(known).filter(k => sizes.includes(k.split(' ')[0]) && (!only || only.has(k.split(' ')[1])));
  const gone = mine.filter(k => !seen.has(k));
  if (gone.length) console.log(`\nDüzəlib — scripts/lib/fit-known.json-dan silin (${gone.length}):\n  ` + gone.join('\n  '));
  if (fresh.length) { console.log(`\n✗ YENİ problem (${fresh.length}) — ekranı düzəldin, siyahıya əlavə etməyin:\n  ` + fresh.join('\n  ')); process.exit(1); }
  console.log(`\n✓ ${sizes.join(', ')}: yeni sığmayan, kəsilən və ya çox kiçik şəkilli ekran yoxdur (məlum istisna: ${mine.length - gone.length}).`);
}

function describe(r) {
  return [r.over > 0 ? `${r.over} pt artıq` : '', r.scroll ? 'sürüşür' : r.over > 0 ? 'kəsilir' : '', r.pic > 0 ? `şəkil ${r.pic} pt · ${Math.round(r.art * 100)}%` : '', r.cut?.length ? `kəsik mətn: “${r.cut.join('”, “')}”` : '', r.done ? '' : 'ölçü bitmədi'].filter(Boolean).join(' · ');
}

/** A small static server for the export (an unknown path gets the app's index.html, as on a web host). */
function serve(root) {
  const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json', '.ttf': 'font/ttf', '.svg': 'image/svg+xml' };
  return http.createServer((q, r) => {
    let f = path.resolve(root, '.' + decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(root)) f = path.join(root, 'index.html');
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
    if (!fs.existsSync(f)) f = path.join(root, 'index.html');
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(r);
  });
}

/** How many runs (lesson × version) the audit has: a page told to check nothing reports the full count. */
async function countRuns(browser, base, query) {
  const p = await browser.newPage();
  await p.goto(`${base}/audit?from=0&to=0${query}`);
  await p.waitForFunction(() => globalThis.__fitAudit && globalThis.__fitAudit.done, null, { timeout: 120000 });
  const r = await p.evaluate(() => globalThis.__fitAudit);
  await p.close();
  return { total: r.total, unknown: r.unknown ?? [], lessons: r.lessons ?? [] };
}

async function runSlice(browser, base, w, h, from, to, query) {
  if (to <= from) return { checked: 0, rows: [] };
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.goto(`${base}/audit?from=${from}&to=${to}${query}`);
  // About 0.6 s per card; a whole slice may take long on a slow machine.
  await p.waitForFunction(() => globalThis.__fitAudit && globalThis.__fitAudit.done, null, { timeout: 3 * 3600 * 1000, polling: 2000 });
  const r = await p.evaluate(() => globalThis.__fitAudit);
  await p.close();
  return { checked: r.checked, rows: query.includes('pending=1') ? r.rows.map(x => ({ ...x, pending: true })) : r.rows };
}
