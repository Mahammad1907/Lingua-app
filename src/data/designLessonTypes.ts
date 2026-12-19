import type { GiveArt, GIVE_ART_VOICE } from './screens/giveArt';
import type { PacketGoal, PacketRule } from './b1PacketTypes';
import type { ErrorKind } from '../utils/errorKinds';

/** Five-part “Mənə başa sal” explanation. “Sənin cavabın” is always the learner's actual answer. */
export interface Explanation { answers: string; reason: string; rule: string; example: string }

/** Which explanation applies to a confirmed wrong answer. Checked in order; the first match wins. */
export type VariantMatch =
  | { goal: PacketGoal }          // the answer fulfils this goal (e.g. a farewell where a greeting was needed)
  | { words: string[] }          // the normalized answer is one of these words
  | { option: string }           // choice tasks: the chosen option
  | { swapped: true }            // two-message task: both answers are in each other's place
  | { pattern: string }          // the raw answer matches this regular expression (typical mistakes in learner data, Bölmə 2)
  | { other: true };             // any other confirmed wrong answer

/** `kind`: why this answer is wrong (docs/AGILLI_OYRENIM.md §1) — required on every specific variant from Bölmə 5 on
 *  (scripts/check-error-kinds.cjs); an `other` variant may leave it out (its mistake has no known kind). */
/** `written`: a mistake judged only in typed answers — speech recognition often adds or drops a, an, the or a final -s,
 *  so in speech it is not taken as a language error (16 Dec 2026, sərbəst cavab sınağı). */
export interface Variant { match: VariantMatch; short?: string; explain: Explanation; field?: string; kind?: ErrorKind; written?: true }

interface BaseTask {
  id: string; number: number; title: string; prompt: string;
  hint?: string;
  /** One short sentence after a correct answer: why it fits (repeats the rule, teaches nothing new). */
  why?: string;
  /** A hint that points to the meaning makes a correct answer “Köməklə”. Format/approach hints do not. */
  hintAssists?: boolean;
  variants: Variant[];
  /** The character the learner talks to in this task (5 Dec 2026, user: Bili is the teacher, not a speaker — the partner
   *  is chosen by the scene: İlora G, Lamir B, Tessa F from Bölmə 4). Legacy 'mascot' = Tessa (28 Nov 2026 rule). */
  speaker?: 'mascot' | 'G' | 'B' | 'F';
  /** Who is heard on a listening card when it is not a voice message (face to face): avatar, name and the line under it
   *  (28 Nov 2026, the bus stop showed “Dostun · Səsli mesaj”). With no sub the lesson screen reads the channel from the
   *  task text (`listenChannel`: Üz-üzə, Səsli mesaj, Video zəng, Telefon; 15 Dec 2026), so heard may leave it out. */
  heard?: { who: 'G' | 'B' | 'F' | 'other'; name?: string; sub?: string; voice?: StrangerVoice };
  /** Planned scene image(s) — see docs/SEKIL_SIYAHISI.md. Registered in src/config/sceneImages.ts; nothing is shown until the file exists. */
  scenes?: string[];
  /** Fərdi plan (docs/AGILLI_OYRENIM.md §4.3): the learner goal a POOL task's situation suits. Unlabelled = everyone.
   *  Lessons themselves are the same for everyone; only pool tasks (and Missiyalar) follow the goal. */
  context?: 'daily' | 'career' | 'travel' | 'education';
  /** Sərbəst cavab — məhdud seçim (16 Dec 2026): the learner picks the content from these taught words (tea / coffee,
   *  a colour, likes or not). Every pick is right; only the English is graded. Kömək then calls the model one example
   *  and never shows a first word that is itself a choice. Counted as “Sərbəst · Məhdud seçimli” in the measurement. */
  choices?: string[];
  /** V2 screen (pilot, 16 Dec 2026, docs/ekran-v2): the mechanic this task is drawn with, e.g. 'R1.kime'. Set only by the
   *  override files in src/data/screens/ (never in the lesson files); the old card keeps its id, number and progress. */
  screen?: ScreenMode;
  /** V2 override only: required / optional in the lesson's progress, taken from the old card by withScreens (T4 B —
   *  a card's place in progress never changes with its screen). Unset: voice is optional, everything else required. */
  progress?: 'required' | 'optional';
}
/** V2 mechanics coded so far (docs/ekran-v2/EKRAN_MEXANIKALARI_VE_REJIMLER.md). R1 = Oxu və et, W1 = Yaz (W1.sesli: a
 *  voice message in a chat, answered by a typed message). */
export type ScreenMode = 'R1.kime' | 'R1.cavabsiz' | 'W1.sesli' | 'L1.kime'
  /** W1 with a text message (Faza 1, FAZA1_PILOT_PLANI §1): W1.cavab — the partner's message is text, the learner answers;
   *  W1.qaralama — the learner's reply is already drafted in the field with one mistake, fixed before it is sent. */
  | 'W1.cavab' | 'W1.qaralama'
  /** V2 speaking screens (S1_HAZIRLIQ §0, v3/S1_plan, S3_plan, S2_plan; owner, 17 Dec 2026): S1 Danış — one answer to the
   *  partner; S3 Mini dialoq — two graded turns with a branch; S2 Soruş və et — ask, then act on the answer.
   *  Faza 1 (FAZA1_PILOT_PLANI §1): S1.basla — the learner speaks first (no partner line before; the partner only
   *  answers, `reply`); S1.novbe — two people at a table talk first (`overheard`), then it is the learner's turn. */
  | 'S1.cavab' | 'S1.basla' | 'S1.novbe' | 'S3.budaq' | 'S2.hazirla'
  /** Faza 1 (owner, 18 Dec 2026): L1 “Hazırla” — a hidden dialog is heard, the learner puts on the tray what was ordered. */
  | 'L1.hazirla'
  /** Faza 2 paket C: S1.ozun — the learner says something true about themself (their own name, age, country…). */
  | 'S1.ozun'
  /** Faza 2 paket C: S1.sekil — the learner says what is on a picture only they have (a code card on a phone call). */
  | 'S1.sekil'
  /** Faza 2 paket C: S3.temir — the partner speaks too fast, the learner asks again; S3.baslat — the learner opens and closes the talk. */
  | 'S3.temir' | 'S3.baslat'
  /** Faza 2 (package A): L1 “Tap” — several lines are heard, the learner taps the one the task asks for (TapBoard). */
  | 'L1.tap'
  /** Faza 2 (package A): L1 “Qeyd et” — one line is heard in a video, the learner writes it as the subtitle (CaptionBoard). */
  | 'L1.qeyd'
  /** Faza 2 (package A): L1 “Fərqi eşit” / “Son qərar” — the line is heard, the learner taps the car / lift button it names (SpotBoard). */
  | 'L1.ferq' | 'L1.qerar'
  /** Faza 2 (package B): R1 “Hara / hansı” — put the poster's reply under the comment it answers (R1Post.tsx). */
  | 'R1.hara'
  /** Faza 2 (package B): R1 “Son vəziyyət” — read the messages, put on the tray what the last one asks for (R1Son.tsx). */
  | 'R1.son'
  /** Faza 2 W1 (FAZA2_ISBOLGUSU §1, package D): W1.ilk — the learner writes the chat's first message; W1.iki — two
   *  timed messages (a 'two' task with a thread); W1.sekil — a caption under the learner's own photo; W1.forma — a
   *  registration form (a 'two' task with a form); W1.xeber — a message seen in one chat is passed on to someone else. */
  | 'W1.ilk' | 'W1.iki' | 'W1.sekil' | 'W1.forma' | 'W1.xeber'
  /** Faza 2 (paket E): S2 “Soruş və seç” — ask, hear the hidden answer, choose the card it names (`act.pick`). */
  | 'S2.sec'
  /** Faza 2 (paket E): S2 “Soruş və qeyd et” — ask, hear the hidden answer, write it down (`act.note`). */
  | 'S2.qeyd';
/** The V2 S1 “Danış” modes (one screen, three ways the talk starts). */
export const S1_MODES: readonly ScreenMode[] = ['S1.cavab', 'S1.basla', 'S1.novbe',
  'S1.ozun', 'S1.sekil'];
export const isS1 = (screen?: ScreenMode) => Boolean(screen && S1_MODES.includes(screen));
/** The W1 “Yaz” screens: a chat, the answer typed and sent with ↑ (no Yoxla). */
export const W1_SCREENS: readonly ScreenMode[] = ['W1.sesli', 'W1.cavab', 'W1.qaralama', 'W1.ilk', 'W1.iki', 'W1.sekil', 'W1.forma', 'W1.xeber'];
export const isW1Screen = (s?: ScreenMode) => Boolean(s && W1_SCREENS.includes(s));
/** V2 screens drawn as an interactive scene (people / board to act on): with room left on a tall phone they grow up to
 *  ART_GROW_MAX (owner, 17 Dec 2026). The chat screen W1 does not — its messages are text. */
export const SCENE_SCREENS: readonly ScreenMode[] = ['R1.kime', 'R1.cavabsiz', 'L1.kime', 'S2.hazirla', 'L1.hazirla',
  'R1.hara', 'R1.son', 'S2.sec', 'S2.qeyd', 'L1.qerar'];
/** How far a scene may grow (visual audit, owner 17 Dec 2026: no fixed 1.20 — as far as the composition allows). L1 gives
 *  the extra room to its people (while they stay sharp, PX_TARGET), the table and the wall; R1's cork board keeps the
 *  first trial limit until its own composition is checked. S2 (owner 18 Dec 2026: “use the empty space”) gives it to its
 *  table and the partner, who steps back rather than widen (askStage). */
export const SCENE_GROW: Partial<Record<ScreenMode, number>> = { 'L1.kime': 1.6, 'S2.hazirla': 2.6, 'L1.hazirla': 1.6, 'S2.sec': 2.6, 'S2.qeyd': 2.6, 'L1.tap': 1.6,
  /** The lift (pilot review 19 Dec 2026): its card grows into the free height, showing more of the same picture. */
  'L1.qerar': 1.6 };
/** L1 “Kimə?” (V2, Dinlə və et): someone at the table, with the line they say in their own voice (AGENTS 22: the data
 *  names the voice, never a guess). `label` is the option the learner picks (an Azerbaijani name or “Kişi” / “Qadın”). */
export interface GivePerson { label: string; art: GiveArt; voice: (typeof GIVE_ART_VOICE)[GiveArt]; line: string }
/** L1 “Tap” (Faza 2): one message / person the learner can tap, with the line said in its own voice (AGENTS 22). `who` and
 *  `face` give the chat face (a character's portrait, or one of the app's faces — FaceArt; never the neutral mark). */
/** L1 “Fərqi eşit” / “Son qərar” (Faza 2): a place on the picture the learner can tap. `x, y` its centre and `w, h` its
 *  size, as parts of the picture (measured on the file); `badge`: where the option's letter / number sits, if not the centre. */
export interface HotSpot { option: string; x: number; y: number; w: number; h: number; badge?: [number, number] }
/** `unit`: what a spot is, for the screen reader (“Vaqon”, “Düymə”). */
export interface Hotspots { art: 'train_3cars' | 'lift_interior' | 'bg_gym_lockers' | 'bg_airport_board' | 'mats_numbered_blank_4'; unit: string; spots: HotSpot[] }
export interface TapTarget { label: string; who: Who; face?: 'bun' | 'glasses' | 'cafeman' | 'curly'; voice: GivePerson['voice']; line: string;
  /** stage 'table': the person's table pose (its voice is GIVE_ART_VOICE's — check-screens). */ art?: GiveArt }
/** R1 “Kimə?” guest card: the picture (cut-out figure), what tells their situation (door, empty name badge, a line). */
export interface Guest { art: 'curly' | 'glasses' | 'bun'; door?: 'in' | 'out'; blankBadge?: true; says?: string }
/** Who speaks in a chat bubble or sentence: mascot, girl, boy or someone unnamed. */
/** M mascot · G girl · B boy · F the foreign friend (curly hair) · other: someone without a character. */
export type Who = 'M' | 'G' | 'B' | 'F' | 'other';
/** The voice of a one-time person (`from: 'other'`) named in the data (18 Dec 2026, MENTIQ_AUDITI X-1): İlora and Lamir
 *  never play strangers, and two strangers of one task may differ — so their voice is written, never guessed. */
export type StrangerVoice = 'strangerF' | 'strangerM' | 'strangerM2';
export interface ChatLine { from: Who; text: string; voice?: StrangerVoice }

export interface ChoiceTask extends BaseTask {
  type: 'choice'; audio?: string; options: string[]; answer: string;
  /** “Sözü tamamla”: the options fill a gap in one spoken sentence. */
  gap?: { speaker?: Who; before: string; after: string; voice?: StrangerVoice };
  /** “Söhbəti tamamla” (20 Nov 2026): the earlier turns, shown ready above the sentence with the gap. */
  dialog?: ChatLine[];
  /** “Səhnədə tap”: numbered places on the scene picture, one per option (x, y in % of the picture).
   *  Until the picture file exists the options are shown as a normal list. */
  spots?: { option: string; x: number; y: number }[];
  /** “Xəritədə tap” (Bölmə 3): the options are country names (shown only as numbers on a code-drawn map, see CountryMap).
   *  neighbours: Russia, Georgia, Turkey, Iran (+ Azerbaijan); world: the USA, the UK/England, France, Germany, Russia, Turkey. */
  map?: 'neighbours' | 'world';
  /** “Səhnədə tap” with a CODE-DRAWN scene (Bölmə 5, 8 Dec 2026, approved mockup): no picture file — a simple 2D room or
   *  lost-and-found shelf drawn in code (like the maps). One spot per option; the options are Azerbaijani place/item names
   *  (read as “2: stulun altı”), never shown as text. See DrawnScene (TaskScreens.tsx) and check-drawn. */
  drawn?: DrawnScene;
  /** “Zəng” (9 Dec 2026, approved mockup): shown as a call / voice-message card instead of the plain AudioPanel.
   *  Set only when the task's situation is genuinely a video call, phone call or voice message (MENTIQ_YOXLAMASI.md). */
  callKind?: 'video' | 'phone' | 'voice';
  /** Partner's short reaction shown after a correct check on a Zəng task (taught words only, checked by check-taught). */
  callReact?: { who: 'G' | 'B' | 'F' | 'other'; text: string };
  /** “Menyudan seç” (Bölmə 6, 12 Dec 2026, approved mockup): the options are dishes written on a café chalkboard menu. */
  menu?: boolean;
  /** Kömək “Variantları azalt” turns off exactly these options (V2 R1 chat, Codex R1 risk 4): which message goes dark
   *  is decided in the data, not by the shuffle. Unset: the first wrong option in order stays (fewerOptions). */
  fewerDrop?: string[];
  /** L1 “Kimə?” (V2, mockup v3/L1.html, L1_plan.md): three people at a table, each with a sound bubble over the head;
   *  the learner hears them and gives the item to the one the task asks for. `options` are the people's labels in the
   *  order they sit (left, middle, right), `answer` the target's label. Nothing is shown in English before the answer:
   *  the lines open in the bubbles after the check (or with Kömək's “Mətni göstər”). `thanks`: the target's reaction,
   *  said in their voice after a right answer. `narrowNote`: Kömək step 2's line under “one person went dark”. */
  give?: { place: 'course' | 'cafe'; item: 'tea' | 'water'; people: GivePerson[]; thanks: string; narrowNote: string };
  /** L1 “Hazırla” (Faza 1, u6d5_c08; CODEX_MUZAKIRE_L1_hazirla.md): an order is heard at the café counter — `dialog`, its
   *  text hidden until the check, each line in its speaker's voice — and the learner moves from the counter to the tray
   *  only what was ordered. `options` are the counter's items (English names, PREP_ITEMS), `answer` = `answers` joined
   *  with ', ' in option order; graded per item like the order sheet (gradeSheet): a variant with `field` = the item
   *  explains a wrong one on the tray or a missed one. The Kafe işçisi stands behind the counter and says his line.
   *  `thanks`: who takes the tray and what they say, in their voice, after a right answer. */
  prepare?: { place: 'cafe'; answers: string[]; thanks: { from: Who; text: string }; narrowNote: string };
  /** R1 “Cavabsız qalan” (V2): a group chat; the options are the message texts (tap a message). */
  /** `face`: the pictured person's chat face (FACES, measured head box) — Nora is `bun`, one face, one person (18 Dec 2026). */
  chatPick?: { group: string; members: number; lines: { from: Who; name: string; text: string; face?: 'bun' }[];
    /** R1 “Hara / hansı” (Faza 2, R1Post.tsx): the lines are comments under a photo `post`; `reply` is the poster's answer
     *  the learner puts under the comment it belongs to (the options are the comments). */
    post?: { from: Who; name: string; photo: 'party' | 'cafe' | 'party_group'; people: ('curly' | 'glasses' | 'bun')[] };
    reply?: { from: Who; name: string; text: string } };
  /** R1 “Son vəziyyət” (Faza 2, R1Son.tsx): `from` writes `lines` (the learner's own line `mine`), changing their mind once;
   *  the options are the things on the counter (R1_SON_ITEMS keys), the answer the thing of the LAST plan. */
  lastPick?: { from: Who; name: string; place: 'cafe' | 'office'; lines: { mine?: true; text: string }[] };
  /** “Vərəqdə işarələ” (Bölmə 6, 12 Dec 2026, approved mockup): a printed order sheet; every option is a checkbox and
   *  `answers` are ALL the options to tick (`answer` = the same, joined with ', ', in option order). Graded per option
   *  (gradeSheet): variants with `field` = the option explain a wrong tick or a missed one. */
  sheet?: { title: string; subtitle?: string; answers: string[] };
  /** L1 “Fərqi eşit” / “Son qərar” (Faza 2): the options are places on a picture (SpotBoard); the line is the task's `audio`. */
  hotspots?: Hotspots;
  /** L1 “Tap” (Faza 2, CODEX_MUZAKIRE_L1_tap.md): `stage` 'chat' — voice messages in a group chat on the phone. `options`
   *  are the targets' labels in order, `answer` the one to tap; graded as any choice. `react`: the target's short reply
   *  after a right answer (an emoji or taught words, no sound); `narrowNote`: Kömək step 2's line. */
  tap?: { stage: 'chat'; group: string; members: number; targets: TapTarget[]; react: string; narrowNote: string }
    /** stage 'table': people at a table (L1 “Kimə?”'s board without the item): the learner taps the person. */
    | { stage: 'table'; place: 'course' | 'cafe'; targets: TapTarget[]; react: string; narrowNote: string };
}
/** Coordinates are in the scene's 300×194 viewBox. pin = the numbered circle (beside the place/item, never on top of it);
 *  ring = the ellipse drawn around the place/item when it is picked (cx, cy, rx, ry); item = what stands on the shelf. */
export interface DrawnSpot { option: string; pin: [number, number]; ring: [number, number, number, number];
  item?: { kind: 'bag' | 'cup'; color: 'black' | 'white' | 'red'; at: [number, number] } }
/** table (Bölmə 6, 12 Dec 2026, approved mockup): a breakfast table with tea, bread, milk, cheese, juice and eggs, all drawn
 *  in code (TableArt); spots carry no item, the option is the food or drink. */
export interface DrawnScene { scene: 'room' | 'shelf' | 'table'; spots: DrawnSpot[] }
export interface WriteTask extends BaseTask {
  type: 'write'; audio?: string; placeholder: string; rule: PacketRule;
  /** “Bir hissə qaldı!” for a written answer (V2 W1, 16 Dec 2026): the parts the goal asks for, as in SituationSpec. A
   *  message with only some of them is not a mistake: the learner writes the rest as a second message, both are graded
   *  together as one answer. */
  parts?: SituationSpec['parts'];
  /** V2 W1.qaralama: the learner's reply as drafted, with one mistake (never sounded, no emoji, teaches nothing). Sent
   *  unchanged, it is wrong with `kind` (check-screens proves the grader agrees; gradeText never takes it as right). */
  draft?: { text: string; kind: NonNullable<Variant['kind']> };
  /** “Nömrəni yığ” (Bölmə 2): the answer is typed on a phone keypad (digits only). `placeholder` is the screen label. */
  keypad?: boolean;
  /** “Hərfləri tut” (Bölmə 2): the answer is built from these letter tiles (capital letters, joined without spaces). Extra tiles are distractors. */
  letters?: string[];
  /** “Dialoqu tamamla” / “Mesaj yaz”: the task is shown as a short chat; the learner's reply is the last bubble. */
  chat?: { partner: string; from: Who; lines: ChatLine[]; /** the stranger partner's voice (reply) */ voice?: StrangerVoice;
    /** V2: the partner's face in the chat header (a figure of the app's art, assets/screens/r1); none → the neutral circle.
     *  Named per task, never for every unnamed person at once (Codex W1-2). `glasses`: the unnamed woman with glasses
     *  (owner, 19 Dec 2026: Bölmə 1's new acquaintance — the same person as R1's guest, under one label). */ face?: 'bun' | 'glasses';
    /** V2 W1 group chat (Faza 2 pilots): the header as the approved R1 group chat shows it — the group's name and “N nəfər”,
     *  no picture — and the reaction (`reply`) comes from one member with their own face and name, as in R1's rows. */
    group?: { members: number; replyBy: { from: Who; name: string; face?: 'bun' | 'glasses' | 'cafeman' } };
    /** The partner's reaction after a correct check. Dərs 1: emoji only; later lessons: taught words only (check-taught). */ reply?: string };
  /** “Mesaj yaz”: the reply is built from these word tiles instead of typed. Extra tiles are distractors. */
  tiles?: string[];
  /** A code-drawn photo the partner sent (26 Nov 2026): shown instead of describing it in the task line. */
  photo?: PhotoSpec;
  /** V2 W1.xeber: the message the learner saw in another chat (that chat's name, who wrote it, its text). It stays on
   *  screen above the chat the learner writes in; it is text, never sounded. */
  relay?: { place: string; from: string; text: string };
  /** Emoji keys beside the word tiles (Bölmə 6, 12 Dec 2026, approved mockup). One may be added to the reply; it is
   *  never graded. */
  emoji?: string[];
  /** L1 “Qeyd et” (Faza 2, CODEX_MUZAKIRE_L1_qeyd.md): the task's `audio` is said by someone in a video (their table pose
   *  with its talking face, over a place picture, in the phone); the learner writes what they hear as its subtitle. */
  caption?: { place: 'course' | 'cafe' | 'office'; art: GiveArt; voice: GivePerson['voice']; title: string };
}
/** `from`: who sent it (name slots allowed). `shows`: what the picture shows — for the image to be added later. */
export interface PhotoSpec { from: string; who?: Who; shows: string;
  /** V2 W1.sekil: the picture itself — a key of PHOTO_ART (src/data/screens/photoArt.ts, existing HD art only). */ art?: string }
export interface TwoField { id: string; label: string; placeholder: string; rule: PacketRule; purpose: string; empty: string }
/** `form` = “Formanı doldur” (Bölmə 2): the fields are shown as a printed registration form with this heading. */
export interface TwoTask extends BaseTask { type: 'two'; fields: TwoField[]; form?: { title: string; subtitle?: string };
  /** “İki mesajı özün yaz” as a chat timeline (25 Nov 2026): one time pill per field, the partner's opening lines, and
   *  optional reactions per field shown after a correct check (Dərs 1: emoji; later: taught words). */
  thread?: { partner: string; from: Who; lines: ChatLine[]; pills: string[]; replies?: string[]; voice?: StrangerVoice;
    /** V2 W1.iki: the partner's face (as WriteTask chat.face); none → the neutral circle or the character's portrait. */ face?: 'bun' | 'glasses' } }
export interface VoiceTask extends BaseTask {
  type: 'voice';
  /** What the counterpart says before the learner answers. Absent = the learner speaks first. */
  audio?: string;
  /** Shown model answer; makes a correct answer “Köməklə”. */
  sample?: string;
  rule: PacketRule;
  /** The counterpart's reply after a correct answer. Not listening evidence. */
  reply?: string;
  /** Who says `reply` when the learner speaks first (no `audio`) and the task has no `speaker`. Voice only: unlike
   *  `speaker`, it does not show the instruction as that character's bubble (15 Dec 2026). */
  replyBy?: 'G' | 'B' | 'F';
  /** The voice of a partner without a character (no `speaker` / `replyBy`): a pictured stranger's own voice, set from the
   *  picture (screens/speakScene strangerVoice), so the man/woman word guess never decides it (AGENTS 22, 18 Dec 2026). */
  voice?: StrangerVoice;
  /** “Dinlə və təkrarla”: the phrase is shown; `audio` is the model to imitate. Pronunciation practice, not listening evidence. */
  repeat?: { stress?: string; note?: string; reading?: string };
  /** “Situasiya cavabı” (pilot u6d4_c08 only, 17 Dec 2026, mockup docs/previews/ekranlar/claude-situasiya-maket-v3): the
   *  learner chooses what to say (yes or no) and gives a reason. The task text gives only the situation and the goal. */
  situation?: SituationSpec;
  /** V2 speaking screens: how the partner is met — face to face (the talking face at the table), a phone call (call
   *  panel) or a video call (live face and a small “Sən” window, no real camera). Unset = face. ChoiceTask keeps its own
   *  `callKind` (listening calls). */
  channel?: 'face' | 'phone' | 'video';
  /** V2 S3 “Mini dialoq” (owner's S1→S3→S2 task, 17 Dec 2026; plan docs/ekran-v2/vizual/v3/S3_plan.md): a short talk of
   *  partner lines and the learner's turns, ONE result for the whole talk (T10). `audio` is the first partner line. */
  dialogue?: DialogueSpecData;
  /** V2 S2 “Soruş və hazırla” (pilot u6d2_c07; mechanics §3.2, S2_plan): ask, hear the hidden answer, act on it. */
  act?: AskActData;
  /** V2 S1.novbe “Növbə sənindir” (Faza 1, d4_c08): two people sit at a table in `place` and talk first — people[0] asks
   *  (it is the task's `speaker`, who then turns to the learner and says `reply`), people[1] answers. Each line in the
   *  voice the data names (AGENTS 22); the heard lines never are the learner's answer (AGENTS 21, check-screens). */
  overheard?: { place: 'course' | 'cafe'; people: [GivePerson, GivePerson] };
  /** V2 S1.sekil “Şəkildən de” (Faza 2 C): a picture only the learner has (the partner cannot see it), with the marks
   *  written into its boxes — the learner says what is on it. `art` names a picture of SHOWN_ART (the shared library). */
  shown?: { art: 'codeCard'; marks: string[] };
}
/** S2: the named partner's answer is a fixed canon fact (never seeded); the tray holds the drink and one thing to add. */
export interface AskActData {
  /** The answer (its words hidden until the act is done), the thanks after the right act and the repair (“Sorry?”) to a
   *  question that does not work — all in the partner's voice (`replyBy`). An empty `thanks` (S2.sec / S2.qeyd) = no line:
   *  the partner only smiles (d3_c10: “Thanks” is not taught yet; owner, 19 Dec 2026). */
  answer: string; thanks: string; repair: string;
  /** The drink in the cup, what can be added, and whether the partner wants it added (the answer decides). S2.hazirla only. */
  tray?: { drink: 'coffee' | 'tea'; add: 'milk' | 'sugar'; right: 'plain' | 'added' };
  /** The task's second line after the question (Azerbaijani; never the answer): listening, preparing, done. */
  steps: { listen: string; prepare: string; done: string };
  /** Faza 2 S2.sec / S2.qeyd: the partner without a character of their own — their table picture (one face, one person)
   *  and how the screen names them before the answer (never the answer itself: “Yeni tanış”, not her name). */
  partner?: { art: 'bun' | 'cafeman' | 'glasses' | 'curly'; label: string };
  /** Faza 2: the place picture behind the partner. */
  place?: 'party' | 'cafe' | 'course' | 'office';
  /** Faza 2: what the partner says first, before the question (“Hi!”, “It's Tbilisi.”) — never the answer. */
  opener?: string;
  /** S2.sec: the cards (the options, all alike until the answer is heard) and the one the answer names. */
  pick?: { options: string[]; right: string };
  /** S2.qeyd: the line the learner fills in (its label) and the letters it must get (letters only, any case). */
  note?: { label: string; answer: string };
}
/** One learner turn of an S3 talk: graded like a voice answer of its own (rule, variants, Kömək examples); `parts` →
 *  “Bir hissə qaldı” inside the turn; `tags` (regex, flags iu) name what the answer did, for the partner's next line. */
export interface DialogueTurnData { id: string; rule: PacketRule; variants: Variant[]; samples: string[]; parts?: SituationSpec['parts'];
  tags?: Record<string, string>; /** What the partner says before a practice repeat of this turn (“Sorry?”). */ repair?: string;
  /** The role card's reason line lights up on this turn (it is what the turn answers to). */ reasonLit?: boolean;
  /** Kömək's first step for this turn (never the answer). */ hint: string;
  /** S3.temir: left out when the last answer had this tag (the learner already answered it). */ skipOn?: string }
export interface DialogueSpecData {
  /** The role card: who the partner is, the learner's mood and reason (Azerbaijani; no English answer in it). */
  role: { name: string; mood: string; reason: string };
  steps: ({ kind: 'partner'; text: string; /** by the tag of the learner's last answer */ branches?: Record<string, string>;
    /** said only when a branch matches (else the step is left out) */ onlyBranch?: boolean;
    /** S3.temir: played at this speech rate (0.85 normal): the fast first line, the slow repeat */ rate?: number } | ({ kind: 'learner' } & DialogueTurnData))[];
}
export interface SituationSpec {
  /** Who speaks, shown under the partner's line (no character), e.g. “Kafe işçisi”. */
  who: string;
  /** Kömək's last step: right examples, one per choice (each one needs a recording: build-audio-manifest). */
  samples: string[];
  /** The partner's reaction after a right (or partial) answer: the first `when` (regex, flags iu) that matches the answer.
   *  None matches → `reply`. Never after an incomplete, wrong or unrecognised answer. */
  replies?: { when: string; text: string }[];
  /** The parts the goal asks for (answer to the offer, the reason). An answer with only some of them is “Bir hissə qaldı!”:
   *  `done` for a part that is there (pattern, flags iu), `todo` for the one that is missing. */
  /** Left out when the answer is one phrase (a greeting, a goodbye — Faza 3, Bölmə 1): there is nothing to hold back. */
  parts?: { pattern: string; done: string; todo: string;
    /** Written (W1): the part's words without its grammar (“fine”). It matches but `pattern` does not → the part was
     *  written wrongly (“I fine”): a mistake, never “Bir hissə qaldı”. */ tried?: string }[];
}
/** “Kim nə dedi?”: put the meaning next to each sentence. */
export interface MatchTask extends BaseTask {
  type: 'match';
  /** meaning — “Kim nə dedi?” (sentence → Azerbaijani meaning, default);
   *  reply — “Cavab cütü” (sentence → its English reply);
   *  order — “Söhbəti sırala” (rows are the turns in the right order: en = turn number, az = the line). */
  mode?: 'meaning' | 'reply' | 'order';
  /** avatar (25 Nov 2026): the character's picture for this sentence, e.g. require('../../../assets/characters/nene.png').
   *  Optional — until the picture exists, the speaker's circle (from) or a neutral placeholder is shown. */
  rows: { en: string; az: string; /** 'me' (3 Dec 2026): the learner's own turn in “Söhbəti sırala” — shown as “Sən” on the right, no avatar. */ from?: Who | 'me'; /** the stranger's voice (from 'other') */ voice?: StrangerVoice; avatar?: number | { uri: string };
    /** Word mode of “Söhbəti sırala” (set by utils/orderGaps): the whole line with “___” where `az` (the missing word) goes. */ line?: string }[];
  /** Word mode of an order task (“Söhbəti tamamla”, 25 Nov 2026) — set at run time, never in lesson data. */
  gaps?: boolean;
  /** Extra meanings that fit no sentence. */
  extra: string[];
  /** “Canlı söhbət” (`mode: 'reply'`, 9 Dec 2026): partner's short reaction on a wrong turn (default “Sorry?”, shown only once taught). */
  wrongReact?: string;
}
/** “Söz sürüklə” (21 Nov 2026): word chips are dragged (or tapped, then a slot tapped) into the slot under each person.
 *  `answers` = person id → chip. Extra chips are distractors. Variants: `{ option: wrong chip }`, `field` = person id (optional). */
export interface DragTask extends BaseTask {
  type: 'drag'; audio?: string; people: { id: string; label?: string }[]; chips: string[]; answers: Record<string, string>;
  /** “Səhnəyə qoy” (9 Dec 2026, approved mockup): the items (people = item ids from SCENE_ITEMS, label = the English word)
   *  are put on a code-drawn room; the chips are the room's places (English, keys of ROOM_PLACES in src/data/scenePlaces.ts).
   *  answers = item id → place. A place holds one item; places without an item stay empty. No Kömək on this screen,
   *  so `hint` is never shown there (kept: every task has one, check-unit5/check-new-screens). */
  scene?: 'room';
  /** “Səhnəyə qoy”: the whole sentence per item (item id → sentence), heard again after a correct answer. */
  say?: Record<string, string>;
  /** “Qutuya qoy” (Bölmə 6, 12 Dec 2026, approved mockup): the people are the ITEMS (food chips, label = Azerbaijani name)
   *  and the chips are boxes (chip → its mark, e.g. Sevir → 👍). A box holds any number of items. answers = item → box. */
  boxes?: Record<string, string>;
  /** R1 “Kimə?” (V2): the people are guests at a scene (person id → guest), the chips are notes handed to them. */
  guests?: Record<string, Guest>;
  /** R1 “Kimə?” Kömək step 2 (R1_plan frame R1_12): this guest's note is handed over and locked (guest id; the note is
   *  taken from this version's `answers`, so the review gets its own). */
  helpPlace?: string;
}
/** “Profil kartı” (21 Nov 2026): after the audio line, every row of the card is filled (chips, or digits on the keypad).
 *  Whole card correct only when every row is; variants with `field` = row id explain each row. */
export interface ProfileRow { id: string; label: string; options?: string[]; number?: boolean; answer: string }
export interface ProfileTask extends BaseTask { type: 'profile'; audio?: string; rows: ProfileRow[] }
export type DesignTask = ChoiceTask | WriteTask | TwoTask | VoiceTask | MatchTask | DragTask | ProfileTask;
export type ReviewOf<T extends DesignTask> = T extends DesignTask ? Omit<T, 'id' | 'number' | 'type'> : never;

export interface IntroCard { type: 'intro'; id: string; badge: string; subtitle: string; goals: { icon: 'wave' | 'chat' | 'bye'; text: string }[]; start: string }
export interface TeachCard {
  type: 'teach'; id: string; number: number; title: string; lead?: string; phrases: { en: string; az: string }[]; notes: string[];
  /** Short form taught on this card (I am → I'm): shown as the Qısa forma row with sound. */
  shortForm?: { full: string; short: string };
  /** “Quruluşu”: the pattern(s); [ad] marks the slot for a name. */
  structure?: string[];
  example?: { en: string; az: string };
  scenes?: string[];
}
/** “Müəllim izahı” (approved mockup, 20 Nov 2026): the mascot explains a rule in up to three numbered parts and a
 *  “Diqqət et” note. Comes right after the word card when a topic needs more than the short card. */
export interface ExplainCard {
  type: 'explain'; id: string; number: number;
  /** Mascot bubble; the `focus` phrase inside it is coloured. */
  lead: string; focus?: string;
  /** Big title of the explanation (24 Nov 2026 design). Without it the first section's title is used. */
  heading?: string;
  sections: {
    title: string;
    /** One or two short sentences in Azerbaijani (no grammar terms). */
    text?: string;
    /** Two side-by-side chips, e.g. He's · kişi / She's · qadın. */
    pairs?: { en: string; az: string; /** Small label on the card, e.g. Rəsmi / Gündəlik. */ tag?: string }[];
    /** A line from one end to the other with the forms placed on it (e.g. Səmimi … Rəsmi). `at` is 0…1. */
    scale?: { left: string; right: string; marks: { en: string; at: number }[] };
    /** Long → short form with the dropped letter crossed out, with sound. */
    short?: { full: string; drop: string; short: string; note: string };
    /** Pattern chips and spoken examples. */
    build?: { parts: string[]; examples: { en: string; az: string }[] };
  }[];
  attention?: string;
}
/** “Yeni söz”: one new word or phrase, shown right before the task that first uses it. */
export interface WordCard {
  type: 'word'; id: string; number: number;
  word: string; pronunciation: string; az: string; example: string; exampleAz: string;
  /** One short note (only the first is shown). */
  notes?: string[]; scenes?: string[];
  /** Short form shown with sound under the word, the first time it appears (e.g. What is → What's). */
  shortForm?: { full: string; short: string };
  /** Reading in Azerbaijani letters (American pronunciation, no phonetic marks); **th** marks a sound Azerbaijani has no letter for. */
  reading?: string;
  /** “Quruluşu”: the pattern(s); [ad] marks the slot for a name. */
  structure?: string[];
}
export interface ResultGoal { group: string; text: string; tasks: string[] }

export interface DesignLesson {
  id: string; order: number; title: string; section: string;
  /** Section (Bölmə) number; absent = Bölmə 1. */
  unit?: number;
  /** Lesson number on the section map (1–8) when it differs from `order`. */
  number?: number;
  /** A map lesson split in two: this lesson is part 1 or 2 (docs/BOLME_2_XERITESI.md §0). */
  part?: number;
  /** Daily review session (src/data/reviewSession.ts): task or field id → review item key. Never set on course lessons. */
  reviewOf?: Record<string, string>;
  /** Bacarıq yoxlaması (2 Dec 2026): the map lesson it checks and the questions (src/data/skillCheckSession.ts). */
  skillCheck?: { mapKey: string; items: import('../utils/skills').CheckItem[]; partIds: string[] };
  /** Section exam: no Kömək or hints, no retry round, pass mark 70 % (docs/BOLME_2_XERITESI.md §0). */
  exam?: boolean;
  cards: (IntroCard | TeachCard | WordCard | ExplainCard | TaskWithReview)[];
  /** Practice taken out of the lesson to keep it 10–12 screens (26 Nov 2026, user). Never shown in the lesson; when the
   *  lesson is finished these tasks enter the daily review (due tomorrow), like the lesson's own tasks. */
  pool?: TaskWithReview[];
  result: {
    done: string[]; incomplete: string; goals: ResultGoal[]; closing: string; button: string;
    technical: string; unverified: string;
  };
  /** Shared notices. */
  notices: { soundFailed: string; unknown: string; voiceUnknown: string; micFailed: string; review: string };
  /** Words of the lesson (→ “Lüğətim” when their teachCard is shown). teachCard is a Yeni söz / Öyrən card, or — Bölmə 5+,
   *  8 Dec 2026 — a TASK: then the word is highlighted inside that task where it first appears (purple, lavender, underline,
   *  “YENİ”; tap → meaning + sound, not “Köməklə”). Such a word needs `reading` (Azerbaijani letters, e.g. “beq”) and an
   *  `example` from that task (shown as “BU CÜMLƏDƏ”). Rules: src/data/freshWords.ts, scripts/lib/fresh-words.cjs. */
  vocabulary: { word: string; translation: string; example: string; exampleAz: string; usageNote: string; pronunciation: string; teachCard: string; reading?: string }[];
}
/** A task with its retry version (new situation, same skill and answer method). */
export type TaskWithReview = { [K in DesignTask['type']]: Extract<DesignTask, { type: K }> & { review?: ReviewOf<Extract<DesignTask, { type: K }>> } }[DesignTask['type']];
