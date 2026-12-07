/* global __dirname */
// Audio-Serial scripts use only taught words (docs/SERIAL_HEKAYE.md, rule 2; 8 Dec 2026).
// Every English line of docs/serial/hisse-NN.md (between the two “---” lines, “**Who:** text”, stage notes in
// *( … )* removed, [SFX …] lines skipped) may use only words taught on the word/teach/explain cards of the units
// up to the episode's unit (the same cards check-taught counts), the characters' names and a short list of
// interjections. Never weaken this: change the script instead.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');
const { CHARACTERS } = require('../src/config/characters.ts');

// Same tokenizer as check-taught: a contraction teaches its parts too (I'm = I + am).
const PARTS = { "'m": ['am'], "'s": ['is'], "'re": ['are'], "n't": ['not'] };
const words = text => {
  const out = [];
  for (const w of (text || '').replace(/[’‘]/g, "'").toLowerCase().match(/[a-zà-öø-ÿ]+(?:'[a-z]+)?/g) || []) {
    out.push(w);
    for (const [end, extra] of Object.entries(PARTS)) if (w.endsWith(end)) out.push(w.slice(0, -end.length), ...extra);
  }
  return out;
};
function teaches(card) {
  if (card.type === 'word') return [card.word, card.example, ...(card.structure || [])];
  if (card.type === 'explain') return card.sections.flatMap(x => [...(x.pairs || []).map(p => p.en), ...(x.short ? [x.short.full, x.short.short] : []), ...(x.build ? [x.build.parts[0], ...x.build.examples.map(e => e.en)] : [])]);
  if (card.type === 'teach') return [...card.phrases.map(p => p.en), ...(card.structure || []), card.example?.en];
  return [];
}

// Episode → the unit after which it opens (docs/SERIAL_HEKAYE.md): A1 1–10, ⭐11 after the A1 exam, A2 12–25,
// ⭐26 after the A2 exam, then B1 27–44 and B2 45–64.
const unitOf = n => n <= 10 ? n : n === 11 ? 10 : n <= 25 ? n - 1 : n === 26 ? 24 : n - 2;
// Sounds, not vocabulary (SERIAL_HEKAYE rule 2: “Nidalar ayrıca icazəli siyahıdadır”).
const INTERJECTIONS = new Set(['oh', 'ah', 'hm', 'hmm', 'mm', 'ha']);
// Every name the scripts use: the four friends (placeholders {M} {G} {B} {F}).
const NAMES = { M: CHARACTERS.mascot.az, G: CHARACTERS.girl.en || CHARACTERS.girl.az, B: CHARACTERS.boy.en || CHARACTERS.boy.az, F: CHARACTERS.friend.en || CHARACTERS.friend.az };
const nameWords = new Set(Object.values(NAMES).map(n => n.toLowerCase()));

const taughtBy = new Map(); // unit → Set of words taught up to and including that unit
{
  const known = new Set();
  const units = [...new Set(designLessons.map(l => l.unit))].sort((a, b) => a - b);
  for (const unit of units) {
    for (const raw of designLessons.filter(l => l.unit === unit)) for (const card of L.resolveLesson(raw).cards) teaches(card).forEach(t => words(t).forEach(w => known.add(w)));
    taughtBy.set(unit, new Set(known));
  }
}

const dir = path.join(__dirname, '..', 'docs', 'serial');
const problems = [];
let checked = 0;
for (const file of fs.readdirSync(dir).filter(f => /^hisse-\d+\.md$/.test(f)).sort()) {
  const n = Number(file.match(/\d+/)[0]);
  const unit = unitOf(n);
  const taught = taughtBy.get(unit);
  if (!taught) { problems.push(`${file}: Bölmə ${unit} hələ yoxdur — əvvəl bölmə yazılmalıdır`); continue; }
  const body = fs.readFileSync(path.join(dir, file), 'utf8').split(/^---$/m)[1] || '';
  if (!body.trim()) { problems.push(`${file}: ssenari (iki “---” arası) tapılmadı`); continue; }
  for (const row of body.split('\n')) {
    const m = row.match(/^\*\*([^*\[]+):\*\*(.*)$/);
    if (!m) continue;
    const text = m[2].replace(/\*\([^)]*\)\*/g, ' ').replace(/\{([MGBF])\}/g, (_, k) => NAMES[k]).replace(/\b(?:[A-Za-z]-)+[A-Za-z]\b/g, s => s.replace(/-/g, ' '));
    if (/[əğıöüşçƏĞİÖÜŞÇ]/.test(text)) problems.push(`${file}: “${row.trim()}” — sətirdə azərbaycanca söz var (səs yalnız ingiliscədir)`);
    const missing = [...new Set(words(text).filter(w => !taught.has(w) && !nameWords.has(w) && !INTERJECTIONS.has(w)))];
    if (missing.length) problems.push(`${file} (Bölmə ${unit}-dən sonra): “${text.trim()}” — öyrədilməyib: ${missing.join(', ')}`);
    checked++;
  }
}

if (problems.length) {
  console.error(`${problems.length} problem:\n` + problems.join('\n'));
  process.exit(1);
}
console.log(`check-serial: ${checked} sətir — Audio-Serial ssenarilərində yalnız öyrədilmiş sözlər var.`);
