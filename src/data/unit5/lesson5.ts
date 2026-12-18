// Bölmə 5 · Dərs 5 — Hansı rəngdədir? (It's black. · What color is it?)
// docs/BOLME_5_XERITESI.md. “Tələsik gün”: həmin gün günortadan sonra dil kafesində, itmiş əşyalar rəfinin yanında. {G} çətirini
// yenə itirib (Dərs 3-də onu qapıda ona vermişdin), {F} kömək edir, sən də oradasan; {B} yalnız mesajla yazır.
// Götürür → Əlavə edir: Dərs 1–4-ün əşyaları, Is this your…?, Where's my…? → təsvir: rəng; “My bag is white.”,
// “Is it red? — No, it's blue.” Rəfdə İloranın çətiri yoxdur: “My umbrella is red.” (Dərs 7-yə körpü).
// Kart: 5a — It's black. · What color is it? (sıra: kartın nümunəsi sonrakı kartın ifadəsini işlətmir)
// Vurğu: 5a — white · red · 5b — blue · green · brown. İzah (5b): rəng adı tək işlənir; a black bag; color / colour.
// Səhnə: rəfdə (koddakı rəf yalnız çanta/fincan və qara/ağ/qırmızı çəkir — ona görə yalnız 5a-da).
// Tipik səhvlər: “What color it is?”, “It's black color”, “My bag black”, “It's a black”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, onlyWhen, other, pick, spokenSafe } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';

const SECTION = 'Əşyalar və rənglər';
/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;
const COLORS = 'black|white|red|blue|green|brown';

/** Saying a colour: “It's black.”, “Black.”, “My bag is black.”, “No, it's blue.”, “Oh, it's red, Ilora.” */
const colorIs = (colors: string, thing: string) =>
  String.raw`^(?:(?:oh|look|${NAMES})[,!.]?\s*){0,2}(?:(?:it's|it\s+is|(?:my|your|the)\s+${thing}\s+is)\s+)?(?:${colors})(?:[,\s]+${NAMES})?\s*[.!]?$`;
/** Asking the colour: “What color is it?”, “What colour is your umbrella?”, “Ilora, what color is it?” */
const whatColor = (thing: string) =>
  String.raw`^(?:(?:excuse\s+me|oh|${NAMES})[,!.]?\s*){0,2}what\s+colou?r\s+is\s+(?:it|this|that|your\s+${thing})(?:[,\s]+${NAMES})?\s*\??$`;

/** `model` is the right answer (its colour is taken from it); `wrongColor` adds “that is another colour” (off where any
 *  colour is right, e.g. the learner's own bag). Every pattern allows a short opening (“No,”, “Oh,”). */
/** Own colour (sərbəst seçim, 16 Dec 2026): each mistake shows the colour the learner chose (only the taught three). */
const ownColor = (example: string): Variant[] => [
  ...['black', 'white', 'red'].flatMap(c => onlyWhen(String.raw`\b${c}\b`, spokenSafe(colorMistakes(`It's ${c}.`, example, false)).filter(x => x.kind !== 'situation'))),
  ...colorMistakes("It's black.", example, false).filter(x => x.kind === 'situation')
    .map(x => ({ ...x, short: 'Düzdür, indi əsl rəngi de: It’s + rəng.', explain: { ...x.explain, answers: "It's black. / It's white. / It's red." } })),
  // Later colours (accepted, not yet taught here): the same mistakes with a neutral model.
  ...onlyWhen(String.raw`\b(?:blue|green|brown)\b`, spokenSafe(colorMistakes("It's black.", example, false)).filter(x => x.kind !== 'situation'))
    .map(x => ({ ...x, short: (x.short ?? '').replace("It's black.", 'It’s + rəng.').replace(/sonra black\.$/, 'sonra rəng.'), explain: { ...x.explain, answers: "It's black. / It's white. / It's red." } })),
];
const colorMistakes = (model: string, example: string, wrongColor = true): Variant[] => {
  const right = (model.match(new RegExp(`\\b(${COLORS})\\b`)) ?? [])[1] ?? 'black';
  const others = COLORS.split('|').filter(c => c !== right).join('|');
  const lead = String.raw`^(?:\p{L}+[,!.]?\s+){0,2}`;
  return [
    { match: { pattern: String.raw`\b(?:${COLORS})\s+colou?r\b` }, short: `color sözü lazım deyil: ${model}`,
      explain: ex(model, 'Azərbaycancada “qara rəngdədir” deyə bilərik; ingiliscə rəngin adı tək işlənir.', `It's ${right}. — düzdür; It's ${right} color. — olmur.`, example), kind: 'literal' as const },
    { match: { pattern: String.raw`\ban?\s+(?:${COLORS})\s*[.!]?$` }, short: `Tək rəngdən əvvəl a gəlmir: ${model}`,
      explain: ex(model, 'a əşyadan əvvəl gəlir (a bag); tək rəngdən əvvəl a yoxdur.', `It's ${right}. — düzdür; It's a ${right}. — olmur.`, example), kind: 'article' as const },
    { match: { pattern: String.raw`${lead}(?:my|your|the)\s+\p{L}+\s+(?:${COLORS})\b` }, short: `is lazımdır: əşyadan sonra is, sonra ${right}.`,
      explain: ex(model, 'Azərbaycancada “çantam qaradır” bir sözlə deyilir; ingiliscə is ayrıca gəlir.', `My bag is ${right}. — düzdür; My bag ${right}. — olmur.`, example), kind: 'be' as const },
    { match: { pattern: String.raw`${lead}it\s+(?:${COLORS})\b` }, short: `is lazımdır: ${model}`,
      explain: ex(model, 'It’s = It is; is atılmır.', `It's ${right}. — düzdür; It ${right}. — olmur.`, example), kind: 'be' as const },
    // “No, it isn't black.” is true but says only what it is not (the lookbehind keeps it out of “another colour”).
    { match: { pattern: String.raw`\b(?:not|isn't)\s+(?:${COLORS})\s*[.!]?$` }, short: `Düzdür, indi əsl rəngi de: ${model}`,
      explain: ex(model, 'Hansı rəng olmadığını dedin; əsl rəngi də de.', `${model}`, example), kind: 'situation' as const },
    ...(wrongColor ? [{ match: { pattern: String.raw`(?<!\b(?:not|isn't)\s+)\b(?:${others})\s*[.!]?$` }, short: `Rəng başqadır: ${model}`,
      explain: ex(model, `Vəziyyətə bax: düz rəng ${right}.`, `${model}`, example), kind: 'situation' as const }] : []),
  ];
};
const whatColorMistakes = (thing: string): Variant[] => [
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}what\s+colou?r\s+(?:it|this|that|your\s+\p{L}+)\s+is\b` }, short: 'Sualda is əvvəl gəlir: What color is it?',
    explain: ex('What color is it?', 'Sualda is rəngdən sonra, it-dən əvvəl gəlir.', 'What color is it? — sual; It is black. — cavab.', `What color is your ${thing}?`), kind: 'question' as const },
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}what(?:'s|\s+is)\s+(?:this|that|it)\b` }, short: 'Bu, əşyanın nə olduğunu soruşur.',
    explain: ex('What color is it?', 'Rəngi What color is it? ilə soruşursan; What’s this? — nədir?', "What color is it? — rəng; What's this? — əşya.", `What color is your ${thing}?`), kind: 'question' as const },
];

/** The approved shelf scene (docs/BOLME_5_XERITESI.md §4); `colors` paints the three items. */
const shelf = (options: [string, string, string], colors: ['black' | 'white' | 'red', 'black' | 'white' | 'red', 'black' | 'white' | 'red']) => ({ scene: 'shelf' as const, spots: [
  { option: options[0], pin: [44, 58] as [number, number], ring: [100, 62, 34, 30] as [number, number, number, number], item: { kind: 'cup' as const, color: colors[0], at: [76, 40] as [number, number] } },
  { option: options[1], pin: [174, 58] as [number, number], ring: [230, 62, 34, 30] as [number, number, number, number], item: { kind: 'cup' as const, color: colors[1], at: [206, 40] as [number, number] } },
  { option: options[2], pin: [114, 152] as [number, number], ring: [177, 153, 44, 32] as [number, number, number, number], item: { kind: 'bag' as const, color: colors[2], at: [146, 121] as [number, number] } }] });

export const lesson5: DesignLesson = {
  id: 'a1_en_b5_d5', order: 84, unit: 5, number: 5, part: 1, title: 'Hansı rəngdədir?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d5_c01', badge: SECTION, subtitle: 'Günortadan sonra dil kafesindəsiniz, {F} də qayıdıb. {G} çətirini yenə itirib. Kafedə itmiş əşyalar rəfi var — {F} və sən ona kömək edirsiniz.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Əşyanın rəngini deyə bilirəm.' },
        { icon: 'wave', text: 'Əşyanın hansı rəngdə olduğunu soruşa bilirəm.' },
        { icon: 'bye', text: 'Qara, ağ, qırmızı rəngləri tanıyıram.' },
      ],
    },
    {
      type: 'word', id: 'u5d5_c02', number: 2, scenes: ['mascot/point'],
      word: "It's black.", pronunciation: '/ɪts blæk/', reading: 'its blek', az: 'Qaradır.',
      structure: ["It's + rəng."],
      notes: ['Rəngin adı tək işlənir: It’s black. “rəngdədir” sözü ayrıca deyilmir.'],
      example: "It's a bag. It's black.", exampleAz: 'Bu, çantadır. Qaradır.',
    },
    {
      type: 'choice', id: 'u5d5_c03', heard: { who: 'F' }, number: 3, title: 'Dinlə və anla', why: 'It’s a bag. It’s black. — qara çanta.', hint: 'İki şeyə qulaq as: əşyanın adı və rəngi.',
      prompt: '{F} rəfdən bir əşya götürüb {G:dat} göstərir.\nO nəyi göstərir?', audio: "It's a bag. It's black.",
      options: ['qara çanta', 'qara fincan', 'ağ çanta'], answer: 'qara çanta',
      variants: [
        pick('qara fincan', 'Səsdə cup yox, bag var.', ex('qara çanta', 'Səsdə bag — çanta, black — qara.', "It's a bag. — çanta; It's a cup. — fincan.", "It's a bag. It's black."), 'hearing'),
        pick('ağ çanta', 'Əşya düzdür, amma rəng black — qaradır.', ex('qara çanta', 'İkinci cümlə əşyanın rəngini deyir: It’s black — qaradır.', "It's a bag. — əşya; It's black. — rəng.", "It's a bag. It's black."), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'It’s a cup. It’s black. — qara fincan.', hint: 'İki şeyə qulaq as: əşyanın adı və rəngi.',
        prompt: 'Ofisdə {B} masadan bir əşya götürüb sənə göstərir.\nO nəyi göstərir?', audio: "It's a cup. It's black.",
        options: ['qara çanta', 'ağ fincan', 'qara fincan'], answer: 'qara fincan',
        variants: [
          pick('qara çanta', 'Səsdə bag yox, cup var.', ex('qara fincan', 'Səsdə cup — fincan, black — qara.', "It's a cup. — fincan; It's a bag. — çanta.", "It's a cup. It's black."), 'hearing'),
          pick('ağ fincan', 'Əşya düzdür, amma rəng black — qaradır.', ex('qara fincan', 'İkinci cümlə əşyanın rəngini deyir: It’s black — qaradır.', "It's a cup. — əşya; It's black. — rəng.", "It's a cup. It's black."), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d5_c04', number: 4, scenes: ['mascot/ask'],
      word: 'What color is it?', pronunciation: '/wʌt ˈkʌlər ɪz ɪt/', reading: 'uat kalır iz it?', az: 'Hansı rəngdədir?',
      structure: ['What color is it?', 'What color is your + əşya?'],
      notes: ['color “KA-lər” kimi deyilir, “kolor” yox. Sualda is it-dən əvvəl gəlir.'],
      example: "What color is it? — It's black.", exampleAz: 'Hansı rəngdədir? — Qaradır.',
    },
    {
      type: 'choice', id: 'u5d5_c05', number: 5, title: 'Söhbəti tamamla', why: 'Rəngin adı tək işlənir: It’s black.', hint: 'Tək rəngdən əvvəl a, sonra color lazımdırmı?',
      prompt: '{G} rəfdə {F:gen} fincanını axtarır və {F:abl} soruşur. Fincan qaradır.\nHansı söz çatmır?',
      dialog: [{ from: 'G', text: 'What color is it?' }],
      gap: { speaker: 'F', before: "It's", after: '.' },
      options: ['black', 'a black', 'black color'], answer: 'black',
      variants: [
        pick('a black', 'Tək rəngdən əvvəl a gəlmir.', ex('black', 'a əşyadan əvvəl gəlir (a cup); tək rəngdən əvvəl a yoxdur.', "It's black. — düzdür; It's a black. — olmur.", "What color is it? — It's black."), 'article'),
        pick('black color', 'color sözü lazım deyil.', ex('black', 'İngiliscə rəngin adı tək işlənir.', "It's black. — düzdür; It's black color. — olmur.", "What color is it? — It's black."), 'literal'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'Rəngin adı tək işlənir: It’s red.', hint: 'Tək rəngdən əvvəl a, sonra color lazımdırmı?',
        prompt: 'Ofisdə {B} {G:gen} çantasını axtarmağa kömək edir və {G:abl} soruşur. Çanta qırmızıdır.\nHansı söz çatmır?',
        dialog: [{ from: 'B', text: 'What color is it?' }],
        gap: { speaker: 'G', before: "It's", after: '.' },
        options: ['red color', 'red', 'a red'], answer: 'red',
        variants: [
          pick('a red', 'Tək rəngdən əvvəl a gəlmir.', ex('red', 'a əşyadan əvvəl gəlir (a bag); tək rəngdən əvvəl a yoxdur.', "It's red. — düzdür; It's a red. — olmur.", "What color is it? — It's red."), 'article'),
          pick('red color', 'color sözü lazım deyil.', ex('red', 'İngiliscə rəngin adı tək işlənir.', "It's red. — düzdür; It's red color. — olmur.", "What color is it? — It's red."), 'literal'),
        ],
      },
    },
    {
      type: 'choice', id: 'u5d5_c06', speaker: 'F', number: 6, title: 'Səhnədə tap', why: 'My bag is white. — ağ çanta.', hint: '{F:gen} cümləsində iki şey var: əşya (çanta/fincan) və rəng.',
      prompt: '{F} də dünən çantasını burada unudub. {F} deyir: “My bag is white.”\nOnun çantası hansıdır? Rəfdə toxun.',
      options: ['qara fincan', 'ağ fincan', 'ağ çanta'], answer: 'ağ çanta',
      drawn: shelf(['qara fincan', 'ağ fincan', 'ağ çanta'], ['black', 'white', 'white']),
      variants: [
        pick('ağ fincan', 'Rəng düzdür, amma cümlədə cup yox, bag var.', ex('ağ çanta', 'My bag — çantam; white — ağ.', 'My bag is white. — ağ çanta; My cup is white. — ağ fincan.', 'My bag is white.'), 'meaning'),
        pick('qara fincan', 'Cümlədə bag və white var.', ex('ağ çanta', 'My bag — çantam; white — ağ; black — qara.', 'My bag is white. — ağ çanta.', 'My bag is white.'), 'meaning'),
      ],
      review: {
        speaker: 'B', title: 'Səhnədə tap', why: 'My bag is black. — qara çanta.', hint: 'Cümlədə iki şey var: əşya (çanta/fincan) və rəng.',
        prompt: 'Ofisdəki rəfdə {B} çantasını axtarır. {B} deyir: “My bag is black.”\nOnun çantası hansıdır? Rəfdə toxun.',
        options: ['ağ fincan', 'qara fincan', 'qara çanta'], answer: 'qara çanta',
        drawn: shelf(['ağ fincan', 'qara fincan', 'qara çanta'], ['white', 'black', 'black']),
        variants: [
          pick('qara fincan', 'Rəng düzdür, amma cümlədə cup yox, bag var.', ex('qara çanta', 'My bag — çantam; black — qara.', 'My bag is black. — qara çanta; My cup is black. — qara fincan.', 'My bag is black.'), 'meaning'),
          pick('ağ fincan', 'Cümlədə bag və black var.', ex('qara çanta', 'My bag — çantam; black — qara.', 'My bag is black. — qara çanta.', 'My bag is black.'), 'meaning'),
        ],
      },
    },
    {
      type: 'choice', id: 'u5d5_c07', speaker: 'F', number: 7, title: 'Cavabı seç', why: 'Çətir onun deyil, onunku qırmızıdır: No, it isn’t. My umbrella is red.', hint: 'Rəfdəki çətir qaradır, {G:gen} çətiri isə qırmızı. Cavab “hə”, yoxsa “yox”? Hansı rəng?',
      prompt: '{F} rəfdəki qara çətiri göstərib {G:abl} soruşur: “Is this your umbrella?”\n{G:gen} çətiri qırmızıdır. {G} nə deyir?',
      options: ["No, it isn't. My umbrella is red.", "Yes, it is. My umbrella is red.", "No, it isn't. My umbrella is black."], answer: "No, it isn't. My umbrella is red.",
      variants: [
        pick("Yes, it is. My umbrella is red.", 'Rəfdəki çətir qaradır — onunku deyil.', ex("No, it isn't. My umbrella is red.", 'Çətir onun deyil: No, it isn’t.; sonra öz çətirinin rəngini deyir.', "No, it isn't. — mənim deyil; My umbrella is red. — mənimki qırmızıdır.", "Is this your umbrella? — No, it isn't. My umbrella is red."), 'situation'),
        pick("No, it isn't. My umbrella is black.", 'Onun çətiri qara deyil.', ex("No, it isn't. My umbrella is red.", 'Rəfdəki qaradır, onunku isə red — qırmızı.', 'My umbrella is red. — qırmızı; black — qara.', "Is this your umbrella? — No, it isn't. My umbrella is red."), 'situation'),
      ],
      review: {
        speaker: 'G', title: 'Cavabı seç', why: 'Fincan onun deyil, onunku qırmızıdır: No, it isn’t. My cup is red.', hint: 'Masadakı fincan ağdır, {B:gen} fincanı isə qırmızı. Cavab “hə”, yoxsa “yox”? Hansı rəng?',
        prompt: 'Ofisdə {G} masadakı ağ fincanı göstərib {B:abl} soruşur: “Is this your cup?”\n{B:gen} fincanı qırmızıdır. {B} nə deyir?',
        options: ["No, it isn't. My cup is white.", "No, it isn't. My cup is red.", "Yes, it is. My cup is red."], answer: "No, it isn't. My cup is red.",
        variants: [
          pick("Yes, it is. My cup is red.", 'Masadakı fincan ağdır — onunku deyil.', ex("No, it isn't. My cup is red.", 'Fincan onun deyil: No, it isn’t.; sonra öz fincanının rəngini deyir.', "No, it isn't. — mənim deyil; My cup is red. — mənimki qırmızıdır.", "Is this your cup? — No, it isn't. My cup is red."), 'situation'),
          pick("No, it isn't. My cup is white.", 'Onun fincanı ağ deyil.', ex("No, it isn't. My cup is red.", 'Masadakı ağdır, onunku isə red — qırmızı.', 'My cup is red. — qırmızı; white — ağ.', "Is this your cup? — No, it isn't. My cup is red."), 'situation'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d5_c08', replyBy: 'F', number: 8, title: 'Səslə soruş', why: 'Rəngi soruşdun: What color is it?', hint: 'Sual “hansı rəng” ilə başlayır, sonra is və it.',
      prompt: '{F} deyir ki, köhnə telefonunu da burada unudub. Sən rəfdə axtarmaq istəyirsən.\n{F:abl} telefonun rəngini soruş.', reply: "It's white!",
      rule: said(whatColor('phone'), 'What color is it?', 'What color is your phone?'),
      variants: [...whatColorMistakes('phone'), other('What color is it?', ex('What color is it?', 'Rəngi What color is it? ilə soruşursan.', 'What color is it? — rəng; Where is it? — yer.', 'What color is your phone?'))],
      review: {
        replyBy: 'B', title: 'Səslə soruş', why: 'Rəngi soruşdun: What color is it?', hint: 'Sual “hansı rəng” ilə başlayır, sonra is və it.',
        prompt: 'Ofisdə {B} çantasını tapa bilmir. Sən axtarmağa kömək etmək istəyirsən.\n{B:abl} çantanın rəngini soruş.', reply: "It's black!",
        rule: said(whatColor('bag'), 'What color is it?', 'What color is your bag?'),
        variants: [...whatColorMistakes('bag'), other('What color is it?', ex('What color is it?', 'Rəngi What color is it? ilə soruşursan.', 'What color is it? — rəng; Where is it? — yer.', 'What color is your bag?'))],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u5d5_c09', number: 9, title: 'Söhbəti sırala', why: 'Sual, cavab, rəng sualı və rəng düz sıradadır.', hint: 'Əvvəl “sənindir?”, sonra cavab; rəng sualından sonra rəng gəlir.',
      prompt: '{F} rəfdən daha bir çətir götürür və {G:gen} çətirinin rəngini dəqiqləşdirmək istəyir.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Is this your umbrella?', from: 'F' }, { en: '2', az: "No, it isn't.", from: 'G' }, { en: '3', az: 'What color is your umbrella?', from: 'F' }, { en: '4', az: "It's red.", from: 'G' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Is this your umbrella? → No, it isn't. → What color is your umbrella? → It's red.", 'Hər sualdan sonra onun cavabı gəlir.', "What color is your umbrella? — It's red.", "Is this your umbrella? — No, it isn't."))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, cavab, rəng sualı və rəng düz sıradadır.', hint: 'Əvvəl “sənindir?”, sonra cavab; rəng sualından sonra rəng gəlir.',
        prompt: 'Ofisdə {G} masada bir fincan tapır.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: 'Is this your cup?', from: 'G' }, { en: '2', az: "No, it isn't.", from: 'B' }, { en: '3', az: 'What color is your cup?', from: 'G' }, { en: '4', az: "It's red.", from: 'B' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Is this your cup? → No, it isn't. → What color is your cup? → It's red.", 'Hər sualdan sonra onun cavabı gəlir.', "What color is your cup? — It's red.", "Is this your cup? — No, it isn't."))],
      },
    },
    {
      type: 'write', id: 'u5d5_c10', number: 10, title: 'Mesaj yaz', why: 'Fincanının rəngini yazdın: It’s white.', hint: 'Rəngin adı tək: əvvəl It’s, sonra rəng — a və color lazım deyil.',
      prompt: 'Sən dünən kafedə fincanını unutmusan, o ağdır. {B} sənə yazır.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! I have your cup! What color is it?' }], reply: 'OK! Thanks!' },
      tiles: ["It's", 'white', '.', 'a', 'color', 'is'], rule: said(colorIs('white', 'cup'), "It's white."),
      variants: [...colorMistakes("It's white.", "What color is it? — It's white."), other("It's white.", ex("It's white.", 'Rəngi It’s + rəng ilə deyirsən.', "It's white. — ağdır; It's red. — qırmızıdır.", "What color is it? — It's white."))],
      review: {
        title: 'Mesaj yaz', why: 'Çantanın rəngini yazdın: It’s black.', hint: 'Rəngin adı tək: əvvəl It’s, sonra rəng — a və color lazım deyil.',
        prompt: 'Sən ofisdə çantanı unutmusan, o qaradır. {F} sənə yazır.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! I have your bag! What color is it?' }], reply: 'OK! Thanks!' },
        tiles: ['color', 'black', 'is', "It's", 'a', '.'], rule: said(colorIs('black', 'bag'), "It's black."),
        variants: [...colorMistakes("It's black.", "What color is it? — It's black."), other("It's black.", ex("It's black.", 'Rəngi It’s + rəng ilə deyirsən.', "It's black. — qaradır; It's white. — ağdır.", "What color is it? — It's black."))],
      },
    },
  ],
  result: {
    done: ['Dərs 5 · 1-ci hissə tamamlandı', 'Artıq rəngi soruşur və deyirsən: What color is it? — It’s black.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Rəngi eşidib anlamaq, rəfdə əşyanı tapmaq, söhbəti tamamlamaq və sıralamaq', tasks: ['u5d5_c03', 'u5d5_c05', 'u5d5_c06', 'u5d5_c07', 'u5d5_c09'] },
      { group: 'Yazı', text: 'Mesajla əşyanın rəngini demək', tasks: ['u5d5_c10'] },
      { group: 'Danışıq', text: 'Rəngi soruşmaq', tasks: ['u5d5_c08'] },
    ],
    closing: 'Növbəti hissə — yeni rənglər: mavi, yaşıl, qəhvəyi.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: "It's black.", translation: 'Qaradır.', example: "It's a bag. It's black.", exampleAz: 'Bu, çantadır. Qaradır.', usageNote: 'Rəngin adı tək: It’s black. (black color yox)', pronunciation: '/ɪts blæk/', teachCard: 'u5d5_c02' },
    { word: 'What color is it?', translation: 'Hansı rəngdədir?', example: "What color is it? — It's black.", exampleAz: 'Hansı rəngdədir? — Qaradır.', usageNote: 'color — “KA-lər”; Britaniyada colour yazılır.', pronunciation: '/wʌt ˈkʌlər ɪz ɪt/', teachCard: 'u5d5_c04' },
    { word: 'white', translation: 'ağ', reading: 'uayt', example: 'My bag is white.', exampleAz: 'Çantam ağdır.', usageNote: 'wh — “u” kimi: uayt (“vayt” yox).', pronunciation: '/waɪt/', teachCard: 'u5d5_c06' },
    { word: 'red', translation: 'qırmızı', reading: 'red', example: 'My umbrella is red.', exampleAz: 'Çətirim qırmızıdır.', usageNote: 'It’s red. — qırmızıdır.', pronunciation: '/rɛd/', teachCard: 'u5d5_c07' },
  ],
};

export const lesson5_2: DesignLesson = {
  id: 'a1_en_b5_d5_2', order: 85, unit: 5, number: 5, part: 2, title: 'Hansı rəngdədir?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d5_c20', badge: SECTION, subtitle: 'Rəfdə daha çox əşya var — mavi, yaşıl, qəhvəyi. {G:gen} qırmızı çətiri isə hələ yoxdur.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Öz əşyamın rəngini deyə bilirəm.' },
        { icon: 'wave', text: '“Qırmızıdır?” sualına “Yox, mavidir” deyə bilirəm.' },
        { icon: 'bye', text: 'Mavi, yaşıl, qəhvəyi rəngləri tanıyıram.' },
      ],
    },
    {
      type: 'voice', id: 'u5d5_c21', speaker: 'F', number: 2, title: 'Səslə cavab', why: 'Çantanın rəngini dedin.', hint: 'Öz çantanı düşün: əvvəl It’s, sonra rəng. Rəngin adını bilmirsənsə, qara, ağ və ya qırmızı seç.',
      prompt: '{F} çantana baxır və səndən soruşur.\nÖz çantanı düşün və cavab ver.', audio: 'What color is your bag?', reply: 'Oh, nice!', choices: ['black', 'white', 'red'],
      rule: said(colorIs(COLORS, 'bag'), "It's black.", "It's white.", "It's red.", 'My bag is black.'),
      variants: [...ownColor("What color is your bag? — It's black."), other("It's black.", ex("It's black. / It's white. / It's red.", 'Rəngi It’s + rəng ilə deyirsən.', "It's black. — qaradır; My bag is red. — çantam qırmızıdır.", "What color is your bag? — It's black."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Telefonunun rəngini dedin.', hint: 'Öz telefonunu düşün: əvvəl It’s, sonra rəng. Rəngin adını bilmirsənsə, qara, ağ və ya qırmızı seç.',
        prompt: 'Ofisdə {B} telefonuna baxır və səndən soruşur.\nÖz telefonunu düşün və cavab ver.', audio: 'What color is your phone?', reply: 'Oh, OK!', choices: ['black', 'white', 'red'],
        rule: said(colorIs(COLORS, 'phone'), "It's black.", "It's white.", "It's red.", 'My phone is black.'),
        variants: [...ownColor("What color is your phone? — It's black."), other("It's black.", ex("It's black. / It's white. / It's red.", 'Rəngi It’s + rəng ilə deyirsən.', "It's black. — qaradır; My phone is red. — telefonum qırmızıdır.", "What color is your phone? — It's black."))],
      },
    },
    {
      type: 'choice', id: 'u5d5_c22', speaker: 'G', number: 3, title: 'Cavabı seç', why: 'Çətir qırmızı deyil, mavidir: No, it’s blue.', hint: 'Çətir qırmızıdırmı? Tək rəngdən əvvəl a lazımdırmı?',
      prompt: '{F} rəfdən mavi çətir götürür. {G} uzaqdan soruşur: “Is it red?”\n{F} nə cavab verir?',
      options: ["No, it's blue.", "Yes, it's red.", "No, it's a blue."], answer: "No, it's blue.",
      variants: [
        pick("Yes, it's red.", 'Çətir qırmızı deyil, mavidir.', ex("No, it's blue.", 'Sual “qırmızıdır?” idi; çətir mavidir, ona görə No və əsl rəng.', "Is it red? — No, it's blue.", "Is it red? — No, it's blue."), 'situation'),
        pick("No, it's a blue.", 'Tək rəngdən əvvəl a gəlmir.', ex("No, it's blue.", 'Tək rəngdən əvvəl a yoxdur.', "It's blue. — düzdür; It's a blue. — olmur.", "Is it red? — No, it's blue."), 'article'),
      ],
      review: {
        speaker: 'B', title: 'Cavabı seç', why: 'Çanta ağ deyil, mavidir: No, it’s blue.', hint: 'Çanta ağdırmı? Tək rəngdən əvvəl a lazımdırmı?',
        prompt: 'Ofisdə {G} mavi çanta tapır. {B} soruşur: “Is it white?”\n{G} nə cavab verir?',
        options: ["No, it's a blue.", "No, it's blue.", "Yes, it's white."], answer: "No, it's blue.",
        variants: [
          pick("Yes, it's white.", 'Çanta ağ deyil, mavidir.', ex("No, it's blue.", 'Sual “ağdır?” idi; çanta mavidir, ona görə No və əsl rəng.', "Is it white? — No, it's blue.", "Is it white? — No, it's blue."), 'situation'),
          pick("No, it's a blue.", 'Tək rəngdən əvvəl a gəlmir.', ex("No, it's blue.", 'Tək rəngdən əvvəl a yoxdur.', "It's blue. — düzdür; It's a blue. — olmur.", "Is it white? — No, it's blue."), 'article'),
        ],
      },
    },
    {
      type: 'choice', id: 'u5d5_c23', number: 4, title: 'Söhbəti tamamla', why: '{G:gen} çətiri qırmızıdır: My umbrella is red.', hint: 'Rəfdəki çətir yaşıldır; {G:gen} öz çətiri hansı rəngdədir?',
      prompt: '{F} rəfdən yaşıl çətir götürür.\nHansı söz çatmır?',
      dialog: [{ from: 'F', text: 'Is this your umbrella? It\'s green.' }],
      gap: { speaker: 'G', before: "No, it isn't. My umbrella is", after: '.' },
      options: ['red', 'green', 'a red'], answer: 'red',
      variants: [
        pick('green', 'Rəfdəki yaşıldır — onunku deyil.', ex('red', '{G:gen} çətiri qırmızıdır: red.', 'My umbrella is red. — qırmızı; green — yaşıl.', "No, it isn't. My umbrella is red."), 'situation'),
        pick('a red', 'Tək rəngdən əvvəl a gəlmir.', ex('red', 'Tək rəngdən əvvəl a yoxdur.', 'My umbrella is red. — düzdür; My umbrella is a red. — olmur.', "No, it isn't. My umbrella is red."), 'article'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{B:gen} çantası qaradır: My bag is black.', hint: 'Masadakı çanta yaşıldır; {B:gen} öz çantası hansı rəngdədir?',
        prompt: 'Ofisdə {G} masada yaşıl çanta görür. {B:gen} çantası qaradır.\nHansı söz çatmır?',
        dialog: [{ from: 'G', text: 'Is this your bag? It\'s green.' }],
        gap: { speaker: 'B', before: "No, it isn't. My bag is", after: '.' },
        options: ['a black', 'black', 'green'], answer: 'black',
        variants: [
          pick('green', 'Masadakı yaşıldır — onunku deyil.', ex('black', '{B:gen} çantası qaradır: black.', 'My bag is black. — qara; green — yaşıl.', "No, it isn't. My bag is black."), 'situation'),
          pick('a black', 'Tək rəngdən əvvəl a gəlmir.', ex('black', 'Tək rəngdən əvvəl a yoxdur.', 'My bag is black. — düzdür; My bag is a black. — olmur.', "No, it isn't. My bag is black."), 'article'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d5_c24', speaker: 'F', number: 5, title: 'Səslə cavab', why: 'Rəngi dedin: It’s blue.', hint: 'Fincan mavidir: It’s və rəngin adı.',
      prompt: '{F} rəfdəki fincanı göstərib səndən soruşur. Fincan mavidir.\nCavab ver.', audio: 'What color is it?', reply: 'Oh, OK!',
      rule: said(colorIs('blue', 'cup'), "It's blue."),
      variants: [...colorMistakes("It's blue.", "What color is it? — It's blue."), other("It's blue.", ex("It's blue.", 'Rəngi It’s + rəng ilə deyirsən.', "It's blue. — mavidir; It's green. — yaşıldır.", "What color is it? — It's blue."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Rəngi dedin: It’s green.', hint: 'Çətir yaşıldır: It’s və rəngin adı.',
        prompt: 'Ofisdə {B} masadakı çətiri göstərib səndən soruşur. Çətir yaşıldır.\nCavab ver.', audio: 'What color is it?', reply: 'Thanks!',
        rule: said(colorIs('green', 'umbrella'), "It's green."),
        variants: [...colorMistakes("It's green.", "What color is it? — It's green."), other("It's green.", ex("It's green.", 'Rəngi It’s + rəng ilə deyirsən.', "It's green. — yaşıldır; It's blue. — mavidir.", "What color is it? — It's green."))],
      },
    },
    {
      type: 'choice', id: 'u5d5_c25', speaker: 'F', number: 6, title: 'Sual nə idi?', why: 'It’s brown. — What color is it? sualının cavabıdır.', hint: 'Cavab rəng deyir — hansı sual rəng soruşur?',
      prompt: '{F} rəfdəki qəhvəyi çantanı göstərib deyir: “It\'s brown.”\n{G} bundan əvvəl nə soruşmuşdu?',
      options: ["What's this?", 'What color is it?', 'Where is it?'], answer: 'What color is it?',
      variants: [
        pick("What's this?", 'Bu suala It’s a bag. ilə cavab verilir.', ex('What color is it?', 'Cavab rəng deyir — brown; rəngi What color is it? ilə soruşurlar.', "What color is it? — It's brown. ; What's this? — It's a bag.", "What color is it? — It's brown."), 'reply'),
        pick('Where is it?', 'Bu suala yer ilə cavab verilir.', ex('What color is it?', 'Cavab yer yox, rəng deyir.', "What color is it? — It's brown. ; Where is it? — It's on the table.", "What color is it? — It's brown."), 'question'),
      ],
      review: {
        speaker: 'G', title: 'Sual nə idi?', why: 'It’s brown. — What color is it? sualının cavabıdır.', hint: 'Cavab rəng deyir — hansı sual rəng soruşur?',
        prompt: 'Ofisdə {G} masadakı qəhvəyi fincanı göstərib deyir: “It\'s brown.”\n{B} bundan əvvəl nə soruşmuşdu?',
        options: ['Where is it?', "What's this?", 'What color is it?'], answer: 'What color is it?',
        variants: [
          pick("What's this?", 'Bu suala It’s a cup. ilə cavab verilir.', ex('What color is it?', 'Cavab rəng deyir — brown; rəngi What color is it? ilə soruşurlar.', "What color is it? — It's brown. ; What's this? — It's a cup.", "What color is it? — It's brown."), 'reply'),
          pick('Where is it?', 'Bu suala yer ilə cavab verilir.', ex('What color is it?', 'Cavab yer yox, rəng deyir.', "What color is it? — It's brown. ; Where is it? — It's on the table.", "What color is it? — It's brown."), 'question'),
        ],
      },
    },
    {
      type: 'write', id: 'u5d5_c26', number: 7, title: 'Mesaj yaz', why: 'Düz cavab verdin: No, it’s red.', hint: '{G:gen} çətiri yaşıl deyil — əvvəl “yox”, sonra əsl rəngi.',
      prompt: '{B} sənə yazır, {G:gen} çətiri haqqında soruşur. Sən bilirsən: o qırmızıdır.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! Is {NE:G}'s umbrella green?" }], reply: 'OK! Thanks!' },
      tiles: ['No,', "it's", 'red', '.', 'green', 'a', 'Yes,'], rule: said(String.raw`^no[,.!]?\s*(?:(?:it's|it\s+is)\s+)?red\s*[.!]?$`, "No, it's red."),
      variants: [
        { match: { pattern: String.raw`^yes\b` }, short: 'Çətir yaşıl deyil — No lazımdır.', explain: ex("No, it's red.", 'Sual “yaşıldır?” idi; çətir qırmızıdır, ona görə No.', "Is it green? — No, it's red.", "Is {NE:G}'s umbrella green? — No, it's red."), kind: 'situation' as const },
        ...colorMistakes("No, it's red.", "Is it green? — No, it's red."),
        other("No, it's red.", ex("No, it's red.", 'Əvvəl No, sonra əsl rəng: it’s red.', "Is it green? — No, it's red.", "Is {NE:G}'s umbrella green? — No, it's red."))],
      review: {
        title: 'Mesaj yaz', why: 'Düz cavab verdin: No, it’s black.', hint: 'Sənin çantan qəhvəyi deyil — əvvəl “yox”, sonra əsl rəngi.',
        prompt: '{F} sənə yazır, sənin çantan haqqında soruşur. Sənin çantan qaradır.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! Is your bag brown?' }], reply: 'OK! Thanks!' },
        tiles: ['black', 'Yes,', '.', 'a', "it's", 'No,', 'brown'], rule: said(String.raw`^no[,.!]?\s*(?:(?:it's|it\s+is|my\s+bag\s+is)\s+)?black\s*[.!]?$`, "No, it's black."),
        variants: [
          { match: { pattern: String.raw`^yes\b` }, short: 'Çanta qəhvəyi deyil — No lazımdır.', explain: ex("No, it's black.", 'Sual “qəhvəyidir?” idi; çanta qaradır, ona görə No.', "Is it brown? — No, it's black.", "Is your bag brown? — No, it's black."), kind: 'situation' as const },
          ...colorMistakes("No, it's black.", "Is it brown? — No, it's black."),
          other("No, it's black.", ex("No, it's black.", 'Əvvəl No, sonra əsl rəng: it’s black.', "Is it brown? — No, it's black.", "Is your bag brown? — No, it's black."))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u5d5_c27', number: 8, title: 'Cavab cütü', why: 'Hər suala uyğun cavab tapıldı.', hint: 'Sualın əvvəlinə bax: What color, Is this, yoxsa Where?',
      prompt: 'Kafedə hər kəs bir şey soruşur: {F}, {G} və yanındakı qonaq.\nHər suala cavabını qoş.',
      rows: [{ en: 'What color is it?', az: "It's brown.", from: 'G' }, { en: 'Is this your umbrella?', az: "No, it isn't.", from: 'F' }, { en: "Where's my phone?", az: "It's in your bag.", from: 'other', voice: 'strangerF' }],
      extra: ["I'm fine, thanks."],
      variants: [other('Bir sualın cavabı yerində deyil.', ex("What color is it? — It's brown.; Is this your umbrella? — No, it isn't.; Where's my phone? — It's in your bag.", 'What color — rəng, Is this…? — Yes/No, Where — yer.', "What color is it? — It's brown.", "What color is it? — It's brown."))],
      review: {
        title: 'Cavab cütü', why: 'Hər suala uyğun cavab tapıldı.', hint: 'Sualın əvvəlinə bax: What color, Is this, yoxsa Where?',
        prompt: 'Ofisdə hər kəs bir şey soruşur: {B}, {G} və {F}.\nHər suala cavabını qoş.',
        rows: [{ en: 'Where are my keys?', az: "They're on the table.", from: 'B' }, { en: 'What color is your bag?', az: "It's green.", from: 'G' }, { en: 'Is this your cup?', az: 'Yes, it is.', from: 'F' }],
        extra: ["I'm fine, thanks."],
        variants: [other('Bir sualın cavabı yerində deyil.', ex("Where are my keys? — They're on the table.; What color is your bag? — It's green.; Is this your cup? — Yes, it is.", 'Where — yer, What color — rəng, Is this…? — Yes/No.', "What color is your bag? — It's green.", "What color is your bag? — It's green."))],
      },
    },
    {
      type: 'voice', id: 'u5d5_c28', speaker: 'G', number: 9, title: 'Səslə cavab', why: 'Düz cavab verdin: No, it’s white.', hint: 'Rəfdəki telefon qara deyil — əvvəl “yox”, sonra əsl rəngi.',
      prompt: '{G} uzaqdan rəfdəki telefonu görür və səndən soruşur. Sən yaxındasan: telefon ağdır.\nCavab ver.', audio: 'Is it black?', reply: "Oh! It's {NE:F}'s phone!",
      rule: said(String.raw`^(?:(?:oh|${NAMES})[,!.]?\s*){0,2}(?:no[,.!]?\s*)?(?:(?:(?:it\s+isn't|it's\s+not|it\s+is\s+not)(?:\s+black)?[,.!]?\s*)?(?:it's|it\s+is)\s+)?white(?:[,\s]+${NAMES})?\s*[.!]?$`, "No, it's white."),
      variants: [
        { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}yes\b` }, short: 'Telefon qara deyil — No lazımdır.', explain: ex("No, it's white.", 'Sual “qaradır?” idi; telefon ağdır, ona görə No.', "Is it black? — No, it's white.", "Is it black? — No, it's white."), kind: 'situation' as const },
        ...colorMistakes("No, it's white.", "Is it black? — No, it's white."),
        other("No, it's white.", ex("No, it's white.", 'Əvvəl No, sonra əsl rəng: it’s white.', "Is it black? — No, it's white.", "Is it black? — No, it's white."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Düz cavab verdin: No, it’s brown.', hint: 'Masadakı çanta qara deyil — əvvəl “yox”, sonra əsl rəngi.',
        prompt: 'Ofisdə {B} uzaqdan masadakı çantanı görür və səndən soruşur. Sən yaxındasan: çanta qəhvəyidir.\nCavab ver.', audio: 'Is it black?', reply: 'Oh! Thanks!',
        rule: said(String.raw`^(?:(?:oh|${NAMES})[,!.]?\s*){0,2}(?:no[,.!]?\s*)?(?:(?:(?:it\s+isn't|it's\s+not|it\s+is\s+not)(?:\s+black)?[,.!]?\s*)?(?:it's|it\s+is)\s+)?brown(?:[,\s]+${NAMES})?\s*[.!]?$`, "No, it's brown."),
        variants: [
          { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}yes\b` }, short: 'Çanta qara deyil — No lazımdır.', explain: ex("No, it's brown.", 'Sual “qaradır?” idi; çanta qəhvəyidir, ona görə No.', "Is it black? — No, it's brown.", "Is it black? — No, it's brown."), kind: 'situation' as const },
          ...colorMistakes("No, it's brown.", "Is it black? — No, it's brown."),
          other("No, it's brown.", ex("No, it's brown.", 'Əvvəl No, sonra əsl rəng: it’s brown.', "Is it black? — No, it's brown.", "Is it black? — No, it's brown."))],
      },
    },
  ],
  result: {
    done: ['Dərs 5 · 2-ci hissə tamamlandı', 'Artıq rəngi deyir, “qırmızıdır?” sualına “yox, mavidir” cavabını verirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Rəngi seçmək, sualı tanımaq və cavab cütünü tapmaq', tasks: ['u5d5_c22', 'u5d5_c23', 'u5d5_c25', 'u5d5_c27'] },
      { group: 'Yazı', text: 'Mesajla rəngi düzəltmək', tasks: ['u5d5_c26'] },
      { group: 'Danışıq', text: 'Öz əşyanın və başqa əşyanın rəngini demək', tasks: ['u5d5_c21', 'u5d5_c24', 'u5d5_c28'] },
    ],
    closing: 'Növbəti dərs — xahiş etmək: qələm istəmək.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'blue', translation: 'mavi, göy', reading: 'blu', example: "No, it's blue.", exampleAz: 'Yox, mavidir.', usageNote: 'It’s blue. — mavidir.', pronunciation: '/blu/', teachCard: 'u5d5_c22' },
    { word: 'green', translation: 'yaşıl', reading: 'qrin', example: "It's green.", exampleAz: 'Yaşıldır.', usageNote: 'ee — uzun “i”: qrin.', pronunciation: '/ɡrin/', teachCard: 'u5d5_c23' },
    { word: 'brown', translation: 'qəhvəyi', reading: 'braun', example: "It's brown.", exampleAz: 'Qəhvəyidir.', usageNote: 'ow — “au”: braun.', pronunciation: '/braʊn/', teachCard: 'u5d5_c25' },
  ],
};

// Müəllim izahı of the second part: the colour word stands alone; a black bag (recognition only); color / colour.
export const explains2: { after: string; card: ExplainCard }[] = [
  { after: 'u5d5_c21', card: {
    type: 'explain', id: 'u5d5_c21t', number: 0,
    lead: 'Rəngin adı tək işlənir: It’s black.', focus: 'black',
    sections: [
      { title: '“rəngdədir” sözü yoxdur', text: 'Azərbaycancada “qara rəngdədir” deyə bilərik; ingiliscə yalnız rəngin adı: It’s black.', pairs: [{ en: "It's black.", az: 'Qaradır.' }, { en: "It's white.", az: 'Ağdır.' }] },
      { title: 'Rəng əşyadan əvvəl', text: 'a əşyaya aiddir, rəng onunla əşyanın arasında durur.', build: { parts: ['a', 'rəng', 'əşya'], examples: [{ en: "It's a black bag.", az: 'Qara çantadır.' }] } },
      { title: 'color və colour', text: 'Amerikada color, Britaniyada colour yazılır — ikisi də düzdür.' },
    ],
    attention: '“It\'s black color.” və “It\'s a black.” olmur.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u5d5_c21t: { title: 'Rəngi necə deyirəm?', eg: "It's black.", topic: 'order' },
};
