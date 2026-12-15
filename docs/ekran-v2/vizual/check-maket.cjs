// Mockup layout check (15 Dec 2026, v2 after review). Usage: node check-maket.cjs <file.html> [outDir]
// Static pass runs with prefers-reduced-motion; an animated pass then samples 6 moments of the demo. For every .phone frame:
//  - 360×640; every image loaded (naturalWidth > 0);
//  - every [data-k] box inside the phone and inside its nearest [data-clip] ancestor; every [data-clip] ≥ 150 px high;
//  - no two [data-k] boxes overlap in layout (unless one contains the other), and no [data-k] box is painted over
//    by another [data-k] box (elementsFromPoint sampling on a 5×5 grid);
//  - no text leaf overflows its box (width or height) and no text is cut with an ellipsis.
// Saves one PNG per frame (name = data-frame). Exit 1 on any problem.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const file = path.resolve(process.argv[2]); const out = process.argv[3] || path.join(path.dirname(file), 'png');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1200 }, reducedMotion: 'reduce' });
  await p.goto('file://' + file, { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
  const frames = await p.$$('.phone'); let bad = 0;
  for (const el of frames) {
    await el.scrollIntoViewIfNeeded();
    const r = await el.evaluate(ph => {
      const T = 1; const box = e => e.getBoundingClientRect();
      const name = e => { const t = e.textContent.trim(); const i = e.tagName === 'IMG' ? e : e.querySelector('img');
        return (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : e.tagName) + (t ? ` "${t.slice(0, 18)}"` : i ? ` [${(i.getAttribute('src') || '').split('/').pop()}]` : ''); };
      const inside = (a, c) => a.left >= c.left - T && a.top >= c.top - T && a.right <= c.right + T && a.bottom <= c.bottom + T;
      const P = box(ph); const errs = [];
      if (Math.round(P.width) !== 360 || Math.round(P.height) !== 640) errs.push(`size ${P.width}x${P.height}`);
      for (const i of ph.querySelectorAll('img')) if (!i.complete || !i.naturalWidth) errs.push(`image not loaded: ${i.getAttribute('src')}`);
      for (const c of ph.querySelectorAll('[data-clip]')) if (box(c).height < 150) errs.push(`scene too low: ${Math.round(box(c).height)} px ${name(c)}`);
      const ks = [...ph.querySelectorAll('[data-k]')];
      for (const k of ks) {
        const a = box(k);
        if (!inside(a, P)) errs.push(`outside phone: ${name(k)}`);
        const clip = k.parentElement.closest('[data-clip]');
        if (clip && ph.contains(clip) && !inside(a, box(clip))) errs.push(`cut by scene: ${name(k)}`);
        // painted overlap: sample points of k; the topmost [data-k] there must be k itself or inside k
        for (let gx = 1; gx <= 5; gx++) for (let gy = 1; gy <= 5; gy++) {
          const x = a.left + a.width * gx / 6, y = a.top + a.height * gy / 6;
          const top = document.elementFromPoint(x, y); const owner = top && top.closest('[data-k]');
          if (owner && owner !== k && !k.contains(owner) && !owner.contains(k) && ph.contains(owner)) { errs.push(`painted over: ${name(k)} under ${name(owner)}`); gx = gy = 9; }
        }
      }
      for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) {
        const A = ks[i], B = ks[j]; if (A.contains(B) || B.contains(A)) continue;
        const a = box(A), c = box(B);
        const w = Math.min(a.right, c.right) - Math.max(a.left, c.left), h = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
        if (w > T && h > T) errs.push(`overlap ${Math.round(w)}×${Math.round(h)}: ${name(A)} ↔ ${name(B)}`);
      }
      // every element that holds text directly
      for (const e of ph.querySelectorAll('*')) {
        if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
        const cs = getComputedStyle(e);
        if (cs.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) errs.push(`text cut (…): ${name(e)}`);
        if (cs.display !== 'inline' && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2)) errs.push(`text overflow: ${name(e)} ${e.scrollWidth}/${e.clientWidth} × ${e.scrollHeight}/${e.clientHeight}`);
        const own = e.closest("[data-k]"); if (own && own !== e && cs.display !== "inline" && !inside(box(e), box(own))) errs.push(`text leaves box: ${name(e)} in ${name(own)}`);
      }
      return { frame: ph.dataset.frame, errs: [...new Set(errs)] };
    });
    await el.screenshot({ path: path.join(out, r.frame + '.png') });
    console.log(r.errs.length ? `NOT OK ${r.frame}:\n  ` + r.errs.join('\n  ') : `OK ${r.frame}`); bad += r.errs.length;
  }
  // Animated pass (review item 12): with motion on, sample a few moments; every [data-k] must stay inside its scene and the phone.
  const pm = await b.newPage({ viewport: { width: 1600, height: 1200 } });
  await pm.goto('file://' + file, { waitUntil: 'networkidle' });
  let t0 = 0;
  for (const t of [600, 1400, 2600, 4000, 5500, 7500]) {
    await pm.waitForTimeout(t - t0); t0 = t;
    const errs = await pm.$$eval('.phone', phs => phs.flatMap(ph => {
      const T = 1, box = e => e.getBoundingClientRect(), P = box(ph), out = [];
      const inside = (a, c) => a.left >= c.left - T && a.top >= c.top - T && a.right <= c.right + T && a.bottom <= c.bottom + T;
      for (const k of ph.querySelectorAll('[data-k], .scene img:not(.bg)')) {
        const a = box(k); const clip = k.parentElement.closest('[data-clip]');
        if (!inside(a, P)) out.push(`${ph.dataset.frame}: moves outside phone: ${k.className || k.tagName} ${(k.getAttribute('src') || '').split('/').pop()}`);
        else if (clip && !inside(a, box(clip))) out.push(`${ph.dataset.frame}: moves outside scene: ${k.className || k.tagName} ${(k.getAttribute('src') || '').split('/').pop()}`);
      }
      return out;
    }));
    for (const e of new Set(errs)) { console.log(`NOT OK at ${t} ms — ${e}`); bad++; }
  }
  console.log(bad ? '' : 'OK animated pass (6 moments)');
  await b.close(); process.exit(bad ? 1 : 0);
})();
