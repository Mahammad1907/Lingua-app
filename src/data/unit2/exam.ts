// Bölmə 2 imtahanı (exam: true — Kömək və ipucu yoxdur, Təkrar turu yoxdur, keçid ≥70 %).
// Hər xəritə dərsindən ən azı bir tapşırıq; dinlə + oxu + yaz + danış; yeni söz yoxdur.
import type { DesignLesson } from '../designLessonTypes';
import type { Variant } from '../designLessonTypes';
import { ex, exact, goal, other, pick } from '../unit1/build';
import { AGE_MISTAKES, AGE, AGE_RETURN, EMAIL, NAME, notices, own, PHONE, PHONE_MISTAKES, resultTexts } from './shared';

/** Phone number and e-mail in one message, in either order (exam stage 1, owner 15 Dec 2026). */
const inner = (p: string) => p.slice(1, -1);
/** Own age plus a return question; also without “I'm” (“Twenty-five. And you?”), as AGE accepts it. */
const AGE_ASK_BACK = String.raw`${AGE_RETURN}|(?=[\s\S]*\b(?:and\s+you|how\s+old\s+are\s+you)\s*\??\s*$)${AGE.replace(/\$$/, '')}(?:\s*how\s+old\s+are\s+you\s*\??)?$`;
const PHONE_EMAIL = String.raw`^(?:(?:hi|hello|ok)[,!.]?\s*)?(?:(?:${inner(PHONE)})[\s,;]*(?:and\s+)?(?:${inner(EMAIL)})|(?:${inner(EMAIL)})[\s,;]*(?:and\s+)?(?:${inner(PHONE)}))$`;

const asWords = (address: string, words: string): Variant => ({
  match: { words: [words] }, short: 'Sözlər yox, işarələr yaz: @ və nöqtə.',
  explain: ex(address, '“at” @ ilə, “dot” nöqtə ilə yazılır.', 'at — @; dot — nöqtə.', "It's N-A-D-I-A at mail dot com."),
});

export const exam: DesignLesson = {
  id: 'a1_en_b2_exam', order: 37, unit: 2, exam: true, title: 'Bölmə 2 imtahanı', section: 'Şəxsi məlumat',
  notices,
  cards: [
    {
      type: 'intro', id: 'u2x_c01', badge: 'Bölmə 2 imtahanı', subtitle: 'Kömək yoxdur. Keçməsən, səhv bacarıqlar təkrara düşür və imtahanı yenidən verə bilərsən.', start: 'İmtahana başla',
      goals: [
        { icon: 'chat', text: 'Rəqəmləri, hərfləri və şəxsi məlumatı eşidib anlayıram.' },
        { icon: 'wave', text: 'Nömrəmi və yaşımı deyir, hərf-hərf deməyi xahiş edirəm.' },
        { icon: 'bye', text: 'Formanı doldurur, e-poçtumu və eşitdiyim ünvanı yazıram.' },
      ],
    },
    {
      type: 'write', id: 'u2x_c02', number: 2, keypad: true, title: 'Nömrəni yığ', why: 'four, nine, zero, seven — 4907.',
      prompt: 'Eşitdiyin rəqəmləri yığ.', audio: 'Four, nine, zero, seven.', placeholder: 'Daxili nömrə',
      rule: exact('4907'),
      variants: [other('Rəqəmləri bir-bir dinlə.', ex('4907', 'Səsdə dörd rəqəm var: four, nine, zero, seven.', 'Four, nine, zero, seven. — 4907; Four, zero, nine, seven. — 4097.', 'Four, nine, zero, seven.'))],
    },
    {
      type: 'voice', id: 'u2x_c03', number: 3, title: 'Nömrəni de', why: 'Nömrəni rəqəm-rəqəm dedin.',
      prompt: 'İdman zalının qəbulu soruşur: “What\'s your phone number?”\nÖz nömrəni de (istəsən, uydurma).', audio: "What's your phone number?", reply: 'Thank you!',
      rule: own(PHONE, "It's zero five zero, three two one, four five, six seven."),
      variants: [...PHONE_MISTAKES, other("It's + nömrə.", ex("It's zero five zero, three two one, four five, six seven.", 'Nömrəni “It’s” ilə başla və rəqəmləri bir-bir de.', "What's your phone number? — It's 050…", "What's your phone number? — It's oh five five…"))],
    },
    {
      type: 'two', id: 'u2x_c04', number: 4, title: 'Formanı doldur', why: 'Formanı öz məlumatınla doldurdun.', scenes: ['u2/form-library'],
      prompt: 'Kitabxananın qeydiyyat masasındasan.\nVərəqi öz məlumatınla doldur (istəsən, uydurma).', form: { title: 'Kitabxana', subtitle: 'Yeni oxucu' },
      fields: [
        { id: 'u2x_c04b', label: 'Last name', placeholder: 'Soyadını yaz', rule: own(NAME, 'Mammadova'), purpose: 'soyadını yazmaq', empty: 'Soyadını da yaz.' },
        { id: 'u2x_c04a', label: 'First name', placeholder: 'Adını yaz', rule: own(NAME, '[ad]'), purpose: 'adını yazmaq', empty: 'Adını da yaz.' },
        { id: 'u2x_c04c', label: 'Phone number', placeholder: 'Nömrəni yaz', rule: own(PHONE, '050 321 45 67'), purpose: 'nömrəni yazmaq', empty: 'Nömrəni də yaz.' },
        { id: 'u2x_c04d', label: 'Email', placeholder: 'E-poçtunu yaz', rule: own(EMAIL, 'nadia@mail.com'), purpose: 'e-poçtunu yazmaq', empty: 'E-poçtunu da yaz.' },
      ],
      variants: [
        { field: 'u2x_c04b', match: { other: true }, explain: ex('Mammadova', 'Bu sətirdə yalnız soyadın lazımdır.', 'Last name — soyadın; First name — adın.', 'My last name is Mammadova.') },
        { field: 'u2x_c04a', match: { other: true }, explain: ex('[ad]', 'Bu sətirdə yalnız adın lazımdır.', 'First name — adın; Last name — soyadın.', 'My first name is [ad]') },
        { field: 'u2x_c04c', match: { other: true }, explain: ex('050 321 45 67', 'Bu sətirdə nömrənin rəqəmləri lazımdır.', 'Phone number — nömrən; Email — e-poçtun.', "It's zero five zero, three two one, four five, six seven.") },
        { field: 'u2x_c04d', match: { other: true }, explain: ex('nadia@mail.com', 'Ünvanda @ və nöqtə olur, söz yox.', 'at — @; dot — nöqtə.', "It's N-A-D-I-A at mail dot com.") },
      ],
    },
    {
      type: 'choice', id: 'u2x_c05', number: 5, title: 'Dinlə və anla', why: '“Is that right?” — düzdür?',
      prompt: 'Yoldaşın nömrəni yazıb sənə oxuyur.\nO nə edir?', audio: 'Zero five five, two one nine, oh three, eight eight. Is that right?',
      options: ['Nömrəni yoxlayır.', 'Nömrəni soruşur.', 'Yavaş danışmağı xahiş edir.'], answer: 'Nömrəni yoxlayır.',
      variants: [
        pick('Nömrəni soruşur.', 'Nömrəni artıq deyir — indi yoxlayır.', ex('Nömrəni yoxlayır.', 'O, nömrəni təkrar edir və “Is that right?” soruşur.', "What's your phone number? — soruşur; Is that right? — yoxlayır.", 'Zero five five… Is that right?')),
        pick('Yavaş danışmağı xahiş edir.', 'Səsdə “slowly” yoxdur.', ex('Nömrəni yoxlayır.', 'Səsdə “Is that right?” var, “More slowly, please” yox.', 'Is that right? — yoxlama; More slowly, please. — xahiş.', 'Zero five five… Is that right?')),
      ],
    },
    {
      type: 'write', id: 'u2x_c06', number: 6, letters: ['J', 'F', 'K', 'G', 'E', 'Y'], title: 'Hərfləri tut', why: 'J-F-K — Nyu-York hava limanı.',
      prompt: 'Eşitdiyin hərflərə toxun.', audio: 'J, F, K.', placeholder: 'Şəhər kodu',
      rule: exact('JFK'),
      variants: [other('Hərfləri bir-bir dinlə.', ex('JFK', 'Səsdə “cey, ef, key” deyilir.', 'J — cey; G — ci.', 'J, F, K.'))],
    },
    {
      type: 'write', id: 'u2x_c07', number: 7, title: 'Dinlə və yaz', why: 'T-A-double L-I-double N — Tallinn.',
      prompt: 'Şəhərin adını yaz.', audio: "It's T-A-double L-I-double N.", placeholder: 'Şəhər',
      rule: exact('Tallinn'),
      variants: [other('Hərfləri yoxla.', ex('Tallinn', '“double L” — LL, “double N” — NN.', 'double L — LL; double N — NN.', "It's T-A-double L-I-double N."))],
    },
    {
      type: 'voice', id: 'u2x_c08', number: 8, title: 'Hərf-hərf soruş', why: 'Hərf-hərf deməyi xahiş etdin.',
      prompt: 'Sən resepsiyaçısan: qonaq şəhərini deyir, amma yazılışını bilmirsən.\nHərf-hərf deməsini xahiş et.', audio: "It's Tbilisi.", reply: "It's T-B-I-L-I-S-I.",
      rule: goal(['askSpell'], ['Can you spell it, please?', 'How do you spell it?']),
      variants: [other('Can you spell it, please?', ex('Can you spell it, please?', 'Yazılışını bilmirsən — hərf-hərf deməsini xahiş edirsən.', 'Can you spell it, please? — hərf-hərf; Say that again, please. — bir də.', 'Tbilisi? Can you spell it, please?'))],
    },
    {
      type: 'write', id: 'u2x_c09', number: 9, keypad: true, title: 'Nömrəni yığ', why: 'oh — sıfır; nömrəni rəqəm-rəqəm yığdın.',
      prompt: 'Eşitdiyin rəqəmləri yığ.', audio: "It's oh seven seven, three oh two, one five, nine nine.", placeholder: 'Telefon nömrəsi',
      rule: exact('0773021599'),
      variants: [other('Rəqəmləri bir-bir yoxla.', ex('0773021599', '“oh” sıfırdır; nömrə rəqəm-rəqəm deyilir.', "It's oh seven seven… — 077; It's seven seven… — 77.", "It's oh seven seven, three oh two, one five, nine nine."))],
    },
    {
      type: 'choice', id: 'u2x_c10', number: 10, title: 'Sözü tamamla', why: '-ova ilə bitən soyad qadınındır — Ms.',
      prompt: 'Kursun yeni müəlliminin soyadı Hasanova.\nQonşu tələbə ona salam verir. Hansı söz çatmır?', gap: { voice: 'strangerM', before: 'Hello,', after: 'Hasanova!' },
      options: ['Mr.', 'Ms.', 'first'], answer: 'Ms.',
      variants: [
        pick('Mr.', '“Mr.” kişiyə deyilir.', ex('Ms.', 'Hasanova — qadın soyadıdır, ona “Ms.” deyilir.', 'Mr. Hasanov — kişi; Ms. Hasanova — qadın.', 'Hello, Ms. Hasanova!')),
        pick('first', '“first” ad sözündədir: first name.', ex('Ms.', 'Salam verəndə soyaddan əvvəl “Ms.” və ya “Mr.” gəlir.', 'Hello, Ms. Hasanova! — müraciət; first name — ad.', 'Hello, Ms. Hasanova!')),
      ],
    },
    {
      type: 'write', id: 'u2x_c11', number: 11, title: 'Mesaj yaz', why: 'Nömrəni və e-poçtunu yazdın.',
      prompt: 'Yeni iş yoldaşı yazır.\nOna cavab yaz (istəsən, uydurma).', placeholder: 'Mesajını yaz',
      chat: { partner: 'Yeni iş yoldaşı', from: 'other', voice: 'strangerF', lines: [{ from: 'other', voice: 'strangerF', text: 'Phone number and email, please.' }] },
      rule: own(PHONE_EMAIL, "It's 050 321 45 67. It's nadia@mail.com."),
      variants: [
        { match: { pattern: EMAIL }, short: 'Nömrəni də yaz.', explain: ex("It's 050 321 45 67. It's nadia@mail.com.", 'Səndən iki şey istəyir: nömrə (phone number) və e-poçt (email).', 'Phone number — nömrə; Email — e-poçt.', 'Phone number and email, please.'), kind: 'missing' },
        { match: { pattern: PHONE }, short: 'E-poçtunu da yaz.', explain: ex("It's 050 321 45 67. It's nadia@mail.com.", 'Səndən iki şey istəyir: nömrə (phone number) və e-poçt (email).', 'Phone number — nömrə; Email — e-poçt.', 'Phone number and email, please.'), kind: 'missing' },
        other('050 321 45 67 və ad@mail.com', ex("It's 050 321 45 67. It's nadia@mail.com.", 'Nömrəni rəqəmlə yaz; e-poçtda “at” yox, @; “dot” yox, nöqtə yazılır.', 'at — @; dot — nöqtə.', "It's N-A-D-I-A at mail dot com.")),
      ],
    },
    {
      type: 'choice', id: 'u2x_c12', number: 12, title: 'Dinlə və seç', why: '“fourteen” — 14, vurğu sonda.',
      prompt: 'İdman zalında qəbul dostunun dolabının nömrəsini deyir.\nHansı nömrədir?', audio: 'Fourteen.',
      options: ['40', '4', '14'], answer: '14',
      variants: [
        pick('40', '“forty” — 40, vurğu əvvəldə.', ex('14', 'Səsdə four-TEEN deyilir, vurğu sondadır.', 'four-TEEN — 14; FOR-ty — 40.', 'Fourteen.')),
        pick('4', '“four” — 4; səsdə “teen” də var.', ex('14', 'Sözün sonunda “teen” var — bu, 14-dür.', 'four — 4; fourteen — 14.', 'Fourteen.')),
      ],
    },
    {
      type: 'voice', id: 'u2x_c13', number: 13, title: 'Yaşını de, geri soruş', why: 'Yaşını dedin və onun yaşını soruşdun.',
      prompt: 'İdman zalında məşqçi yaşını soruşur.\nYaşını de (istəsən, istənilən yaş) və onun da yaşını soruş.', audio: 'How old are you?',
      rule: own(AGE_ASK_BACK, "I'm twenty-five. And you?", "I'm 25. How old are you?"),
      variants: [...AGE_MISTAKES,
        { match: { pattern: AGE }, short: 'Onun da yaşını soruş.', explain: ex("I'm twenty-five. And you?", 'Yaşını dedin; indi sualı ona qaytar.', "And you? — bəs sən?; How old are you? — neçə yaşın var?", "I'm thirty. And you?"), kind: 'missing' },
        other("I'm + yaş. And you?", ex("I'm twenty-five. And you?", 'Yaş “I’m” ilə deyilir, sonra sual qaytarılır: And you?', "I'm twenty-five. — yaşım; And you? — bəs sən?", "I'm twenty-five. And you?"))],
    },
    {
      type: 'match', id: 'u2x_c14', number: 14, title: 'Kim nə dedi?', why: 'Hər sualın mənasını tapdın.',
      prompt: 'Qeydiyyat masasında eşitdiklərin.\nHər cümləyə mənasını qoş.',
      rows: [{ en: "What's your email?", az: 'E-poçtun nədir?', from: 'other', voice: 'strangerF' }, { en: 'How do you spell it?', az: 'Hərf-hərf necə yazılır?', from: 'other', voice: 'strangerM' }, { en: "What's your last name?", az: 'Soyadın nədir?', from: 'other', voice: 'strangerM2' }],
      extra: ['Neçə yaşın var?'],
      variants: [other('Bir cümlənin mənası yerində deyil.', ex("What's your email? — E-poçtun nədir?; How do you spell it? — Hərf-hərf necə yazılır?; What's your last name? — Soyadın nədir?", 'E-poçt, hərflər və soyad fərqli suallardır.', "What's your email? — e-poçt; What's your last name? — soyad.", 'How do you spell it?'))],
    },
    {
      type: 'write', id: 'u2x_c15', number: 15, title: 'Dinlə və yaz', why: 'aliyeva@mail.com — hərflər, @ və nöqtə.',
      prompt: 'E-poçt ünvanını yaz.', audio: "It's A-L-I-Y-E-V-A at mail dot com.", placeholder: 'E-poçt ünvanı',
      rule: exact('aliyeva@mail.com'),
      variants: [asWords('aliyeva@mail.com', 'aliyeva at mail dot com'), other('Ünvanı yoxla.', ex('aliyeva@mail.com', 'Hərflər A-L-I-Y-E-V-A, sonra @, mail, nöqtə, com.', 'at — @; dot — nöqtə.', "It's A-L-I-Y-E-V-A at mail dot com."))],
    },
    {
      type: 'match', mode: 'order', id: 'u2x_c16', number: 16, title: 'Söhbəti sırala', why: 'Qeydiyyat söhbəti düz sıradadır.',
      prompt: 'Qeydiyyat masasında.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: "Hello! What's your phone number?", from: 'other', voice: 'strangerF' }, { en: '2', az: "It's zero five zero, two two one, four eight, three six.", from: 'other', voice: 'strangerM' }, { en: '3', az: 'Zero five zero, two two one, four eight, three six. Is that right?', from: 'other', voice: 'strangerF' }, { en: '4', az: "Yes, that's right. Thank you!", from: 'other', voice: 'strangerM' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Hello! What's your phone number? → It's zero five zero… → Is that right? → Yes, that's right. Thank you!", 'Sual, nömrə, yoxlama, sonra təsdiq.', "Is that right? — yoxlama; Yes, that's right. — təsdiq.", "What's your phone number?"))],
    },
  ],
  result: {
    done: ['Bölmə 2 imtahanı bitdi', 'Rəqəmləri, hərfləri, telefon nömrəsini, e-poçtu, formanı və yaşı bir yerdə yoxladın.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Rəqəmlər', text: 'Eşitdiyin nömrəni yığmaq, 14 ilə 40-ı ayırmaq', tasks: ['u2x_c02', 'u2x_c09', 'u2x_c12'] },
      { group: 'Telefon', text: 'Öz nömrəni demək və nömrənin yoxlanmasını anlamaq', tasks: ['u2x_c03', 'u2x_c05', 'u2x_c16'] },
      { group: 'Hərflər', text: 'Eşitdiyin şəhər kodunu tanımaq', tasks: ['u2x_c06'] },
      { group: 'Hərf-hərf', text: 'Hərf-hərf deyiləni yazmaq və hərf-hərf soruşmaq', tasks: ['u2x_c07', 'u2x_c08'] },
      { group: 'Forma', text: 'Formanı doldurmaq, ad və soyadı ayırmaq, Mr. və Ms.-i işlətmək', tasks: ['u2x_c04', 'u2x_c10', 'u2x_c14'] },
      { group: 'E-poçt', text: 'E-poçtunu yazmaq və eşitdiyin ünvanı yazmaq', tasks: ['u2x_c11', 'u2x_c15'] },
      { group: 'Yaş', text: 'Yaşını demək', tasks: ['u2x_c13'] },
    ],
    closing: 'Təbriklər! Bölmə 2-nin bacarıqlarını yoxladın.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [],
};
