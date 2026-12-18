// Bölmə 6 · Dərs 6 — Çox dadlıdır! (It's delicious! · I'm full.)
// docs/BOLME_6_XERITESI.md. Axşam {G:gen} nənəsinin evində şam yeməyidir. Sən və {F} qonaqsınız; nənə şorba və tort bişirib,
// {G} süfrədə hər şeyi təklif edir. {B} gec gəlir və mesaj yazır (c08). Bir hissəli dərsdir (2 kart + soup, cake), izah kartı yoxdur.
// Götürür → Əlavə edir: Dərs 1-in No, thanks., Dərs 4-ün I'm hungry. (əksi: I'm full.), Bölmə 1-in more, Dərs 2-nin
// Do you like…? → yeməyi tərifləmək, doyduğunu deyib nəzakətlə imtina etmək.
// Kart: It's delicious! · I'm full. Vurğu: soup, cake.
// Ekranlar: səslə cavab (c02, c11), Dinlə və təkrarla (c04), Söhbəti tamamla (c06), dinləmə (c07), mesaj (c08),
// Söhbət (c09), söhbəti sırala (c10).
// Tipik səhvlər: “It delicious”, “I full”, “I have full”, doyanda quru “No.”, “Yes” deyib imtina etmək;
// oxunuş: delicious — “dilişəs”, full — qısa “u”, soup — “sup”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { LEAD, SECTION, TAIL, v } from './shared';

const AM = String.raw`(?:i'm|i\s+am)\s+(?:really\s+)?`;
const IT_IS = String.raw`(?:it's|it\s+is)\s+(?:really\s+)?delicious`;
/** “It's delicious!”, “Oh, it's delicious!”, “Yes! It's delicious!” */
const DELICIOUS = String.raw`${LEAD}(?:yes[,!.]?\s*)?${IT_IS}${TAIL}`;
/** “No, thanks. I'm full.”, “I'm full, thanks.”, “It's delicious! No, thanks. I'm full.” */
const FULL = String.raw`${LEAD}(?:${IT_IS}[,!.]?\s*)?(?:(?:no|sorry)[,!.]?\s*)?(?:(?:thanks|thank\s+you)[,!.]?\s*)?${AM}full(?:[,!.]?\s*(?:thanks|thank\s+you))?(?:[,!.]?\s*${IT_IS})?${TAIL}`;
/** “Soup?” when you are hungry: “Yes, please. I'm hungry.” */
const HUNGRY = String.raw`${LEAD}(?:(?:yes|sure|ok(?:ay)?|thanks|thank\s+you)[,!.]?\s*(?:(?:please|thanks|thank\s+you)[,!.]?\s*)?)?${AM}hungry${TAIL}`;

/** “I'm full.” when you say no to more food. */
const fullMistakes = (model: string, example: string): Variant[] => [
  v(String.raw`\bi\s+full\b`, 'am lazımdır: I’m full.', model, 'full “tox, doymuş” deməkdir; “-am” hissəsini I’m verir.', "I'm full. — düzdür; I full. — olmur.", example, 'be'),
  v(String.raw`\bi\s+have\s+(?:a\s+)?full\b`, 'Doymuşam — I’m full; have yox.', model, 'hungry kimi: I’m + full.', "I'm full. — düzdür; I have full. — olmur.", example, 'literal'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?no\s*[.!]*$`, 'Yalnız “No.” quru səslənir: No, thanks. I’m full.', model, 'Nəzakətlə imtina: No, thanks. və səbəb — I’m full.', "More cake? — No, thanks. I'm full.", example, 'polite'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)\b`, 'Sən doymusan, daha istəmirsən: No, thanks.', model, 'Yes desən, sənə yenə yemək qoyacaqlar.', "More cake? — No, thanks. I'm full.", example, 'situation'),
  v(String.raw`\bhungry\b`, 'Sən doymusan: full. hungry — ac.', model, 'full — tox; hungry — ac.', "I'm full. — doymuşam; I'm hungry. — acmışam.", example, 'meaning'),
];
/** “It's delicious!” */
const deliciousMistakes = (model: string, example: string): Variant[] => [
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:it|this)\s+(?:really\s+)?delicious\b`, '’s lazımdır: It’s delicious!', model, 'It’s = It is. “-dır” hissəsini is verir.', "It's delicious! — düzdür; It delicious. — olmur.", example, 'be'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?delicious\s*[.!]*$`, 'Tam cümlə de: It’s delicious!', model, 'Təkcə söz yox — It’s ilə başla.', "It's delicious! — tam cümlə.", example, 'missing'),
];

export const lesson6: DesignLesson = {
  id: 'a1_en_b6_d6', order: 95, unit: 6, number: 6, title: 'Çox dadlıdır!', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6d6_c01', badge: SECTION, subtitle: 'Axşamdır. Sən və {F} {G:gen} nənəsinin evində qonaqsınız. Nənə şorba və tort bişirib.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Yeməyi tərifləyə bilirəm.' },
        { icon: 'wave', text: 'Doyduğumu deyib nəzakətlə imtina edə bilirəm.' },
        { icon: 'bye', text: 'Mesajla təklifə cavab verə bilirəm.' },
      ],
    },
    {
      type: 'voice', id: 'u6d6_c02', speaker: 'G', number: 2, title: 'Səslə cavab', why: 'Razılaşdın və acdığını dedin.', hint: 'Əvvəl “hə, zəhmət olmasa”, sonra “acmışam”.',
      prompt: 'Süfrə hazırdır. {G} nənəsinin şorbasını gətirir və sənə təklif edir. Sən acsan.\nRazılaş və acdığını de.', audio: 'Soup?', reply: 'Here you go!',
      rule: said(HUNGRY, "Yes, please. I'm hungry.", "I'm hungry."),
      variants: [
        v(String.raw`\bi\s+(?:have\s+)?hungry\b`, 'am lazımdır: I’m hungry.', "Yes, please. I'm hungry.", 'hungry “ac” deməkdir; “-am” hissəsini I’m verir.', "I'm hungry. — düzdür; I hungry. — olmur.", "Soup? — Yes, please. I'm hungry.", 'be'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Razılaşdın. Acdığını da de: I’m hungry.', "Yes, please. I'm hungry.", 'Tapşırıq iki şey istəyir: razılaşmaq və acdığını demək.', "Yes, please. I'm hungry. — tam cavab.", "Soup? — Yes, please. I'm hungry.", 'missing'),
        v(String.raw`\b(?:thirsty|full)\b`, 'Sən acsan: hungry.', "Yes, please. I'm hungry.", 'hungry — ac; thirsty — susuz.', "I'm hungry. — acmışam.", "Soup? — Yes, please. I'm hungry.", 'meaning'),
        other("Yes, please. I'm hungry.", ex("Yes, please. I'm hungry.", 'Razılaşırsan və acdığını deyirsən.', "I'm hungry. — acmışam.", "Soup? — Yes, please. I'm hungry."))],
      review: {
        speaker: undefined, title: 'Səslə cavab', why: 'Razılaşdın və acdığını dedin.', hint: 'Əvvəl “hə, zəhmət olmasa”, sonra “acmışam”.',
        prompt: 'Restorandasan. Ofisiant sənə günün şorbasını təklif edir. Sən acsan.\nRazılaş və acdığını de.', audio: 'Soup?', reply: 'Sure!',
        rule: said(HUNGRY, "Yes, please. I'm hungry.", "I'm hungry."),
        variants: [
          v(String.raw`\bi\s+(?:have\s+)?hungry\b`, 'am lazımdır: I’m hungry.', "Yes, please. I'm hungry.", 'hungry “ac” deməkdir; “-am” hissəsini I’m verir.', "I'm hungry. — düzdür; I hungry. — olmur.", "Soup? — Yes, please. I'm hungry.", 'be'),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Razılaşdın. Acdığını da de: I’m hungry.', "Yes, please. I'm hungry.", 'Tapşırıq iki şey istəyir: razılaşmaq və acdığını demək.', "Yes, please. I'm hungry. — tam cavab.", "Soup? — Yes, please. I'm hungry.", 'missing'),
          other("Yes, please. I'm hungry.", ex("Yes, please. I'm hungry.", 'Razılaşırsan və acdığını deyirsən.', "I'm hungry. — acmışam.", "Soup? — Yes, please. I'm hungry."))],
      },
    },
    {
      type: 'word', id: 'u6d6_c03', number: 3, scenes: ['mascot/point'],
      word: "It's delicious!", pronunciation: '/ɪts dɪˈlɪʃəs/', reading: 'its di**li**şəs', az: 'Çox dadlıdır!',
      structure: ["it's = it is — bu, o", 'delicious — çox dadlı, ləzzətli'],
      notes: ['Sözbəsöz: “o, dadlıdır”. delicious özü “çox dadlı” deməkdir. “ci” burada “ş” kimi oxunur, vurğu ikinci hecadadır: di-Lİ-şəs.'],
      example: "Oh, it's delicious!", exampleAz: 'Oh, çox dadlıdır!',
    },
    {
      type: 'voice', id: 'u6d6_c04', number: 4, title: 'Dinlə və təkrarla', why: 'Cümləni dedin: It’s delicious!', hint: 'Əvvəl yavaş dinlə: delicious-da vurğu ikinci hecadadır.',
      prompt: '{F} şorbanı dadır və nənəyə gülümsəyir.\nDinlə, sonra eyni cür de.', audio: "It's delicious!", repeat: { stress: 'li', note: 'delicious — “di-Lİ-şəs”: “ci” burada “ş” kimi.', reading: 'its di-Lİ-şəs' },
      rule: said(DELICIOUS, "It's delicious!"),
      variants: [...deliciousMistakes("It's delicious!", "Oh, it's delicious!"), other("It's delicious!", ex("It's delicious!", 'Yeməyi tərifləyəndə It’s delicious! deyirsən.', "It's delicious! — çox dadlıdır!", "Oh, it's delicious!"))],
      review: {
        title: 'Dinlə və təkrarla', why: 'Cümləni dedin: It’s delicious!', hint: 'Sürət düyməsi ilə yavaş dinlə, sonra cümləni bir nəfəsdə de.',
        prompt: 'Kafedə {B} sendviçini dadır və deyir.\nDinlə, sonra eyni cür de.', audio: "It's delicious!", repeat: { stress: 'li', note: 'delicious — “di-Lİ-şəs”: “ci” burada “ş” kimi.', reading: 'its di-Lİ-şəs' },
        rule: said(DELICIOUS, "It's delicious!"),
        variants: [...deliciousMistakes("It's delicious!", "Oh, it's delicious!"), other("It's delicious!", ex("It's delicious!", 'Yeməyi tərifləyəndə It’s delicious! deyirsən.', "It's delicious! — çox dadlıdır!", "Oh, it's delicious!"))],
      },
    },
    {
      type: 'word', id: 'u6d6_c05', number: 5, scenes: ['mascot/point'],
      word: "I'm full.", pronunciation: '/aɪm fʊl/', reading: 'aym ful', az: 'Doymuşam.',
      structure: ["I'm + full."],
      notes: ['full — tox, dolu. “Doymuşam” — I’m full: hungry kimi, am lazımdır, have yox. u qısadır: ful.'],
      example: "More soup? — No, thanks. I'm full.", exampleAz: 'Daha şorba? — Yox, sağ ol. Doymuşam.',
    },
    {
      type: 'choice', id: 'u6d6_c06', number: 6, title: 'Söhbəti tamamla', why: '{F} nəzakətlə imtina edir və doyduğunu deyir.', hint: 'Nəzakətlə imtina: No, thanks. Sonra səbəb: doymuşam.',
      prompt: '{G} {F:dat} yenə şorba təklif edir. {F} artıq doyub.\nHansı cavab uyğundur?',
      dialog: [{ from: 'G', text: 'More soup?' }],
      gap: { speaker: 'F', before: '', after: '' },
      options: ["No, thanks. I'm full.", "No. I'm full.", 'No, thanks. I have full.'], answer: "No, thanks. I'm full.",
      variants: [
        pick("No. I'm full.", 'Yalnız “No.” quru səslənir: No, thanks.', ex("No, thanks. I'm full.", 'Nəzakətlə imtina: No, thanks. və səbəb — I’m full.', "More soup? — No, thanks. I'm full.", "More soup? — No, thanks. I'm full."), 'polite'),
        pick('No, thanks. I have full.', 'Doymuşam — I’m full; have yox.', ex("No, thanks. I'm full.", 'hungry kimi: I’m + full.', "I'm full. — düzdür; I have full. — olmur.", "More soup? — No, thanks. I'm full."), 'literal'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{B} nəzakətlə imtina edir və doyduğunu deyir.', hint: 'Nəzakətlə imtina: No, thanks. Sonra səbəb: doymuşam.',
        prompt: 'Ofisdə nahardan sonra {G} {B:dat} yenə çörək təklif edir. {B} artıq doyub.\nHansı cavab uyğundur?',
        dialog: [{ from: 'G', text: 'More bread?' }],
        gap: { speaker: 'B', before: '', after: '' },
        options: ['No, thanks. I have full.', "No, thanks. I'm full.", "No. I'm full."], answer: "No, thanks. I'm full.",
        variants: [
          pick("No. I'm full.", 'Yalnız “No.” quru səslənir: No, thanks.', ex("No, thanks. I'm full.", 'Nəzakətlə imtina: No, thanks. və səbəb — I’m full.', "More bread? — No, thanks. I'm full.", "More bread? — No, thanks. I'm full."), 'polite'),
          pick('No, thanks. I have full.', 'Doymuşam — I’m full; have yox.', ex("No, thanks. I'm full.", 'hungry kimi: I’m + full.', "I'm full. — düzdür; I have full. — olmur.", "More bread? — No, thanks. I'm full."), 'literal'),
        ],
      },
    },
    {
      type: 'choice', id: 'u6d6_c07', heard: { who: 'G' }, number: 7, title: 'Dinlə və anla', why: 'It’s delicious! — “çox dadlıdır!”', hint: 'delicious, full, hungry — hansını eşidirsən?',
      prompt: '{G} nənənin şorbasını dadır və {F:dat} deyir.\n{G} nə deyir?', audio: "Oh, it's delicious!",
      options: ['Doymuşam.', 'Çox dadlıdır!', 'Acmışam.'], answer: 'Çox dadlıdır!',
      variants: [
        pick('Doymuşam.', 'Doymuşam — I’m full. Səsdə It’s delicious! var.', ex('Çox dadlıdır!', 'delicious — çox dadlı; full — tox.', "It's delicious! — çox dadlıdır!; I'm full. — doymuşam.", "Oh, it's delicious!"), 'hearing'),
        pick('Acmışam.', 'Acmışam — I’m hungry. Səsdə It’s delicious! var.', ex('Çox dadlıdır!', 'delicious — çox dadlı; hungry — ac.', "It's delicious! — çox dadlıdır!; I'm hungry. — acmışam.", "Oh, it's delicious!"), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'I’m full. — “doymuşam”.', hint: 'delicious, full, hungry — hansını eşidirsən?',
        prompt: 'Restoranda ofisiant {B:dat} yenə çörək təklif edir.\n{B} nə deyir?', audio: "No, thanks. I'm full.",
        options: ['Çox dadlıdır!', 'Yox, sağ ol. Acmışam.', 'Yox, sağ ol. Doymuşam.'], answer: 'Yox, sağ ol. Doymuşam.',
        variants: [
          pick('Çox dadlıdır!', 'Çox dadlıdır — It’s delicious! Səsdə I’m full. var.', ex('Yox, sağ ol. Doymuşam.', 'full — tox; delicious — çox dadlı.', "I'm full. — doymuşam; It's delicious! — çox dadlıdır!", "No, thanks. I'm full."), 'hearing'),
          pick('Yox, sağ ol. Acmışam.', 'Acmışam — I’m hungry. Səsdə I’m full. var.', ex('Yox, sağ ol. Doymuşam.', 'full — tox; hungry — ac.', "I'm full. — doymuşam; I'm hungry. — acmışam.", "No, thanks. I'm full."), 'hearing'),
        ],
      },
    },
    {
      type: 'write', id: 'u6d6_c08', number: 8, title: 'Mesaj yaz', why: 'Yazdın: No, thanks. I’m full.', hint: 'Nəzakətlə imtina et, sonra doyduğunu yaz.',
      prompt: 'Şam yeməyindən sonra {B} sənə yazır. Sən artıq doymusan.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! I have cake! 🍰 Are you hungry?' }], reply: 'OK! 😄' },
      tiles: ['No,', 'thanks.', "I'm", 'full', '.', 'have', 'hungry', 'Yes,'], rule: said(FULL, "No, thanks. I'm full."),
      variants: [...fullMistakes("No, thanks. I'm full.", "Are you hungry? — No, thanks. I'm full."),
        other("No, thanks. I'm full.", ex("No, thanks. I'm full.", 'Nəzakətlə imtina edirsən və doyduğunu deyirsən.', "No, thanks. I'm full. — yox, sağ ol, doymuşam.", "Are you hungry? — No, thanks. I'm full."))],
      review: {
        title: 'Mesaj yaz', why: 'Yazdın: No, thanks. I’m full.', hint: 'Nəzakətlə imtina et, sonra doyduğunu yaz.',
        prompt: 'Nahardan sonra {F} sənə yazır. Sən artıq doymusan.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "I'm at the cafe. I have soup and bread. Are you hungry?" }], reply: 'OK! 😄' },
        tiles: ["I'm", 'Yes,', 'No,', 'full', 'hungry', '.', 'thanks.', 'have'], rule: said(FULL, "No, thanks. I'm full."),
        variants: [...fullMistakes("No, thanks. I'm full.", "Are you hungry? — No, thanks. I'm full."),
          other("No, thanks. I'm full.", ex("No, thanks. I'm full.", 'Nəzakətlə imtina edirsən və doyduğunu deyirsən.', "No, thanks. I'm full. — yox, sağ ol, doymuşam.", "Are you hungry? — No, thanks. I'm full."))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u6d6_c09', number: 9, title: 'Söhbət', why: '{G:gen} hər sözünə uyğun cavab verdin.',
      prompt: 'Süfrə arxasında {G} sənə suallar verir.\nHər sözünə uyğun cavabı seç.',
      rows: [{ en: 'Soup?', az: 'Yes, please.', from: 'G' }, { en: 'Do you like the soup?', az: "Yes, I do. It's delicious!", from: 'G' }, { en: 'More cake?', az: "No, thanks. I'm full.", from: 'G' }],
      extra: ['Yes, I am.'],
      variants: [other('Bir cavab yerində deyil.', ex("Soup? — Yes, please.; Do you like the soup? — Yes, I do. It's delicious!; More cake? — No, thanks. I'm full.", 'Təklifə — Yes, please.; Do you like…? — Yes, I do.; doymusansa — No, thanks. I’m full.', "Do you like the soup? — Yes, I do. It's delicious!", "More cake? — No, thanks. I'm full."))],
      review: {
        title: 'Söhbət', why: '{F:gen} hər sözünə uyğun cavab verdin.',
        prompt: '{F:gen} evində axşam yeməyidir. {F} sənə suallar verir.\nHər sözünə uyğun cavabı seç.',
        rows: [{ en: 'Cake?', az: 'Yes, please.', from: 'F' }, { en: 'Do you like the cake?', az: "Yes, I do. It's delicious!", from: 'F' }, { en: 'More tea?', az: "No, thanks. I'm full.", from: 'F' }],
        extra: ["I'm too!"],
        variants: [other('Bir cavab yerində deyil.', ex("Cake? — Yes, please.; Do you like the cake? — Yes, I do. It's delicious!; More tea? — No, thanks. I'm full.", 'Təklifə — Yes, please.; Do you like…? — Yes, I do.; doymusansa — No, thanks. I’m full.', "Do you like the cake? — Yes, I do. It's delicious!", "More tea? — No, thanks. I'm full."))],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u6d6_c10', number: 10, title: 'Söhbəti sırala', why: 'Sual, tərif, təklif və imtina düz sıradadır.', hint: 'Əvvəl “sevirsən?” sualı və tərif, sonra “daha?” və imtina.',
      prompt: 'Nənə tortu kəsir. {G} və {F} danışır.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Do you like the cake?', from: 'G' }, { en: '2', az: "Yes! It's delicious!", from: 'F' }, { en: '3', az: 'More cake?', from: 'G' }, { en: '4', az: "No, thanks. I'm full.", from: 'F' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Do you like the cake? → Yes! It's delicious! → More cake? → No, thanks. I'm full.", 'Əvvəl sual və tərif, sonra təklif və nəzakətli imtina.', "Do you like the cake? — Yes! It's delicious!", "More cake? — No, thanks. I'm full."))],
      review: {
        title: 'Söhbəti sırala', why: 'Təklif, tərif, ikinci təklif və imtina düz sıradadır.', hint: 'Əvvəl təklif və “hə”, sonra tərif; sonda imtina.',
        prompt: '{B:gen} evində {B} və {G} şam yeməyindədir.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: 'Soup?', from: 'B' }, { en: '2', az: "Yes, please. I'm hungry.", from: 'G' }, { en: '3', az: "Oh, it's delicious!", from: 'G' }, { en: '4', az: 'More soup?', from: 'B' }, { en: '5', az: "No, thanks. I'm full.", from: 'G' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Soup? → Yes, please. I'm hungry. → Oh, it's delicious! → More soup? → No, thanks. I'm full.", 'Əvvəl təklif və razılıq, sonra tərif, sonda ikinci təklif və imtina.', "Soup? — Yes, please. I'm hungry.", "More soup? — No, thanks. I'm full."))],
      },
    },
    {
      type: 'voice', id: 'u6d6_c11', speaker: 'G', number: 11, title: 'Səslə cavab', why: 'Nəzakətlə imtina etdin və doyduğunu dedin.', hint: 'Daha istəmirsən: No, thanks. Sonra “doymuşam”.',
      prompt: 'Axşam bitir. {G} sənə yenə tort təklif edir. Tort çox dadlıdır, amma sən doymusan.\nNəzakətlə imtina et və doyduğunu de.', audio: 'More cake?', reply: 'OK! 😊',
      rule: said(FULL, "No, thanks. I'm full.", "It's delicious! No, thanks. I'm full."),
      variants: [...fullMistakes("No, thanks. I'm full.", "More cake? — No, thanks. I'm full."),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?no[,!.]?\s*(?:thanks|thank\s+you)\s*[.!]*$`, 'İmtina etdin. Səbəbi də de: I’m full.', "No, thanks. I'm full.", 'Tapşırıq iki şey istəyir: imtina etmək və doyduğunu demək.', "No, thanks. I'm full. — tam cavab.", "More cake? — No, thanks. I'm full.", 'missing'),
        other("No, thanks. I'm full.", ex("No, thanks. I'm full.", 'Nəzakətlə imtina edirsən və doyduğunu deyirsən.', "No, thanks. I'm full. — yox, sağ ol, doymuşam.", "More cake? — No, thanks. I'm full."))],
      review: {
        speaker: 'F', title: 'Səslə cavab', why: 'Nəzakətlə imtina etdin və doyduğunu dedin.', hint: 'Daha istəmirsən: No, thanks. Sonra “doymuşam”.',
        prompt: '{F:gen} evində şam yeməyidir. {F} sənə yenə şorba təklif edir. Sən doymusan.\nNəzakətlə imtina et və doyduğunu de.', audio: 'More soup?', reply: 'OK! 😊',
        rule: said(FULL, "No, thanks. I'm full.", "It's delicious! No, thanks. I'm full."),
        variants: [...fullMistakes("No, thanks. I'm full.", "More soup? — No, thanks. I'm full."),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?no[,!.]?\s*(?:thanks|thank\s+you)\s*[.!]*$`, 'İmtina etdin. Səbəbi də de: I’m full.', "No, thanks. I'm full.", 'Tapşırıq iki şey istəyir: imtina etmək və doyduğunu demək.', "No, thanks. I'm full. — tam cavab.", "More soup? — No, thanks. I'm full.", 'missing'),
          other("No, thanks. I'm full.", ex("No, thanks. I'm full.", 'Nəzakətlə imtina edirsən və doyduğunu deyirsən.', "No, thanks. I'm full. — yox, sağ ol, doymuşam.", "More soup? — No, thanks. I'm full."))],
      },
    },
  ],
  result: {
    done: ['Dərs 6 tamamlandı', 'Artıq yeməyi tərifləyir və doyduğunu deyib nəzakətlə imtina edirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Tərifi və imtinanı anlamaq, düz cavabı seçmək', tasks: ['u6d6_c06', 'u6d6_c07', 'u6d6_c09', 'u6d6_c10'] },
      { group: 'Danışıq', text: 'Yeməyi tərifləmək, təklifə razılaşmaq və imtina etmək', tasks: ['u6d6_c02', 'u6d6_c04', 'u6d6_c11'] },
      { group: 'Yazı', text: 'Mesajla təklifə nəzakətlə cavab vermək', tasks: ['u6d6_c08'] },
    ],
    closing: 'Növbəti dərs — dostunla mesaj: ən sevdiyin yemək.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: "It's delicious!", translation: 'Çox dadlıdır!', example: "Oh, it's delicious!", exampleAz: 'Oh, çox dadlıdır!', usageNote: 'delicious özü “çox dadlı” deməkdir. Oxunuş: dilişəs.', pronunciation: '/ɪts dɪˈlɪʃəs/', teachCard: 'u6d6_c03' },
    { word: "I'm full.", translation: 'Doymuşam.', example: "More soup? — No, thanks. I'm full.", exampleAz: 'Daha şorba? — Yox, sağ ol. Doymuşam.', usageNote: 'I’m + full; have yox. hungry-nin əksi.', pronunciation: '/aɪm fʊl/', teachCard: 'u6d6_c05' },
    { word: 'soup', translation: 'şorba', reading: 'sup', example: "Soup? — Yes, please. I'm hungry.", exampleAz: 'Şorba? — Hə, zəhmət olmasa. Acmışam.', usageNote: 'ou burada uzun “u”: sup.', pronunciation: '/sup/', teachCard: 'u6d6_c02' },
    { word: 'cake', translation: 'tort', reading: 'keyk', example: 'Hi! I have cake! Are you hungry?', exampleAz: 'Salam! Tortum var! Acmısan?', usageNote: 'a burada “ey”: keyk.', pronunciation: '/keɪk/', teachCard: 'u6d6_c08' },
  ],
};

// Dərs 6-da izah kartı yoxdur.
export const explains: { after: string; card: ExplainCard }[] = [];
export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {};
