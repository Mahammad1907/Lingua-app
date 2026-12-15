// Run with node scripts/check-progression.cjs. No packages, network or device required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');
const { createStore } = require('zustand/vanilla');
const nativeLoad = Module._load;
let disk = null;
let failWrite = false;
const storage = {
  getItem: async () => disk,
  setItem: async (_key, value) => { if (failWrite) throw new Error('Simulated interruption'); disk = value; },
};
Module._load = function (id, ...args) {
  if (id === '@react-native-async-storage/async-storage') return storage;
  if (id === 'zustand') return { create: createStore };
  return nativeLoad.call(this, id, ...args);
};
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText, filename);
const NativeDate = Date;
let now = new NativeDate(2026, 9, 19, 12).getTime();
global.Date = class extends NativeDate {
  constructor(...args) { super(...(args.length ? args : [now])); }
  static now() { return now; }
};
// Checks the release rules: the temporary phone test access (src/config/testAccess.ts) is switched off here only.
require('../src/config/testAccess.ts').TEST_OPEN_SECTIONS.length = 0;
const { lessons } = require('../src/data/lessons.ts');
// Lessons with packet tasks: since 26 Nov 2026 the “…_2” parts sit between them (they run in DesignLesson, no packet tasks).
const playable = lessons.filter(l => !/_2$/.test(l.id));
const second = playable[1];
const { modules } = require('../src/data/modules.ts');
const { placementTests } = require('../src/data/placementTests.ts');
const { buildHomeCourse } = require('../src/utils/homeCourse.ts');
const { moduleHasContent, moduleTest, moduleUnlocked } = require('../src/utils/moduleAccess.ts');
const { gameLevel, localDay, previousDay } = require('../src/utils/rewards.ts');
function newStore() {
  delete require.cache[require.resolve('../src/store/userStore.ts')];
  return require('../src/store/userStore.ts').useUserStore;
}
function answerAll(store, id, options = {}) {
  // A lesson part without packet tasks (“…_2”, 26 Nov 2026) is started the way DesignLesson starts it: with its task ids.
  const design = require('../src/data/designLessons.ts').designLessons.find(l => l.id === id);
  const plain = store.getState().beginLesson(id);
  const empty = plain && store.getState().attempts[plain].expected.length === 0 && design;
  if (empty) store.getState().abandonLesson(plain);
  const attempt = empty ? store.getState().beginLesson(id, 'session', [], require('../src/utils/designLesson.ts').lessonTaskIds(design)) : plain;
  assert.ok(attempt);
  const s = store.getState();
  if (options.help) s.useHelp(attempt);
  [...s.attempts[attempt].expected, ...(s.attempts[attempt].optional ?? [])].forEach((key, i) => s.recordTask(attempt, key, options.skip && i === 0 ? null : true, `answer:${i}`));
  return attempt;
}
async function run() {
  let store = newStore();
  assert.equal(store.getState().beginLesson(lessons[0].id), '');
  await store.getState().loadFromStorage();
  assert.equal(store.getState().streak, 0, 'opening the app is not a streak day');
  const unanswered = store.getState().beginLesson(lessons[0].id);
  assert.equal((await store.getState().finishLesson(unanswered)).completed, false);
  assert.equal(store.getState().xp, 0, 'unanswered tasks cannot award completion XP');
  const speechSkipped = store.getState().beginLesson(lessons[0].id);
  const packetAttempt = store.getState().attempts[speechSkipped];
  packetAttempt.expected.forEach((key, i) => store.getState().recordTask(speechSkipped, key, true, `written:${i}`));
  packetAttempt.optional.forEach((key, i) => store.getState().recordTask(speechSkipped, key, null, `voice-skip:${i}`));
  const writtenReceipt = await store.getState().finishLesson(speechSkipped);
  assert.equal(writtenReceipt.completed, true, 'unverified speech does not erase completed written learning');
  assert.equal(writtenReceipt.xp, 30, 'skipped speech cannot claim an independent-all-tasks bonus');
  assert.ok(packetAttempt.optional.every(key => store.getState().attempts[speechSkipped].tasks[key].skipped));
  store.getState().resetAll(); await store.getState().saveToStorage();
  const first = answerAll(store, lessons[0].id);
  const [receipt, duplicate] = await Promise.all([store.getState().finishLesson(first), store.getState().finishLesson(first)]);
  assert.equal(receipt.xp, 35); assert.equal(duplicate.id, receipt.id); assert.equal(store.getState().xp, 35);
  assert.equal(store.getState().claimReceipt(first).xp, 35); assert.equal(store.getState().claimReceipt(first), undefined);
  const beforeExit = { xp: store.getState().xp, completed: [...store.getState().completedLessons], progress: JSON.stringify(store.getState().lessonProgress) };
  const abandoned = store.getState().beginLesson(lessons[0].id);
  const firstTask = store.getState().attempts[abandoned].expected[0];
  store.getState().recordTask(abandoned, firstTask, false, 'exit-test');
  assert.equal(store.getState().abandonLesson(abandoned), true);
  assert.equal(store.getState().attempts[abandoned], undefined, 'confirmed exit discards only the unfinished attempt');
  assert.equal(store.getState().xp, beforeExit.xp);
  assert.deepEqual(store.getState().completedLessons, beforeExit.completed);
  assert.equal(JSON.stringify(store.getState().lessonProgress), beforeExit.progress, 'old completed progress survives exit');
  assert.equal(store.getState().abandonLesson(first), false, 'a saved completion cannot be discarded');
  await assert.rejects(store.getState().finishLesson(abandoned), /tapılmadı/);
  const freshAttempt = store.getState().beginLesson(lessons[0].id);
  assert.deepEqual(store.getState().attempts[freshAttempt].tasks, {}, 'restarting after exit begins clean');
  store.getState().abandonLesson(freshAttempt);
  store.getState().resetHearts();
  const repeat = answerAll(store, lessons[0].id);
  assert.equal((await store.getState().finishLesson(repeat)).xp, 0);
  const skip = answerAll(store, second.id, { skip: true });
  assert.equal((await store.getState().finishLesson(skip)).completed, false);
  assert.ok(!store.getState().completedLessons.includes(second.id));
  const helped = answerAll(store, second.id, { help: true });
  assert.equal((await store.getState().finishLesson(helped)).xp, 20, 'help only removes the perfect bonus');
  const wrong = store.getState().beginLesson(playable[2].id);
  const task = store.getState().attempts[wrong].expected[0];
  store.getState().recordTask(wrong, task, false, 'one');
  store.getState().recordTask(wrong, task, false, 'one');
  assert.equal(store.getState().hearts, 4, 'double submission costs one energy');
  store.getState().attempts[wrong].expected.forEach(key => store.getState().recordTask(wrong, key, true, 'fixed'));
  assert.equal((await store.getState().finishLesson(wrong)).xp, 20, 'a retry is not perfect');
  for (let day = 20; day <= 25; day++) {
    now = new NativeDate(2026, 9, day, 12).getTime();
    const a = answerAll(store, lessons[0].id);
    const reward = (await store.getState().finishLesson(a)).xp;
    assert.equal(reward, day === 21 ? 35 : day === 25 ? 70 : 10);
    const sameDay = answerAll(store, lessons[0].id);
    assert.equal((await store.getState().finishLesson(sameDay)).xp, 0);
  }
  assert.equal(store.getState().streak, 7);
  now = new NativeDate(2026, 9, 27, 12).getTime();
  store.getState().checkDailyStreak(); assert.equal(store.getState().streak, 0);
  for (let day = 27; day <= 29; day++) {
    now = new NativeDate(2026, 9, day, 12).getTime();
    await store.getState().finishLesson(answerAll(store, lessons[0].id));
  }
  assert.equal(store.getState().streak, 3);
  assert.equal(Object.keys(store.getState().rewards).filter(k => k.startsWith('streak:') && k.endsWith(':3')).length, 2);
  for (const lesson of lessons) if (lesson.moduleId === 'module_1' && !store.getState().completedLessons.includes(lesson.id)) await store.getState().finishLesson(answerAll(store, lesson.id));
  assert.equal(store.getState().rewards['module:module_1'].amount, 100);
  const moduleXP = store.getState().xp;
  await store.getState().finishLesson(answerAll(store, lessons.filter(l => l.moduleId === 'module_1').at(-1).id)); assert.equal(store.getState().xp, moduleXP);
  while (store.getState().hearts > 0) store.getState().loseHeart();
  await store.getState().saveToStorage();
  store = newStore(); await store.getState().loadFromStorage();
  assert.equal(store.getState().hearts, 0, 'restart preserves empty energy'); assert.equal(store.getState().xp, moduleXP);
  assert.equal(store.getState().claimReceipt(first), undefined, 'cold start cannot replay reward animation');
  // A content-bearing locked module fixture, with a copy of existing questions ONLY in this test.
  modules.push({ ...modules[0], id: 'fixture_second', order: 2, lessonIds: [second.id] });
  modules.push({ ...modules[0], id: 'fixture_third', order: 3, lessonIds: [playable[2].id] });
  assert.equal(moduleTest('fixture_second'), undefined);
  placementTests.push({ ...placementTests[0], moduleId: 'fixture_second' });
  store.setState({ completedLessons: [], placementResults: [] });
  assert.equal(moduleUnlocked('fixture_second', [], []), false);
  const answers = Object.fromEntries(placementTests[0].questions.map(q => [q.id, true]));
  await assert.rejects(store.getState().finishExam('fixture_second', {}));
  const technicalId = placementTests[0].requiredQuestionIds[0];
  const evidence = { technicalTextIds: [technicalId], writtenVoiceIds: [], pendingRequiredIds: [technicalId] };
  const notVerified = await store.getState().finishExam('fixture_second', answers, evidence);
  assert.equal(notVerified.passed, false, 'correct text cannot certify required listening after a technical fallback');
  assert.equal(notVerified.xp, 0);
  assert.equal(moduleUnlocked('fixture_second', [], store.getState().placementResults), false);
  assert.deepEqual(JSON.parse(disk).placementResults.find(r => r.moduleId === 'fixture_second').evidence, evidence);
  const writtenVoice = { technicalTextIds: [], writtenVoiceIds: [technicalId], pendingRequiredIds: [technicalId] };
  assert.equal((await store.getState().finishExam('fixture_second', answers, writtenVoice)).passed, false, 'edited or typed text cannot certify required speech');
  const belowThreshold = { ...answers };
  placementTests[0].questions.slice(0, 3).forEach(q => { belowThreshold[q.id] = false; });
  assert.equal((await store.getState().finishExam('fixture_second', belowThreshold)).passed, false);
  assert.equal(moduleUnlocked('fixture_second', [], store.getState().placementResults), false);
  const passed = await store.getState().finishExam('fixture_second', answers);
  assert.equal(passed.xp, 50); assert.equal(passed.passed, true);
  assert.equal((await store.getState().finishExam('fixture_second', answers)).xp, 0);
  const essentialFailed = { ...answers, [placementTests[0].questions[0].id]: false };
  assert.equal((await store.getState().finishExam('fixture_second', essentialFailed)).passed, false, '94% cannot hide a missing required communication goal');
  const diagnosticFailed = { ...answers };
  for (const question of placementTests[0].questions) if (!placementTests[0].requiredQuestionIds.includes(question.id)) diagnosticFailed[question.id] = false;
  assert.equal((await store.getState().finishExam('fixture_second', diagnosticFailed)).passed, true, 'diagnostic grammar cannot replace the authored essential-goal pass map');
  assert.equal(moduleUnlocked('fixture_second', [], store.getState().placementResults), true);
  await store.getState().finishExam('fixture_second', belowThreshold);
  assert.equal(store.getState().placementResults.find(r => r.moduleId === 'fixture_second').correctCount, placementTests[0].questions.length, 'a failed retry does not erase a passed result');
  assert.equal(moduleUnlocked('fixture_third', [], store.getState().placementResults), false);
  assert.deepEqual(store.getState().completedLessons, []);
  const course = buildHomeCourse({ modules, language: 'en', level: 'A1', completedLessons: [], placementResults: store.getState().placementResults, availableLessonIds: new Set(lessons.map(l => l.id)) });
  assert.equal(course.items.find(i => i.id === 'fixture_second').percent, 0);
  assert.equal(course.items.find(i => i.id === 'fixture_third').state, 'locked');
  assert.equal(moduleHasContent('upcoming_en_A1_7'), false); assert.equal(moduleTest('upcoming_en_A1_7'), undefined);
  modules.splice(-2); placementTests.pop();
  // Existing users retain XP and energy, without retroactive lesson/module awards.
  disk = JSON.stringify({ xp: 543, hearts: 0, streak: 99, completedLessons: lessons.map(l => l.id), lessonProgress: [], placementResults: [] });
  store = newStore(); await store.getState().loadFromStorage();
  assert.equal(store.getState().xp, 543); assert.equal(store.getState().hearts, 0); assert.equal(store.getState().streak, 0);
  assert.equal((await store.getState().finishLesson(answerAll(store, lessons[0].id))).xp, 10);
  // A write failure cannot leave XP without its reward ID. Retry writes the same value.
  now = new NativeDate(2026, 9, 30, 12).getTime();
  const interrupted = answerAll(store, lessons[0].id); const before = store.getState().xp;
  failWrite = true; await assert.rejects(store.getState().finishLesson(interrupted));
  assert.equal(store.getState().xp, before + 10);
  failWrite = false; await store.getState().finishLesson(interrupted);
  assert.equal(store.getState().xp, before + 10);
  const persisted = JSON.parse(disk); assert.equal(persisted.xp, before + 10); assert.ok(persisted.rewards[`daily:${localDay()}`]);
  assert.equal(gameLevel(0), 1); assert.equal(gameLevel(999999), 10000);
  assert.equal(previousDay(new NativeDate(2026, 2, 1, 0, 5)), '2026-02-28');
  assert.equal(localDay(new NativeDate(2026, 0, 1, 0, 5)), '2026-01-01');
  disk = null; store = newStore(); await store.getState().loadFromStorage();
  const concurrent = [answerAll(store, lessons[0].id), answerAll(store, lessons[0].id)];
  const simultaneous = await Promise.all(concurrent.map(id => store.getState().finishLesson(id)));
  assert.deepEqual(simultaneous.map(r => r.xp).sort((a, b) => a - b), [0, 35]);
  assert.equal(store.getState().xp, 35, 'two different attempts cannot pay the same completion twice');
  // Skipping does not permanently poison an answer; only unresolved tasks retry.
  store.getState().resetAll();
  const retry = answerAll(store, lessons[0].id, { skip: true });
  const retryState = store.getState().attempts[retry];
  const missing = retryState.expected.filter(key => !retryState.tasks[key]?.resolved);
  assert.equal((await store.getState().finishLesson(retry)).completed, false);
  assert.equal(store.getState().attempts[retry].finished, false);
  assert.equal(missing.length, 1);
  store.getState().recordTask(retry, missing[0], true, 'retry-skipped', { input: 'written', assisted: true, listening: false, technicalText: true });
  assert.equal((await store.getState().finishLesson(retry)).completed, true);
  assert.equal(store.getState().attempts[retry].tasks[missing[0]].skipped, false);
  assert.equal(store.getState().lessonProgress[0].evidence.technicalText, 1);
  assert.equal(store.getState().lessonProgress[0].evidence.listeningIndependent, 0);
  assert.ok(JSON.parse(disk).lessonProgress[0].evidence, 'evidence persists with lesson progress');
  const speaking = store.getState().beginLesson(playable[6].id);
  const voiceTask = store.getState().attempts[speaking].expected[0];
  store.getState().recordTask(speaking, voiceTask, true, 'edited', { input: 'written', assisted: false, listening: false, technicalText: true });
  assert.equal(store.getState().attempts[speaking].tasks[voiceTask], undefined, 'edited text cannot prove required speech');
  store.getState().recordTask(speaking, voiceTask, true, 'spoken', { input: 'spoken', assisted: false, listening: false, technicalText: true });
  assert.equal(store.getState().attempts[speaking].tasks[voiceTask].resolved, true);
  // Codex, 15 Dec 2026: the “spoken only” rule is for the old packet voice cards. Every section's lesson 7 on the new
  // screens (DesignLesson: written / choice answers come with input 'written') must still record them and complete.
  const { getPacketLesson, mapNumber } = require('../src/data/b1Course.ts');
  const { lessonTaskIds } = require('../src/utils/designLesson.ts');
  const sevens = require('../src/data/designLessons.ts').designLessons.filter(d => { const p = getPacketLesson(d.id); return p && mapNumber(p) === 7; });
  assert.deepEqual([...new Set(sevens.map(d => d.unit))].sort(), [1, 2, 3, 4, 5, 6], 'every section has a lesson 7');
  for (const design of sevens) {
    disk = null; const st = newStore(); await st.getState().loadFromStorage();
    st.setState({ placementResults: [{ moduleId: design.moduleId ?? lessons.find(l => l.id === design.id).moduleId, passed: true }] });
    const ids = lessonTaskIds(design);
    const run7 = st.getState().beginLesson(design.id, 'session', [], ids);
    assert.ok(run7, `${design.id} opens`);
    ids.required.forEach((key, i) => st.getState().recordTask(run7, key, true, `w:${i}`, { input: 'written', assisted: false, listening: false, technicalText: false }));
    const kept = ids.required.filter(key => st.getState().attempts[run7].tasks[key]?.resolved).length;
    assert.equal(kept, ids.required.length, `${design.id}: ${kept}/${ids.required.length} written answers recorded`);
    assert.equal((await st.getState().finishLesson(run7)).completed, true, `${design.id} completes`);
  }

  console.log(`PASS (${Intl.DateTimeFormat().resolvedOptions().timeZone}): energy, hydration, migration, answer/skip/help eligibility, duplicate and repeat rewards, 3/7-day streaks, local dates, module bonus, unlock isolation, persistence and interrupted-write retry, lesson 7 of every section completes with written answers.`);
}
run().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => { global.Date = NativeDate; Module._load = nativeLoad; });
