// “Əvvəlki bölmədən” (user, 2 Dec 2026 — interleaving): every lesson part from Bölmə 2 on ends with 1–2 tasks from
// earlier sections (src/utils/mixedPractice.ts). Checks: Bölmə 1 and exams get none; every other part gets its count;
// tasks come only from earlier sections, are not speaking tasks, open in the chosen version, differ from each other,
// skip what is asked to skip, and never repeat an id of the lesson itself.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const M = require('../src/utils/mixedPractice.ts');
const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');

let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
let parts = 0;
for (const lesson of designLessons) {
  const unit = lesson.unit ?? 1;
  const n = M.mixedCount(lesson, designLessons);
  if (unit < 2 || lesson.exam) { assert.equal(n, 0, `${lesson.id}: Bölmə 1 / imtahan — əvvəlki bölmədən tapşırıq olmamalıdır`); continue; }
  assert.ok(n === 1 || n === 2, `${lesson.id}: ${n}`);
  parts++;
  for (let run = 0; run < 3; run++) {
    const picks = M.pickMixed(lesson, designLessons, { rnd });
    assert.equal(picks.length, n, `${lesson.id}: ${picks.length} tapşırıq, ${n} olmalıdır`);
    assert.equal(new Set(picks.map(p => p.taskId)).size, picks.length, `${lesson.id}: eyni tapşırıq iki dəfə`);
    for (const p of picks) {
      const src = designLessons.find(l => l.id === p.lessonId);
      assert.ok(src && (src.unit ?? 1) < unit && !src.exam, `${lesson.id}: ${p.taskId} əvvəlki bölmədən deyil`);
      const t = p.version === 'review' ? L.reviewTask(src, p.taskId) : L.lessonFlow(src).find(c => c.id === p.taskId);
      assert.ok(t && L.isTask(t) && t.type !== 'voice', `${lesson.id}: ${p.taskId} açılmır və ya danışıqdır`);
      if (p.version === 'review') assert.ok(src.cards.find(c => c.id === p.taskId).review, `${lesson.id}: ${p.taskId} review versiyası yoxdur`);
      assert.ok(!lesson.cards.some(c => c.id === p.taskId), `${lesson.id}: ${p.taskId} dərsin öz id-si ilə toqquşur`);
      assert.ok(!M.LOCAL_REF.test(JSON.stringify([t.hint, t.why, t.prompt, t.title])), `${lesson.id}: ${p.taskId} öz dərsinə işarə edir (“kartı xatırla” və s.)`);
    }
    const skip = new Set(picks.map(p => `${p.lessonId}::${p.taskId}`));
    const again = M.pickMixed(lesson, designLessons, { rnd, skip });
    assert.ok(again.every(p => !skip.has(`${p.lessonId}::${p.taskId}`)), `${lesson.id}: skip işləmir`);
  }
  // Only finished lessons are used.
  const first = designLessons.find(l => (l.unit ?? 1) < unit && !l.exam);
  const only = M.pickMixed(lesson, designLessons, { completed: [first.id], rnd });
  assert.ok(only.every(p => p.lessonId === first.id), `${lesson.id}: bitməmiş dərsdən tapşırıq gəldi`);
  assert.equal(M.pickMixed(lesson, designLessons, { completed: [], rnd }).length, 0, `${lesson.id}: heç bir dərs bitməyibsə tapşırıq olmamalıdır`);
}
assert.ok(parts > 40);
console.log(`PASS: check-mixed — ${parts} dərs/hissə: sonda əvvəlki bölmələrdən 1–2 tapşırıq (bitmiş dərslərdən, danışıqsız, təkrarsız).`);
