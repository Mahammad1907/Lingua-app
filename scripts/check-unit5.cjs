// Checks Bölmə 5 lessons (src/data/unit5) and (later) the Bölmə 5 exam on the new screens (copy of check-unit4.cjs).
// Bölmə 5 rules (docs/BOLME_5_XERITESI.md): Yeni söz cards and highlighted words exactly as the map says, a pool on the
// last part of every map lesson, 4–6 new units per part (cards + highlighted words).
// Earlier:
// structure, unique ids, three options, explanations for every wrong option, model answers accepted,
// new screens (keypad, letters, form) well-formed, reviews present (not in exams), vocabulary linked, exam rules.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');
const { unit5Lessons, unit5Exam } = require('../src/data/unit5/index.ts');
const { unit5Explains } = require('../src/data/unit5/aggregate.ts');

const NAME = 'Aysu';
const filled = text => text.replace(/…|\[[^\]]*\]/g, NAME);
const kind = t => t.type === 'two' && t.form ? 'form' : t.type === 'write' ? (t.keypad ? 'keypad' : t.letters ? 'letters' : t.tiles ? 'tiles' : t.chat ? 'chat' : 'write') : t.type === 'choice' ? (t.gap ? 'gap' : t.map ? 'map' : t.spots || t.drawn ? 'scene' : 'choice') : t.type === 'voice' ? (t.repeat ? 'repeat' : 'voice') : t.type === 'match' ? (t.mode || 'match') : t.type === 'drag' && t.scene ? 'place' : t.type;
const ids = new Set(designLessons.flatMap(l => l.cards.map(c => c.id)).filter((id, i, all) => all.indexOf(id) !== i));
assert.equal(ids.size, 0, `duplicate card ids: ${[...ids]}`);
const lessonIds = designLessons.map(l => l.id);
assert.equal(new Set(lessonIds).size, lessonIds.length, 'duplicate lesson ids');
const orders = designLessons.map(l => l.order);
assert.equal(new Set(orders).size, orders.length, 'duplicate lesson orders');

// ONLY=a1_en_b5_d1,a1_en_b5_d1_2 checks just those lessons (while other parts are still being written).
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const all = [...unit5Lessons, ...unit5Exam].filter(l => !only || only.includes(l.id));
// Lessons are written one by one; this list grows with them (final: 8 map lessons, at most 3 parts each, then the exam).
const numbers = unit5Lessons.map(l => `${l.number}${l.part ?? ''}`);
assert.deepEqual(numbers, ['11', '12', '2', '31', '32', '41', '42', '51', '52', '6', '7', '8'], `map numbers/parts: ${numbers}`);
assert.ok(unit5Exam.length <= 1, 'Bölmə 5 exam');
// The map (docs/BOLME_5_XERITESI.md §2): Yeni söz cards (phrases) and highlighted words of each part, exactly.
const MAP = {
  a1_en_b5_d1: { cards: ["What's this?", "It's a pen."], fresh: ['bag', 'key'] },
  a1_en_b5_d1_2: { cards: ["It's an umbrella."], fresh: ['cup', 'book'] },
  a1_en_b5_d2: { cards: ["What's that?", "It's {NE:B}'s."], fresh: ['laptop', 'notebook', 'wallet'] },
  a1_en_b5_d3: { cards: ["Where's my phone?", "It's on the table.", "It's under the chair."], fresh: ['table'] },
  a1_en_b5_d3_2: { cards: ['Here it is!'], fresh: ['box', 'bed'] },
  a1_en_b5_d4: { cards: ['Where are my keys?'], fresh: ['shoes', 'glasses'] },
  a1_en_b5_d4_2: { cards: ["They're in your bag.", 'Here they are!'], fresh: ['jacket'] },
  a1_en_b5_d5: { cards: ["It's black.", 'What color is it?'], fresh: ['white', 'red'] },
  a1_en_b5_d5_2: { cards: [], fresh: ['blue', 'green', 'brown'] },
  a1_en_b5_d6: { cards: ['Can I have a pen, please?', 'Sure.', 'Here you go.'], fresh: ['charger'] },
  a1_en_b5_d7: { cards: ['Where are you?', "I'm at home.", 'I have your umbrella!'], fresh: ['work', 'cafe'] },
  // Dərs 8 — Bölmə söhbəti: yeni söz yoxdur (xəritə §1).
  a1_en_b5_d8: { cards: [], fresh: [], talk: true },
};
// 4–6 new units per part (map rule); a part with a Müəllim izahı card may have 3 (user, 8 Dec 2026: the rule itself is a load).
const hasExplain = l => l.cards.some(c => c.type === 'explain') || (unit5Explains[l.id] || []).length > 0;
for (const l of unit5Lessons) {
  const m = MAP[l.id];
  assert.ok(m, `${l.id}: xəritədə yazılmayıb (MAP)`);
  const cards = l.cards.filter(c => c.type === 'word').map(c => c.word);
  assert.deepEqual(cards, m.cards, `${l.id}: Yeni söz kartları xəritədəki kimi deyil: ${cards}`);
  const taskIds = new Set(l.cards.filter(L.isTask).map(c => c.id));
  const fresh = l.vocabulary.filter(v => taskIds.has(v.teachCard)).map(v => v.word);
  assert.deepEqual(fresh, m.fresh, `${l.id}: vurğulanan sözlər xəritədəki kimi deyil: ${fresh}`);
  const units = cards.length + fresh.length;
  if (m.talk) { assert.equal(units, 0, `${l.id}: Bölmə söhbətində yeni söz yoxdur (${units})`); assert.ok(!hasExplain(l), `${l.id}: Bölmə söhbətində izah kartı yoxdur`); continue; }
  const min = hasExplain(l) ? 3 : 4;
  assert.ok(units >= min && units <= 6, `${l.id}: ${min}–6 yeni vahid olmalıdır (${units})${min === 3 ? ' — izah kartı var' : ''}`);
}
// Pool (BIRTALK §2 ⚠): 3–4 extra tasks on the last part of every map lesson (not the talk, not the exam).
const byLesson = new Map();
for (const l of unit5Lessons) byLesson.set(l.number, l);
for (const [n, last] of byLesson) if (n !== 8) {
  const k = (last.pool ?? []).length;
  assert.ok(k >= 3 && k <= 4, `Dərs ${n}: son hissədə (${last.id}) 3–4 pool tapşırığı olmalıdır (${k})`);
}
// Rule 20 (user, 15 Nov 2026): “Azeri” is never shown, taught or accepted. Answer patterns are not shown; everything else is checked.
const shown = (v, k = '') => typeof v === 'string' ? (k === 'pattern' ? [] : [v]) : Array.isArray(v) ? v.flatMap(x => shown(x)) : v && typeof v === 'object' ? Object.entries(v).flatMap(([kk, x]) => shown(x, kk)) : [];
for (const l of all) for (const t of shown(l)) assert.ok(!/\bazeri\b/i.test(t), `${l.id}: “Azeri” must not appear: “${t}”`);

for (const raw of all) {
  const lesson = L.resolveLesson(raw);
  const tag = `${lesson.id}`;
  const exam = Boolean(lesson.exam);
  assert.ok(!JSON.stringify(lesson).match(/\{[MGBmgb,]|\{en/), `${tag}: unresolved name token`);
  assert.equal(raw.unit, 5, `${tag}: unit set`);
  const tasks = lesson.cards.filter(L.isTask);
  // Müəllim izahı cards come on top (user, 21 Nov 2026): at most 14 other cards, 16 in all.
  const others = lesson.cards.filter(c => c.type !== 'explain').length;
  assert.ok(others <= (exam ? 16 : 14), `${tag}: at most ${exam ? 16 : 14} cards besides Müəllim izahı (${others})`);
  const max = 16;
  // Müəllim izahı cards are added to the lesson later (unit5Explains); a split part (26 Nov 2026) may need them to reach 9.
  const all_cards = lesson.cards.length + (unit5Explains[lesson.id] || []).filter(e => !lesson.cards.some(c => c.id === e.card.id)).length;
  assert.ok(all_cards >= 9 && all_cards <= max, `${tag}: 9–${max} cards with Müəllim izahı (${all_cards})`);
  assert.equal(lesson.cards[0].type, 'intro', `${tag}: starts with the goals`);
  const kinds = new Set(tasks.map(kind));
  // A lesson split into parts (26 Nov 2026) has fewer tasks per part: 4 kinds are enough there.
  const minKinds = raw.part && !exam ? 4 : 5;
  assert.ok(kinds.size >= minKinds, `${tag}: at least ${minKinds} kinds of task (${[...kinds]})`);
  if (exam) {
    assert.ok(tasks.length >= 12 && tasks.length <= 15, `${tag}: exam has 12–15 tasks (${tasks.length})`);
    assert.ok(!lesson.cards.some(c => c.type === 'word' || c.type === 'teach'), `${tag}: an exam teaches nothing new`);
  }
  for (const card of tasks) {
    const views = exam ? [['main', card]] : [['main', card], ['review', L.reviewTask(lesson, card.id)]];
    if (!exam) assert.ok(card.review, `${tag} ${card.id}: has a review in a new situation`);
    for (const [label, t] of views) {
      const where = `${tag} ${card.id} ${label}`;
      assert.ok(t.why, `${where}: has a correct-answer reason`);
      assert.ok(t.variants.length, `${where}: has an explanation`);
      if (!exam && t.type !== 'match') assert.ok(t.hint, `${where}: has a hint`);
      if (t.type === 'choice') {
        assert.equal(t.options.length, 3, `${where}: three options`);
        assert.ok(t.options.includes(t.answer), `${where}: answer is an option`);
        assert.equal(L.gradeChoice(t, t.answer).status, 'correct', where);
        for (const o of t.options.filter(o => o !== t.answer)) {
          const g = L.gradeChoice(t, o);
          assert.equal(g.status, 'wrong', `${where}: ${o} is wrong`);
          assert.ok(g.explain && g.explain.reason, `${where}: ${o} has an explanation`);
        }
      }
      if (t.type === 'write' || t.type === 'voice') {
        const voice = t.type === 'voice';
        for (const a of t.rule.answers) assert.equal(L.gradeText(t, filled(a), voice).status, 'correct', `${where}: model answer “${filled(a)}” accepted`);
        if (t.type === 'write' && t.keypad) for (const a of t.rule.answers) assert.ok(/^[0-9 +]+$/.test(a), `${where}: keypad answers are digits (${a})`);
        if (t.type === 'write' && t.letters) {
          assert.ok(t.letters.every(x => /^[A-Z@.]$/.test(x)), `${where}: letter tiles are single capitals`);
          const word = t.rule.answers[0];
          const pool = [...t.letters];
          for (const ch of word) { const i = pool.indexOf(ch); assert.ok(i >= 0, `${where}: tile “${ch}” exists for “${word}”`); pool.splice(i, 1); }
          assert.equal(L.gradeText(t, word, false).status, 'correct', `${where}: letters build the answer`);
        }
        if (t.tiles) {
          const words = t.rule.answers[0].replace(/([?.!])$/, ' $1').split(' ');
          for (const w of words) assert.ok(t.tiles.includes(w), `${where}: tile “${w}” exists`);
          assert.equal(L.gradeText(t, L.joinTiles(words), false).status, 'correct', `${where}: tiles build the answer`);
        }
      }
      // New screens (21 Nov 2026): model answer accepted, a wrong answer explained.
      if (t.type === 'drag') {
        for (const p of t.people) assert.ok(t.chips.includes(t.answers[p.id]), `${where}: chip for ${p.id}`);
        assert.equal(L.gradeDrag(t, t.answers).status, 'correct', where);
        const [a, b] = t.people;
        const g = L.gradeDrag(t, { ...t.answers, [a.id]: t.answers[b.id], [b.id]: t.answers[a.id] });
        assert.ok(g.status === 'wrong' && g.explain?.reason, `${where}: swapped chips explained`);
      }
      if (t.type === 'profile') {
        const right = Object.fromEntries(t.rows.map(r => [r.id, r.answer]));
        for (const r of t.rows) assert.ok(r.number ? /^\d+$/.test(r.answer) : (r.options || []).includes(r.answer), `${where}: row ${r.id} answer offered`);
        assert.equal(L.gradeProfile(t, right).status, 'correct', where);
        for (const r of t.rows.filter(r => !r.number)) {
          const g = L.gradeProfile(t, { ...right, [r.id]: r.options.find(o => o !== r.answer) });
          assert.ok(g.status === 'wrong' && g.notes[r.id], `${where}: row ${r.id} wrong answer explained`);
        }
      }
      if (t.type === 'match') {
        const right = Object.fromEntries(t.rows.map(r => [r.en, r.az]));
        assert.equal(L.gradeMatch(t, right).status, 'correct', where);
        const swapped = { ...right, [t.rows[0].en]: t.rows[1].az, [t.rows[1].en]: t.rows[0].az };
        assert.equal(L.gradeMatch(t, swapped).status, 'wrong', where);
      }
      if (t.type === 'two') {
        const values = Object.fromEntries(t.fields.map(f => [f.id, filled(f.rule.answers[0])]));
        assert.equal(L.gradeTwo(t, values).status, 'correct', `${where}: model answers fill every field`);
        for (const f of t.fields) assert.equal(L.gradeTwo(t, { [f.id]: filled(f.rule.answers[0]) }).status, 'empty', where);
      }
    }
  }
  for (const w of lesson.cards.filter(c => c.type === 'word')) assert.ok(lesson.vocabulary.some(v => v.teachCard === w.id), `${tag} ${w.id}: words go to Lüğətim`);
  for (const v of lesson.vocabulary) assert.ok(lesson.cards.some(c => c.id === v.teachCard), `${tag}: ${v.word} is taught on a card`);
  for (const g of lesson.result.goals) for (const id of g.tasks) assert.ok(tasks.some(t => t.id === id || (t.type === 'two' && t.fields.some(f => f.id === id))), `${tag}: result goal task ${id}`);
}

// Typical learner mistakes are not accepted (filled in with the lessons).
const find = id => { for (const l of all) { const r = L.resolveLesson(l); const c = r.cards.find(c => c.id === id); if (c) return c; } };
const rejects = (id, value, voice = false) => assert.notEqual(L.gradeText(find(id), value, voice).status, 'correct', `${id}: “${value}” must not be accepted`);
module.exports = { rejects };
// One file per lesson part: scripts/unit5-mistakes/*.cjs, each `module.exports = (rejects, find, rejectsField) => { … }`.
const { assessPacketAnswer } = require('../src/utils/packetAnswer.ts');
const rejectsField = (cardId, fieldId, value) => {
  const field = find(cardId).fields.find(f => f.id === fieldId);
  assert.notEqual(assessPacketAnswer(value, field.rule).status, 'correct', `${fieldId}: “${value}” must not be accepted`);
};
const dir = require('node:path').join(__dirname, 'unit5-mistakes');
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.cjs') && (!only || only.some(id => id.endsWith(`_${f.replace('.cjs', '')}`)))).sort() : []) require(`${dir}/${f}`)(rejects, find, rejectsField);

console.log(`PASS: Bölmə 5 (${unit5Lessons.length} lesson parts${unit5Exam.length ? ' and its exam' : ''}) — map cards and highlighted words, pools, structure, new screens, options, explanations, model answers, reviews, vocabulary, typical mistakes, no “Azeri”.`);

// Checklist 9b (8 Dec 2026): other RIGHT answers a real speaker would give are accepted, not marked wrong.
const accepts = (id, value) => assert.equal(L.gradeText(find(id), value, true).status, 'correct', `${id}: “${value}” must be accepted`);
for (const [id, v] of [['u5d1_c09', "It's my phone."], ['u5d1_c09', 'A phone.'], ['u5d1_c28', "It's her bag."], ['u5d1_c28', 'It is a bag.'], ['u5d1_c21', 'What is it?'], ['u5d1_c21', 'What is this?'], ['u5d1_c21', "What's that?"],
  ['u5d2_c04', 'What is that?'], ['u5d2_c04', 'What is it?'], ['u5d2_c09', "No, it's Lamir's."], ['u5d2_c09', "It's Lamir's cup."], ['u5d2_c09', "No, it is not. It is Lamir's."], ['u5d2_c09', 'Lamirs.'],
  ['u5d2_c12', 'Lamir, is this your laptop?'], ['u5d2_c12', 'Hi! Is that your laptop?'],
  ['u5d2_c04', 'Tessa, what is that?'], ['u5d2_c04', "What's that, Tessa?"], ['u5d2_c04', "Excuse me, what's that?"], ['u5d2_c09', "No, that's Lamir's."], ['u5d2_c12', 'Is this your laptop, Lamir?'],
  ['u5d3_c09', 'On the table.'], ['u5d3_c09', 'Your key is on the table.'], ['u5d3_c09', "It's on the table, Ilora."], ['u5d3_c09', 'It is on the table!'],
  ['u5d3_c11', 'Where is my phone?'], ['u5d3_c11', "Ilora, where's my phone?"], ['u5d3_c11', "Sorry, where's my phone?"],
  ['u5d3_c21', 'On the chair.'], ['u5d3_c21', 'The pen is on the chair.'], ['u5d3_c09', "Oh, it's on the table."], ['u5d3_c11', "Oh, where's my phone?"], ['u5d3_c24', 'Here it is.'], ['u5d3_c28', "It's here!"], ['u5d3_c28', 'Here it is, Ilora!'], ['u5d3_c28', 'Oh, here it is!'],
  ['u5d4_c04', 'Where are my keys, Lamir?'], ['u5d4_c04', 'Sorry, where are my keys?'], ['u5d4_c10', 'Ilora, where are my shoes?'],
  ['u5d4_c29', 'In your bag.'], ['u5d4_c29', 'They are in your bag.'], ['u5d4_c29', 'Your books are in your bag.'], ['u5d4_c29', "Ilora, they're in your bag."], ['u5d4_c04', 'Hi, Lamir, where are my keys?'], ['u5d4_c29', "Oh, they're in your bag!"],
  ['u5d4_c26', "They're here!"], ['u5d4_c26', 'Here they are, Ilora!'], ['u5d4_c22', 'They are in your bag.'],
  ['u5d5_c08', 'What colour is it?'], ['u5d5_c08', 'What color is your phone?'], ['u5d5_c08', 'Tessa, what color is it?'],
  ['u5d5_c21', 'White.'], ['u5d5_c21', 'My bag is red.'], ['u5d5_c21', 'It is black.'], ['u5d5_c24', 'Blue.'], ['u5d5_c24', 'Oh, it’s blue.'],
  ['u5d5_c28', 'No, white.'], ['u5d5_c28', "No, it isn't. It's white."], ['u5d5_c28', "No, it's not, it's white."], ['u5d5_c28', "No, it isn't black. It's white."], ['u5d4_c22', 'There in your bag.'], ['u5d4_c29', 'Their in your bag.'],
  ['u5d6_c04', 'Can I have a pen?'], ['u5d6_c04', 'Tessa, can I have a pen, please?'], ['u5d6_c04', 'Sorry, can I have a pen please'], ['u5d6_c04', 'Can I have your pen, please?'], ['u5d6_c04', 'Please, can I have a pen?'],
  ['u5d6_c10', 'Here you are.'], ['u5d6_c10', 'Sure, here you go, Ilora!'], ['u5d6_c10', 'Here you go.'], ['u5d6_c10', 'OK, here you go.'],
  ['u5d7_c05', "I'm home."], ['u5d7_c05', 'At home.'], ['u5d7_c05', "Hi! I'm at home, Ilora."], ['u5d7_c05', 'I am at home.'], ['u5d7_c07', 'At work.'], ['u5d7_c07', "Sorry, I'm at work."],
  ['u5d7_c09', 'I have your umbrella.'], ['u5d7_c09', 'Oh, I have your umbrella, Ilora!'], ['u5d7_c09', 'Yes, I have your umbrella!'],
  ['u5d8_c04', 'Yes, it is.'], ['u5d8_c04', 'Oh, yes, it is! Thank you, Tessa!'], ['u5d8_c07', "I'm in the cafe."], ['u5d8_c07', 'At the cafe.'], ['u5d8_c07', "Hi! I'm at the cafe, Lamir."],
  ['u5d8_c08', 'Tessa, can I have a pen, please?'], ['u5d8_c08', 'Can I have your pen?'], ['u5d8_c10', "No, it isn't. It's black."], ['u5d8_c10', "No, it's not. My bag is black."], ['u5d8_c10', 'No, it is not, my bag is black.'], ['u5d8_c10', 'No, my bag is black.'], ['u5d8_c08', 'Hi! Can I have a pen?'],
  ['u5x_c02', "It's my book."], ['u5x_c02', 'A book.'], ['u5x_c03', "No, it's Ilora's."], ['u5x_c03', "No, it isn't. It's Ilora's notebook."], ['u5x_c05', 'Under the chair.'],
  ['u5x_c07', "Oh, here they are!"], ['u5x_c09', 'My phone is blue.'], ['u5x_c09', 'Blue.'], ['u5x_c12', "I'm home. It's on the table."], ['u5x_c13', 'Oh, I have your wallet, Lamir!']]) accepts(id, v);
