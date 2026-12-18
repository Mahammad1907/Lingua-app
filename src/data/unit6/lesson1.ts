// Bölmə 6 · Dərs 1 — Çay, yoxsa qəhvə? (Tea or coffee? · Coffee, please. · No, thanks.)
// docs/BOLME_6_XERITESI.md. “Şənbə günü”: Bölmə 5 dil kafesində bitdi, axşam sən {F:dat} yazdın ki, onun qələmi səndədir.
// İndi şənbə səhəridir: sən və {F} {G:gen} evinə səhər yeməyinə gəlmisiniz. Əvvəl qələmi qaytarırsan (c02), sonra {G}
// çay-qəhvə təklif edir. {B} kafedədir — mesajla soruşur (c10). Bir hissəli dərsdir (3 kart + water, juice).
// Götürür → Əlavə edir: Bölmə 4-ün Do you have…? — Yes, I do., Bölmə 5-in Here you go. / Is this your…? / tea, cup →
// “yoxsa” sualı (or), cavabda şeyin adı + please, nəzakətlə imtina (No, thanks.).
// Kart: Tea or coffee? · Coffee, please. · No, thanks. Vurğu: water, juice. İzah: seçim sualına Yes/No ilə cavab verilmir.
// Ekranlar: səslə cavab (c02, c06, c11), dinləmə (c04), Canlı söhbət (c08), Söhbəti tamamla (c09), mesaj (c10).
// Tipik səhvlər: “Tea or coffee? — Yes, please.”, quru “No.”, “No, thank.”, “Please, coffee.”; “Yes, I have.” (B4 sualına);
// oxunuş: coffee — “kofe” deyil “kofi”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, onlyWhen, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';

const SECTION = 'Yemək və içki';
/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;
const LEAD = String.raw`^(?:(?:hi|oh|${NAMES})[,!.]?\s*){0,2}`;
const TAIL = String.raw`(?:[,\s]+${NAMES})?\s*[.!]*$`;

/** Choosing a drink: “Coffee, please.”, “A coffee, please.”, “Coffee.”, “Coffee, thanks.”, “Can I have a coffee, please?” */
const choose = (thing: string) =>
  String.raw`${LEAD}(?:(?:a\s+)?${thing}(?:[,\s]+(?:please|thanks|thank\s+you))?|can\s+i\s+have\s+(?:a\s+)?${thing}(?:[,\s]+please)?\s*\??)(?:[,\s]+${NAMES})?\s*[.!?]*$`;
/** Saying no politely: “No, thanks.”, “No, thank you, Ilora.” */
const NO_THANKS = String.raw`${LEAD}no[,!.]?\s*(?:thanks|thank\s+you)${TAIL}`;
/** Giving back: “Yes, I do. Here you go.”, “Sure, here you are, Tessa!” */
const GIVE_BACK = String.raw`${LEAD}(?:yes[,!.]?\s*(?:i\s+do[,!.]?\s*)?)?(?:sure[,!.]?\s*)?here\s+you\s+(?:go|are)${TAIL}`;

/** “Please, coffee.”: understood, but in a short choice answer English puts the thing first, please last. */
const pleaseFirst = (want: string, model: string, example: string): Variant => ({ match: { pattern: String.raw`^please[,!.]?\s+(?:a\s+)?\p{L}+` },
  short: `Başa düşüləndir, amma ingiliscə belə daha təbiidir: ${model}`,
  explain: ex(model, 'Qısa seçim cavabında əvvəl istədiyin şey, sonra please gəlir — belə daha təbii səslənir.', `${model} — təbii; Please, ${want}. — anlaşılır, amma az işlənir.`, example), kind: 'order' as const });
/** “Tea or coffee?” is a choice: no Yes/No, the wanted thing (`want`), not the other one (`not`); please at the end.
 *  `pair`: the two drinks on offer (default tea / coffee; Dərs 1 c10 and Dərs 8 also use juice / coffee, water / juice). */
const DRINKS = ['tea', 'coffee', 'water', 'juice', 'milk'];
const cap = (w: string) => `${w[0].toUpperCase()}${w.slice(1)}`;
export const chooseMistakes = (want: string, not: string, modelOne: string, example: string, pair: string[] = ['tea', 'coffee']): Variant[] => {
  // Free choice (`not` empty, 18 Dec 2026): both offered answers are shown, not one model (the learner may have chosen the other drink).
  const model = not ? modelOne : `${cap(pair[0])}, please. / ${cap(pair[1])}, please.`;
  return [
  // Both drinks at once answers no choice (“Tea and coffee, please.”).
  ...(not ? [] : [{ match: { pattern: String.raw`\b(?:${pair.join('|')})\b.*\b(?:and|or)\b.*\b(?:${pair.join('|')})\b` }, short: `Birini seç: ${model}`,
    explain: ex(model, 'or — “yoxsa”: iki içkidən yalnız birini seçirsən.', `${model} — düzdür.`, example), kind: 'reply' as const }]),
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b` }, short: `Bu, hə/yox sualı deyil — seçim sualıdır: ${model}`,
    explain: ex(model, 'or — “yoxsa”: iki şeydən birini seçirsən. Cavabda Yes yox, seçdiyin şeyin adı gəlir.', `${model} — düzdür; Yes, please. — olmur.`, example), kind: 'reply' as const },
  // “Please, coffee.” is understood — it is not wrong English, only less natural in a short answer (16 Dec 2026, ChatGPT).
  ...(not ? [pleaseFirst(want, model, example)]
    : pair.flatMap(d => onlyWhen(String.raw`\b${d}\b`, [pleaseFirst(d, `${cap(d)}, please.`, example)]))),
  // Free choice: another drink is fine in real life, but the question offers two (task fit, not a language error).
  ...(not ? [] : onlyWhen(String.raw`\b(?:${pair.join('|')})\b`, [{ match: { pattern: String.raw`\b(?:${DRINKS.filter(x => !pair.includes(x)).join('|')})\b` }, short: 'Real həyatda başqa içki də istəmək olar. Burada isə soruşduğu iki içkidən birini seç.',
    explain: ex(`${cap(pair[0])}, please. / ${cap(pair[1])}, please.`, 'Sual iki içki təklif edir — cavabda onlardan birinin adını deyirsən.', `${cap(pair[0])}, please. / ${cap(pair[1])}, please. — seçim cavabı.`, example), kind: 'situation' as const }], true)),
  ];
};
/** “No, thanks.”: not a dry No, not “No, thank”, not a Yes and not an answer to another question. */
const noMistakes = (example: string): Variant[] => [
  { match: { pattern: String.raw`^no\s*[.!]?$` }, short: 'Tək No quru səslənir. Nəzakətlə: No, thanks.',
    explain: ex('No, thanks.', 'Təklifi istəməyəndə thanks əlavə edirsən — belə nəzakətlidir.', 'No, thanks. — nəzakətli; No. — kobud səslənir.', example), kind: 'polite' as const },
  { match: { pattern: String.raw`^no[,!.]?\s*thank\s*[.!]?$` }, short: 'thanks-in sonunda s var: No, thanks.',
    explain: ex('No, thanks.', 'thanks — “sağ ol”; thank tək işlənmir (thank you olur).', 'No, thanks. / No, thank you. — düzdür; No, thank. — olmur.', example), kind: 'missing' as const },
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure)\b` }, short: 'Sən bunu istəmirsən: No, thanks.',
    explain: ex('No, thanks.', 'İstəmədiyin təklifə No, thanks. deyirsən.', 'No, thanks. — istəmirəm; Yes, please. — istəyirəm.', example), kind: 'situation' as const },
  { match: { pattern: String.raw`\bno[,!.]?\s*(?:i\s+don't|it\s+isn't|it\s+is\s+not)\b` }, short: 'Bu, başqa sualın cavabıdır. Təklifə: No, thanks.',
    explain: ex('No, thanks.', "No, I don't. — Do you…? sualına; No, it isn't. — Is this…? sualına. Təklifə No, thanks.", 'Water? — No, thanks.', example), kind: 'reply' as const },
];
/** “Do you have my pen?” — the pen is with you: give it. */
const giveMistakes = (thing: string, example: string): Variant[] => [
  { match: { pattern: String.raw`\byes[,!.]?\s*i\s+have\b` }, short: '“Hə, var” — Yes, I do. Sonra verəndə: Here you go.',
    explain: ex('Yes, I do. Here you go.', 'Do you have…? sualına Yes, I do. ilə cavab verilir; have təkrar olunmur.', 'Do you have my pen? — Yes, I do.; Yes, I have. — burada olmur.', example), kind: 'literal' as const },
  { match: { pattern: String.raw`\byes[,!.]?\s*it\s+is\b` }, short: 'Yes, it is. — Is this…? sualının cavabıdır.',
    explain: ex('Yes, I do. Here you go.', 'Do you have…? — Yes, I do.; Is this…? — Yes, it is.', 'Do you have my pen? — Yes, I do.', example), kind: 'reply' as const },
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?no\b|\bdon't\b` }, short: `${thing} səndədir — onu ver.`,
    explain: ex('Yes, I do. Here you go.', `${thing} səndədir: Yes, I do. Here you go.`, "Yes, I do. — məndədir; No, I don't. — məndə yoxdur.", example), kind: 'situation' as const },
  { match: { pattern: String.raw`\bhere\s+it\s+is\b` }, short: 'Here it is! — tapanda; verəndə: Here you go.',
    explain: ex('Yes, I do. Here you go.', 'Bir şeyi verəndə Here you go. deyirsən.', 'Here you go. — verəndə; Here it is! — tapanda.', example), kind: 'reply' as const },
];

export const lesson1: DesignLesson = {
  id: 'a1_en_b6_d1', order: 90, unit: 6, number: 1, title: 'Çay, yoxsa qəhvə?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6d1_c01', badge: SECTION, subtitle: 'Şənbə səhəridir. Sən və {F} {G:gen} evinə səhər yeməyinə gəlmisiniz. {F:gen} qələmi hələ səndədir.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Çay, yoxsa qəhvə — seçə bilirəm.' },
        { icon: 'wave', text: 'Nəzakətlə “yox, sağ ol” deyə bilirəm.' },
        { icon: 'bye', text: 'Mesajla nə istədiyimi yaza bilirəm.' },
      ],
    },
    {
      type: 'voice', id: 'u6d1_c02', speaker: 'F', number: 2, title: 'Səslə cavab', why: 'Qələm səndədir: Yes, I do. Here you go.', hint: 'Əvvəl nəyisə soruşana “hə, məndədir” de. Sonra əşyanı verəndə deyilən ifadəni de.',
      prompt: '{F} {G:gen} qapısında sənə yaxınlaşır. Dünən axşam yazmışdın ki, onun qələmi səndədir.\nCavab ver və qələmi ver.', audio: 'Hi! Do you have my pen?', reply: 'Thanks!',
      rule: said(GIVE_BACK, 'Yes, I do. Here you go.', 'Here you go.', 'Here you are.'),
      variants: [...giveMistakes('Qələm', 'Do you have my pen? — Yes, I do. Here you go.'), other('Yes, I do. Here you go.', ex('Yes, I do. Here you go.', 'Əşya səndədirsə, Yes, I do. deyib verirsən: Here you go.', 'Do you have my pen? — Yes, I do. Here you go.', 'Do you have my pen? — Yes, I do. Here you go.'))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Şarj cihazı səndədir: Yes, I do. Here you go.', hint: 'Əvvəl nəyisə soruşana “hə, məndədir” de. Sonra əşyanı verəndə deyilən ifadəni de.',
        prompt: 'Ofisdəsən. {B:gen} şarj cihazı dünəndən səndə qalıb. {B} yanına gəlir.\nCavab ver və şarj cihazını ver.', audio: 'Hi! Do you have my charger?', reply: 'Thanks!',
        rule: said(GIVE_BACK, 'Yes, I do. Here you go.', 'Here you go.', 'Here you are.'),
        variants: [...giveMistakes('Şarj cihazı', 'Do you have my charger? — Yes, I do. Here you go.'), other('Yes, I do. Here you go.', ex('Yes, I do. Here you go.', 'Əşya səndədirsə, Yes, I do. deyib verirsən: Here you go.', 'Do you have my charger? — Yes, I do. Here you go.', 'Do you have my charger? — Yes, I do. Here you go.'))],
      },
    },
    {
      type: 'word', id: 'u6d1_c03', number: 3, scenes: ['mascot/ask'],
      word: 'Tea or coffee?', pronunciation: '/ti ɔr ˈkɔfi/', reading: 'ti or kofi', az: 'Çay, yoxsa qəhvə?',
      structure: ['X or Y?'],
      notes: ['or — “yoxsa”: iki şeydən birini seçirsən. coffee-də vurğu birinci hecadadır, sonu “i”dir: KO-fi.'],
      example: '{NE:F}, tea or coffee?', exampleAz: 'Tessa, çay, yoxsa qəhvə?',
    },
    {
      type: 'choice', id: 'u6d1_c04', heard: { who: 'G' }, number: 4, title: 'Dinlə və anla', why: 'Tea or coffee? — “çay, yoxsa qəhvə?”', hint: 'Ortadakı kiçik sözə qulaq as: or — “yoxsa”.',
      prompt: '{G} mətbəxdən {F:dat} bir sual verir.\n{G} nə soruşur?', audio: '{NE:F}, tea or coffee?',
      options: ['Çay istəyirsən?', 'Çay, yoxsa qəhvə?', 'Bu, çaydır?'], answer: 'Çay, yoxsa qəhvə?',
      variants: [
        pick('Çay istəyirsən?', 'Sualda iki içki var: tea və coffee.', ex('Çay, yoxsa qəhvə?', 'or — “yoxsa”: iki şeydən birini seçmək üçün sualdır.', 'Tea or coffee? — çay, yoxsa qəhvə?', '{NE:F}, tea or coffee?'), 'hearing'),
        pick('Bu, çaydır?', 'Sualda Is this…? yoxdur.', ex('Çay, yoxsa qəhvə?', 'or — “yoxsa”: iki şeydən birini seçmək üçün sualdır.', 'Tea or coffee? — çay, yoxsa qəhvə?; Is this tea? — bu, çaydır?', '{NE:F}, tea or coffee?'), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'Water or juice? — “su, yoxsa şirə?”', hint: 'Ortadakı kiçik sözə qulaq as: or — “yoxsa”.',
        prompt: 'Ofisdə {B} sənin masana gəlib soruşur.\n{B} nə soruşur?', audio: 'Water or juice?',
        options: ['Su, yoxsa şirə?', 'Su istəyirsən?', 'Bu, şirədir?'], answer: 'Su, yoxsa şirə?',
        variants: [
          pick('Su istəyirsən?', 'Sualda iki içki var: water və juice.', ex('Su, yoxsa şirə?', 'or — “yoxsa”: iki şeydən birini seçmək üçün sualdır.', 'Water or juice? — su, yoxsa şirə?', 'Water or juice?'), 'hearing'),
          pick('Bu, şirədir?', 'Sualda Is this…? yoxdur.', ex('Su, yoxsa şirə?', 'or — “yoxsa”: iki şeydən birini seçmək üçün sualdır.', 'Water or juice? — su, yoxsa şirə?', 'Water or juice?'), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u6d1_c05', number: 5, scenes: ['mascot/point'],
      word: 'Coffee, please.', pronunciation: '/ˈkɔfi pliz/', reading: 'kofi, pliz', az: 'Qəhvə, zəhmət olmasa.',
      structure: ['şey + please.'],
      notes: ['Seçim sualına seçdiyin şeyin adı ilə cavab verirsən; please sonda gəlir.'],
      example: 'Tea or coffee? — Coffee, please.', exampleAz: 'Çay, yoxsa qəhvə? — Qəhvə, zəhmət olmasa.',
    },
    {
      type: 'voice', id: 'u6d1_c06', speaker: 'G', number: 7, title: 'Səslə cavab', why: 'Seçim sualına içkinin adı ilə cavab verdin.', hint: 'Yes demə — seçdiyin içkinin adını de, sonda please.',
      prompt: 'İndi {G} səndən soruşur.\nTəklif etdiyi iki içkidən birini seç və cavab ver.', audio: 'Tea or coffee?', reply: 'OK!', choices: ['tea', 'coffee'],
      rule: said(`(?:${choose('coffee')})|(?:${choose('tea')})`, 'Coffee, please.', 'Tea, please.'),
      variants: [...chooseMistakes('coffee', '', 'Coffee, please.', 'Tea or coffee? — Coffee, please.'), other('Coffee, please.', ex('Coffee, please. / Tea, please.', 'Seçim sualına seçdiyin şeyin adı ilə cavab verirsən.', 'Coffee, please. — qəhvə, zəhmət olmasa.', 'Tea or coffee? — Coffee, please.'))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Seçim sualına içkinin adı ilə cavab verdin.', hint: 'Yes demə — seçdiyin içkinin adını de, sonda please.',
        prompt: 'Ofisdə iclasdan əvvəl {B} səndən soruşur.\nTəklif etdiyi iki içkidən birini seç və cavab ver.', audio: 'Tea or coffee?', reply: 'OK!', choices: ['tea', 'coffee'],
        rule: said(`(?:${choose('tea')})|(?:${choose('coffee')})`, 'Tea, please.', 'Coffee, please.'),
        variants: [...chooseMistakes('tea', '', 'Tea, please.', 'Tea or coffee? — Tea, please.'), other('Tea, please.', ex('Tea, please. / Coffee, please.', 'Seçim sualına seçdiyin şeyin adı ilə cavab verirsən.', 'Tea, please. — çay, zəhmət olmasa.', 'Tea or coffee? — Tea, please.'))],
      },
    },
    {
      type: 'word', id: 'u6d1_c07', number: 8, scenes: ['mascot/point'],
      word: 'No, thanks.', pronunciation: '/noʊ θæŋks/', reading: 'nou, **th**enks', az: 'Yox, sağ ol.',
      structure: ['No, thanks.'],
      notes: ['Təklifi istəmirsənsə, nəzakətlə belə deyirsən. No, thank you. də olur.'],
      example: 'Tea? — No, thanks.', exampleAz: 'Çay? — Yox, sağ ol.',
    },
    {
      type: 'match', mode: 'reply', id: 'u6d1_c08', number: 11, title: 'Söhbət', why: '{G:gen} hər sözünə uyğun cavab verdin.',
      prompt: 'Səhər yeməyi qurtarır. {G} fincanları yığışdırır, sənə təklif edir, soruşur və xahiş edir.\nHər sözünə uyğun cavabı seç.',
      rows: [{ en: 'Is this your cup?', az: 'Yes, it is.', from: 'G' }, { en: 'Tea?', az: 'No, thanks.', from: 'G' }, { en: 'Can I have a cup, please?', az: 'Sure. Here you go.', from: 'G' }],
      extra: ['Coffee, please.'],
      variants: [other('Bir cavab yerində deyil.', ex('Is this your cup? — Yes, it is.; Tea? — No, thanks.; Can I have a cup, please? — Sure. Here you go.', 'Is this…? — Yes, it is.; təklifə — No, thanks.; xahişə — Sure. Here you go.', 'Tea? — No, thanks.', 'Can I have a cup, please? — Sure. Here you go.'))],
      review: {
        title: 'Söhbət', why: '{F:gen} hər sözünə uyğun cavab verdin.',
        prompt: 'Kafedəsiniz. {F} sənə təklif edir və xahiş edir.\nHər sözünə uyğun cavabı seç.',
        rows: [{ en: 'Coffee or juice?', az: 'Juice, please.', from: 'F' }, { en: 'Can I have a pen, please?', az: 'Sure. Here you go.', from: 'F' }, { en: 'Water?', az: 'No, thanks.', from: 'F' }],
        extra: ['Yes, it is.'],
        variants: [other('Bir cavab yerində deyil.', ex('Coffee or juice? — Juice, please.; Can I have a pen, please? — Sure. Here you go.; Water? — No, thanks.', 'Seçim sualına — seçdiyin şey; xahişə — Sure. Here you go.; təklifə — No, thanks.', 'Coffee or juice? — Juice, please.', 'Water? — No, thanks.'))],
      },
    },
    {
      type: 'choice', id: 'u6d1_c09', number: 9, title: 'Söhbəti tamamla', why: '{F} su istəmir: No, thanks.', hint: '{F} təklifi istəmir. Hansı cavab nəzakətlə “yox” deyir?',
      prompt: '{G} süfrəyə su qoyur. {F} su istəmir.\nHansı cavab uyğundur?',
      dialog: [{ from: 'G', text: '{NE:F}, water?' }],
      gap: { speaker: 'F', before: '', after: '' },
      options: ['Sure. Here you go.', 'No, thanks.', "No, it isn't."], answer: 'No, thanks.',
      variants: [
        pick('Sure. Here you go.', 'Here you go. — bir şeyi verəndə deyilir; {F} isə təklifi istəmir.', ex('No, thanks.', 'Təklifi istəmirsənsə: No, thanks.', 'Water? — No, thanks.; Can I have a pen? — Sure. Here you go.', '{NE:F}, water? — No, thanks.'), 'reply'),
        pick("No, it isn't.", 'No, it isn’t. — Is this…? sualının cavabıdır.', ex('No, thanks.', 'Təklifə No, thanks. ilə cavab verirsən.', "Water? — No, thanks.; Is this your cup? — No, it isn't.", '{NE:F}, water? — No, thanks.'), 'reply'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{G} şirə istəmir: No, thanks.', hint: '{G} təklifi istəmir. Hansı cavab nəzakətlə “yox” deyir?',
        prompt: 'Ofisdə {B} {G:dat} şirə təklif edir. {G} şirə istəmir.\nHansı cavab uyğundur?',
        dialog: [{ from: 'B', text: 'Juice?' }],
        gap: { speaker: 'G', before: '', after: '' },
        options: ["No, I don't.", 'No, thanks.', 'Sure. Here you go.'], answer: 'No, thanks.',
        variants: [
          pick('Sure. Here you go.', 'Here you go. — bir şeyi verəndə deyilir; {G} isə təklifi istəmir.', ex('No, thanks.', 'Təklifi istəmirsənsə: No, thanks.', 'Juice? — No, thanks.; Can I have a pen? — Sure. Here you go.', 'Juice? — No, thanks.'), 'reply'),
          pick("No, I don't.", 'No, I don’t. — Do you…? sualının cavabıdır.', ex('No, thanks.', 'Təklifə No, thanks. ilə cavab verirsən.', "Juice? — No, thanks.; Do you have a pen? — No, I don't.", 'Juice? — No, thanks.'), 'reply'),
        ],
      },
    },
    {
      type: 'write', id: 'u6d1_c10', number: 10, title: 'Mesaj yaz', why: 'Seçdiyin içkinin adını yazdın.', hint: 'Yes yazma — seçdiyin şeyin adı, sonra please.',
      prompt: 'Səhər yeməyindən sonra {B} kafedən sənə yazır, sənə içki almaq istəyir.\nİkisindən birini seç və sözlərdən cavab qur.', placeholder: 'Sözlərə toxun', choices: ['juice', 'coffee'],
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! I'm at the cafe. Coffee or juice?" }], reply: 'OK! 👍' },
      tiles: ['Yes,', 'Juice,', 'please', 'Coffee,', '.', 'thanks'], rule: said(`(?:${choose('juice')})|(?:${choose('coffee')})`, 'Juice, please.', 'Coffee, please.'),
      variants: [...chooseMistakes('juice', '', 'Juice, please.', 'Coffee or juice? — Juice, please.', ['juice', 'coffee']), other('Juice, please.', ex('Juice, please. / Coffee, please.', 'Seçim sualına seçdiyin şeyin adı ilə cavab verirsən.', 'Juice, please. — şirə, zəhmət olmasa.', 'Coffee or juice? — Juice, please.'))],
      review: {
        title: 'Mesaj yaz', why: 'Seçdiyin içkinin adını yazdın.', hint: 'Yes yazma — seçdiyin şeyin adı, sonra please.',
        prompt: '{F} mağazadadır, sənə içki alacaq. O sənə yazır.\nİkisindən birini seç və sözlərdən cavab qur.', placeholder: 'Sözlərə toxun', choices: ['water', 'juice'],
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! Juice or water?' }], reply: 'OK! 👍' },
        tiles: ['please', 'Juice,', 'Yes,', '.', 'Water,', 'thanks'], rule: said(`(?:${choose('water')})|(?:${choose('juice')})`, 'Water, please.', 'Juice, please.'),
        variants: [...chooseMistakes('water', '', 'Water, please.', 'Juice or water? — Water, please.', ['water', 'juice']), other('Water, please.', ex('Water, please. / Juice, please.', 'Seçim sualına seçdiyin şeyin adı ilə cavab verirsən.', 'Water, please. — su, zəhmət olmasa.', 'Juice or water? — Water, please.'))],
      },
    },
    {
      type: 'voice', id: 'u6d1_c11', speaker: 'F', number: 12, title: 'Səslə cavab', why: 'Nəzakətlə imtina etdin: No, thanks.', hint: 'Tək No demə — sonuna “sağ ol” əlavə et.',
      prompt: '{F} sənə şirə təklif edir. Sən şirə istəmirsən.\nNəzakətlə cavab ver.', audio: 'Juice?', reply: 'OK!',
      rule: said(NO_THANKS, 'No, thanks.', 'No, thank you.'),
      variants: [...noMistakes('Juice? — No, thanks.'), other('No, thanks.', ex('No, thanks.', 'İstəmədiyin təklifə No, thanks. deyirsən.', 'No, thanks. — yox, sağ ol.', 'Juice? — No, thanks.'))],
      review: {
        speaker: 'G', title: 'Səslə cavab', why: 'Nəzakətlə imtina etdin: No, thanks.', hint: 'Tək No demə — sonuna “sağ ol” əlavə et.',
        prompt: 'Ofisdə {G} sənə qəhvə təklif edir. Sən qəhvə istəmirsən.\nNəzakətlə cavab ver.', audio: 'Coffee?', reply: 'OK!',
        rule: said(NO_THANKS, 'No, thanks.', 'No, thank you.'),
        variants: [...noMistakes('Coffee? — No, thanks.'), other('No, thanks.', ex('No, thanks.', 'İstəmədiyin təklifə No, thanks. deyirsən.', 'No, thanks. — yox, sağ ol.', 'Coffee? — No, thanks.'))],
      },
    },
  ],
  result: {
    done: ['Dərs 1 tamamlandı', 'Artıq çay, yoxsa qəhvə — seçir və nəzakətlə “yox, sağ ol” deyirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Seçim sualını anlamaq və söhbətə uyğun cavab tapmaq', tasks: ['u6d1_c04', 'u6d1_c08', 'u6d1_c09'] },
      { group: 'Danışıq', text: 'Əşyanı qaytarmaq, içki seçmək və nəzakətlə imtina etmək', tasks: ['u6d1_c02', 'u6d1_c06', 'u6d1_c11'] },
      { group: 'Yazı', text: 'Mesajla nə istədiyini yazmaq', tasks: ['u6d1_c10'] },
    ],
    closing: 'Növbəti dərs — nəyi sevdiyini və sevmədiyini demək.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Tea or coffee?', translation: 'Çay, yoxsa qəhvə?', example: '{NE:F}, tea or coffee?', exampleAz: 'Tessa, çay, yoxsa qəhvə?', usageNote: 'or — “yoxsa”: seçim sualı. coffee — “kofi”.', pronunciation: '/ti ɔr ˈkɔfi/', teachCard: 'u6d1_c03' },
    { word: 'Coffee, please.', translation: 'Qəhvə, zəhmət olmasa.', example: 'Tea or coffee? — Coffee, please.', exampleAz: 'Çay, yoxsa qəhvə? — Qəhvə, zəhmət olmasa.', usageNote: 'Seçim sualına şeyin adı + please.', pronunciation: '/ˈkɔfi pliz/', teachCard: 'u6d1_c05' },
    { word: 'No, thanks.', translation: 'Yox, sağ ol.', example: 'Tea? — No, thanks.', exampleAz: 'Çay? — Yox, sağ ol.', usageNote: 'Nəzakətli imtina. No, thank you. də olur.', pronunciation: '/noʊ θæŋks/', teachCard: 'u6d1_c07' },
    { word: 'water', translation: 'su', reading: 'uotır', example: '{NE:F}, water? — No, thanks.', exampleAz: 'Tessa, su? — Yox, sağ ol.', usageNote: 'w — “u” kimi: uotır (“vater” yox).', pronunciation: '/ˈwɔtər/', teachCard: 'u6d1_c09' },
    { word: 'juice', translation: 'şirə', reading: 'cus', example: 'Coffee or juice? — Juice, please.', exampleAz: 'Qəhvə, yoxsa şirə? — Şirə, zəhmət olmasa.', usageNote: 'j — “c”, ui — uzun “u”: cus.', pronunciation: '/dʒus/', teachCard: 'u6d1_c10' },
  ],
};

// Müəllim izahı: a choice question (or) is answered with the chosen thing, not Yes/No; No, thanks. is the polite “no”.
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u6d1_c07', card: {
    type: 'explain', id: 'u6d1_c07t', number: 0,
    lead: 'Tea or coffee? — hə/yox sualı deyil, seçim sualıdır.', focus: 'or',
    sections: [
      { title: 'Seçdiyini de', text: 'or — “yoxsa”. Cavabda Yes demirsən: seçdiyin şeyin adını deyirsən, sonda please.', pairs: [{ en: 'Tea, please.', az: 'Çay, zəhmət olmasa.' }, { en: 'Coffee, please.', az: 'Qəhvə, zəhmət olmasa.' }] },
      { title: 'İstəmirsənsə', text: 'Tək No quru səslənir. Təklifi nəzakətlə belə qaytarırsan:', pairs: [{ en: 'No, thanks.', az: 'Yox, sağ ol.', tag: 'Nəzakətli' }, { en: 'No.', az: 'Yox.', tag: 'Quru' }] },
    ],
    attention: '“Tea or coffee? — Yes, please.” olmur: seçim sualına seçdiyin şeylə cavab verilir.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u6d1_c07t: { title: 'Seçim sualına necə cavab verim?', eg: 'Tea or coffee? — Coffee, please.', topic: 'polite' },
};
