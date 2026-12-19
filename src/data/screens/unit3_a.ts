// Faza 5 A (19 Dec 2026, owner: Bölmə 3 tasks that move with the existing modes start in parallel with Faza 4): the W1 and
// R1 tasks of Bölmə 3. Plan: docs/ekran-v2/faza5/EHTIYACLAR.md and the CSV rows (BUTUN_640_TAPSIRIQ_XERITESI.csv), read
// against the code — the old cards of src/data/unit3 decide. Every id here waits in SCREENS_WAITING (Faza 5 A block).
// Canon (owner, 19 Dec 2026): no Tessa in Bölmə 1–3; İlora and Lamir are from Baku, Azerbaijani (check-character-facts);
// Ali = the curly-haired young man (from Turkey, as in the pool plan b3_d5_p1), Nora = the bun face, the woman with
// glasses = “Yeni tanış”. Nora and the woman with glasses get no country here (a fact of theirs would be a story decision).
// One-time people in a chat are written by their role (“Yeni qonaq”, “Hostel”), never with a face of the cast.
// W1 and R1 are read and written: nothing is heard before the answer, so these tasks need no new recording.
// Same-type W1.cavab overrides keep the old card's content word for word (check-screens SAME_CONTENT); only the chat's
// reaction is new. Flags are not drawn here: the W1 / R1 screens have no flag slot (the country is said in the text).
import { ex, other, pick } from '../unit1/build';
import { lesson1_2 } from '../unit3/lesson1';
import { lesson2a_2 } from '../unit3/lesson2a';
import { lesson3a, lesson3a_2 } from '../unit3/lesson3a';
import { lesson4, lesson4_2 } from '../unit3/lesson4';
import { lesson5b, lesson5b_2 } from '../unit3/lesson5b';
import { lesson6, lesson6_2 } from '../unit3/lesson6';
import { lesson7, lesson7_2 } from '../unit3/lesson7';
import { lesson8 } from '../unit3/lesson8';
import type { DesignLesson, TwoTask, Variant, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';
import { fieldOf } from './unit1';

type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
const LESSONS: DesignLesson[] = [lesson1_2, lesson2a_2, lesson3a, lesson3a_2, lesson4, lesson4_2, lesson5b, lesson5b_2, lesson6, lesson6_2, lesson7, lesson7_2, lesson8];
function oldCard<T>(id: string): Old<T> {
  const c = LESSONS.flatMap(l => l.cards).find(x => (x as { id?: string }).id === id);
  if (!c) throw new Error(`unit3_a: köhnə kart ${id} tapılmadı`);
  return c as unknown as Old<T>;
}
type W = Omit<WriteTask, 'id' | 'number' | 'type' | 'hintAssists'>;
type Chat = NonNullable<WriteTask['chat']>;

/** W1.cavab over an old write card: its content word for word; only the chat's reaction (taught words / emoji) is new. */
function replyOver(id: string, reply: string, reviewReply: string): ScreenOverride {
  const { id: _i, number: _n, hintAssists: _h, review, ...rest } = oldCard<WriteTask>(id);
  return { ...rest, screen: 'W1.cavab', chat: { ...rest.chat!, reply }, review: { ...review, screen: 'W1.cavab', chat: { ...review.chat!, reply: reviewReply } } } as ScreenOverride;
}

// ── shared grading pieces ──
const GREET = String.raw`^(?:(?:hi|hello)[,!.]?\s+)?`;
const END = String.raw`\s*[.!]?`;
const BACK = String.raw`(?:\s*(?:and\s+you|where\s+are\s+you\s+from)\s*\??)?`;
/** “I'm from <one of places>.” with an optional greeting and question asked back. */
const fromRule = (places: string, answers: string[]): WriteTask['rule'] => ({ answers, pattern: String.raw`${GREET}i(?:'m|’m|\s+am)\s+from\s+(?:${places})${END}${BACK}$` });
const noFrom = (model: string, example: string): Variant => ({ match: { pattern: String.raw`${GREET}i(?:'m|’m|\s+am)\s+(?!from\b)(?:the\s+)?(?:azerbaijan|turkey|georgia|russia|iran|uk|england|usa|germany|france|baku|london|istanbul|tbilisi)\b` }, kind: 'preposition',
  short: 'Yerdən əvvəl “from” lazımdır.', explain: ex(model, 'Haradan olduğunu deyəndə “from” gəlir.', `${model} — haradan; I'm fine. — hal.`, example) });
const noAm = (model: string, example: string): Variant => ({ match: { pattern: String.raw`${GREET}i\s+from\b` }, kind: 'be',
  short: 'I-dan sonra am lazımdır.', explain: ex(model, 'Azərbaycancada “-am” şəkilçidir, ingiliscə I-dan sonra ayrıca gəlir.', `${model} — düzdür; ${model.replace("I'm", 'I')} — olmur.`, example) });

// ── W1.qaralama (old gap / option choices become the learner's drafted reply with one mistake) ──
const draftTask = (title: string, why: string, hint: string, prompt: string, chat: Chat, draft: NonNullable<WriteTask['draft']>, rule: WriteTask['rule'], variants: Variant[]): W =>
  ({ screen: 'W1.qaralama', title, why, hint, prompt, placeholder: 'Cavabını yaz', chat, draft, rule, variants });

// u3d1_c08 (from): your answer to a new club member; drafted “I'm at Baku.” (the old option “at”).
const atDraft = (model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`${GREET}i(?:'m|’m|\s+am)\s+at\b` }, kind: 'preposition', short: '“at” e-poçtda @ deməkdir.',
    explain: ex(model, 'Haradan olduğunu deyəndə “from” gəlir.', `${model} — haradan; at — @ (e-poçtda).`, example) },
  { match: { pattern: String.raw`${GREET}i(?:'m|’m|\s+am)\s+is\b` }, kind: 'be', short: 'I’m-dan sonra “is” gəlmir.',
    explain: ex(model, 'I’m artıq “mən [ad]-am” deməkdir; haradan — from.', `${model} — düzdür; I'm is Baku. — olmur.`, example) },
  noFrom(model, example), noAm(model, example),
  other('Haradan olduğunu I’m from ilə yaz.', ex(model, 'Sual haradan olduğunu soruşur: I’m from + şəhər.', `${model} — haradan.`, example)),
];
// u3d2b_c05 (England without “the”): the role card says England; drafted “I'm from the England.”
const theDraft = (country: string, city: string, model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`\bfrom\s+the\s+(?:${country.toLowerCase()}|${city.toLowerCase()})\b` }, kind: 'article', short: `${country}-dən əvvəl “the” gəlmir.`,
    explain: ex(model, '“the” yalnız bəzi ölkələrdən əvvəl gəlir.', `${model} — “the”siz; I'm from the UK. — “the” ilə.`, example) },
  noFrom(model, example), noAm(model, example),
  other(`Sən ${country === 'England' ? 'İngiltərədən' : 'Türkiyədən'}sən. Bunu yaz.`, ex(model, 'Haradan olduğunu I’m from + ölkə ilə deyirsən.', `${model} — haradan.`, example), 'situation'),
];
// u3d3a_c05 (nationality after a country): drafted “I'm from Turkey. I'm Turkey.” — the country in the nationality's place.
const nationDraft = (country: string, nation: string, example: string): Variant[] => {
  const model = `I'm from ${country}. I'm ${nation}.`;
  return [
    { match: { pattern: String.raw`\bi(?:'m|’m|\s+am)\s+${country.toLowerCase()}\b` }, kind: 'meaning', short: `${country} ölkədir; I'm-dən sonra millət gəlir.`,
      explain: ex(model, `from-suz I'm-dən sonra millət gəlir: ${nation}.`, `I'm ${nation}. — millət; I'm from ${country}. — ölkə.`, example) },
    { match: { pattern: String.raw`\bfrom\s+${nation.toLowerCase()}\b` }, kind: 'meaning', short: '“from”dan sonra ölkə gəlir, millət yox.',
      explain: ex(model, `${nation} millətdir; “from”dan sonra ölkə gəlir.`, `I'm from ${country}. — ölkə; I'm ${nation}. — millət.`, example) },
    other('İki cümlə yaz: əvvəl ölkə, sonra millət.', ex(model, 'Birinci cümlə ölkəni, ikinci cümlə milləti deyir.', `I'm from ${country}. — ölkə; I'm ${nation}. — millət.`, example), 'missing'),
  ];
};
const nationRule = (country: string, nation: string): WriteTask['rule'] => ({ answers: [`I'm from ${country}. I'm ${nation}.`],
  pattern: String.raw`${GREET}i(?:'m|’m|\s+am)\s+from\s+${country.toLowerCase()}\s*[.!,]?\s*i(?:'m|’m|\s+am)\s+${nation.toLowerCase()}${END}${BACK}$` });
// u3d7_c11 (don't): the “No, I'm not.” of Are-questions drafted for a Do-question.
const doDraft = (yes: boolean, lang: string): Variant[] => {
  const model = yes ? 'Yes, I do.' : "No, I don't.", q = `Do you speak ${lang}?`;
  return [
    { match: { pattern: yes ? String.raw`^yes\s*,?\s*i(?:'m|’m|\s+am)\b` : String.raw`^no\s*,?\s*i(?:'m|’m|\s+am)\s+not\b` }, kind: 'do', short: `“${yes ? 'am' : "I'm not"}” ilə “Are you [millət]?” sualına cavab verilir.`,
      explain: ex(model, 'Sual “Do” ilə başlayıb, cavabda da “do” işlənir.', `${q} — ${model}; Are you ${lang}? — ${yes ? 'Yes, I am.' : "No, I'm not."}`, `${q} — ${model}`) },
    ...(yes ? [] : [{ match: { pattern: String.raw`^no\s*,?\s*i\s+not\b` }, kind: 'do' as const, short: 'I-dan sonra tək “not” qalmır.',
      explain: ex(model, 'Burada “not” “do” ilə birlikdə gəlir: don’t.', "No, I don't. — düzdür; No, I not. — olmur.", `${q} — ${model}`) }]),
    { match: { pattern: yes ? String.raw`^no\b` : String.raw`^yes\b` }, kind: 'situation', short: yes ? 'Sən bu dili bilirsən — cavab “bəli”dir.' : 'Sən bu dili bilmirsən — cavab “xeyr”dir.',
      explain: ex(model, yes ? 'Bu dili bilirsən: Yes, I do.' : 'Bu dili bilmirsən: No, I don’t.', `Yes, I do. — bəli; No, I don't. — xeyr.`, `${q} — ${model}`) },
    other(`Qısa cavab yaz: ${yes ? 'bəli' : 'xeyr'}.`, ex(model, 'Do ilə başlayan suala qısa cavab do ilə olur.', `${q} — ${model}`, `${q} — ${model}`)),
  ];
};
const doRule = (yes: boolean, lang: string): WriteTask['rule'] => yes
  ? { answers: ['Yes, I do.', `Yes, I do. I speak ${lang}.`], pattern: String.raw`^yes\s*,?\s*i\s+do${END}(?:\s*i\s+speak\s+(?:a\s+little\s+)?${lang.toLowerCase()}${END})?$` }
  : { answers: ["No, I don't.", `No, I don't speak ${lang}.`], pattern: String.raw`^no\s*,?\s*i\s+(?:don(?:'|’)?t|do\s+not)(?:\s+speak\s+${lang.toLowerCase()})?${END}(?:\s*sorry${END})?$` };

// ── W1.ilk (the learner opens the chat) ──
const firstTask = (title: string, why: string, hint: string, prompt: string, chat: Chat, rule: WriteTask['rule'], variants: Variant[]): W =>
  ({ screen: 'W1.ilk', title, why, hint, prompt, placeholder: 'Mesajını yaz', chat, rule, variants });
// u3d2b_c03 (the UK): a role-play introduction in a group chat.
const ukVariants = (example: string): Variant[] => [
  { match: { pattern: String.raw`\bfrom\s+uk\b` }, kind: 'article', short: 'UK-dən əvvəl kiçik bir söz çatmır.',
    explain: ex("I'm from the UK.", 'Bu ölkənin adı “the” ilə gəlir: the UK.', "I'm from the UK. — düzdür; I'm from UK. — olmur.", example) },
  noFrom("I'm from the UK.", example), noAm("I'm from the UK.", example),
  other('Rolundakı ölkəni yaz: Böyük Britaniya.', ex("I'm from the UK.", 'Haradan olduğunu I’m from + ölkə ilə deyirsən.', "I'm from the UK. — Böyük Britaniyadanam.", example), 'situation'),
];
const ukRule: WriteTask['rule'] = fromRule(String.raw`the\s+uk`, ["I'm from the UK.", "Hi! I'm from the UK."]);
// u3d5b_c06 / review (Is he / she …?): the question about someone else.
const isQuestion = (who: 'he' | 'she', what: string, model: string, example: string): Variant[] => {
  const other_ = who === 'he' ? 'she' : 'he';
  return [
    { match: { pattern: String.raw`${GREET}${who}\s+is\b` }, kind: 'question', short: 'Sualda Is əvvələ keçir.',
      explain: ex(model, 'Bəli/xeyr sualında is cümlənin əvvəlinə keçir.', `${model} — sual; ${model.replace(/^Is (he|she)/, (_m, p: string) => `${p[0].toUpperCase()}${p.slice(1)} is`).replace('?', '.')} — xəbər.`, example) },
    { match: { pattern: String.raw`${GREET}is\s+${other_}\b` }, kind: 'pronoun', short: `Soruşduğun ${who === 'he' ? 'kişidir' : 'qadındır'}.`,
      explain: ex(model, `${who === 'he' ? 'Kişi' : 'Qadın'} haqqında ${who} deyilir.`, `${who} — ${who === 'he' ? 'kişi' : 'qadın'}; ${other_} — ${other_ === 'he' ? 'kişi' : 'qadın'}.`, example) },
    { match: { pattern: String.raw`${GREET}(?:are|am)\s+${who}\b` }, kind: 'be', short: `${who === 'he' ? 'He' : 'She'} ilə is işlənir.`,
      explain: ex(model, `O (${who === 'he' ? 'kişi' : 'qadın'}) haqqında is deyilir.`, `${model} — düzdür.`, example) },
    other(`${what} soruş.`, ex(model, 'Bəli/xeyr sualı Is ilə başlayır.', model, example)),
  ];
};
// u3d7_c05 / review (Do you speak [dil]?): the learner asks first.
const speakAsk = (lang: string, country: string, example: string): Variant[] => {
  const model = `Do you speak ${lang}?`;
  return [
    { match: { pattern: String.raw`${GREET}are\s+you\s+speak` }, kind: 'do', short: 'Bu sualda “are” yox, “do” gəlir.',
      explain: ex(model, 'Danışmaq haqqında sual Do ilə başlayır.', `${model} — dil; Are you ${lang}? — millət.`, example) },
    { match: { pattern: String.raw`${GREET}you\s+speak\b` }, kind: 'question', short: 'Sual Do ilə başlayır.',
      explain: ex(model, 'Bu sualda Do ən əvvələ gəlir.', `${model} — sual; I speak ${lang}. — xəbər.`, example) },
    { match: { pattern: String.raw`\bspeak\s+${country.toLowerCase()}\b` }, kind: 'meaning', short: 'Dil ölkə adı deyil.',
      explain: ex(model, `Dilin adı millət sözü ilə eynidir: ${lang}.`, `${model} — dil; ${country} — ölkə.`, example) },
    other(`${lang === 'Russian' ? 'Rusca' : 'Fransızca'} bilib-bilmədiyini soruş.`, ex(model, 'Danışmaq haqqında sual Do you speak ilə başlayır.', model, example)),
  ];
};
const askRule = (re: string, answers: string[]): WriteTask['rule'] => ({ answers, pattern: String.raw`${GREET}${re}\s*\?*$` });

// ── W1.iki u3d6_c13: the old fields; the order mistake gets its kind ──
const c13 = oldCard<TwoTask>('u3d6_c13');
// The grader's whole-swap check knows only greeting / farewell (gradeTwo), so each field also names the other field's
// question: the swap is then caught per message, with kind order.
const orderVariant = (first: string, second: string): Variant => ({ match: { swapped: true }, kind: 'order', explain: {
  answers: `Əvvəl ${first}; sonra ${second}`, reason: 'İki sualın yeri dəyişib.', rule: 'Tapşırığın sırası ilə yaz.', example: `1. ${first} 2. ${second}` } });
const ASK = { askFrom: 'Where are you from?', askLive: 'Where do you live?' } as const;
const wrongSlot = (field: string, wrote: keyof typeof ASK, wanted: keyof typeof ASK, place: string): Variant => ({ field, match: { goal: wrote }, kind: 'order',
  short: `Bu sual o biri mesajındır. ${place} mesajda ${wanted === 'askFrom' ? 'haradan olduğunu' : 'harada yaşadığını'} soruş.`,
  explain: ex(ASK[wanted], 'İki sualın yeri dəyişib: tapşırığın sırası ilə yaz.', `${ASK.askFrom} — haradan; ${ASK.askLive} — harada yaşayır.`, ASK[wanted]) });

// ── R1.cavabsiz (a chat where one message got no answer) ──
type Line = { from: 'G' | 'B' | 'other'; name: string; text: string; face?: 'bun' };
const N = (name: string, text: string): Line => (name === 'Nora' ? { from: 'other', name, text, face: 'bun' } : { from: 'other', name, text });

// ── Pools (POOL_VE_REVIEW_XERITESI.csv): the old pool choices become written replies in a chat (W1.cavab / W1.qaralama). ──
const replyTask = (title: string, why: string, hint: string, prompt: string, chat: Chat, rule: WriteTask['rule'], variants: Variant[]): W =>
  ({ screen: 'W1.cavab', title, why, hint, prompt, placeholder: 'Cavabını yaz', chat, rule, variants });
const fromNation = (model: string, example: string): Variant => ({ match: { pattern: String.raw`\bfrom\s+(?:azerbaijani|turkish|russian|georgian|english|american|german|french)\b` }, kind: 'meaning',
  short: '“from”dan sonra ölkə gəlir, millət yox.', explain: ex(model, 'Azerbaijani millətdir; “from”dan sonra ölkə və ya şəhər gəlir.', "I'm from Azerbaijan. — ölkə; I'm Azerbaijani. — millət.", example) });
const fromMistakes = (model: string, example: string): Variant[] => [noFrom(model, example), noAm(model, example), fromNation(model, example)];
const meToo = (example: string): Variant[] => [
  { match: { pattern: String.raw`\byou\s+too\b` }, kind: 'meaning', short: 'You too — “sənə də”. Burada “mən də” lazımdır.',
    explain: ex('Me too!', 'Eyni şeyi sən də deyə bilərsənsə, Me too deyirsən.', 'Me too! — mən də; You too! — sənə də.', example) },
  { match: { pattern: String.raw`^(?:i(?:'m|’m|\s+am)?\s+too|too\s+me)\b` }, kind: 'literal', short: '“Mən də” ingiliscə iki sözdür: Me too.',
    explain: ex('Me too!', 'Azərbaycanca “mən də” deyirik, ingiliscə Me too.', 'Me too! — düzdür; I too. — olmur.', example) },
  other('Qısa yaz: sən də oradansan.', ex('Me too!', 'Eyni şeyi sən də deyə bilərsənsə, Me too deyirsən.', 'Me too! — mən də.', example)),
];
const meTooRule: WriteTask['rule'] = { answers: ['Me too!', 'Me too.'], pattern: String.raw`${GREET}(?:me\s*,?\s+too|i(?:'m|’m|\s+am)\s+from\s+(?:the\s+)?\p{L}+\s+too)${END}(?:\s*nice\s+to\s+meet\s+you${END})?$` };
const YES_AM = String.raw`^yes\s*,?\s*i\s+am${END}`;
const yesAm = (place: string, example: string): Variant[] => [
  { match: { pattern: String.raw`^yes\s*,?\s*i(?:'m|’m)\s*[.!]?$` }, kind: 'be', short: 'Qısa cavabın sonunda I’m olmur.',
    explain: ex('Yes, I am.', 'Cavab I-la bitəndə am qısalmır, ayrıca deyilir.', "Yes, I am. — düzdür; Yes, I'm. — olmur.", example) },
  { match: { pattern: String.raw`^yes\s*,?\s*you\b` }, kind: 'pronoun', short: 'Sual sənə verilib — özün haqqında cavab ver.',
    explain: ex('Yes, I am.', 'Sual “sən” haqqındadır; cavabda “mən” deyirsən: I am.', 'Yes, I am. — mən; Yes, you are. — sən.', example) },
  { match: { pattern: String.raw`^no\b` }, kind: 'situation', short: `Sən ${place} — cavab “bəli”dir.`,
    explain: ex('Yes, I am.', 'Sualdakı yer düzdür, qısa “bəli” cavabı lazımdır.', "Yes, I am. — bəli; No, I'm not. — xeyr.", example) },
  other('Qısa “bəli” cavabı yaz.', ex('Yes, I am.', 'Are you [ölkə / millət]? sualına qısa cavab: Yes, I am.', 'Yes, I am. — bəli.', example)),
];
const noNot = (place: string, example: string): Variant[] => [
  { match: { pattern: String.raw`^no\s*,?\s*i\s+not\b` }, kind: 'be', short: 'I-dan sonra am lazımdır: I’m not.',
    explain: ex("No, I'm not.", 'Azərbaycancada “deyiləm” bir sözdür, ingiliscə I am not, qısası I’m not.', "No, I'm not. — düzdür; No, I not. — olmur.", example) },
  { match: { pattern: String.raw`^yes\b` }, kind: 'situation', short: `Sən ${place} deyilsən — cavab “xeyr”dir.`,
    explain: ex("No, I'm not.", 'Sualdakı yer sənin yerin deyil: qısa “xeyr”.', "No, I'm not. — xeyr; Yes, I am. — bəli.", example) },
  other('Qısa “xeyr” cavabı yaz.', ex("No, I'm not.", 'Are you [ölkə / millət]? sualına qısa “xeyr”: No, I’m not.', "No, I'm not. — xeyr.", example)),
];
const noNotRule: WriteTask['rule'] = { answers: ["No, I'm not.", "No, I'm not. I'm from Azerbaijan."],
  pattern: String.raw`^no\s*,?\s*i(?:'m|’m|\s+am)\s+not${END}(?:\s*i(?:'m|’m|\s+am)\s+from\s+(?:azerbaijan|baku)${END})?$` };
const really = (example: string): Variant[] => [
  { match: { pattern: String.raw`^me\s+too\b` }, kind: 'meaning', short: 'Sən oradan deyilsən. Təəccübünü bildir.',
    explain: ex('Really?', 'Gözləmədiyin bir şey oxuyanda təəccüb bildirirsən.', 'Really? — təəccüb; Me too. — mən də.', example) },
  other('Təəccübünü bir sözlə bildir.', ex('Really?', 'Gözləmədiyin bir şey oxuyanda təəccüb bildirirsən.', 'Really? — təəccüb.', example)),
];
const reallyRule: WriteTask['rule'] = { answers: ['Really?', 'Really? Nice!'], pattern: String.raw`^really\s*[?!]*(?:\s*nice(?:\s+to\s+meet\s+you)?\s*!?)?$` };
const liveRule: WriteTask['rule'] = { answers: ['I live in Baku.', "I'm from Azerbaijan, but I live in Baku."],
  pattern: String.raw`^(?:(?:hi|hello)[,!.]?\s+)?(?:i(?:'m|’m|\s+am)\s+from\s+\p{L}+\s*[.,]?\s*(?:but\s+)?)?i\s+live\s+in\s+(?:baku|azerbaijan)(?:\s+too)?${END}(?:\s*and\s+you\s*\??)?$` };
const liveMistakes = (example: string): Variant[] => [
  { match: { pattern: String.raw`\blive\s+(?!in\b)(?:at\s+)?(?:baku|azerbaijan)\b` }, kind: 'preposition', short: 'Şəhərdən əvvəl “in” gəlir.',
    explain: ex('I live in Baku.', 'Şəhərdə yaşayırsan — “in”: Bakıda.', 'I live in Baku. — düzdür; I live Baku. — olmur.', example) },
  { match: { pattern: String.raw`^(?:i'?m|i am)\s+liv|^i\s+living\b` }, kind: 'be', short: 'Burada I-dan sonra birbaşa live gəlir.',
    explain: ex('I live in Baku.', '“yaşayıram” üçün I-dan sonra am lazım deyil: I live.', "I live in Baku. — düzdür; I'm live in Baku. — olmur.", example) },
  { match: { pattern: String.raw`^(?:i'?m|i am)\s+from\s+\p{L}+\s*[.!]?$` }, kind: 'situation', short: 'Sual harada yaşadığını soruşur, haradan olduğunu yox.',
    explain: ex('I live in Baku.', 'Where do you live? — harada yaşayırsan? Cavab: I live in + şəhər.', "I live in Baku. — harada; I'm from Baku. — haradan.", example) },
  other('Harada yaşadığını yaz: I live in + şəhər.', ex('I live in Baku.', 'Sual harada yaşadığını soruşur.', 'I live in Baku. — Bakıda yaşayıram.', example)),
];
const LITTLE = String.raw`^(?:yes\s*,?\s*(?:i\s+do\s*[.,]?\s*)?)?(?:i\s+speak\s+(?:a\s+little\s+LANG|LANG\s+a\s+little|a\s+little)|a\s+little(?:\s+LANG)?)${END}$`;
const littleRule = (lang: string): WriteTask['rule'] => ({ answers: [`Yes, I speak a little ${lang}.`, `I speak ${lang} a little.`, 'Yes, a little.'], pattern: LITTLE.replace(/LANG/g, lang.toLowerCase()) });
const littleMistakes = (lang: string, example: string): Variant[] => [
  { match: { pattern: String.raw`(?<!\ba\s)\blittle\b` }, kind: 'missing', short: '“bir az” iki sözdür: a little.',
    explain: ex(`I speak a little ${lang}.`, '“bir az” ingiliscə iki sözdür: a little.', `I speak a little ${lang}. — düzdür; I speak little ${lang}. — başqa məna verir.`, example) },
  { match: { pattern: String.raw`^(?:yes\s*,?\s*)?i(?:'m|’m|\s+am)\s+speak` }, kind: 'be', short: 'I speak deyilir, I’m lazım deyil.',
    explain: ex(`I speak a little ${lang}.`, 'Danışıram — I speak; am lazım deyil.', `I speak a little ${lang}. — düzdür; I'm speak a little — olmur.`, example) },
  other('Bir az bildiyini yaz.', ex(`I speak a little ${lang}.`, 'Az bilirsənsə, a little deyirsən.', `I speak a little ${lang}. — bir az bilirəm.`, example)),
];
const returnRule = (places: string, answers: string[]): WriteTask['rule'] => ({ answers,
  pattern: String.raw`${GREET}i(?:'m|’m|\s+am)\s+from\s+(?:${places})\s*[.!,]?\s*(?:and\s+you|where\s+are\s+you\s+from)\s*\??$` });
const returnMistakes = (model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`${GREET}i(?:'m|’m|\s+am)\s+from\s+\p{L}+${END}$` }, kind: 'missing', short: 'Cavab verdin. İndi onun da ölkəsini soruş.',
    explain: ex(model, 'Cavab verirsən, sonra sualı ona qaytarırsan.', `${model} — cavab və sual.`, example) },
  ...fromMistakes(model, example),
  other('Haradan olduğunu yaz, sonra onun da ölkəsini soruş.', ex(model, 'I’m from + yer, sonra And you?', model, example)),
];

export const unit3AScreens: Record<string, ScreenOverride> = {
  // ── Dərs 1 ──
  // W1.qaralama u3d1_c08 (old “Sözü tamamla” from / at / is): a new club member asks; your draft says “at”.
  // Review: the hostel lounge, your draft “I'm is Baku.” (the old review's “is”).
  u3d1_c08: {
    type: 'write', ...draftTask('Qaralamanı düzəlt', 'from — “-dan”: I’m from Baku.', 'Hər sözə bax: biri səhvdir.',
      'Dil klubunun çatında yeni üzv səndən soruşur. Sən Bakıdansan.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: 'Yeni üzv', from: 'other', lines: [{ from: 'other', text: 'Hi! Where are you from?' }], reply: 'Nice! 😊' },
      { text: "I'm at Baku.", kind: 'preposition' }, fromRule(String.raw`baku|azerbaijan`, ["I'm from Baku."]), atDraft("I'm from Baku.", "Where are you from? — I'm from Baku.")),
    review: draftTask('Qaralamanı düzəlt', 'from — “-dan”: I’m from Baku.', 'Hər sözə bax: biri səhvdir.',
      'Hostelin çatında yeni qonaq hamıdan soruşur. Sən Bakıdansan.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: 'Yeni qonaq', from: 'other', lines: [{ from: 'other', text: 'Hello! Where are you from?' }], reply: '👋 😊' },
      { text: "I'm is Baku.", kind: 'be' }, fromRule(String.raw`baku|azerbaijan`, ["I'm from Baku."]), atDraft("I'm from Baku.", "I'm from Baku. And you?")),
  },

  // ── Dərs 2 ──
  // W1.ilk u3d2b_c03 (old gap “I'm from ___ UK.”): a role play — you open the course's group chat for the game;
  // İlora reacts in the course group (a group's reaction is emoji only, from İlora or Lamir). Review: the language club, Lamir.
  u3d2b_c03: {
    type: 'write', ...firstTask('İlk mesaj', 'the UK — “the” atılmır.', 'Bu ölkənin adından əvvəl kiçik bir söz gəlir.',
      'Rol oyunu: dil kursunda hər kəs başqa ölkədən olan birini oynayır. Sən Böyük Britaniyadansan.\nKursun qrup çatına ilk mesajı sən yaz: haradan olduğunu de.',
      { partner: 'Kursun qrupu', from: 'other', lines: [], reply: '👋 😊', group: { members: 4, replyBy: { from: 'G', name: '{G}' } } },
      ukRule, ukVariants("Hi! I'm from the UK.")),
    review: firstTask('İlk mesaj', 'the UK — “the” atılmır.', 'Bu ölkənin adından əvvəl kiçik bir söz gəlir.',
      'Rol oyunu: dil klubunda bu gün hər kəs başqa ölkədən gələn qonağı oynayır. Sən Böyük Britaniyadansan.\nKlubun qrup çatına ilk mesajı sən yaz: haradan olduğunu de.',
      { partner: 'Dil klubu', from: 'other', lines: [], reply: '😄 👍', group: { members: 5, replyBy: { from: 'B', name: '{B}' } } },
      ukRule, ukVariants("Hello! I'm from the UK.")),
  },
  // W1.qaralama u3d2b_c05 (old “Seçim” I'm from England / the England / I'm England): a role play in the hostel chat.
  // Review: the train, Turkey, the draft without am (the old review's “I from Turkey.”).
  u3d2b_c05: {
    type: 'write', ...draftTask('Qaralamanı düzəlt', '“I’m from England.” — from var, the yoxdur.', 'Hər sözə bax: biri artıqdır.',
      'Rol oyunu: sən Londondansan, İngiltərədən. Hostelin çatında yeni qonaq soruşur.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: 'Yeni qonaq', from: 'other', lines: [{ from: 'other', text: 'Hi! What country are you from?' }], reply: 'Nice! 😊' },
      { text: "I'm from the England.", kind: 'article' }, fromRule(String.raw`england|london(?:\s*,\s*england)?`, ["I'm from England.", "I'm from London."]), theDraft('England', 'London', "I'm from England.", "What country are you from? — I'm from England.")),
    review: draftTask('Qaralamanı düzəlt', '“I’m from Turkey.” — I’m və from yerindədir.', 'Hər sözə bax: biri çatmır.',
      'Rol oyunu: sən İstanbuldansan, Türkiyədən. Qatarda tanış olduğun adam çatda soruşur.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: 'Yeni tanış', from: 'other', lines: [{ from: 'other', text: 'Hello! Where are you from?' }], reply: '👍' },
      { text: 'I from Turkey.', kind: 'be' }, fromRule(String.raw`turkey|istanbul(?:\s*,\s*turkey)?`, ["I'm from Turkey.", "I'm from Istanbul."]), theDraft('Turkey', 'Istanbul', "I'm from Turkey.", "Where are you from? — I'm from Turkey.")),
  },
  // R1.cavabsiz u3d2a_c16 (old “Cavab cütü” What country are you from? / Me too / How are you?): the hostel group chat — the
  // country question is left unanswered. Review: the airport group — Lamir's question is the one left.
  u3d2a_c16: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan sual',
    why: 'Yeni qonaq “What country are you from?” soruşdu, amma ona heç kim cavab verməyib.',
    hint: 'Hər suala kim cavab verib, yoxla.',
    prompt: 'Hostelin qrup çatında tanışlıq gedir.\nBir sual cavabsız qalıb. Onu tap və toxun.',
    chatPick: { group: 'Hostel', members: 4, lines: [
      N('Yeni qonaq', 'Hi! What country are you from?'),
      N('Ali', 'Hello! How are you?'),
      { from: 'G', name: '{G}', text: "I'm fine, thanks." },
    ] },
    options: ['Hi! What country are you from?', 'Hello! How are you?', "I'm fine, thanks."], answer: 'Hi! What country are you from?',
    fewerDrop: ["I'm fine, thanks."],
    variants: [
      pick('Hello! How are you?', '{G} halını deyib: bu suala cavab var.', ex('Yeni qonaq — Hi! What country are you from?', 'Ali halı soruşdu, {G} “I’m fine, thanks.” yazdı. Ölkə sualına isə heç kim cavab verməyib.', 'What country are you from? — haradansan? Cavab gözləyir.', "What country are you from? — I'm from Azerbaijan."), 'reply'),
      pick("I'm fine, thanks.", '{G:gen} mesajı cavabdır, sual deyil.', ex('Yeni qonaq — Hi! What country are you from?', '{G:gen} mesajı Alinin sualına cavabdır. Cavabsız qalan yeni qonağın ölkə sualıdır.', 'What country are you from? — haradansan? Cavab gözləyir.', "What country are you from? — I'm from Azerbaijan."), 'reply'),
    ],
    review: {
      title: 'Cavabsız qalan sual', screen: 'R1.cavabsiz',
      why: '{B} “How are you?” soruşdu, amma ona heç kim cavab verməyib.',
      hint: 'Hər suala kim cavab verib, yoxla.',
      prompt: 'Hava limanında uçuşu gözləyənlərin qrup çatı.\nBir sual cavabsız qalıb. Onu tap və toxun.',
      chatPick: { group: 'Uçuş', members: 4, lines: [
        N('Ali', 'What country are you from?'),
        N('Yeni qonaq', "I'm from Georgia."),
        { from: 'B', name: '{B}', text: 'Hi! How are you?' },
      ] },
      options: ['What country are you from?', "I'm from Georgia.", 'Hi! How are you?'], answer: 'Hi! How are you?',
      fewerDrop: ["I'm from Georgia."],
      variants: [
        pick('What country are you from?', 'Bu suala cavab var: yeni qonaq ölkəsini dedi.', ex('{B} — Hi! How are you?', 'Ali ölkəni soruşdu, yeni qonaq “I’m from Georgia.” yazdı. {B:gen} sualına isə heç kim cavab verməyib.', 'How are you? — necəsən? Cavab gözləyir.', "How are you? — I'm fine, thanks."), 'reply'),
        pick("I'm from Georgia.", 'Bu mesaj cavabdır, sual deyil.', ex('{B} — Hi! How are you?', 'Yeni qonağın mesajı Alinin sualına cavabdır. Cavabsız qalan {B:gen} sualıdır.', 'How are you? — necəsən? Cavab gözləyir.', "How are you? — I'm fine, thanks."), 'reply'),
      ],
    },
  },

  // ── Dərs 3 ──
  // W1.qaralama u3d3a_c05 (old gap “I'm from Turkey. I'm ___.”): a role play at the hostel reception; review: your own
  // nationality to a train neighbour.
  u3d3a_c05: {
    type: 'write', ...draftTask('Qaralamanı düzəlt', 'Turkey — ölkə, Turkish — millət.', 'Birinci cümlə ölkəni deyir, ikinci cümlə başqa şeyi.',
      'Rol oyunu: sən Türkiyədənsən. Hostel çatda haradan olduğunu soruşur.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: 'Hostel', from: 'other', lines: [{ from: 'other', text: 'Hello! Where are you from?' }], reply: '👍' },
      { text: "I'm from Turkey. I'm Turkey.", kind: 'meaning' }, nationRule('Turkey', 'Turkish'), nationDraft('Turkey', 'Turkish', "I'm from Turkey. I'm Turkish.")),
    review: draftTask('Qaralamanı düzəlt', 'Azerbaijan — ölkə, Azerbaijani — millət.', 'Birinci cümlə ölkəni deyir, ikinci cümlə başqa şeyi.',
      'Qatarda qonşu sərnişinlə tanış oldun, o sənə yazır.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: 'Yeni qonaq', from: 'other', lines: [{ from: 'other', text: "I'm from Georgia. I'm Georgian. And you?" }], reply: '😊' },
      { text: "I'm from Azerbaijan. I'm Azerbaijan.", kind: 'meaning' }, nationRule('Azerbaijan', 'Azerbaijani'), nationDraft('Azerbaijan', 'Azerbaijani', "I'm from Azerbaijan. I'm Azerbaijani.")),
  },
  // R1.kime u3d3a_c07 (old “Kim nə dedi?” nationality meanings): at the hostel reception your replies are on cards; Ali
  // says his nationality and asks yours (only one card names a nationality or place, so no card fits two people), Nora
  // says a kind word, the woman with glasses comes in. Review: the train, other roles.
  u3d3a_c07: {
    type: 'drag', screen: 'R1.kime', title: 'Kartları qonaqlara ver',
    why: 'Millətini deyib “And you?” soruşana millətinlə cavab verilir.',
    hint: 'Qonağa bax: millətini deyir, xoş söz deyir, yoxsa gəlir?',
    prompt: 'Hostelin resepsiyasında qonaqlar səninlə tanış olur. Sən azərbaycanlısan. Cavablarını kartlara yazmısan.\nHər kartı uyğun qonağa ver.',
    people: [{ id: 'ali', label: 'Ali' }, { id: 'nora', label: 'Nora' }, { id: 'glasses', label: 'Yeni tanış' }],
    guests: { ali: { art: 'curly', says: "I'm Turkish. And you?" }, nora: { art: 'bun', says: 'Nice to meet you!' }, glasses: { art: 'glasses', door: 'in' } },
    chips: ["I'm Azerbaijani.", 'You too!', 'Hello!'],
    answers: { ali: "I'm Azerbaijani.", nora: 'You too!', glasses: 'Hello!' },
    helpPlace: 'glasses',
    variants: [
      fieldOf('ali', 'Ali millətini deyib və səndən də soruşur. Ona millətini de.',
        ex("Ali — I'm Azerbaijani.", '“I’m Turkish. And you?” — o türkdür və sənin millətini soruşur.', "I'm Azerbaijani. — millət; I'm from Azerbaijan. — ölkə.", "I'm Turkish. And you? — I'm Azerbaijani."), 'reply'),
      fieldOf('nora', 'Nora xoş söz deyir. Xoş sözə qısa cavab verilir.',
        ex('Nora — You too!', '“Nice to meet you!” sözünə “You too!” ilə cavab verilir.', 'You too! — sənə də.', 'Nice to meet you! — You too!'), 'reply'),
      fieldOf('glasses', 'Bu qonaq qapıdan indicə girir. Gələnə ilk deyilən söz lazımdır.',
        ex('Yeni tanış — Hello!', 'Gələn adamı əvvəl salamlayırlar.', 'Hello! — gələnə ilk söz.', 'Hello!'), 'reply'),
    ],
    review: {
      title: 'Kartları qonaqlara ver', screen: 'R1.kime',
      why: 'Millətini deyib “And you?” soruşana millətinlə cavab verilir.',
      hint: 'Adama bax: millətini deyir, xoş söz deyir, yoxsa gedir?',
      prompt: 'Qatarda yol yoldaşları səninlə tanış olur. Sən azərbaycanlısan. Cavablarını yenə kartlara yazmısan.\nHər kartı uyğun adama ver.',
      people: [{ id: 'nora', label: 'Nora' }, { id: 'glasses', label: 'Yeni tanış' }, { id: 'ali', label: 'Ali' }],
      guests: { nora: { art: 'bun', door: 'out' }, glasses: { art: 'glasses', says: 'Nice to meet you!' }, ali: { art: 'curly', says: "I'm from Turkey. I'm Turkish. And you?" } },
      chips: ['Bye!', 'You too!', "I'm Azerbaijani."],
      answers: { nora: 'Bye!', glasses: 'You too!', ali: "I'm Azerbaijani." },
      helpPlace: 'nora',
      variants: [
        fieldOf('nora', 'Nora çantası ilə gedir. Gedənə sağollaşırlar.',
          ex('Nora — Bye!', 'Gedən adama sağollaşma sözü deyilir.', 'Bye! — görüşənədək.', 'Bye!'), 'reply'),
        fieldOf('glasses', 'Bu qonaq xoş söz deyir. Xoş sözə qısa cavab verilir.',
          ex('Yeni tanış — You too!', '“Nice to meet you!” sözünə “You too!” ilə cavab verilir.', 'You too! — sənə də.', 'Nice to meet you! — You too!'), 'reply'),
        fieldOf('ali', 'Ali millətini deyib və səndən də soruşur. Ona millətini de.',
          ex("Ali — I'm Azerbaijani.", 'Ali “I’m Turkish” deyib, sonra “And you?” soruşur: sənin millətin.', "I'm Azerbaijani. — millət; I'm from Azerbaijan. — ölkə.", "I'm Turkish. And you? — I'm Azerbaijani."), 'reply'),
      ],
    },
  },
  // R1.cavabsiz u3d3a_c12 (old “Söhbəti sırala” at the reception): the hostel group — a new guest's “And you?” after their
  // nationality got no answer. Review: the passport queue chat — the country question is left.
  u3d3a_c12: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan sual',
    why: 'Yeni qonaq millətini deyib “And you?” soruşdu, amma ona heç kim cavab verməyib.',
    hint: 'Hər suala kim cavab verib, yoxla.',
    prompt: 'Hostelin qrup çatında qonaqlar tanış olur.\nBir sual cavabsız qalıb. Onu tap və toxun.',
    chatPick: { group: 'Hostel', members: 4, lines: [
      N('Ali', 'Hi! Where are you from?'),
      { from: 'B', name: '{B}', text: "I'm from Baku. I'm Azerbaijani." },
      N('Yeni qonaq', "I'm Georgian. And you?"),
    ] },
    options: ['Hi! Where are you from?', "I'm from Baku. I'm Azerbaijani.", "I'm Georgian. And you?"], answer: "I'm Georgian. And you?",
    fewerDrop: ["I'm from Baku. I'm Azerbaijani."],
    variants: [
      pick('Hi! Where are you from?', '{B} cavab verib: Bakıdandır.', ex("Yeni qonaq — I'm Georgian. And you?", 'Ali soruşdu, {B} “I’m from Baku.” yazdı. Yeni qonağın “And you?” sualına isə cavab yoxdur.', 'And you? — bəs sən? Cavab gözləyir.', "I'm Georgian. And you? — I'm Azerbaijani."), 'reply'),
      pick("I'm from Baku. I'm Azerbaijani.", '{B:gen} mesajı cavabdır, sual deyil.', ex("Yeni qonaq — I'm Georgian. And you?", '{B:gen} mesajı Alinin sualına cavabdır. Cavabsız qalan yeni qonağın sualıdır.', 'And you? — bəs sən? Cavab gözləyir.', "I'm Georgian. And you? — I'm Azerbaijani."), 'reply'),
    ],
    review: {
      title: 'Cavabsız qalan sual', screen: 'R1.cavabsiz',
      why: '{G} “Where are you from?” soruşdu, amma ona heç kim cavab verməyib.',
      hint: 'Hər suala kim cavab verib, yoxla.',
      prompt: 'Pasport nəzarətinin növbəsində sərnişinlər çatda yazışır.\nBir sual cavabsız qalıb. Onu tap və toxun.',
      chatPick: { group: 'Növbə', members: 4, lines: [
        { from: 'G', name: '{G}', text: 'Hello! Where are you from?' },
        N('Yeni qonaq', 'Nice to meet you!'),
        N('Nora', 'You too!'),
      ] },
      options: ['Hello! Where are you from?', 'Nice to meet you!', 'You too!'], answer: 'Hello! Where are you from?',
      fewerDrop: ['You too!'],
      variants: [
        pick('Nice to meet you!', 'Bu, sual deyil — xoş sözdür, Nora da cavab verib.', ex('{G} — Hello! Where are you from?', 'Yeni qonaq “Nice to meet you!” yazdı, Nora “You too!” cavab verdi. {G:gen} sualına isə heç kim cavab verməyib.', 'Where are you from? — haradansan? Cavab gözləyir.', "Where are you from? — I'm from Baku."), 'reply'),
        pick('You too!', 'Noranın mesajı cavabdır, sual deyil.', ex('{G} — Hello! Where are you from?', 'Noranın mesajı xoş sözə cavabdır. Cavabsız qalan {G:gen} sualıdır.', 'Where are you from? — haradansan? Cavab gözləyir.', "Where are you from? — I'm from Baku."), 'reply'),
      ],
    },
  },

  // ── Dərs 4 ──
  // W1.cavab u3d4_c10, u3d4_c15: the old cards word for word in the chat; the reaction is new.
  u3d4_c10: replyOver('u3d4_c10', '😄', '😊'),
  u3d4_c15: replyOver('u3d4_c15', 'Me too!', 'Me too!'),
  // R1.kime u3d4_c14 (old “Kim nə dedi?” Are you from [ölkə]? / Yes, I am / Where are you from?): in the hostel kitchen people
  // ask you; your replies are on cards. Review: the train, other questions and cards.
  u3d4_c14: {
    type: 'drag', screen: 'R1.kime', title: 'Kartları ver',
    why: 'Are you [ölkə / millət]? sualına Yes, I am / No, I’m not, Where are you from? sualına yer.',
    hint: 'Sual necə başlayır: Are you, yoxsa Where?',
    prompt: 'Hostelin mətbəxində səndən soruşurlar. Sən azərbaycanlısan, Bakıdansan.\nCavablarını kartlara yazmısan. Hər kartı soruşana ver.',
    people: [{ id: 'nora', label: 'Nora' }, { id: 'ali', label: 'Ali' }, { id: 'glasses', label: 'Yeni tanış' }],
    guests: { nora: { art: 'bun', says: 'Are you from Baku?' }, ali: { art: 'curly', says: 'Where are you from?' }, glasses: { art: 'glasses', says: 'Are you Turkish?' } },
    chips: ['Yes, I am.', "I'm from Baku.", "No, I'm not."],
    answers: { nora: 'Yes, I am.', ali: "I'm from Baku.", glasses: "No, I'm not." },
    helpPlace: 'ali',
    variants: [
      fieldOf('nora', 'Nora “Are you from Baku?” soruşur. Sən Bakıdansan — qısa “bəli”.',
        ex('Nora — Yes, I am.', 'Are you [ölkə / millət]? sualına qısa cavab: Yes, I am.', 'Yes, I am. — bəli; No, I’m not. — xeyr.', 'Are you from Baku? — Yes, I am.'), 'reply'),
      fieldOf('ali', 'Ali haradan olduğunu soruşur. Ona yerini de.',
        ex("Ali — I'm from Baku.", 'Where are you from? sualına bəli/xeyr ilə cavab verilmir: yeri deyirsən.', "Where are you from? — I'm from Baku.", "Where are you from? — I'm from Baku."), 'reply'),
      fieldOf('glasses', 'Bu qonaq türk olub-olmadığını soruşur. Sən türk deyilsən.',
        ex("Yeni tanış — No, I'm not.", 'Sən azərbaycanlısan: Are you Turkish? sualına “xeyr”.', "No, I'm not. — xeyr; Yes, I am. — bəli.", "Are you Turkish? — No, I'm not."), 'reply'),
    ],
    review: {
      title: 'Kartları ver', screen: 'R1.kime',
      why: 'Are you [ölkə / millət]? sualına Yes, I am / No, I’m not, Where are you from? sualına yer.',
      hint: 'Sual necə başlayır: Are you, yoxsa Where?',
      prompt: 'Qatarda yol yoldaşları səndən soruşur. Sən azərbaycanlısan, Bakıdansan.\nCavablarını kartlara yazmısan. Hər kartı soruşana ver.',
      people: [{ id: 'glasses', label: 'Yeni tanış' }, { id: 'nora', label: 'Nora' }, { id: 'ali', label: 'Ali' }],
      guests: { glasses: { art: 'glasses', says: 'Are you Azerbaijani?' }, nora: { art: 'bun', says: 'Are you from Georgia?' }, ali: { art: 'curly', says: 'What country are you from?' } },
      chips: ["No, I'm not.", "I'm from Azerbaijan.", 'Yes, I am.'],
      answers: { glasses: 'Yes, I am.', nora: "No, I'm not.", ali: "I'm from Azerbaijan." },
      helpPlace: 'ali',
      variants: [
        fieldOf('glasses', 'Bu qonaq azərbaycanlı olub-olmadığını soruşur. Sən azərbaycanlısan.',
          ex('Yeni tanış — Yes, I am.', 'Are you Azerbaijani? sualına qısa “bəli”: Yes, I am.', 'Yes, I am. — bəli; No, I’m not. — xeyr.', 'Are you Azerbaijani? — Yes, I am.'), 'reply'),
        fieldOf('nora', 'Nora Gürcüstandan olub-olmadığını soruşur. Sən oradan deyilsən.',
          ex("Nora — No, I'm not.", 'Sən Azərbaycandansan: Are you from Georgia? sualına “xeyr”.', "No, I'm not. — xeyr; Yes, I am. — bəli.", "Are you from Georgia? — No, I'm not."), 'reply'),
        fieldOf('ali', 'Ali ölkəni soruşur. Ona ölkəni de.',
          ex("Ali — I'm from Azerbaijan.", 'What country are you from? sualına ölkəni deyirsən.', "What country are you from? — I'm from Azerbaijan.", "What country are you from? — I'm from Azerbaijan."), 'reply'),
      ],
    },
  },
  // R1.kime u3d4_c13 (old “Söhbəti sırala” Are you from Turkey? — No … Really? Me too!): your cards for the hostel kitchen:
  // a surprise (Ali is from Turkey — his canon), a short no and a greeting. Nora and the woman with glasses get no fact.
  // Review: the train carriage, other lines.
  u3d4_c13: {
    type: 'drag', screen: 'R1.kime', title: 'Kartları ver',
    why: 'Təəccübə Really?, Are you [ölkə / millət]? sualına qısa cavab, gələnə salam.',
    hint: 'Hər adamın sözünü sonuna qədər oxu.',
    prompt: 'Hostelin mətbəxindəsən. Sən azərbaycanlısan, Bakıdansan.\nCavablarını kartlara yazmısan. Hər kartı uyğun adama ver.',
    people: [{ id: 'ali', label: 'Ali' }, { id: 'nora', label: 'Nora' }, { id: 'glasses', label: 'Yeni tanış' }],
    guests: { ali: { art: 'curly', says: "I'm from Turkey!" }, nora: { art: 'bun', door: 'in' }, glasses: { art: 'glasses', says: 'Hi! Are you from Turkey?' } },
    chips: ["No, I'm not.", 'Really?', 'Hello!'],
    answers: { ali: 'Really?', nora: 'Hello!', glasses: "No, I'm not." },
    helpPlace: 'nora',
    variants: [
      fieldOf('ali', 'Ali Türkiyədəndir — bu sənin üçün yeni xəbərdir. Təəccüblə cavab ver.',
        ex('Ali — Really?', 'Gözləmədiyin xəbərə Really? deyirsən.', 'Really? — təəccüb; Me too! — mən də.', "I'm from Turkey! — Really?"), 'reply'),
      fieldOf('nora', 'Nora mətbəxə indicə girir. Gələnə ilk deyilən söz lazımdır.',
        ex('Nora — Hello!', 'Gələn adamı əvvəl salamlayırlar.', 'Hello! — gələnə ilk söz.', 'Hello!'), 'reply'),
      fieldOf('glasses', 'Bu qonaq Türkiyədən olub-olmadığını soruşur. Sən oradan deyilsən.',
        ex("Yeni tanış — No, I'm not.", 'Are you from Turkey? sualına qısa “xeyr”: No, I’m not.', "No, I'm not. — xeyr; Yes, I am. — bəli.", "Are you from Turkey? — No, I'm not."), 'reply'),
    ],
    review: {
      title: 'Kartları ver', screen: 'R1.kime',
      why: 'Təəccübə Really?, Are you [ölkə / millət]? sualına qısa cavab, xoş sözə You too!',
      hint: 'Hər adamın sözünü sonuna qədər oxu.',
      prompt: 'Qatar vaqonunda yol yoldaşlarınla tanış olursan. Sən azərbaycanlısan, Bakıdansan.\nCavablarını kartlara yazmısan. Hər kartı uyğun adama ver.',
      people: [{ id: 'glasses', label: 'Yeni tanış' }, { id: 'ali', label: 'Ali' }, { id: 'nora', label: 'Nora' }],
      guests: { glasses: { art: 'glasses', says: 'Excuse me. Are you from Baku?' }, ali: { art: 'curly', says: "I'm from Turkey." }, nora: { art: 'bun', says: 'Nice to meet you!' } },
      chips: ['You too!', 'Yes, I am.', 'Really?'],
      answers: { glasses: 'Yes, I am.', ali: 'Really?', nora: 'You too!' },
      helpPlace: 'nora',
      variants: [
        fieldOf('glasses', 'Bu qonaq Bakıdan olub-olmadığını soruşur. Sən Bakıdansan.',
          ex('Yeni tanış — Yes, I am.', 'Are you from Baku? sualına qısa “bəli”: Yes, I am.', 'Yes, I am. — bəli; Really? — təəccüb.', 'Are you from Baku? — Yes, I am.'), 'reply'),
        fieldOf('ali', 'Ali Türkiyədəndir — bu sənin üçün yeni xəbərdir. Təəccüblə cavab ver.',
        ex('Ali — Really?', 'Gözləmədiyin xəbərə Really? deyirsən.', 'Really? — təəccüb; You too! — sənə də.', "I'm from Turkey. — Really?"), 'reply'),
        fieldOf('nora', 'Nora xoş söz deyir. Xoş sözə qısa cavab verilir.',
          ex('Nora — You too!', '“Nice to meet you!” sözünə “You too!” ilə cavab verilir.', 'You too! — sənə də; Really? — təəccüb.', 'Nice to meet you! — You too!'), 'reply'),
      ],
    },
  },

  // ── Dərs 5 ──
  // W1.ilk u3d5b_c06 (old tiles “Is he from Russia?”): after the video call you ask İlora about the man on the screen.
  // Review: you ask Lamir about the woman in the hostel kitchen.
  u3d5b_c06: {
    type: 'write', ...firstTask('İlk mesaj', 'Sualda Is əvvəldədir.', 'Bəli/xeyr sualında hansı söz birinci gəlir?',
      'Video zəngdə {G} ilə danışdın, ekranda bir kişi də var idi. Sən onun Rusiyadan olduğunu düşünürsən.\nİlk mesajı sən yaz: {G:dat} bunu soruş.',
      { partner: '{G}', from: 'G', lines: [], reply: 'Yes! 😊' },
      askRule(String.raw`is\s+he\s+(?:from\s+russia|russian)`, ['Is he from Russia?', 'Is he Russian?']), isQuestion('he', 'Kişinin Rusiyadan olub-olmadığını', 'Is he from Russia?', 'Is he from Russia? — Yes, he is.')),
    review: firstTask('İlk mesaj', 'Sualda Is əvvəldədir.', 'Bəli/xeyr sualında hansı söz birinci gəlir?',
      'Hostelin mətbəxində bir qadın var, {B} onu tanıyır. Sən onun fransız olduğunu düşünürsən.\nİlk mesajı sən yaz: {B:dat} bunu soruş.',
      { partner: '{B}', from: 'B', lines: [], reply: 'Yes! 👍' },
      askRule(String.raw`is\s+she\s+(?:french|from\s+france)`, ['Is she French?', 'Is she from France?']), isQuestion('she', 'Qadının fransız olub-olmadığını', 'Is she French?', 'Is she French? — Yes, she is.')),
  },
  // R1.cavabsiz u3d5b_c15 (old “Kim nə dedi?” Where's he from? / Is she Turkish?): the hostel kitchen chat — a question
  // about a woman got no answer. Review: the video-call chat — the question about a man is left.
  u3d5b_c15: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan sual',
    why: 'Yeni qonaq “Is she Turkish?” soruşdu, amma ona heç kim cavab verməyib.',
    hint: 'Hər suala kim cavab verib, yoxla.',
    prompt: 'Hostelin mətbəxinin çatında qonaqlar yeni gələnlər haqqında yazışır.\nBir sual cavabsız qalıb. Onu tap və toxun.',
    chatPick: { group: 'Mətbəx', members: 4, lines: [
      { from: 'B', name: '{B}', text: "Where's he from?" },
      N('Ali', "He's from Iran."),
      N('Yeni qonaq', 'Is she Turkish?'),
    ] },
    options: ["Where's he from?", "He's from Iran.", 'Is she Turkish?'], answer: 'Is she Turkish?',
    fewerDrop: ["He's from Iran."],
    variants: [
      pick("Where's he from?", 'Ali cavab verib: o, İrandandır.', ex('Yeni qonaq — Is she Turkish?', '{B} kişi haqqında soruşdu, Ali “He’s from Iran.” yazdı. Qadın haqqında sual isə cavabsız qalıb.', 'Is she Turkish? — o türkdürmü? Cavab gözləyir.', 'Is she Turkish? — Yes, she is.'), 'reply'),
      pick("He's from Iran.", 'Alinin mesajı cavabdır, sual deyil.', ex('Yeni qonaq — Is she Turkish?', 'Alinin mesajı {B:gen} sualına cavabdır. Cavabsız qalan qadın haqqında sualdır.', 'Is she Turkish? — o türkdürmü? Cavab gözləyir.', 'Is she Turkish? — Yes, she is.'), 'reply'),
    ],
    review: {
      title: 'Cavabsız qalan sual', screen: 'R1.cavabsiz',
      why: '{G} “Is he from Russia?” soruşdu, amma ona heç kim cavab verməyib.',
      hint: 'Hər suala kim cavab verib, yoxla.',
      prompt: 'Video zəngdən sonra iştirakçılar çatda yazışır.\nBir sual cavabsız qalıb. Onu tap və toxun.',
      chatPick: { group: 'Video zəng', members: 4, lines: [
        N('Nora', "Where's she from?"),
        N('Yeni qonaq', "She's from Georgia."),
        { from: 'G', name: '{G}', text: 'Is he from Russia?' },
      ] },
      options: ["Where's she from?", "She's from Georgia.", 'Is he from Russia?'], answer: 'Is he from Russia?',
      fewerDrop: ["She's from Georgia."],
      variants: [
        pick("Where's she from?", 'Bu suala cavab var: o, Gürcüstandandır.', ex('{G} — Is he from Russia?', 'Nora qadın haqqında soruşdu, yeni qonaq “She’s from Georgia.” yazdı. {G:gen} kişi haqqında sualı isə cavabsız qalıb.', 'Is he from Russia? — o Rusiyadandırmı? Cavab gözləyir.', 'Is he from Russia? — Yes, he is.'), 'reply'),
        pick("She's from Georgia.", 'Bu mesaj cavabdır, sual deyil.', ex('{G} — Is he from Russia?', 'Yeni qonağın mesajı Noranın sualına cavabdır. Cavabsız qalan {G:gen} sualıdır.', 'Is he from Russia? — o Rusiyadandırmı? Cavab gözləyir.', 'Is he from Russia? — Yes, he is.'), 'reply'),
      ],
    },
  },

  // ── Dərs 6 ──
  // W1.cavab u3d6_c16: the old card word for word; its chat already has its reactions.
  u3d6_c16: replyOver('u3d6_c16', 'Nice!', 'OK, thanks!'),
  // W1.iki u3d6_c13: the old two-message thread on the W1 screen; the order mistake carries its kind. Review: the city
  // tour group, a new member (another order of the two questions).
  u3d6_c13: {
    type: 'two', screen: 'W1.iki', title: c13.title, why: c13.why, hint: c13.hint, prompt: c13.prompt, fields: c13.fields, thread: c13.thread,
    variants: [orderVariant(ASK.askFrom, ASK.askLive), wrongSlot('u3d6_c13a', 'askLive', 'askFrom', 'Birinci'), wrongSlot('u3d6_c13b', 'askFrom', 'askLive', 'İkinci'), ...c13.variants],
    review: {
      screen: 'W1.iki', title: c13.review.title, why: c13.review.why, hint: c13.review.hint, prompt: c13.review.prompt, fields: c13.review.fields,
      thread: { partner: 'Yeni üzv', from: 'other', lines: [{ from: 'other', text: 'Hello! 👋' }], pills: ['Bu gün · 10:05', '10:06'], replies: ['🙂', '👍'] },
      variants: [orderVariant(ASK.askLive, ASK.askFrom), wrongSlot('u3d6_c13b', 'askFrom', 'askLive', 'Birinci'), wrongSlot('u3d6_c13a', 'askLive', 'askFrom', 'İkinci'), ...c13.review.variants],
    },
  },

  // ── Dərs 7 ──
  // W1.ilk u3d7_c05 (old tiles “Do you speak Russian?”): you write first to Lamir; review: the language club's group chat.
  u3d7_c05: {
    type: 'write', ...firstTask('İlk mesaj', 'Danışmaq haqqında sual “Do” ilə başlayır.', 'Bu dərsin sualı hansı kiçik sözlə başlayır?',
      'Sabah kursa rus qonaq gəlir. {B} rusca bilirmi? Bunu bilmirsən.\nİlk mesajı sən yaz: ondan soruş.',
      { partner: '{B}', from: 'B', lines: [], reply: 'Yes, I do. 👍' },
      askRule(String.raw`do\s+you\s+speak\s+russian`, ['Do you speak Russian?']), speakAsk('Russian', 'Russia', 'Do you speak Russian? — Yes, I do.')),
    review: firstTask('İlk mesaj', 'Danışmaq haqqında sual “Do” ilə başlayır.', 'Bu dərsin sualı hansı kiçik sözlə başlayır?',
      'Dil klubuna fransız qonaqlar gələcək. Klubda kim fransızca bilir?\nKlubun qrup çatına ilk mesajı sən yaz: hamıdan soruş.',
      { partner: 'Dil klubu', from: 'other', lines: [], reply: '🤷 🙂', group: { members: 5, replyBy: { from: 'G', name: '{G}' } } },
      askRule(String.raw`do\s+you\s+speak\s+french`, ['Do you speak French?']), speakAsk('French', 'France', 'Do you speak French? — Yes, I do.')),
  },
  // R1.cavabsiz u3d7_c07 (old “Cavab cütü” Do you speak Turkish? / Are you Turkish? / Where are you from?): the language
  // exchange table's chat — the Do-question got no answer. Review: the hostel kitchen chat.
  u3d7_c07: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan sual',
    why: '{B} “Do you speak Turkish?” soruşdu, amma ona heç kim cavab verməyib.',
    hint: 'Hər suala kim cavab verib, yoxla.',
    prompt: 'Dil mübadiləsi masasının çatında suallar var.\nBir sual cavabsız qalıb. Onu tap və toxun.',
    chatPick: { group: 'Dil masası', members: 4, lines: [
      { from: 'B', name: '{B}', text: 'Do you speak Turkish?' },
      N('Nora', 'Are you Turkish?'),
      N('Yeni qonaq', "No, I'm not."),
    ] },
    options: ['Do you speak Turkish?', 'Are you Turkish?', "No, I'm not."], answer: 'Do you speak Turkish?',
    fewerDrop: ["No, I'm not."],
    variants: [
      pick('Are you Turkish?', '“No, I’m not.” bu suala cavabdır.', ex('{B} — Do you speak Turkish?', 'Are you [ölkə / millət]? sualına I’m not ilə cavab verilir. Do you speak [dil]? sualı isə don’t / do istəyir — ona cavab yoxdur.', "Are you Turkish? — No, I'm not.; Do you speak Turkish? — No, I don't.", "Do you speak Turkish? — Yes, I do."), 'reply'),
      pick("No, I'm not.", 'Bu mesaj cavabdır, sual deyil.', ex('{B} — Do you speak Turkish?', 'Yeni qonağın mesajı Noranın sualına cavabdır. Cavabsız qalan {B:gen} sualıdır.', "Do you speak Turkish? — Yes, I do. / No, I don't.", "Do you speak Turkish? — Yes, I do."), 'reply'),
    ],
    review: {
      title: 'Cavabsız qalan sual', screen: 'R1.cavabsiz',
      why: 'Yeni qonaq “Are you from Iran?” soruşdu, amma ona heç kim cavab verməyib.',
      hint: 'Hər suala kim cavab verib, yoxla.',
      prompt: 'Hostelin mətbəxinin çatında suallar var.\nBir sual cavabsız qalıb. Onu tap və toxun.',
      chatPick: { group: 'Mətbəx', members: 4, lines: [
        N('Ali', 'Do you speak French?'),
        { from: 'G', name: '{G}', text: "No, I don't." },
        N('Yeni qonaq', 'Are you from Iran?'),
      ] },
      options: ['Do you speak French?', "No, I don't.", 'Are you from Iran?'], answer: 'Are you from Iran?',
      fewerDrop: ["No, I don't."],
      variants: [
        pick('Do you speak French?', '“No, I don’t.” bu suala cavabdır.', ex('Yeni qonaq — Are you from Iran?', 'Do you speak [dil]? sualına don’t ilə cavab verilir. Are you [ölkə / millət]? sualı isə I am / I’m not istəyir — ona cavab yoxdur.', "Do you speak French? — No, I don't.; Are you from Iran? — No, I'm not.", 'Are you from Iran? — Yes, I am.'), 'reply'),
        pick("No, I don't.", '{G:gen} mesajı cavabdır, sual deyil.', ex('Yeni qonaq — Are you from Iran?', '{G:gen} mesajı Alinin sualına cavabdır. Cavabsız qalan yeni qonağın sualıdır.', "Are you from Iran? — Yes, I am. / No, I'm not.", 'Are you from Iran? — Yes, I am.'), 'reply'),
      ],
    },
  },
  // W1.qaralama u3d7_c11 (old gap “No, I ___.”): Lamir asks; your draft answers like an Are-question. Review: İlora asks,
  // you know French (the old review's “Yes, I do.”).
  u3d7_c11: {
    type: 'write', ...draftTask('Qaralamanı düzəlt', '“Do you speak [dil]?” sualına “No, I don’t.” ilə cavab verilir.', 'Sual “Are you” ilə yox, başqa sözlə başlayıb.',
      '{B} sənə yazır. Sən almanca bilmirsən.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! Do you speak German?' }], reply: 'OK! 👍' },
      { text: "No, I'm not.", kind: 'do' }, doRule(false, 'German'), doDraft(false, 'German')),
    review: draftTask('Qaralamanı düzəlt', '“Do you speak [dil]?” sualına “Yes, I do.” ilə cavab verilir.', 'Sual “Are you” ilə yox, başqa sözlə başlayıb.',
      'Axşam {G} sənə yazır. Sən fransızca bilirsən.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hello! Do you speak French?' }], reply: 'Nice! 😊' },
      { text: 'Yes, I am.', kind: 'do' }, doRule(true, 'French'), doDraft(true, 'French')),
  },
  // W1.cavab u3d7_c12: the old card word for word; the reaction is new.
  u3d7_c12: replyOver('u3d7_c12', '👍', '😊'),
  // R1.kime u3d7_c13 (old “Söhbəti sırala” Do you speak Azerbaijani? — Yes, I do. — A little.): at the language exchange
  // table your answers are on cards. Review: the hostel kitchen, other questions.
  u3d7_c13: {
    type: 'drag', screen: 'R1.kime', title: 'Kartları ver',
    why: 'Do you speak [dil]? sualına Yes, I do / No, I don’t, az bilirsənsə — A little.',
    hint: 'Hər sual hansı dil haqqındadır? Sən o dili bilirsən?',
    prompt: 'Dil mübadiləsi masasındasan. Sən azərbaycanca bilirsən, ingiliscə bir az, almanca bilmirsən.\nCavablarını kartlara yazmısan. Hər kartı soruşana ver.',
    people: [{ id: 'ali', label: 'Ali' }, { id: 'nora', label: 'Nora' }, { id: 'glasses', label: 'Yeni tanış' }],
    guests: { ali: { art: 'curly', says: 'Hello! Do you speak Azerbaijani?' }, nora: { art: 'bun', says: 'Do you speak English?' }, glasses: { art: 'glasses', says: 'Do you speak German?' } },
    chips: ["No, I don't.", 'Yes, I do.', 'A little.'],
    answers: { ali: 'Yes, I do.', nora: 'A little.', glasses: "No, I don't." },
    helpPlace: 'glasses',
    variants: [
      fieldOf('ali', 'Ali azərbaycanca soruşur. Sən bu dili bilirsən.',
        ex('Ali — Yes, I do.', 'Do you speak [dil]? sualına bəli: Yes, I do.', "Yes, I do. — bəli; No, I don't. — xeyr.", 'Do you speak Azerbaijani? — Yes, I do.'), 'reply'),
      fieldOf('nora', 'Nora ingiliscə soruşur. Sən onu bir az bilirsən.',
        ex('Nora — A little.', 'Az bilirsənsə, A little deyirsən: bir az.', 'A little. — bir az; Yes, I do. — bəli.', 'Do you speak English? — A little.'), 'reply'),
      fieldOf('glasses', 'Bu qonaq almanca soruşur. Sən bu dili bilmirsən.',
        ex("Yeni tanış — No, I don't.", 'Do you speak [dil]? sualına xeyr: No, I don’t.', "No, I don't. — xeyr; A little. — bir az.", "Do you speak German? — No, I don't."), 'reply'),
    ],
    review: {
      title: 'Kartları ver', screen: 'R1.kime',
      why: 'Do you speak [dil]? sualına Yes, I do / No, I don’t, az bilirsənsə — A little.',
      hint: 'Hər sual hansı dil haqqındadır? Sən o dili bilirsən?',
      prompt: 'Hostelin mətbəxindəsən. Sən rusca bir az bilirsən, fransızca bilmirsən, azərbaycanca bilirsən.\nCavablarını kartlara yazmısan. Hər kartı soruşana ver.',
      people: [{ id: 'nora', label: 'Nora' }, { id: 'glasses', label: 'Yeni tanış' }, { id: 'ali', label: 'Ali' }],
      guests: { nora: { art: 'bun', says: 'Do you speak French?' }, glasses: { art: 'glasses', says: 'Excuse me, do you speak Russian?' }, ali: { art: 'curly', says: 'Do you speak Azerbaijani?' } },
      chips: ['A little.', 'Yes, I do.', "No, I don't."],
      answers: { nora: "No, I don't.", glasses: 'A little.', ali: 'Yes, I do.' },
      helpPlace: 'ali',
      variants: [
        fieldOf('nora', 'Nora fransızca soruşur. Sən bu dili bilmirsən.',
          ex("Nora — No, I don't.", 'Do you speak [dil]? sualına xeyr: No, I don’t.', "No, I don't. — xeyr; A little. — bir az.", "Do you speak French? — No, I don't."), 'reply'),
        fieldOf('glasses', 'Bu qonaq rusca soruşur. Sən onu bir az bilirsən.',
          ex('Yeni tanış — A little.', 'Az bilirsənsə, A little deyirsən: bir az.', 'A little. — bir az; Yes, I do. — bəli.', 'Do you speak Russian? — A little.'), 'reply'),
        fieldOf('ali', 'Ali azərbaycanca soruşur. Sən bu dili bilirsən.',
          ex('Ali — Yes, I do.', 'Do you speak [dil]? sualına bəli: Yes, I do.', "Yes, I do. — bəli; No, I don't. — xeyr.", 'Do you speak Azerbaijani? — Yes, I do.'), 'reply'),
      ],
    },
  },

  // ── Dərs 8 ──
  // W1.cavab u3d8_c12: the old card word for word; the reaction is new.
  u3d8_c12: replyOver('u3d8_c12', '😊', 'Nice!'),
  // R1.cavabsiz u3d8_c11 (old “Cavab cütü” Do you speak Russian? / Are you from Iran? / Is he Turkish?): the party chat —
  // the question about Ali got no answer. Review: the hostel kitchen, the question about a woman is left.
  u3d8_c11: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan sual',
    why: 'Nora “Is Ali Turkish?” soruşdu, amma ona heç kim cavab verməyib.',
    hint: 'Hər suala kim cavab verib, yoxla.',
    prompt: 'Ziyafətdən sonra qonaqlar çatda yazışır.\nBir sual cavabsız qalıb. Onu tap və toxun.',
    chatPick: { group: 'Ziyafət', members: 5, lines: [
      N('Yeni qonaq', 'Do you speak Russian?'),
      { from: 'B', name: '{B}', text: 'Yes, a little.' },
      N('Nora', 'Is Ali Turkish?'),
    ] },
    options: ['Do you speak Russian?', 'Yes, a little.', 'Is Ali Turkish?'], answer: 'Is Ali Turkish?',
    fewerDrop: ['Yes, a little.'],
    variants: [
      pick('Do you speak Russian?', '{B} cavab verib: bir az bilir.', ex('Nora — Is Ali Turkish?', 'Yeni qonaq dili soruşdu, {B} “Yes, a little.” yazdı. Noranın Ali haqqında sualı isə cavabsız qalıb.', 'Is Ali Turkish? — Ali türkdürmü? Cavab gözləyir.', 'Is Ali Turkish? — Yes, he is.'), 'reply'),
      pick('Yes, a little.', '{B:gen} mesajı cavabdır, sual deyil.', ex('Nora — Is Ali Turkish?', '{B:gen} mesajı yeni qonağın sualına cavabdır. Cavabsız qalan Noranın sualıdır.', 'Is Ali Turkish? — Ali türkdürmü? Cavab gözləyir.', 'Is Ali Turkish? — Yes, he is.'), 'reply'),
    ],
    review: {
      title: 'Cavabsız qalan sual', screen: 'R1.cavabsiz',
      why: '{G} “Where do you live?” soruşdu, amma ona heç kim cavab verməyib.',
      hint: 'Hər suala kim cavab verib, yoxla.',
      prompt: 'Hostelin mətbəxinin çatında qonaqlar yazışır.\nBir sual cavabsız qalıb. Onu tap və toxun.',
      chatPick: { group: 'Mətbəx', members: 4, lines: [
        { from: 'G', name: '{G}', text: 'Hi! Where do you live?' },
        N('Ali', 'Do you speak German?'),
        N('Yeni qonaq', "No, I don't."),
      ] },
      options: ['Hi! Where do you live?', 'Do you speak German?', "No, I don't."], answer: 'Hi! Where do you live?',
      fewerDrop: ["No, I don't."],
      variants: [
        pick('Do you speak German?', '“No, I don’t.” bu suala cavabdır.', ex('{G} — Hi! Where do you live?', 'Ali dili soruşdu, yeni qonaq “No, I don’t.” yazdı. {G:gen} sualına isə cavab yoxdur.', 'Where do you live? — harada yaşayırsan? Cavab gözləyir.', 'Where do you live? — I live in Baku.'), 'reply'),
        pick("No, I don't.", 'Bu mesaj cavabdır, sual deyil.', ex('{G} — Hi! Where do you live?', 'Yeni qonağın mesajı Alinin sualına cavabdır. Cavabsız qalan {G:gen} sualıdır.', 'Where do you live? — harada yaşayırsan? Cavab gözləyir.', 'Where do you live? — I live in Baku.'), 'reply'),
      ],
    },
  },
  // ── Pools (choice → W1.cavab / W1.qaralama; the lesson's taught words only) ──
  // b3_d1_p1: a new club member asks your country; review: a hostel guest says theirs and asks back.
  b3_d1_p1: {
    type: 'write', ...replyTask('Cavab yaz', 'Haradan olduğunu I’m from ilə deyirsən.', 'Yeni üzv sənin nəyini öyrənmək istəyir?',
      'Dil klubunun çatında yeni üzv sənə yazır. Sən Azərbaycandansan.\nOna cavab yaz.',
      { partner: 'Yeni üzv', from: 'other', lines: [{ from: 'other', text: 'Hi! Where are you from?' }], reply: 'Nice! 😊' },
      fromRule(String.raw`azerbaijan|baku`, ["I'm from Azerbaijan.", "I'm from Baku."]),
      [...fromMistakes("I'm from Azerbaijan.", "Where are you from? — I'm from Azerbaijan."), other('Haradan olduğunu I’m from ilə yaz.', ex("I'm from Azerbaijan.", 'Where are you from? sualına I’m from + ölkə ilə cavab verirsən.', 'Where are you from? — I’m from + ölkə.', "I'm from Azerbaijan."))]),
    review: replyTask('Cavab yaz', 'Haradan olduğunu I’m from ilə deyirsən.', 'Qonaq sənin nəyini öyrənmək istəyir?',
      'Hostelin çatında yeni qonaq sənə yazır. Sən Azərbaycandansan.\nOna cavab yaz.',
      { partner: 'Yeni qonaq', from: 'other', lines: [{ from: 'other', text: "Hello! I'm from Tbilisi. And you?" }], reply: '👍' },
      fromRule(String.raw`azerbaijan|baku`, ["I'm from Azerbaijan.", "I'm from Baku."]),
      [...fromMistakes("I'm from Azerbaijan.", "I'm from Tbilisi. And you? — I'm from Azerbaijan."), other('Haradan olduğunu I’m from ilə yaz.', ex("I'm from Azerbaijan.", 'And you? — bəs sən? Haradan olduğunu I’m from + ölkə ilə deyirsən.', 'And you? — I’m from + ölkə.', "I'm from Azerbaijan."))]),
  },
  // b3_d1_p2: someone from where you are from; review: the course chat, Baku.
  b3_d1_p2: {
    type: 'write', ...replyTask('Qısa cavab yaz', 'Me too — mən də.', 'Sən də onunla eyni yerdənsən. Bunu qısa bildir.',
      'Dil klubunun çatında yeni üzv özü haqqında yazır. Sən də Azərbaycandansan.\nQısa cavab yaz.',
      { partner: 'Yeni üzv', from: 'other', lines: [{ from: 'other', text: "Hi! I'm from Azerbaijan." }], reply: '😊' }, meTooRule, meToo("I'm from Azerbaijan. — Me too!")),
    review: replyTask('Qısa cavab yaz', 'Me too — mən də.', 'Sən də onunla eyni yerdənsən. Bunu qısa bildir.',
      'Dil kursunun çatında yeni tələbə özü haqqında yazır. Sən də Bakıdansan.\nQısa cavab yaz.',
      { partner: 'Yeni tələbə', from: 'other', lines: [{ from: 'other', text: "Hello! I'm from Baku." }], reply: '😄' }, meTooRule, meToo("I'm from Baku. — Me too!")),
  },
  // b3_d4_p1: a role play (Turkey); review: the hostel (Georgia).
  b3_d4_p1: {
    type: 'write', ...replyTask('Qısa cavab yaz', 'Bəli cavabı Yes, I am. deyilir.', 'Səndən soruşur — cavabını öz adından ver.',
      'Rol oyunu: sən Türkiyədənsən. Yeni dostun çatda soruşur.\nQısa cavab yaz.',
      { partner: 'Yeni dost', from: 'other', lines: [{ from: 'other', text: 'Are you from Turkey?' }], reply: 'Nice!' },
      { answers: ['Yes, I am.', "Yes, I am. I'm Turkish."], pattern: String.raw`${YES_AM}(?:\s*i(?:'m|’m|\s+am)\s+(?:from\s+(?:turkey|istanbul)|turkish)${END})?$` }, yesAm('Türkiyədənsən', 'Are you from Turkey? — Yes, I am.')),
    review: replyTask('Qısa cavab yaz', 'Bəli cavabı Yes, I am. deyilir.', 'Sualdakı yer sənin yerindirmi? Cavabını öz adından ver.',
      'Rol oyunu: sən Gürcüstandansan. Hostel çatda soruşur.\nQısa cavab yaz.',
      { partner: 'Hostel', from: 'other', lines: [{ from: 'other', text: 'Hello! Are you from Georgia?' }], reply: '👍' },
      { answers: ['Yes, I am.', "Yes, I am. I'm Georgian."], pattern: String.raw`${YES_AM}(?:\s*i(?:'m|’m|\s+am)\s+(?:from\s+(?:georgia|tbilisi)|georgian)${END})?$` }, yesAm('Gürcüstandansan', 'Are you from Georgia? — Yes, I am.')),
  },
  // b3_d4_p2: the teacher asks about Russia; review: a hostel guest about Germany. You are from Azerbaijan.
  b3_d4_p2: {
    type: 'write', ...replyTask('Qısa cavab yaz', 'Xeyr cavabı No, I’m not. deyilir.', 'Sualdakı ölkə sənin ölkəndirmi?',
      'Kursun müəllimi sənə yazır. Sən Azərbaycandansan.\nQısa cavab yaz.',
      { partner: 'Müəllim', from: 'other', lines: [{ from: 'other', text: 'Hi! Are you from Russia?' }], reply: 'OK, thanks!' }, noNotRule, noNot('Rusiyadan', "Are you from Russia? — No, I'm not.")),
    review: replyTask('Qısa cavab yaz', 'Xeyr cavabı No, I’m not. deyilir.', 'Sualdakı ölkə sənin ölkəndirmi?',
      'Hostelin çatında yeni qonaq sənə yazır. Sən Azərbaycandansan.\nQısa cavab yaz.',
      { partner: 'Yeni qonaq', from: 'other', lines: [{ from: 'other', text: 'Hello! Are you from Germany?' }], reply: '🙂' }, noNotRule, noNot('Almaniyadan', "Are you from Germany? — No, I'm not.")),
  },
  // b3_d4_p3: a surprise (CSV: you thought the member was from Baku); review: the neighbour you thought Turkish.
  b3_d4_p3: {
    type: 'write', ...replyTask('Təəccüblən', 'Really? — doğrudan?', 'Gözləmədiyin xəbərə bir sözlə cavab ver.',
      'Dil klubunun yeni üzvü azərbaycanca çox yaxşı yazır, sən onu bakılı bilirdin. İndi o yazır.\nTəəccübünü bildir.',
      { partner: 'Yeni üzv', from: 'other', lines: [{ from: 'other', text: "I'm from Iran." }], reply: '😄' }, reallyRule, really("I'm from Iran. — Really?")),
    review: replyTask('Təəccüblən', 'Really? — doğrudan?', 'Gözləmədiyin xəbərə bir sözlə cavab ver.',
      'Hosteldə qonşunu türk bilirdin. O sənə yazır.\nTəəccübünü bildir.',
      { partner: 'Qonşu', from: 'other', lines: [{ from: 'other', text: "Hi! I'm from France." }], reply: '😊' }, reallyRule, really("I'm from France. — Really?")),
  },
  // b3_d6_p1: where you live, to a travel group acquaintance; review: a course student who lives in Baku too.
  b3_d6_p1: {
    type: 'write', ...replyTask('Cavab yaz', 'Harada yaşadığını I live in ilə deyirsən.', 'Sual yaşadığın yeri soruşur.',
      'Səyahət qrupunun çatında yeni tanış yazır. Sən Bakıda yaşayırsan.\nOna cavab yaz.',
      { partner: 'Səyahətçi', from: 'other', lines: [{ from: 'other', text: 'Hello! I live in London. And you?' }], reply: 'Nice!' }, liveRule, liveMistakes('I live in London. And you? — I live in Baku.')),
    review: replyTask('Cavab yaz', 'Harada yaşadığını I live in ilə deyirsən.', 'Sual haradan olduğunu yox, harada yaşadığını soruşur.',
      'Dil kursunun çatında yeni tələbə yazır. Sən Bakıda yaşayırsan.\nOna cavab yaz.',
      { partner: 'Yeni tələbə', from: 'other', lines: [{ from: 'other', text: "Hi! I'm from Turkey, but I live in Baku. Where do you live?" }], reply: '😊' }, liveRule, liveMistakes('Where do you live? — I live in Baku.')),
  },
  // b3_d7_p1: a tourist looking for a guide (you speak English); review: the hostel asks about Russian (you do not).
  b3_d7_p1: {
    type: 'write', ...replyTask('Cavab yaz', 'Bəli cavabı Yes, I do. deyilir.', 'Sual hansı kiçik sözlə başlayır? Cavab da onunla qurulur.',
      'Səyahət saytında turist bələdçi axtarır və sənə yazır. Sən ingiliscə danışırsan.\nQısa cavab yaz.',
      { partner: 'Turist', from: 'other', lines: [{ from: 'other', text: 'Hello! Do you speak English?' }], reply: 'Nice! 😊' }, doRule(true, 'English'), doDraft(true, 'English')),
    review: replyTask('Cavab yaz', 'Xeyr cavabı No, I don’t. deyilir.', 'Sual hansı kiçik sözlə başlayır? Cavab da onunla qurulur.',
      'Hostel çatda sənə yazır. Sən rusca danışmırsan.\nQısa cavab yaz.',
      { partner: 'Hostel', from: 'other', lines: [{ from: 'other', text: 'Hi! Do you speak Russian?' }], reply: 'OK, thanks!' }, doRule(false, 'Russian'), doDraft(false, 'Russian')),
  },
  // b3_d7_p2: W1.qaralama — “a little” without its a; review: “I'm speak”.
  b3_d7_p2: {
    type: 'write', ...draftTask('Qaralamanı düzəlt', 'a little — bir az.', 'Hər sözə bax: biri səhvdir və ya çatmır.',
      'Küçədə tanış olduğun turist çatda sənə yazır. Sən ingiliscə bir az bilirsən.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: 'Turist', from: 'other', lines: [{ from: 'other', text: 'Excuse me, do you speak English?' }], reply: '👍' },
      { text: 'Yes, I speak English little.', kind: 'missing' }, littleRule('English'), littleMistakes('English', 'Do you speak English? — Yes, a little.')),
    review: draftTask('Qaralamanı düzəlt', 'a little — bir az.', 'Hər sözə bax: biri artıqdır.',
      'Hostelin çatında qonaq sənə yazır. Sən rusca bir az bilirsən.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: 'Yeni qonaq', from: 'other', lines: [{ from: 'other', text: 'Hello! Do you speak Russian?' }], reply: '😊' },
      { text: "Yes, I'm speak a little Russian.", kind: 'be' }, littleRule('Russian'), littleMistakes('Russian', 'Do you speak Russian? — Yes, a little.')),
  },
  // b3_d8_p1: answer and ask back; review: the hostel, “What country”.
  b3_d8_p1: {
    type: 'write', ...replyTask('Cavab yaz', 'Haradan olduğunu dedin və sualı qaytardın.', 'Həm sualı cavablandır, həm də sualı ona qaytar.',
      'Dil klubunun çatında yeni üzv sənə yazır. Sən Bakıdansan.\nCavab yaz və onun da haradan olduğunu öyrən.',
      { partner: 'Yeni üzv', from: 'other', lines: [{ from: 'other', text: 'Hello! Where are you from?' }], reply: "I'm from Paris. 😊" },
      returnRule(String.raw`baku|azerbaijan`, ["I'm from Baku. And you?", "Hi! I'm from Baku. Where are you from?"]), returnMistakes("I'm from Baku. And you?", "Where are you from? — I'm from Baku. And you?")),
    review: replyTask('Cavab yaz', 'Haradan olduğunu dedin və sualı qaytardın.', 'Həm sualı cavablandır, həm də sualı ona qaytar.',
      'Hostelin çatında yeni qonaq sənə yazır. Sən Azərbaycandansan.\nCavab yaz və onun da haradan olduğunu öyrən.',
      { partner: 'Yeni qonaq', from: 'other', lines: [{ from: 'other', text: 'Hi! What country are you from?' }], reply: "I'm from Iran. 🙂" },
      returnRule(String.raw`azerbaijan|baku`, ["I'm from Azerbaijan. And you?"]), returnMistakes("I'm from Azerbaijan. And you?", "What country are you from? — I'm from Azerbaijan. And you?")),
  },
};
