// Also: every accepted answer (not only the first) counts as shown to the learner (review, 14 Nov 2026).
// Rule (user, 13 Nov 2026): no task may show or ask for an English word that was not taught before it.
// "Taught" = the word appears on an earlier Yeni söz / Öyrən card of this lesson (word, example, structure)
// or in any earlier lesson. Notes do not count: a word mentioned only in a note is not taught.
// Retry versions run after the whole lesson, so they may use anything taught in the lesson.
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');

// Words that are not vocabulary: placeholders and the learner's own name slot.
const { GLOSSARY } = require('../src/data/unit1/glossary.ts');
// Yeni söz vurğusu (Bölmə 5+, 8 Dec 2026): a word taught by highlighting inside a task (its vocabulary teachCard is the task).
const { freshProblems } = require('./lib/fresh-words.cjs');
const { words, teaches, collectLessonNames, untaughtWords } = require('./lib/taught-words.cjs');
const textsOf = (value, out = []) => {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach(v => textsOf(v, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) if (!['review', 'id', 'scenes', 'pronunciation', 'reading', 'icon', 'speaker', 'from'].includes(k)) textsOf(v, out);
  return out;
};
const GLOSS = new Set(Object.keys(GLOSSARY).flatMap(k => words(k)));
// English text = it has letters and at least one word from the English glossary (Azerbaijani options are skipped).
// “on” is also Azerbaijani (on bir = eleven): inside Azerbaijani explanations and hints (izah, ipucu) it alone does not
// make a text English; any other glossary word does. Options, tiles, answers etc. count it as usual.
// (Before Bölmə 5 Dərs 3, 8 Dec 2026, “on” was not in the glossary at all, so this finds strictly more than before.)
const BOTH = new Set(['on']);
const english = (text, label) => /[a-z]/i.test(text || '') && !/[əğıöüşçƏĞİÖÜŞÇ]/.test(text)
  && words(text).some(w => GLOSS.has(w) && !(BOTH.has(w) && (label === 'izah' || label === 'ipucu')));

function asks(t) {
  const out = [];
  const add = (label, text) => { if (text && english(text, label)) out.push([label, text]); };
  if (t.audio) add('audio', t.audio);
  if (t.type === 'choice') { t.options.forEach(o => add('option', o)); if (t.gap) { add('gap', t.gap.before); add('gap', t.gap.after); } add('callReact', t.callReact?.text); }
  // V2 W1.qaralama: the draft is task text too — every word of it is taught (its mistake is a taught word misused).
  if (t.type === 'write') add('draft', t.draft?.text);
  if (t.type === 'write') { t.rule.answers.forEach(a => add('qəbul', a)); t.chat?.lines.forEach(l => add('chat', l.text)); add('reply', t.chat?.reply); t.tiles?.forEach(x => add('tile', x)); }
  if (t.type === 'two' && t.form) { add('form', t.form.title); add('form', t.form.subtitle); t.fields.forEach(f => add('form', f.label)); }
  if (t.type === 'two') t.fields.forEach(f => f.rule.answers.forEach(a => add('qəbul', a)));
  // Chat timeline (25 Nov 2026): the partner's lines and reactions must use taught words only.
  if (t.type === 'two' && t.thread) { t.thread.lines.forEach(l => add('chat', l.text)); (t.thread.replies ?? []).forEach(r => add('reply', r)); }
  if (t.type === 'voice') { add('sample', t.sample); t.rule.answers.forEach(a => add('qəbul', a)); add('reply', t.reply);
    (t.situation?.samples || []).forEach(x => add('sample', x)); (t.situation?.replies || []).forEach(r => add('reply', r.text)); }
  // V2 S3 “Mini dialoq” (17 Dec 2026): every partner line (and its branches), each turn's repair line, Kömək examples,
  // accepted answers, hint quotes and explanations are task text too.
  for (const st of (t.type === 'voice' && t.dialogue?.steps) || []) {
    if (st.kind === 'partner') { add('dialoq', st.text); Object.values(st.branches || {}).forEach(x => add('dialoq', x)); continue; }
    add('dialoq', st.repair); st.samples.forEach(x => add('sample', x)); st.rule.answers.forEach(a => add('qəbul', a));
    for (const m of (st.hint || '').matchAll(/“([^”]+)”/g)) add('ipucu', m[1]);
    for (const v of st.variants || []) for (const x of [v.explain?.answers, v.explain?.rule, v.explain?.example]) if (x) x.split(/[;/—→·]|\s-\s/).forEach(part => add('izah', part));
  }
  // Ailə ağacı / Söz sürüklə / Profil kartı (21 Nov 2026): options, node and person labels, chips, row chips.
  if (t.type === 'drag') { t.chips.forEach(c => add('chip', c)); t.people.forEach(x => add('person', x.label)); }
  // V2 R1 (Codex R1 risk 8): a guest's speech bubble and the chat's messages are task text too.
  if (t.type === 'drag') Object.values(t.guests || {}).forEach(g => add('guest', g.says));
  if (t.type === 'choice') (t.chatPick?.lines || []).forEach(l => add('chat', l.text));
  // Faza 2 (Opus review, 19 Dec 2026): the poster's reply (R1.hara), the plan lines (R1.son), the forwarded message
  // (W1.xeber) and every S2 act line (opener, answer, thanks, repair, the cards) are task text too.
  if (t.type === 'choice') { add('reply', t.chatPick?.reply?.text); (t.lastPick?.lines || []).forEach(l => add('chat', l.text)); }
  add('relay', t.relay?.text);
  if (t.act) { for (const x of [t.act.opener, t.act.answer, t.act.thanks, t.act.repair]) add('act', x); (t.act.pick?.options || []).forEach(o => add('act', o)); }
  // V2 L1 “Kimə?”: every person's line and the target's “Thanks!” are heard English (Opus L1 review, 16 Dec 2026).
  if (t.type === 'choice' && t.give) { t.give.people.forEach(p => add('give', p.line)); add('give', t.give.thanks); }
  if (t.type === 'choice' && t.tap) { t.tap.targets.forEach(m => add('tap', m.line)); add('tap', t.tap.react); }
  // V2 L1 “Hazırla” / S1.novbe (Faza 1): the heard order, the customer's thanks and the two people's lines at the table.
  if (t.type === 'choice') { (t.dialog || []).forEach(l => add('dialog', l.text)); add('thanks', t.prepare?.thanks?.text); }
  if (t.type === 'voice') (t.overheard?.people || []).forEach(p => add('overheard', p.line));
  if (t.type === 'profile') t.rows.forEach(r => { (r.options || []).forEach(o => add('row', o)); add('row', r.answer); });
  if (t.type === 'match') {
    if (t.mode !== 'order') t.rows.forEach(r => add('row', r.en));
    if (t.mode === 'reply' || t.mode === 'order') { t.rows.forEach(r => add(t.mode === 'order' ? 'turn' : 'reply', r.az)); t.extra.forEach(x => add('extra', x)); }
    if (t.wrongReact) add('wrongReact', t.wrongReact);
  }
  // Explanations, examples and hints may not show untaught English either (reviewer rule, 14 Nov 2026).
  for (const v of t.variants || []) for (const x of [v.explain?.answers, v.explain?.rule, v.explain?.example]) if (x) x.split(/[;/—→·]|\s-\s/).forEach(part => add('izah', part));
  for (const m of (t.hint || '').matchAll(/“([^”]+)”/g)) add('ipucu', m[1]);
  // Quoted English inside the task text (e.g. Qız deyir: “Hi!”).
  for (const m of (t.prompt || '').matchAll(/“([^”]+)”/g)) add('prompt', m[1]);
  return out;
}

const problems = [];
// One pass over the lessons in order; its problems go to `sink`.
function taughtPass(lessons, sink = problems) {
const names = new Set();
const known = new Set();
const report = (id, msg) => sink.push(msg);
for (const raw of lessons) {
  const lesson = L.resolveLesson(raw);
  // Names used in the lesson are not vocabulary.
  collectLessonNames(lesson, names);
  const here = new Set(known);
  const check = (card, t, label) => {
    for (const [where, text] of asks(t)) {
      const missing = untaughtWords(text, here, names);
      if (missing.length) report(card.id, `Dərs ${lesson.order} ${card.id}${label} ${where}: “${text}” — öyrədilməyib: ${missing.join(', ')}`);
    }
  };
  lesson.cards.forEach((card, i) => {
    teaches(card).forEach(text => words(text).forEach(w => here.add(w)));
    if (!L.isTask(card)) return;
    // Highlighted new words: taught here only if highlighted at their first appearance, with meaning (never weaken).
    const entries = (lesson.vocabulary || []).filter(v => v.teachCard === card.id);
    if (entries.length) {
      const earlier = lesson.cards.slice(0, i).filter(c => c.type !== 'intro').flatMap(c => textsOf(c));
      freshProblems({ task: card, entries, known: here, earlier, unit: raw.unit, where: `Dərs ${lesson.order} ${card.id}` }).forEach(m => report(card.id, m));
      entries.forEach(v => words(v.word).forEach(w => here.add(w)));
    }
    check(card, card, '');
  });
  // A pool task comes after the whole lesson: it cannot teach a new word.
  for (const t of raw.pool ?? []) for (const v of lesson.vocabulary || []) if (v.teachCard === t.id) report(t.id, `Dərs ${lesson.order} ${t.id} (pool): pool tapşırığı yeni söz öyrədə bilməz (“${v.word}”)`);
  for (const card of lesson.cards) if (L.isTask(card) && card.review) check(card, L.reviewTask(lesson, card.id), ' (təkrar)');
  // Repeat pool (3 Dec 2026): pool tasks come after the whole lesson, so they may use every word the lesson taught.
  // The pool is checked with the names filled in (as the screen shows it), like the lesson's own cards.
  for (const t of lesson.pool ?? []) if (L.isTask(t)) { check(t, t, ' (pool)'); if (t.review) check(t, L.reviewTask(lesson, t.id), ' (pool, təkrar)'); }
  here.forEach(w => known.add(w));
}
}
taughtPass(designLessons);
// Faza 1 (Opus review, 18 Dec 2026): the overrides that wait (SCREENS_WAITING) are read too, as they will be shown,
// so an untaught word never reaches the release day unseen. Every problem that pass finds and the first did not counts
// — in a waiting task, or in a later task a waiting override would leave untaught (Opus review). The order rule below
// judges the lessons as the app has them.
{
  const { rawDesignLessons } = require('../src/data/designLessons.ts');
  const { withScreens } = require('../src/data/screens/index.ts');
  // Always (Opus review, 19 Dec 2026): an override can wait behind a switched-off unit with the list empty.
  {
    const first = new Set(problems), after = [];
    // Every unit on (Opus review, 19 Dec 2026): the unit 2/3 pilots wait behind a switched-off unit, not only the list.
    const ALL_ON = new Proxy({}, { get: () => true });
    // The same steps as designLessons (designLessons.ts), with the waiting overrides let in.
    const { withOrder } = require('../src/data/lessonOrder.ts'), { withExplains } = require('../src/data/explainCards.ts');
    const { withKindTags } = require('../src/data/errorKindTags.ts'), { withPronunciation } = require('../src/data/pronunciation/index.ts');
    taughtPass(rawDesignLessons.map(raw => withScreens(raw, ALL_ON, new Set())).map(l => withOrder(l)).map(withExplains).map(withKindTags).map(withPronunciation), after);
    problems.push(...after.filter(m => !first.has(m)).map(m => `${m} (SCREENS_WAITING açılanda)`));
  }
}

// Variety (user, 13 Nov 2026): no template. The same screen type never comes twice in a row
// (except the turns of one conversation, e.g. c11a + c11b), and no two lessons share the same last three screens.
const kind = c => !L.isTask(c) ? c.type : c.type === 'two' && c.form ? 'form' : c.type === 'write' ? (c.keypad ? 'keypad' : c.letters ? 'letters' : c.tiles ? 'tiles' : c.chat ? 'chat' : 'write') : c.type === 'choice' ? (c.gap ? 'gap' : c.map ? 'map' : c.spots || c.drawn ? 'scene' : 'choice') : c.type === 'voice' ? (c.repeat ? 'repeat' : c.situation ? 'situation' : 'voice') : c.type === 'match' ? (c.mode === 'order' ? 'order' : c.mode === 'reply' ? 'pairs' : 'match') : c.type === 'drag' && c.scene ? 'place' : c.type;
const endings = new Map();
for (const raw of designLessons) {
  const cards = raw.cards;
  for (let i = 1; i < cards.length; i++) {
    const a = cards[i - 1], b = cards[i];
    const sameTalk = a.id.replace(/[ab]$/, '') === b.id.replace(/[ab]$/, '');
    if (kind(a) === kind(b) && !sameTalk) problems.push(`Dərs ${raw.order}: ${a.id} və ${b.id} eyni ekran növüdür (${kind(a)}) və dalbadal gəlir`);
  }
  const end = cards.slice(-3).map(kind).join(' ');
  if (endings.has(end)) problems.push(`Dərs ${raw.order} və Dərs ${endings.get(end)} eyni üç ekranla bitir: ${end}`);
  endings.set(end, raw.order);
}

// Explanation wording (docs/IZAH_STANDARTI.md): no empty templates, no system sentences, no rules that the next lesson makes false.
const BANNED = [/\{purpose\}/, /müəyyən edilmədi/, /həmişə/, /başqa şəxs/, /\binkar/, /\bfel(?:i|lər|də|dən)?\b/i, /not = deyil/];
for (const raw of designLessons) {
  const lesson = L.resolveLesson(raw);
  const texts = [];
  const pushTask = t => { texts.push(t.hint, t.why, ...(t.variants || []).flatMap(v => [v.short, v.explain?.answers, v.explain?.reason, v.explain?.rule, v.explain?.example])); };
  for (const c of lesson.cards) {
    if (c.type === 'word' || c.type === 'teach') texts.push(...(c.notes || []));
    if (L.isTask(c)) { pushTask(c); pushTask(L.reviewTask(lesson, c.id)); }
  }
  for (const t of texts.filter(Boolean)) for (const b of BANNED) if (b.test(t)) problems.push(`Dərs ${raw.order} izah/ipucu qadağan ifadə (${b}): “${t}”`);
}

// Rule (review 2, 14 Nov 2026): a phrase with its own Yeni söz card is not shown anywhere earlier in the lesson —
// not in options, audio, examples, explanations, hints, nor in an earlier word card's example.
// Whole-phrase match, case-insensitive, punctuation ignored. Retries run after the lesson, so `review` is skipped;
// the intro's goal list is a can-do statement, not a task, and is skipped too. Earlier lessons do not count.
const norm = s => ' ' + (s || '').replace(/[’‘]/g, "'").toLowerCase().replace(/[^a-z']+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const SKIP_KEYS = new Set(['review', 'id', 'scenes', 'pronunciation', 'reading', 'icon', 'speaker', 'from']);
const strings = (value, out = []) => {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach(v => strings(v, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) if (!SKIP_KEYS.has(k)) strings(v, out);
  return out;
};
for (const raw of designLessons) {
  const lesson = L.resolveLesson(raw);
  lesson.cards.forEach((card, i) => {
    if (card.type !== 'word') return;
    for (const phrase of card.word.split(' · ')) {
      const p = norm(phrase);
      if (!p.trim()) continue;
      for (const before of lesson.cards.slice(0, i)) {
        if (before.type === 'intro') continue;
        for (const text of strings(before)) if (norm(text).includes(p)) problems.push(`Dərs ${lesson.order}: “${phrase}” öz kartından (${card.id}) əvvəl ${before.id}-də görünür: “${text}”`);
      }
    }
  });
}

// Rule (review 2, 14 Nov 2026): Qayda is a pair of forms, not a dictionary translation or a generic line; no IPA for the learner.
const DICT = /^\s*[A-Za-z’' ]+\s*=\s*[^;]+$/;
const GENERIC = ['Mənaya görə qoş.', 'Deyilənə uyğun cavab.', 'Təşəkkür, cavab, xahiş.'];
const IPA = /\/[^/\n]*[ɪæθʊʌɑʃŋˈ][^/\n]*\/|\/[^/\nğıöüşçĞİÖÜŞÇ ]*ə[^/\nğıöüşçĞİÖÜŞÇ ]*\//;
for (const raw of designLessons) {
  const lesson = L.resolveLesson(raw);
  const tasks = lesson.cards.filter(L.isTask).flatMap(c => [[c.id, c], [`${c.id} (təkrar)`, L.reviewTask(lesson, c.id)]]);
  for (const [id, t] of tasks) {
    for (const v of t.variants || []) {
      const e = v.explain || {};
      if (e.rule && DICT.test(e.rule)) problems.push(`Dərs ${lesson.order} ${id}: qayda lüğət tərcüməsidir: “${e.rule}”`);
      if (e.rule && GENERIC.includes(e.rule.trim())) problems.push(`Dərs ${lesson.order} ${id}: qayda ümumi cümlədir: “${e.rule}”`);
      for (const x of [e.rule, e.reason, e.example]) if (x && IPA.test(x)) problems.push(`Dərs ${lesson.order} ${id}: izahda IPA: “${x}”`);
    }
    for (const x of [t.hint, t.repeat?.note]) if (x && IPA.test(x)) problems.push(`Dərs ${lesson.order} ${id}: ipucu/qeyddə IPA: “${x}”`);
  }
}

// The L1 lines are read: every give line of every L1 task (and its review version) is among the checked texts.
for (const raw of designLessons) {
  const lesson = L.resolveLesson(raw);
  for (const c of lesson.cards.filter(L.isTask)) for (const t of [c, L.reviewTask(lesson, c.id)]) {
    if (t.type !== 'choice' || !t.give) continue;
    const seen = asks(t).filter(([w]) => w === 'give').map(([, x]) => x);
    for (const x of [...t.give.people.map(p => p.line), t.give.thanks]) if (!seen.includes(x)) problems.push(`${c.id}: L1 sətri “${x}” check-taught-da oxunmur`);
  }
}

// The Faza 1 heard lines are read (made-up tasks): the L1.hazirla order and thanks, the S1.novbe table talk.
{
  const seen = t => asks(t).map(([w, x]) => `${w}:${x}`);
  const prep = seen({ type: 'choice', options: [], variants: [], dialog: [{ from: 'B', text: 'Can I have a salad?' }], prepare: { thanks: { from: 'B', text: 'Oh, thanks!' } } });
  const nov = seen({ type: 'voice', rule: { answers: [] }, variants: [], overheard: { people: [{ line: "I'm not great." }] } });
  if (!prep.includes('dialog:Can I have a salad?') || !prep.includes('thanks:Oh, thanks!') || !nov.includes("overheard:I'm not great.")) problems.push('L1.hazirla / S1.novbe: eşidilən sətirlər check-taught-da oxunmur');
}
// The W1.qaralama draft is read (a made-up task: the pilot drafts still wait in SCREENS_WAITING, so the app has none yet).
if (!asks({ type: 'write', rule: { answers: [] }, variants: [], draft: { text: 'No, thanks. I have full.', kind: 'literal' } }).some(([w, x]) => w === 'draft' && x === 'No, thanks. I have full.')) problems.push('W1.qaralama: qaralama check-taught-da oxunmur');

if (problems.length) {
  console.error(`${problems.length} problem:\n` + problems.join('\n'));
  process.exit(1);
}
console.log('check-taught: every task uses only words taught before it; no screen type twice in a row; lesson endings differ.');
