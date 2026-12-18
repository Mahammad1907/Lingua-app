// Bölmə 6 · Dərs 4 — Acmışam (I'm hungry. · I'm thirsty.)
// docs/BOLME_6_XERITESI.md. Günorta bazardan {G:gen} evinə qayıdırsınız. {F} acıb, hamı susayıb; {G} mətbəxdə çörək, pendir
// təklif edir. {B} evdə yumurta bişirir və mesaj yazır (c09). Bir hissəli dərsdir (2 kart + bread, cheese, eggs).
// Götürür → Əlavə edir: Dərs 3-ün bazarı, Dərs 1-in seçim sualı (Water or juice?), Dərs 2-nin Yes, please., Bölmə 3-ün Me too!,
// Bölmə 2-nin Are you…? — Yes, I am. → acmaq, susamaq (I'm + söz), “mən də”.
// Kart: I'm hungry. · I'm thirsty. Vurğu: bread, cheese, eggs. İzah: acam / susamışam — I'm (am), have yox; mən də — Me too!
// Ekranlar: Dinlə və təkrarla (c03), dinləmə (c05), Söhbəti tamamla (c06), səslə cavab (c07, c10), cümlə seç (c08), mesaj (c09).
// Tipik səhvlər: “I hungry”, “I have hungry”, “I'm hunger”, “I too”; oxunuş: hungry — “hanqri”, thirsty — th, cheese — uzun “i”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { LEAD, SECTION, TAIL, likeMistakes, v } from './shared';

const AM = String.raw`(?:i'm|i\s+am)\s+(?:really\s+)?`;
/** “I'm hungry.”, “Yes, please. I'm hungry.”, “Oh, I'm hungry, Ilora!” */
const HUNGRY = String.raw`${LEAD}(?:(?:yes|sure|ok(?:ay)?|thanks|thank\s+you)[,!.]?\s*(?:(?:please|thanks|thank\s+you)[,!.]?\s*)?)?${AM}hungry${TAIL}`;
/** “Water, please. I'm thirsty.” or “I'm thirsty. Water, please.” */
const thirstyFor = (thing: string) =>
  String.raw`${LEAD}(?:(?:(?:can|could)\s+i\s+have\s+)?(?:a\s+)?${thing}(?:[,\s]+(?:please|thanks|thank\s+you))?[,!.?]?\s*${AM}thirsty|${AM}thirsty[,!.]?\s*(?:(?:can|could)\s+i\s+have\s+)?(?:a\s+)?${thing}(?:[,\s]+(?:please|thanks|thank\s+you))?)${TAIL.replace('[.!]', '[.!?]')}`;
/** “Are you hungry?” — “Yes, I am.”, “Yes, I am. I'm hungry.”, “Yes, I'm hungry.” */
const YES_I_AM = String.raw`${LEAD}yes[,!.]?\s*(?:i\s+am(?:[,!.]?\s*${AM}hungry)?|${AM}hungry)${TAIL}`;

/** Hungry and thirsty take am: “I'm hungry”, not “I hungry” / “I have hungry” / “I'm hunger”. */
const amMistakes = (word: 'hungry' | 'thirsty', model: string, example: string): Variant[] => [
  v(String.raw`\bi\s+(?:really\s+)?${word}\b`, `am lazımdır: I'm ${word}.`, model, `${word} “${word === 'hungry' ? 'ac' : 'susuz'}” deməkdir; “-am” hissəsini I’m verir.`, `I'm ${word}. — düzdür; I ${word}. — olmur.`, example, 'be'),
  v(String.raw`\bi\s+have\s+(?:a\s+)?(?:${word}|hunger|thirst)\b`, `${word === 'hungry' ? 'Acam' : 'Susamışam'} — I’m ${word}; have yox.`, model, 'Azərbaycanca “aclığım var” demirik; ingiliscə də I’m + söz.', `I'm ${word}. — düzdür; I have ${word}. — olmur.`, example, 'literal'),
  v(String.raw`\b(?:i'm|i\s+am)\s+(?:hunger|thirst)\b`, `Söz belədir: ${word}.`, model, `I’m-dən sonra ${word} gəlir.`, `I'm ${word}. — düzdür.`, example, 'spelling'),
];

/** “Situasiya cavabı” (pilot, 17 Dec 2026, ChatGPT + user; mockup docs/previews/ekranlar/claude-situasiya-maket-v3):
 *  someone offers `thing`; the learner takes it or not (their choice) and gives a reason. Taught by Dərs 4: yes — I'm
 *  hungry / thirsty, I like…; no — I don't like…. Also accepted when said: I'm not hungry, I'm full (right English).
 *  Taking what you dislike (“Yes, please. I don't like cheese.”), taking it while full and refusing because you are hungry
 *  do not fit (reply). Refusing what you like politely (“No, thanks. I like cheese.”) is accepted, as in Dərs 2 (milk).
 *  One part alone is incomplete (missing → “Bir hissə qaldı!”, never a language mistake). */
const situ = (who: string, thing: string, need: 'hungry' | 'thirsty', yesModel: string, noModel: string, example: string) => {
  const OFFER_YES = String.raw`(?:(?:yes|sure|ok(?:ay)?|thanks|thank\s+you)[,!.]?\s*(?:(?:please|thanks|thank\s+you)[,!.]?\s*)?|${thing}[,!.]?\s*please[,!.]?\s*)`;
  const OFFER_NO = String.raw`(?:no[,!.]?\s*(?:(?:thanks|thank\s+you)[,!.]?\s*)?(?:sorry[,!.]?\s*)?|sorry[,!.]?\s*)`;
  const LIKE = String.raw`i\s+(?:really\s+)?like\s+${thing}`;
  const POLITE_NO = String.raw`(?:no[,!.]?\s*(?:thanks|thank\s+you)[,!.]?\s*(?:sorry[,!.]?\s*)?|(?:no[,!.]?\s*)?sorry[,!.]?\s*)`;
  const YES_WHY = String.raw`(?:${AM}${need}|${LIKE})`;
  const NO_WHY = String.raw`(?:i\s+(?:really\s+)?(?:don't|do\s+not)\s+like\s+${thing}|(?:i'm|i\s+am)\s+not\s+${need}|(?:i'm|i\s+am)\s+full)`;
  const END = String.raw`(?:[,!.]?\s*(?:thanks|thank\s+you))?${TAIL}`;
  const rule = String.raw`${LEAD}(?:${OFFER_YES}${YES_WHY}(?:[,!.]?\s*(?:and\s+)?${YES_WHY})?|${OFFER_NO}${NO_WHY}|${POLITE_NO}${LIKE})${END}`;
  const YES = String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b`, NO = String.raw`^(?:\p{L}+[,!.]?\s+)?(?:no|sorry)\b`;
  const variants: Variant[] = [
    v(String.raw`${YES}[^?]*?\bi\s+(?:really\s+)?(?:don'?t|do\s+not)\s+like\b`, 'Razılaşırsan, amma sevmirsən? Bu vəziyyətə uyğun gəlmir. Birini seç.', noModel,
      'Sevmədiyin şeyi qəbul etmək qəribə səslənir. Razılaşırsansa — səbəb uyğun olsun; imtina edirsənsə — I don’t like….', `${yesModel} / ${noModel}`, example, 'reply'),
    // Taking it while full / not hungry: the reason does not fit the answer. (Refusing what you like is accepted, as
    // “No, thanks. I like milk.” in Dərs 2 — 16 Dec decision: one may like it and not want it now.)
    v(String.raw`${YES}[^?]*?\b(?:(?:i'm|i\s+am)\s+(?:not\s+${need}|full))\b`, 'Razılaşırsan, amma səbəb buna uyğun deyil. Birini seç.', yesModel,
      `Razılaşırsansa — səbəb: I’m ${need}. İmtina edirsənsə — No, thanks.`, `${yesModel} / ${noModel}`, example, 'reply'),
    v(String.raw`${NO}(?![^?]*\bnot\b)[^?]*?\b(?:i'm|i\s+am)\s+${need}\b`, `İmtina edirsən, amma ${need === 'hungry' ? 'acsan' : 'susamısan'}? Səbəb cavabına uyğun olsun.`, yesModel,
      `${need === 'hungry' ? 'Acsansa' : 'Susamısansa'} — Yes, please. İmtina edirsənsə — səbəbi başqa olur: I don’t like….`, `${yesModel} / ${noModel}`, example, 'reply'),
    v(String.raw`^(?:\p{L}+[,!.]?\s+)?no[,!.]?\s*i\s+(?:don't|do\s+not)\s*[.!]*$`, 'No, I don’t. — Do you…? sualının cavabıdır. Təklifə: No, thanks.', noModel,
      'Təklifə Yes, please. və ya No, thanks. ilə cavab verirsən, sonra səbəbini deyirsən.', `${noModel} — tam cavab.`, example, 'reply'),
    v(String.raw`(?:${YES}[,!.]?\s*(?:please|thanks|thank\s+you)?|^${thing}[,!.]?\s*please|^(?:thanks|thank\s+you)[,!.]?)\s*[.!]*$`, 'Təklifə cavab verdin. İndi səbəbini də de.', yesModel,
      'Tapşırıq iki şey istəyir: təklifə cavab və səbəb.', `${yesModel} — tam cavab.`, example, 'missing'),
    v(String.raw`${NO}[,!.]?\s*(?:thanks|thank\s+you)?[,!.]?\s*(?:sorry)?\s*[.!]*$`, 'Təklifə cavab verdin. İndi səbəbini də de.', noModel,
      'Tapşırıq iki şey istəyir: təklifə cavab və səbəb.', `${noModel} — tam cavab.`, example, 'missing'),
    v(String.raw`${LEAD}${YES_WHY}${END}`, 'Səbəbini dedin. Əvvəl təklifə cavab ver: Yes, please.', yesModel,
      'Tapşırıq iki şey istəyir: təklifə qısa cavab (Yes, please. / No, thanks.) və səbəb.', `${yesModel} — tam cavab.`, example, 'missing'),
    v(String.raw`${LEAD}${NO_WHY}${END}`, 'Səbəbini dedin. Əvvəl nəzakətlə cavab ver: No, thanks.', noModel,
      'Tapşırıq iki şey istəyir: təklifə qısa cavab (Yes, please. / No, thanks.) və səbəb.', `${noModel} — tam cavab.`, example, 'missing'),
    ...amMistakes(need, yesModel, example),
    ...likeMistakes(noModel, example),
    other(yesModel, ex(`${yesModel} / ${noModel}`, 'Əvvəl təklifə qısa cavab verirsən, sonra səbəbini deyirsən.', `${yesModel} — razılaşanda; ${noModel} — imtina edəndə.`, example)),
  ];
  return {
    rule: said(rule, yesModel, noModel), variants, choices: ['yes', 'no'], reply: 'Here you go!',
    situation: {
      who, samples: [yesModel, noModel],
      replies: [{ when: NO, text: 'Oh, OK!' }],
      parts: [
        { pattern: String.raw`^(?:(?:hi|hello|oh)[,!.]?\s*)?(?:yes|sure|ok(?:ay)?|no|sorry|thanks|thank\s+you|${thing}[,!.]?\s*please)\b`, done: 'Təklifə cavab verdin.', todo: 'Əvvəl təklifə cavab ver: Yes, please. və ya No, thanks.' },
        { pattern: String.raw`\b(?:hungry|thirsty|full|like\s+${thing})\b`, done: 'Səbəbini dedin.', todo: 'İndi səbəbini də de.' },
      ],
    },
  };
};

export const lesson4: DesignLesson = {
  id: 'a1_en_b6_d4', order: 93, unit: 6, number: 4, title: 'Acmışam', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6d4_c01', badge: SECTION, subtitle: 'Günortadır. Bazardan {G:gen} evinə qayıtmısınız. Hamı acıb və susayıb, {G} mətbəxdə süfrə açır.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Acdığımı və susadığımı deyə bilirəm.' },
        { icon: 'wave', text: '“Mən də” deyə bilirəm.' },
        { icon: 'bye', text: 'Mesajla acdığımı yaza bilirəm.' },
      ],
    },
    {
      type: 'word', id: 'u6d4_c02', number: 2, scenes: ['mascot/point'],
      word: "I'm hungry.", pronunciation: '/aɪm ˈhʌŋɡri/', reading: 'aym hanqri', az: 'Acmışam.',
      structure: ["I'm + hungry."],
      notes: ['hungry — ac. “Acam” — I’m hungry: am lazımdır, have yox. u burada “a” kimi: HAN-qri.'],
      example: "I'm hungry. — Me too!", exampleAz: 'Acmışam. — Mən də!',
    },
    {
      type: 'voice', id: 'u6d4_c03', number: 3, title: 'Dinlə və təkrarla', why: 'Cümləni dedin: I’m hungry.', hint: 'Əvvəl yavaş dinlə: I’m qısadır, hungry-də vurğu birinci hecadadır.',
      prompt: 'Bazardan sonra {G:gen} evinə qayıdırsınız. {F} deyir ki, acıb.\nDinlə, sonra eyni cür de.', audio: "I'm hungry.", repeat: { stress: 'hun', note: 'hungry — “hanqri”: u burada “a” kimi, ng birləşir.', reading: 'aym HAN-qri' },
      rule: said(HUNGRY, "I'm hungry."),
      variants: [...amMistakes('hungry', "I'm hungry.", "I'm hungry. — Me too!"), other("I'm hungry.", ex("I'm hungry.", 'Acdığını I’m hungry. ilə deyirsən.', "I'm hungry. — acmışam.", "I'm hungry. — Me too!"))],
      review: {
        title: 'Dinlə və təkrarla', why: 'Cümləni dedin: I’m hungry.', hint: 'Sürət düyməsi ilə yavaş dinlə, sonra cümləni bir nəfəsdə de.',
        prompt: 'Ofisdə günortadır. {B} saata baxıb deyir ki, acıb.\nDinlə, sonra eyni cür de.', audio: "I'm hungry.", repeat: { stress: 'hun', note: 'hungry — “hanqri”: u burada “a” kimi, ng birləşir.', reading: 'aym HAN-qri' },
        rule: said(HUNGRY, "I'm hungry."),
        variants: [...amMistakes('hungry', "I'm hungry.", "I'm hungry. — Me too!"), other("I'm hungry.", ex("I'm hungry.", 'Acdığını I’m hungry. ilə deyirsən.', "I'm hungry. — acmışam.", "I'm hungry. — Me too!"))],
      },
    },
    {
      type: 'word', id: 'u6d4_c04', number: 4, scenes: ['mascot/point'],
      word: "I'm thirsty.", pronunciation: '/aɪm ˈθɜrsti/', reading: 'aym **th**örsti', az: 'Susamışam.',
      structure: ["I'm + thirsty."],
      notes: ['thirsty — susuz. th — dilin ucu dişlərin arasında; “t” və “s” yox. Vurğu birinci hecadadır.'],
      example: "I'm thirsty. Water, please.", exampleAz: 'Susamışam. Su, zəhmət olmasa.',
    },
    {
      type: 'choice', id: 'u6d4_c05', heard: { who: 'F' }, number: 6, title: 'Dinlə və anla', why: 'I’m thirsty. — “susamışam”.', hint: 'hungry — ac, thirsty — susuz. Hansını eşidirsən?',
      prompt: '{G} mətbəxdə su stəkanlarını qoyur. {F} ona deyir.\n{F} nə deyir?', audio: "I'm thirsty.",
      options: ['Acmışam.', 'Susamışam.', 'Mən də!'], answer: 'Susamışam.',
      variants: [
        pick('Acmışam.', 'Acmışam — I’m hungry. Səsdə thirsty var.', ex('Susamışam.', 'thirsty — susuz; hungry — ac.', "I'm thirsty. — susamışam; I'm hungry. — acmışam.", "I'm thirsty."), 'hearing'),
        pick('Mən də!', 'Mən də — Me too! Səsdə I’m thirsty var.', ex('Susamışam.', 'I’m thirsty — susamışam.', "I'm thirsty. — susamışam; Me too! — mən də.", "I'm thirsty."), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'I’m hungry. — “acmışam”.', hint: 'hungry — ac, thirsty — susuz. Hansını eşidirsən?',
        prompt: 'Ofisdə günortadır. {B} sənin masana gəlib deyir.\n{B} nə deyir?', audio: "I'm hungry.",
        options: ['Susamışam.', 'Mən də!', 'Acmışam.'], answer: 'Acmışam.',
        variants: [
          pick('Susamışam.', 'Susamışam — I’m thirsty. Səsdə hungry var.', ex('Acmışam.', 'hungry — ac; thirsty — susuz.', "I'm hungry. — acmışam; I'm thirsty. — susamışam.", "I'm hungry."), 'hearing'),
          pick('Mən də!', 'Mən də — Me too! Səsdə I’m hungry var.', ex('Acmışam.', 'I’m hungry — acmışam.', "I'm hungry. — acmışam; Me too! — mən də.", "I'm hungry."), 'hearing'),
        ],
      },
    },
    {
      type: 'choice', id: 'u6d4_c06', number: 7, title: 'Söhbəti tamamla', why: '{G} də acıb: Me too!', hint: '“Mən də” ingiliscə iki sözdür. Bölmə 3-dən xatırla.',
      prompt: '{F} {G:dat} deyir ki, acıb. {G} də acıb.\nHansı cavab uyğundur?',
      dialog: [{ from: 'F', text: "I'm hungry." }],
      gap: { speaker: 'G', before: '', after: '' },
      options: ['I too!', 'Me too!', "I'm too!"], answer: 'Me too!',
      variants: [
        pick('I too!', '“Mən də” — Me too!, I too yox.', ex('Me too!', 'Qısa “mən də” — Me too!', "I'm hungry. — Me too!", "I'm hungry. — Me too!"), 'pronoun'),
        pick("I'm too!", '“Mən də” — Me too!', ex('Me too!', 'Qısa “mən də” — Me too! Burada I’m lazım deyil.', "I'm hungry. — Me too!", "I'm hungry. — Me too!"), 'pronoun'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{G} də susayıb: Me too!', hint: '“Mən də” ingiliscə iki sözdür.',
        prompt: 'Ofisdə {B} {G:dat} deyir ki, susayıb. {G} də susayıb.\nHansı cavab uyğundur?',
        dialog: [{ from: 'B', text: "I'm thirsty." }],
        gap: { speaker: 'G', before: '', after: '' },
        options: ["I'm too!", 'I too!', 'Me too!'], answer: 'Me too!',
        variants: [
          pick('I too!', '“Mən də” — Me too!, I too yox.', ex('Me too!', 'Qısa “mən də” — Me too!', "I'm thirsty. — Me too!", "I'm thirsty. — Me too!"), 'pronoun'),
          pick("I'm too!", '“Mən də” — Me too!', ex('Me too!', 'Qısa “mən də” — Me too! Burada I’m lazım deyil.', "I'm thirsty. — Me too!", "I'm thirsty. — Me too!"), 'pronoun'),
        ],
      },
    },
    {
      type: 'voice', id: 'u6d4_c07', speaker: 'G', number: 8, title: 'Səslə cavab', why: 'Razılaşdın və acdığını dedin.', hint: 'Əvvəl “hə, zəhmət olmasa”, sonra “acmışam”.',
      prompt: '{G} çörək kəsir və sənə təklif edir. Sən acsan.\nRazılaş və acdığını de.', audio: 'Bread?', reply: 'Here you go!',
      rule: said(HUNGRY, "Yes, please. I'm hungry.", "I'm hungry."),
      variants: [...amMistakes('hungry', "Yes, please. I'm hungry.", "Bread? — Yes, please. I'm hungry."),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Razılaşdın. Acdığını da de: I’m hungry.', "Yes, please. I'm hungry.", 'Tapşırıq iki şey istəyir: razılaşmaq və acdığını demək.', "Yes, please. I'm hungry. — tam cavab.", "Bread? — Yes, please. I'm hungry.", 'missing'),
        v(String.raw`\bthirsty\b`, 'Sən acsan: hungry.', "Yes, please. I'm hungry.", 'hungry — ac; thirsty — susuz.', "I'm hungry. — acmışam; I'm thirsty. — susamışam.", "Bread? — Yes, please. I'm hungry.", 'meaning'),
        other("Yes, please. I'm hungry.", ex("Yes, please. I'm hungry.", 'Razılaşırsan və acdığını deyirsən.', "I'm hungry. — acmışam.", "Bread? — Yes, please. I'm hungry."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Razılaşdın və acdığını dedin.', hint: 'Əvvəl “hə, zəhmət olmasa”, sonra “acmışam”.',
        prompt: 'Kafedə {B} sənə öz çörəyindən təklif edir. Sən acsan.\nRazılaş və acdığını de.', audio: 'Bread?', reply: 'Here you go!',
        rule: said(HUNGRY, "Yes, please. I'm hungry.", "I'm hungry."),
        variants: [...amMistakes('hungry', "Yes, please. I'm hungry.", "Bread? — Yes, please. I'm hungry."),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|ok(?:ay)?)[,!.]?\s*(?:please)?\s*[.!]*$`, 'Razılaşdın. Acdığını da de: I’m hungry.', "Yes, please. I'm hungry.", 'Tapşırıq iki şey istəyir: razılaşmaq və acdığını demək.', "Yes, please. I'm hungry. — tam cavab.", "Bread? — Yes, please. I'm hungry.", 'missing'),
          other("Yes, please. I'm hungry.", ex("Yes, please. I'm hungry.", 'Razılaşırsan və acdığını deyirsən.', "I'm hungry. — acmışam.", "Bread? — Yes, please. I'm hungry."))],
      },
    },
    {
      // Situasiya cavabı (pilot): was “Düz cavabı seç” with three options (they are gone: Kömək now ends with two right
      // examples, one per choice). cheese is still taught here: “Cheese?” is shown with the YENİ highlight (speaking
      // tasks never count as listening, so the line is not hidden; the situation itself does not name the food).
      type: 'voice', id: 'u6d4_c08', number: 9, title: 'Situasiya cavabı', why: 'Təklifə cavab verdin və səbəbini dedin.', hintAssists: true,
      hint: 'Cheese? — “pendir istəyirsən?” Əvvəl təklifə qısa cavab ver, sonra səbəbini de: acsan, ya da sevmirsən.',
      prompt: 'Kafedəsən. İşçi sənə bir şey təklif edir.\nTəklifə cavab ver və səbəbini de.', audio: 'Cheese?',
      ...situ('Kafe işçisi', 'cheese', 'hungry', "Yes, please. I'm hungry.", "No, thanks. I don't like cheese.", "Cheese? — Yes, please. I'm hungry."),
      review: {
        title: 'Situasiya cavabı', why: 'Təklifə cavab verdin və səbəbini dedin.', hintAssists: true,
        hint: 'Milk? — “süd istəyirsən?” Əvvəl təklifə qısa cavab ver, sonra səbəbini de: susamısan, ya da sevmirsən.',
        prompt: 'Ofisdəsən. Həmkarın sənə bir şey təklif edir.\nTəklifə cavab ver və səbəbini de.', audio: 'Milk?',
        ...situ('Həmkarın', 'milk', 'thirsty', "Yes, please. I'm thirsty.", "No, thanks. I don't like milk.", "Milk? — No, thanks. I don't like milk."),
      },
    },
    {
      type: 'write', id: 'u6d4_c09', number: 10, title: 'Mesaj yaz', why: 'Yazdın: Yes, I am. I’m hungry.', hint: 'Sual Are ilə başlayır. Qısa cavabda hansı köməkçi söz gəlir? Sonra acdığını de.',
      prompt: '{B} evdə yemək bişirir və sənə yazır. Sən hələ çox acsan.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! I have eggs and cheese. Are you hungry? 🍳' }], reply: 'OK! 😄' },
      tiles: ['Yes,', 'I', 'am.', "I'm", 'hungry', '.', 'have', 'do.'], rule: said(YES_I_AM, "Yes, I am. I'm hungry.", 'Yes, I am.'),
      variants: [
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+do\b`, 'Sual Are ilə başlayır — cavabda am: Yes, I am.', "Yes, I am. I'm hungry.", 'Are you…? — Yes, I am.; Do you…? — Yes, I do.', "Are you hungry? — Yes, I am.", "Are you hungry? — Yes, I am. I'm hungry.", 'be'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i'm\s*[.!]*$`, 'Qısa cavabın sonunda I’m olmur: Yes, I am.', "Yes, I am. I'm hungry.", 'Qısa cavab tam yazılır: Yes, I am.', 'Are you hungry? — Yes, I am.', "Are you hungry? — Yes, I am. I'm hungry.", 'be'),
        ...amMistakes('hungry', "Yes, I am. I'm hungry.", "Are you hungry? — Yes, I am. I'm hungry."),
        other("Yes, I am. I'm hungry.", ex("Yes, I am. I'm hungry.", 'Are you…? sualına Yes, I am. ilə cavab verirsən.', "Yes, I am. I'm hungry. — hə, acmışam.", "Are you hungry? — Yes, I am."))],
      review: {
        title: 'Mesaj yaz', why: 'Yazdın: Yes, I am. I’m hungry.', hint: 'Sual Are ilə başlayır. Qısa cavabda hansı köməkçi söz gəlir? Sonra acdığını de.',
        prompt: 'İş günüdür, günortadır. {F} kafedən sənə yazır. Sən acsan.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "I'm at the cafe. I have bread and cheese. Are you hungry?" }], reply: 'OK! 😄' },
        tiles: ["I'm", 'do.', 'Yes,', 'hungry', 'am.', 'I', '.', 'have'], rule: said(YES_I_AM, "Yes, I am. I'm hungry.", 'Yes, I am.'),
        variants: [
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes[,!.]?\s*i\s+do\b`, 'Sual Are ilə başlayır — cavabda am: Yes, I am.', "Yes, I am. I'm hungry.", 'Are you…? — Yes, I am.; Do you…? — Yes, I do.', "Are you hungry? — Yes, I am.", "Are you hungry? — Yes, I am. I'm hungry.", 'be'),
          ...amMistakes('hungry', "Yes, I am. I'm hungry.", "Are you hungry? — Yes, I am. I'm hungry."),
          other("Yes, I am. I'm hungry.", ex("Yes, I am. I'm hungry.", 'Are you…? sualına Yes, I am. ilə cavab verirsən.', "Yes, I am. I'm hungry. — hə, acmışam.", "Are you hungry? — Yes, I am."))],
      },
    },
    {
      type: 'voice', id: 'u6d4_c10', speaker: 'F', number: 11, title: 'Səslə cavab', why: 'İçki istədin və susadığını dedin.', hint: 'Yes demə — seçdiyin içkini de, sonra “susamışam”.',
      prompt: 'Yeməkdən sonra {F} içki tökür və səndən soruşur. Sən susamısan.\nİkisindən birini seç, istə və susadığını de.', audio: 'Water or juice?', reply: 'Here you go!', choices: ['water', 'juice'],
      rule: said(`(?:${thirstyFor('water')})|(?:${thirstyFor('juice')})`, "Water, please. I'm thirsty.", "I'm thirsty. Juice, please."),
      variants: [...amMistakes('thirsty', "Water, please. I'm thirsty.", "Water or juice? — Water, please. I'm thirsty."),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b`, 'Bu, hə/yox sualı deyil — seçim sualıdır.', "Water, please. I'm thirsty.", 'or — “yoxsa”: cavabda seçdiyin şeyin adı gəlir.', "Water, please. — düzdür; Yes, please. — olmur.", "Water or juice? — Water, please. I'm thirsty.", 'reply'),
        v(String.raw`\bhungry\b`, 'Sən susamısan: thirsty.', "Water, please. I'm thirsty.", 'thirsty — susuz; hungry — ac.', "I'm thirsty. — susamışam; I'm hungry. — acmışam.", "Water or juice? — Water, please. I'm thirsty.", 'meaning'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:a\s+)?(?:water|juice)(?:[,\s]+please)?\s*[.!]*$`, 'İçki istədin. Susadığını da de: I’m thirsty.', "Water, please. I'm thirsty.", 'Tapşırıq iki şey istəyir: seçmək və susadığını demək.', "Water, please. I'm thirsty. — tam cavab.", "Water or juice? — Water, please. I'm thirsty.", 'missing'),
        other("Water, please. I'm thirsty.", ex("Water, please. I'm thirsty. / Juice, please. I'm thirsty.", 'Seçdiyin içki + please, sonra I’m thirsty.', "I'm thirsty. — susamışam.", "Water or juice? — Water, please. I'm thirsty."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'İçki istədin və susadığını dedin.', hint: 'Yes demə — seçdiyin içkini de, sonra “susamışam”.',
        prompt: 'Ofisdə iclasdan sonra {B} səndən soruşur. Sən susamısan.\nİkisindən birini seç, istə və susadığını de.', audio: 'Tea or water?', reply: 'Here you go!', choices: ['tea', 'water'],
        rule: said(`(?:${thirstyFor('water')})|(?:${thirstyFor('tea')})`, "Water, please. I'm thirsty.", "I'm thirsty. Tea, please."),
        variants: [...amMistakes('thirsty', "Water, please. I'm thirsty.", "Tea or water? — Water, please. I'm thirsty."),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b`, 'Bu, hə/yox sualı deyil — seçim sualıdır.', "Water, please. I'm thirsty.", 'or — “yoxsa”: cavabda seçdiyin şeyin adı gəlir.', "Water, please. — düzdür; Yes, please. — olmur.", "Tea or water? — Water, please. I'm thirsty.", 'reply'),
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:a\s+)?(?:water|tea)(?:[,\s]+please)?\s*[.!]*$`, 'İçki istədin. Susadığını da de: I’m thirsty.', "Water, please. I'm thirsty.", 'Tapşırıq iki şey istəyir: seçmək və susadığını demək.', "Water, please. I'm thirsty. — tam cavab.", "Tea or water? — Water, please. I'm thirsty.", 'missing'),
          other("Water, please. I'm thirsty.", ex("Water, please. I'm thirsty. / Tea, please. I'm thirsty.", 'Seçdiyin içki + please, sonra I’m thirsty.', "I'm thirsty. — susamışam.", "Tea or water? — Water, please. I'm thirsty."))],
      },
    },
  ],
  result: {
    done: ['Dərs 4 tamamlandı', 'Artıq acdığını, susadığını və “mən də” deyirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: '“Acmışam / susamışam” cümləsini anlamaq və düz cavabı seçmək', tasks: ['u6d4_c05', 'u6d4_c06', 'u6d4_c08'] },
      { group: 'Danışıq', text: 'Acdığını və susadığını demək, təklifə cavab vermək', tasks: ['u6d4_c03', 'u6d4_c07', 'u6d4_c10'] },
      { group: 'Yazı', text: '“Acsan?” sualına mesajla cavab vermək', tasks: ['u6d4_c09'] },
    ],
    closing: 'Növbəti dərs — kafedə sifariş.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: "I'm hungry.", translation: 'Acmışam.', example: "I'm hungry. — Me too!", exampleAz: 'Acmışam. — Mən də!', usageNote: 'I’m + hungry; have yox. Oxunuş: hanqri.', pronunciation: '/aɪm ˈhʌŋɡri/', teachCard: 'u6d4_c02' },
    { word: "I'm thirsty.", translation: 'Susamışam.', example: "I'm thirsty. Water, please.", exampleAz: 'Susamışam. Su, zəhmət olmasa.', usageNote: 'th — dilin ucu dişlərin arasında.', pronunciation: '/aɪm ˈθɜrsti/', teachCard: 'u6d4_c04' },
    { word: 'bread', translation: 'çörək', reading: 'bred', example: "Bread? — Yes, please. I'm hungry.", exampleAz: 'Çörək? — Hə, zəhmət olmasa. Acmışam.', usageNote: 'ea burada qısa “e”: bred.', pronunciation: '/brɛd/', teachCard: 'u6d4_c07' },
    { word: 'cheese', translation: 'pendir', reading: 'çiiz', example: "Cheese? — Yes, please. I'm hungry.", exampleAz: 'Pendir? — Hə, zəhmət olmasa. Acmışam.', usageNote: 'ee — uzun “i”, sonu “z”: çiiz.', pronunciation: '/tʃiz/', teachCard: 'u6d4_c08' },
    { word: 'eggs', translation: 'yumurta (cəm)', reading: 'eqz', example: 'I have eggs and cheese.', exampleAz: 'Yumurta və pendirim var.', usageNote: 'Bir ədəd: an egg.', pronunciation: '/ɛɡz/', teachCard: 'u6d4_c09' },
  ],
};

// Müəllim izahı: hungry / thirsty go with I'm (not have, not without am); “me too” is Me too!
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u6d4_c04', card: {
    type: 'explain', id: 'u6d4_c04t', number: 0,
    lead: 'Acam, susamışam — ingiliscə I’m ilə deyilir.', focus: "I'm",
    sections: [
      { title: 'I’m + söz', text: 'hungry — ac, thirsty — susuz. “-am” hissəsini I’m verir. have işlənmir.', pairs: [{ en: "I'm hungry.", az: 'Acmışam.' }, { en: "I'm thirsty.", az: 'Susamışam.' }] },
      { title: 'Mən də', text: 'Kimsə acdığını deyir, sən də acsan — qısa cavab:', pairs: [{ en: "I'm hungry. — Me too!", az: 'Acmışam. — Mən də!' }] },
    ],
    attention: '“I hungry” və “I have hungry” olmur. Düzü: I’m hungry.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u6d4_c04t: { title: 'Acam, susamışam necə deyilir?', eg: "I'm hungry. I'm thirsty.", topic: 'short' },
};
