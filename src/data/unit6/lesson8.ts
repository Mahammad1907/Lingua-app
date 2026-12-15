// Bölmə 6 · Dərs 8 — Bölmə söhbəti: bazar günü dil kafesində {F} ilə. Yeni söz yoxdur, Müəllim izahı kartı yoxdur.
// docs/BOLME_6_XERITESI.md. {F} acıb, kafedə seçim edirsiniz, sifariş verirsiniz, yeməyi tərifləyirsiniz; axşam {G} və {F} yazır.
// Götürür → Əlavə edir: Dərs 1–7 bir söhbətdə — seçim sualı (D1), like / don't like (D2–3), acam / susamışam (D4),
// Anything else? / That's all (D5), It's delicious! / I'm full. (D6), favorite (D7). Yeni olan yalnız birləşmədir.
// Ekranlar: dinləmə (c03), səslə cavab (c04, c06, c08, c11), Söhbəti tamamla (c05), Canlı söhbət (c07), cavab seç (c09),
// söhbəti sırala (c10), mesaj (c12), iki mesaj (c13).
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { forField } from '../unit4/shared78';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { LEAD, NAMES, SECTION, TAIL, like, v, yesIDo } from './shared';

const AM = String.raw`(?:i'm|i\s+am)\s+(?:really\s+)?`;
const END = String.raw`(?:[,\s]+${NAMES})?\s*[.!?]*$`;
const FAV = String.raw`favou?rite`;
/** “Tea, please.”, “A tea, please.”, “Can I have a tea, please?” */
const choose = (thing: string) =>
  String.raw`${LEAD}(?:(?:can|could)\s+i\s+have\s+(?:a\s+)?${thing}(?:[,\s]+please)?|(?:a\s+)?${thing}(?:[,\s]+(?:please|thanks|thank\s+you))?)${END}`;
/** “Can I have a sandwich, please?”, “Yes, a sandwich, please.” */
const haveA = (thing: string) =>
  String.raw`${LEAD}(?:(?:yes|sure|ok(?:ay)?)[,!.]?\s*(?:please[,!.]?\s*)?)?(?:(?:and\s+)?(?:please[,!.]?\s*)?(?:can|could)\s+i\s+have\s+(?:a\s+)?${thing}(?:[,\s]+please)?|(?:and\s+)?(?:a\s+)?${thing}(?:[,\s]+please)?)${END}`;
const IT_IS = String.raw`(?:it's|it\s+is)\s+(?:really\s+)?(?:delicious|great)`;
/** “Yes, I do. It's delicious!”, “Yes! It's delicious!”, “It's delicious!” */
const YES_DELICIOUS = String.raw`${LEAD}(?:yes[,!.]?\s*(?:i\s+do[,!.]?\s*)?(?:i\s+(?:really\s+)?like\s+it[,!.]?\s*)?)?${IT_IS}${TAIL}`;
/** “No, thanks. I'm full.”, “I'm full, thanks.” */
const FULL = String.raw`${LEAD}(?:(?:(?:it's|it\s+is)\s+(?:really\s+)?delicious)[,!.]?\s*)?(?:(?:no|sorry)[,!.]?\s*)?(?:(?:thanks|thank\s+you)[,!.]?\s*)?${AM}full(?:[,!.]?\s*(?:thanks|thank\s+you))?(?:[,!.]?\s*(?:(?:it's|it\s+is)\s+(?:really\s+)?delicious))?${TAIL}`;
/** “My favorite drink is tea.” (any drink); “Tea! My favorite drink is tea.” */
const MY_DRINK = String.raw`${LEAD}(?:\p{L}+[!.]\s*)?my\s+${FAV}\s+drink\s+is\s+\p{L}+(?:\s+\p{L}+)?(?:[,!.]?\s*(?:and\s+you|(?:what's|what\s+is)\s+your\s+${FAV}\s+(?:food|drink))\s*\?*)?${END}`;
const WHATS_FOOD = String.raw`${LEAD}(?:(?:and\s+you\s*\?|ok(?:ay)?[,!.]?)\s*)?(?:what's|what\s+is)\s+your\s+${FAV}\s+food(?:[,\s]+\p{L}+)?\s*\?*$`;

const fullMistakes = (model: string, example: string): Variant[] => [
  v(String.raw`\bi\s+(?:have\s+)?full\b`, 'Doymuşam — I’m full.', model, 'full “tox” deməkdir; “-am” hissəsini I’m verir, have yox.', "I'm full. — düzdür; I full. — olmur.", example, 'be'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?no\s*[.!]*$`, 'Yalnız “No.” quru səslənir: No, thanks. I’m full.', model, 'Nəzakətlə imtina: No, thanks. və səbəb — I’m full.', "No, thanks. I'm full.", example, 'polite'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)\b`, 'Sən doymusan, daha istəmirsən: No, thanks.', model, 'Yes desən, sənə yenə yemək gətirəcəklər.', "No, thanks. I'm full.", example, 'situation'),
  v(String.raw`\bhungry\b`, 'Sən doymusan: full. hungry — ac.', model, 'full — tox; hungry — ac.', "I'm full. — doymuşam; I'm hungry. — acmışam.", example, 'meaning'),
];

export const lesson8: DesignLesson = {
  id: 'a1_en_b6_d8', order: 97, unit: 6, number: 8, title: 'Bölmə söhbəti', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6d8_c01', badge: SECTION, subtitle: 'Bazar günüdür. {F} ilə dil kafesində görüşürsən. İkiniz də acmısınız.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Kafedə seçim edir, sifariş verirəm.' },
        { icon: 'wave', text: 'Nəyi sevdiyimi deyir, yeməyi tərifləyirəm.' },
        { icon: 'bye', text: 'Axşam mesajla danışığı davam etdirirəm.' },
      ],
    },
    {
      type: 'teach', id: 'u6d8_c02', number: 2, title: 'Kafedə {F} ilə',
      lead: 'Bu gün bu cümlələr lazım olacaq. Hər cümləni dinlə:',
      phrases: [
        { en: 'Coffee or tea?', az: 'Qəhvə, yoxsa çay?' },
        { en: "I don't like milk.", az: 'Südü sevmirəm.' },
        { en: 'Can I have a sandwich, please?', az: 'Bir sendviç ala bilərəm?' },
        { en: "That's all, thanks.", az: 'Bu qədər, sağ ol.' },
        { en: "It's delicious!", az: 'Çox dadlıdır!' },
        { en: 'My favorite drink is tea.', az: 'Ən sevdiyim içki çaydır.' },
      ],
      notes: ['Bu cümlələrin hamısını əvvəlki dərslərdə öyrəndin. İndi özün danışırsan.'],
    },
    {
      type: 'choice', id: 'u6d8_c03', heard: { who: 'F' }, number: 3, title: 'Dinlə və anla', why: '“I’m hungry. Are you hungry?” — acmışam, sən acmısan?', hint: 'hungry, thirsty, full — hansını eşidirsən?',
      prompt: '{F} kafeyə gəlir və sənə deyir.\n{F} nə deyir?', audio: "Hi! I'm hungry. Are you hungry?",
      options: ['Susamışam. Sən susamısan?', 'Acmışam. Sən acmısan?', 'Doymuşam. Sən doymusan?'], answer: 'Acmışam. Sən acmısan?',
      variants: [
        pick('Susamışam. Sən susamısan?', 'Susamışam — I’m thirsty. Səsdə hungry var.', ex('Acmışam. Sən acmısan?', 'hungry — ac; thirsty — susuz.', "I'm hungry. — acmışam; Are you hungry? — acmısan?", "I'm hungry. Are you hungry?"), 'hearing'),
        pick('Doymuşam. Sən doymusan?', 'Doymuşam — I’m full. Səsdə hungry var.', ex('Acmışam. Sən acmısan?', 'hungry — ac; full — tox.', "I'm hungry. — acmışam; I'm full. — doymuşam.", "I'm hungry. Are you hungry?"), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: '“I’m thirsty. Are you thirsty?” — susamışam, sən susamısan?', hint: 'hungry, thirsty, full — hansını eşidirsən?',
        prompt: 'Parkda gəzintidən sonra {B} sənə deyir.\n{B} nə deyir?', audio: "I'm thirsty. Are you thirsty?",
        options: ['Acmışam. Sən acmısan?', 'Doymuşam. Sən doymusan?', 'Susamışam. Sən susamısan?'], answer: 'Susamışam. Sən susamısan?',
        variants: [
          pick('Acmışam. Sən acmısan?', 'Acmışam — I’m hungry. Səsdə thirsty var.', ex('Susamışam. Sən susamısan?', 'thirsty — susuz; hungry — ac.', "I'm thirsty. — susamışam; Are you thirsty? — susamısan?", "I'm thirsty. Are you thirsty?"), 'hearing'),
          pick('Doymuşam. Sən doymusan?', 'Doymuşam — I’m full. Səsdə thirsty var.', ex('Susamışam. Sən susamısan?', 'thirsty — susuz; full — tox.', "I'm thirsty. — susamışam; I'm full. — doymuşam.", "I'm thirsty. Are you thirsty?"), 'hearing'),
        ],
      },
    },
    {
      type: 'voice', id: 'u6d8_c04', number: 4, title: 'Səslə cavab', why: 'Seçdiyin içkini dedin: Tea, please.', hint: 'Sualda or var — seçdiyin şeyi de, sonda please.',
      prompt: 'Kassada işçi səndən soruşur. Sən çay istəyirsən.\nCavab ver.', audio: 'Hello! Coffee or tea?', reply: 'Sure!',
      rule: said(choose('tea'), 'Tea, please.', 'Can I have a tea, please?'),
      variants: [
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b`, 'Bu, hə/yox sualı deyil — seçim sualıdır.', 'Tea, please.', 'or — “yoxsa”: cavabda seçdiyin şeyin adı gəlir.', 'Tea, please. — düzdür; Yes, please. — burada olmur.', 'Coffee or tea? — Tea, please.', 'reply'),
        v(String.raw`\bcoffee\b`, 'Sən çay istəyirsən: Tea, please.', 'Tea, please.', 'Tapşırıqda nə istədiyin yazılıb — onu seç.', 'Tea, please. — çay, zəhmət olmasa.', 'Coffee or tea? — Tea, please.', 'situation'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?please[,\s]+tea\b`, 'Başa düşüləndir, amma ingiliscə belə daha təbiidir: Tea, please.', 'Tea, please.', 'Qısa seçim cavabında əvvəl istədiyin şey, sonra please gəlir — belə daha təbii səslənir.', 'Tea, please. — təbii; Please, tea. — anlaşılır, amma az işlənir.', 'Coffee or tea? — Tea, please.', 'order'),
        other('Tea, please.', ex('Tea, please.', 'Seçim sualına seçdiyin şeylə cavab verirsən.', 'Tea, please. — çay, zəhmət olmasa.', 'Coffee or tea? — Tea, please.'))],
      review: {
        title: 'Səslə cavab', why: 'Seçdiyin içkini dedin: Juice, please.', hint: 'Sualda or var — seçdiyin şeyi de, sonda please.',
        prompt: 'Qatarda işçi səndən soruşur. Sən şirə istəyirsən.\nCavab ver.', audio: 'Water or juice?', reply: 'Here you go!',
        rule: said(choose('juice'), 'Juice, please.', 'Can I have a juice, please?'),
        variants: [
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b`, 'Bu, hə/yox sualı deyil — seçim sualıdır.', 'Juice, please.', 'or — “yoxsa”: cavabda seçdiyin şeyin adı gəlir.', 'Juice, please. — düzdür; Yes, please. — burada olmur.', 'Water or juice? — Juice, please.', 'reply'),
          v(String.raw`\bwater\b`, 'Sən şirə istəyirsən: Juice, please.', 'Juice, please.', 'Tapşırıqda nə istədiyin yazılıb — onu seç.', 'Juice, please. — şirə, zəhmət olmasa.', 'Water or juice? — Juice, please.', 'situation'),
          other('Juice, please.', ex('Juice, please.', 'Seçim sualına seçdiyin şeylə cavab verirsən.', 'Juice, please. — şirə, zəhmət olmasa.', 'Water or juice? — Juice, please.'))],
      },
    },
    {
      type: 'choice', id: 'u6d8_c05', number: 5, title: 'Söhbəti tamamla', why: '{F} südü sevmir: No, thanks. I don’t like milk.', hint: '“Sevmirəm” — I don’t like. am lazımdır?',
      prompt: 'İşçi {F:gen} qəhvəsinə süd tökmək istəyir. {F} südü sevmir.\nHansı cavab uyğundur?',
      dialog: [{ from: 'other', text: 'Milk?' }],
      gap: { speaker: 'F', before: '', after: '' },
      options: ["No, thanks. I'm not like milk.", "No, thanks. I don't like milk.", 'No, thanks. I not like milk.'], answer: "No, thanks. I don't like milk.",
      variants: [
        pick('No, thanks. I not like milk.', '“Sevmirəm” — I don’t like.', ex("No, thanks. I don't like milk.", 'like ilə “sevmirəm” deyəndə don’t gəlir.', "I don't like milk. — düzdür; I not like milk. — olmur.", "Milk? — No, thanks. I don't like milk."), 'do'),
        pick("No, thanks. I'm not like milk.", 'like ilə am gəlmir: I don’t like.', ex("No, thanks. I don't like milk.", 'I’m hungry — am; I like, I don’t like — am yox.', "I don't like milk. — düzdür; I'm not like milk. — olmur.", "Milk? — No, thanks. I don't like milk."), 'be'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{G} şəkəri sevmir: No, thanks. I don’t like sugar.', hint: '“Sevmirəm” — I don’t like. am lazımdır?',
        prompt: 'Ofisdə {B} {G:gen} çayına şəkər qoymaq istəyir. {G} şəkəri sevmir.\nHansı cavab uyğundur?',
        dialog: [{ from: 'B', text: 'Sugar?' }],
        gap: { speaker: 'G', before: '', after: '' },
        options: ['No, thanks. I not like sugar.', "No, thanks. I'm not like sugar.", "No, thanks. I don't like sugar."], answer: "No, thanks. I don't like sugar.",
        variants: [
          pick('No, thanks. I not like sugar.', '“Sevmirəm” — I don’t like.', ex("No, thanks. I don't like sugar.", 'like ilə “sevmirəm” deyəndə don’t gəlir.', "I don't like sugar. — düzdür; I not like sugar. — olmur.", "Sugar? — No, thanks. I don't like sugar."), 'do'),
          pick("No, thanks. I'm not like sugar.", 'like ilə am gəlmir: I don’t like.', ex("No, thanks. I don't like sugar.", 'I’m hungry — am; I like, I don’t like — am yox.', "I don't like sugar. — düzdür; I'm not like sugar. — olmur.", "Sugar? — No, thanks. I don't like sugar."), 'be'),
        ],
      },
    },
    {
      type: 'voice', id: 'u6d8_c06', number: 6, title: 'Səslə cavab', why: 'Nəzakətlə sendviç istədin.', hint: 'Başqa nəsə istəyirsən: Yes, + bir sendviç + please. Can I have… da olar.',
      prompt: 'İşçi çayını verir və soruşur. Sən acsan, bir sendviç də istəyirsən.\nSendviç istə.', audio: 'Here you go! Anything else?', reply: 'Sure!',
      rule: said(haveA('sandwich'), 'Can I have a sandwich, please?', 'Yes, a sandwich, please.'),
      variants: [
        v(String.raw`\bcan\s+i\s+(?:a|an)\s+`, 'have lazımdır: Can I have…?', 'Can I have a sandwich, please?', 'İstəyəndə Can I have…? deyirsən — have buraxılmır.', 'Can I have a sandwich, please? — düzdür; Can I a sandwich? — olmur.', 'Anything else? — Can I have a sandwich, please?', 'missing'),
        v(String.raw`\ban\s+sandwich\b`, 's samit səsdir: a sandwich.', 'Can I have a sandwich, please?', 'an sait səsdən əvvəl gəlir: an apple, an orange.', 'a sandwich — düzdür; an sandwich — olmur.', 'Anything else? — Yes, a sandwich, please.', 'article'),
        v(String.raw`\b(?:that's|that\s+is)\s+all\b|^(?:\p{L}+[,!.]?\s+)?no\b`, 'Sən sendviç də istəyirsən — onu de.', 'Can I have a sandwich, please?', 'That’s all — başqa heç nə istəmirsənsə deyilir.', 'Anything else? — Yes, a sandwich, please.', 'Anything else? — Yes, a sandwich, please.', 'situation'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Yes dedin. Nə istədiyini də de: a sandwich, please.', 'Yes, a sandwich, please.', 'Yes-dən sonra işçi nə istədiyini gözləyir.', 'Anything else? — Yes, a sandwich, please.', 'Anything else? — Yes, a sandwich, please.', 'missing'),
        other('Can I have a sandwich, please?', ex('Can I have a sandwich, please?', 'Başqa nəsə istəyirsənsə: Can I have…, please? və ya Yes, + şey + please.', 'Anything else? — Yes, a sandwich, please.', 'Anything else? — Can I have a sandwich, please?'))],
      review: {
        title: 'Səslə cavab', why: 'Nəzakətlə salat istədin.', hint: 'Başqa nəsə istəyirsən: Yes, + bir salat + please. Can I have… da olar.',
        prompt: 'Ofisin kafesində işçi qəhvəni verir və soruşur. Sən bir salat da istəyirsən.\nSalat istə.', audio: 'Your coffee! Anything else?', reply: 'Sure!',
        rule: said(haveA('salad'), 'Can I have a salad, please?', 'Yes, a salad, please.'),
        variants: [
          v(String.raw`\bcan\s+i\s+(?:a|an)\s+`, 'have lazımdır: Can I have…?', 'Can I have a salad, please?', 'İstəyəndə Can I have…? deyirsən — have buraxılmır.', 'Can I have a salad, please? — düzdür; Can I a salad? — olmur.', 'Anything else? — Can I have a salad, please?', 'missing'),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Yes dedin. Nə istədiyini də de: a salad, please.', 'Yes, a salad, please.', 'Yes-dən sonra işçi nə istədiyini gözləyir.', 'Anything else? — Yes, a salad, please.', 'Anything else? — Yes, a salad, please.', 'missing'),
          other('Can I have a salad, please?', ex('Can I have a salad, please?', 'Başqa nəsə istəyirsənsə: Can I have…, please? və ya Yes, + şey + please.', 'Anything else? — Yes, a salad, please.', 'Anything else? — Can I have a salad, please?'))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u6d8_c07', number: 7, title: 'Söhbət', why: '{F:gen} hər sualına uyğun cavab verdin.',
      prompt: 'Masada {F} sənə suallar verir.\nHər sualına uyğun cavabı seç.',
      rows: [{ en: 'Do you like apples?', az: 'Yes, I do.', from: 'F' }, { en: 'Are you thirsty?', az: 'Yes, I am.', from: 'F' }, { en: 'Water or juice?', az: 'Juice, please.', from: 'F' }],
      extra: ['Yes, I like.'],
      variants: [other('Bir cavab yerində deyil.', ex('Do you like apples? — Yes, I do.; Are you thirsty? — Yes, I am.; Water or juice? — Juice, please.', 'Do you…? — Yes, I do.; Are you…? — Yes, I am.; seçim sualına — seçdiyin şey.', 'Do you like apples? — Yes, I do.', 'Are you thirsty? — Yes, I am.'))],
      review: {
        title: 'Söhbət', why: '{G:gen} hər sualına uyğun cavab verdin.',
        prompt: '{G:gen} evində {G} sənə suallar verir.\nHər sualına uyğun cavabı seç.',
        rows: [{ en: 'Are you hungry?', az: "No, thanks. I'm full.", from: 'G' }, { en: "What's your favorite drink?", az: 'My favorite drink is tea.', from: 'G' }, { en: 'Do you like oranges?', az: "No, I don't.", from: 'G' }],
        extra: ['Yes, I do.'],
        variants: [other('Bir cavab yerində deyil.', ex("Are you hungry? — No, thanks. I'm full.; What's your favorite drink? — My favorite drink is tea.; Do you like oranges? — No, I don't.", 'Doymusansa — I’m full.; What’s your favorite…? — My favorite… is…; Do you like…? — No, I don’t.', "Are you hungry? — No, thanks. I'm full.", "What's your favorite drink? — My favorite drink is tea."))],
      },
    },
    {
      type: 'voice', id: 'u6d8_c08', speaker: 'F', number: 8, title: 'Səslə cavab', why: 'Razılaşdın və yeməyi təriflədin.', hint: 'Do you like…? — Yes, I do. Sonra tərif: “çox dadlıdır”.',
      prompt: '{F} sənin sendviçinə baxır və soruşur. Sendviç çox dadlıdır.\nRazılaş və tərif et.', audio: 'Do you like the sandwich?', reply: 'Great! 😄',
      rule: said(YES_DELICIOUS, "Yes, I do. It's delicious!", "It's delicious!"),
      variants: [
        v(String.raw`\b(?:it|this)\s+(?:really\s+)?delicious\b`, '’s lazımdır: It’s delicious!', "Yes, I do. It's delicious!", 'It’s = It is. “-dır” hissəsini is verir.', "It's delicious! — düzdür; It delicious. — olmur.", "Do you like the sandwich? — Yes, I do. It's delicious!", 'be'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+am\b`, 'Sual Do ilə başlayır — cavabda do: Yes, I do.', "Yes, I do. It's delicious!", 'Do you…? — Yes, I do.; Are you…? — Yes, I am.', 'Do you like the sandwich? — Yes, I do.', "Do you like the sandwich? — Yes, I do. It's delicious!", 'do'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*(?:i\s+do)?\s*[.!]*$`, 'Razılaşdın. Tərif də et: It’s delicious!', "Yes, I do. It's delicious!", 'Tapşırıq iki şey istəyir: razılaşmaq və tərifləmək.', "Yes, I do. It's delicious! — tam cavab.", "Do you like the sandwich? — Yes, I do. It's delicious!", 'missing'),
        other("Yes, I do. It's delicious!", ex("Yes, I do. It's delicious!", 'Razılaşırsan və yeməyi tərifləyirsən.', "It's delicious! — çox dadlıdır!", "Do you like the sandwich? — Yes, I do. It's delicious!"))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Razılaşdın və yeməyi təriflədin.', hint: 'Do you like…? — Yes, I do. Sonra tərif: “çox dadlıdır”.',
        prompt: '{B:gen} evində {B} şorba bişirib və soruşur. Şorba çox dadlıdır.\nRazılaş və tərif et.', audio: 'Do you like the soup?', reply: 'Great! 😄',
        rule: said(YES_DELICIOUS, "Yes, I do. It's delicious!", "It's delicious!"),
        variants: [
          v(String.raw`\b(?:it|this)\s+(?:really\s+)?delicious\b`, '’s lazımdır: It’s delicious!', "Yes, I do. It's delicious!", 'It’s = It is. “-dır” hissəsini is verir.', "It's delicious! — düzdür; It delicious. — olmur.", "Do you like the soup? — Yes, I do. It's delicious!", 'be'),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*(?:i\s+do)?\s*[.!]*$`, 'Razılaşdın. Tərif də et: It’s delicious!', "Yes, I do. It's delicious!", 'Tapşırıq iki şey istəyir: razılaşmaq və tərifləmək.', "Yes, I do. It's delicious! — tam cavab.", "Do you like the soup? — Yes, I do. It's delicious!", 'missing'),
          other("Yes, I do. It's delicious!", ex("Yes, I do. It's delicious!", 'Razılaşırsan və yeməyi tərifləyirsən.', "It's delicious! — çox dadlıdır!", "Do you like the soup? — Yes, I do. It's delicious!"))],
      },
    },
    {
      type: 'choice', id: 'u6d8_c09', speaker: 'F', number: 9, title: 'Cavabı seç', why: 'Nəzakətlə imtina etdin: No, thanks. I’m full.', hint: 'Daha istəmirsən. Nəzakətlə imtina və səbəb.',
      prompt: '{F} tort sifariş edib və sənə də təklif edir: “Cake?”\nSən artıq doymusan. Nə deyirsən?',
      options: ["Yes, please. I'm full.", "No, thanks. I'm full.", 'No, thanks. I full.'], answer: "No, thanks. I'm full.",
      variants: [
        pick("Yes, please. I'm full.", 'Sən doymusan, daha istəmirsən: No, thanks.', ex("No, thanks. I'm full.", 'Yes desən, sənə də tort gələcək.', "Cake? — No, thanks. I'm full.", "Cake? — No, thanks. I'm full."), 'situation'),
        pick('No, thanks. I full.', 'am lazımdır: I’m full.', ex("No, thanks. I'm full.", 'full “tox” deməkdir; “-am” hissəsini I’m verir.', "I'm full. — düzdür; I full. — olmur.", "Cake? — No, thanks. I'm full."), 'be'),
      ],
      review: {
        speaker: 'G', title: 'Cavabı seç', why: 'Nəzakətlə imtina etdin: No, thanks. I’m full.', hint: 'Daha istəmirsən. Nəzakətlə imtina və səbəb.',
        prompt: '{G:gen} nənəsi sənə yenə şorba qoymaq istəyir. {G} soruşur: “More soup?”\nSən artıq doymusan. Nə deyirsən?',
        options: ['No, thanks. I full.', "Yes, please. I'm full.", "No, thanks. I'm full."], answer: "No, thanks. I'm full.",
        variants: [
          pick("Yes, please. I'm full.", 'Sən doymusan, daha istəmirsən: No, thanks.', ex("No, thanks. I'm full.", 'Yes desən, sənə yenə şorba qoyacaqlar.', "More soup? — No, thanks. I'm full.", "More soup? — No, thanks. I'm full."), 'situation'),
          pick('No, thanks. I full.', 'am lazımdır: I’m full.', ex("No, thanks. I'm full.", 'full “tox” deməkdir; “-am” hissəsini I’m verir.', "I'm full. — düzdür; I full. — olmur.", "More soup? — No, thanks. I'm full."), 'be'),
        ],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u6d8_c10', number: 10, title: 'Söhbəti sırala', why: 'Seçim sualı, sifariş, “başqa nəsə?” və cavab düz sıradadır.', hint: 'Əvvəl işçi soruşur, sonra {F} sifariş verir.',
      prompt: '{F} kassada özünə qəhvə alır.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Coffee or tea?', from: 'other' }, { en: '2', az: 'Coffee, please. And a sandwich, please.', from: 'F' }, { en: '3', az: 'Sure. Anything else?', from: 'other' }, { en: '4', az: "That's all, thanks.", from: 'F' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Coffee or tea? → Coffee, please. And a sandwich, please. → Sure. Anything else? → That's all, thanks.", 'Əvvəl seçim sualı, sonra sifariş, sonra “başqa nəsə?”, sonda “bu qədər”.', 'Coffee or tea? — Coffee, please.', "Anything else? — That's all, thanks."))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, tərif, təklif və imtina düz sıradadır.', hint: 'Əvvəl {G} şorba haqqında soruşur, sonra yenə təklif edir; {B} doyub.',
        prompt: 'Restoranda {G} və {B} şam yeməyindədir.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: 'Do you like the soup?', from: 'G' }, { en: '2', az: "Yes! It's delicious!", from: 'B' }, { en: '3', az: 'More soup?', from: 'G' }, { en: '4', az: "No, thanks. I'm full.", from: 'B' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Do you like the soup? → Yes! It's delicious! → More soup? → No, thanks. I'm full.", 'Əvvəl sual və tərif, sonra təklif və imtina.', "Do you like the soup? — Yes! It's delicious!", "More soup? — No, thanks. I'm full."))],
      },
    },
    {
      type: 'voice', id: 'u6d8_c11', speaker: 'F', number: 11, title: 'Səslə cavab', why: 'Ən sevdiyin içkini dedin.', hint: 'My favorite + drink + is + içkinin adı. Hər içki olar.',
      prompt: '{F} qəhvəsini içir və soruşur. Ən sevdiyin içki hansıdır?\nÖz cavabını tam cümlə ilə de.', audio: "What's your favorite drink?", reply: 'Oh, nice!',
      rule: said(MY_DRINK, 'My favorite drink is tea.', 'My favorite drink is coffee.'),
      variants: [
        v(String.raw`\bmy\s+${FAV}\s+drink\s+(?!is\b)\p{L}`, 'is lazımdır: My favorite drink is…', 'My favorite drink is tea.', 'Azərbaycanca “-dır” şəkilçisidir; ingiliscə is ayrı söz kimi gəlir.', 'My favorite drink is tea. — düzdür; My favorite drink tea. — olmur.', "What's your favorite drink? — My favorite drink is tea.", 'be'),
        v(String.raw`\bmy\s+${FAV}\s+food\b`, 'Sual içki haqqındadır: drink.', 'My favorite drink is tea.', 'food — yemək; drink — içki.', 'My favorite drink is tea.', "What's your favorite drink? — My favorite drink is tea.", 'meaning'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:i\s+)?${FAV}\s+drink\b`, 'my lazımdır: My favorite…', 'My favorite drink is tea.', '“Ən sevdiyim” — mənim: my.', 'My favorite drink is tea. — düzdür.', "What's your favorite drink? — My favorite drink is tea.", 'possessive'),
        other('My favorite drink is tea.', ex('My favorite drink is tea.', 'My favorite + drink + is + ad.', 'My favorite drink is tea. — ən sevdiyim içki çaydır.', "What's your favorite drink? — My favorite drink is tea."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Ən sevdiyin içkini dedin.', hint: 'My favorite + drink + is + içkinin adı. Hər içki olar.',
        prompt: 'Ofisdə {B} soruşur. Ən sevdiyin içki hansıdır?\nÖz cavabını tam cümlə ilə de.', audio: "What's your favorite drink?", reply: 'Me too! 😄',
        rule: said(MY_DRINK, 'My favorite drink is coffee.', 'My favorite drink is tea.'),
        variants: [
          v(String.raw`\bmy\s+${FAV}\s+drink\s+(?!is\b)\p{L}`, 'is lazımdır: My favorite drink is…', 'My favorite drink is coffee.', 'Azərbaycanca “-dır” şəkilçisidir; ingiliscə is ayrı söz kimi gəlir.', 'My favorite drink is coffee. — düzdür; My favorite drink coffee. — olmur.', "What's your favorite drink? — My favorite drink is coffee.", 'be'),
          other('My favorite drink is coffee.', ex('My favorite drink is coffee.', 'My favorite + drink + is + ad.', 'My favorite drink is coffee. — ən sevdiyim içki qəhvədir.', "What's your favorite drink? — My favorite drink is coffee."))],
      },
    },
    {
      type: 'write', id: 'u6d8_c12', number: 12, title: 'Mesaj yaz', why: 'Yazdın: No, thanks. I’m full.', hint: 'Nəzakətlə imtina et, sonra doyduğunu yaz.',
      prompt: 'Axşamdır. Kafedən sonra {G} sənə yazır. Sən hələ toxsan.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi! I have soup and bread. Are you hungry? 🍲' }], reply: 'OK! 😄' },
      tiles: ['No,', 'thanks.', "I'm", 'full', '.', 'hungry', 'Yes,', 'have'], rule: said(FULL, "No, thanks. I'm full."),
      variants: [...fullMistakes("No, thanks. I'm full.", "Are you hungry? — No, thanks. I'm full."),
        other("No, thanks. I'm full.", ex("No, thanks. I'm full.", 'Nəzakətlə imtina edirsən və doyduğunu deyirsən.', "No, thanks. I'm full. — yox, sağ ol, doymuşam.", "Are you hungry? — No, thanks. I'm full."))],
      review: {
        title: 'Mesaj yaz', why: 'Yazdın: Yes, I am. I’m hungry.', hint: 'Sual Are ilə başlayır. Qısa cavabda am gəlir, sonra “acmışam”.',
        prompt: 'Günortadır. {B} sənə yazır. Sən çox acsan.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "I'm at the cafe. I have pizza! Are you hungry?" }], reply: 'Great! 😄' },
        tiles: ["I'm", 'Yes,', 'hungry', 'am.', 'I', '.', 'full', 'do.'], rule: said(String.raw`${LEAD}yes[,!.]?\s*(?:i\s+am(?:[,!.]?\s*${AM}hungry)?|${AM}hungry)${TAIL}`, "Yes, I am. I'm hungry.", 'Yes, I am.'),
        variants: [
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+do\b`, 'Sual Are ilə başlayır — cavabda am: Yes, I am.', "Yes, I am. I'm hungry.", 'Are you…? — Yes, I am.; Do you…? — Yes, I do.', 'Are you hungry? — Yes, I am.', "Are you hungry? — Yes, I am. I'm hungry.", 'be'),
          v(String.raw`\bfull\b`, 'Sən acsan: hungry. full — tox.', "Yes, I am. I'm hungry.", 'hungry — ac; full — tox.', "I'm hungry. — acmışam; I'm full. — doymuşam.", "Are you hungry? — Yes, I am. I'm hungry.", 'meaning'),
          other("Yes, I am. I'm hungry.", ex("Yes, I am. I'm hungry.", 'Are you…? sualına Yes, I am. ilə cavab verirsən.', "Yes, I am. I'm hungry. — hə, acmışam.", 'Are you hungry? — Yes, I am.'))],
      },
    },
    {
      type: 'two', id: 'u6d8_c13', number: 13, title: 'İki mesaj yaz', why: 'Kafeni bəyəndiyini yazdın və ən sevdiyi içkini soruşdun.', hint: 'Birinci mesaj Do you like…? sualına cavabdır. İkincidə What’s your… ilə soruş.',
      prompt: 'Gecə {F} evdən sənə yazır. Sən kafeni çox bəyəndin.\nİki mesaj yaz:\n1. Kafeni bəyəndiyini de.\n2. {F:abl} ən sevdiyi içkini soruş.',
      thread: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "Hi! I'm at home. 😊 Do you like the cafe?" }], pills: ['Bu gün · 21:30', '21:31'], replies: ['Me too! 😄', 'Coffee! ☕'] },
      fields: [
        { id: 'u6d8_c13a', label: 'Birinci mesaj', placeholder: 'Sevdiyini de', rule: said(`(?:${yesIDo('(?:the\\s+)?cafe')})|(?:${like('(?:the\\s+)?cafe')})|(?:${like('it')})|(?:${YES_DELICIOUS.replace('(?:delicious|great)', 'great')})`, 'Yes, I do.', 'I like the cafe.'), purpose: 'kafeni sevdiyini demək', empty: 'Birinci mesajı da yaz.' },
        { id: 'u6d8_c13b', label: 'İkinci mesaj', placeholder: 'Ən sevdiyi içkini soruş', rule: said(WHATS_FOOD.replace('food', 'drink'), "What's your favorite drink?"), purpose: 'ən sevdiyi içkini soruşmaq', empty: 'İkinci mesajı da yaz.' },
      ],
      variants: [
        forField('u6d8_c13a', { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+am\b` }, short: 'Sual Do ilə başlayır — cavabda do: Yes, I do.', explain: ex('Yes, I do.', 'Do you…? — Yes, I do.; Are you…? — Yes, I am.', 'Do you like the cafe? — Yes, I do.', 'Do you like the cafe? — Yes, I do.'), kind: 'do' }),
        forField('u6d8_c13a', { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+like\s*[.!]*$` }, short: 'Qısa cavab: Yes, I do. ya da tam: I like the cafe.', explain: ex('Yes, I do.', 'like-dan sonra nəyi sevdiyini de, ya da qısa: Yes, I do.', 'Yes, I do. — düzdür; Yes, I like. — olmur.', 'Do you like the cafe? — Yes, I do.'), kind: 'do' }),
        forField('u6d8_c13a', other('Yes, I do.', ex('Yes, I do.', 'Do you like…? sualına Yes, I do. ilə cavab verirsən.', 'Yes, I do. — hə, sevirəm.', 'Do you like the cafe? — Yes, I do.'))),
        forField('u6d8_c13b', { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?what\s+your\b` }, short: '’s lazımdır: What’s your…?', explain: ex("What's your favorite drink?", 'What’s = What is.', "What's your favorite drink? — düzdür; What your… — olmur.", "What's your favorite drink? — Coffee!"), kind: 'be' }),
        forField('u6d8_c13b', { match: { pattern: String.raw`\b(?:what's|what\s+is)\s+you\s+favou?rite\b` }, short: '“Sənin” — your: What’s your…?', explain: ex("What's your favorite drink?", 'you — “sən”, your — “sənin”.', "What's your favorite drink? — düzdür; What's you favorite… — olmur.", "What's your favorite drink? — Coffee!"), kind: 'possessive' }),
        forField('u6d8_c13b', { match: { pattern: String.raw`\bfood\b` }, short: 'Tapşırıq içkini soruşur: drink.', explain: ex("What's your favorite drink?", 'drink — içki; food — yemək.', "What's your favorite drink? — ən sevdiyin içki nədir?", "What's your favorite drink? — Coffee!"), kind: 'meaning' }),
        forField('u6d8_c13b', other("What's your favorite drink?", ex("What's your favorite drink?", 'Soruşanda: What’s your favorite + drink?', "What's your favorite drink? — ən sevdiyin içki nədir?", "What's your favorite drink? — Coffee!"))),
      ],
      review: {
        title: 'İki mesaj yaz', why: 'Şokoladı sevdiyini yazdın və ən sevdiyi yeməyi soruşdun.', hint: 'Birinci mesaj Do you like…? sualına cavabdır. İkincidə What’s your… ilə soruş.',
        prompt: 'Axşam {B} sənə yazır. Sən şokoladı sevirsən.\nİki mesaj yaz:\n1. Sevdiyini de.\n2. {B:abl} ən sevdiyi yeməyi soruş.',
        thread: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'I have chocolate! Do you like chocolate?' }], pills: ['Bu gün · 19:45', '19:46'], replies: ['Great! 😄', 'Soup! 🍲'] },
        fields: [
          { id: 'u6d8_c13a', label: 'Birinci mesaj', placeholder: 'Sevdiyini de', rule: said(`(?:${yesIDo('chocolate')})|(?:${like('chocolate')})`, 'Yes, I do.', 'I like chocolate.'), purpose: 'sevdiyini demək', empty: 'Birinci mesajı da yaz.' },
          { id: 'u6d8_c13b', label: 'İkinci mesaj', placeholder: 'Ən sevdiyi yeməyi soruş', rule: said(WHATS_FOOD, "What's your favorite food?"), purpose: 'ən sevdiyi yeməyi soruşmaq', empty: 'İkinci mesajı da yaz.' },
        ],
        variants: [
          forField('u6d8_c13a', other('Yes, I do.', ex('Yes, I do.', 'Do you like…? sualına Yes, I do. ilə cavab verirsən.', 'Yes, I do. — hə, sevirəm.', 'Do you like chocolate? — Yes, I do.'))),
          forField('u6d8_c13b', { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+)?what\s+your\b` }, short: '’s lazımdır: What’s your…?', explain: ex("What's your favorite food?", 'What’s = What is.', "What's your favorite food? — düzdür; What your… — olmur.", "What's your favorite food? — Soup!"), kind: 'be' }),
          forField('u6d8_c13b', other("What's your favorite food?", ex("What's your favorite food?", 'Soruşanda: What’s your favorite + food?', "What's your favorite food? — ən sevdiyin yemək nədir?", "What's your favorite food? — Soup!"))),
        ],
      },
    },
  ],
  result: {
    done: ['Dərs 8 tamamlandı', 'Bölmə 6-nın söhbəti bitdi: kafedə seçim edir, sifariş verir, tərifləyir və mesaj yazırsan.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Kafedə söhbəti anlamaq və düz cavabı seçmək', tasks: ['u6d8_c03', 'u6d8_c05', 'u6d8_c07', 'u6d8_c09', 'u6d8_c10'] },
      { group: 'Danışıq', text: 'Seçim etmək, sifariş vermək, tərifləmək, sevdiyini demək', tasks: ['u6d8_c04', 'u6d8_c06', 'u6d8_c08', 'u6d8_c11'] },
      { group: 'Yazı', text: 'Mesajla təklifə cavab vermək və soruşmaq', tasks: ['u6d8_c12', 'u6d8_c13a', 'u6d8_c13b'] },
    ],
    closing: 'Növbəti — Bölmə 6 imtahanı.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [],
};

// Bölmə söhbətində izah kartı yoxdur.
export const explains: { after: string; card: ExplainCard }[] = [];
export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {};
