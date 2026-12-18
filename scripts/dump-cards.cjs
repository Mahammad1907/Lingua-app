// Prints every card of the lessons whose id contains the given text, with V2 overrides (both units on, nothing waiting), reviews and pools,
// as one line of text fields per card — input for the learner-eye logic audit (docs/ekran-v2/MENTIQ_AUDITI_18DEK.md, 2-ci yoxlama).
// Usage (from the repo root): node scripts/dump-cards.cjs _b3_ > /tmp/full3.txt
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: 1, target: 9, esModuleInterop: true, resolveJsonModule: true, jsx: 2 } }).outputText, f);
const { designLessons } = require(process.cwd()+'/src/data/designLessons.ts');
const { withScreens } = require(process.cwd()+'/src/data/screens/index.ts');
const pick = process.argv[2];
const SKIP = /^(id|number|type|audioKey|key|icon|color|tone|kind|match|written|field|teachCard|pronunciation|reading|screen|place|art|steps|scene|scenes|pattern|placeholder|accept)$/;
const sh = s => String(s).replace(/\s+/g, ' ').trim();
const flat = (v, path, out) => {
  if (v == null) return;
  if (typeof v === 'string') { if (v.trim() && !/^[a-z0-9_@\-.]+$/.test(v)) out.push(`${path}=${sh(v)}`); return; }
  if (typeof v !== 'object') return;
  if (Array.isArray(v)) { if (v.every(x => typeof x === 'string')) { if (v.length) out.push(`${path}=[${v.map(sh).join(' / ')}]`); return; } v.forEach((x,i)=>flat(x, `${path}${i}`, out)); return; }
  for (const [k, x] of Object.entries(v)) { if (/variants/.test(path) && /^(rule|example|answers)$/.test(k)) continue; if (SKIP.test(k) || k === 'review' || k === 'pool') continue; flat(x, path ? `${path}.${k}` : k, out); }
};
const lines = [];
for (const raw of designLessons) {
  if (!raw.id.includes(pick)) continue;
  const l = withScreens(raw, { 1: true, 6: true }, new Set());
  lines.push(`\n## ${l.id} — ${sh(l.title||'')}`);
  const dumpCard = (c, tag) => {
    const out = []; flat(c, '', out);
    lines.push(`[${c.id}${tag}] ${c.type}${c.screen?'/'+c.screen:''} :: ${out.join(' ¦ ')}`);
    if (c.review) { const o2 = []; flat(c.review, '', o2); lines.push(`[${c.id}${tag} REVIEW] :: ${o2.join(' ¦ ')}`); }
  };
  for (const c of l.cards || []) dumpCard(c, '');
  for (const p of l.pool || []) dumpCard(p, ' POOL');
}
console.log(lines.join('\n'));
