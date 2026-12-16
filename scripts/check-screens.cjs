// V2 screens pilot (16 Dec 2026, src/data/screens + src/config/screensPilot.ts). Codex review (CODEX_MUZAKIRE_6_EKRAN.md):
// 1. An override keeps the old card's id, number (the lesson order may move it afterwards, lessonOrder.ts) and hintAssists, replaces only a card that exists, and never changes
//    which tasks a lesson requires / leaves optional (T4 B) — compared with the same lessons built with the switch off.
// 2. R1 (Oxu və et) is reading: no sound before the answer (no audio, heard or speaker), every guest has a note slot,
//    every answer is one of the notes, every chat option is one of the chat's messages, and wrong variants name real
//    options / guests. A deliberately broken copy must fail (the check is tested on itself).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');
const { SCREEN_OVERRIDES, REPLACED_CARDS, withScreens } = require('../src/data/screens/index.ts');
const { SCREENS_ON } = require('../src/config/screensPilot.ts');

function r1Problems(id, t) {
  const out = [];
  const where = id;
  if (t.audio || t.heard || t.speaker) out.push(`${where}: R1 cavabdan əvvəl səs vermir (audio / heard / speaker olmaz)`);
  if (t.screen === 'R1.kime') {
    if (t.type !== 'drag' || !t.guests) out.push(`${where}: R1.kime = drag + guests`);
    else {
      for (const p of t.people) {
        if (!t.guests[p.id]) out.push(`${where}: ${p.id} qonağının şəkli yoxdur`);
        if (!t.chips.includes(t.answers[p.id])) out.push(`${where}: ${p.id} cavabı qeydlərdən deyil`);
      }
      if (new Set(Object.values(t.answers)).size !== t.people.length) out.push(`${where}: hər qonağa ayrı qeyd`);
      for (const v of t.variants) if (v.field && !t.people.some(p => p.id === v.field)) out.push(`${where}: variant “${v.field}” qonağı yoxdur`);
      // Every guest has its own direction for a wrong note (R1: the direction, never the answer).
      for (const p of t.people) if (!t.variants.some(v => v.field === p.id)) out.push(`${where}: ${p.id} qonağı üçün səhv izahı yoxdur`);
    }
  } else if (t.screen === 'R1.cavabsiz') {
    const lines = t.chatPick?.lines.map(l => l.text) ?? [];
    if (t.type !== 'choice' || !lines.length) out.push(`${where}: R1.cavabsiz = choice + chatPick`);
    if (JSON.stringify([...t.options].sort()) !== JSON.stringify([...lines].sort())) out.push(`${where}: variantlar = çatın mesajları`);
    if (!lines.includes(t.answer)) out.push(`${where}: cavab çatın mesajı deyil`);
    for (const v of t.variants) if ('option' in v.match && !t.options.includes(v.match.option)) out.push(`${where}: variant “${v.match.option}” mesajı yoxdur`);
    for (const o of t.options) if (o !== t.answer && !t.variants.some(v => v.match.option === o)) out.push(`${where}: “${o}” mesajı üçün səhv izahı yoxdur`);
  } else out.push(`${where}: naməlum ekran “${t.screen}”`);
  return out;
}

const errors = [];
let r1 = 0;
// 1. Overrides: every one replaced a real card, kept its id / number, and progress is the same as with the switch off.
for (const [unit, list] of Object.entries(SCREEN_OVERRIDES)) {
  if (!SCREENS_ON[unit]) continue;
  for (const id of Object.keys(list)) {
    const at = [...REPLACED_CARDS.keys()].find(k => k.endsWith(`|${id}`));
    if (!at) { errors.push(`screens: ${id} köhnə kartı tapılmadı (Bölmə ${unit})`); continue; }
    const lesson = designLessons.find(l => l.id === at.split('|')[0]);
    const card = lesson.cards.find(c => c.id === id) ?? lesson.pool?.find(c => c.id === id);
    const old = REPLACED_CARDS.get(at);
    if (!card?.screen) errors.push(`${id}: tətbiqdə V2 ekranı görünmür`);
    if (card && card.id !== old.id) errors.push(`${id}: id dəyişib`);
  }
}
for (const lesson of designLessons) {
  const old = c => REPLACED_CARDS.get(`${lesson.id}|${c.id}`) ?? c;
  const raw = { ...lesson, cards: lesson.cards.map(old), ...(lesson.pool ? { pool: lesson.pool.map(old) } : {}) };
  if (JSON.stringify(L.lessonTaskIds({ ...lesson, cards: lesson.pool ?? [] })) !== JSON.stringify(L.lessonTaskIds({ ...raw, cards: raw.pool ?? [] })))
    errors.push(`${lesson.id}: pool-un məcburi/könüllü tapşırıqları dəyişib (T4 B)`);
  const a = L.lessonTaskIds(lesson); const b = L.lessonTaskIds(raw);
  if (JSON.stringify(a) !== JSON.stringify(b)) errors.push(`${lesson.id}: məcburi/könüllü tapşırıqlar dəyişib (T4 B)`);
  for (const c of [...lesson.cards, ...(lesson.pool ?? [])]) {
    if (!L.isTask(c) || !c.screen) continue;
    r1++;
    errors.push(...r1Problems(`${lesson.id} ${c.id}`, c));
    if (c.review) errors.push(...r1Problems(`${lesson.id} ${c.id} (təkrar)`, L.reviewTask(lesson, c.id)));
  }
}
if (Object.values(SCREENS_ON).some(Boolean)) assert.ok(r1 >= 2, `V2 ekranları tapılmadı (${r1})`);

// The check catches what it should (a broken copy of the first R1 tasks must fail).
const kime = designLessons.flatMap(l => l.cards).find(c => c.screen === 'R1.kime');
const chat = designLessons.flatMap(l => l.cards).find(c => c.screen === 'R1.cavabsiz');
if (kime) {
  assert.ok(r1Problems('test', { ...kime, audio: 'Hello!' }).length, 'R1-də səs tutulmalıdır');
  assert.ok(r1Problems('test', { ...kime, answers: { ...kime.answers, [kime.people[0].id]: 'Hi!' } }).length, 'qeyd olmayan cavab tutulmalıdır');
}
if (chat) assert.ok(r1Problems('test', { ...chat, answer: 'Bye!' }).length, 'çatda olmayan cavab tutulmalıdır');
// Switch on → only the listed cards change, keeping id, number and hintAssists; switch off → the lesson file as it is.
const { unit1Lessons } = require('../src/data/unit1/index.ts');
for (const raw of unit1Lessons) {
  const on = withScreens(raw);
  raw.cards.forEach((c, i) => {
    const o = on.cards[i];
    if (SCREEN_OVERRIDES[1][c.id] && SCREENS_ON[1]) {
      if (o.id !== c.id || o.number !== c.number || Boolean(o.hintAssists) !== Boolean(c.hintAssists)) errors.push(`${c.id}: id / nömrə / hintAssists köhnə kartdan gəlmir`);
    } else assert.equal(o, c, `${c.id}: override olmayan kart toxunulmaz qalır`);
  });
  const was = SCREENS_ON[1]; SCREENS_ON[1] = false;
  assert.deepEqual(withScreens(raw), raw, `${raw.id}: açar söndürüləndə dərs faylı olduğu kimi qalır`);
  SCREENS_ON[1] = was;
}
if (chat) assert.ok(r1Problems('test', { ...chat, options: [...chat.options.slice(1), 'Bye!'] }).length, 'çatda olmayan variant tutulmalıdır');
if (kime) assert.ok(r1Problems('test', { ...kime, variants: kime.variants.slice(1) }).length, 'izahı olmayan qonaq tutulmalıdır');

if (errors.length) { console.error(`check-screens: ${errors.length} FAIL\n  ${errors.join('\n  ')}`); process.exit(1); }
console.log(`check-screens: ok — ${r1} V2 tapşırığı (R1), irəliləmə köhnə ID ilə eynidir`);
