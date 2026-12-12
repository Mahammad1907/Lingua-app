// Yeni söz vurğusu (Bölmə 5+, 8 Dec 2026; docs/BIRTALK.md §2, src/data/freshWords.ts).
// A word whose vocabulary entry has a TASK as teachCard is taught by highlighting inside that task. check-taught counts it
// as taught only if this file finds no problem. Never weaken it — fix the lesson instead (rule 10).

/** The English text of a task that the screen shows with tappable/highlighted words (DesignLesson → TapText):
 *  the quoted line of the task text (“X deyir: “…””), a speaking task's partner line, chat lines, a gap task's dialog,
 *  and the answer options of a plain choice list. Hidden listening audio, tiles, gaps, forms and tables are not here. */
function visibleTexts(t) {
  const out = [];
  const lines = (t.prompt || '').split('\n');
  const at = lines.findIndex(l => /“[^”]+”/.test(l) && /(deyir|yazır|soruşur|edir)\s*:/.test(l));
  // The quote is shown only where DesignLesson shows it tappable: not in a listening task (its bubble has no tap — it would
  // give the answer away), not in a speaking task (the partner's audio line takes its place), not in a write task with
  // its own chat (the chat takes its place).
  const listening = t.audio && t.type !== 'voice';
  const voiceLine = t.type === 'voice' && t.audio && !t.repeat;
  if (at >= 0 && !listening && !voiceLine && !(t.type === 'write' && t.chat)) out.push(lines[at].match(/“([^”]+)”/)[1]);
  if (voiceLine) out.push(t.audio);
  if (t.type === 'write' && t.chat) t.chat.lines.forEach(l => out.push(l.text));
  if (t.type === 'two' && t.thread) t.thread.lines.forEach(l => out.push(l.text));
  if (t.type === 'choice' && t.gap && t.dialog) t.dialog.forEach(l => out.push(l.text));
  // A list with scene spots or a map shows numbers, not the options' text: no highlight there.
  if (t.type === 'choice' && !t.gap && !t.spots && !t.map && !t.drawn) out.push(...t.options);
  return out;
}

const norm = s => (s || '').replace(/[’‘]/g, "'").toLowerCase();
// Same tokenizer as the screen (TaskScreens freshBare): whitespace tokens, every non-letter stripped from both ends.
const tokens = text => norm(text).split(/\s+/).map(p => p.replace(/^[^a-z']+|[^a-z']+$/g, '').replace(/^'+|'+$/g, '')).filter(Boolean);
const has = (text, word) => tokens(text).includes(word);

/**
 * Problems of one task's highlighted words.
 * @param {object} o
 * @param {object} o.task       the task card
 * @param {object[]} o.entries  its vocabulary entries (teachCard === task.id)
 * @param {Set<string>} o.known words already taught before this task (earlier lessons + earlier cards of this lesson)
 * @param {string[]} o.earlier  every text of the lesson's earlier cards (intro excluded)
 * @param {number} [o.unit]     the lesson's unit (Bölmə)
 * @param {string} o.where      label for messages
 */
function freshProblems({ task, entries, known, earlier, unit, where }) {
  const out = [];
  if (!entries.length) return out;
  if (!(unit >= 5)) out.push(`${where}: vurğu yalnız Bölmə 5-dən başlayır (Bölmə ${unit} kartla öyrədir)`);
  const shown = visibleTexts(task);
  for (const v of entries) {
    const w = norm(v.word).trim();
    const tag = `${where} “${v.word}”`;
    if (!/^[a-z]+(?:'[a-z]+)?$/.test(w)) { out.push(`${tag}: vurğulanan söz tək söz olmalıdır (ifadə üçün Yeni söz kartı)`); continue; }
    if (!(v.translation || '').trim()) out.push(`${tag}: mənası (translation) yazılmayıb`);
    if (!(v.reading || '').trim()) out.push(`${tag}: oxunuşu (reading, Azərbaycan hərfləri ilə) yazılmayıb`);
    if (known.has(w)) out.push(`${tag}: yeni deyil — əvvəl öyrədilib`);
    if (!shown.some(x => has(x, w))) out.push(`${tag}: tapşırığın görünən ingiliscə mətnində yoxdur (balon, çat, danışıq sətri, dialoq, variant)`);
    const before = earlier.find(x => has(x, w));
    if (before !== undefined) out.push(`${tag}: ilk görünüş deyil — əvvəlki kartda var: “${before}”`);
    if (!has(v.example, w)) out.push(`${tag}: nümunə (example) bu sözü göstərmir`);
    if (!(v.exampleAz || '').trim()) out.push(`${tag}: nümunənin tərcüməsi (exampleAz) yazılmayıb`);
  }
  return out;
}

module.exports = { visibleTexts, freshProblems };
