// Usage: node shoot.cjs <file.html> [outDir] [--scale 1|2]
// Measures every .phone frame (must be 360x640, content must not overflow) and saves one PNG per frame (name = data-frame).
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const file = path.resolve(process.argv[2]); const out = process.argv[3] && !process.argv[3].startsWith('--') ? process.argv[3] : path.join(path.dirname(file), 'png');
  const scale = process.argv.includes('--scale') ? Number(process.argv[process.argv.indexOf('--scale') + 1]) : 1;
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: scale });
  await p.goto('file://' + file); await p.waitForTimeout(1200);
  const frames = await p.$$('.phone'); const report = [];
  for (const [i, el] of frames.entries()) {
    const info = await el.evaluate((ph, i) => {
      const box = ph.getBoundingClientRect(); let max = 0, maxR = 0;
      for (const c of ph.querySelectorAll('*')) { const r = c.getBoundingClientRect(); if (r.height && getComputedStyle(c).visibility !== 'hidden') { max = Math.max(max, r.bottom - box.top); maxR = Math.max(maxR, r.right - box.left); } }
      return { frame: ph.dataset.frame || ('frame' + i), w: Math.round(box.width), h: Math.round(box.height), contentBottom: Math.round(max), contentRight: Math.round(maxR), scroll: ph.scrollHeight };
    }, i);
    info.ok = info.w === 360 && info.h === 640 && info.contentBottom <= 641 && info.contentRight <= 361 && info.scroll <= 641;
    await el.screenshot({ path: path.join(out, info.frame + '.png') });
    report.push(info);
  }
  console.log(JSON.stringify(report));
  const bad = report.filter(r => !r.ok); console.log(bad.length ? 'NOT OK: ' + bad.map(r => r.frame).join(', ') : `OK: ${report.length} frames 360x640, no overflow`);
  await b.close();
})();
