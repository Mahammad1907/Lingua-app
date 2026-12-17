// V2 screen S2 · “Soruş və et” (src/utils/screens/askAct.ts, pilot u6d2_c07; docs/ekran-v2/vizual/v3/S2_plan.md).
// 1. The reducer: phases, repair on wrong / unknown, writing instead of a skip, the question stored once, a wrong act is
//    practice only, stale actions ignored, and no dead end (every reachable state reaches done by the written path).
// 2. Completion (the real store, src/store/userStore.ts): U6 D2 with u6d2_c07 answered through S2 completes with the
//    same XP as the lesson answered normally, u6d2_c07 is written once, a wrong act changes nothing, and an unverified
//    or skipped u6d2_c07 does not complete the lesson. withScreens keeps u6d2_c07 required.
// 3. Broken copies of the reducer (one that skips, one that stores twice, one where the act changes the result) must
//    fail the assertion of the rule they break.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const A = require('../src/utils/screens/askAct.ts');
const SPEC = { taskId: 'u6d2_c07', choices: ['coffee_black', 'coffee_milk'], rightChoice: 'coffee_black' };
const WRITTEN_PATH = [{ type: 'cantSpeak' }, { type: 'ask', status: 'correct', written: true }, { type: 'partnerEnd' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }];

/** Runs actions with the current seq; counts shouldStore transitions. */
function drive(reducer, actions, state = A.initAskAct(SPEC), log = []) {
  let stores = 0;
  for (const a of actions) {
    const next = reducer(state, { ...a, seq: state.seq });
    if (A.shouldStore(state, next)) stores++;
    log.push(next); state = next;
  }
  return { state, stores, log };
}

// ── Rules as functions of a reducer, so broken copies can be checked against the same assertions ──
function ruleNoSkip(reducer) {
  for (const type of ['skip', 'continue', 'next', 'giveUp']) {
    let s = reducer(A.initAskAct(SPEC), { type: 'start', seq: 0 });
    const after = reducer(s, { type, seq: s.seq });
    assert.equal(after.phase, 'ask', `no skip: “${type}” must not leave ask (required card)`);
    assert.equal(A.taskRecord(after), null, `no skip: “${type}” must not create a result`);
  }
  // Unknown / wrong forever: never done, never stored.
  const { state, stores } = drive(reducer, [{ type: 'start' }, ...Array(5).fill([{ type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' }]).flat()]);
  assert.equal(state.phase, 'ask', 'no skip: unknown speech keeps the learner in ask');
  assert.equal(stores, 0, 'no skip: unknown speech is never stored');
}
function ruleStoredOnce(reducer) {
  const { state, stores } = drive(reducer, [{ type: 'start' }, { type: 'ask', status: 'wrong', written: false }, { type: 'partnerEnd' },
    { type: 'ask', status: 'correct', written: false }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' },
    { type: 'act', choice: 'coffee_milk' }, { type: 'replay' }, { type: 'partnerEnd' }, { type: 'retryAct' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }]);
  assert.equal(state.phase, 'done');
  assert.equal(stores, 1, `stored once: shouldStore fired ${stores} times`);
}
function ruleActPracticeOnly(reducer) {
  const base = drive(reducer, [{ type: 'start' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' }]);
  const before = A.taskRecord(base.state);
  const wrong = drive(reducer, [{ type: 'act', choice: 'coffee_milk' }], base.state);
  assert.equal(wrong.stores, 0, 'act practice: a wrong act stores nothing');
  assert.equal(wrong.state.actPractice, true);
  assert.deepEqual(A.taskRecord(wrong.state), before, 'act practice: the question result is unchanged by a wrong act');
}

// ── 1. The reducer ──
function reducerTests() {
  const R = A.askActReducer;
  let s = A.initAskAct(SPEC);
  assert.equal(s.phase, 'intro'); assert.equal(s.micLocked, true);
  assert.throws(() => A.initAskAct({ ...SPEC, rightChoice: 'tea' }), /rightChoice/);
  // Stale seq: ignored, same object.
  assert.equal(R(s, { type: 'start', seq: 7 }), s, 'a stale action is ignored');
  s = R(s, { type: 'start', seq: 0 });
  assert.equal(s.phase, 'ask'); assert.equal(s.micLocked, false); assert.equal(s.seq, 1);
  assert.equal(R(s, { type: 'start', seq: 0 }), s, 'the old seq is rejected after it was used');

  // Spoken happy path.
  const spoken = drive(R, [{ type: 'start' }, { type: 'ask', status: 'correct', written: false }]);
  assert.equal(spoken.state.phase, 'answer'); assert.equal(spoken.state.askOk, true);
  assert.equal(spoken.state.partnerLine, 'answer'); assert.equal(spoken.state.micLocked, true, 'mic locked while the partner speaks');
  assert.deepEqual(A.taskRecord(spoken.state), { correct: true, written: false, assisted: false, partial: false });
  assert.equal(R(spoken.state, { type: 'act', choice: 'coffee_black', seq: spoken.state.seq }), spoken.state, 'no act before the answer ends');
  const ended = drive(R, [{ type: 'partnerEnd' }], spoken.state).state; // audio end or audio error: the same action
  assert.equal(ended.phase, 'act'); assert.equal(ended.askOk, true);
  const right = drive(R, [{ type: 'act', choice: 'coffee_black' }], ended).state;
  assert.equal(right.phase, 'check'); assert.equal(right.partnerLine, 'thanks'); assert.equal(right.actPractice, false);
  assert.equal(drive(R, [{ type: 'partnerEnd' }], right).state.phase, 'done');

  // Wrong / unknown → “Sorry?”, stay in ask; a written question may come while “Sorry?” plays, a spoken one may not.
  for (const status of ['wrong', 'unknown']) {
    const r = drive(R, [{ type: 'start' }, { type: 'ask', status, written: false }]).state;
    assert.equal(r.phase, 'ask'); assert.equal(r.partnerLine, 'repair'); assert.equal(r.askOk, false); assert.equal(A.taskRecord(r), null);
    assert.equal(r.micLocked, true);
    assert.equal(R(r, { type: 'ask', status: 'correct', written: false, seq: r.seq }), r, 'no speaking over “Sorry?”');
    assert.equal(R(r, { type: 'ask', status: 'correct', written: true, seq: r.seq }).phase, 'answer');
  }
  // Partial (accepted with a slip) proceeds and is marked.
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'ask', status: 'partial', written: false }]).state).partial, true);

  // “İndi danışa bilmirəm” → written mode, never skip; a spoken answer cannot arrive then.
  const w = drive(R, [{ type: 'start' }, { type: 'cantSpeak' }]).state;
  assert.equal(w.mode, 'written'); assert.equal(w.phase, 'ask'); assert.equal(A.taskRecord(w), null);
  assert.equal(R(w, { type: 'ask', status: 'correct', written: false, seq: w.seq }), w);
  const fromIntro = drive(R, [{ type: 'cantSpeak' }]).state;
  assert.equal(fromIntro.phase, 'ask'); assert.equal(fromIntro.mode, 'written');
  const writtenRun = drive(R, WRITTEN_PATH);
  assert.equal(writtenRun.state.phase, 'done'); assert.equal(writtenRun.stores, 1);
  assert.deepEqual(A.taskRecord(writtenRun.state), { correct: true, written: true, assisted: false, partial: false }, 'written ⇒ writing skill');

  // Written after “Özünü dinlə” ⇒ Köməklə (by flag or by the earlier action); spoken after it is not.
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' },
    { type: 'ask', status: 'correct', written: true, afterSelfListen: true }]).state).assisted, true);
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'selfListen' }, { type: 'ask', status: 'correct', written: true }]).state).assisted, true);
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'selfListen' }, { type: 'ask', status: 'correct', written: false }]).state).assisted, false);
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'help' }, { type: 'ask', status: 'correct', written: false }]).state).assisted, true, 'Kömək ⇒ Köməklə');

  // Wrong act: practice, retry, replay.
  const act = drive(R, [{ type: 'start' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' }, { type: 'act', choice: 'coffee_milk' }]).state;
  assert.equal(act.phase, 'check'); assert.equal(act.actPractice, true); assert.equal(act.partnerLine, null); assert.equal(act.askOk, true);
  const replay = drive(R, [{ type: 'replay' }], act).state;
  assert.equal(replay.partnerLine, 'answer'); assert.equal(replay.partnerSpeaking, true);
  assert.equal(drive(R, [{ type: 'partnerEnd' }], replay).state.phase, 'check');
  assert.equal(drive(R, [{ type: 'retryAct' }], act).state.phase, 'act');
  assert.equal(R(act, { type: 'act', choice: 'not-on-the-table', seq: act.seq }), act);

  ruleNoSkip(R); ruleStoredOnce(R); ruleActPracticeOnly(R);

  // No dead end: every reachable state (any action, any order, depth 8) still reaches done by the written path.
  const actions = [{ type: 'start' }, { type: 'cantSpeak' }, { type: 'help' }, { type: 'selfListen' }, { type: 'partnerEnd' }, { type: 'retryAct' }, { type: 'replay' },
    ...SPEC.choices.map(choice => ({ type: 'act', choice })),
    ...['correct', 'partial', 'wrong', 'unknown'].flatMap(status => [true, false].map(written => ({ type: 'ask', status, written })))];
  const key = st => JSON.stringify({ ...st, seq: 0 });
  const seen = new Map([[key(A.initAskAct(SPEC)), A.initAskAct(SPEC)]]);
  let frontier = [...seen.values()];
  for (let depth = 0; depth < 8 && frontier.length; depth++) {
    const nextFrontier = [];
    for (const st of frontier) for (const a of actions) {
      const n = R(st, { ...a, seq: st.seq });
      if (!seen.has(key(n))) { seen.set(key(n), n); nextFrontier.push(n); }
    }
    frontier = nextFrontier;
  }
  const escape = [{ type: 'partnerEnd' }, { type: 'retryAct' }, { type: 'partnerEnd' }, ...WRITTEN_PATH];
  for (const st of seen.values()) {
    if (st.phase === 'done') continue;
    let cur = st;
    for (let i = 0; i < 6 && cur.phase !== 'done'; i++) cur = drive(R, escape, cur).state;
    assert.equal(cur.phase, 'done', `dead end from ${key(st)}`);
    assert.ok(A.taskRecord(cur), 'done always has the question result');
  }
  return seen.size;
}

// ── 3. Broken copies ──
function brokenSamples() {
  const R = A.askActReducer;
  const skips = (s, a) => a.type === 'skip' && s.phase === 'ask' ? { ...s, phase: 'done', seq: s.seq + 1 } : R(s, a);
  // Forgets that the result was stored when the act starts, then marks it again on the next action → a second write.
  const twice = (s, a) => {
    let n = R(s, a); if (n === s) return n;
    if (a.type === 'partnerEnd' && n.phase === 'act') return { ...n, stored: false };
    if (!n.stored && n.askResult) n = { ...n, stored: true };
    return n;
  };
  const actTouches = (s, a) => { const n = R(s, a); return a.type === 'act' && n.actPractice ? { ...n, askResult: { ...n.askResult, assisted: true } } : n; };
  assert.throws(() => ruleNoSkip(skips), /no skip/, 'a reducer that skips must fail the no-skip rule');
  assert.throws(() => ruleStoredOnce(twice), /stored once/, 'a reducer that stores twice must fail the stored-once rule');
  assert.throws(() => ruleActPracticeOnly(actTouches), /act practice/, 'a wrong act that changes the result must fail');
  // And a store double write: the store test's counter catches it (checked below on the real store).
}

// ── 2. Completion on the real store ──
async function completionTests() {
  const { createStore } = require('zustand/vanilla');
  const nativeLoad = Module._load;
  let disk = null;
  Module._load = function (id, ...args) {
    if (id === '@react-native-async-storage/async-storage') return { getItem: async () => disk, setItem: async (_k, v) => { disk = v; } };
    if (id === 'zustand') return { create: createStore };
    return nativeLoad.call(this, id, ...args);
  };
  try {
    require('../src/config/testAccess.ts').TEST_OPEN_SECTIONS.length = 0;
    const { designLessons, rawDesignLessons } = require('../src/data/designLessons.ts');
    const { lessonTaskIds } = require('../src/utils/designLesson.ts');
    const { SCREEN_OVERRIDES, withScreens } = require('../src/data/screens/index.ts');
    const design = designLessons.find(l => l.cards.some(c => c.id === 'u6d2_c07'));
    assert.equal(design.id, 'a1_en_b6_d2');
    const ids = lessonTaskIds(design);
    assert.ok(ids.required.includes('u6d2_c07'), 'u6d2_c07 is required in U6 D2');

    // withScreens: an S2 override for u6d2_c07 (made up here, unit 6 switch on) keeps the card required and the lesson's
    // required / optional lists unchanged.
    const raw = rawDesignLessons.find(l => l.id === design.id);
    const old = raw.cards.find(c => c.id === 'u6d2_c07');
    const { id: _i, number: _n, ...rest } = old;
    SCREEN_OVERRIDES[6] = { u6d2_c07: { ...rest, screen: 'S2.masa', review: old.review } };
    try {
      const on = withScreens(raw, { 6: true }, new Set()); // not waiting: this test swaps the made-up S2 card in
      const card = on.cards.find(c => c.id === 'u6d2_c07');
      assert.equal(card.screen, 'S2.masa'); assert.equal(card.progress, 'required'); assert.equal(card.number, old.number);
      assert.deepEqual(lessonTaskIds(on), lessonTaskIds(raw), 'S2 override keeps required / optional');
    } finally { delete SCREEN_OVERRIDES[6]; }

    const evidence = written => ({ input: written ? 'written' : 'spoken', assisted: false, listening: false, technicalText: false });
    async function freshRun(answerC07) {
      disk = null;
      delete require.cache[require.resolve('../src/store/userStore.ts')];
      const store = require('../src/store/userStore.ts').useUserStore;
      await store.getState().loadFromStorage();
      store.setState({ placementResults: [{ moduleId: 'module_6', passed: true }] });
      const attempt = store.getState().beginLesson(design.id, 'session', [], ids);
      assert.ok(attempt, 'U6 D2 opens');
      let c07Writes = 0;
      const realRecord = store.getState().recordTask;
      const record = (...args) => { if (args[1] === 'u6d2_c07') c07Writes++; return realRecord(...args); };
      for (const [i, key] of ids.required.entries()) {
        if (key === 'u6d2_c07') answerC07(record, attempt);
        else record(attempt, key, true, `w:${i}`, evidence(true));
      }
      const hearts = store.getState().hearts;
      const receipt = await store.getState().finishLesson(attempt);
      return { store, attempt, receipt, c07Writes, hearts, task: store.getState().attempts[attempt].tasks.u6d2_c07 };
    }

    // Baseline: the old choice card answered normally (written / tapped, independent).
    const normal = await freshRun((record, attempt) => record(attempt, 'u6d2_c07', true, 'u6d2_c07:choice', evidence(true)));
    assert.equal(normal.receipt.completed, true);

    // S2 written path, with a wrong ask and a wrong act on the way; the screen stores only when shouldStore says so.
    const s2 = await freshRun((record, attempt) => {
      let st = A.initAskAct(SPEC);
      for (const a of [{ type: 'start' }, { type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' }, { type: 'cantSpeak' },
        { type: 'ask', status: 'wrong', written: true }, { type: 'partnerEnd' }, { type: 'ask', status: 'correct', written: true }, { type: 'partnerEnd' },
        { type: 'act', choice: 'coffee_milk' }, { type: 'retryAct' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }]) {
        const next = A.askActReducer(st, { ...a, seq: st.seq });
        if (A.shouldStore(st, next)) { const r = A.taskRecord(next); record(attempt, 'u6d2_c07', r.correct, 'u6d2_c07:s2', { ...evidence(r.written), assisted: r.assisted, partial: r.partial }); }
        st = next;
      }
      assert.equal(st.phase, 'done');
    });
    assert.equal(s2.receipt.completed, true, 'U6 D2 completes with u6d2_c07 answered through S2 (written)');
    assert.equal(s2.receipt.xp, normal.receipt.xp, `XP unchanged: S2 ${s2.receipt.xp} vs normal ${normal.receipt.xp}`);
    assert.equal(s2.receipt.correct, normal.receipt.correct); assert.equal(s2.receipt.total, normal.receipt.total);
    assert.equal(s2.c07Writes, 1, `u6d2_c07 written to the store once, not ${s2.c07Writes}`);
    assert.equal(s2.task.wrong, 0, 'the wrong act (and the repairs) did not count as a wrong answer');
    assert.equal(s2.task.firstCorrect, true);
    assert.equal(s2.task.evidence.input, 'written');
    assert.equal(s2.hearts, normal.hearts, 'no heart lost on the wrong act');

    // Unverified speech only: the reducer never stores → u6d2_c07 is missing → not complete.
    const unverified = await freshRun((record, attempt) => {
      let st = A.initAskAct(SPEC);
      for (const a of [{ type: 'start' }, ...Array(3).fill([{ type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' }]).flat()]) {
        const next = A.askActReducer(st, { ...a, seq: st.seq });
        if (A.shouldStore(st, next)) record(attempt, 'u6d2_c07', true, 'u6d2_c07:s2', evidence(false));
        st = next;
      }
      assert.equal(A.taskRecord(st), null);
    });
    assert.equal(unverified.c07Writes, 0);
    assert.equal(unverified.receipt.completed, false, 'unverified u6d2_c07 does not complete U6 D2');
    assert.equal(unverified.receipt.xp, 0);

    // Skipped (what an old skip records: null) does not complete either.
    const skipped = await freshRun((record, attempt) => record(attempt, 'u6d2_c07', null, 'u6d2_c07:skip'));
    assert.equal(skipped.receipt.completed, false, 'skipped u6d2_c07 does not complete U6 D2');

    // Broken sample on the store side: a screen that stores on every correct-looking state writes twice → caught.
    const double = await freshRun((record, attempt) => {
      record(attempt, 'u6d2_c07', true, 'u6d2_c07:s2', evidence(true)); record(attempt, 'u6d2_c07', true, 'u6d2_c07:s2b', evidence(true));
    });
    assert.throws(() => assert.equal(double.c07Writes, 1, 'double write'), /double write/);

    // Store fact (not asserted as a rule, reported): U6 D2 is a packet lesson, so settlePacketTask('skipped' | 'unverified')
    // on u6d2_c07 makes finishLesson complete it. S2 never calls settlePacketTask (no skip, no “continue unverified”).
    return { xp: s2.receipt.xp };
  } finally { Module._load = nativeLoad; }
}

(async () => {
  const states = reducerTests();
  brokenSamples();
  const { xp } = await completionTests();
  console.log(`PASS: S2 askAct — ${states} reachable states reach done by writing, no skip, stored once, wrong act = practice; U6 D2 completes via S2 written (XP ${xp} = normal), 1 write for u6d2_c07, unverified / skipped do not complete; 4 broken copies fail.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
