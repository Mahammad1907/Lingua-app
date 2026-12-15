#!/usr/bin/env node
// İki sıranın qayda nəticələrini müqayisə edir: hansı pozuntu yox oldu, hansı YENİ yarandı.
//   node a_diff.cjs <movesBefore> <movesAfter> [fixVariant]   məs.: node a_diff.cjs none F ; node a_diff.cjs ACE ACEF alt
'use strict';
const { execFileSync } = require('child_process'); const path = require('path');
const [b, a, fx] = process.argv.slice(2);
const run = (mv) => { let out; try { out = execFileSync('node', [path.join(__dirname, 'a_rules.cjs'), ...(mv === 'none' ? [] : ['--moves', mv]), '--json'], { env: { ...process.env, A_FIX: fx || 'plan' }, maxBuffer: 1e8 }).toString(); } catch (e) { out = e.stdout.toString(); } return JSON.parse(out.replace(/^[^{]*/, '')); };
const key = (r, it) => `${r.id}|${it.scope}|${(it.ids || []).join(',')}|${it.value}`;
const X = run(b); const Y = run(a);
const sum = (R, lvl) => R.results.filter((r) => r.level === lvl).reduce((s, r) => s + r.n, 0);
console.log(`${b} -> ${a} (${fx || 'plan'}): MUST ${sum(X, 'must')} -> ${sum(Y, 'must')}, TÖVSİYƏ ${sum(X, 'warn')} -> ${sum(Y, 'warn')}`);
for (const r of Y.results) {
  const old = new Set((X.results.find((x) => x.id === r.id).items || []).map((it) => key(r, it)));
  const neu = (r.items || []).filter((it) => !old.has(key(r, it)));
  const gone = (X.results.find((x) => x.id === r.id).items || []).filter((it) => !new Set((r.items || []).map((i) => key(r, i))).has(key(r, it)));
  if (neu.length || gone.length) console.log(`${r.id} ${r.level}: ${r.n} | YENİ: ${neu.map((i) => `${i.scope}:${(i.ids || []).join('+')}(${i.value})`).join(' ; ') || '-'} | GEDƏN: ${gone.map((i) => `${i.scope}:${(i.ids || [])[0] || ''}`).join(' ; ') || '-'}`);
}
