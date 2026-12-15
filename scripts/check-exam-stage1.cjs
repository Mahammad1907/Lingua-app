// İmtahan planı, Mərhələ 1 (owner, 15 Dec 2026; docs/ekran-v2/is/agilli/tapsiriq2/B_personaj_ve_imtahan.md §2.7–2.8).
// 14 exam tasks were rewritten (text only, no new audio): the learner writes or says more, from earlier lessons, with no
// ready answer in the task line. For each task: model answers and other right phrasings are right; a missing part, a
// contradiction and the old typical mistakes are wrong with their own explanation (not “other”); every voiced line of
// these tasks already has a recording in its speaker's voice (no new audio in stage 1).
// Run: node scripts/check-exam-stage1.cjs   (needs typescript)
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');
const { voicedLines, audioKey } = require('../src/utils/voiceRole.ts');

const IDS = ['u1x_c09', 'u1x_c13', 'u2x_c04', 'u2x_c11', 'u2x_c13', 'u3x_c02', 'u3x_c10', 'u3x_c13', 'u4x_c09', 'u4x_c13', 'u5x_c12', 'u6x_c08', 'u6x_c11', 'u6x_c14'];
const T = {};
for (const raw of designLessons) {
  if (!raw.exam) continue;
  const lesson = L.resolveLesson(raw);
  for (const c of lesson.cards) if (IDS.includes(c.id)) T[c.id] = c;
}
for (const id of IDS) assert.ok(T[id], `${id} imtahanda tapılmadı`);

let n = 0;
/** want: 'correct' | 'partial' | 'wrong' (any explanation) | an ErrorKind (wrong with that kind and its own variant). */
function expect(id, value, want, voice = false) {
  const g = L.gradeText(T[id], value, voice);
  const where = `${id} ${voice ? 'nitq' : 'yazı'}: “${value}”`;
  n++;
  if (want === 'correct') return assert.equal(g.status, 'correct', `${where} → düz olmalıdır (alındı: ${g.status} ${g.kind ?? ''})`);
  if (want === 'notcorrect') return assert.notEqual(g.status, 'correct', `${where} → düz sayılmamalıdır`);
  assert.equal(g.status, 'wrong', `${where} → səhv olmalıdır (alındı: ${g.status})`);
  if (want !== 'wrong') assert.equal(g.kind, want, `${where} → növ ${want} (alındı: ${g.kind})`);
}
const ok = (id, ...vs) => vs.forEach(v => expect(id, v, 'correct'));
const say = (id, ...vs) => vs.forEach(v => expect(id, v, 'correct', true));

// U1
ok('u1x_c09', "Hi! I'm Aysel. Nice to meet you too!", 'Hello! My name is Murad. You too!', "Nice to meet you too. I'm Leyla.", "I'm Kamal. You too!");
expect('u1x_c09', 'Nice to meet you.', 'notcorrect'); expect('u1x_c09', "Hi! I'm Aysel.", 'notcorrect');
ok('u1x_c13', 'Thank you! Goodbye!', 'Thanks! Bye!', 'Thank you very much! See you!');
expect('u1x_c13', 'Thank you!', 'notcorrect'); expect('u1x_c13', 'Bye!', 'notcorrect'); expect('u1x_c13', 'Hello! Thanks!', 'notcorrect');
// U2
{
  const t = T.u2x_c04; assert.equal(t.fields.length, 4);
  const good = { u2x_c04a: 'Nigar', u2x_c04b: 'Hasanova', u2x_c04c: '050 321 45 67', u2x_c04d: 'nigar5@mail.com' };
  for (const f of t.fields) { assert.equal(L.gradeText({ ...t, type: 'write', rule: f.rule, variants: [] }, good[f.id]).status, 'correct', `u2x_c04 ${f.label}`); n++; }
  assert.notEqual(L.gradeText({ ...t, type: 'write', rule: t.fields.find(f => f.id === 'u2x_c04d').rule, variants: [] }, 'nigar at mail dot com').status, 'correct'); n++;
  assert.notEqual(L.gradeText({ ...t, type: 'write', rule: t.fields.find(f => f.id === 'u2x_c04b').rule, variants: [] }, '050 321 45 67').status, 'correct'); n++;
}
ok('u2x_c11', "Hi! It's 050 321 45 67. It's kb@mail.com.", "It's 050 321 45 67. It's paris5@mail.com.", 'My number is 055 219 03 88 and my email is kb@mail.com', 'kb@mail.com, 0503214567');
expect('u2x_c11', "It's kb@mail.com.", 'missing'); expect('u2x_c11', "It's 050 321 45 67.", 'missing'); expect('u2x_c11', '050 321 45 67, kb at mail dot com', 'wrong');
say('u2x_c13', 'Twenty-five. And you?', "I'm twenty-five. And you?", "I'm 30. How old are you?", "I'm thirty years old and you");
ok('u2x_c13', "I'm 25. And you?");
expect('u2x_c13', "I'm twenty-five.", 'missing', true); expect('u2x_c13', "I'm twenty-five.", 'missing');
// U3
say('u3x_c02', "I'm from Baku, Azerbaijan. And you?", "I'm from Azerbaijan. And you?", "I'm from Baku. Where are you from?");
expect('u3x_c02', "I'm from Azerbaijan.", 'missing', true); expect('u3x_c02', "I'm from Azerbaijan.", 'missing');
ok('u3x_c10', "I live in Baku. I'm from Azerbaijan.", "I'm from Azerbaijan. I live in Baku. And you?", "Hi! I'm from Azerbaijan. I live in Baku.", "I'm from Azerbaijan. I live in Baku.", "I'm from Turkey, but I live in Baku.", "I'm from Georgia and I live in London.");
expect('u3x_c10', 'I live in Baku.', 'missing'); expect('u3x_c10', "I'm from Azerbaijan.", 'missing'); expect('u3x_c10', "I'm from Azerbaijan. I live at Baku.", 'notcorrect');
ok('u3x_c13', 'Do you speak Turkish?', 'Hi! Do you speak Turkish?', 'Excuse me, do you speak Turkish?', 'I speak English. Do you speak Turkish?', "Do you speak Turkish? I don't speak Turkish.");
expect('u3x_c13', 'Are you speak Turkish?', 'wrong'); expect('u3x_c13', 'Do you speak Turkey?', 'meaning'); expect('u3x_c13', 'You speak Turkish?', 'do');
// U4
ok('u4x_c09', "No, I don't. But I have a brother.", "No, I don't. I have a husband and a son.", 'Yes. Her name is Lina.', "No. I have a brother.", "Yes, I do. Her name is Lina. She's a student.", "Yes, I do. She's twenty.", "No, I don't. I have a brother.", "No, I don't. I have a brother. His name is Elvin. He's a doctor.", "Yes, I have a sister. Her name is Nigar.");
expect('u4x_c09', 'Yes, I do.', 'missing'); expect('u4x_c09', "No, I don't. But I have a sister.", 'meaning'); expect('u4x_c09', "Yes, I do. But I don't have a sister.", 'meaning'); expect('u4x_c09', "No, I don't.", 'missing'); expect('u4x_c09', "No, I don't. I don't have a sister.", 'notcorrect'); expect('u4x_c09', 'Yes, I have.', 'wrong');
ok('u4x_c13', "This is my mother, Lala. She's fifty. She's a teacher.", "This is my mother. Her name is Lala. She's a teacher.", "This is my mother. She's fifty. She's a doctor.", "This is my mother. Her name is Lala. She's fifty and she's a teacher.");
expect('u4x_c13', 'This is my mother.', 'missing'); expect('u4x_c13', "This is my mother. Her name is Lala.", 'missing'); expect('u4x_c13', "This is my mother. His name is Lala. He's a teacher.", 'pronoun'); expect('u4x_c13', 'This are my mother.', 'wrong');
// U5
ok('u5x_c12', "I'm at home. It's on the table.", "I'm at home. Your phone is under the chair.", "I'm at home. I have your phone!", "It's in my bag. I'm at home.", "Hi! I'm at home and it's on the bed.");
expect('u5x_c12', "I'm at home.", 'missing'); expect('u5x_c12', "It's on the table.", 'missing'); expect('u5x_c12', "I'm at work. It's on the table.", 'situation'); expect('u5x_c12', "I'm in home. It's on the table.", 'preposition'); expect('u5x_c12', "I'm at home. It's on table.", 'article');
// U6
ok('u6x_c08', 'Yes, I do. I like apples too.', "No, I don't. I like apples, too.", "No, I don't like oranges. I like apples.", "No, I don't. But I like bananas.", 'Yes, I like oranges and apples.', "No, I don't. I like apples.", "Yes, I do. I like oranges and bananas.", "No, I don't. I like bananas. And you?", "Yes, I do! I really like lemons.");
expect('u6x_c08', "Yes, I do.", 'missing'); expect('u6x_c08', "No, I don't. I like apple.", 'plural'); expect('u6x_c08', "No, I don't. I like oranges.", 'meaning'); expect('u6x_c08', "Yes, I am like apples.", 'be');
ok('u6x_c11', "Can I have a salad, please? Thanks! I'm hungry.", "Thanks! Can I have a salad, please? I'm hungry.", "Can I have a salad, please? I'm hungry. Thank you!", "A sandwich, please! I'm very hungry.", "Can I have a salad, please? I'm hungry.", "A sandwich, please! I don't like salad.", "I'm really hungry. Can I have a sandwich, please?", 'Salad, please. I like salad.');
expect('u6x_c11', 'Can I have a salad, please?', 'missing'); expect('u6x_c11', "A salad, please. I don't like salad.", 'meaning'); expect('u6x_c11', "Can I have an salad, please? I'm hungry.", 'article');
ok('u6x_c14', 'My favorite food is pizza. My favorite drink is tea.', 'My favorite drink is juice. My favorite food is cake.', 'My favorite food is soup and my favorite drink is water.');
expect('u6x_c14', 'My favorite food is pizza.', 'missing'); expect('u6x_c14', 'My favorite drink is tea.', 'missing'); expect('u6x_c14', 'My favorite food pizza. My favorite drink is tea.', 'be'); expect('u6x_c14', 'Favorite food is pizza.', 'possessive');

// No new audio: every voiced line of these tasks has a recording in its speaker's voice.
const have = new Map();
const add = (file, rx) => { for (const m of fs.readFileSync(file, 'utf8').matchAll(/^\s*"((?:[^"\\]|\\.)*)":\s*\{([^}]*)\}/gm)) have.set(m[1].replace(/\\"/g, '"'), new Set([...(have.get(m[1]) ?? []), ...[...m[2].matchAll(rx)].map(x => x[1])])); };
add('src/data/audioFiles.ts', /(\w+):\s*require/g); add('src/data/remoteAudioFiles.ts', /(\w+):\s*'/g);
const missing = [];
for (const id of IDS) for (const l of voicedLines(T[id])) {
  const key = audioKey(l.text); if (!/[A-Za-z]/.test(key)) continue;
  if (!have.get(key)?.has(l.role)) missing.push(`${id}: ${l.role} “${key}”`);
}
assert.deepEqual(missing, [], `Mərhələ 1-də yeni səs olmamalıdır:\n  ${missing.join('\n  ')}`);
console.log(`check-exam-stage1: ${IDS.length} imtahan tapşırığı, ${n} cavab yoxlandı; yeni səs 0`);
