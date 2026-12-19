import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import Animated, { Keyframe, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { dropTake } from '../../utils/screens/ownTake';
import { LEARN_LANG } from '../../config/learnLang';
import { SPEAK_PLACE, SPEAK_STRANGER } from '../../data/screens/speakScene';
import { isSecondVersion } from '../../utils/screens/cardVersion';
import { TABLE_PLACE } from '../../data/screens/tableArt';

// New step (25 Nov 2026): a short fade + 8px slide-up. Reanimated skips layout animations under Reduce Motion.
const DimIn = new Keyframe({ 0: { opacity: 0 }, 100: { opacity: 1 } }).duration(220);
import { Stack, useFocusEffect, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { setAudioModeAsync } from 'expo-audio';
import { audioFor, playAudioFile, stopAudioFile } from '../../utils/lessonAudio';
import { prefetchUnitAudio } from '../../utils/remoteAudio';
import { prefetchUnitImages } from '../../utils/remoteImages';
import { genderContext, partnerOf, roleForText, roleOfWho } from '../../utils/voiceRole';
import { resolveNames } from '../../config/characters';
import type { VoiceRole } from '../../config/voices';
import { useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Alert, BackHandler, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Text } from '../AppText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ChoiceTask, DesignLesson as Lesson, DesignTask, GivePerson, IntroCard, StrangerVoice, TwoTask, Who } from '../../data/designLessonTypes';
import { SCENE_GROW, SCENE_SCREENS, isS1, isW1Screen } from '../../data/designLessonTypes';
import { useUserStore } from '../../store/userStore';
import { carryKey, useCarryStore } from '../../store/carryStore';
import { mixedKey, pickMixed } from '../../utils/mixedPractice';
import { designLessons, getDesignLesson } from '../../data/designLessons';
import StonesReview from './StonesReview';
import { isPass } from '../../utils/examResults';
import { ART_GROW_MAX, ART_MID, ART_MIN, ArtFit, ArtReport, PIC_READABLE } from './fit';
import { useReviewStore } from '../../store/reviewStore';
import { useVocabularyStore } from '../../store/vocabularyStore';
import {
  gradeChoice, gradeDrag, gradeMatch, gradeProfile, gradeSheet, gradeText, sheetPicks, SHEET_SEP, gradeTwo, isTask, joinTiles, lessonFlow, pickStones, smartOrder, taughtWords, type StonesCard, lessonTaskIds, lessonTeachesBe, helpSteps, firstWordOf, sampleNote, fewerOptions, isMissingPart, joinSituation, goalParts, situationModel, situationParts, situationReply, HELP_LEVEL, type HelpLevel, type HelpStep, resolveLesson, reviewTask, statusLabels, taskStatus,
  type FlowCard, type Graded, type TaskRecord, type TwoGraded,
} from '../../utils/designLesson';
import type { TaskEvidence } from '../../utils/lessonEvidence';
import type { SpokenAnswer, UnverifiedRecording } from '../../utils/speechTurn';
import HoldToTalk from './HoldToTalk';
import { Mascot } from './Mascot';
import { SignalBars, SkillRing } from './SkillVisuals';
import { mapKeyOf, useSkillStore, lessonFaded, type SkillAnswer } from '../../store/skillStore';
import { CHECK_PASS, SIGNAL_LABEL, SKILL_LABEL, SKILLS, scoreSkillCheck, signalOf, skillFill, skillOf, type CheckResult } from '../../utils/skills';
import LessonIcon from '../home/LessonIcon';
import { ICONS } from '../home/ApprovedHome';
import { lessonSignal, mapLessonPercent } from '../../utils/lessonSignal';
import { CAN_DO, CAN_DO_SHORT } from '../../data/canDo';
import { partsOf } from '../../data/skillCheckSession';
import { gapVersion } from '../../utils/orderGaps';
import { ChatTimeline } from './ChatTimeline';
import { LiveChat, type LiveChatTurnDone } from './LiveChat';
import { freshGlossOf, freshKey, freshWordsOf, type FreshWord } from '../../data/freshWords';
import { Avatar, ChatThread, DrawnScene, TapText, WordMarks, freshBare, SoundButton, SoundIcon, CountryMap, FormSheet, GapSentence, ImageSlot, LetterBoard, MatchBoard, PhoneKeypad, PhraseCard, PickedChips, PictureBand, PIC_H, PIC_W, SayBubble, SceneSpots, SituationTalk, WaitBubble, TeacherView, TileTray, EmojiKeys, WordView, LearnView, PlayButton } from './TaskScreens';
import Icon, { type IconName } from './Icons';
import { DragBoard, MenuBoard, OrderSheet, ProfileCard, ScenePlaceBoard, SortBoard } from './NewTaskScreens';
import { TableFace, TableTwo, TalkingFace } from './TalkingFace';
import { TALKING_PILOT } from '../../config/talkingPilot';
import { ChatPickBoard, NotesBoard } from './screens/R1Boards';
import { PostReplyBoard } from './screens/R1Post';
import { LastPickBoard } from './screens/R1Son';
import { GiveBoard } from './screens/L1Boards';
import { PrepareBoard } from './screens/L1Prepare';
import { TapBoard } from './screens/L1Tap';
import { CaptionBoard } from './screens/L1Qeyd';
import { SpotBoard } from './screens/L1Spots';
import { PREP_SERVER } from '../../data/screens/prepArt';
import { answerLine, fixSpelling, offersPractice, PRACTICE_NOTE, revealed, usePractice } from './screens/practice';
import { S3Dock, S3Result, S3Stage, useS3Talk } from './screens/S3Talk';
import { S3_SCREENS } from '../../utils/screens/dialogueTurn';
import { S1Shown } from './screens/S1Shown';
import { S2DoLine, S2Footer, S2Stage, s2Sheet, useS2Act } from './screens/S2Act';
import { S2NoteField } from './screens/S2Ask';
import { storeArgs } from '../../utils/screens/askAct';

/** L1 “Yoxlanmadı” line: the given item in the accusative (a new item type must add its word here — the type checker asks). */
const GIVE_ITEM_ACC: Record<NonNullable<ChoiceTask['give']>['item'], string> = { tea: 'Çayı', water: 'Suyu' };
import { ROOM_PLACES } from '../../data/scenePlaces';
import { PHOTO_GROW, PhotoCard } from './PhotoCard';
import { RelayCard } from './screens/W1Relay';
import { ordinal } from '../../utils/ordinal';
import { CALL_KIND_LABEL, callSpeaker, listenChannel, liveChatWrongReact, speakerLabel, taskOriginOrder } from '../../utils/liveChat';
import { isEnglish, ExplainSheet, MenuPopover, ReportSheet, ResultPanel } from './LessonSheets';
import { AudioPanel, CallPanel, Capsule, SideButton, GlossBody, NewWordMark, DenseFit, SnugFit, TalkFit, accentTitle, Card, Chip, ChoiceOption, Field, Header, KindChip, LessonCaption, MainButton, Sheet, SheetOption, SituationCard, ds, nameSlot } from './parts';
import { d, shadow, font, layout } from './theme';
import { sceneImage } from '../../config/sceneImages';
import { glossOf } from '../../data/unit1/glossary';
import { characterAz } from '../../config/characters';
import { meaningOf, taughtIn } from '../../utils/lessonLookup';
import { getRule, ruleOfTask } from '../../data/rules';
import { useRulesStore } from '../../store/rulesStore';
import { useMistakeStore } from '../../store/mistakeStore';
import { useWordMemoryStore } from '../../store/wordMemoryStore';
import { usePlanStore } from '../../store/planStore';
import { goalFits, MAX_SECONDS } from '../../utils/personalPlan';
import { ONBOARDING_KEY, storedGoal, type GoalId } from '../../utils/onboarding';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { extraPractice } from '../../utils/smartReview';
import { reviewInfo } from '../../data/reviewSession';
import ExtraOffer, { type ExtraPick } from './ExtraOffer';
import { TASK_WORDS } from '../../data/taskWords';
import { wordsOfMistake } from '../../utils/wordMemory';
import { kindRecord, type ErrorKind } from '../../utils/errorKinds';
import { normalizePacketAnswer } from '../../utils/packetAnswer';


// iOS refuses to present a sheet while the previous one is still animating closed.
const SHEET_GAP = 650;

type Result = { kind: 'single'; graded: Graded; /** V2 immediate practice: graded, never stored (screens/practice.ts). */ practice?: true;
  /** “Bir hissə qaldı” (W1): a message with only some parts — held, not graded, nothing stored. */ missing?: true } | { kind: 'two'; graded: TwoGraded } | { kind: 'unverified'; message: string; recording?: boolean; two?: TwoGraded };

/** Pill label → real change of the speech rate (wider than the label so the difference is heard). */
const SPEED_FACTOR: Record<number, number> = { 1: 1, .75: .7, .5: .47, 1.25: 1.24 };
/** Vertical padding of the scroll content (s.content: 6 top + 16 bottom; snug s.contentSnug: 2 + 4). */
const CONTENT_PAD = 22;
const CONTENT_PAD_SNUG = 6;
/** L1 “Hamısı”: the pause between two people (owner, 17 Dec 2026: 300–500 ms; the middle). */
const GIVE_ALL_GAP = 400;
/** S1.novbe: the pause between the two people's lines (ms), a little shorter than L1's (one talk, not three answers). */
const TALK_GAP = 350;
/** One safety room at the bottom: a card fits only if this much space is left under it. */
const FIT_SAFE = 16;
/** Snug screens: the card is laid out exactly, so a small room is enough (the 16 pt above was most of a scroll). */
const FIT_SAFE_SNUG = 4;
/** Room the card may take: the scroll area minus its padding and the safety room (snug: the tighter ones). */
const roomFor = (viewH: number, snug: boolean) => viewH - (snug ? CONTENT_PAD_SNUG + FIT_SAFE_SNUG : CONTENT_PAD + FIT_SAFE);

/** “Müəllim izahı” in parts (owner, 17 Dec 2026: when it does not fit, logical parts with 1/2, 2/2; no text lost). Cuts only between
 *  sections, from the measured places of the unsplit card (`top` = chip + heading, `bubble`, `s0…`, `att` = Diqqət, which stays with
 *  the last section, or becomes the last part itself when they do not fit together) — never by sentence, card id or language, so longer German or Russian texts are cut the same way. `natural` is the
 *  whole card as measured, `limit` the room it may take. Returns the first section of each part, or null when cutting cannot help. */
/** A Yeni söz / Öyrən card can be shown in two parts only when both have something: the meaning rows (Mənası, Qısa forma,
 *  Quruluşu) and the example (Nümunə, with its note). */
function learnSplits(card: FlowCard): boolean {
  if (card.type === 'word') return true; // Mənası always; Nümunə always
  if (card.type !== 'teach') return false;
  const first = card.phrases.length <= 2 || Boolean(card.structure?.length || card.shortForm); // dialog cards hide Mənası
  // Part 2 needs the example: a note alone may be hidden by LearnView (it only restated the short form) — never an empty part (review 17 Dec 2026).
  return first && Boolean(card.example);
}

export function splitExplain(n: number, at: Record<string, { y: number; h: number }>, natural: number, limit: number): number[] | null {
  const top = at.top, secs = Array.from({ length: n }, (_, i) => at[`s${i}`]);
  if (n < 2 || !top || secs.some(b => !b)) return null;
  const end = (i: number) => { const b = i === n - 1 && at.att ? at.att : secs[i]; return b.y + b.h; };
  const other = natural - end(n - 1); // what the card holds besides the explanation itself (paddings)
  const gap = (at.bubble ?? secs[0]).y - (top.y + top.h);
  const cost = (a: number, b: number) => other + (a === 0 ? end(b) : top.y + top.h + gap + end(b) - secs[a].y);
  const starts = [0];
  let a = 0;
  for (let b = 1; b < n; b++) if (cost(a, b) > limit) { starts.push(b); a = b; }
  // The last part still too tall with Diqqət under its section: Diqqət becomes a part of its own (start n = no section, only Diqqət).
  if (at.att && cost(a, n - 1) > limit) starts.push(n);
  return starts.length > 1 ? starts : null;
}
/** Most a short Yeni söz / Öyrən card's phrase, icons and key text may grow (never the card's width). */
const BIG_MAX = 1.25;

/** Choice tasks get their options in a new order (picture spots and maps keep theirs — they are placed; a printed order
 *  sheet keeps its printed order, so “Sənin cavabın” and the right answer read in the same order). */
function shuffleOptions<T extends FlowCard>(t: T): T {
  const c = t as unknown as { type: string; options?: string[]; spots?: unknown; map?: unknown; drawn?: unknown; sheet?: unknown; prepare?: unknown };
  // L1 “Hazırla”: the counter keeps its order too (its things stand where the scene puts them).
  if (c.type !== 'choice' || !c.options || c.options.length < 2 || c.spots || c.map || c.drawn || c.sheet || c.prepare) return t;
  const o = [...c.options];
  for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return { ...t, options: o };
}

/** One measured screen of the “Ekran yoxlaması” (30 Nov 2026): how far it is over the room, and what the fit did. */
export interface AuditRow { lessonId: string; /** The card's own id (stable when cards are added). */ id: string; lesson: string; unit: number; number: number; title: string; variant: 'main' | 'review'; over: number; scroll: boolean; /** Web audit: texts the screen cuts (“…” or hidden lines). */ cut?: string[]; snug: boolean; dense: boolean; art: number; done: boolean;
  /** Height on screen of the smallest picture that shrinks with the fit (pt); 0 = the screen has no such picture (2 Dec 2026). */
  pic: number }
/** Screen check (developer only): open every card of the lesson one after another, measure, report, move on.
 *  No sound, no progress, no stones / carried tasks; the review variant shows only the tasks that have one. */
export interface LessonAudit { variant: 'main' | 'review'; onCard: (row: AuditRow) => void; onDone: () => void }

const NO_FRESH = new Map<string, FreshWord>();

/** W1 Faza 2 pilots whose free height goes into the chat (see w1Fill). */
const W1_FILL: readonly string[] = ['W1.ilk', 'W1.iki', 'W1.sekil'];
export default function DesignLesson({ source, audit, onExit }: { source: Lesson; audit?: LessonAudit;
  /** Where leaving goes (Planım opens a session and gets it back); default: the home map. */ onExit?: () => void }) {
  const lesson = useMemo(() => resolveLesson(source), [source]);
  const auditRef = useRef(audit); auditRef.current = audit;
  // The opening “Bu dərsdə” screen is not shown in lessons (user, 20 Nov 2026); exams keep theirs (rules, 70 %).
  // A repeated lesson is not the same lesson again (28 Nov 2026, user): once it was completed, about half of the tasks
  // come in their second version (`review`: other situation, other answer), and on every attempt the answer options
  // of plain choice tasks are shuffled. The first attempt keeps the written order. Exams are never changed.
  // A swapped task's mistake comes back in its main version (see `retry`).
  const swapped = useMemo(() => {
    if (audit) return new Set<string>(audit.variant === 'review' ? lesson.cards.filter(c => isTask(c as FlowCard) && (c as { review?: unknown }).review).map(c => c.id) : []);
    const done = useUserStore.getState().completedLessons.includes(lesson.id);
    if (lesson.exam || !done) return new Set<string>();
    return new Set(lesson.cards.filter(c => isTask(c as FlowCard) && (c as { review?: unknown }).review && Math.random() < 0.5).map(c => c.id));
  }, [lesson]);
  // “Keçən dərsdə səhv etmişdin” (28 Nov 2026, user): tasks wrong twice in an earlier lesson open this one (max 2),
  // in the other version. They are practice only: not part of this lesson's score, retry or schedule (src/store/carryStore.ts).
  const carried = useMemo(() => {
    if (audit) return [] as { key: string; task: FlowCard }[];
    if (lesson.exam || lesson.reviewOf || lesson.skillCheck) return [] as { key: string; task: FlowCard }[];
    return useCarryStore.getState().pick(lesson.id).flatMap(item => {
      const src0 = getDesignLesson(item.lessonId); if (!src0) return [];
      const src = resolveLesson(src0);
      const t = item.version === 'review' ? reviewTask(src, item.taskId) : lessonFlow(src).find(c => c.id === item.taskId);
      if (!t || !isTask(t) || t.type === 'voice') return [];
      return [{ key: carryKey(item.lessonId, item.taskId), task: shuffleOptions(t as FlowCard) }];
    });
  }, [lesson]);
  // “Əvvəlki bölmədən” (2 Dec 2026, user — interleaving): 1–2 tasks from earlier sections at the end of the lesson, from
  // lessons already finished; practice only, like the carried tasks (src/utils/mixedPractice.ts).
  const mixed = useMemo(() => {
    if (audit || lesson.skillCheck) return [] as { key: string; task: FlowCard }[];
    const completed = useUserStore.getState().completedLessons;
    return pickMixed(lesson, designLessons, { completed, skip: new Set(carried.map(c => c.key)) }).flatMap(p => {
      const src0 = getDesignLesson(p.lessonId); if (!src0) return [];
      const src = resolveLesson(src0);
      const t = p.version === 'review' ? reviewTask(src, p.taskId) : lessonFlow(src).find(c => c.id === p.taskId);
      if (!t || !isTask(t) || t.type === 'voice') return [];
      return [{ key: mixedKey(p.lessonId, p.taskId), task: shuffleOptions(t as FlowCard) }];
    });
  }, [lesson, carried]);
  const carriedOf = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of [...carried, ...mixed]) { m.set(c.task.id, c.key); if (c.task.type === 'two') for (const f of c.task.fields) m.set(f.id, c.key); }
    return m;
  }, [carried, mixed]);
  const carriedVerdict = useRef<Record<string, boolean>>({});
  // “Sürətli təkrar” (29 Nov 2026, user): OLD words from the lessons before this one, on stepping stones, chosen by smart
  // review (due words first, then never-reviewed, then due soon). At the start of some lessons and in the middle of
  // others (fixed per lesson); a second screen near the end when 9+ words are due. Not in exams, review sessions or
  // the first lessons.
  const stones = useMemo((): StonesCard[] => {
    if (audit) return [];
    if (lesson.exam || lesson.reviewOf || lesson.skillCheck) return [];
    const at = designLessons.findIndex(l => l.id === lesson.id);
    if (at <= 0) return [];
    const pool = taughtWords(designLessons.slice(0, at).filter(l => !l.exam));
    const words = useCarryStore.getState().words, now = Date.now();
    const first = smartOrder(pool, words, now);
    const one = pickStones(pool, first.ordered);
    if (one.length < 4) return [];
    const out: StonesCard[] = [{ type: 'stones', id: `stones-${lesson.id}-1`, number: 0, pairs: one, goal: 'Dərsə davam' }];
    if (first.due >= 9) {
      const two = pickStones(pool, smartOrder(pool, words, now, new Set(one.map(p => p.key))).ordered);
      if (two.length >= 4) out.push({ type: 'stones', id: `stones-${lesson.id}-2`, number: 0, pairs: two, goal: 'Dərsə davam' });
    }
    return out;
  }, [lesson]);
  const flow = useMemo(() => {
    // No intro screen in any lesson; the exam intro was removed too (user, 3 Dec 2026). Its data stays (progressInsights goals).
    const own = lessonFlow(lesson).filter(c => c.type !== 'intro').map(c => {
      if (!isTask(c)) return c;
      const t = swapped.has(c.id) ? reviewTask(lesson, c.id) ?? c : c;
      return lesson.exam || audit ? t : shuffleOptions(t);
    }).filter(c => !audit || audit.variant === 'main' || swapped.has(c.id));
    if (stones.length) {
      // A gap between two task cards (never inside a word / explanation run), at or after `from`.
      const gapFrom = (from: number) => { let i = from; while (i < own.length && !(isTask(own[i - 1]) && (isTask(own[i]) || own[i]?.type === 'word'))) i++; return i < own.length ? i : -1; };
      const middle = [...lesson.id].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 2 === 1;
      const firstAt = middle ? Math.max(0, gapFrom(Math.floor(own.length / 2))) : 0;
      const secondAt = stones[1] ? gapFrom(Math.max(firstAt + 3, Math.floor(own.length * .8))) : -1;
      if (secondAt > 0) own.splice(secondAt, 0, stones[1]);
      own.splice(firstAt, 0, stones[0]);
    }
    return [...carried.map(c => c.task), ...own, ...mixed.map(c => c.task)];
  }, [lesson, swapped, carried, stones, mixed]);
  const retry = (id: string): FlowCard | undefined => {
    if (!swapped.has(id)) return reviewTask(lesson, id);
    const main = lessonFlow(lesson).find(c => c.id === id);
    return main && isTask(main) ? shuffleOptions(main) : main;
  };
  const router = useRouter(); const insets = useSafeAreaInsets(); const { height } = useWindowDimensions();

  const [attempt, setAttempt] = useState('');
  const [index, setIndex] = useState(0);
  // Audio speed: tapping the pill cycles 1x → 0.75x → 0.5x → 1.25x; kept for the whole lesson (23 Nov 2026).
  const [rate, setRate] = useState(1);
  // The chip row's widths (see the chip row): Kömək goes round when the chip and the full Kömək do not fit.
  // The chip's width counts only for the task it was measured on (review 17 Dec: the last task's width could show Kömək
  // round for a frame). It relies on the card remounting per task (`key={cardKey}`), so its copy is measured again.
  const [chipFit, setChipFit] = useState({ row: 0, chip: 0, chipOf: '', help: 0 });
  // The chosen speed applies to every play button of the lesson (user, 23 Nov 2026). The real speech rates are
  // spread wider than the labels, because a small change (0.85 → 0.64) is hardly heard, above all on iPhone.
  const rateRef = useRef(1); rateRef.current = rate;
  const nextOf = (r: number) => r === 1 ? .75 : r === .75 ? .5 : r === .5 ? 1.25 : 1;
  const [streak, setStreak] = useState(0);
  const [queue, setQueue] = useState<string[]>([]);
  const [reviewing, setReviewing] = useState(false);
  const [reviewStep, setReviewStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [records, setRecords] = useState<Record<string, TaskRecord>>({});
  const [keepFields, setKeepFields] = useState<Record<string, { fields: TwoGraded['fields']; values: Record<string, string> }>>({});

  // Current answer state.
  const [choice, setChoice] = useState(''); const [text, setText] = useState('');
  const [two, setTwo] = useState<Record<string, string>>({});
  // Chat screens (25 Nov 2026): ↑ “sends” a message before Yoxla. twoSent = sent messages of a two-message chat, twoEdit = the one being typed.
  const [twoSent, setTwoSent] = useState<Record<string, boolean>>({}); const [twoEdit, setTwoEdit] = useState(0); const [chatPosted, setChatPosted] = useState(false);
  const [picked, setPicked] = useState<number[]>([]);
  // Emoji added to a tile reply (Bölmə 6 chat): shown in the bubble, never graded.
  const [emoji, setEmoji] = useState('');
  const [pairs, setPairs] = useState<Record<string, string>>({}); const [activeRow, setActiveRow] = useState('');
  // Canlı söhbət (9 Dec 2026): turn-by-turn state for `match` mode: 'reply'.
  const [liveTurn, setLiveTurn] = useState(0);
  const [livePick, setLivePick] = useState('');
  const [liveDone, setLiveDone] = useState<LiveChatTurnDone[]>([]);
  const [liveWrong, setLiveWrong] = useState<{ pick: string; graded: Graded } | null>(null);
  const [liveHadWrong, setLiveHadWrong] = useState(false);
  const liveRecorded = useRef(false);
  const [result, setResult] = useState<Result | null>(null);
  const [notice, setNotice] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const [hintUsed, setHintUsed] = useState(false); const [sampleShown, setSampleShown] = useState(false);
  // Mərhələli kömək (15 Dec 2026): the steps opened for this task stay open when Kömək is closed and opened again.
  const [firstShown, setFirstShown] = useState(false); const [narrowed, setNarrowed] = useState(false);
  // V2 R1 “Kimə?” Kömək steps 2–3 (one note handed over, the notes' meanings) and the immediate practice after a first wrong.
  const [placeShown, setPlaceShown] = useState(false); const [meaningShown, setMeaningShown] = useState(false);
  const practice = usePractice();
  // A word whose meaning is open; looking a word up during a task counts as help.
  const [gloss, setGloss] = useState('');
  const lastGloss = useRef('');
  const [glossRate, setGlossRate] = useState(1); // meaning panel's own speed, starts at 1x
  const [peeked, setPeeked] = useState(false);
  const [voiceRetry, setVoiceRetry] = useState(false); const [voiceRetried, setVoiceRetried] = useState(false);
  // Situasiya cavabı (pilot): typed instead of spoken (“Yazaraq cavab ver”), the held parts of an incomplete answer
  // (“Bir hissə qaldı!”), the answer shown in the learner's bubble and the partner's reaction.
  const [typing, setTyping] = useState(false); const [held, setHeld] = useState<string[]>([]);
  /** W1 “Bir hissə qaldı”: the learner's first message (held) and the joined answer that was graded. */
  const [wHeld, setWHeld] = useState<string[]>([]); const [wJoined, setWJoined] = useState('');
  const [said, setSaid] = useState(''); const [reaction, setReaction] = useState('');
  const reactTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [voiceBusy, setVoiceBusy] = useState(false);
  /** “Özünü dinlə” (V2 S screens): the learner's last recording on this card (ownTake.ts), and whether they listened to
   *  it or to the example before answering in writing — then the written answer is Köməklə (owner, 17 Dec 2026). */
  const take = useRef<string | null>(null); const [hasTake, setHasTake] = useState(false); const [selfCheck, setSelfCheck] = useState(false);
  useEffect(() => () => { dropTake(take.current); take.current = null; }, []);
  /** S3: the dlg ended Köməklə (read by evidence() when its one result is stored). */
  const talkAssisted = useRef(false);
  // Audio state.
  const [playing, setPlaying] = useState(false); const [heard, setHeard] = useState(false);
  const [soundError, setSoundError] = useState(false);
  /** V2 L1 “Kimə?”: whose lines were heard to the end, who speaks now, and the last line played (“Yenidən dinlə”). */
  const [giveHeard, setGiveHeard] = useState<string[]>([]); const [giveOn, setGiveOn] = useState('');
  // L1: the sound playing now is the target's “Thanks!” (it shows in their bubble only while it plays; owner, 17 Dec 2026).
  const [giveReact, setGiveReact] = useState(false);
  const giveLast = useRef<GivePerson | null>(null);
  const [textShown, setTextShown] = useState(false); const [textVisible, setTextVisible] = useState(false);
  const [technical, setTechnical] = useState(false);
  // Sheets.
  const [helpOpen, setHelpOpen] = useState(false); const [hintOpen, setHintOpen] = useState(false);
  const [explainOpen, setExplainOpen] = useState(false); const [ruleOpen, setRuleOpen] = useState<string | null>(null); const [reportOpen, setReportOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); const [word, setWord] = useState<string | null>(null);
  const [finish, setFinish] = useState<{ completed: boolean } | null>(null);
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);
  // Bilik siqnalı when the lesson opened — the lesson end shows how it changed (2 Dec 2026).
  const [signalAtStart] = useState(() => {
    if (lesson.exam || lesson.reviewOf || lesson.skillCheck) return 0;
    const u = useUserStore.getState(); const k = mapKeyOf(lesson);
    return lessonSignal(k, u.completedLessons, u.lessonPartial ?? {}, useSkillStore.getState().lessons[k]);
  });
  // Fixed lesson screens, the same on iPhone and Android (user, 23 Nov 2026): the card never scrolls. When it is
  // taller than the space between header and footer, the pictures shrink first (ArtFit), then compact rows/gaps;
  // only if it still does not fit, the page scrolls (no transform scale — 29 Nov 2026, user). The open keyboard scrolls too.
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [contentHeight, setContentHeight] = useState(0); const [keyboardOpen, setKeyboardOpen] = useState(false);
  // Keyboard open (25 Nov 2026): nothing shrinks (full size, easy to read); the page scrolls so the answer field sits
  // right above the main button and stays there while the message grows.
  const scrollRef = useRef<ScrollView>(null);
  useEffect(() => {
    const show = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => setKeyboardOpen(true));
    const hide = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide', () => setKeyboardOpen(false));
    return () => { show.remove(); hide.remove(); };
  }, []);
  // Bölmə 5+ recordings are not inside the app (AGENTS rule 16): opening a lesson downloads its unit's files in the
  // background; until a file is on the phone its line is read by expo-speech.
  useEffect(() => { void prefetchUnitAudio(lesson.unit); void prefetchUnitImages(lesson.unit); }, [lesson.unit]);

  const sequence = useRef(0); const locked = useRef(false); const tokens = useRef(0);
  /** A chat message sent with ↑: checked 650 ms later (the partner “types”). One send at a time; the timer dies with the card. */
  const sendTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined); const [sending, setSending] = useState(false);
  const stopSend = () => { if (sendTimer.current) clearTimeout(sendTimer.current); sendTimer.current = undefined; setSending(false); };
  useEffect(() => () => { if (sendTimer.current) clearTimeout(sendTimer.current); }, []);
  // Daily review: verdicts go to the review schedule, not to lesson progress (no attempt, XP, hearts or retry round).
  const reviewMode = Boolean(lesson.reviewOf);
  // The first two map lessons of Bölmə 1 show the spoken sample openly (by map number, so parts do not shift it).
  const early = !lesson.skillCheck && (lesson.unit ?? 1) === 1 && (lesson.number ?? lesson.order) <= 2;
  const verdicts = useRef<Record<string, boolean>>({});
  // Fərdi plan (docs/AGILLI_OYRENIM.md §4.2): how long an answered task stays — from shown to the next card (feedback,
  // explanation and reply audio included), so the plan's minutes are real minutes.
  const shownAt = useRef({ id: '', at: 0, counted: false, reviewed: false });
  const recordsRef = useRef<Record<string, TaskRecord>>({}); // for the schedule entry written when the lesson finishes
  const reviewIds = reviewing ? queue : [];
  const current: FlowCard | undefined = showResult ? undefined : reviewing ? retry(reviewIds[reviewStep]) : flow[index];
  // “Söhbəti sırala” alternates with its word version “Söhbəti tamamla” across the course (user, 25 Nov 2026).
  const gapIds = useMemo(() => new Set(flow.filter(c => c.type === 'match' && c.mode === 'order').map(c => c.id)
    .filter((_, k) => (lesson.order + k) % 2 === 1)), [flow, lesson.order]);
  const task = useMemo(() => {
    const t0 = isTask(current) ? current : undefined;
    return t0 && t0.type === 'match' && t0.mode === 'order' && gapIds.has(t0.id) ? gapVersion(t0) ?? t0 : t0;
  }, [current, gapIds]);
  // Yeni söz vurğusu (Bölmə 5+, 8 Dec 2026): the words this task teaches by highlighting — only on its first showing in
  // the lesson (not in a retry, nor when it comes back as “Keçən dərsdə səhv etmişdin”).
  const freshHere = useMemo(() => task && !reviewing && !carriedOf.has(task.id) ? freshWordsOf(lesson, task.id) : NO_FRESH, [task, reviewing, carriedOf, lesson]);
  const wordMarks = useMemo(() => ({ fresh: freshHere, extra: freshGlossOf }), [freshHere]);
  // A speaker label at the start (“{F}: …”, “Dostun: …”) is never read aloud or shown (user, 25 Nov 2026).
  const rawAudio = task && (task.type === 'choice' || task.type === 'write' || task.type === 'voice' || task.type === 'drag' || task.type === 'profile') ? task.audio : undefined;
  const audio = rawAudio?.replace(/^(?:\{[A-Za-z:]+\}|[^\s:]*[əğıöüşçƏĞİÖÜŞÇ][^\s:]*):\s+/, '');
  /** V2 W1 “Səsli mesaja yaz”: the voice message sits in the chat, the answer is sent with ↑ (no Yoxla). */
  const w1 = task?.type === 'write' && isW1Screen(task.screen);
  /** V2 L1 “Kimə?”: three people's lines instead of one recording (each heard from its own bubble). */
  const give = task?.type === 'choice' ? task.give : undefined;
  /** V2 L1 “Hazırla” (Faza 1): a hidden dialog instead of one recording — its lines run like L1's people (“Hamısı”),
   *  labelled by their place in the dialog, each in its speaker's voice (AGENTS 22: the data names it). */
  const prep = task?.type === 'choice' ? task.prepare : undefined;
  const prepLines = useMemo<GivePerson[] | undefined>(() => task?.type === 'choice' && task.prepare
    ? (task.dialog ?? []).map((l, i) => ({ label: `#${i}`, art: PREP_SERVER, voice: (l.voice ?? roleOfWho(l.from, genderContext(task))) as GivePerson['voice'], line: l.text })) : undefined, [task]);
  /** V2 L1 “Tap” (Faza 2): the targets' lines run like L1's people (“Hamısı”), each in the voice the data names. */
  const tap = task?.type === 'choice' ? task.tap : undefined;
  const tapLines = useMemo<GivePerson[] | undefined>(() => tap ? tap.targets.map(m => ({ label: m.label, art: PREP_SERVER, voice: m.voice, line: m.line })) : undefined, [tap]);
  /** What “Hamısı” runs through: L1 “Kimə?”'s people, or L1 “Hazırla”'s dialog lines. */
  const runList = give?.people ?? prepLines ?? tapLines;
  /** The recording must be heard (or its text shown) before the answer can be given. */
  const hearFirst = Boolean((audio || give || prep || tap) && task?.type !== 'voice');
  /** The task is graded as LISTENING. W1.sesli is not: the voice message is only what the learner answers, the graded
   *  skill is writing (skills.ts skillOf) — so the chip says Yazı, the text help keeps the writing verdict, partial
   *  works and nothing counts as listening evidence (Codex W1 round 2, 16 Dec 2026). */
  const listeningTask = hearFirst && !w1;
  /** Heard to the end. L1: every person still on the board (a person Kömək turned off need not be heard). */
  //  L1 counts only the people's lines: the shared `heard` flag is never a way past it (Codex L1-Q1).
  const heardAll = give && task?.type === 'choice'
    ? ((narrowed && fewerOptions(task)) || give.people.map(p => p.label)).every(l => giveHeard.includes(l))
    // L1 “Tap”: as L1 “Kimə?” — every target still on heard to the end.
    : tap && task?.type === 'choice' ? ((narrowed && fewerOptions(task)) || tap.targets.map(m => m.label)).every(l => giveHeard.includes(l))
    // L1 “Hazırla”: every line of the dialog heard to the end (Kömək narrows the counter, never the dialog).
    : prepLines ? prepLines.every(l => giveHeard.includes(l.label)) : heard;
  const liveChatTask = Boolean(task && task.type === 'match' && task.mode === 'reply');
  const callTask = Boolean(task && task.type === 'choice' && audio && task.callKind);
  const liveWrongReact = useMemo(
    () => task && task.type === 'match' && task.mode === 'reply' ? liveChatWrongReact(task, taskOriginOrder(task.id, designLessons, lesson.order)) : undefined,
    [task, lesson.order],
  );
  const taskRef = useRef(task); // speak() picks the voice of the line's speaker in this task
  useEffect(() => { taskRef.current = task; }, [task]);
  const helpTight = chipFit.row > 0 && chipFit.chip > 0 && chipFit.chipOf === task?.id && chipFit.help > 0 && chipFit.chip + 8 + chipFit.help > chipFit.row;

  // Each new card starts at full size and only shrinks as far as it must (no back-and-forth).
  const cardKey = `${showResult ? 'result' : reviewing ? `r${reviewStep}` : index}`;
  /** V2 W1.qaralama: the draft is in the field when the card (or its practice try) starts; the learner fixes it there. */
  const draftText = task?.type === 'write' && task.screen === 'W1.qaralama' ? task.draft?.text : undefined;
  //  Keyed on the card and on “practice started” only (stage 1 and 2 alike): the checked answer is never overwritten.
  const draftKey = `${cardKey}|${practice.stage > 0 ? 'practice' : 'first'}`;
  useEffect(() => { if (draftText) setText(draftText); }, [draftKey, draftText]);
  // Fərdi plan timer, keyed on the card (not the task id): the same task coming back right after itself (the retry)
  // is a new showing; a re-render of one card (the retry builds a new object each time) is not.
  const timerKey = task ? `${cardKey}:${task.id}` : '';
  useEffect(() => {
    const prev = shownAt.current;
    if (timerKey === prev.id) return;
    const seconds = (Date.now() - prev.at) / 1000;
    if (prev.counted && !audit) usePlanStore.getState().timed(seconds);
    if (prev.reviewed && !audit) usePlanStore.getState().reviewed(seconds);
    shownAt.current = { id: timerKey, at: Date.now(), counted: false, reviewed: false };
  }, [timerKey]);
  // Fərdi plan: how long a whole lesson part takes, per card of the lesson (teaching cards, explanations and the
  // end-of-lesson retry included), so a new part's minutes are real minutes. Each card's time is clipped to MAX_SECONDS
  // (a learner who left the phone on the table). Only regular lesson parts (not the review, checks or exams).
  const regularPart = !reviewMode && !lesson.skillCheck && !lesson.exam && !audit;
  const lessonClock = useRef({ at: Date.now(), sum: 0, done: false });
  // A part not finished before counts as a new part for the plan (a repeated lesson does not).
  const wasDone = useRef(useUserStore.getState().completedLessons.includes(lesson.id));
  useEffect(() => {
    const c = lessonClock.current, now = Date.now();
    if (c.done) return;
    c.sum += Math.min(MAX_SECONDS, (now - c.at) / 1000); c.at = now;
    if (showResult) {
      c.done = true;
      if (regularPart && flow.length) usePlanStore.getState().lessonTimed(c.sum / flow.length);
    }
  }, [cardKey]); // eslint-disable-line react-hooks/exhaustive-deps
  // “Bir az da məşq” (docs/AGILLI_OYRENIM.md §3, mockup v4): this session's independent mistakes (kind and, for a single
  // answer, the learner's own answer — in memory only). When one kind went wrong EXTRA_MIN+ times, 1–2 pool tasks of that
  // kind are offered after a finished lesson part or daily review; they are already in the schedule (pool tasks enter it
  // when the part is finished), so “Sabaha saxla” only makes sure they come tomorrow.
  const wrongSeen = useRef<{ id: string; kind: ErrorKind; mine?: string; right?: string }[]>([]);
  const goal = useRef<GoalId | undefined>(undefined);
  useEffect(() => {
    void AsyncStorage.getItem(ONBOARDING_KEY).then(raw => { goal.current = storedGoal(raw); }, () => {});
  }, []);
  const extra = useMemo((): ExtraPick | null => {
    if (!showResult || !finish?.completed || lesson.id.startsWith('extra:') || !(reviewMode ? !audit : regularPart)) return null;
    const items = useReviewStore.getState().items;
    const inSession = new Set(Object.values(lesson.reviewOf ?? {}));
    const from = reviewMode ? new Set([...inSession].map(k => items[k]?.lessonId)) : new Set([lesson.id]);
    // Pool tasks of another goal are not offered (as in the daily review, smartReview `goal`).
    const pool = Object.values(items).filter(i => from.has(i.lessonId) && !inSession.has(i.key))
      .flatMap(i => { const info = reviewInfo(i); return info?.pool && goalFits(info.context, goal.current) ? [{ id: i.key, kinds: info.kinds }] : []; });
    const pick = extraPractice(wrongSeen.current.map(w => w.kind), pool);
    if (!pick) return null;
    const example = wrongSeen.current.find(w => w.kind === pick.kind && w.mine && w.right);
    return { ...pick, times: wrongSeen.current.filter(w => w.kind === pick.kind).length, mine: example?.mine, right: example?.right };
  }, [showResult, finish]); // eslint-disable-line react-hooks/exhaustive-deps
  // Screen fit (29 Nov 2026, user: one rule instead of three layers that fought each other). The card is laid out at
  // its NATURAL height (nothing stretches it) and measured once. Too tall → 1. pictures shrink (to ART_MID),
  // 2. compact rows / gaps (at most once per card), 3. pictures shrink further (to ART_MIN), 4. the page scrolls. No transform scale. Free space is put above
  // the work area (or the teaching card), half of it, so the content sits in the middle. A short Yeni söz / Öyrən
  // card grows only its phrase, icons and key text (BIG_MAX), never its width; if that does not fit it goes back once.
  // The stones screen fills the screen by itself (its path area takes the free height): it is not measured.
  const fullCard = current?.type === 'stones';
  const learning = current?.type === 'word' || current?.type === 'teach';
  // W1 (owner rule 25, 18 Dec 2026): the chat starts right under the task line like the other screens, not in the middle;
  // with the result panel open the free room goes above it instead, so the chat stands right on the panel (option C, below).
  const w1Screen = Boolean(current && 'screen' in current && isW1Screen(current.screen));
  // W1 Faza 2 pilots (owner via Codex, 19 Dec 2026: a big empty band under an almost empty chat): the free height goes into the
  // chat itself (ChatThread / ChatTimeline `fill`; W1.sekil's photo first, PHOTO_GROW), so the chat reaches the footer.
  const w1Fill = Boolean(current && 'screen' in current && current.screen && W1_FILL.includes(current.screen));
  const centred = learning || (isTask(current) && !w1Screen);
  // Söhbəti sırala / tamamla boards shrink in steps (TalkFit: full → medium → light → tight), 4 Dec 2026.
  const talkBoard = Boolean(task && task.type === 'match' && task.mode === 'order');
  const sceneScreen = Boolean(task && 'screen' in task && task.screen && SCENE_SCREENS.includes(task.screen))
    || Boolean(task && task.type === 'choice' && task.tap?.stage === 'table'); // L1.tap's table is L1.kime's scene (its chat is not)
  const freshFit = { art: 1, grown: false, snug: false, dense: false, talk: 0, big: 1, bigTried: false, wide: false, wideTried: false, scroll: false, pad: 0, done: false,
    /** The pictures grew once into the room above a result panel (rule 25); reset when the panel goes. */ resGrown: false,
    /** “Müəllim izahı” in parts (owner, 17 Dec 2026): the first section of each part; null = one page. */
    split: null as number[] | null };
  type FitState = typeof freshFit & { card: string };
  const [fitS, setFitS] = useState<FitState>({ card: '', ...freshFit });
  // State of another card (or reset) counts as fresh: a new card never inherits the old sizes.
  const fitNow: FitState = fitS.card === cardKey ? fitS : { card: cardKey, ...freshFit };
  const setF = (ch: Partial<typeof freshFit>) => setFitS(p => ({ ...(p.card === cardKey ? p : { card: cardKey, ...freshFit }), ...ch }));
  const { art, dense, big } = fitNow;
  // Snug: never with the keyboard open (nothing shrinks then — the page scrolls to the field).
  const snug = fitNow.snug && !keyboardOpen;
  // The header and footer keep the last card's snug until the new card is fitted (review 17 Dec 2026): on a small phone
  // most cards are snug, and without this the header and the main button grew back for a frame on every new card.
  const [chromeCarry, setChromeCarry] = useState(false);
  if (fitNow.done && chromeCarry !== fitNow.snug) setChromeCarry(fitNow.snug); // React's “adjust state while rendering”
  const chromeSnug = (fitNow.done ? fitNow.snug : fitNow.snug || chromeCarry) && !keyboardOpen;
  const talk = talkBoard ? fitNow.talk : 0;
  // Split explanation: which part is open (per card) and where each block of the unsplit card stood (measured, not guessed).
  const [partS, setPartS] = useState({ card: '', page: 0 });
  const split = current && (current.type === 'explain' || current.type === 'word' || current.type === 'teach') ? fitNow.split : null;
  const page = split && partS.card === cardKey ? Math.min(partS.page, split.length - 1) : 0;
  const partOf = split ? { page, count: split.length, onBack: page > 0 ? () => setPartS({ card: cardKey, page: page - 1 }) : undefined } : undefined;
  const tvBlocks = useRef({ card: '', at: {} as Record<string, { y: number; h: number }> });
  const explainFull = useRef<{ card: string; natural: number; at: Record<string, { y: number; h: number }> } | null>(null);
  const onTvMeasure = useCallback((key: string, y: number, h: number) => {
    if (tvBlocks.current.card !== cardKey) tvBlocks.current = { card: cardKey, at: {} };
    tvBlocks.current.at[key] = { y, h };
  }, [cardKey]);
  const tight = talk >= 3;
  // Keyboard open: nothing shrinks and the card is not centred (the field goes right above the button).
  const pad = keyboardOpen || fitNow.scroll ? 0 : fitNow.pad;
  // Set while the card is built: it shows a task picture (PictureBand), which may grow and is spaced evenly.
  const band = { current: false }; // fresh on every render
  // Every new screen starts at 1x (28 Nov 2026, user: 0.5x stayed on the next screen) and at the top of the page.
  useEffect(() => { setRate(1); rateRef.current = 1; scrollRef.current?.scrollTo({ y: 0, animated: false }); }, [cardKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { scrollRef.current?.scrollTo({ y: 0, animated: false }); }, [page]); // a new part of an explanation starts at its top
  // When the screen grows back (keyboard closed), fit again from full size — otherwise a card shrunk while the
  // keyboard was closing stayed small (German card, user, 25 Nov 2026).
  // Not when the screen grew only because snug made the header and footer lower (that would undo snug, then redo it, forever).
  // Skipped only when the header and footer got lower while the keyboard stayed closed; after the keyboard it always re-fits
  // (with the keyboard open snug is off, so a snug card must not count the keyboard closing as “snug turned on” — review 17 Dec 2026).
  const lastViewH = useRef({ h: 0, snug: false, kb: false });
  /** A result panel is up and open (set while rendering, read by the fitting below). */
  const panelOpen = useRef(false);
  /** The size the card's scene grew to (S2: restored when a result panel closes). */
  const grownArt = useRef({ card: '', art: 1 });
  /** Set when the screen grew and the fitting was reset just now: the fitting's run in the same commit still sees the old
   *  state, so it waits for the next one (18 Dec 2026, R1 d4_c07 at 360×640: an old “compact rows” step landed on the fresh
   *  state as “scroll”, the rows went back to full size and the board ran under the result panel). */
  const fitReset = useRef(false);
  useEffect(() => {
    const was = lastViewH.current;
    // The same card keeps snug (17 Dec 2026): when the result panel replaces the footer, the screen grows for a moment —
    // without this the header jumped back to full size under the panel.
    // S2 (owner 18 Dec 2026: the scene must not jump): its result panels come and go mid-card; when one closes the scene goes
    // back to the size it had grown to on this card (if that no longer fits, the steps below shrink it as always).
    const regrow = sceneScreen && task && 'screen' in task && task.screen?.startsWith('S2.') && grownArt.current.card === cardKey ? { art: grownArt.current.art, grown: true } : {};
    if (viewport.h > was.h + 2 && was.h > 0 && (was.kb || was.snug === chromeSnug)) {
      fitReset.current = true;
      setFitS(fitNow.snug ? { ...freshFit, card: cardKey, snug: true, ...regrow } : { card: '', ...freshFit });
    }
    lastViewH.current = { h: viewport.h, snug: chromeSnug, kb: keyboardOpen };
  }, [viewport.h]); // eslint-disable-line react-hooks/exhaustive-deps
  // Measured height of the card (with the centring pad it had when it was laid out) and full-size picture heights.
  const [box, setBox] = useState({ card: '', h: 0, pad: 0 });
  const pics = useRef({ card: '', h: {} as Record<string, number> });
  const [picTick, setPicTick] = useState(0); const [kick, setKick] = useState(0);
  const reportArt = useCallback((key: string, full: number) => {
    if (pics.current.card !== cardKey) {
      if (full === 0) return; // a late 0 from the old card's picture (unmount cleanup) must not wipe the new card's heights
      pics.current = { card: cardKey, h: {} };
    }
    if (Math.abs((pics.current.h[key] ?? 0) - full) < 1) return;
    pics.current.h[key] = full; setPicTick(t => t + 1);
  }, [cardKey]);
  useEffect(() => {
    if (fitReset.current) { fitReset.current = false; return; } // the reset's own re-render (box / kick) fits from the fresh state
    if (fullCard || keyboardOpen || !viewport.h || box.card !== cardKey || box.h <= 0) return;
    const f = fitNow;
    const avail = roomFor(viewport.h, f.snug);
    const natural = box.h - box.pad;
    const padFor = () => w1Screen ? (panelOpen.current || w1Fill ? Math.max(0, Math.floor(avail - natural)) : 0) : centred ? Math.max(0, Math.floor((avail - natural) / 2)) : 0;
    if (f.done) {
      // A scrolling card that became short enough (a compact board after its last step, a closed notice) stops scrolling.
      if (f.scroll) { if (natural <= avail) setF({ scroll: false, pad: padFor() }); return; }
      // The content grew later (answer shown, notice…): fit again, only downwards. Otherwise just keep it centred.
      if (natural > avail + (f.snug ? FIT_SAFE_SNUG : FIT_SAFE)) { setF({ done: false, pad: 0 }); return; } // past the screen itself (the same line as the last step below)
      // A result panel is up (owner rule 25, 18 Dec 2026: no empty band above the panel): the pictures take the room left above
      // it, once per panel — a scene screen up to its SCENE_GROW, any other picture up to its full size. S2 keeps its own sizes
      // (its scene must not jump between the steps). If it then does not fit, the line above shrinks it as always.
      const mode = task && 'screen' in task ? task.screen : undefined;
      // The panel went (retry): the next panel may grow the pictures again (the same once-per-panel rule each time).
      if (!panelOpen.current && f.resGrown) { setF({ resGrown: false }); return; }
      if (panelOpen.current && !f.resGrown && !mode?.startsWith('S2.')) {
        const full = pics.current.card === cardKey ? Object.values(pics.current.h).reduce((a, b) => a + b, 0) : 0;
        const cap = sceneScreen ? (mode && SCENE_GROW[mode]) ?? ART_GROW_MAX : 1;
        const want = full > 0 ? Math.floor(((avail - (natural - full * f.art)) / full) * 100) / 100 : 0;
        if (Math.min(cap, want) > f.art + 0.02) { setF({ art: Math.min(cap, want), resGrown: true, pad: 0 }); return; }
      }
      const p = padFor(); if (Math.abs(p - f.pad) > 1) setF({ pad: p });
      return;
    }
    if (natural > avail) {
      if (f.wide) { setF({ wide: false, pad: 0 }); return; } // the wide picture did not fit: back to the fixed frame
      if (f.big > 1) { setF({ big: 1, pad: 0 }); return; } // grown text did not fit: back to normal (only once)
      // Snug first (owner, 17 Dec 2026: spacing and decoration before pictures): header, footer, gaps, decoration.
      if (!f.snug) { setF({ snug: true, pad: 0 }); return; }
      // A conversation board first shrinks itself, one step at a time (medium, then light) — the rest stays full size.
      if (talkBoard && f.talk < 2) { setF({ talk: f.talk + 1, pad: 0 }); return; }
      const full = pics.current.card === cardKey ? Object.values(pics.current.h).reduce((a, b) => a + b, 0) : 0;
      // 1. Pictures: the size that fits, in one step (each further step at least 0.03 smaller — no endless loop),
      //    first only down to ART_MID; 2. compact rows / gaps — once; 3. pictures further down to ART_MIN; 4. scroll.
      // Then the rest of the screen goes compact (board stays light); the tight board only if that does not fit either.
      if (f.dense && talkBoard && f.talk < 3) { setF({ talk: 3, pad: 0 }); return; }
      // Before the compact rows, the smallest picture keeps PIC_READABLE pt (17 Dec 2026, owner: readable pictures); after them, down to ART_MIN.
      const fulls = pics.current.card === cardKey ? Object.values(pics.current.h).filter(h => h > 0) : [];
      const floor = f.dense ? ART_MIN : fulls.length ? Math.min(1, Math.max(ART_MID, PIC_READABLE / Math.min(...fulls))) : ART_MID;
      if (full > 0 && f.art > floor + 0.001) {
        const want = Math.floor(((avail - (natural - full * f.art)) / full) * 100) / 100;
        setF({ art: Math.max(floor, Math.min(want, f.art - 0.03)), pad: 0 }); return;
      }
      // Before the compact rows, an explanation keeps its full-size block places: if compact does not fit either, the parts are
      // chosen from these — the size each part opens at (from compact heights a part opened too tall: audit 17 Dec 2026, 71 pt).
      if (!f.dense) {
        if (current?.type === 'explain' && tvBlocks.current.card === cardKey) explainFull.current = { card: cardKey, natural, at: Object.fromEntries(Object.entries(tvBlocks.current.at).map(([k, v]) => [k, { ...v }])) };
        setF({ dense: true, pad: 0 }); return;
      }
      // The safety room is for measuring late growth, not a reason to scroll: a card that fits the screen itself stays fixed.
      if (natural <= avail + (f.snug ? FIT_SAFE_SNUG : FIT_SAFE)) { setF({ pad: 0, done: true }); return; }
      // A long explanation is cut into parts at section borders (owner, 17 Dec 2026: only when snug + compact do not fit; no text lost,
      // XP and progress the same). Each part starts at full size (pictures back); the steps above shrink it only if it needs it.
      if (current?.type === 'explain' && !f.split) {
        const sized = explainFull.current?.card === cardKey ? explainFull.current : null;
        const parts = sized ? splitExplain(current.sections.length, sized.at, sized.natural, avail + (f.snug ? FIT_SAFE_SNUG : FIT_SAFE)) : null;
        if (parts) { setF({ split: parts, dense: false, art: 1, pad: 0 }); return; }
      }
      // Yeni söz / Öyrən the same way, in two logical parts (meaning first, then the example) — each part is measured as it opens.
      if (current && (current.type === 'word' || current.type === 'teach') && !f.split && learnSplits(current)) { setF({ split: [0, 1], dense: false, art: 1, pad: 0 }); return; }
      setF({ scroll: true, pad: 0, done: true }); return;
    }
    // Room left: an interactive V2 scene (L1 table, R1 board) takes it, in one step, up to its SCENE_GROW (else ART_GROW_MAX) — on any tall
    // screen, not only wide ones (owner, 17 Dec 2026). If the card then does not fit, the steps above shrink it again.
    if (sceneScreen && !f.grown && !f.snug && !f.dense && !showResult && f.art >= 1) {
      const full = pics.current.card === cardKey ? Object.values(pics.current.h).reduce((a, b) => a + b, 0) : 0;
      const want = full > 0 ? Math.floor(((avail - (natural - full * f.art)) / full) * 100) / 100 : 1;
      const mode = task && 'screen' in task ? task.screen : undefined;
      const g = Math.min((mode && SCENE_GROW[mode]) ?? ART_GROW_MAX, want);
      if (g > f.art + 0.01) { grownArt.current = { card: cardKey, art: g }; setF({ art: g, grown: true, pad: 0 }); return; }
    }
    if (learning && !f.bigTried && !f.snug && !f.dense && !showResult) {
      const g = Math.min(BIG_MAX, Math.floor((avail / natural) * 100) / 100);
      if (g > 1.02) { setF({ big: g, bigTried: true }); return; }
    }
    // Room left: the task picture takes the full card width (only if the whole screen still fits).
    if (band.current && !f.wideTried && !f.snug && !f.dense && !showResult
      && avail - natural >= Math.round((viewport.w - 40) * PIC_H / PIC_W) - PIC_H) { setF({ wide: true, wideTried: true, pad: 0 }); return; }
    setF({ pad: padFor(), done: true });
  }, [box, viewport.h, keyboardOpen, picTick, cardKey, fullCard, kick]); // eslint-disable-line react-hooks/exhaustive-deps
  // Each step waits for the new layout (box) before the next one — never several steps on an old size. If a step did
  // not change the layout (no new report), look again once after 150 ms, so fitting can never get stuck.
  useEffect(() => {
    if (fitNow.done || fullCard || keyboardOpen) return;
    const id = setTimeout(() => setKick(k => k + 1), 150); return () => clearTimeout(id);
  }, [fitS, fullCard, keyboardOpen]); // eslint-disable-line react-hooks/exhaustive-deps
  // No jump between cards (27 Nov 2026, user): a new card stays invisible while it is measured and fitted, then fades
  // in once. Safety (29 Nov 2026): after ~120 ms it is shown anyway, so a screen can never stay invisible.
  const shown = useSharedValue(0);
  const [settledCard, setSettledCard] = useState('');
  const settled = settledCard === cardKey;
  useEffect(() => { shown.value = 0; const id = setTimeout(() => setSettledCard(cardKey), 120); return () => clearTimeout(id); }, [cardKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!settled && (fitNow.done || fullCard || keyboardOpen)) setSettledCard(cardKey); }, [settled, fitNow.done, fullCard, keyboardOpen, cardKey]);
  useEffect(() => { if (settled) shown.value = withTiming(1, { duration: 160 }); }, [settled]); // eslint-disable-line react-hooks/exhaustive-deps
  const fadeStyle = useAnimatedStyle(() => ({ opacity: shown.value }));
  const canScroll = keyboardOpen || fitNow.scroll;
  // Option C (owner, 16 Dec 2026): after the check of a chat answer the chat rises so the learner's own message, its ▶ and
  // the partner's reaction stand right above the result panel (scrolled to the end = the least needed, so the partner's
  // voice message above stays on screen whenever there is room). Only screens with a chat card (task.chat); the panel itself is shared.
  // V2 L1 “Kimə?” the same way (mockup L1_07): the board rises so the people, their lines and the given item stand above the panel.
  const chatUp = Boolean(result && result.kind !== 'unverified' && !collapsed && ((task?.type === 'write' && task.chat) || (task?.type === 'choice' && (task.give || task.prepare || task.tap))));
  useEffect(() => {
    if (!chatUp) return;
    const id = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 320);
    return () => clearTimeout(id);
  }, [chatUp, viewport.h, contentHeight]);
  // Keyboard open (25 Nov 2026): the page scrolls so the answer field sits right above the main button.
  useEffect(() => {
    // With the result panel up over a chat, the chat stays risen (option C) — no jump back to the top.
    if (!keyboardOpen) { if (!chatUp) scrollRef.current?.scrollTo({ y: 0, animated: true }); return; }
    const id = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 260);
    return () => clearTimeout(id);
  }, [keyboardOpen, contentHeight, viewport.h, chatUp]);
  // Screen check: once the card is fitted (or after 3 s at most), note the result and open the next card.
  const auditNow = useRef({ box, fitNow, viewH: viewport.h }); auditNow.current = { box, fitNow, viewH: viewport.h };
  const auditParts = useRef({ card: '', over: [] as number[] });
  useEffect(() => {
    const a = auditRef.current; if (!a || showResult || reviewing) return;
    const card = flow[index]; if (!card) { a.onDone(); return; }
    const id = setTimeout(() => {
      const { box: b, fitNow: f, viewH } = auditNow.current;
      // Past the screen itself (the safety room may be used: the card is still fully on screen, nothing scrolls).
      const overNow = b.card === cardKey && b.h > 0 ? Math.round(b.h - b.pad - roomFor(viewH, f.snug) - (f.snug ? FIT_SAFE_SNUG : FIT_SAFE)) : 0;
      // A split explanation: every part is opened and measured; the card's result is its worst part.
      const partsSeen = auditParts.current.card === cardKey ? auditParts.current.over : [];
      if (split && page < split.length - 1) { auditParts.current = { card: cardKey, over: [...partsSeen, overNow] }; setPartS({ card: cardKey, page: page + 1 }); return; }
      const over = Math.max(overNow, ...partsSeen);
      const title = 'title' in card && card.title ? card.title : 'word' in card && card.word ? card.word : card.type;
      const fulls = pics.current.card === cardKey ? Object.values(pics.current.h).filter(h => h > 0) : [];
      const pic = fulls.length ? Math.round(Math.min(...fulls) * f.art) : 0;
      a.onCard({ lessonId: lesson.id, id: 'id' in card && card.id ? String(card.id) : `#${index}`, lesson: lessonLabel(lesson), unit: lesson.unit ?? 1, number: card.number ?? index + 1, title, variant: a.variant,
        over, scroll: f.scroll, snug: f.snug, dense: f.dense, art: f.art, done: f.done, pic });
      if (index + 1 >= flow.length) a.onDone(); else setIndex(index + 1);
    }, fitNow.done || fullCard ? 600 : 3000);
    return () => clearTimeout(id);
  }, [index, fitNow.done, fullCard, showResult, reviewing, flow, cardKey, page]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (attempt || reviewMode || auditRef.current) return;
    const id = useUserStore.getState().beginLesson(lesson.id, 'session', [], lessonTaskIds(lesson));
    setAttempt(id);
  }, [attempt, lesson, reviewMode]);

  // L1 “Hamısı”: any sound that is not the run's own line, and any stop, ends the run (review, 17 Dec 2026) — else the
  // pill stayed on ■ with nothing playing, or the next person started over the sound the learner chose.
  const endRun = useRef(() => {}); const runOwn = useRef(false);
  const [talkGap, setTalkGap] = useState(false); // S1.novbe: the mic stays locked in the pause between the two voices
  const stopAudio = useCallback(() => { endRun.current(); sequence.current += 1; setTalkGap(false); if (reactTimer.current) clearTimeout(reactTimer.current); setPlaying(false); stopAudioFile(); void Speech.stop(); }, []);
  useFocusEffect(useCallback(() => () => stopAudio(), [stopAudio]));

  /** `voice`: who reads it. Left out, the line's speaker in this task (else the narrator); answer options, answers,
   *  samples and explanations pass 'narrator', so a character's voice never gives an answer away (AGENTS 22). */
  /** `onEnd(true)`: the line was heard to the end, in place of marking the whole recording heard (L1: one person);
   *  `onEnd(false)`: it stopped or failed before the end (L1 “Hamısı” then stops). A newer sound reports nothing. */
  const speak = useCallback((value: string, rate = 0.85, listening = false, voice?: VoiceRole, onEnd?: (heard: boolean) => void) => {
    if (auditRef.current) return; // screen check: silent
    if (!runOwn.current) endRun.current();
    const request = ++sequence.current; setSoundError(false); setGiveOn(''); setGiveReact(false); // L1: no bubble lights, and no “Thanks!” shows, for another sound (Opus L1 review)
    // A sound started now wins over a reaction still waiting to start (“Thanks!”, the partner's reply): it is cancelled,
    // never cuts the learner's own ▶ (Codex L1 risk 2). The timer's own call runs after it fired, so it is not affected.
    if (reactTimer.current) { clearTimeout(reactTimer.current); reactTimer.current = null; }
    // One outcome per request (Codex L1 risk 1): finished, stopped or failed — whichever comes first. A line that already
    // failed (watchdog, error) and ends late gives no ✓ and does not mark the recording heard.
    let ended = false;
    // Normal-speed buttons follow the speed pill; buttons that are slow on purpose (“Yavaş”) keep their own rate.
    if (rate >= 0.8) rate = rate * (SPEED_FACTOR[rateRef.current] ?? 1);
    const failed = () => { if (ended || request !== sequence.current) return; ended = true; setPlaying(false); if (listening) setSoundError(true); onEnd?.(false); };
    const watchdog = setTimeout(failed, Math.max(8000, value.length * 200 / rate + 5000));
    // Slow listening: a lower rate alone is barely audible on iOS, so short pauses go between words and letters (15 Nov 2026).
    // Hyphens (letter spellings like M-A-double M-…) get a pause at any speed, so letters are not blurred together.
    // An Azerbaijani note in brackets (“Hellohowareyou! (çox sürətlə)”, 3 Dec 2026) is shown, never read in English.
    const spelled = value.replace(/\s*\((?=[^)]*[əğıöüçşƏĞİÖÜÇŞ])[^)]*\)/g, '').replace(/\[[^\]]*\]/g, ' ').replace(/(\S)-(?=\S)/g, '$1, ');
    const text = rate < 0.5 ? spelled.replace(/\s+/g, ', ').replace(/,\s*,/g, ',') : spelled;
    // The lesson must be heard even with the iPhone's silent switch on (15 Nov 2026).
    // A recorded line (assets/audio, docs/SESLENDIRME.md) plays in its speaker's voice; anything else is read by expo-speech.
    stopAudioFile();
    const file = audioFor(value, voice ?? roleForText(taskRef.current, value));
    void Speech.stop().then(() => setAudioModeAsync({ playsInSilentMode: true }).catch(() => {})).then(() => {
      if (request !== sequence.current) { clearTimeout(watchdog); return; }
      setPlaying(true);
      const done = () => { clearTimeout(watchdog); if (ended) return; ended = true; if (request === sequence.current) { setPlaying(false); if (onEnd) onEnd(true); else if (listening) setHeard(true); } };
      if (file !== undefined && playAudioFile(file, rate, done)) return;
      Speech.speak(text, {
        language: LEARN_LANG.speech, rate,
        onDone: done,
        onStopped: () => { clearTimeout(watchdog); if (ended) return; ended = true; if (request === sequence.current) { setPlaying(false); onEnd?.(false); } },
        onError: () => { clearTimeout(watchdog); failed(); },
      });
    }).catch(() => { clearTimeout(watchdog); failed(); });
  }, []);

  /** L1: one person's line in their own voice (AGENTS 22); heard to the end → ✓ on their bubble. */
  const playGive = (p: GivePerson, then?: (heard: boolean) => void) => {
    // A person Kömək turned off is never heard again, by any way in (bubble, speed, “Yenidən dinlə”; Codex L1 risk 3).
    // The last one heard may be turned off later: forget them, so the speed pill stays quiet and “Yenidən dinlə” starts
    // with the first person still on (review, 17 Dec 2026).
    if (task?.type === 'choice' && (task.give || task.tap) && narrowed && !(fewerOptions(task) ?? task.options).includes(p.label)) { if (giveLast.current === p) giveLast.current = null; then?.(true); return; }
    giveLast.current = p;
    speak(p.line, 0.85, true, p.voice, ok => { if (ok) setGiveHeard(h => h.includes(p.label) ? h : [...h, p.label]); then?.(ok); });
    setGiveOn(p.label); // after the call above, which clears it: only a person's own line lights their bubble
  };
  // L1 “Hamısı” (owner, 17 Dec 2026, Codex rules): every person still on, left to right, a short pause between; the one
  // speaking lights up; ✓ only for a line heard to the end (playGive); tapping one bubble, ■, a new card, the check or
  // Kömək ends it; the speed pill restarts the current person at the new speed and goes on. Not a Kömək step.
  // The run belongs to one state of the board: a new card, the check, practice or Kömək's narrowing ends it.
  const allScope = `${cardKey}|${result ? result.kind : ''}|${narrowed}|${practice.stage ?? ''}`;
  const [allKey, setAllKey] = useState('');
  const giveAll = allKey === allScope;
  const setGiveAll = (on: boolean) => setAllKey(on ? allScope : '');
  const allRun = useRef(0); const allAt = useRef(0); const allGap = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cutAll = () => { allRun.current += 1; if (allGap.current) { clearTimeout(allGap.current); allGap.current = null; } };
  const endAll = () => { cutAll(); setGiveAll(false); };
  const allStep = useRef<(run: number, i: number) => void>(() => {});
  // The step reads this render's people and narrowing; the pause timer calls the newest one through the ref.
  const stepAll = (run: number, i: number) => {
    if (run !== allRun.current || !runList) return;
    if (i >= runList.length) { setGiveAll(false); return; }
    allAt.current = i;
    // A person Kömək turned off is skipped at once (no pause for them).
    if (task?.type === 'choice' && (give || tap) && narrowed && !(fewerOptions(task) ?? task.options).includes(runList[i].label)) { stepAll(run, i + 1); return; }
    runOwn.current = true;
    playGive(runList[i], ok => {
      if (run !== allRun.current) return;
      if (!ok) { endAll(); return; }
      allGap.current = setTimeout(() => { allGap.current = null; allStep.current(run, i + 1); }, GIVE_ALL_GAP);
    });
    runOwn.current = false;
  };
  useEffect(() => { allStep.current = stepAll; endRun.current = endAll; });
  const playAll = () => { if (giveAll) { endAll(); stopAudio(); return; } endAll(); const run = allRun.current; setGiveAll(true); stepAll(run, 0); };
  // A new card, the check, practice or Kömək's narrowing ends the run (the board is gone or changed).
  useEffect(() => { cutAll(); }, [allScope]);

  // L1 right answer: the one who got the item says “Thanks!” in their own voice (mockup L1_07); cancelled with the card.
  const giveRight = Boolean((give || prep || tap) && result?.kind === 'single' && result.graded.status === 'correct');
  useEffect(() => {
    // L1 “Hazırla”: the customer takes the tray and thanks in their own voice.
    if (giveRight && prep && task?.type === 'choice') {
      if (reactTimer.current) clearTimeout(reactTimer.current);
      reactTimer.current = setTimeout(() => { speak(prep.thanks.text, 0.85, false, roleOfWho(prep.thanks.from, genderContext(task))); setGiveOn('#thanks'); setGiveReact(true); }, 350);
      return;
    }
    if (!giveRight || !give || task?.type !== 'choice') return;
    const to = give.people.find(p => p.label === task.answer);
    if (reactTimer.current) clearTimeout(reactTimer.current);
    // No onEnd: “Thanks!” is not a heard line, so it never adds a ✓ (owner, 17 Dec 2026).
    reactTimer.current = setTimeout(() => { speak(give.thanks, 0.85, false, to?.voice); if (to) { setGiveOn(to.label); setGiveReact(true); } }, 350);
  }, [giveRight]); // eslint-disable-line react-hooks/exhaustive-deps

  // “Sözü tamamla”: after the answer the full sentence is read piece by piece and each piece lights up green
  // (letters one by one in spellings like M-A-double M-…). Nothing is read before the answer (15 Nov 2026).
  const [lit, setLit] = useState<{ card: string; index: number } | null>(null);
  const playPieces = useCallback((card: string, pieces: string[]) => {
    const request = ++sequence.current;
    stopAudioFile();
    const step = (i: number) => {
      if (request !== sequence.current) return;
      if (i >= pieces.length) { setLit(null); setPlaying(false); return; }
      setLit({ card, index: i }); setPlaying(true);
      const spoken = pieces[i].replace(/[-.,!?]+$/, '').replace(/…/g, '');
      if (!spoken) { step(i + 1); return; }
      Speech.speak(spoken, { language: LEARN_LANG.speech, rate: 0.85 * (SPEED_FACTOR[rateRef.current] ?? 1), onDone: () => setTimeout(() => step(i + 1), 120), onStopped: () => setLit(null), onError: () => step(i + 1) });
    };
    void Speech.stop().then(() => setAudioModeAsync({ playsInSilentMode: true }).catch(() => {})).then(() => step(0));
  }, []);
  const gapDone = Boolean(task?.type === 'choice' && task.gap && result && result.kind !== 'unverified');
  useEffect(() => {
    if (!gapDone || !task || task.type !== 'choice' || !task.gap) return;
    playPieces(task.id, gapPieces(task.gap.before, task.answer, task.gap.after));
  }, [gapDone]); // eslint-disable-line react-hooks/exhaustive-deps

  // V2 S1 “Danış” (v3/S1_plan c.1): the partner's line plays once by itself when the card opens; the mic stays locked
  // while it plays. Cancelled when the card changes first (no sound from a card already left).
  const sAuto = task?.type === 'voice' && (task.screen === 'S1.cavab' || task.screen === 'S1.ozun' || task.screen === 'S1.sekil') && !task.repeat ? task.audio : undefined;
  useEffect(() => {
    if (!sAuto || audit) return;
    const id = setTimeout(() => speak(sAuto, 0.85), 450);
    return () => clearTimeout(id);
  }, [cardKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // V2 S1.novbe (Faza 1, d4_c08): the two people at the table talk first — one line, a short pause, the other line, each
  // in its own voice — when the learner presses ▶ (owner, 19 Dec 2026: no autoplay). Any other sound started meanwhile
  // (the learner's ▶, “Yaz”, a new card) ends the run: the pause never starts the second line over it. The mic stays
  // locked in the pause too (`talkGap`; while a line plays `playing` locks it), so it opens only when the whole talk has
  // ended, was stopped or failed (owner, 19 Dec 2026).
  const overheard = task?.type === 'voice' && task.screen === 'S1.novbe' ? task.overheard : undefined;
  const talkRun = useRef(0);
  const playTalk = () => {
    if (!overheard) return;
    const run = ++talkRun.current;
    const step = (i: number) => {
      if (run !== talkRun.current || i >= overheard.people.length) { setTalkGap(false); return; }
      const p = overheard.people[i];
      speak(p.line, 0.85, false, p.voice, ok => {
        const at = sequence.current;
        setTalkGap(false);
        if (!ok || i + 1 >= overheard.people.length) return;
        setTalkGap(true);
        setTimeout(() => { if (sequence.current === at) step(i + 1); else setTalkGap(false); }, TALK_GAP);
      });
    };
    step(0);
  };
  useEffect(() => () => { talkRun.current += 1; setTalkGap(false); }, [cardKey]);
  // The gap stays set until the next line really plays, so the mic never opens while it loads.
  useEffect(() => { if (playing) setTalkGap(false); }, [playing]);

  // New words go into “Lüğətim” the moment they are first taught (no duplicates).
  useEffect(() => {
    if (current?.type !== 'teach' && current?.type !== 'word' && !isTask(current)) return; // a task: its highlighted new words (Bölmə 5+)
    const words = lesson.vocabulary.filter(v => v.teachCard === current.id).map(v => v.word);
    if (!words.length) return;
    // Söz yaddaşı: queued now, so a look-up of the new word on this card always finds it (docs/AGILLI_OYRENIM.md §2).
    useWordMemoryStore.getState().register(words.map(word => ({ word, lessonId: lesson.id })));
    void useVocabularyStore.getState().addTaughtWords(lesson.id, words).catch(() => {});
  }, [current, lesson]);

  // Two-message retry: the part that was already correct stays filled and locked.
  const reviewKey = reviewing ? reviewIds[reviewStep] : '';
  useEffect(() => {
    const kept = reviewKey ? keepFields[reviewKey] : undefined;
    if (!kept) return;
    const ok = Object.entries(kept.values).filter(([id]) => kept.fields[id]?.status === 'correct');
    setTwo(Object.fromEntries(ok)); setTwoSent(Object.fromEntries(ok.map(([id]) => [id, true])));
  }, [reviewKey, keepFields]);

  const resetCard = () => {
    stopAudio(); Keyboard.dismiss(); locked.current = false; liveRecorded.current = false; stopSend();
    setChoice(''); setText(''); setTwo({}); setTwoSent({}); setTwoEdit(0); setChatPosted(false); setPicked([]); setEmoji(''); setPairs({}); setActiveRow('');
    setLiveTurn(0); setLivePick(''); setLiveDone([]); setLiveWrong(null); setLiveHadWrong(false);
    setResult(null); setNotice(''); setCollapsed(false); setHintUsed(false); setVoiceRetry(false); setVoiceRetried(false); setTyping(false); setHeld([]); setWHeld([]); setWJoined(''); setSaid(''); setReaction(''); if (reactTimer.current) clearTimeout(reactTimer.current);
    setHeard(false); setSoundError(false); setTextShown(false); setTextVisible(false); setTechnical(false); setGiveHeard([]); setGiveOn(''); setGiveReact(false); giveLast.current = null;
    setHelpOpen(false); setHintOpen(false); setExplainOpen(false); setSampleShown(false); setFirstShown(false); setNarrowed(false); setGloss(''); setPeeked(false);
    setPlaceShown(false); setMeaningShown(false); practice.reset();
    dropTake(take.current); take.current = null; setHasTake(false); setSelfCheck(false); talkAssisted.current = false;
  };

  const finishLesson = useCallback(async () => {
    if (reviewMode) {
      // Review answers refresh the skills of the lessons they came from (the Bilik siqnalı gets stronger again).
      const all = recordsRef.current; const by: Record<string, SkillAnswer[]> = {};
      for (const t of lessonFlow(lesson).filter(isTask)) {
        const key = lesson.reviewOf?.[t.id] ?? ''; const src = getDesignLesson(key.slice(0, key.indexOf(':'))); if (!src) continue; // key = `${lessonId}:${taskId}`
        (by[mapKeyOf(src)] ??= []).push(...skillAnswers([t], all));
      }
      for (const [k, list] of Object.entries(by)) useSkillStore.getState().addAnswers(k, list);
      setFinish({ completed: true }); return;
    }
    if (lesson.skillCheck) {
      // Bacarıq yoxlaması: first answers only, ≥70 % and every skill ≥1 right (src/utils/skills.ts).
      const all = recordsRef.current; const sc = lesson.skillCheck;
      const answers: Record<string, boolean> = {}; const checked = new Set<string>();
      for (const t of lessonFlow(lesson).filter(isTask)) {
        const recs = (t.type === 'two' ? t.fields.map(f => f.id) : [t.id]).map(id => all[id]);
        // A task that could not be checked (skipped speaking, no recogniser, technical problem) is left out of the score.
        if (recs.some(r => !r?.first || r.unverified || r.technical)) continue;
        checked.add(t.id); answers[t.id] = recs.every(r => r!.first === 'correct');
      }
      const items = sc.items.filter(i => checked.has(i.taskId));
      const res = scoreSkillCheck(items, answers);
      // A speaking task answered in writing (“Yazaraq cavab ver”) goes to the writing ring (DAN-10, owner 15 Dec 2026);
      // the score and the pass above stay as they were.
      useSkillStore.getState().saveCheck(sc.mapKey, sc.items, res.passed, res.percent,
        items.map(i => ({ skill: all[i.taskId]?.written ? 'writing' : i.skill, correct: Boolean(answers[i.taskId]), assisted: false })));
      // Passed without the parts: the parts count as done (user, 2 Dec 2026).
      if (res.passed) {
        useUserStore.getState().completeBySkillCheck(sc.partIds, res.percent);
        for (const id of sc.partIds) void useVocabularyStore.getState().addLessonWords(id);
      }
      setCheckResult(res); setFinish({ completed: true }); return;
    }
    try {
      const receipt = await useUserStore.getState().finishLesson(attempt);
      if (receipt.completed) {
        // Fərdi plan: a part not finished before counts as the day's new part. Recorded here (not in an effect after the
        // result screen shows), so leaving while “Nəticə saxlanılır…” is on screen does not lose it.
        if (regularPart && !wasDone.current) {
          wasDone.current = true;
          const c = lessonClock.current;
          usePlanStore.getState().partDone(c.done ? c.sum : c.sum + Math.min(MAX_SECONDS, (Date.now() - c.at) / 1000), lessonTaskIds(lesson).required.length);
        }
        await useVocabularyStore.getState().addLessonWords(lesson.id);
        // Every task of a finished lesson enters the 1 / 3 / 7 / 14 day schedule (difficult ones tomorrow, the rest in 3 days).
        if (!lesson.exam) {
          const all = recordsRef.current;
          const tasks: { taskId: string; difficult: boolean; fresh?: boolean }[] = lessonFlow(lesson).filter(isTask).filter(t => t.type !== 'voice').map(t => ({
            taskId: t.id,
            difficult: (t.type === 'two' ? t.fields.map(f => f.id) : [t.id]).some(id => all[id]?.first === 'wrong' || all[id]?.assisted || all[id]?.unverified || all[id]?.partial),
          }));
          // Practice kept out of the lesson (lesson.pool) comes in the review from tomorrow (26 Nov 2026).
          for (const t of lesson.pool ?? []) if (t.type !== 'voice') tasks.push({ taskId: t.id, difficult: false, fresh: true });
          useReviewStore.getState().registerLesson(lesson.id, tasks);
          // Bacarıq sistemi: first answers of this part go into the map lesson's 4 skills (Bilik siqnalı, halqa).
          useSkillStore.getState().addAnswers(mapKeyOf(lesson), skillAnswers(lessonFlow(lesson).filter(isTask), all));
          // Wrong on the first try and again in the retry: it opens the next lessons (shown in the other version).
          for (const t of lessonFlow(lesson).filter(isTask)) {
            if (t.type === 'voice') continue;
            const ids = t.type === 'two' ? t.fields.map(f => f.id) : [t.id];
            if (ids.some(id => all[id]?.first === 'wrong' && all[id]?.review === 'wrong')) useCarryStore.getState().add(lesson.id, t.id, swapped.has(t.id) ? 'review' : 'main');
          }
        }
      }
      setFinish({ completed: receipt.completed });
    } catch { setFinish({ completed: false }); }
  }, [attempt, lesson, reviewMode, regularPart]);

  const next = () => {
    resetCard();
    // Daily review: the verdicts of the card just left are written to the schedule (a card with a wrong part counts as wrong).
    for (const [key, ok] of Object.entries(verdicts.current)) useReviewStore.getState().recordResult(key, ok);
    verdicts.current = {};
    for (const [key, ok] of Object.entries(carriedVerdict.current)) if (!key.startsWith('mix:')) useCarryStore.getState().answered(key, ok);
    carriedVerdict.current = {};
    if (!reviewing && !reviewMode && !lesson.skillCheck) useUserStore.getState().setLessonPartial(lesson.id, (index + 1) / flow.length * 100);
    if (reviewing) {
      if (reviewStep + 1 < queue.length) setReviewStep(v => v + 1);
      else { setReviewing(false); setShowResult(true); void finishLesson(); }
      return;
    }
    if (index + 1 < flow.length) { setIndex(v => v + 1); return; }
    if (queue.length) { setReviewing(true); setReviewStep(0); return; }
    setShowResult(true); void finishLesson();
  };

  // The ref is updated here, synchronously, not inside a setRecords updater: React runs an updater later when the screen
  // already has a pending state change (e.g. setHeld in leaveMissingPart), and finishLesson on the last card reads the
  // ref right away — the last answer was lost (Codex risk 3, 15 Dec 2026; check-design-lesson).
  const update = (id: string, patch: Partial<TaskRecord>) => { const next = { ...recordsRef.current, [id]: { ...recordsRef.current[id], ...patch } }; recordsRef.current = next; setRecords(next); };
  /** A wrong task returns in this lesson's retry round only here (the same test as enqueue) — the result text must not promise more. */
  const comesBack = (id: string) => !reviewing && !lesson.exam && !lesson.skillCheck && !reviewMode && !carriedOf.has(id);
  const practiceCtx = { reviewing, reviewMode, exam: Boolean(lesson.exam), skillCheck: Boolean(lesson.skillCheck), carried: Boolean(task && carriedOf.has(task.id)) };
  /** “Yenidən cəhd et” after a V2 first wrong: the board empties, the notes come back in a new order, Kömək stays shut. */
  const startPractice = () => {
    locked.current = false; setResult(null); setCollapsed(false); setPairs({}); setChoice(''); setNotice('');
    // L1: a person Kömək turned off stays off in the practice, so the lines already heard still open Yoxla (Codex L1 risk 4).
    setNarrowed(n => task?.type === 'choice' && (task.give || task.tap) ? n : false); setPlaceShown(false); setMeaningShown(false); setHelpOpen(false); setExplainOpen(false); setText(''); setChatPosted(false); stopSend(); setWHeld([]); setWJoined(''); practice.start();
  };
  const enqueue = (id: string) => { if (comesBack(id)) setQueue(q => q.includes(id) ? q : [...q, id]); };
  const meaningHint = Boolean(hintUsed && task?.hintAssists);
  /** The highest Kömək step opened before the answer (stored on the task record and the attempt; nothing reads it yet). */
  const helpLevel: HelpLevel = sampleShown ? 4 : narrowed || placeShown || meaningShown ? 3 : firstShown ? 2 : hintUsed ? 1 : 0;

  const evidence = (spoken: boolean): TaskEvidence => ({
    input: spoken ? 'spoken' : 'written',
    assisted: Boolean(reviewing || meaningHint || sampleShown || firstShown || narrowed || placeShown || meaningShown || peeked || (task?.type === 'voice' && task.sample && early) || (selfCheck && !spoken) || talkAssisted.current),
    help: helpLevel,
    listening: Boolean(listeningTask && heardAll && !textShown && !technical),
    technicalText: Boolean(listeningTask && technical), transcriptShown: Boolean(listeningTask && textShown && !technical),
  });

  /** Fərdi plan: every daily review card that ends (answered, Köməklə, unverified or skipped) is time done today. */
  // “Bir az da məşq” (extra:) is practice on top of the day, not the day's review: its time is not counted as done.
  const markReviewed = () => { if (reviewMode && !reviewing && !lesson.id.startsWith('extra:') && task && shownAt.current.id === timerKey) shownAt.current.reviewed = true; };
  /** Store a confirmed verdict for one task id. `kind`: why a wrong answer is wrong (docs/AGILLI_OYRENIM.md §1).
   *  `partial` (14 Dec 2026): the task is done (`correct` is true) but had one small slip (`kind`: be / spelling) — it
   *  moves on like a right answer, while the learning records (rules, mistakes, daily review) count the slip. */
  const store = (id: string, correct: boolean, spoken: boolean, kind?: ErrorKind, partial = false) => {
    const learnOk = correct && !partial;
    setStreak(c => partial ? c : correct ? c + 1 : 0);
    const carriedKey = !reviewing ? carriedOf.get(id) : undefined;
    if (carriedKey) {
      carriedVerdict.current[carriedKey] = (carriedVerdict.current[carriedKey] ?? true) && learnOk;
      update(id, { first: correct ? 'correct' : 'wrong', ...(partial ? { partial } : {}) });
      return;
    }
    // Qaydalar: the rule this task practises gets weaker or stronger (21 Nov 2026).
    useRulesStore.getState().recordTask(id, learnOk);
    markReviewed();
    // Error kinds: only an independent first answer (not the end-of-lesson retry, not Köməklə).
    const kinds = task && kindRecord({ task, id, correct: learnOk, kind, reviewing, assisted: evidence(spoken).assisted, carried: Boolean(carriedKey) });
    if (kinds) useMistakeStore.getState().record(kinds.practised, kinds.correct, kinds.wrongKind);
    // “Bir az da məşq”: the kinds of this session's independent mistakes (kept in memory only, never stored).
    if (kinds && !kinds.correct && kinds.wrongKind && !partial) wrongSeen.current.push({ id, kind: kinds.wrongKind });
    // Fərdi plan: the same independent answers count for the day (a two-message task answers twice); the task's time is
    // taken once, when the next card comes (effect above).
    if (kinds) {
      if (task && shownAt.current.id === timerKey) shownAt.current.counted = true;
      if (!audit) usePlanStore.getState().answered(kinds.correct);
    }
    // Söz yaddaşı: the same independent answer, wrong for not knowing a word (meaning / spelling), lowers that word.
    // Bacarıq yoxlaması only measures: it never moves a word (docs/AGILLI_OYRENIM.md §2).
    if (kinds && !lesson.skillCheck) {
      const key = reviewMode ? lesson.reviewOf?.[id] : undefined;
      const from = key ? key.slice(0, key.indexOf(':')) : lesson.id;
      // The version on screen: the daily review and a swapped task show the review version (its own word list).
      const shown = (reviewMode || (task && swapped.has(task.id)) ? TASK_WORDS[`${from}:${id}@review`] : undefined) ?? TASK_WORDS[`${from}:${id}`];
      // A partial slip (apostrophe, am/is/are) is not a word the learner did not know: word memory stays as it is.
      if (partial) { /* nothing */ } else if (!kinds.correct) useWordMemoryStore.getState().lapsed(wordsOfMistake(kinds.wrongKind, shown));
      // Ağıllı təkrar (§3): in the daily review a due word comes inside a task — a right answer counts like a right
      // Lüğətim test answer (only due words move up).
      else if (reviewMode && shown?.length) useWordMemoryStore.getState().tested([...shown], []);
    }
    if (reviewMode) {
      const key = lesson.reviewOf?.[id];
      if (key) verdicts.current[key] = (verdicts.current[key] ?? true) && learnOk;
      update(id, { first: correct ? 'correct' : 'wrong', assisted: evidence(spoken).assisted, help: helpLevel, ...(partial ? { partial } : {}) });
      return;
    }
    const s = useUserStore.getState();
    if (reviewing) {
      // The retry keeps the highest Kömək step of the first try (its own steps start again from none).
      if (correct) s.recordTask(attempt, id, true, `${id}:review:${++tokens.current}`, { ...evidence(spoken), help: Math.max(helpLevel, recordsRef.current[id]?.help ?? 0) });
      else s.settlePacketTask(attempt, id, 'needsPractice');
      update(id, { review: correct ? 'correct' : 'wrong' });
      return;
    }
    s.recordTask(attempt, id, correct, `${id}:${++tokens.current}`, { ...evidence(spoken), ...(partial ? { partial } : {}) });
    update(id, { first: correct ? 'correct' : 'wrong', assisted: evidence(spoken).assisted, help: helpLevel, ...(partial ? { partial } : {}) });
    if (!correct) enqueue(task!.id);
  };

  const settleUnverified = (id: string, why: Partial<TaskRecord> = {}) => {
    markReviewed();
    if (carriedOf.has(id)) { update(id, { unverified: true, ...why }); return; }
    if (attempt) useUserStore.getState().settlePacketTask(attempt, id, 'unverified');
    if (!reviewing) update(id, { unverified: true, ...why });
  };

  const textHelpActive = listeningTask && (textShown || technical);
  /** After “İlk söz” the learner may give only that word: never right, and the result says what is missing — the rest of
   *  a fixed answer, or (free answers) just that the sentence must go on, so no one example is shown as the only one. */
  const onlyFirst = (g: Graded, value: string, voice: boolean): Graded => {
    // Any verdict: an own-data rule can accept “My” alone as a surname (u2d5_c12), yet the first word alone is never right.
    if (!firstShown || !task || (task.type !== 'write' && task.type !== 'voice') || g.status === 'empty') return g;
    const f = firstWordOf(task);
    if (!f || normalizePacketAnswer(value) !== normalizePacketAnswer(f.word)) return g;
    const did = voice ? 'dedin' : 'yazdın';
    return { ...g, status: 'wrong', kind: 'missing', fix: undefined, spellingCorrections: undefined, short: f.free ? `Yalnız “${f.word}” ${did}. Cümləni sona qədər ${voice ? 'de' : 'yaz'}.`
      : `Yalnız “${f.word}” ${did}. Çatışan hissə: ${task.rule.answers[0].split(/\s+/).slice(1).join(' ')}` };
  };
  // Partial (“Fikrin aydındır!”, 14 Dec 2026): lesson and daily-review answers typed or spoken freely — never an exam,
  // Bacarıq yoxlaması, a tile / letter / keypad answer, or a text-helped listening answer.
  // am/is/are counts as the lesson's target by the lesson the task comes from (a carried, mixed or daily-review task
  // keeps its own lesson's answer).
  // Kömək steps of this task (helpSteps): a screen with no step and no “Mətnlə davam et” shows no Kömək button.
  const steps: HelpStep[] = task ? helpSteps(task, { listening: listeningTask, sampleOnScreen: Boolean(early && task.type === 'voice' && task.sample) }) : [];
  const partialOpts = (t: DesignTask) => ({
    partial: !lesson.exam && !lesson.skillCheck && !textHelpActive && !(t.type === 'write' && (t.tiles || t.letters || t.keypad)),
    beTarget: beTargetOf(t.id, lesson.reviewOf?.[t.id]),
  });

  // V2 S3 “Mini dialoq” (screens/S3Talk.tsx): the talk's one result is stored once, when its first run ends — right,
  // partial or Köməklə (a practice repeat or Nümunə on any turn) as a right answer, a confirmed wrong turn as wrong,
  // a turn that could not be checked as unverified; turns passed with “İndi danışa bilmirəm” leave it skipped (the card
  // goes on at once). A written turn makes the task count as writing.
  const dlg = useS3Talk({
    task, cardKey, audit: Boolean(audit), exam: Boolean(lesson.exam || lesson.skillCheck), stopAudio, playing,
    // The partner's lines in their own voice (roleForText, voiceRole voicedLines: the waiter's strangerM); examples by the narrator.
    sayLine: (text, rate, onEnd) => speak(text, rate, false, undefined, onEnd), sayNarrator: text => speak(text, 0.85, false, 'narrator'), unknownText: lesson.notices.unknown,
    grade: (t, value, spoken) => gradeText(t, value, spoken, partialOpts(t)),
    onDone: r => {
      if (!task) return;
      const spoken = !r.written;
      if (r.written && !reviewing) update(task.id, { written: true });
      if (r.outcome === 'correct' || r.outcome === 'partial' || r.outcome === 'assisted') {
        talkAssisted.current = r.outcome === 'assisted';
        store(task.id, true, spoken, r.outcome === 'partial' ? r.graded?.kind : undefined, r.outcome === 'partial');
      } else if (r.outcome === 'wrong') store(task.id, false, spoken, r.graded?.kind);
      else if (r.outcome === 'unverified') settleUnverified(task.id);
      else { recordSkip(task.id); next(); }
    },
  });
  // V2 S2 “Soruş və hazırla” (screens/S2Act.tsx; waits for its pictures: SCREENS_WAITING keeps the old card in the app,
  // so this is never on for a learner yet). The first graded question is the task's one result, stored once; a written
  // question counts as writing; the act is practice only.
  const s2 = useS2Act({
    task, cardKey, audit: Boolean(audit), stopAudio, playing,
    sayLine: (text, rate, onEnd) => speak(text, rate, false, undefined, onEnd), sayNarrator: text => speak(text, 0.85, false, 'narrator'),
    unknownText: lesson.notices.unknown, grade: (t, value, spoken) => gradeText(t, value, spoken, partialOpts(t)),
    onStore: (r, graded) => {
      if (!task) return;
      const a = storeArgs(r, graded?.kind);
      if (a.written && !reviewing) update(task.id, { written: true });
      talkAssisted.current = a.assisted;
      store(task.id, a.correct, a.spoken, a.kind, a.partial);
    },
  });

  // A light buzz for confirmed verdicts only (never for unverified or technical states).
  // Opening Kömək shows the hint; a meaning hint makes a correct answer “Köməklə”.
  useEffect(() => {
    if (!helpOpen || !task?.hint || hintUsed) return;
    setHintUsed(true);
    if (task.hintAssists) (attempt && useUserStore.getState().useHelp(attempt));
  }, [helpOpen, task, hintUsed, attempt]);

  useEffect(() => {
    if (!result || result.kind === 'unverified') return;
    const status = result.graded.status;
    if (result.kind === 'single' && result.practice) return; // practice: no buzz at all — the neutral panel changes nothing (owner, 17 Dec 2026)
    if (result.kind === 'single' && result.missing) return; // a part to add is no mistake
    if (result.kind === 'single' && textHelpActive) return; // “Yoxlanmadı” (text seen): neutral, no reward and no buzz
    if (status === 'correct') {
      if (!(liveChatTask && liveHadWrong)) void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    } else if (status === 'partial') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
    else if (status === 'wrong') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
  }, [result, liveChatTask, liveHadWrong, textHelpActive]);

  const check = () => {
    if (task?.type === 'voice') { if (!locked.current && !result && typing && text.trim()) answerSituation(text, false); return; }
    if (!task || locked.current || result) return;
    if (task.type === 'two') {
      const graded = gradeTwo(task, two, reviewing ? keepFields[task.id]?.fields : undefined);
      if (graded.status === 'empty') { setNotice(graded.emptyNotice ?? ''); return; }
      if (graded.status === 'unknown') { setResult({ kind: 'unverified', message: lesson.notices.unknown, two: graded }); return; }
      setNotice(''); locked.current = true; Keyboard.dismiss();
      for (const field of task.fields) {
        if (reviewing && keepFields[task.id]?.fields[field.id]?.status === 'correct') continue;
        const status = graded.fields[field.id].status;
        // A part that could not be assessed is never stored as a language mistake.
        if (status === 'unknown') settleUnverified(field.id); else store(field.id, status === 'correct', false, graded.fields[field.id].kind);
      }
      if (!reviewing && graded.status === 'wrong') { setKeepFields(k => ({ ...k, [task.id]: { fields: graded.fields, values: two } })); enqueue(task.id); }
      setResult({ kind: 'two', graded });
      return;
    }
    if (task.type === 'match' && task.mode === 'reply') {
      if (liveWrong) return;
      const row = task.rows[liveTurn];
      if (!row || !livePick) return;
      if (livePick !== row.az.trim()) {
        const wrongPairs = { ...Object.fromEntries(task.rows.map(r => [r.en, r.az])), [row.en]: livePick };
        const graded = gradeMatch(task, wrongPairs);
        setNotice('');
        setLiveHadWrong(true);
        // One mistake marks the task wrong via the existing grading/store path; retrying the turn never flips it to correct.
        if (!liveRecorded.current) {
          liveRecorded.current = true;
          store(task.id, false, false, graded.kind);
          const seen = wrongSeen.current[wrongSeen.current.length - 1];
          if (seen && !reviewing && seen.id === task.id && graded.explain?.yourAnswer && graded.explain.answers) {
            seen.mine = graded.explain.yourAnswer;
            seen.right = graded.explain.answers;
          }
        }
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
        setLiveWrong({ pick: livePick, graded });
        return;
      }
      const nextDone = [...liveDone, { en: row.en, az: row.az, from: row.from }];
      setLiveDone(nextDone);
      setLivePick('');
      setNotice('');
      if (liveTurn + 1 < task.rows.length) {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        setLiveTurn(t => t + 1);
        return;
      }
      locked.current = true;
      if (!liveRecorded.current) {
        liveRecorded.current = true;
        store(task.id, true, false);
      }
      setResult({ kind: 'single', graded: { status: 'correct', rows: Object.fromEntries(task.rows.map(r => [r.en, 'correct' as const])) } });
      return;
    }
    if (task.type === 'match') {
      const graded = gradeMatch(task, pairs);
      if (graded.status === 'empty') { setNotice(task.mode === 'order' ? (task.gaps ? 'Bütün boşluqları doldur.' : 'Bütün balonları yerləşdir.') : 'Hər cümləyə bir məna qoy.'); return; }
      setNotice(''); locked.current = true; store(task.id, graded.status === 'correct', false, graded.kind);
      setResult({ kind: 'single', graded });
      return;
    }
    // Ailə ağacı = choice; Söz sürüklə / Profil kartı keep their answers in `pairs` (person/row id → word).
    let graded = task.type === 'choice' ? (task.sheet ? gradeSheet(task, sheetPicks(choice)) : task.prepare ? gradeSheet({ ...task, sheet: { title: '', answers: task.prepare.answers } }, sheetPicks(choice)) : gradeChoice(task, choice)) : task.type === 'write' ? onlyFirst(gradeText(task, text, false, partialOpts(task)), text, false)
      : task.type === 'drag' ? gradeDrag(task, pairs) : task.type === 'profile' ? gradeProfile(task, pairs) : undefined;
    if (graded?.status === 'empty' && (task.type === 'drag' || task.type === 'profile')) { setNotice(task.type === 'drag' ? (task.scene ? 'Hər əşyanı səhnədə yerinə qoy.' : task.boxes ? 'Hər birini bir qutuya qoy.' : 'Hər adamın altına bir söz qoy.') : 'Kartın bütün sətirlərini doldur.'); return; }
    if (!graded || graded.status === 'empty') return;
    Keyboard.dismiss();
    // “Bir hissə qaldı” (W1, owner 16 Dec 2026; S1's parts logic, utils/designLesson.ts): a message with only some of the
    // goal's parts is held, never graded. The next message adds the rest; both are graded together as ONE answer, stored
    // once. One round only: if the second message does not complete it, the joined answer gets the usual verdict (no loop).
    if (task.type === 'write' && !task.tiles && !task.letters && !task.keypad && goalParts(task).length > 1) {
      const now = text.trim();
      if (wHeld.length) {
        const joined = graded.status === 'correct' || graded.status === 'partial' ? undefined : joinSituation(task, wHeld, now, false, partialOpts(task));
        if (joined) graded = joined.graded;
        // Shown and read in the goal's order (“I'm fine, thanks. And you?”), whichever message came first.
        const at = (m: string) => { const i = situationParts(task, m).findIndex(x => x.done); return i < 0 ? 99 : i; };
        if (joined) setWJoined([...wHeld, now].sort((x, y) => at(x) - at(y)).map(m => m.replace(/([^.!?])$/, '$1.')).join(' '));
      } else if (isMissingPart(task, graded, now)) {
        setWHeld([now]); setText(''); setChatPosted(false); setResult({ kind: 'single', graded, missing: true }); setCollapsed(false); return;
      }
    }
    // V2 immediate practice: the same grader, nothing stored (no XP, mistake, word memory or retry queue).
    if (practice.stage === 1) {
      // A text the checker cannot judge: the same “Yoxlanmadı” as a first try (nothing stored), the practice goes on.
      if (graded.status === 'unknown') { setResult({ kind: 'unverified', message: lesson.notices.unknown }); return; }
      locked.current = true; practice.answered();
      if (graded.status !== 'correct') { const r = revealed(task); if (r.pairs) setPairs(r.pairs); if (r.choice) setChoice(r.choice); }
      setResult({ kind: 'single', graded, practice: true });
      return;
    }
    // Text help or a sound problem: the answer is practice, never a listening result or a language error.
    if (textHelpActive) {
      locked.current = true; settleUnverified(task.id, { listeningUnverified: true, technical });
      setResult({ kind: 'single', graded: { ...graded, kind: undefined, fix: undefined, status: graded.status === 'correct' || graded.status === 'partial' ? 'correct' : 'unknown' } });
      return;
    }
    if (graded.status === 'unknown') { setResult({ kind: 'unverified', message: lesson.notices.unknown }); return; }
    locked.current = true; store(task.id, graded.status === 'correct' || graded.status === 'partial', false, graded.kind, graded.status === 'partial');
    // The learner's own answer and the right one, for the “Bir az da məşq” example (this session only).
    const seen = wrongSeen.current[wrongSeen.current.length - 1];
    if (seen && !reviewing && seen.id === task.id && graded.status === 'wrong' && graded.explain?.yourAnswer && graded.explain.answers) { seen.mine = graded.explain.yourAnswer; seen.right = graded.explain.answers; }
    setResult({ kind: 'single', graded });
  };

  const continueUnverified = () => {
    if (!task) return;
    if (task.type === 'two') {
      const parts = result?.kind === 'unverified' ? result.two?.fields : undefined;
      locked.current = true;
      task.fields.forEach(f => {
        if (reviewing && keepFields[task.id]?.fields[f.id]?.status === 'correct') return;
        const status = parts?.[f.id]?.status;
        if (status === 'correct' || status === 'wrong') store(f.id, status === 'correct', false, parts?.[f.id]?.kind); else settleUnverified(f.id);
      });
    } else settleUnverified(task.id);
    next();
  };

  /** W1.sesli: the voice message's words open in its bubble and the learner writes on — the writing is graded as usual
   *  and this is no Kömək (owner + Codex, 16 Dec 2026). Elsewhere (L1 …) the task is left unverified, as before. */
  const showVoiceText = () => { stopAudio(); setTextShown(true); setHelpOpen(false); };
  const cannotListen = () => {
    if (!task) return;
    if (w1) { showVoiceText(); return; }
    stopAudio(); settleUnverified(task.id, { listeningUnverified: true });
    next();
  };

  const recordSkip = (id: string) => {
    markReviewed();
    const s = useUserStore.getState();
    if (attempt) { s.recordTask(attempt, id, null, `${id}:skip`); s.settlePacketTask(attempt, id, 'skipped'); }
    if (!reviewing) update(id, { unverified: true });
  };
  const skipVoice = () => {
    if (!task) return;
    recordSkip(task.id);
    next();
  };

  const onSpoken = (answer: SpokenAnswer): string | null => {
    if (!task || task.type !== 'voice' || locked.current || (result && result.kind !== 'unverified' && !voiceRetry)) return null;
    if (task.situation) { answerSituation(answer.text, true); return null; }
    const graded = onlyFirst(gradeText(task, answer.text, true, partialOpts(task)), answer.text, true);
    if (graded.status === 'unknown' || graded.status === 'empty') {
      // A retry that is not recognised keeps the first verdict on screen.
      if (voiceRetry) { setNotice(lesson.notices.voiceUnknown); return null; }
      setResult({ kind: 'unverified', message: lesson.notices.voiceUnknown }); return null;
    }
    locked.current = true;
    if (voiceRetry) {
      // The first verdict stays recorded; the retry is practice and only updates the panel.
      setResult({ kind: 'single', graded }); setVoiceRetry(false); setCollapsed(false);
    } else { store(task.id, graded.status === 'correct' || graded.status === 'partial', true, graded.kind, graded.status === 'partial'); setResult({ kind: 'single', graded }); }
    if ((graded.status === 'correct' || graded.status === 'partial') && task.reply) { const reply = task.reply; if (reactTimer.current) clearTimeout(reactTimer.current); reactTimer.current = setTimeout(() => speak(reply), 350); } // cancelled when the card changes (resetCard)
    return null;
  };
  /** Situasiya cavabı (pilot u6d4_c08): one answer, spoken or typed (“Yazaraq cavab ver”, stored as writing). Typing is
   *  not Kömək: the help already used still counts. An answer with only some parts of the goal is held, not stored
   *  (“Bir hissə qaldı!” — not a mistake, not partial, not unverified); the next answer is graded with the held parts.
   *  The partner reacts only to a right or partial answer. */
  const answerSituation = (value: string, spoken: boolean) => {
    if (!task || task.type !== 'voice' || !task.situation) return;
    let text0 = value.trim();
    let graded = onlyFirst(gradeText(task, text0, spoken, partialOpts(task)), text0, spoken);
    if (held.length && graded.status !== 'correct' && graded.status !== 'partial') {
      const joined = joinSituation(task, held, text0, spoken, partialOpts(task));
      if (joined) { text0 = joined.text; graded = joined.graded; }
    }
    if (graded.status === 'unknown' || graded.status === 'empty') {
      // Not recognised: never a mistake. While a part is held (or in a practice retry) only the notice shows.
      if (held.length || voiceRetry) { setNotice(spoken ? lesson.notices.voiceUnknown : lesson.notices.unknown); return; }
      setResult({ kind: 'unverified', message: spoken ? lesson.notices.voiceUnknown : lesson.notices.unknown }); return;
    }
    setNotice('');
    if (!spoken) Keyboard.dismiss();
    if (!voiceRetry && isMissingPart(task, graded, text0)) {
      // The same part said again is not added twice (“Yes, please. Yes, please.”).
      const before = situationParts(task, held.join(' ')), now = situationParts(task, value);
      const adds = !held.length || now.some((p, i) => p.done && !before[i]?.done);
      const parts = adds ? [...held, value.trim()] : held;
      setHeld(parts); setSaid(parts.join(' ')); setResult({ kind: 'single', graded }); setCollapsed(false); return;
    }
    locked.current = true; setSaid(text0); setHeld([]);
    const ok = graded.status === 'correct' || graded.status === 'partial';
    if (voiceRetry) { setResult({ kind: 'single', graded }); setVoiceRetry(false); setCollapsed(false); }
    else {
      store(task.id, ok, spoken, graded.kind, graded.status === 'partial');
      if (!spoken && !reviewing) update(task.id, { written: true });
      setResult({ kind: 'single', graded });
    }
    const react = ok ? situationReply(task, text0) : undefined;
    setReaction(react ?? '');
    if (react) { if (reactTimer.current) clearTimeout(reactTimer.current); reactTimer.current = setTimeout(() => speak(react), 350); } // cancelled when the card changes (resetCard)
  };
  /** “Bir hissə qaldı!” → Davam et: the incomplete answer is the verdict (wrong, kind missing; it comes back in the retry). */
  const leaveMissingPart = () => {
    if (!task) return;
    locked.current = true; setHeld([]);
    if (practice.stage) { next(); return; } // practice: the first try is already stored
    const spoken = task.type === 'voice' && !typing;
    store(task.id, false, spoken, 'missing');
    if (task.type === 'voice' && typing && !reviewing) update(task.id, { written: true });
    next();
  };
  const onRecording = (recording: UnverifiedRecording) => {
    // A take that is not kept is deleted at once (review 17 Dec 2026: it was left on the phone).
    if (!task || locked.current || (result && result.kind !== 'unverified')) { dropTake(recording.uri); return; }
    // V2 S screens: the take is kept for “Özünü dinlə” (the one before it is deleted); other screens drop it at once.
    if (task.type === 'voice' && task.screen?.startsWith('S')) { if (take.current !== recording.uri) dropTake(take.current); take.current = recording.uri; setHasTake(true); }
    else dropTake(recording.uri);
    // Situasiya: in a practice retry or while a part is held nothing may be settled as unverified — only a notice.
    if (task.type === 'voice' && task.situation && (voiceRetry || held.length)) { setNotice('Səsin bu cihazda yoxlanmadı. Yenidən danış və ya “Davam et” seç.'); return; }
    setResult({ kind: 'unverified', recording: true, message: 'Səsin yazıldı, amma bu cihazda yoxlanmadı. Yenidən danışa və ya yoxlanmadan davam edə bilərsən.' });
  };

  const exit = useCallback(() => {
    if (voiceBusy) return;
    stopAudio();
    const leave = () => { if (onExit) onExit(); else router.replace('/(tabs)'); };
    if (showResult) { leave(); return; }
    Alert.alert('Dərsdən çıxırsan?', 'Bu dərsdəki irəliləyiş saxlanmayacaq.', [
      { text: 'Davam et', style: 'cancel' },
      { text: 'Çıx', style: 'destructive', onPress: () => { if (attempt) useUserStore.getState().abandonLesson(attempt); leave(); } },
    ]);
  }, [attempt, router, showResult, stopAudio, voiceBusy, onExit]);
  useFocusEffect(useCallback(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { exit(); return true; });
    return () => sub.remove();
  }, [exit]));

  const progress = showResult ? 1 : reviewing ? .9 + .1 * reviewStep / Math.max(1, queue.length) : .9 * index / Math.max(1, flow.length - 1);
  const reportContext = { lesson: lesson.id, card: current?.id ?? 'result', answer: task?.type === 'choice' ? choice : task?.type === 'two' ? JSON.stringify(two) : liveChatTask ? livePick : task?.type === 'drag' || task?.type === 'profile' ? JSON.stringify(pairs) : text };

  // ---------- Content ----------
  const imageSize = Math.max(120, Math.min(250, (viewport.h || height * .6) * .32));
  // The post-check sheet replaces the padded footer (edge to edge, own safe-area padding).
  const sheetUp = Boolean(!showResult && task && (result || liveWrong || (dlg?.st.done && !(dlg.st.outcome === 'skipped' && !dlg.st.practice)) || (s2 && s2Sheet(s2))));
  panelOpen.current = sheetUp && !collapsed;
  // W1 pilots: with no result panel the free height (pad) is inside the chat; W1.sekil's photo takes it first (never with a
  // picture smaller than art 1 — the pad is 0 whenever the card had to shrink).
  const chatFill = w1Fill && !panelOpen.current ? pad : 0;
  const photoGrow = task?.type === 'write' && task.screen === 'W1.sekil' && task.photo ? Math.min(PHOTO_GROW, chatFill) : 0;
  // While the result panel is open the V2 task lines and the chip row step aside (as over the L1 / W1 boards, owner 17 Dec 2026), so the
  // scene and the answer stand above the panel without scrolling (rule 9 / 25); pulling the panel down brings them back. S2 keeps
  // its line (its green confirmation stands in it).
  const linesAway = sheetUp && !collapsed && !s2;
  const body = (() => {
    if (showResult) return lesson.skillCheck ? <SkillCheckResult lesson={lesson} result={checkResult} /> : lesson.exam ? <ExamResult lesson={lesson} records={records} finish={finish} /> : <ResultView lesson={lesson} records={records} finish={finish} signalFrom={signalAtStart}
      extra={extra ? <ExtraOffer pick={extra} review={reviewMode} onTake={() => { stopAudio(); router.replace({ pathname: '/lesson/session', params: { id: 'review', keys: extra.taskIds.join(','), ...(onExit ? { from: 'plan' } : {}) } }); }} /> : null} />;
    if (!current) return null;
    if (current.type === 'intro') return <IntroView card={current} title={lesson.title} size={imageSize} />;
    if (current.type === 'stones') return <StonesReview pairs={current.pairs} goal={current.goal} onSpeak={t => speak(t, 0.85)}
      onDone={(missed, hit) => { const c = useCarryStore.getState(); missed.forEach(k => c.wordResult(k, false)); hit.forEach(k => c.wordResult(k, true)); next(); }} />;
    if (current.type === 'word') return <WordView card={current} onPlay={(t, r) => speak(t, r ?? 0.85)} onWord={setGloss} rate={rate} playing={playing} dense={dense} big={big} part={partOf}
      onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(current.word.split(/\s*·\s*/).join('. '), 0.85); }} />;
    if (current.type === 'explain') return <TeacherView card={current} onPlay={t => speak(t, 0.85)} playing={playing} onMeasure={onTvMeasure}
      part={split && partOf ? { from: split[page], to: split[page + 1] ?? current.sections.length, ...partOf } : undefined} />;
    if (current.type === 'teach') return <LearnView chip="Öyrən" title={current.title} lead={current.lead} phrases={current.phrases.map(p => p.en)} az={[...new Set(current.phrases.map(p => p.az))].join(' · ')} shortForm={current.shortForm}
      dialog={current.phrases.length > 2 ? current.phrases : undefined}
      structure={current.structure} notes={current.notes} example={current.example} scenes={current.scenes} onPlay={(t, r) => speak(t, r ?? 0.85)} onWord={setGloss}
      rate={rate} playing={playing} dense={dense} big={big} part={partOf} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(current.phrases.map(p => p.en).join('. '), 0.85); }} />;
    return taskView();
  })();

  function taskView() {
    if (!task) return null;
    const single = result?.kind === 'single' ? result.graded : undefined;
    // V2: a first wrong that leads to practice shows no right/wrong places (R1_08); a practice miss shows the right places.
    const practiceShown = result?.kind === 'single' && result.practice && single?.status !== 'correct';
    const hidePlaces = Boolean(single && single.status !== 'correct' && !(result?.kind === 'single' && result.practice) && offersPractice(task, practiceCtx));
    const v2Marks = (rows?: Record<string, 'correct' | 'wrong'>) => practiceShown && task.type === 'drag'
      ? Object.fromEntries(task.people.map(p => [p.id, 'correct' as const])) : hidePlaces ? undefined : rows;
    const fieldState = (status?: string) => status === 'correct' ? 'correct' as const : status === 'wrong' ? 'wrong' as const : undefined;
    const markOf = (status: string) => status === 'correct' ? 'correct' as const : status === 'wrong' ? 'wrong' as const : undefined;
    const repeat = task.type === 'voice' ? task.repeat : undefined;
    const spotsShown = task.type === 'choice' && Boolean(task.map || task.drawn || task.spots && sceneImage(task.scenes));
    const say = (t: string) => speak(t.replace(/…/g, ''), 0.85);
    // Options, tiles and samples: always the narrator (a character's voice on the right option gives it away, AGENTS 22).
    const sayN = (t: string) => speak(t.replace(/…/g, ''), 0.85, false, 'narrator');
    // Canlı söhbət “Sorry?”: in the voice of the turn's partner (one chat has several), passed, not looked up (AUDIT_3 §7).
    const sayAs = (t: string, who: Who, voice?: StrangerVoice) => speak(t, 0.85, false, voice ?? roleOfWho(who, genderContext(task)));
    // Tapping an English option reads it aloud (20 Nov 2026) — not in exams, and not in listening tasks, where it would give the answer away.
    const sayOption = (o: string) => !lesson.exam && !lesson.skillCheck && !listeningTask && /[A-Za-z]/.test(o) && !/[əğıöüçşƏĞİÖÜÇŞ]/.test(o) && o.split(/[^A-Za-z'’]+/).some(w => w && glossOf(w));
    // Bacarıq yoxlaması measures without help: no word meanings either.
    // Söz yaddaşı: a looked-up Lüğətim word comes back sooner (not a mistake; words not in Lüğətim change nothing).
    const lookUp = result || lesson.skillCheck ? undefined : (w: string) => { setGloss(w); setGlossRate(1); useWordMemoryStore.getState().peeked(w); if (freshHere.has(freshKey(w))) return; /* a highlighted new word is there to be learnt — not “Köməklə” (user, 8 Dec 2026) */ if (!peeked) { setPeeked(true); (attempt && useUserStore.getState().useHelp(attempt)); } };
    // Word tiles: punctuation is never a tile; the sentence's own end mark is added automatically.
    const tiles = task.type === 'write' && task.tiles ? task.tiles.filter(t => !/^[.,!?]+$/.test(t)) : undefined;
    const endMark = task.type === 'write' && task.tiles ? (task.rule.answers[0]?.match(/[.!?]$/)?.[0] ?? '') : '';
    const letters = task.type === 'write' ? task.letters : undefined;
    const pickLetters = (next: number[]) => {
      if (!letters) return;
      setPicked(next); setText(next.map(i => letters[i]).join(''));
      if (result?.kind === 'unverified') setResult(null);
    };
    const pickTiles = (next: number[]) => {
      if (!tiles) return;
      setPicked(next); setText(next.length ? joinTiles(next.map(i => tiles[i])) + endMark : '');
      if (result?.kind === 'unverified') setResult(null);
    };
    // “X deyir: “…”” in the task text becomes a speech bubble, so the quote is never a faint line.
    const lines = task.prompt.split('\n');
    const quoteAt = lines.findIndex(l => /“[^”]+”/.test(l) && /(deyir|yazır|soruşur|edir)\s*:/.test(l));
    const quote = quoteAt >= 0 ? lines[quoteAt].match(/“([^”]+)”/)![1] : undefined;
    const subject = quoteAt >= 0 ? lines[quoteAt].split(/\s/)[0] : '';
    // The mascot is the teacher (Müəllim izahı) — never a speaker in a task: the partner is İlora, Lamir or Tessa (5 Dec 2026).
    const partner = partnerOf(task);
    const quoteWho: Who = /^Qız/.test(subject) ? 'G' : /^Oğlan/.test(subject) ? 'B' : partner ?? 'other';
    // “Səhnəyə qoy”: the note's writer (“{F} kağıza yazıb: …”) shows their round face in the task card (user, 9 Dec 2026).
    const noteWriter = task.type === 'drag' && task.scene ? (task.prompt.match(/^\{([FGB])\}/)?.[1] as 'F' | 'G' | 'B' | undefined) : undefined;
    const clean = lines.map((l, i) => i === quoteAt ? l.replace(/\s*:\s*“[^”]+”/, '.').replace(/\.\.$/, '.') : l);
    const context = clean.length > 1 ? clean[0] : '';
    const instruction = clean.length > 1 ? clean.slice(1).join('\n') : clean[0];
    // Voice tasks: the counterpart's line is shown in a bubble (it is not listening evidence).
    const voiceBubble = task.type === 'voice' && audio && !repeat && !dlg;
    // Talking face pilot (16 Dec 2026, src/config/talkingPilot.ts): the speaker's face, mouth moving with the recording.
    // V2 S1 “Danış”: every S1 task with İlora, Lamir or Tessa talks with the face (S1_HAZIRLIQ §0).
    const s1 = task.type === 'voice' && isS1(task.screen);
    // S1.basla (Faza 1): the learner speaks first — no partner line before the answer, yet the partner's face is there
    // (it only answers, `reply`, in its own voice: the mouth follows that recording).
    const basla = task.type === 'voice' && task.screen === 'S1.basla';
    const s1Channel = s1 && task.type === 'voice' ? task.channel ?? 'face' : undefined;
    const talker = (voiceBubble || basla) && (TALKING_PILOT.has(task.id) || s1) && (task.speaker === 'G' || task.speaker === 'B' || task.speaker === 'F') ? task.speaker : undefined;
    // The line the partner's mouth follows: the reaction once it is said (its own recording), else the first line.
    const faceLine = reaction || audio || (task.type === 'voice' ? task.reply : undefined) || '';
    // The smile waits while the partner says the reaction, so the mouth moves with it (never a smile over speech).
    const faceSmile = single?.status === 'correct' && !(playing && Boolean(reaction));
    const talkNames = overheard ? `${overheard.people[0].label} və ${overheard.people[1].label}` : '';
    // Face to face at a table in a place (SPEAK_PLACE), for the two with a table pose or a pictured stranger
    // (SPEAK_STRANGER, no character of her own); otherwise the close face.
    // The card's version on screen (utils/screens/cardVersion: skill check, swapped, end-of-lesson retry).
    const sceneKey = isSecondVersion({
      hasReview: lesson.cards.some(c => c.id === task.id && 'review' in c && Boolean((c as { review?: unknown }).review)),
      checkVersion: lesson.skillCheck?.items.find(i => i.taskId === task.id)?.version, reviewing, swapped: swapped.has(task.id),
    }) ? `${task.id}@review` : task.id;
    const stranger = s1Channel === 'face' && voiceBubble && !task.speaker ? SPEAK_STRANGER[sceneKey] : undefined;
    const sitter = talker === 'G' || talker === 'B' ? talker : stranger;
    const place = s1Channel === 'face' && sitter && SPEAK_PLACE[sceneKey] ? TABLE_PLACE[SPEAK_PLACE[sceneKey]] : undefined;
    // S1: the partner's words stay hidden until the answer is checked (S1_HAZIRLIQ §0.3) or “Mətni göstər” — except a
    // line that teaches a new word here (AGENTS 14: the word is highlighted where it first appears, u6d4_c08 “Cheese?”).
    const teachesHere = Boolean(audio) && audio!.split(/[^\p{L}']+/u).some(w => w && freshHere.has(freshKey(w)));
    const partnerShown = !s1 || teachesHere || Boolean(result && result.kind !== 'unverified') || textShown;
    const bubbleText = voiceBubble ? audio! : quote;
    const bubbleWho: Who = voiceBubble ? partner ?? 'other' : quoteWho;
    // Who speaks, by name: the character, or the situation's person (“Kafe işçisi”) for someone without a character.
    const s1Name = bubbleWho === 'other' ? (task.type === 'voice' && task.situation?.who) || 'Danışan' : `{${bubbleWho}}`;
    // V2 screens draw the task text themselves (S1.basla has a partner and no line before the answer: never the old bubble).
    const mascotTalks = Boolean(partner) && !audio && !quote && !task.screen;
    // A WRITTEN quote (“mesajda yazır: …”) is a message, not speech (27 Nov 2026, rule 6): it is shown as a chat
    // with the sender's name and avatar — no ▶ and no sound wave.
    const written = quoteAt >= 0 && /(mesaj|yazır|yazıb|yazdı)/i.test(lines[quoteAt]);
    const quoteChat = written && quote ? { partner: quoteWho === 'G' ? '{G}' : quoteWho === 'B' ? '{B}' : quoteWho === 'F' ? '{F}' : 'Yeni tanış', from: quoteWho, lines: [{ from: quoteWho, text: quote }], reply: undefined as string | undefined } : undefined;
    const chat = task.type === 'write' ? task.chat ?? quoteChat : undefined;
    const scene = sceneImage(task.scenes);
    // No Kömək on match screens (Kim nə dedi?, Söhbəti sırala, Canlı söhbət) — user, 13 Nov & 9 Dec 2026.
    // Section exams measure without help: no Kömək at all.
    // No Kömək on “Səhnəyə qoy” either (user, 9 Dec 2026): a hint would translate the sentence and give the places away.
    const helpButton = !lesson.exam && !lesson.skillCheck && !sending && !repeat && !result && !liveWrong && !practice.stage && !(task.type === 'voice' && task.situation && voiceRetry) && task.type !== 'match' && !(task.type === 'drag' && task.scene) && (steps.length > 0 || listeningTask) ? <Capsule tone="soft" small align="flex-end" icon="bulb" label="Kömək" onPress={() => setHelpOpen(true)} /> : null;
    // S1: Kömək sits on the mic's right (v3/S1_plan “Yaz · Mikrofon · Kömək”); the row's right side shows the partner's
    // words on request instead (“Mətni göstər”, free: a speaking card is no listening evidence, the answer is still graded).
    const textBtn = s1 && !basla && !partnerShown && !result && !held.length ? <Capsule tone="soft" small align="flex-end" icon="doc" label="Mətni göstər" onPress={() => setTextShown(true)} /> : null;
    // S1.novbe compact (the fitting's “yığcam” step, 360×640): the scene above already shows both speakers, so the voice card
    // drops its avatar (its name then takes one line), and “Mətni göstər” moves beside the chip — the row under the voice card
    // (the “Sənin cavabın” placeholder + the button) goes, so the two people's scene keeps a readable size (audit-fit).
    const novbeDense = Boolean(overheard) && dense;
    const utilRight = s1 ? (novbeDense ? null : textBtn) : helpButton;
    const helpUnderAudio = Boolean(audio && !dlg && !voiceBubble && !repeat && !w1); // W1: Kömək is in the chat header
    // Speaking screens (25 Nov 2026): a utility row under the audio card — sample pill (Dərs 1–2) left, Kömək right.
    const voiceRow = task.type === 'voice' && !repeat;
    // Kömək sits beside the chip on every screen that has no other place for it (2 Dec 2026: one place, frees the bottom).
    const helpBelow = !helpUnderAudio && !voiceRow && !chat && !(task.type === 'two' && task.thread) && !(task.type === 'choice' && task.gap);
    // Chat, speaking and listening screens carry no picture (BIRTALK §5.3).
    // A form carries its picture as its own top (2 Dec 2026), so no separate picture there.
    // 3 Dec 2026 (user): a two-message chat (“İki mesaj yaz”, B1 D8) carries no picture either — it did not fit (43 pt).
    const noArt = (task.type === 'write' && (Boolean(chat) || Boolean(task.photo))) || (task.type === 'two' && Boolean(task.thread)) || task.type === 'voice' || listeningTask || (task.type === 'two' && Boolean(task.form) && Boolean(sceneImage(task.scenes)));
    // The model answer: the task's own sample, or (opened through Kömək) the first accepted answer.
    // Bug fixed 13 Nov: tasks without a written sample offered “Nümunəni göstər” but showed nothing.
    const sampleText = task.type === 'voice' && !task.repeat ? task.sample ?? (sampleShown ? task.rule.answers[0] : undefined) : undefined;
    const sampleVisible = Boolean(sampleText) && ((early && task.type === 'voice' && Boolean(task.sample)) || sampleShown);
    return <View style={[s.gap, snug && s.gapSnug, dense && s.gapDense, snug && dense && s.gapSnugDense]}>
      {!reviewing && carriedOf.has(task.id) ? <Chip label={carriedOf.get(task.id)!.startsWith('mix:') ? 'Əvvəlki bölmədən' : 'Keçən dərsdə səhv etmişdin'} /> : null}
      {reviewing ? <View style={{ gap: 6 }}><Chip label="Təkrar" />{reviewStep === 0 ? <Text style={ds.small}>{lesson.notices.review}</Text> : null}</View> : null}
      {/* The chip row steps aside with the task lines while the result panel is open (linesAway; the header keeps the progress). */}
      <View style={[{ gap: snug ? 2 : 4 }, linesAway && Boolean(task.screen) && { display: 'none' }]}>
        {/* Listening tasks: Kömək sits beside the chip, so the picture gets the room (28 Nov 2026, user: picture too small). */}
        {/* When the chip and “Kömək” do not fit side by side (17 Dec 2026: “DƏRS 1 · 1-Cİ HİSSƏ · DİNLƏMƏ” pushed Kömək
            half off every screen), Kömək becomes its round bulb and the chip drops its letter spacing; measured, not guessed:
            the chip's own width (an invisible copy) + the full Kömək's width (kept from its first layout) vs the row's. */}
        {/* S3: Kömək beside the chip, on a turn only — first the turn's hint, then its example (Nümunə: Köməklə). */}
        {dlg ? <View style={s.chipRow}><KindChip kind={kindOf(task, listeningTask).kind} icon={kindOf(task, listeningTask).icon} inRow />
            {!lesson.exam && !lesson.skillCheck && dlg.learnerTurn && (dlg.aux.help[dlg.learnerTurn.id] ?? 0) < 2 && !dlg.aux.typing
              ? <Capsule tone="soft" small align="center" icon="bulb" label={dlg.aux.help[dlg.learnerTurn.id] ? 'Nümunə' : 'Kömək'} onPress={dlg.help} disabled={playing} /> : null}</View>
          : s2 ? <View style={s.chipRow}><KindChip kind={kindOf(task, listeningTask).kind} icon={kindOf(task, listeningTask).icon} inRow />
            {!lesson.exam && !lesson.skillCheck && s2.st.phase === 'ask' && !s2.st.sampled && task.hint
              // The Kömək step is the task record's `help` too (store(): hintUsed 1, sampleShown 4 — only the example is Köməklə).
              ? <Capsule tone="soft" small align="center" icon="bulb" label={s2.st.helped ? 'Nümunə' : 'Kömək'} disabled={playing}
                onPress={() => { if (s2.st.helped) setSampleShown(true); else setHintUsed(true); s2.help(); }} />
              // After the question Kömək is gone, its room stays (the row's height, so the screen below does not move up).
              : !lesson.exam && !lesson.skillCheck && task.hint ? <View style={{ opacity: 0 }} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                <Capsule tone="soft" small align="center" icon="bulb" label="Kömək" onPress={() => {}} /></View> : null}</View>
          : novbeDense && textBtn ? <View style={s.chipRow}><KindChip kind={kindOf(task, listeningTask).kind} icon={kindOf(task, listeningTask).icon} inRow /><View style={{ flexShrink: 0 }}>{textBtn}</View></View>
          : helpButton && (helpUnderAudio || helpBelow) ? <View style={s.chipRow} onLayout={e => setChipFit(f => ({ ...f, row: e.nativeEvent.layout.width }))}>
            <View pointerEvents="none" aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={s.chipMeasure}
              onLayout={e => { const width = e.nativeEvent.layout.width, of = task.id; setChipFit(f => ({ ...f, chip: width, chipOf: of })); }}><KindChip kind={kindOf(task, listeningTask).kind} icon={kindOf(task, listeningTask).icon} short /></View>
            <KindChip kind={kindOf(task, listeningTask).kind} icon={kindOf(task, listeningTask).icon} tight={helpTight} inRow />
            <View onLayout={e => { const width = e.nativeEvent.layout.width; if (!helpTight) setChipFit(f => (f.help === width ? f : { ...f, help: width })); }}>
              <Capsule tone="soft" small align="center" icon="bulb" label="Kömək" iconOnly={helpTight} onPress={() => setHelpOpen(true)} /></View></View>
          // V2 practice try (R1_09): a grey “Məşq” mark beside the chip — this answer changes nothing.
          : practice.stage ? <View style={[s.chipRow, { justifyContent: 'flex-start' }]}><KindChip kind={kindOf(task, listeningTask).kind} icon={kindOf(task, listeningTask).icon} />
            <View style={s.practiceTag} accessibilityLabel="Məşq: nəticən dəyişmir"><Text style={s.practiceTagText}>MƏŞQ</Text></View></View>
          : <KindChip kind={kindOf(task, listeningTask).kind} icon={kindOf(task, listeningTask).icon} />}
        {task.screen ? null : <Text accessibilityRole="header" style={[ds.title, snug && s.titleSnug]}>{accentTitle(callTask ? 'Zəng' : liveChatTask ? 'Canlı söhbət' : sceneTitleWithoutPicture(task) ?? task.title)}</Text>}
      </View>
      {/* Task line (25 Nov 2026): one crisp slate subtitle under the title on every task screen — no framed box. */}
      {/* Matching screens show only the instruction (user, 25 Nov 2026): the situation line adds nothing there. */}
      {/* Plain matching screens show no task line (3 Dec 2026, user): the title and the “Mənasını seç...” slot say it. */}
      {/* Compact “Söhbəti sırala” (3 Dec 2026, screen check 17–98 pt): its fixed instruction line goes, like plain matching. */}
      {/* Canlı söhbət / Zəng: hide SituationCard once ResultPanel is up so the chat/call fits 360×640. Dense LiveChat keeps the
          situation (context line only) on turn 1, so the learner always reads it; from turn 2 on the chat itself carries it. */}
      {/* V2 (Qərar 9, 16 Dec 2026): plain text under the chip — situation (slate), then what to do (bold ink); no title, no card. */}
      {/* Owner (17 Dec 2026, Codex L1-Q4 / L1_plan 5.1): while the result panel is up over a rising board (L1, W1 chat) the two
          lines are gone entirely — never half under the header; they come back when the panel is pulled down or practice starts. */}
      {task.screen && (chatUp || dlg?.aux.started || linesAway) ? null : task.screen ? <View>{clean.map((l, i) => s2 && i === clean.length - 1 ? <S2DoLine key={i} t={s2} text={l} style={[s.v2Line, s.v2Do]} /> : <Text key={i} style={[s.v2Line, i === clean.length - 1 && s.v2Do]}>{l}</Text>)}</View>
        : (liveChatTask && ((dense && liveTurn > 0) || Boolean(liveWrong) || Boolean(result))) || (callTask && Boolean(result)) || (task.type === 'voice' && Boolean(task.situation) && result?.kind === 'single') || (task.type === 'match' && ((task.mode !== 'order' && task.mode !== 'reply') || (tight && task.mode === 'order' && !task.gaps)) && !mascotTalks) ? null : mascotTalks ? <SayBubble who={partner!} text={instruction} /> : <SituationCard lines={task.type === 'match'
        ? [task.mode === 'order' ? (task.gaps ? 'Boşluğa toxun, sonra sözü seç.' : 'Balonlara toxun, söhbəti sıraya düz.')
          : task.mode === 'reply' ? (context || 'Hər suala uyğun cavabı seç.') : 'İfadəyə toxun, sonra mənasını seç.']
          .concat(task.type === 'match' && task.mode === 'reply' && context && !dense ? ['Hər suala uyğun cavabı seç.'] : []) : clean} dense={dense}
        who={noteWriter ? <Avatar who={noteWriter} size={34} /> : undefined} />}
      {mascotTalks && context ? <SituationCard lines={[context]} /> : null}
      {/* Work area at its natural height; the free space (pad) goes above it, so it sits in the middle (29 Nov 2026). */}
      <View style={[s.work, snug && s.workSnug, dense && s.workDense, snug && dense && s.workSnugDense, pad > 0 && !chatFill && !(scene && !spotsShown && !noArt) && { marginTop: pad }]}>
      {noArt ? null : scene && !spotsShown ? <View style={{ marginVertical: (band.current = true, Math.floor(pad * 2 / 3)) }}><ScenePicture source={scene} wide={fitNow.wide && !keyboardOpen} /></View> : !spotsShown ? <ImageSlot scenes={task.scenes} /> : null}
      {/* No band: the work area's top pad already centres the card; the face takes only its own height (review, 16 Dec 2026). */}
      {dlg ? <S3Stage t={dlg} playing={playing} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; dlg.replay(); }}
          recording={voiceBusy} small={dlg.st.done && !collapsed} keyboard={keyboardOpen} /> : null}
      {dlg && dlg.aux.typing && !dlg.st.done ? <View style={{ gap: 6 }}>
        <Field value={dlg.aux.text} placeholder="Cavabını ingiliscə yaz" label="Yazılı cavab" onChange={v => dlg.setAux({ text: v, msg: '' })}
          onSend={() => dlg.answer(dlg.aux.text, false)} sendDisabled={!dlg.aux.text.trim() || dlg.st.phase !== 'learner'} />
        <Text style={[ds.small, { textAlign: 'center' }]}>{dlg.aux.msg || 'Yazılı cavab danışıq kimi sayılmır.'}</Text>
      </View> : null}
      {s2 ? <S2Stage t={s2} playing={playing} recording={voiceBusy} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; s2.replay(); }} keyboard={keyboardOpen} /> : null}
      {s2 && s2.aux.typing && s2.st.phase === 'ask' && !s2.st.wrongPanel ? <View style={{ gap: 6 }}>
        <Field value={s2.aux.text} placeholder="Sualını ingiliscə yaz" label="Yazılı sual" onChange={v => s2.setAux({ text: v, msg: '' })}
          onSend={s2.send} sendDisabled={!s2.aux.text.trim()} />
        <Text style={[ds.small, { textAlign: 'center' }]}>{s2.aux.msg || 'Yazılı sual danışıq kimi sayılmır.'}</Text>
      </View> : null}
      {s2 ? <S2NoteField t={s2} /> : null}
      {overheard && s1Channel === 'face' ? <TableTwo arts={[overheard.people[0].art, overheard.people[1].art]} voices={[overheard.people[0].voice, overheard.people[1].voice]}
          lines={[reaction || overheard.people[0].line, overheard.people[1].line]} playing={playing} smile={faceSmile} place={TABLE_PLACE[overheard.place]} keyboard={keyboardOpen} />
        : place && sitter ? <TableFace who={sitter} text={s1 ? faceLine : audio!} playing={playing} smile={s1 ? faceSmile : single?.status === 'correct'} place={place} keyboard={keyboardOpen} listening={voiceBusy} />
        : talker && !keyboardOpen && s1Channel !== 'phone' ? <TalkingFace who={talker} text={s1 ? faceLine : audio!} playing={playing} smile={s1 ? faceSmile : single?.status === 'correct'} video={s1Channel === 'video'} /> : null}
      {/* S1.novbe: the talk at the table as one voice card (▶ plays both lines again); its words only after the check or
          “Mətni göstər”, each line under the speaker's name. */}
      {overheard ? <AudioPanel playing={playing} onPlay={playTalk} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; playTalk(); }}
        avatar={novbeDense ? undefined : <Avatar who={bubbleWho} size={48} />} name={partnerShown ? undefined : talkNames} sub={partnerShown ? talkNames : CHANNEL_LABEL.face}
        title={partnerShown ? <View style={{ gap: 2 }}>{overheard.people.map(p => <Text key={p.label} style={s.talkLine}><Text style={s.talkWho}>{resolveNames(p.label)}: </Text>
          <TapText text={p.line} style={s.talkLine} onWord={lookUp} /></Text>)}</View> : undefined}
        seconds={Math.round(overheard.people.map(p => p.line).join(' ').split(/\s+/).filter(Boolean).length * 0.55 / 0.85 + 1.2)} /> : null}
      {/* S1.sekil (Faza 2 C): the picture only the learner has, above the call — the marks they read out. Under a wrong
          answer's panel it goes (the panel shows the right marks; at 360×640 the card no longer fit without scrolling);
          it comes back when the panel is pulled down or on the next try. */}
      {s1 && task.type === 'voice' && task.shown && !(single && single.status !== 'correct' && !collapsed) ? <S1Shown shown={task.shown} label={`Şəkil: ${task.shown.marks.join(' ')}`} /> : null}
      {/* S1 phone call (owner's S1 task, 17 Dec 2026): no face — the shared call card; its words only after the check. */}
      {voiceBubble && s1Channel === 'phone' ? <CallPanel playing={playing} heard onPlay={() => speak(audio!, 0.85)} rate={rate}
        onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(audio!, 0.85); }}
        avatar={<Avatar who={bubbleWho} size={dense ? 48 : 76} />} name={`{${bubbleWho}}`} kindLabel={CALL_KIND_LABEL.phone}
        seconds={Math.round(audio!.split(/\s+/).filter(Boolean).length * 0.55 / 0.85 + 0.6)}
        transcript={partnerShown ? <TapText text={audio!} style={s.callTranscriptText} onWord={lookUp} /> : undefined} />
        : voiceBubble ? <AudioPanel playing={playing} onPlay={() => speak(audio!, 0.85)} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(audio!, 0.85); }}
        avatar={<Avatar who={bubbleWho} size={48} face={stranger} label={stranger ? s1Name : undefined} />} title={partnerShown ? <TapText text={audio!} style={s.audioLine} onWord={lookUp} /> : undefined}
        name={s1 && !partnerShown ? s1Name : undefined}
        sub={s1 ? (partnerShown ? s1Name : CHANNEL_LABEL[s1Channel ?? 'face']) : task.type === 'voice' && task.situation ? task.situation.who : bubbleWho === 'other' ? 'Danışan' : `{${bubbleWho}}`} seconds={Math.round(audio!.split(/\s+/).filter(Boolean).length * 0.55 / 0.85 + 0.6)} />
        : quoteChat && task.type !== 'write' ? <ChatThread partner={quoteChat.partner} from={quoteChat.from} lines={quoteChat.lines} mine="" placeholder="" onWord={lookUp} />
        : bubbleText && !quoteChat ? <SayBubble who={bubbleWho} text={bubbleText} onWord={listeningTask ? undefined : lookUp} playing={playing} onPlay={() => speak(bubbleText, 0.85)} /> : null}
      {audio && !voiceBubble && !repeat && callTask && task.type === 'choice' && task.callKind ? (() => {
        const caller = callSpeaker(task);
        const callChecked = Boolean(result && result.kind !== 'unverified');
        return <CallPanel playing={playing} heard={heard} onPlay={() => speak(audio, 0.85, listeningTask)} rate={rate}
          onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(audio, 0.85, listeningTask); }}
          avatar={<Avatar who={caller.who} size={dense ? 48 : 76} />} name={caller.name} kindLabel={CALL_KIND_LABEL[task.callKind]}
          seconds={Math.round(audio.split(/\s+/).filter(Boolean).length * 0.55 / 0.85 + 0.8)}
          transcript={callChecked && !textVisible ? <TapText text={audio} style={s.callTranscriptText} onWord={lookUp} /> : undefined} />;
      })() : null}
      {/* L1 “Qeyd et” (Faza 2): the line is heard in a video, the subtitle strip shows what the learner types. */}
      {audio && task.type === 'write' && task.caption ? <CaptionBoard task={{ ...task, caption: task.caption }} line={audio} typed={text} playing={playing} heard={heard}
        onPlay={() => speak(audio, 0.85, listeningTask)} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(audio, 0.85, listeningTask); }} /> : null}
      {audio && !dlg && !voiceBubble && !repeat && !callTask && !w1 && !(task.type === 'write' && task.caption) && !(task.type === 'choice' && task.hotspots) ? <AudioPanel playing={playing} onPlay={() => speak(audio, 0.85, listeningTask)} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(audio, 0.85, listeningTask); }}
        avatar={<Avatar who={task.heard?.who ?? quoteWho} size={48} />} sub={task.heard?.sub ?? listenChannel(task.prompt)}
        name={task.heard ? task.heard.name ?? (task.heard.who === 'other' ? 'Dostun' : `{${task.heard.who}}`) : quoteWho === 'other' ? 'Dostun' : `{${quoteWho}}`}
        seconds={Math.round((audio ?? '').split(/\s+/).filter(Boolean).length * 0.55 / 0.85 + 0.8)} /> : null}
      {callTask && task.type === 'choice' && task.callReact && single?.status === 'correct' ? (
        <View style={[s.callReact, shadow]}>
          <Avatar who={task.callReact.who} size={dense ? 30 : 34} />
          <View style={{ flex: 1, minWidth: 0 }}>
            {speakerLabel(task.callReact.who) ? <Text style={s.callReactWho}>{speakerLabel(task.callReact.who)}</Text> : null}
            <Text style={s.callReactText}>{task.callReact.text}</Text>
          </View>
          <SoundButton soft size={28} label={`Dinlə: ${task.callReact.text}`} onPress={() => say(task.callReact!.text)} />
        </View>
      ) : null}
      {soundError && !textShown ? <Card style={{ gap: 10 }}><Text style={ds.body}>{lesson.notices.soundFailed}</Text>
        <View style={s.row}><Capsule small icon="retry" label="Yenidən dinlə" onPress={() => { const firstOn = (give || tap) && task.type === 'choice' ? runList?.find(p => !narrowed || (fewerOptions(task) ?? task.options).includes(p.label)) : prepLines?.[0]; if (giveLast.current) playGive(giveLast.current); else if (firstOn) playGive(firstOn); else speak(audio!, 0.85, true); }} /><Capsule small icon="doc" label="Mətnlə davam et" onPress={() => { setTechnical(true); setTextShown(true); setTextVisible(true); }} /></View></Card> : null}
      {textVisible && audio && listeningTask ? <Pressable accessibilityRole="button" accessibilityHint="Mətni gizlətmək üçün toxun" onPress={() => setTextVisible(false)} style={s.transcript}>
        <Text style={s.transcriptText}>{nameSlot(audio)}</Text>
        <Text style={ds.small}>Audio mətnini görürsən. Bu hissədə dinləmə yoxlanmadı.</Text>
      </Pressable> : null}
      {voiceRow && !dlg && !s2 && (sampleVisible || utilRight) ? <View style={s.utilRow}>
        {sampleVisible && sampleText ? <Pressable accessibilityRole="button" accessibilityLabel={`Nümunə: ${nameSlot(sampleText)}. Dinlə`} onPress={() => sayN(sampleText)} style={({ pressed }) => [s.samplePill, pressed && { opacity: .8 }]}>
          <Text style={s.sampleLabel}>Nümunə:</Text><Text style={s.sampleText}>{nameSlot(sampleText)}</Text><SoundIcon size={16} color={d.purple} />
        </Pressable> : task.type === 'voice' && task.situation && !result && !held.length && !novbeDense ? <WaitBubble /> : <View />}
        {utilRight}
      </View> : null}
      {repeat && audio ? <><AudioPanel playing={playing} onPlay={() => speak(audio, 0.85)} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(audio, 0.85); }} /><PhraseCard text={audio} stress={repeat.stress} note={repeat.note} reading={repeat.reading} /></> : null}
      {task.type === 'choice' && task.gap && task.dialog ? <View style={{ gap: dense ? 4 : 10 }}>{task.dialog.map((l, i) => <SayBubble key={i} who={l.from} text={l.text} onPlay={() => say(l.text)} onWord={lookUp} />)}</View> : null}
      {task.type === 'choice' && task.gap ? <GapSentence speaker={task.gap.speaker} before={task.gap.before} after={task.gap.after} options={task.options} value={choice} onSay={lesson.exam || lesson.skillCheck ? undefined : sayN}
        pieces={gapDone ? gapPieces(task.gap.before, task.answer, task.gap.after) : undefined} lit={lit?.card === task.id ? lit.index : -1}
        onReplay={gapDone ? () => playPieces(task.id, gapPieces(task.gap!.before, task.answer, task.gap!.after)) : undefined}
        onHelp={helpButton && !helpUnderAudio ? () => setHelpOpen(true) : undefined}
        disabled={Boolean(result && result.kind !== 'unverified')} mark={single ? markOf(single.status) : undefined}
        onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.map ? <CountryMap map={task.map} options={task.options} value={choice} disabled={Boolean(result && result.kind !== 'unverified')}
        mark={single ? markOf(single.status) : undefined} onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.drawn ? <DrawnScene drawn={task.drawn} value={choice} disabled={Boolean(result && result.kind !== 'unverified')}
        mark={single ? markOf(single.status) : undefined} onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && spotsShown && !task.map && !task.drawn ? <SceneSpots scenes={task.scenes} spots={task.spots!} value={choice} disabled={Boolean(result && result.kind !== 'unverified')}
        mark={single ? markOf(single.status) : undefined} onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.hotspots ? <SpotBoard spots={task.hotspots} value={choice} playing={playing} heard={heard}
        onPlay={() => { if (audio) speak(audio, 0.85, listeningTask); }} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; if (audio) speak(audio, 0.85, listeningTask); }} shown={(narrowed && fewerOptions(task)) || task.options}
        mark={single ? (single.status === 'correct' ? 'correct' : single.status === 'wrong' && !practiceShown ? 'wrong' : undefined) : undefined}
        rightMark={practiceShown || (single?.status === 'wrong' && !hidePlaces) ? task.answer : undefined} disabled={Boolean(result && result.kind !== 'unverified')}
        onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.sheet ? <OrderSheet sheet={task.sheet} options={task.options} ticked={sheetPicks(choice)} marks={single?.rows} disabled={Boolean(result && result.kind !== 'unverified')}
        onToggle={o => { const now = sheetPicks(choice); setChoice((now.includes(o) ? now.filter(x => x !== o) : [...now, o]).join(SHEET_SEP)); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.menu ? <MenuBoard options={task.options} value={choice} mark={single ? markOf(single.status) : undefined} disabled={Boolean(result && result.kind !== 'unverified')}
        onPick={o => { if (sayOption(o)) sayN(o); setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'match' && task.mode === 'reply' ? (
        <LiveChat task={task} turn={liveTurn} done={liveDone} pick={livePick} wrong={liveWrong} wrongReact={liveWrongReact}
          finished={Boolean(result && result.kind !== 'unverified')} onPick={o => { setLivePick(o); setNotice(''); }} onSay={say} onSayReact={sayAs} onWord={lookUp} />
      ) : null}
      {task.type === 'match' && task.mode !== 'reply' ? <MatchBoard task={task} pairs={pairs} active={activeRow} disabled={Boolean(result)} marks={single?.rows} onSay={say} dense={dense}
        onSayN={lesson.exam || lesson.skillCheck ? undefined : sayN}
        onActive={en => { setActiveRow(en); if (pairs[en]) setPairs(p => { const { [en]: _gone, ...rest } = p; return rest; }); setNotice(''); }}
        onPlace={az => { const target = activeRow && !pairs[activeRow] ? activeRow : task.rows.find(r => !pairs[r.en])?.en; if (!target) return;
          setPairs(p => ({ ...p, [target]: az })); setNotice(''); setActiveRow(task.rows.find(r => r.en !== target && !pairs[r.en])?.en ?? ''); }} /> : null}
      {/* V2 W1.xeber: the message seen in another chat stays above the chat the learner writes in. */}
      {task.type === 'write' && task.relay ? <RelayCard relay={task.relay} onWord={lookUp} /> : null}
      {chat ? <ChatThread partner={chat.partner} from={chat.from} lines={chat.lines} onSay={say} onSayMine={sayN} onWord={lookUp} placeholder={tiles ? 'Sözlərə toxun…' : 'Sənin cavabın…'}
        // V2 W1.sesli: the voice message is the chat's first message; its words show only after the answer (W1_06).
        note={task.type === 'write' && task.screen === 'W1.sekil' && task.photo ? <PhotoCard photo={task.photo} mine grow={photoGrow} /> : w1 && audio ? <AudioPanel playing={playing} onPlay={() => speak(audio, 0.85, hearFirst)} rate={rate} onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; speak(audio, 0.85, hearFirst); }}
          // No avatar or name in the card: the chat header already shows who sent it (the row was cut off at 360–390 pt).
          name={chat.partner} sub="Səsli mesaj" seconds={Math.round(audio.split(/\s+/).filter(Boolean).length * 0.55 / 0.85 + 0.8)}
          // Its words: after the check, or at once with “İndi dinləyə bilmirəm” / “Mətnlə davam et” (then a note says so).
          title={(result && result.kind !== 'unverified') || textShown ? <View style={{ gap: 2 }}><TapText text={audio} style={s.audioLine} onWord={lookUp} />
            {textShown ? <Text style={ds.small}>Mətn göstərildi. Dinləmə qiymətləndirilmir.</Text> : null}</View> : undefined} /> : undefined}
        // A practice miss is not marked red: the grey panel shows an example instead.
        // “Bir hissə qaldı”: the held message stays in the chat (sent, unmarked) and gets the verdict with the second one.
        face={'face' in chat ? chat.face : undefined} group={'group' in chat ? chat.group : undefined} fill={chatFill - photoGrow} earlier={wHeld.length ? wHeld : undefined}
        // W1: the bubble ▶ reads the sentence as it should be (accepted spelling slips fixed) — it replaces the mint card.
        // A partial slip (“Im” → “I'm”) is read fixed too; the panel keeps its fix card.
        // Text help turns a wrong answer into “unknown” (never a listening error): it is still not read aloud.
        missed={single?.status === 'wrong' || (textHelpActive && single?.status === 'unknown')}
        sayAs={w1 ? m => fixSpelling(m, [...(single?.spellingCorrections ?? []), ...(single?.status === 'partial' && single.fix ? [{ before: single.fix.mine, after: single.fix.right }] : [])]) : undefined}
        mine={text} mark={single && !practiceShown && !(result?.kind === 'single' && result.missing) ? markOf(single.status) : undefined} partial={single?.status === 'partial'} help={helpButton}
        sent={Boolean(result && result.kind !== 'unverified' && !(result.kind === 'single' && result.missing))} posted={chatPosted && result?.kind !== 'unverified'} reply={chat.reply}
        chips={tiles ? <PickedChips tiles={tiles} picked={picked} disabled={locked.current} placeholder="Sözlərə toxun…" onRemove={i => pickTiles(picked.filter(x => x !== i))}
          extra={emoji ? { label: emoji, onRemove: () => setEmoji('') } : undefined} /> : undefined}>
        {tiles ? <TileTray tiles={tiles} picked={picked} disabled={locked.current} onSay={sayN} onPick={i => pickTiles([...picked, i])}
          extra={task.type === 'write' && task.emoji ? <EmojiKeys emoji={task.emoji} value={emoji} disabled={locked.current} onPick={setEmoji} /> : undefined} /> : null}
      </ChatThread> : null}
      {/* Tile task without a chat (e.g. “Mesaj yaz”): the picked words and the tray are the whole screen (20 Nov 2026). */}
      {task.type === 'write' && task.photo && task.screen !== 'W1.sekil' ? <PhotoCard photo={task.photo} /> : null}
      {task.type === 'write' && tiles && !chat ? <View style={{ gap: dense ? 8 : 16 }}>
        <View style={[s.transcript, dense && { padding: 8 }]}><PickedChips tiles={tiles} picked={picked} disabled={locked.current} placeholder="Sözlərə toxun…" onRemove={i => pickTiles(picked.filter(x => x !== i))} /></View>
        <TileTray tiles={tiles} picked={picked} disabled={locked.current} onSay={sayN} onPick={i => pickTiles([...picked, i])} />
      </View> : null}
      {task.type === 'drag' && task.scene ? <ScenePlaceBoard task={task} placed={pairs} marks={single?.rows} disabled={Boolean(result && result.kind !== 'unverified')}
        onSay={o => { if (sayOption(o)) sayN(o); }} onChange={p => { setPairs(p); setNotice(''); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'drag' && task.boxes ? <SortBoard task={task} placed={pairs} marks={single?.rows} disabled={Boolean(result && result.kind !== 'unverified')}
        onSay={o => { if (sayOption(o)) sayN(o); }} onChange={p => { setPairs(p); setNotice(''); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'drag' && task.guests ? <NotesBoard task={task} placed={pairs} marks={v2Marks(single?.rows)} disabled={Boolean(result && result.kind !== 'unverified')}
        fixed={placeShown ? task.helpPlace : undefined} meanings={meaningShown ? Object.fromEntries(task.chips.map(c => [c, meaningOf(c) ?? ''])) : undefined} mixed={practice.stage > 0}
        onChange={p => { setPairs(p); setNotice(''); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.chatPick?.post ? <PostReplyBoard task={task} choice={choice} shown={(narrowed && fewerOptions(task)) || task.options}
        mark={single ? (single.status === 'correct' || practiceShown ? 'correct' : single.status === 'wrong' ? 'wrong' : undefined) : undefined}
        rightMark={practiceShown || (single?.status === 'wrong' && !hidePlaces) ? task.answer : undefined} disabled={Boolean(result && result.kind !== 'unverified')}
        onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.lastPick ? <LastPickBoard task={task} choice={choice} shown={(narrowed && fewerOptions(task)) || task.options}
        mark={single ? (single.status === 'correct' || practiceShown ? 'correct' : single.status === 'wrong' ? 'wrong' : undefined) : undefined}
        rightMark={practiceShown || (single?.status === 'wrong' && !hidePlaces) ? task.answer : undefined} disabled={Boolean(result && result.kind !== 'unverified')}
        onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.chatPick && !task.chatPick.post ? <ChatPickBoard task={task} choice={choice} shown={(narrowed && fewerOptions(task)) || task.options}
        mark={single ? (single.status === 'correct' || practiceShown ? 'correct' : single.status === 'wrong' ? 'wrong' : undefined) : undefined} disabled={Boolean(result && result.kind !== 'unverified')}
        onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'drag' && !task.scene && !task.boxes && !task.guests ? <DragBoard task={task} placed={pairs} marks={single?.rows} disabled={Boolean(result && result.kind !== 'unverified')}
        onSay={o => { if (sayOption(o)) sayN(o); }} onChange={p => { setPairs(p); setNotice(''); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'profile' ? <ProfileCard task={task} values={pairs} marks={single?.rows} notes={single?.notes} disabled={Boolean(result && result.kind !== 'unverified')}
        onSay={o => { if (sayOption(o)) sayN(o); }} onChange={p => { setPairs(p); setNotice(''); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.give ? <GiveBoard task={{ ...task, give: task.give }} choice={choice} shown={(narrowed && fewerOptions(task)) || task.options}
        heard={giveHeard} speaking={playing ? giveOn : ''} onPlay={p => { endAll(); playGive(p); }} rate={rate}
        all={giveAll} onAll={playAll}
        onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; if (giveAll) { endAll(); const run = allRun.current; setGiveAll(true); stepAll(run, allAt.current); } else if (giveLast.current) playGive(giveLast.current); }}
        // The lines open after a checked answer — not after a first wrong that leads to practice (L1_08) — or with “Mətni göstər”.
        revealed={textShown || Boolean(result && result.kind !== 'unverified' && !hidePlaces)} // “Thanks!” stands in the target's own bubble exactly while its sound plays (any speed), then their line comes back.
        reaction={giveRight && giveReact && playing && giveOn === task.answer ? task.give.thanks : undefined}
        // The right one is marked after a practice miss, and after a wrong answer where no practice comes (retry round, review).
        rightMark={practiceShown || (single?.status === 'wrong' && !hidePlaces) ? task.answer : undefined} disabled={Boolean(result && result.kind !== 'unverified')}
        onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.prepare ? <PrepareBoard task={{ ...task, prepare: task.prepare }} picks={sheetPicks(choice)} shown={(narrowed && fewerOptions(task)) || task.options}
        heard={prepLines?.filter(l => giveHeard.includes(l.label)).map(l => +l.label.slice(1)) ?? []}
        speakingLine={playing && giveOn.startsWith('#') && giveOn !== '#thanks' ? +giveOn.slice(1) : -1} rate={rate}
        all={giveAll} onAll={playAll}
        onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; if (giveAll) { endAll(); const run = allRun.current; setGiveAll(true); stepAll(run, allAt.current); } else if (giveLast.current) playGive(giveLast.current); }}
        revealed={textShown || Boolean(result && result.kind !== 'unverified' && !hidePlaces)}
        reaction={giveRight && giveReact && playing && giveOn === '#thanks' ? task.prepare.thanks.text : undefined}
        marks={v2Marks(single?.rows)}
        rightMark={practiceShown || (single?.status === 'wrong' && !hidePlaces) ? task.prepare.answers : undefined} disabled={Boolean(result && result.kind !== 'unverified')}
        onToggle={o => { const now = sheetPicks(choice); setChoice((now.includes(o) ? now.filter(x => x !== o) : task.options.filter(x => x === o || now.includes(x))).join(SHEET_SEP)); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'choice' && task.tap ? <TapBoard task={{ ...task, tap: task.tap }} choice={choice} shown={(narrowed && fewerOptions(task)) || task.options}
        heard={giveHeard} speaking={playing ? giveOn : ''} onPlay={m => { const p = tapLines?.find(l => l.label === m.label); if (p) { endAll(); playGive(p); } }} rate={rate}
        all={giveAll} onAll={playAll}
        onRate={() => { const n = nextOf(rate); setRate(n); rateRef.current = n; if (giveAll) { endAll(); const run = allRun.current; setGiveAll(true); stepAll(run, allAt.current); } else if (giveLast.current) playGive(giveLast.current); }}
        revealed={textShown || Boolean(result && result.kind !== 'unverified' && !hidePlaces)} reacted={giveRight}
        mark={single ? (single.status === 'correct' ? 'correct' : single.status === 'wrong' && !practiceShown ? 'wrong' : undefined) : undefined}
        rightMark={practiceShown || (single?.status === 'wrong' && !hidePlaces) ? task.answer : undefined} disabled={Boolean(result && result.kind !== 'unverified')}
        onPick={o => { setChoice(o); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {(task.type === 'choice' && !task.gap && !spotsShown && !task.sheet && !task.menu && !task.chatPick && !task.give && !task.prepare && !task.lastPick && !task.tap && !task.hotspots) ? <View style={[s.gap, dense && s.gapDense, dense && callTask && { gap: 5 }]}>{((narrowed && fewerOptions(task)) || task.options).map(o => <ChoiceOption key={o} label={o} selected={choice === o} disabled={Boolean(result && result.kind !== 'unverified')} compact={dense && callTask}
        renderLabel={freshHere.size && o.split(/\s+/).some(w => freshHere.has(freshKey(freshBare(w)))) ? st => <TapText text={o} style={st} onWord={lookUp} freshOnly /> : undefined}
        state={single ? (choice === o ? (single.status === 'correct' ? 'correct' : single.status === 'wrong' ? 'wrong' : undefined) : single.status === 'wrong' && o === task.answer ? 'correct' : undefined) : undefined}
        onPress={() => { if (sayOption(o)) sayN(o); setChoice(o); if (result?.kind === 'unverified') setResult(null); }} />)}</View> : null}
      {task.type === 'write' && task.keypad ? <PhoneKeypad label={task.placeholder} value={text} disabled={locked.current} mark={single ? markOf(single.status) : undefined}
        onChange={v => { setText(v.replace(/\D/g, '')); if (result?.kind === 'unverified') setResult(null); }} /> : null}
      {task.type === 'write' && letters ? <LetterBoard letters={letters} picked={picked} length={task.rule.answers[0]?.length ?? 4} disabled={locked.current}
        mark={single ? markOf(single.status) : undefined} onPick={i => pickLetters([...picked, i])} onRemove={i => pickLetters(picked.filter(x => x !== i))} /> : null}
      {/* Option C: once a chat answer is checked the empty box and ↑ go; “Qalanını yaz”, a retry or “Yoxlanmadı” bring it back. */}
      {task.type === 'write' && !task.tiles && !task.keypad && !letters && !(chat && result && result.kind !== 'unverified') ? <Field onSubmit={() => { if (text.trim() && !(hearFirst && !heard && !textShown && !technical)) check(); }} value={chat && chatPosted && result?.kind !== 'unverified' ? '' : text} onChange={v => { setText(v); setChatPosted(false); if (result?.kind === 'unverified') setResult(null); }}
        // ↑ stays grey until the recording was heard, as Yoxla does (keyboard “Göndər” included).
        // One send at a time: ↑ and the keyboard's “Göndər” lock at once; the box cannot change until the check (Codex W1-2).
        onSend={chat ? () => { if (!text.trim() || locked.current || sendTimer.current || (hearFirst && !heard && !textShown && !technical)) return; setChatPosted(true); setSending(true); Keyboard.dismiss();
          sendTimer.current = setTimeout(() => { sendTimer.current = undefined; setSending(false); if (!locked.current) check(); }, 650); } : undefined}
        sendDisabled={hearFirst && !heard && !textShown && !technical} placeholder={listeningTask && !task.tiles && !task.caption ? 'Sözü bura yaz...' : wHeld.length && !result ? 'Qalanını yaz' : task.placeholder} editable={!locked.current && !sending} state={chat ? undefined : fieldState(single?.status)} /> : null}
      {/* Chat (W1-Q2): a sent message leaves the box — it is in the chat, green / red there; an unverified answer comes back to the box. */}
      {task.type === 'two' && task.thread ? (() => {
        // “İki mesajı özün yaz” as a chat timeline (25 Nov 2026).
        const th = task.thread, fields = task.fields, at = Math.min(twoEdit, fields.length);
        const graded = result?.kind === 'two' ? result.graded : undefined;
        const steps = fields.map((f, i) => ({ id: f.id, pill: th.pills[i] ?? '', placeholder: f.placeholder, mine: two[f.id] ?? '', sent: Boolean(twoSent[f.id]),
          mark: markOf(graded?.fields[f.id]?.status ?? ''), reply: th.replies?.[i] }));
        const cur = fields[at];
        const send = () => {
          if (!cur || !(two[cur.id] ?? '').trim()) return;
          const sent = { ...twoSent, [cur.id]: true }; setTwoSent(sent);
          const nextAt = fields.findIndex(f => !sent[f.id]); setTwoEdit(nextAt < 0 ? fields.length : nextAt);
          if (nextAt < 0) Keyboard.dismiss();
          setNotice(''); if (result?.kind === 'unverified') setResult(null);
        };
        return <View style={{ gap: 12 }}>
          <ChatTimeline partner={th.partner} from={th.from} face={th.face} lines={th.lines} steps={steps} editing={cur ? at : -1} checked={Boolean(graded)} help={helpButton} fill={chatFill}
            onSay={sayN} onWord={lookUp} onEdit={i => { if (locked.current) return; setTwoSent(s0 => { const { [fields[i].id]: _x, ...rest } = s0; return rest; }); setTwoEdit(i); }} />
          <Field value={cur ? two[cur.id] ?? '' : ''} placeholder={cur ? cur.placeholder : 'Mesajlar hazırdır'} label={cur?.label} editable={Boolean(cur) && !locked.current}
            onChange={v => { if (!cur) return; setTwo(all => ({ ...all, [cur.id]: v })); setNotice(''); if (result?.kind === 'unverified') setResult(null); }} onSend={send} />
        </View>;
      })() : null}
      {task.type === 'two' && !task.thread ? <TwoFields task={task} values={two} onChange={(id, v) => { setTwo(all => ({ ...all, [id]: v })); setNotice(''); if (result?.kind === 'unverified') setResult(null); }}
        graded={result?.kind === 'two' ? result.graded : undefined} keep={reviewing ? keepFields[task.id]?.fields : undefined} /> : null}
      {/* Help sits under the answers, on the right: read the task, try, then ask for help. */}
      {notice ? <Text accessibilityLiveRegion="polite" style={s.notice}>{notice}</Text> : null}
      {task.type === 'voice' && task.situation ? <SituationTalk who={bubbleWho} face={stranger} faceLabel={stranger ? s1Name : undefined} onSay={say} reaction={reaction || undefined}
        // S1: after a right answer the learner's own sentence (spelling fixed, narrator) is heard from its bubble — the mint card's job (W1 the same).
        onSayMine={s1 && single?.status === 'correct' && !held.length && !voiceRetry && said ? () => sayN(fixSpelling(said, single.spellingCorrections)) : undefined}
        mine={held.length ? said : result?.kind === 'single' && !voiceRetry ? said || undefined : undefined}
        tone={held.length ? 'partial' : single ? (single.status === 'correct' ? 'correct' : single.status === 'partial' ? 'partial' : 'wrong') : undefined} /> : null}
      {task.type === 'voice' && typing && !result ? <View style={{ gap: 6 }}>
        <Field value={text} placeholder="Cavabını ingiliscə yaz" label="Yazılı cavab" editable={!locked.current} onSubmit={check}
          onChange={v => { setText(v); setNotice(''); }} />
        <Text style={[ds.small, { textAlign: 'center' }]}>Yazılı cavab danışıq kimi sayılmır.</Text>
      </View> : null}
      {task.type === 'voice' && !dlg && !s2 && !typing && (!result || voiceRetry) ? <View style={s.micArea}>
        {/* S1: the mic is locked while the partner speaks (any end of the sound — done, stopped, failed, watchdog — sets
            playing false and opens it); “Yaz” and “Kömək” sit beside it. */}
        <HoldToTalk onFinal={onSpoken} onRecording={onRecording} onBusyChange={setVoiceBusy} suspended={helpOpen || explainOpen || reportOpen || menuOpen || Boolean(ruleOpen)}
          disabled={s1 && (playing || talkGap)}
          sides={s1 ? [<SideButton key="yaz" label="Yaz" icon="edit" onPress={() => { stopAudio(); setTyping(true); setText(''); setResult(null); setCollapsed(false); }} />,
            <SideButton key="komek" label="Kömək" icon="bulb" onPress={() => setHelpOpen(true)} disabled={!helpButton} />] : undefined} />
      </View> : null}
      </View>
    </View>;
  }

  // ---------- Footer ----------
  const footer = (() => {
    if (showResult) return finish ? <MainButton label={onExit ? 'Plana qayıt' : lesson.result.button} onPress={exit} arrow /> : null;
    if (!current) return null;
    if (current.type === 'stones') return null; // the path ends the screen by itself
    if (current.type === 'intro') return <MainButton label={current.start} onPress={next} arrow />;
    if (split && page < split.length - 1) return <MainButton label="Davam et" onPress={() => setPartS({ card: cardKey, page: page + 1 })} arrow />;
    if (current.type === 'explain') return <MainButton label="Başa düşdüm" onPress={() => { useRulesStore.getState().markSeen(current.id); next(); }} arrow />;
    if (current.type === 'teach') return <MainButton label="Davam et" onPress={next} arrow />;
    if (current.type === 'word') return <MainButton label="Davam et" onPress={next} arrow />;
    if (!task) return null;
    if (liveWrong) return <ResultPanel tone="wrong" title="Bir daha baxaq" short={liveWrong.graded.short}
      onRule={ruleOfTask(task.id) ? () => setRuleOpen(ruleOfTask(task.id)!.id) : undefined}
      onExplain={liveWrong.graded.explain ? () => setExplainOpen(true) : undefined}
      onReport={() => setReportOpen(true)} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)}
      onContinue={() => { setLiveWrong(null); setLivePick(''); setCollapsed(false); }} continueLabel="Yenidən seç" />;
    // V2 S3: the turn panel and the way past a turn; at the end, the talk's one result panel.
    if (dlg) {
      if (dlg.st.done) {
        const wrongTurn = Object.values(dlg.st.turns).find(x => x.outcome === 'wrong');
        return <S3Result t={dlg} why={task.why} onSay={t => { dlg.quiet(); speak(t.replace(/…/g, ''), 0.85, false, 'narrator'); }} playTake={uri => { dlg.quiet(); stopAudio(); playAudioFile({ uri }, 0.85, () => {}); }}
          onNext={next} onRule={ruleOfTask(task.id) ? () => setRuleOpen(ruleOfTask(task.id)!.id) : undefined}
          onExplain={wrongTurn && dlg.aux.graded[wrongTurn.id]?.explain ? () => setExplainOpen(true) : undefined}
          onReport={() => setReportOpen(true)} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} />;
      }
      if (dlg.aux.typing) return <Capsule tone="ghost" small={chromeSnug} icon="mic" label="Danışaraq cavab ver" onPress={() => { Keyboard.dismiss(); dlg.setAux({ typing: false, text: '', msg: '' }); }} />;
      return <View style={{ gap: chromeSnug ? 4 : 8 }}>
        <S3Dock t={dlg} playing={playing} recording={voiceBusy} onBusy={setVoiceBusy} suspended={helpOpen || explainOpen || reportOpen || menuOpen || Boolean(ruleOpen)} />
        {dlg.aux.held.length ? <Capsule tone="ghost" small={chromeSnug} label="Davam et" onPress={dlg.pass} disabled={voiceBusy} />
          : <Capsule tone="ghost" small={chromeSnug} icon="micOff" label="İndi danışa bilmirəm" onPress={dlg.pass} disabled={voiceBusy || dlg.st.phase !== 'learner'} />}
      </View>;
    }
    // V2 S2: the ask panel, the act's buttons, the wrong / practice panels, “Davam et” at the end.
    if (s2) return <S2Footer t={s2} playing={playing} recording={voiceBusy} onBusy={setVoiceBusy} snug={chromeSnug} onNext={next}
      suspended={helpOpen || explainOpen || reportOpen || menuOpen || Boolean(ruleOpen)}
      onRule={ruleOfTask(task.id) ? () => setRuleOpen(ruleOfTask(task.id)!.id) : undefined}
      onExplain={s2.aux.graded?.explain ? () => setExplainOpen(true) : undefined}
      onReport={() => setReportOpen(true)} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)}
      onPlayTake={uri => { stopAudio(); playAudioFile({ uri }, 0.85, () => {}); }} />;
    // V2 S1 (owner's S1 task, 17 Dec 2026; Expo Go, T1): the take could not be checked — never a fake grade. “Özünü dinlə”:
    // ▶ Sən (the learner's own take), ▶ Nümunə (the example, narrator); then talk once more or check it in writing (after
    // listening that is Köməklə); “Davam et” leaves it unverified.
    if (result?.kind === 'unverified' && result.recording && task.type === 'voice' && isS1(task.screen)) {
      const sample = task.situation?.samples[0] ?? task.rule.answers[0];
      return <ResultPanel tone="neutral" title="Yoxlanmadı" short={result.message} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)}
        actions={<>
          {hasTake ? <Capsule small icon="play" label="Sən" accessibilityLabel="Öz səsini dinlə" onPress={() => { stopAudio(); setSelfCheck(true); if (take.current) playAudioFile({ uri: take.current }, 0.85, () => {}); }} /> : null}
          <Capsule small icon="play" label="Nümunə" accessibilityLabel={`Nümunəni dinlə: ${nameSlot(sample)}`} onPress={() => { setSelfCheck(true); speak(sample, 0.85, false, 'narrator'); }} />
          <Capsule small icon="mic" label="Yenidən danış" onPress={() => { stopAudio(); setResult(null); setCollapsed(false); }} />
          <Capsule small icon="edit" label="Yazaraq yoxlat" onPress={() => { stopAudio(); setTyping(true); setText(''); setResult(null); setCollapsed(false); }} />
        </>}
        onContinue={continueUnverified} continueLabel="Davam et" />;
    }
    if (result?.kind === 'unverified') return <ResultPanel tone="neutral" title="Yoxlanmadı" short={result.message} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)}
      actions={<>{task.type === 'voice' && !result.recording ? <Capsule small label="Keç" onPress={skipVoice} /> : null}<Capsule small icon="retry" label={typing ? 'Yenidən yaz' : 'Yenidən cəhd et'} onPress={() => { setResult(null); setCollapsed(false); setChatPosted(false); }} />
        {/* Situasiya cavabı: not recognised (or not checkable on this device) → answer in writing; counted as writing. */}
        {task.type === 'voice' && task.situation && !typing ? <Capsule small icon="edit" label="Yazaraq cavab ver" onPress={() => { setTyping(true); setText(''); setResult(null); setCollapsed(false); }} /> : null}</>}
      // In practice the first try is already stored: leaving stores nothing more (review 16 Dec 2026).
      onContinue={task.type === 'voice' && !result.recording ? undefined : practice.stage ? next : continueUnverified} continueLabel="Davam et" />;
    // “Bir hissə qaldı!” (Situasiya cavabı, approved 17 Dec 2026): orange, ✓ the part said, ○ the part to add; the main
    // action is to try again (only the missing part is needed), “Davam et” takes the incomplete answer as the verdict.
    if (result?.kind === 'single' && task.type === 'voice' && task.situation && held.length && isMissingPart(task, result.graded, said))
      return <ResultPanel tone="partial" title="Bir hissə qaldı!" checklist={situationParts(task, held.join(' '))}
        collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)}
        // QERARLAR 7 (owner, 16 Dec 2026): only the missing part is needed — “Qalanını de” / “Qalanını yaz”.
        onContinue={() => { setResult(null); setCollapsed(false); setText(''); }} continueLabel={typing ? 'Qalanını yaz' : 'Qalanını de'}
        actions={<Capsule small label="Davam et" onPress={leaveMissingPart} />} />;
    // W1 “Bir hissə qaldı!” (owner, 16 Dec 2026): ✓ the part written, ○ the part to add. “Qalanını yaz” — only the missing
    // part, as a second message; “Davam et” takes the incomplete answer as the verdict.
    if (result?.kind === 'single' && result.missing && task.type === 'write')
      return <ResultPanel tone="partial" title="Bir hissə qaldı!" checklist={situationParts(task, wHeld.join(' '))}
        collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)}
        onContinue={() => { setResult(null); setCollapsed(false); }} continueLabel="Qalanını yaz"
        actions={<Capsule small label="Davam et" onPress={leaveMissingPart} />} />;
    if (result) {
      const graded = result.graded;
      // Not in practice: the practice panels answer there; a practice miss stays “Doğru yer buradır” (review, 17 Dec 2026).
      const textHelp = textHelpActive && result.kind === 'single' && !result.practice;
      // Owner (17 Dec 2026, every listening screen): one title, “Yoxlanmadı”; the line says what happened — the right action
      // (L1: who got the item), the text seen, or the sound problem (its own line). No reward sound (practice-like, neutral).
      const seenText = 'Mətni gördüyün üçün dinləmə yoxlanmadı.';
      const rightNote = task.type === 'choice' && task.give ? `${GIVE_ITEM_ACC[task.give.item]} düzgün adama verdin. ` : task.type === 'choice' && task.prepare ? 'Sinini düz hazırladın. ' : 'Cavabın düzdür. ';
      if (textHelp) return <ResultPanel tone="neutral" title="Yoxlanmadı" short={technical ? lesson.result.technical : graded.status === 'correct' ? rightNote + seenText : seenText}
        collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)} onContinue={next} />;
      // Sheet content (25 Nov 2026): diff rows for two-part answers, phrases to hear again after a correct answer.
      const english = (x?: string) => Boolean(x && isEnglish(x));
      const sceneRows = result.kind === 'single' ? result.graded.rows : undefined;
      const parts = result.kind === 'two' && task.type === 'two' ? task.fields.map(f => ({ label: f.label, ok: result.graded.fields[f.id]?.status === 'correct', mine: (two[f.id] ?? '').trim() || undefined,
        answer: f.rule.answers.slice(0, 2).join(' / ') }))
        // “Səhnəyə qoy”: one row per item — ✓ its place, or ✕ your place → the right place (9 Dec 2026 mockup).
        : task.type === 'drag' && task.scene && result.kind === 'single' && graded.status === 'wrong' ? task.people.map(p => ({ label: p.label ?? p.id, ok: sceneRows?.[p.id] === 'correct', mine: pairs[p.id], answer: task.answers[p.id] }))
        : undefined;
      // Its short line names every misplaced item: “phone stulun altındadır: under the chair.”
      const sceneShort = task.type === 'drag' && task.scene && graded.status === 'wrong'
        ? task.people.filter(p => sceneRows?.[p.id] === 'wrong').map(p => `${p.label ?? p.id} ${ROOM_PLACES[task.answers[p.id]]?.az ?? ''}: ${task.answers[p.id]}.`).join(' ') : undefined;
      const mineText = task.type === 'write' ? (wJoined || text).trim() : task.type === 'choice' ? (task.sheet || task.prepare ? sheetPicks(choice).join(', ') : choice)
        // “Qutuya qoy”: the misplaced items, “banan → Sevmir”.
        : task.type === 'drag' && task.boxes ? task.people.filter(p => sceneRows?.[p.id] === 'wrong').map(p => `${p.label ?? p.id} → ${pairs[p.id]}`).join(', ') || undefined : undefined;
      // V2 R1 (reading): a wrong check gives the direction only, never the answer (R1_plan, frame R1_08).
      // After a right answer the notes can be heard (narrator); the chat's messages are not read.
      const listen = task.type === 'drag' && task.guests ? task.chips.filter(english) : task.type === 'choice' && task.chatPick ? []
        // R1 “Son vəziyyət” (Faza 2): as the R1 chat — the messages are not read.
        : task.type === 'choice' && task.lastPick ? []
        : task.type === 'drag' && task.scene && task.say ? task.people.map(p => task.say?.[p.id] ?? '').filter(english)
        : liveChatTask && task.type === 'match' ? task.rows.map(r => r.az).filter(english)
        // W1.iki (Faza 2): as on W1, no mint card — each sent message in the timeline has its own ▶ (ChatTimeline).
        : parts && task.type === 'two' && task.screen === 'W1.iki' ? []
        : parts ? parts.map(p => p.mine ?? '').filter(english)
        // S1 “Danış” (18 Dec 2026, 360×640: the mint card under the same sentence in the learner's bubble left the scene a
        // 100 pt strip): as on W1, no mint card — the learner's bubble carries its own ▶ (SituationTalk onSayMine).
        : task.type === 'voice' && isS1(task.screen) && task.situation ? []
        : task.type === 'voice' ? [(task.situation && situationModel(task, said)) || task.rule.answers[0]].filter(english)
        // Listening: hear the recording again (not the Azerbaijani option you picked).
        : listeningTask && audio ? [audio].filter(english)
        // L1: the line of the one who needed the item (narrator, as every model sentence; mockup L1_07).
        : task.type === 'choice' && task.give ? task.give.people.filter(p => p.label === task.answer).map(p => p.line)
        // L1 “Tap”: the line of the one the task asked for (narrator, as every model sentence).
        : task.type === 'choice' && task.tap ? task.tap.targets.filter(m => m.label === task.answer).map(m => m.line)
        // L1 “Hazırla”: the customer's lines (the order and “That's all”), narrator, as every model sentence.
        : task.type === 'choice' && task.prepare ? (task.dialog ?? []).filter(l => l.from !== 'other').map(l => l.text)
        // A written answer is read as it should be: the learner's own right sentence with the spelling fixed (owner a, 16 Dec 2026).
        // W1 (owner, 16 Dec 2026): no mint card — every sent bubble has its own ▶ reading the fixed sentence (ChatThread sayAs).
        : w1 ? []
        : [fixSpelling(mineText ?? '', result.kind === 'single' ? result.graded.spellingCorrections : undefined)].filter(english);
      const assistedNow = !reviewing && Boolean(meaningHint || sampleShown || firstShown || narrowed || placeShown || meaningShown || peeked || (task.type === 'voice' && task.sample && early) || (selfCheck && typing));
      const liveAfterWrong = liveChatTask && liveHadWrong;
      const practiced = result.kind === 'single' && Boolean(result.practice);
      // Practice right (owner, 17 Dec 2026; every V2 screen): the shared neutral practice panel — no green “win”, the answer changes nothing.
      if (graded.status === 'correct' && practiced) return <ResultPanel tone="neutral" title="Bu dəfə düzdür!" short={PRACTICE_NOTE} listen={listen}
        onSay={t => speak(t.replace(/…/g, ''), 0.85, false, listeningTask && t === audio ? undefined : 'narrator')} corrections={result.kind === 'single' ? result.graded.spellingCorrections : undefined}
        collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)} onContinue={next} />;
      if (graded.status === 'correct') return <ResultPanel tone="correct" title={practiced || liveAfterWrong || assistedNow ? 'Düzgündür' : 'Əla!'} short={practiced ? PRACTICE_NOTE : liveAfterWrong ? (comesBack(task.id) ? 'Bir səhvin var idi — bu tapşırıq təkrarda yenə gələcək.' : 'Bir səhvin var idi.') : task.why} listen={listen} onSay={t => speak(t.replace(/…/g, ''), 0.85, false, listeningTask && t === audio ? undefined : 'narrator')} corrections={result.kind === 'single' ? result.graded.spellingCorrections : undefined}
        assisted={!practiced && assistedNow} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)} onContinue={next} />;
      // Partial (approved mockup, 14 Dec 2026): done, one small slip. “Sabah…” only where it is true: a lesson task (not
      // voice — speaking tasks are not in the daily review) of a first run is registered as difficult, i.e. due tomorrow
      // (a replayed lesson keeps its existing review dates: registerItem never reschedules).
      // Practice partial (Codex W1-Q3): grey, the slip and its fix, no “Sabah…” promise — the practice changes nothing.
      if (graded.status === 'partial' && practiced) return <ResultPanel tone="neutral" title="Fikrin aydındır!" short={PRACTICE_NOTE} fix={result.kind === 'single' ? result.graded.fix : undefined}
        onSay={t => speak(t.replace(/…/g, ''), 0.85, false, 'narrator')} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)} onContinue={next} />;
      if (graded.status === 'partial') return <ResultPanel tone="partial" title="Fikrin aydındır!" short="Kiçik bir düzəliş edək." fix={graded.fix}
        again={regularPart && !wasDone.current && task.type !== 'voice' && !carriedOf.has(task.id) ? 'Sabah bunu yenidən məşq edəcəyik.' : undefined}
        onSay={t => speak(t.replace(/…/g, ''), 0.85, false, 'narrator')} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)} onReport={() => setReportOpen(true)} onContinue={next} />;
      // V2 practice miss (R1_10): grey “Doğru yer buradır” — now the answer and the full explanation are open.
      // W1 (writing): no board to show — an example to hear instead (“Belə yaza bilərsən” + NÜMUNƏ ▶, W1_08b).
      if (practiced) return <ResultPanel tone="neutral" title={task.type === 'write' ? 'Belə yaza bilərsən' : 'Doğru yer buradır'} short={PRACTICE_NOTE} answers={answerLine(task, graded.explain?.answers)}
        answersLabel={task.type === 'write' ? 'NÜMUNƏ' : undefined}
        meaning={task.type === 'drag' ? undefined : meaningOf(graded.explain?.answers)} onSay={t => speak(t.replace(/…/g, ''), 0.85, false, 'narrator')}
        onExplain={graded.explain ? () => setExplainOpen(true) : undefined} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)}
        onReport={() => setReportOpen(true)} onContinue={next} />;
      // V2 first wrong (R1_08, owner decision 6): the direction only — no answer, no “Mənə başa sal” (every part of the
      // explanation names the answer), no rule sheet; “Yenidən cəhd et” is the main button, “Davam et” goes on.
      if (offersPractice(task, practiceCtx)) return <ResultPanel tone="wrong" title="Bir daha baxaq" short={graded.short} mine={task.type === 'choice' ? mineText : undefined}
        onSay={t => speak(t.replace(/…/g, ''), 0.85, false, 'narrator')} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)}
        onReport={() => setReportOpen(true)} onContinue={startPractice} continueLabel="Yenidən cəhd et" actions={<Capsule small label="Davam et" onPress={next} />} />;
      const situRetry = task.type === 'voice' && Boolean(task.situation) && !reviewing && !voiceRetried;
      const retrySituation = () => { locked.current = false; setVoiceRetry(true); setVoiceRetried(true); setResult(null); setCollapsed(false); setReaction(''); setText(''); };
      return <ResultPanel tone="wrong" title="Bir daha baxaq" short={sceneShort ?? graded.short} answers={answerLine(task, graded.explain?.answers)} parts={parts} mine={task.type === 'voice' && task.situation ? said || undefined : mineText} onSay={t => speak(t.replace(/…/g, ''), 0.85, false, 'narrator')}
        onRule={ruleOfTask(task.id) ? () => setRuleOpen(ruleOfTask(task.id)!.id) : undefined}
        meaning={task.type === 'drag' && task.guests ? undefined : meaningOf(graded.explain?.answers)} repeatFrom={taughtIn(graded.explain?.answers, lesson)} collapsed={collapsed} onCollapse={() => setCollapsed(true)} onExpand={() => setCollapsed(false)}
        onExplain={graded.explain ? () => setExplainOpen(true) : undefined} onReport={() => setReportOpen(true)}
        // Situasiya cavabı (17 Dec 2026): trying again is the main action; the first verdict stays recorded (practice).
        // QERARLAR 6: the wrong panel's main button is “Yenidən cəhd et” on every screen, written or spoken.
        onContinue={situRetry ? retrySituation : next} continueLabel={situRetry ? 'Yenidən cəhd et' : undefined}
        actions={situRetry ? <Capsule small label="Davam et" onPress={next} /> : callTask && audio ? <Capsule small tone="soft" icon="retry" label="Yenidən dinlə" onPress={() => speak(audio, 0.85, false)} />
          : task.type === 'voice' && !reviewing && !voiceRetried ? <Capsule small icon="retry" label="Yenidən cəhd et" onPress={() => { locked.current = false; setVoiceRetry(true); setVoiceRetried(true); setCollapsed(true); }} /> : undefined} />;
    }
    const empty = task.type === 'choice' ? !choice : task.type === 'drag' ? task.people.some(p => !pairs[p.id])
      : task.type === 'profile' ? task.rows.some(r => !(pairs[r.id] ?? '').trim()) : task.type === 'write' ? !text.trim() : task.type === 'two' ? (task.thread ? task.fields.some(f => !twoSent[f.id]) : !Object.values(two).some(v => v.trim()))
      : liveChatTask ? !livePick : task.type === 'match' ? task.rows.some(r => !pairs[r.en]) : true;
    const needsAudio = hearFirst && !heardAll && !textShown && !technical;
    return <View style={{ gap: chromeSnug ? 6 : 12 }}>
      {/* Not in practice: it would store an extra “unverified” record for a task already recorded (review 16 Dec 2026). */}
      {/* Snug: the small capsule (38 pt + 6 pt hit slop), like the result panel's actions. */}
      {hearFirst && !practice.stage && !(w1 && textShown) ? <Capsule tone="ghost" icon="muted" label="İndi dinləyə bilmirəm" small={chromeSnug} onPress={cannotListen} /> : null}
      {/* Speaking: no main button — a quiet “can't speak now” link sits at the bottom instead (replaces the “Keç” pill). */}
      {task.type === 'voice' && typing ? <MainButton label="Yoxla" disabled={!text.trim()} onPress={check} /> : null}
      {/* Situasiya: in a practice retry the first verdict is already stored; with a part held, leaving stores it as
          incomplete. Neither may turn into “skipped” (İndi danışa bilmirəm), so the way out is “Davam et”. */}
      {task.type === 'voice' && task.situation && (voiceRetry || held.length) ? <Capsule tone="ghost" small={chromeSnug} label="Davam et" onPress={voiceRetry ? next : leaveMissingPart} />
        : task.type === 'voice' && typing ? null
        : task.type === 'voice' ? <Capsule tone="ghost" small={chromeSnug} icon="micOff" label="İndi danışa bilmirəm" onPress={skipVoice} disabled={voiceBusy} /> : w1 ? null : <MainButton label="Yoxla" disabled={empty || needsAudio || sending} onPress={check} />}
      {/* On the “Kimə?” board its line is kept from the start, shown only when needed (17 Dec 2026: appearing after the
          first give it pushed the screen up and shrank the scene by ~30 pt while the cup moved). Only there: 75 of the 128
          other listening tasks already scroll at 360×640 (measured 17 Dec), a kept line would make them all worse. */}
      {give || prep || tap ? <Text style={[ds.small, { textAlign: 'center' }, needsAudio && !empty ? null : { opacity: 0 }]} accessibilityElementsHidden={!(needsAudio && !empty)}
        importantForAccessibility={needsAudio && !empty ? 'auto' : 'no-hide-descendants'}>Əvvəlcə səsi dinlə.</Text>
        : needsAudio && !empty ? <Text style={[ds.small, { textAlign: 'center' }]}>Əvvəlcə səsi dinlə.</Text> : null}
    </View>;
  })();

  // Mərhələli kömək (15 Dec 2026, approved mockup docs/previews/ekranlar/claude-komek-maket, frames B–D; no points shown):
  // opening Kömək shows step 1, the meaning hint, at once (as before); every next step is its own button. Steps the task
  // cannot have are skipped and not drawn in the strip; the opened steps stay open when Kömək is closed and opened again.
  // “Mətnlə davam et” (listening) stays a separate choice; ▶ replay stays free.
  const opened = (st: HelpStep) => st === 'hint' ? hintUsed : st === 'first' ? firstShown : st === 'options' ? narrowed : st === 'place' ? placeShown : st === 'meaning' ? meaningShown : sampleShown;
  const nextStep = steps.find(st => st !== 'hint' && !opened(st));
  const openStep = (st: HelpStep) => {
    if (st === 'first') setFirstShown(true); else if (st === 'sample') setSampleShown(true);
    else if (st === 'meaning') setMeaningShown(true);
    else if (st === 'place' && task?.type === 'drag' && task.helpPlace) {
      // The guest's own note is handed over and locked; if that note sat with another guest, it moves (R1_12).
      const id = task.helpPlace; const note = task.answers[id];
      setPlaceShown(true); setPairs(p => ({ ...Object.fromEntries(Object.entries(p).filter(([k, v]) => k !== id && v !== note)), [id]: note }));
    }
    // L1: the person Kömək turns off stops at once if speaking now, so their line never earns a ✓ (review, 17 Dec 2026).
    else if (st === 'options') { setNarrowed(true); if (task?.type === 'choice' && (task.give || task.tap) && giveOn && !fewerOptions(task)?.includes(giveOn)) stopAudio(); if (task?.type === 'choice' && task.prepare) { const fewer = fewerOptions(task) ?? task.options; setChoice(sheetPicks(choice).filter(x => fewer.includes(x)).join(SHEET_SEP)); } else if (task?.type === 'choice' && choice && !fewerOptions(task)?.includes(choice)) setChoice(''); } // no hidden pick
    (attempt && useUserStore.getState().useHelp(attempt));
  };
  const firstWord = task && (task.type === 'write' || task.type === 'voice') && firstShown ? firstWordOf(task) : undefined;
  const helpSample = task?.type === 'voice' && !task.repeat ? task.sample ?? task.rule.answers[0] : w1 && task?.type === 'write' ? task.rule.answers[0] : undefined;
  // Situasiya cavabı: Kömək ends with one right example per choice (accept / refuse), never a single “the” answer.
  const helpSamples = task?.type === 'voice' && task.situation ? task.situation.samples : helpSample ? [helpSample] : [];
  const STEP_LABEL: Record<HelpStep, string> = { hint: '', first: 'İlk sözü göstər', options: 'Variantları azalt', place: 'Bir qeydi ver', meaning: 'Qeydlərin mənasını göstər', sample: task?.type === 'voice' && task.situation ? 'Cavab nümunələrini göstər' : w1 ? 'Nümunəni göstər' : 'Nümunəni dinlə və təkrarla' };
  const strip = steps.length > 1 ? <View style={s.helpStrip} accessibilityLabel={`Kömək: ${steps.filter(opened).length} / ${steps.length}`}>
    {steps.map(st => <View key={st} style={[s.helpDash, opened(st) && s.helpDashOn]} />)}</View> : undefined;
  const help = task ? <Sheet visible={helpOpen} onClose={() => setHelpOpen(false)} title="Kömək" icon="bulb" right={strip}>
    {task.hint ? <Text style={firstShown || narrowed || sampleShown ? ds.body : ds.strong}>{task.hint}</Text> : null}
    {firstWord ? <View style={{ gap: 6 }}>
      <Text style={s.helpLabel}>{firstWord.free ? 'BELƏ BAŞLAYA BİLƏRSƏN' : 'İLK SÖZ'}</Text>
      <View style={s.helpWord}><Text style={s.helpWordText}>{firstWord.word}</Text></View>
    </View> : null}
    {narrowed ? <Text style={ds.body}>{task.type === 'choice' && task.chatPick ? 'Bir mesaj söndü.' : task.type === 'choice' && task.give ? `Bir nəfər söndü. ${task.give.narrowNote}` : task.type === 'choice' && task.tap ? `${task.tap.stage === 'table' ? 'Bir nəfər' : 'Bir mesaj'} söndü. ${task.tap.narrowNote}` : task.type === 'choice' && task.prepare ? `İki şey söndü. ${task.prepare.narrowNote}` : 'İki variant qaldı.'}</Text> : null}
    {placeShown ? <Text style={ds.body}>Bir qeyd öz qonağına verildi.</Text> : null}
    {meaningShown ? <Text style={ds.body}>Qeydlərin mənası lövhədə göründü.</Text> : null}
    {sampleShown && helpSamples.length ? <View style={{ gap: 6 }}>
      <Text style={s.helpLabel}>{helpSamples.length > 1 ? 'NÜMUNƏLƏR' : 'NÜMUNƏ'}</Text>
      {helpSamples.map(x => <Pressable key={x} accessibilityRole="button" accessibilityLabel={`Nümunə: ${nameSlot(x)}. Dinlə`} onPress={() => speak(x.replace(/…/g, ''), 0.85, false, 'narrator')} style={({ pressed }) => [s.samplePill, { alignSelf: 'flex-start' }, pressed && { opacity: .8 }]}>
        <SoundIcon size={16} color={d.purple} /><Text style={s.sampleText}>{nameSlot(x)}</Text>
      </Pressable>)}
      <Text style={ds.body}>{task.type === 'voice' || task.type === 'write' ? sampleNote(task) : ''}</Text>
    </View> : null}
    {nextStep ? <Pressable accessibilityRole="button" accessibilityLabel={STEP_LABEL[nextStep]} onPress={() => openStep(nextStep)} style={({ pressed }) => [s.helpNext, pressed && { opacity: .8 }]}>
      <Text style={s.helpNextText}>{STEP_LABEL[nextStep]}</Text>
    </Pressable> : null}
    {listeningTask ? <SheetOption icon="doc" label="Mətnlə davam et" note="Dinləmə yoxlanmamış qalacaq."
      onPress={() => { setHelpOpen(false); stopAudio(); setTextShown(true); setTextVisible(true); (attempt && useUserStore.getState().useHelp(attempt)); }} />
      // W1: the text is no writing help — the answer is graded as usual, nothing is counted as Kömək.
      : w1 && audio && !textShown ? <SheetOption icon="doc" label="Mətnlə davam et" note="Cavabın yazı kimi yoxlanacaq." onPress={showVoiceText} /> : null}
    {(audio || give || prep) && !textShown ? <Text style={ds.small}>▶ Səsi yenidən dinləmək pulsuzdur.</Text> : null}
    {sampleShown && helpSamples.length ? <MainButton label={typing || w1 ? 'Yazmağa qayıt' : 'Danışmağa qayıt'} onPress={() => setHelpOpen(false)} /> : null}
  </Sheet> : null;

  if (gloss) lastGloss.current = gloss; // the word stays while the panel slides down
  const glossWord = lastGloss.current;
  const glossFresh: FreshWord | undefined = glossWord ? freshHere.get(freshKey(glossWord)) : undefined;
  const glossInfo = glossWord ? glossFresh ? { az: glossFresh.az, reading: glossFresh.reading, role: undefined, isNew: true } : glossOf(glossWord) ?? freshGlossOf(glossWord) : undefined;
  const glossSheet = <Sheet visible={Boolean(gloss)} onClose={() => setGloss('')} top={glossInfo?.isNew ? <NewWordMark /> : undefined}>
    <GlossBody word={glossWord} reading={glossInfo?.reading} meaning={glossInfo?.az} role={glossInfo && 'role' in glossInfo ? glossInfo.role : undefined} isNew={glossInfo && 'isNew' in glossInfo ? glossInfo.isNew : undefined} context={glossFresh?.context}
      rate={glossRate} onRate={() => setGlossRate(nextOf(glossRate))}
      onPlay={() => { const saved = rateRef.current; rateRef.current = glossRate; speak(glossWord, 0.85, false, 'narrator'); rateRef.current = saved; }}
      note={task && peeked && !glossFresh ? 'Bu tapşırıqda söz mənasına baxdın — nəticə “Köməklə” qeyd olunacaq.' : undefined} />
  </Sheet>;

  // Free height really added to the card: above and below a task picture, otherwise above the work area.
  const added = band.current ? 2 * Math.floor(pad * 2 / 3) : pad;

  return <KeyboardAvoidingView style={[s.screen, { paddingTop: insets.top }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <Stack.Screen options={{ headerShown: false, gestureEnabled: false }} />
    <Header title={lessonLabel(lesson)} progress={progress} streak={streak} snug={chromeSnug} onBack={exit} onMenu={showResult ? undefined : () => setMenuOpen(true)} />
    {/* Fits without scrolling on normal phones; scrolls only when the content is taller (large text, keyboard). */}
    <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={[s.content, snug && s.contentSnug, fullCard && { flexGrow: 1 }]} keyboardShouldPersistTaps="handled" bounces={false} alwaysBounceVertical={false}
      overScrollMode="never" scrollEnabled={canScroll} showsVerticalScrollIndicator={canScroll}
      onLayout={e => setViewport({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
      onContentSizeChange={(_w, h) => setContentHeight(h)}>
      <ArtFit.Provider value={keyboardOpen ? 1 : art}><ArtReport.Provider value={reportArt}><LessonCaption.Provider value={lessonCaption(lesson)}><SnugFit.Provider value={snug}><DenseFit.Provider value={dense}><TalkFit.Provider value={talk}>
      {/* Each new card fades in once it has its final size (no visible shrinking steps). */}
      {/* Natural height: only the stones screen stretches to the screen. Invisible until fitted (or ~120 ms). */}
      <Animated.View key={cardKey} style={[fullCard && { flexGrow: 1 }, settled ? fadeStyle : { opacity: 0 }]}
        onLayout={e => { const h = e.nativeEvent.layout.height; setBox(v => v.card === cardKey && Math.abs(v.h - h) < 1 && v.pad === added ? v : { card: cardKey, h, pad: added }); }}>
        <WordMarks.Provider value={wordMarks}>{learning ? <View style={pad > 0 ? { marginTop: pad } : null}>{body}</View> : body}</WordMarks.Provider>
      </Animated.View>
      </TalkFit.Provider></DenseFit.Provider></SnugFit.Provider></LessonCaption.Provider></ArtReport.Provider></ArtFit.Provider>
    </ScrollView>
    {/* The result sheet dims the lesson behind it (taps still reach the ▶ beside sent bubbles).
        Canlı söhbət and Zəng keep their conversation / call card bright and uncovered above the sheet. */}
    {sheetUp && !collapsed && !liveChatTask && !callTask ? <Animated.View pointerEvents="none" entering={DimIn} style={s.dim} /> : null}
    <SnugFit.Provider value={chromeSnug}><View style={sheetUp ? null : [s.footer, chromeSnug && s.footerSnug, { paddingBottom: Math.max(14, insets.bottom + 6) }]}>{footer}</View></SnugFit.Provider>

    {help}
    {glossSheet}
    {/* “Qaydaya bax” (21 Nov 2026): the rule behind a wrong answer, without leaving the lesson. */}
    <Sheet visible={Boolean(ruleOpen)} onClose={() => setRuleOpen(null)} tall title={ruleOpen ? ruleOfTaskTitle(ruleOpen) : ''} icon="layers">
      {ruleOpen ? <ScrollView style={{ maxHeight: 560 }}>{(() => { const c = ruleCard(ruleOpen); return c ? <TeacherView card={c} onPlay={t => speak(t, 0.85, false, 'narrator')} /> : null; })()}</ScrollView> : null}
    </Sheet>
    <ExplainSheet onSay={t => speak(t, 0.85, false, 'narrator')} visible={explainOpen} parts={liveWrong?.graded.explain ? [{ label: '', explain: liveWrong.graded.explain }]
      : s2?.st.wrongPanel && s2.aux.graded?.explain ? [{ label: '', explain: s2.aux.graded.explain }]
      : dlg?.st.done ? Object.values(dlg.st.turns).flatMap(x => x.outcome === 'wrong' && dlg.aux.graded[x.id]?.explain ? [{ label: '', explain: dlg.aux.graded[x.id].explain! }] : []) : !result || result.kind === 'unverified' ? []
      // Two messages (30 Nov 2026, user): every wrong message gets its own explanation, not only the first one.
      : result.kind === 'two' && current?.type === 'two' ? current.fields.flatMap(f => { const g = result.graded.fields[f.id]; return g?.status === 'wrong' && g.explain ? [{ label: f.label, explain: g.explain }] : []; })
      : result.graded.explain ? [{ label: '', explain: result.graded.explain }] : []} onClose={() => setExplainOpen(false)} onReport={() => { setExplainOpen(false); setTimeout(() => setReportOpen(true), SHEET_GAP); }} />
    <ReportSheet visible={reportOpen} onClose={() => setReportOpen(false)} context={reportContext} />
    <MenuPopover visible={menuOpen} onClose={() => setMenuOpen(false)} top={insets.top + 58} items={[
      { label: 'Xəta bildir', icon: 'alert', onPress: () => setTimeout(() => setReportOpen(true), SHEET_GAP) },
      ...(audio ? [{ label: 'Səs açılmır', icon: 'muted' as const, onPress: () => { stopAudio(); setTechnical(true); setTextShown(true); setTextVisible(true); } }] : []),
      // Developer only (Expo Go / dev build), never in the store app: the screen check of every lesson screen.
      ...(__DEV__ && !audit ? [{ label: 'Ekran yoxlaması', icon: 'layers' as const, onPress: () => { stopAudio(); router.push('/audit'); } }] : []),
    ]} />
    <WordSheet word={word} lesson={lesson} onClose={() => setWord(null)} onPlay={t => speak(t, 0.85, false, 'narrator')} />
  </KeyboardAvoidingView>;
}

// ---------- Cards ----------
function IntroView({ card, title, size }: { card: IntroCard; title: string; size: number }) {
  return <View style={s.gap}>
    <Chip label={card.badge} />
    <Text accessibilityRole="header" style={[ds.title, { fontSize: 34, lineHeight: 40 }]}>{title}</Text>
    <Text style={ds.subtitle}>{card.subtitle}</Text>
    <View style={{ alignItems: 'center' }}>
      <View style={[s.disc, { width: size * 1.25, height: size * 1.1, borderRadius: size }]}>
        <Mascot mood="happy" width={size} height={size * 1.05} label="Maskot əl yelləyir" />
      </View>
    </View>
    <Card style={{ paddingVertical: 10 }}>
      <Text style={[ds.strong, { fontSize: 24, lineHeight: 30, marginBottom: 4 }]}>Bu dərsdə</Text>
      {card.goals.map((g, i) => <View key={g.text} style={[s.goal, i > 0 && { borderTopWidth: 1, borderTopColor: d.border }]}>
        <View style={s.goalIcon}><Icon name={g.icon} size={30} color={d.purple} stroke={1.8} /></View><View style={s.vline} /><Text style={[ds.strong, { flex: 1 }]}>{g.text}</Text>
      </View>)}
    </Card>
  </View>;
}

function TwoFields({ task, values, onChange, graded, keep }: { task: TwoTask; values: Record<string, string>; onChange: (id: string, v: string) => void; graded?: TwoGraded; keep?: TwoGraded['fields'] }) {
  const dense = useContext(DenseFit);
  if (task.form) return <FormSheet title={task.form.title} subtitle={task.form.subtitle} cover={sceneImage(task.scenes)} stamp={task.screen === 'W1.forma' && graded?.status === 'correct' ? 'Qəbul olundu' : undefined}>{task.fields.map((f, i) => {
    const kept = keep?.[f.id]?.status === 'correct';
    const status = graded?.fields[f.id]?.status ?? (kept ? 'correct' : undefined);
    // Compact (30 Nov 2026, screen check: forms were up to 200 pt too tall): the label sits beside its field.
    return <View key={f.id} style={dense ? { flexDirection: 'row', alignItems: 'center', gap: 10 } : { gap: 4 }}>
      <Text style={[ds.label, { color: d.purple }, dense && { width: '36%' }]}>{i + 1}. {f.label}</Text>
      {dense ? <View style={{ flex: 1 }}><Field label={f.label} value={values[f.id] ?? ''} onChange={v => onChange(f.id, v)} placeholder={f.placeholder}
        editable={!graded && !kept} state={status === 'correct' ? 'correct' : status === 'wrong' ? 'wrong' : undefined} /></View> : <Field label={f.label} value={values[f.id] ?? ''} onChange={v => onChange(f.id, v)} placeholder={f.placeholder}
        editable={!graded && !kept} state={status === 'correct' ? 'correct' : status === 'wrong' ? 'wrong' : undefined} />}
    </View>;
  })}</FormSheet>;
  return <View style={s.gap}>{task.fields.map(f => {
    const kept = keep?.[f.id]?.status === 'correct';
    const status = graded?.fields[f.id]?.status ?? (kept ? 'correct' : undefined);
    return <View key={f.id} style={{ gap: 6 }}>
      <Text style={ds.strong}>{f.label}</Text>
      <Field label={f.label} value={values[f.id] ?? ''} onChange={v => onChange(f.id, v)} placeholder={f.placeholder}
        editable={!graded && !kept} state={status === 'correct' ? 'correct' : status === 'wrong' ? 'wrong' : undefined} />
    </View>;
  })}</View>;
}

function WordSheet({ word, lesson, onClose, onPlay }: { word: string | null; lesson: Lesson; onClose: () => void; onPlay: (t: string) => void }) {
  const v = lesson.vocabulary.find(x => x.word === word);
  if (!v) return null;
  return <Sheet visible={Boolean(word)} onClose={onClose} title={v.word}>
    <View style={s.row}><Text style={ds.small}>{v.pronunciation}</Text><PlayButton onPress={() => onPlay(v.word)} size={40} label={`Dinlə: ${v.word}`} /></View>
    <Text style={ds.label}>Mənası</Text><Text style={ds.strong}>{v.translation}</Text>
    <Text style={ds.body}>{v.usageNote}</Text>
    <Text style={ds.label}>Nümunə</Text>
    <View style={s.row}><View style={{ flex: 1 }}><Text style={ds.strong}>{v.example}</Text><Text style={ds.small}>{v.exampleAz}</Text></View><PlayButton onPress={() => onPlay(v.example)} size={40} label="Nümunəni dinlə" /></View>
  </Sheet>;
}

function ResultView({ lesson, records, finish, signalFrom = 0, extra }: { lesson: Lesson; records: Record<string, TaskRecord>; finish: { completed: boolean } | null; signalFrom?: number; extra?: ReactNode }) {
  const groups = [...new Set(lesson.result.goals.map(g => g.group))];
  const color = { independent: d.greenText, minorFix: d.action, assisted: d.orangeText, needsPractice: d.redText, unverified: d.lavenderText } as const;
  return <View style={s.gap}>
    <Mascot mood={!finish ? 'idle' : finish.completed ? 'happy' : 'sad'} width={120} height={130} style={{ alignSelf: 'center' }} />
    {!finish ? <Text style={ds.subtitle}>Nəticə saxlanılır…</Text> : finish.completed
      ? <><Text accessibilityRole="header" style={ds.title}>{lesson.result.done[0]}</Text><Text style={ds.subtitle}>{lesson.result.done[1]}</Text></>
      : <Text accessibilityRole="header" style={ds.title}>{lesson.result.incomplete}</Text>}
    {extra}
    {finish && !lesson.reviewOf ? <SignalCard lesson={lesson} from={signalFrom} /> : null}
    {groups.map(group => <Card key={group} style={{ gap: 8 }}>
      <Text style={[ds.strong, { fontSize: 20 }]}>{group}</Text>
      {lesson.result.goals.filter(g => g.group === group).map(g => {
        const r = records[g.tasks[0]]; const st = taskStatus(r);
        return <View key={g.text} style={s.resultRow}>
          <Text style={[ds.body, { flex: 1 }]}>{g.text}</Text>
          <View style={[s.status, { borderColor: color[st] }]}><Text style={[s.statusText, { color: color[st] }]}>{statusLabels[st]}</Text></View>
          {r?.technical ? <Text style={[ds.small, { width: '100%' }]}>{lesson.result.technical}</Text> : null}
        </View>;
      })}
    </Card>)}
    <Text style={ds.body}>{lesson.result.closing}</Text>
  </View>;
}

/** Pieces read one by one after a gap answer: words, and single letters inside spellings (M-A-double M → M · A · double M). */
export function gapPieces(before: string, answer: string, after: string) {
  const text = `${before} ${answer}${/^[.,!?]/.test(after) ? '' : ' '}${after}`.replace(/\s+/g, ' ').trim();
  return text.replace(/double /g, 'double\u00a0').split(' ').flatMap(w => w.includes('-') ? w.split('-').map((x, i, all) => i < all.length - 1 ? `${x}-` : x) : [w]).map(x => x.replace(/\u00a0/g, ' ')).filter(Boolean);
}

/** Header line: “Dərs 3” (Bölmə 1), “Dərs 1 · 2-ci hissə” (map lesson with parts), “Bölmə imtahanı”. */
/** What the learner does on a task, for the shared “DƏRS 1 · NÖV” chip (rule G7, 24 Nov 2026). */
/** V2 speaking screens: the partner line's second row before the words are shown — how the partner is met. */
const CHANNEL_LABEL = { face: 'Qarşında', phone: 'Telefon zəngi', video: 'Video zəng' } as const;

function kindOf(task: { type: string; chat?: unknown; scene?: unknown; mode?: string; callKind?: unknown; situation?: unknown; screen?: string }, listening: boolean): { kind: string; icon: IconName } {
  // V2 screens (Codex, CODEX_MUZAKIRE_6_EKRAN.md “Ortaq çip”): the chip names the skill; R1 = Oxu.
  if (task.screen?.startsWith('R1.')) return { kind: 'Oxu', icon: 'doc' };
  // S1 and S3 are speaking (Danışıq), S2 acts on what it hears (Situasiya) — owner's S1→S3→S2 task, 17 Dec 2026.
  if (isS1(task.screen as never) || S3_SCREENS.includes(task.screen ?? '')) return { kind: 'Danışıq', icon: 'mic' };
  if (task.screen === 'S2.hazirla') return { kind: 'Situasiya', icon: 'mic' };
  if (task.screen === 'S2.sec' || task.screen === 'S2.qeyd') return { kind: 'Situasiya', icon: 'mic' }; // Faza 2: S2 as S2.hazirla
  if (listening && task.callKind) return { kind: 'Zəng', icon: 'phone' };
  if (listening) return { kind: 'Dinləmə', icon: 'play' };
  switch (task.type) {
    case 'write': case 'two': return { kind: 'Yazı', icon: task.chat ? 'chat' : 'doc' };
    case 'voice': return task.situation ? { kind: 'Situasiya', icon: 'mic' } : { kind: 'Danışıq', icon: 'mic' };
    case 'match': return task.mode === 'reply' ? { kind: 'Canlı söhbət', icon: 'chat' } : { kind: 'Uyğunlaşdır', icon: 'layers' };
    case 'drag': return { kind: task.scene ? 'Səhnəyə qoy' : 'Yerləşdir', icon: 'layers' };
    case 'profile': return { kind: 'Anket', icon: 'doc' };
    default: return { kind: 'Seçim', icon: 'check' };
  }
}

function lessonLabel(lesson: Lesson) {
  return lessonCaption(lesson).join(' · ');
}
/** The label's segments, most important first: KindChip drops “1-ci hissə” when its row is narrow (owner, 18 Dec 2026). */
function lessonCaption(lesson: Lesson): string[] {
  if (lesson.reviewOf) return ['Gündəlik təkrar'];
  if (lesson.skillCheck) return ['Bacarıq yoxlaması'];
  if (lesson.exam) return ['Bölmə imtahanı'];
  const n = lesson.number ?? lesson.order;
  return lesson.part ? [`Dərs ${n}`, `${ordinal(lesson.part)} hissə`] : [`Dərs ${n}`];
}

/** Exam score: only verified first answers count (Expo Go cannot check speech — those stay “Yoxlanmadı”).
 *  Pass = at least 70 % of the verified answers, and at least 60 % of the tasks verified. */
export function examScore(lesson: Lesson, records: Record<string, TaskRecord>) {
  const ids = lessonTaskIds(lesson).required.concat(lessonTaskIds(lesson).optional);
  const verified = ids.filter(id => records[id]?.first);
  const correct = verified.filter(id => records[id]?.first === 'correct').length;
  const percent = verified.length ? Math.round(correct / verified.length * 100) : 0;
  const enough = ids.length > 0 && verified.length >= Math.ceil(ids.length * .6);
  return { percent, correct, verified: verified.length, total: ids.length, enough, passed: enough && isPass(percent) };
}

/** Task id → its lesson practises am/is/are (lessonTeachesBe). Built once; unknown ids count as practised (no partial). */
let beLessons: Map<string, boolean> | undefined;
function beTargetOf(id: string, reviewKey?: string): boolean {
  if (!beLessons) {
    beLessons = new Map();
    for (const l of designLessons) {
      const be = lessonTeachesBe(l);
      beLessons.set(`lesson:${l.id}`, be);
      for (const c of [...l.cards, ...(l.pool ?? [])]) if ('variants' in c || c.type === 'two') beLessons.set(c.id, be);
    }
  }
  if (reviewKey) { const from = beLessons.get(`lesson:${reviewKey.slice(0, reviewKey.indexOf(':'))}`); if (from !== undefined) return from; }
  return beLessons.get(id) ?? true;
}

/** First answers of tasks as skill answers (a `two` task is right when all its fields are; Kömək counts half). */
function skillAnswers(tasks: FlowCard[], all: Record<string, TaskRecord>): SkillAnswer[] {
  const out: SkillAnswer[] = [];
  for (const t of tasks) {
    if (!isTask(t)) continue;
    const ids = t.type === 'two' ? t.fields.map(f => f.id) : [t.id];
    const recs = ids.map(id => all[id]).filter(Boolean);
    if (!recs.length || recs.some(r => r!.unverified || r!.technical)) continue;
    // A speaking task answered in writing (“Yazaraq cavab ver”) is writing evidence, never speaking.
    out.push({ skill: recs.some(r => r!.written) ? 'writing' : skillOf(t), correct: recs.every(r => r!.first === 'correct'), assisted: recs.some(r => r!.assisted || r!.partial) });
  }
  return out;
}

/** Bilik siqnalı at the lesson end (approved mockup 2 Dec 2026): how it changed; the first time the mascot explains it. */
function SignalCard({ lesson, from }: { lesson: Lesson; from: number }) {
  const k = mapKeyOf(lesson);
  const completed = useUserStore(st => st.completedLessons); const partial = useUserStore(st => st.lessonPartial) ?? {};
  const rec = useSkillStore(st => st.lessons[k]); const introSeen = useSkillStore(st => st.signalIntroSeen);
  const [showIntro] = useState(() => !useSkillStore.getState().signalIntroSeen);
  useEffect(() => { if (!introSeen) useSkillStore.getState().markSignalIntro(); }, [introSeen]);
  const now = lessonSignal(k, completed, partial, rec);
  const up = now > from;
  return <>
    <View style={s.signalCard}>
      <SignalBars level={now} size={44} faded={lessonFaded(rec) && now < signalOf({ percent: mapLessonPercent(k, completed, partial), checkPassed: Boolean(rec?.checkPassed) })} />
      <View style={{ flex: 1 }}>
        <Text style={s.signalKicker}>{up ? 'BİLİK SİQNALI GÜCLƏNDİ' : 'BİLİK SİQNALI'}</Text>
        <Text style={[ds.strong, { fontSize: 20, lineHeight: 25 }]}>{up ? `${SIGNAL_LABEL[from as 0].replace(' siqnal', '').replace('Siqnal yoxdur', 'Yox')} → ${SIGNAL_LABEL[now].replace(' siqnal', '')}` : SIGNAL_LABEL[now]}</Text>
        <Text style={ds.small}>{`${lesson.title} · ${mapLessonPercent(k, completed, partial)}%`}</Text>
      </View>
    </View>
    {/* The mascot at the top of the result screen says it once — no second mascot here. */}
    {showIntro ? <View style={s.introRow}>
      <View style={s.introBubble}><Text style={ds.body}>Bu, <Text style={{ ...font.extrabold }}>bilik siqnalın</Text>dır. Dərsi bitirdikcə güclənir, təkrar etməsən zəifləyir.</Text></View>
    </View> : null}
  </>;
}

/** Bacarıq yoxlaması result (approved mockup 2 Dec 2026): ring of the 4 skills, verdict, Bacarıram, each skill. */
function SkillCheckResult({ lesson, result }: { lesson: Lesson; result: CheckResult | null }) {
  if (!result) return <Text style={ds.subtitle}>Nəticə saxlanılır…</Text>;
  const sc = lesson.skillCheck!;
  const asked = SKILLS.filter(k => result.perSkill[k]);
  const fills = Object.fromEntries(asked.map(k => [k, result.perSkill[k]!.right / result.perSkill[k]!.total]));
  const canDo = CAN_DO[sc.mapKey];
  const weak = asked.filter(k => result.perSkill[k]!.right < result.perSkill[k]!.total);
  return <View style={s.gap}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
      <View accessible accessibilityLabel={asked.map(k => `${SKILL_LABEL[k]} ${result.perSkill[k]!.right} / ${result.perSkill[k]!.total}`).join(', ')} style={{ width: 150, height: 150, alignItems: 'center', justifyContent: 'center' }}>
        <SkillRing size={150} fills={fills} stroke={8} />
        {result.passed ? <Icon name="check" size={40} color={d.greenText} /> : <Icon name="alert" size={36} color={d.orangeText} />}
        <Text style={[ds.strong, { color: result.passed ? d.greenText : d.orangeText }]}>{result.passed ? 'Möhkəm' : 'Hələ yox'}</Text>
      </View>
      <View style={{ flex: 1, gap: 6 }}>
        <Text accessibilityRole="header" style={[ds.title, { fontSize: 26, lineHeight: 31 }]}>{lesson.title}</Text>
        <Text style={ds.subtitle}>{result.passed ? 'Yoxlamadan keçdin.' : 'Bu dəfə alınmadı.'}</Text>
      </View>
    </View>
    {result.passed && canDo ? <View style={s.canDo}><Icon name="check" size={20} color={d.greenText} /><Text style={[ds.body, { flex: 1, color: d.greenText }]}><Text style={{ ...font.extrabold }}>Bacarıram: </Text>{canDo}</Text></View> : null}
    <Card style={{ gap: 6 }}>
      <Text style={[ds.strong, { fontSize: 20 }]}>Bacarıqlar</Text>
      {asked.map(k => {
        const r = result.perSkill[k]!; const ok = r.right === r.total;
        return <View key={k} style={s.resultRow}>
          <Text style={[ds.body, { flex: 1 }]}>{SKILL_LABEL[k]}</Text>
          <View style={{ flexDirection: 'row', gap: 4 }} accessibilityLabel={`${r.right} / ${r.total}`}>{Array.from({ length: r.total }, (_, i) => <View key={i} style={[s.dot, i < r.right && { backgroundColor: RING_TEAL }]} />)}</View>
          <View style={[s.status, { borderColor: ok ? d.greenText : d.redText }]}><Text style={[s.statusText, { color: ok ? d.greenText : d.redText }]}>{ok ? 'Bacarırsan' : 'Məşq lazımdır'}</Text></View>
        </View>;
      })}
    </Card>
    <Text style={ds.body}>{result.passed
      ? weak.length ? `${weak.map(k => SKILL_LABEL[k]).join(' və ')} üzrə səhvlər Gündəlik təkrarda yenidən gələcək.` : 'Bütün bacarıqlar yerindədir.'
      : `Keçmək üçün cavabların ən azı ${CHECK_PASS}%-i və hər bacarıqdan ən azı biri düzgün olmalıdır. Hissələrə qayıt və ya sonra yenidən yoxla.`}</Text>
  </View>;
}

function ExamResult({ lesson, records, finish }: { lesson: Lesson; records: Record<string, TaskRecord>; finish: { completed: boolean } | null }) {
  const score = examScore(lesson, records);
  const saved = useRef(false);
  const tries = useUserStore(st => st.examHistory?.[lesson.id]) ?? [];
  useEffect(() => {
    if (!finish || saved.current || !score.enough) return;
    saved.current = true; useUserStore.getState().saveSectionExam(lesson.id, score.percent, score.passed);
  }, [finish, lesson.id, score.enough, score.percent, score.passed]);
  const color = { independent: d.greenText, assisted: d.orangeText, needsPractice: d.redText, unverified: d.lavenderText } as const;
  const tone = !score.enough ? d.lavenderText : score.passed ? d.greenText : d.redText;
  return <View style={s.gap}>
    <View style={[s.examScore, { borderColor: tone }]}>
      <Icon name="flag" size={30} color={tone} />
      <Text style={[ds.strong, { color: tone, textAlign: 'center' }]}>{!score.enough ? 'Nəticə yoxlanmadı' : score.passed ? 'İmtahandan keçdin' : 'Hələ keçmədin'}</Text>
      <Text style={[ds.small, { textAlign: 'center' }]}>{score.enough ? `${score.verified} yoxlanan cavabdan ${score.correct}-i düzgündür.` : 'Çox tapşırıq yoxlanmadı (səs və ya keçid). Yenidən cəhd et.'}</Text>
    </View>
    {lesson.result.goals.map(g => {
      const st = g.tasks.every(id => records[id]?.first === 'correct') ? 'independent' as const : g.tasks.some(id => records[id]?.first === 'wrong') ? 'needsPractice' as const : 'unverified' as const;
      return <View key={g.text} style={s.resultRow}>
        <Text style={[ds.body, { flex: 1 }]}>{g.text}</Text>
        <View style={[s.status, { borderColor: color[st] }]}><Text style={[s.statusText, { color: color[st] }]}>{st === 'independent' ? 'Bacarırsan' : st === 'needsPractice' ? 'Məşq lazımdır' : 'Yoxlanmadı'}</Text></View>
      </View>;
    })}
    {tries.length > 1 ? <Text style={ds.small}>{`Cəhd ${tries.length}${tries.some(t => t.passed) ? ' · keçmisən' : ''}`}</Text> : null}
    {finish && score.passed ? <SectionSkills unit={lesson.unit ?? 1} /> : null}
    <Text style={ds.body}>{score.passed ? lesson.result.closing : '“Məşq lazımdır” yazılan bacarıqların dərslərinə qayıt, sonra imtahanı yenidən ver.'}</Text>
  </View>;
}

/** Bölmə sonu (approved mockup, 2 Dec 2026): the section's 4 skills in words and its 8 lessons as “Bacarıram” tiles.
 *  No level badge, no %; a lesson not yet Möhkəm opens its Bacarıq yoxlaması. */
function SectionSkills({ unit }: { unit: number }) {
  const router = useRouter();
  const lessons = useSkillStore(st => st.lessons); const now = Date.now();
  const nums = [1, 2, 3, 4, 5, 6, 7, 8].filter(n => CAN_DO_SHORT[`${unit}-${n}`]);
  const avg = (k: typeof SKILLS[number]) => {
    const v = nums.map(n => lessons[`${unit}-${n}`]?.skills[k]).filter(Boolean).map(r => skillFill(r, now));
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : -1;
  };
  const word = (v: number) => v >= .85 ? ['Güclü', d.greenText] as const : v >= .7 ? ['Yaxşı', '#2F8F7B'] as const : ['Məşq lazımdır', d.orangeText] as const;
  const solid = nums.filter(n => lessons[`${unit}-${n}`]?.checkPassed).length;
  return <>
    <Card style={{ gap: 10 }}>
      <Text style={[ds.strong, { fontSize: 20 }]}>Bacarıqların</Text>
      <View style={s.skillGrid}>{SKILLS.map(k => { const v = avg(k); if (v < 0) return null; const [w, c] = word(v); return <View key={k} style={s.skillCell}>
        <View style={s.skillHead}><Text style={ds.small}>{SKILL_LABEL[k]}</Text><Text style={[s.statusText, { color: c }]}>{w}</Text></View>
        <View style={s.skillTrack}><View style={[s.skillFill, { width: `${Math.round(v * 100)}%` }]} /></View>
      </View>; })}</View>
    </Card>
    <View style={s.chipRow}><Text style={[ds.strong, { fontSize: 18 }]}>İndi bacarıram</Text><Text style={ds.small}>{`${solid} / ${nums.length} möhkəm`}</Text></View>
    <View style={s.tiles}>{nums.map(n => {
      const key = `${unit}-${n}`; const ok = Boolean(lessons[key]?.checkPassed);
      const icon = ICONS[`u${unit}_${n}`] ?? ICONS[partsOf(key)[0]?.id ?? ''];
      return <Pressable key={key} accessibilityRole={ok ? 'text' : 'button'} accessibilityLabel={`${CAN_DO_SHORT[key]}${ok ? ', möhkəm' : ', möhkəmləndir'}`} disabled={ok}
        onPress={() => router.push({ pathname: '/lesson/session', params: { id: `check:${key}` } })} style={[s.tile, ok ? s.tileOk : s.tileOpen]}>
        <View style={[s.tileIcon, !ok && { backgroundColor: '#EEF0F5' }]}>{icon ? <LessonIcon name={icon} size={22} color={ok ? d.purple : '#9CA3B8'} /> : null}</View>
        <View style={{ flex: 1, gap: 2 }}><Text style={[s.tileText, !ok && { color: '#475569' }]}>{CAN_DO_SHORT[key]}</Text>{ok ? null : <Text style={s.tileMore}>Möhkəmləndir ›</Text>}</View>
        {ok ? <View style={s.tileCheck}><Icon name="check" size={11} color="#fff" stroke={3} /></View> : null}
      </Pressable>;
    })}</View>
  </>;
}

const RING_TEAL = '#2BA68C';
const s = StyleSheet.create({
  v2Line: { fontSize: 17, lineHeight: 23, fontWeight: '600', color: d.slate },
  v2Do: { fontWeight: '800', color: d.ink },
  signalCard: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 22, borderWidth: 1, borderColor: '#BFE6CC', backgroundColor: '#F2FBF8', paddingVertical: 14, paddingHorizontal: 16 },
  signalKicker: { color: '#2F8F7B', fontSize: 13, letterSpacing: .6, ...font.extrabold },
  introRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  introBubble: { flex: 1, paddingVertical: 11, paddingHorizontal: 14, borderRadius: 20, borderTopLeftRadius: 6, backgroundColor: '#fff', shadowColor: '#5B4B9A', shadowOpacity: .08, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  canDo: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 22, borderWidth: 1, borderColor: '#BFE6CC', backgroundColor: '#DDF4E3', paddingVertical: 12, paddingHorizontal: 14 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#E5E7EB' },
  skillGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 10, columnGap: 18 },
  skillCell: { width: '46%', gap: 5 },
  skillHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  skillTrack: { height: 6, borderRadius: 3, backgroundColor: '#EEF0F4', overflow: 'hidden' },
  skillFill: { height: 6, borderRadius: 3, backgroundColor: '#2BA68C' },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: '48.5%', minHeight: 66, flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, paddingRight: 26, borderRadius: 16 },
  tileOk: { backgroundColor: '#fff', borderWidth: 1, borderColor: d.border },
  tileOpen: { backgroundColor: '#F6F7FB', borderWidth: 1, borderStyle: 'dashed', borderColor: '#CBCFDC' },
  tileIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: '#F3F0FF', alignItems: 'center', justifyContent: 'center' },
  tileText: { color: d.title, fontSize: 13, lineHeight: 17, ...font.extrabold },
  tileMore: { color: '#6B45C8', fontSize: 11, ...font.extrabold },
  tileCheck: { position: 'absolute', right: 6, top: 6, width: 16, height: 16, borderRadius: 8, backgroundColor: '#2BA68C', alignItems: 'center', justifyContent: 'center' },
  chipRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  chipMeasure: { position: 'absolute', left: 0, top: 0, opacity: 0 },
  // Same size as KindChip (parts.tsx s.kind), in the disabled grey of the theme: practice, not a scored try.
  practiceTag: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5, backgroundColor: d.purpleDisabled },
  practiceTagText: { ...font.extrabold, fontSize: 14, letterSpacing: .6, color: d.slate },
  taskSub: { color: '#334155', fontSize: 20, lineHeight: 27, ...font.semibold, marginTop: -2 }, // larger, darker (user, 25 Nov 2026)
  audioLine: { color: d.title, fontSize: 22, lineHeight: 28, ...font.extrabold },
  // S1.novbe: two lines under each other in the voice card (smaller than one line, so both fit 360×640).
  talkLine: { color: d.title, fontSize: 18, lineHeight: 23, ...font.extrabold },
  talkWho: { color: d.inkSoft, fontSize: 15, lineHeight: 23, ...font.semibold },
  callTranscriptText: { color: d.ink, fontSize: 15, lineHeight: 20, ...font.extrabold },
  callReact: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#A7F3D0', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8 },
  callReactWho: { color: d.inkSoft, fontSize: 12, lineHeight: 15, ...font.bold },
  callReactText: { color: d.ink, fontSize: 15.5, lineHeight: 20, ...font.extrabold },
  utilRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  // Kömək steps (15 Dec 2026 mockup): strip dashes, “İLK SÖZ” label and dashed word box, the next-step button.
  helpStrip: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  helpDash: { width: 22, height: 6, borderRadius: 3, backgroundColor: '#E5E7EB' },
  helpDashOn: { backgroundColor: d.purple },
  helpLabel: { color: d.inkSoft, fontSize: 13, letterSpacing: .8, ...font.extrabold },
  helpWord: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: d.purple, backgroundColor: '#F7F5FF', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 10 },
  helpWordText: { color: d.title, fontSize: 20, ...font.extrabold },
  helpNext: { borderWidth: 2, borderColor: d.purple, backgroundColor: '#F7F5FF', borderRadius: 16, minHeight: 52, justifyContent: 'center', paddingHorizontal: 18 },
  helpNextText: { color: d.title, fontSize: 17, ...font.bold },
  samplePill: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingHorizontal: 16, paddingVertical: 6, borderRadius: 999, backgroundColor: '#fff', borderWidth: 1, borderColor: '#DDD6FE', flexShrink: 1 },
  micArea: { alignItems: 'center', justifyContent: 'center', paddingTop: 4 },
  examScore: { alignItems: 'center', gap: 6, padding: 18, borderRadius: 24, borderWidth: 2, backgroundColor: '#fff' },
  screen: { flex: 1, backgroundColor: d.bg },
  dim: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,.25)' },
  contentSnug: { paddingTop: 2, paddingBottom: 4 },
  content: { paddingHorizontal: layout.side, paddingTop: 6, paddingBottom: 16 },
  footer: { paddingHorizontal: layout.side, paddingTop: 8, gap: 10 },
  footerSnug: { paddingTop: 4, gap: 6 },
  gap: { gap: 14 },
  gapSnug: { gap: 10 },
  gapDense: { gap: 8 },
  gapSnugDense: { gap: 6 },
  work: { gap: 14, paddingVertical: 8 },
  workSnug: { gap: 10, paddingVertical: 4 },
  workDense: { gap: 8, paddingVertical: 2 },
  workSnugDense: { gap: 6, paddingVertical: 0 },
  titleSnug: { fontSize: 28, lineHeight: 34 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  disc: { backgroundColor: 'rgba(142,99,232,.13)', alignItems: 'center', justifyContent: 'center' },
  goal: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 58 },
  goalIcon: { width: 44, alignItems: 'center' },
  vline: { width: 1, alignSelf: 'stretch', marginVertical: 8, backgroundColor: d.border },
  transcript: { borderRadius: 16, backgroundColor: d.purpleSoft, padding: 12, gap: 4 },
  transcriptText: { color: d.purple, fontSize: 20, ...font.extrabold },
  sampleLabel: { color: d.inkSoft, fontSize: 16, ...font.semibold },
  sampleText: { flexShrink: 1, color: d.purple, fontSize: 20, lineHeight: 26, ...font.extrabold },
  notice: { color: d.purple, fontSize: 15, ...font.bold },
  resultRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap', paddingVertical: 4 },
  status: { borderWidth: 1.5, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 13, ...font.bold },
});

// Qaydaya bax helpers.
function ruleOfTaskTitle(id: string) { return getRule(id)?.title ?? ''; }
function ruleCard(id: string) { return getRule(id)?.card; }

/** “Səhnədə tap” whose picture file is not there yet (3D removed, 15 Dec 2026): the options show as a list, so the title
 *  must not promise a scene. Returns to “Səhnədə tap” by itself once the picture is added to SCENE_IMAGES. */
function sceneTitleWithoutPicture(task: DesignTask): string | undefined {
  return task.type === 'choice' && task.title === 'Səhnədə tap' && task.spots && !task.drawn && !task.map && !sceneImage(task.scenes) ? 'Düzünü seç' : undefined;
}

/** The task picture. */
function ScenePicture({ source, wide }: { source: NonNullable<ReturnType<typeof sceneImage>>; wide?: boolean }) {
  // One band (PictureBand, 2 Dec 2026): it never shrinks to fit; with room to spare it takes the card width.
  return <PictureBand source={source} wide={wide} />;
}
