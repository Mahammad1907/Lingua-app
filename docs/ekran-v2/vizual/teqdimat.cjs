// Presentation PNGs of the V2 mockups (16 Dec 2026). Usage: node teqdimat.cjs
// Renders every .phone frame of v3/{S1,S2,S3,L1,R1,W1}.html (reduced motion = the static look) and composes:
//   v3/teqdimat/00_alti_ekran.png        — the first frame of each screen (the 6 new screens)
//   v3/teqdimat/01_kohne_vs_yeni.png     — round-1 mockup (v3/png_kohne/<S>-yeni.png) next to the new first frame
//   v3/teqdimat/0N_<S>_butun_kadrlar.png — every frame of one screen, 4 per row, frame name above each
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const V3 = path.join(__dirname, 'v3'); const OUT = path.join(V3, 'teqdimat');
const SCREENS = [['S1', 'S1 Danış — İlora'], ['S2', 'S2 Soruş və et — Tessa'], ['S3', 'S3 Mini dialoq'],
  ['L1', 'L1 Dinlə və et — çay'], ['R1', 'R1 Oxu və et — qeydlər'], ['W1', 'W1 Yaz — səsli mesaj']];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const page = (title, cols, cells) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
body{margin:0;background:#F6F7FB;font:700 17px/1.3 "DejaVu Sans",system-ui,sans-serif;color:#1C1A2E}
main{padding:16px 16px 20px;display:inline-block}h1{font-size:26px;margin:0 0 14px;letter-spacing:.2px}
.g{display:grid;grid-template-columns:repeat(${cols},360px);gap:18px 14px}.c b{display:block;margin:0 0 6px;font-size:16px;white-space:nowrap}
.c img{width:360px;height:640px;display:block;border-radius:18px}</style></head><body><main><h1>${esc(title)}</h1><div class="g">${
  cells.map(([label, src]) => `<div class="c"><b>${esc(label)}</b><img src="file://${src}"></div>`).join('')}</div></main></body></html>`;

(async () => {
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'teq-'));
  const b = await chromium.launch();
  const shots = {};
  for (const [s] of SCREENS) {
    const p = await b.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await p.goto('file://' + path.join(V3, s + '.html'), { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
    shots[s] = [];
    for (const el of await p.$$('.phone')) {
      const name = await el.getAttribute('data-frame'); const f = path.join(tmp, name + '.png');
      await el.scrollIntoViewIfNeeded(); await el.screenshot({ path: f }); shots[s].push([name, f]);
    }
    await p.close();
  }
  const compose = async (file, title, cols, cells, scale = 1.2) => {
    const p = await b.newPage({ viewport: { width: 400, height: 400 }, deviceScaleFactor: scale });
    const html = path.join(tmp, 'c.html'); fs.writeFileSync(html, page(title, cols, cells));
    await p.goto('file://' + html, { waitUntil: 'load' }); await p.waitForTimeout(300);
    await (await p.$('main')).screenshot({ path: path.join(OUT, file) }); await p.close();
    // 256-colour palette like the earlier presentation PNGs (keeps the repo small: ~0.5–1 MB each)
    require('child_process').execFileSync('python3', ['-c', 'import sys;from PIL import Image;f=sys.argv[1];Image.open(f).convert("RGB").quantize(256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG).save(f,optimize=True)', path.join(OUT, file)]);
    console.log('wrote', file, `(${cells.length} frames)`);
  };
  await compose('00_alti_ekran.png', 'BilTalk V2 — 6 yeni ekran (pilot, 2-ci raund)', 3, SCREENS.map(([s, t]) => [t, shots[s][0][1]]), 2);
  await compose('01_kohne_vs_yeni.png', 'Köhnə maket (1-ci raund) və yeni (2-ci raund)', 4,
    SCREENS.flatMap(([s]) => [[`${s} — köhnə maket`, path.join(V3, 'png_kohne', s + '-yeni.png')], [`${s} — yeni`, shots[s][0][1]]]), 1.4);
  for (const [i, [s, t]] of SCREENS.entries())
    await compose(`0${i + 2}_${s}_butun_kadrlar.png`, `${t} — bütün kadrlar (${shots[s].length})`, 4, shots[s]);
  await b.close(); fs.rmSync(tmp, { recursive: true, force: true });
})();
