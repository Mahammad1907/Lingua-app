// Ölçmə (14 Dec 2026, user + ChatGPT pedagogical review): how much of each unit makes the learner PRODUCE English
// without help. Every task (lesson cards + repeat pool; the retry version is the same kind) is put in one of 6 kinds:
//   Tanıma      — picks from options / matches / places (choice, match, drag)
//   Təkrarlama  — says or writes what was heard (voice with `repeat`, dictation: the answer is the audio)
//   Dəstəkli    — builds from given pieces (write with tiles, letter board or keypad)
//   Yaddaşdan   — one expected sentence from memory (write/voice: exact answer list or a fixed pattern)
//   Sərbəst     — own answer that fits the situation (own data via `own()`, intent goals, or a pattern with an open slot,
//                 or a task with `choices`: the learner picks the content from taught words — 16 Dec 2026)
//                 Report split (not a 7th kind): Məhdud seçimli (`choices`) · Geniş sərbəst (the rest).
//   Spontan     — answers an unexpected question (no task does this yet: the first will be Missiya)
// The main figure is the share of the last three. The script also lists CANDIDATES for two meaning checks
// (a human decides): listening tasks whose Azerbaijani situation may give the audio away, and choice tasks whose
// wrong options share almost nothing with the answer (may be guessable without understanding).
// Usage: node scripts/measure-production.cjs            → table in the console
//        node scripts/measure-production.cjs --write    → also docs/OLCME_ISTEHSAL.md
const fs = require('node:fs'); const path = require('node:path'); const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: 1, target: 9, esModuleInterop: true, resolveJsonModule: true } }).outputText, f);
const { designLessons } = require('../src/data/designLessons.ts');

const KINDS = ['Tanıma', 'Təkrarlama', 'Dəstəkli', 'Yaddaşdan', 'Sərbəst', 'Spontan'];
const FREE = new Set(['Yaddaşdan', 'Sərbəst', 'Spontan']);
// A pattern with a slot for any word(s) — the learner chooses the content (“My favorite food is …”, own name, number).
const OPEN_SLOT = /\\p\{L\}|\[a-z\][+*]|\\w[+*]|\\d[+*{]|\$\{(?:ANY|FOOD_NAME|NAME)\}/;

function kindOf(t) {
  if (['choice', 'match', 'drag'].includes(t.type)) return 'Tanıma';
  if (t.type === 'voice' && t.repeat) return 'Təkrarlama';
  // Dictation: the expected answer is the audio itself (“Eşitdiyin sözü yaz”, an e-mail read aloud).
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9@]+/g, '');
  if (t.audio && t.rule?.answers?.some(a => norm(a) && (norm(a) === norm(t.audio) || norm(t.audio).includes(norm(a)) || norm(a) === norm(t.audio).replace(/at/g, '@').replace(/dot/g, '')))) return 'Təkrarlama';
  if (t.type === 'write' && (t.tiles || t.letters || t.keypad)) return 'Dəstəkli';
  const rules = t.type === 'two' ? (t.fields || []).map(f => f.rule) : t.type === 'profile' ? (t.rows || []).map(r => r.rule).filter(Boolean) : [t.rule];
  if (t.type === 'profile' && !rules.length) return 'Tanıma';
  if (t.choices?.length) return 'Sərbəst';
  const free = rules.some(r => r && (r.goals?.length || (r.pattern && !r.exact) || (r.pattern && OPEN_SLOT.test(r.pattern))));
  return free ? 'Sərbəst' : 'Yaddaşdan';
}

const unitOf = l => Number((/_b(\d+)_/.exec(l.id) || [])[1]);
const SKIP = new Set(['intro', 'teach', 'explain', 'word']);
const rows = {}; const listen = []; const weak = []; const split = {};
const words = s => (s.toLowerCase().match(/[a-z']+/g) || []).filter(w => !['a', 'an', 'the', 'is', "it's", 'i', "i'm", 'you', 'it'].includes(w));
// Instructions that are not a translation of the audio.
const GENERIC_Q = /^(?:nə|necə|hansı|o nə|kim|harada|haradadır|neçə)[^.?]*\?$|(?:nə deyir|nə soruşur|nə cavab|hansıdır|hansı cavab|nə deyirsən|nə deyərsən|nə edirsən|hara|kimdir)\S*\??$/i;
for (const l of designLessons) {
  const u = unitOf(l); if (!u) continue;
  rows[u] = rows[u] || Object.fromEntries(KINDS.map(k => [k, 0]));
  for (const t of [...(l.cards || []), ...(l.pool || [])]) {
    if (!t || SKIP.has(t.type)) continue;
    const k = kindOf(t); rows[u][k]++;
    if (k === 'Sərbəst') { split[u] = split[u] || { limited: 0, open: 0 }; split[u][t.choices?.length ? 'limited' : 'open']++; }
    for (const v of [t, t.review ? { ...t, ...t.review, id: t.id + 'R' } : null]) {
      if (!v) continue;
      // Listening: the audio is heard, but a line of the situation is itself a question/sentence in Azerbaijani.
      if (v.audio && (v.type === 'choice' || v.type === 'voice')) {
        const lines = String(v.prompt || '').split('\n').map(s => s.trim()).filter(Boolean);
        const said = lines.filter(s => /[?“"]/.test(s) && !GENERIC_Q.test(s) && !/[“"][^”"]*[A-Za-z][^”"]*[”"]/.test(s));
        const ansAz = v.type === 'choice' && v.answer && !/[a-z]{3}/i.test(v.answer.replace(/[əğıöüçşİ]/g, '')) ? v.answer : null;
        const leaks = ansAz && v.prompt.toLowerCase().includes(ansAz.toLowerCase().replace(/[?.!]$/, ''));
        if (said.length || leaks) listen.push({ u, id: v.id, type: v.type, audio: v.audio, prompt: v.prompt.replace(/\s+/g, ' '), why: leaks ? 'düz cavab situasiyada yazılıb' : 'situasiyada sual/cümlə var' });
      }
      // Weak options: English options, none of the wrong ones shares a content word with the answer.
      if (v.type === 'choice' && v.options?.length > 1 && v.options.every(o => /^[A-Za-z0-9 ,.'’?!@-]+$/.test(o)) && !v.gap && !v.spots && !v.drawn && !v.map && !v.sheet && !v.menu) {
        const a = new Set(words(v.answer)); const wrong = v.options.filter(o => o !== v.answer);
        if (a.size && wrong.every(o => !words(o).some(w => a.has(w)))) weak.push({ u, id: v.id, prompt: v.prompt.replace(/\s+/g, ' '), options: v.options.join(' / '), answer: v.answer });
      }
    }
  }
}

const pct = (n, d) => d ? Math.round(n * 100 / d) + '%' : '—';
const head = `| Bölmə | ${KINDS.join(' | ')} | Cəmi | **Köməksiz (son 3)** |\n|---|${KINDS.map(() => '---').join('|')}|---|---|`;
const total = Object.fromEntries(KINDS.map(k => [k, 0]));
const lines = Object.keys(rows).sort((a, b) => a - b).map(u => {
  const r = rows[u]; const n = KINDS.reduce((s, k) => s + r[k], 0); const free = KINDS.filter(k => FREE.has(k)).reduce((s, k) => s + r[k], 0);
  KINDS.forEach(k => { total[k] += r[k]; });
  return `| ${u} | ${KINDS.map(k => `${r[k]} (${pct(r[k], n)})`).join(' | ')} | ${n} | **${pct(free, n)}** |`;
});
const N = KINDS.reduce((s, k) => s + total[k], 0); const F = KINDS.filter(k => FREE.has(k)).reduce((s, k) => s + total[k], 0);
lines.push(`| **Cəmi** | ${KINDS.map(k => `${total[k]} (${pct(total[k], N)})`).join(' | ')} | ${N} | **${pct(F, N)}** |`);
const table = [head, ...lines].join('\n');
console.log(table);
const splitTable = `| Bölmə | Sərbəst | Məhdud seçimli | Geniş sərbəst |\n|---|---|---|---|\n` + Object.keys(rows).sort((a, b) => a - b)
  .map(u => { const x = split[u] || { limited: 0, open: 0 }; return `| ${u} | ${x.limited + x.open} | ${x.limited} | ${x.open} |`; }).join('\n');
console.log('\n' + splitTable);
console.log(`\nDinləmə namizədləri: ${listen.length} · Zəif variant namizədləri: ${weak.length}`);

if (process.argv.includes('--write')) {
  const md = `# Ölçmə — istehsal və köməksiz cavab (avtomatik, \`node scripts/measure-production.cjs --write\`)

Hər tapşırıq (dərs + təkrar hovuzu; təkrar versiyası eyni növdür) 6 kateqoriyadan birinə düşür. **Əsas ölçü: son 3-ün payı** (Yaddaşdan + Sərbəst + Spontan).

- **Tanıma** — variant seçir, uyğunlaşdırır, yerləşdirir.
- **Təkrarlama** — eşitdiyini təkrar deyir və ya yazır (diktə).
- **Dəstəkli** — verilmiş söz daşlarından, hərf və ya rəqəm lövhəsindən qurur.
- **Yaddaşdan** — gözlənilən bir cümləni köməksiz deyir/yazır.
- **Sərbəst** — vəziyyətə uyğun öz cavabını verir (öz məlumatı, bir neçə düz ifadə, açıq yer).
- **Spontan** — gözlənilməz suala cavab verir (hələ yoxdur — ilk dəfə Missiya ilə).

${table}

**Sərbəst-in bölgüsü** (7-ci kateqoriya deyil): *Məhdud seçimli* — öyrədilmiş sözlərdən seçir (\`choices\`: çay/qəhvə, rəng, sevir/sevmir); *Geniş sərbəst* — öz məlumatı, açıq yer, bir neçə niyyət.

${splitTable}

## Namizədlər — məna yoxlaması lazımdır (skript yalnız şübhəni tapır)

### Dinləmə: situasiya mətni səsin mənasını aça bilər (${listen.length})
| Bölmə | Tapşırıq | Səs | Situasiya | Niyə |
|---|---|---|---|---|
${listen.map(x => `| ${x.u} | ${x.id} | ${x.audio} | ${x.prompt.replace(/\|/g, '/')} | ${x.why} |`).join('\n')}

### Zəif variantlar: səhv variantların heç biri düz cavabla söz bölüşmür (${weak.length})
| Bölmə | Tapşırıq | Situasiya | Variantlar | Düz |
|---|---|---|---|---|
${weak.map(x => `| ${x.u} | ${x.id} | ${x.prompt.replace(/\|/g, '/')} | ${x.options} | ${x.answer} |`).join('\n')}
`;
  // The human verdicts (section “## Əl ilə yoxlama”) are kept when the file is regenerated.
  const file = path.join(__dirname, '..', 'docs', 'OLCME_ISTEHSAL.md');
  const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const manual = old.includes('\n## Əl ilə yoxlama') ? old.slice(old.indexOf('\n## Əl ilə yoxlama')) : '';
  fs.writeFileSync(file, md.replace('## Namizədlər', (manual ? manual.trim() + '\n\n' : '') + '## Namizədlər'));
  console.log('docs/OLCME_ISTEHSAL.md yazıldı');
}
