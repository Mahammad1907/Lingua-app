// Agent D (adaptivity): facts about the LIVE lessons in src/ (read-only).
// Loads src/data/designLessons.ts the same way scripts/dump-tasks.cjs does (TypeScript transpile, no app run) and
// measures what the mistake / Kömək / retry logic of src/components/design/DesignLesson.tsx can work with today:
//   - task cards per lesson part, tasks with a `review` version (used by the end-of-lesson retry, DesignLesson.tsx:199-203)
//   - Kömək steps per task (helpSteps, src/utils/designLesson.ts:422) and where the Kömək button is hidden
//   - error kinds per task (taskKinds) and whether “Bir az da məşq” (extraPractice) can ever find a pool task
// Usage: node docs/ekran-v2/is/agilli/tools/d_live.cjs     -> prints the numbers as JSON (writes nothing)
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../../../../..');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), {
  compilerOptions: { module: 1, target: 9, esModuleInterop: true, resolveJsonModule: true },
}).outputText, f);

const { designLessons } = require(path.join(ROOT, 'src/data/designLessons.ts'));
const DL = require(path.join(ROOT, 'src/utils/designLesson.ts'));
const { taskKinds } = require(path.join(ROOT, 'src/utils/errorKinds.ts'));
const { EXTRA_MIN, EXTRA_MAX } = require(path.join(ROOT, 'src/utils/smartReview.ts'));

const parts = designLessons.filter(l => !l.exam && !l.reviewOf);
const median = a => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };

const out = {
  parts: parts.length, units: {}, tasks: 0, withReview: 0, voice: 0, voiceSituation: 0,
  tasksPerPart: { min: Infinity, median: 0, max: 0 },
  help: { button: 0, noButton: 0, noButtonWhy: {}, steps: {}, stepSets: {} },
  kinds: { tasksWithKind: 0, tasksWithoutKind: 0 },
  // What a WRONG answer offers on the spot today (DesignLesson.tsx:1270-1331): an in-place retry exists only for the
  // live chat (“Yenidən seç”) and graded speaking (voiceRetry; never reached in Expo Go, where speech is “Yoxlanmadı”).
  byType: {}, liveChat: 0, hintAssists: 0,
  // A choice with only 2 options: after one wrong pick a retry has one answer left (no real second try).
  choiceTwoOrLess: 0, choiceThreePlus: 0,
  pool: { parts: 0, tasks: 0, tasksWithKind: 0 },
  extra: {},
};
const perPart = [];
const perPartKinds = [];
const countKinds = list => { const m = new Map(); for (const t of list) for (const k of taskKinds(t)) m.set(k, (m.get(k) ?? 0) + 1); return m; };

for (const l of parts) {
  const u = l.unit ?? 1;
  out.units[u] ??= { parts: 0, tasks: 0, withReview: 0, pool: 0 };
  out.units[u].parts++;
  const tasks = DL.lessonFlow(l).filter(DL.isTask);
  const raw = new Map(l.cards.map(c => [c.id, c]));
  const early = u === 1 && (l.number ?? l.order) <= 2;
  out.tasks += tasks.length; out.units[u].tasks += tasks.length;
  perPart.push(tasks.length);
  const kindCount = new Map();
  for (const t of tasks) {
    if (raw.get(t.id)?.review) { out.withReview++; out.units[u].withReview++; }
    if (t.type === 'voice') { out.voice++; if (t.situation) out.voiceSituation++; }
    out.byType[t.type] = (out.byType[t.type] ?? 0) + 1;
    if (t.type === 'match' && t.mode === 'reply') out.liveChat++;
    if (t.hintAssists) out.hintAssists++;
    if (t.type === 'choice') { if ((t.options ?? []).length <= 2) out.choiceTwoOrLess++; else out.choiceThreePlus++; }
    // Kömək button: the same test as DesignLesson.tsx:1082 (a card before any answer).
    const listening = Boolean(t.audio && t.type !== 'voice');
    const steps = DL.helpSteps(t, { listening, sampleOnScreen: Boolean(early && t.type === 'voice' && t.sample) });
    const why = t.type === 'match' ? 'match' : t.type === 'drag' && t.scene ? 'drag-scene' : t.type === 'voice' && t.repeat ? 'voice-repeat'
      : !(steps.length > 0 || listening) ? 'no-step' : '';
    if (why) { out.help.noButton++; out.help.noButtonWhy[why] = (out.help.noButtonWhy[why] ?? 0) + 1; }
    else out.help.button++;
    for (const s of steps) out.help.steps[s] = (out.help.steps[s] ?? 0) + 1;
    const key = `${t.type}:${steps.join('+') || '-'}`;
    out.help.stepSets[key] = (out.help.stepSets[key] ?? 0) + 1;
    const ks = taskKinds(t);
    if (ks.length) out.kinds.tasksWithKind++; else out.kinds.tasksWithoutKind++;
    for (const k of ks) kindCount.set(k, (kindCount.get(k) ?? 0) + 1);
  }
  perPartKinds.push({ l, u, kindCount, kindCountNoVoice: countKinds(tasks.filter(t => t.type !== 'voice' || t.situation)) });
}
// Pool scopes: the part itself (what extraPractice uses today: same lesson id, DesignLesson.tsx:373-377), the whole map
// lesson (all parts of one unit + number) and the whole unit. Voice pool tasks are never registered (:642), so left out.
const poolOf = l => (l.pool ?? []).filter(t => t.type !== 'voice');
for (const l of parts) {
  const pool = poolOf(l);
  if (pool.length) out.pool.parts++;
  out.pool.tasks += pool.length; out.units[l.unit ?? 1].pool += pool.length;
  for (const t of pool) if (taskKinds(t).length) out.pool.tasksWithKind++;
}
const scopes = {
  part: l => poolOf(l),
  mapLesson: l => parts.filter(x => (x.unit ?? 1) === (l.unit ?? 1) && (x.number ?? x.order) === (l.number ?? l.order)).flatMap(poolOf),
  unit: l => parts.filter(x => (x.unit ?? 1) === (l.unit ?? 1)).flatMap(poolOf),
  // Only parts up to this one (map order): a later part's pool may use words not taught yet (check-taught).
  unitSoFar: l => parts.filter(x => (x.unit ?? 1) === (l.unit ?? 1) && x.order <= l.order).flatMap(poolOf),
};
// A kind can reach EXTRA_MIN wrong answers in one part only if EXTRA_MIN+ tasks practise it.
// withVoice: every task counts; noVoice: speaking is “Yoxlanmadı” in Expo Go, so only non-voice tasks (and the typed
// Situasiya task) can record a wrong kind.
for (const [scope, poolFn] of Object.entries(scopes)) for (const variant of ['withVoice', 'noVoice']) {
  const r = out.extra[`${scope}_${variant}`] = { pairs: 0, pairsWithPool: 0, partsWithAnyPair: 0, partsWithPoolPair: 0, byKind: {} };
  for (const { l, kindCount, kindCountNoVoice } of perPartKinds) {
    const counts = variant === 'withVoice' ? kindCount : kindCountNoVoice;
    const poolKinds = countKinds(poolFn(l));
    let any = false, withPool = false;
    for (const [k, n] of counts) {
      if (n < EXTRA_MIN) continue;
      any = true; r.pairs++;
      const b = r.byKind[k] ??= { pairs: 0, withPool: 0 };
      b.pairs++;
      if (poolKinds.get(k)) { r.pairsWithPool++; b.withPool++; withPool = true; }
    }
    if (any) r.partsWithAnyPair++;
    if (withPool) r.partsWithPoolPair++;
  }
}
out.tasksPerPart = { min: Math.min(...perPart), median: median(perPart), max: Math.max(...perPart) };
out.constants = { EXTRA_MIN, EXTRA_MAX };

console.log(JSON.stringify(out, null, 2));
