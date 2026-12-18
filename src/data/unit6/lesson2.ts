// Bölmə 6 · Dərs 2 — Qəhvə sevirəm (I like coffee. · I don't like milk. · Do you like tea?)
// docs/BOLME_6_XERITESI.md. Eyni şənbə səhəri, {G:gen} evində səhər yeməyi. {F} qəhvə sevir, süd sevmir; {G} şəkər təklif edir.
// {B} hələ kafedədir — mesajla soruşur (c10). Bir hissəli dərsdir (3 kart + sugar).
// Götürür → Əlavə edir: Dərs 1-in tea / coffee / water / juice, No, thanks., Bölmə 4-ün Do you…? — Yes, I do. / No, I don't.,
// Bölmə 3-ün Me too! → like: sevirəm, sevmirəm, soruşuram.
// Kart: I like coffee. · I don't like milk. · Do you like tea? Vurğu: sugar. İzah: like — am yoxdur, “sevmirəm” don't ilə, qısa cavab do.
// Ekranlar: dinləmə (c03), səslə cavab (c05, c09), Söhbəti tamamla (c07), Söhbəti sırala (c08), mesaj (c10).
// Tipik səhvlər: “I am like coffee”, “I not like milk”, “I likes”, “Yes, I like.”, “Yes, I am.”; oxunuş: like — “layk”.
import type { DesignLesson, ExplainCard } from '../designLessonTypes';
import { ex, onlyWhen, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { LEAD, NEG, SECTION, TAIL, contradiction, doMistakes, like, likeMistakes, likeOrNot, v } from './shared';

/** “No, thanks.” alone answers the offer but leaves out what the task asks for. */
const onlyNo = (model: string, example: string) =>
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?no[,!.]?\s*(?:thanks|thank\s+you)?\s*[.!]*$`, 'İmtina etdin. Səbəbini də de: I don’t like…', model, 'Tapşırıq iki şey istəyir: nəzakətli “yox” və sevmədiyini demək.', `${model} — tam cavab.`, example, 'missing');
/** Sərbəst cavab (16 Dec 2026): “Milk?” — the task asks two things: answer the offer (yes / no) AND say whether you
 *  like it. Both orders of taste are accepted with a no: “No, thanks. I like milk.” (one may like milk and not want it
 *  now — ChatGPT, 16 Dec). One part alone is incomplete (missing). “Yes, please. I don't like milk.” stays not accepted:
 *  taking what you say you dislike does not fit the situation (reply, not a language error).
 *  “No, I don't. I don't like milk.” stays accepted as before (dontLike allowed it); a bare “No, I don't.” is reply. */
const OFFER_YES = String.raw`(?:yes|sure|ok(?:ay)?|thanks|thank\s+you)[,!.]?\s*(?:(?:please|thanks|thank\s+you|i\s+do)[,!.]?\s*)?`;
const OFFER_NO = String.raw`(?:no[,!.]?\s*i\s+don't[,!.]?\s*|no[,!.]?\s*(?:(?:thanks|thank\s+you)[,!.]?\s*)?(?:sorry[,!.]?\s*)?|sorry[,!.]?\s*)`;
/** A polite refusal that may go with liking milk: “No, thanks. I like milk.”, “Sorry, I like milk.” (not a bare “No, I like milk.”). */
const REFUSE = String.raw`(?:no[,!.]?\s*(?:thanks|thank\s+you)[,!.]?\s*(?:sorry[,!.]?\s*)?|(?:no[,!.]?\s*)?sorry[,!.]?\s*)`;
const MILK = String.raw`${LEAD}(?:${OFFER_YES}i\s+(?:really\s+)?like\s+milk|${OFFER_NO}i\s+(?:really\s+)?(?:don't|do\s+not)\s+like\s+milk`
  + String.raw`|${REFUSE}i\s+(?:really\s+)?like\s+milk)${TAIL}`;
const MILK_BOTH = v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b[^?]*?\bi\s+(?:really\s+)?(?:don'?t|do\s+not)\s+like\s+milk\b`, 'Süd istəyirsən, amma sevmirsən? Bu vəziyyətə uyğun gəlmir. Birini seç.', "No, thanks. I don't like milk.",
  'Sevmədiyin şeyi qəbul etmək qəribə səslənir. Razılaşırsansa — I like milk. İmtina edirsənsə — I don’t like milk.', "Yes, please. I like milk. / No, thanks. I don't like milk.", "Milk? — No, thanks. I don't like milk.", 'reply');
const ONLY_YES = v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)[,!.]?\s*(?:please|thanks|thank\s+you)?\s*[.!]*$`, 'Razılaşdın. Səbəbini də de: I like milk.', 'Yes, please. I like milk.',
  'Tapşırıq iki şey istəyir: qısa cavab və sevib-sevmədiyini demək.', 'Yes, please. I like milk. — tam cavab.', "Milk? — No, thanks. I don't like milk.", 'missing');
/** Only the taste, no answer to the offer. */
const ONLY_LIKE = v(String.raw`${LEAD}i\s+(?:really\s+)?like\s+milk${TAIL}`, 'Sevdiyini dedin. Əvvəl təklifə cavab ver: Yes, please.', 'Yes, please. I like milk.',
  'Tapşırıq iki şey istəyir: təklifə qısa cavab (Yes, please. / No, thanks.) və sevib-sevmədiyini demək.', 'Yes, please. I like milk. — tam cavab.', "Milk? — No, thanks. I don't like milk.", 'missing');
const ONLY_DISLIKE = v(String.raw`${LEAD}i\s+(?:really\s+)?(?:don'?t|do\s+not)\s+like\s+milk${TAIL}`, 'Sevmədiyini dedin. Əvvəl nəzakətlə imtina et: No, thanks.', "No, thanks. I don't like milk.",
  'Tapşırıq iki şey istəyir: təklifə qısa cavab (Yes, please. / No, thanks.) və sevib-sevmədiyini demək.', "No, thanks. I don't like milk. — tam cavab.", "Milk? — No, thanks. I don't like milk.", 'missing');
/** “No, I don't.” answers “Do you…?”, not an offer. */
const NO_I_DONT = v(String.raw`\bno[,!.]?\s*i\s+(?:don't|do\s+not)\s*(?:[.!,]|$)`, 'No, I don’t. — Do you sualının cavabıdır. Təklifə: No, thanks.', "No, thanks. I don't like milk.",
  'Təklifə Yes, please. və ya No, thanks. ilə cavab verirsən.', "Milk? — No, thanks. I don't like milk. — tam cavab.", "Milk? — No, thanks. I don't like milk.", 'reply');
const SUGAR = like('sugar');

export const lesson2: DesignLesson = {
  id: 'a1_en_b6_d2', order: 91, unit: 6, number: 2, title: 'Qəhvə sevirəm', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6d2_c01', badge: SECTION, subtitle: 'Süfrə arxasındasınız. {F} qəhvəsini içir, {G} süd və şəkər gətirir. Hər kəs nəyi sevdiyini deyir.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Nəyi sevdiyimi deyə bilirəm.' },
        { icon: 'wave', text: 'Nəyi sevmədiyimi nəzakətlə deyə bilirəm.' },
        { icon: 'bye', text: 'Başqasından nəyi sevdiyini soruşa bilirəm.' },
      ],
    },
    {
      type: 'word', id: 'u6d2_c02', number: 2, scenes: ['mascot/point'],
      word: 'I like coffee.', pronunciation: '/aɪ laɪk ˈkɔfi/', reading: 'ay layk kofi', az: 'Qəhvə sevirəm.',
      structure: ['I like + şey.'],
      notes: ['like — “sevirəm, xoşuma gəlir”. I like — “mən sevirəm”; am lazım deyil.'],
      example: 'Coffee, please. I like coffee.', exampleAz: 'Qəhvə, zəhmət olmasa. Qəhvə sevirəm.',
    },
    {
      type: 'choice', id: 'u6d2_c03', heard: { who: 'G' }, number: 3, title: 'Dinlə və anla', why: 'I like tea. — “çay sevirəm”.', hint: 'Ortadakı söz like-dır: “sevirəm”. Can I have…? — “olar?”.',
      prompt: '{G} fincanına çay tökür və {F:dat} deyir.\n{G} nə deyir?', audio: 'Oh, I like tea.',
      options: ['Çay sevirəm.', 'Çay olar?', 'Bu, çaydır.'], answer: 'Çay sevirəm.',
      variants: [
        pick('Çay olar?', 'Səsdə Can I have…? yoxdur — I like var.', ex('Çay sevirəm.', 'I like — “sevirəm”.', 'I like tea. — çay sevirəm; Can I have a tea? — çay olar?', 'Oh, I like tea.'), 'hearing'),
        pick('Bu, çaydır.', 'Səsdə It’s yoxdur — I like var.', ex('Çay sevirəm.', 'I like — “sevirəm”.', "I like tea. — çay sevirəm; It's tea. — bu, çaydır.", 'Oh, I like tea.'), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'I like juice. — “şirə sevirəm”.', hint: 'Ortadakı söz like-dır: “sevirəm”.',
        prompt: 'Ofisdə nahar fasiləsidir. {B} şirəsini götürüb deyir.\n{B} nə deyir?', audio: 'I like juice.',
        options: ['Şirə olar?', 'Şirə sevirəm.', 'Şirə sevmirəm.'], answer: 'Şirə sevirəm.',
        variants: [
          pick('Şirə olar?', 'Səsdə Can I have…? yoxdur — I like var.', ex('Şirə sevirəm.', 'I like — “sevirəm”.', 'I like juice. — şirə sevirəm; Can I have a juice? — şirə olar?', 'I like juice.'), 'hearing'),
          pick('Şirə sevmirəm.', 'Səsdə don’t yoxdur.', ex('Şirə sevirəm.', 'I like — “sevirəm”; “sevmirəm” — I don’t like.', "I like juice. — sevirəm; I don't like juice. — sevmirəm.", 'I like juice.'), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u6d2_c04', number: 4, scenes: ['mascot/point'],
      word: "I don't like milk.", pronunciation: '/aɪ doʊnt laɪk mɪlk/', reading: 'ay dount layk milk', az: 'Süd sevmirəm.',
      structure: ["I don't like + şey."],
      notes: ["don't — do not-un qısa forması. Sevmirəm — I don't like (am yox, not tək yox)."],
      example: "I like tea. I don't like milk.", exampleAz: 'Çay sevirəm. Süd sevmirəm.',
    },
    {
      type: 'voice', id: 'u6d2_c05', speaker: 'G', number: 5, title: 'Səslə cavab', why: 'Təklifə cavab verdin və səbəbini dedin.', hint: 'Əvvəl qısa cavab: Yes, please. və ya No, thanks. Sonra de ki, bunu sevirsən və ya sevmirsən.',
      prompt: '{G} sənə qəhvə verir və soruşur.\nRazılaş və ya nəzakətlə imtina et. Sonra de ki, bunu sevirsən, ya yox.', audio: 'Milk?', reply: 'OK!', choices: ['yes', 'no'],
      rule: said(MILK, "No, thanks. I don't like milk.", 'Yes, please. I like milk.'),
      variants: [MILK_BOTH, NO_I_DONT, onlyNo("No, thanks. I don't like milk.", "Milk? — No, thanks. I don't like milk."), ONLY_YES, ONLY_LIKE, ONLY_DISLIKE, ...likeMistakes("No, thanks. I don't like milk.", "Milk? — No, thanks. I don't like milk."),
        other("No, thanks. I don't like milk.", ex("No, thanks. I don't like milk. / Yes, please. I like milk.", 'Əvvəl nəzakətli cavab, sonra səbəb: I like milk. və ya I don’t like milk.', "I don't like milk. — süd sevmirəm.", "Milk? — No, thanks. I don't like milk."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Təklifə cavab verdin və səbəbini dedin.', hint: 'Əvvəl qısa cavab: Yes, please. və ya No, thanks. Sonra de ki, bunu sevirsən və ya sevmirsən.',
        prompt: 'Ofisdə {B} çay hazırlayır və sənə nəsə təklif edir.\nRazılaş və ya nəzakətlə imtina et. Sonra de ki, bunu sevirsən, ya yox.', audio: 'Milk?', reply: 'OK!', choices: ['yes', 'no'],
        rule: said(MILK, "No, thanks. I don't like milk.", 'Yes, please. I like milk.'),
        variants: [MILK_BOTH, NO_I_DONT, onlyNo("No, thanks. I don't like milk.", "Milk? — No, thanks. I don't like milk."), ONLY_YES, ONLY_LIKE, ONLY_DISLIKE, ...likeMistakes("No, thanks. I don't like milk.", "Milk? — No, thanks. I don't like milk."),
          other("No, thanks. I don't like milk.", ex("No, thanks. I don't like milk. / Yes, please. I like milk.", 'Əvvəl nəzakətli cavab, sonra səbəb: I like milk. və ya I don’t like milk.', "I don't like milk. — süd sevmirəm.", "Milk? — No, thanks. I don't like milk."))],
      },
    },
    {
      type: 'word', id: 'u6d2_c06', number: 6, scenes: ['mascot/ask'],
      word: 'Do you like tea?', pronunciation: '/du ju laɪk ti/', reading: 'du yu layk ti', az: 'Çay sevirsən?',
      structure: ['Do you like + şey?'],
      notes: ['Sual Do ilə başlayır. Qısa cavab: Yes, I do. / No, I don’t. — like təkrar olunmur.'],
      example: 'Do you like tea? — Yes, I do.', exampleAz: 'Çay sevirsən? — Hə, sevirəm.',
    },
    {
      type: 'choice', id: 'u6d2_c07', number: 8, title: 'Söhbəti tamamla', why: '{G} qəhvə sevir: Yes, I do.', hint: 'Sual Do ilə başlayır. Qısa cavabda da do gəlir.',
      prompt: '{F} {G:abl} soruşur. {G} qəhvə sevir.\nHansı cavab uyğundur?',
      dialog: [{ from: 'F', text: '{NE:G}, do you like coffee?' }],
      gap: { speaker: 'G', before: '', after: '' },
      options: ['Yes, I like.', 'Yes, I do.', 'Yes, I am.'], answer: 'Yes, I do.',
      variants: [
        pick('Yes, I like.', 'Qısa cavabda like təkrar olunmur.', ex('Yes, I do.', 'Do you like…? sualına Yes, I do. ilə cavab verirsən.', 'Do you like coffee? — Yes, I do.', '{NE:G}, do you like coffee? — Yes, I do.'), 'do'),
        pick('Yes, I am.', 'Yes, I am. — Are you…? sualının cavabıdır.', ex('Yes, I do.', 'Sual do ilə başlayır — cavabda da do.', 'Do you…? — Yes, I do.; Are you…? — Yes, I am.', '{NE:G}, do you like coffee? — Yes, I do.'), 'do'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{G} şəkər sevmir: No, I don’t.', hint: 'Sual Do ilə başlayır. Cavabda hansı köməkçi söz gəlir?',
        prompt: 'Ofisdə {B} {G:abl} soruşur. {G} şəkər sevmir.\nHansı cavab uyğundur?',
        dialog: [{ from: 'B', text: 'Do you like sugar?' }],
        gap: { speaker: 'G', before: '', after: '' },
        options: ["No, I'm not.", 'No, I not.', "No, I don't."], answer: "No, I don't.",
        variants: [
          pick("No, I'm not.", 'Sual do ilə başlayır — am yox.', ex("No, I don't.", 'Do you…? — No, I don’t.; Are you…? — No, I’m not.', "Do you like sugar? — No, I don't.", "Do you like sugar? — No, I don't."), 'do'),
          pick('No, I not.', '“Yox” cavabında don’t lazımdır.', ex("No, I don't.", 'not tək işlənmir: don’t.', "No, I don't. — düzdür; No, I not. — olmur.", "Do you like sugar? — No, I don't."), 'do'),
        ],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u6d2_c08', number: 10, title: 'Söhbəti sırala', why: 'Təklif, cavab, “mən də” və yeni təklif düz sıradadır.', hint: 'Əvvəl şirə təklifi, sonra cavab; Me too! “I like coffee.”-dən sonra gəlir, axırda süd.',
      prompt: 'Süfrədə {G} və {F} danışır.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Juice?', from: 'G' }, { en: '2', az: 'No, thanks. I like coffee.', from: 'F' }, { en: '3', az: 'Me too! Milk?', from: 'G' }, { en: '4', az: "No, thanks. I don't like milk.", from: 'F' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Juice? → No, thanks. I like coffee. → Me too! Milk? → No, thanks. I don't like milk.", 'Əvvəl təklif və cavab, sonra “mən də” və yeni təklif, axırda imtina.', 'Juice? — No, thanks. I like coffee.', "Milk? — No, thanks. I don't like milk."))],
      review: {
        title: 'Söhbəti sırala', why: 'Seçim sualı, cavab, təklif və imtina düz sıradadır.', hint: 'Əvvəl “çay, yoxsa qəhvə?”, sonra seçim; süd təklifi ondan sonra gəlir.',
        prompt: 'Ofisdə {B} çay hazırlayır və səndən soruşur.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: 'Tea or coffee?', from: 'B' }, { en: '2', az: 'Tea, please. I like tea.', from: 'me' }, { en: '3', az: 'Milk?', from: 'B' }, { en: '4', az: "No, thanks. I don't like milk.", from: 'me' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Tea or coffee? → Tea, please. I like tea. → Milk? → No, thanks. I don't like milk.", 'Əvvəl seçim sualı və cavab, sonra təklif və imtina.', 'Tea or coffee? — Tea, please.', "Milk? — No, thanks. I don't like milk."))],
      },
    },
    {
      type: 'voice', id: 'u6d2_c09', speaker: 'F', number: 11, title: 'Səslə cavab', why: 'Razılaşdın və şəkər sevdiyini dedin.', hint: 'Əvvəl “hə, zəhmət olmasa”, sonra “şəkər sevirəm”.',
      prompt: '{F} qəhvəsinə şəkər qoyur və sənə də təklif edir. Sən şəkər sevirsən.\nRazılaş və şəkər sevdiyini de.', audio: 'Sugar?', reply: 'Here you go!',
      rule: said(SUGAR, 'Yes, please. I like sugar.', 'I like sugar.'),
      variants: [...likeMistakes('Yes, please. I like sugar.', 'Sugar? — Yes, please. I like sugar.'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Razılaşdın. Şəkər sevdiyini də de: I like sugar.', 'Yes, please. I like sugar.', 'Tapşırıq iki şey istəyir: razılaşmaq və sevdiyini demək.', 'Yes, please. I like sugar. — tam cavab.', 'Sugar? — Yes, please. I like sugar.', 'missing'),
        v(String.raw`\bdon't\s+like\b|^(?:\p{L}+[,!.]?\s+)?no\b`, 'Sən şəkər sevirsən.', 'Yes, please. I like sugar.', 'Şəkər sevirsən — təklifi qəbul edirsən.', "I like sugar. — sevirəm; I don't like sugar. — sevmirəm.", 'Sugar? — Yes, please. I like sugar.', 'situation'),
        other('Yes, please. I like sugar.', ex('Yes, please. I like sugar.', 'Razılaşırsan və sevdiyini deyirsən: I like…', 'I like sugar. — şəkər sevirəm.', 'Sugar? — Yes, please. I like sugar.'))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Razılaşdın və şəkər sevdiyini dedin.', hint: 'Əvvəl “hə, zəhmət olmasa”, sonra “şəkər sevirəm”.',
        prompt: 'Kafedə {B} çayına şəkər qoyur və sənə də təklif edir. Sən şəkər sevirsən.\nRazılaş və şəkər sevdiyini de.', audio: 'Sugar?', reply: 'Here you go!',
        rule: said(SUGAR, 'Yes, please. I like sugar.', 'I like sugar.'),
        variants: [...likeMistakes('Yes, please. I like sugar.', 'Sugar? — Yes, please. I like sugar.'),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Razılaşdın. Şəkər sevdiyini də de: I like sugar.', 'Yes, please. I like sugar.', 'Tapşırıq iki şey istəyir: razılaşmaq və sevdiyini demək.', 'Yes, please. I like sugar. — tam cavab.', 'Sugar? — Yes, please. I like sugar.', 'missing'),
          other('Yes, please. I like sugar.', ex('Yes, please. I like sugar.', 'Razılaşırsan və sevdiyini deyirsən: I like…', 'I like sugar. — şəkər sevirəm.', 'Sugar? — Yes, please. I like sugar.'))],
      },
    },
    {
      type: 'write', id: 'u6d2_c10', number: 9, title: 'Mesaj yaz', why: 'Suala uyğun cavab yazdın.', hint: 'Sual Do ilə başlayır. Cavabda hansı köməkçi söz gəlir? Sevirsənmi, yox?',
      prompt: '{B} yenə yazır: o hələ kafedədir və sənə içki almaq istəyir.\nÖz cavabını yaz.', placeholder: 'Mesajını yaz', choices: ['yes', 'no'],
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! I'm at the cafe. Do you like juice?" }], reply: 'Oh, OK! 😄' },
      rule: said(likeOrNot('juice', 'coffee'), 'Yes, I do. I like juice.', 'Yes, I do.', "No, I don't.", "No, I don't. I don't like juice.", "I don't like juice."),
      variants: [contradiction('juice', 'Yes, I do. I like juice.', 'Do you like juice? — Yes, I do.'),
        ...onlyWhen(NEG, [...doMistakes('Yes, I do.', 'Do you like juice? — Yes, I do.'), ...likeMistakes('Yes, I do. I like juice.', 'Do you like juice? — Yes, I do. I like juice.')], true),
        ...onlyWhen(NEG, [...doMistakes("No, I don't.", 'Do you like juice? — Yes, I do.'), ...likeMistakes("No, I don't. I don't like juice.", 'Do you like juice? — Yes, I do. I like juice.')]),
        other('Yes, I do. I like juice.', ex("Yes, I do. I like juice. / No, I don't.", 'Do you like…? — Yes, I do. və ya No, I don’t.; sonra istəsən: I like… / I don’t like…', 'Yes, I do. I like juice. — hə, şirə sevirəm.', 'Do you like juice? — Yes, I do.'))],
      review: {
        title: 'Mesaj yaz', why: 'Suala uyğun cavab yazdın.', hint: 'Sual Do ilə başlayır. Cavabda hansı köməkçi söz gəlir? Sevirsənmi, yox?',
        prompt: 'Axşamdır. {F} sənə içki almaq istəyir və yazır.\nÖz cavabını yaz.', placeholder: 'Mesajını yaz', choices: ['yes', 'no'],
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! Do you like tea?' }], reply: 'Oh, OK! 😄' },
        rule: said(likeOrNot('tea', 'coffee'), 'Yes, I do. I like tea.', 'Yes, I do.', "No, I don't.", "No, I don't. I don't like tea.", "I don't like tea."),
        variants: [contradiction('tea', 'Yes, I do. I like tea.', 'Do you like tea? — Yes, I do.'),
          ...onlyWhen(NEG, [...doMistakes('Yes, I do.', 'Do you like tea? — Yes, I do.'), ...likeMistakes('Yes, I do. I like tea.', 'Do you like tea? — Yes, I do. I like tea.')], true),
          ...onlyWhen(NEG, [...doMistakes("No, I don't.", 'Do you like tea? — Yes, I do.'), ...likeMistakes("No, I don't. I don't like tea.", 'Do you like tea? — Yes, I do. I like tea.')]),
          other('Yes, I do. I like tea.', ex("Yes, I do. I like tea. / No, I don't.", 'Do you like…? — Yes, I do. və ya No, I don’t.; sonra istəsən: I like… / I don’t like…', 'Yes, I do. I like tea. — hə, çay sevirəm.', 'Do you like tea? — Yes, I do.'))],
      },
    },
  ],
  result: {
    done: ['Dərs 2 tamamlandı', 'Artıq nəyi sevdiyini və sevmədiyini deyir, başqasından soruşursan.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: '“Sevirəm” cümləsini anlamaq, qısa cavab seçmək və söhbəti sıralamaq', tasks: ['u6d2_c03', 'u6d2_c07', 'u6d2_c08'] },
      { group: 'Danışıq', text: 'Nəzakətlə imtina edib sevmədiyini, razılaşıb sevdiyini demək', tasks: ['u6d2_c05', 'u6d2_c09'] },
      { group: 'Yazı', text: '“Sevirsən?” sualına mesajla cavab vermək', tasks: ['u6d2_c10'] },
    ],
    closing: 'Növbəti dərs — bazarda meyvələr.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'I like coffee.', translation: 'Qəhvə sevirəm.', example: 'Coffee, please. I like coffee.', exampleAz: 'Qəhvə, zəhmət olmasa. Qəhvə sevirəm.', usageNote: 'like — “sevirəm”; am yoxdur. like — “layk”.', pronunciation: '/aɪ laɪk ˈkɔfi/', teachCard: 'u6d2_c02' },
    { word: "I don't like milk.", translation: 'Süd sevmirəm.', example: "I like tea. I don't like milk.", exampleAz: 'Çay sevirəm. Süd sevmirəm.', usageNote: "Sevmirəm — I don't like (not tək yox).", pronunciation: '/aɪ doʊnt laɪk mɪlk/', teachCard: 'u6d2_c04' },
    { word: 'Do you like tea?', translation: 'Çay sevirsən?', example: 'Do you like tea? — Yes, I do.', exampleAz: 'Çay sevirsən? — Hə, sevirəm.', usageNote: "Qısa cavab: Yes, I do. / No, I don't.", pronunciation: '/du ju laɪk ti/', teachCard: 'u6d2_c06' },
    { word: 'sugar', translation: 'şəkər', reading: 'şuqır', example: 'Sugar? — Yes, please. I like sugar.', exampleAz: 'Şəkər? — Hə, zəhmət olmasa. Şəkər sevirəm.', usageNote: 's burada “ş” kimi oxunur: şuqır.', pronunciation: '/ˈʃʊɡər/', teachCard: 'u6d2_c09' },
  ],
};

// Müəllim izahı: like is a verb (no am); “not” is don't; Do you like…? — Yes, I do. / No, I don't.
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u6d2_c06', card: {
    type: 'explain', id: 'u6d2_c06t', number: 0,
    lead: 'like özü “sevmək” deməkdir, ona görə am lazım deyil.', focus: 'like',
    sections: [
      { title: 'Sevirəm / sevmirəm', text: 'Sevirəm — I like. Sevmirəm — I don’t like. Qarşısında am olmur.', pairs: [{ en: 'I like coffee.', az: 'Qəhvə sevirəm.' }, { en: "I don't like milk.", az: 'Süd sevmirəm.' }] },
      { title: 'Soruşanda', text: 'Sual Do ilə başlayır. Qısa cavabda like təkrar olunmur — do deyirsən.', pairs: [{ en: 'Do you like tea? — Yes, I do.', az: 'Çay sevirsən? — Hə.' }, { en: "Do you like milk? — No, I don't.", az: 'Süd sevirsən? — Yox.' }] },
    ],
    attention: '“I am like coffee” və “I not like milk” olmur. Düzü: I like coffee. / I don’t like milk.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u6d2_c06t: { title: 'Sevirəm, sevmirəm, sevirsən?', eg: "I like coffee. I don't like milk.", topic: 'short' },
};
