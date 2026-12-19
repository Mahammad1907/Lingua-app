// Bölmə 6 · Dərs 5 — Kafedə (Anything else? · That's all, thanks.)
// docs/BOLME_6_XERITESI.md. Günortadan sonra dil kafesindəsiniz. {B} də yeməyə gəlib; sifarişi dil kafesinin əməkdaşı götürür. Ertəsi gün
// səhər {F} kafedən mesaj yazır (c11, dərsin sonunda). Bir hissəli dərsdir (2 kart + sandwich, salad), izah kartı yoxdur: Can I have…? Bölmə 5-də izah olunub.
// Götürür → Əlavə edir: Dərs 4-ün Are you hungry? — Yes, I am., Bölmə 5-in Can I have…, please?, Dərs 1-in seçim sualı
// → kafedə sifariş: başqa nəsə? — bu qədər, sağ ol.
// Kart: Anything else? · That's all, thanks. Vurğu: sandwich, salad.
// Ekranlar: səslə cavab (c02, c07, c12), cümlə seç (c03), dinləmə (c05), Söhbəti tamamla (c08), söhbəti sırala (c09),
// Söhbət (c10), iki mesaj (c11).
// Tipik səhvlər: “Can I a sandwich”, “I have a sandwich, please” (istək yox), “an sandwich”, kobud “Give me…”, “It's all”,
// yalnız “Yes.” / “No.”; oxunuş: sandwich — “sendviç”, salad — “selıd”, else — “els”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { forField } from '../unit4/shared78';
import { ex, onlyWhen, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { LEAD, NAMES, SECTION, TAIL, v } from './shared';
import { chooseMistakes } from './lesson1';

/** End of a request: a name, then . ! or ? (a request with Can I…? ends with ?). */
const END = String.raw`(?:[,\s]+${NAMES})?\s*[.!?]*$`;
const PLEASE = String.raw`(?:[,\s]+please)?(?:[,\s]+too)?`;
/** “Can I have a sandwich, please?”, “Yes, a salad, please.”, “And a sandwich, please.”, “A sandwich, too.” */
const haveA = (thing: string) =>
  String.raw`${LEAD}(?:(?:yes|sure|ok(?:ay)?)[,!.]?\s*(?:please[,!.]?\s*)?)?(?:(?:and\s+)?(?:please[,!.]?\s*)?(?:can|could)\s+i\s+have\s+(?:a\s+)?${thing}${PLEASE}|(?:and\s+)?(?:a\s+)?${thing}${PLEASE})${END}`;
const ALL = String.raw`(?:that's|that\s+is)\s+(?:all|it)`;
/** “That's all, thanks.”, “No, thanks. That's all.”, “Thanks, that's all.”, or a plain “No, thanks.” */
const THATS_ALL = String.raw`(?:${LEAD}(?:no[,!.]?\s*(?:thanks|thank\s+you)?[,!.]?\s*)?(?:${ALL}(?:[,!.]?\s*(?:thanks|thank\s+you))?|(?:thanks|thank\s+you)[,!.]?\s*${ALL})${TAIL})|(?:${LEAD}no[,!.]?\s*(?:thanks|thank\s+you)${TAIL})`;
const AM = String.raw`(?:i'm|i\s+am)\s+(?:really\s+)?`;
/** “Are you hungry?” — “Yes, I am.”, “Yes, I am. I'm hungry.”, “Yes, I'm hungry.”, “I'm hungry.” */
const yesIAm = (word: string) => String.raw`${LEAD}(?:yes[,!.]?\s*i\s+am(?:[,!.]?\s*${AM}${word})?|(?:yes[,!.]?\s*)?${AM}${word})${TAIL}`;
const COFFEE = String.raw`${LEAD}(?:(?:can|could)\s+i\s+have\s+(?:a\s+)?coffee(?:[,\s]+please)?|(?:a\s+)?coffee(?:[,\s]+(?:please|thanks|thank\s+you))?)${END}`;
const TEA = String.raw`${LEAD}(?:(?:can|could)\s+i\s+have\s+(?:a\s+)?tea(?:[,\s]+please)?|(?:a\s+)?tea(?:[,\s]+(?:please|thanks|thank\s+you))?)${END}`;

/** A request in a café: Can I have a…, please? */
export const askMistakes = (thing: 'sandwich' | 'salad' | 'coffee', model: string, example: string): Variant[] => [
  v(String.raw`\bcan\s+i\s+(?:a|an)\s+`, 'have lazımdır: Can I have…?', model, 'İstəyəndə Can I have…? deyirsən — have buraxılmır.', `Can I have a ${thing}, please? — düzdür; Can I a ${thing}? — olmur.`, example, 'missing'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes[,!.]?\s*)?i\s+have\s+`, 'I have — “məndə var”. İstəyəndə: Can I have…?', model, 'I have a sandwich. — sendviçim var; Can I have…? — istəyirsən.', `Can I have a ${thing}, please? — istəyirsən.`, example, 'question'),
  v(String.raw`\ban\s+${thing}\b`, `s samit səsdir: a ${thing}.`, model, 'an sait səsdən əvvəl gəlir: an apple, an orange.', `a ${thing} — düzdür; an ${thing} — olmur.`, example, 'article'),
  v(String.raw`\b(?:give\s+me|i\s+want)\b`, 'Bu, kobud səslənir. Nəzakətlə: Can I have…, please?', model, 'Kafedə nəzakətli istək: Can I have…, please?', `Can I have a ${thing}, please? — nəzakətlidir.`, example, 'polite'),
];
/** “Anything else?” when you want nothing more: That's all, thanks. */
const allMistakes = (model: string, example: string): Variant[] => [
  v(String.raw`\b(?:it's|it\s+is|this\s+is|this's)\s+all\b`, 'Bu qədər — That’s all.', model, 'Kafedə “bu qədər, hamısı budur” — That’s all.', "That's all, thanks. — düzdür; It's all. — olmur.", example, 'literal'),
  v(String.raw`\bthat\s+all\b`, 'that’s = that is: That’s all.', model, '’s — is sözünün qısa formasıdır, buraxılmır.', "That's all. — düzdür; That all. — olmur.", example, 'be'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)\b`, 'Sənə başqa heç nə lazım deyil: That’s all, thanks.', model, 'Yes desən, işçi nə istədiyini gözləyəcək.', "Anything else? — That's all, thanks.", example, 'situation'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?no\s*[.!]*$`, 'Yalnız “No.” sərt səslənir: No, thanks. və ya That’s all, thanks.', model, 'Cavaba thanks əlavə et.', "Anything else? — No, thanks. That's all.", example, 'polite'),
];

export const lesson5: DesignLesson = {
  id: 'a1_en_b6_d5', order: 94, unit: 6, number: 5, title: 'Kafedə', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6d5_c01', badge: SECTION, subtitle: 'Axşama yaxındır, dil kafesindəsən. {B} də yeməyə gəlib. Dil kafesinin əməkdaşı masaya yaxınlaşır.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Kafedə yemək istəyə bilirəm.' },
        { icon: 'wave', text: '“Başqa nəsə?” sualına cavab verə bilirəm.' },
        { icon: 'bye', text: 'Mesajla sifariş yaza bilirəm.' },
      ],
    },
    {
      type: 'voice', id: 'u6d5_c02', number: 2, title: 'Səslə cavab', why: 'Acdığını dedin.', hint: 'Sual Are ilə başlayır — qısa cavabda da am gəlir. Sonra “acmışam” da de.',
      prompt: 'Dil kafesində masaya oturursan. Dil kafesinin əməkdaşı soruşur. Sən çox acsan.\nCavab ver.', audio: 'Hello! Are you hungry?', reply: 'Great!',
      rule: said(yesIAm('hungry'), "Yes, I am. I'm hungry.", 'Yes, I am.'),
      variants: [
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+do\b`, 'Sual Are ilə başlayır — cavabda am: Yes, I am.', "Yes, I am. I'm hungry.", 'Are you…? — Yes, I am.; Do you…? — Yes, I do.', 'Are you hungry? — Yes, I am.', "Are you hungry? — Yes, I am. I'm hungry.", 'be'),
        v(String.raw`\bi\s+(?:have\s+)?hungry\b`, 'am lazımdır: I’m hungry.', "Yes, I am. I'm hungry.", 'hungry “ac” deməkdir; “-am” hissəsini I’m verir.', "I'm hungry. — düzdür; I hungry. — olmur.", "Are you hungry? — Yes, I am. I'm hungry.", 'be'),
        v(String.raw`\bthirsty\b`, 'Sən acsan: hungry.', "Yes, I am. I'm hungry.", 'hungry — ac; thirsty — susuz.', "I'm hungry. — acmışam; I'm thirsty. — susamışam.", "Are you hungry? — Yes, I am. I'm hungry.", 'meaning'),
        other("Yes, I am. I'm hungry.", ex("Yes, I am. I'm hungry.", 'Are you…? sualına Yes, I am. ilə cavab verirsən.', "Yes, I am. I'm hungry. — hə, acmışam.", 'Are you hungry? — Yes, I am.'))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Susadığını dedin.', hint: 'Sual Are ilə başlayır — qısa cavabda da am gəlir. Sonra “susamışam” da de.',
        prompt: 'Ofisdə iclasdan sonra {B} soruşur. Sən çox susamısan.\nCavab ver.', audio: 'Are you thirsty?', reply: 'Here you go!',
        rule: said(yesIAm('thirsty'), "Yes, I am. I'm thirsty.", 'Yes, I am.'),
        variants: [
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+do\b`, 'Sual Are ilə başlayır — cavabda am: Yes, I am.', "Yes, I am. I'm thirsty.", 'Are you…? — Yes, I am.; Do you…? — Yes, I do.', 'Are you thirsty? — Yes, I am.', "Are you thirsty? — Yes, I am. I'm thirsty.", 'be'),
          v(String.raw`\bi\s+(?:have\s+)?thirsty\b`, 'am lazımdır: I’m thirsty.', "Yes, I am. I'm thirsty.", 'thirsty “susuz” deməkdir; “-am” hissəsini I’m verir.', "I'm thirsty. — düzdür; I thirsty. — olmur.", "Are you thirsty? — Yes, I am. I'm thirsty.", 'be'),
          other("Yes, I am. I'm thirsty.", ex("Yes, I am. I'm thirsty.", 'Are you…? sualına Yes, I am. ilə cavab verirsən.', "Yes, I am. I'm thirsty. — hə, susamışam.", 'Are you thirsty? — Yes, I am.'))],
      },
    },
    {
      type: 'choice', id: 'u6d5_c03', number: 3, title: 'Düz cümləni seç', why: 'Nəzakətlə istədin: Can I have a sandwich, please?', hint: 'Kafedə istək Can I have… ilə başlayır, sonda please.',
      prompt: 'İşçi menyunu masaya qoyur. Sən bir şey yemək istəyirsən.\nNəzakətlə necə istəyirsən?',
      options: ['Can I a sandwich, please?', 'Can I have a sandwich, please?', 'I have a sandwich, please.'], answer: 'Can I have a sandwich, please?',
      variants: [
        pick('Can I a sandwich, please?', 'have lazımdır: Can I have…?', ex('Can I have a sandwich, please?', 'İstəyəndə Can I have…? deyirsən — have buraxılmır.', 'Can I have a sandwich, please? — düzdür; Can I a sandwich? — olmur.', 'Can I have a sandwich, please?'), 'missing'),
        pick('I have a sandwich, please.', 'I have — “məndə var”. İstəyəndə: Can I have…?', ex('Can I have a sandwich, please?', 'I have a sandwich. — sendviçim var; Can I have…? — istəyirsən.', 'Can I have a sandwich, please? — istəyirsən.', 'Can I have a sandwich, please?'), 'question'),
      ],
      review: {
        title: 'Düz cümləni seç', why: 'Nəzakətlə istədin: Can I have a coffee, please?', hint: 'Kafedə istək Can I have… ilə başlayır, sonda please.',
        prompt: 'Hava limanında kafedəsən. Nəsə içmək istəyirsən.\nNəzakətlə necə istəyirsən?',
        options: ['I have a coffee, please.', 'Can I a coffee, please?', 'Can I have a coffee, please?'], answer: 'Can I have a coffee, please?',
        variants: [
          pick('Can I a coffee, please?', 'have lazımdır: Can I have…?', ex('Can I have a coffee, please?', 'İstəyəndə Can I have…? deyirsən — have buraxılmır.', 'Can I have a coffee, please? — düzdür; Can I a coffee? — olmur.', 'Can I have a coffee, please?'), 'missing'),
          pick('I have a coffee, please.', 'I have — “məndə var”. İstəyəndə: Can I have…?', ex('Can I have a coffee, please?', 'I have a coffee. — qəhvəm var; Can I have…? — istəyirsən.', 'Can I have a coffee, please? — istəyirsən.', 'Can I have a coffee, please?'), 'question'),
        ],
      },
    },
    {
      type: 'word', id: 'u6d5_c04', number: 4, scenes: ['mascot/point'],
      word: 'Anything else?', pronunciation: '/ˈɛniθɪŋ ɛls/', reading: 'eni**th**inq els', az: 'Başqa nəsə?',
      structure: ['anything — nəsə, bir şey', 'else — başqa'],
      notes: ['Kafedə işçi sifarişdən sonra soruşur. Sözbəsöz: “nəsə başqa?” Azərbaycanca: başqa nəsə? th — dilin ucu dişlərin arasında.'],
      example: 'Anything else? — Yes, water, please.', exampleAz: 'Başqa nəsə? — Hə, su, zəhmət olmasa.',
    },
    {
      type: 'choice', id: 'u6d5_c05', number: 5, title: 'Dinlə və anla', why: 'Anything else? — “başqa nəsə?”', hint: 'else — başqa. Sözü tanıyırsan?',
      prompt: 'İşçi sənin sifarişini yazır və soruşur.\nİşçi nə soruşur?', audio: 'OK. Anything else?',
      options: ['Bu nədir?', 'Başqa nəsə?', 'Acmısan?'], answer: 'Başqa nəsə?',
      variants: [
        pick('Bu nədir?', 'Bu nədir — What’s this? Səsdə Anything else? var.', ex('Başqa nəsə?', 'anything — nəsə, else — başqa.', 'Anything else? — başqa nəsə?', 'Anything else? — Yes, water, please.'), 'hearing'),
        pick('Acmısan?', 'Acmısan — Are you hungry? Səsdə Anything else? var.', ex('Başqa nəsə?', 'anything — nəsə, else — başqa.', 'Anything else? — başqa nəsə?', 'Anything else? — Yes, water, please.'), 'hearing'),
      ],
      review: {
        title: 'Dinlə və anla', why: 'Anything else? — “başqa nəsə?”', hint: 'else — başqa. Sözü tanıyırsan?',
        prompt: 'Ofisin kafesində {B} qəhvə alır. İşçi ona nəsə deyir.\nİşçi nə soruşur?', audio: 'Coffee. OK! Anything else?',
        options: ['Acmısan?', 'Bu nədir?', 'Başqa nəsə?'], answer: 'Başqa nəsə?',
        variants: [
          pick('Bu nədir?', 'Bu nədir — What’s this? Səsdə Anything else? var.', ex('Başqa nəsə?', 'anything — nəsə, else — başqa.', 'Anything else? — başqa nəsə?', 'Anything else? — Yes, water, please.'), 'hearing'),
          pick('Acmısan?', 'Acmısan — Are you hungry? Səsdə Anything else? var.', ex('Başqa nəsə?', 'anything — nəsə, else — başqa.', 'Anything else? — başqa nəsə?', 'Anything else? — Yes, water, please.'), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u6d5_c06', number: 6, scenes: ['mascot/point'],
      word: "That's all, thanks.", pronunciation: '/ðæts ɔl θæŋks/', reading: 'dets ol thenks', az: 'Bu qədər, sağ ol.',
      structure: ["that's = that is — bu", 'all — hamısı', 'thanks — sağ ol'],
      notes: ['Sözbəsöz: “bu, hamısıdır, sağ ol”. Başqa heç nə istəmirsənsə, belə deyirsən. all — “ol”, uzun o kimi.'],
      example: "Anything else? — That's all, thanks.", exampleAz: 'Başqa nəsə? — Bu qədər, sağ ol.',
    },
    {
      type: 'voice', id: 'u6d5_c07', number: 7, title: 'Səslə cavab', why: 'Nəzakətlə dedin ki, başqa heç nə lazım deyil.', hint: 'Başqa heç nə istəmirsən: “bu qədər, sağ ol”.',
      prompt: 'İşçi sənin sendviçini gətirir və soruşur. Sənə başqa heç nə lazım deyil.\nCavab ver.', audio: 'Here you go! Anything else?', reply: 'OK!',
      rule: said(THATS_ALL, "That's all, thanks.", 'No, thanks.'),
      variants: [...allMistakes("That's all, thanks.", "Anything else? — That's all, thanks."),
        other("That's all, thanks.", ex("That's all, thanks.", 'Başqa heç nə istəmirsənsə: That’s all, thanks.', "That's all, thanks. — bu qədər, sağ ol.", "Anything else? — That's all, thanks."))],
      review: {
        title: 'Səslə cavab', why: 'Nəzakətlə dedin ki, başqa heç nə lazım deyil.', hint: 'Başqa heç nə istəmirsən: “bu qədər, sağ ol”.',
        prompt: 'Hava limanında kafedəsən. İşçi qəhvəni verir və soruşur. Sənə başqa heç nə lazım deyil.\nCavab ver.', audio: 'Your coffee! Anything else?', reply: 'OK!',
        rule: said(THATS_ALL, "That's all, thanks.", 'No, thanks.'),
        variants: [...allMistakes("That's all, thanks.", "Anything else? — That's all, thanks."),
          other("That's all, thanks.", ex("That's all, thanks.", 'Başqa heç nə istəmirsənsə: That’s all, thanks.', "That's all, thanks. — bu qədər, sağ ol.", "Anything else? — That's all, thanks."))],
      },
    },
    {
      type: 'choice', id: 'u6d5_c08', number: 8, title: 'Söhbəti tamamla', why: '{B:dat} başqa heç nə lazım deyil: That’s all, thanks.', hint: '{B} başqa heç nə istəmir. Nəzakətlə necə deyir?',
      prompt: '{B} kassada salat istəyir. İşçi soruşur. {B:dat} başqa heç nə lazım deyil.\nHansı cavab uyğundur?',
      dialog: [{ from: 'B', text: 'Can I have a salad, please?' }, { from: 'other', text: 'Sure. Anything else?' }],
      gap: { speaker: 'B', before: '', after: '' },
      options: ["It's all, thanks.", 'No.', "That's all, thanks."], answer: "That's all, thanks.",
      variants: [
        pick("It's all, thanks.", 'Bu qədər — That’s all.', ex("That's all, thanks.", 'Kafedə “bu qədər, hamısı budur” — That’s all.', "That's all, thanks. — düzdür; It's all. — olmur.", "Anything else? — That's all, thanks."), 'literal'),
        pick('No.', 'Yalnız “No.” sərt səslənir. thanks əlavə et.', ex("That's all, thanks.", 'Başqa heç nə istəmirsənsə: That’s all, thanks. və ya No, thanks.', "Anything else? — No, thanks. That's all.", "Anything else? — That's all, thanks."), 'polite'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{F:dat} başqa heç nə lazım deyil: That’s all, thanks.', hint: '{F} başqa heç nə istəmir. Nəzakətlə necə deyir?',
        prompt: 'Qatarın kafesində {F} sendviç istəyir. İşçi soruşur. {F:dat} başqa heç nə lazım deyil.\nHansı cavab uyğundur?',
        dialog: [{ from: 'F', text: 'Can I have a sandwich, please?' }, { from: 'other', text: 'Sure. Anything else?' }],
        gap: { speaker: 'F', before: '', after: '' },
        options: ["That's all, thanks.", "It's all, thanks.", 'No.'], answer: "That's all, thanks.",
        variants: [
          pick("It's all, thanks.", 'Bu qədər — That’s all.', ex("That's all, thanks.", 'Kafedə “bu qədər, hamısı budur” — That’s all.', "That's all, thanks. — düzdür; It's all. — olmur.", "Anything else? — That's all, thanks."), 'literal'),
          pick('No.', 'Yalnız “No.” sərt səslənir. thanks əlavə et.', ex("That's all, thanks.", 'Başqa heç nə istəmirsənsə: That’s all, thanks. və ya No, thanks.', "Anything else? — No, thanks. That's all.", "Anything else? — That's all, thanks."), 'polite'),
        ],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u6d5_c09', number: 9, title: 'Söhbəti sırala', why: 'Sifariş, sual, cavab və işçinin sözü düz sıradadır.', hint: 'Əvvəl {B} istəyir, sonra işçi “başqa nəsə?” soruşur.',
      prompt: '{B} kassada sifariş verir.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Can I have a salad, please?', from: 'B' }, { en: '2', az: 'Sure. Anything else?', from: 'other' }, { en: '3', az: "That's all, thanks.", from: 'B' }, { en: '4', az: 'Here you go!', from: 'other' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Can I have a salad, please? → Sure. Anything else? → That's all, thanks. → Here you go!", 'Əvvəl istək, sonra işçinin sualı, sonra cavab, sonda işçi salatı verir.', 'Can I have a salad, please? — Sure.', "Anything else? — That's all, thanks."))],
      review: {
        title: 'Söhbəti sırala', why: 'Sifariş, sual, ikinci istək və işçinin sözü düz sıradadır.', hint: 'Əvvəl {F} istəyir, sonra işçi “başqa nəsə?” soruşur.',
        prompt: 'Qatarın kafesində {F} sifariş verir.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: 'Hi! Can I have a sandwich, please?', from: 'F' }, { en: '2', az: 'Sure. Anything else?', from: 'other' }, { en: '3', az: 'Yes, a tea, please.', from: 'F' }, { en: '4', az: 'Here you go!', from: 'other' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex('Hi! Can I have a sandwich, please? → Sure. Anything else? → Yes, a tea, please. → Here you go!', 'Əvvəl istək, sonra işçinin sualı, sonra ikinci istək, sonda işçi verir.', 'Can I have a sandwich, please? — Sure.', 'Anything else? — Yes, a tea, please.'))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u6d5_c10', number: 10, title: 'Söhbət', why: 'Əməkdaşın hər sözünə uyğun cavab verdin.',
      prompt: 'Dil kafesinin əməkdaşı sənin masana gəlir və suallar verir.\nHər sözünə uyğun cavabı seç.',
      rows: [{ en: 'Are you hungry?', az: 'Yes, I am.', from: 'other' }, { en: 'Anything else?', az: "That's all, thanks.", from: 'other' }, { en: 'Coffee or tea?', az: 'Tea, please.', from: 'other' }],
      extra: ['Yes, I do.'],
      variants: [other('Bir cavab yerində deyil.', ex("Are you hungry? — Yes, I am.; Anything else? — That's all, thanks.; Coffee or tea? — Tea, please.", 'Are you…? — Yes, I am.; başqa heç nə istəmirsənsə — That’s all, thanks.; seçim sualına — seçdiyin şey.', 'Are you hungry? — Yes, I am.', "Anything else? — That's all, thanks."))],
      review: {
        title: 'Söhbət', why: 'Əməkdaşın hər sözünə uyğun cavab verdin.',
        prompt: 'Ofisin kafesində işçi sənə suallar verir.\nHər sözünə uyğun cavabı seç.',
        rows: [{ en: 'Milk?', az: 'No, thanks.', from: 'other' }, { en: 'Anything else?', az: 'Yes, a salad, please.', from: 'other' }, { en: 'Juice or water?', az: 'Water, please.', from: 'other' }],
        extra: ['Yes, I am.'],
        variants: [other('Bir cavab yerində deyil.', ex("Milk? — No, thanks.; Anything else? — Yes, a salad, please.; Juice or water? — Water, please.", 'Təklifə — No, thanks.; başqa nəsə istəyirsənsə — Yes, a salad, please.; seçim sualına — seçdiyin şey.', 'Milk? — No, thanks.', 'Anything else? — Yes, a salad, please.'))],
      },
    },
    {
      type: 'voice', id: 'u6d5_c12', number: 12, title: 'Səslə cavab', why: 'Menyudan bir şey də istədin.', hint: 'Əvvəl “hə”, sonra seçdiyin yemək və please. Can I have… ilə də olar.',
      prompt: 'Bir az sonra işçi yenə masana gəlir və soruşur. Bir şey də istəyirsən.\nMenyudan seç və istə.', audio: 'Anything else?', reply: 'Sure!', choices: ['salad', 'coffee'],
      rule: said(`(?:${haveA('salad')})|(?:${haveA('coffee')})`, 'Yes, a salad, please.', 'Can I have a coffee, please?'),
      variants: [
        ...onlyWhen(String.raw`\bsalad\b`, askMistakes('salad', 'Yes, a salad, please.', 'Anything else? — Yes, a salad, please.')),
        ...onlyWhen(String.raw`\bcoffee\b`, askMistakes('coffee', 'Yes, a coffee, please.', 'Anything else? — Yes, a coffee, please.')),
        v(String.raw`\b(?:that's|that\s+is)\s+all\b|^(?:\p{L}+[,!.]?\s+)?no\b`, 'Sən bir şey də istəyirsən — onu de.', 'Yes, a salad, please.', 'That’s all — başqa heç nə istəmirsənsə deyilir.', 'Anything else? — Yes, a salad, please.', 'Anything else? — Yes, a salad, please.', 'situation'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Yes dedin. Nə istədiyini də de: a salad, please.', 'Yes, a salad, please.', 'Yes-dən sonra işçi nə istədiyini gözləyir.', 'Anything else? — Yes, a salad, please.', 'Anything else? — Yes, a salad, please.', 'missing'),
        other('Yes, a salad, please.', ex('Yes, a salad, please. / Yes, a coffee, please.', 'Başqa nəsə istəyirsənsə: Yes, + istədiyin şey + please.', 'Anything else? — Yes, a salad, please.', 'Anything else? — Yes, a salad, please.'))],
      review: {
        title: 'Səslə cavab', why: 'Menyudan bir şey də istədin.', hint: 'Əvvəl “hə”, sonra seçdiyin yemək və please. Can I have… ilə də olar.',
        prompt: 'Ofisin kafesində qəhvə istəmisən. İşçi soruşur. Bir şey də istəyirsən.\nMenyudan seç və istə.', audio: 'Anything else?', reply: 'Sure!', choices: ['sandwich', 'salad'],
        rule: said(`(?:${haveA('sandwich')})|(?:${haveA('salad')})`, 'Yes, a sandwich, please.', 'Can I have a salad, please?'),
        variants: [
          ...onlyWhen(String.raw`\bsandwich\b`, askMistakes('sandwich', 'Yes, a sandwich, please.', 'Anything else? — Yes, a sandwich, please.')),
          ...onlyWhen(String.raw`\bsalad\b`, askMistakes('salad', 'Yes, a salad, please.', 'Anything else? — Yes, a salad, please.')),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Yes dedin. Nə istədiyini də de: a sandwich, please.', 'Yes, a sandwich, please.', 'Yes-dən sonra işçi nə istədiyini gözləyir.', 'Anything else? — Yes, a sandwich, please.', 'Anything else? — Yes, a sandwich, please.', 'missing'),
          other('Yes, a sandwich, please.', ex('Yes, a sandwich, please. / Yes, a salad, please.', 'Başqa nəsə istəyirsənsə: Yes, + istədiyin şey + please.', 'Anything else? — Yes, a sandwich, please.', 'Anything else? — Yes, a sandwich, please.'))],
      },
    },
    {
      type: 'two', id: 'u6d5_c11', number: 11, title: 'İki mesaj yaz', why: 'Seçdiyin içkini və sendviç də istədin.', hint: 'Birinci mesajda ikisindən birini seç. İkincidə istə — Can I have… ilə.',
      prompt: 'Ertəsi gün səhər sən evdəsən. {F} kafedədir, sənə də səhər yeməyi gətirəcək. O sənə yazır.\nİki mesaj yaz:\n1. İkisindən birini seç və istə.\n2. Sendviç də istə.', choices: ['tea', 'coffee'],
      thread: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "Hi! I'm at the cafe. Coffee or tea? 😊" }], pills: ['Bu gün · 08:40', '08:41'], replies: ['OK!', 'Sure! 😊'] },
      fields: [
        { id: 'u6d5_c11a', label: 'Birinci mesaj', placeholder: 'İçki istə', rule: said(`(?:${TEA})|(?:${COFFEE})`, 'Tea, please.', 'Coffee, please.'), purpose: 'içki istəmək', empty: 'Birinci mesajı da yaz.' },
        { id: 'u6d5_c11b', label: 'İkinci mesaj', placeholder: 'Sendviç istə', rule: said(haveA('sandwich'), 'Can I have a sandwich, please?', 'And a sandwich, please.'), purpose: 'sendviç istəmək', empty: 'İkinci mesajı da yaz.' },
      ],
      variants: [
        ...chooseMistakes('tea', '', 'Tea, please.', 'Coffee or tea? — Tea, please.', ['tea', 'coffee']).map(m => forField('u6d5_c11a', m)),
        forField('u6d5_c11a', other('Tea, please.', ex('Tea, please. / Coffee, please.', 'Seçim sualına seçdiyin şeyin adı ilə cavab verirsən.', 'Tea, please. — çay, zəhmət olmasa.', 'Coffee or tea? — Tea, please.'))),
        ...askMistakes('sandwich', 'Can I have a sandwich, please?', 'Can I have a sandwich, please?').map(m => forField('u6d5_c11b', m)),
        forField('u6d5_c11b', other('Can I have a sandwich, please?', ex('Can I have a sandwich, please?', 'İstəyəndə Can I have…, please? yazırsan.', 'Can I have a sandwich, please? — sendviç ala bilərəm?', 'Can I have a sandwich, please?'))),
      ],
      review: {
        title: 'İki mesaj yaz', why: 'Seçdiyin içkini və salat da istədin.', hint: 'Birinci mesajda ikisindən birini seç. İkincidə istə — Can I have… ilə.',
        prompt: 'Günortadır, sən ofisdəsən. {B} ofisin kafesindədir və sənə yazır.\nİki mesaj yaz:\n1. İkisindən birini seç və istə.\n2. Salat da istə.', choices: ['tea', 'coffee'],
        thread: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! I'm at the cafe. Coffee or tea?" }], pills: ['Bu gün · 12:50', '12:51'], replies: ['OK!', 'Sure! 😊'] },
        fields: [
          { id: 'u6d5_c11a', label: 'Birinci mesaj', placeholder: 'İçki istə', rule: said(`(?:${TEA})|(?:${COFFEE})`, 'Tea, please.', 'Coffee, please.'), purpose: 'içki istəmək', empty: 'Birinci mesajı da yaz.' },
          { id: 'u6d5_c11b', label: 'İkinci mesaj', placeholder: 'Salat istə', rule: said(haveA('salad'), 'Can I have a salad, please?', 'And a salad, please.'), purpose: 'salat istəmək', empty: 'İkinci mesajı da yaz.' },
        ],
        variants: [
          ...chooseMistakes('tea', '', 'Tea, please.', 'Coffee or tea? — Tea, please.', ['tea', 'coffee']).map(m => forField('u6d5_c11a', m)),
          forField('u6d5_c11a', other('Tea, please.', ex('Tea, please. / Coffee, please.', 'Seçim sualına seçdiyin şeyin adı ilə cavab verirsən.', 'Tea, please. — çay, zəhmət olmasa.', 'Coffee or tea? — Tea, please.'))),
          ...askMistakes('salad', 'Can I have a salad, please?', 'Can I have a salad, please?').map(m => forField('u6d5_c11b', m)),
          forField('u6d5_c11b', other('Can I have a salad, please?', ex('Can I have a salad, please?', 'İstəyəndə Can I have…, please? yazırsan.', 'Can I have a salad, please? — salat ala bilərəm?', 'Can I have a salad, please?'))),
        ],
      },
    },
  ],
  result: {
    done: ['Dərs 5 tamamlandı', 'Artıq kafedə sifariş verir və “başqa nəsə?” sualına cavab verirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Kafedə düz istəyi və cavabı seçmək', tasks: ['u6d5_c03', 'u6d5_c05', 'u6d5_c08', 'u6d5_c09', 'u6d5_c10'] },
      { group: 'Danışıq', text: 'Dil kafesinin əməkdaşına cavab vermək, yemək istəmək', tasks: ['u6d5_c02', 'u6d5_c07', 'u6d5_c12'] },
      { group: 'Yazı', text: 'Mesajla içki və yemək istəmək', tasks: ['u6d5_c11'] },
    ],
    closing: 'Növbəti dərs — nənənin evində şam yeməyi.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Anything else?', translation: 'Başqa nəsə?', example: 'Anything else? — Yes, water, please.', exampleAz: 'Başqa nəsə? — Hə, su, zəhmət olmasa.', usageNote: 'anything — nəsə, else — başqa. Kafedə işçi soruşur.', pronunciation: '/ˈɛniθɪŋ ɛls/', teachCard: 'u6d5_c04' },
    { word: "That's all, thanks.", translation: 'Bu qədər, sağ ol.', example: "Anything else? — That's all, thanks.", exampleAz: 'Başqa nəsə? — Bu qədər, sağ ol.', usageNote: 'Başqa heç nə istəmirsənsə. No, thanks. də olar.', pronunciation: '/ðæts ɔl θæŋks/', teachCard: 'u6d5_c06' },
    { word: 'sandwich', translation: 'sendviç', reading: 'sendviç', example: 'Can I have a sandwich, please?', exampleAz: 'Bir sendviç ala bilərəm?', usageNote: 'Bir ədəd: a sandwich. Oxunuşda d çox zəif eşidilir.', pronunciation: '/ˈsænwɪtʃ/', teachCard: 'u6d5_c03' },
    { word: 'salad', translation: 'salat', reading: 'selıd', example: 'Can I have a salad, please?', exampleAz: 'Bir salat ala bilərəm?', usageNote: 'Vurğu birinci hecadadır: SE-lıd.', pronunciation: '/ˈsæləd/', teachCard: 'u6d5_c08' },
  ],
};

// Dərs 5-də izah kartı yoxdur: Can I have…? Bölmə 5-də izah olunub.
export const explains: { after: string; card: ExplainCard }[] = [];
export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {};
