// Faza 4 G3 (19 Dec 2026): Bölmə 2's L1 tasks on the V2 screens (docs/ekran-v2/faza4/HAZIRLIQ.md §1, §5 G3), built on the
// approved Faza 2 pilots (l1Faza2.ts: L1.qeyd d1_c07b, L1.tap d5_c02 / d3_c05, L1.ferq u2d3a_c12). Every id waits in
// SCREENS_WAITING (unit 2 stays off). Every heard line is a recording the app already has, in its speaker's own voice
// (AGENTS 22): the woman with glasses is the course's registrar (Qeydiyyatçı, owner 19 Dec 2026), the bun face is Nora (both strangerF), the apron man is the
// Kafe işçisi (strangerM) — no new audio, no new picture, no Tessa in Bölmə 1–3 (AGENTS 26). Tasks that need a new
// picture (Y01, Y03, Y06–Y10, Y13) are not written here (HAZIRLIQ §2.1).
import { lesson1a } from '../unit2/lesson1a';
import { lesson1b } from '../unit2/lesson1b';
import { lesson3c } from '../unit2/lesson3c';
import { lesson7b } from '../unit2/lesson7b';
import { lesson2, lesson2Part2 } from '../unit2/lesson2';
import { lesson3a, lesson3aPart2 } from '../unit2/lesson3a';
import { lesson3b, lesson3bPart2 } from '../unit2/lesson3b';
import { lesson4, lesson4Part2 } from '../unit2/lesson4';
import { lesson5, lesson5Part2 } from '../unit2/lesson5';
import { lesson6, lesson6Part2 } from '../unit2/lesson6';
import { lesson7a, lesson7aPart2 } from '../unit2/lesson7a';
import { lesson8 } from '../unit2/lesson8';
import { ex, other, pick } from '../unit1/build';
import { said } from '../unit2/shared';
import type { ChoiceTask, DesignLesson, TapTarget, WriteTask } from '../designLessonTypes';
type PacketRule = WriteTask['rule'];
import type { ScreenOverride } from './index';
import { cars } from './l1Faza2';

const LESSONS: DesignLesson[] = [lesson1a, lesson1b, lesson3a, lesson3c, lesson4, lesson5Part2, lesson7a, lesson7b, lesson2, lesson2Part2, lesson3aPart2, lesson3b, lesson3bPart2, lesson4Part2, lesson5, lesson6, lesson6Part2, lesson7aPart2, lesson8];
type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
function old<T extends WriteTask | ChoiceTask>(id: string): Old<T> {
  for (const l of LESSONS) for (const c of [...l.cards, ...(l.pool ?? [])]) if (c.id === id) return c as unknown as Old<T>;
  throw new Error(`unit2_l1: ${id} yoxdur`);
}

/** A number written in a subtitle may carry spaces or dashes between its digits (055 281 40 96): the same digits are right. */
const digits = (d: string): PacketRule => said(`^${d.split('').join(String.raw`[\s-]*`)}\.?$`, d);
/** Letters written in a subtitle may be apart (G P S, G-P-S): the same letters in order are right. */
const letters = (w: string): PacketRule => said(`^${w.split('').join(String.raw`[\s.,-]*`)}\.?$`, w);

type Video = { place: 'course' | 'cafe' | 'office'; art: 'glasses' | 'bun'; title: string; sub: string };
const VIDEO = {
  /** The woman with glasses: in Bölmə 2 the course's registrar (owner, 19 Dec 2026) — always at the course. */
  registrar: (): Video => ({ place: 'course', art: 'glasses', title: 'Qeydiyyatçının videosu', sub: 'Videoda qeydiyyatçı' }),
  nora: (place: Video['place'], title: string): Video => ({ place, art: 'bun', title, sub: 'Videoda Nora' }),
};
type Side = Partial<WriteTask> & { video: Video };
/** L1.qeyd over an old write card (“Nömrəni yığ”, “Hərfləri tut”, “Dinlə və yaz”): its audio, why and explanations; the
 *  answer is now the subtitle of a video in which the pictured woman says the line in her own voice (strangerF). The keypad
 *  and letter tiles go (the L1.qeyd rule: the answer is the subtitle). */
function caption(id: string, main: Side, review: Side): ScreenOverride {
  const o = old<WriteTask>(id);
  const side = ({ video: v, ...rest }: Side) => ({ ...rest, screen: 'L1.qeyd' as const,
    heard: { who: 'other' as const, sub: v.sub, voice: 'strangerF' as const },
    caption: { place: v.place, art: v.art, voice: 'strangerF' as const, title: v.title } });
  const strip = <T extends Partial<WriteTask>>({ keypad: _k, letters: _l, scenes: _s, ...rest }: T) => rest;
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = o;
  return { ...strip(rest), ...side(main), review: { ...strip(oldReview), ...side(review) } } as ScreenOverride;
}

const T = (label: string, art: 'ilora' | 'lamir' | 'bun' | 'glasses' | 'cafeman', line: string): TapTarget => {
  const who = art === 'ilora' ? 'G' : art === 'lamir' ? 'B' : 'other';
  const voice = art === 'ilora' ? 'girl' : art === 'lamir' ? 'boy' : art === 'cafeman' ? 'strangerM' : 'strangerF';
  return { label, who, art, voice, line };
};
/** L1.tap over an old “Dinlə və anla” card: the same skill; three people (or voice messages) say a line each, in their own
 *  voices, and the learner taps the one the task asks for. NEW content: the old card asked what one voice means. */
function tapOver(id: string, main: Partial<ChoiceTask>, review: Partial<ChoiceTask>): ScreenOverride {
  const o = old<ChoiceTask>(id);
  const { id: _id, number: _n, hintAssists: _h, review: _r, audio: _a, heard: _he, scenes: _s, ...rest } = o;
  return { ...rest, ...main, screen: 'L1.tap', review: { title: main.title, ...review, screen: 'L1.tap' } } as ScreenOverride;
}


/** Bölmə 2's scene pictures (Faza 4, measured on the files 19 Dec 2026): each place's centre and size, and its blank plate
 *  where code draws the number / letter (badge). Lockers: the four doors and their plates; gates: the four gate frames and
 *  the plates over them; mats: the four mats seen from above and the small label at each one's foot. */
const LOCKERS = [.237, .416, .596, .775].map(x => ({ x, y: .475, w: .16, h: .42, badge: [x, .31] as [number, number] }));
const GATES = [.292, .492, .692, .892].map(x => ({ x, y: .585, w: .17, h: .25, badge: [x, .478] as [number, number] }));
const MATS = [.146, .384, .621, .858].map((x, i) => ({ x, y: .49, w: .19, h: .64, badge: [[.201, .439, .676, .913][i], .792] as [number, number] }));
const place = (at: typeof LOCKERS, options: string[]) => options.map((option, i) => ({ option, ...at[i] }));
type Spot = { art: 'bg_gym_lockers' | 'bg_airport_board' | 'mats_numbered_blank_4'; unit: string; at: typeof LOCKERS; options: string[] };
/** A choice on a scene picture (SpotBoard): the line is the task's audio, said by `sub` in the strangerF voice (not pictured). */
function onPicture(screen: 'L1.tap' | 'L1.ferq', main: Omit<ChoiceTask, 'id' | 'number' | 'type' | 'options' | 'variants'> & { spot: Spot; sub: string; variants: ChoiceTask['variants'] },
  review: typeof main): ScreenOverride {
  const side = ({ spot, sub, ...rest }: typeof main) => ({ ...rest, screen, options: spot.options,
    heard: { who: 'other' as const, sub, voice: 'strangerF' as const },
    hotspots: { art: spot.art, unit: spot.unit, spots: place(spot.at, spot.options) } });
  return { type: 'choice', ...side(main), review: side(review) } as unknown as ScreenOverride;
}
const no = (option: string, short: string, right: string, reason: string, rule: string, example: string) => pick(option, short, ex(right, reason, rule, example), 'hearing');

const PHONE_Q = 'What’s your phone number? — Telefon nömrən nədir?';
const CHECK_Q = 'Is that right? — Düzdür? (yoxlama sualı)';
const EMAIL_Q = 'What’s your email? / Email, please. — E-poçtunu istəyir.';
const LAST_Q = 'What’s your last name? — Soyadın nədir?';

export const unit2L1Screens: Record<string, ScreenOverride> = {
  // ── L1.qeyd “Altyazı yaz” (10 + 2 pool). The place and the speaker change between neighbours (HAZIRLIQ §6.1). ──
  u2d1a_c07: caption('u2d1a_c07', {
    title: 'Altyazı yaz', hint: 'Hər rəqəmi eşidən kimi yaz; lazım olsa, yavaş dinlə.', placeholder: 'Altyazını yaz',
    prompt: 'Kursun qeydiyyatçısı video göndərib, yeni daxili nömrəni deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.registrar(),
  }, {
    title: 'Altyazı yaz', hint: 'Hər rəqəmi eşidən kimi yaz; lazım olsa, yavaş dinlə.', placeholder: 'Altyazını yaz',
    prompt: 'Nora kursdan video çəkib, yeni otağın nömrəsini deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }),
  u2d2_c08: caption('u2d2_c08', {
    title: 'Altyazı yaz', hint: 'Hər rəqəmi eşidən kimi yaz; ilk rəqəmi də unutma.', placeholder: 'Altyazını yaz', rule: digits('0552814096'),
    prompt: 'Nora kursun qrupuna video göndərib, idman zalının telefon nömrəsini deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hər rəqəmi eşidən kimi yaz; “ou” səsini unutma.', placeholder: 'Altyazını yaz', rule: digits('0703391025'),
    prompt: 'Kursun qeydiyyatçısı videoda kursun yeni telefon nömrəsini deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.registrar(),
  }),
  u2d3b_c05: caption('u2d3b_c05', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “ci” və “pi” səslərinə diqqət et.', placeholder: 'Altyazını yaz', rule: letters('GPS'),
    prompt: 'Nora kafedən video çəkib, xəritə proqramının adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.nora('cafe', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; ortadakı hərfə diqqətlə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('LIS'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, kursun səfəri üçün Lissabon hava limanının kodunu deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.registrar(),
  }),
  u2d4_c11: caption('u2d4_c11', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; A — “ey”, O — “ou”.', placeholder: 'Altyazını yaz',
    prompt: 'Kursun qeydiyyatçısı videoda yeni tələbənin soyadını hərf-hərf deyir.\nVideoya altyazı yaz: soyadı.',
    video: VIDEO.registrar(),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; qoşa hərfə diqqət et.', placeholder: 'Altyazını yaz',
    prompt: 'Nora kursdan video çəkib, kursa yeni gələn oğlanın soyadını hərf-hərf deyir.\nVideoya altyazı yaz: soyadı.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }),
  u2d5_c11: caption('u2d5_c11', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “ay” və “i” səslərini qarışdırma.', placeholder: 'Altyazını yaz',
    prompt: 'Kursun qeydiyyatçısı videoda yeni müəllimin soyadını hərf-hərf deyir.\nVideoya altyazı yaz: soyadı.',
    video: VIDEO.registrar(),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; qoşa hərfə diqqət et.', placeholder: 'Altyazını yaz',
    prompt: 'Nora kafedən video çəkib, kursa yeni gələn qızın soyadını hərf-hərf deyir.\nVideoya altyazı yaz: soyadı.',
    video: VIDEO.nora('cafe', 'Noranın videosu'),
  }),
  u2d6_c14: caption('u2d6_c14', {
    title: 'Altyazı yaz', hint: 'Nöqtəni sözlə yox, işarə ilə yaz; ünvanda boşluq olmur.', placeholder: 'Altyazını yaz',
    prompt: 'Nora kursdan video çəkib, kursun e-poçt ünvanının sonunu deyir.\nVideoya altyazı yaz: ünvanın sonunu.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Sözü bir yerdə yaz; nöqtəni işarə ilə yaz.', placeholder: 'Altyazını yaz',
    prompt: 'Kursun qeydiyyatçısı video göndərib, bir saytın ünvanını deyir.\nVideoya altyazı yaz: saytın ünvanını.',
    video: VIDEO.registrar(),
  }),
  u2d6_c09: caption('u2d6_c09', {
    title: 'Altyazı yaz', hint: 'Hərfləri bir-bir yaz; qoşa hərfə diqqət et, ünvanda boşluq olmur.', placeholder: 'Altyazını yaz',
    prompt: 'Kursun müəllimi Ms. Abbasova. Nora videoda onun e-poçt ünvanını deyir.\nVideoya altyazı yaz: ünvanı.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hərfləri və rəqəmi bir-bir yaz; ünvanda boşluq olmur.', placeholder: 'Altyazını yaz',
    prompt: 'Kursun qeydiyyatçısı video göndərib, yeni tələbənin e-poçt ünvanını deyir.\nVideoya altyazı yaz: ünvanı.',
    video: VIDEO.registrar(),
  }),
  u2d7a_c14: caption('u2d7a_c14', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “ci” və “cey”, “uay” və “ay” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('GYM'),
    prompt: 'Nora kursdan video çəkib, idman zalının Wi-Fi adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; qoşa hərfə diqqət et.', placeholder: 'Altyazını yaz', rule: letters('POOL'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, idman zalının hovuzunun Wi-Fi adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.registrar(),
  }),
  u2d8_c04: caption('u2d8_c04', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “i” və “ay” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('BERLIN'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, kursun qonağının gəldiyi şəhəri hərf-hərf deyir.\nVideoya altyazı yaz: şəhəri.',
    video: VIDEO.registrar(),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “kyu” və “key” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('TOKYO'),
    prompt: 'Nora kursdan video çəkib, qonaq qızın şəhərini hərf-hərf deyir.\nVideoya altyazı yaz: şəhəri.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }),
  u2d8_c06: caption('u2d8_c06', {
    title: 'Altyazı yaz', hint: 'Hər rəqəmi eşidən kimi yaz; “ou” səsini də unutma.', placeholder: 'Altyazını yaz', rule: digits('0507712944'),
    prompt: 'Nora kafedən video çəkib, kafenin telefon nömrəsini deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.nora('cafe', 'Kafe videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hər rəqəmi eşidən kimi yaz; “ou” səsini də unutma.', placeholder: 'Altyazını yaz', rule: digits('0124980633'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, kursun kitabxanasının nömrəsini deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.registrar(),
  }),
  // Pool (Dərs 3 · 1-ci hissə): the letter tiles of “Hərfləri tut” become a subtitle.
  u2d3a_c14: caption('u2d3a_c14', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “i” və “ay” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('TED'),
    prompt: 'Nora kursdan video çəkib, gedəcəyi konfransın adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; ilk hərfə diqqətlə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('IT'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, kompüter otağının adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.registrar(),
  }),
  // Pool (Dərs 3 · 2-ci hissə): the old card was a choice of three spellings; now the learner writes what is heard.
  u2d3b_c14: (() => {
    const o = old<ChoiceTask>('u2d3b_c14');
    const v = (w: string, reason: string, rule: string) => other('Hərfləri bir-bir dinlə.', ex(w, reason, rule, w));
    const task = {
      type: 'write', screen: 'L1.qeyd', title: 'Altyazı yaz', why: o.why, hint: o.hint, placeholder: 'Altyazını yaz',
      prompt: 'Kursun qeydiyyatçısı video göndərib, kursun qonağının gəldiyi ölkəni hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
      audio: o.audio, rule: letters('USA'), variants: [v('USA', 'Səsdə üç hərf var: yu, es, ey — sonuncu A-dır.', 'A — ey; I — ay.')],
      heard: { who: 'other', sub: 'Videoda qeydiyyatçı', voice: 'strangerF' },
      caption: { place: 'course', art: 'glasses', voice: 'strangerF', title: 'Qeydiyyatçının videosu' },
      review: {
        screen: 'L1.qeyd', title: 'Altyazı yaz', why: o.review.why, hint: o.review.hint, placeholder: 'Altyazını yaz',
        prompt: 'Nora kafedən video çəkib, axşam musiqini kimin verəcəyini qısaltma ilə deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
        audio: o.review.audio, rule: letters('DJ'), variants: [v('DJ', 'Səsdə iki hərf var: di, cey — ikincisi J-dir.', 'J — cey; G — ci.')],
        heard: { who: 'other', sub: 'Videoda Nora', voice: 'strangerF' },
        caption: { place: 'cafe', art: 'bun', voice: 'strangerF', title: 'Noranın videosu' },
      },
    };
    return task as unknown as ScreenOverride;
  })(),

  // Faza 4 G3, 2-ci addım (19 Dec 2026): tasks first planned at the bus stop / airport / lockers / hotel. A seated table pose
  // cannot stand at a bus stop or a locker (AGENTS 25), so the video stays at the course or the café and the situation
  // says what the woman tells (a code, a short number, a channel).
  u2d1b_c07: caption('u2d1b_c07', {
    title: 'Altyazı yaz', hint: 'Hər rəqəmi eşidən kimi yaz; lazım olsa, yavaş dinlə.', placeholder: 'Altyazını yaz', rule: digits('9876'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, avtobus bileti üçün qısa nömrəni deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.registrar(),
  }, {
    title: 'Altyazı yaz', hint: 'Hər rəqəmi eşidən kimi yaz; lazım olsa, yavaş dinlə.', placeholder: 'Altyazını yaz', rule: digits('8069'),
    prompt: 'Nora kursdan video çəkib, binanın qapı kodunu deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }),
  u2d3c_c05: caption('u2d3c_c05', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; ilk hərf “aş” deyil.', placeholder: 'Altyazını yaz', rule: letters('HKG'),
    prompt: 'Nora kafedən video çəkib, Honkonq hava limanının kodunu hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.nora('cafe', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; ortadakı hərfə diqqətlə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('DOH'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, Doha hava limanının kodunu hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.registrar(),
  }),
  u2d4_c05: caption('u2d4_c05', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “ci” və “cey” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('RIGA'),
    prompt: 'Kursun qeydiyyatçısı videoda kursa gələcək qonağın şəhərini hərf-hərf deyir.\nVideoya altyazı yaz: şəhəri.',
    video: VIDEO.registrar(),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “el” və “en” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('LONDON'),
    prompt: 'Nora kursdan video çəkib, yeni tələbənin şəhərini hərf-hərf deyir.\nVideoya altyazı yaz: şəhəri.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }),
  u2d7a_c05: caption('u2d7a_c05', {
    title: 'Altyazı yaz', hint: 'Hər sözü eşidəndə iki rəqəm yaz.', placeholder: 'Altyazını yaz', rule: digits('1211'),
    prompt: 'Nora kursdan video çəkib, idman zalındakı dolabının kodunu deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hər sözü eşidəndə iki rəqəm yaz.', placeholder: 'Altyazını yaz', rule: digits('1519'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, müəllimlər otağının qapı kodunu deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.registrar(),
  }),
  u2d7b_c05: caption('u2d7b_c05', {
    title: 'Altyazı yaz', hint: 'Vurğuya qulaq as: hansı söz əvvəldən, hansı sondan güclüdür?', placeholder: 'Altyazını yaz', rule: digits('3013'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, soyunma otağındakı dolabın kodunu deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.registrar(),
  }, {
    title: 'Altyazı yaz', hint: 'Vurğuya qulaq as: hansı söz əvvəldən, hansı sondan güclüdür?', placeholder: 'Altyazını yaz', rule: digits('5015'),
    prompt: 'Nora kursdan video çəkib, hovuzun qapı kodunu deyir.\nVideoya altyazı yaz: nömrəni rəqəmlərlə.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }),
  u2d3a_c06: caption('u2d3a_c06', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “ti” və “vi” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('MTV'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, musiqi kanalının adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.registrar(),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “es” və “eks” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('FX'),
    prompt: 'Nora kafedən video çəkib, televiziya kanalının adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.nora('cafe', 'Noranın videosu'),
  }),
  u2d3b_c15: caption('u2d3b_c15', {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “si” və “ci” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('CNN'),
    prompt: 'Nora kursdan video çəkib, xəbər kanalının adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.nora('course', 'Noranın videosu'),
  }, {
    title: 'Altyazı yaz', hint: 'Hər hərfi eşidən kimi yaz; “bi” və “pi” fərqinə qulaq as.', placeholder: 'Altyazını yaz', rule: letters('BBC'),
    prompt: 'Kursun qeydiyyatçısı video göndərib, başqa xəbər kanalının adını hərf-hərf deyir.\nVideoya altyazı yaz: hərfləri bitişik.',
    video: VIDEO.registrar(),
  }),
  // ── L1.tap “Kim soruşur?” (4): people at the table, or voice messages in a group chat. ──
  u2d2_c03: tapOver('u2d2_c03', {
    title: 'Kim soruşur?', why: PHONE_Q, hint: 'Hər birini sonuna qədər dinlə: kim nömrəni istəyir?',
    prompt: 'Kursda qeydiyyat masasının yanındasan. Üç nəfər sənə nəsə deyir.\nBiri telefon nömrəni öyrənmək istəyir. Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'course', react: '', narrowNote: 'Kim nömrəni soruşur? Diqqətlə dinlə.', targets: [
      T('{B}', 'lamir', 'Hi! How are you?'), T('Qeydiyyatçı', 'glasses', "Hello! What's your phone number?"), T('{G}', 'ilora', 'Bye!'),
    ] },
    options: ['{B}', 'Qeydiyyatçı', '{G}'], answer: 'Qeydiyyatçı', fewerDrop: ['{G}'],
    variants: [
      pick('{B}', '{B} halını soruşur. Nömrəni soruşan başqasıdır.', ex("Qeydiyyatçı — Hello! What's your phone number?", '{B} “How are you?” dedi: halını soruşur. Qeydiyyatçı isə “phone number” deyir — telefon nömrəni soruşur.', PHONE_Q, "Hello! What's your phone number?"), 'hearing'),
      pick('{G}', '{G} sağollaşır. Nömrəni soruşan başqasıdır.', ex("Qeydiyyatçı — Hello! What's your phone number?", '“Bye!” sağollaşmadır. Qeydiyyatçı isə “phone number” deyir — telefon nömrəni soruşur.', PHONE_Q, "Hello! What's your phone number?"), 'hearing'),
    ],
  }, {
    why: PHONE_Q, hint: 'Hər birini sonuna qədər dinlə: kim nömrəni istəyir?',
    prompt: 'Kafedəsən. Üç nəfər sənə nəsə deyir.\nBiri telefon nömrəni nəzakətlə soruşur. Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'cafe', react: '', narrowNote: 'Kim nömrəni soruşur? Diqqətlə dinlə.', targets: [
      T('Kafe işçisi', 'cafeman', "Hi! What's your name?"), T('{G}', 'ilora', 'Hi!'), T('Nora', 'bun', "Excuse me, what's your phone number?"),
    ] },
    options: ['Kafe işçisi', '{G}', 'Nora'], answer: 'Nora', fewerDrop: ['{G}'],
    variants: [
      pick('Kafe işçisi', 'Kafe işçisi adını soruşur. Nömrəni soruşan başqasıdır.', ex("Nora — Excuse me, what's your phone number?", 'Kafe işçisi “What’s your name?” dedi: adını soruşur. Nora isə “phone number” deyir — nömrəni soruşur.', "What's your name? — ad; What's your phone number? — nömrə.", "Excuse me, what's your phone number?"), 'hearing'),
      pick('{G}', '{G} yalnız salam verir. Nömrəni soruşan başqasıdır.', ex("Nora — Excuse me, what's your phone number?", '{G} “Hi!” deyir: bu salamdır. Nora isə “Excuse me” ilə nəzakətlə nömrəni soruşur.', PHONE_Q, "Excuse me, what's your phone number?"), 'hearing'),
    ],
  }),
  u2d2_c16: tapOver('u2d2_c16', {
    title: 'Kim yoxlayır?', why: CHECK_Q, hint: 'Hər birini sonuna qədər dinlə: nömrədən sonra kim sual verir?',
    prompt: 'Kursun qeydiyyat masasındasan. Üç nəfər sənə nəsə deyir.\nBiri sənin nömrəni yazıb, düz yazdığını yoxlayır. Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'course', react: '', narrowNote: 'Kim nömrəni yoxlayır? Diqqətlə dinlə.', targets: [
      T('{G}', 'ilora', 'Say that again, please.'), T('Qeydiyyatçı', 'glasses', 'Zero five one, four four two, three eight, nine six. Is that right?'), T('Nora', 'bun', "What's your phone number?"),
    ] },
    options: ['{G}', 'Qeydiyyatçı', 'Nora'], answer: 'Qeydiyyatçı', fewerDrop: ['{G}'],
    variants: [
      pick('{G}', '{G} bir də deməyini istəyir. Yoxlayan başqasıdır.', ex('Qeydiyyatçı — Zero five one, four four two, three eight, nine six. Is that right?', '{G} “Say that again, please.” dedi: bir də de, deyir. Qeydiyyatçı isə nömrəni oxuyub “Is that right?” soruşur — yoxlayır.', 'Is that right? — yoxlama; Say that again, please. — bir də.', 'Oh five five… Is that right?'), 'hearing'),
      pick('Nora', 'Nora nömrəni hələ soruşur. Yoxlayan başqasıdır.', ex('Qeydiyyatçı — Zero five one, four four two, three eight, nine six. Is that right?', 'Nora “What’s your phone number?” dedi: nömrəni bilmir, soruşur. Qeydiyyatçı isə nömrəni oxuyub yoxlayır.', "Is that right? — yoxlama; What's your phone number? — nömrə sualı.", 'Oh five five… Is that right?'), 'hearing'),
    ],
  }, {
    title: 'Kim təsdiq edir?', why: 'Yes, that’s right. — Bəli, düzdür (təsdiq).', hint: 'Hər cavabın ilk sözünə qulaq as.',
    prompt: 'Kafedə dostlarının nömrəsini yazdın və hər birinə oxudun.\nBiri nömrənin düz olduğunu deyir. Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'cafe', react: '', narrowNote: 'Kim “düzdür” deyir? Diqqətlə dinlə.', targets: [
      T('{B}', 'lamir', 'Sorry?'), T('Nora', 'bun', "Yes, that's right."), T('{G}', 'ilora', 'Say that again, please.'),
    ] },
    options: ['{B}', 'Nora', '{G}'], answer: 'Nora', fewerDrop: ['{B}'],
    variants: [
      pick('{B}', '{B} eşitmədi, soruşur. Təsdiq edən başqasıdır.', ex("Nora — Yes, that's right.", '{B} “Sorry?” dedi: yaxşı eşitmədi. Nora isə “Yes, that’s right.” deyir — nömrə düzdür.', "Is that right? — sual; Yes, that's right. — təsdiq.", "Is that right? — Yes, that's right."), 'hearing'),
      pick('{G}', '{G} bir də deməyini istəyir. Təsdiq edən başqasıdır.', ex("Nora — Yes, that's right.", '{G} “Say that again, please.” dedi: bir də de, deyir. Nora isə “Yes” ilə razılaşır — nömrə düzdür.', "Yes, that's right. — təsdiq; Say that again, please. — bir də.", "Yes, that's right."), 'hearing'),
    ],
  }),
  u2d6_c03: tapOver('u2d6_c03', {
    title: 'Kim istəyir?', why: EMAIL_Q, hint: 'Hər birini sonuna qədər dinlə: kim yeni sözü deyir?',
    prompt: 'Kursda qeydiyyat günüdür, formanı doldurursan. Üç nəfər sənə nəsə deyir.\nBiri e-poçt ünvanını istəyir. Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'course', react: '', narrowNote: 'Kim e-poçtunu istəyir? Diqqətlə dinlə.', targets: [
      T('{G}', 'ilora', 'Hello! How are you?'), T('Qeydiyyatçı', 'glasses', 'Email, please.'), T('Nora', 'bun', 'Can you spell it, please?'),
    ] },
    options: ['{G}', 'Qeydiyyatçı', 'Nora'], answer: 'Qeydiyyatçı', fewerDrop: ['{G}'],
    variants: [
      pick('{G}', '{G} salam verib halını soruşur. E-poçtu istəyən başqasıdır.', ex('Qeydiyyatçı — Email, please.', '{G} “How are you?” dedi: halını soruşur. Qeydiyyatçı isə “Email, please.” deyir — e-poçtunu istəyir.', 'Email, please. — e-poçt; How are you? — necəsən.', 'Email, please.'), 'hearing'),
      pick('Nora', 'Nora hərf-hərf deməyini istəyir. E-poçtu istəyən başqasıdır.', ex('Qeydiyyatçı — Email, please.', 'Nora “Can you spell it, please?” dedi: hərf-hərf de, deyir. Qeydiyyatçı isə “email” deyir.', 'Email, please. — e-poçt; Can you spell it, please? — hərf-hərf.', 'Email, please.'), 'hearing'),
    ],
  }, {
    why: EMAIL_Q, hint: 'Hər birini sonuna qədər dinlə: sualın sonundakı sözə qulaq as.',
    prompt: 'Kafedə dostlarınla oturursan. Üç nəfər sənə nəsə deyir.\nBiri e-poçt ünvanını soruşur. Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'cafe', react: '', narrowNote: 'Kim e-poçtunu soruşur? Diqqətlə dinlə.', targets: [
      T('Kafe işçisi', 'cafeman', "What's your phone number?"), T('Nora', 'bun', "Hi! What's your email?"), T('{B}', 'lamir', 'Hi! How are you?'),
    ] },
    options: ['Kafe işçisi', 'Nora', '{B}'], answer: 'Nora', fewerDrop: ['{B}'],
    variants: [
      pick('Kafe işçisi', 'Kafe işçisi telefon nömrəni soruşur. E-poçtu soruşan başqasıdır.', ex("Nora — Hi! What's your email?", 'Kafe işçisi “phone number” dedi: nömrəni soruşur. Nora isə “email” deyir.', "What's your email? — e-poçt; What's your phone number? — nömrə.", "Hi! What's your email?"), 'hearing'),
      pick('{B}', '{B} halını soruşur. E-poçtu soruşan başqasıdır.', ex("Nora — Hi! What's your email?", '{B} “How are you?” dedi: halını soruşur. Nora isə “email” deyir.', "How are you? — hal; What's your email? — e-poçt.", "Hi! What's your email?"), 'hearing'),
    ],
  }),
  // u2d5_c15 (coordinator, 19 Dec 2026: L1.tap table instead of L1.kime — the one greeted is not on the board): the new
  // manager and the new teacher come in; the learner taps who greets the man (Mr.) / the woman (Ms.). The same skill as the old card.
  u2d5_c15: tapOver('u2d5_c15', {
    title: 'Kimə salam verir?', why: 'Mr. — kişiyə, Ms. — qadına müraciətdir.', hint: 'Hər birini dinlə: soyaddan əvvəlki sözə qulaq as.',
    prompt: 'Kafeyə ofisin yeni müdiri (kişi) və kursun yeni müəllimi (qadın) girir.\nMasadakılardan kim müdirə salam verir? Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'cafe', react: '', narrowNote: 'Soyaddan əvvəl nə deyilir? Diqqətlə dinlə.', targets: [
      T('Kafe işçisi', 'cafeman', 'Hello, Ms. Hasanova!'), T('{G}', 'ilora', 'Hi!'), T('Nora', 'bun', 'Hello, Mr. Guliyev!'),
    ] },
    options: ['Kafe işçisi', '{G}', 'Nora'], answer: 'Nora', fewerDrop: ['{G}'],
    variants: [
      pick('Kafe işçisi', 'Kafe işçisi “Ms.” deyir: qadın müəllimə müraciət edir.', ex('Nora — Hello, Mr. Guliyev!', '“Ms.” qadına deyilir. Nora isə “Mr.” deyir — kişi müdirə salam verir.', 'Mr. Guliyev — kişi; Ms. Hasanova — qadın.', 'Hello, Mr. Guliyev!'), 'hearing'),
      pick('{G}', '{G} yalnız “Hi!” deyir: müdirə yox, dosta salamdır.', ex('Nora — Hello, Mr. Guliyev!', 'Mr. və soyad rəsmi müraciətdir. Nora “Mr.” deyir — kişi müdirə salam verir.', 'Hello, Mr. Guliyev! — rəsmi; Hi! — dosta.', 'Hello, Mr. Guliyev!'), 'hearing'),
    ],
  }, {
    why: 'Ms. — qadına, Mr. — kişiyə müraciətdir.', hint: 'Hər birini dinlə: soyaddan əvvəlki sözə qulaq as.',
    prompt: 'Kursun qapısında ofisin yeni müdiri (kişi) və kursun yeni müəllimi (qadın) var.\nMasadakılardan kim qadın müəllimə salam verir? Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'course', react: '', narrowNote: 'Soyaddan əvvəl nə deyilir? Diqqətlə dinlə.', targets: [
      T('{B}', 'lamir', 'Hello!'), T('Nora', 'bun', 'Hello, Ms. Hasanova!'), T('Qeydiyyatçı', 'glasses', 'Hello, Mr. Guliyev!'),
    ] },
    options: ['{B}', 'Nora', 'Qeydiyyatçı'], answer: 'Nora', fewerDrop: ['{B}'],
    variants: [
      pick('{B}', '{B} yalnız “Hello!” deyir: soyad və müraciət yoxdur.', ex('Nora — Hello, Ms. Hasanova!', 'Nora “Ms.” deyir — qadın müəllimə salam verir.', 'Ms. Hasanova — qadın; Mr. Guliyev — kişi.', 'Hello, Ms. Hasanova!'), 'hearing'),
      pick('Qeydiyyatçı', 'Qeydiyyatçı “Mr.” deyir: kişi müdirə müraciət edir.', ex('Nora — Hello, Ms. Hasanova!', '“Mr.” kişiyə deyilir. Nora isə “Ms.” deyir — qadın müəllimə salam verir.', 'Ms. Hasanova — qadın; Mr. Guliyev — kişi.', 'Hello, Ms. Hasanova!'), 'hearing'),
    ],
  }),
  u2d8_c03: tapOver('u2d8_c03', {
    title: 'Səsli mesajlar', why: LAST_Q, hint: 'Hər mesajı sonuna qədər dinlə: sualın sonundakı iki sözə qulaq as.',
    prompt: 'Kursun ziyafət çatına üç səsli mesaj gəlib.\nBiri sənin soyadını öyrənmək istəyir. Dinlə və ona toxun.',
    tap: { stage: 'chat', group: 'Ziyafət', members: 18, react: '😊', narrowNote: 'Kim soyadını soruşur? Diqqətlə dinlə.', targets: [
      { label: '{G}', who: 'G', voice: 'girl', line: 'How old are you?' },
      { label: 'Qeydiyyatçı', who: 'other', face: 'glasses', voice: 'strangerF', line: "What's your last name?" },
      { label: '{B}', who: 'B', voice: 'boy', line: 'Hello! How are you?' },
    ] },
    options: ['{G}', 'Qeydiyyatçı', '{B}'], answer: 'Qeydiyyatçı', fewerDrop: ['{B}'],
    variants: [
      pick('{G}', '{G} yaşını soruşur. Soyadını soruşan başqasıdır.', ex("Qeydiyyatçı — What's your last name?", '{G} “How old are you?” dedi: yaşını soruşur. Qeydiyyatçının mesajında isə “last name” var — soyadını soruşur.', "How old are you? — yaş; What's your last name? — soyad.", "What's your last name?"), 'hearing'),
      pick('{B}', '{B} halını soruşur. Soyadını soruşan başqasıdır.', ex("Qeydiyyatçı — What's your last name?", '{B} “How are you?” dedi: halını soruşur. Qeydiyyatçının mesajında isə “last name” var — soyadını soruşur.', "How are you? — hal; What's your last name? — soyad.", "What's your last name?"), 'hearing'),
    ],
  }, {
    title: 'Kim soruşur?', why: 'What’s your email? — E-poçtun nədir?', hint: 'Hər birini sonuna qədər dinlə: sualın sonundakı sözə qulaq as.',
    prompt: 'Ziyafətdən sonra kursa qayıdırsan. Üç nəfər sənə nəsə deyir.\nBiri e-poçt ünvanını soruşur. Dinlə və ona toxun.',
    tap: { stage: 'table', place: 'course', react: '', narrowNote: 'Kim e-poçtunu soruşur? Diqqətlə dinlə.', targets: [
      T('Nora', 'bun', "What's your phone number?"), T('{G}', 'ilora', 'How are you?'), T('Qeydiyyatçı', 'glasses', "Excuse me, what's your email? Thanks!"),
    ] },
    options: ['Nora', '{G}', 'Qeydiyyatçı'], answer: 'Qeydiyyatçı', fewerDrop: ['{G}'],
    variants: [
      pick('Nora', 'Nora telefon nömrəni soruşur. E-poçtu soruşan başqasıdır.', ex("Qeydiyyatçı — Excuse me, what's your email? Thanks!", 'Nora “phone number” dedi. Qeydiyyatçının sualının sonunda isə “email” var.', "What's your email? — e-poçt; What's your phone number? — nömrə.", "What's your email?"), 'hearing'),
      pick('{G}', '{G} halını soruşur. E-poçtu soruşan başqasıdır.', ex("Qeydiyyatçı — Excuse me, what's your email? Thanks!", '{G} “How are you?” dedi: halını soruşur. Qeydiyyatçının sualının sonunda isə “email” var.', "How are you? — hal; What's your email? — e-poçt.", "What's your email?"), 'hearing'),
    ],
  }),

  // ── Scene pictures (Faza 4, 19 Dec 2026): the lockers, the airport gates, the mats. ──
  u2d7a_c12: onPicture('L1.tap', {
    title: 'Dolabını tap', why: '“seventeen” — 17.', hint: 'Sözün sonuna qulaq as: “teen” var, yoxsa yox?', audio: 'Seventeen.', answer: '17',
    prompt: 'İdman zalının soyunma otağındasan. Qəbuldakı qadın sənin dolabını deyir.\nDinlə və dolabına toxun.',
    spot: { art: 'bg_gym_lockers', unit: 'Dolab', at: LOCKERS, options: ['16', '7', '17', '10'] }, sub: 'Qəbuldakı qadın',
    variants: [
      no('16', '16 — sixteen, səsdə başqa rəqəm var.', '17', 'Səsdə “seventeen” deyilir: seven + teen — 17.', 'sixteen — 16; seventeen — 17.', 'Seventeen.'),
      no('7', '7 — seven: səsdə sonunda “teen” də var.', '17', '“seven” 7-dir, “seventeen” isə 17.', 'seven — 7; seventeen — 17.', 'Seventeen.'),
      no('10', '10 — ten, səsdə başqa rəqəm var.', '17', 'Səsdə “seventeen” deyilir — 17.', 'ten — 10; seventeen — 17.', 'Seventeen.'),
    ],
  }, {
    title: 'Dolabını tap', why: '“nineteen” — 19.', hint: 'Sözün sonuna qulaq as: “teen” var, yoxsa yox?', audio: 'Nineteen.', answer: '19',
    prompt: 'Hovuzun soyunma otağındasan. Qəbuldakı qadın sənin dolabını deyir.\nDinlə və dolabına toxun.',
    spot: { art: 'bg_gym_lockers', unit: 'Dolab', at: LOCKERS, options: ['9', '18', '19', '10'] }, sub: 'Qəbuldakı qadın',
    variants: [
      no('9', '9 — nine: səsdə sonunda “teen” də var.', '19', '“nine” 9-dur, “nineteen” isə 19.', 'nine — 9; nineteen — 19.', 'Nineteen.'),
      no('18', '18 — eighteen, səsdə başqa rəqəm var.', '19', 'Səsdə “nineteen” deyilir — 19.', 'eighteen — 18; nineteen — 19.', 'Nineteen.'),
      no('10', '10 — ten, səsdə başqa rəqəm var.', '19', 'Səsdə “nineteen” deyilir — 19.', 'ten — 10; nineteen — 19.', 'Nineteen.'),
    ],
  }),
  u2d7b_c07: onPicture('L1.ferq', {
    title: 'Dolabı tap', why: 'thir-TEEN — 13: vurğu sondadır.', hint: 'Vurğuya qulaq as: sonda güclüdürsə “teen”, əvvəldə güclüdürsə “ty”.', audio: 'Thirteen.', answer: '13',
    prompt: 'İdman zalında qəbuldakı qadın sənin dolabının nömrəsini deyir.\nDinlə və dolabına toxun.',
    spot: { art: 'bg_gym_lockers', unit: 'Dolab', at: LOCKERS, options: ['30', '13', '40', '14'] }, sub: 'Qəbuldakı qadın',
    variants: [
      no('30', '30 — thirty: vurğu əvvəldədir, səsdə isə sondadır.', '13', 'Səsdə “thir-TEEN” deyilir: vurğu sonda — 13.', 'thir-TEEN — 13; THIR-ty — 30.', 'Thirteen.'),
      no('40', '40 — forty, səsdə başqa rəqəm var.', '13', 'Səsdə “thirteen” deyilir — 13.', 'thir-TEEN — 13; FOR-ty — 40.', 'Thirteen.'),
      no('14', '14 — fourteen, səsdə başqa rəqəm var.', '13', 'Səsdə “thirteen” deyilir — 13.', 'thirteen — 13; fourteen — 14.', 'Thirteen.'),
    ],
  }, {
    title: 'Dolabı tap', why: 'four-TEEN — 14: vurğu sondadır.', hint: 'Vurğuya qulaq as: sonda güclüdürsə “teen”, əvvəldə güclüdürsə “ty”.', audio: 'Fourteen.', answer: '14',
    prompt: 'Hovuzda qəbuldakı qadın sənin dolabının nömrəsini deyir.\nDinlə və dolabına toxun.',
    spot: { art: 'bg_gym_lockers', unit: 'Dolab', at: LOCKERS, options: ['40', '14', '15', '50'] }, sub: 'Qəbuldakı qadın',
    variants: [
      no('40', '40 — forty: vurğu əvvəldədir, səsdə isə sondadır.', '14', 'Səsdə “four-TEEN” deyilir: vurğu sonda — 14.', 'four-TEEN — 14; FOR-ty — 40.', 'Fourteen.'),
      no('15', '15 — fifteen, səsdə başqa rəqəm var.', '14', 'Səsdə “fourteen” deyilir — 14.', 'fourteen — 14; fifteen — 15.', 'Fourteen.'),
      no('50', '50 — fifty, səsdə başqa rəqəm var.', '14', 'Səsdə “fourteen” deyilir — 14.', 'four-TEEN — 14; FIF-ty — 50.', 'Fourteen.'),
    ],
  }),
  u2d7b_c15: onPicture('L1.tap', {
    title: 'Döşəyini tap', why: 'thirty-two — 32: əvvəl onluq, sonra tək rəqəm.', hint: 'Əvvəl onluğa, sonra tək rəqəmə qulaq as.', audio: 'Thirty-two.', answer: '32',
    prompt: 'Yoqa zalındasan, döşəklər nömrəlidir. Müəllim sənin döşəyini deyir.\nDinlə və döşəyinə toxun.',
    spot: { art: 'mats_numbered_blank_4', unit: 'Döşək', at: MATS, options: ['23', '32', '30', '22'] }, sub: 'Müəllim',
    variants: [
      no('23', '23 — twenty-three: rəqəmlər yerini dəyişib.', '32', 'Səsdə “thirty-two” deyilir: əvvəl 30, sonra 2.', 'thirty-two — 32; twenty-three — 23.', 'Thirty-two.'),
      no('30', '30 — thirty: səsdə sonra “two” da var.', '32', '“thirty” 30-dur, “thirty-two” isə 32.', 'thirty — 30; thirty-two — 32.', 'Thirty-two.'),
      no('22', '22 — twenty-two: səsdə onluq başqadır.', '32', 'Səsdə “thirty-two” deyilir — 32.', 'twenty-two — 22; thirty-two — 32.', 'Thirty-two.'),
    ],
  }, {
    title: 'Döşəyini tap', why: 'forty-one — 41: əvvəl onluq, sonra tək rəqəm.', hint: 'Əvvəl onluğa, sonra tək rəqəmə qulaq as.', audio: 'Forty-one.', answer: '41',
    prompt: 'İdman zalında məşq başlayır, döşəklər nömrəlidir. Müəllim sənin döşəyini deyir.\nDinlə və döşəyinə toxun.',
    spot: { art: 'mats_numbered_blank_4', unit: 'Döşək', at: MATS, options: ['14', '41', '40', '11'] }, sub: 'Müəllim',
    variants: [
      no('14', '14 — fourteen: rəqəmlər yerini dəyişib.', '41', 'Səsdə “forty-one” deyilir: əvvəl 40, sonra 1.', 'forty-one — 41; fourteen — 14.', 'Forty-one.'),
      no('40', '40 — forty: səsdə sonra “one” da var.', '41', '“forty” 40-dır, “forty-one” isə 41.', 'forty — 40; forty-one — 41.', 'Forty-one.'),
      no('11', '11 — eleven, səsdə başqa rəqəm var.', '41', 'Səsdə “forty-one” deyilir — 41.', 'eleven — 11; forty-one — 41.', 'Forty-one.'),
    ],
  }),
  u2d3b_c07: onPicture('L1.tap', {
    title: 'Qapını tap', why: 'J — “cey”.', hint: '“ci” ilə “cey”i ayır: sonunda “ey” var, yoxsa yox?', audio: 'J, four.', answer: 'J4',
    prompt: 'Hava limanındasan, uçuşa az qalıb. Elan sənin qapını deyir.\nDinlə və qapına toxun.',
    spot: { art: 'bg_airport_board', unit: 'Qapı', at: GATES, options: ['G4', 'J4', 'A4', 'E4'] }, sub: 'Hava limanında elan',
    variants: [
      no('G4', 'G “ci” oxunur, səsdə “cey” var.', 'J4', 'Səsdəki “cey” — J-dir, sonra “four” — 4.', 'J — cey; G — ci.', 'J, four.'),
      no('A4', 'A “ey” oxunur, səsdə “cey” var.', 'J4', 'Səsdəki “cey” — J-dir.', 'J — cey; A — ey.', 'J, four.'),
      no('E4', 'E “i” oxunur, səsdə “cey” var.', 'J4', 'Səsdəki “cey” — J-dir.', 'J — cey; E — i.', 'J, four.'),
    ],
  }, {
    title: 'Qapını tap', why: 'G — “ci”.', hint: '“ci” ilə “cey”i ayır: sonunda “ey” var, yoxsa yox?', audio: 'G, two.', answer: 'G2',
    prompt: 'Başqa terminaldasan. Elan sənin qapını deyir.\nDinlə və qapına toxun.',
    spot: { art: 'bg_airport_board', unit: 'Qapı', at: GATES, options: ['J2', 'E2', 'G2', 'I2'] }, sub: 'Hava limanında elan',
    variants: [
      no('J2', 'J “cey” oxunur, səsdə “ci” var.', 'G2', 'Səsdəki “ci” — G-dir, sonra “two” — 2.', 'G — ci; J — cey.', 'G, two.'),
      no('E2', 'E “i” oxunur, səsdə “ci” var.', 'G2', 'Səsdəki “ci” — G-dir.', 'G — ci; E — i.', 'G, two.'),
      no('I2', 'I “ay” oxunur, səsdə “ci” var.', 'G2', 'Səsdəki “ci” — G-dir.', 'G — ci; I — ay.', 'G, two.'),
    ],
  }),

  // ── L1.ferq “Vaqonu tap” (2 pool): the train of the pilot u2d3a_c12, other letters and orders. The announcement is the
  //    station's woman voice (strangerF, not pictured). NEW content: the old cards were a match and a written choice. ──
  u2d3a_c15: (() => {
    const task = {
      type: 'choice', screen: 'L1.ferq', title: 'Vaqonu tap', why: 'I — “ay”, E — “i”.', hint: '“ay” ilə “i”ni ayır.',
      prompt: 'Səhər qatara minirsən. Elan sənin vaqonunun hərfini deyir.\nDinlə və vaqona toxun.', audio: 'I.',
      heard: { who: 'other', sub: 'Stansiyada elan', voice: 'strangerF' },
      hotspots: { art: 'train_3cars', unit: 'Vaqon', spots: cars(['E', 'I', 'V']) },
      options: ['E', 'I', 'V'], answer: 'I',
      variants: [
        pick('E', 'E “i” oxunur, səsdə “ay” var.', ex('I', 'Səsdəki “ay” — I-dir.', 'I — ay; E — i.', 'E, I.'), 'hearing'),
        pick('V', 'V “vi” oxunur, səsdə “ay” var.', ex('I', 'Səsdəki “ay” — I-dir.', 'I — ay; V — vi.', 'E, I.'), 'hearing'),
      ],
      review: {
        screen: 'L1.ferq', title: 'Vaqonu tap', why: 'E — “i”, I — “ay”.', hint: '“i” ilə “ay”ı ayır.',
        prompt: 'Günorta qatar stansiyaya girir. Elan sənin vaqonunun hərfini deyir.\nDinlə və vaqona toxun.', audio: 'E.',
        heard: { who: 'other', sub: 'Stansiyada elan', voice: 'strangerF' },
        hotspots: { art: 'train_3cars', unit: 'Vaqon', spots: cars(['F', 'I', 'E']) },
        options: ['F', 'I', 'E'], answer: 'E',
        variants: [
          pick('F', 'F “ef” oxunur, səsdə “i” var.', ex('E', 'Səsdəki “i” — E-dir.', 'E — i; F — ef.', 'E, I.'), 'hearing'),
          pick('I', 'I “ay” oxunur, səsdə “i” var.', ex('E', 'Səsdəki “i” — E-dir.', 'E — i; I — ay.', 'E, I.'), 'hearing'),
        ],
      },
    };
    return task as unknown as ScreenOverride;
  })(),
  u2d3b_c13: (() => {
    const o = old<ChoiceTask>('u2d3b_c13');
    const { id: _id, number: _n, review: r, ...rest } = o;
    const task = {
      ...rest, screen: 'L1.ferq', title: 'Vaqonu tap',
      prompt: 'Axşam qatara minirsən. Elan sənin vaqonunun hərfini deyir.\nDinlə və vaqona toxun.',
      heard: { who: 'other', sub: 'Stansiyada elan', voice: 'strangerF' },
      hotspots: { art: 'train_3cars', unit: 'Vaqon', spots: cars(['J', 'G', 'E']) }, options: ['J', 'G', 'E'],
      variants: rest.variants.map(x => ({ ...x, kind: 'hearing' })),
      review: {
        ...r, screen: 'L1.ferq', title: 'Vaqonu tap',
        prompt: 'Qatar stansiyadadır, sən gecikirsən. Elan sənin vaqonunun hərfini deyir.\nDinlə və vaqona toxun.',
        heard: { who: 'other', sub: 'Stansiyada elan', voice: 'strangerF' },
        hotspots: { art: 'train_3cars', unit: 'Vaqon', spots: cars(['I', 'A', 'E']) }, options: ['I', 'A', 'E'],
        variants: r.variants.map(x => ({ ...x, kind: 'hearing' })),
      },
    };
    return task as unknown as ScreenOverride;
  })(),
};
