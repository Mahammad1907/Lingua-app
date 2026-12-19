// Faza 2, package A (L1): the pilots of the new L1 modes in Bölmə 1 (FAZA2_ISBOLGUSU §2; the task map
// docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv). Each waits in SCREENS_WAITING until the owner accepts it. Every line is a
// recording in its speaker's own voice (AGENTS 22) — the one new line is Ali's “Bye!” (strangerM2, owner 19 Dec 2026); every
// face is one of the cast's (AGENTS 26: Nora = the bun face, the unnamed woman = the glasses face, Ali = the curly face;
// one face, one person).
import { lesson1Design } from '../lesson1Design';
import { lesson1a } from '../unit2/lesson1a';
import { lesson3aPart2 } from '../unit2/lesson3a';
import { ex, pick } from '../unit1/build';
import type { ChoiceTask, DesignLesson, HotSpot, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

/** L1.qeyd over an old “Eşitdiyini yaz” card: its audio, rule, hint and explanations word for word; only the task line
 *  (the video), the screen and who speaks (`heard`, the pictured woman's own voice — AGENTS 22) are new. */
function captionOver(id: string, main: Partial<WriteTask>, review: Partial<WriteTask>): ScreenOverride {
  const old = lesson1Design.cards.find(c => c.id === id) as WriteTask & { review: Omit<WriteTask, 'id' | 'number' | 'type'> };
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = old;
  return { ...rest, ...main, screen: 'L1.qeyd', review: { ...oldReview, ...review, screen: 'L1.qeyd' } } as ScreenOverride;
}

const NAME_Q = 'What’s your name? — Adın nədir?';
const HOW_Q = 'How are you? — Necəsən?';

export const l1Unit1Screens: Record<string, ScreenOverride> = {
  // L1.tap “Səsli mesajlar” (old “Sözü tamamla” What's ___ name?): three voice messages in the course's group chat, one asks
  // your name. Main: Ali and Nora are not in your contacts yet (a number, no name), the third is Lamir, so the face never
  // tells who asks. Owner, 19 Dec 2026: no two senders with one voice — the one who says “Bye!” is Ali (the curly face,
  // his own voice strangerM2, the same number in both chats). The asker: Nora (main, a number) / the woman with glasses
  // (review): she is the learner's saved contact since Dərs 1 (W1.ilk / W1.iki), so her name in the list is “Yeni tanış”.
  // NEW content (check-screens NEW_CONTENT): the old card was a written gap. Kömək: 1 the hint,
  // 2 one message goes dark (Lamir's / İlora's greeting), 3 “Mətni göstər”. The review: another chat (the gym), another
  // asker and place in the list, other distractors.
  d3_c05: {
    type: 'choice', screen: 'L1.tap', title: 'Səsli mesajlar',
    why: NAME_Q,
    hint: 'Hər mesajı sonuna qədər dinlə: kim sual verir?',
    prompt: 'Kursun qrup çatına üç səsli mesaj gəlib.\nBiri sənin adını öyrənmək istəyir. Dinlə və onun mesajına toxun.',
    tap: { stage: 'chat', group: 'Kurs', members: 12, react: '😊', narrowNote: 'Səsdə sual varmı? Diqqətlə dinlə.', targets: [
      { label: '+994 50 417 23 86', who: 'other', face: 'curly', voice: 'strangerM2', line: 'Bye!' },
      { label: '+994 55 312 40 18', who: 'other', face: 'bun', voice: 'strangerF', line: "Hi! What's your name?" },
      { label: '{B}', who: 'B', voice: 'boy', line: 'Hello!' },
    ] },
    options: ['+994 50 417 23 86', '+994 55 312 40 18', '{B}'], answer: '+994 55 312 40 18',
    fewerDrop: ['{B}'],
    variants: [
      pick('+994 50 417 23 86', 'Bu mesajda sağollaşırlar. Adını soruşan başqasıdır.',
        ex("+994 55 312 40 18 — Hi! What's your name?", '“Bye!” sağollaşmadır. “What’s your name?” isə sənin adını soruşur.', NAME_Q, "Hi! What's your name?"), 'hearing'),
      pick('{B}', '{B} yalnız salam verir. Adını soruşan başqasıdır.',
        ex("+994 55 312 40 18 — Hi! What's your name?", '{B} “Hello!” deyir: bu salamdır. “What’s your name?” isə sənin adını soruşur.', NAME_Q, "Hi! What's your name?"), 'hearing'),
    ],
    review: {
      title: 'Səsli mesajlar', screen: 'L1.tap',
      why: NAME_Q,
      hint: 'Hər mesajı sonuna qədər dinlə: kim sual verir?',
      prompt: 'İdman zalının qrup çatına üç səsli mesaj gəlib.\nBiri sənin adını öyrənmək istəyir. Dinlə və onun mesajına toxun.',
      tap: { stage: 'chat', group: 'İdman zalı', members: 30, react: '👋', narrowNote: 'Səsdə sual varmı? Diqqətlə dinlə.', targets: [
        { label: 'Yeni tanış', who: 'other', face: 'glasses', voice: 'strangerF', line: "Hello! What's your name?" },
        { label: '{G}', who: 'G', voice: 'girl', line: 'Hi!' },
        { label: '+994 50 417 23 86', who: 'other', face: 'curly', voice: 'strangerM2', line: 'Bye!' },
      ] },
      options: ['Yeni tanış', '{G}', '+994 50 417 23 86'], answer: 'Yeni tanış',
      fewerDrop: ['{G}'],
      variants: [
        pick('{G}', '{G} yalnız salam verir. Adını soruşan başqasıdır.',
          ex("Yeni tanış — Hello! What's your name?", '{G} “Hi!” deyir: bu salamdır. “What’s your name?” isə sənin adını soruşur.', NAME_Q, "Hello! What's your name?"), 'hearing'),
        pick('+994 50 417 23 86', 'Bu mesajda sağollaşırlar. Adını soruşan başqasıdır.',
          ex("Yeni tanış — Hello! What's your name?", '“Bye!” sağollaşmadır. “What’s your name?” isə sənin adını soruşur.', NAME_Q, "Hello! What's your name?"), 'hearing'),
      ],
    },
  },
  // L1.tap at the table (old “Dinlə və anla”: the same skill, How are you? = halını soruşur): three people at the table each
  // say something to you, one asks how you are; the learner taps that person. Every line is the speaker's own recording.
  // Not L1.kime's line-up (Nora, İlora, Lamir): the course table has the unnamed woman with glasses (strangerF) between
  // Lamir and İlora; the review is the café, where the Kafe işçisi (the apron man, strangerM) asks and Nora sits first.
  // NEW content (check-screens NEW_CONTENT): the old card asked what a voice means. Kömək: 1 the hint, 2 one person steps
  // out, 3 “Mətni göstər”.
  d5_c02: {
    type: 'choice', screen: 'L1.tap', title: 'Kim soruşur?',
    why: HOW_Q,
    hint: 'Hər birini sonuna qədər dinlə: kimdə sual var?',
    prompt: 'Səhər kursda masaya yaxınlaşırsan. Üç nəfər sənə nəsə deyir.\nBiri halını bilmək istəyir. Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'course', react: '', narrowNote: 'Kimdə sual var? Diqqətlə dinlə.', targets: [
      { label: '{B}', who: 'B', art: 'lamir', voice: 'boy', line: 'Hello!' },
      { label: 'Qadın', who: 'other', art: 'glasses', voice: 'strangerF', line: 'How are you?' },
      { label: '{G}', who: 'G', art: 'ilora', voice: 'girl', line: 'Bye!' },
    ] },
    options: ['{B}', 'Qadın', '{G}'], answer: 'Qadın',
    fewerDrop: ['{G}'],
    variants: [
      pick('{B}', '{B} yalnız salam verir. Halını soruşan başqasıdır.',
        ex('Qadın — How are you?', '{B} “Hello!” deyir: bu salamdır. “How are you?” isə halını soruşur — “Necəsən?”.', HOW_Q, 'How are you? — I’m fine.'), 'hearing'),
      pick('{G}', '{G} sağollaşır. Halını soruşan başqasıdır.',
        ex('Qadın — How are you?', '“Bye!” sağollaşmadır. “How are you?” isə halını soruşur — “Necəsən?”.', HOW_Q, 'How are you? — I’m fine.'), 'hearing'),
    ],
    review: {
      title: 'Kim soruşur?', screen: 'L1.tap',
      why: HOW_Q,
      hint: 'Hər birini sonuna qədər dinlə: kimdə sual var?',
      prompt: 'Kafedə masaya yaxınlaşırsan. Üç nəfər sənə nəsə deyir.\nBiri halını bilmək istəyir. Dinlə və ona toxun.',
      tap: { stage: 'table', place: 'cafe', react: '', narrowNote: 'Kimdə sual var? Diqqətlə dinlə.', targets: [
        { label: 'Nora', who: 'other', art: 'bun', voice: 'strangerF', line: 'Bye!' },
        { label: '{G}', who: 'G', art: 'ilora', voice: 'girl', line: 'Hi!' },
        { label: 'Kafe işçisi', who: 'other', art: 'cafeman', voice: 'strangerM', line: 'Hi! How are you?' },
      ] },
      options: ['Nora', '{G}', 'Kafe işçisi'], answer: 'Kafe işçisi',
      fewerDrop: ['Nora'],
      variants: [
        pick('Nora', 'Nora sağollaşır. Halını soruşan başqasıdır.',
          ex('Kafe işçisi — Hi! How are you?', '“Bye!” sağollaşmadır. “How are you?” isə halını soruşur — “Necəsən?”.', HOW_Q, 'Hi! How are you?'), 'hearing'),
        pick('{G}', '{G} yalnız salam verir. Halını soruşan başqasıdır.',
          ex('Kafe işçisi — Hi! How are you?', '{G} “Hi!” deyir: bu salamdır. “How are you?” isə halını soruşur — “Necəsən?”.', HOW_Q, 'Hi! How are you?'), 'hearing'),
      ],
    },
  },
  // L1.qeyd “Altyazı yaz” (old “Eşitdiyini yaz”, the same audio, rule and explanations): the older woman with glasses
  // (strangerF, owner's canon fix 19 Dec 2026 — not Nora) says goodbye at the end of a video; the learner writes it as the
  // subtitle. The review: the same woman in another video (the café), “Goodbye!”. Both are her recordings (no new audio).
  d1_c07b: captionOver('d1_c07b', {
    title: 'Altyazı yaz', prompt: 'Dostunun videosuna altyazı yazırsan.\nQadın nə deyir? Dinlə və olduğu kimi yaz.', placeholder: 'Altyazını yaz',
    heard: { who: 'other', sub: 'Videoda qadın', voice: 'strangerF' },
    caption: { place: 'course', art: 'glasses', voice: 'strangerF', title: 'Dostunun videosu' },
  }, {
    title: 'Altyazı yaz', prompt: 'Kafedə çəkilən videoya altyazı yazırsan.\nQadın nə deyir? Dinlə və olduğu kimi yaz.', placeholder: 'Altyazını yaz',
    heard: { who: 'other', sub: 'Videoda qadın', voice: 'strangerF' },
    caption: { place: 'cafe', art: 'glasses', voice: 'strangerF', title: 'Kafe videosu' },
  }),
};

/** L1.ferq / L1.qerar over an old “Dinlə və seç” card: its audio, rule and explanations; the options become places on a
 *  real picture (SpotBoard). `heard` names the speaker's own voice (AGENTS 22) — the recording the old card already had. */
function spotOver(lesson: DesignLesson, id: string, main: Partial<ChoiceTask>, review: Partial<ChoiceTask>): ScreenOverride {
  const old = lesson.cards.find(c => c.id === id) as ChoiceTask & { review: Omit<ChoiceTask, 'id' | 'number' | 'type'> };
  const { id: _id, number: _n, review: oldReview, ...rest } = old;
  return { ...rest, ...main, review: { ...oldReview, ...review } } as ScreenOverride;
}

/** train_3cars (1518×299): each car, and its blank door plate where the letter goes (measured on the file, 19 Dec 2026). */
const CARS = [.165, .499, .833].map((x, i) => ({ x, y: .5, w: .32, h: .9, badge: [[.0702, .404, .738][i], .212] as [number, number] }));
export const cars = (letters: string[]): HotSpot[] => letters.map((option, i) => ({ option, ...CARS[i] }));
/** lift_interior (1024×1536): the four round buttons, top to bottom (centre x .896, size .07 of the width). */
const BUTTONS = [.297, .365, .432, .499].map(y => ({ x: .896, y, w: .07, h: .07 * 1024 / 1536 }));
const lift = (numbers: string[]): HotSpot[] => numbers.map((option, i) => ({ option, ...BUTTONS[i] }));
const ZERO = (right: string, word: string, line: string) =>
  pick('0', '“zero” — sıfır, səsdə isə başqa rəqəm var.', ex(right, `Səsdə “${word}” deyilir, “zero” yox.`, `Zero — sıfır; ${word[0].toUpperCase() + word.slice(1)}, please. — ${word === 'three' ? 'üç' : 'iki'}.`, line));

export const l1Unit2Screens: Record<string, ScreenOverride> = {
  // L1.ferq “Fərqi eşit” (old “Cütü ayır: E yoxsa I?”, the same audio, rule and explanations): the announcement names your
  // car; the learner taps that car of the train (its letter on the door plate). E / I is the pair; T the third. The review:
  // another train, the cars in another order (E, D, I). The announcement is the station's woman voice (strangerF, the only
  // recording of “E.” / “I.”), not pictured.
  u2d3a_c12: spotOver(lesson3aPart2, 'u2d3a_c12', {
    screen: 'L1.ferq', title: 'Vaqonu tap',
    prompt: 'Qatar stansiyaya girir. Elan sənin vaqonunun hərfini deyir.\nDinlə və vaqona toxun.',
    heard: { who: 'other', sub: 'Stansiyada elan', voice: 'strangerF' },
    hotspots: { art: 'train_3cars', unit: 'Vaqon', spots: cars(['I', 'E', 'T']) },
  }, {
    screen: 'L1.ferq', title: 'Vaqonu tap',
    prompt: 'Axşam qatara minirsən. Elan sənin vaqonunun hərfini deyir.\nDinlə və vaqona toxun.',
    heard: { who: 'other', sub: 'Stansiyada elan', voice: 'strangerF' },
    hotspots: { art: 'train_3cars', unit: 'Vaqon', spots: cars(['E', 'D', 'I']) },
  }),
  // L1.qerar “Son qərar” (old “Dinlə və seç”, the same audio, rule and explanations): in the hotel lift the woman beside you
  // asks for her floor; the learner presses that button on the real panel (0–3, so “zero” joins the old three options — its
  // explanation is new). Her own recording (strangerF). The mode's two-number line (“two … Sorry! … three”) waits for the
  // owner's choice: three recordings one after another, or one new line (report). The review: the course building's lift.
  u2d1a_c05: spotOver(lesson1a, 'u2d1a_c05', {
    screen: 'L1.qerar', title: 'Düyməni bas',
    prompt: 'Otel liftindəsən, düymələr sənin tərəfindədir.\nYanındakı qadın nəsə deyir. Onun düyməsini bas.',
    heard: { who: 'other', sub: 'Yanındakı qadın', voice: 'strangerF' },
    hotspots: { art: 'lift_interior', unit: 'Düymə', spots: lift(['3', '2', '1', '0']) },
    options: ['3', '2', '1', '0'],
    variants: [...(lesson1a.cards.find(c => c.id === 'u2d1a_c05') as ChoiceTask).variants!, ZERO('3', 'three', 'Excuse me, three, please.')],
  }, {
    screen: 'L1.qerar', title: 'Düyməni bas',
    prompt: 'Kurs binasının liftindəsən.\nKursdan bir qadın nəsə deyir. Onun düyməsini bas.',
    heard: { who: 'other', sub: 'Kursdan qadın', voice: 'strangerF' },
    hotspots: { art: 'lift_interior', unit: 'Düymə', spots: lift(['3', '2', '1', '0']) },
    options: ['3', '2', '1', '0'],
    variants: [...((lesson1a.cards.find(c => c.id === 'u2d1a_c05') as ChoiceTask & { review: ChoiceTask }).review.variants!), ZERO('2', 'two', 'Excuse me, two, please.')],
  }),
};
