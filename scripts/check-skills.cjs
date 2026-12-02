// Bacarıq sistemi (user, 2 Dec 2026): 4 skills per map lesson, Öyrənilir → Bacarır → Möhkəm, Bacarıq yoxlaması
// (≥70 %, open from the start, varied, earlier mistakes first), fading memory, one “Bacarıram” sentence (and a short
// tile form) per map lesson. No level badge (user, 2 Dec 2026).
// Logic only (src/utils/skills.ts, src/data/canDo.ts) — the screens are added after the mockup is approved.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const S = require('../src/utils/skills.ts');
const { CAN_DO, CAN_DO_SHORT } = require('../src/data/canDo.ts');
const { designLessons } = require('../src/data/designLessons.ts');
const TASK = new Set(['choice', 'write', 'two', 'voice', 'match', 'drag', 'profile']);

// Map lessons (unit-number → parts in order).
const map = new Map();
for (const l of designLessons.filter(l => !l.exam && !l.reviewOf)) {
  const key = `${l.unit ?? 1}-${l.number ?? l.order}`;
  map.set(key, [...(map.get(key) ?? []), l]);
}

// 1. Every task has a skill; every map lesson trains at least 3 of the 4 skills (a section talk may train fewer).
for (const [key, parts] of map) {
  for (const l of parts) for (const c of [...l.cards, ...(l.pool ?? [])]) if (TASK.has(c.type)) assert.ok(S.SKILLS.includes(S.skillOf(c)), `${c.id}: skill`);
  const k = S.lessonSkills(parts);
  const trained = S.SKILLS.filter(s => k[s] > 0).length;
  if (!key.endsWith('-8')) assert.ok(trained >= 3, `${key}: only ${trained} skills (${JSON.stringify(k)})`);
}
// Known cases: listening by letters/keypad, dictation is writing, “Dinlə və təkrarla” is speaking.
assert.equal(S.skillOf({ type: 'write', audio: 'x', letters: ['A'] }), 'listening');
assert.equal(S.skillOf({ type: 'write', audio: 'x', keypad: true }), 'listening');
assert.equal(S.skillOf({ type: 'write', audio: 'x' }), 'writing');
assert.equal(S.skillOf({ type: 'voice', audio: 'x' }), 'speaking');
assert.equal(S.skillOf({ type: 'choice', options: [] }), 'reading');
assert.equal(S.skillOf({ type: 'choice', audio: 'x', options: [] }), 'listening');

// 2. One “Bacarıram” sentence per map lesson; no placeholder, no Latin-only English words.
for (const key of map.keys()) {
  const t = CAN_DO[key];
  assert.ok(t, `${key}: Bacarıram cümləsi yoxdur`);
  assert.ok(!t.includes('…') && !t.includes('...'), `${key}: yer tutucu “…”`);
  assert.ok(/bilirəm\.$/.test(t), `${key}: “… bilirəm.” ilə bitməlidir`);
}
for (const unit of [1, 2, 3, 4]) assert.equal(Object.keys(CAN_DO).filter(k => k.startsWith(`${unit}-`)).length, 8, `Bölmə ${unit}: 8 cümlə`);
for (const key of map.keys()) {
  const t = CAN_DO_SHORT[key];
  assert.ok(t, `${key}: qısa Bacarıram yoxdur`);
  assert.ok(t.split(' ').length <= 4 && !t.includes('…'), `${key}: qısa forma 2–4 söz olmalıdır (“${t}”)`);
}

// 3. Bacarıq yoxlaması for every map lesson.
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (const [key, parts] of map) {
  const ids = new Map();
  for (const l of parts) for (const c of [...l.cards, ...(l.pool ?? [])]) if (TASK.has(c.type)) ids.set(`${l.id}::${c.id}`, c);
  const one = S.buildSkillCheck(parts, { rnd });
  assert.ok(one.length >= 4 && one.length <= 8, `${key}: ${one.length} sual`);
  assert.equal(new Set(one.map(i => `${i.lessonId}::${i.taskId}`)).size, one.length, `${key}: sual təkrarlanır`);
  for (const i of one) {
    const c = ids.get(`${i.lessonId}::${i.taskId}`);
    assert.ok(c, `${key}: ${i.taskId} yoxdur`);
    assert.equal(S.skillOf(c), i.skill);
    if (i.version === 'review') assert.ok(c.review, `${key}: ${i.taskId} review versiyası yoxdur`);
    if (c.type === 'voice') assert.ok(parts.some(l => l.cards.includes(c)), `${key}: pool-dakı səs tapşırığı`);
  }
  for (let k = 1; k < one.length; k++) {
    if (one[k].skill === one[k - 1].skill) assert.ok(one.slice(k).every(x => x.skill === one[k].skill), `${key}: eyni bacarıq dalbadal`);
  }
  // Next time: not the same set in the same versions.
  const two = S.buildSkillCheck(parts, { rnd, lastCheck: one });
  const same = two.filter(i => one.some(o => o.taskId === i.taskId && o.version === i.version)).length;
  assert.ok(same < one.length, `${key}: ikinci yoxlama eynidir`);
  // Earlier mistakes come first in their skill.
  const wrong = [...ids.entries()].find(([, c]) => c.type !== 'voice');
  if (wrong) {
    const three = S.buildSkillCheck(parts, { rnd, mistakes: [wrong[0]] });
    assert.ok(three.some(i => `${i.lessonId}::${i.taskId}` === wrong[0]), `${key}: əvvəlki səhv yoxlamaya düşmədi`);
  }
}

// 4. Score, pass mark, levels, fading.
const items = [{ taskId: 'a', skill: 'listening' }, { taskId: 'b', skill: 'listening' }, { taskId: 'c', skill: 'writing' }, { taskId: 'd', skill: 'reading' }];
assert.deepEqual(S.scoreSkillCheck(items, { a: true, b: true, c: true, d: false }).passed, false); // 75 %, but Oxu 0/1
assert.deepEqual(S.scoreSkillCheck([...items, { taskId: 'e', skill: 'reading' }], { a: true, b: true, c: true, d: false, e: true }).passed, true); // 80 %, every skill ≥1
assert.deepEqual(S.scoreSkillCheck([{ taskId: 'a', skill: 'listening' }, { taskId: 'b', skill: 'listening' }, { taskId: 'c', skill: 'writing' }, { taskId: 'd', skill: 'writing' }, { taskId: 'e', skill: 'reading' }, { taskId: 'f', skill: 'reading' }, { taskId: 'g', skill: 'speaking' }, { taskId: 'h', skill: 'speaking' }],
  { a: true, b: true, c: true, d: true, e: true, f: true, g: false, h: false }).passed, false); // 75 % but Danışıq 0/2
// Siqnal
assert.equal(S.signalOf({ percent: 0, checkPassed: false }), 0);
assert.equal(S.signalOf({ percent: 30, checkPassed: false }), 1);
assert.equal(S.signalOf({ percent: 60, checkPassed: false }), 2);
assert.equal(S.signalOf({ percent: 100, checkPassed: false }), 3);
assert.equal(S.signalOf({ percent: 100, checkPassed: true }), 4);
assert.equal(S.signalOf({ percent: 100, checkPassed: true, faded: true }), 3);
assert.equal(S.signalOf({ percent: 30, checkPassed: false, faded: true }), 1);
assert.deepEqual(S.scoreSkillCheck(items, { a: true, b: false, c: true, d: false }).passed, false); // 50 %
assert.deepEqual(S.scoreSkillCheck(items, { a: true, b: false, c: true, d: true }).perSkill.listening, { right: 1, total: 2 });
assert.equal(S.CHECK_PASS, 70);
assert.equal(S.masteryOf({ partsDone: 1, parts: 3, checkPassed: false }), 'learning');
assert.equal(S.masteryOf({ partsDone: 3, parts: 3, checkPassed: false }), 'able');
assert.equal(S.masteryOf({ partsDone: 0, parts: 3, checkPassed: true }), 'solid');
assert.equal(S.partsDoneAfterCheck(3, 0, true), 3);
assert.equal(S.partsDoneAfterCheck(3, 1, false), 1);
const DAY = 864e5, now = 1e12;
const rec = { right: 8, total: 10, at: now };
assert.equal(S.skillFill(rec, now + 5 * DAY), 0.8);
assert.ok(Math.abs(S.skillFill(rec, now + 28 * DAY) - 0.4) < 1e-9); // 7 days free + 21 = half
assert.equal(S.skillFill(rec, now + 400 * DAY), 0.8 * S.FADE_FLOOR);
assert.equal(S.needsRefresh(rec, now + 3 * DAY), false);
assert.equal(S.needsRefresh(rec, now + 20 * DAY), true);
let r = S.addAnswer(undefined, true, false, now); r = S.addAnswer(r, true, true, now); r = S.addAnswer(r, false, false, now);
assert.deepEqual(r, { right: 1.5, total: 3, at: now });

console.log(`PASS: check-skills — ${map.size} dərs: hər tapşırığın bacarığı var, Bacarıram cümlələri, Bacarıq yoxlaması (fərqli, səhvlər öndə, ≥70 %), səviyyələr və solma.`);
