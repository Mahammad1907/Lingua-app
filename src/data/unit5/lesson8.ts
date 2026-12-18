// Bölmə 5 · Dərs 8 — Bölmə söhbəti: ertəsi gün dil kafesində {F} ilə görüş. Yeni söz yoxdur, Müəllim izahı kartı yoxdur.
// docs/BOLME_5_XERITESI.md. {F} sənin çətirini qaytarır (Dərs 7-nin c12-si), rəngini soruşur; kafedə {G} fincanını, açarlarını
// axtarır; sən {F:abl} qələm istəyirsən, axşam evdən {F:dat} yazırsan ki, qələmi səndə qalıb.
// Götürür → Əlavə edir: Dərs 1–7 bir söhbətdə — Is this your…? (D2), rəng (D5), rəf (D5, “Səhnədə tap” bir dəfə), What's this? / ’s
// (D1–2), Where's / They're (D3–4), Can I have…? (D6), at the cafe / I have your… (D7). Yeni olan yalnız birləşmədir.
// Ekranlar: söhbət (dinlə + səslə cavab), Canlı söhbət (c06), rəf səhnəsi (c05), mesajlar (c07, c10), İki mesaj (c13).
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { forField } from '../unit4/shared78';

const SECTION = 'Əşyalar və rənglər';
/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;
const LEAD = String.raw`^(?:(?:hi|hello|oh|sorry|ok(?:ay)?|${NAMES})[,!.]?\s*){0,2}`;
const TAIL = String.raw`(?:[,\s]+${NAMES})?\s*[.!]*$`;
const THANKS = String.raw`(?:[,.!]?\s*(?:thanks|thank\s+you)(?:[,\s]+${NAMES})?)?`;

/** “Yes, it is! Thanks!”, “Oh, yes, it is. Thank you, Tessa!” */
const YES_IT_IS = String.raw`^(?:oh[,!.]?\s*)?yes[,!.]?\s*it\s+is${THANKS}\s*[.!]*$`;
/** “I'm at the cafe.”, “I'm in the cafe.”, “At the cafe.” */
const AT_CAFE = String.raw`${LEAD}(?:(?:i'm|i\s+am)\s+)?(?:at|in)\s+the\s+caf[eé]${TAIL}`;
const AT_WORK = String.raw`${LEAD}(?:(?:i'm|i\s+am)\s+)?at\s+work${TAIL}`;
const AT_HOME = String.raw`${LEAD}(?:(?:i'm|i\s+am)\s+(?:at\s+)?home|at\s+home)${TAIL}`;
/** “Can I have a pen, please?”, “Tessa, can I have your pen?” */
const canIHave = (thing: string) =>
  String.raw`^(?:(?:hi|sorry|excuse\s+me|please|${NAMES})[,!.]?\s*){0,2}can\s+i\s+have\s+(?:a|the|your)\s+${thing}(?:[,\s]+please)?(?:[,\s]+${NAMES})?\s*[?.!]?$`;
/** “I have your pen!”, “Oh, I have your pen, Tessa!” */
const HAVE_YOUR = (thing: string) => String.raw`${LEAD}(?:yes[,!.]?\s*)?i\s+have\s+your\s+${thing}${TAIL}`;
/** “No, it isn't. My bag is black.”, “No, it isn't. It's black.” */
const notMine = (thing: string, color: string) =>
  String.raw`^no[,!.]?\s*(?:(?:it\s+isn't|it\s+is\s+not|it's\s+not)\s*[.!,]?\s*(?:my\s+${thing}\s+is|it's|it\s+is)|my\s+${thing}\s+is)\s+${color}\s*[.!]?$`;

/** “Is this your umbrella?” — the answer is about the thing, so it, not I/he. */
const yesMistakes = (thing: string, example: string): Variant[] => [
  { match: { pattern: String.raw`^(?:oh[,!.]?\s*)?yes[,!.]?\s*i\s+(?:am|do)\b` }, short: 'Sual is this ilə başlayır — cavab: Yes, it is!',
    explain: ex('Yes, it is! Thanks!', 'Is this…? sualına it is ilə cavab verirsən.', 'Is this your…? — Yes, it is.; Are you…? — Yes, I am.', example), kind: 'reply' as const },
  { match: { pattern: String.raw`^(?:oh[,!.]?\s*)?yes[,!.]?\s*(?:he|she)\s+is\b` }, short: `${thing} adam deyil — it: Yes, it is!`,
    explain: ex('Yes, it is! Thanks!', 'Əşya üçün it deyilir, he/she yox.', 'Yes, it is. — əşya; Yes, he is. — kişi.', example), kind: 'pronoun' as const },
  { match: { pattern: String.raw`^(?:oh[,!.]?\s*)?yes[,!.]?\s*it's\s*[.!]?$` }, short: 'Qısa cavabın sonunda it’s olmur: Yes, it is!',
    explain: ex('Yes, it is! Thanks!', 'Qısa cavab tam yazılır: Yes, it is.', "Yes, it is. — düzdür; Yes, it's. — olmur.", example), kind: 'be' as const },
  { match: { pattern: String.raw`\bno\b` }, short: 'Bu sənindir — cavab “hə”dir: Yes, it is!',
    explain: ex('Yes, it is! Thanks!', 'Əşya sənindir, rəngi də düzdür.', 'Yes, it is. — mənimdir; No, it isn’t. — mənim deyil.', example), kind: 'situation' as const },
];

/** Asking for something politely (Dərs 6). */
const askMistakes = (model: string, example: string): Variant[] => {
  const lead = String.raw`^(?:\p{L}+[,!.]?\s+){0,2}`;
  return [
    { match: { pattern: String.raw`${lead}give\s+me\b` }, short: `Bu, əmr kimi kobud səslənir. Nəzakətlə: ${model}`,
      explain: ex(model, 'Azərbaycancada “ver mənə” deyə bilərik; ingiliscə xahiş Can I have…? ilə başlayır.', `${model} — nəzakətli xahiş.`, example), kind: 'polite' as const },
    { match: { pattern: String.raw`${lead}can\s+i\s+take\b` }, short: `Bu da düzgün ingiliscədir — “götürə bilərəm?” deməkdir. Kimdənsə istəyəndə: ${model}`,
      explain: ex(model, 'take ilə icazə istəyirsən ki, əşyanı özün götürəsən. Kimdənsə bir şey istəyəndə Can I have deyilir.', `${model} — xahiş.`, example), kind: 'situation' as const },
    { match: { pattern: String.raw`${lead}can\s+i\s+have\s+my\b` }, short: `my — sənin əşyandır; başqasınınkını istəyəndə a və ya your: ${model}`,
      explain: ex(model, 'Öz əşyanı istəmirsən: a pen və ya your pen.', `${model} — düzdür; Can I have my pen? — burada olmur.`, example), kind: 'possessive' as const },
    { match: { pattern: String.raw`${lead}can\s+i\s+(?:a|an|the|your|my)\b` }, short: `have lazımdır: ${model}`,
      explain: ex(model, 'Can I-dən sonra have gəlir.', `${model} — düzdür; Can I a pen? — olmur.`, example), kind: 'missing' as const },
    { match: { pattern: String.raw`${lead}can\s+i\s+have\s+(?!a\b|an\b|the\b|your\b|my\b)\p{L}+` }, short: `Əşyadan əvvəl a lazımdır: ${model}`,
      explain: ex(model, 'Bir əşyanı istəyəndə a deyilir: a pen.', `${model} — düzdür; Can I have pen? — olmur.`, example), kind: 'article' as const },
  ];
};

/** Saying where you are (Dərs 7); `here` is where you are, so other places get the situation note. */
const placeMistakes = (model: string, other_: string, example: string): Variant[] => [
  { match: { pattern: other_ }, short: `Sən oradasan, harada olduğunu düz yaz: ${model}`,
    explain: ex(model, 'Sualda harada olduğunu soruşur — olduğun yeri yaz.', `${model} — düzdür.`, example), kind: 'situation' as const },
  { match: { pattern: String.raw`\bin\s+(?:the\s+)?(?:home|work)\b` }, short: `Evdə, işdə — at: ${model}`,
    explain: ex(model, 'Azərbaycancada “-də” şəkilçisi var; ingiliscə yeri at ilə deyirik: at home, at work.', `${model} — düzdür; I'm in home. — olmur.`, example), kind: 'preposition' as const },
  { match: { pattern: String.raw`\bat\s+the\s+(?:home|work)\b` }, short: `home və work-dan əvvəl the yoxdur: ${model}`,
    explain: ex(model, 'at home, at work — the olmadan deyilir.', `${model} — düzdür; I'm at the home. — olmur.`, example), kind: 'article' as const },
  { match: { pattern: String.raw`\bat\s+caf[eé]\b` }, short: 'Kafedən əvvəl the lazımdır: at the cafe.',
    explain: ex("I'm at the cafe.", 'at home, at work — sabit ifadədir, the olmur; kafedən əvvəl the gəlir: at the cafe.', "I'm at the cafe. — düzdür; I'm at cafe. — olmur.", "Where are you? — I'm at the cafe."), kind: 'article' as const },
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}i\s+(?:at|in)\b` }, short: `am lazımdır: ${model}`,
    explain: ex(model, '“Mən evdəyəm” — I + am: I’m at home.', `${model} — düzdür; I at home. — olmur.`, example), kind: 'be' as const },
];

/** “Is this your bag?” — not yours: No, it isn't + your own colour. */
const notMineMistakes = (thing: string, color: string, model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`^(?:oh[,!.]?\s*)?yes\b` }, short: `Şəkildəki ${thing} sənin deyil — rəngi başqadır.`,
    explain: ex(model, 'Rəng uyğun gəlmir — deməli, sənin deyil: No, it isn’t.', 'No, it isn’t. — mənim deyil; Yes, it is. — mənimdir.', example), kind: 'situation' as const },
  { match: { pattern: String.raw`\bmy\s+${thing}\s+${color}\b` }, short: `is lazımdır: My ${thing} is ${color}.`,
    explain: ex(model, 'Azərbaycancada “çantam qaradır” bir sözlə olur; ingiliscə is ayrıca gəlir.', `My ${thing} is ${color}. — düzdür; My ${thing} ${color}. — olmur.`, example), kind: 'be' as const },
  { match: { pattern: String.raw`\b(?:it's|is)\s+a\s+${color}\s*[.!]?$` }, short: `Rəngdən əvvəl a olmur: It’s ${color}.`,
    explain: ex(model, 'Rəng adı tək işlənir, a olmadan.', `It's ${color}. — düzdür; It's a ${color}. — olmur.`, example), kind: 'article' as const },
  { match: { pattern: String.raw`^no[,!.]?\s*(?:it\s+isn't|it\s+is\s+not|it's\s+not)\s*[.!]?$` }, short: `Səninkinin rəngini də yaz: My ${thing} is ${color}.`,
    explain: ex(model, 'Tapşırıq iki şey istəyir: sənin deyil və səninki hansı rəngdədir.', `${model} — iki hissə.`, example), kind: 'missing' as const },
];

/** The approved shelf scene (docs/BOLME_5_XERITESI.md §4; same coordinates as Dərs 5); `colors` paints the three items. */
type Shade = 'black' | 'white' | 'red';
const shelf = (options: [string, string, string], colors: [Shade, Shade, Shade]) => ({ scene: 'shelf' as const, spots: [
  { option: options[0], pin: [44, 58] as [number, number], ring: [100, 62, 34, 30] as [number, number, number, number], item: { kind: 'cup' as const, color: colors[0], at: [76, 40] as [number, number] } },
  { option: options[1], pin: [174, 58] as [number, number], ring: [230, 62, 34, 30] as [number, number, number, number], item: { kind: 'cup' as const, color: colors[1], at: [206, 40] as [number, number] } },
  { option: options[2], pin: [114, 152] as [number, number], ring: [177, 153, 44, 32] as [number, number, number, number], item: { kind: 'bag' as const, color: colors[2], at: [146, 121] as [number, number] } }] });

export const lesson8: DesignLesson = {
  id: 'a1_en_b5_d8', order: 88, unit: 5, number: 8, title: 'Bölmə söhbəti', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d8_c01', badge: 'Bölmə söhbəti', subtitle: 'Ertəsi gün dil kafesindəsən. {F} sənin çətirini gətirib, {G} də gəlib. Öyrəndiklərin bir yerdə.', start: 'Söhbətə başla',
      goals: [
        { icon: 'chat', text: 'Əşyanın kimin olduğunu, rəngini və harada olduğunu deyə bilirəm.' },
        { icon: 'wave', text: 'Nəzakətlə bir şey istəyə, harada olduğumu yaza bilirəm.' },
      ],
    },
    {
      type: 'teach', id: 'u5d8_c02', number: 2, title: 'Kafedə {F} ilə',
      lead: 'Bu gün bu cümlələr lazım olacaq. Hər cümləni dinlə:',
      phrases: [
        { en: 'Is this your umbrella?', az: 'Bu sənin çətirindir?' },
        { en: "It's red.", az: 'Qırmızıdır.' },
        { en: "Where's my cup?", az: 'Fincanım haradadır?' },
        { en: 'Can I have a pen, please?', az: 'Bir qələm olar?' },
        { en: "I'm at the cafe.", az: 'Kafedəyəm.' },
      ],
      notes: ['Bu cümlələrin hamısını əvvəlki dərslərdə öyrəndin. İndi özün danışırsan.'],
    },
    {
      type: 'choice', id: 'u5d8_c03', heard: { who: 'F' }, number: 3, title: 'Dinlə və anla', why: '“I have your umbrella.” — çətirin məndədir; “It\'s blue.” — mavidir.', hint: 'İki şeyə qulaq as: çətir haqqında nə deyir və hansı rəng.',
      prompt: '{F} kafeyə gəlir. {F} sənə deyir.\n{F} nə deyir?', audio: "Hi! I have your umbrella. It's blue!",
      options: ['Çətirin məndədir. Mavidir.', 'Çətirin haradadır? Mavidir.', 'Çətirin məndədir. Qaradır.'], answer: 'Çətirin məndədir. Mavidir.',
      variants: [
        pick('Çətirin haradadır? Mavidir.', 'Səsdə where yoxdur — I have your umbrella var.', ex('Çətirin məndədir. Mavidir.', 'I have your umbrella — çətirin məndədir.', "I have your umbrella. — məndədir; Where's your umbrella? — haradadır?", "Hi! I have your umbrella!"), 'hearing'),
        pick('Çətirin məndədir. Qaradır.', 'Səsdə black yox, blue var.', ex('Çətirin məndədir. Mavidir.', 'blue — mavi, black — qara.', "It's blue. — mavidir; It's black. — qaradır.", "I have your umbrella. It's blue!"), 'hearing'),
      ],
      review: {
        heard: { who: 'G' }, title: 'Dinlə və anla', why: '“Is this your bag?” — çanta sənindir?; “It\'s white.” — ağdır.', hint: 'İki şeyə qulaq as: nəyi soruşur və hansı rəng deyir.',
        prompt: '{G} kafedə stulun üstündə çanta tapıb. {G} sənə deyir.\n{G} nə deyir?', audio: "Is this your bag? It's white.",
        options: ['Bu çanta sənindir? Qaradır.', 'Bu çanta sənindir? Ağdır.', 'Çantan haradadır? Ağdır.'], answer: 'Bu çanta sənindir? Ağdır.',
        variants: [
          pick('Çantan haradadır? Ağdır.', 'Səsdə where yoxdur — Is this your…? var.', ex('Bu çanta sənindir? Ağdır.', 'Is this your bag? — kimin olduğunu soruşur.', "Is this your bag? — sənindir?; Where's your bag? — haradadır?", "Is this your bag? — No, it isn't."), 'hearing'),
          pick('Bu çanta sənindir? Qaradır.', 'Səsdə black yox, white var.', ex('Bu çanta sənindir? Ağdır.', 'white — ağ, black — qara.', "It's white. — ağdır; It's black. — qaradır.", "Is this your bag? It's white."), 'hearing'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d8_c04', speaker: 'F', number: 4, title: 'Səslə cavab', why: 'Çətirin sənindir — Yes, it is! Thanks!', hint: 'Sual Is this ilə başlayır — qısa cavabda da it is olur. Sonra təşəkkür et.',
      prompt: '{F} çətirin sənin olduğundan əmin olmaq istəyir. Mavi çətir sənindir.\n{F:dat} cavab ver və təşəkkür et.', audio: 'Is this your umbrella?', reply: 'Here you go!',
      rule: said(YES_IT_IS, 'Yes, it is! Thanks!', 'Yes, it is. Thank you!'),
      variants: [...yesMistakes('Çətir', "Is this your umbrella? — Yes, it is! Thanks!"), other('Yes, it is! Thanks!', ex('Yes, it is! Thanks!', 'Is this your…? sualına Yes, it is. ilə cavab verirsən.', 'Yes, it is! — bəli, mənimdir.', "Is this your umbrella? — Yes, it is! Thanks!"))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Açarın sənindir — Yes, it is! Thanks!', hint: 'Sual Is this ilə başlayır — qısa cavabda da it is olur. Sonra təşəkkür et.',
        prompt: '{B} kafedə masanın altında açar tapıb. Bu, sənin açarındır.\n{B:dat} cavab ver və təşəkkür et.', audio: 'Is this your key?', reply: 'Here you go!',
        rule: said(YES_IT_IS, 'Yes, it is! Thanks!', 'Yes, it is. Thank you!'),
        variants: [...yesMistakes('Açar', "Is this your key? — Yes, it is! Thanks!"), other('Yes, it is! Thanks!', ex('Yes, it is! Thanks!', 'Is this your…? sualına Yes, it is. ilə cavab verirsən.', 'Yes, it is! — bəli, mənimdir.', "Is this your key? — Yes, it is! Thanks!"))],
      },
    },
    {
      type: 'choice', id: 'u5d8_c05', speaker: 'G', number: 5, title: 'Səhnədə tap', why: 'My cup is red. — qırmızı fincan.', hint: 'Cümlədə iki şey var: əşya (fincan/çanta) və rəng.',
      prompt: '{G} kafedəki itmiş əşyalar rəfində fincanını axtarır. {G} deyir: “My cup is red.”\nOnun fincanı hansıdır? Rəfdə toxun.',
      options: ['ağ fincan', 'qırmızı fincan', 'qara çanta'], answer: 'qırmızı fincan',
      drawn: shelf(['ağ fincan', 'qırmızı fincan', 'qara çanta'], ['white', 'red', 'black']),
      variants: [
        pick('qara çanta', 'Cümlədə bag yox, cup var; rəng də black yox, red.', ex('qırmızı fincan', 'My cup — fincanım; red — qırmızı.', 'My cup is red. — qırmızı fincan; My bag is black. — qara çanta.', 'My cup is red.'), 'meaning'),
        pick('ağ fincan', 'Cümlədə white yox, red var.', ex('qırmızı fincan', 'red — qırmızı, white — ağ.', 'My cup is red. — qırmızı fincan.', 'My cup is red.'), 'meaning'),
      ],
      review: {
        speaker: 'B', title: 'Səhnədə tap', why: 'My cup is red. — qırmızı fincan.', hint: 'Cümlədə iki şey var: əşya (fincan/çanta) və rəng.',
        prompt: 'İdman zalında itmiş əşyalar rəfi var. {B} deyir: “My cup is red.”\nOnun fincanı hansıdır? Rəfdə toxun.',
        options: ['qara fincan', 'qırmızı fincan', 'ağ çanta'], answer: 'qırmızı fincan',
        drawn: shelf(['qara fincan', 'qırmızı fincan', 'ağ çanta'], ['black', 'red', 'white']),
        variants: [
          pick('ağ çanta', 'Cümlədə bag yox, cup var; rəng də white yox, red.', ex('qırmızı fincan', 'My cup — fincanım; red — qırmızı.', 'My cup is red. — qırmızı fincan; My bag is white. — ağ çanta.', 'My cup is red.'), 'meaning'),
          pick('qara fincan', 'Cümlədə black yox, red var.', ex('qırmızı fincan', 'red — qırmızı, black — qara.', 'My cup is red. — qırmızı fincan.', 'My cup is red.'), 'meaning'),
        ],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u5d8_c06', number: 6, title: 'Söhbət', why: '{F:gen} hər sualına uyğun cavab verdin.',
      prompt: 'Masada əşyalar var. {F} onlara baxıb səndən soruşur.\nHər suala uyğun cavabı seç.',
      rows: [{ en: "What's this?", az: "It's a charger.", from: 'F' }, { en: 'Is this your notebook?', az: "No, it isn't. It's {NE:B}'s.", from: 'F' }, { en: "Where's {NE:B}?", az: "He's at work.", from: 'F' }],
      extra: ['Here you go.'],
      variants: [other('Bir sualın cavabı yerində deyil.', ex("What's this? — It's a charger.; Is this your notebook? — No, it isn't. It's {NE:B}'s.; Where's {NE:B}? — He's at work.", 'Nədir? — əşyanın adı; sənindir? — Yes/No; haradadır? — yer.', "What's this? — It's a charger.", "Where's {NE:B}? — He's at work."))],
      review: {
        title: 'Söhbət', why: '{G:gen} hər sualına uyğun cavab verdin.',
        prompt: '{G} tələsir, kafedə əşyalarını axtarır, rəfdəki fincanı göstərib səndən soruşur.\nHər suala uyğun cavabı seç.',
        rows: [{ en: 'Where are my keys?', az: "They're in your bag.", from: 'G' }, { en: 'What color is it?', az: "It's red.", from: 'G' }, { en: 'Can I have a pen, please?', az: 'Sure. Here you go.', from: 'G' }],
        extra: ["I'm at work."],
        variants: [other('Bir sualın cavabı yerində deyil.', ex("Where are my keys? — They're in your bag.; What color is it? — It's red.; Can I have a pen, please? — Sure. Here you go.", 'Çox əşyanın yeri — They’re; rəng — It’s red; xahiş — Sure. Here you go.', "Where are my keys? — They're in your bag.", 'Can I have a pen, please? — Sure. Here you go.'))],
      },
    },
    {
      type: 'write', id: 'u5d8_c07', number: 7, title: 'Mesaj yaz', why: 'Kafedə olduğunu yazdın: I’m at the cafe.', hint: 'Kafedən əvvəl at və the gəlir.',
      prompt: 'Sən kafedəsən. {B} işdən sənə yazır.\nCavab ver: kafedəsən.', placeholder: 'Mesajını yaz',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! I'm at work. Where are you?" }], reply: 'OK!' },
      rule: said(AT_CAFE, "I'm at the cafe."),
      variants: [...placeMistakes("I'm at the cafe.", String.raw`\b(?:at|in)\s+(?:the\s+)?(?:home|work)\b`, "Where are you? — I'm at the cafe."),
        other("I'm at the cafe.", ex("I'm at the cafe.", 'Harada olduğunu I’m at + yer ilə yazırsan.', "I'm at the cafe. — kafedəyəm.", "Where are you? — I'm at the cafe."))],
      review: {
        title: 'Mesaj yaz', why: 'İşdə olduğunu yazdın: I’m at work.', hint: '“İşdə” — at work, the olmadan.',
        prompt: 'Səhərdir, sən işdəsən. {G} kafedən sənə yazır.\nCavab ver: işdəsən.', placeholder: 'Mesajını yaz',
        chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: "Hi! I'm at the cafe. Where are you?" }], reply: 'OK!' },
        rule: said(AT_WORK, "I'm at work."),
        variants: [...placeMistakes("I'm at work.", String.raw`\b(?:at|in)\s+(?:the\s+)?(?:home|caf[eé])\b`, "Where are you? — I'm at work."),
          other("I'm at work.", ex("I'm at work.", 'İşdə olduğunu I’m at work. ilə yazırsan.', "I'm at work. — işdəyəm.", "Where are you? — I'm at work."))],
      },
    },
    {
      type: 'voice', id: 'u5d8_c08', speaker: 'F', number: 8, title: 'Nəzakətlə istə', why: 'Nəzakətlə istədin: Can I have a pen, please?', hint: 'Xahiş Can I have ilə başlayır; sonda please.',
      prompt: 'Dərs başlayır, sənin qələmin yoxdur. {F:gen} iki qələmi var.\n{F:abl} nəzakətlə bir qələm istə.', audio: 'Hi!', reply: 'Sure. Here you go.',
      rule: said(canIHave('pen'), 'Can I have a pen, please?'),
      variants: [...askMistakes('Can I have a pen, please?', 'Can I have a pen, please? — Sure. Here you go.'), other('Can I have a pen, please?', ex('Can I have a pen, please?', 'Nəzakətli xahiş Can I have…? ilə olur.', 'Can I have a pen, please? — bir qələm olar?', 'Can I have a pen, please? — Sure. Here you go.'))],
      review: {
        speaker: 'F',
        title: 'Nəzakətlə istə', why: 'Nəzakətlə istədin: Can I have a charger, please?', hint: 'Xahiş Can I have ilə başlayır; sonda please.',
        prompt: 'Telefonunun enerjisi bitir. {F:gen} şarj cihazı var.\n{F:abl} nəzakətlə şarj cihazı istə.', audio: 'Hi!', reply: 'Sure. Here you go.',
        rule: said(canIHave('charger'), 'Can I have a charger, please?', 'Can I have your charger, please?'),
        variants: [...askMistakes('Can I have a charger, please?', 'Can I have a charger, please? — Sure. Here you go.'), other('Can I have a charger, please?', ex('Can I have a charger, please?', 'Nəzakətli xahiş Can I have…? ilə olur.', 'Can I have a charger, please? — şarj cihazı olar?', 'Can I have a charger, please? — Sure. Here you go.'))],
      },
    },
    {
      type: 'choice', id: 'u5d8_c09', number: 9, title: 'Söhbəti tamamla', why: '{B:gen} şarj cihazı yoxdur: Sorry, I don\'t have a charger.', hint: '{B:gen} şarj cihazı var, yoxsa yox?',
      prompt: 'Başqa gün {G} {B:abl} şarj cihazı istəyir. {B:gen} şarj cihazı yoxdur.\nHansı cavab uyğundur?',
      dialog: [{ from: 'G', text: 'Can I have a charger, please?' }],
      gap: { speaker: 'B', before: '', after: '' },
      options: ['Sure. Here you go.', "Sorry, I don't have a charger.", "No, it isn't."], answer: "Sorry, I don't have a charger.",
      variants: [
        pick('Sure. Here you go.', '{B:gen} şarj cihazı yoxdur — verə bilməz.', ex("Sorry, I don't have a charger.", 'Əşya yoxdursa: Sorry, I don’t have…', "Sorry, I don't have a charger. — yoxdur; Sure. Here you go. — var, verirsən.", "Can I have a charger, please? — Sorry, I don't have a charger."), 'situation'),
        pick("No, it isn't.", 'No, it isn’t. — Is this…? sualının cavabıdır.', ex("Sorry, I don't have a charger.", 'Xahişə “yoxdur” deyəndə: Sorry, I don’t have…', "Can I have…? — Sorry, I don't have…; Is this…? — No, it isn't.", "Can I have a charger, please? — Sorry, I don't have a charger."), 'reply'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{G:gen} qələmi var, verir: Sure. Here you go.', hint: '{G:gen} qələmi var, yoxsa yox?',
        prompt: 'Ofisdə {B} {G:abl} qələm istəyir. {G:gen} iki qələmi var.\nHansı cavab uyğundur?',
        dialog: [{ from: 'B', text: 'Can I have a pen, please?' }],
        gap: { speaker: 'G', before: '', after: '' },
        options: ["Sorry, I don't have a pen.", 'Yes, it is.', 'Sure. Here you go.'], answer: 'Sure. Here you go.',
        variants: [
          pick("Sorry, I don't have a pen.", '{G:gen} iki qələmi var — verə bilər.', ex('Sure. Here you go.', 'Əşya varsa: Sure. Here you go.', "Sure. Here you go. — verirsən; Sorry, I don't have… — yoxdur.", 'Can I have a pen, please? — Sure. Here you go.'), 'situation'),
          pick('Yes, it is.', 'Yes, it is. — Is this…? sualının cavabıdır.', ex('Sure. Here you go.', 'Xahişə Sure. ilə razılaşıb Here you go. deyə verirlər.', 'Can I have…? — Sure. Here you go.; Is this…? — Yes, it is.', 'Can I have a pen, please? — Sure. Here you go.'), 'reply'),
        ],
      },
    },
    {
      type: 'write', id: 'u5d8_c10', number: 10, title: 'Mesaj yaz', why: 'Çanta sənin deyil, səninki qaradır: No, it isn’t. My bag is black.', hint: 'Əvvəl “sənin deyil” — No, it isn’t. Sonra səninkinin rəngi.',
      prompt: '{B} işdən ağ çantanın şəklini göndərir. Sənin çantan qaradır.\nCavab yaz: bu sənin deyil, səninki qaradır.', placeholder: 'Mesajını yaz',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Is this your bag?' }], reply: 'Oh, OK!' },
      rule: said(notMine('bag', 'black'), "No, it isn't. My bag is black.", "No, it isn't. It's black."),
      variants: [...notMineMistakes('bag', 'black', "No, it isn't. My bag is black.", "Is this your bag? — No, it isn't. My bag is black."), other("No, it isn't. My bag is black.", ex("No, it isn't. My bag is black.", 'Əvvəl No, it isn’t., sonra səninkinin rəngi.', "No, it isn't. — mənim deyil; My bag is black. — çantam qaradır.", "Is this your bag? — No, it isn't. My bag is black."))],
      review: {
        title: 'Mesaj yaz', why: 'Gödəkcə sənin deyil, səninki qəhvəyidir: No, it isn’t. My jacket is brown.', hint: 'Əvvəl “sənin deyil” — No, it isn’t. Sonra səninkinin rəngi.',
        prompt: '{G} ofisdən göy gödəkcənin şəklini göndərir. Sənin gödəkcən qəhvəyidir.\nCavab yaz: bu sənin deyil, səninki qəhvəyidir.', placeholder: 'Mesajını yaz',
        chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Is this your jacket?' }], reply: 'Oh, OK!' },
        rule: said(notMine('jacket', 'brown'), "No, it isn't. My jacket is brown.", "No, it isn't. It's brown."),
        variants: [...notMineMistakes('jacket', 'brown', "No, it isn't. My jacket is brown.", "Is this your jacket? — No, it isn't. My jacket is brown."), other("No, it isn't. My jacket is brown.", ex("No, it isn't. My jacket is brown.", 'Əvvəl No, it isn’t., sonra səninkinin rəngi.', "No, it isn't. — mənim deyil; My jacket is brown. — gödəkcəm qəhvəyidir.", "Is this your jacket? — No, it isn't. My jacket is brown."))],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u5d8_c11', number: 11, title: 'Söhbəti sırala', why: 'Sual, cavab və tapanda deyilən söz düz sıradadır.', hint: 'Əvvəl sual, sonra yeri, sonda tapır.',
      prompt: '{G} açarlarını axtarır, sən görürsən.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Where are my keys?', from: 'G' }, { en: '2', az: "They're in your bag.", from: 'me' }, { en: '3', az: 'Oh, here they are! Thanks!', from: 'G' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Where are my keys? → They're in your bag. → Oh, here they are! Thanks!", 'Əvvəl soruşur, sonra yerini deyirsən, sonda tapır.', "Where are my keys? — sual; Here they are! — tapanda.", 'Where are my keys?'))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, cavab və tapanda deyilən söz düz sıradadır.', hint: 'Əvvəl sual, sonra yeri, sonda tapır.',
        prompt: '{B} telefonunu axtarır, sən görürsən.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: "Where's my phone?", from: 'B' }, { en: '2', az: "It's under the chair.", from: 'me' }, { en: '3', az: 'Oh, here it is! Thanks!', from: 'B' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Where's my phone? → It's under the chair. → Oh, here it is! Thanks!", 'Əvvəl soruşur, sonra yerini deyirsən, sonda tapır.', "Where's my phone? — sual; Here it is! — tapanda.", "Where's my phone?"))],
      },
    },
    {
      type: 'choice', id: 'u5d8_c12', number: 12, title: 'Söhbəti tamamla', why: 'İngiliscə glasses cəm sayılır: They’re on the table.', hint: 'İngiliscə glasses tək sayılır, yoxsa cəm? It’s, yoxsa They’re?',
      prompt: '{F} eynəyini axtarır, {G:abl} soruşur. Eynək masanın üstündədir.\nHansı cavab uyğundur?',
      dialog: [{ from: 'F', text: 'Where are my glasses?' }],
      gap: { speaker: 'G', before: '', after: '' },
      options: ["It's on the table.", "They on the table.", "They're on the table."], answer: "They're on the table.",
      variants: [
        pick("It's on the table.", 'İngiliscə glasses cəm sayılır — They’re.', ex("They're on the table.", 'Bir əşya — It’s, çox (və ya glasses) — They’re.', "They're on the table. — düzdür; It's on the table. — bir əşya üçün.", "Where are my glasses? — They're on the table."), 'pronoun'),
        pick('They on the table.', 'are lazımdır: They’re = They are.', ex("They're on the table.", 'They-dən sonra are gəlir: They’re.', "They're on the table. — düzdür; They on the table. — olmur.", "Where are my glasses? — They're on the table."), 'be'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'Ayaqqabılar çoxdur: They’re under the bed.', hint: 'shoes bir əşyadır, yoxsa çox? It’s, yoxsa They’re?',
        prompt: '{B} {G:gen} evində ayaqqabılarını axtarır, {G:abl} soruşur. Ayaqqabılar çarpayının altındadır.\nHansı cavab uyğundur?',
        dialog: [{ from: 'B', text: 'Where are my shoes?' }],
        gap: { speaker: 'G', before: '', after: '' },
        options: ["They're under the bed.", "It's under the bed.", 'They is under the bed.'], answer: "They're under the bed.",
        variants: [
          pick("It's under the bed.", 'shoes çoxdur — They’re.', ex("They're under the bed.", 'Bir əşya — It’s, çox — They’re.', "They're under the bed. — düzdür; It's under the bed. — bir əşya üçün.", "Where are my shoes? — They're under the bed."), 'pronoun'),
          pick('They is under the bed.', 'They ilə are işlənir: They’re.', ex("They're under the bed.", 'They-dən sonra are gəlir: They’re = They are.', "They're under the bed. — düzdür; They is… — olmur.", "Where are my shoes? — They're under the bed."), 'be'),
        ],
      },
    },
    {
      type: 'two', id: 'u5d8_c13', number: 13, title: 'İki mesaj yaz', why: 'Harada olduğunu yazdın və qələmin səndə olduğunu dedin.', hint: 'Birinci mesajda yerini de — at ilə. İkincidə: I have your…',
      prompt: 'Axşamdır, sən evdəsən. {F:gen} qələmi səhvən sənin çantanda qalıb.\nİki mesaj yaz:\n1. Harada olduğunu de: evdəsən.\n2. {F:gen} qələminin səndə olduğunu de.',
      thread: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! Where are you?' }], pills: ['Bu gün · 20:05', '20:06'], replies: ['OK!', 'Oh, thanks!'] },
      fields: [
        { id: 'u5d8_c13a', label: 'Birinci mesaj', placeholder: 'Harada olduğunu de', rule: said(AT_HOME, "I'm at home."), purpose: 'harada olduğunu demək', empty: 'Birinci mesajı da yaz.' },
        { id: 'u5d8_c13b', label: 'İkinci mesaj', placeholder: 'Qələm səndədir', rule: said(HAVE_YOUR('pen'), 'I have your pen!'), purpose: 'qələmin səndə olduğunu demək', empty: 'İkinci mesajı da yaz.' },
      ],
      variants: [
        ...placeMistakes("I'm at home.", String.raw`\b(?:at|in)\s+(?:the\s+)?(?:work|caf[eé])\b`, "Where are you? — I'm at home.").map(v => forField('u5d8_c13a', v)),
        forField('u5d8_c13a', other("I'm at home.", ex("I'm at home.", 'Evdə olduğunu I’m at home. ilə yazırsan.', "I'm at home. — evdəyəm.", "Where are you? — I'm at home."))),
        forField('u5d8_c13b', { match: { pattern: String.raw`\bhave\s+you\s+pen\b` }, short: '“Sənin” — your: I have your pen!', explain: ex('I have your pen!', 'you — “sən”, your — “sənin”.', 'I have your pen! — düzdür; I have you pen. — olmur.', 'I have your pen!'), kind: 'possessive' }),
        forField('u5d8_c13b', { match: { pattern: String.raw`\bhave\s+my\s+pen\b` }, short: 'Qələm onundur — your: I have your pen!', explain: ex('I have your pen!', 'Qələm onundur, səndə qalıb: your.', 'I have your pen! — onun qələmi; I have my pen. — öz qələmin.', 'I have your pen!'), kind: 'possessive' }),
        forField('u5d8_c13b', other('I have your pen!', ex('I have your pen!', 'Əşya səndədirsə: I have your + əşya.', 'I have your pen! — qələmin məndədir.', 'I have your pen!'))),
      ],
      review: {
        title: 'İki mesaj yaz', why: 'Harada olduğunu yazdın və açarın səndə olduğunu dedin.', hint: 'Birinci mesajda yerini de — at ilə. İkincidə: I have your…',
        prompt: 'Səhərdir, sən işdəsən. {G:gen} açarı səhvən sənin çantanda qalıb.\nİki mesaj yaz:\n1. Harada olduğunu de: işdəsən.\n2. {G:gen} açarının səndə olduğunu de.',
        thread: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: "Where's my key? Where are you?" }], pills: ['Bu gün · 09:15', '09:16'], replies: ['OK!', 'Oh, thanks!'] },
        fields: [
          { id: 'u5d8_c13a', label: 'Birinci mesaj', placeholder: 'Harada olduğunu de', rule: said(AT_WORK, "I'm at work."), purpose: 'harada olduğunu demək', empty: 'Birinci mesajı da yaz.' },
          { id: 'u5d8_c13b', label: 'İkinci mesaj', placeholder: 'Açar səndədir', rule: said(HAVE_YOUR('key'), 'I have your key!'), purpose: 'açarın səndə olduğunu demək', empty: 'İkinci mesajı da yaz.' },
        ],
        variants: [
          ...placeMistakes("I'm at work.", String.raw`\b(?:at|in)\s+(?:the\s+)?(?:home|caf[eé])\b`, "Where are you? — I'm at work.").map(v => forField('u5d8_c13a', v)),
          forField('u5d8_c13a', other("I'm at work.", ex("I'm at work.", 'İşdə olduğunu I’m at work. ilə yazırsan.', "I'm at work. — işdəyəm.", "Where are you? — I'm at work."))),
          forField('u5d8_c13b', { match: { pattern: String.raw`\bhave\s+you\s+key\b` }, short: '“Sənin” — your: I have your key!', explain: ex('I have your key!', 'you — “sən”, your — “sənin”.', 'I have your key! — düzdür; I have you key. — olmur.', 'I have your key!'), kind: 'possessive' }),
          forField('u5d8_c13b', { match: { pattern: String.raw`\bhave\s+my\s+key\b` }, short: 'Açar onundur — your: I have your key!', explain: ex('I have your key!', 'Açar onundur, səndə qalıb: your.', 'I have your key! — onun açarı; I have my key. — öz açarın.', 'I have your key!'), kind: 'possessive' }),
          forField('u5d8_c13b', other('I have your key!', ex('I have your key!', 'Əşya səndədirsə: I have your + əşya.', 'I have your key! — açarın məndədir.', 'I have your key!'))),
        ],
      },
    },
  ],
  result: {
    done: ['Dərs 8 tamamlandı', 'Kafedə {F} ilə danışdın: əşyanın kimin olduğunu, rəngini, yerini dedin, xahiş etdin və mesaj yazdın.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Əşya, rəng və yer haqqında deyiləni anlamaq, söhbəti tamamlamaq və sıralamaq', tasks: ['u5d8_c03', 'u5d8_c05', 'u5d8_c06', 'u5d8_c09', 'u5d8_c11', 'u5d8_c12'] },
      { group: 'Yazı', text: 'Mesajla harada olduğunu, əşyanın sənin olub-olmadığını və səndə olduğunu yazmaq', tasks: ['u5d8_c07', 'u5d8_c10', 'u5d8_c13a', 'u5d8_c13b'] },
      { group: 'Danışıq', text: '“Bəli, mənimdir” demək və nəzakətlə bir şey istəmək', tasks: ['u5d8_c04', 'u5d8_c08'] },
    ],
    closing: 'Bölmə 5 bitdi! İndi bölmə imtahanını verə bilərsən.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [],
};

export const explains: { after: string; card: ExplainCard }[] = [];
export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {};
