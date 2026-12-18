// Collects every pronunciation-bearing field from all lessons (with V2 overrides, reviews, pools) and glossaries.
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: 1, target: 9, esModuleInterop: true, resolveJsonModule: true, jsx: 2 } }).outputText, f);
const root = process.cwd();
const { designLessons } = require(root+'/src/data/designLessons.ts');
const { withScreens } = require(root+'/src/data/screens/index.ts');
const out = [];
const KEYS = ['pronunciation','reading','stress','ipa'];
const walk = (v, loc, parent) => {
  if (!v || typeof v !== 'object') return;
  if (Array.isArray(v)) { v.forEach((x,i)=>walk(x, `${loc}[${i}]`)); return; }
  const has = KEYS.filter(k => typeof v[k] === 'string' && v[k].trim());
  if (has.length) {
    out.push({ loc, type: v.type, word: v.word ?? v.en ?? v.text ?? v.audio ?? null, ...Object.fromEntries(has.map(k=>[k, v[k]])), note: v.note, phrase: parent });
  }
  for (const [k,x] of Object.entries(v)) {
    if (k === 'repeat' && x && typeof x === 'object') { if (x.reading||x.stress) out.push({ loc: loc+'.repeat', type:'repeat', word: v.audio ?? null, reading: x.reading, stress: x.stress, note: x.note }); continue; }
    walk(x, `${loc}.${k}`);
  }
};
const seen = new Set();
for (const raw of designLessons) {
  const l = withScreens(raw, { 1: true, 6: true }, new Set());
  walk({ cards: l.cards, pool: l.pool, vocabulary: l.vocabulary }, l.id);
}
for (let u=1; u<=6; u++) {
  const p = `${root}/src/data/unit${u}/glossary.ts`;
  if (!fs.existsSync(p)) continue;
  const g = require(p);
  for (const [name, obj] of Object.entries(g)) if (obj && typeof obj==='object' && !Array.isArray(obj)) for (const [w, e] of Object.entries(obj)) if (e && e.reading) out.push({ loc: `glossary${u}.${name}`, type:'gloss', word: w, reading: e.reading });
}
// dedupe identical (loc)
const res = out.filter(o => { const k = o.loc+'|'+(o.reading||'')+'|'+(o.pronunciation||''); if (seen.has(k)) return false; seen.add(k); return true; });
fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1));
console.log(res.length, 'records');
const by = {}; res.forEach(r => { const k = Object.keys(r).filter(k=>KEYS.includes(k)).join('+'); by[k]=(by[k]||0)+1; }); console.log(by);
