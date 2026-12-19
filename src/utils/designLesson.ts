// Pure lesson logic for the redesigned lesson screens (no React, so it can be tested in Node).
import { isS1 } from '../data/designLessonTypes';
import type { DesignLesson, DesignTask, DragTask, ExplainCard, Explanation, IntroCard, MatchTask, ProfileTask, ReviewOf, TeachCard, TwoTask, Variant, WordCard } from '../data/designLessonTypes';
import { isW1Screen } from '../data/designLessonTypes';
import { CHARACTERS, nameVariants, plainName, resolveNames } from '../config/characters';
import { assessPacketAnswer, knownNames, normalizePacketAnswer, type PacketVerdict } from './packetAnswer';
import type { ErrorKind } from './errorKinds';

/** Quick review of OLD words between cards (“Addım daşları” screen, 29 Nov 2026): built at run time, not written in data. */
export interface StonePair { key: string; en: string; az: string; decoy: string; right: boolean }
export interface StonesCard { type: 'stones'; id: string; number: number; pairs: StonePair[]; goal: string }
export type FlowCard = IntroCard | TeachCard | WordCard | ExplainCard | DesignTask | StonesCard;

/** Words taught on the “Yeni söz” cards of the given lessons, split where a card holds two (six · seven / altı · yeddi). */
export function taughtWords(lessons: DesignLesson[]): { key: string; en: string; az: string }[] {
  const out: { key: string; en: string; az: string }[] = []; const seen = new Set<string>();
  for (const l of lessons) for (const c of l.cards) {
    if (c.type !== 'word') continue;
    const en = c.word.split(/\s*·\s*/), az = c.az.split(/\s*·\s*/);
    const parts = en.length === az.length ? en.map((e, i) => [e, az[i]]) : [[c.word, c.az]];
    parts.forEach(([e, a], i) => {
      const word = e.trim(), mean = a.trim();
      if (!word || !mean || /[{}\[\]…·]/.test(word + mean) || /^([A-Z],\s*)+[A-Z]$/.test(word) || word.length > 22 || mean.length > 28 || seen.has(word.toLowerCase())) return;
      seen.add(word.toLowerCase()); out.push({ key: `${l.id}::${c.id}::${i}`, en: word, az: mean });
    });
  }
  return out;
}

/** Smart order for the stones: due words first (most overdue first), then words never reviewed, then the ones due
 *  soonest. `words` = each word's next due time; `skip` = keys already used on another stones screen. */
export function smartOrder(pool: { key: string; en: string; az: string }[], words: Record<string, { due: number }>, now: number, skip = new Set<string>(), rnd = Math.random) {
  const left = pool.filter(w => !skip.has(w.key));
  const due = left.filter(w => words[w.key] && words[w.key].due <= now).sort((a, b) => words[a.key].due - words[b.key].due);
  const fresh = left.filter(w => !words[w.key]).sort(() => rnd() - .5);
  const later = left.filter(w => words[w.key] && words[w.key].due > now).sort((a, b) => words[a.key].due - words[b.key].due);
  return { ordered: [...due, ...fresh, ...later], due: due.length };
}

/** Up to `n` rows from an already ordered list; each with a decoy from the whole pool. */
export function pickStones(pool: { key: string; en: string; az: string }[], ordered: { key: string; en: string; az: string }[], n = 6, rnd = Math.random): StonePair[] {
  if (pool.length < 4) return [];
  const shuffled = [...pool].sort(() => rnd() - .5);
  const rows = ordered.slice(0, Math.min(n, ordered.length, pool.length - 1));
  const answers = new Set(rows.map(w => w.key)); const usedDecoys = new Set<string>();
  // A decoy never looks like a second right answer: no shared meaning, neither word inside the other, not the same
  // first word (Thanks! / Thank you!). Each decoy once, and not a right answer of another row when possible.
  const bare = (x: string) => x.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
  const head = (x: string) => bare(x).slice(0, 4);
  return rows.map(w => {
    const ok = shuffled.filter(o => o.key !== w.key && o.az !== w.az && !bare(o.en).includes(bare(w.en)) && !bare(w.en).includes(bare(o.en))
      && head(o.en) !== head(w.en) && !usedDecoys.has(o.key));
    const decoy = ok.find(o => !answers.has(o.key)) ?? ok[0];
    if (decoy) usedDecoys.add(decoy.key);
    return { key: w.key, en: w.en, az: w.az, decoy: decoy?.en ?? '', right: rnd() < .5 };
  }).filter(p => p.decoy);
}
/** `partial` (14 Dec 2026, Qiymətləndirmə mərhələ 1, docs/QIYMETLENDIRME_KOMEK.md): the meaning is clear, one small
 *  language slip — the task counts as done, the slip is shown and goes to tomorrow's review. Only `gradeText` with
 *  `{ partial: true }` returns it, and only for a written missing apostrophe or a missing am/is/are (see partialOf). */
export type Verdict = 'correct' | 'partial' | 'wrong' | 'unknown' | 'empty';

export interface Graded {
  status: Verdict;
  /** Short reason shown in the result panel. */
  short?: string;
  /** Five-part explanation (“Mənə başa sal”). Present for confirmed wrong answers only. */
  explain?: Explanation & { yourAnswer: string };
  spellingCorrections?: PacketVerdict['spellingCorrections'];
  /** “Kim nə dedi?”: which sentences got the right meaning. */
  rows?: Record<string, 'correct' | 'wrong'>;
  /** “Söz sürüklə” / “Profil kartı”: a short reason under each wrong slot or row. */
  notes?: Record<string, string>;
  /** Why it is wrong (docs/AGILLI_OYRENIM.md §1): the matched variant's kind. Absent = no known kind. */
  kind?: ErrorKind;
  /** `partial`: the slip (`mine`), the right form (`right`) and the one-line rule. */
  fix?: { mine: string; right: string; rule: string };
}
/** The kind of the variant that explained a mistake, as a spread (no `kind: undefined` key). */
const kindOf = (v: Variant | undefined) => (v?.kind ? { kind: v.kind } : {});

export interface TwoGraded { fields: Record<string, Graded>; status: Verdict; short?: string; explain?: Graded['explain']; emptyNotice?: string }

export function resolveLesson(lesson: DesignLesson): DesignLesson { return resolveNames(lesson); }

export const TASK_TYPES = new Set(['choice', 'write', 'two', 'voice', 'match', 'drag', 'profile']);

export function isTask(card: FlowCard | undefined): card is DesignTask {
  return Boolean(card && TASK_TYPES.has(card.type));
}

export function lessonFlow(lesson: DesignLesson): FlowCard[] {
  return lesson.cards.map(card => {
    if (!isTask(card as FlowCard)) return card as FlowCard;
    const { review: _review, ...task } = card as DesignTask & { review?: unknown };
    return task as DesignTask;
  });
}

/** Retry version of a task: same id, type and modality; new situation from the review bank. */
export function reviewTask(lesson: DesignLesson, id: string): DesignTask | undefined {
  const card = [...lesson.cards, ...(lesson.pool ?? [])].find(c => c.id === id) as (DesignTask & { review?: ReviewOf<DesignTask> }) | undefined;
  if (!card || !isTask(card)) return undefined;
  return card.review ? { ...card, ...card.review, id: card.id, number: card.number, type: card.type } as DesignTask : card;
}

/** Task ids the progress store tracks. Written/choice answers are required; voice can be skipped. */
/** Cards of a lesson part as DesignLesson shows them (the intro card is never shown) — for the plan's part time. */
export const partCards = (lesson: DesignLesson) => lessonFlow(lesson).filter(c => c.type !== 'intro').length;

export function lessonTaskIds(lesson: DesignLesson) {
  const flow = lessonFlow(lesson).filter(isTask);
  // A V2 override carries the old card's place (`progress`, T4 B); otherwise voice is optional, the rest required.
  const isOptional = (t: DesignTask) => (t.progress ?? (t.type === 'voice' ? 'optional' : 'required')) === 'optional';
  const required = flow.flatMap(t => isOptional(t) ? [] : t.type === 'two' ? t.fields.map(f => f.id) : [t.id]);
  const optional = flow.filter(isOptional).map(t => t.id);
  return { required, optional };
}

const fulfils = (value: string, goal: NonNullable<Parameters<typeof assessPacketAnswer>[1]['goals']>[number], voice = false) =>
  assessPacketAnswer(value, { answers: [], goals: [goal] }, voice).status === 'correct';

function pickVariant(variants: Variant[], value: string, voice: boolean, field?: string): Variant | undefined {
  const words = normalizePacketAnswer(value);
  return variants.find(v => {
    if (v.field && v.field !== field) return false;
    if (v.written && voice) return false;
    const m = v.match;
    if ('other' in m) return true;
    if ('words' in m) return m.words.some(w => normalizePacketAnswer(w) === words);
    if ('goal' in m) return fulfils(value, m.goal, voice);
    if ('option' in m) return m.option === value;
    // Curly apostrophes (phone keyboards) are straightened, as the rule check does (8 Dec 2026).
    if ('pattern' in m) return new RegExp(m.pattern, 'iu').test(value.trim().replace(/[’‘]/g, "'"));
    return false;
  });
}

/** Typical slips that are wrong in ANY task (15 Nov 2026): when the task has no specific variant for them,
 *  the explanation names the slip itself instead of a general “other” text. Only taught English is quoted. */
const COMMON_SLIPS: Variant[] = [
  { kind: 'be', match: { pattern: String.raw`\bwhat'?s\s+is\b` }, short: 'What’s = What is — is ikinci dəfə yazılmır.',
    explain: { answers: "What's your name?", reason: 'What’s artıq “What is” deməkdir; sonra yenə is yazanda söz iki dəfə olur.', rule: 'What’s your name? — düzdür; What’s is your name? — olmur.', example: "What's your name?" } },
  { kind: 'question', match: { pattern: String.raw`^\s*it'?s\s+that'?s?\s+right\b|^\s*its\s+thats?\s+right\b` }, short: 'Soruşanda Is ilə başla: Is that right?',
    explain: { answers: 'Is that right?', reason: 'Düz olduğunu soruşursan — sual Is ilə başlayır, It’s ilə yox.', rule: 'Is that right? — sualdır; It’s [ad] — cavabdır.', example: "Oh five five… Is that right?" } },
];
const commonSlip = (value: string) => COMMON_SLIPS.find(v => 'pattern' in v.match && new RegExp(v.match.pattern, 'iu').test(value.trim().replace(/[’‘]/g, "'")));
/** A common slip names the slip, but the right answer always comes from THIS task (27 Nov 2026: a name question
 *  showed “What's your phone number?” as the answer). The slip's own answer is used only when the task has none. */
const slipExplain = (slip: Variant, own: Variant | undefined, value: string, purpose?: string): Graded['explain'] => {
  const mine = explainOf(own, value, purpose);
  return mine ? { ...mine, reason: slip.explain.reason, rule: slip.explain.rule } : explainOf(slip, value);
};

const explainOf = (variant: Variant | undefined, yourAnswer: string, purpose?: string): Graded['explain'] =>
  variant ? { ...variant.explain, reason: variant.explain.reason.replace('{purpose}', purpose ?? ''), yourAnswer } : undefined;

/** Learner's own data (e-mail) written almost right: show THEIR address corrected and name the exact slip,
 *  never someone else's model address (15 Nov 2026). Returns undefined when no safe single fix exists. */
const DOMAINS = /(gmail|mail|yahoo|outlook|hotmail|icloud|box|list|inbox|yandex)(\.|\s+dot\s+)/i;
export function ownDataFix(value: string, rule: { pattern?: string }): { fixed: string; reason: string } | undefined {
  if (!rule.pattern) return undefined;
  const raw = value.trim();
  const ok = (v: string) => new RegExp(rule.pattern!, 'iu').test(v);
  const tries: [string, string][] = [];
  if (/\s+(at|et)\s+/i.test(raw)) tries.push([raw.replace(/\s+(at|et)\s+/i, '@').replace(/\s+dot\s+/gi, '.'), 'Ünvanda “at” sözü yox, @ işarəsi yazılır.']);
  if (/\s+dot\s+/i.test(raw)) tries.push([raw.replace(/\s+dot\s+/gi, '.'), 'Ünvanda “dot” sözü yox, nöqtə (.) yazılır.']);
  if (!raw.includes('@') && DOMAINS.test(raw)) tries.push([raw.replace(DOMAINS, (m) => `@${m}`).replace(/@\s+/, '@').replace(/\s+@/, '@'), '@ işarəsi çatışmır: addan sonra @, sonra poçt xidmətinin adı.']);
  if (raw.includes('@') && /@[a-z0-9-]+\s*com$/i.test(raw)) tries.push([raw.replace(/\s*com$/i, '.com'), 'Sonda nöqtə çatışmır: .com']);
  for (const [fixed, reason] of tries) if (fixed !== raw && ok(fixed)) return { fixed, reason };
  return undefined;
}
const withOwnFix = (graded: Graded, value: string, rule: { pattern?: string }): Graded => {
  const fix = ownDataFix(value, rule);
  if (!fix || graded.status !== 'wrong') return graded;
  return { ...graded, short: fix.reason, explain: { answers: fix.fixed, reason: fix.reason, rule: '', example: '', ...(graded.explain ? { rule: graded.explain.rule, example: graded.explain.example } : {}), yourAnswer: value } as Graded['explain'] };
};

export function gradeChoice(task: Pick<Extract<DesignTask, { type: 'choice' }>, 'answer' | 'variants'>, option: string): Graded {
  if (!option) return { status: 'empty' };
  if (option === task.answer) return { status: 'correct' };
  const variant = task.variants.find(v => 'option' in v.match && v.match.option === option) ?? task.variants.find(v => 'other' in v.match);
  return { status: 'wrong', short: variant?.short ?? variant?.explain.reason, explain: explainOf(variant, option), ...kindOf(variant) };
}

/** Written and spoken answers. `voice` relaxes known speech-recognition spellings only. */
/** Safety net (27 Nov 2026): the “Uyğun cavab” must be a sentence THIS task accepts. A shared typical-mistake
 *  explanation that names another example (“Are you from Georgia?” in a Turkey task) shows the task's own answer. */
function ownAnswer(explain: Graded['explain'], rule: { answers: string[] }, accepts: (x: string) => boolean): Graded['explain'] {
  if (!explain?.answers || !rule.answers.length) return explain;
  const pieces = explain.answers.split(/\s+\/\s+|\s+·\s+|\s+və ya\s+|\n/).map(x => x.trim()).filter(Boolean);
  if (pieces.some(p => /\[|\{/.test(p) || accepts(p))) return explain;
  return { ...explain, answers: rule.answers[0] };
}

// ── Partial (14 Dec 2026) ───────────────────────────────────────────────────────────────────────────────
// Two slips only (user + ChatGPT review): a written missing apostrophe (its → it's, isnt → isn't) and a missing
// am / is / are after a pronoun (“I thirsty”). The repaired answer must be accepted by the task's own rule — the
// grader stays the judge. am/is/are stays wrong wherever it is the thing being practised (beIsTarget): the task's own
// wrong-answer variants teach it (`kind: 'be'`), the lesson teaches it somewhere (caller's `beTarget`), or the model
// answer's first sentence is built on it (“I'm fine…”, “It's red.”, “You're welcome.”). Capital letters and commas
// are already ignored by the grader.
const APOSTROPHE: Record<string, string> = {
  its: "it's", im: "I'm", dont: "don't", doesnt: "doesn't", isnt: "isn't", arent: "aren't", cant: "can't",
  thats: "that's", whats: "what's", wheres: "where's", hes: "he's", shes: "she's", youre: "you're", theyre: "they're",
  whos: "who's", hows: "how's", ive: "I've", wont: "won't", didnt: "didn't",
};
const NOT_AFTER_BE = new Set(['am', 'is', 'are', 'was', 'were', 'do', 'does', "don't", 'did', 'have', 'has', 'can', 'will', 'would',
  'like', 'live', 'speak', 'want', 'need', 'know', 'think', 'see', 'go', 'love', 'work', 'and', 'too', 'not']);
const BE_OF: Record<string, [string, string]> = {
  i: ["'m", 'I ilə am işlənir.'], he: ["'s", 'he ilə is işlənir.'], she: ["'s", 'she ilə is işlənir.'], it: ["'s", 'it ilə is işlənir.'],
  you: ["'re", 'you ilə are işlənir.'], we: ["'re", 'we ilə are işlənir.'], they: ["'re", 'they ilə are işlənir.'],
};
const word = (w: string, like: string) => like[0] === like[0].toUpperCase() && like[0] !== like[0].toLowerCase() ? w[0].toUpperCase() + w.slice(1) : w;
/** True when some task of the lesson (or its review / pool) has a `kind: 'be'` wrong-answer variant — then the lesson
 *  practises am/is/are and a missing one is never partial there. */
export function lessonTeachesBe(lesson: Pick<DesignLesson, 'cards' | 'pool'>): boolean {
  return [...lesson.cards, ...(lesson.pool ?? [])].some(c => 'variants' in c && ([c, ...('review' in c && c.review ? [c.review] : [])] as { variants?: { kind?: string }[] }[]).some(t => t.variants?.some(v => v.kind === 'be')));
}
const BE_HEAD = /^\s*(?:i|he|she|it|you|we|they)(?:'m|'s|'re|\s+(?:am|is|are)\b)/i;
function beIsTarget(task: Extract<DesignTask, { type: 'write' | 'voice' }>, lessonTeachesBe: boolean): boolean {
  if (lessonTeachesBe || task.variants.some(v => v.kind === 'be')) return true;
  return task.rule.answers.some(a => BE_HEAD.test(a.split(/[.!?]\s/)[0]) || BE_HEAD.test(a));
}
function partialOf(task: Extract<DesignTask, { type: 'write' | 'voice' }>, value: string, voice: boolean, lessonTeachesBe: boolean): Graded | undefined {
  // spellingCorrections on a partial: every fix the sentence needs (all apostrophes and forgiven typos), so the W1 bubble ▶
  // reads it fully right; the panel still shows the first slip only (`fix`).
  const accepts = (x: string) => { const v = assessPacketAnswer(x, task.rule, voice); return v.status === 'correct' ? v.spellingCorrections ?? [] : undefined; };
  if (!voice) {
    let fix: Graded['fix']; const all: { before: string; after: string }[] = [];
    const fixed = value.replace(/\b([A-Za-z]+)\b/g, (w) => {
      const right = APOSTROPHE[w.toLowerCase()];
      if (!right) return w;
      const out = w.toLowerCase() === 'im' || w.toLowerCase() === 'ive' ? right : word(right, w);
      fix ??= { mine: w, right: out, rule: `Qısa formada apostrof yazılır: ${out}.` };
      all.push({ before: w, after: out });
      return out;
    });
    const typos = fix && fixed !== value ? accepts(fixed) : undefined;
    if (fix && typos) return { status: 'partial', fix, kind: 'apostrophe', spellingCorrections: [...all, ...typos] };
  }
  if (beIsTarget(task, lessonTeachesBe)) return undefined;
  const m = /\b(I|he|she|it|you|we|they)\s+([A-Za-z']+)/i.exec(value);
  if (!m || NOT_AFTER_BE.has(m[2].toLowerCase()) || /^(?:am|is|are|'m|'s|'re)$/i.test(m[2])) return undefined;
  const [suffix, rule] = BE_OF[m[1].toLowerCase()];
  const right = `${m[1]}${suffix} ${m[2]}`;
  const fixed = value.slice(0, m.index) + right + value.slice(m.index + m[0].length);
  const typos = accepts(fixed);
  return typos ? { status: 'partial', fix: { mine: m[0], right, rule }, kind: 'be', spellingCorrections: [{ before: m[0], after: right }, ...typos] } : undefined;
}

// ── Addressing the partner by name (owner, 19 Dec 2026: “Hi, Lamir! I'm fine, thanks.” to Lamir is right) ──────────────
// A person's name in an address position — right after the greeting (“Hi, Lamir!”, “Hello Nora,”), at the start
// (“Lamir, I'm fine.”) or after a comma before the end of a sentence (“…, thanks, Lamir.”) — is set aside and the rest is
// graded as usual. Only the task's own partner (chat.partner, speaker, replyBy) is right; another known name is a
// mistake of the situation. The name never makes an answer right on its own: the rest must be right.
const PARTNER_ROLE = { G: 'girl', B: 'boy', F: 'friend' } as const;
const NAME = String.raw`([\p{L}][\p{L}\p{M}'’-]*)`;
const ADDRESS_LEAD = new RegExp(String.raw`^(\s*(?:hello|hi|hey|good\s+(?:morning|afternoon|evening)))\s*,?\s*${NAME}\s*([!,.]?)\s*`, 'iu');
const ADDRESS_START = new RegExp(String.raw`^\s*${NAME}\s*[,!]\s+(?=\S)`, 'u');
const ADDRESS_COMMA = new RegExp(String.raw`\s*,\s*${NAME}\s*(?=[,.!?]|$)`, 'gu');
/** Plain forms of the name(s) the learner may call the partner of this task; empty when the task names no one. */
export function partnerNames(task: Pick<VoiceLike, 'speaker' | 'replyBy'> & { chat?: { partner?: string }; heard?: { name?: string }; situation?: { who?: string } }): Set<string> {
  const out = new Set<string>();
  if (task.chat?.partner) for (const n of nameVariants(resolveNames(task.chat.partner))) out.add(n);
  // A named stranger (Nora on a heard card, a situation's speaker) is a partner only when the name is a known one:
  // “Kafe işçisi” is a role, never an address.
  const known = knownNames();
  for (const who of [task.heard?.name, task.situation?.who]) if (who) {
    const name = resolveNames(who);
    if (known.has(plainName(name))) for (const n of nameVariants(name)) out.add(n);
  }
  for (const who of [task.speaker, task.replyBy]) if (who && who in PARTNER_ROLE) {
    const c = CHARACTERS[PARTNER_ROLE[who as keyof typeof PARTNER_ROLE]];
    for (const n of nameVariants(c.az || c.temp || c.en)) out.add(n);
  }
  return out;
}
/** The answer with the names in address positions taken out (`names`: their plain forms), or undefined when it has none. */
export function withoutAddress(value: string): { text: string; names: string[] } | undefined {
  const known = knownNames();
  const isName = (w: string) => known.has(plainName(w));
  const names: string[] = [];
  let text = value.replace(ADDRESS_LEAD, (all, greet: string, name: string, mark: string) => {
    if (!isName(name)) return all;
    names.push(plainName(name));
    const rest = value.slice(all.length);
    return rest ? `${greet.trim()}${mark === '.' || mark === '!' ? mark : ','} ` : `${greet.trim()}${mark || '!'}`;
  });
  if (!names.length) text = text.replace(ADDRESS_START, (all, name: string) => (isName(name) ? (names.push(plainName(name)), '') : all));
  text = text.replace(ADDRESS_COMMA, (all, name: string) => (isName(name) ? (names.push(plainName(name)), '') : all));
  return names.length ? { text: text.trim(), names } : undefined;
}

/** `partial: true` — this screen can show the 🟠 “Fikrin aydındır!” result (single write/voice tasks of a lesson or
 *  review, never an exam or a two-field form). Without it the grader behaves exactly as before. The partner's name in
 *  an address position is set aside first (withoutAddress); an answer right as written stays right. */
export function gradeText(task: Extract<DesignTask, { type: 'write' | 'voice' }>, value: string, voice = false, opts: { partial?: boolean; beTarget?: boolean } = {}): Graded {
  const asWritten = gradeTextAs(task, value, voice, opts);
  const partners = asWritten.status === 'correct' || asWritten.status === 'empty' ? undefined : partnerNames(task);
  // A partial or wrong answer can turn correct once the name is set aside (“Hi, Lamir! I'm fine.”): that is intended.
  const bare = partners?.size ? withoutAddress(value) : undefined;
  if (!partners || !bare || !bare.text) return asWritten;
  const graded = gradeTextAs(task, bare.text, voice, opts);
  const mine = (g: Graded): Graded => (g.explain ? { ...g, explain: { ...g.explain, yourAnswer: value } } : g);
  const wrongName = bare.names.find(n => !partners.has(n));
  if (!wrongName) return mine(graded);
  if (graded.status !== 'correct' && graded.status !== 'partial') return mine(graded);
  // The rest is right, the name is someone else's: a mistake of the situation.
  const partner = resolveNames(task.chat?.partner ?? '') || [task.speaker, task.replyBy].map(w => (w && w in PARTNER_ROLE ? CHARACTERS[PARTNER_ROLE[w as keyof typeof PARTNER_ROLE]].az : '')).find(Boolean) || '';
  const reason = `Ad səhvdir: bu söhbət ${partner} ilə gedir.`;
  return { status: 'wrong', short: reason, kind: 'situation', explain: { answers: task.rule.answers[0] ?? '', reason, rule: '', example: '', yourAnswer: value } as Graded['explain'] };
}

function gradeTextAs(task: Extract<DesignTask, { type: 'write' | 'voice' }>, value: string, voice: boolean, opts: { partial?: boolean; beTarget?: boolean }): Graded {
  if (!value.trim()) return { status: 'empty' };
  // W1.qaralama: the draft sent unchanged is never right or partial — it is the draft's own mistake.
  if (task.type === 'write' && task.draft && normalizePacketAnswer(value) === normalizePacketAnswer(task.draft.text)) {
    const variant = pickVariant(task.variants, value, voice);
    return { status: 'wrong', short: variant?.short ?? variant?.explain.reason, explain: explainOf(variant, value), kind: task.draft.kind };
  }
  const verdict = assessPacketAnswer(value, task.rule, voice);
  if (verdict.status === 'correct') {
    // A missing apostrophe the grader already forgave (isnt → isn't) is the written partial slip.
    const apostrophe = !voice && opts.partial && verdict.spellingCorrections?.find(c => c.before.toLowerCase().replace(/['’]/g, '') === c.after.toLowerCase().replace(/['’]/g, '') && c.before !== c.after);
    if (apostrophe) return { status: 'partial', fix: { mine: apostrophe.before, right: apostrophe.after, rule: `Qısa formada apostrof yazılır: ${apostrophe.after}.` }, kind: 'apostrophe', spellingCorrections: verdict.spellingCorrections };
    return { status: 'correct', spellingCorrections: verdict.spellingCorrections };
  }
  if (opts.partial && verdict.status !== 'unknown') { const p = partialOf(task, value, voice, !!opts.beTarget); if (p) return p; }
  const variant = pickVariant(task.variants, value, voice);
  // Speech the grader cannot judge stays “Yoxlanmadı” — unless it is one of the task's known typical mistakes
  // (e.g. “I have 25 years”), which is a real language error with its own explanation (14 Nov 2026).
  if (verdict.status === 'unknown' && !(variant && !('other' in variant.match))) return { status: 'unknown' };
  const slip = (!variant || 'other' in variant.match) ? commonSlip(value) : undefined;
  const used = slip ?? variant;
  const explain = ownAnswer(slip ? slipExplain(slip, variant, value) : explainOf(variant, value), task.rule, p => assessPacketAnswer(p, task.rule, false).status === 'correct');
  return withOwnFix({ status: 'wrong', short: used?.short ?? used?.explain.reason, explain, ...kindOf(used) }, value, task.rule);
}

/** Tiles in the order the learner tapped them, as one sentence (“My name is Leyla .” → “My name is Leyla.”). */
export function joinTiles(tiles: string[]) {
  return tiles.join(' ').replace(/\s+([.,!?])/g, '$1').trim();
}

export function gradeMatch(task: MatchTask, pairs: Record<string, string>): Graded {
  if (task.rows.some(r => !pairs[r.en])) return { status: 'empty' };
  const rows = Object.fromEntries(task.rows.map(r => [r.en, pairs[r.en] === r.az ? 'correct' as const : 'wrong' as const]));
  if (Object.values(rows).every(v => v === 'correct')) return { status: 'correct', rows };
  const wrong = task.rows.find(r => rows[r.en] === 'wrong')!;
  const variant = task.variants.find(v => 'option' in v.match && v.match.option === wrong.en) ?? task.variants.find(v => 'other' in v.match);
  const yourAnswer = task.rows.filter(r => rows[r.en] === 'wrong').map(r => `${r.en} — ${pairs[r.en]}`).join('; ');
  return { status: 'wrong', rows, short: variant?.short ?? variant?.explain.reason, explain: explainOf(variant, yourAnswer), ...kindOf(variant) };
}

/** “Ailə ağacı”: the same as a choice. */

/** Wrong slots/rows: the first one's variant (its `field`, then the chosen value, then `other`) explains the card. */
function gradeSlots(variants: Variant[], slots: { id: string; label: string; value: string; ok: boolean }[]): Graded {
  const rows = Object.fromEntries(slots.map(x => [x.id, x.ok ? 'correct' as const : 'wrong' as const]));
  const wrong = slots.filter(x => !x.ok);
  if (!wrong.length) return { status: 'correct', rows };
  const pick = (w: typeof slots[number]) => {
    const fits = (v: Variant) => !v.field || v.field === w.id;
    return variants.find(v => fits(v) && 'option' in v.match && normalizePacketAnswer(v.match.option) === normalizePacketAnswer(w.value))
      ?? variants.find(v => fits(v) && 'other' in v.match);
  };
  const notes = Object.fromEntries(wrong.map(w => { const v = pick(w); return [w.id, v?.short ?? v?.explain.reason ?? '']; }));
  const variant = pick(wrong[0]);
  const yourAnswer = wrong.map(x => `${x.label} — ${x.value}`).join('; ');
  return { status: 'wrong', rows, notes, short: variant?.short ?? variant?.explain.reason, explain: explainOf(variant, yourAnswer), ...kindOf(variant) };
}

/** “Vərəqdə işarələ” (Bölmə 6): `ticked` = the options ticked. Each option is one row: right when ticked exactly if it is
 *  in `sheet.answers`. A wrong tick and a missed option each get their own note (variant `field` = the option). */
export const SHEET_SEP = '|';
export const sheetPicks = (value: string) => value ? value.split(SHEET_SEP).filter(Boolean) : [];
export function gradeSheet(task: Pick<Extract<DesignTask, { type: 'choice' }>, 'options' | 'sheet' | 'variants'>, ticked: string[]): Graded {
  if (!ticked.length || !task.sheet) return { status: 'empty' };
  const need = new Set(task.sheet.answers);
  const graded = gradeSlots(task.variants, task.options.map(o => ({ id: o, label: o, value: ticked.includes(o) ? 'işarələnib' : 'işarələnməyib', ok: ticked.includes(o) === need.has(o) })));
  // “Sənin cavabın”: what was ticked, in option order (not one line per row).
  return graded.explain ? { ...graded, explain: { ...graded.explain, yourAnswer: task.options.filter(o => ticked.includes(o)).join(', ') } } : graded;
}

/** “Söz sürüklə”: placed = person id → chip. Every slot right = correct. */
export function gradeDrag(task: DragTask, placed: Record<string, string>): Graded {
  if (task.people.some(p => !placed[p.id])) return { status: 'empty' };
  return gradeSlots(task.variants, task.people.map((p, i) => ({ id: p.id, label: p.label || `${i + 1}`, value: placed[p.id], ok: placed[p.id] === task.answers[p.id] })));
}

/** “Profil kartı”: values = row id → chip or digits. Number rows compare digits; chip rows compare the chip. */
export function gradeProfile(task: ProfileTask, values: Record<string, string>): Graded {
  if (task.rows.some(r => !(values[r.id] ?? '').trim())) return { status: 'empty' };
  const same = (r: ProfileTask['rows'][number], v: string) => r.number ? v.replace(/\D/g, '') === r.answer.replace(/\D/g, '') : v === r.answer;
  return gradeSlots(task.variants, task.rows.map(r => ({ id: r.id, label: r.label, value: values[r.id], ok: same(r, values[r.id]) })));
}

export function gradeTwo(task: TwoTask, values: Record<string, string>, keep: Record<string, Graded> = {}): TwoGraded {
  const [first, second] = task.fields;
  const fields: Record<string, Graded> = {};
  for (const field of task.fields) {
    if (keep[field.id]?.status === 'correct') { fields[field.id] = keep[field.id]; continue; }
    const value = values[field.id] ?? '';
    if (!value.trim()) { fields[field.id] = { status: 'empty' }; continue; }
    const verdict = assessPacketAnswer(value, field.rule);
    fields[field.id] = verdict.status === 'correct' ? { status: 'correct', spellingCorrections: verdict.spellingCorrections }
      : verdict.status === 'unknown' ? { status: 'unknown' } : { status: 'wrong' };
  }
  const empty = task.fields.find(f => fields[f.id].status === 'empty');
  if (empty) return { fields, status: 'empty', emptyNotice: empty.empty };
  const swapped = fields[first.id].status === 'wrong' && fields[second.id].status === 'wrong'
    && fulfils(values[first.id], 'farewell') && fulfils(values[second.id], 'greet');
  if (swapped) {
    const variant = task.variants.find(v => 'swapped' in v.match);
    const explain = explainOf(variant, `Əvvəldə “${values[first.id]}”; sonda “${values[second.id]}”`);
    // The kind is one mistake: recorded once, on the first field.
    for (const f of task.fields) fields[f.id] = { status: 'wrong', short: variant?.explain.reason, explain, ...(f.id === first.id ? kindOf(variant) : {}) };
    return { fields, status: 'wrong', short: variant?.explain.reason, explain };
  }
  for (const field of task.fields) {
    if (fields[field.id].status !== 'wrong') continue;
    const variant = pickVariant(task.variants.filter(v => !('swapped' in v.match)), values[field.id], false, field.id);
    const short = variant?.short && !(field.id === second.id && fields[first.id].status !== 'correct') ? variant.short : variant?.explain.reason.replace('{purpose}', field.purpose);
    const slip = (!variant || 'other' in variant.match) ? commonSlip(values[field.id]) : undefined;
    const accepts = (p: string) => assessPacketAnswer(p, field.rule, false).status === 'correct';
    fields[field.id] = withOwnFix(slip ? { status: 'wrong', short: slip.short, explain: ownAnswer(slipExplain(slip, variant, values[field.id], field.purpose), field.rule, accepts), ...kindOf(slip) }
      : { status: 'wrong', short, explain: ownAnswer(explainOf(variant, values[field.id], field.purpose), field.rule, accepts), ...kindOf(variant) }, values[field.id], field.rule);
  }
  const statuses = task.fields.map(f => fields[f.id].status);
  const wrong = task.fields.find(f => fields[f.id].status === 'wrong');
  const status: Verdict = statuses.includes('wrong') ? 'wrong' : statuses.includes('unknown') ? 'unknown' : 'correct';
  return { fields, status, short: wrong ? fields[wrong.id].short : undefined, explain: wrong ? fields[wrong.id].explain : undefined };
}

/** `minorFix` (15 Dec 2026, user + ChatGPT): right without help but with one small slip (partial) — its own status, not
 *  “Köməklə”. Help used wins: a partial answer after Kömək is “Köməklə”. */
export type TaskStatus = 'independent' | 'minorFix' | 'assisted' | 'needsPractice' | 'unverified';
export const statusLabels: Record<TaskStatus, string> = { independent: 'Müstəqil', minorFix: 'Kiçik düzəliş', assisted: 'Köməklə', needsPractice: 'Yenidən məşq lazımdır', unverified: 'Yoxlanmadı' };

export interface TaskRecord {
  first?: 'correct' | 'wrong';
  /** Hint, shown sample or text help before the first answer. */
  assisted?: boolean;
  /** Result of the end-of-lesson retry. */
  review?: 'correct' | 'wrong';
  unverified?: boolean;
  /** Listening was not verified (text help, technical problem or skip). */
  listeningUnverified?: boolean;
  technical?: boolean;
  /** `first` is correct, but with one small slip shown as “Fikrin aydındır!” — “Kiçik düzəliş”, review tomorrow. */
  partial?: boolean;
  /** The highest Kömək step opened before the answer (HelpLevel: 0 none … 4 sample). Stored only; nothing reads it yet. */
  help?: HelpLevel;
  /** A speaking task answered in writing (“Yazaraq cavab ver”, Situasiya cavabı): counted as writing, never as speaking. */
  written?: boolean;
}

// ── Mərhələli kömək (15 Dec 2026, Qiymətləndirmə mərhələ 2, approved mockup docs/previews/ekranlar/claude-komek-maket) ──
// One Kömək button opens the steps one by one: 1 meaning hint → 2 first word → 3 fewer options → 4 hear the model and
// repeat. A step a task cannot have is skipped and never drawn in the step strip. Built from existing data only.
/** `place` / `meaning`: V2 R1 “Kimə?” steps 2–3 (R1_plan frames R1_12–R1_13): one note is handed over, then the notes'
 *  meanings show on the board. Both are on the level of narrowing the options. */
export type HelpStep = 'hint' | 'first' | 'options' | 'sample' | 'place' | 'meaning';
export const HELP_LEVEL: Record<HelpStep, 1 | 2 | 3 | 4> = { hint: 1, first: 2, options: 3, sample: 4, place: 3, meaning: 3 };
export type HelpLevel = 0 | 1 | 2 | 3 | 4;
const NOT_FIRST = new Set(['yes', 'no', 'yeah', 'nope', 'ok', 'okay']);
const nameWords = () => new Set(Object.values(CHARACTERS).flatMap(c => [c.az, c.en, (c as { temp?: string }).temp ?? '']).filter(Boolean).map(n => n.toLowerCase()));
const bareWord = (w: string) => w.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '');
/** The “İlk söz” step: the first word of the first accepted answer, or nothing when it would give the answer away —
 *  an answer under three words (“Thanks!”, “Excuse me.”), a yes / no that is the decision itself, or a name, number or
 *  e-mail that is the checked information. `free`: other first words are right too (own data, intent rules, answers
 *  that start differently) — the screen then offers it as one way to begin, never as the only right answer. */
export function firstWordOf(task: Extract<DesignTask, { type: 'write' | 'voice' }>): { word: string; free: boolean } | undefined {
  const answer = task.rule.answers[0];
  if (!answer || /[{}]/.test(answer)) return undefined;
  const words = answer.split(/\s+/).map(bareWord).filter(Boolean);
  if (words.length < 3) return undefined;
  const first = words[0];
  if (NOT_FIRST.has(first.toLowerCase()) || /\d|@/.test(answer.split(/\s+/)[0]) || nameWords().has(first.toLowerCase())) return undefined;
  // A free choice: a first word that is one of the choices would make the choice for the learner.
  if (task.choices?.some(c => c.toLowerCase() === first.toLowerCase())) return undefined;
  const firsts = new Set(task.rule.answers.map(a => bareWord(a.split(/\s+/)[0] ?? '').toLowerCase()));
  return { word: first, free: !task.rule.exact || Boolean(task.rule.goals?.length) || firsts.size > 1 };
}
/** The line under a Kömək model: a free-choice model is one example, not the answer (16 Dec 2026). */
export function sampleNote(task: Extract<DesignTask, { type: 'write' | 'voice' }>): string {
  if (task.type === 'voice' && task.situation) return 'Bunlar nümunədir. Birini de və ya öz cavabını ver.';
  if (task.type === 'write' && !task.choices?.length) return 'Bu, bir nümunədir. Öz cavabını yaza bilərsən.';
  if (!task.choices?.length) return 'Dinlə, sonra özün təkrar et.';
  return `Bu, bir nümunədir. Öz seçimini ${task.type === 'write' ? 'yaza' : 'deyə'} bilərsən.`;
}
/** “Variantları azalt”: a plain list of 3+ options keeps the right one and one other (the first wrong one in data order). */
export function fewerOptions(task: Extract<DesignTask, { type: 'choice' }>): string[] | undefined {
  if (task.gap || task.sheet || task.menu || task.map || task.drawn || task.spots || task.options.length < 3) return undefined;
  // The data may name the options to turn off (V2 R1 chat): the same message goes dark every time, whatever the shuffle.
  if (task.fewerDrop?.length) return task.options.filter(o => !task.fewerDrop!.includes(o));
  const other = task.options.find(o => o !== task.answer);
  return other ? task.options.filter(o => o === task.answer || o === other) : undefined;
}
/** The steps this task can show, in order. `listening`: the answer is what was heard (no first word, no model).
 *  `sampleOnScreen`: Dərs 1–2 already show the model on the screen. */
export function helpSteps(task: DesignTask, o: { listening: boolean; sampleOnScreen: boolean }): HelpStep[] {
  const out: HelpStep[] = [];
  if (task.hint) out.push('hint');
  const free = (task.type === 'write' && !task.tiles && !task.letters && !task.keypad) || (task.type === 'voice' && !task.repeat);
  // V2 W1.sesli: the answer is a reply to the voice message, not what was heard, so the first word and an example give
  // nothing of the listening away (W1_plan frames 09–10).
  const reply = task.type === 'write' && isW1Screen(task.screen);
  if (free && (!o.listening || reply) && firstWordOf(task as Extract<DesignTask, { type: 'write' | 'voice' }>)) out.push('first');
  if (task.type === 'choice' && fewerOptions(task)) out.push('options');
  if (task.type === 'drag' && task.guests) { if (task.helpPlace) out.push('place'); out.push('meaning'); }
  if (task.type === 'voice' && !task.repeat && !o.sampleOnScreen && (task.sample ?? task.rule.answers[0])) out.push('sample');
  if (reply && task.rule.answers[0]) out.push('sample');
  return out;
}

// ---------- Situasiya cavabı (pilot u6d4_c08, 17 Dec 2026) ----------
const situRe = (p: string) => new RegExp(p, 'iu');
const situText = (v: string) => v.replace(/[’‘]/g, "'");
type VoiceLike = Extract<DesignTask, { type: 'write' | 'voice' }>;
/** Which parts of the goal the answer has (“✓ Təklifə cavab verdin.” / “○ İndi səbəbini də de.”). */
/** The goal's parts: a Situasiya's (speaking) or a written task's own `parts` (W1). */
export const goalParts = (task: VoiceLike) => (task.type === 'voice' ? task.situation?.parts : task.parts) ?? [];
export function situationParts(task: VoiceLike, value: string): { done: boolean; text: string }[] {
  return goalParts(task).map(p => situRe(p.pattern).test(situText(value)) ? { done: true, text: p.done } : { done: false, text: p.todo });
}
/** The partner's reaction to a right answer: the first matching `replies`, else `reply` (none at all → no reaction). */
export function situationReply(task: VoiceLike, value: string): string | undefined {
  if (task.type !== 'voice') return undefined;
  return task.situation?.replies?.find(r => situRe(r.when).test(situText(value)))?.text ?? task.reply;
}
/** The example to hear again after a right answer: the Kömək example of the same choice (the one with the same reaction). */
export function situationModel(task: VoiceLike, value: string): string | undefined {
  if (task.type !== 'voice' || !task.situation) return undefined;
  const react = situationReply(task, value);
  return task.situation.samples.find(x => situationReply(task, x) === react) ?? task.situation.samples[0];
}
/** “Bir hissə qaldı!”: an answer with only some parts of the goal. The learner then says only the missing part, and the
 *  earlier parts and the new one are graded together, in either order (“Yes, please.” + “I'm hungry.”). Returns the
 *  joined answer when it is better than the new answer alone (right, partial or a specific mistake), else undefined. */
export function joinSituation(task: VoiceLike, before: string[], now: string, voice: boolean, opts: { partial?: boolean; beTarget?: boolean } = {}): { text: string; graded: Graded } | undefined {
  if (!goalParts(task).length || !before.length) return undefined;
  const tries = [[...before, now], [now, ...before]].map(xs => xs.map(x => x.trim().replace(/([^.!?])$/, '$1.')).join(' '));
  let best: { text: string; graded: Graded } | undefined;
  for (const text of tries) {
    const graded = gradeText(task, text, voice, opts);
    if (graded.status === 'correct' || graded.status === 'partial') return { text, graded };
    if (!best && graded.status === 'wrong' && graded.kind !== 'missing') best = { text, graded };
  }
  return best;
}
/** Some parts of the goal are there and others are not — a part said or written wrongly (“I fine”) is not “done”, so a
 *  grammar mistake stays a mistake (owner, 16 Dec 2026: incomplete ≠ grammar error). */
export const partsMissing = (task: VoiceLike, value: string) => goalParts(task).length > 1 && (() => {
  const p = situationParts(task, value);
  const wrongly = goalParts(task).some((x, i) => !p[i].done && x.tried && situRe(x.tried).test(situText(value)));
  return p.some(x => x.done) && p.some(x => !x.done) && !wrongly;
})();
/** An incomplete answer, graded wrong only because a part is missing — shown as “Bir hissə qaldı!”, never as a
 *  language mistake, a partial slip or “Yoxlanmadı”. Spoken (Situasiya pilot u6d4_c08): the checker's own “missing” verdict. V2 S1 (owner, 17 Dec 2026:
 *  partial keeps the part said, asks for the rest) and written W1: the goal's parts, as above. */
export const isMissingPart = (task: VoiceLike, g: Graded, value?: string) => task.type === 'voice'
  ? Boolean(task.situation) && g.status === 'wrong' && (g.kind === 'missing' || (isS1(task.screen) && value !== undefined && partsMissing(task, value)))
  : g.status === 'wrong' && value !== undefined && partsMissing(task, value);

export function taskStatus(r: TaskRecord | undefined): TaskStatus {
  if (!r || r.unverified && !r.first) return 'unverified';
  if (r.first === 'correct') return r.assisted ? 'assisted' : r.partial ? 'minorFix' : 'independent';
  if (r.first === 'wrong') return r.review === 'correct' ? 'assisted' : 'needsPractice';
  return 'unverified';
}
