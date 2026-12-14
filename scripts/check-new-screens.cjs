// Self-test for the new task screens (21 Nov 2026): “Söz sürüklə” (drag), “Profil kartı” (profile). “Ailə ağacı” removed 25 Nov 2026 (user).
// One sample card per type: isTask, resolveLesson ({F} token), reviewTask (new situation), grading right/wrong/empty,
// result-goal ids, and a TypeScript check of the samples + the Bölmə 4 lesson files against the card union.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const L = require('../src/utils/designLesson.ts');

const SAMPLES = `
export const drag: TaskWithReview = {
  type: 'drag', id: 'x_drag', number: 2, title: 'Söz sürüklə', prompt: 'Dinlə və hər adamın altına sözü qoy.', hint: 'Sözü adamın altına sürüklə.', why: 'Hər söz öz yerindədir.',
  audio: '{F}: This is my mother and this is my brother.', people: [{ id: 'p1' }, { id: 'p2' }], chips: ['mother', 'brother', 'sister'], answers: { p1: 'mother', p2: 'brother' },
  variants: [{ match: { option: 'sister' }, explain: { answers: 'brother', reason: 'Səsdə sister yox, brother deyilir.', rule: 'Eşitdiyin sözü qoy.', example: 'brother' } },
    { match: { other: true }, explain: { answers: 'mother; brother', reason: 'Sözlərin yeri dəyişib.', rule: 'Eşitdiyin sırada qoy.', example: 'mother' } }],
  review: { title: 'Söz sürüklə', prompt: 'Dinlə və hər adamın altına sözü qoy.', hint: 'Sözü adamın altına sürüklə.', why: 'Hər söz öz yerindədir.',
    audio: '{F}: This is my sister.', people: [{ id: 'p1' }], chips: ['sister', 'mother'], answers: { p1: 'sister' },
    variants: [{ match: { other: true }, explain: { answers: 'sister', reason: 'Səsdə sister deyilir.', rule: 'Eşitdiyin sözü qoy.', example: 'sister' } }] },
};
export const profile: TaskWithReview = {
  type: 'profile', id: 'x_profile', number: 3, title: 'Profil kartı', prompt: 'Dinlə və kartı doldur.', hint: 'Hər sətrə bir cavab.', why: 'Kart tamdır.',
  audio: '{F}: I am a teacher. I am 30.',
  rows: [{ id: 'who', label: 'Kim', options: ['{F}', 'Yeni tanış'], answer: '{F}' }, { id: 'age', label: 'Yaş', number: true, answer: '30' },
    { id: 'job', label: 'Peşə', options: ['teacher', 'doctor', 'student'], answer: 'teacher' }],
  variants: [{ field: 'age', match: { other: true }, explain: { answers: '30', reason: 'Səsdə thirty deyilir.', rule: 'Rəqəmi dinlə.', example: '30' } },
    { field: 'job', match: { option: 'doctor' }, explain: { answers: 'teacher', reason: 'Səsdə doctor yox, teacher deyilir.', rule: 'Peşəni dinlə.', example: 'teacher' } },
    { match: { other: true }, explain: { answers: 'teacher', reason: 'Səsə yenidən qulaq as.', rule: 'Peşəni dinlə.', example: 'teacher' } }],
  review: { title: 'Profil kartı', prompt: 'Dinlə və kartı doldur.', hint: 'Hər sətrə bir cavab.', why: 'Kart tamdır.', audio: '{F}: I am a doctor. I am 41.',
    rows: [{ id: 'who', label: 'Kim', options: ['{F}', 'Yeni tanış'], answer: '{F}' }, { id: 'age', label: 'Yaş', number: true, answer: '41' },
      { id: 'job', label: 'Peşə', options: ['teacher', 'doctor', 'student'], answer: 'doctor' }],
    variants: [{ match: { other: true }, explain: { answers: 'doctor', reason: 'Səsdə doctor deyilir.', rule: 'Peşəni dinlə.', example: 'doctor' } }] },
};
`;

// 1) TypeScript: the samples must satisfy TaskWithReview, and the Bölmə 4 files must still fit the card union.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'birtalk-new-screens-'));
const typesPath = path.resolve(__dirname, '../src/data/designLessonTypes').replace(/\\/g, '/');
const sampleFile = path.join(dir, 'samples.ts');
fs.writeFileSync(sampleFile, `import type { TaskWithReview } from '${typesPath}';\n${SAMPLES}`);
const unit4 = path.resolve(__dirname, '../src/data/unit4');
const files = [sampleFile, ...fs.readdirSync(unit4).filter(f => f.endsWith('.ts')).map(f => path.join(unit4, f))];
const program = ts.createProgram(files, { noEmit: true, strict: true, target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, skipLibCheck: true, esModuleInterop: true, resolveJsonModule: true });
const noise = new Set([2307, 2591, 2550]); // missing modules / node types / lib (no node_modules here)
const errors = ts.getPreEmitDiagnostics(program).filter(x => !noise.has(x.code) && x.file && !x.file.fileName.includes('node_modules'));
for (const e of errors) console.error(`${path.relative(process.cwd(), e.file.fileName)}: TS${e.code} ${ts.flattenDiagnosticMessageText(e.messageText, '\n')}`);
assert.equal(errors.length, 0, 'type errors in the samples or the Bölmə 4 lesson files');

// 2) Logic.
const samples = require(sampleFile);
fs.rmSync(dir, { recursive: true, force: true });
const clone = x => JSON.parse(JSON.stringify(x));
const lesson = L.resolveLesson({
  id: 'x', order: 99, title: 'Sınaq', section: 'Sınaq', cards: [clone(samples.drag), clone(samples.profile)],
  result: { done: [], incomplete: '', goals: [{ group: 'Ailə', text: 'Ailəni tanıyırsan', tasks: ['x_drag', 'x_profile'] }], closing: '', button: '', technical: '', unverified: '' },
  notices: { soundFailed: '', unknown: '', voiceUnknown: '', micFailed: '', review: '' }, vocabulary: [],
});
assert.ok(!JSON.stringify(lesson).includes('{F}'), '{F} resolved');
const flowTasks = L.lessonFlow(lesson).filter(L.isTask);
assert.deepEqual(flowTasks.map(t => t.type), ['drag', 'profile'], 'isTask knows the two types');
assert.deepEqual(L.lessonTaskIds(lesson).required, ['x_drag', 'x_profile'], 'each card is one required task id');
for (const g of lesson.result.goals) for (const id of g.tasks) assert.ok(flowTasks.some(t => t.id === id), `goal task ${id}`);
const card = id => lesson.cards.find(c => c.id === id);

// drag
const drag = card('x_drag');
assert.equal(L.gradeDrag(drag, { p1: 'mother' }).status, 'empty');
assert.equal(L.gradeDrag(drag, { p1: 'mother', p2: 'brother' }).status, 'correct');
const dw = L.gradeDrag(drag, { p1: 'mother', p2: 'sister' });
assert.equal(dw.status, 'wrong'); assert.deepEqual(dw.rows, { p1: 'correct', p2: 'wrong' });
assert.equal(dw.explain.reason, 'Səsdə sister yox, brother deyilir.'); assert.equal(dw.explain.yourAnswer, '2 — sister');
assert.equal(L.gradeDrag(drag, { p1: 'brother', p2: 'mother' }).explain.reason, 'Sözlərin yeri dəyişib.');
const dragR = L.reviewTask(lesson, 'x_drag');
assert.equal(dragR.people.length, 1); assert.equal(L.gradeDrag(dragR, { p1: 'sister' }).status, 'correct');
assert.ok(!dragR.audio.includes('{F}'));

// profile
const prof = card('x_profile');
const who = prof.rows[0].answer;
assert.equal(L.gradeProfile(prof, { who, age: '30' }).status, 'empty');
assert.equal(L.gradeProfile(prof, { who, age: '30', job: 'teacher' }).status, 'correct');
assert.equal(L.gradeProfile(prof, { who, age: ' 30', job: 'teacher' }).status, 'correct', 'digits only');
const pw = L.gradeProfile(prof, { who, age: '13', job: 'doctor' });
assert.equal(pw.status, 'wrong'); assert.deepEqual(pw.rows, { who: 'correct', age: 'wrong', job: 'wrong' });
assert.equal(pw.notes.age, 'Səsdə thirty deyilir.'); assert.equal(pw.notes.job, 'Səsdə doctor yox, teacher deyilir.');
assert.equal(pw.explain.reason, 'Səsdə thirty deyilir.'); assert.equal(pw.explain.yourAnswer, 'Yaş — 13; Peşə — doctor');
assert.equal(L.gradeProfile(prof, { who: 'Yeni tanış', age: '30', job: 'teacher' }).notes.who, 'Səsə yenidən qulaq as.');
const profR = L.reviewTask(lesson, 'x_profile');
assert.equal(L.gradeProfile(profR, { who, age: '41', job: 'doctor' }).status, 'correct');
assert.equal(L.gradeProfile(profR, { who, age: '30', job: 'teacher' }).status, 'wrong');

// “Səhnəyə qoy” (9 Dec 2026): every scene task in every lesson and pool, main and review — known places and drawn items,
// one item per place, the model answer is right, a swap is wrong and explained, each item's sentence names its place.
const { designLessons } = require('../src/data/designLessons.ts');
const { ROOM_PLACES, SCENE_ITEMS } = require('../src/data/scenePlaces.ts');
let scenes = 0;
for (const l of designLessons) for (const c of [...l.cards, ...(l.pool ?? [])]) {
  if (c.type !== 'drag' || !c.scene) continue;
  for (const t of [c, L.reviewTask(l, c.id)]) {
    const where = `${l.id} ${c.id}${t === c ? '' : ' review'}`; scenes++;
    assert.equal(t.scene, 'room', `${where}: scene is the room`);
    for (const ch of t.chips) assert.ok(ROOM_PLACES[ch], `${where}: “${ch}” is a room place`);
    for (const p of t.people) {
      assert.ok(SCENE_ITEMS.includes(p.id), `${where}: “${p.id}” has a drawing`);
      assert.ok(t.chips.includes(t.answers[p.id]), `${where}: ${p.id} has its place`);
      const said = t.say?.[p.id] ?? '';
      assert.ok(said.includes(p.label) && said.includes(t.answers[p.id]), `${where}: sentence for ${p.id} names it and its place`);
      assert.ok(t.prompt.includes(said), `${where}: the message says “${said}”`);
    }
    const places = t.people.map(p => t.answers[p.id]);
    assert.equal(new Set(places).size, places.length, `${where}: one item per place`);
    assert.ok(t.hint && t.why, `${where}: hint and why`);
    assert.ok(/^\{[FGB]\} kağıza yazıb: “/.test(t.prompt), `${where}: the note's writer ({F}/{G}/{B}) comes first, so the card shows their face`);
    assert.equal(L.gradeDrag(t, t.answers).status, 'correct', `${where}: model answer`);
    if (t.people.length > 1) {
      const [a, b] = t.people;
      const g = L.gradeDrag(t, { ...t.answers, [a.id]: t.answers[b.id], [b.id]: t.answers[a.id] });
      assert.ok(g.status === 'wrong' && g.explain?.reason, `${where}: swapped places explained`);
    }
  }
}
assert.ok(scenes >= 4, `scene tasks found (${scenes})`);

console.log('PASS: new screens — drag / profile / Səhnəyə qoy (scene tasks): types (samples + Bölmə 4 files), isTask, names, review variants, grading, per-row notes, goal ids.');
