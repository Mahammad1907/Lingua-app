// Hesabat (18 Dec 2026, user): Duolingo-ya oxşar köhnə ekranların payı — docs/EKRAN_YENILEME_PLANI.md.
// Hədəf: sonda 0%. Qalan yeganə köhnə format yeni söz ekranıdır (word, teach); intro və explain tapşırıq deyil (sayılmır).
// Yalnız hesabat verir, heç vaxt səhv vermir (check-all-a daxil deyil: adı check- ilə başlamır).
//   node scripts/report-old-screens.cjs
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const { designLessons } = require('../src/data/designLessons.ts');

const KEPT = new Set(['word', 'teach']);          // yeni söz ekranı — qalır
const NOT_TASK = new Set(['intro', 'explain']);   // giriş və müəllim izahı — tapşırıq deyil
/** New mechanics: a task is new when it uses one of them (grows with every pilot). */
const isNew = t => Boolean(t.situation);

const units = {};
for (const l of designLessons) {
  const unit = (l.id.match(/_b(\d+)_/) || [])[1] || '?';
  const u = units[unit] ||= { old: 0, fresh: 0, kept: 0, types: {} };
  for (const c of l.cards || []) {
    if (NOT_TASK.has(c.type)) continue;
    if (KEPT.has(c.type)) { u.kept++; continue; }
    if (isNew(c)) { u.fresh++; continue; }
    u.old++; u.types[c.type] = (u.types[c.type] || 0) + 1;
  }
}
let old = 0, all = 0;
console.log('Köhnə formatlı tapşırıqlar (söz ekranları xaric):');
for (const [k, u] of Object.entries(units).sort()) {
  const n = u.old + u.fresh; old += u.old; all += n;
  const types = Object.entries(u.types).sort((a, b) => b[1] - a[1]).map(([t, c]) => `${t} ${c}`).join(', ');
  console.log(`  Bölmə ${k}: ${u.old}/${n} köhnə (${n ? Math.round(100 * u.old / n) : 0}%) · yeni ${u.fresh} · söz ekranı ${u.kept} — ${types}`);
}
console.log(`Cəmi: ${old}/${all} köhnə (${all ? Math.round(100 * old / all) : 0}%). Hədəf: 0%.`);
