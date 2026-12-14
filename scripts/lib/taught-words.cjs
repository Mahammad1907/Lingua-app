// Shared taught-word logic for check-taught.cjs and check-live-screens.cjs (never copy-pasted, never weakened).
const FREE = new Set(['…', 'sonda', 'ex', 'cuse']);
const PARTS = { "'m": ['am'], "'s": ['is'], "'re": ['are'], "n't": ['not'] };
const COMMON_CAPS = new Set([
  'Hello', 'Hi', 'Bye', 'Goodbye', 'Nice', 'What', 'How', 'And', 'Yes', 'No', 'You', 'See',
  'Good', 'Thanks', 'Thank', 'Excuse', 'Sorry', 'Fine', 'Where', 'This', 'My', 'Are', 'Is',
  'Not', 'Me', 'Please', 'Welcome',
]);

function words(text) {
  const out = [];
  for (const w of (text || '').replace(/\b[a-z]+-[A-Z]{2,}\b/g, ' ').replace(/[’‘]/g, "'").toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []) {
    if (w.length > 14) continue; // deliberately run-together “fast speech” lines, not vocabulary
    out.push(w);
    for (const [end, extra] of Object.entries(PARTS)) {
      if (w.endsWith(end)) out.push(w.slice(0, -end.length).replace(/^do$/, 'do'), ...extra);
    }
  }
  return out;
}

function teaches(card) {
  if (card.type === 'word') return [card.word, card.example, ...(card.structure || [])];
  if (card.type === 'explain') {
    return card.sections.flatMap(x => [
      ...(x.pairs || []).map(p => p.en),
      ...(x.short ? [x.short.full, x.short.short] : []),
      ...(x.build ? [x.build.parts[0], ...x.build.examples.map(e => e.en)] : []),
    ]);
  }
  if (card.type === 'teach') return [...card.phrases.map(p => p.en), ...(card.structure || []), card.example?.en];
  return [];
}

function collectLessonNames(lesson, names) {
  for (const m of JSON.stringify(lesson).matchAll(/\b([A-Z][a-z]{2,})\b/g)) {
    if (!COMMON_CAPS.has(m[1])) names.add(m[1].toLowerCase());
  }
}

function untaughtWords(text, here, names) {
  return [...new Set(words(text).filter(w => !here.has(w) && !names.has(w) && !FREE.has(w)))];
}

/** Walks designLessons in exact check-taught order and returns the sets of taught words & proper names
 *  available at every main task card (`atCard`) and at the end of every lesson (`atLessonEnd`, for review & pool). */
function buildTaughtIndex(designLessons, L) {
  const names = new Set();
  const known = new Set();
  const atCard = new Map();
  const atLessonEnd = new Map();

  for (const raw of designLessons) {
    const lesson = L.resolveLesson(raw);
    collectLessonNames(lesson, names);
    const here = new Set(known);
    for (const card of lesson.cards) {
      teaches(card).forEach(text => words(text).forEach(w => here.add(w)));
      if (!L.isTask(card)) continue;
      const entries = (lesson.vocabulary || []).filter(v => v.teachCard === card.id);
      entries.forEach(v => words(v.word).forEach(w => here.add(w)));
      atCard.set(`${lesson.id}:${card.id}`, { here: new Set(here), names: new Set(names) });
    }
    atLessonEnd.set(lesson.id, { here: new Set(here), names: new Set(names) });
    here.forEach(w => known.add(w));
  }
  return { atCard, atLessonEnd };
}

module.exports = { FREE, words, teaches, collectLessonNames, untaughtWords, buildTaughtIndex };
