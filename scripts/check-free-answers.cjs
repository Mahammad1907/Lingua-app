// Sərbəst cavab — ilk sınaq (16 Dec 2026, user + ChatGPT). Six tasks (main + review) where the learner CHOOSES the
// content (tea / coffee, likes or not, a colour, which thing to ask for). For each: every allowed choice and other
// phrasings are right; incomplete, contradictory (kind reply), off-topic and grammar answers are not; articles and
// plurals are judged only in writing (speech recognition adds/drops them → “Yoxlanmadı”, not a language error);
// a choice other than the Kömək model is right; partial is not widened; Kömək calls the model one example and never
// shows a first word that is itself a choice.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');

const TRIAL = ['u6d1_c06', 'u6d2_c05', 'u6d3_c06', 'u6d7_c02', 'u5d5_c21', 'u5d6_c04'];
const tasks = {};
for (const raw of designLessons) {
  const lesson = L.resolveLesson(raw);
  for (const c of [...lesson.cards, ...(lesson.pool ?? [])]) if (TRIAL.includes(c.id)) {
    tasks[c.id] = c; tasks[c.id + 'R'] = L.reviewTask(lesson, c.id);
  }
}
let n = 0;
const grade = (id, value, voice, opts) => L.gradeText(tasks[id], value, voice, opts);
/** `want`: 'correct' | 'unknown' | 'partial' | an ErrorKind (wrong with that kind) | 'wrong' (wrong, any kind) | '!correct'. */
const expect = (id, value, want, { voice = true, write = true, opts } = {}) => {
  for (const v of [voice && true, write && false].filter(x => x !== false && x !== undefined)) {
    const spoken = v === true;
    const g = grade(id, value, spoken, opts);
    const where = `${id} ${spoken ? 'nitq' : 'yazı'}: “${value}”`;
    n++;
    if (want === '!correct') assert.notEqual(g.status, 'correct', `${where} must not be accepted`);
    else if (['correct', 'unknown', 'partial'].includes(want)) assert.equal(g.status, want, `${where} → ${want} (got ${g.status} ${g.kind ?? ''})`);
    else if (want === 'wrong') assert.equal(g.status, 'wrong', `${where} → wrong (got ${g.status})`);
    else { assert.equal(g.status, 'wrong', `${where} → wrong/${want} (got ${g.status})`); assert.equal(g.kind, want, `${where} kind ${want} (got ${g.kind})`); }
  }
};
const both = (id, value, want, o) => { expect(id, value, want, o); expect(id + 'R', value.replace(/\bcoffee\b/g, '§').replace(/\btea\b/g, 'coffee').replace(/§/g, 'tea'), want, o); };
const spoken = { write: false }; const typed = { voice: false };

// 1. Tea or coffee? — either drink.
for (const id of ['u6d1_c06', 'u6d1_c06R']) {
  for (const a of ['Coffee, please.', 'Tea, please.', 'A tea, please.', 'Coffee.', 'Tea, thanks.', 'Can I have a coffee, please?', 'Can I have a tea?']) expect(id, a, 'correct');
  expect(id, 'Yes, please.', 'reply'); expect(id, 'Tea and coffee, please.', 'reply'); expect(id, 'Coffee or tea.', 'reply');
  // “Please, coffee.” is understood English: only “less natural” (16 Dec semantic review), and the model follows the drink.
  expect(id, 'Please, coffee.', 'order'); expect(id, 'Please, tea.', 'order');
  // Another drink, clearly heard: a task-fit issue (situation), not “Yoxlanmadı” and not a language error.
  expect(id, 'Water, please.', 'situation'); expect(id, 'Juice, please.', 'situation');
  // An offered drink with milk is a choice made: not the “pick one of the two” message.
  for (const a of ['Coffee with milk, please.', 'Tea with milk, please.']) for (const sp of [true, false]) { assert.notEqual(grade(id, a, sp).kind, 'situation', `${id}: “${a}” named an offered drink`); n++; }
}

// 2. Milk? — take it or not, and say why.
for (const id of ['u6d2_c05', 'u6d2_c05R']) {
  // Both parts (answer to the offer + taste). “No, thanks. I like milk.” is accepted (16 Dec semantic review).
  for (const a of ["No, thanks. I don't like milk.", 'Yes, please. I like milk.', 'Sure. I like milk.', "No, thank you. I don't like milk.", "Sorry, I don't like milk.", "No, I don't like milk.", 'No, thanks. I like milk.', 'Yes, thanks. I really like milk.',
    'Thanks, I like milk.', 'Thank you. I like milk.', 'Yes, I do. I like milk.', 'Sorry, I like milk.', "No, thanks, I really don't like milk.",
    "No, I don't. I don't like milk."]) expect(id, a, 'correct');
  // Taking what you dislike does not fit the situation: not accepted, kind reply.
  expect(id, "Yes, please. I don't like milk.", 'reply');
  // One part alone is incomplete — the prompt asks for both.
  expect(id, 'No, thanks.', 'missing'); expect(id, 'Yes, please.', 'missing'); expect(id, 'I like milk.', 'missing'); expect(id, "I don't like milk.", 'missing');
  expect(id, "No, I don't.", 'reply');
  // Written without the apostrophe: still the specific kinds, not a generic wrong.
  expect(id, 'I dont like milk.', 'missing', typed); expect(id, 'Yes, please. I dont like milk.', 'reply', typed);
  expect(id, 'I no like milk.', 'do'); expect(id, 'I am like milk.', 'be'); expect(id, 'I likes milk.', 'verb-s');
  // Not called a contradiction (may like milk and not want it now; ChatGPT: “I'm full” is not one either).
  { const a = "Yes, please. I'm full."; expect(id, a, '!correct'); assert.notEqual(grade(id, a, false).kind, 'reply', `${id}: “${a}” is not a contradiction`); n++; }
}

// 3. Do you like apples / oranges? — yes or no.
for (const [id, f] of [['u6d3_c06', 'apples'], ['u6d3_c06R', 'oranges']]) {
  const one = f.slice(0, -1);
  for (const a of ['Yes, I do.', `Yes, I do. I like ${f}.`, "No, I don't.", `No, I don't. I don't like ${f}.`, `I don't like ${f}.`, `I like ${f}.`, `Yes, I like ${f}.`, 'No, I do not.']) expect(id, a, 'correct');
  for (const a of ["Yes, I don't.", 'No, I do.', `Yes, I do. I don't like ${f}.`, `No, I don't. I like ${f}.`]) expect(id, a, 'reply');
  expect(id, 'Yes, I am.', 'do'); expect(id, `I am like ${f}.`, 'be'); expect(id, 'Yes, I like.', 'do');
  expect(id, `I like ${one}.`, 'plural', typed); expect(id, `I like ${one}.`, 'unknown', spoken);
  expect(id, `I like the ${f}.`, 'article', typed); expect(id, `I like the ${f}.`, 'unknown', spoken);
}

// 4. Message: opinion on tea / coffee + a question back (written only).
for (const [id, d, alt] of [['u6d7_c02', 'tea', 'coffee'], ['u6d7_c02R', 'coffee', 'tea']]) {
  const name = id.endsWith('R') ? tasks[id].chat.partner : tasks[id].chat.partner;
  for (const a of ['Yes, I do. And you?', "No, I don't. And you?", `Yes, I do. I like ${d}. And you?`, `No, I don't. I like ${alt}. Do you like ${d}?`, `I like ${d}. And you?`, `I don't like ${d}. And you?`, `Yes, I do. And you, ${name}?`, 'Yes, I do, and you?']) expect(id, a, 'correct', typed);
  expect(id, 'Yes, I do.', 'missing', typed); expect(id, "No, I don't.", 'missing', typed); expect(id, `No, I don't. I like ${alt}.`, 'missing', typed);
  expect(id, "Yes, I don't. And you?", 'reply', typed); expect(id, 'No, I do. And you?', 'reply', typed); expect(id, `No, I don't. I like ${d}. And you?`, 'reply', typed);
  expect(id, 'Yes, I am. And you?', 'do', typed); expect(id, 'Yes, I like. And you?', 'do', typed);
  // Partial stays what it was: only the forgiven apostrophe; a contradiction is never partial.
  expect(id, "No, I dont. And you?", 'partial', { voice: false, opts: { partial: true } });
  expect(id, "Yes, I dont. And you?", 'reply', { voice: false, opts: { partial: true } });
}

// 5. What colour is your bag / phone? — own colour.
for (const [id, thing] of [['u5d5_c21', 'bag'], ['u5d5_c21R', 'phone']]) {
  for (const a of ["It's black.", "It's white.", "It's red.", 'Red.', `My ${thing} is white.`, "It's blue.", "It is green."]) expect(id, a, 'correct');
  expect(id, "It's black color.", 'literal'); expect(id, `My ${thing} black.`, 'be'); expect(id, 'It red.', 'be');
  expect(id, "It's a red.", 'article', typed); expect(id, "It's a red.", 'unknown', spoken);
  expect(id, "It's a bag.", '!correct');
}

// 6. Ask for a pen / notebook / book.
for (const id of ['u5d6_c04', 'u5d6_c04R']) {
  for (const a of ['Can I have a pen, please?', 'Can I have a notebook, please?', 'Can I have a book, please?', 'Can I have your book?', 'Sorry, can I have a notebook?']) expect(id, a, 'correct');
  expect(id, 'Give me a book.', 'polite'); expect(id, 'Can I take a notebook, please?', 'situation'); expect(id, 'Can I have my pen?', 'possessive'); expect(id, 'Can I a pen, please?', 'missing');
  expect(id, 'Can I have book, please?', 'article', typed); expect(id, 'Can I have book, please?', 'unknown', spoken);
  expect(id, 'Can I have a phone, please?', '!correct');
}

// 6b. Feedback follows the learner's own choice (review agent, 16 Dec 2026): the answer shown is not the other choice.
const shown = (id, value, voice = false) => grade(id, value, voice).explain?.answers ?? '';
const has = (id, value, part) => { n++; assert.ok(shown(id, value).includes(part), `${id}: “${value}” shows “${part}” (got “${shown(id, value)}”)`); };
has('u6d7_c02', "No, I don't. I like coffee.", "No, I don't. And you?");
has('u6d7_c02', 'Yes, I do.', 'Yes, I do. And you?');
has('u6d7_c02', "No, I don't like. And you?", "No, I don't");
has('u5d5_c21', 'My bag red.', "It's red."); has('u5d5_c21', "It's a white.", "It's white.");
has('u5d6_c04', 'Can I have book?', 'Can I have a book, please?'); has('u5d6_c04', 'Give me a notebook.', 'Can I have a notebook, please?');
has('u6d3_c06', "No, I don't. I don't like apple.", "No, I don't");
for (const a of ["No, I don't like tea. I like coffee. And you?", "I don't like tea. I like coffee. And you?", "No, I don't. Do you like coffee?", 'Yes, I do. I like tea. Do you like coffee?', 'Yes, I do. And you? I like tea.', 'Yes, I do. And you? 😄']) expect('u6d7_c02', a, 'correct', typed);
expect('u6d3_c06', "No, I don't. I like oranges.", 'correct');
has('u6d3_c06', 'I not like apples.', "No, I don't");
has('u6d1_c06', 'Please, tea.', 'Tea, please.'); has('u6d1_c06', 'Please, coffee.', 'Coffee, please.');
has('u6d2_c05', 'I like milk.', 'Yes, please. I like milk.'); has('u6d2_c05', "I don't like milk.", "No, thanks. I don't like milk.");
// “Can I take…?” is correct English: the explanation must not call it wrong / a word-for-word translation.
for (const id of ['u5d6_c04', 'u5d6_c04R']) { const g = grade(id, 'Can I take a notebook?', true); n++;
  assert.ok(/düzgün ingiliscədir/.test(g.short ?? '') && !/olmur|sözbəsöz/.test(`${g.short} ${g.explain?.reason}`), `${id}: take explanation`); }
const coffee = grade('u6d1_c06', 'Please, coffee.', false); n++;
assert.ok(!/belə deyilmir|olmur/.test(`${coffee.short} ${coffee.explain?.rule}`), 'Please, coffee is not called wrong English'); expect('u6d7_c02', 'Yes, I do 😄', 'missing', typed);
expect('u5d5_c21', "It's a blue.", 'article', typed); expect('u5d5_c21', 'My bag green.', 'be'); expect('u5d5_c21', "It's blue color.", 'literal');
expect('u5d6_c04', 'Give me, please.', 'polite'); expect('u5d6_c04', 'Can I have pens?', 'article', typed); expect('u6d3_c06R', "No, I don't. I like apples.", 'correct');

// 7. Kömək: a model is one example; the first word never makes the choice; a hint names all choices or none;
//    every task accepts a choice other than its model.
for (const [id, t] of Object.entries(tasks)) {
  assert.ok(t.choices?.length >= 2, `${id}: choices`);
  assert.equal(L.sampleNote(t), `Bu, bir nümunədir. Öz seçimini ${t.type === 'write' ? 'yaza' : 'deyə'} bilərsən.`, `${id}: sample note`);
  const fw = L.firstWordOf(t);
  assert.ok(!fw || !t.choices.includes(fw.word.toLowerCase()), `${id}: first word ${fw?.word} is a choice`);
  const named = t.choices.filter(c => new RegExp(`\\b${c}\\b`, 'i').test(t.hint ?? ''));
  assert.ok(named.length === 0 || named.length === t.choices.length || t.choices.every(c => /^(?:yes|no)$/.test(c)), `${id}: hint picks ${named}`);
  assert.ok(!/(?:Sən|sən) (?:qəhvə|çay|süd|alma|portağal) (?:istəyirsən|sevirsən|sevmirsən)/.test(t.prompt), `${id}: the situation must not choose`);
  const model = t.rule.answers[0];
  const otherChoice = t.rule.answers.find(a => a !== model && L.gradeText(t, a, false).status === 'correct' && t.choices.some(c => new RegExp(`\\b${c}\\b`, 'i').test(a) !== new RegExp(`\\b${c}\\b`, 'i').test(model)));
  assert.ok(otherChoice, `${id}: an answer with another choice than the model “${model}” is accepted`);
  for (const a of t.rule.answers) { assert.equal(L.gradeText(t, a, false).status, 'correct', `${id}: listed answer “${a}”`); n++; }
  n += 5;
}
// The note is the one under the Kömək model; ordinary tasks keep “Dinlə, sonra özün təkrar et.”
assert.equal(L.sampleNote({ type: 'voice', rule: { answers: ['Hi!'] } }), 'Dinlə, sonra özün təkrar et.');
const dl = fs.readFileSync('src/components/design/DesignLesson.tsx', 'utf8');
assert.match(dl, /\{task\.type === 'voice' \|\| task\.type === 'write' \? sampleNote\(task\) : ''\}/, 'the help sheet shows sampleNote');

console.log(`PASS: sərbəst cavab sınağı — ${Object.keys(tasks).length} tapşırıq (əsas + təkrar), ${n} yoxlama`);
