// Faza 3 (19 Dec 2026, owner): Bölmə 1 lessons d5–d6 moved onto the existing V2 modes. One file per lesson group so the
// group agents work in parallel; helpers come from ./unit1. Every id here waits in F3_D56 (src/config/screensPilot.ts)
// until the group is checked; then it leaves the list.
// Cast (owner, 19 Dec 2026): İlora, Lamir, Nora (the bun face) and unnamed helpers only — no Tessa / 'friend' voice in
// Bölmə 1–3. Every heard line is a recording the app already has, in its speaker's own voice (no new audio).
import { ex, goal, insteadOf, other, pick } from '../unit1/build';
import { lesson5 } from '../unit1/lesson5';
import type { DesignLesson, SituationSpec, Variant, VoiceTask, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';
import { fieldOf } from './unit1';

type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
function oldCard<T>(lesson: DesignLesson, id: string): Old<T> {
  return lesson.cards.find(c => 'id' in c && c.id === id) as unknown as Old<T>;
}

/** W1 over an old write card whose content stays word for word (check-screens SAME_CONTENT): only screen and chat are new. */
function writeOver(lesson: DesignLesson, id: string, screen: WriteTask['screen'], chat: WriteTask['chat'], reviewChat: WriteTask['chat']): ScreenOverride {
  const { id: _i, number: _n, hintAssists: _h, review, ...rest } = oldCard<WriteTask>(lesson, id);
  return { ...rest, screen, chat, review: { ...review, screen, chat: reviewChat } };
}
/** A one-sentence answer: the situation has no parts (s1Common checks parts only when given; goalParts reads none). */
const oneAnswer = (who: string, samples: string[]) => ({ who, samples }) as unknown as SituationSpec;
/** S1 over an old voice card: rule, hint, audio, speaker and explanations stay the old card's; prompt, situation, reply
 *  and channel are new (check-screens S1_NEW_TEXT / S1_NEW_KEYS). */
function speakOver(lesson: DesignLesson, id: string, screen: VoiceTask['screen'], extra: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const { id: _i, number: _n, hintAssists: _h, review: oldReview, ...rest } = oldCard<VoiceTask>(lesson, id);
  return { ...rest, ...extra, screen, review: { ...oldReview, ...review, screen } };
}

// ── Dərs 5 ──
const THANKS = goal(['thanks'], ['Thank you!', 'Thanks!']);
const WELCOME = goal(['welcome'], ["You're welcome!", "You're welcome."]);
const thanksMistakes = (model: string): Variant[] => [
  insteadOf('welcome', 'Kömək sənə edildi — təşəkkür edən sənsən.', ex(model, '“You’re welcome” təşəkkürə cavabdır. Burada sənə kömək etdilər, sən təşəkkür edirsən.', 'Kömək alanda: Thank you! / Thanks!', 'Thanks!'), 'reply'),
  other('Sənə kömək etdilər. Ona nə deyirsən?', ex(model, 'Kimsə sənə kömək edəndə və ya nəsə verəndə təşəkkür edirsən.', 'Thank you! / Thanks! — təşəkkür.', 'Thank you!')),
];
const welcomeMistakes = (model: string): Variant[] => [
  insteadOf('thanks', 'Təşəkkürü qaytarmırsan — ona cavab verirsən.', ex(model, 'Kömək edən sənsən. Təşəkkürə təşəkkürlə yox, “Dəyməz” ilə cavab verilir.', 'Thank you → You’re welcome.', "Thanks! — You're welcome!"), 'reply'),
  { match: { pattern: String.raw`^\s*please\b` }, kind: 'meaning', short: 'please xahiş edəndə deyilir.',
    explain: ex(model, '“Please” “buyurun” deyil, “zəhmət olmasa”dır. Təşəkkürə cavab “You’re welcome”dur.', 'Please — xahiş; You’re welcome — təşəkkürə cavab.', "Thank you! — You're welcome!") },
  other('Təşəkkürə cavab ver.', ex(model, 'Sən kömək etdin, sənə təşəkkür etdilər. İndi “Dəyməz” deyirsən.', 'Thank you → You’re welcome.', "You're welcome!")),
];

// ── Dərs 6 ──
const chatLine = (from: 'G' | 'B' | 'other', name: string, text: string) => (from === 'other' ? { from, name, text, face: 'bun' as const } : { from, name, text });

export const unit1D56Screens: Record<string, ScreenOverride> = {
  // R1 “Kimə?” (d5_c06, old “Kim nə dedi?” match): İlora's notes to the party guests — each guest's situation (a word in
  // the bubble, the doorway, the empty badge) asks for one note. One face, one person (check-screens): curly = Ali, the
// glasses guest = “Ad kartı boş olan qonaq” as in d4_c02, bun = Nora.
  d5_c06: {
    type: 'drag', screen: 'R1.kime', title: 'Qeydləri qonaqlara ver',
    why: 'Təşəkkürə “Dəyməz”, adı bilinməyənə ad sualı, gedənə sağollaşma.',
    hint: 'Qonağa bax: sənə təşəkkür edir, adı bilinmir, yoxsa gedir?',
    prompt: 'Kursun bayram axşamıdır. {G} qonaqlara qısa qeydlər yazıb.\nHər qeydi uyğun qonağa ver.',
    people: [{ id: 'nora', label: 'Nora' }, { id: 'badge', label: 'Ad kartı boş olan qonaq' }, { id: 'ali', label: 'Ali' }],
    guests: { nora: { art: 'bun', says: 'Thank you!' }, badge: { art: 'glasses', blankBadge: true }, ali: { art: 'curly', door: 'out' } },
    chips: ["What's your name?", 'Bye!', "You're welcome."],
    answers: { nora: "You're welcome.", badge: "What's your name?", ali: 'Bye!' },
    helpPlace: 'ali',
    variants: [
      fieldOf('nora', 'Nora təşəkkür edir. Təşəkkürə cavab verilir.',
        ex("Nora — You're welcome.", '“Thank you!” deyənə “You’re welcome.” ilə cavab verilir.', 'Thank you! — You’re welcome.', "You're welcome."), 'reply'),
      fieldOf('badge', 'Bu qonağın adı bilinmir: kartı boşdur.',
        ex("Ad kartı boş olan qonaq — What's your name?", 'Adı bilinməyəndən adını soruşurlar.', "What's your name? — ad sualı.", "Hi! What's your name?"), 'reply'),
      fieldOf('ali', 'Ali çantası ilə qapıdan çıxır. Gedənə sağollaşırlar.',
        ex('Ali — Bye!', 'Gedən adama sağollaşma sözü deyilir.', 'Bye! — sağ ol, görüşənədək.', 'Bye!'), 'reply'),
    ],
    review: {
      screen: 'R1.kime', title: 'Qeydləri qonaqlara ver',
      why: 'Gələnə salam, təşəkkürə “Dəyməz”, adı bilinməyənə ad sualı.',
      hint: 'Qonağa bax: yenicə gəlib, sənə təşəkkür edir, yoxsa adı bilinmir?',
      prompt: 'Bayram axşamı davam edir. {G} qonaqlara yenə qeyd yazıb.\nHər qeydi uyğun qonağa ver.',
      people: [{ id: 'ali', label: 'Ali' }, { id: 'nora', label: 'Nora' }, { id: 'badge', label: 'Ad kartı boş olan qonaq' }],
      guests: { ali: { art: 'curly', door: 'in' }, nora: { art: 'bun', says: 'Thanks!' }, badge: { art: 'glasses', blankBadge: true } },
      chips: ["You're welcome.", "What's your name?", 'Hello!'],
      answers: { ali: 'Hello!', nora: "You're welcome.", badge: "What's your name?" },
      helpPlace: 'ali',
      variants: [
        fieldOf('ali', 'Ali qapıdan indicə girir. Ona ilk deyilən söz lazımdır.',
          ex('Ali — Hello!', 'Gələn adamı əvvəl salamlayırlar.', 'Hello! — gələnə ilk söz.', 'Hello!'), 'reply'),
        fieldOf('nora', 'Nora təşəkkür edir. Təşəkkürə cavab verilir.',
          ex("Nora — You're welcome.", '“Thanks!” deyənə “You’re welcome.” ilə cavab verilir.', 'Thanks! — You’re welcome.', "You're welcome."), 'reply'),
        fieldOf('badge', 'Bu qonağın adı bilinmir: kartı boşdur.',
          ex("Ad kartı boş olan qonaq — What's your name?", 'Adı bilinməyəndən adını soruşurlar.', "What's your name? — ad sualı.", "Hi! What's your name?"), 'reply'),
      ],
    },
  },
  // L1 “Kimə?” (d5_c07, old “Cavabı seç”): who helped İlora? The helper is the one who answers her thanks. Nora's
  // “I'm fine, thanks.” carries “thanks” too — the word alone does not decide. Review: Nora's books, the course, water.
  d5_c07: {
    type: 'choice', screen: 'L1.kime', title: 'Çayı köməkçiyə ver',
    why: 'You’re welcome — təşəkkürə cavabdır: kömək edən odur.',
    hint: 'Kim təşəkkür edir, kim ona cavab verir? Hər sözü sonuna qədər dinlə.',
    prompt: 'Kafedə masadakılardan birinin çantası yerə düşdü, başqası ona kömək etdi.\nKöməyə görə çay sifariş olunub. Dinlə və çayı köməkçiyə ver.',
    give: { place: 'cafe', item: 'tea', thanks: 'Thanks!', narrowNote: 'Təşəkkürə kim cavab verir? Diqqətlə dinlə.', people: [
      { label: '{G}', art: 'ilora', voice: 'girl', line: 'Thank you!' },
      { label: 'Nora', art: 'bun', voice: 'strangerF', line: "I'm fine, thanks." },
      { label: '{B}', art: 'lamir', voice: 'boy', line: "You're welcome." },
    ] },
    options: ['{G}', 'Nora', '{B}'], answer: '{B}',
    fewerDrop: ['Nora'],
    variants: [
      pick('{G}', '{G} təşəkkür edir: kömək alan odur.', ex("{B} — You're welcome.", '{G} “Thank you!” dedi: o, kömək aldı. {B} “You’re welcome.” dedi: təşəkkürə cavab verdi, deməli kömək edən odur.', 'Thank you! — təşəkkür; You’re welcome. — təşəkkürə cavab.', "Thank you! — You're welcome."), 'hearing'),
      pick('Nora', 'Nora öz halını deyir.', ex("{B} — You're welcome.", 'Nora “I’m fine, thanks.” dedi: halını deyir. {B} isə {G:gen} təşəkkürünə “You’re welcome.” ilə cavab verdi.', 'I’m fine, thanks. — yaxşıyam, sağ ol; You’re welcome. — dəyməz.', "You're welcome."), 'hearing'),
    ],
    review: {
      screen: 'L1.kime', title: 'Suyu köməkçiyə ver',
      why: 'You’re welcome — təşəkkürə cavabdır: kömək edən odur.',
      hint: 'Kim təşəkkür edir, kim ona cavab verir? Hər sözü sonuna qədər dinlə.',
      prompt: 'Kursda birinin kitabları yerə düşdü, başqası ona kömək etdi.\nKöməyə görə su alınıb. Dinlə və suyu köməkçiyə ver.',
      give: { place: 'course', item: 'water', thanks: 'Thank you!', narrowNote: 'Təşəkkürə kim cavab verir? Diqqətlə dinlə.', people: [
        { label: '{B}', art: 'lamir', voice: 'boy', line: 'Hi! How are you?' },
        { label: '{G}', art: 'ilora', voice: 'girl', line: "You're welcome." },
        { label: 'Nora', art: 'bun', voice: 'strangerF', line: 'Thanks!' },
      ] },
      options: ['{B}', '{G}', 'Nora'], answer: '{G}',
      fewerDrop: ['{B}'],
      variants: [
        pick('{B}', '{B} halını soruşur.', ex("{G} — You're welcome.", '{B} “Hi! How are you?” dedi: sual verir. {G} Noranın təşəkkürünə “You’re welcome.” ilə cavab verdi — kömək edən odur.', 'How are you? — necəsən; You’re welcome. — dəyməz.', "Thanks! — You're welcome."), 'hearing'),
        pick('Nora', 'Nora təşəkkür edir: kömək alan odur.', ex("{G} — You're welcome.", 'Nora “Thanks!” dedi: o, kömək aldı. {G} “You’re welcome.” dedi: təşəkkürə cavab verdi.', 'Thanks! — təşəkkür; You’re welcome. — təşəkkürə cavab.', "Thanks! — You're welcome."), 'hearing'),
      ],
    },
  },
  // W1.cavab (d5_c10): the old card word for word; the chat is Lamir's (“Dostun”) key, the review İlora's notes.
  d5_c10: writeOver(lesson5, 'd5_c10', 'W1.cavab',
    { partner: '{B}', from: 'B', lines: [{ from: 'B', text: '🔑' }], reply: "You're welcome!" },
    { partner: '{G}', from: 'G', lines: [{ from: 'G', text: '📄' }], reply: "You're welcome." }),
  // S1.cavab (d5_c11): Lamir thanks you face to face; the task text no longer quotes his line (AGENTS 21).
  d5_c11: speakOver(lesson5, 'd5_c11', 'S1.cavab', {
    prompt: 'Dəhlizdə {B:gen} kitabları yerə düşdü. Sən onları yığıb ona verdin.\n{B} sənə nəsə deyir. Ona cavab ver.', channel: 'face', reply: 'Bye!',
    situation: oneAnswer('{B}', ["You're welcome."]),
  }, {
    prompt: 'İdman zalında {B} su şüşəsini unudub. Sən onu ona verdin.\n{B} sənə nəsə deyir. Ona cavab ver.', channel: 'face', reply: 'Bye!',
    situation: oneAnswer('{B}', ["You're welcome."]),
  }),
  // S1.basla (d5_c12; the plan's S3.budaq cannot carry this card: S3 needs an unnamed partner who speaks first, the old
  // card is Lamir and the learner starts). Lamir's reply is the old card's.
  d5_c12: speakOver(lesson5, 'd5_c12', 'S1.basla', {
    prompt: 'Yağış yağır, çətirin yoxdur. Kursun qapısında {B} sənə çətirini uzadır.\nOna nə deyirsən?', channel: 'face',
    situation: oneAnswer('{B}', ['Thank you!', 'Thanks!']),
  }, {
    prompt: 'Əlində ağır çantalar var. {B} sənin üçün qapını açıb saxlayır.\nOna nə deyirsən?', channel: 'face',
    situation: oneAnswer('{B}', ['Thanks!', 'Thank you!']),
  }),
  // R1.cavabsiz (d5_c13, old “Cavab cütü”): the evening course chat; İlora's thanks to Lamir is the one left unanswered —
  // Nora's “thanks” is an answer to Lamir's question.
  d5_c13: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan mesaj',
    why: '{G} {B:dat} təşəkkür etdi, amma {B} hələ cavab verməyib.',
    hint: 'Hər mesaj kimə yazılıb? Hansına cavab gəlib, yoxla.',
    prompt: 'Axşam kurs çatında bir mesaj cavabsız qalıb.\nOnu tap və toxun.',
    chatPick: { group: 'Kurs', members: 3, lines: [
      chatLine('B', '{B}', 'Hi, Nora! How are you?'),
      chatLine('G', '{G}', 'Thank you, {NE:B}! 🙂'),
      chatLine('other', 'Nora', "I'm fine, thanks!"),
    ] },
    options: ['Hi, Nora! How are you?', 'Thank you, {NE:B}! 🙂', "I'm fine, thanks!"], answer: 'Thank you, {NE:B}! 🙂',
    fewerDrop: ["I'm fine, thanks!"],
    variants: [
      pick('Hi, Nora! How are you?', '{B:gen} sualına Nora cavab verib.', ex('{G} — Thank you, {NE:B}! 🙂', '{B} Noradan halını soruşdu, Nora cavab verdi. {G:gen} təşəkkürünə isə hələ heç kim “You’re welcome.” yazmayıb.', 'Thank you! — cavab gözləyir: You’re welcome.', "Thank you! — You're welcome."), 'reply'),
      pick("I'm fine, thanks!", 'Noranın mesajı cavabdır — {B:gen} sualına.', ex('{G} — Thank you, {NE:B}! 🙂', 'Nora “I’m fine, thanks!” ilə {B:gen} sualına cavab verdi. Cavabsız qalan {G:gen} təşəkkürüdür.', 'Thank you! — cavab gözləyir: You’re welcome.', "Thank you! — You're welcome."), 'reply'),
    ],
    review: {
      screen: 'R1.cavabsiz', title: 'Cavabsız qalan mesaj',
      why: 'Nora {B:dat} təşəkkür etdi, amma {B} ona cavab verməyib.',
      hint: 'Hər mesaj kimə yazılıb? Hansına cavab gəlib, yoxla.',
      prompt: 'Ad günü çatında bir mesaj cavabsız qalıb.\nOnu tap və toxun.',
      chatPick: { group: 'Ad günü', members: 3, lines: [
        chatLine('other', 'Nora', 'Thank you, {NE:B}!'),
        chatLine('G', '{G}', 'Hi, {NE:B}! How are you?'),
        chatLine('B', '{B}', "I'm fine, thanks, {NE:G}!"),
      ] },
      options: ['Thank you, {NE:B}!', 'Hi, {NE:B}! How are you?', "I'm fine, thanks, {NE:G}!"], answer: 'Thank you, {NE:B}!',
      fewerDrop: ["I'm fine, thanks, {NE:G}!"],
      variants: [
        pick('Hi, {NE:B}! How are you?', '{G:gen} sualına {B} cavab verib.', ex('Nora — Thank you, {NE:B}!', '{G} {B:abl} halını soruşdu, {B} cavab verdi. Noranın təşəkkürünə isə {B} hələ “You’re welcome.” yazmayıb.', 'Thank you! — cavab gözləyir: You’re welcome.', "Thank you! — You're welcome."), 'reply'),
        pick("I'm fine, thanks, {NE:G}!", '{B:gen} mesajı cavabdır — {G:gen} sualına.', ex('Nora — Thank you, {NE:B}!', '{B} “I’m fine, thanks” ilə {G:dat} cavab verdi. Cavabsız qalan Noranın təşəkkürüdür.', 'Thank you! — cavab gözləyir: You’re welcome.', "Thank you! — You're welcome."), 'reply'),
      ],
    },
  },
  // d5_p1 (pool, old choice “Nə deyirsən?”): a written thanks — Lamir found your notebook; review: İlora found your phone.
  d5_p1: {
    type: 'write', screen: 'W1.cavab', title: 'Cavab yaz', why: 'Kömək üçün təşəkkür etdin.', hint: 'Sənə yaxşılıq etdilər. Ona nə yazırsan?',
    prompt: 'İtirdiyin dəftəri {B} kursda tapıb.\nO sənə yazdı. Ona cavab yaz.', placeholder: 'Cavabını yaz',
    chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi!' }, { from: 'B', text: '📒' }], reply: "You're welcome!" },
    rule: THANKS, variants: thanksMistakes('Thank you! / Thanks!'),
    review: {
      screen: 'W1.cavab', title: 'Cavab yaz', why: 'Kömək üçün təşəkkür etdin.', hint: 'Sənə yaxşılıq etdilər. Ona nə yazırsan?',
      prompt: 'Telefonunu kafedə unutmusan. {G} onu tapıb.\nO sənə yazdı. Ona cavab yaz.', placeholder: 'Cavabını yaz',
      chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi!' }, { from: 'G', text: '📱' }], reply: "You're welcome." },
      rule: goal(['thanks'], ['Thanks!', 'Thank you!']), variants: thanksMistakes('Thanks! / Thank you!'),
    },
  },
  // d5_p2 (pool, old choice “Cavab ver”): İlora's voice message thanks you; you write back. Review: Lamir.
  d5_p2: {
    type: 'write', screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: 'Təşəkkürə cavab verdin.', hint: 'Sənə təşəkkür etdilər. İndi cavab vermək növbəsi səndədir.',
    prompt: 'Dünən {G:dat} ev tapşırığında kömək etdin.\nO sənə səsli mesaj göndərdi. Cavab yaz.', placeholder: 'Cavabını yaz',
    audio: 'Thank you!', heard: { who: 'G' }, chat: { partner: '{G}', from: 'G', lines: [], reply: '😊' },
    rule: WELCOME, variants: welcomeMistakes("You're welcome!"),
    review: {
      screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: 'Təşəkkürə cavab verdin.', hint: 'Sənə təşəkkür etdilər. İndi cavab vermək növbəsi səndədir.',
      prompt: 'Bu gün {B:dat} ağır qutunu daşımağa kömək etdin.\nO sənə səsli mesaj göndərdi. Cavab yaz.', placeholder: 'Cavabını yaz',
      audio: 'Thanks!', heard: { who: 'B' }, chat: { partner: '{B}', from: 'B', lines: [], reply: '👍' },
      rule: WELCOME, variants: welcomeMistakes("You're welcome!"),
    },
  },
  // d5_p3 (pool, old gap “Thank ___!”): your drafted thanks has “your” for “you”; review: the reply to thanks lacks “’re”.
  d5_p3: {
    type: 'write', screen: 'W1.qaralama', title: 'Qaralamanı düzəlt', why: 'Thank you — iki söz birlikdə deyilir.', hint: 'Hər sözə bax: biri səhvdir.',
    prompt: '{B} itirdiyin telefonu tapıb sənə qaytardı. Ona cavab yazmısan, amma hələ göndərməmisən.\nQaralamada bir səhv var. Düzəlt və göndər.', placeholder: 'Cavabını yaz',
    chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: '📱' }], reply: "You're welcome!" },
    draft: { text: 'Thank your, {NE:B}!', kind: 'possessive' },
    rule: goal(['thanks'], ['Thank you!', 'Thanks!']),
    variants: [
      { match: { pattern: String.raw`\bthank\s+your\b` }, kind: 'possessive', short: 'your “sənin” deməkdir. Burada başqa söz lazımdır.',
        explain: ex('Thank you!', '“Thank you” iki sözdür: you — “sən”. your “sənin” deməkdir, ondan sonra bir şey gəlir: your name.', 'Thank you! — düzdür; Thank your! — olmur.', 'Thank you!') },
      ...thanksMistakes('Thank you!'),
    ],
    review: {
      screen: 'W1.qaralama', title: 'Qaralamanı düzəlt', why: 'You’re = you are: welcome-dan əvvəl “’re” gəlir.', hint: 'Hər sözə bax: biri çatmır.',
      prompt: '{G} kömək üçün sənə təşəkkür etdi. Cavab yazmısan, amma hələ göndərməmisən.\nQaralamada bir səhv var. Düzəlt və göndər.', placeholder: 'Cavabını yaz',
      chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Thank you!' }], reply: '😊' },
      draft: { text: 'You welcome!', kind: 'be' },
      rule: WELCOME,
      variants: [
        { match: { pattern: String.raw`\byou\s+welcome\b` }, kind: 'be', short: 'you ilə welcome arasında bir hissə çatmır.',
          explain: ex("You're welcome!", 'You’re = you are. “Dəyməz” ingiliscə “You’re welcome”dur: are hissəsi düşmür.', 'You are welcome → You’re welcome. You welcome — olmur.', "Thank you! — You're welcome!") },
        ...welcomeMistakes("You're welcome!"),
      ],
    },
  },

};
