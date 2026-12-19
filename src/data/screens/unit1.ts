// V2 screens, Bölmə 1 (pilot, 16 Dec 2026): Dərs 4 tasks drawn with the new mechanics (docs/ekran-v2/vizual/v3,
// map docs/ekran-v2/is/map/out/u1_d4.json). The lesson file stays as it is (owner, 15 Dec 2026: “Orijinal dərs faylları
// pilot müddətində dəyişməsin”); src/data/screens/index.ts swaps these in by id while the unit's switch is on.
import { ex, goal, insteadOf, other, pick } from '../unit1/build';
import { lesson4 } from '../unit1/lesson4';
import type { Variant, VoiceTask, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';
import { strangerVoice } from './speakScene';

/** A V2 screen over an old card whose content stays word for word the same (only how it is drawn changes). `shorts`:
 *  the only text changes, each one approved by the owner (old wrong-answer line → new one); check-screens holds the same
 *  approved list and fails on any other difference. */
export function sameContent(id: string, screen: WriteTask['screen'], extra: Partial<WriteTask>, shorts: Record<string, string> = {}, reasons: Record<string, string> = {}): ScreenOverride {
  const old = lesson4.cards.find(c => c.id === id) as WriteTask & { review: Omit<WriteTask, 'id' | 'number' | 'type'> };
  const { id: _id, number: _n, hintAssists: _h, review, ...rest } = old;
  // Only the owner-approved lines change (check-screens APPROVED_SHORTS / APPROVED_REASONS): a wrong-answer line, an
  // explanation's reason.
  const reword = (vs: WriteTask['variants']) => vs.map(v => {
    const x = v.short && shorts[v.short] ? { ...v, short: shorts[v.short] } : v;
    return reasons[x.explain.reason] ? { ...x, explain: { ...x.explain, reason: reasons[x.explain.reason] } } : x;
  });
  return { ...rest, ...extra, variants: reword(rest.variants), screen, review: { ...review, ...extra, variants: reword(review.variants), screen } };
}

// d4_c09: the goal's two parts (“Bir hissə qaldı!”). A part written wrongly (“I fine”) is not done, so it stays a mistake.
export const feelingBack: WriteTask['parts'] = [
  { pattern: String.raw`\bI(?:'?m|\s+am)\s+(?:fine|ok(?:ay)?|good|great|not\s+(?:great|bad|ok(?:ay)?))\b`, done: 'Halını dedin.', todo: 'Öz halını de.',
    tried: String.raw`\b(?:fine|ok(?:ay)?|good|great|bad)\b` },
  { pattern: String.raw`\b(?:and\s+you|how\s+are\s+you|what\s+about\s+you)\b`, done: 'Onun halını soruşdun.', todo: 'Onun da halını soruş.',
    tried: String.raw`\b(?:and|how|what)\b|\?` },
];

/** A V2 speaking screen over an old voice card: rule, hint, audio, speaker and the explanations stay the old card's; the
 *  task text and the new fields (situation, reaction, channel) come from the plan. `shorts` as in sameContent. */
export function voiceOver(id: string, screen: VoiceTask['screen'], extra: Partial<VoiceTask>, review: Partial<VoiceTask>, shorts: Record<string, string> = {}): ScreenOverride {
  const old = lesson4.cards.find(c => c.id === id) as VoiceTask & { review: Omit<VoiceTask, 'id' | 'number' | 'type'> };
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = old;
  const reword = (vs: VoiceTask['variants']) => vs.map(v => (v.short && shorts[v.short] ? { ...v, short: shorts[v.short] } : v));
  return { ...rest, ...extra, variants: reword(rest.variants), screen, review: { ...oldReview, ...review, variants: reword(oldReview.variants), screen } };
}

export const fieldOf = (field: string, short: string, explain: ReturnType<typeof ex>, kind?: 'reply') => ({ field, ...other(short, explain, kind) });

// S1.novbe d4_c08: the learner's own state, which is 😊 — fine / good / great, or OK (the pattern: “I'm OK, thanks.” and
// its short forms; the 'fine' goal alone does not take OK). “Not …” is the heard line, against the mood: never right.
export const myTurn: VoiceTask['rule'] = {
  goals: ['fine'], answers: ["I'm fine, thanks.", "I'm OK, thanks."],
  pattern: String.raw`^(?:(?:hi|hello)[,!.]?\s+)?(?:i'm\s+|i\s+am\s+)?(?:ok|okay)[,.!]?(?:\s+(?:thanks|thank\s+you)[,.!]?)?(?:\s+(?:and\s+you|how\s+(?:are|about)\s+you)\??)?\s*$`,
};
/** The wrong answers of S1.novbe; `before` is who answered before the learner (Lamir, or Nora in the review), `otherGen` its genitive. */
export const turnVariants = (before: string, otherGen: string): VoiceTask['variants'] => [
  { match: { pattern: String.raw`\bnot\s+(?:great|fine|good|well|ok(?:ay)?)\b` }, kind: 'situation',
    short: `Sənin əhvalın 😊. ${otherGen} cavabını yox, öz halını de.`,
    explain: ex("I'm fine, thanks.", `${before} “I’m not great” dedi: o, çox yaxşı deyil. Sənin əhvalın isə 😊, yəni yaxşısan.`, 'I’m fine — yaxşıyam; I’m not great — çox yaxşı deyiləm.', "I'm OK, thanks.") },
  { match: { pattern: String.raw`^\s*(?:(?:hi|hello)[,!.]?\s+)?i\s+(?:fine|ok(?:ay)?|good|great)\b` }, kind: 'be',
    short: 'Halını deyəndə “I” sözündən sonra “am” gəlir.',
    explain: ex("I'm fine, thanks.", '“I fine” deyilmir: “I” ilə “am” işlənir — I am, qısası I’m.', 'I am fine — qısası I’m fine.', "I'm OK, thanks.") },
  insteadOf('askFeeling', '{G} sənin halını soruşur. Öz halını de.',
    ex("I'm fine, thanks.", '{G} səndən halını soruşdu. Suala sualla yox, öz halınla cavab verirsən.', 'How are you? — I’m fine, thanks.', "I'm OK, thanks."), 'reply'),
  other('Sənin əhvalın 😊. Öz halını de.',
    ex("I'm fine, thanks.", `{G} əvvəl ${otherGen}, sonra sənin halını soruşdu. Ona öz halını deyirsən.`, 'How are you? — I’m fine, thanks.', "I'm OK, thanks.")),
];

// S1.basla d4_c11: the goal's two parts — a greeting and the question about how she is.
export const greetAsk: NonNullable<VoiceTask['situation']>['parts'] = [
  { pattern: String.raw`\b(?:hi|hello|hey|good\s+(?:morning|afternoon|evening))\b`, done: 'Salam verdin.', todo: 'Əvvəl salam ver.' },
  { pattern: String.raw`\bhow\s+are\s+you\b`, done: 'Onun halını soruşdun.', todo: 'Onun da halını soruş.' },
];

// S3 d4_c12 (owner's S1→S3→S2 task, 17 Dec 2026; mockup v3/S3.html, plan v3/S3_plan.md): a short talk with the café's
// new worker (“Kafe işçisi”, the apron face, strangerM — no character; owner 18 Dec 2026). Turn 1 is the old card (its rule, examples and
// explanation, word for word); the parts give “Bir hissə qaldı” inside the turn; asking back (“And you?”) makes him
// answer “OK, thanks!”. Turn 2: the role card says you are late for class — the talk ends with a goodbye. Every line is
// already recorded in his voice (Nice to meet you! How are you? / OK, thanks! / Bye!), so no new audio. Before a practice
// repeat he asks his question again (“Sorry?” is not taught before Dərs 5 — check-taught); turn 2 has no repair line.
export const meetFeeling: NonNullable<VoiceTask['situation']>['parts'] = [
  { pattern: String.raw`\b(?:(?:nice|pleased|glad)\s+to\s+meet\s+you(?:\s+too)?|you\s+too|same\s+here)\b`, done: 'Xoş sözə cavab verdin.', todo: 'Xoş sözə də cavab ver.' },
  // The state said with I'm (“I'm fine”) or on its own (“Fine, thanks.”); “I fine” is the state written wrongly — a
  // mistake, never “Bir hissə qaldı” (as d4_c09).
  { pattern: String.raw`(?:\bI(?:'?m|\s+am)\s+(?:(?:very|not|a\s+bit)\s+)?|(?:^|[.!?,]\s*))(?:fine|ok(?:ay)?|good|great|well|all\s+right|tired|happy|sad|busy|hungry|bad|so\s+so)\b`,
    done: 'Halını dedin.', todo: 'Halını da de.', tried: String.raw`\b(?:fine|ok(?:ay)?|good|great|well|tired|happy|sad|busy|hungry|bad)\b` },
];
export const ASKED_BACK = String.raw`\b(?:and\s+you|how\s+(?:are|about)\s+you|what\s+about\s+you)\b`;
export function talkOver(id: string, prompt: string, role: { name: string; mood: string; reason: string }, review: boolean): Partial<VoiceTask> {
  const old = lesson4.cards.find(c => c.id === id) as VoiceTask & { review: Omit<VoiceTask, 'id' | 'number' | 'type'> };
  const first = review ? old.review : old;
  const farewell = goal(['farewell'], ['Bye!', 'Goodbye!']);
  return {
    // The pictured partner's own voice (speakScene strangerVoice: the apron face, strangerM), never the word guess.
    prompt, why: 'Tanışlığa cavab verdin və halını dedin.', voice: strangerVoice(review ? `${id}@review` : id),
    dialogue: {
      role,
      steps: [
        { kind: 'partner', text: first.audio! },
        // Kömək's examples: the main card's two answers (both already recorded by the narrator — no new audio).
        { kind: 'learner', id: 'meet', rule: first.rule, variants: first.variants, samples: old.rule.answers, parts: meetFeeling,
          tags: { andYou: ASKED_BACK }, repair: first.audio!, hint: first.hint! },
        { kind: 'partner', text: '', onlyBranch: true, branches: { andYou: 'OK, thanks!' } },
        { kind: 'learner', id: 'bye', rule: farewell, samples: ['Bye!', 'Goodbye!'], reasonLit: true,
          hint: 'Rol kartına bax: tələsirsən. Söhbəti necə bitirərsən?',
          variants: [other('Tələsirsən — söhbəti bitirmək lazımdır.', ex('Bye! / Goodbye!', 'Tələsəndə söhbəti sağollaşaraq bitirirsən.', 'Bye! — gedəndə deyilir.', 'Goodbye!'))] },
        { kind: 'partner', text: 'Bye!' },
      ],
    },
  };
}

// W1 “Cavab yaz” (W1.cavab, Faza 1 — FAZA1_PILOT_PLANI §1, §2; NEW_CONTENT): a text message in a private chat, the
// learner writes their own state. The old card's target stays (I + am): “I fine” / “I is fine” are am-mistakes (kind
// 'be', AGENTS 21), never “Fikrin aydındır”. The mood (😊 / 🙂) is a condition of the task (owner, 19 Dec 2026): a good
// state is right — fine / good / great / well, or OK (the same rule as S1.novbe d4_c08, myTurn); “I'm not great.” says the
// opposite and is a situation mistake.
// Kömək's example and the first word come from rule.answers[0] (“I'm …”). “OK” is taught only after d4_c06 (card order,
// unit1/index.ts), so the lesson card's models use “fine”; the pool (after the lesson) may use OK.
export const FINE_MISTAKES = (model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`\bi\s+(?:fine|ok(?:ay)?|good|great|not)\b` }, kind: 'be', short: 'I ilə am gəlir.',
    explain: ex(model, 'Azərbaycancada “yaxşıyam” bir sözdür. İngiliscə “-am” hissəsi ayrıca sözdür: am.', "I am fine → I'm fine. I fine — olmur.", example) },
  { match: { pattern: String.raw`\bi\s+(?:is|are)\b` }, kind: 'be', short: 'I ilə is / are işlənmir.',
    explain: ex(model, 'is və are başqa sözlərlə gəlir. I ilə am gəlir.', "I am fine → I'm fine. I is fine — olmur.", example) },
  // The mood is 😊 / 🙂: “I'm not …” says the opposite (AGENTS 21 contradiction variant; the same as d4_c08).
  { match: { pattern: String.raw`\bnot\s+(?:great|fine|good|well|ok(?:ay)?)\b` }, kind: 'situation', short: 'Əhvalın yaxşıdır. Öz halını de.',
    explain: ex(model, 'Əhvalın yaxşıdır. “not” isə “deyil” deməkdir: cümlən yaxşı olmadığını deyir.', "I'm fine — yaxşıyam.", example) },
  // Another state said with I'm (“I'm tired.”): the learner did answer with a state, only not the 😊 one (Sonnet review).
  { match: { pattern: String.raw`^\s*(?:(?:hi|hello)[,!.]?\s+)?i(?:'m|’m|\s+am)\s+(?:tired|sad|bad|sick|hungry|thirsty|busy|cold|hot)\b` }, kind: 'situation', short: 'Əhvalın yaxşıdır. Onu de.',
    explain: ex(model, 'Bu söhbətdə əhvalın yaxşıdır. Halını deyəndə yaxşı olduğunu de.', "I'm fine — yaxşıyam.", example) },
  insteadOf('askFeeling', 'Səndən halını soruşdular. Öz halını de.',
    ex(model, '“How are you?” sənin halını soruşur. Cavabda öz halını deyirsən.', "How are you? — I'm fine, thanks.", example), 'reply'),
  other('Öz halını de.', ex(model, '“How are you?” — “Necəsən?” deməkdir. Cavabda öz halını deyirsən.', "How are you? — I'm fine, thanks.", example)),
];
export const feelingRule = (...answers: string[]): WriteTask['rule'] => ({ ...myTurn, answers });
export function replyTask(prompt: string, chat: NonNullable<WriteTask['chat']>, answers: string[]): Omit<WriteTask, 'id' | 'number' | 'type' | 'hintAssists'> {
  return {
    screen: 'W1.cavab', title: 'Cavab yaz', why: 'I ilə am gəlir: I am fine → I’m fine.', hint: 'Səndən halını soruşurlar. Öz halını de.',
    prompt, placeholder: 'Cavabını yaz', chat, rule: feelingRule(...answers), variants: FINE_MISTAKES(answers[0], answers[0]),
  };
}

// W1 “Qaralamanı düzəlt” (W1.qaralama, Faza 1 — FAZA1_PILOT_PLANI §2, EKRAN_MEXANIKALARI §3.6 W1.draft): your reply is
// already written in the field, with one mistake; you fix it and send. Sent unchanged it is that mistake (draft.kind).
// The old pool card asked for “And you?”: here the reply has both parts (the goal of d4_c09, answerBack).
export const ANSWER_BACK = goal(['feeling', 'askFeeling'], ["I'm fine, thanks. And you?", "I'm OK. And you?"]);
export const DRAFT_MISTAKES = (model: string): Variant[] => [
  ...FINE_MISTAKES(model, model).slice(0, 2),
  { match: { pattern: String.raw`\band\s+your\b` }, kind: 'possessive', short: 'your “sənin” deməkdir. Burada başqa söz lazımdır.',
    explain: ex(model, '“Bəs sən?” soruşursan. your “sənin” deməkdir, ondan sonra bir şey gəlir: your name.', 'And you? — bəs sən? And your? — olmur.', model) },
  insteadOf('askFeeling', 'Halını da de.', ex(model, 'Sualı qaytarmısan, amma öz halını deməmisən.', 'Halın + And you?', model), 'reply'),
  other('Öz halını de, sonra onun da halını soruş.', ex(model, 'Halını deyirsən və eyni sualı qaytarırsan.', 'Halın + And you?', model)),
];
export function draftTask(prompt: string, chat: NonNullable<WriteTask['chat']>, draft: NonNullable<WriteTask['draft']>, model: string): Omit<WriteTask, 'id' | 'number' | 'type' | 'hintAssists'> {
  return {
    screen: 'W1.qaralama', title: 'Qaralamanı düzəlt', why: 'Halını dedin və sualı qaytardın.', hint: 'Hər sözə bax: biri səhvdir.',
    prompt, placeholder: 'Cavabını yaz', chat, draft, rule: { ...ANSWER_BACK, answers: [model, ...ANSWER_BACK.answers.filter(a => a !== model)] }, variants: DRAFT_MISTAKES(model),
  };
}

export const unit1Screens: Record<string, ScreenOverride> = {
  // d4_p2 (pool, old “Sözü tamamla” And ___?): İlora asks, your draft has “I fine”; the review: Lamir asks, “And your?”.
  d4_p2: {
    type: 'write', ...draftTask('{G} halını soruşdu. Cavabını yazmısan, amma hələ göndərməmisən.\nQaralamada bir səhv var. Düzəlt və göndər.',
      { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi! How are you?' }], reply: '😊' }, { text: 'I fine, thanks. And you?', kind: 'be' }, "I'm fine, thanks. And you?"),
    review: draftTask('Axşam {B} halını soruşdu. Cavabını yazmısan, amma hələ göndərməmisən.\nQaralamada bir səhv var. Düzəlt və göndər.',
      { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hello! How are you?' }], reply: '👍' }, { text: "I'm OK. And your?", kind: 'possessive' }, "I'm OK. And you?"),
  },
  // d4_c06 (old “Sözü tamamla” I ___ fine): Lamir writes, the learner answers; the review: İlora in the evening.
  d4_c06: {
    type: 'write', ...replyTask('{B} sənə yazdı.\nSənin əhvalın: 😊. Ona cavab yaz.',
      { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! How are you?' }], reply: '👍' }, ["I'm fine, thanks.", 'I am fine, thanks.']),
    review: replyTask('Axşam {G} sənə yazdı.\nSənin əhvalın: 😊. Ona cavab yaz.',
      { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hello! How are you?' }], reply: '😊' }, ["I'm fine, thanks.", 'I am fine, thanks.']),
  },
  // d4_p1 (pool, old “Cavab ver” choice; AGENTS 11 — the same skill, another situation): Nora writes after class (the bun
  // face is Nora in all of Dərs 4); the review: Lamir in the morning.
  d4_p1: {
    type: 'write', ...replyTask('Dərsdən sonra Nora sənə yazdı.\nSənin əhvalın: 🙂. Ona cavab yaz.',
      { partner: 'Nora', from: 'other', lines: [{ from: 'other', text: 'Hi! How are you?' }], reply: '😊', face: 'bun' }, ["I'm OK, thanks.", "I'm fine, thanks."]),
    review: replyTask('Səhər {B} sənə yazdı.\nSənin əhvalın: 🙂. Ona cavab yaz.',
      { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hello! How are you?' }], reply: '👍' }, ["I'm OK, thanks.", "I'm fine, thanks."]),
  },
  // R1 “Kimə?” — Qeydləri qonaqlara ver (mockup v3/R1.html, frames R1_01–R1_14).
  d4_c02: {
    type: 'drag', screen: 'R1.kime', title: 'Qeydləri qonaqlara ver',
    why: 'Gələnə salam, adı bilinməyənə ad sualı, adını deyənə xoş söz.',
    hint: 'Qonağa bax: yenicə gəlib, adı bilinmir, yoxsa adını artıq deyib?',
    prompt: '{G} qonaqlara qeyd yazıb.\nHər qeydi uyğun qonağa ver.',
    people: [{ id: 'ali', label: 'Ali' }, { id: 'badge', label: 'Ad kartı boş olan qonaq' }, { id: 'nora', label: 'Nora' }],
    guests: { ali: { art: 'curly', door: 'in' }, badge: { art: 'glasses', blankBadge: true }, nora: { art: 'bun', says: "I'm Nora." } },
    chips: ['Nice to meet you.', "What's your name?", 'Hello!'],
    answers: { ali: 'Hello!', badge: "What's your name?", nora: 'Nice to meet you.' },
    // Kömək step 2: Ali's note is handed over (the one who just came in — the easiest to see).
    helpPlace: 'ali',
    variants: [
      fieldOf('ali', 'Ali qapıdan indicə girir. Ona ilk deyilən söz lazımdır.',
        ex('Ali — Hello!', 'Gələn adamı əvvəl salamlayırlar.', 'Hello! — gələnə ilk söz.', 'Hello!'), 'reply'),
      fieldOf('badge', 'Bu qonağın adı bilinmir: kartı boşdur.',
        ex("Ad kartı boş olan qonaq — What's your name?", 'Adı bilinməyəndən adını soruşurlar.', "What's your name? — ad sualı.", "Hi! What's your name?"), 'reply'),
      fieldOf('nora', 'Nora adını artıq deyib. İndi xoş söz deyilir.',
        ex('Nora — Nice to meet you.', 'Ad deyiləndən sonra tanışlığa xoş söz deyilir.', 'Nice to meet you. — tanış olduğuma şadam.', 'Nice to meet you.'), 'reply'),
    ],
    review: {
      title: 'Qeydləri qonaqlara ver', screen: 'R1.kime',
      why: 'Gedənə sağollaşma, xoş sözə cavab, hal sualına cavab.',
      hint: 'Qonağa bax: gedir, sənə xoş söz deyib, yoxsa halını soruşur?',
      prompt: 'Ziyafət davam edir, Ali isə gedir. {G} qonaqlara yenə qeyd yazıb.\nHər qeydi uyğun qonağa ver.',
      people: [{ id: 'ali', label: 'Ali' }, { id: 'meet', label: 'Xoş söz deyən qonaq' }, { id: 'nora', label: 'Nora' }],
      guests: { ali: { art: 'curly', door: 'out' }, meet: { art: 'glasses', says: 'Nice to meet you!' }, nora: { art: 'bun', says: 'How are you?' } },
      chips: ["I'm fine, thanks.", 'Goodbye!', 'You too!'],
      answers: { ali: 'Goodbye!', meet: 'You too!', nora: "I'm fine, thanks." },
      helpPlace: 'ali',
      variants: [
        fieldOf('ali', 'Ali çantası ilə qapıdan çıxır. Gedənə sağollaşırlar.',
          ex('Ali — Goodbye!', 'Gedən adama sağollaşma sözü deyilir.', 'Goodbye! — görüşənədək.', 'Goodbye!'), 'reply'),
        fieldOf('meet', 'Bu qonaq xoş söz deyib. Xoş sözə qısa cavab verilir.',
          ex('Xoş söz deyən qonaq — You too!', '“Nice to meet you!” sözünə “You too!” ilə cavab verilir.', 'You too! — mən də.', 'You too!'), 'reply'),
        fieldOf('nora', 'Nora halını soruşur. Ona halını deyirsən.',
          ex("Nora — I'm fine, thanks.", '“How are you?” sualına öz halını deyirsən.', "I'm fine, thanks. — yaxşıyam, sağ ol.", "I'm fine, thanks."), 'reply'),
      ],
    },
  },
  // R1 “Cavabsız qalan” — Kurs çatında cavabsız sual (mockup v3/R1.html, frame R1_20).
  d4_c07: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan sual',
    why: '{G} “And you?” soruşdu, amma ona hələ heç kim cavab verməyib.',
    hint: 'Kim kimə sual verib? Hər suala kim cavab verib, yoxla.',
    prompt: 'Kurs çatında bir sual cavabsız qalıb.\nOnu tap və toxun.',
    chatPick: { group: 'Kurs', members: 3, lines: [
      { from: 'B', name: '{B}', text: 'Hi! How are you?' },
      { from: 'G', name: '{G}', text: "I'm OK, thanks. And you?" },
      { from: 'other', name: 'Nora', text: "Hi, {NE:B}! I'm fine, thanks.", face: 'bun' },
    ] },
    options: ['Hi! How are you?', "I'm OK, thanks. And you?", "Hi, {NE:B}! I'm fine, thanks."], answer: "I'm OK, thanks. And you?",
    // Kömək: Nora's message goes dark (it asks nothing) — the two questions stay to think about (Codex R1 risk 4).
    fewerDrop: ["Hi, {NE:B}! I'm fine, thanks."],
    variants: [
      pick('Hi! How are you?', '{B:gen} sualına artıq cavab verilib.', ex("{G} — I'm OK, thanks. And you?", '{B:gen} sualına {G} və Nora cavab verib. {G:gen} “And you?” sualı isə cavabsız qalıb.', 'And you? — bəs sən? Cavab gözləyir.', "I'm OK, thanks. And you?"), 'reply'),
      pick("Hi, {NE:B}! I'm fine, thanks.", 'Nora sual vermir, {B:dat} halını deyir.', ex("{G} — I'm OK, thanks. And you?", 'Noranın mesajı cavabdır, sual deyil. Cavabsız qalan {G:gen} “And you?” sualıdır.', 'And you? — bəs sən? Cavab gözləyir.', "I'm OK, thanks. And you?"), 'reply'),
    ],
    review: {
      title: 'Cavabsız qalan sual', screen: 'R1.cavabsiz',
      // Owner, 18 Dec 2026 (AGENTS 26): the existing cast only — İlora, Lamir and Nora (no Ali / Murad pictures). Another
      // place (the party's chat), another order (Nora first) and another target: Lamir's question, which İlora's answer
      // to Nora passes by (content review 18 Dec: Nora greets İlora by name, so her line is clearly no answer to Lamir).
      why: '{B} Noradan “How are you?” soruşdu, amma Nora ona cavab verməyib.',
      hint: 'Kim kimə sual verib? Hər suala kim cavab verib, yoxla.',
      prompt: 'Ziyafət çatında bir sual cavabsız qalıb.\nOnu tap və toxun.',
      chatPick: { group: 'Ziyafət', members: 3, lines: [
        { from: 'other', name: 'Nora', text: 'Hi, {NE:G}! How are you?', face: 'bun' },
        { from: 'B', name: '{B}', text: 'Hi, Nora! How are you?' },
        { from: 'G', name: '{G}', text: "I'm fine, thanks, Nora!" },
      ] },
      options: ['Hi, {NE:G}! How are you?', 'Hi, Nora! How are you?', "I'm fine, thanks, Nora!"], answer: 'Hi, Nora! How are you?',
      // Kömək: {G:gen} message goes dark (it asks nothing) — the two questions stay to think about.
      fewerDrop: ["I'm fine, thanks, Nora!"],
      variants: [
        pick('Hi, {NE:G}! How are you?', 'Noranın sualına {G} cavab verib.', ex('{B} — Hi, Nora! How are you?', 'Nora {G:abl} halını soruşdu və {G} cavab verdi. {B:gen} Noraya verdiyi “How are you?” sualı isə cavabsız qalıb.', 'How are you? — necəsən? Cavab gözləyir.', 'How are you?'), 'reply'),
        pick("I'm fine, thanks, Nora!", '{G} sual vermir, Noraya halını deyir.', ex('{B} — Hi, Nora! How are you?', '{G:gen} mesajı cavabdır, sual deyil. Cavabsız qalan {B:gen} “How are you?” sualıdır.', 'How are you? — necəsən? Cavab gözləyir.', 'How are you?'), 'reply'),
      ],
    },
  },
  // L1 “Kimə?” — Çayı ona ver (mockup v3/L1.html, frames L1_01–L1_15; L1_plan.md; map u1_d4.json d4_c05). The three
  // lines are recordings the app already has, each in its speaker's voice (no new audio). Nothing English shows before
  // the answer. Kömək: 1 a weak hint (does not count as help, T10), 2 one person goes dark + the old card's “not” hint,
  // 3 “Mətni göstər” (Yoxlanmadı). The review: another place, item and target seat — the same skill (owner to confirm:
  // the map's sports-club version needs art the app does not have).
  d4_c05: {
    type: 'choice', screen: 'L1.kime', title: 'Çayı ona ver',
    why: 'I’m not great — Çox yaxşı deyiləm.',
    hint: 'Hər cavabı sonuna qədər dinlə.',
    prompt: 'Hamıdan halını soruşdun.\nKim özünü yaxşı hiss etmir? Dinlə və çayı ona ver.',
    give: { place: 'cafe', item: 'tea', thanks: 'Thanks!', narrowNote: 'Səsdə “not” sözü varmı? Diqqətlə dinlə.', people: [
      { label: '{B}', art: 'lamir', voice: 'boy', line: "I'm fine, thanks." },
      { label: 'Nora', art: 'bun', voice: 'strangerF', line: "I'm not great." },
      { label: '{G}', art: 'ilora', voice: 'girl', line: "I'm fine, thanks!" },
    ] },
    options: ['{B}', 'Nora', '{G}'], answer: 'Nora',
    // Kömək step 2: İlora goes dark (mockup L1_12), {B} and Nora stay. The bun face is Nora everywhere in Dərs 4
    // (R1 party, here, W1) and the apron face is the café worker, “Kafe işçisi” (S3, Bölmə 6) — one face, one person (owner, 18 Dec 2026).
    // The café worker serves the table, so he is never the one who is handed the tea or water (logic audit, 18 Dec 2026).
    fewerDrop: ['{G}'],
    variants: [
      pick('{B}', '{B} “yaxşıyam” deyir. Çay özünü yaxşı hiss etməyənə lazımdır.',
        ex("Nora — I'm not great.", '{B} “I’m fine, thanks” deyir: o yaxşıdır. Nora “I’m not great” deyir: o, çox yaxşı deyil.', 'I’m fine — Yaxşıyam; I’m not great — Çox yaxşı deyiləm.', "I'm not great."), 'hearing'),
      pick('{G}', '{G} “yaxşıyam” deyir. Çay özünü yaxşı hiss etməyənə lazımdır.',
        ex("Nora — I'm not great.", '{G} “I’m fine, thanks!” deyir: o yaxşıdır. Nora “I’m not great” deyir: o, çox yaxşı deyil.', 'I’m fine — Yaxşıyam; I’m not great — Çox yaxşı deyiləm.', "I'm not great."), 'hearing'),
    ],
    review: {
      title: 'Suyu ona ver', screen: 'L1.kime',
      why: 'I’m not great — Çox yaxşı deyiləm.',
      hint: 'Hər cavabı sonuna qədər dinlə.',
      prompt: 'Hamıdan halını soruşdun.\nKim özünü yaxşı hiss etmir? Dinlə və suyu ona ver.',
      give: { place: 'cafe', item: 'water', thanks: 'Thanks!', narrowNote: 'Səsdə “not” sözü varmı? Diqqətlə dinlə.', people: [
        { label: '{B}', art: 'lamir', voice: 'boy', line: "I'm not great." },
        { label: 'Nora', art: 'bun', voice: 'strangerF', line: "I'm fine, thanks." },
        { label: '{G}', art: 'ilora', voice: 'girl', line: "I'm fine, thanks!" },
      ] },
      options: ['{B}', 'Nora', '{G}'], answer: '{B}',
      fewerDrop: ['Nora'],
      variants: [
        pick('Nora', 'Nora “yaxşıyam” deyir. Su özünü yaxşı hiss etməyənə lazımdır.',
          ex("{B} — I'm not great.", 'Nora “I’m fine, thanks” deyir: o yaxşıdır. {B} “I’m not great” deyir: o, çox yaxşı deyil.', 'I’m fine — Yaxşıyam; I’m not great — Çox yaxşı deyiləm.', "I'm not great."), 'hearing'),
        pick('{G}', '{G} “yaxşıyam” deyir. Su özünü yaxşı hiss etməyənə lazımdır.',
          ex("{B} — I'm not great.", '{G} “I’m fine, thanks!” deyir: o yaxşıdır. {B} “I’m not great” deyir: o, çox yaxşı deyil.', 'I’m fine — Yaxşıyam; I’m not great — Çox yaxşı deyiləm.', "I'm not great."), 'hearing'),
      ],
    },
  },
  // d4_p3 (pool, Faza 1 pilot, owner 18 Dec 2026): the same L1 “Kimə?” skill as d4_c05 in another place (the course
  // lounge), another order at the table and another target (FAZA1_PILOT_PLANI §2). Every line is a recording the app
  // already has, in its speaker's own voice (no new audio). Waits in SCREENS_WAITING until the owner accepts Faza 1.
  d4_p3: {
    type: 'choice', screen: 'L1.kime', title: 'Çayı ona ver',
    why: 'I’m not great — Çox yaxşı deyiləm.',
    hint: 'Hər cavabı sonuna qədər dinlə.',
    prompt: 'Fasilədə yoldaşlarından halını soruşdun.\nKim özünü yaxşı hiss etmir? Dinlə və çayı ona ver.',
    give: { place: 'course', item: 'tea', thanks: 'Thanks!', narrowNote: 'Səsdə “not” sözü varmı? Diqqətlə dinlə.', people: [
      { label: '{G}', art: 'ilora', voice: 'girl', line: "I'm OK, thanks!" },
      { label: '{B}', art: 'lamir', voice: 'boy', line: "I'm not great." },
      { label: 'Nora', art: 'bun', voice: 'strangerF', line: "I'm fine, thanks." },
    ] },
    options: ['{G}', '{B}', 'Nora'], answer: '{B}',
    fewerDrop: ['Nora'],
    variants: [
      pick('{G}', '{G} “normalam” deyir. Çay özünü yaxşı hiss etməyənə lazımdır.',
        ex("{B} — I'm not great.", '{G} “I’m OK, thanks!” deyir: o, normaldır. {B} “I’m not great” deyir: o, çox yaxşı deyil.', 'I’m OK — Normalam; I’m not great — Çox yaxşı deyiləm.', "I'm not great."), 'hearing'),
      pick('Nora', 'Nora “yaxşıyam” deyir. Çay özünü yaxşı hiss etməyənə lazımdır.',
        ex("{B} — I'm not great.", 'Nora “I’m fine, thanks” deyir: o yaxşıdır. {B} “I’m not great” deyir: o, çox yaxşı deyil.', 'I’m fine — Yaxşıyam; I’m not great — Çox yaxşı deyiləm.', "I'm not great."), 'hearing'),
    ],
    review: {
      title: 'Suyu ona ver', screen: 'L1.kime',
      why: 'I’m not great — Çox yaxşı deyiləm.',
      hint: 'Hər cavabı sonuna qədər dinlə.',
      prompt: 'Dərsdən sonra yoldaşlarından halını soruşdun.\nKim özünü yaxşı hiss etmir? Dinlə və suyu ona ver.',
      give: { place: 'course', item: 'water', thanks: 'Thanks!', narrowNote: 'Səsdə “not” sözü varmı? Diqqətlə dinlə.', people: [
        { label: 'Nora', art: 'bun', voice: 'strangerF', line: "I'm not great." },
        { label: '{G}', art: 'ilora', voice: 'girl', line: "I'm fine, thanks!" },
        { label: '{B}', art: 'lamir', voice: 'boy', line: "I'm fine, thanks." },
      ] },
      options: ['Nora', '{G}', '{B}'], answer: 'Nora',
      fewerDrop: ['{B}'],
      variants: [
        pick('{G}', '{G} “yaxşıyam” deyir. Su özünü yaxşı hiss etməyənə lazımdır.',
          ex("Nora — I'm not great.", '{G} “I’m fine, thanks!” deyir: o yaxşıdır. Nora “I’m not great” deyir: o, çox yaxşı deyil.', 'I’m fine — Yaxşıyam; I’m not great — Çox yaxşı deyiləm.', "I'm not great."), 'hearing'),
        pick('{B}', '{B} “yaxşıyam” deyir. Su özünü yaxşı hiss etməyənə lazımdır.',
          ex("Nora — I'm not great.", '{B} “I’m fine, thanks” deyir: o yaxşıdır. Nora “I’m not great” deyir: o, çox yaxşı deyil.', 'I’m fine — Yaxşıyam; I’m not great — Çox yaxşı deyiləm.', "I'm not great."), 'hearing'),
      ],
    },
  },
  // W1 “Səsli mesaja yaz” — Nora's voice message (the bun face is Nora in all of Dərs 4; owner, 18 Dec 2026) in a chat; the answer is a typed message sent with ↑ (mockup
  // v3/W1.html, frames W1_01–W1_12; W1_plan.md). Text, rule, hint and explanations are the old card's, word for word.
  // Owner, 16 Dec 2026: the bun face in the header (R1's file, no new art); the wrong-answer lines no longer hand over
  // “And you?” (c); a message with one part asks for the rest (d).
  d4_c09: sameContent('d4_c09', 'W1.sesli', { chat: { partner: 'Nora', from: 'other', lines: [], reply: '😊', face: 'bun' }, parts: feelingBack }, {
    'Halını da de.': 'Əvvəlcə öz halını de.',
    'Halını de və “And you?” soruş.': 'Öz halını de, sonra onun da halını soruş.',
  }, {
    // The neighbour is Nora now (one face, one person — owner, 18 Dec 2026).
    'Qonşun soruşdu, sən cavab verib eyni sualı ona qaytarırsan.': 'Nora soruşdu, sən cavab verib eyni sualı ona qaytarırsan.',
  }),
  // S1 “Danış” — İlora at the table asks; the learner answers and asks back (S1_HAZIRLIQ §0, v3/S1_plan template A).
  // The rule, the samples' answers and the explanations are the old card's; the two parts give “Bir hissə qaldı!”; İlora
  // reacts in her own voice with a line already recorded (d4_c05 / d4_c11), so no new audio.
  d4_c10: voiceOver('d4_c10', 'S1.cavab', {
    prompt: '{G} səndən soruşur.\nCavab ver, sonra sualı ona qaytar.', channel: 'face', reply: "I'm fine, thanks!",
    situation: { who: '{G}', parts: feelingBack, samples: ["I'm fine, thanks. And you?", "I'm OK. And you?"] },
  }, {
    prompt: 'Ertəsi gün {g} yenə səndən soruşur.\nCavab ver, sonra sualı ona qaytar.', channel: 'face', reply: "I'm OK, thanks!",
    situation: { who: '{G}', parts: feelingBack, samples: ["I'm OK. And you?", "I'm fine, thanks. And you?"] },
  }, { 'Halını de və “And you?” soruş.': 'Öz halını de, sonra onun da halını soruş.' }),
  // S1.novbe “Növbə sənindir” (Faza 1, FAZA1_PILOT_PLANI §1, §5; owner 18 Dec 2026: İlora's “Great! 😄”, 1 bundled
  // U1 file): at a two-person table İlora asks Lamir how he is, he says he is not great, then she turns to the learner,
  // whose mood is 😊 — the learner tells their own state. The old card was “Dinlə və təkrarla” (isolated repetition):
  // NEW content (check-screens NEW_CONTENT). Each line in its speaker's voice (recordings the app has); what is heard
  // (“I'm not great.”) is never a right answer here — repeating it goes against the 😊 mood (a mistake, kind situation).
  // The review: another place (the café), another partner at the table (Nora, the bun face — Nora in all of Dərs 4).
  d4_c08: {
    type: 'voice', screen: 'S1.novbe', speaker: 'G', channel: 'face', title: 'Növbə sənindir', why: '{G:gen} sualına öz halını dedin.',
    hint: '{B} öz halını dedi. İndi növbə sənindir: sən də öz halını de.',
    prompt: 'Günorta fasilədə {G} əvvəl {B:abl}, sonra səndən halını soruşur.\nDinlə. Sənin əhvalın: 😊. Növbən gələndə öz halını de.',
    overheard: { place: 'course', people: [
      { label: '{G}', art: 'ilora', voice: 'girl', line: 'How are you?' },
      { label: '{B}', art: 'lamir', voice: 'boy', line: "I'm not great." },
    ] },
    rule: myTurn, reply: 'Great! 😄',
    situation: { who: '{G}', parts: [], samples: ["I'm fine, thanks.", "I'm OK, thanks."] },
    variants: turnVariants('{B}', '{B:gen}'),
    review: {
      screen: 'S1.novbe', speaker: 'G', channel: 'face', title: 'Növbə sənindir', why: '{G:gen} sualına öz halını dedin.',
      hint: 'Nora öz halını dedi. İndi növbə sənindir: sən də öz halını de.',
      prompt: 'Kafedə {G} əvvəl Noradan, sonra səndən halını soruşur.\nDinlə. Sənin əhvalın: 😊. Növbən gələndə öz halını de.',
      overheard: { place: 'cafe', people: [
        { label: '{G}', art: 'ilora', voice: 'girl', line: 'How are you?' },
        { label: 'Nora', art: 'bun', voice: 'strangerF', line: "I'm not great." },
      ] },
      rule: myTurn, reply: 'Great! 😄',
      situation: { who: '{G}', parts: [], samples: ["I'm OK, thanks.", "I'm fine, thanks."] },
      variants: turnVariants('Nora', 'Noranın'),
    },
  },
  // S1.basla “Sən başla” (Faza 1, FAZA1_PILOT_PLANI §1, §3): the learner opens the talk — no line of İlora's before
  // the answer; her face is there (the close face, no table: d4_c10 sits at the course table, d4_c08 at a two-person
  // table — monotony rule). Rule, hint, reply and explanations are the old card's; the two parts give “Bir hissə qaldı!”
  // (greeting / asking how she is). Her reply is the old card's line in her own voice (in the app already, no new audio).
  d4_c11: voiceOver('d4_c11', 'S1.basla', {
    prompt: 'Səhər kursun qapısında {G:acc} görürsən.\nSöhbəti sən başlat və onun necə olduğunu öyrən.', channel: 'face',
    situation: { who: '{G}', parts: greetAsk, samples: ['Hi! How are you?', 'Hello! How are you?'] },
  }, {
    prompt: 'Ertəsi səhər {g:acc} yenə görürsən.\nSöhbəti sən başlat və onun necə olduğunu öyrən.', channel: 'face',
    situation: { who: '{G}', parts: greetAsk, samples: ['Hello! How are you?', 'Hi! How are you?'] },
  }),
  // S3 “Mini dialoq” — Tanışlıq və hal (mockup v3/S3.html, frames S3_01–S3_14).
  d4_c12: voiceOver('d4_c12', 'S3.budaq',
    talkOver('d4_c12', 'Yeni kafe işçisi ilə indicə adlarınızı dediniz.\nHər dediyinə cavab ver.', { name: 'Kafe işçisi', mood: 'Əhvalın: 😊', reason: 'Sən dərsə tələsirsən ⏰' }, false),
    talkOver('d4_c12', 'Dərsdən sonra kafedəsən. Yeni işçi ilə indicə adlarınızı dediniz.\nHər dediyinə cavab ver.', { name: 'Kafe işçisi', mood: 'Əhvalın: 😊', reason: 'Sən avtobusa tələsirsən ⏰' }, true)),
  // R1 “Hara / hansı” (Faza 2, package B; CSV d8_c13): the old “Cavab cütü” match becomes the poster's reply put under
  // the comment it answers (R1Post.tsx). The existing cast only (AGENTS 26; no Tessa before Bölmə 4, no Ali / Murad —
  // BIRTALK §2 16a): Lamir posts and replies; the young man with curly hair (unnamed, in the photo: he met Lamir there),
  // İlora (thanks) and Nora (“Sorry! 😢”: she was not there) comment. The photo: the owner's `party_photo` (İlora, Lamir and
  // him — all three, so it points at no one comment; it replaced the party room with only the curly young man). Nothing is heard before the
  // answer. Waits in SCREENS_WAITING.
  d8_c13: {
    type: 'choice', screen: 'R1.hara', title: 'Cavabı şərhə apar',
    why: 'You too! xoş sözə cavabdır: Nice to meet you! — You too!',
    hint: 'You too! hansı xoş sözə cavab olur? Dərs 3-ü xatırla.',
    prompt: '{B} ziyafətin şəklini çata qoydu, altında üç şərh var.\n{B:gen} cavabı hansı şərhə aiddir? O şərhə toxun.',
    chatPick: { group: 'Ziyafət', members: 4, lines: [
      { from: 'G', name: '{G}', text: 'Thank you! 🎉' },
      { from: 'other', name: 'Qıvrımsaç oğlan', text: 'Nice to meet you! 🙂' },
      { from: 'other', name: 'Nora', text: 'Sorry! 😢' },
    ], post: { from: 'B', name: '{B}', photo: 'party_group', people: [] }, reply: { from: 'B', name: '{B}', text: 'You too!' } },
    options: ['Thank you! 🎉', 'Nice to meet you! 🙂', 'Sorry! 😢'], answer: 'Nice to meet you! 🙂',
    // Kömək: Nora's comment goes dark — the two polite words stay to think about.
    fewerDrop: ['Sorry! 😢'],
    variants: [
      pick('Thank you! 🎉', 'Təşəkkürə başqa cavab verilir.', ex('Qıvrımsaç oğlan — Nice to meet you! 🙂', "Təşəkkürə You're welcome deyilir. You too! isə xoş sözə cavabdır.", "Thank you! — You're welcome. Nice to meet you! — You too!", 'Nice to meet you! — You too!'), 'reply'),
      pick('Sorry! 😢', 'Üzrə başqa cavab verilir.', ex('Qıvrımsaç oğlan — Nice to meet you! 🙂', 'Üzrə No problem deyilir. You too! isə xoş sözə cavabdır.', 'Sorry! — No problem. Nice to meet you! — You too!', 'Nice to meet you! — You too!'), 'reply'),
    ],
    review: {
      title: 'Cavabı şərhə apar', screen: 'R1.hara',
      // Another person, place and pair (CSV review): İlora's café photo (the glasses guest), the thanks → You're welcome.
      why: "You're welcome təşəkkürə cavabdır: Thank you! — You're welcome!",
      hint: "You're welcome! hansı sözə cavab olur? Dərs 5-i xatırla.",
      prompt: '{G} kafedə çəkdiyi şəkli çata qoydu, altında üç şərh var.\n{G:gen} cavabı hansı şərhə aiddir? O şərhə toxun.',
      chatPick: { group: 'Kurs', members: 4, lines: [
        { from: 'other', name: 'Nora', text: 'How are you? 🙂' },
        { from: 'other', name: 'Qıvrımsaç oğlan', text: 'Sorry! 😢' },
        { from: 'B', name: '{B}', text: 'Thank you! 🎉' },
      ], post: { from: 'G', name: '{G}', photo: 'cafe', people: ['glasses'] }, reply: { from: 'G', name: '{G}', text: "You're welcome!" } },
      options: ['How are you? 🙂', 'Sorry! 😢', 'Thank you! 🎉'], answer: 'Thank you! 🎉',
      fewerDrop: ['How are you? 🙂'],
      variants: [
        pick('How are you? 🙂', 'Hal sualına başqa cavab verilir.', ex('{B} — Thank you! 🎉', "How are you? sualına halını deyirsən. You're welcome! isə təşəkkürə cavabdır.", "How are you? — I'm fine. Thank you! — You're welcome!", "Thank you! — You're welcome!"), 'reply'),
        pick('Sorry! 😢', 'Üzrə başqa cavab verilir.', ex('{B} — Thank you! 🎉', "Üzrə No problem deyilir. You're welcome! isə təşəkkürə cavabdır.", "Sorry! — No problem. Thank you! — You're welcome!", "Thank you! — You're welcome!"), 'reply'),
      ],
    },
  },
};
