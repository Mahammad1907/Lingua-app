// Bölmə 5 · Dərs 1 — Bu nədir? (What's this? · It's a pen. · It's an umbrella.) — docs/BOLME_5_XERITESI.md
// “Tələsik gün”, səhər: {F} İloranın evinə qonaq gəlib, stolun üstündəkiləri göstərib soruşur.
// Götürür → Əlavə edir: Bölmə 4-dən This is…, What's…?, a/an (a doctor, an engineer) → indi əşyalarla; a/an səsə görə tam izah.
// Kart: What's this? · It's a pen. · It's an umbrella. Vurğu (yeni söz tapşırığın içində): 1a — bag, key · 1b — book, cup.
// Tipik səhvlər: “It's umbrella”, “It's a umbrella”, “What this?”, “This is pen”; oxunuş: key — “ki”, um-BRE-lla.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, exact, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';

const SECTION = 'Əşyalar və rənglər';

/** Asking what a thing is: “What's this?” / “What is this?” (also “What is it?” and “What's that?” — natural and right; checklist 9b). “What this?” and “Who's this?” are not accepted. */
const WHATS_THIS = String.raw`^what(?:'s|’s|\s+is)\s+(?:this|that|it)\s*\??$`;
/** Naming a thing: “It's a pen.” / “It is a pen.” / “This is a pen.” / short “A pen.”. The article is never dropped. */
const named = (art: 'a' | 'an', thing: string) => String.raw`^(?:(?:it(?:'s|’s|\s+is)|this\s+is)\s+)?${art}\s+${thing}\s*[.!]?$`;
/** An answer about a thing (8 Dec, checklist 9b): besides a/an, an owner word is also right — “It's my phone.”, “It's her bag.” */
const answered = (art: 'a' | 'an', thing: string) => String.raw`^(?:(?:it(?:'s|’s|\s+is)|this\s+is)\s+)?(?:${art}|my|your|her|his)\s+${thing}\s*[.!]?$`;

/** Typical mistakes when naming a thing (`art` is the right article, `sound` the first sound of the word, e.g. “p”). */
const thingMistakes = (art: 'a' | 'an', thing: string, sound: string, model: string, example: string): Variant[] => {
  const wrong = art === 'a' ? 'an' : 'a';
  return [
    { match: { pattern: String.raw`^(?:it'?s|it’s|it\s+is|this\s+is)\s+${thing}\b` }, short: `Əşyadan əvvəl ${art} lazımdır.`,
      explain: ex(model, `Azərbaycancada çox vaxt “bir” demirik; ingiliscə bir əşyadan əvvəl ${art} atılmır.`, `${model} — düzdür; It's ${thing}. — olmur.`, example), kind: 'article' as const },
    { match: { pattern: String.raw`\b${wrong}\s+${thing}\b` }, short: `${thing} ${sound} səsi ilə başlayır: ${art} gəlir.`,
      explain: ex(model, `${thing} ${sound} səsi ilə başlayır — ona görə ${art} gəlir.`, `${model} — düzdür; It's ${wrong} ${thing}. — olmur.`, example), kind: 'article' as const },
  ];
};
const askMistakes: Variant[] = [
  { match: { pattern: String.raw`^who(?:'s|’s|\s+is)\s+this\b` }, short: 'Who’s — adam üçündür; əşya üçün What’s.',
    explain: ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan; Who’s this? adamı soruşur.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a pen."), kind: 'question' as const },
  { match: { pattern: String.raw`^what\s+this\b` }, short: 'Sualda is lazımdır: What’s this?',
    explain: ex("What's this?", 'Azərbaycancada “nədir” bir sözdür; ingiliscə is ayrıca gəlir: What’s = What is.', "What's this? — düzdür; What this? — olmur.", "What's this? — It's a pen."), kind: 'question' as const },
];

export const lesson1: DesignLesson = {
  id: 'a1_en_b5_d1', order: 77, unit: 5, number: 1, part: 1, title: 'Bu nədir?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d1_c01', badge: SECTION, subtitle: 'Səhərdir. {F} {G:dat} qonaq gəlib, sən də oradasan. {F} səninlə ingiliscə oyun oynayır: stolun üstündəki əşyaları göstərib soruşur.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Əşyanın nə olduğunu soruşa bilirəm.' },
        { icon: 'wave', text: 'Əşyanın nə olduğunu deyə bilirəm.' },
        { icon: 'bye', text: 'Qələm, çanta və açar sözlərini tanıyıram.' },
      ],
    },
    {
      type: 'word', id: 'u5d1_c02', number: 2, scenes: ['mascot/ask'],
      word: "What's this?", pronunciation: '/wʌts ðɪs/', reading: 'uats **th**is?', az: 'Bu nədir?',
      shortForm: { full: 'What is', short: "What's" },
      structure: ["What's this?"],
      notes: ['What’s — nədir, this — bu. Əşyanı göstərib soruşursan.'],
      example: "What's this? — It's my phone.", exampleAz: 'Bu nədir? — Bu mənim telefonumdur.',
    },
    {
      type: 'choice', id: 'u5d1_c03', heard: { who: 'F' }, number: 3, title: 'Dinlə və anla', why: 'What’s this? — əşyanın nə olduğunu soruşur.', hint: 'Sualın hamısına qulaq as: kim, nə, yoxsa ad soruşulur?',
      prompt: '{F} oyuna başlayır: {G:gen} stolundan kiçik bir əşya götürüb sənə göstərir.\nO nə soruşur?', audio: "What's this?",
      options: ['Bu nədir?', 'Bu kimdir?', 'Adın nədir?'], answer: 'Bu nədir?',
      variants: [
        pick('Bu kimdir?', 'Səsdə Who’s yoxdur.', ex('Bu nədir?', 'Adamı Who’s this? ilə soruşurlar; səsdə What’s this? var — əşya haqqındadır.', "What's this? — əşya; Who's this? — adam.", "What's this?"), 'hearing'),
        pick('Adın nədir?', 'Səsdə name yoxdur.', ex('Bu nədir?', 'Ad soruşanda What’s your name? deyilir; burada What’s-dan sonra this gəlir.', "What's this? — əşya; What's your name? — ad.", "What's this?"), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'What’s this? — əşyanın nə olduğunu soruşur.', hint: 'What’s-dan sonrakı sözə qulaq as: ad, yoxsa bu?',
        prompt: 'Kafedə {B} telefonda sənə bir şəkil göstərir.\nO nə soruşur?', audio: "Hi! What's this?",
        options: ['Adın nədir?', 'Bu nədir?', 'Bu kimdir?'], answer: 'Bu nədir?',
        variants: [
          pick('Bu kimdir?', 'Səsdə Who’s yoxdur.', ex('Bu nədir?', 'Adamı Who’s this? ilə soruşurlar; səsdə What’s this? var — əşya haqqındadır.', "What's this? — əşya; Who's this? — adam.", "Hi! What's this?"), 'hearing'),
          pick('Adın nədir?', 'Səsdə name yoxdur.', ex('Bu nədir?', 'Ad soruşanda What’s your name? deyilir; burada What’s-dan sonra this gəlir.', "What's this? — əşya; What's your name? — ad.", "Hi! What's this?"), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d1_c04', number: 4, scenes: ['mascot/point'],
      word: "It's a pen.", pronunciation: '/ɪts ə pɛn/', reading: 'its ə pen', az: 'Bu qələmdir.',
      structure: ["It's a + əşya."],
      notes: ['pen — qələm. a tərcümə olunmur, amma əşyadan əvvəl deyilir.'],
      example: "What's this? — It's a pen.", exampleAz: 'Bu nədir? — Bu qələmdir.',
    },
    {
      type: 'choice', id: 'u5d1_c05', speaker: 'F', number: 5, title: 'Cavabı seç', why: 'bag b səsi ilə başlayır: It’s a bag.', hint: 'Əşyanın adı hansı səslə başlayır? Ondan əvvəl nə gəlməlidir?',
      prompt: '{F} oyunu davam etdirir: {G:gen} çantasını göstərib soruşur: “What\'s this?”\nNecə cavab verirsən?',
      options: ["It's a bag.", "It's bag.", "It's an bag."], answer: "It's a bag.",
      variants: [
        pick("It's bag.", 'Əşyadan əvvəl a lazımdır.', ex("It's a bag.", 'Azərbaycancada çox vaxt “bir” demirik; ingiliscə bir əşyadan əvvəl a atılmır.', "It's a bag. — düzdür; It's bag. — olmur.", "What's this? — It's a bag."), 'article'),
        pick("It's an bag.", 'bag b səsi ilə başlayır: a gəlir.', ex("It's a bag.", 'bag b səsi ilə başlayır; an yalnız söz a, e, i, o, u kimi səslə başlayanda gəlir.', "It's a bag. — düzdür; It's an bag. — olmur.", "What's this? — It's a bag."), 'article'),
      ],
      review: {
        speaker: 'B', title: 'Cavabı seç', why: 'bag b səsi ilə başlayır: It’s a bag.', hint: 'Əşyanın adının ilk səsinə bax, sonra a və an-dan birini seç.',
        prompt: 'Dil kafesində {B} səninlə məşq edir: stulun üstündəki çantanı göstərib soruşur: “What\'s this?”\nNecə cavab verirsən?',
        options: ["It's an bag.", "It's a bag.", "It's bag."], answer: "It's a bag.",
        variants: [
          pick("It's bag.", 'Əşyadan əvvəl a lazımdır.', ex("It's a bag.", 'Azərbaycancada çox vaxt “bir” demirik; ingiliscə bir əşyadan əvvəl a atılmır.', "It's a bag. — düzdür; It's bag. — olmur.", "What's this? — It's a bag."), 'article'),
          pick("It's an bag.", 'bag b səsi ilə başlayır: a gəlir.', ex("It's a bag.", 'bag b səsi ilə başlayır; an yalnız söz a, e, i, o, u kimi səslə başlayanda gəlir.', "It's a bag. — düzdür; It's an bag. — olmur.", "What's this? — It's a bag."), 'article'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d1_c06', number: 6, title: 'Dinlə və təkrarla', why: 'Cümləni dedin: It’s a pen.', hint: 'Əvvəl yavaş dinlə, sonra a ilə pen-i bir nəfəsdə de.',
      prompt: '{G} {F:dat} öz qələmini göstərir.\nDinlə, sonra eyni cür de.', audio: "It's a pen.", repeat: { stress: 'pen', note: 'a qısa və zəif deyilir: “ə”; a pen bir nəfəsdə deyilir.', reading: 'its ə pen' },
      rule: said(named('a', 'pen'), "It's a pen."),
      variants: [...thingMistakes('a', 'pen', 'p', "It's a pen.", "What's this? — It's a pen."), other("It's a pen.", ex("It's a pen.", 'Əvvəl It’s, sonra a və əşyanın adı.', "It's a pen. — qələm; It's my phone. — mənim telefonum.", "What's this? — It's a pen."))],
      review: {
        title: 'Dinlə və təkrarla', why: 'Cümləni dedin: It’s a pen.', hint: 'Sürət düyməsi ilə yavaş dinlə, sonra cümləni bir nəfəsdə de.',
        prompt: 'Dil kafesində müəllim masadakı qələmi göstərir.\nDinlə, sonra eyni cür de.', audio: "It's a pen.", repeat: { stress: 'pen', note: 'a qısa və zəif deyilir: “ə”; a pen bir nəfəsdə deyilir.', reading: 'its ə pen' },
        rule: said(named('a', 'pen'), "It's a pen."),
        variants: [...thingMistakes('a', 'pen', 'p', "It's a pen.", "What's this? — It's a pen."), other("It's a pen.", ex("It's a pen.", 'Əvvəl It’s, sonra a və əşyanın adı.', "It's a pen. — qələm; It's my phone. — mənim telefonum.", "What's this? — It's a pen."))],
      },
    },
    {
      type: 'choice', id: 'u5d1_c07', number: 7, title: 'Söhbəti tamamla', why: 'pen p səsi ilə başlayır: It’s a pen.', hint: 'Qələmin adı hansı səslə başlayır? Ona uyğun sözü seç.',
      prompt: '{F} əvvəl {G:gen} açarını, sonra stolun üstündəki qələmi göstərir.\nHansı söz çatmır?',
      dialog: [{ from: 'F', text: "What's this?" }, { from: 'G', text: "It's my key." }, { from: 'F', text: 'And this?' }],
      gap: { speaker: 'G', before: "It's", after: 'pen.' },
      options: ['a', 'an', 'is'], answer: 'a',
      variants: [
        pick('an', 'pen p səsi ilə başlayır: an yox, a gəlir.', ex('a', 'pen p səsi ilə başlayır; an yalnız söz a, e, i, o, u kimi səslə başlayanda gəlir.', "It's a pen. — düzdür; It's an pen. — olmur.", "It's a pen."), 'article'),
        pick('is', 'It’s artıq “It is” deməkdir.', ex('a', 'It’s-in içində is var; is ikinci dəfə gəlmir, əşyadan əvvəl a lazımdır.', "It's a pen. — düzdür; It's is pen. — olmur.", "It's a pen."), 'be'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'key k səsi ilə başlayır: It’s a key.', hint: 'Açarın adı hansı səslə başlayır? Ona uyğun sözü seç.',
        prompt: 'Kafedə {B} əvvəl {G:gen} çantasını, sonra açarını göstərir.\nHansı söz çatmır?',
        dialog: [{ from: 'B', text: "What's this?" }, { from: 'G', text: "It's my bag." }, { from: 'B', text: 'And this?' }],
        gap: { speaker: 'G', before: "It's", after: 'key.' },
        options: ['is', 'a', 'an'], answer: 'a',
        variants: [
          pick('an', 'key k səsi ilə başlayır: an yox, a gəlir.', ex('a', 'key k səsi ilə başlayır; an yalnız söz a, e, i, o, u kimi səslə başlayanda gəlir.', "It's a key. — düzdür; It's an key. — olmur.", "It's a key."), 'article'),
          pick('is', 'It’s artıq “It is” deməkdir.', ex('a', 'It’s-in içində is var; is ikinci dəfə gəlmir, əşyadan əvvəl a lazımdır.', "It's a key. — düzdür; It's is key. — olmur.", "It's a key."), 'be'),
        ],
      },
    },
    {
      type: 'write', id: 'u5d1_c08', number: 8, title: 'Mesaj yaz', why: 'What’s this? — şəkildəki əşyanı soruşdun.', hint: 'Sual sözü əvvəldə gəlir, sonra “bu”.',
      prompt: '{B} sənə öz stolunun şəklini göndərib. Şəkildəki kiçik əşyanı tanımırsan.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
      photo: { from: '{B} şəkil göndərdi', who: 'B', shows: 'stolun üstündə kiçik, tanımadığın bir əşya' },
      tiles: ["What's", 'this', '?', "Who's", 'is', 'What'], rule: exact("What's this?", 'What is this?'),
      variants: [...askMistakes, other("What's this?", ex("What's this?", 'Əvvəl What’s, sonra this.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a pen."))],
      review: {
        title: 'Mesaj yaz', why: 'What’s this? — şəkildəki əşyanı soruşdun.', hint: 'Sual sözü əvvəldə gəlir, sonra “bu”.',
        prompt: '{F} sənə kafedəki masanın şəklini göndərib. Masada tanımadığın bir əşya var.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
        photo: { from: '{F} şəkil göndərdi', who: 'F', shows: 'kafedə masanın üstündə tanımadığın bir əşya' },
        tiles: ['is', "Who's", 'this', 'What', '?', "What's"], rule: exact("What's this?", 'What is this?'),
        variants: [...askMistakes, other("What's this?", ex("What's this?", 'Əvvəl What’s, sonra this.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a pen."))],
      },
    },
    {
      type: 'voice', id: 'u5d1_c09', speaker: 'F', number: 9, title: 'Səslə cavab', why: 'Əşyanın nə olduğunu dedin: It’s a phone.', hint: 'Cavabı It’s ilə başla; telefonun ingiliscə adını xatırla.',
      prompt: 'Oyun davam edir: {F} stolun üstündəki telefonu götürüb soruşur.\nCavab ver.', audio: "What's this?", reply: 'Thank you!',
      rule: said(answered('a', 'phone'), "It's a phone."),
      variants: [...thingMistakes('a', 'phone', 'f', "It's a phone.", "What's this? — It's a phone."), other("It's a phone.", ex("It's a phone.", 'Əşyanın nə olduğunu It’s a + əşya ilə deyirsən.', "It's a phone. — telefon; It's a bag. — çanta.", "What's this? — It's a phone."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Əşyanın nə olduğunu dedin: It’s a bag.', hint: 'Cavabı It’s ilə başla; çantanın ingiliscə adını xatırla.',
        prompt: 'Dil kafesində {B} səninlə məşq edir: masadakı çantanı göstərib soruşur.\nCavab ver.', audio: "What's this?", reply: 'Thanks!',
        rule: said(answered('a', 'bag'), "It's a bag."),
        variants: [...thingMistakes('a', 'bag', 'b', "It's a bag.", "What's this? — It's a bag."), other("It's a bag.", ex("It's a bag.", 'Əşyanın nə olduğunu It’s a + əşya ilə deyirsən.', "It's a bag. — çanta; It's a pen. — qələm.", "What's this? — It's a bag."))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u5d1_c10', number: 10, title: 'Cavab cütü', why: 'Hər suala uyğun cavabı tapdın.', hint: 'Əvvəl əşya haqqında sualı adam haqqında sualdan ayır.',
      prompt: '{G:gen} evinə qonşusu da gəlib. Hamı danışır.\nCümləyə toxun, sonra ona uyğun cavabı seç.',
      rows: [{ en: "What's this?", az: "It's a key.", from: 'F' }, { en: "Who's this?", az: 'This is my friend.', from: 'other' }, { en: 'Is this your bag?', az: 'Yes, it is.', from: 'G' }],
      extra: ["I'm fine, thanks."],
      variants: [other('Bir cavab yerində deyil.', ex("What's this? — It's a key.; Who's this? — This is my friend.; Is this your bag? — Yes, it is.", 'Əşyanı soruşana It’s a…, adamı soruşana This is…, “sənindir?” sualına Yes, it is.', "What's this? — It's a key. ; Who's this? — This is my friend.", "What's this? — It's a key."))],
      review: {
        title: 'Cavab cütü', why: 'Hər suala uyğun cavabı tapdın.', hint: 'Əvvəl “Bu nədir?” sualını tap.',
        prompt: 'Kafedə dostlar masadakı əşyalardan danışır, yanlarında yeni bir adam da var.\nCümləyə toxun, sonra ona uyğun cavabı seç.',
        rows: [{ en: "What's this?", az: "It's a pen.", from: 'B' }, { en: "Who's this?", az: 'This is my friend.', from: 'G' }, { en: 'Is this your key?', az: "No, it isn't.", from: 'F' }],
        extra: ['You too.'],
        variants: [other('Bir cavab yerində deyil.', ex("What's this? — It's a pen.; Who's this? — This is my friend.; Is this your key? — No, it isn't.", 'Əşyanı soruşana It’s a…, adamı soruşana This is…, “sənindir?” sualına Yes, it is. və ya No, it isn’t.', "What's this? — It's a pen. ; Who's this? — This is my friend.", "What's this? — It's a pen."))],
      },
    },
  ],
  result: {
    done: ['Dərs 1 · 1-ci hissə tamamlandı', 'Artıq əşyanın nə olduğunu soruşur və deyirsən: What’s this? — It’s a pen.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Sualı eşidib başa düşmək, düz cavabı və çatışmayan sözü tapmaq', tasks: ['u5d1_c03', 'u5d1_c05', 'u5d1_c07', 'u5d1_c10'] },
      { group: 'Yazı', text: 'Şəkildəki əşyanı mesajla soruşmaq', tasks: ['u5d1_c08'] },
      { group: 'Danışıq', text: 'Əşyanın nə olduğunu demək', tasks: ['u5d1_c06', 'u5d1_c09'] },
    ],
    closing: 'Növbəti hissə — çətir, kitab, fincan; a və an-ı səsə görə seçmək.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: "What's this?", translation: 'Bu nədir?', example: "What's this? — It's my phone.", exampleAz: 'Bu nədir? — Bu mənim telefonumdur.', usageNote: 'Əşya üçün What’s this?, adam üçün Who’s this?', pronunciation: '/wʌts ðɪs/', teachCard: 'u5d1_c02' },
    { word: "It's a pen.", translation: 'Bu qələmdir.', example: "What's this? — It's a pen.", exampleAz: 'Bu nədir? — Bu qələmdir.', usageNote: 'Bir əşyadan əvvəl a gəlir: a pen.', pronunciation: '/ɪts ə pɛn/', teachCard: 'u5d1_c04' },
    { word: 'pen', translation: 'qələm', example: "It's a pen.", exampleAz: 'Bu qələmdir.', usageNote: 'a pen — p səsi ilə başlayır.', pronunciation: '/pɛn/', teachCard: 'u5d1_c04' },
    { word: 'bag', translation: 'çanta', reading: 'beq', example: "It's a bag.", exampleAz: 'Bu çantadır.', usageNote: 'a bag — b səsi ilə başlayır.', pronunciation: '/bæɡ/', teachCard: 'u5d1_c05' },
    { word: 'key', translation: 'açar', reading: 'ki', example: "It's my key.", exampleAz: 'Bu mənim açarımdır.', usageNote: 'Oxunuş: “kei” yox, “ki”.', pronunciation: '/ki/', teachCard: 'u5d1_c07' },
  ],
};

export const lesson1_2: DesignLesson = {
  id: 'a1_en_b5_d1_2', order: 78, unit: 5, number: 1, part: 2, title: 'Bu nədir?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d1_c20', badge: SECTION, subtitle: 'Oyun davam edir: {F} hələ {G:gen} evindədir. Stolda və qapının yanında başqa əşyalar da var — onların nə olduğunu soruşub deyirsiniz.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Tanımadığım əşyanı soruşa bilirəm.' },
        { icon: 'wave', text: 'a və an-ı sözün ilk səsinə görə seçirəm.' },
        { icon: 'bye', text: 'Çətir, kitab və fincan sözlərini tanıyıram.' },
      ],
    },
    {
      type: 'voice', id: 'u5d1_c21', replyBy: 'G', number: 2, title: 'Səslə soruş', why: 'Əşyanın nə olduğunu soruşdun: What’s this?', hint: 'Əlindəki bükülmüş şeyi göstərib soruş — sual sözü cümlənin əvvəlində gəlir.',
      prompt: '{G} sənə kağıza bükülmüş kiçik bir şey verir.\n{G:abl} bunun nə olduğunu soruş.', reply: "It's a pen.",
      rule: said(WHATS_THIS, "What's this?"),
      variants: [...askMistakes, other("What's this?", ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a pen."))],
      review: {
        replyBy: 'B', title: 'Səslə soruş', why: 'Əşyanın nə olduğunu soruşdun: What’s this?', hint: 'Əlindəki şeyi göstərib soruş — sual sözü cümlənin əvvəlində gəlir.',
        prompt: 'Kafedə {B} çantasından bir şey çıxarır, amma onu əlində gizlədir.\n{B:abl} bunun nə olduğunu soruş.', reply: "It's my key.",
        rule: said(WHATS_THIS, "What's this?"),
        variants: [...askMistakes, other("What's this?", ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's my key."))],
      },
    },
    {
      type: 'word', id: 'u5d1_c22', number: 3, scenes: ['mascot/point'],
      word: "It's an umbrella.", pronunciation: '/ɪts ən ʌmˈbrɛlə/', reading: 'its ən am-BRE-lə', az: 'Bu çətirdir.',
      structure: ["It's an + əşya."],
      notes: ['umbrella — çətir. Söz “a” səsi ilə başlayır, ona görə a yox, an gəlir.'],
      example: "What's this? — It's an umbrella.", exampleAz: 'Bu nədir? — Bu çətirdir.',
    },
    {
      type: 'choice', id: 'u5d1_c23', number: 4, title: 'Söhbəti tamamla', why: 'umbrella “a” səsi ilə başlayır: It’s an umbrella.', hint: 'Çətirin adı hansı səslə başlayır? Ona uyğun sözü seç.',
      prompt: '{F} əvvəl {G:gen} fincanını, sonra qapının yanındakı çətiri göstərir.\nHansı söz çatmır?',
      dialog: [{ from: 'F', text: "What's this?" }, { from: 'G', text: "It's my cup." }, { from: 'F', text: 'And this?' }],
      gap: { speaker: 'G', before: "It's", after: 'umbrella.' },
      options: ['an', 'a', 'is'], answer: 'an',
      variants: [
        pick('a', 'umbrella “a” səsi ilə başlayır: an gəlir.', ex('an', 'umbrella u ilə yazılır, amma “a” səsi ilə deyilir — belə sözdən əvvəl an gəlir.', "It's an umbrella. — düzdür; It's a umbrella. — olmur.", "It's an umbrella."), 'article'),
        pick('is', 'It’s artıq “It is” deməkdir.', ex('an', 'It’s-in içində is var; is ikinci dəfə gəlmir, əşyadan əvvəl an lazımdır.', "It's an umbrella. — düzdür; It's is umbrella. — olmur.", "It's an umbrella."), 'be'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'umbrella “a” səsi ilə başlayır: It’s an umbrella.', hint: 'İkinci əşyanın adı hansı səslə başlayır? Ona uyğun sözü seç.',
        prompt: 'Kafedə {B} əvvəl {G:gen} fincanını, sonra stulun yanındakı çətiri göstərir.\nHansı söz çatmır?',
        dialog: [{ from: 'B', text: 'Is this your cup?' }, { from: 'G', text: 'Yes, it is.' }, { from: 'B', text: 'And this?' }],
        gap: { speaker: 'G', before: "It's", after: 'umbrella.' },
        options: ['a', 'is', 'an'], answer: 'an',
        variants: [
          pick('a', 'umbrella “a” səsi ilə başlayır: an gəlir.', ex('an', 'umbrella u ilə yazılır, amma “a” səsi ilə deyilir — belə sözdən əvvəl an gəlir.', "It's an umbrella. — düzdür; It's a umbrella. — olmur.", "It's an umbrella."), 'article'),
          pick('is', 'It’s artıq “It is” deməkdir.', ex('an', 'It’s-in içində is var; is ikinci dəfə gəlmir, əşyadan əvvəl an lazımdır.', "It's an umbrella. — düzdür; It's is umbrella. — olmur.", "It's an umbrella."), 'be'),
        ],
      },
    },
    {
      type: 'choice', id: 'u5d1_c24', speaker: 'G', number: 5, title: 'Sual nə idi?', why: 'It’s a book. — What’s this? sualının cavabıdır.', hint: 'Cavab adam və ya ad haqqında deyil — nə haqqındadır?',
      prompt: '{G} rəfdəki kitabı göstərib deyir: “It\'s a book.”\n{F} bundan əvvəl nə soruşmuşdu?',
      options: ["Who's this?", "What's this?", "What's your name?"], answer: "What's this?",
      variants: [
        pick("Who's this?", 'Who’s this? adamı soruşur.', ex("What's this?", 'Cavabda əşya var — kitab; əşyanı What’s this? ilə soruşurlar.', "What's this? — It's a book. ; Who's this? — This is my friend.", "What's this? — It's a book."), 'question'),
        pick("What's your name?", 'Bu, ad sualıdır.', ex("What's this?", 'Ad soruşana I’m… ilə cavab verirlər; It’s a book. əşyanın nə olduğunu deyir.', "What's this? — It's a book. ; What's your name? — I'm Tom.", "What's this? — It's a book."), 'reply'),
      ],
      review: {
        speaker: 'B', title: 'Sual nə idi?', why: 'It’s my book. — What’s this? sualının cavabıdır.', hint: 'Cavab adam və ya ad haqqında deyil — nə haqqındadır?',
        prompt: 'Kafedə {B} masadakı kitabı göstərib deyir: “It\'s my book.”\n{F} bundan əvvəl nə soruşmuşdu?',
        options: ["What's this?", "What's your name?", "Who's this?"], answer: "What's this?",
        variants: [
          pick("Who's this?", 'Who’s this? adamı soruşur.', ex("What's this?", 'Cavabda əşya var — kitab; əşyanı What’s this? ilə soruşurlar.', "What's this? — It's my book. ; Who's this? — This is my friend.", "What's this? — It's my book."), 'question'),
          pick("What's your name?", 'Bu, ad sualıdır.', ex("What's this?", 'Ad soruşana I’m… ilə cavab verirlər; It’s my book. əşyanın nə olduğunu deyir.', "What's this? — It's my book. ; What's your name? — I'm Tom.", "What's this? — It's my book."), 'reply'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d1_c25', number: 6, title: 'Dinlə və təkrarla', why: 'Cümləni dedin: It’s an umbrella.', hint: 'Əvvəl yavaş dinlə: an və umbrella birləşib deyilir.',
      prompt: '{F} qapının yanındakı çətiri göstərir.\nDinlə, sonra eyni cür de.', audio: "It's an umbrella.", repeat: { stress: 'umbrella', note: 'an umbrella birləşib deyilir: “ə-nam-BRE-lə”; vurğu BRE-dədir.', reading: 'its ə-nam-BRE-lə' },
      rule: said(named('an', 'umbrella'), "It's an umbrella."),
      variants: [...thingMistakes('an', 'umbrella', '“a”', "It's an umbrella.", "What's this? — It's an umbrella."), other("It's an umbrella.", ex("It's an umbrella.", 'Əvvəl It’s, sonra an və umbrella.', "It's an umbrella. — çətir; It's a pen. — qələm.", "What's this? — It's an umbrella."))],
      review: {
        title: 'Dinlə və təkrarla', why: 'Cümləni dedin: It’s an umbrella.', hint: 'Sürət düyməsi ilə yavaş dinlə, vurğunu BRE hissəsinə qoy.',
        prompt: '{G} şkafdan öz çətirini çıxarıb {F:dat} göstərir.\nDinlə, sonra eyni cür de.', audio: "It's an umbrella.", repeat: { stress: 'umbrella', note: 'an umbrella birləşib deyilir: “ə-nam-BRE-lə”; vurğu BRE-dədir.', reading: 'its ə-nam-BRE-lə' },
        rule: said(named('an', 'umbrella'), "It's an umbrella."),
        variants: [...thingMistakes('an', 'umbrella', '“a”', "It's an umbrella.", "What's this? — It's an umbrella."), other("It's an umbrella.", ex("It's an umbrella.", 'Əvvəl It’s, sonra an və umbrella.', "It's an umbrella. — çətir; It's a pen. — qələm.", "What's this? — It's an umbrella."))],
      },
    },
    {
      type: 'write', id: 'u5d1_c26', number: 7, title: 'Dinlə və yaz', why: 'umbrella — sonuna yaxın iki l yazılır.', hint: 'Sözün sonuna yaxın hərflərin sayına diqqət et.',
      prompt: 'Eşitdiyin sözü yaz.', audio: 'umbrella', placeholder: 'Eşitdiyin sözü yaz',
      rule: exact('umbrella'),
      variants: [
        { match: { pattern: String.raw`^(?:u|a)mbrel+a?$|^ambrel+a$|^umbrela$` }, short: 'Yazılış: u-m-b-r-e-l-l-a.',
          explain: ex('umbrella', 'Söz u ilə yazılır, amma “a” kimi deyilir; sonda iki l, sonra a gəlir.', 'umbrella — düzdür; umbrela, ambrella — olmur.', "It's an umbrella."), kind: 'spelling' as const },
        other('Eşitdiyin söz: umbrella.', ex('umbrella', 'Eşitdiyin sözü hərf-hərf yaz: u-m-b-r-e-l-l-a.', 'umbrella — çətir.', "It's an umbrella.")),
      ],
      review: {
        title: 'Dinlə və yaz', why: 'umbrella — sonuna yaxın iki l yazılır.', hint: 'Əvvəl yavaş dinlə, sonra sözü hərf-hərf yaz.',
        prompt: 'Eşitdiyin sözü yaz.', audio: 'umbrella', placeholder: 'Eşitdiyin sözü yaz',
        rule: exact('umbrella'),
        variants: [
          { match: { pattern: String.raw`^(?:u|a)mbrel+a?$|^ambrel+a$|^umbrela$` }, short: 'Yazılış: u-m-b-r-e-l-l-a.',
            explain: ex('umbrella', 'Söz u ilə yazılır, amma “a” kimi deyilir; sonda iki l, sonra a gəlir.', 'umbrella — düzdür; umbrela, ambrella — olmur.', "It's an umbrella."), kind: 'spelling' as const },
          other('Eşitdiyin söz: umbrella.', ex('umbrella', 'Eşitdiyin sözü hərf-hərf yaz: u-m-b-r-e-l-l-a.', 'umbrella — çətir.', "It's an umbrella.")),
        ],
      },
    },
    {
      type: 'write', id: 'u5d1_c27', number: 8, title: 'Mesaj yaz', why: 'cup k səsi ilə başlayır: It’s a cup.', hint: 'Əşyanın adı hansı səslə başlayır? a və an-dan birini seç.',
      prompt: 'Sən {B:dat} stolun üstündəki fincanın şəklini göndərdin. {B} soruşur.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "What's this?" }] },
      tiles: ["It's", 'an', 'cup', '.', 'a', 'is'], rule: exact("It's a cup."),
      variants: [...thingMistakes('a', 'cup', 'k', "It's a cup.", "What's this? — It's a cup."), other("It's a cup.", ex("It's a cup.", 'Əvvəl It’s, sonra a və əşyanın adı.', "It's a cup. — fincan; It's an umbrella. — çətir.", "What's this? — It's a cup."))],
      review: {
        title: 'Mesaj yaz', why: 'umbrella “a” səsi ilə başlayır: It’s an umbrella.', hint: 'Əşyanın adı hansı səslə başlayır? a və an-dan birini seç.',
        prompt: 'Sən {F:dat} mağazadakı çətirin şəklini göndərdin, şəkil bulanıq çıxıb. {F} soruşur.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "What's this?" }] },
        tiles: ['a', "It's", 'umbrella', 'is', '.', 'an'], rule: exact("It's an umbrella."),
        variants: [...thingMistakes('an', 'umbrella', '“a”', "It's an umbrella.", "What's this? — It's an umbrella."), other("It's an umbrella.", ex("It's an umbrella.", 'Əvvəl It’s, sonra an və əşyanın adı.', "It's an umbrella. — çətir; It's a cup. — fincan.", "What's this? — It's an umbrella."))],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u5d1_c29', number: 10, title: 'Söhbəti sırala', why: 'Sual, cavab, ikinci sual və cavab düz sıradadır.', hint: 'Hər sualdan sonra onun cavabı gəlir; qələm birinci göstərilir.',
      prompt: '{F} əvvəl qələmi, sonra kitabı göstərir.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: "What's this?", from: 'F' }, { en: '2', az: "It's my pen.", from: 'G' }, { en: '3', az: 'And this?', from: 'F' }, { en: '4', az: "It's a book.", from: 'G' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("What's this? → It's my pen. → And this? → It's a book.", 'Əvvəl qələm haqqında sual və cavab, sonra kitab haqqında.', "What's this? — sual; It's my pen. — cavab.", "What's this? — It's my pen."))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, cavab, ikinci sual və cavab düz sıradadır.', hint: 'Hər sualdan sonra onun cavabı gəlir; açar birinci göstərilir.',
        prompt: 'Kafedə {G} {B:dat} əvvəl açarını, sonra kitabını göstərir.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: "What's this?", from: 'B' }, { en: '2', az: "It's my key.", from: 'G' }, { en: '3', az: 'And this?', from: 'B' }, { en: '4', az: "It's a book.", from: 'G' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("What's this? → It's my key. → And this? → It's a book.", 'Əvvəl açar haqqında sual və cavab, sonra kitab haqqında.', "What's this? — sual; It's my key. — cavab.", "What's this? — It's my key."))],
      },
    },
    {
      type: 'voice', id: 'u5d1_c28', speaker: 'F', number: 9, title: 'Səslə cavab', why: 'Əşyanın nə olduğunu dedin: It’s a bag.', hint: 'Cavabı It’s ilə başla; çantanın adının ilk səsinə görə a və ya an seç.',
      prompt: 'Oyun davam edir: {F} qapının yanındakı çantanı göstərib soruşur.\nCavab ver.', audio: "What's this?", reply: 'Thanks!',
      rule: said(answered('a', 'bag'), "It's a bag."),
      variants: [...thingMistakes('a', 'bag', 'b', "It's a bag.", "What's this? — It's a bag."), other("It's a bag.", ex("It's a bag.", 'Əşyanın nə olduğunu It’s a + əşya ilə deyirsən.', "It's a bag. — çanta; It's an umbrella. — çətir.", "What's this? — It's a bag."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Əşyanın nə olduğunu dedin: It’s a cup.', hint: 'Cavabı It’s ilə başla; fincanın adının ilk səsinə görə a və ya an seç.',
        prompt: 'Dil kafesində {B} səninlə məşq edir: masadakı fincanı göstərib soruşur.\nCavab ver.', audio: "What's this?", reply: 'Thank you!',
        rule: said(answered('a', 'cup'), "It's a cup."),
        variants: [...thingMistakes('a', 'cup', 'k', "It's a cup.", "What's this? — It's a cup."), other("It's a cup.", ex("It's a cup.", 'Əşyanın nə olduğunu It’s a + əşya ilə deyirsən.', "It's a cup. — fincan; It's an umbrella. — çətir.", "What's this? — It's a cup."))],
      },
    },
  ],
  result: {
    done: ['Dərs 1 · 2-ci hissə tamamlandı', 'Artıq əşyanı soruşur, adını deyir və a ilə an-ı səsə görə seçirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Çatışmayan sözü tapmaq, sualı tanımaq və söhbəti sıralamaq', tasks: ['u5d1_c23', 'u5d1_c24', 'u5d1_c29'] },
      { group: 'Yazı', text: 'umbrella sözünü düz yazmaq və mesajla əşyanın adını demək', tasks: ['u5d1_c26', 'u5d1_c27'] },
      { group: 'Danışıq', text: 'Əşyanı soruşmaq və nə olduğunu demək', tasks: ['u5d1_c21', 'u5d1_c25', 'u5d1_c28'] },
    ],
    closing: 'Növbəti dərs — kafedə masada qalan əşyalar: bu kimindir?', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: "It's an umbrella.", translation: 'Bu çətirdir.', example: "What's this? — It's an umbrella.", exampleAz: 'Bu nədir? — Bu çətirdir.', usageNote: 'umbrella “a” səsi ilə başlayır: an umbrella.', pronunciation: '/ɪts ən ʌmˈbrɛlə/', teachCard: 'u5d1_c22' },
    { word: 'umbrella', translation: 'çətir', example: "It's an umbrella.", exampleAz: 'Bu çətirdir.', usageNote: 'Vurğu ortada: am-BRE-lə; yazıda iki l, səsdə bir.', pronunciation: '/ʌmˈbrɛlə/', teachCard: 'u5d1_c22' },
    { word: 'cup', translation: 'fincan', reading: 'kap', example: "It's my cup.", exampleAz: 'Bu mənim fincanımdır.', usageNote: 'a cup — k səsi ilə başlayır.', pronunciation: '/kʌp/', teachCard: 'u5d1_c23' },
    { word: 'book', translation: 'kitab', reading: 'buk', example: "It's a book.", exampleAz: 'Bu kitabdır.', usageNote: 'a book — b səsi ilə başlayır.', pronunciation: '/bʊk/', teachCard: 'u5d1_c24' },
  ],
};

// Müəllim izahı of the second part: a / an by SOUND (Bölmə 4 Dərs 7 taught a doctor / an engineer).
export const explains2: { after: string; card: ExplainCard }[] = [
  { after: 'u5d1_c22', card: {
    type: 'explain', id: 'u5d1_c22t', number: 0,
    lead: 'a, yoxsa an? Hərfə yox, səsə bax.', focus: 'an',
    sections: [
      { title: 'Bölmə 4-dən bilirsən', pairs: [{ en: 'a doctor', az: 'd səsi ilə başlayır' }, { en: 'an engineer', az: 'e səsi ilə başlayır' }] },
      { title: 'Əşyalarda da eyni qayda', text: 'Söz a, e, i, o, u kimi səslə başlayırsa — an; başqa səslə başlayırsa — a.', pairs: [{ en: 'a key', az: 'k səsi ilə başlayır' }, { en: 'an umbrella', az: '“a” səsi ilə başlayır' }] },
      { title: 'Yazılışa aldanma', text: 'umbrella u hərfi ilə yazılır, amma “am” kimi deyilir. Ona görə an umbrella deyirik.', build: { parts: ["It's an", 'əşya'], examples: [{ en: "It's an umbrella.", az: 'Bu çətirdir.' }] } },
    ],
    attention: '“It\'s umbrella.” və “It\'s a umbrella.” olmur: a/an atılmır, səsə görə seçilir.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u5d1_c22t: { title: 'a, yoxsa an: hərfə, yoxsa səsə baxım?', eg: 'an umbrella', topic: 'sound' },
};
