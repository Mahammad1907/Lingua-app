// Söz yaddaşı (docs/AGILLI_OYRENIM.md §2, 9 Dec 2026): which “Lüğətim” words a task asks for.
// Used by scripts/build-task-words.cjs (writes src/data/taskWords.ts) and scripts/check-word-memory.cjs (checks it is current).
//
// Rule (decided after reading check-taught's word recognition, 9 Dec 2026):
//  - Only words that are in Lüğətim count: the `vocabulary` entries of this lesson and of the lessons before it
//    (names filled in, as Lüğətim stores them). A word not yet taught is simply never in the learner's memory at run time.
//  - Entries with a slot ([nömrə], {NE:B}) are left out: their word is not fixed. “a · b” entries count each part.
//  - A word belongs to a task when its whole phrase appears (as whole words, in order) in the task's TARGET text:
//    the expected answer (choice answer, first accepted answer, drag/profile answers, match rows). If the target has no
//    Lüğətim word (e.g. the answer is Azerbaijani: “What does ‘bag’ mean?”), the English the task shows or plays is used
//    instead: the audio line and quoted English of the task text (“…”).
//  - Main and review versions have their own keys: `…:id` (main) and `…:id@review` (the review version, which the daily
//    review and a swapped lesson task show). A mistake lowers only words the shown version asked for. A review key is
//    written even when empty, so the screen never falls back to the main version's words for it.
//  - A two-message task gives each field its own words (its own answer); the shared fallback goes to every field.
// Tokenizer: the same as the screen and fresh-words (whitespace tokens, punctuation stripped from both ends).
const { vocabularyKey } = require('../../src/utils/vocabularyIdentity.ts');
const { resolveNames } = require('../../src/config/characters.ts');

const norm = s => (s || '').replace(/[’‘]/g, "'").toLowerCase();
const tokens = text => norm(text).split(/\s+/).map(p => p.replace(/^[^a-z']+|[^a-z']+$/g, '').replace(/^'+|'+$/g, '')).filter(Boolean);
const contains = (hay, needle) => {
  if (!needle.length || needle.length > hay.length) return false;
  for (let i = 0; i + needle.length <= hay.length; i++) if (needle.every((t, k) => hay[i + k] === t)) return true;
  return false;
};

/** Lüğətim entries of one lesson: { key (as Lüğətim stores it), parts (token lists to look for) }. */
function entriesOf(lesson) {
  return resolveNames(lesson.vocabulary || []).filter(v => !/[[\]{}]/.test(v.word)).map(v => ({
    key: vocabularyKey(v.word),
    parts: v.word.split(' · ').map(tokens).filter(p => p.length),
  })).filter(e => e.parts.length);
}

const quotes = text => [...(text || '').matchAll(/“([^”]+)”/g)].map(m => m[1]);
/** The English the task shows or plays (used only when the target has no Lüğətim word). */
const shown = t => [t.audio, ...quotes(t.prompt), t.type === 'voice' ? t.sample : undefined].filter(Boolean);
/** The expected answer texts of a task, per field id (one-field tasks: their own id). */
function targets(t) {
  if (t.type === 'two') return Object.fromEntries(t.fields.map(f => [f.id, [f.rule.answers[0]]]));
  // V2 L1 “Kimə?”: the answer is a person; what the task tests is that person's line (“I'm not great.”).
  // L1 “Tap” (Faza 2) the same way: the target's line.
  const one = t.type === 'choice' ? (t.give ? t.give.people.filter(p => p.label === t.answer).map(p => p.line) : t.tap ? t.tap.targets.filter(m => m.label === t.answer).map(m => m.line) : [t.answer])
    : t.type === 'write' || t.type === 'voice' ? [t.rule.answers[0]]
    : t.type === 'drag' ? Object.values(t.answers || {})
    : t.type === 'profile' ? t.rows.map(r => r.answer)
    : t.type === 'match' ? t.rows.map(r => r.en)
    : [];
  return { [t.id]: one };
}

const find = (texts, entries) => {
  const out = new Set();
  for (const text of texts) {
    const hay = tokens(text);
    for (const e of entries) if (e.parts.some(p => contains(hay, p))) out.add(e.key);
  }
  return out;
};

/**
 * @param {object[]} designLessons  src/data/designLessons.ts (in course order)
 * @param {object} L                src/utils/designLesson.ts
 * @returns {Record<string, string[]>} `${lessonId}:${task or field id}` → Lüğətim keys (sorted); empty ones left out
 */
function buildTaskWords(designLessons, L) {
  const out = {};
  const known = [];
  for (const raw of designLessons) {
    known.push(...entriesOf(raw));
    const lesson = L.resolveLesson(raw);
    const tasks = [...lesson.cards, ...(lesson.pool || [])].filter(L.isTask);
    for (const card of tasks) {
      const review = card.review ? L.reviewTask(lesson, card.id) : undefined;
      for (const [t, tag] of [[card, ''], ...(review ? [[review, '@review']] : [])]) {
        const fallback = find(shown(t), known);
        for (const [id, texts] of Object.entries(targets(t))) {
          const found = find(texts.filter(Boolean), known);
          const words = [...(found.size ? found : fallback)].sort();
          if (words.length || tag) out[`${lesson.id}:${id}${tag}`] = words;
        }
      }
    }
  }
  return out;
}

/** The generated file's text (stable order, so the check can compare it byte for byte). */
function renderTaskWords(map) {
  const lines = Object.keys(map).sort().map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(map[k])},`);
  return [
    '// GENERATED by scripts/build-task-words.cjs — do not edit by hand (docs/AGILLI_OYRENIM.md §2, söz yaddaşı).',
    '// `${lessonId}:${task or field id}` (main version) or `…@review` (review version) → the Lüğətim words (vocabularyKey) it asks for.',
    '// After a lesson changes: node scripts/build-task-words.cjs (check-word-memory fails until it is run).',
    'export const TASK_WORDS: Record<string, readonly string[]> = {',
    ...lines,
    '};',
    '',
  ].join('\n');
}

module.exports = { buildTaskWords, renderTaskWords, tokens };
