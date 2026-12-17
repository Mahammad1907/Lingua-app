#!/usr/bin/env node
// Ekran sığması — avtomatik qoruyucu (17 Dec 2026, owner: “gələcəkdə yeni ekranlarda sürüşmə, məzmunun kəsilməsi və
// düymələrin örtülməsi aşkar edilsin”). Runs the app's own screen check (src/app/audit.tsx — every card of every lesson,
// main and review version, fitted exactly as on a phone) in a browser at five phone sizes, on a web export:
//
//   CI=1 EXPO_OFFLINE=1 npx expo export --platform web --output-dir /tmp/web
//   node scripts/audit-fit.cjs /tmp/web [--sizes 360x640,375x667] [--pages 4] [--json out.json]
//   node scripts/audit-fit.cjs --compare out.json      (only compare saved results with the known list)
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
const VALUED = new Set(['--sizes', '--pages', '--json', '--compare']);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const dist = args.find((a, i) => !a.startsWith('--') && !VALUED.has(args[i - 1]));
const SIZES = opt('sizes', '360x640,360x740,375x667,390x844,430x932').split(',').map(s => s.split('x').map(Number));
const PAGES = Number(opt('pages', 4));
const known = JSON.parse(fs.readFileSync(path.join(__dirname, 'lib', 'fit-known.json'), 'utf8'));
const keyOf = (size, r) => `${size} ${r.lessonId} ${r.id}${r.variant === 'review' ? ' (2-ci variant)' : ''}`;

if (opt('compare')) compare(JSON.parse(fs.readFileSync(opt('compare'), 'utf8')));
else if (!dist || !fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('İstifadə: node scripts/audit-fit.cjs <web export qovluğu> [--sizes 360x640,...] [--pages 4] [--json fayl] | --compare fayl');
  process.exit(2);
} else run().catch(e => { console.error(e); process.exit(2); });

async function run() {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { console.error('playwright yoxdur: npm install --no-save playwright'); process.exit(2); }
  const server = serve(path.resolve(dist));
  await new Promise(res => server.listen(0, res));
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  const total = await countRuns(browser, base);
  const results = {};
  for (const [w, h] of SIZES) {
    const size = `${w}x${h}`; const t0 = Date.now(); const step = Math.ceil(total / PAGES);
    const parts = await Promise.all(Array.from({ length: PAGES }, (_, i) => runSlice(browser, base, w, h, i * step, Math.min(total, (i + 1) * step))));
    results[size] = { checked: parts.reduce((a, p) => a + p.checked, 0), rows: parts.flatMap(p => p.rows) };
    console.log(`${size}: ${results[size].checked} ekran, ${results[size].rows.length} problem (${Math.round((Date.now() - t0) / 1000)} s)`);
  }
  await browser.close(); server.close();
  if (opt('json')) fs.writeFileSync(opt('json'), JSON.stringify(results, null, 1));
  compare(results);
}

/** Saved or fresh results against fit-known.json: a new failing card is an error; a fixed one is reported. */
function compare(results) {
  const sizes = Object.keys(results); const seen = new Set(); const fresh = [];
  for (const size of sizes) for (const r of results[size].rows) {
    const k = keyOf(size, r); seen.add(k);
    if (!known[k]) fresh.push(`${k} (${r.title}): ${describe(r)}`);
  }
  const mine = Object.keys(known).filter(k => sizes.includes(k.split(' ')[0]));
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
async function countRuns(browser, base) {
  const p = await browser.newPage();
  await p.goto(`${base}/audit?from=0&to=0`);
  await p.waitForFunction(() => globalThis.__fitAudit && globalThis.__fitAudit.done, null, { timeout: 120000 });
  const n = await p.evaluate(() => globalThis.__fitAudit.total);
  await p.close();
  return n;
}

async function runSlice(browser, base, w, h, from, to) {
  if (to <= from) return { checked: 0, rows: [] };
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.goto(`${base}/audit?from=${from}&to=${to}`);
  // About 0.6 s per card; a whole slice may take long on a slow machine.
  await p.waitForFunction(() => globalThis.__fitAudit && globalThis.__fitAudit.done, null, { timeout: 3 * 3600 * 1000, polling: 2000 });
  const r = await p.evaluate(() => globalThis.__fitAudit);
  await p.close();
  return { checked: r.checked, rows: r.rows };
}
