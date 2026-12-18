// A quote that someone WRITES (“Qız mesajda yazır: “…””) is a message (27 Nov 2026, rule 6): the lesson screen shows it
// as a chat, so such a task must not also carry sound (audio) — and a character never writes the placeholder “[ad]”
// for their own name (it is the learner's slot); they write their own name ({NE:G}, {NE:B}).
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const lessons = ['1', '2', '3', '4'].flatMap(u => { const m = require(`../src/data/unit${u}/index.ts`); return [...(m[`unit${u}Lessons`] ?? []), ...(m[`unit${u}Exam`] ?? [])]; });
const problems = []; let n = 0;
for (const lesson of lessons) for (const card of [...(lesson.cards ?? []), ...(lesson.pool ?? [])]) for (const t of [card, card.review].filter(Boolean)) {
  // The mascot teaches; it never speaks a line in “Kim nə dedi?” (27 Nov 2026, user) — the people do.
  for (const r of t.rows ?? []) if (r.from === 'M') problems.push(`${lesson.id} · ${t.id}: “${r.en}” maskotun dilindədir — personaj olmalıdır`);
  // Every line in “Kim nə dedi?” has its own speaker (27 Nov 2026, user: the boy appeared twice in one task).
  // Not for “Söhbəti sırala” (mode 'order', 3 Dec 2026): that is a real two-person talk, the speakers take turns.
  // A one-time person (from 'other') is told apart by the voice the data writes (18 Dec 2026, MENTIQ_AUDITI X-1):
  // 'other/strangerF', 'other/strangerM' and 'other/strangerM2' (a third stranger, 18 Dec 2026) are different people; 'other' with no voice is one more.
  const froms = (t.rows ?? []).filter(r => r.from).map(r => r.from === 'other' && r.voice ? `other/${r.voice}` : r.from);
  // “Söhbəti sırala” is a real talk (3 Dec 2026, user): turns alternate (nobody speaks twice in a row) and at most three
  // people take part — four different avatars gave the order away.
  if ((t.mode ?? card.mode) === 'order') {
    if (froms.some((f, i) => i > 0 && f === froms[i - 1])) problems.push(`${lesson.id} · ${t.id}: söhbətdə eyni adam ard-arda danışır (${froms.join(', ')})`);
    if (new Set(froms).size > 3) problems.push(`${lesson.id} · ${t.id}: söhbətdə ${new Set(froms).size} danışan var — 2 (ən çox 3) olmalıdır (${froms.join(', ')})`);
  }
  if ((t.mode ?? card.mode) !== 'order' && new Set(froms).size !== froms.length) problems.push(`${lesson.id} · ${t.id}: eyni personaj iki sətirdə danışır (${froms.join(', ')})`);
  if (typeof t.prompt !== 'string') continue;
  const line = t.prompt.split('\n').find(l => /“[^”]+”/.test(l) && /(deyir|yazır|soruşur|edir)\s*:/.test(l));
  if (!line || !/(mesaj|yazır|yazıb|yazdı)/i.test(line)) continue;
  n++;
  const quote = line.match(/“([^”]+)”/)[1];
  if (t.audio) problems.push(`${lesson.id} · ${t.id}: yazılı mesajın səsi (audio) var`);
  if (/^(Qız|Oğlan)/.test(line) && /\[ad\]/.test(quote) && /(I’m|I'm|name is)\s*\[ad\]/.test(quote)) problems.push(`${lesson.id} · ${t.id}: personaj öz adı yerinə “[ad]” yazır`);
}
// The mascot is the teacher: no task screen may show it as a speaker (28 Nov 2026, user: “maskot şəkilidi ekranların çoxunda”).
{
  const src = fs.readFileSync(require.resolve('../src/components/design/DesignLesson.tsx'), 'utf8');
  const body = src.slice(src.indexOf('const quoteWho'), src.indexOf('const lines = task.prompt') > 0 ? src.length : src.length);
  for (const bad of [/mascot' \? 'M'/, /SayBubble who="M"/, /<Avatar who="M"/]) if (bad.test(src)) problems.push(`DesignLesson.tsx: tapşırıq ekranında maskot danışan kimi göstərilir (${bad})`);
  void body;
}
if (problems.length) { console.error(problems.join('\n')); console.error(`✗ ${problems.length} yazılı mesaj problemi`); process.exit(1); }
console.log(`PASS: written quotes — ${n} message tasks shown as chat, no sound, characters write their own names.`);
