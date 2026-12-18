// Mərhələli kömək (Qiymətləndirmə mərhələ 2, 15 Dec 2026 — user + ChatGPT; mockup docs/previews/ekranlar/claude-komek-maket).
// 1. helpSteps: the steps each task can show, in order (hint → first word → fewer options → model), only existing ones.
// 2. İlk söz never gives the answer away: not for answers under three words, yes/no, names, numbers, e-mails, listening.
//    Free answers say “BELƏ BAŞLAYA BİLƏRSƏN”, never “İLK SÖZ”.
// 3. Fewer options keep the right answer and exactly one other.
// 4. Screen wiring: one Kömək button, steps remembered per task, no points on screen, exam / Bacarıq yoxlaması without
//    Kömək, “Mətnlə davam et” kept, the model text, the highest step stored.
//    node scripts/check-help.cjs --report   — per-type table and the hints that already contain the answer.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const L = require('../src/utils/designLesson.ts');
const { normalizePacketAnswer } = require('../src/utils/packetAnswer.ts');
const { resolveNames } = require('../src/config/characters.ts');
const { designLessons } = require('../src/data/designLessons.ts');

const report = process.argv.includes('--report');
const rows = {};
const revealing = [];
const noHelp = [];
let checked = 0;
const norm = t => normalizePacketAnswer(String(t ?? ''));
for (const lesson of designLessons) {
  const helpless = lesson.exam || lesson.skillCheck;
  for (const card of [...lesson.cards, ...(lesson.pool ?? [])]) {
    if (!L.isTask(card)) continue;
    for (const raw of [card, ...(card.review ? [L.reviewTask(lesson, card.id)] : [])]) {
      const t = resolveNames(raw);
      const listening = Boolean(t.audio && t.type !== 'voice');
      const early = (lesson.unit ?? 1) === 1 && (lesson.number ?? lesson.order) <= 2;
      const steps = L.helpSteps(t, { listening, sampleOnScreen: Boolean(early && t.type === 'voice' && t.sample) });
      checked++;
      // 1. Order and uniqueness.
      const order = steps.map(s => L.HELP_LEVEL[s]);
      assert.deepEqual(order, [...order].sort((a, b) => a - b), `${t.id}: steps in order`);
      assert.equal(new Set(steps).size, steps.length, `${t.id}: no step twice`);
      if (steps.includes('hint')) assert.ok(t.hint, `${t.id}: hint step needs a hint`);
      if (steps.includes('options')) assert.equal(t.type, 'choice');
      // V2 W1 (W1.sesli / W1.cavab / W1.qaralama): the answer is a reply to the message, so a first word and an example
      // give no listening away.
      const reply = t.type === 'write' && ['W1.sesli', 'W1.cavab', 'W1.qaralama'].includes(t.screen);
      if (steps.includes('sample')) assert.ok(t.type === 'voice' || reply, `${t.id}: an example only on speaking and W1.sesli`);
      if (reply) assert.deepEqual(steps.filter(s => s !== 'hint'), L.firstWordOf(t) ? ['first', 'sample'] : ['sample'], `${t.id}: W1.sesli Kömək steps`);
      // 2. First word.
      if (steps.includes('first')) {
        assert.ok(!listening || reply, `${t.id}: no first word in listening`);
        const f = L.firstWordOf(t);
        const words = t.rule.answers[0].split(/\s+/).filter(w => /[A-Za-z]/.test(w));
        assert.ok(words.length >= 3, `${t.id}: first word only in answers of 3+ words`);
        assert.ok(!/^(yes|no|yeah|nope|ok|okay)$/i.test(f.word) && !/\d|@/.test(f.word), `${t.id}: “${f.word}” gives the answer away`);
        assert.notEqual(norm(f.word), norm(t.rule.answers[0]), `${t.id}: first word is the whole answer`);
        if (!t.rule.exact || t.rule.goals?.length) assert.ok(f.free, `${t.id}: a free answer offers the word as one way to begin`);
      }
      // 3. Fewer options.
      if (steps.includes('options')) {
        const few = L.fewerOptions(t);
        assert.equal(few.length, 2, `${t.id}: two options left`);
        assert.ok(few.includes(t.answer), `${t.id}: the right option stays`);
      }
      const shown = !helpless && t.type !== 'match' && !(t.type === 'drag' && t.scene) && !t.repeat;
      if (shown && !steps.length && !listening) noHelp.push(`${t.id} (${t.type})`);
      const key = `${t.type}${listening ? ' (dinləmə)' : ''}`;
      const r = rows[key] ??= { n: 0, before: 0, after: 0, hint: 0, first: 0, options: 0, sample: 0, text: 0 };
      r.n++;
      if (shown) { r.before++; if (steps.length || listening) r.after++; }
      if (shown) { for (const st of steps) r[st]++; if (listening) r.text++; }
      // Hints that already contain the answer (listed for the user, content not changed here).
      if (t.hint && !helpless) {
        const h = ` ${norm(t.hint)} `;
        const answers = t.type === 'choice' ? [t.answer] : t.type === 'write' || t.type === 'voice' ? t.rule.answers.slice(0, 1) : [];
        for (const a of answers) {
          const n = norm(a);
          if (n.split(' ').length >= 2 && /[a-z]/.test(n) && h.includes(` ${n} `)) { revealing.push({ id: t.id, hint: t.hint, answer: a }); break; }
        }
      }
    }
  }
}

// 4. Screen wiring.
const dl = fs.readFileSync('src/components/design/DesignLesson.tsx', 'utf8');
assert.match(dl, /const helpButton = !lesson\.exam && !lesson\.skillCheck && /, 'no Kömək in exams and Bacarıq yoxlaması');
assert.match(dl, /sampleNote\(task\)/, 'model text comes from sampleNote');
assert.match(dl, /label="Mətnlə davam et"/, '“Mətnlə davam et” kept');
assert.ok(!/xal \d|→ \d<\/|xal \$\{/.test(dl), 'no points on screen');
assert.match(dl, /setFirstShown\(false\); setNarrowed\(false\);/, 'steps reset only when the task changes');
assert.ok(!/setHelpOpen\(false\)[^\n]{0,80}setFirstShown\(false\)/.test(dl.replace(/setHelpOpen\(false\); setHintOpen\(false\); setExplainOpen\(false\); setSampleShown\(false\); setFirstShown\(false\)/, '')), 'closing Kömək keeps the steps');
assert.match(dl, /help: helpLevel/, 'the highest step is stored');
assert.match(dl, /assisted: Boolean\(reviewing \|\| meaningHint \|\| sampleShown \|\| firstShown \|\| narrowed \|\| placeShown \|\| meaningShown \|\| peeked/, 'first word, fewer options and the V2 R1 steps (a note handed over, the notes\' meanings) count as help');
assert.match(dl, /narrowed \|\| placeShown \|\| meaningShown \? 3/, 'the V2 R1 steps raise the stored help level like fewer options');
assert.match(dl, /const assistedNow = !reviewing && Boolean\(meaningHint \|\| sampleShown \|\| firstShown \|\| narrowed \|\| placeShown \|\| meaningShown \|\| peeked/, 'the result panel says Köməklə for the same steps');
assert.match(dl, /\(\(narrowed && fewerOptions\(task\)\) \|\| task\.options\)\.map/, 'fewer options on the screen');
assert.match(dl, /const onlyFirst = /, 'only the first word is never right');
assert.match(dl, /\|\| g\.status === 'empty'\) return g;/, 'only the first word is wrong whatever the grader said (own-data rules accept “My”)');
assert.match(dl, /if \(task\?\.type === 'choice' && choice && !fewerOptions\(task\)\?\.includes\(choice\)\) setChoice\(''\)/, 'a hidden option is never left picked');
assert.match(dl, /help: Math\.max\(helpLevel, recordsRef\.current\[id\]\?\.help \?\? 0\)/, 'the retry keeps the first try’s help level');
const E = require('../src/utils/errorKinds.ts');
assert.deepEqual(E.weakKinds({ apostrophe: { right: 0, wrong: 3, last: 'wrong', at: Date.now() } }, Date.now()), [], 'apostrophe is never a weak area');
assert.deepEqual(require('../src/utils/planView.ts').kindList({ apostrophe: { right: 0, wrong: 3, last: 'wrong', at: Date.now() } }, Date.now()), [], 'apostrophe not on İrəliləyiş');
assert.equal(L.HELP_LEVEL.hint, 1); assert.equal(L.HELP_LEVEL.sample, 4);

// 5. Known tasks.
const find = id => { for (const l of designLessons) for (const c of [...l.cards, ...(l.pool ?? [])]) if (c.id === id) return resolveNames(c); };
const steps = (id, listening = false) => L.helpSteps(find(id), { listening, sampleOnScreen: false });
// The mockup's task u6d4_c10 became a free choice (18 Dec 2026, MENTIQ_AUDITI R21: “Water or juice?” — either is right), so its
// answers start with different words and no first word is given; a one-answer task of the same kind keeps all three steps.
assert.deepEqual(steps('u6d5_c07'), ['hint', 'first', 'sample'], 'one-answer task: hint, first word, model');
assert.equal(L.firstWordOf(find('u6d5_c07')).word, "That's");
assert.deepEqual(steps('u6d4_c10'), ['hint', 'sample'], 'free choice: no first word (it would choose for the learner)');

if (report) {
  console.log('Növ | tapşırıq | Kömək əvvəl | Kömək sonra | ipucu | ilk söz | variant | nümunə | mətnlə');
  for (const [k, r] of Object.entries(rows).sort()) console.log(`${k} | ${r.n} | ${r.before} | ${r.after} | ${r.hint} | ${r.first} | ${r.options} | ${r.sample} | ${r.text}`);
  console.log(`\nKöməyi qalmayan (boş pəncərə idi): ${noHelp.length}`); console.log(noHelp.join(', '));
  console.log(`\nCavabı açan ipucları: ${revealing.length}`); for (const r of revealing) console.log(`${r.id} | ${r.hint} | ${r.answer}`);
}
console.log(`check-help: ${checked} tasks, steps, first word, options, wiring.`);
