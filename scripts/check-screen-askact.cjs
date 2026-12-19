// V2 screen S2 · “Soruş və et” (src/utils/screens/askAct.ts, pilot u6d2_c07; docs/ekran-v2/vizual/v3/S2_plan.md).
// 1. The reducer: phases, repair on wrong / unknown, writing instead of a skip, the question stored once, a wrong act is
//    practice only, stale actions ignored, and no dead end (every reachable state reaches done by the written path).
// 2. The owner's eight S2 guarantees (SAHIB_QERARLARI_18DEK.md §5), each a named test of its own (§5.1 … §5.8); §5.8
//    and the completion cases run on the real store (src/store/userStore.ts).
// 3. Broken copies of the reducer (one that skips, one that stores twice, one where the act changes the result, one that
//    loses the first wrong, one that takes a technical error for a wrong question, one that lets the learner act on an
//    answer they could not hear) must fail the assertion of the rule they break.
// 4. The scene's layout (src/utils/screens/askStage.ts, owner 18 Dec 2026) at every scene size the five phones give, with and
//    without a table pose: the voice bubble's column never reaches the partner (face, hair, hands — zoom included), the
//    figure stays inside the scene, no flat-cut body (the portrait's bottom is under the table edge), the things stand
//    on the table (baseline below the edge, inside the scene) and stay in front of the partner; and offline: the act's
//    buttons and the reducer never depend on a picture (a missing picture cannot block the card or cost its XP), the
//    green confirmation is not drawn on the scene.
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
const passed = [];
/** One named guarantee: its own assertion messages carry its name, and it is listed in the PASS line. */
function test(name, fn) {
  try { fn(); } catch (e) { e.message = `${name}: ${e.message}`; throw e; }
  passed.push(name);
}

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
  // Unknown forever: never done, never stored.
  const { state, stores } = drive(reducer, [{ type: 'start' }, ...Array(5).fill([{ type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' }]).flat()]);
  assert.equal(state.phase, 'ask', 'no skip: unknown speech keeps the learner in ask');
  assert.equal(stores, 0, 'no skip: unknown speech is never stored');
}
/** §5.1 The first graded wrong question's result is kept: stored as wrong, and a later right question does not replace it. */
function ruleFirstWrongKept(reducer) {
  const r = drive(reducer, [{ type: 'start' }, { type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' },
    { type: 'ask', status: 'wrong', written: false }]);
  assert.equal(r.stores, 1, 'first wrong kept: the first graded (wrong) question is stored');
  assert.deepEqual(A.taskRecord(r.state), { correct: false, written: false, assisted: false, partial: false }, 'first wrong kept: the result is the wrong question');
  assert.equal(r.state.wrongPanel, true); assert.equal(r.state.partnerLine, 'repair');
  // Practice after it: right question, the answer, the act, done — the wrong stays, nothing is written again.
  const after = drive(reducer, [{ type: 'partnerEnd' }, { type: 'retryAsk' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' },
    { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }], r.state);
  assert.equal(after.state.phase, 'done', 'first wrong kept: the practice question still leads to the end');
  assert.equal(after.stores, 0, 'first wrong kept: the later right question writes nothing');
  assert.equal(A.taskRecord(after.state).correct, false, 'first wrong kept: a later right question does not replace the first wrong');
  // “Davam et” instead: the partner answers, the result is still the wrong one.
  const cont = drive(reducer, [{ type: 'partnerEnd' }, { type: 'continue' }], r.state);
  assert.equal(cont.state.phase, 'answer'); assert.equal(A.taskRecord(cont.state).correct, false, 'first wrong kept: “Davam et” keeps it');
}
/** §5.3 A wrong question is not a technical error, and a technical error is not a wrong question. */
function ruleWrongIsNotTech(reducer) {
  const tech = drive(reducer, [{ type: 'start' }, { type: 'tech' }, { type: 'tech' }]);
  assert.equal(tech.stores, 0, 'wrong ≠ technical: a technical error stores nothing');
  assert.equal(A.taskRecord(tech.state), null, 'wrong ≠ technical: a technical error is no result');
  assert.equal(tech.state.notice, 'tech'); assert.equal(tech.state.partnerLine, null, 'wrong ≠ technical: no “Sorry?” for a technical error');
  assert.equal(tech.state.micLocked, false, 'wrong ≠ technical: the mic stays open after a technical error');
  const then = drive(reducer, [{ type: 'ask', status: 'correct', written: false }], tech.state);
  assert.equal(A.taskRecord(then.state).correct, true, 'wrong ≠ technical: after a technical error the first real question counts as first');
  const wrong = drive(reducer, [{ type: 'start' }, { type: 'ask', status: 'wrong', written: false }]);
  assert.equal(wrong.state.notice, 'wrong', 'wrong ≠ technical: a wrong question is not shown as a technical error');
  assert.equal(A.taskRecord(wrong.state).correct, false, 'wrong ≠ technical: a wrong question is graded');
  // A technical error after the stored wrong changes nothing about it.
  const later = drive(reducer, [{ type: 'partnerEnd' }, { type: 'retryAsk' }, { type: 'tech' }], wrong.state);
  assert.deepEqual(A.taskRecord(later.state), A.taskRecord(wrong.state), 'wrong ≠ technical: a later technical error does not touch the result');
}
/** §5.4 The partner's audio fails: the learner is never made to act without the answer — ▶ again and “Mətni göstər”. */
function ruleNoBlindAct(reducer) {
  const failed = drive(reducer, [{ type: 'start' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerFail' }]).state;
  assert.equal(failed.phase, 'act'); assert.equal(failed.answerFailed, true);
  assert.equal(A.canAct(failed), false, 'no blind act: the act is locked while the answer was not heard');
  for (const choice of SPEC.choices) assert.equal(reducer(failed, { type: 'act', choice, seq: failed.seq }).phase, 'act', `no blind act: “${choice}” must not be taken unheard`);
  // ▶ again: heard → the act opens.
  const replay = drive(reducer, [{ type: 'replay' }], failed).state;
  assert.equal(replay.partnerSpeaking, true, 'no blind act: ▶ plays the answer again');
  const heard = drive(reducer, [{ type: 'partnerEnd' }], replay).state;
  assert.equal(A.canAct(heard), true, 'no blind act: heard again → the act opens');
  // Failed again → still locked; the technical alternative (its words) opens it.
  const twice = drive(reducer, [{ type: 'partnerFail' }], replay).state;
  assert.equal(A.canAct(twice), false, 'no blind act: a second failure keeps it locked');
  const shown = drive(reducer, [{ type: 'showAnswer' }], twice).state;
  assert.equal(shown.answerShown, true, 'no blind act: “Mətni göstər” is offered when the audio failed');
  assert.equal(drive(reducer, [{ type: 'act', choice: 'coffee_black' }, { type: 'partnerFail' }], shown).state.phase, 'done', 'no blind act: a failed “Oh, thanks!” still ends the card');
  // The words are not handed out when the audio worked.
  const ok = drive(reducer, [{ type: 'start' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' }]).state;
  assert.equal(reducer(ok, { type: 'showAnswer', seq: ok.seq }), ok, 'no blind act: no free text when the audio played');
}
/** §5.6 The right question's result is not written a second time. */
function ruleStoredOnce(reducer) {
  const { state, stores } = drive(reducer, [{ type: 'start' }, { type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' },
    { type: 'ask', status: 'correct', written: false }, { type: 'ask', status: 'correct', written: false }, { type: 'ask', status: 'correct', written: true }, { type: 'partnerEnd' },
    { type: 'act', choice: 'coffee_milk' }, { type: 'replay' }, { type: 'partnerEnd' }, { type: 'retryAct' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }]);
  assert.equal(state.phase, 'done');
  assert.equal(stores, 1, `stored once: shouldStore fired ${stores} times`);
}
/** §5.5 A wrong act is local practice only. */
function ruleActPracticeOnly(reducer) {
  const base = drive(reducer, [{ type: 'start' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' }]);
  const before = A.taskRecord(base.state);
  const wrong = drive(reducer, [{ type: 'act', choice: 'coffee_milk' }], base.state);
  assert.equal(wrong.stores, 0, 'act practice: a wrong act stores nothing');
  assert.equal(wrong.state.actPractice, true);
  assert.deepEqual(A.taskRecord(wrong.state), before, 'act practice: the question result is unchanged by a wrong act');
  const again = drive(reducer, [{ type: 'retryAct' }, { type: 'act', choice: 'coffee_milk' }, { type: 'retryAct' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }], wrong.state);
  assert.equal(again.state.phase, 'done'); assert.equal(again.stores, 0, 'act practice: repeated wrong acts store nothing');
  assert.deepEqual(A.taskRecord(again.state), before, 'act practice: the result is unchanged at the end');
}

/** Kömək: the hint alone is ordinary help (as the old card, no hintAssists, and S3); only Nümunə makes it Köməklə. */
function ruleHintNotAssisted(reducer) {
  const hint = drive(reducer, [{ type: 'start' }, { type: 'help' }, { type: 'ask', status: 'correct', written: false }]).state;
  assert.equal(A.taskRecord(hint).assisted, false, 'hint: the hint alone does not make the result Köməklə');
  const sample = drive(reducer, [{ type: 'start' }, { type: 'help' }, { type: 'sample' }, { type: 'ask', status: 'correct', written: false }]).state;
  assert.equal(A.taskRecord(sample).assisted, true, 'hint: Nümunə ⇒ Köməklə');
}
/** A partner line that stops without its end (stopAudio on leaving / blur / the learner's take, or a newer sound) is
 *  noticed by the screen (lineCutOff) and ended as failed; from every state where the partner “speaks”, that leaves a
 *  way on — the mic opens, “Davam et” on the wrong panel works, the answer can be heard again or read. */
function ruleNoStuckLine(cutOff, reducer, states) {
  const w = (o = {}) => ({ token: 1, at: 0, sawPlaying: false, ended: false, ...o });
  assert.equal(cutOff(w({ sawPlaying: true }), true, 10), false, 'stuck line: still playing is not cut off');
  assert.equal(cutOff(w({ sawPlaying: true }), false, 10), true, 'stuck line: played, then stopped without its end → cut off');
  assert.equal(cutOff(w({ sawPlaying: true, ended: true }), false, 10), false, 'stuck line: a line that ended normally is not cut off again');
  assert.equal(cutOff(w(), false, 100), false, 'stuck line: a line about to start is not cut off at once');
  assert.equal(cutOff(w(), false, A.LINE_START_LIMIT), true, 'stuck line: a line that never started is cut off after the limit');
  assert.equal(cutOff(null, false, 0), false);
  let speaking = 0;
  for (const st of states) {
    if (!st.partnerSpeaking) continue;
    speaking++;
    const n = reducer(st, { type: 'partnerFail', seq: st.seq });
    assert.equal(n.partnerSpeaking, false, `stuck line: partnerFail must end the line (${st.phase}/${st.partnerLine})`);
    if (n.phase === 'ask' && !n.wrongPanel) assert.equal(n.micLocked, false, 'stuck line: the mic opens again');
    if (n.phase === 'ask' && n.wrongPanel) assert.notEqual(reducer(n, { type: 'continue', seq: n.seq }), n, 'stuck line: “Davam et” works');
    if (n.phase === 'act' || (n.phase === 'check' && n.actPractice)) assert.notEqual(reducer(n, { type: 'replay', seq: n.seq }), n, 'stuck line: ▶ again works');
    if (n.phase === 'check' && n.actOk) assert.fail('stuck line: a cut “Oh, thanks!” must end the card (done)');
  }
  assert.ok(speaking > 0);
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
  const ended = drive(R, [{ type: 'partnerEnd' }], spoken.state).state;
  assert.equal(ended.phase, 'act'); assert.equal(ended.askOk, true); assert.equal(ended.answerHeard, true);
  const right = drive(R, [{ type: 'act', choice: 'coffee_black' }], ended).state;
  assert.equal(right.phase, 'check'); assert.equal(right.partnerLine, 'thanks'); assert.equal(right.actPractice, false);
  assert.equal(drive(R, [{ type: 'partnerEnd' }], right).state.phase, 'done');

  // Unknown → “Sorry?”, stay in ask, nothing stored; a written question may come while “Sorry?” plays, a spoken one may not.
  const u = drive(R, [{ type: 'start' }, { type: 'ask', status: 'unknown', written: false }]).state;
  assert.equal(u.phase, 'ask'); assert.equal(u.partnerLine, 'repair'); assert.equal(u.askOk, false); assert.equal(A.taskRecord(u), null);
  assert.equal(u.micLocked, true); assert.equal(u.notice, 'unknown');
  assert.equal(R(u, { type: 'ask', status: 'correct', written: false, seq: u.seq }), u, 'no speaking over “Sorry?”');
  assert.equal(R(u, { type: 'ask', status: 'correct', written: true, seq: u.seq }).phase, 'answer');
  // Wrong → stored wrong, the wrong panel; no question while it is up; “Yenidən cəhd et” → ask again.
  const w0 = drive(R, [{ type: 'start' }, { type: 'ask', status: 'wrong', written: false }]).state;
  assert.equal(w0.wrongPanel, true); assert.equal(w0.micLocked, true);
  assert.equal(R(w0, { type: 'ask', status: 'correct', written: true, seq: w0.seq }), w0, 'no question under the wrong panel');
  const w1 = drive(R, [{ type: 'partnerEnd' }, { type: 'retryAsk' }], w0).state;
  assert.equal(w1.wrongPanel, false); assert.equal(w1.micLocked, false);
  const w2 = drive(R, [{ type: 'ask', status: 'wrong', written: false }], w1).state;
  assert.equal(w2.wrongPanel, false, 'a practice wrong gets “Sorry?” only, no second panel'); assert.equal(w2.partnerLine, 'repair');
  // Partial (accepted with a slip) proceeds and is marked.
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'ask', status: 'partial', written: false }]).state).partial, true);

  // “İndi danışa bilmirəm” → written mode, never skip; a spoken answer cannot arrive then.
  const w = drive(R, [{ type: 'start' }, { type: 'cantSpeak' }]).state;
  assert.equal(w.mode, 'written'); assert.equal(w.phase, 'ask'); assert.equal(A.taskRecord(w), null);
  assert.equal(R(w, { type: 'ask', status: 'correct', written: false, seq: w.seq }), w);
  const fromIntro = drive(R, [{ type: 'cantSpeak' }]).state;
  assert.equal(fromIntro.phase, 'ask'); assert.equal(fromIntro.mode, 'written');

  // Written after “Özünü dinlə” ⇒ Köməklə (by flag or by the earlier action); spoken after it is not.
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' },
    { type: 'ask', status: 'correct', written: true, afterSelfListen: true }]).state).assisted, true);
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'selfListen' }, { type: 'ask', status: 'correct', written: true }]).state).assisted, true);
  assert.equal(A.taskRecord(drive(R, [{ type: 'start' }, { type: 'selfListen' }, { type: 'ask', status: 'correct', written: false }]).state).assisted, false);
  ruleHintNotAssisted(R);

  // Wrong act: practice, retry, replay.
  const act = drive(R, [{ type: 'start' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' }, { type: 'act', choice: 'coffee_milk' }]).state;
  assert.equal(act.phase, 'check'); assert.equal(act.actPractice, true); assert.equal(act.partnerLine, null); assert.equal(act.askOk, true);
  const replay = drive(R, [{ type: 'replay' }], act).state;
  assert.equal(replay.partnerLine, 'answer'); assert.equal(replay.partnerSpeaking, true);
  assert.equal(drive(R, [{ type: 'partnerEnd' }], replay).state.phase, 'check');
  assert.equal(drive(R, [{ type: 'retryAct' }], act).state.phase, 'act');
  assert.equal(R(act, { type: 'act', choice: 'not-on-the-table', seq: act.seq }), act);

  // The right act need not be “nothing added” (owner §4): a partner who says yes wants it added — the same flow.
  const YES = { taskId: 'u6d2_c07', choices: ['plain', 'added'], rightChoice: 'added' };
  const yes = drive(R, [{ type: 'start' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' }, { type: 'act', choice: 'plain' }], A.initAskAct(YES)).state;
  assert.equal(yes.actPractice, true, 'yes-answer: leaving it plain is the practice mistake');
  assert.equal(drive(R, [{ type: 'retryAct' }, { type: 'act', choice: 'added' }, { type: 'partnerEnd' }], yes).state.phase, 'done', 'yes-answer: adding it ends the card');

  ruleNoSkip(R);

  // No dead end: every reachable state (any action, any order, depth 8) still reaches done by the written path.
  const actions = [{ type: 'start' }, { type: 'cantSpeak' }, { type: 'help' }, { type: 'sample' }, { type: 'selfListen' }, { type: 'partnerEnd' }, { type: 'partnerFail' }, { type: 'retryAct' },
    { type: 'replay' }, { type: 'tech' }, { type: 'retryAsk' }, { type: 'continue' }, { type: 'showAnswer' },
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
  // The way out the screen always offers: let the line end, the wrong panel's “Yenidən cəhd et”, the act panel's retry,
  // ▶ the answer again, then the written question and the right act.
  const escape = [{ type: 'partnerEnd' }, { type: 'retryAsk' }, { type: 'retryAct' }, { type: 'partnerEnd' }, { type: 'replay' }, { type: 'partnerEnd' }, ...WRITTEN_PATH];
  for (const st of seen.values()) {
    if (st.phase === 'done') continue;
    let cur = st;
    for (let i = 0; i < 6 && cur.phase !== 'done'; i++) cur = drive(R, escape, cur).state;
    assert.equal(cur.phase, 'done', `dead end from ${key(st)}`);
    assert.ok(A.taskRecord(cur), 'done always has the question result');
  }
  reachable = [...seen.values()];
  return seen.size;
}

let reachable = [];
// ── 2. The owner's guarantees (§5), reducer part ──
function guaranteeTests() {
  const R = A.askActReducer;
  test('§2 ipucu tək nəticəni Köməklə etmir (yalnız Nümunə)', () => ruleHintNotAssisted(R));
  test('§5.4a kəsilən partnyor səsi S2-ni ilişdirmir', () => ruleNoStuckLine(A.lineCutOff, R, reachable));
  test('§5.1 ilk qiymətli səhv sualın nəticəsi itmir', () => ruleFirstWrongKept(R));
  test('§5.2 yoxlanmamış səs qiymətli səhv sayılmır', () => {
    const r = drive(R, [{ type: 'start' }, ...Array(4).fill([{ type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' }]).flat()]);
    assert.equal(r.stores, 0, 'unverified speech is never stored'); assert.equal(A.taskRecord(r.state), null);
    assert.equal(r.state.wrongPanel, false, 'no wrong panel for unverified speech');
    const then = drive(R, [{ type: 'ask', status: 'correct', written: false }], r.state);
    assert.equal(then.stores, 1); assert.equal(A.taskRecord(then.state).correct, true, 'after unverified speech the first checked question is right — no mistake was counted');
  });
  test('§5.3 səhv sual texniki xəta ilə qarışdırılmır', () => ruleWrongIsNotTech(R));
  test('§5.4 Tessanın səsi xəta versə, cavab eşidilmədən hərəkət yoxdur; yenidən dinlə və mətn var', () => ruleNoBlindAct(R));
  test('§5.5 hərəkət səhvi yalnız yerli məşqdir', () => ruleActPracticeOnly(R));
  test('§5.6 düz sualın nəticəsi ikinci dəfə yazılmır', () => ruleStoredOnce(R));
  test('§5.7 məcburi S2 yazılı yolla da tamamlanır', () => {
    const run = drive(R, WRITTEN_PATH);
    assert.equal(run.state.phase, 'done'); assert.equal(run.stores, 1);
    assert.deepEqual(A.taskRecord(run.state), { correct: true, written: true, assisted: false, partial: false }, 'written ⇒ writing skill');
    // Also after a failed mic, an unchecked try and a failed answer audio.
    const rough = drive(R, [{ type: 'start' }, { type: 'tech' }, { type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' }, { type: 'cantSpeak' },
      { type: 'ask', status: 'correct', written: true }, { type: 'partnerFail' }, { type: 'showAnswer' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }]);
    assert.equal(rough.state.phase, 'done'); assert.equal(A.taskRecord(rough.state).written, true);
  });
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
  // The old reducer's mistake: a wrong question only gets “Sorry?”, the later right one is stored as right.
  const losesWrong = (s, a) => a.type === 'ask' && a.status === 'wrong' && s.phase === 'ask' ? R(s, { ...a, status: 'unknown' }) : R(s, a);
  const techIsWrong = (s, a) => a.type === 'tech' ? R(s, { type: 'ask', status: 'wrong', written: false, seq: a.seq }) : R(s, a);
  const blindAct = (s, a) => a.type === 'act' && s.phase === 'act' && !s.partnerSpeaking ? R({ ...s, answerShown: true }, a) : R(s, a);
  assert.throws(() => ruleNoSkip(skips), /no skip/, 'a reducer that skips must fail the no-skip rule');
  assert.throws(() => ruleStoredOnce(twice), /stored once/, 'a reducer that stores twice must fail the stored-once rule');
  assert.throws(() => ruleActPracticeOnly(actTouches), /act practice/, 'a wrong act that changes the result must fail');
  assert.throws(() => ruleFirstWrongKept(losesWrong), /first wrong kept/, 'a reducer that loses the first wrong must fail');
  assert.throws(() => ruleWrongIsNotTech(techIsWrong), /wrong ≠ technical/, 'a technical error taken for a wrong question must fail');
  assert.throws(() => ruleNoBlindAct(blindAct), /no blind act/, 'an act on an unheard answer must fail');
  // The hint counted as Köməklə (the first version of this screen).
  const hintAssists = (s, a) => a.type === 'help' ? R(s, { type: 'sample', seq: a.seq }) : R(s, a);
  assert.throws(() => ruleHintNotAssisted(hintAssists), /hint:/, 'a hint that makes it Köməklə must fail');
  // A watcher that only waits for the line's end (the first version): a stopped line is never ended.
  const waitsForEnd = w => Boolean(w && !w.ended && false);
  assert.throws(() => ruleNoStuckLine(waitsForEnd, R, reachable), /stuck line/, 'a screen that waits for a stopped line forever must fail');
  // A reducer where a failed line does not end the partner's turn.
  const failKeepsSpeaking = (s, a) => a.type === 'partnerFail' ? s : R(s, a);
  assert.throws(() => ruleNoStuckLine(A.lineCutOff, failKeepsSpeaking, reachable), /stuck line/, 'a failed line that keeps the partner speaking must fail');
  return 9;
}

// ── §5.8 and completion on the real store ──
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
    const saved = SCREEN_OVERRIDES[6];
    SCREEN_OVERRIDES[6] = { u6d2_c07: { ...rest, screen: 'S2.masa', review: old.review } };
    try {
      const on = withScreens(raw, { 6: true }, new Set()); // not waiting: this test swaps the made-up S2 card in
      const card = on.cards.find(c => c.id === 'u6d2_c07');
      assert.equal(card.screen, 'S2.masa'); assert.equal(card.progress, 'required'); assert.equal(card.number, old.number);
      assert.deepEqual(lessonTaskIds(on), lessonTaskIds(raw), 'S2 override keeps required / optional');
    } finally { if (saved) SCREEN_OVERRIDES[6] = saved; else delete SCREEN_OVERRIDES[6]; }

    /** DesignLesson's store() for one task, its user-store part (DesignLesson.tsx store(): evidence() — assisted when
     *  reviewing, or Köməklə (talkAssisted = the result's assisted) — then recordTask, or in the retry round a right
     *  answer with a `:review:` token and a wrong one settlePacketTask('needsPractice')). */
    let tokenNo = 0;
    function designStore(ctx, args) {
      const ev = { input: args.spoken ? 'spoken' : 'written', assisted: Boolean(ctx.reviewing || args.assisted), listening: false, technicalText: false };
      if (ctx.reviewing) {
        if (args.correct) ctx.record(ctx.attempt, 'u6d2_c07', true, `u6d2_c07:review:${++tokenNo}`, ev);
        else ctx.settle(ctx.attempt, 'u6d2_c07', 'needsPractice');
        return;
      }
      ctx.record(ctx.attempt, 'u6d2_c07', args.correct, `u6d2_c07:${++tokenNo}`, { ...ev, ...(args.partial ? { partial: true } : {}) });
    }
    /** One run of U6 D2: every other required task right; u6d2_c07 by `answerC07`; then, like DesignLesson's retry round,
     *  `retryC07` (when given) answers it again (reviewing). */
    async function freshRun(answerC07, retryC07) {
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
      const settle = (...args) => store.getState().settlePacketTask(...args);
      for (const [i, key] of ids.required.entries()) {
        if (key === 'u6d2_c07') answerC07({ record, settle, attempt, reviewing: false });
        else record(attempt, key, true, `w:${i}`, { input: 'written', assisted: false, listening: false, technicalText: false });
      }
      const firstWrites = c07Writes;
      if (retryC07) retryC07({ record, settle, attempt, reviewing: true });
      const hearts = store.getState().hearts;
      const receipt = await store.getState().finishLesson(attempt);
      return { store, attempt, receipt, c07Writes, firstWrites, hearts, task: store.getState().attempts[attempt].tasks.u6d2_c07 };
    }
    /** The S2 screen as S2Act runs it: after every state (rendered twice, as React may) the effect asks `guard`
     *  (resultToStore with the storedFor ref) and calls onStore once; onStore → storeArgs → store(). */
    const s2 = (actions, guard = A.resultToStore, spec = SPEC) => ctx => {
      let st = A.initAskAct(spec); const key = `card|u6d2_c07|${ctx.reviewing ? 'r' : 'm'}`; let storedFor = '';
      const effect = () => { const r = guard(storedFor, key, st); if (!r) return; storedFor = key; designStore(ctx, A.storeArgs(r, r.correct ? undefined : 'do')); };
      for (const a of actions) { st = A.askActReducer(st, { ...a, seq: st.seq }); effect(); effect(); }
      assert.equal(st.phase, 'done', 'the S2 run reaches its end');
    };
    const oldCard = correct => ctx => designStore(ctx, { correct, spoken: false, kind: undefined, partial: false, assisted: false });

    // Baseline: the old choice card answered normally (independent); and answered wrong, right in the retry.
    const normal = await freshRun(oldCard(true));
    assert.equal(normal.receipt.completed, true);
    const normalWrong = await freshRun(oldCard(false), oldCard(true));

    // S2 written path, with a failed mic, unchecked speech, the hint (ordinary help), a failed answer audio and a wrong act.
    const s2Right = await freshRun(s2([{ type: 'start' }, { type: 'tech' }, { type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' }, { type: 'help' }, { type: 'cantSpeak' },
      { type: 'ask', status: 'correct', written: true }, { type: 'partnerFail' }, { type: 'replay' }, { type: 'partnerEnd' },
      { type: 'act', choice: 'coffee_milk' }, { type: 'retryAct' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }]));
    // With Nümunə: Köməklə (no perfect bonus), still complete.
    const s2Sample = await freshRun(s2([{ type: 'start' }, { type: 'help' }, { type: 'sample' }, { type: 'cantSpeak' },
      { type: 'ask', status: 'correct', written: true }, { type: 'partnerEnd' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }]));
    // S2 with the first graded question wrong (written), practice after it, then the retry round's S2 answered right.
    const s2Wrong = await freshRun(s2([{ type: 'start' }, { type: 'cantSpeak' }, { type: 'ask', status: 'wrong', written: true }, { type: 'partnerEnd' }, { type: 'retryAsk' },
      { type: 'ask', status: 'correct', written: true }, { type: 'partnerEnd' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }]),
      s2([{ type: 'start' }, { type: 'cantSpeak' }, { type: 'ask', status: 'correct', written: true }, { type: 'partnerEnd' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }]));
    const s2Unchecked = await freshRun(ctx => {
      let st = A.initAskAct(SPEC); let storedFor = '';
      for (const a of [{ type: 'start' }, ...Array(3).fill([{ type: 'ask', status: 'unknown', written: false }, { type: 'partnerEnd' }]).flat(), { type: 'tech' }]) {
        st = A.askActReducer(st, { ...a, seq: st.seq });
        const r = A.resultToStore(storedFor, 'k', st); if (r) { storedFor = 'k'; designStore(ctx, A.storeArgs(r, undefined)); }
      }
      assert.equal(A.taskRecord(st), null);
    });
    const skipped = await freshRun(ctx => ctx.record(ctx.attempt, 'u6d2_c07', null, 'u6d2_c07:skip'));

    // §5.8b The REAL S2 card (src/data/screens/unit6.ts, taken out of SCREENS_WAITING here only) inside the real U6 D2:
    // its place and required status in the lesson, the learner's written question graded by the real grader
    // (gradeText, as DesignLesson's grade), the reducer started as useS2Act starts it (the act's tray), the act chosen by
    // the partner's canon answer, then store() → finishLesson: completion, XP, completedLessons / lessonProgress.
    const { resolveLesson, gradeText } = require('../src/utils/designLesson.ts');
    const realLesson = resolveLesson(withScreens(raw, { 6: true }, new Set()));
    const real = realLesson.cards.find(c => c.id === 'u6d2_c07');
    const realIds = lessonTaskIds(realLesson);
    const realSpec = (t) => ({ taskId: t.id, choices: ['plain', 'added'], rightChoice: t.act.tray.right === 'added' ? 'added' : 'plain' });
    const asked = (t, text) => { const g = gradeText(t, text, false, { partial: true }); return g.status === 'correct' || g.status === 'partial' || g.status === 'wrong' ? g.status : 'unknown'; };
    const realS2 = (t, questions) => ctx => {
      let st = A.initAskAct(realSpec(t)); let storedFor = '';
      const run = a => { st = A.askActReducer(st, { ...a, seq: st.seq }); const r = A.resultToStore(storedFor, 'k', st); if (r) { storedFor = 'k'; designStore(ctx, A.storeArgs(r, r.correct ? undefined : 'do')); } };
      run({ type: 'start' }); run({ type: 'cantSpeak' });
      for (const q of questions) { run({ type: 'ask', status: asked(t, q), written: true }); if (st.wrongPanel) run({ type: 'retryAsk' }); run({ type: 'partnerEnd' }); }
      run({ type: 'act', choice: t.act.tray.right }); run({ type: 'partnerEnd' });
      assert.equal(st.phase, 'done', 'the real S2 card reaches its end');
    };
    const realRight = await freshRun(realS2(real, ['Do you like milk, Tessa?']));
    const realWrong = await freshRun(realS2(real, ['Are you like milk?', 'Do you like milk?']), realS2({ ...real, ...real.review }, ['Do you like sugar?']));
    test('§5.8b real u6d2_c07 (S2) in the real U6 D2: written path, XP and progress', () => {
      assert.equal(real.screen, 'S2.hazirla'); assert.equal(real.progress, 'required', 'the real S2 card stays required');
      assert.deepEqual(realIds, ids, 'the real S2 card keeps U6 D2 required / optional lists');
      assert.equal(asked(real, 'Do you like milk, Tessa?'), 'correct', 'the real grader takes the written question');
      assert.equal(asked(real, 'Are you like milk?'), 'wrong', 'the real grader marks the be-mistake wrong');
      assert.equal(asked({ ...real, ...real.review }, 'Do you like sugar?'), 'correct', 'the review version takes its question');
      assert.equal(realRight.c07Writes, 1);
      assert.equal(realRight.task.firstCorrect, true); assert.equal(realRight.task.evidence.input, 'written');
      assert.equal(realRight.receipt.completed, true, 'U6 D2 completes');
      assert.equal(realRight.receipt.xp, normal.receipt.xp, `XP ${realRight.receipt.xp} = the old card's ${normal.receipt.xp}`);
      const st = realRight.store.getState();
      assert.ok(st.completedLessons.includes(design.id), 'U6 D2 is in completedLessons');
      assert.equal(st.xp, realRight.receipt.xp, 'the user XP grew by the receipt');
      assert.ok(st.lessonProgress.some(p => p.lessonId === design.id), 'U6 D2 has its lessonProgress entry');
      assert.equal(realWrong.task.firstCorrect, false); assert.equal(realWrong.firstWrites, 1);
      assert.equal(realWrong.receipt.completed, true, 'a first wrong question: completes after the retry round');
      assert.equal(realWrong.receipt.xp, normalWrong.receipt.xp, 'the same XP as the old card wrong → right in the retry');
    });

    test('§5.8 U6 D2 dərsinin tamamlanması və XP avtomatik yoxlanılır', () => {
      assert.equal(s2Right.receipt.completed, true, 'U6 D2 completes with u6d2_c07 answered through S2 (written)');
      assert.equal(s2Right.receipt.xp, normal.receipt.xp, `XP unchanged: S2 ${s2Right.receipt.xp} vs normal ${normal.receipt.xp}`);
      assert.equal(s2Right.receipt.correct, normal.receipt.correct); assert.equal(s2Right.receipt.total, normal.receipt.total);
      assert.equal(s2Right.c07Writes, 1, `u6d2_c07 written to the store once, not ${s2Right.c07Writes}`);
      assert.equal(s2Right.task.wrong, 0, 'the wrong act, the technical error and the unchecked speech are no wrong answer');
      assert.equal(s2Right.task.firstCorrect, true);
      assert.equal(s2Right.task.evidence.input, 'written');
      assert.equal(s2Right.task.evidence.assisted, false, 'the hint alone is ordinary help: not Köməklə (old card, S3)');
      assert.equal(s2Right.hearts, normal.hearts, 'no heart lost on the wrong act');
      assert.equal(s2Sample.receipt.completed, true); assert.equal(s2Sample.task.evidence.assisted, true, 'Nümunə ⇒ Köməklə');
      assert.ok(s2Sample.receipt.xp <= normal.receipt.xp, 'Köməklə never earns more');
      // First graded question wrong: kept (1 write, a mistake), not complete until the retry round; then the same as the
      // old card answered wrong and right in the retry — never more XP, never fewer mistakes.
      assert.equal(s2Wrong.firstWrites, 1, 'the first wrong is written once; the practice question after it writes nothing');
      assert.equal(s2Wrong.task.firstCorrect, false, 'the first wrong question is kept');
      assert.equal(s2Wrong.task.wrong, 1);
      assert.equal(s2Wrong.receipt.completed, true, 'after the retry round U6 D2 completes');
      assert.equal(s2Wrong.receipt.xp, normalWrong.receipt.xp, `XP after a wrong: S2 ${s2Wrong.receipt.xp} vs old card ${normalWrong.receipt.xp}`);
      assert.equal(s2Wrong.receipt.correct, normalWrong.receipt.correct, 'the wrong question costs the same as a wrong answer on the old card');
      assert.ok(s2Wrong.receipt.correct < s2Right.receipt.correct);
      assert.equal(s2Wrong.hearts, normalWrong.hearts, 'the wrong question costs a heart like any wrong answer');
      assert.equal(s2Wrong.task.evidence.assisted, true, 'the retry round is Köməklə (reviewing), as in store()');
      // Unchecked only (and a technical error): nothing stored → not complete, no XP.
      assert.equal(s2Unchecked.c07Writes, 0);
      assert.equal(s2Unchecked.receipt.completed, false, 'unverified u6d2_c07 does not complete U6 D2');
      assert.equal(s2Unchecked.receipt.xp, 0);
      assert.equal(skipped.receipt.completed, false, 'skipped u6d2_c07 does not complete U6 D2');
    });

    // Broken sample on the store side: a screen guard that forgets storedFor (stores on every render of a stored state)
    // writes u6d2_c07 more than once → caught by the same count.
    const leaky = (_storedFor, _key, st) => (st.stored ? A.taskRecord(st) : null);
    const double = await freshRun(s2([{ type: 'start' }, { type: 'ask', status: 'correct', written: false }, { type: 'partnerEnd' }, { type: 'act', choice: 'coffee_black' }, { type: 'partnerEnd' }], leaky));
    assert.ok(double.c07Writes > 1, `the broken guard must write more than once (wrote ${double.c07Writes})`);
    // The links in the screen code (the pure pieces above are what DesignLesson / S2Act call).
    const src = f => fs.readFileSync(require('node:path').join(__dirname, '..', f), 'utf8');
    const dl = src('src/components/design/DesignLesson.tsx'), sa = src('src/components/design/screens/S2Act.tsx');
    for (const needle of ['const a = storeArgs(r, graded?.kind);', 'talkAssisted.current = a.assisted;', 'store(task.id, a.correct, a.spoken, a.kind, a.partial);'])
      assert.ok(dl.includes(needle), `DesignLesson onStore: “${needle}” yoxdur`);
    for (const needle of ['resultToStore(storedFor.current, key, st)', 'storedFor.current = key;', 'lineCutOff(w, playingNow.current, Date.now())'])
      assert.ok(sa.includes(needle), `S2Act: “${needle}” yoxdur`);

    // Store fact (not asserted as a rule, reported): U6 D2 is a packet lesson, so settlePacketTask('skipped' | 'unverified')
    // on u6d2_c07 makes finishLesson complete it. S2 never calls settlePacketTask (no skip, no “continue unverified”).
    return { xp: s2Right.receipt.xp };
  } finally { Module._load = nativeLoad; }
}

/** 4. Layout and pictures (see the header). Returns how many scene sizes were checked. */
function layoutTests() {
  const L = require('../src/utils/screens/askStage.ts');
  const RATIO = 467 / 700; // tableArt TABLE_RATIO (the table poses' canvas)
  let n = 0;
  // The owner's table edge dips towards the sides (TABLE_FRONT.dip, review 18 Dec 2026): the hands must rest on the wood,
  // never hang over it. TableScene's tableShape / tableUnder, mirrored here (TableScene.tsx imports React Native).
  const rd = f => fs.readFileSync(require('node:path').join(__dirname, '..', f), 'utf8');
  const tf = rd('src/data/screens/tableArt.ts').match(/TABLE_FRONT = \{[^}]*w: ([\d.]+), h: ([\d.]+), edge: ([\d.]+), dip: \[([^\]]+)\]/);
  assert.ok(tf, 'tableArt.ts: TABLE_FRONT (w, h, edge, dip) oxunmadı');
  const T = { w: +tf[1], h: +tf[2], edge: +tf[3], dip: tf[4].split(',').map(Number) };
  const hx = rd('src/components/design/screens/TableScene.tsx').match(/HANDS_X[^=]*= \[([\d.]+), ([\d.]+)\]/);
  assert.ok(hx, 'TableScene.tsx: HANDS_X oxunmadı');
  const HX = [+hx[1], +hx[2]];
  const shape = (w, top) => {
    const k = T.dip.length - 1, scale = Math.max(w / T.w, (top + 2) / Math.max(1, T.h - T.edge));
    return { top, dip: x => { const f = Math.min(k, Math.max(0, (x / Math.max(1, w)) * k)), i = Math.min(k - 1, Math.floor(f)); return (T.dip[i] + (T.dip[i + 1] - T.dip[i]) * (f - i)) * scale; } };
  };
  const under = (w, top, x0, x1) => { const f = shape(w, top); return shape(w, top + Math.max(f.dip(x0), f.dip(x1))); };
  // The edge's height above the scene's bottom at both hands' outer ends, against the fingertips (band − 1 above it).
  const hangs = (tb, g) => [0, 1].some(i => { const x = g.fig.left + HX[i] * g.fig.w; return tb.top - tb.dip(x) < g.band - 1.5; });
  assert.ok(/<TableFront w=\{w\} table=\{tableUnder\(w, L\.band, L\.fig\.left \+ HANDS_X\[0\] \* L\.fig\.w, L\.fig\.left \+ HANDS_X\[1\] \* L\.fig\.w\)\}/.test(rd('src/components/design/screens/S2Act.tsx')),
    'S2Act: masa əllərin altından keçməlidir (tableUnder + HANDS_X), yoxsa əl masanın üstündə havada qalır');
  let flatHangs = 0;
  // Scene widths: the card on 360…430 pt phones; heights: the keyboard's 112 pt up to SCENE_FACE_H (250) × SCENE_GROW (2.6).
  // Every table pose's own ratio: the canvas of tableArt (İlora, Lamir) and Tessa's, cut at her fingertips (askArt.ts).
  const tessa = rd('src/data/screens/askArt.ts').match(/F: \{ src: \{ remote: 'table_tessa' \}, ratio: ([\d.]+)/);
  assert.ok(tessa, 'askArt.ts: Tessanın pozasının nisbəti (ratio) oxunmadı');
  assert.ok(/askStage\(Math\.max\(w, 1\), h, pose && layers \? layers\.ratio : TABLE_RATIO, Boolean\(pose\)\)/.test(rd('src/components/design/screens/S2Act.tsx')),
    'S2Act: Tessanın pozası öz nisbəti ilə yerləşməlidir (layers.ratio), yoxsa əlləri masadan ayrılır');
  // One step (owner 18 Dec 2026): Tessa's downloaded pose is drawn only when the pose AND both layers are on the phone and
  // drawn (bits 1 | 2 | 4); while they are still coming the table waits without her; a portrait that stood in is not
  // swapped for the pose mid-task (the latch is set once, never cleared).
  {
    const sa = rd('src/components/design/screens/S2Act.tsx');
    for (const [needle, why] of [
      ['const ready = useHas(own) && (!layers || (hasTalk && hasBlink && (!layers.listen || hasListen) && (!layers.listenEyes || hasListenEyes)));', 'poza yalnız bütün qatları (ağız, göz, dinləmə üzü) telefondadırsa hazırdır'],
      ["remoteOf(layers?.listen?.src), remoteOf(layers?.listenEyes?.src)].filter(Boolean).join(' ');", 'dinləmə qatları da “gəlir” dəstindədir'],
      ['onLoad={seen(8)}', 'dinləmə üzünün çəkilməsi gözlənilir'], ['onLoad={seen(16)}', 'dinləmə gözlərinin çəkilməsi gözlənilir'],
      ['on={listen && !closed}', 'göz qırpanda dinləmə gözləri gizlənir'],
      ["const all = own ? 7 | (own.listen ? 8 : 0) | (own.listenEyes ? 16 : 0) : 1;", 'poza + ağız + göz + dinləmə qatları çəkilməmiş göstərilmir'],
      ['const shown = !remote || (ready && ((drawn & all) === all || late || playing));', 'poza yalnız hamısı çəkiləndə görünür (və ya öz sətri çalanda: görünməz danışan yoxdur)'],
      ['onLoad={seen(1)}', 'pozanın çəkilməsi gözlənilir'], ['onLoad={seen(2)}', 'ağız qatının çəkilməsi gözlənilir'], ['onLoad={seen(4)}', 'göz qatının çəkilməsi gözlənilir'],
      ["if (due || !poseSet.split(' ').some(remoteImageComing)) setStandIn(true);", 'gəlməyən poza üçün portret dərhal (internetsiz gözləmə yoxdur)'],
      ["const due = waited || speaking || (st.phase !== 'intro' && st.phase !== 'ask');", 'ilk sətrindən sonra gözləmə yoxdur'],
      ['const pose = standIn ? undefined : own;', 'portret tapşırıq ərzində pozaya dəyişmir'],
    ]) assert.ok(sa.includes(needle), `S2Act (bir addımda görünmə): “${needle}” yoxdur — ${why}`);
    assert.ok(!/setStandIn\(false\)/.test(sa), 'S2Act: portret pozaya tapşırıq ortasında dəyişməməlidir (setStandIn(false) yoxdur)');
  }
  for (const [ratio, pose] of [[RATIO, true], [+tessa[1], true], [RATIO, false]]) for (let w = 300; w <= 400; w += 4) for (let h = 112; h <= 650; h += 3) {
    const g = L.askStage(w, h, ratio, pose); n++;
    const at = `askStage(${w}, ${h}, ${pose ? `poza ${ratio.toFixed(3)}` : 'portret'})`;
    if (pose) {
      const x0 = g.fig.left + HX[0] * g.fig.w, x1 = g.fig.left + HX[1] * g.fig.w;
      assert.ok(!hangs(under(w, g.band, x0, x1), g), `${at}: əl masanın kənarından yuxarıda havada qalır`);
      if (hangs(shape(w, g.band), g)) flatHangs++; // the old flat placement (the broken copy below)
    }
    const grow = (g.fig.w * (L.ZOOM - 1)) / 2;
    assert.ok(g.bubble.left + g.bubble.width + L.TAIL <= g.fig.left - grow, `${at}: səs balonu personajın sütununa girir (üz/saç/əl örtülər)`);
    assert.ok(g.fig.left - grow >= 0 && g.fig.left + g.fig.w + grow <= w, `${at}: personaj (zoom ilə) səhnədən çıxır`);
    assert.ok(g.fig.top >= L.FIG_TOP, `${at}: baş səhnənin üstündən kəsilir`);
    assert.ok(g.edge < h && g.band >= L.TABLE_MIN - 1, `${at}: masa görünməlidir`);
    assert.ok(g.edge <= g.fig.top + g.fig.h, `${at}: bədən masanın kənarından yuxarıda düz kəsilir`);
    if (!pose) assert.ok(g.fig.top + g.fig.h - g.edge >= g.fig.h * L.PORTRAIT_UNDER - 1, `${at}: portretin kəsiyi masanın altında deyil`);
    assert.ok(g.things.base > g.edge && g.things.base < h && g.things.given > g.edge && g.things.given < g.things.base, `${at}: əşyalar masanın üstündə dayanmır`);
    const group = (L.THING_W.coffee * 1.3 + L.THING_W.milk) * L.NEAR * g.things.unit;
    // Within the partner's column (the group's both ends), not just narrower than it (that alone was always true).
    assert.ok(g.things.cx - group / 2 >= g.fig.left - 0.5 && g.things.cx + group / 2 <= g.fig.left + g.fig.w + 0.5, `${at}: masadakı əşyalar personajın qarşısına sığmır`);
  }
  // A broken layout (the bubble at the old right-top place over the partner) must fail the bubble rule.
  const old = { ...L.askStage(350, 300, RATIO, true) }; old.bubble = { left: 350 - 8 - 168, top: 8, width: 168 };
  assert.ok(!(old.bubble.left + old.bubble.width + L.TAIL <= old.fig.left), 'the broken layout must fail the bubble rule');
  // The broken copy of the table: the old flat placement (tableShape at the band) must fail the hands rule somewhere.
  assert.ok(flatHangs > 0, 'the broken table placement (no tableUnder) must fail the hands rule');

  const src = f => fs.readFileSync(require('node:path').join(__dirname, '..', f), 'utf8');
  const sa = src('src/components/design/screens/S2Act.tsx'), act = src('src/utils/screens/askAct.ts');
  const footer = sa.slice(sa.indexOf('export function S2Footer'), sa.indexOf('const s = StyleSheet.create'));
  const ctl = sa.slice(sa.indexOf('export function useS2Act'), sa.indexOf('export type S2Controller'));
  for (const [name, part] of [['S2Footer', footer], ['useS2Act', ctl], ['askAct.ts', act]])
    for (const pic of ['useHas', 'hasCup', 'hasAdd', 'RemoteImage', 'remoteImage', 'useRemoteImage'])
      assert.ok(!part.includes(pic), `${name}: “${pic}” — hazırlama/qiymət şəklin olub-olmamasından asılı olmamalıdır (internetsiz kart keçilməlidir)`);
  assert.ok(/noPictures = \(st\.phase === 'act' \|\| st\.phase === 'check'\) && !\(hasCup && hasAdd\)/.test(sa) && sa.includes('{picsFailed ? PICTURE_FAILED : PICTURE_LOADING} Düymələrlə hazırla.'),
    'S2Stage: şəkil yoxdursa hazırlama vaxtı sakit qeyd göstərilməlidir');
  const stage = sa.slice(sa.indexOf('export function S2Stage'), sa.indexOf('// ───────────── the panel and the footer'));
  assert.ok(!stage.includes('s.strip'), 'S2Stage: yaşıl təsdiq səhnənin üstündə çəkilməməlidir (tapşırıq sətrinin yerindədir, S2DoLine)');
  assert.ok(src('src/components/design/DesignLesson.tsx').includes('<S2DoLine key={i} t={s2} text={l}'), 'DesignLesson: S2-nin “soruş” sətri S2DoLine ilə göstərilməlidir');
  // Faza 2 S2.sec / S2.qeyd (askStage partnerStage): standing partner, chest up — at every scene size, partner right and
  // left: the bubble's column never reaches the partner (zoom included), the head is in the frame, the hands stay below it.
  for (const right of [true, false]) for (let w = 300; w <= 400; w += 4) for (let h = 112; h <= 650; h += 3) {
    const g = L.partnerStage(w, h, RATIO, right); n++;
    const at = `partnerStage(${w}, ${h}, ${right ? 'sağ' : 'sol'})`;
    const grow = (g.fig.w * (L.ZOOM - 1)) / 2, figL = g.fig.left - grow, figR = g.fig.left + g.fig.w + grow;
    const bL = g.bubble.left - (right ? 0 : L.TAIL), bR = g.bubble.left + g.bubble.width + (right ? L.TAIL : 0);
    assert.ok(bR <= figL || bL >= figR, `${at}: səs balonu personajın sütununa girir`);
    assert.ok(figL >= 0 && figR <= w, `${at}: personaj (zoom ilə) səhnədən çıxır`);
    assert.ok(g.fig.top >= L.FIG_TOP - 1, `${at}: baş səhnənin üstündən kəsilir`);
    assert.ok(h - g.fig.top <= g.fig.h * L.SEEN + 1, `${at}: əllər kadrda görünür (SEEN-dən aşağı)`);
  }
  { const g = L.partnerStage(350, 300, RATIO, true); const bad = { ...g, bubble: { ...g.bubble, left: g.fig.left } };
    assert.ok(!(bad.bubble.left + bad.bubble.width + L.TAIL <= bad.fig.left), 'the broken partner layout must fail the bubble rule'); }
  passed.push('layout/offline');
  return n;
}

(async () => {
  const layouts = layoutTests();
  const states = reducerTests();
  guaranteeTests();
  const broken = brokenSamples();
  const { xp } = await completionTests();
  console.log(`PASS: S2 askAct — ${layouts} scene layouts (bubble clear of the partner, things on the table, pictures never block); ${states} reachable states reach done by writing; ${passed.length} owner guarantees (${passed.map(n => n.split(' ')[0]).join(', ')}); U6 D2 via S2 written: XP ${xp} = normal, first wrong kept, unverified / skipped do not complete; ${broken + 2} broken copies fail (${broken} reducer / screen, 1 store guard, 1 S2_MIN_FOR_MIX in check-screens).`);
})().catch(error => { console.error(error); process.exitCode = 1; });
