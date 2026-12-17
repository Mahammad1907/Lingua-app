// V2 screen S3 · Mini dialoq — pure reducer tests (src/utils/screens/dialogue.ts). Plan: docs/ekran-v2/vizual/v3/S3_plan.md (b), (c).
// Covers: mic lock + stale seq, audio error = partnerEnd, practice repeat of one turn, T10 aggregation (one result for the
// whole dialogue), the full priority matrix for 2 graded turns × help flags, store-once, exam mode, text reveal at the end.
// Two deliberately broken priority functions prove the matrix test catches mistakes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const D = require('../src/utils/screens/dialogue.ts');

// Pilot d4_c12 shape.
const SPEC = {
  turns: [
    { kind: 'partner', speaker: 'strangerF', text: 'Nice to meet you! How are you?' },
    { kind: 'learner', id: 't1', repair: { speaker: 'strangerF', text: 'Sorry?' } },
    { kind: 'partner', speaker: 'strangerF', text: 'Great!', branches: { andYou: 'OK, thanks!' } },
    { kind: 'learner', id: 't2' },
    { kind: 'partner', speaker: 'strangerF', text: 'Bye!' },
  ],
};

let tests = 0;
function test(name, fn) {
  try { fn(); tests++; } catch (e) { console.error(`check-screen-dialogue: FAIL — ${name}\n  ${e.message}`); process.exit(1); }
}
const run = (s, ...actions) => actions.reduce((st, a) => D.dialogueReducer(st, typeof a === 'function' ? a(st) : a), s);
const END = { type: 'partnerEnd' };
const ans = (status, extra = {}) => (s) => ({ type: 'answer', seq: s.seq, status, written: false, ...extra });
const unv = (s) => ({ type: 'unverified', seq: s.seq });

test('happy path', () => {
  let s = D.initDialogue(SPEC);
  assert.equal(s.phase, 'partner'); assert.equal(s.line.text, 'Nice to meet you! How are you?');
  assert.equal(s.revealText, false); assert.equal(s.outcome, null);
  s = run(s, END, ans('correct', { tag: 'andYou' }));
  assert.equal(s.line.text, 'OK, thanks!', 'branch by tag');
  s = run(s, END, ans('correct'));
  assert.equal(s.line.text, 'Bye!'); assert.equal(s.done, false); assert.equal(s.revealText, false);
  s = run(s, END);
  assert.equal(s.done, true); assert.equal(s.outcome, 'correct'); assert.equal(s.firstOutcome, 'correct');
  assert.equal(s.revealText, true); assert.equal(s.written, false);
});

test('default branch without tag / unknown tag', () => {
  assert.equal(run(D.initDialogue(SPEC), END, ans('correct')).line.text, 'Great!');
  assert.equal(run(D.initDialogue(SPEC), END, ans('correct', { tag: 'zzz' })).line.text, 'Great!');
});

test('mic locked during partner line; stale seq ignored', () => {
  const s0 = D.initDialogue(SPEC);
  assert.equal(s0.micOpen, false);
  assert.equal(D.dialogueReducer(s0, { type: 'answer', seq: s0.seq, status: 'correct', written: false }), s0, 'answer during partner line');
  const s1 = run(s0, END);
  assert.equal(s1.micOpen, true); assert.equal(s1.phase, 'learner');
  assert.equal(D.dialogueReducer(s1, { type: 'answer', seq: s1.seq - 1, status: 'correct', written: false }), s1, 'stale seq');
  assert.equal(D.dialogueReducer(s1, { type: 'partnerEnd', seq: s1.seq - 1 }), s1, 'stale partnerEnd');
  const s2 = run(s1, ans('correct'));
  assert.equal(s2.micOpen, false);
  assert.equal(D.dialogueReducer(s2, { type: 'answer', seq: s1.seq, status: 'wrong', written: false }), s2, 'old turn answer');
});

test('audio error / stop on a partner line = partnerEnd, not a mistake', () => {
  let s = run(D.initDialogue(SPEC), { type: 'partnerEnd', reason: 'error' });
  assert.equal(s.phase, 'learner');
  s = run(s, ans('correct'), { type: 'partnerEnd', reason: 'stopped' }, ans('correct'), { type: 'partnerEnd', reason: 'error' });
  assert.equal(s.outcome, 'correct');
});

test('first wrong → practice repeat of that turn only (repair line first)', () => {
  let s = run(D.initDialogue(SPEC), END, ans('wrong'));
  assert.equal(s.phase, 'retryOffer'); assert.equal(s.turnPractice, true); assert.equal(s.micOpen, false); assert.equal(s.step, 1);
  s = run(s, { type: 'retryTurn' });
  assert.equal(s.phase, 'partner'); assert.equal(s.line.text, 'Sorry?'); assert.equal(s.micOpen, false);
  s = run(s, END);
  assert.equal(s.phase, 'learner'); assert.equal(s.step, 1); assert.equal(s.turnPractice, true); assert.equal(s.micOpen, true);
  s = run(s, ans('correct'));
  assert.equal(s.turnPractice, false); assert.equal(s.step, 2);
  s = run(s, END, ans('correct'));
  assert.equal(s.turnPractice, false, 'turn 2 is not practice');
  s = run(s, END);
  assert.equal(s.outcome, 'assisted', 'retry makes the whole dialogue assisted');
});

test('second wrong → wrong, dialogue still runs to the end', () => {
  let s = run(D.initDialogue(SPEC), END, ans('wrong'), { type: 'retryTurn' }, END, ans('wrong'));
  assert.equal(s.phase, 'partner'); assert.equal(s.step, 2);
  s = run(s, END, ans('correct'), END);
  assert.equal(s.done, true); assert.equal(s.outcome, 'wrong');
});

test('declining the practice repeat keeps the mistake', () => {
  const s = run(D.initDialogue(SPEC), END, ans('wrong'), { type: 'continue' }, END, ans('correct'), END);
  assert.equal(s.outcome, 'wrong');
});

test('leaving the practice repeat without an answer keeps the mistake (not skipped)', () => {
  const s = run(D.initDialogue(SPEC), END, ans('wrong'), { type: 'retryTurn' }, END, { type: 'continue' }, END, ans('correct'), END);
  assert.equal(s.turns[Object.keys(s.turns)[0]].outcome, 'wrong'); assert.equal(s.outcome, 'wrong');
});

test('replay changes nothing; ordinary hint independent; firstWord / sample → assisted', () => {
  const s1 = run(D.initDialogue(SPEC), END);
  assert.equal(D.dialogueReducer(s1, { type: 'replay' }), s1);
  const base = (h) => run(D.initDialogue(SPEC), END, ...h, ans('correct'), { type: 'replay' }, END, ans('correct'), END);
  const r = base([{ type: 'replay' }, { type: 'replay' }]);
  assert.equal(r.outcome, 'correct');
  const o = base([{ type: 'hint', kind: 'ordinary' }]);
  assert.equal(o.outcome, 'correct'); assert.equal(o.hintUsed, true); assert.equal(o.helpUsed, false);
  assert.equal(base([{ type: 'hint', kind: 'firstWord' }]).outcome, 'assisted');
  assert.equal(base([{ type: 'hint', kind: 'sample' }]).outcome, 'assisted');
});

test('written on one turn → whole task written', () => {
  const s = run(D.initDialogue(SPEC), END, ans('correct'), END, ans('correct', { written: true }), END);
  assert.equal(s.written, true); assert.equal(s.turns.t2.written, true); assert.equal(s.turns.t1.written, false);
});

test('unverified continues canonically (default branch), final unverified', () => {
  let s = run(D.initDialogue(SPEC), END, unv);
  assert.equal(s.line.text, 'Great!');
  s = run(s, END, ans('correct'), END);
  assert.equal(s.outcome, 'unverified');
});

test('shouldStore true exactly once, incl. restartPractice; firstOutcome kept', () => {
  const actions = [END, ans('wrong'), { type: 'retryTurn' }, END, ans('wrong'), END, ans('correct'), END,
    { type: 'restartPractice' }, END, ans('correct'), END, ans('correct'), END, { type: 'restartPractice' }, END, unv, END, unv, END];
  let s = D.initDialogue(SPEC); let stores = 0;
  for (const a of actions) {
    const n = D.dialogueReducer(s, typeof a === 'function' ? a(s) : a);
    if (D.shouldStore(s, n)) stores++;
    s = n;
  }
  assert.equal(stores, 1);
  assert.equal(s.practice, true); assert.equal(s.done, true); assert.equal(s.outcome, 'unverified'); assert.equal(s.firstOutcome, 'wrong');
  const mid = run(D.initDialogue(SPEC), END, ans('wrong'), { type: 'retryTurn' }, END, ans('wrong'), END, ans('correct'), END, { type: 'restartPractice' });
  assert.equal(mid.done, false); assert.equal(mid.revealText, false); assert.equal(mid.outcome, null); assert.equal(mid.firstOutcome, 'wrong');
  assert.equal(mid.turns.t1.outcome, null);
  assert.equal(D.dialogueReducer(run(D.initDialogue(SPEC), END), { type: 'restartPractice' }).practice, false, 'no restart before the end');
});

test('exam: first wrong is final, hints disabled, no practice', () => {
  let s = run(D.initDialogue(SPEC, { exam: true }), END, { type: 'hint', kind: 'firstWord' }, { type: 'hint', kind: 'ordinary' });
  assert.equal(s.helpUsed, false); assert.equal(s.hintUsed, false);
  s = run(s, ans('wrong'));
  assert.equal(s.phase, 'partner'); assert.equal(s.turnPractice, false);
  assert.equal(D.dialogueReducer(s, { type: 'retryTurn' }), s);
  s = run(s, END, ans('correct'), END);
  assert.equal(s.outcome, 'wrong');
  assert.equal(D.dialogueReducer(s, { type: 'restartPractice' }), s);
});

test('revealText false until done', () => {
  let s = D.initDialogue(SPEC);
  for (const a of [END, ans('correct'), END, ans('correct')]) { s = run(s, a); assert.equal(s.revealText, false); assert.equal(s.done, false); }
  assert.equal(run(s, END).revealText, true);
});

test('spec validation', () => {
  assert.throws(() => D.initDialogue({ turns: [{ kind: 'partner', speaker: 'x', text: 'Hi!' }, { kind: 'learner', id: 'a' }] }), /closing/);
  assert.throws(() => D.initDialogue({ turns: [{ kind: 'learner', id: 'a' }, { kind: 'learner', id: 'a' }, { kind: 'partner', speaker: 'x', text: 'Bye!' }] }), /duplicate/);
});

// ── Priority matrix: every pair of turn behaviours × help flags, driven through the reducer ──
// C correct · P partial · W wrong twice · R wrong then correct on retry · U unverified · S skipped (continue)
test('onlyBranch line: said only after its tag, else left out; never the closing', () => {
  const spec = { turns: [
    { kind: 'partner', speaker: 'P', text: 'Nice to meet you! How are you?' },
    { kind: 'learner', id: 't1' },
    { kind: 'partner', speaker: 'P', text: '', onlyBranch: true, branches: { andYou: 'OK, thanks!' } },
    { kind: 'learner', id: 't2' },
    { kind: 'partner', speaker: 'P', text: 'Bye!' },
  ] };
  const asked = run(D.initDialogue(spec), END, ans('correct', { tag: 'andYou' }));
  assert.equal(asked.line.text, 'OK, thanks!');
  assert.equal(run(asked, END).phase, 'learner');
  const plain = run(D.initDialogue(spec), END, ans('correct'));
  assert.equal(plain.phase, 'learner', 'no tag → the line is left out, the next turn opens');
  assert.equal(plain.spec.turns[plain.step].id, 't2');
  const unknown = run(D.initDialogue(spec), END, unv);
  assert.equal(unknown.spec.turns[unknown.step].id, 't2', 'unverified → canonical: left out');
  assert.ok(D.validateDialogue({ turns: [...spec.turns.slice(0, 4), { kind: 'partner', speaker: 'P', text: '', onlyBranch: true, branches: { a: 'x' } }] }).length, 'an onlyBranch closing is refused');
  assert.ok(D.validateDialogue({ turns: [spec.turns[0], spec.turns[1], { kind: 'partner', speaker: 'P', text: '', onlyBranch: true }, spec.turns[4]] }).length, 'onlyBranch without branches is refused');
});
const BEHAVIOUR = {
  C: [ans('correct')],
  P: [ans('partial')],
  W: [ans('wrong'), { type: 'retryTurn' }, (s) => (s.phase === 'partner' ? END : { type: 'replay' }), ans('wrong')],
  R: [ans('wrong'), { type: 'retryTurn' }, (s) => (s.phase === 'partner' ? END : { type: 'replay' }), ans('correct')],
  U: [unv],
  S: [{ type: 'continue' }],
};
// Hand-written expectations, unordered pair → [no help / ordinary hint, firstWord / sample].
const EXPECT = {
  CC: ['correct', 'assisted'], CP: ['partial', 'assisted'], CW: ['wrong', 'wrong'], CR: ['assisted', 'assisted'],
  CU: ['unverified', 'unverified'], CS: ['skipped', 'skipped'],
  PP: ['partial', 'assisted'], PW: ['wrong', 'wrong'], PR: ['assisted', 'assisted'], PU: ['unverified', 'unverified'], PS: ['skipped', 'skipped'],
  WW: ['wrong', 'wrong'], WR: ['wrong', 'wrong'], WU: ['wrong', 'wrong'], WS: ['wrong', 'wrong'],
  RR: ['assisted', 'assisted'], RU: ['unverified', 'unverified'], RS: ['skipped', 'skipped'],
  UU: ['unverified', 'unverified'], US: ['unverified', 'unverified'], SS: ['skipped', 'skipped'],
};
const HELPS = [[null, 0], ['ordinary', 0], ['firstWord', 1], ['sample', 1]];
const KEYS = Object.keys(BEHAVIOUR);
function matrixFailures(resultFn) {
  const fails = [];
  for (const a of KEYS) for (const b of KEYS) for (const [help, col] of HELPS) for (const helpTurn of [0, 1]) for (const wr of [false, true]) {
    const hint = help ? [{ type: 'hint', kind: help }] : [];
    const wrote = (acts) => acts.map((x) => (typeof x === 'function' ? (s) => { const r = x(s); return r.type === 'answer' || r.type === 'unverified' ? { ...r, written: wr } : r; } : x));
    const s = run(D.initDialogue(SPEC), END, ...(helpTurn === 0 ? hint : []), ...BEHAVIOUR[a], END, ...(helpTurn === 1 ? hint : []), ...wrote(BEHAVIOUR[b]), END);
    const key = EXPECT[a + b] ? a + b : b + a;
    const want = EXPECT[key][col];
    const got = resultFn(s);
    if (!s.done) fails.push(`${a}${b}: not done`);
    else if (got !== want) fails.push(`${a}${b} help=${help}@${helpTurn}: want ${want}, got ${got}`);
    if (s.done && s.outcome !== resultFn(s) && resultFn === D.finalResult) fails.push(`${a}${b}: outcome ≠ finalResult`);
    if (s.done && s.written !== (wr && b !== 'S')) fails.push(`${a}${b}: written flag ${s.written}`);
  }
  return fails;
}
test('priority matrix (finalResult)', () => {
  assert.equal(Object.keys(EXPECT).length, 21);
  assert.deepEqual(matrixFailures(D.finalResult), []);
});
test('broken proof 1: skipped above unverified is caught', () => {
  const broken = (s) => {
    const o = Object.values(s.turns).map((t) => t.outcome);
    const assisted = s.helpUsed || Object.values(s.turns).some((t) => t.retried);
    return o.includes('wrong') ? 'wrong' : o.includes('skipped') ? 'skipped' : o.includes('unverified') ? 'unverified'
      : assisted ? 'assisted' : o.includes('partial') ? 'partial' : 'correct';
  };
  assert.ok(matrixFailures(broken).length > 0);
});
test('broken proof 2: retry not counted as assisted is caught', () => {
  const broken = (s) => D.aggregateResult(Object.values(s.turns).map((t) => t.outcome), s.helpUsed);
  assert.ok(matrixFailures(broken).length > 0);
});

console.log(`check-screen-dialogue: ok — ${tests} test, prioritet matrisi ${KEYS.length}×${KEYS.length}×${HELPS.length * 2}×2 (2 sınıq nümunə tutuldu)`);
