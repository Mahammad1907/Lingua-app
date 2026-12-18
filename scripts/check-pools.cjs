// Content-logic checks for the repeat pools (user, 3 Dec 2026: "make it so errors drop to a minimum").
// check-taught catches untaught words; this one catches the meaning mistakes an agent review found by hand:
//  1. a word spelled after It's is written like the lessons (It's B-A-K-U.), not with commas; letter lists (M, T, V.) keep commas;
//     ([ad]-type slots are allowed: the screen shows them as a lavender pill and speech leaves them out — TaskScreens/RulesScreen.)
//  3. the explanation belongs to this task: its answer/example is the task's own answer, audio or gap sentence (drawn scene: the quoted sentence);
//  4. a country or nationality named in the rule appears in the task itself (no leftover from an old option);
//  5. a name's gender fits: a girl does not say a boy's name, his/he goes with a man, her/she with a woman;
//  6. the review version is another situation (other prompt; other audio; other rows);
//  7. match tasks: no two rows share a meaning and the extra meaning fits no row.
// Applies to every lesson's `pool`; check 1 applies to every task in the course.
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');

const problems = [];
const bad = (where, msg) => problems.push(`${where}: ${msg}`);
const norm = t => (t || '').replace(/[’‘]/g, "'").toLowerCase().replace(/[^a-z0-9'@.\s-]/g, ' ').replace(/[.]+(\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
const has = (big, small) => norm(big).includes(norm(small));

const MALE = ['Ali', 'Elvin', 'Rauf', 'Tom', 'Tomas', 'Sattar', 'Guliyev', 'Hasanov'];
const FEMALE = ['Aysel', 'Leyla', 'Lala', 'Lina', 'Nino', 'Anna', 'Hasanova', 'Aliyeva'];
// Country / nationality words and their Azerbaijani forms (a rule may name a distractor shown in Azerbaijani).
const PLACES = { Turkey: 'Türkiyə', Georgia: 'Gürcüstan', Russia: 'Rusiya', Iran: 'İran', UK: 'Britaniya', England: 'İngiltərə', USA: 'ABŞ',
  Germany: 'Almaniya', France: 'Fransa', Azerbaijan: 'Azərbaycan', Turkish: 'türk', Russian: 'rus', Georgian: 'gürcü', English: 'ingilis',
  American: 'amerikalı', German: 'alman', French: 'fransız', Azerbaijani: 'azərbaycanlı' };
const SPELL_COMMA = /^It['’]s (?:double )?[A-Z], /;

// 1. Spelled audio style — the whole course.
for (const lesson of designLessons) {
  for (const t of [...lesson.cards, ...(lesson.pool ?? [])]) {
    if (!L.isTask(t)) continue;
    for (const v of [t, t.review].filter(Boolean)) if (v.audio && SPELL_COMMA.test(v.audio)) bad(`${lesson.id} ${t.id}`, `hərf-hərf deyilən söz vergüllə yazılıb (“${v.audio}”) — dərslərdəki kimi It’s B-A-K-U. yaz`);
  }
}

function checkOne(where, t, main) {
  const ex = t.variants?.[0]?.explain;
  if (t.type === 'choice' && ex) {
    // 3. explanation belongs to this task
    if (t.gap) {
      const sentence = `${t.gap.before} ${t.answer} ${t.gap.after}`;
      if (!has(ex.example, sentence)) bad(where, `boşluq cümləsi “${sentence}” izahdakı nümunə ilə eyni deyil (“${ex.example}”)`);
    } else if (t.audio) {
      const letters = x => (x || '').toUpperCase().replace(/[^A-Z]/g, '');
      const fits = has(ex.example, t.audio) || has(t.audio, ex.example) || letters(t.audio).endsWith(letters(ex.example)) || letters(ex.example).includes(letters(t.audio));
      if (!fits) bad(where, `izahın nümunəsi (“${ex.example}”) audio ilə (“${t.audio}”) eyni deyil`);
    } else if (t.drawn) {
      // Drawn scenes have Azerbaijani options by rule (check-drawn), even ones with no Azerbaijani letter (“pendir”):
      // here the example must be the sentence the person says in the task (12 Dec 2026, Bölmə 6 süfrə).
      const quote = (t.prompt.match(/“([^”]+)”/) || [])[1];
      if (!ex.answers.split(' / ').some(a => norm(a) === norm(t.answer))) bad(where, `izahdakı cavab (“${ex.answers}”) tapşırığın cavabı deyil (“${t.answer}”)`);
      if (!quote) bad(where, 'səhnə tapşırığında deyilən cümlə (“…”) yoxdur');
      else if (!has(ex.example, quote)) bad(where, `izahın nümunəsi (“${ex.example}”) tapşırıqdakı cümlə (“${quote}”) deyil`);
    } else if (t.give) {
      // L1 “Kimə?” (V2, Faza 1 d4_p3): the answer is the label of the person who gets the item; the explanation names that
      // person first (“{B} — I'm not great.”) and its example is the line that person says in the task.
      const target = t.give.people.find(p => p.label === t.answer);
      if (norm(ex.answers.split(' — ')[0]) !== norm(t.answer)) bad(where, `izahdakı cavab (“${ex.answers}”) tapşırığın cavabı (“${t.answer}”) ilə başlamır`);
      if (!target) bad(where, `cavab (“${t.answer}”) lövhədəki adam deyil`);
      else if (!has(ex.example, target.line) || !has(ex.answers, target.line)) bad(where, `izah (“${ex.answers}” / “${ex.example}”) hədəfin sətri (“${target.line}”) deyil`);
    } else if (/[a-z]/i.test(t.answer) && !/[əğıöüşçƏĞİÖÜŞÇ]/.test(t.answer)) {
      if (!ex.answers.split(' / ').some(a => norm(a) === norm(t.answer))) bad(where, `izahdakı cavab (“${ex.answers}”) tapşırığın cavabı deyil (“${t.answer}”)`);
      if (!has(ex.example, t.answer) && !has(t.answer, ex.example)) bad(where, `izahın nümunəsi (“${ex.example}”) cavabı (“${t.answer}”) göstərmir`);
    }
    // 4. places named in the rule/reason appear in the task
    const own = [t.prompt, ...(t.options ?? []), t.audio, t.answer].join(' ');
    for (const w of Object.keys(PLACES)) {
      const re = new RegExp(`\\b${w}\\b`);
      if ((re.test(ex.rule) || re.test(ex.reason)) && !re.test(own) && !own.includes(PLACES[w])) bad(where, `izahda “${w}” var, tapşırıqda isə yoxdur`);
    }
  }
  // 5. gender of names
  const prompt = t.prompt || '';
  const male = MALE.filter(n => new RegExp(`\\b${n}\\b`).test(prompt));
  const female = FEMALE.filter(n => new RegExp(`\\b${n}\\b`).test(prompt));
  const said = [t.audio, t.type === 'choice' ? t.answer : ''].filter(Boolean).join(' ');
  const speakerGirl = /(^|[\s(])(qız|qadın)\b/i.test(prompt) && !/(oğlan|kişi)/i.test(prompt);
  const speakerBoy = /(^|[\s(])(oğlan|kişi)\b/i.test(prompt) && !/(qız|qadın)/i.test(prompt);
  for (const m of said.matchAll(/(?:I'm|I’m|My name is|name is) ([A-Z][a-z]+)/g)) {
    if (/My name is|I'm|I’m/.test(m[0]) && speakerGirl && MALE.includes(m[1])) bad(where, `qız danışır, amma kişi adı deyir (“${m[0]}”)`);
    if (/My name is|I'm|I’m/.test(m[0]) && speakerBoy && FEMALE.includes(m[1])) bad(where, `oğlan danışır, amma qadın adı deyir (“${m[0]}”)`);
  }
  for (const m of said.matchAll(/\b(His|Her) name is ([A-Z][a-z]+)/g)) {
    if (m[1] === 'His' && FEMALE.includes(m[2])) bad(where, `“${m[0]}” — qadın adı his ilə`);
    if (m[1] === 'Her' && MALE.includes(m[2])) bad(where, `“${m[0]}” — kişi adı her ilə`);
  }
  if (t.type === 'choice' && male.length + female.length === 1 && !/name is/.test(t.answer)) {
    if (male.length && /^(She's|She |Her |Is she)/.test(t.answer)) bad(where, `promptda kişi (${male[0]}), cavab she/her ilədir`);
    if (female.length && /^(He's|He |His |Is he)/.test(t.answer)) bad(where, `promptda qadın (${female[0]}), cavab he/his ilədir`);
  }
  // 7. match rows
  if (t.type === 'match') {
    const az = t.rows.map(r => norm(r.az));
    if (new Set(az).size !== az.length) bad(where, 'iki sətrin mənası eynidir');
    for (const e of t.extra) if (az.includes(norm(e))) bad(where, `artıq məna “${e}” bir sətrə uyğun gəlir`);
  }
  // 6. review is another situation
  if (main) {
    const same = main.prompt === t.prompt && (main.audio ?? '') === (t.audio ?? '') && JSON.stringify(main.options) === JSON.stringify(t.options);
    if (same && main.type !== 'match') bad(where, 'təkrar variant əsasla eynidir (mətn, audio, variantlar)');
    if (main.audio && t.audio && norm(main.audio) === norm(t.audio)) bad(where, 'təkrar variantın audiosu əsasla eynidir');
    if (main.type === 'match' && t.rows && main.rows.map(r => r.en).join('|') === t.rows.map(r => r.en).join('|')) bad(where, 'təkrar variantın sətirləri əsasla eynidir');
  }
}

let n = 0;
for (const lesson of designLessons) {
  for (const t of lesson.pool ?? []) {
    if (!L.isTask(t)) continue;
    n++;
    checkOne(`${lesson.id} ${t.id}`, t);
    if (t.review) checkOne(`${lesson.id} ${t.id} (təkrar)`, L.reviewTask(lesson, t.id), t);
  }
}

// Pool overrides still waiting for the owner (SCREENS_WAITING) are not in the app's lessons, but they are checked the same
// way now, so a waiting task is already right when it is let in (Faza 1, 18 Dec 2026).
const { rawDesignLessons } = require('../src/data/designLessons.ts');
const { withScreens } = require('../src/data/screens/index.ts');
const { SCREENS_ON, SCREENS_WAITING } = require('../src/config/screensPilot.ts');
let waiting = 0, giveProbe;
for (const raw of rawDesignLessons) {
  if (!(raw.pool ?? []).some(c => SCREENS_WAITING.has(c.id))) continue;
  const full = withScreens(raw, SCREENS_ON, new Set());
  for (const t of full.pool ?? []) {
    if (!SCREENS_WAITING.has(t.id) || !t.screen || !L.isTask(t)) continue;
    waiting++;
    checkOne(`${raw.id} ${t.id} (gözləyir)`, t);
    if (t.review) checkOne(`${raw.id} ${t.id} (gözləyir, təkrar)`, L.reviewTask(full, t.id), t);
    if (t.give && !giveProbe) giveProbe = t;
  }
}
// Broken copies of an L1 pool task must fail (the give branch above).
for (const t of [giveProbe, ...designLessons.flatMap(l => (l.pool ?? []).filter(c => c.give))].filter(Boolean).slice(0, 1)) {
  const other = t.give.people.find(p => p.label !== t.answer);
  const broken = (name, copy) => { const before = problems.length; checkOne('sınaq', copy); if (problems.splice(before).length === 0) problems.push(`sınıq nüsxə tutulmadı: ${name}`); };
  const withEx = e => ({ ...t, variants: t.variants.map(v => ({ ...v, explain: { ...v.explain, ...e } })) });
  broken('başqa adamın adı', withEx({ answers: `${other.label} — ${other.line}` }));
  broken('başqa adamın sətri', withEx({ answers: `${t.answer} — ${other.line}`, example: other.line }));
}

if (problems.length) {
  console.log(`check-pools: ${problems.length} problem:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check-pools: ${n} pool tapşırığı (+${waiting} gözləyən) (və təkrar versiyaları) — izah tapşırığın özünə aiddir, ad/cins uyğundur, təkrar başqa vəziyyətdir; hərf-hərf audio dərslərdəki kimidir.`);
