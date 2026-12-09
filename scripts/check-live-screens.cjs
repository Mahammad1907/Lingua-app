// Canlı söhbət (match mode: 'reply') & Zəng (choice + audio + callKind) check (9 Dec 2026).
// 1. Every mode: 'reply' turn has 2–3 unique deterministic options containing its right answer.
// 2. Every shown wrongReact uses only words taught by that lesson (reusing check-taught logic, never copied).
// 3. callKind is set only on choice + audio tasks (never gap/map/spots/drawn).
// 4. Every callReact.text uses only words taught by that card (same check-taught logic).
// 5. Structural wiring: DesignLesson uses LiveChat for mode: 'reply', and MatchBoard no longer handles reply.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const root = path.join(__dirname, '..');
const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');
const { liveChatOptions, liveChatWrongReact, taskOriginOrder, speakerLabel, CALL_KIND_LABEL, callSpeaker } = require('../src/utils/liveChat.ts');
const { buildTaughtIndex, untaughtWords } = require('./lib/taught-words.cjs');

const VALID_CALL_KINDS = new Set(['video', 'phone', 'voice']);
const { atCard, atLessonEnd } = buildTaughtIndex(designLessons, L);
const problems = [];

let replyChecked = 0;
let replyTurns = 0;
let wrongReactShown = 0;
let wrongReactHidden = 0;
let callCount = 0;
let callReactCount = 0;

for (const raw of designLessons) {
  const lesson = L.resolveLesson(raw);
  const checkItem = (task, where, taughtScope) => {
    if (!task || !L.isTask(task)) return;

    // 1 & 2: Canlı söhbət (mode: 'reply')
    if (task.type === 'match' && task.mode === 'reply') {
      replyChecked++;
      assert.ok(task.rows.length >= 1, `${where}: rows boşdur`);
      for (let i = 0; i < task.rows.length; i++) {
        replyTurns++;
        const opts = liveChatOptions(task, i);
        const right = task.rows[i].az.trim();
        if (opts.length < 2 || opts.length > 3) problems.push(`${where} növbə ${i + 1}: variant sayı ${opts.length} (2–3 olmalıdır)`);
        if (new Set(opts).size !== opts.length) problems.push(`${where} növbə ${i + 1}: təkrarlanan variant var (${opts.join(', ')})`);
        if (!opts.includes(right)) problems.push(`${where} növbə ${i + 1}: düz cavab “${right}” variantlarda yoxdur`);
      }

      const origin = taskOriginOrder(task.id, designLessons, lesson.order);
      const react = liveChatWrongReact(task, origin);
      if (react) {
        wrongReactShown++;
        const missing = untaughtWords(react, taughtScope.here, taughtScope.names);
        if (missing.length) problems.push(`${where}: wrongReact “${react}” öyrədilməmiş söz ehtiva edir: ${missing.join(', ')}`);
      } else {
        wrongReactHidden++;
      }
    }

    // 3 & 4: Zəng (callKind & callReact)
    if ('callKind' in task && task.callKind !== undefined) {
      callCount++;
      if (task.type !== 'choice') problems.push(`${where}: callKind yalnız choice tapşırığında ola bilər (${task.type})`);
      if (!task.audio) problems.push(`${where}: callKind olan tapşırıqda audio yoxdur`);
      if (!VALID_CALL_KINDS.has(task.callKind)) problems.push(`${where}: naməlum callKind “${task.callKind}”`);
      if (task.gap || task.spots || task.map || task.drawn) problems.push(`${where}: callKind boşluq/xəritə/səhnə tapşırığında ola bilməz`);
      const caller = callSpeaker(task);
      assert.ok(caller.name && CALL_KIND_LABEL[task.callKind], `${where}: caller/label hazırdır`);
    }
    if ('callReact' in task && task.callReact !== undefined) {
      callReactCount++;
      if (task.type !== 'choice' || !task.callKind) problems.push(`${where}: callReact yalnız callKind olan choice tapşırığında ola bilər`);
      const missing = untaughtWords(task.callReact.text, taughtScope.here, taughtScope.names);
      if (missing.length) problems.push(`${where}: callReact “${task.callReact.text}” öyrədilməmiş söz ehtiva edir: ${missing.join(', ')}`);
    }
  };

  for (const card of lesson.cards) {
    if (!L.isTask(card)) continue;
    checkItem(card, `${lesson.id} ${card.id}`, atCard.get(`${lesson.id}:${card.id}`));
    if (card.review) checkItem(L.reviewTask(lesson, card.id), `${lesson.id} ${card.id} (təkrar)`, atLessonEnd.get(lesson.id));
  }
  for (const p of lesson.pool ?? []) {
    if (!L.isTask(p)) continue;
    checkItem(p, `${lesson.id} ${p.id} (pool)`, atLessonEnd.get(lesson.id));
    if (p.review) checkItem(L.reviewTask(lesson, p.id), `${lesson.id} ${p.id} (pool, təkrar)`, atLessonEnd.get(lesson.id));
  }
}

// Real lesson checks: B1 D5 (d5_c13, before D7) hides "Sorry?" even in a late review session; B1 D8 (d8_c13) shows it.
const b1d5 = designLessons.find(l => l.id === 'a1_en_b1_v2_d5');
const d5Task = b1d5 && b1d5.cards.find(c => c.id === 'd5_c13');
assert.ok(d5Task, 'd5_c13 tapşırığı B1 D5-də mövcud olmalıdır');
assert.equal(liveChatWrongReact(d5Task, taskOriginOrder('d5_c13', designLessons, 99)), undefined, 'B1 D5 (d5_c13) üçün “Sorry?” göstərilməməlidir');

const b1d8 = designLessons.find(l => l.id === 'a1_en_b1_v2_d8');
const d8Task = b1d8 && b1d8.cards.find(c => c.id === 'd8_c13');
assert.ok(d8Task, 'd8_c13 tapşırığı B1 D8-də mövcud olmalıdır');
assert.equal(liveChatWrongReact(d8Task, taskOriginOrder('d8_c13', designLessons, 1)), 'Sorry?', 'B1 D8 (d8_c13) üçün “Sorry?” göstərilməlidir');

// Options edge cases: right answer is trimmed/deduped, and previously answered turns are never re-offered as distractors.
const trimOpts = liveChatOptions({ id: 'trim_test', rows: [{ en: 'Hi', az: ' Fine ' }], extra: ['Fine', 'Thanks'] }, 0);
assert.deepEqual([...trimOpts].sort(), ['Fine', 'Thanks'], 'liveChatOptions düz cavabı trim etməli və təkrarı silməlidir');
const noPrevOpts = liveChatOptions({ id: 'noprev_test', rows: [{ en: 'A', az: 'Old reply' }, { en: 'B', az: 'Right reply' }] }, 1);
assert.deepEqual(noPrevOpts, ['Right reply'], 'liveChatOptions əvvəlki növbənin cavabını ehtiyat variant kimi qaytarmamalıdır');

// Unnamed `other` speaker carries no label above bubbles (never contradicts prompt roles like “qonşu” / “kafe işçisi”).
assert.equal(speakerLabel('other'), '', 'other danışanı üçün ad etiketi boş olmalıdır');
assert.equal(speakerLabel(undefined), '', 'adsız danışan üçün ad etiketi boş olmalıdır');

// Verify pilot u4d5_c05 main vs review.
const b4d5 = L.resolveLesson(designLessons.find(l => l.id === 'a1_en_b4_d5'));
const pilot = b4d5.cards.find(c => c.id === 'u4d5_c05');
assert.equal(pilot.callKind, 'video', 'u4d5_c05 pilot callKind=video');
assert.deepEqual(pilot.callReact, { who: 'F', text: 'Oh, OK!' }, 'u4d5_c05 pilot callReact');
const pilotRev = L.reviewTask(b4d5, 'u4d5_c05');
assert.equal(pilotRev.callKind, undefined, 'u4d5_c05 review üz-üzədir — callKind olmamalıdır');
assert.equal(pilotRev.callReact, undefined, 'u4d5_c05 review callReact olmamalıdır');

// 5: Structural wiring checks.
const designSrc = fs.readFileSync(path.join(root, 'src/components/design/DesignLesson.tsx'), 'utf8');
const taskSrc = fs.readFileSync(path.join(root, 'src/components/design/TaskScreens.tsx'), 'utf8');
assert.ok(/import\s+\{[^}]*\bLiveChat\b[^}]*\}\s+from\s+'\.\/LiveChat'/.test(designSrc), 'DesignLesson LiveChat-i import etməlidir');
assert.ok(/task\.type === 'match' && task\.mode === 'reply'[\s\S]{0,120}<LiveChat\b/.test(designSrc), 'DesignLesson mode: reply üçün LiveChat göstərməlidir');
assert.ok(/task\.type === 'match' && task\.mode !== 'reply'[\s\S]{0,80}<MatchBoard\b/.test(designSrc), 'MatchBoard yalnız mode !== reply üçün çağırılmalıdır');
assert.ok(!/task\.mode === 'reply'/.test(taskSrc.slice(taskSrc.indexOf('export function MatchBoard'), taskSrc.indexOf('function trayOrder'))), 'MatchBoard-da köhnə reply yolu qalmamalıdır');
assert.ok(/callTask[\s\S]{0,280}<CallPanel\b/.test(designSrc), 'DesignLesson Zəng üçün CallPanel işlətməlidir');
assert.ok(/const callTask = Boolean\(task && task\.type === 'choice' && audio && task\.callKind\)/.test(designSrc), 'Zəng yalnız callKind olduqda açılmalıdır (prompt-dan təxmin yox)');
assert.ok(!/task\.mode === 'reply' && Boolean\(task\.hint\)/.test(designSrc), 'Canlı söhbətdə Kömək düyməsi açılmamalıdır');
assert.ok(!/callTask && single \? task\.options\.filter/.test(designSrc), 'Zəngdə yoxlamadan sonra bütün variantlar qalmalıdır');

if (problems.length) {
  console.error(`check-live-screens: ${problems.length} problem:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`PASS: check-live-screens — ${replyChecked} Canlı söhbət (${replyTurns} növbə, reaksiya: ${wrongReactShown} açıq / ${wrongReactHidden} gizli), ${callCount} Zəng (${callReactCount} reaksiya), struktur yolları təmizdir.`);
