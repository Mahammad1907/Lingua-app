// Exports Bölmə N lessons as plain text for an outside quality review (ChatGPT): every card with its situation,
// options, answer, hint, why, wrong-answer explanations, retry version and repeat pool. Names are resolved.
// Usage: node scripts/export-lessons-text.cjs 1 2 3   → docs/yoxlama/bolme1.txt …
const fs = require('node:fs'); const path = require('node:path'); const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: 1, target: 9, esModuleInterop: true, resolveJsonModule: true } }).outputText, f);
const { designLessons } = require('../src/data/designLessons.ts');
const { resolveNames } = require('../src/config/characters.ts');
const SKIP = new Set(['id', 'number', 'type', 'scenes', 'spots', 'drawn', 'pin', 'ring', 'at', 'hintAssists', 'kind', 'review', 'icon', 'context', 'pronunciation', 'speaker', 'pattern', 'flags']);
const sh = v => String(v).replace(/\s+/g, ' ').trim();
function dump(v, ind, out) {
  if (v == null || v === false) return;
  if (Array.isArray(v)) {
    if (v.every(x => typeof x !== 'object')) { out.push(ind + v.map(sh).join(' | ')); return; }
    v.forEach(x => { const o = []; dump(x, ind + '  ', o); if (o.length) { o[0] = ind + '- ' + o[0].trimStart(); out.push(...o); } });
    return;
  }
  if (typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) {
      if (SKIP.has(k) || x == null || x === false) continue;
      if (typeof x !== 'object') out.push(`${ind}${k}: ${sh(x)}`);
      else { const o = []; dump(x, ind + '  ', o); if (o.length) out.push(`${ind}${k}:`, ...o); }
    }
    return;
  }
  out.push(ind + sh(v));
}
const card = (c, tag) => { const o = [`### ${c.id}${tag} · ${c.type}${c.title ? ' · ' + sh(c.title) : ''}`]; dump(resolveNames(c), '', o); return o.join('\n'); };
for (const n of process.argv.slice(2)) {
  const out = [`# BilTalk · Bölmə ${n} — dərslərin tam mətni (avtomatik ixrac, ${new Date().toISOString().slice(0, 10)})`];
  for (const l of designLessons.filter(l => l.unit === Number(n) || new RegExp(`_b${n}_`).test(l.id))) {
    out.push('', `## ${l.id} — ${sh(l.title)}`);
    for (const c of l.cards || []) {
      if (!c) continue;
      out.push('', card(c, ''));
      if (c.review) out.push('', card({ ...c, ...c.review, id: c.id }, ' (TƏKRAR VERSİYASI)'));
    }
    for (const c of l.pool || []) out.push('', card(c, ' (TƏKRAR HOVUZU)'));
  }
  const f = path.join(__dirname, '..', 'docs', 'yoxlama', `bolme${n}.txt`);
  fs.writeFileSync(f, out.join('\n') + '\n'); console.log(f, out.length, 'sətir');
}
