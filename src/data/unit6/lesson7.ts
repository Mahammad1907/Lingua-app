// Bölmə 6 · Dərs 7 — Ən sevdiyin yemək (What's your favorite food? · My favorite drink is tea.)
// docs/BOLME_6_XERITESI.md. Gecədir, sən evdəsən. {F} ilə mesajlaşırsınız (mesaj → yazılır); {F} səs mesajı da göndərir (c04),
// {G} də qrup çatına qoşulur (c06). Bir hissəli dərsdir (2 kart + pizza, chocolate) və bir izah kartı (favorite).
// Götürür → Əlavə edir: Dərs 2–6-nın like və yeməklər, Bölmə 5-in What color is it? (What's + your) → ən sevdiyim: favorite.
// Kart: What's your favorite food? · My favorite drink is tea. Vurğu: pizza, chocolate.
// İzah: favorite — ən çox sevdiyin; My favorite + food / drink + is + ad; favorite (ABŞ) / favourite (Britaniya).
// Ekranlar: mesaj (c02, c11), səs mesajı (c04), Söhbəti tamamla (c06), sözlərdən mesaj (c07), iki mesaj (c08),
// Söhbət (c09), söhbəti sırala (c10).
// Tipik səhvlər: “My favorite food pizza” (is yoxdur), “My favorite food are…”, “My the favorite”, sual əvəzinə cavab;
// yazılış: favorite — favourite da qəbul olunur. Oxunuş: favorite — “feyvərit”, pizza — “pitsa”, chocolate — “çoklıt”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { forField } from '../unit4/shared78';
import { ex, onlyWhen, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { LEAD, NAMES, NEG, SECTION, TAIL, contradiction, like, opinion, v, yesIDo } from './shared';

const FAV = String.raw`favou?rite`;
/** Sərbəst cavab (16 Dec 2026): an opinion on `thing` (yes or no) and a question back: “Yes, I do. And you?”,
 *  “No, I don't. I like coffee. Do you like tea?”. */
const ASK_BACK = (thing: string, alt: string) => String.raw`(?:and\s+you|do\s+you\s+(?:really\s+)?like\s+(?:${thing}|${alt}))(?:[,\s]+${NAMES})?\s*[?.!]*`;
/** Chat style: emoji may close the message (“Yes, I do. And you? 😄”). */
const EMOJI = String.raw`(?:\s*\p{Extended_Pictographic}\uFE0F?)*\s*`;
const opinionAndAsk = (thing: string, alt: string) =>
  String.raw`${LEAD}${opinion(thing, alt)}[,!.]?\s*${ASK_BACK(thing, alt)}(?:\s*i\s+(?:really\s+)?like\s+(?:${thing}|${alt})\s*[.!]*)?${EMOJI}$`;
/** Only the opinion, no question back. */
const opinionOnly = (thing: string, alt: string, example: string): Variant[] => [
  ...onlyWhen(NEG, [v(String.raw`${LEAD}${opinion(thing, alt)}${TAIL.replace(/\$$/, '')}${EMOJI}$`, 'Fikrini yazdın. İndi onu da soruş: And you?', 'Yes, I do. And you?', 'Tapşırıq iki şey istəyir: öz fikrin və qısa sual.', 'Yes, I do. And you? — tam cavab.', example, 'missing')], true),
  ...onlyWhen(NEG, [v(String.raw`${LEAD}${opinion(thing, alt)}${TAIL.replace(/\$$/, '')}${EMOJI}$`, 'Fikrini yazdın. İndi onu da soruş: And you?', "No, I don't. And you?", 'Tapşırıq iki şey istəyir: öz fikrin və qısa sual.', "No, I don't. And you? — tam cavab.", example, 'missing')]),
];
/** “My favorite food is cake.”, “My favourite drink is coffee!”; `thing` is a pattern (one food or any word). */
export const myFavorite = (kind: 'food' | 'drink', thing: string) =>
  String.raw`${LEAD}(?:(?:oh|ok(?:ay)?)[,!.]?\s*)?my\s+${FAV}\s+${kind}\s+is\s+(?:a\s+)?${thing}(?:[,!.]?\s*(?:and\s+you\s*\?|(?:what's|what\s+is)\s+your\s+${FAV}\s+(?:food|drink)\s*\?))?${TAIL.replace('[.!]*$', '[.!?]*$')}`;
/** “What's your favorite drink?”, “And you? What's your favourite drink?” */
const whatsYour = (kind: 'food' | 'drink') =>
  String.raw`${LEAD}(?:(?:and\s+you\s*\?|ok(?:ay)?[,!.]?)\s*)?(?:what's|what\s+is)\s+your\s+${FAV}\s+${kind}(?:[,\s]+\p{L}+)?\s*\?*$`;
const ANY = String.raw`\p{L}+(?:\s+\p{L}+){0,2}`;
/** Taught things that are not food or drink (Codex review, 13 Dec 2026: “My favorite food is phone.” was accepted). */
const NOT_FOOD = String.raw`(?:phone|chair|table|bag|keys?|pen|book|notebook|laptop|box|bed|umbrella|jacket|shoes|charger|wallet|cup|door|window|car)s?`;
const FOOD_NAME = String.raw`(?!(?:(?:a|an|the|my|your)\s+)?${NOT_FOOD}\b)${ANY}`;

/** My favorite + food / drink + is + name. */
export const favMistakes = (kind: 'food' | 'drink', model: string, example: string): Variant[] => [
  v(String.raw`\bmy\s+${FAV}\s+${kind}\s+(?!is\b)(?:are|am)\b`, `Bir yemək, bir içki — is: My favorite ${kind} is…`, model, 'Söz bir şeydirsə, is gəlir.', `My favorite ${kind} is tea. — düzdür; My favorite ${kind} are tea. — olmur.`, example, 'be'),
  v(String.raw`\bmy\s+${FAV}\s+${kind}\s+(?!is\b|are\b|am\b)\p{L}`, `is lazımdır: My favorite ${kind} is…`, model, 'Azərbaycanca “-dır” şəkilçisidir; ingiliscə is ayrı söz kimi gəlir.', `My favorite ${kind} is tea. — düzdür; My favorite ${kind} tea. — olmur.`, example, 'be'),
  v(String.raw`\b(?:my\s+the|the\s+my)\s+${FAV}\b`, 'my ilə the birlikdə gəlmir: My favorite…', model, 'my özü “mənim” deməkdir; the lazım deyil.', `My favorite ${kind} is tea. — düzdür; My the favorite… — olmur.`, example, 'article'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:i\s+)?${FAV}\s+${kind}\b`, 'my lazımdır: My favorite…', model, '“Ən sevdiyim” — mənim: my.', `My favorite ${kind} is tea. — düzdür.`, example, 'possessive'),
  v(String.raw`\bfavou?rites\s+${kind}\b`, 'favorite -s almır: My favorite…', model, 'favorite burada sözün qarşısında gəlir və dəyişmir.', `My favorite ${kind} is tea. — düzdür.`, example, 'spelling'),
];
/** What's your favorite + food / drink? */
const askMistakes = (kind: 'food' | 'drink', example: string): Variant[] => [
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?what\s+your\b`, '’s lazımdır: What’s your…?', `What's your favorite ${kind}?`, 'What’s = What is.', `What's your favorite ${kind}? — düzdür; What your… — olmur.`, example, 'be'),
  v(String.raw`\b(?:what's|what\s+is)\s+you\s+${FAV}\b`, '“Sənin” — your: What’s your…?', `What's your favorite ${kind}?`, 'you — “sən”, your — “sənin”.', `What's your favorite ${kind}? — düzdür; What's you favorite… — olmur.`, example, 'possessive'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?my\s+${FAV}\b`, 'Bu, cavabdır. Tapşırıq soruşmağı istəyir: What’s your…?', `What's your favorite ${kind}?`, 'Soruşanda What’s your… ilə başlayırsan.', `What's your favorite ${kind}? — soruşursan.`, example, 'situation'),
];

export const lesson7: DesignLesson = {
  id: 'a1_en_b6_d7', order: 96, unit: 6, number: 7, title: 'Ən sevdiyin yemək', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6d7_c01', badge: SECTION, subtitle: 'Axşamdır, sən evdəsən. {F} sənə mesaj yazır.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Ən sevdiyim yeməyi və içkini yaza bilirəm.' },
        { icon: 'wave', text: 'Dostumun ən sevdiyi yeməyi soruşa bilirəm.' },
        { icon: 'bye', text: 'Səs mesajını anlaya bilirəm.' },
      ],
    },
    {
      type: 'write', id: 'u6d7_c02', number: 2, title: 'Mesaj yaz', why: 'Fikrini yazdın və onu da soruşdun.', hint: 'Sual Do ilə başlayır — qısa cavabda da do gəlir. Sonra qısa sualla onu da soruş.',
      prompt: 'Axşam {F} evdədir və sənə yazır.\nÖz fikrini yaz, sonra onu da soruş.', placeholder: 'Mesajını yaz', choices: ['yes', 'no'],
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "Hi! I'm at home. I have tea. 🍵 Do you like tea?" }] },
      rule: said(opinionAndAsk('tea', 'coffee'), 'Yes, I do. And you?', "No, I don't. And you?", 'Yes, I do. I like tea. And you?', "No, I don't. I like coffee. Do you like tea?"),
      variants: [
        contradiction('tea', 'Yes, I do. And you?', 'Do you like tea? — Yes, I do.'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+am\b`, 'Sual Do ilə başlayır — cavabda do: Yes, I do.', 'Yes, I do. And you?', 'Do ilə soruşanda cavab da do ilə olur; am — Are you ilə soruşanda.', 'Do you like tea? — Yes, I do.', 'Do you like tea? — Yes, I do.', 'do'),
        ...onlyWhen(NEG, [v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|no)[,!.]?\s*i\s+(?:don't\s+)?like\s*[.!,]*\s*(?:(?:and|do)\s+you\b.*)?$`, 'Qısa cavab: Yes, I do. / No, I don’t. ya da tam: I like tea.', 'Yes, I do. And you?', 'like-dan sonra nəyi sevdiyini de, ya da qısa cavab ver.', 'Yes, I do. — düzdür; Yes, I like. — olmur.', 'Do you like tea? — Yes, I do.', 'do')], true),
        ...onlyWhen(NEG, [v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|no)[,!.]?\s*i\s+(?:don't\s+)?like\s*[.!,]*\s*(?:(?:and|do)\s+you\b.*)?$`, 'Qısa cavab: Yes, I do. / No, I don’t. ya da tam: I like tea.', "No, I don't. And you?", 'like-dan sonra nəyi sevdiyini de, ya da qısa cavab ver.', 'Yes, I do. — düzdür; Yes, I like. — olmur.', 'Do you like tea? — Yes, I do.', 'do')]),
        ...opinionOnly('tea', 'coffee', 'Do you like tea? — Yes, I do.'),
        other('Yes, I do. And you?', ex("Yes, I do. And you? / No, I don't. And you?", 'Do you like tea? sualına do ilə cavab verirsən, sonra And you? ilə soruşursan.', 'Yes, I do. And you? — hə, sevirəm. Bəs sən?', 'Do you like tea? — Yes, I do.'))],
      review: {
        title: 'Mesaj yaz', why: 'Fikrini yazdın və onu da soruşdun.', hint: 'Sual Do ilə başlayır — qısa cavabda da do gəlir. Sonra qısa sualla onu da soruş.',
        prompt: 'Səhər {B} ofisdədir və sənə yazır.\nÖz fikrini yaz, sonra onu da soruş.', placeholder: 'Mesajını yaz', choices: ['yes', 'no'],
        chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "I'm at work. I have coffee. Do you like coffee?" }] },
        rule: said(opinionAndAsk('coffee', 'tea'), 'Yes, I do. And you?', "No, I don't. And you?", 'Yes, I do. I like coffee. And you?', "No, I don't. I like tea. Do you like coffee?"),
        variants: [
          contradiction('coffee', 'Yes, I do. And you?', 'Do you like coffee? — Yes, I do.'),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+am\b`, 'Sual Do ilə başlayır — cavabda do: Yes, I do.', 'Yes, I do. And you?', 'Do ilə soruşanda cavab da do ilə olur; am — Are you ilə soruşanda.', 'Do you like coffee? — Yes, I do.', 'Do you like coffee? — Yes, I do.', 'do'),
          ...onlyWhen(NEG, [v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|no)[,!.]?\s*i\s+(?:don't\s+)?like\s*[.!,]*\s*(?:(?:and|do)\s+you\b.*)?$`, 'Qısa cavab: Yes, I do. / No, I don’t. ya da tam: I like coffee.', 'Yes, I do. And you?', 'like-dan sonra nəyi sevdiyini de, ya da qısa cavab ver.', 'Yes, I do. — düzdür; Yes, I like. — olmur.', 'Do you like coffee? — Yes, I do.', 'do')], true),
          ...onlyWhen(NEG, [v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|no)[,!.]?\s*i\s+(?:don't\s+)?like\s*[.!,]*\s*(?:(?:and|do)\s+you\b.*)?$`, 'Qısa cavab: Yes, I do. / No, I don’t. ya da tam: I like coffee.', "No, I don't. And you?", 'like-dan sonra nəyi sevdiyini de, ya da qısa cavab ver.', 'Yes, I do. — düzdür; Yes, I like. — olmur.', 'Do you like coffee? — Yes, I do.', 'do')]),
          ...opinionOnly('coffee', 'tea', 'Do you like coffee? — Yes, I do.'),
          other('Yes, I do. And you?', ex("Yes, I do. And you? / No, I don't. And you?", 'Do you like coffee? sualına do ilə cavab verirsən, sonra And you? ilə soruşursan.', 'Yes, I do. And you? — hə, sevirəm. Bəs sən?', 'Do you like coffee? — Yes, I do.'))],
      },
    },
    {
      type: 'word', id: 'u6d7_c03', number: 3, scenes: ['mascot/point'],
      word: "What's your favorite food?", pronunciation: '/wʌts jʊr ˈfeɪvərɪt fud/', reading: 'vots yor **fey**vərit fud', az: 'Ən sevdiyin yemək nədir?',
      structure: ["what's = what is — nədir", 'your — sənin', 'favorite — ən çox sevdiyin', 'food — yemək'],
      notes: ['Sözbəsöz: “nədir sənin ən sevdiyin yemək?” favorite — “FEY-və-rit”, vurğu birinci hecadadır. Britaniyada favourite yazılır — ikisi də düzdür.'],
      example: "What's your favorite food? — Cake!", exampleAz: 'Ən sevdiyin yemək nədir? — Tort!',
    },
    {
      type: 'choice', id: 'u6d7_c04', heard: { who: 'F' }, number: 4, title: 'Səs mesajını dinlə', why: 'What’s your favorite food? — “ən sevdiyin yemək nədir?”', hint: 'favorite — ən çox sevdiyin. Sual nə haqqındadır?',
      prompt: '{F} sənə səs mesajı göndərir.\n{F} nə soruşur?', audio: "What's your favorite food?",
      options: ['Acmısan?', 'Ən sevdiyin yemək nədir?', 'Yeməyi sevirsən?'], answer: 'Ən sevdiyin yemək nədir?',
      variants: [
        pick('Acmısan?', 'Acmısan — Are you hungry? Səsdə What’s your favorite food? var.', ex('Ən sevdiyin yemək nədir?', 'favorite — ən çox sevdiyin; food — yemək.', "What's your favorite food? — ən sevdiyin yemək nədir?", "What's your favorite food? — Cake!"), 'hearing'),
        pick('Yeməyi sevirsən?', 'Bu, Do you like…? olardı. Səsdə What’s your favorite… var.', ex('Ən sevdiyin yemək nədir?', 'What’s — “nədir”: sual hansı yemək olduğunu soruşur.', "What's your favorite food? — ən sevdiyin yemək nədir?", "What's your favorite food? — Cake!"), 'hearing'),
      ],
      review: {
        heard: { who: 'G' }, title: 'Səs mesajını dinlə', why: 'What’s your favorite drink? — “ən sevdiyin içki nədir?”', hint: 'food — yemək, drink — içki. Hansını eşidirsən?',
        prompt: '{G} sənə səs mesajı göndərir.\n{G} nə soruşur?', audio: "What's your favorite drink?",
        options: ['Ən sevdiyin içki nədir?', 'Ən sevdiyin yemək nədir?', 'Susamısan?'], answer: 'Ən sevdiyin içki nədir?',
        variants: [
          pick('Ən sevdiyin yemək nədir?', 'Yemək — food. Səsdə drink var.', ex('Ən sevdiyin içki nədir?', 'drink — içki; food — yemək.', "What's your favorite drink? — ən sevdiyin içki nədir?", 'My favorite drink is tea.'), 'hearing'),
          pick('Susamısan?', 'Susamısan — Are you thirsty? Səsdə What’s your favorite drink? var.', ex('Ən sevdiyin içki nədir?', 'favorite — ən çox sevdiyin; drink — içki.', "What's your favorite drink? — ən sevdiyin içki nədir?", 'My favorite drink is tea.'), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u6d7_c05', number: 5, scenes: ['mascot/point'],
      word: 'My favorite drink is tea.', pronunciation: '/maɪ ˈfeɪvərɪt drɪŋk ɪz ti/', reading: 'may feyvərit drink iz ti', az: 'Ən sevdiyim içki çaydır.',
      structure: ['My favorite + drink + is + tea.'],
      notes: ['my — mənim, drink — içki. Sözbəsöz: “mənim ən sevdiyim içki çaydır”. “-dır” hissəsini is verir — is atılmır.'],
      example: 'My favorite drink is tea. And you?', exampleAz: 'Ən sevdiyim içki çaydır. Bəs sən?',
    },
    {
      type: 'choice', id: 'u6d7_c06', number: 6, title: 'Söhbəti tamamla', why: '{G} yazır: My favorite food is cake.', hint: 'Bir yemək — “-dır” hissəsi hansı sözdür?',
      prompt: 'Qrup çatında {F} və {G} yazışır. {G} ən çox tortu sevir.\nNə çatmır?',
      dialog: [{ from: 'F', text: "My favorite food is pizza! 🍕 What's your favorite food, {NE:G}?" }],
      gap: { speaker: 'G', before: 'My favorite food', after: 'cake.' },
      options: ['are', 'is', 'am'], answer: 'is',
      variants: [
        pick('are', 'Bir yemək — is: My favorite food is cake.', ex('My favorite food is cake.', 'Söz bir şeydirsə, is gəlir.', 'My favorite food is cake. — düzdür; My favorite food are cake. — olmur.', 'My favorite food is cake.'), 'be'),
        pick('am', 'am yalnız I ilə gəlir: I am. Burada is.', ex('My favorite food is cake.', 'I am; he, she, it — is.', 'My favorite food is cake. — düzdür.', 'My favorite food is cake.'), 'be'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{B} yazır: My favorite drink is coffee.', hint: 'Bir içki — “-dır” hissəsi hansı sözdür?',
        prompt: 'Qrup çatında {G} və {B} yazışır. {B} ən çox qəhvəni sevir.\nNə çatmır?',
        dialog: [{ from: 'G', text: "My favorite drink is tea. What's your favorite drink, {NE:B}?" }],
        gap: { speaker: 'B', before: 'My favorite drink', after: 'coffee.' },
        options: ['am', 'are', 'is'], answer: 'is',
        variants: [
          pick('are', 'Bir içki — is: My favorite drink is coffee.', ex('My favorite drink is coffee.', 'Söz bir şeydirsə, is gəlir.', 'My favorite drink is coffee. — düzdür; My favorite drink are coffee. — olmur.', 'My favorite drink is coffee.'), 'be'),
          pick('am', 'am yalnız I ilə gəlir: I am. Burada is.', ex('My favorite drink is coffee.', 'I am; he, she, it — is.', 'My favorite drink is coffee. — düzdür.', 'My favorite drink is coffee.'), 'be'),
        ],
      },
    },
    {
      type: 'write', id: 'u6d7_c07', number: 7, title: 'Mesaj yaz', why: 'Yazdın: My favorite drink is coffee.', hint: 'My favorite + drink + is + içkinin adı.',
      prompt: '{F} soruşur. Sən ən çox qəhvəni sevirsən.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "What's your favorite drink? 😊" }], reply: 'Oh, nice!' },
      tiles: ['My', 'favorite', 'drink', 'is', 'coffee', '.', 'are', 'food'], rule: said(myFavorite('drink', 'coffee'), 'My favorite drink is coffee.'),
      variants: [...favMistakes('drink', 'My favorite drink is coffee.', "What's your favorite drink? — My favorite drink is coffee."),
        v(String.raw`\bfood\b`, 'Sual içki haqqındadır: drink.', 'My favorite drink is coffee.', 'food — yemək; drink — içki.', 'My favorite drink is coffee.', "What's your favorite drink? — My favorite drink is coffee.", 'meaning'),
        other('My favorite drink is coffee.', ex('My favorite drink is coffee.', 'My favorite + drink + is + ad.', 'My favorite drink is coffee. — ən sevdiyim içki qəhvədir.', "What's your favorite drink? — My favorite drink is coffee."))],
      review: {
        title: 'Mesaj yaz', why: 'Yazdın: My favorite food is pizza.', hint: 'My favorite + food + is + yeməyin adı.',
        prompt: '{G} soruşur. Sən ən çox pizzanı sevirsən.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: "What's your favorite food?" }], reply: 'Oh, nice! 😋' },
        tiles: ['is', 'food', 'My', 'pizza', 'favorite', '.', 'drink', 'are'], rule: said(myFavorite('food', 'pizza'), 'My favorite food is pizza.'),
        variants: [...favMistakes('food', 'My favorite food is pizza.', "What's your favorite food? — My favorite food is pizza."),
          other('My favorite food is pizza.', ex('My favorite food is pizza.', 'My favorite + food + is + ad.', 'My favorite food is pizza. — ən sevdiyim yemək pizzadır.', "What's your favorite food? — My favorite food is pizza."))],
      },
    },
    {
      type: 'two', id: 'u6d7_c08', number: 8, title: 'İki mesaj yaz', why: 'Şokoladı sevdiyini yazdın və ən sevdiyi içkini soruşdun.', hint: 'Birinci mesaj Do you like…? sualına cavabdır. İkincidə What’s your… ilə soruş.',
      prompt: '{G} şokolad alıb və sənə yazır. Sən şokoladı sevirsən.\nİki mesaj yaz:\n1. Sevdiyini de.\n2. {G:abl} ən sevdiyi içkini soruş.',
      thread: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'I have chocolate! 🍫 Do you like chocolate?' }], pills: ['Bu gün · 20:10', '20:11'], replies: ['Great! 😄', 'Tea! 🍵'] },
      fields: [
        { id: 'u6d7_c08a', label: 'Birinci mesaj', placeholder: 'Sevdiyini de', rule: said(`(?:${yesIDo('chocolate')})|(?:${like('chocolate')})`, 'Yes, I do.', 'I like chocolate.'), purpose: 'sevdiyini demək', empty: 'Birinci mesajı da yaz.' },
        { id: 'u6d7_c08b', label: 'İkinci mesaj', placeholder: 'Ən sevdiyi içkini soruş', rule: said(whatsYour('drink'), "What's your favorite drink?"), purpose: 'ən sevdiyi içkini soruşmaq', empty: 'İkinci mesajı da yaz.' },
      ],
      variants: [
        forField('u6d7_c08a', { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+am\b` }, short: 'Sual Do ilə başlayır — cavabda do: Yes, I do.', explain: ex('Yes, I do.', 'Do you…? — Yes, I do.; Are you…? — Yes, I am.', 'Do you like chocolate? — Yes, I do.', 'Do you like chocolate? — Yes, I do.'), kind: 'do' }),
        forField('u6d7_c08a', { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?no\b` }, short: 'Sən şokoladı sevirsən — Yes.', explain: ex('Yes, I do.', 'Sevirsənsə: Yes, I do.', "Yes, I do. — sevirəm; No, I don't. — sevmirəm.", 'Do you like chocolate? — Yes, I do.'), kind: 'situation' }),
        forField('u6d7_c08a', other('Yes, I do.', ex('Yes, I do.', 'Do you like…? sualına Yes, I do. ilə cavab verirsən.', 'Yes, I do. — hə, sevirəm.', 'Do you like chocolate? — Yes, I do.'))),
        ...askMistakes('drink', "What's your favorite drink? — Tea!").map(m => forField('u6d7_c08b', m)),
        forField('u6d7_c08b', { match: { pattern: String.raw`\bfood\b` }, short: 'Tapşırıq içkini soruşur: drink.', explain: ex("What's your favorite drink?", 'food — yemək; drink — içki.', "What's your favorite drink? — ən sevdiyin içki nədir?", "What's your favorite drink? — Tea!"), kind: 'meaning' }),
        forField('u6d7_c08b', other("What's your favorite drink?", ex("What's your favorite drink?", 'Soruşanda: What’s your favorite + drink?', "What's your favorite drink? — ən sevdiyin içki nədir?", "What's your favorite drink? — Tea!"))),
      ],
      review: {
        title: 'İki mesaj yaz', why: 'Pizzanı sevdiyini yazdın və ən sevdiyi yeməyi soruşdun.', hint: 'Birinci mesaj Do you like…? sualına cavabdır. İkincidə What’s your… ilə soruş.',
        prompt: '{B} pizza sifariş edir və sənə yazır. Sən pizzanı sevirsən.\nİki mesaj yaz:\n1. Sevdiyini de.\n2. {B:abl} ən sevdiyi yeməyi soruş.',
        thread: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "I'm at the cafe. Do you like pizza?" }], pills: ['Bu gün · 13:05', '13:06'], replies: ['Great! 😄', 'Cake! 🍰'] },
        fields: [
          { id: 'u6d7_c08a', label: 'Birinci mesaj', placeholder: 'Sevdiyini de', rule: said(`(?:${yesIDo('pizza')})|(?:${like('pizza')})`, 'Yes, I do.', 'I like pizza.'), purpose: 'sevdiyini demək', empty: 'Birinci mesajı da yaz.' },
          { id: 'u6d7_c08b', label: 'İkinci mesaj', placeholder: 'Ən sevdiyi yeməyi soruş', rule: said(whatsYour('food'), "What's your favorite food?"), purpose: 'ən sevdiyi yeməyi soruşmaq', empty: 'İkinci mesajı da yaz.' },
        ],
        variants: [
          forField('u6d7_c08a', other('Yes, I do.', ex('Yes, I do.', 'Do you like…? sualına Yes, I do. ilə cavab verirsən.', 'Yes, I do. — hə, sevirəm.', 'Do you like pizza? — Yes, I do.'))),
          ...askMistakes('food', "What's your favorite food? — Cake!").map(m => forField('u6d7_c08b', m)),
          forField('u6d7_c08b', other("What's your favorite food?", ex("What's your favorite food?", 'Soruşanda: What’s your favorite + food?', "What's your favorite food? — ən sevdiyin yemək nədir?", "What's your favorite food? — Cake!"))),
        ],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u6d7_c09', number: 9, title: 'Söhbət', why: '{B:gen} hər mesajına uyğun cavab verdin.',
      prompt: 'Sonra {B} də sənə yazır.\nHər mesajına uyğun cavabı seç.',
      rows: [{ en: "What's your favorite food?", az: 'My favorite food is pizza.', from: 'B' }, { en: 'Do you like chocolate?', az: 'Yes, I do.', from: 'B' }, { en: "What's your favorite drink?", az: 'My favorite drink is coffee.', from: 'B' }],
      extra: ['Yes, I am.'],
      variants: [other('Bir cavab yerində deyil.', ex("What's your favorite food? — My favorite food is pizza.; Do you like chocolate? — Yes, I do.; What's your favorite drink? — My favorite drink is coffee.", 'What’s your favorite…? — My favorite… is…; Do you like…? — Yes, I do.', "What's your favorite food? — My favorite food is pizza.", "What's your favorite drink? — My favorite drink is coffee."))],
      review: {
        title: 'Söhbət', why: '{G:gen} hər mesajına uyğun cavab verdin.',
        prompt: '{G} sənə mesajlar yazır.\nHər mesajına uyğun cavabı seç.',
        rows: [{ en: 'Do you like milk?', az: "No, I don't.", from: 'G' }, { en: "What's your favorite drink?", az: 'My favorite drink is coffee.', from: 'G' }, { en: "What's your favorite food?", az: 'My favorite food is pizza.', from: 'G' }],
        extra: ['My favorite drink are tea.'],
        variants: [other('Bir cavab yerində deyil.', ex("Do you like milk? — No, I don't.; What's your favorite drink? — My favorite drink is coffee.; What's your favorite food? — My favorite food is pizza.", 'Do you like…? — No, I don’t.; What’s your favorite…? — My favorite… is…', "What's your favorite drink? — My favorite drink is coffee.", "What's your favorite food? — My favorite food is pizza."))],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u6d7_c10', number: 10, title: 'Söhbəti sırala', why: 'Sual, cavab, “bəs sən?” və sənin cavabın düz sıradadır.', hint: 'Əvvəl {F} soruşur. Oh, nice! sonda gəlir.',
      prompt: 'Çatda {F} ilə yazışırsan.\nBalonlara toxun, mesajları sıraya düz.',
      rows: [{ en: '1', az: "What's your favorite food?", from: 'F' }, { en: '2', az: 'My favorite food is pizza. And you?', from: 'me' }, { en: '3', az: 'Pizza! I like pizza.', from: 'F' }, { en: '4', az: 'Oh, nice!', from: 'me' }],
      extra: [],
      variants: [other('Mesajların sırası düz deyil.', ex("What's your favorite food? → My favorite food is pizza. And you? → Pizza! I like pizza. → Oh, nice!", 'Əvvəl sual, sonra cavab və “bəs sən?”, sonra onun cavabı, sonda sənin cavabın.', "What's your favorite food? — My favorite food is pizza.", 'I like pizza. — Oh, nice!'))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, cavab, “bəs sən?” və onun cavabı düz sıradadır.', hint: 'Əvvəl {G} soruşur, sonra sən cavab verib “bəs sən?” deyirsən.',
        prompt: 'Çatda {G} ilə yazışırsan.\nBalonlara toxun, mesajları sıraya düz.',
        rows: [{ en: '1', az: "What's your favorite drink?", from: 'G' }, { en: '2', az: 'My favorite drink is coffee. And you?', from: 'me' }, { en: '3', az: 'My favorite drink is tea.', from: 'G' }, { en: '4', az: 'Oh, nice!', from: 'me' }],
        extra: [],
        variants: [other('Mesajların sırası düz deyil.', ex("What's your favorite drink? → My favorite drink is coffee. And you? → My favorite drink is tea. → Oh, nice!", 'Əvvəl sual, sonra cavab və “bəs sən?”, sonra onun cavabı.', "What's your favorite drink? — My favorite drink is coffee.", 'And you? — My favorite drink is tea.'))],
      },
    },
    {
      type: 'write', id: 'u6d7_c11', number: 11, title: 'Mesaj yaz', why: 'Ən sevdiyin yeməyi yazdın.', hint: 'My favorite + food + is + yeməyin adı. Hər yemək olar: pizza, cake və ya chocolate.',
      prompt: 'Gec saatda {G} yenə sənə yazır. Ən sevdiyin yemək hansıdır?\nÖz cavabını tam cümlə ilə yaz.', placeholder: 'Mesajını yaz',
      chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: "Hi! 😊 What's your favorite food?" }], reply: 'Oh, nice! 😋' },
      rule: said(myFavorite('food', FOOD_NAME), 'My favorite food is pizza.', 'My favorite food is cake.'),
      variants: [v(String.raw`\bis\s+(?:(?:a|an|the|my|your)\s+)?${NOT_FOOD}\b`, 'Bu, yemək deyil — yeməyin adını yaz.', 'My favorite food is pizza.', 'My favorite food is + yeməyin adı.', 'My favorite food is pizza.', "What's your favorite food? — My favorite food is pizza.", 'meaning'),
        ...favMistakes('food', 'My favorite food is pizza.', "What's your favorite food? — My favorite food is pizza."),
        v(String.raw`\bmy\s+${FAV}\s+drink\b`, 'Sual yemək haqqındadır: food.', 'My favorite food is pizza.', 'food — yemək; drink — içki.', 'My favorite food is pizza.', "What's your favorite food? — My favorite food is pizza.", 'meaning'),
        other('My favorite food is pizza.', ex('My favorite food is pizza.', 'My favorite + food + is + ad.', 'My favorite food is pizza. — ən sevdiyim yemək pizzadır.', "What's your favorite food? — My favorite food is pizza."))],
      review: {
        title: 'Mesaj yaz', why: 'Ən sevdiyin içkini yazdın.', hint: 'My favorite + drink + is + içkinin adı. Hər içki olar: tea, coffee və ya juice.',
        prompt: 'Axşam {B} soruşur. Ən sevdiyin içki hansıdır?\nÖz cavabını tam cümlə ilə yaz.', placeholder: 'Mesajını yaz',
        chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "What's your favorite drink?" }], reply: 'Oh, nice! 😄' },
        rule: said(myFavorite('drink', FOOD_NAME), 'My favorite drink is tea.', 'My favorite drink is coffee.'),
        variants: [v(String.raw`\bis\s+(?:(?:a|an|the|my|your)\s+)?${NOT_FOOD}\b`, 'Bu, içki deyil — içkinin adını yaz.', 'My favorite drink is tea.', 'My favorite drink is + içkinin adı.', 'My favorite drink is tea.', "What's your favorite drink? — My favorite drink is tea.", 'meaning'),
          ...favMistakes('drink', 'My favorite drink is tea.', "What's your favorite drink? — My favorite drink is tea."),
          other('My favorite drink is tea.', ex('My favorite drink is tea.', 'My favorite + drink + is + ad.', 'My favorite drink is tea. — ən sevdiyim içki çaydır.', "What's your favorite drink? — My favorite drink is tea."))],
      },
    },
  ],
  result: {
    done: ['Dərs 7 tamamlandı', 'Artıq ən sevdiyin yeməyi və içkini yazır və soruşursan.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Səs mesajını və “ən sevdiyin” sualını anlamaq', tasks: ['u6d7_c04', 'u6d7_c06', 'u6d7_c09', 'u6d7_c10'] },
      { group: 'Yazı', text: 'Ən sevdiyin yeməyi və içkini yazmaq, dostundan soruşmaq', tasks: ['u6d7_c02', 'u6d7_c07', 'u6d7_c08a', 'u6d7_c08b', 'u6d7_c11'] },
    ],
    closing: 'Növbəti dərs — bölmə söhbəti: {F} ilə kafedə.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: "What's your favorite food?", translation: 'Ən sevdiyin yemək nədir?', example: "What's your favorite food? — Cake!", exampleAz: 'Ən sevdiyin yemək nədir? — Tort!', usageNote: 'favorite — ən çox sevdiyin. Britaniyada favourite.', pronunciation: '/wʌts jʊr ˈfeɪvərɪt fud/', teachCard: 'u6d7_c03' },
    { word: 'My favorite drink is tea.', translation: 'Ən sevdiyim içki çaydır.', example: 'My favorite drink is tea. And you?', exampleAz: 'Ən sevdiyim içki çaydır. Bəs sən?', usageNote: 'My favorite + drink / food + is + ad.', pronunciation: '/maɪ ˈfeɪvərɪt drɪŋk ɪz ti/', teachCard: 'u6d7_c05' },
    { word: 'pizza', translation: 'pizza', reading: 'pitsa', example: 'My favorite food is pizza!', exampleAz: 'Ən sevdiyim yemək pizzadır!', usageNote: 'zz — “ts” kimi: pitsa.', pronunciation: '/ˈpitsə/', teachCard: 'u6d7_c06' },
    { word: 'chocolate', translation: 'şokolad', reading: 'çoklıt', example: 'I have chocolate! Do you like chocolate?', exampleAz: 'Şokoladım var! Şokolad sevirsən?', usageNote: 'İki hecada oxunur: ÇOK-lıt.', pronunciation: '/ˈtʃɔklət/', teachCard: 'u6d7_c08' },
  ],
};

// Müəllim izahı: favorite — ən çox sevdiyin; My favorite + food / drink + is + ad; favorite / favourite.
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u6d7_c05', card: {
    type: 'explain', id: 'u6d7_c05t', number: 0,
    lead: 'favorite — ən çox sevdiyin. Cümlədə is lazımdır.', focus: 'favorite',
    sections: [
      { title: 'Ən sevdiyim', text: 'My favorite + yemək və ya içki + is + adı.', pairs: [{ en: 'My favorite food is cake.', az: 'Ən sevdiyim yemək tortdur.' }, { en: 'My favorite drink is tea.', az: 'Ən sevdiyim içki çaydır.' }] },
      { title: 'Soruşmaq', text: 'Dostunun ən sevdiyini soruşanda:', pairs: [{ en: "What's your favorite food?", az: 'Ən sevdiyin yemək nədir?' }] },
      { title: 'Yazılış', text: 'Amerikada favorite, Britaniyada favourite yazılır. İkisi də düzdür.', pairs: [{ en: 'favorite', az: 'ABŞ' }, { en: 'favourite', az: 'Britaniya' }] },
    ],
    attention: '“My favorite food cake.” olmur — is lazımdır.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u6d7_c05t: { title: 'Ən sevdiyin yemək necə deyilir?', eg: 'My favorite drink is tea.', topic: 'order' },
};
