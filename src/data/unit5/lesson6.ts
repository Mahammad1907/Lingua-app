// Bölmə 5 · Dərs 6 — Bir qələm olar? (Can I have a pen, please? · Sure. · Here you go.)
// docs/BOLME_5_XERITESI.md. “Tələsik gün”: axşamüstü dil kafesində dərs. Sənin qələmin yoxdur, {B:gen} telefonunun şarjı bitir;
// {G} səndən dəftər istəyir; axşam evdən mesaj yazırsan. Kafedə çay c04-ün təkrarındadır. Bir hissəli dərsdir (xəritədə 4 yeni vahid: 3 kart + charger) — Dərs 2 kimi.
// Götürür → Əlavə edir: Dərs 5-in rəfi və Dərs 3-ün yerləri (It's on the table.), Bölmə 2-nin can (Can you spell it?),
// Bölmə 4-ün I don't have → xahiş etmək və vermək; “Sorry, I don't have a charger.” Dərs 5-in rəfi c11-in təkrarında.
// Kart: Can I have a pen, please? · Sure. · Here you go. Vurğu: charger. İzah: Can I have…? — nəzakətli xahiş.
// Ekranlar (istifadəçi, 8 Dek 2026: seçim azalsın, Duolingo-ya oxşamasın): hazır “Yerləşdir” (drag) və “İki mesaj” (two) da var.
// Tipik səhvlər: əmr kimi “ver mənə”, “Can I a pen?”, “Can I have pen?”, “Can I take a pen?” (götürə bilərəm kalkası).
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, onlyWhen, other, pick, spokenSafe } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { forField } from '../unit4/shared78';

const SECTION = 'Əşyalar və rənglər';
/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;

/** A polite request: “Can I have a pen, please?”, “Tessa, can I have a pen?”, “Sorry, can I have your notebook, please?”.
 *  `arts` = the articles that fit (never my: you don't ask for your own thing); `bare` allows none (tea). */
const canIHave = (things: string, arts = 'a|the|your', bare = false) =>
  String.raw`^(?:(?:hi|sorry|excuse\s+me|please|${NAMES})[,!.]?\s*){0,2}can\s+i\s+have\s+(?:(?:${arts})\s+)${bare ? '?' : ''}(?:${things})(?:[,\s]+please)?(?:[,\s]+${NAMES})?\s*[?.!]?$`;

/** `model` is the right request; `article` adds “a is missing” (off for tea). */
/** Asking for one of `things` (sərbəst seçim): each mistake shows the learner's own thing. */
const askOwn = (things: string[], example: string): Variant[] =>
  [...things.flatMap(t => onlyWhen(String.raw`\b${t}s?\b`, spokenSafe(askMistakes(`Can I have a ${t}, please?`, example)))),
    // No item named (“Give me, please.”): the same mistakes with the first thing as the model.
    ...onlyWhen(String.raw`\b(?:${things.join('|')})s?\b`, spokenSafe(askMistakes(`Can I have a ${things[0]}, please?`, example)), true)];
const askMistakes = (model: string, example: string, article = true): Variant[] => {
  const lead = String.raw`^(?:\p{L}+[,!.]?\s+){0,2}`;
  return [
    { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}give\s+me\b` }, short: `Bu, əmr kimi kobud səslənir. Nəzakətlə: ${model}`,
      explain: ex(model, 'Azərbaycancada “ver mənə” deyə bilərik; ingiliscə xahiş Can I have…? ilə başlayır.', `${model} — nəzakətli xahiş.`, example), kind: 'polite' as const },
    { match: { pattern: String.raw`${lead}can\s+i\s+take\b` }, short: `Bu da düzgün ingiliscədir — “götürə bilərəm?” deməkdir. Kimdənsə istəyəndə: ${model}`,
      explain: ex(model, 'take ilə icazə istəyirsən ki, əşyanı özün götürəsən. Kimdənsə bir şey istəyəndə Can I have deyilir.', `${model} — xahiş.`, example), kind: 'situation' as const },
    { match: { pattern: String.raw`${lead}can\s+i\s+have\s+my\b` }, short: `my — sənin əşyandır; başqasınınkını istəyəndə a və ya your: ${model}`,
      explain: ex(model, 'Öz əşyanı istəmirsən: a pen və ya your pen.', `${model} — düzdür; Can I have my pen? — burada olmur.`, example), kind: 'possessive' as const },
    { match: { pattern: String.raw`${lead}can\s+i\s+(?:a|an|the|your|my)\b` }, short: `have lazımdır: ${model}`,
      explain: ex(model, 'Can I-dən sonra have gəlir.', `${model} — düzdür; Can I a pen? — olmur.`, example), kind: 'missing' as const },
    ...(article ? [{ match: { pattern: String.raw`${lead}can\s+i\s+have\s+(?!a\b|an\b|the\b|your\b|my\b)\p{L}+` }, short: `Əşyadan əvvəl a lazımdır: ${model}`,
      explain: ex(model, 'Bir əşyanı istəyəndə a deyilir: a pen.', `${model} — düzdür; Can I have pen? — olmur.`, example), kind: 'article' as const }] : []),
  ];
};

/** Giving: “Sure. Here you go.”, “Here you are.”, “Sure, here you go, Ilora!” */
const HERE_YOU_GO = String.raw`^(?:(?:sure|yes|ok(?:ay)?|oh|${NAMES})[,!.]?\s*){0,2}here\s+you\s+(?:go|are)(?:[,\s]+${NAMES})?\s*[.!]?$`;
const giveMistakes = (thing: string, example: string): Variant[] => [
  { match: { pattern: String.raw`\bhere\s+is\s+go\b` }, short: 'Bütöv ifadədir: Here you go.', explain: ex('Sure. Here you go.', 'Here you go. sözbəsöz qurulmur — bütöv ifadədir: “buyur”.', 'Here you go. — düzdür; Here is go. — olmur.', example), kind: 'literal' as const },
  { match: { pattern: String.raw`\bhere\s+it\s+is\b` }, short: 'Here it is! — əsasən tapanda deyilir; burada verəndə: Here you go.', explain: ex('Sure. Here you go.', 'Here it is! — “budur!” (tapanda); bu dərsdə verəndə Here you go. — “buyur” deyirik.', 'Here you go. — verəndə; Here it is! — tapanda.', example), kind: 'reply' as const },
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}sorry\b|\bdon't\s+have\b` }, short: `Səndə ${thing} var — verə bilərsən.`, explain: ex('Sure. Here you go.', 'Əşya səndə varsa: Sure. Here you go.', "Sure. Here you go. — var; Sorry, I don't have… — yoxdur.", example), kind: 'situation' as const },
  { match: { pattern: String.raw`\byes,?\s+it\s+is\b` }, short: 'Yes, it is. — Is this…? sualının cavabıdır.', explain: ex('Sure. Here you go.', 'Xahişə Sure. ilə razılaşıb Here you go. deyə verirsən.', 'Can I have a pen? — Sure. Here you go.; Is this your pen? — Yes, it is.', example), kind: 'reply' as const },
];

export const lesson6: DesignLesson = {
  id: 'a1_en_b5_d6', order: 86, unit: 5, number: 6, title: 'Bir qələm olar?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d6_c01', badge: SECTION, subtitle: 'Axşamüstü dil kafesində dərs başlayır. Sənin qələmin yoxdur, {B:gen} telefonunun şarjı bitir. {F} və {G} də buradadır.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Nəzakətlə bir şey istəyə bilirəm.' },
        { icon: 'wave', text: 'İstəyənə bir şey verə bilirəm.' },
        { icon: 'bye', text: '“Bağışla, məndə yoxdur” deyə bilirəm.' },
      ],
    },
    {
      type: 'word', id: 'u5d6_c02', number: 2, scenes: ['mascot/ask'],
      word: 'Can I have a pen, please?', pronunciation: '/kæn aɪ hæv ə pɛn pliz/', reading: 'ken ay hev ı pen, pliz?', az: 'Bir qələm olar?',
      structure: ['Can I have + a + əşya + please?'],
      notes: ['Nəzakətli xahişdir: “bir qələm olar?”. please adətən sonda deyilir.'],
      example: 'Can I have a tea, please?', exampleAz: 'Bir çay olar?',
    },
    {
      type: 'voice', id: 'u5d6_c04', replyBy: 'F', number: 4, title: 'Səslə xahiş et', why: 'Nəzakətlə xahiş etdin.', hint: 'Can I have ilə başla, sonra a və əşyanın adı, sonda please.',
      prompt: 'Dərs başlayır, çantan evdə qalıb. {F} yanında oturub.\n{F:abl} Can I have ilə bir şey istə: qələm, dəftər və ya kitab.', reply: 'OK!', choices: ['pen', 'notebook', 'book'],
      rule: said(canIHave('pen|notebook|book'), 'Can I have a pen, please?', 'Can I have a notebook, please?', 'Can I have a book, please?'),
      variants: [...askOwn(['pen', 'notebook', 'book'], 'Can I have a pen, please?'), other('Can I have a pen, please?', ex('Can I have a pen, please? / Can I have a book, please?', 'Bir şey istəyəndə Can I have…? deyirsən.', 'Can I have a pen, please? — qələm olar?', 'Can I have a pen, please?'))],
      review: {
        replyBy: 'B', title: 'Səslə xahiş et', why: 'Nəzakətlə xahiş etdin.', hint: 'Can I have ilə başla, sonra a və əşyanın adı, sonda please.',
        prompt: 'Ofisdə iclas başlayır, çantan masanda qalıb. {B} yanındadır.\n{B:abl} Can I have ilə bir şey istə: qələm, dəftər və ya kitab.', reply: 'OK!', choices: ['pen', 'notebook', 'book'],
        rule: said(canIHave('pen|notebook|book'), 'Can I have a notebook, please?', 'Can I have a pen, please?', 'Can I have a book, please?'),
        variants: [...askOwn(['pen', 'notebook', 'book'], 'Can I have a notebook, please?'), other('Can I have a notebook, please?', ex('Can I have a notebook, please? / Can I have a pen, please?', 'Bir şey istəyəndə Can I have…? deyirsən.', 'Can I have a notebook, please? — dəftər olar?', 'Can I have a notebook, please?'))],
      },
    },
    {
      type: 'word', id: 'u5d6_c05', number: 5, scenes: ['mascot/point'],
      word: 'Sure.', pronunciation: '/ʃʊr/', reading: 'şuə', az: 'Əlbəttə.',
      structure: ['Sure.'],
      notes: ['Xahişə “hə, olar” cavabıdır. s burada “ş” kimi deyilir.'],
      example: 'Can I have a pen, please? — Sure.', exampleAz: 'Bir qələm olar? — Əlbəttə.',
    },
    {
      type: 'choice', id: 'u5d6_c06', number: 6, title: 'Söhbəti tamamla', why: 'Xahişə “olar” cavabı: Sure.', hint: 'Bu, “bu nədir?” sualı deyil — xahişdir. Hansı cavab “olar” deyir?',
      prompt: '{G} {F:abl} qələm istəyir. {F:gen} çantasında qələm çoxdur.\nHansı cavab uyğundur?',
      dialog: [{ from: 'G', text: 'Can I have a pen, please?' }],
      gap: { speaker: 'F', before: '', after: '' },
      options: ['Yes, it is.', 'Sure.', "It's a pen."], answer: 'Sure.',
      variants: [
        pick('Yes, it is.', 'Yes, it is. — Is this…? sualının cavabıdır.', ex('Sure.', 'Xahişə Sure. ilə cavab verirlər.', 'Can I have a pen? — Sure.; Is this your pen? — Yes, it is.', 'Can I have a pen, please? — Sure.'), 'reply'),
        pick("It's a pen.", 'Bu, What’s this? sualının cavabıdır.', ex('Sure.', 'Xahişə Sure. ilə cavab verirlər.', "Can I have a pen? — Sure.; What's this? — It's a pen.", 'Can I have a pen, please? — Sure.'), 'reply'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'Xahişə “olar” cavabı: Sure.', hint: 'Bu, “bu nədir?” sualı deyil — xahişdir. Hansı cavab “olar” deyir?',
        prompt: 'Ofisdə {B} {G:abl} fincan istəyir. {G:gen} masasında iki fincan var.\nHansı cavab uyğundur?',
        dialog: [{ from: 'B', text: 'Can I have a cup, please?' }],
        gap: { speaker: 'G', before: '', after: '' },
        options: ["It's a cup.", 'Sure.', 'Yes, it is.'], answer: 'Sure.',
        variants: [
          pick('Yes, it is.', 'Yes, it is. — Is this…? sualının cavabıdır.', ex('Sure.', 'Xahişə Sure. ilə cavab verirlər.', 'Can I have a cup? — Sure.; Is this your cup? — Yes, it is.', 'Can I have a cup, please? — Sure.'), 'reply'),
          pick("It's a cup.", 'Bu, What’s this? sualının cavabıdır.', ex('Sure.', 'Xahişə Sure. ilə cavab verirlər.', "Can I have a cup? — Sure.; What's this? — It's a cup.", 'Can I have a cup, please? — Sure.'), 'reply'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d6_c07', number: 7, scenes: ['mascot/point'],
      word: 'Here you go.', pronunciation: '/hɪr ju ɡoʊ/', reading: 'hiər yu qou', az: 'Buyur.',
      structure: ['Here you go.'],
      notes: ['Bir şeyi verəndə deyilir: “buyur, al”. Bütöv ifadədir, sözbəsöz çevrilmir.'],
      example: 'Sure. Here you go.', exampleAz: 'Əlbəttə. Buyur.',
    },
    {
      type: 'drag', id: 'u5d6_c08', heard: { who: 'F' }, number: 8, title: 'Kimə nə verir?', why: 'Birinci {B:dat} qələm, sonra {G:dat} kitab verir.', hint: 'İki cümlə eşidəcəksən: birinci cümlə {B:dat}, ikinci {G:dat} aiddir.',
      prompt: '{F} çantasından əvvəl {B:dat}, sonra {G:dat} bir şey verir.\nDinlə və hər adamın altına sözü qoy.', audio: "Here you go. It's a pen. Here you go. It's a book.",
      people: [{ id: 'b', label: '{B}' }, { id: 'g', label: '{G}' }], chips: ['notebook', 'book', 'pen'], answers: { b: 'pen', g: 'book' },
      variants: [
        { field: 'b', ...pick('notebook', 'Birinci cümlədə pen deyilir.', ex('{B} — pen', 'Birinci verilən qələmdir: It’s a pen.', 'pen — qələm; notebook — dəftər.', "Here you go. It's a pen."), 'hearing') },
        { field: 'g', ...pick('notebook', 'İkinci cümlədə book deyilir.', ex('{G} — book', 'İkinci verilən kitabdır: It’s a book.', 'book — kitab; notebook — dəftər.', "Here you go. It's a book."), 'hearing') },
        other('Sözlərin yeri dəyişib.', ex('{B} — pen; {G} — book', 'Birinci deyilən birinci adama, ikincisi ikinci adama verilir.', 'pen — qələm; book — kitab.', "Here you go. It's a pen.")),
      ],
      review: {
        heard: { who: 'G' },
        title: 'Kimə nə verir?', why: 'Birinci {F:dat} fincan, sonra {B:dat} açar verir.', hint: 'İki cümlə eşidəcəksən: birinci cümlə {F:dat}, ikinci {B:dat} aiddir.',
        prompt: 'Ofisdə {G} əvvəl {F:dat}, sonra {B:dat} bir şey verir.\nDinlə və hər adamın altına sözü qoy.', audio: "Here you go. It's a cup. Here you go. It's a key.",
        people: [{ id: 'f', label: '{F}' }, { id: 'b', label: '{B}' }], chips: ['key', 'cup', 'book'], answers: { f: 'cup', b: 'key' },
        variants: [
          { field: 'f', ...pick('book', 'Birinci cümlədə cup deyilir.', ex('{F} — cup', 'Birinci verilən fincandır: It’s a cup.', 'cup — fincan; book — kitab.', "Here you go. It's a cup."), 'hearing') },
          { field: 'b', ...pick('book', 'İkinci cümlədə key deyilir.', ex('{B} — key', 'İkinci verilən açardır: It’s a key.', 'key — açar; book — kitab.', "Here you go. It's a key."), 'hearing') },
          other('Sözlərin yeri dəyişib.', ex('{F} — cup; {B} — key', 'Birinci deyilən birinci adama, ikincisi ikinci adama verilir.', 'cup — fincan; key — açar.', "Here you go. It's a cup.")),
        ],
      },
    },
    {
      type: 'choice', id: 'u5d6_c09', speaker: 'B', number: 9, title: 'Cavabı seç', why: '{G:gen} şarj cihazı yoxdur: Sorry, I don’t have a charger.', hint: '{G:gen} şarj cihazı varmı? Bu, “sənindir?” sualıdır, yoxsa xahiş?',
      prompt: '{B:gen} telefonunun şarjı bitir. O, {G:dat} deyir: “Can I have a charger, please?”\n{G:gen} şarj cihazı yoxdur. {G} nə deyir?',
      options: ["No, it isn't.", 'Sure. Here you go.', "Sorry, I don't have a charger."], answer: "Sorry, I don't have a charger.",
      variants: [
        pick('Sure. Here you go.', '{G:gen} şarj cihazı yoxdur — verə bilməz.', ex("Sorry, I don't have a charger.", 'Əşya səndə yoxdursa: Sorry, I don’t have a + əşya.', "Sure. Here you go. — var, verirsən; Sorry, I don't have a charger. — yoxdur.", "Can I have a charger, please? — Sorry, I don't have a charger."), 'situation'),
        pick("No, it isn't.", 'No, it isn’t. — Is this…? sualının cavabıdır.', ex("Sorry, I don't have a charger.", 'Xahişə “yoxdur” cavabı: Sorry, I don’t have a + əşya.', "Is this your charger? — No, it isn't.; Can I have a charger? — Sorry, I don't have a charger.", "Can I have a charger, please? — Sorry, I don't have a charger."), 'reply'),
      ],
      review: {
        speaker: 'F', title: 'Cavabı seç', why: '{B:gen} qələmi yoxdur: Sorry, I don’t have a pen.', hint: '{B:gen} qələmi varmı? Bu, “sənindir?” sualıdır, yoxsa xahiş?',
        prompt: 'Ofisdə {F} {B:dat} deyir: “Can I have a pen, please?”\n{B:gen} qələmi yoxdur. {B} nə deyir?',
        options: ['Sure. Here you go.', "Sorry, I don't have a pen.", "No, it isn't."], answer: "Sorry, I don't have a pen.",
        variants: [
          pick('Sure. Here you go.', '{B:gen} qələmi yoxdur — verə bilməz.', ex("Sorry, I don't have a pen.", 'Əşya səndə yoxdursa: Sorry, I don’t have a + əşya.', "Sure. Here you go. — var, verirsən; Sorry, I don't have a pen. — yoxdur.", "Can I have a pen, please? — Sorry, I don't have a pen."), 'situation'),
          pick("No, it isn't.", 'No, it isn’t. — Is this…? sualının cavabıdır.', ex("Sorry, I don't have a pen.", 'Xahişə “yoxdur” cavabı: Sorry, I don’t have a + əşya.', "Is this your pen? — No, it isn't.; Can I have a pen? — Sorry, I don't have a pen.", "Can I have a pen, please? — Sorry, I don't have a pen."), 'reply'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d6_c10', speaker: 'G', number: 10, title: 'Səslə cavab', why: 'Dəftəri verdin: Sure. Here you go.', hint: 'Əvvəl “əlbəttə”, sonra verəndə deyilən ifadə.',
      prompt: 'Dərsdə {G} səndən dəftər istəyir. Çantan evdə qalıb, amma masanın üstündə iki dəftər var.\nDəftəri ver və cavab ver.', audio: 'Can I have a notebook, please?', reply: 'Thanks!',
      rule: said(HERE_YOU_GO, 'Sure. Here you go.', 'Here you are.'),
      variants: [...giveMistakes('dəftər', 'Can I have a notebook, please? — Sure. Here you go.'), other('Sure. Here you go.', ex('Sure. Here you go.', 'Verəndə Sure. Here you go. deyirsən.', 'Sure. Here you go. — əlbəttə, buyur.', 'Can I have a notebook, please? — Sure. Here you go.'))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Fincanı verdin: Sure. Here you go.', hint: 'Əvvəl “əlbəttə”, sonra verəndə deyilən ifadə.',
        prompt: 'Ofisdə {B} səndən fincan istəyir. Masada iki fincan var.\nFincanı ver və cavab ver.', audio: 'Can I have a cup, please?', reply: 'Thanks!',
        rule: said(HERE_YOU_GO, 'Sure. Here you go.', 'Here you are.'),
        variants: [...giveMistakes('fincan', 'Can I have a cup, please? — Sure. Here you go.'), other('Sure. Here you go.', ex('Sure. Here you go.', 'Verəndə Sure. Here you go. deyirsən.', 'Sure. Here you go. — əlbəttə, buyur.', 'Can I have a cup, please? — Sure. Here you go.'))],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u5d6_c11', number: 11, title: 'Söhbəti sırala', why: 'Xahiş, “yoxdur”, “məndə var, buyur” və təşəkkür düz sıradadır.', hint: 'Əvvəl xahiş; sonra {G} deyir ki, onda yoxdur, ondan sonra {F} verir.',
      prompt: 'Dərsdə {B} şarj cihazı istəyirdi. {B}, {G} və {F} nə dedi?\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Can I have a charger, please?', from: 'B' }, { en: '2', az: "Sorry, I don't have a charger.", from: 'G' }, { en: '3', az: 'I have a charger. Here you go.', from: 'F' }, { en: '4', az: 'Thanks!', from: 'B' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Can I have a charger, please? → Sorry, I don't have a charger. → I have a charger. Here you go. → Thanks!", 'Əvvəl xahiş, sonra cavablar, sonda təşəkkür.', 'Can I have a charger, please? — Here you go.', 'Here you go. — Thanks!'))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, cavab, “buyur” və təşəkkür düz sıradadır.', hint: 'Əvvəl “sənindir?”, sonra cavab; verəndə Here you go, alanda Thanks.',
        prompt: '{F} və {G} kafedə itmiş əşyalar rəfinin yanındadır. {F} rəfdən qırmızı çanta götürür.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: 'Is this your bag?', from: 'F' }, { en: '2', az: 'Yes, it is! My bag is red.', from: 'G' }, { en: '3', az: 'Here you go.', from: 'F' }, { en: '4', az: 'Thanks!', from: 'G' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex('Is this your bag? → Yes, it is! My bag is red. → Here you go. → Thanks!', 'Əvvəl sual və cavab, sonra verir, sonda təşəkkür.', 'Is this your bag? — Yes, it is!', 'Here you go. — Thanks!'))],
      },
    },
    {
      type: 'two', id: 'u5d6_c12', number: 12, title: 'İki mesaj yaz', why: 'Razılaşdın və kitabın yerini dedin.', hint: 'Birinci mesaj bir sözdür: “əlbəttə”. İkincidə yeri de: üstündə — on.',
      prompt: 'Dərs bitib, sən evdəsən. {B} hələ kafedədir, sənin kitabını istəyir. Kitabın kafedə, masanın üstündə qalıb.\nİki mesaj yaz:\n1. Razılaş.\n2. Kitabın yerini de.',
      thread: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! Can I have your book, please?' }], pills: ['Bu gün · 18:20', '18:21'], replies: ['👍', 'Thanks!'] },
      fields: [
        { id: 'u5d6_c12a', label: 'Birinci mesaj', placeholder: 'Razılaş', rule: said(String.raw`^(?:(?:sure|yes|ok(?:ay)?)[,!.]?\s*){1,2}(?:${NAMES})?\s*[.!]?$`, 'Sure.'), purpose: 'razılaşmaq', empty: 'Birinci mesajı da yaz.' },
        { id: 'u5d6_c12b', label: 'İkinci mesaj', placeholder: 'Kitabın yeri', rule: said(String.raw`^(?:(?:it's|it\s+is|(?:my|the)\s+book\s+is)\s+)?on\s+the\s+table(?:[,\s]+${NAMES})?\s*[.!]?$`, "It's on the table."), purpose: 'kitabın yerini demək', empty: 'İkinci mesajı da yaz.' },
      ],
      variants: [
        forField('u5d6_c12a', other('Sure.', ex('Sure.', 'Xahişə razılaşanda Sure. yazırsan.', 'Can I have your book? — Sure.', 'Can I have your book, please? — Sure.'))),
        forField('u5d6_c12b', { match: { pattern: String.raw`\bon\s+table\b` }, short: 'the lazımdır: on the table.', explain: ex("It's on the table.", 'Masa hamının bildiyi masadır: the table.', "It's on the table. — düzdür; It's on table. — olmur.", "Where's my book? — It's on the table."), kind: 'article' as const }),
        forField('u5d6_c12b', { match: { pattern: String.raw`\b(?:in|under|at)\s+the\s+table\b` }, short: 'Kitab masanın üstündədir: on the table.', explain: ex("It's on the table.", 'Üstündə — on; içində — in; altında — under.', "It's on the table. — üstündə; It's under the table. — altında.", "Where's my book? — It's on the table."), kind: 'preposition' as const }),
        forField('u5d6_c12b', other("It's on the table.", ex("It's on the table.", 'Yeri It’s + on the table ilə deyirsən.', "It's on the table. — masanın üstündədir.", "Where's my book? — It's on the table."))),
      ],
      review: {
        title: 'İki mesaj yaz', why: 'Razılaşdın və qələmin yerini dedin.', hint: 'Birinci mesaj bir sözdür: “əlbəttə”. İkincidə yeri de: içində — in.',
        prompt: 'Sən artıq ofisdən çıxmısan. {F} ofisdədir, sənin qələmini istəyir. Qələm masadakı qutunun içindədir.\nİki mesaj yaz:\n1. Razılaş.\n2. Qələmin yerini de.',
        thread: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! Can I have your pen, please?' }], pills: ['Bu gün · 17:05', '17:06'], replies: ['👍', 'Thanks!'] },
        fields: [
          { id: 'u5d6_c12a', label: 'Birinci mesaj', placeholder: 'Razılaş', rule: said(String.raw`^(?:(?:sure|yes|ok(?:ay)?)[,!.]?\s*){1,2}(?:${NAMES})?\s*[.!]?$`, 'Sure.'), purpose: 'razılaşmaq', empty: 'Birinci mesajı da yaz.' },
          { id: 'u5d6_c12b', label: 'İkinci mesaj', placeholder: 'Qələmin yeri', rule: said(String.raw`^(?:(?:it's|it\s+is|(?:my|the)\s+pen\s+is)\s+)?in\s+the\s+box(?:[,\s]+${NAMES})?\s*[.!]?$`, "It's in the box."), purpose: 'qələmin yerini demək', empty: 'İkinci mesajı da yaz.' },
        ],
        variants: [
          forField('u5d6_c12a', other('Sure.', ex('Sure.', 'Xahişə razılaşanda Sure. yazırsan.', 'Can I have your pen? — Sure.', 'Can I have your pen, please? — Sure.'))),
          forField('u5d6_c12b', { match: { pattern: String.raw`\bin\s+box\b` }, short: 'the lazımdır: in the box.', explain: ex("It's in the box.", 'Qutu hamının bildiyi qutudur: the box.', "It's in the box. — düzdür; It's in box. — olmur.", "Where's my pen? — It's in the box."), kind: 'article' as const }),
          forField('u5d6_c12b', { match: { pattern: String.raw`\b(?:on|under|at)\s+the\s+box\b` }, short: 'Qələm qutunun içindədir: in the box.', explain: ex("It's in the box.", 'İçində — in; üstündə — on; altında — under.', "It's in the box. — içində; It's on the box. — üstündə.", "Where's my pen? — It's in the box."), kind: 'preposition' as const }),
          forField('u5d6_c12b', other("It's in the box.", ex("It's in the box.", 'Yeri It’s + in the box ilə deyirsən.', "It's in the box. — qutunun içindədir.", "Where's my pen? — It's in the box."))),
        ],
      },
    },
    {
      type: 'write', id: 'u5d6_c13', number: 13, title: 'Mesaj yaz', why: 'Mesajla nəzakətlə şarj cihazı istədin.', hint: 'Can I have ilə başla, sonra your charger, sonda please.',
      prompt: 'Axşam evdəsən, şarj cihazın xarab olub. {F} sabah sənə gələcək, onun şarj cihazı var.\nSözlərdən xahiş qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! 👋' }], reply: 'Sure! 👍' },
      tiles: ['Can', 'my', 'I', 'have', 'your', 'charger,', 'please', '?', 'a'], rule: said(canIHave('charger'), 'Can I have your charger, please?', 'Can I have a charger, please?'),
      variants: [...askMistakes('Can I have your charger, please?', 'Can I have your charger, please?'), other('Can I have your charger, please?', ex('Can I have your charger, please?', 'Bir şey istəyəndə Can I have…? yazırsan.', 'Can I have your charger, please? — şarj cihazını verərsən?', 'Can I have your charger, please?'))],
      review: {
        title: 'Mesaj yaz', why: 'Mesajla nəzakətlə dəftər istədin.', hint: 'Can I have ilə başla, sonra your notebook, sonda please.',
        prompt: 'Axşam evdəsən, dəftərin ofisdə qalıb. {B} sabah sənə gələcək, onun dəftəri var.\nSözlərdən xahiş qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! 👋' }], reply: 'Sure! 👍' },
        tiles: ['a', 'notebook,', 'Can', 'please', 'I', 'my', '?', 'your', 'have'], rule: said(canIHave('notebook'), 'Can I have your notebook, please?', 'Can I have a notebook, please?'),
        variants: [...askMistakes('Can I have your notebook, please?', 'Can I have your notebook, please?'), other('Can I have your notebook, please?', ex('Can I have your notebook, please?', 'Bir şey istəyəndə Can I have…? yazırsan.', 'Can I have your notebook, please? — dəftərini verərsən?', 'Can I have your notebook, please?'))],
      },
    },
  ],
  result: {
    done: ['Dərs 6 tamamlandı', 'Artıq nəzakətlə bir şey istəyir, verir və “yoxdur” deyirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Kimə nə verildiyini eşidib tapmaq, cavab seçmək və söhbəti sıralamaq', tasks: ['u5d6_c06', 'u5d6_c08', 'u5d6_c09', 'u5d6_c11'] },
      { group: 'Yazı', text: 'Mesajla razılaşmaq, yeri demək və xahiş etmək', tasks: ['u5d6_c12a', 'u5d6_c12b', 'u5d6_c13'] },
      { group: 'Danışıq', text: 'Bir şey istəmək və vermək', tasks: ['u5d6_c04', 'u5d6_c10'] },
    ],
    closing: 'Növbəti dərs — mesajla harada olduğunu demək.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Can I have a pen, please?', translation: 'Bir qələm olar?', example: 'Can I have a tea, please?', exampleAz: 'Bir çay olar?', usageNote: 'Nəzakətli xahiş: Can I have + a + əşya, please?', pronunciation: '/kæn aɪ hæv ə pɛn pliz/', teachCard: 'u5d6_c02' },
    { word: 'Sure.', translation: 'Əlbəttə.', example: 'Can I have a pen, please? — Sure.', exampleAz: 'Bir qələm olar? — Əlbəttə.', usageNote: 'Xahişə “olar” cavabı; s — “ş”: şuə.', pronunciation: '/ʃʊr/', teachCard: 'u5d6_c05' },
    { word: 'Here you go.', translation: 'Buyur.', example: 'Sure. Here you go.', exampleAz: 'Əlbəttə. Buyur.', usageNote: 'Bir şeyi verəndə deyilir. Here you are. də olur.', pronunciation: '/hɪr ju ɡoʊ/', teachCard: 'u5d6_c07' },
    { word: 'charger', translation: 'şarj cihazı', reading: 'çarcır', example: "Sorry, I don't have a charger.", exampleAz: 'Bağışla, şarj cihazım yoxdur.', usageNote: 'ch — “ç”, g — “c”: çarcır.', pronunciation: '/ˈtʃɑrdʒər/', teachCard: 'u5d6_c09' },
  ],
};

// Müəllim izahı: Can I have…? — a polite request; Sure. / Here you go. / Sorry, I don't have…; can here is “may”, not “be able”.
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u5d6_c07', card: {
    type: 'explain', id: 'u5d6_c07t', number: 0,
    lead: 'Can I have…? — nəzakətli xahişdir: “bir şey olar?”', focus: 'Can I have',
    sections: [
      { title: 'Xahiş belə qurulur', text: 'Əvvəl Can I have, sonra a və əşya, sonda please.', build: { parts: ['Can I have', 'a + əşya', 'please?'], examples: [{ en: 'Can I have a pen, please?', az: 'Bir qələm olar?' }] } },
      { title: 'Cavab', text: 'Varsa — verirsən; yoxdursa — üzr istəyirsən.', pairs: [{ en: 'Sure. Here you go.', az: 'Əlbəttə. Buyur.' }, { en: "Sorry, I don't have a pen.", az: 'Bağışla, qələmim yoxdur.' }] },
      { title: 'can burada', text: 'Burada can “olar?” mənasındadır. “Bacarmaq” mənasını sonra öyrənəcəksən.' },
    ],
    attention: '“Ver mənə” kimi əmr kobud səslənir. Kimdənsə bir şey istəyəndə Can I have…? deyilir.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u5d6_c07t: { title: 'Nəzakətlə necə xahiş edirəm?', eg: 'Can I have a pen, please?', topic: 'polite' },
};
