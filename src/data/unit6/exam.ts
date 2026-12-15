// Bölmə 6 imtahanı (exam: true — Kömək və ipucu yoxdur, Təkrar turu yoxdur, keçid ≥70 %).
// docs/BOLME_6_XERITESI.md. Hər xəritə dərsindən (1–7) ən azı bir tapşırıq; dinlə + oxu + yaz + danış; yeni söz yoxdur.
// D1 x02, x03 · D2 x04, x05 · D3 x06, x08 · D4 x07, x10 · D5 x09, x11, x15 · D6 x12, x13 · D7 x14, x16 (x16 qarışıq: D7 + D2 + D6).
import type { DesignLesson, Variant } from '../designLessonTypes';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { LEAD, NAMES, SECTION, TAIL, dontLike, likeMistakes, v } from './shared';

const AM = String.raw`(?:i'm|i\s+am)\s+(?:really\s+)?`;
const END = String.raw`(?:[,\s]+${NAMES})?\s*[.!?]*$`;
const FAV = String.raw`favou?rite`;
const choose = (thing: string) =>
  String.raw`${LEAD}(?:(?:can|could)\s+i\s+have\s+(?:a\s+)?${thing}(?:[,\s]+please)?|(?:a\s+)?${thing}(?:[,\s]+(?:please|thanks|thank\s+you))?)${END}`;
const YES_HUNGRY = String.raw`${LEAD}(?:yes[,!.]?\s*i\s+am(?:[,!.]?\s*${AM}hungry)?|(?:yes[,!.]?\s*)?${AM}hungry)${TAIL}`;
const ALL = String.raw`(?:that's|that\s+is)\s+(?:all|it)`;
const THATS_ALL = String.raw`(?:${LEAD}(?:no[,!.]?\s*(?:thanks|thank\s+you)?[,!.]?\s*)?(?:${ALL}(?:[,!.]?\s*(?:thanks|thank\s+you))?|(?:thanks|thank\s+you)[,!.]?\s*${ALL})${TAIL})|(?:${LEAD}no[,!.]?\s*(?:thanks|thank\s+you)${TAIL})`;
const FULL = String.raw`${LEAD}(?:(?:(?:it's|it\s+is)\s+(?:really\s+)?delicious)[,!.]?\s*)?(?:(?:no|sorry)[,!.]?\s*)?(?:(?:thanks|thank\s+you)[,!.]?\s*)?${AM}full(?:[,!.]?\s*(?:thanks|thank\s+you))?(?:[,!.]?\s*(?:(?:it's|it\s+is)\s+(?:really\s+)?delicious))?${TAIL}`;
// Exam stage 1 (owner, 15 Dec 2026): fruit reply, order + reason, food + drink.
const FRUIT = '(?:apples|oranges|bananas|lemons)';
const FRUIT_REPLY = String.raw`${LEAD}(?:yes[,!.]?\s*(?:i\s+do[,!.]?\s*)?i\s+(?:really\s+)?like\s+${FRUIT}(?:\s+and\s+${FRUIT})?(?:\s*,?\s*too)?|no[,!.]?\s*i\s+(?:don't|do\s+not)(?:\s+like\s+oranges)?[,!.]?\s*(?:i\s+(?:don't|do\s+not)\s+like\s+oranges[,!.]?\s*)?(?:but\s+)?i\s+(?:really\s+)?like\s+(?!oranges)${FRUIT}(?:\s+and\s+(?!oranges)${FRUIT})?(?:\s*,?\s*too)?)(?:[,!.]?\s*(?:and\s+you|do\s+you\s+like\s+${FRUIT})\s*\?*)?${END}`;
const ORDER = (x: string) => String.raw`(?:(?:can|could)\s+i\s+have\s+(?:a\s+)?${x}(?:[,\s]+please)?|(?:a\s+)?${x}(?:[,\s]+please)?)`;
const REASON = (x: string, y: string) => String.raw`(?:(?:i'm|i\s+am)\s+(?:(?:really|very)\s+)?hungry|i\s+(?:really\s+)?like\s+${x}(?:e?s)?|i\s+(?:don't|do\s+not)\s+like\s+${y}(?:e?s)?)`;
const THANKS = String.raw`(?:(?:thanks|thank\s+you)[,!.]?\s*)?`;
const ORDER_REASON1 = (x: string, y: string) => String.raw`${THANKS}(?:${ORDER(x)}\s*[?!.,]*\s*${THANKS}${REASON(x, y)}|${REASON(x, y)}[,!.]?\s*${THANKS}${ORDER(x)})`;
const ORDER_REASON = String.raw`${LEAD}(?:yes[,!.]?\s*)?(?:${ORDER_REASON1('salad', 'sandwich')}|${ORDER_REASON1('sandwich', 'salad')})(?:[,!.]?\s*(?:thanks|thank\s+you))?${END}`;
const MY_FAV = (what: string) => String.raw`my\s+${FAV}\s+${what}\s+is\s+(?:a\s+)?\p{L}+(?:\s+\p{L}+){0,2}`;
const FOOD_DRINK = String.raw`${LEAD}(?:\p{L}+[!.]\s*)?(?:${MY_FAV('food')}\s*[,!.]?\s*(?:and\s+)?${MY_FAV('drink')}|${MY_FAV('drink')}\s*[,!.]?\s*(?:and\s+)?${MY_FAV('food')})(?:[,!.]?\s*(?:and\s+you|(?:what's|what\s+is)\s+your\s+${FAV}\s+(?:food|drink))\s*\?*)?${END}`;
const MY_FOOD = String.raw`${LEAD}(?:\p{L}+[!.]\s*)?my\s+${FAV}\s+food\s+is\s+(?:a\s+)?\p{L}+(?:\s+\p{L}+){0,2}(?:[,!.]?\s*(?:and\s+you|(?:what's|what\s+is)\s+your\s+${FAV}\s+(?:food|drink))\s*\?*)?${END}`;

const be = (pattern: string, short: string, model: string, reason: string, rule: string, example: string): Variant => v(pattern, short, model, reason, rule, example, 'be');

export const exam: DesignLesson = {
  id: 'a1_en_b6_exam', order: 98, unit: 6, exam: true, title: 'Bölmə 6 imtahanı', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6x_c01', badge: 'Bölmə 6 imtahanı', subtitle: 'Kömək yoxdur. Keçməsən, səhv bacarıqlar təkrara düşür və imtahanı yenidən verə bilərsən.', start: 'İmtahana başla',
      goals: [
        { icon: 'chat', text: 'Yemək və içki təklifinə cavab verir, seçim edirəm.' },
        { icon: 'wave', text: 'Nəyi sevdiyimi, acdığımı, doyduğumu deyirəm.' },
        { icon: 'bye', text: 'Kafedə sifariş verir, mesajla ən sevdiyim yeməyi yazıram.' },
      ],
    },
    {
      type: 'voice', id: 'u6x_c02', speaker: 'F', number: 2, title: 'Səslə cavab', why: 'Seçdiyin içkini dedin: Coffee, please.',
      prompt: 'Səhər ofisdə {F} içki hazırlayır və səndən soruşur. Sən qəhvə istəyirsən.\nCavab ver.', audio: 'Coffee or tea?', reply: 'Here you go!',
      rule: said(choose('coffee'), 'Coffee, please.', 'Can I have a coffee, please?'),
      variants: [
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b`, 'Bu, hə/yox sualı deyil — seçim sualıdır.', 'Coffee, please.', 'or — “yoxsa”: cavabda seçdiyin şeyin adı gəlir.', 'Coffee, please. — düzdür; Yes, please. — burada olmur.', 'Coffee or tea? — Coffee, please.', 'reply'),
        v(String.raw`\btea\b`, 'Sən qəhvə istəyirsən: Coffee, please.', 'Coffee, please.', 'Tapşırıqda nə istədiyin yazılıb — onu seç.', 'Coffee, please. — qəhvə, zəhmət olmasa.', 'Coffee or tea? — Coffee, please.', 'situation'),
        other('Coffee, please.', ex('Coffee, please.', 'Seçim sualına seçdiyin şeylə cavab verirsən.', 'Coffee, please. — qəhvə, zəhmət olmasa.', 'Coffee or tea? — Coffee, please.')),
      ],
    },
    {
      type: 'choice', id: 'u6x_c03', number: 3, title: 'Cavabı seç', why: 'Nəzakətlə imtina etdin: No, thanks.',
      prompt: 'İş yerində həmkarın sənə çay təklif edir: “Tea?”\nSən çay istəmirsən. Nəzakətlə necə imtina edirsən?',
      options: ["No, I don't.", 'No.', 'No, thanks.'], answer: 'No, thanks.',
      variants: [
        pick('No.', 'Yalnız “No.” quru səslənir: No, thanks.', ex('No, thanks.', 'Təklifə nəzakətlə imtina — No, thanks.', 'Tea? — No, thanks.', 'Tea? — No, thanks.'), 'polite'),
        pick("No, I don't.", 'No, I don’t. — Do you…? sualının cavabıdır.', ex('No, thanks.', 'Təklif sual deyil — cavab No, thanks.', "Tea? — No, thanks.; Do you like tea? — No, I don't.", 'Tea? — No, thanks.'), 'reply'),
      ],
    },
    {
      type: 'voice', id: 'u6x_c04', speaker: 'B', number: 4, title: 'Səslə cavab', why: 'Nəzakətlə imtina etdin və südü sevmədiyini dedin.',
      prompt: 'Kafedə {B} sənin qəhvənə süd tökmək istəyir. Sən südü sevmirsən.\nİmtina et və südü sevmədiyini de.', audio: 'Milk?', reply: 'Oh, OK!',
      rule: said(dontLike('milk'), "No, thanks. I don't like milk.", "I don't like milk."),
      variants: [
        ...likeMistakes("No, thanks. I don't like milk.", "Milk? — No, thanks. I don't like milk."),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?no[,!.]?\s*(?:thanks|thank\s+you)?\s*[.!]*$`, 'İmtina etdin. Səbəbi də de: I don’t like milk.', "No, thanks. I don't like milk.", 'Tapşırıq iki şey istəyir: imtina etmək və sevmədiyini demək.', "No, thanks. I don't like milk. — tam cavab.", "Milk? — No, thanks. I don't like milk.", 'missing'),
        other("No, thanks. I don't like milk.", ex("No, thanks. I don't like milk.", 'Sevmirsənsə: I don’t like…', "I don't like milk. — südü sevmirəm.", "Milk? — No, thanks. I don't like milk.")),
      ],
    },
    {
      type: 'choice', id: 'u6x_c05', number: 5, title: 'Söhbəti tamamla', why: '{G} çayı sevir: Yes, I do.',
      prompt: 'Ofisdə {B} {G:abl} soruşur. {G} çayı sevir.\nHansı cavab uyğundur?',
      dialog: [{ from: 'B', text: 'Do you like tea, {NE:G}?' }],
      gap: { speaker: 'G', before: '', after: '' },
      options: ['Yes, I like.', 'Yes, I am.', 'Yes, I do.'], answer: 'Yes, I do.',
      variants: [
        pick('Yes, I like.', 'Qısa cavabda like təkrar olunmur: Yes, I do.', ex('Yes, I do.', 'Do you like…? sualına do ilə cavab verirsən.', 'Do you like tea? — Yes, I do.; Yes, I like. — olmur.', 'Do you like tea? — Yes, I do.'), 'do'),
        pick('Yes, I am.', 'Sual do ilə başlayır — cavabda da do.', ex('Yes, I do.', 'Do you…? — Yes, I do.; Are you…? — Yes, I am.', 'Do you like tea? — Yes, I do.', 'Do you like tea? — Yes, I do.'), 'do'),
      ],
    },
    {
      type: 'choice', id: 'u6x_c06', heard: { who: 'F' }, number: 6, title: 'Dinlə və anla', why: '“I like oranges.” — portağal sevirəm.',
      prompt: 'Bazarda {F} meyvələrə baxır və deyir.\n{F} nə deyir?', audio: 'Oh! I like oranges.',
      options: ['Bu, portağaldır.', 'Portağal sevmirəm.', 'Portağal sevirəm.'], answer: 'Portağal sevirəm.',
      variants: [
        pick('Bu, portağaldır.', 'Bu portağaldır — It’s an orange. Səsdə I like var.', ex('Portağal sevirəm.', 'I like — sevirəm.', "I like oranges. — portağal sevirəm; It's an orange. — bu portağaldır.", 'I like oranges.'), 'hearing'),
        pick('Portağal sevmirəm.', 'Sevmirəm — I don’t like. Səsdə don’t yoxdur.', ex('Portağal sevirəm.', 'I like — sevirəm; I don’t like — sevmirəm.', "I like oranges. — sevirəm; I don't like oranges. — sevmirəm.", 'I like oranges.'), 'hearing'),
      ],
    },
    {
      type: 'voice', id: 'u6x_c07', speaker: 'G', number: 7, title: 'Səslə cavab', why: 'Acdığını dedin: Yes, I am.',
      prompt: '{G:gen} evindəsən. {G} süfrə açır və soruşur. Sən çox acsan.\nCavab ver.', audio: 'Are you hungry?', reply: 'Great!',
      rule: said(YES_HUNGRY, "Yes, I am. I'm hungry.", 'Yes, I am.'),
      variants: [
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+do\b`, 'Sual Are ilə başlayır — cavabda am: Yes, I am.', "Yes, I am. I'm hungry.", 'Are you…? — Yes, I am.; Do you…? — Yes, I do.', 'Are you hungry? — Yes, I am.', "Are you hungry? — Yes, I am. I'm hungry.", 'be'),
        be(String.raw`\bi\s+(?:have\s+)?hungry\b`, 'Acam — I’m hungry.', "Yes, I am. I'm hungry.", 'hungry “ac” deməkdir; “-am” hissəsini I’m verir, have yox.', "I'm hungry. — düzdür; I hungry. — olmur.", "Are you hungry? — Yes, I am. I'm hungry."),
        v(String.raw`\b(?:thirsty|full)\b`, 'Sən acsan: hungry.', "Yes, I am. I'm hungry.", 'hungry — ac; thirsty — susuz; full — tox.', "I'm hungry. — acmışam.", "Are you hungry? — Yes, I am. I'm hungry.", 'meaning'),
        other("Yes, I am. I'm hungry.", ex("Yes, I am. I'm hungry.", 'Are you…? sualına Yes, I am. ilə cavab verirsən.', "Yes, I am. I'm hungry. — hə, acmışam.", 'Are you hungry? — Yes, I am.')),
      ],
    },
    {
      type: 'write', id: 'u6x_c08', number: 8, title: 'Mesaj yaz', why: 'Qısa cavab verdin və sevdiyin meyvəni yazdın.',
      prompt: '{G} çatda soruşur.\nDüzünü yaz və sevdiyin bir meyvəni də yaz.', placeholder: 'Mesajını yaz',
      chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Do you like oranges?' }] },
      rule: said(FRUIT_REPLY, "No, I don't. I like apples.", "Yes, I do. I like oranges and bananas."),
      variants: [
        v(String.raw`\b(?:i'm|i\s+am)\s+(?:not\s+)?like\b`, 'like ilə am işlənmir: I like…', 'I like apples.', 'like özü “sevirəm” deməkdir — qarşısında am olmur.', 'I like apples. — düzdür; I am like apples. — olmur.', 'I like apples.', 'be'),
        v(String.raw`\blike\s+(?:an?\s+)?(?:apple|orange|banana|lemon)\b(?!s)`, 'Ümumiyyətlə sevəndə cəm: I like apples.', 'I like apples.', 'Ümumiyyətlə sevdiyin meyvəni cəmdə deyirsən.', 'I like apples. — düzdür; I like apple. — olmur.', 'I like apples.', 'plural'),
        v(String.raw`^\W*no\b[\s\S]*\bi\s+(?:really\s+)?like\s+oranges\b|^\W*yes\b[\s\S]*\bi\s+(?:don't|do\s+not)\s+like\s+oranges\b`, 'Cavabın bir-birinə zidd olmasın.', "No, I don't. I like apples.", 'Əvvəl “Yes” / “No” dedin, sonra əksini yazdın.', "Yes, I do. — sevirəm; No, I don't. — sevmirəm.", "Do you like oranges? — Yes, I do. I like oranges.", 'meaning'),
        v(String.raw`^\W*(?:yes[,!.]?\s*i\s+do|no[,!.]?\s*i\s+(?:don't|do\s+not))\s*[.!]*$`, 'Sevdiyin bir meyvəni də yaz.', "No, I don't. I like apples.", 'Qısa cavab düzdür; indi sevdiyin meyvəni də yaz: I like apples.', 'I like apples. — almanı sevirəm.', "Yes, I do. I like apples.", 'missing'),
        other("No, I don't. I like apples.", ex("No, I don't. I like apples.", 'Do ilə suala do ilə cavab verirsən, sonra I like + meyvə (cəm).', "Yes, I do. — sevirəm; No, I don't. — sevmirəm.", "I like apples. I like bananas. I don't like lemons.")),
      ],
    },
    {
      type: 'voice', id: 'u6x_c09', number: 9, title: 'Kafedə cavab', why: 'Nəzakətlə dedin ki, başqa heç nə lazım deyil.',
      prompt: 'Dil kafesində işçi sənin çayını verir və soruşur. Sənə başqa heç nə lazım deyil.\nCavab ver.', audio: 'Here you go! Anything else?', reply: 'OK!',
      rule: said(THATS_ALL, "That's all, thanks.", 'No, thanks.'),
      variants: [
        v(String.raw`\b(?:it's|it\s+is|this\s+is)\s+all\b`, 'Bu qədər — That’s all.', "That's all, thanks.", 'Kafedə “bu qədər, hamısı budur” — That’s all.', "That's all, thanks. — düzdür; It's all. — olmur.", "Anything else? — That's all, thanks.", 'literal'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)\b`, 'Sənə başqa heç nə lazım deyil: That’s all, thanks.', "That's all, thanks.", 'Yes desən, işçi nə istədiyini gözləyəcək.', "Anything else? — That's all, thanks.", "Anything else? — That's all, thanks.", 'situation'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?no\s*[.!]*$`, 'Yalnız “No.” sərt səslənir: No, thanks. və ya That’s all, thanks.', "That's all, thanks.", 'Cavaba thanks əlavə et.', "Anything else? — No, thanks. That's all.", "Anything else? — That's all, thanks.", 'polite'),
        other("That's all, thanks.", ex("That's all, thanks.", 'Başqa heç nə istəmirsənsə: That’s all, thanks.', "That's all, thanks. — bu qədər, sağ ol.", "Anything else? — That's all, thanks.")),
      ],
    },
    {
      type: 'choice', id: 'u6x_c10', heard: { who: 'B' }, number: 10, title: 'Dinlə və anla', why: '“I’m thirsty. Water, please.” — susamışam, su istəyir.',
      prompt: 'İdmandan sonra {B} kafeyə girir və işçiyə deyir.\n{B} nə deyir?', audio: "I'm thirsty. Water, please.",
      options: ['Acmışam. Çörək, zəhmət olmasa.', 'Susamışam. Su, zəhmət olmasa.', 'Doymuşam. Sağ ol.'], answer: 'Susamışam. Su, zəhmət olmasa.',
      variants: [
        pick('Acmışam. Çörək, zəhmət olmasa.', 'Acmışam — I’m hungry. Səsdə thirsty və water var.', ex('Susamışam. Su, zəhmət olmasa.', 'thirsty — susuz; water — su.', "I'm thirsty. — susamışam; I'm hungry. — acmışam.", "I'm thirsty. Water, please."), 'hearing'),
        pick('Doymuşam. Sağ ol.', 'Doymuşam — I’m full. Səsdə thirsty var.', ex('Susamışam. Su, zəhmət olmasa.', 'thirsty — susuz; full — tox.', "I'm thirsty. — susamışam; I'm full. — doymuşam.", "I'm thirsty. Water, please."), 'hearing'),
      ],
    },
    {
      type: 'write', id: 'u6x_c11', number: 11, title: 'Mesaj yaz', why: 'Nəzakətlə istədin və səbəbini dedin.',
      prompt: '{F} kafedədir, sənə də yemək alacaq. O sənə yazır.\nNə istədiyini nəzakətlə yaz və səbəbini də yaz.', placeholder: 'Mesajını yaz',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "I'm at the cafe! Sandwich or salad? 😊" }], reply: 'Sure! 😊' },
      rule: said(ORDER_REASON, "Can I have a salad, please? I'm hungry.", "A sandwich, please! I don't like salad."),
      variants: [
        v(String.raw`\bcan\s+i\s+(?:a|an)\s+`, 'have lazımdır: Can I have…?', 'Can I have a salad, please?', 'İstəyəndə Can I have…? deyirsən — have buraxılmır.', 'Can I have a salad, please? — düzdür; Can I a salad? — olmur.', 'Can I have a salad, please?', 'missing'),
        v(String.raw`\ban\s+(?:salad|sandwich)\b`, 's samit səsdir: a salad.', 'Can I have a salad, please?', 'an sait səsdən əvvəl gəlir: an apple, an orange.', 'a salad — düzdür; an salad — olmur.', 'Can I have a salad, please?', 'article'),
        v(String.raw`\b(?:can\s+i\s+am|i\s+am\s+have)\b`, 'am lazım deyil: Can I have…?', 'Can I have a salad, please?', 'İstəyəndə: Can I have…, please?', 'Can I have a salad, please? — düzdür.', 'Can I have a salad, please?', 'be'),
        v(String.raw`\b(salad|sandwich)\b[\s\S]*\bi\s+(?:don't|do\s+not)\s+like\s+\1`, 'İstədiyini sevmədiyini yazdın.', "A sandwich, please! I don't like salad.", 'Səbəb istədiyinə uyğun olmalıdır.', "A sandwich, please. I don't like salad. — uyğundur.", 'Can I have a salad, please?', 'meaning'),
        v(String.raw`${LEAD}(?:yes[,!.]?\s*)?(?:${ORDER('salad')}|${ORDER('sandwich')})\s*[?!.]*${END}`, 'Səbəbini də yaz.', "Can I have a salad, please? I'm hungry.", 'İstədiyini yazdın; indi niyə istədiyini də yaz.', "I'm hungry. — acam; I don't like salad. — salatı sevmirəm.", "I'm hungry.", 'missing'),
        other("Can I have a salad, please? I'm hungry.", ex("Can I have a salad, please? I'm hungry.", 'İstəyəndə Can I have…, please? yazırsan, sonra səbəbini.', 'Can I have a salad, please? — salat ala bilərəm?', 'Can I have a sandwich, please?')),
      ],
    },
    {
      type: 'choice', id: 'u6x_c12', number: 12, title: 'Düz cümləni seç', why: 'Yeməyi təriflədin: It’s delicious!',
      prompt: '{F} nənənin şorbasını dadır və tərifləmək istəyir.\nHansı cümlə düzdür?',
      options: ["I'm delicious!", "It's delicious!", 'It delicious!'], answer: "It's delicious!",
      variants: [
        pick('It delicious!', '’s lazımdır: It’s delicious!', ex("It's delicious!", 'It’s = It is. “-dır” hissəsini is verir.', "It's delicious! — düzdür; It delicious. — olmur.", "Oh, it's delicious!"), 'be'),
        pick("I'm delicious!", 'Dadlı olan şorbadır, sən yox: It’s delicious!', ex("It's delicious!", 'it — o (şorba); I — mən.', "It's delicious! — şorba çox dadlıdır.", "Oh, it's delicious!"), 'pronoun'),
      ],
    },
    {
      type: 'voice', id: 'u6x_c13', speaker: 'G', number: 13, title: 'Səslə cavab', why: 'Nəzakətlə imtina etdin və doyduğunu dedin.',
      prompt: 'Axşam {G:gen} nənəsinin evindəsən. {G} sənə yenə tort təklif edir. Sən doymusan.\nNəzakətlə imtina et və doyduğunu de.', audio: 'More cake?', reply: 'OK! 😊',
      rule: said(FULL, "No, thanks. I'm full."),
      variants: [
        be(String.raw`\bi\s+(?:have\s+)?full\b`, 'Doymuşam — I’m full.', "No, thanks. I'm full.", 'full “tox” deməkdir; “-am” hissəsini I’m verir, have yox.', "I'm full. — düzdür; I full. — olmur.", "More cake? — No, thanks. I'm full."),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?no[,!.]?\s*(?:thanks|thank\s+you)?\s*[.!]*$`, 'İmtina etdin. Səbəbi də de: I’m full.', "No, thanks. I'm full.", 'Tapşırıq iki şey istəyir: imtina etmək və doyduğunu demək.', "No, thanks. I'm full. — tam cavab.", "More cake? — No, thanks. I'm full.", 'missing'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)\b`, 'Sən doymusan, daha istəmirsən: No, thanks.', "No, thanks. I'm full.", 'Yes desən, sənə yenə tort qoyacaqlar.', "More cake? — No, thanks. I'm full.", "More cake? — No, thanks. I'm full.", 'situation'),
        v(String.raw`\bhungry\b`, 'Sən doymusan: full. hungry — ac.', "No, thanks. I'm full.", 'full — tox; hungry — ac.', "I'm full. — doymuşam; I'm hungry. — acmışam.", "More cake? — No, thanks. I'm full.", 'meaning'),
        other("No, thanks. I'm full.", ex("No, thanks. I'm full.", 'Nəzakətlə imtina edirsən və doyduğunu deyirsən.', "No, thanks. I'm full. — yox, sağ ol, doymuşam.", "More cake? — No, thanks. I'm full.")),
      ],
    },
    {
      type: 'write', id: 'u6x_c14', number: 14, title: 'Mesaj yaz', why: 'Ən sevdiyin yeməyi və içkini yazdın.',
      prompt: 'Gecə {F} sənə yazır.\nHər iki sualına öz cavabını tam cümlə ilə yaz.', placeholder: 'Mesajını yaz',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "What's your favorite food? 😊" }, { from: 'F', text: "What's your favorite drink? 😊" }], reply: 'Oh, nice! 😋' },
      rule: said(FOOD_DRINK, 'My favorite food is pizza. My favorite drink is tea.', 'My favorite drink is juice. My favorite food is cake.'),
      variants: [
        be(String.raw`\bmy\s+${FAV}\s+(?:food|drink)\s+(?!is\b)\p{L}`, 'is lazımdır: My favorite food is…', 'My favorite food is pizza.', 'Azərbaycanca “-dır” şəkilçisidir; ingiliscə is ayrı söz kimi gəlir.', 'My favorite food is pizza. — düzdür; My favorite food pizza. — olmur.', "What's your favorite food? — My favorite food is pizza."),
        v(String.raw`\b(?:my\s+the|the\s+my)\s+${FAV}\b`, 'my ilə the birlikdə gəlmir: My favorite…', 'My favorite food is pizza.', 'my özü “mənim” deməkdir; the lazım deyil.', 'My favorite food is pizza. — düzdür; My the favorite… — olmur.', "What's your favorite food? — My favorite food is pizza.", 'article'),
        v(String.raw`^(?:(?!my\b)\p{L}+[,!.]?\s+)?(?:i\s+)?${FAV}\s+(?:food|drink)\b`, 'my lazımdır: My favorite…', 'My favorite food is pizza.', '“Ən sevdiyim” — mənim: my.', 'My favorite food is pizza. — düzdür.', "What's your favorite food? — My favorite food is pizza.", 'possessive'),
        v(MY_FOOD, 'İçkini də yaz.', 'My favorite food is pizza. My favorite drink is tea.', 'İki sual var: yemək (food) və içki (drink).', 'food — yemək; drink — içki.', "What's your favorite drink? — My favorite drink is tea.", 'missing'),
        v(String.raw`${LEAD}(?:\p{L}+[!.]\s*)?${MY_FAV('drink')}${END}`, 'Yeməyi də yaz.', 'My favorite food is pizza. My favorite drink is tea.', 'İki sual var: yemək (food) və içki (drink).', 'food — yemək; drink — içki.', "What's your favorite food? — My favorite food is pizza.", 'missing'),
        other('My favorite food is pizza. My favorite drink is tea.', ex('My favorite food is pizza. My favorite drink is tea.', 'My favorite + food / drink + is + ad.', 'My favorite food is pizza. — ən sevdiyim yemək pizzadır.', "What's your favorite food? — My favorite food is pizza.")),
      ],
    },
    {
      type: 'match', mode: 'order', id: 'u6x_c15', number: 15, title: 'Söhbəti sırala', why: 'Seçim sualı, sifariş, “başqa nəsə?” və cavab düz sıradadır.',
      prompt: 'Kafedə kassadasan. İşçi səndən soruşur.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Coffee or tea?', from: 'other' }, { en: '2', az: 'Tea, please.', from: 'me' }, { en: '3', az: 'Sure. Anything else?', from: 'other' }, { en: '4', az: "That's all, thanks.", from: 'me' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Coffee or tea? → Tea, please. → Sure. Anything else? → That's all, thanks.", 'Əvvəl seçim sualı və cavab, sonra “başqa nəsə?”, sonda “bu qədər”.', 'Coffee or tea? — Tea, please.', "Anything else? — That's all, thanks."))],
    },
    {
      type: 'match', mode: 'reply', id: 'u6x_c16', number: 16, title: 'Mesajlara cavab', why: 'Hər mesaja uyğun cavabı verdin.',
      prompt: 'Axşam evdəsən. Telefonunda üç mesaj var: {F}, {B} və {G} yazıb.\nHər mesaja uyğun cavabı seç.',
      rows: [{ en: "What's your favorite drink?", az: 'My favorite drink is tea.', from: 'F' }, { en: 'Do you like cake?', az: 'Yes, I do.', from: 'B' }, { en: 'More soup?', az: "No, thanks. I'm full.", from: 'G' }],
      extra: ['Yes, I am.'],
      variants: [other('Bir mesajın cavabı yerində deyil.', ex("What's your favorite drink? — My favorite drink is tea.; Do you like cake? — Yes, I do.; More soup? — No, thanks. I'm full.", 'What’s your favorite…? — My favorite… is…; Do you like…? — Yes, I do.; doymusansa — No, thanks. I’m full.', "What's your favorite drink? — My favorite drink is tea.", "More soup? — No, thanks. I'm full."))],
    },
  ],
  result: {
    done: ['Bölmə 6 imtahanı bitdi', 'Təklifi, seçimi, sevdiyini, acdığını və doyduğunu, sifarişi və ən sevdiyin yeməyi bir yerdə yoxladın.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Təklif və seçim', text: 'İçki seçmək və nəzakətlə imtina etmək', tasks: ['u6x_c02', 'u6x_c03'] },
      { group: 'Sevirəm, sevmirəm', text: 'Nəyi sevdiyini və sevmədiyini demək və anlamaq', tasks: ['u6x_c04', 'u6x_c05', 'u6x_c06', 'u6x_c08'] },
      { group: 'Acam, susamışam, doymuşam', text: 'Acdığını, susadığını, doyduğunu demək və anlamaq', tasks: ['u6x_c10', 'u6x_c07', 'u6x_c13'] },
      { group: 'Kafedə', text: 'Sifariş vermək və “başqa nəsə?” sualına cavab', tasks: ['u6x_c09', 'u6x_c11', 'u6x_c15'] },
      { group: 'Tərif və ən sevdiyin', text: 'Yeməyi tərifləmək, ən sevdiyini yazmaq', tasks: ['u6x_c12', 'u6x_c14', 'u6x_c16'] },
    ],
    closing: 'Təbriklər! Bölmə 6-nın bacarıqlarını yoxladın.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [],
};
