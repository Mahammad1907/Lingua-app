// Screens for the new task kinds (approved mockups, 13 noyabr 2026).
// Principle: every task is a small conversation — speech bubbles, avatars, a message thread.
// No paired two-column buttons, no 2×2 picture grids, no 3D button shadows, no gradients or emoji.
import { Image, type ImageSource } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Mascot } from './Mascot';
import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import Reanimated, { FadeIn, FadeInDown, FadeOut, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { AccessibilityInfo, Animated, Easing, Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { Text } from '../AppText';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path, Rect } from 'react-native-svg';
import { characterAz, hasCharacterName } from '../../config/characters';
import { missingScenes, sceneImage } from '../../config/sceneImages';
import type { ChatLine, DrawnScene as DrawnSceneData, ExplainCard, MatchTask, WordCard, Who } from '../../data/designLessonTypes';
import { glossOf } from '../../data/unit1/glossary';
import Icon, { type IconName } from './Icons';
import { DenseFit, SnugFit, ds, KindChip, LessonCaption, nameSlot, Pop, tapHaptic, TalkFit } from './parts';
import { ArtReport, useArtFit, useArtLayout } from './fit';
import { d, font, radius, shadow } from './theme';
import { FACE_BOXES, faceCrop } from './avatarStandard';
import { Reading, splitStress } from './Reading';


type Mark = 'correct' | 'wrong' | undefined;
const markColor = (m: Mark, fallback: string) => m === 'correct' ? d.greenText : m === 'wrong' ? d.redText : fallback;

/** Round avatar: the mascot, or the girl's / boy's 3D portrait (27 Nov 2026); anyone else a neutral circle. */
const portraits = { G: require('../../../assets/characters/girl.webp'), B: require('../../../assets/characters/boy.webp'), F: require('../../../assets/characters/friend.webp') } as const;
const portraitRole = { G: 'girl', B: 'boy', F: 'friend' } as const;
const portraitRing = { G: d.purple, B: d.orange, F: '#14B8A6' } as const;
/** V2 chat faces: the R1 guests' still poses (assets/screens/r1; mouth closed) and the café waiter's table pose. The crop is never written by hand: the head box
 *  is measured from the picture (scripts/measure-faces.py → faceBoxes.json) and placed by the avatar standard (avatarStandard.ts). */
const FACES = {
  bun: { src: require('../../../assets/screens/r1/bun_neutral.webp'), box: FACE_BOXES.bun, label: 'Nora' },
  // The café's waiter: his table pose (the S1 / S3 scene's own picture, no second file), head box measured.
  cafeman: { src: require('../../../assets/screens/l1/table_cafeman.webp'), box: FACE_BOXES.cafeman, label: 'Kafe işçisi' },
  // The office colleague (S1 u6d4_c08@review, 18 Dec 2026): her table pose, head box measured; the card names her.
  glasses: { src: require('../../../assets/screens/l1/table_glasses.webp'), box: FACE_BOXES.glasses, label: 'Həmkarın' },
  // Ali (19 Dec 2026, L1.tap d3_c05): his R1 still pose (mouth closed), head box measured; the card names him.
  curly: { src: require('../../../assets/screens/r1/curly_neutral.webp'), box: FACE_BOXES.curly, label: 'Ali' },
} as const;
export type FaceArt = keyof typeof FACES;
export function Avatar({ who, size = 34, talking = false, face, label }: { who: Who; size?: number; talking?: boolean; face?: FaceArt; /** who the face is here (“Kafe işçisi”), else FACES' own label */ label?: string }) {
  if (face) {
    const f = FACES[face], c = faceCrop(f.box, size);
    return <View accessibilityLabel={label ?? f.label} style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: d.purpleSoft, overflow: 'hidden' }}>
      <Image source={f.src} style={{ position: 'absolute', ...c }} contentFit="fill" />
    </View>;
  }
  // The head picture sits inside the circle with a margin, so the hood is never cut by the circle's edge.
  if (who === 'M') return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' }}>
    <Mascot variant="head" width={size * .8} height={size * .8} talking={talking} label={characterAz('mascot') || 'Maskot'} />
  </View>;
  if (who === 'G' || who === 'B' || who === 'F') {
    const role = portraitRole[who];
    return <View accessibilityLabel={characterAz(role) || ({ girl: 'Qız', boy: 'Oğlan', friend: 'Dost' } as const)[role]}
      style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 2, borderColor: portraitRing[who], backgroundColor: '#FFF1DA', overflow: 'hidden' }}>
      <Image source={portraits[who]} style={{ width: '100%', height: '100%' }} contentFit="cover" />
    </View>;
  }
  // Someone without a character (a new acquaintance): a calm neutral circle with a simple person mark.
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden' }}>
    <Svg width={size * .7} height={size * .7} viewBox="0 0 40 40">
      <Circle cx={20} cy={15} r={8} fill="#B9A9E8" /><Path d="M5 40c1-9 7-14 15-14s14 5 15 14z" fill="#B9A9E8" />
    </Svg>
  </View>;
}

/** Word marks of the screen (8 Dec 2026): `fresh` — the words this task teaches by highlighting (Bölmə 5+, first
 *  appearance only, from src/data/freshWords.ts); `extra` — meanings of words highlighted in earlier lessons, so they stay
 *  tappable later. Given by the lesson screen; empty elsewhere. */
export interface FreshMark { word: string; az: string; reading?: string; context?: string }
export const WordMarks = createContext<{ fresh: Map<string, FreshMark>; extra?: (w: string) => unknown }>({ fresh: new Map() });
const markKey = (w: string) => w.toLowerCase().replace(/[’‘]/g, "'");
const bare = (p: string) => p.replace(/^[“"(]+|[.,!?”")…]+$/g, '');
/** A new word is found with every non-letter stripped from both ends (“bag:”, ‘bag’, bag—) — the same as check-taught. */
export const freshBare = (p: string) => p.replace(/^[^A-Za-z'’]+|[^A-Za-z'’]+$/g, '').replace(/^['’]+|['’]+$/g, '');

/** The small “YENİ” mark right after a highlighted word (variant B, user 8 Dec 2026). */
function FreshTag() {
  return <View style={s.freshTag} accessible={false}><Text style={s.freshTagText}>YENİ</Text></View>;
}

/** English text whose known words can be tapped (meaning + sound). Other characters stay plain.
 *  A new word of this task (Bölmə 5+) is highlighted: purple, lavender background, underline and “YENİ” — tappable even
 *  when the rest of the text is not (`freshOnly`: only the new words are tappable, e.g. inside an answer option). */
export function TapText({ text: raw, style, onWord, freshOnly }: { text: string; style: any; onWord?: (w: string) => void; freshOnly?: boolean }) {
  const text = nameSlot(raw);
  const marks = useContext(WordMarks);
  const parts = text.split(/(\s+)/);
  const hasFresh = marks.fresh.size > 0 && parts.some(p => marks.fresh.has(markKey(freshBare(p))));
  if (!onWord && !hasFresh) return <Text style={style}>{text}</Text>;
  return <Text style={style}>{parts.map((p, i) => {
    const fw = freshBare(p);
    if (fw && marks.fresh.has(markKey(fw))) {
      const word = fw, at = p.indexOf(word);
      return <Text key={i}>{p.slice(0, at)}<Text onPress={onWord ? () => { tapHaptic(); onWord(word); } : undefined} suppressHighlighting={false}
        accessibilityRole={onWord ? 'button' : undefined} accessibilityLabel={`Yeni söz: ${word}`} style={s.fresh}>{word}</Text><FreshTag />{p.slice(at + word.length)}</Text>;
    }
    const word = bare(p);
    if (!word || !onWord || freshOnly) return p;
    const g = glossOf(word) ?? marks.extra?.(word);
    // Known words: dotted underline, tap → meaning.
    return g ? <Text key={i} onPress={() => { tapHaptic(); onWord(word); }} suppressHighlighting={false} style={{ textDecorationLine: 'underline', textDecorationStyle: 'dotted', textDecorationColor: d.lavenderMist }}>{p}</Text> : p;
  })}</Text>;
}

/** THE task picture (2 Dec 2026, user): one fixed frame on every screen — PIC_W × PIC_H, rounded like the cards, in the
 *  middle; the picture fills it (our pictures are 1200×670 or 1200×805, so at most a thin top/bottom edge is cut).
 *  It never shrinks. On a form it is the form's top, with the form title on it. */
export const PIC_W = 280, PIC_H = 156;
export function PictureBand({ source, title, subtitle, wide }: { source: ImageSource | number; title?: string; subtitle?: string; wide?: boolean }) {
  // wide (4 Dec 2026, user): a task picture takes the cards' width, same proportions, when the screen has room.
  return <View style={[s.band, wide && s.bandWide]}>
    <Image source={source} style={StyleSheet.absoluteFill} contentFit="cover" accessibilityIgnoresInvertColors />
    {title ? <LinearGradient colors={['rgba(91,33,182,0)', 'rgba(91,33,182,.92)']} style={s.bandTitle}>
      <Icon name="doc" size={22} color="#fff" />
      <View style={{ flex: 1 }}><Text style={s.bandTitleText}>{title}</Text>{subtitle ? <Text style={s.bandSub}>{subtitle}</Text> : null}</View>
    </LinearGradient> : null}
  </View>;
}

/** Temporary dashed frame where a picture will go (docs/SEKIL_SIYAHISI.md). */
export function ImageSlot({ scenes, height = 150 }: { scenes?: string[]; height?: number }) {
  const notes = missingScenes(scenes);
  const art = useArtFit(); const onArt = useArtLayout();
  if (!notes.length) return null;
  // Temporary, deliberately loud marker so the user sees every place that waits for a picture.
  return <View onLayout={onArt} style={[s.imageSlot, { minHeight: Math.round(height * art) }]} accessibilityLabel="Burada şəkil olacaq">
    {notes.map(n => <Text key={n} style={s.slotNote}>ŞƏKİL {n}</Text>)}
  </View>;
}

/** Round sound buttons used everywhere, icons only (user, 13 Nov 2026): purple play and the turtle (slow). */
/** THE listening button (rule G6, 24 Nov 2026): every “listen” control uses this same round button and the ▶ icon. */
export function SoundButton({ onPress, size = 48, playing, label = 'Dinlə', soft }: { onPress: () => void; size?: number; playing?: boolean; label?: string; soft?: boolean }) {
  // soft (25 Nov 2026): lavender round with a purple ▶ — used inside white cards (Uyğunlaşdır). Same ▶ icon everywhere.
  return <Pop accessibilityRole="button" accessibilityLabel={playing ? 'Dinləmə gedir' : label} onPress={() => { tapHaptic(); onPress(); }} hitSlop={Math.max(4, Math.ceil((44 - size) / 2))}
    style={[s.playRound, soft && { backgroundColor: d.purpleSoft }, { width: size, height: size, borderRadius: size / 2 }]}>
    <View style={{ marginLeft: size * .06 }}><SoundIcon size={size * .46} color={soft ? d.purple : '#fff'} /></View>
  </Pop>;
}
/** The listening icon itself, for places that draw their own round (rule G6). */
export function SoundIcon({ size = 22, color = '#fff' }: { size?: number; color?: string }) {
  return <Icon name="play" size={size} color={color} />;
}
export const PlayButton = SoundButton;
export function SlowButton({ onPress, size = 48 }: { onPress: () => void; size?: number }) {
  return <Pressable accessibilityRole="button" accessibilityLabel="Yavaş dinlə" onPress={onPress} hitSlop={4}
    style={({ pressed }) => [s.slowRound, { width: size, height: size, borderRadius: size / 2 }, pressed && { opacity: .85 }]}>
    <Icon name="turtle" size={size * .55} color={d.purple} />
  </Pressable>;
}

/** What the other person says: avatar, the sentence and a ▶ under it. No sound wave (user, 27 Nov 2026: ▶ is enough). */
export function SayBubble({ who, text, onPlay, onSlow, playing, onWord }: { who: Who; text: string; onPlay?: () => void; onSlow?: () => void; playing?: boolean; onWord?: (w: string) => void }) {
  // One row (30 Nov 2026, screen check: “Söhbəti tamamla” was up to 255 pt too tall): avatar · sentence · ▶ —
  // the ▶ no longer takes its own row under the text, the avatar is smaller. Text size stays.
  const dense = useContext(DenseFit);
  // Snug + compact (17 Dec 2026, 360×640): less padding and line spacing; the text keeps its 20 pt.
  const snug = useContext(SnugFit) && dense;
  return <View style={[s.sayCard, dense && { padding: 8, gap: 10 }, snug && { paddingVertical: 5 }, shadow]}>
    <Avatar who={who} size={dense ? 32 : 44} />
    <View style={{ flex: 1 }}>
      <TapText text={text} style={[s.sayText, snug && { lineHeight: 24 }]} onWord={onWord} />
    </View>
    {onPlay ? <PlayButton onPress={onPlay} playing={playing} size={dense ? 32 : 40} /> : null}
    {onSlow ? <><View style={s.vline} /><SlowButton onPress={onSlow} /></> : null}
  </View>;
}

function Bubble({ line, onWord }: { line: ChatLine; onWord?: (w: string) => void }) {
  return <View style={s.inRow}>
    <Avatar who={line.from} />
    <View style={s.inBubble}><TapText text={line.text} style={s.bubbleText} onWord={onWord} /></View>
  </View>;
}

/** Chat thread for “Dialoqu tamamla” and “Mesaj yaz” (messenger design of 24 Nov 2026): a header with the partner's
 *  avatar, name, “Onlayn” and Kömək; “Bu gün”; their messages on the left with the time; the learner's bubble on the
 *  right. The learner's bubble appears once something is typed (the answer is typed in the field under the chat, one
 *  place only) and gets the time and ✓ only after Yoxla — before that it is not “sent”. */
export function ChatThread({ partner, from, lines, mine, placeholder, mark, chips, onSay, onSayMine, sayAs, missed, onWord, help, sent, posted, reply, partial, note, face, earlier, group, fill = 0, children }: {
  /** Accepted with a small slip (“Fikrin aydındır!”): unmarked, but the partner still replies. */ partial?: boolean;
  partner: string; from: Who; lines: ChatLine[]; mine: string; placeholder: string; mark?: Mark; chips?: ReactNode; onSay?: (t: string) => void; onWord?: (w: string) => void;
  /** The learner's own message: read by the narrator, never in the partner's voice (AGENTS 22). */ onSayMine?: (t: string) => void;
  /** A wrong answer (a practice miss too, which is not marked red): no ▶ under the learner's messages — the narrator's
   *  voice is a model, so a wrong sentence is never read aloud (owner, 16 Dec 2026: every chat). */ missed?: boolean;
  /** What a sent message's ▶ reads (W1, owner 16 Dec 2026): the message as it should be — an accepted spelling slip fixed. */ sayAs?: (t: string) => string;
  /** Kömək button, shown in the chat header. */ help?: ReactNode;
  /** The answer was checked: the learner's message counts as sent. */ sent?: boolean; children?: ReactNode;
  /** ↑ was tapped (before Yoxla): the bubble pops into place and the partner “types…” for a moment. */ posted?: boolean;
  /** The partner's reaction, shown only after a correct check (Dərs 1: emoji only; later: taught words). */ reply?: string;
  /** V2 W1.sesli: the partner's voice message (the app's AudioPanel), the first message of the chat. */ note?: ReactNode;
  /** V2: the partner's face in the header (FACES); none → the neutral circle or the character's portrait. */ face?: FaceArt;
  /** “Bir hissə qaldı” (W1): the learner's earlier message(s) of this one answer — sent, shown above the new one and
   *  marked with it after the check. */ earlier?: string[];
  /** V2 W1 group chat: the approved R1 group header (name + “N nəfər”, no picture); the reaction comes from one member. */
  group?: { members: number; replyBy: { from: Who; name: string; face?: FaceArt } };
  /** V2 W1 pilots (Faza 2): the screen's free height, given to the chat between its header and messages so the chat
   *  reaches the bottom like a messenger (the lesson screen's fitting counts it as its pad). */
  fill?: number;
}) {
  const dense = useContext(DenseFit);
  // Snug + compact (17 Dec 2026, 360×640): the header and the chat body lose padding; “Onlayn” (decoration) goes; messages stay.
  const snug = useContext(SnugFit) && dense;
  const now = new Date(), clock = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  // A typed message appears only once it is sent with ↑ (like a real chat — user, 28 Nov 2026: typing showed a bubble
  // already, so ↑ seemed to do nothing). Chip answers are built in place.
  const showMine = Boolean(chips || (mine && (posted || sent)));
  return <View style={[s.thread, shadow]}>
    <View style={[s.threadHead, dense && { paddingVertical: 6 }, snug && { paddingVertical: 2 }]}>
      {group ? null : <Avatar who={from} size={dense ? 34 : 44} face={face} label={face ? partner : undefined} />}
      <View style={{ flex: 1, minWidth: 96 }}>
        <Text style={s.threadName} numberOfLines={2}>{nameSlot(partner)}</Text>
        {snug ? null : <Text style={s.threadSub}>{group ? `${group.members} nəfər` : 'Onlayn'}</Text>}
      </View>
      {help ? <View style={s.helpSlot}>{help}</View> : null}
    </View>
    {fill > 0 ? <View style={{ height: fill }} /> : null}
    {/* Compact (30 Nov 2026): smaller head, no “Bu gün”, no minimum height — only when the screen does not fit. */}
    <View style={[s.threadBody, dense && { gap: 6, paddingVertical: 10, minHeight: 0 }, snug && { gap: 4, paddingVertical: 6 }]}>
      {dense ? null : <View style={s.today}><Text style={s.todayText}>Bu gün</Text></View>}
      {note}
      {lines.map((l, i) => {
        // A message without words (👋) is not read aloud.
        const speakable = /[A-Za-z]/.test(l.text) && Boolean(onSay);
        return <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
          <Pressable disabled={!speakable} onPress={() => onSay?.(l.text)} accessibilityHint={speakable ? 'Dinləmək üçün toxun' : undefined} style={{ flexShrink: 1 }}><Bubble line={l} onWord={onWord} /></Pressable>
          <Text style={s.msgTime}>{clock}</Text>
        </View>;
      })}
      {/* “Bir hissə qaldı”: each sent message has its own ▶ after the check (owner, 16 Dec 2026) — read in the order sent. */}
      {earlier?.map((m, i) => <View key={`${i}-${m}`} style={{ alignItems: 'flex-end', gap: 4 }}>
        <View accessibilityLabel={`Sənin mesajın: ${m}`}
          style={[s.outBubble, mark && { backgroundColor: markColor(mark, d.purple), borderColor: markColor(mark, d.purple) }]}>
          <Text style={[s.bubbleText, { color: '#fff' }]}>{nameSlot(m)}</Text></View>
        {sent && !missed && onSayMine && /[A-Za-z]/.test(m) ? <SoundButton size={28} label={`Dinlə: ${m}`} onPress={() => onSayMine(sayAs ? sayAs(m) : m)} /> : null}
      </View>)}
      {showMine ? <View style={{ alignItems: 'flex-end', gap: 4 }}>
        <Pops on={Boolean(posted || sent)}><View accessibilityLabel={mine ? `Sənin cavabın: ${mine}` : placeholder}
          style={[s.outBubble, mark && { backgroundColor: markColor(mark, d.purple), borderColor: markColor(mark, d.purple) }, chips ? s.outChips : null]}>
          {chips ?? <Text style={[s.bubbleText, { color: '#fff' }]}>{nameSlot(mine)}</Text>}
        </View></Pops>
        {sent ? <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {/* After the check: hear what you wrote — never after a wrong answer (missed). */}
          {!missed && onSayMine && /[A-Za-z]/.test(mine) ? <SoundButton size={28} label={`Dinlə: ${mine}`} onPress={() => onSayMine(sayAs ? sayAs(mine) : mine)} /> : null}
          <Text style={s.msgTime}>{clock}</Text><Icon name="check" size={16} color={d.purple} /></View> : null}
      </View> : null}
      {posted && !sent ? <TypingDots key={mine} /> : null}
      {sent && (mark === 'correct' || partial) && reply ? <Reanimated.View entering={FadeInDown.springify().damping(14)} style={s.inRow}>
        {group ? <><Avatar who={group.replyBy.from} face={group.replyBy.face} label={group.replyBy.face ? nameSlot(group.replyBy.name) : undefined} />
          <View style={s.inBubble}><Text style={[s.groupFrom, { color: memberNameColor(group.replyBy.from) }]}>{nameSlot(group.replyBy.name)}</Text><Text style={s.bubbleText}>{reply}</Text></View></>
          : <><Avatar who={from} face={face} /><View style={s.inBubble}><Text style={s.bubbleText}>{reply}</Text></View></>}</Reanimated.View> : null}
    </View>
    {children}
  </View>;
}

/** A group member's name colour in a group chat (R1 “Cavabsız qalan”, W1 group chats): one shared rule. */
export const memberNameColor = (who: Who) => who === 'G' ? d.purple : who === 'B' ? d.orangeText : d.slate;

/** “Situasiya cavabı” (pilot u6d4_c08, 17 Dec 2026, mockup claude-situasiya-maket-v3): face to face, so no chat frame.
 *  After an answer, under the partner's line: the learner's answer (green right, orange partial or a part missing, red
 *  wrong) and — only after a right or partial answer — the partner's reaction. Before the answer the soft “Sənin cavabın”
 *  place (WaitBubble) sits in the Kömək row, so the screen is no taller than an ordinary speaking task. */
export function SituationTalk({ mine, tone, reaction, who, face, faceLabel, onSay, onSayMine }: { mine?: string; tone?: 'correct' | 'partial' | 'wrong';
  /** The partner's pictured face (a stranger without a character, e.g. the café's waiter) — never the grey circle. */ face?: FaceArt; faceLabel?: string;
  /** S1 after a right answer (18 Dec 2026, as W1): ▶ beside the learner's bubble instead of the result panel's mint card. */ onSayMine?: () => void;
  reaction?: string; who: Who; onSay?: (t: string) => void }) {
  const dense = useContext(DenseFit);
  if (!mine && !reaction) return null;
  const color = tone === 'correct' ? d.greenText : tone === 'wrong' ? d.redText : tone === 'partial' ? d.action : d.purple;
  const bubble = mine ? <View accessibilityLabel={`Sənin cavabın: ${mine}`} style={[s.outBubble, { backgroundColor: color, borderColor: color }, dense && { paddingVertical: 8 }, onSayMine && { alignSelf: 'auto', flexShrink: 1 }]}>
    <Text style={[s.bubbleText, { color: '#fff' }]}>{nameSlot(mine)}</Text></View> : null;
  return <View style={{ gap: dense ? 6 : 8 }}>
    {mine ? <Pops on>{onSayMine ? <View style={s.mineRow}><SoundButton size={28} label={`Dinlə: ${mine}`} onPress={onSayMine} />{bubble}</View> : bubble}</Pops> : null}
    {reaction ? <Reanimated.View entering={FadeInDown.springify().damping(14)} style={s.inRow}>
      <Avatar who={who} face={face} label={faceLabel} /><Pressable accessibilityRole="button" accessibilityHint="Dinləmək üçün toxun" onPress={() => onSay?.(reaction)} style={s.inBubble}>
        <Text style={s.bubbleText}>{reaction}</Text></Pressable></Reanimated.View> : null}
  </View>;
}
/** The soft lavender place of the learner's answer before it is given (Situasiya cavabı). */
export function WaitBubble() {
  return <View accessibilityLabel="Sənin cavabın: hələ yoxdur" style={s.waitBubble}><Text style={s.waitText}>Sənin cavabın</Text></View>;
}

/** Springs a just-sent bubble into place (scale 0.85 → 1). */
export function Pops({ on, children }: { on: boolean; children: ReactNode }) {
  const k = useSharedValue(1);
  useEffect(() => { if (on) { k.value = .85; k.value = withSpring(1, { damping: 11, stiffness: 240 }); } }, [on, k]);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: k.value }] }));
  return <Reanimated.View style={a}>{children}</Reanimated.View>;
}

/** The partner “is typing…”: three dots for half a second after the learner sends (25 Nov 2026). */
export function TypingDots({ ms = 500, onDone }: { ms?: number; onDone?: () => void }) {
  const [shown, setShown] = useState(true);
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withRepeat(withTiming(1, { duration: 420 }), -1, true);
    const id = setTimeout(() => { setShown(false); onDone?.(); }, ms);
    return () => clearTimeout(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const a0 = useAnimatedStyle(() => ({ opacity: .35 + .65 * t.value }));
  const a1 = useAnimatedStyle(() => ({ opacity: 1 - .65 * t.value }));
  if (!shown) return null;
  return <Reanimated.View entering={FadeIn.duration(120)} exiting={FadeOut.duration(120)} accessibilityLabel="Yazır" style={[s.inBubble, { flexDirection: 'row', gap: 5, alignSelf: 'flex-start', paddingVertical: 14 }]}>
    <Reanimated.View style={[s.dot, a0]} /><Reanimated.View style={[s.dot, a1]} /><Reanimated.View style={[s.dot, a0]} />
  </Reanimated.View>;
}

/** The reply being built: each picked word is a chip inside the learner's bubble; tapping it sends it back to its place. */
export function PickedChips({ tiles, picked, onRemove, disabled, placeholder, extra }: { tiles: string[]; picked: number[]; onRemove: (i: number) => void; disabled?: boolean; placeholder: string;
  /** An emoji added to the reply (Bölmə 6, approved mockup): one more chip after the words; tapping it takes it away. */ extra?: { label: string; onRemove: () => void } }) {
  const dense = useContext(DenseFit);
  if (!picked.length && !extra) return <Text style={[s.bubbleText, { color: d.lavenderText }]}>{placeholder}</Text>;
  return <View style={s.chipsRow}>
    {picked.map(i => <Pressable key={i} accessibilityRole="button" accessibilityLabel={`${tiles[i]}, geri qaytar`} disabled={disabled} onPress={() => onRemove(i)} hitSlop={4} style={[s.chip, dense && { minHeight: 36 }]}>
      <Text style={s.chipText}>{nameSlot(tiles[i])}</Text>
    </Pressable>)}
    {extra ? <Pressable accessibilityRole="button" accessibilityLabel={`Emoji ${extra.label}, geri qaytar`} disabled={disabled} onPress={extra.onRemove} hitSlop={4} style={[s.chip, dense && { minHeight: 36 }]}>
      <Text style={s.chipText}>{extra.label}</Text>
    </Pressable> : null}
  </View>;
}

/** Emoji keys after the word tiles (Bölmə 6, 12 Dec 2026, approved mockup): one may be added to the reply; never graded. */
export function EmojiKeys({ emoji, value, onPick, disabled }: { emoji: string[]; value: string; onPick: (e: string) => void; disabled?: boolean }) {
  const dense = useContext(DenseFit);
  return <>{emoji.map(e => <Pressable key={e} accessibilityRole="button" accessibilityLabel={`Emoji ${e}`} accessibilityState={{ selected: value === e, disabled }} disabled={disabled}
    onPress={() => onPick(value === e ? '' : e)} style={({ pressed }) => [s.emojiKey, dense && { minHeight: 38 }, value === e && s.emojiKeyOn, pressed && { transform: [{ scale: .96 }] }]}>
    <Text style={s.emojiText}>{e}</Text>
  </Pressable>)}</>;
}

/** Word tiles under the chat. Each word keeps its own place: a used word stays there faded; tapping a word says it and adds it. */
export function TileTray({ tiles, picked, onPick, onSay, disabled, extra }: { tiles: string[]; picked: number[]; onPick: (i: number) => void; onSay?: (t: string) => void; disabled?: boolean;
  /** Keys after the tiles in the same row (EmojiKeys). */ extra?: ReactNode }) {
  // Compact (2 Dec 2026, screen check: Mesaj yaz / Cümləni qur 23–46 pt too tall): lower tiles, smaller gaps, same text.
  const dense = useContext(DenseFit);
  return <View style={[s.tray, dense && { gap: 6, padding: 8 }]}>
    {tiles.map((t, i) => {
      const used = picked.includes(i);
      return <Pressable key={i} accessibilityRole="button" accessibilityLabel={used ? `${t}, artıq cavabdadır` : t} accessibilityState={{ disabled: disabled || used }}
        disabled={disabled || used} onPress={() => { onSay?.(t); onPick(i); }} style={({ pressed }) => [s.tile, dense && { minHeight: 38 }, used && s.tileUsed, pressed && { transform: [{ scale: .96 }] }]}>
        <Text style={[s.tileText, used && { color: d.purpleDisabledText }]}>{nameSlot(t)}</Text>
      </Pressable>;
    })}
    {extra}
  </View>;
}

/** “Sözü tamamla”: the speaker says one sentence with a gap; the options sit under it, centred. */
export function GapSentence({ before, after, options, value, onPick, onSay, mark, disabled, pieces, lit = -1, onReplay, onHelp }: {
  speaker?: Who; before: string; after: string; options: string[]; value: string; onPick: (o: string) => void; onSay?: (t: string) => void; mark?: Mark; disabled?: boolean;
  /** After the answer: the full correct sentence in pieces; `lit` is the piece being read (green). */
  pieces?: string[]; lit?: number; onReplay?: () => void; onHelp?: () => void;
}) {
  // Approved picture (25 Nov 2026): the sentence large in the middle, the gap a framed capsule, Dinlə · Kömək under it,
  // the choices as large white capsules at the bottom. Dinlə works only after the check (before, it would give the answer).
  const color = mark === 'correct' ? d.greenText : mark === 'wrong' ? d.redText : d.purple;
  const words = (x: string) => nameSlot(x).split(/\s+/).filter(Boolean);
  // Compact (3 Dec 2026, screen check): the sentence 26 pt instead of 32 and lower choice pills — only when the screen does not fit.
  const dense = useContext(DenseFit);
  const gt = dense ? s.gapTextDense : null;
  const sentence = pieces
    ? <Text style={[s.gapText, gt, s.gapCenter]}>{pieces.map((p, i) => <Text key={i} style={i === lit ? { color: d.greenText, backgroundColor: d.greenSoft } : null}>{nameSlot(p)}{p.endsWith('-') || i === pieces.length - 1 ? '' : ' '}</Text>)}</Text>
    : <View style={s.gapFlow}>
      {words(before).map((w, i) => <Text key={`b${i}`} style={[s.gapText, gt]}>{w}</Text>)}
      <View style={[s.gapCap, dense && s.gapCapDense, value ? { borderColor: color, backgroundColor: mark === 'correct' ? d.greenSoft : mark === 'wrong' ? d.redSoft : d.purpleSoft } : null]}>
        <Text style={[s.gapText, gt, { color: value ? color : '#B8BCCB' }]}>{value ? nameSlot(value) : '      '}</Text></View>
      {words(after).map((w, i) => <Text key={`a${i}`} style={[s.gapText, gt, i === 0 && /^[.,!?]/.test(w) && { marginLeft: -8 }]}>{w}</Text>)}
    </View>;
  // Natural height (29 Nov 2026): no flex stretching — the lesson screen centres the work area itself.
  // Snug + compact (17 Dec 2026, 360×640): word pills may be narrower (min 72 pt wide, still 44 pt tall), so short options
  // stand in one row instead of two; text size stays.
  const snug = useContext(SnugFit) && dense;
  return <View style={{ gap: dense ? 6 : 18 }}>
    <View style={{ gap: dense ? 6 : 22 }}>
      {sentence}
      <View style={s.gapTools}>
        <Pressable accessibilityRole="button" accessibilityState={{ disabled: !onReplay }} disabled={!onReplay} accessibilityLabel="Dinlə" onPress={() => { tapHaptic(); onReplay?.(); }}
          style={({ pressed }) => [s.gapTool, dense && { height: 34 }, !onReplay && { opacity: .45 }, pressed && { opacity: .8 }]}>
          <SoundIcon size={18} color={d.purple} /><Text style={s.gapToolText}>Dinlə</Text></Pressable>
        {onHelp ? <Pressable accessibilityRole="button" accessibilityLabel="Kömək" onPress={() => { tapHaptic(); onHelp(); }}
          style={({ pressed }) => [s.gapTool, s.gapToolLine, dense && { height: 34 }, pressed && { opacity: .8 }]}>
          <Icon name="bulb" size={18} color={d.purple} /><Text style={s.gapToolText}>Kömək</Text></Pressable> : null}
      </View>
    </View>
    <View style={[s.pills, snug && { gap: 8 }]}>
      {options.map(o => {
        const on = value === o;
        return <Pressable key={o} accessibilityRole="radio" accessibilityState={{ selected: on, disabled }} disabled={disabled} onPress={() => { tapHaptic(); onSay?.(o); onPick(o); }}
          style={({ pressed }) => [s.pill, dense && { minHeight: 44 }, snug && { minWidth: 72, paddingHorizontal: 16 }, s.softShadow, on && s.pillOn, on && mark && { borderColor: color, backgroundColor: mark === 'correct' ? d.greenSoft : d.redSoft }, pressed && { transform: [{ scale: .96 }] }]}>
          <Text style={[s.pillText, on && { color }]}>{nameSlot(o)}</Text>
        </Pressable>;
      })}
    </View>
  </View>;
}

/** “Kim nə dedi?”: sentence bubbles with a meaning slot; meanings below. Tap a slot, then a meaning (or just a meaning: it fills the first empty slot). */
/** Compact match rows (owner, 18 Dec 2026): the 28-pt ▶'s touch slop (SoundButton: (44 − 28) / 2 = 8) — the room kept free above
 *  and below the sentence line, so its 44-pt touch area never reaches a slot. */
const MATCH_SAY_SLOP = Math.max(4, Math.ceil((44 - 28) / 2));
export function MatchBoard({ task, pairs, active, onActive, onPlace, onSay, onSayN, marks, disabled, dense }: {
  task: MatchTask; pairs: Record<string, string>; active: string; onActive: (en: string) => void; onPlace: (az: string) => void; onSay?: (t: string) => void;
  /** The narrator (answer options: “Söhbəti sırala” tray chips); left out in exams, where options are silent (AGENTS 22). */
  onSayN?: (t: string) => void;
  marks?: Record<string, 'correct' | 'wrong'>; disabled?: boolean; dense?: boolean;
}) {
  if (task.mode === 'order' && task.gaps) return <GapBoard task={task} pairs={pairs} active={active} onActive={onActive} onPlace={onPlace} onSay={onSay} marks={marks} disabled={disabled} dense={dense} />;
  if (task.mode === 'order') return <OrderBoard task={task} pairs={pairs} active={active} onActive={onActive} onPlace={onPlace} onSay={onSay} onSayN={onSayN} marks={marks} disabled={disabled} dense={dense} />;
  // Letter → reading tasks (3 Dec 2026, user): a ▶ on the letter would give the answer away, so the letter is silent
  // and a tapped reading plays its letter's name instead. The extra (wrong) reading has no English sound.
  const letters = task.rows.every(r => /^[A-Z]$/.test(r.en));
  const used = new Set(Object.values(pairs));
  const meanings = [...task.rows.map(r => r.az), ...task.extra].sort((a, b) => a.localeCompare(b, 'az'));
  // The highlighted slot: the one the learner picked, otherwise the first empty one (where the next answer goes).
  const target = active && !pairs[active] ? active : task.rows.find(r => !pairs[r.en])?.en;
  // Redesign (25 Nov 2026): one white card per sentence (avatar · sentence · ▶, full-width slot under it),
  // then the answers as a borderless 2×2 grid. Green/red only after Yoxla.
  // Compact (30 Nov 2026): only when the screen does not fit — smaller avatar/▶/slot/chips, tighter gaps; text sizes stay.
  // One card (3 Dec 2026, screen check: “Kim nə dedi?” 125 pt too tall): the sentences are rows of ONE white card,
  // split by thin lines, instead of a card each; sentence 16 pt.
  const av = dense ? 28 : 36;
  return <View style={{ gap: dense ? 8 : 14 }}>
    <View style={[s.mCard, dense && s.mCardDense, { gap: 0 }]}>
      {task.rows.map((r, ri) => {
        const value = pairs[r.en], mark = marks?.[r.en], on = target === r.en && !disabled && !value;
        const slotStyle = value ? s.mSlotFilled : on ? s.mSlotActive : s.mSlotWaiting;
        // Compact rows with ▶ (owner, 18 Dec 2026): ▶ is 28 pt with a 44-pt touch area (8 pt round it). The gap under the sentence
        // line is that 8 pt (was 4) and the room above it too (row top 3 → 4, + the 1-pt line + the row above's 3), so the touch area
        // ends where a slot begins — no overlap, full widths, text unchanged.
        const saySpace = dense && Boolean(onSay) && !letters;
        return <View key={r.en} style={[{ gap: saySpace ? MATCH_SAY_SLOP : dense ? 4 : 8, paddingVertical: dense ? 3 : 8 }, saySpace && { paddingTop: MATCH_SAY_SLOP - 3 - 1 },
          ri > 0 && { borderTopWidth: 1, borderTopColor: '#F1F5F9' }]}>
          <View style={[s.mTop, dense && { gap: 8 }]}>
            {r.avatar ? <View style={[s.mAvatar, dense && { width: av, height: av, borderRadius: av / 2 }]}><Image source={r.avatar} style={{ width: av, height: av }} contentFit="cover" /></View> : <Avatar who={r.from && r.from !== 'me' ? r.from : 'other'} size={av} />}
            <Text style={s.mEn}>{nameSlot(r.en)}</Text>
            {onSay && !letters ? <SoundButton soft size={dense ? 28 : 36} label={`Dinlə: ${r.en}`} onPress={() => onSay(r.en)} /> : null}
          </View>
          <Pressable accessibilityRole="button" disabled={disabled}
            accessibilityLabel={value ? `${r.en}: ${value}. Silmək üçün toxun` : `${r.en}: mənası boşdur${on ? ', seçilib' : ''}`}
            onPress={() => { tapHaptic(); onActive(r.en); }}
            style={[s.mSlot, dense && { minHeight: 34 }, slotStyle,
              mark === 'correct' && { backgroundColor: d.greenSoft, borderColor: d.green, borderWidth: 1.5 }, mark === 'wrong' && { backgroundColor: d.redSoft, borderColor: d.red, borderWidth: 1.5 }]}>
            {/* Plain fade (25 Nov 2026): the spring zoom made the answer jump inside the slot. */}
            {value ? <Reanimated.View key={value} entering={FadeIn.duration(180)} style={s.mFilledRow}>
              <Text style={[s.mFilledText, mark && { color: markColor(mark, d.purple) }]}>{nameSlot(value)}</Text>
              {!disabled ? <Icon name="close" size={16} color={d.lavenderText} /> : null}
            </Reanimated.View>
              : <Text style={[s.mPrompt, !on && { opacity: 0 }]}>Mənasını seç...</Text>}
          </Pressable>
        </View>;
      })}
    </View>
    <View style={[s.mGrid, dense && { rowGap: 6 }]}>
      {meanings.map(m => {
        const gone = used.has(m);
        return <Reanimated.View key={`${m}|${gone}`} entering={gone ? undefined : FadeIn.duration(180)} style={s.mCell}>
          <Pressable accessibilityRole="button" accessibilityState={{ disabled: disabled || gone }} disabled={disabled || gone}
            onPress={() => { tapHaptic(); const heard = letters ? task.rows.find(r => r.az === m)?.en : undefined; if (heard) onSay?.(heard); onPlace(m); }}
            style={({ pressed }) => [s.mChip, dense && { minHeight: 34 }, gone ? s.mChipUsed : shadow, pressed && { transform: [{ scale: .96 }] }]}>
            <Text style={[s.mChipText, gone && { color: d.purpleDisabledText }]}>{nameSlot(m)}</Text>
          </Pressable>
        </Reanimated.View>;
      })}
    </View>
  </View>;
}

/** Same order every time, but never the answer order (so the tray is never already solved). */
function trayOrder(items: string[]): string[] {
  const hash = (t: string) => [...t].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const out = [...items].sort((a, b) => hash(a) - hash(b));
  return out.every((t, i) => t === items[i]) ? [...out.slice(1), out[0]] : out;
}

/** “Söhbəti sırala”: numbered places for each turn (girl left, boy right); tap a bubble below to put it in the next empty place,
 *  tap a placed bubble to send it back. Bubbles speak when tapped. */
/** “Söhbəti sırala / tamamla” (3 Dec 2026, user): a real two-person talk. The learner's own turns (“Sən”) stand on the
 *  right; in a talk between two others the first speaker is on the left and the second on the right. */
function turnOnRight(task: MatchTask, from: MatchTask['rows'][number]['from']) {
  if (task.rows.some(r => r.from === 'me')) return from === 'me';
  const first = task.rows[0]?.from;
  return Boolean(from && from !== first);
}

/** The learner's own turn: a small “Sən” label in place of an avatar (3 Dec 2026, user; size of the turn number). */
function MeTag({ dense }: { dense?: boolean }) {
  return <View accessibilityLabel="Sən" style={[s.meTag, dense && { height: 20, minWidth: 32, paddingHorizontal: 6 }]}>
    <Text style={[s.meTagText, dense && { fontSize: 11 }]}>Sən</Text>
  </View>;
}

function OrderBoard({ task, pairs, active, onActive, onPlace, onSay, onSayN, marks, disabled, dense }: {
  task: MatchTask; pairs: Record<string, string>; active: string; onActive: (en: string) => void; onPlace: (az: string) => void; onSay?: (t: string) => void;
  onSayN?: (t: string) => void;
  marks?: Record<string, 'correct' | 'wrong'>; disabled?: boolean; dense?: boolean;
}) {
  const used = new Set(Object.values(pairs));
  const tray = trayOrder([...task.rows.map(r => r.az), ...task.extra]);
  // Compact (2 Dec 2026, screen check: 17–98 pt too tall): an empty place is lower than a filled one, smaller avatars and gaps; text stays.
  // 3 Dec 2026: empty places 22 pt (a thin dashed line with its number), number 20, avatars 24, chips 30 — each line is shown twice
  // (empty place + chip), so the empty places were the waste.
  // Steps (3–4 Dec 2026, user: a short talk looked tiny with lots of empty screen): medium (places 40, chips 43), light (places 34, chips 40,
  // avatars 30, ▶ stays); the old tight sizes only when light does not fit.
  // Size step from the lesson screen (TalkFit): 1 medium, 2 light, 3 tight.
  const step = useContext(TalkFit);
  const tight = step >= 3, light = step === 2, mid = step === 1;
  // Snug + tight (17 Dec 2026, 360×640): the tray loses its frame padding and gaps; text and chip heights stay.
  const snug = useContext(SnugFit) && tight;
  return <View style={{ gap: snug ? 3 : tight ? 4 : light ? 7 : mid ? 8 : 10 }}>
    {task.rows.map(r => {
      const value = pairs[r.en], mark = marks?.[r.en], right = turnOnRight(task, r.from);
      const color = mark === 'correct' ? d.greenText : mark === 'wrong' ? d.redText : undefined;
      return <View key={r.en} style={[s.turn, right && { flexDirection: 'row-reverse' }]}>
        <View style={[s.turnNo, tight && { width: 20, height: 20, borderRadius: 10 }, (light || mid) && { width: 24, height: 24, borderRadius: 12 }]}><Text style={[s.turnNoText, tight && { fontSize: 11 }]}>{r.en}</Text></View>
        {r.from === 'me' ? <MeTag dense={tight} /> : r.from ? <Avatar who={r.from} size={tight ? 24 : light ? 30 : mid ? 32 : 34} /> : null}
        {/* 15 Dec 2026 (AGENTS 22): before Yoxla a placed line goes back to the tray; after Yoxla it plays in its speaker's voice. */}
        <Pressable accessibilityRole="button" disabled={!value} onPress={() => (disabled ? onSay?.(value) : onActive(r.en))}
          accessibilityLabel={value ? `${r.en}: ${value}. ${disabled ? 'Dinləmək' : 'Geri qaytarmaq'} üçün toxun` : `${r.en}: boş yer`}
          style={[s.turnSlot, tight && { minHeight: value ? 34 : 22, paddingVertical: value ? 3 : 0 }, light && { minHeight: value ? 40 : 34, paddingVertical: value ? 5 : 0 }, mid && { minHeight: value ? 44 : 40, paddingVertical: value ? 6 : 0 }, value ? s.turnFilled : s.slotEmpty, active === r.en && !value && s.slotActive, color && { borderColor: color, backgroundColor: mark === 'correct' ? d.greenSoft : d.redSoft }]}>
          {value ? <Text style={[s.turnText, tight && { lineHeight: 20 }, color && { color }]}>{nameSlot(value)}</Text> : null}
        </Pressable>
      </View>;
    })}
    <View style={[s.orderTray, tight && { gap: 4, padding: 6 }, snug && { gap: 3, padding: 4 }, light && { gap: 6, padding: 8 }, mid && { gap: 7, padding: 9 }]}>
      {/* Tray chips are answer options: the narrator reads them (a speaker's voice would give the order away, AGENTS 22). */}
      {tray.filter(t => !used.has(t)).map(t => <Pressable key={t} accessibilityRole="button" accessibilityHint={onSayN ? 'Dinlə və növbəti boş yerə qoy' : 'Növbəti boş yerə qoy'} disabled={disabled}
        onPress={() => { onSayN?.(t.replace(/\s*\([^)]*\)/g, '')); onPlace(t); }} style={({ pressed }) => [s.orderChip, tight && { minHeight: 30, gap: 8 }, light && { minHeight: 40 }, mid && { minHeight: 43 }, pressed && { transform: [{ scale: .97 }] }]}>
        <Text style={[s.turnText, { flex: 1 }, tight && { lineHeight: 20 }]}>{nameSlot(t)}</Text>
        {/* Tight step (3 Dec 2026): no ▶ circle — the tap still speaks the line, and the text gets the width (fewer wrapped lines).
            Exams (15 Dec 2026): the chips are silent, so no ▶ either. */}
        {tight || !onSayN ? null : <View style={s.chipPlay}><SoundIcon size={13} /></View>}
      </Pressable>)}
      {used.size === tray.length ? <Text style={[ds.small, { textAlign: 'center' }]}>Hamısı yerindədir. Yoxla.</Text> : null}
    </View>
  </View>;
}

/** “Söhbəti tamamla” (25 Nov 2026): the conversation stands in order, each line misses one taught word.
 *  Tap a gap (or just pick — the next empty gap fills), choose the word below; tap a filled gap to take it back. */
function GapBoard({ task, pairs, active, onActive, onPlace, onSay, marks, disabled, dense }: {
  task: MatchTask; pairs: Record<string, string>; active: string; onActive: (en: string) => void; onPlace: (az: string) => void; onSay?: (t: string) => void;
  marks?: Record<string, 'correct' | 'wrong'>; disabled?: boolean; dense?: boolean;
}) {
  const used = Object.values(pairs);
  const tray = trayOrder([...task.rows.map(r => r.az), ...task.extra]);
  const target = active && !pairs[active] ? active : task.rows.find(r => !pairs[r.en])?.en;
  const left = (w: string) => tray.filter(x => x === w).length - used.filter(x => x === w).length;
  // Bigger bubbles and chips (user, 25 Nov 2026: “the screen is empty, the cards are small”); the fit still shrinks long talks.
  // Size steps like “Söhbəti sırala” (3–4 Dec 2026): medium, light, then tight — the first that fits.
  // Size step from the lesson screen (TalkFit): 1 medium, 2 light, 3 tight.
  const step = useContext(TalkFit);
  const tight = step >= 3, light = step === 2, mid = step === 1;
  // Snug + tight (17 Dec 2026, 360×640: 8–93 pt too tall): bubbles 6 pt lower padding, line spacing 24, row gap 6 — text 19 pt stays, chips keep 44 pt.
  const snug = useContext(SnugFit) && tight;
  return <View style={{ gap: snug ? 6 : tight ? 8 : light ? 11 : mid ? 12 : 14 }}>
    {task.rows.map(r => {
      const value = pairs[r.en], mark = marks?.[r.en], right = turnOnRight(task, r.from), on = target === r.en && !disabled && !value;
      const color = mark === 'correct' ? d.greenText : mark === 'wrong' ? d.redText : d.purple;
      const [before, after] = (r.line ?? '___').split('___');
      return <View key={r.en} style={[s.turn, right && { flexDirection: 'row-reverse' }]}>
        {r.from === 'me' ? <MeTag dense={tight} /> : r.from ? <Avatar who={r.from} size={tight ? 30 : light ? 36 : mid ? 39 : 42} /> : null}
        <View style={[s.gapBubble, tight && { paddingHorizontal: 14, paddingVertical: 10 }, snug && { paddingVertical: 6 }, light && { paddingHorizontal: 16, paddingVertical: 13 }, mid && { paddingHorizontal: 17, paddingVertical: 14 }, right && { borderBottomRightRadius: 6, borderBottomLeftRadius: 18 }]}>
          <Text style={[s.turnText, s.gapLine, snug && { lineHeight: 24 }]}>{nameSlot(before)}
            <Text accessibilityRole="button" onPress={disabled ? undefined : () => { tapHaptic(); onActive(r.en); }}
              accessibilityLabel={value ? `${value}. Geri qaytarmaq üçün toxun` : 'Boşluq'}
              style={[s.gapWord, value ? { color, textDecorationLine: 'none' } : on ? s.gapOn : s.gapEmpty]}>{value ? ` ${value} ` : ' ______ '}</Text>
            {nameSlot(after)}</Text>
        </View>
        {/* Only after Yoxla (AGENTS 22): before it, a right word played the speaker and a wrong one the robot. */}
        {/* Owner (17 Dec 2026, as in the chats): a wrong sentence is never read aloud — no ▶ on a row marked wrong. */}
        {onSay && value && disabled && mark !== 'wrong' ? <SoundButton soft size={tight ? 30 : light ? 34 : mid ? 36 : 38} label="Dinlə" onPress={() => onSay(`${before}${value}${after}`)} /> : null}
      </View>;
    })}
    {/* Compact (3 Dec 2026, screen check B2 D2: 17 pt): smaller avatars, bubble padding, chips and tray gaps; text stays. */}
    <View style={[s.gapTray, tight && { gap: 8, paddingTop: 4 }, snug && { gap: 6, paddingTop: 0 }, light && { gap: 10, paddingTop: 8 }, mid && { gap: 11, paddingTop: 10 }]}>
      {[...new Set(tray)].map(w => {
        const gone = left(w) <= 0;
        return <Pressable key={w} accessibilityRole="button" accessibilityState={{ disabled: disabled || gone }} disabled={disabled || gone}
          onPress={() => { tapHaptic(); onPlace(w); }} style={({ pressed }) => [s.gapChip, tight && { minHeight: 44 }, light && { minHeight: 50 }, mid && { minHeight: 52 }, gone ? s.mChipUsed : shadow, pressed && { transform: [{ scale: .96 }] }]}>
          <Text style={[s.mChipText, { fontSize: 18 }, gone && { color: d.purpleDisabledText }]}>{w}</Text>
        </Pressable>;
      })}
    </View>
  </View>;
}

/** “Səhnədə tap”: numbered places on the scene picture. Returns null when the picture is not there yet. */
export function SceneSpots({ scenes, spots, value, onPick, mark, disabled }: {
  scenes?: string[]; spots: { option: string; x: number; y: number }[]; value: string; onPick: (o: string) => void; mark?: Mark; disabled?: boolean;
}) {
  const image = sceneImage(scenes);
  const art = useArtFit(); const onArt = useArtLayout();
  if (!image) return null;
  return <View onLayout={onArt} style={[s.scene, art < 1 && { width: `${Math.round(art * 100)}%`, alignSelf: 'center' }]}>
    <Image source={image} style={StyleSheet.absoluteFill} contentFit="cover" accessibilityIgnoresInvertColors />
    {spots.map((sp, i) => {
      const on = value === sp.option;
      const color = on ? markColor(mark, d.purple) : d.purple;
      return <Pressable key={sp.option} accessibilityRole="radio" accessibilityLabel={`${i + 1}: ${sp.option}`} accessibilityState={{ selected: on, disabled }} disabled={disabled}
        onPress={() => onPick(sp.option)} hitSlop={10}
        style={[s.spot, { left: `${sp.x}%`, top: `${sp.y}%`, borderColor: color, backgroundColor: on ? color : '#fff' }, on && { shadowColor: color, shadowOpacity: .4, shadowRadius: 8 }]}>
        <Text style={[s.spotText, { color: on ? '#fff' : d.purple }]}>{i + 1}</Text>
      </Pressable>;
    })}
  </View>;
}

// ---------- “Səhnədə tap” with a code-drawn scene (Bölmə 5, 8 Dec 2026, approved mockup docs/BOLME_5_XERITESI.md §4) ----------
const SCENE_OUT = '#3A2E55';
// Red items are a rose red (#D9485F), clearly apart from the wrong-answer red (#B42318) shown after a check.
const SCENE_COLOR = { black: '#1F2937', white: '#F8FAFC', red: '#D9485F' } as const;
const WOOD = '#C9A27A', WOOD_DARK = '#B08560';
/** A room with a table and a chair (flat 2D, like the maps). */
export function RoomArt() {
  return <>
    <Rect x={0} y={0} width={300} height={194} fill="#FFF8EE" /><Rect x={0} y={166} width={300} height={28} fill="#EFE3D3" />
    <Rect x={24} y={88} width={120} height={9} rx={3} fill={WOOD} stroke={SCENE_OUT} strokeWidth={1.4} />
    <Rect x={32} y={97} width={7} height={69} fill={WOOD_DARK} stroke={SCENE_OUT} strokeWidth={1} /><Rect x={129} y={97} width={7} height={69} fill={WOOD_DARK} stroke={SCENE_OUT} strokeWidth={1} />
    <Rect x={180} y={44} width={8} height={66} rx={2} fill={WOOD} stroke={SCENE_OUT} strokeWidth={1} /><Rect x={180} y={106} width={80} height={8} rx={3} fill={WOOD} stroke={SCENE_OUT} strokeWidth={1.4} />
    <Rect x={182} y={114} width={7} height={52} fill={WOOD_DARK} stroke={SCENE_OUT} strokeWidth={1} /><Rect x={251} y={114} width={7} height={52} fill={WOOD_DARK} stroke={SCENE_OUT} strokeWidth={1} />
  </>;
}
/** A breakfast table (Bölmə 6, 12 Dec 2026, approved mockup “Səhnədə tap — səhər yeməyi süfrəsi”): from left to right tea in
 *  a cup, bread, milk in a glass, cheese, juice in a glass, two eggs on a plate. Keep in step with TABLE in check-drawn. */
export function TableArt() {
  return <>
    <Rect x={0} y={0} width={300} height={194} fill="#FFF8EE" /><Rect x={0} y={166} width={300} height={28} fill="#EFE3D3" />
    <Rect x={10} y={112} width={280} height={9} rx={3} fill={WOOD} stroke={SCENE_OUT} strokeWidth={1.4} />
    <Rect x={22} y={121} width={7} height={45} fill={WOOD_DARK} stroke={SCENE_OUT} strokeWidth={1} /><Rect x={271} y={121} width={7} height={45} fill={WOOD_DARK} stroke={SCENE_OUT} strokeWidth={1} />
    <G transform="translate(19 80)"><Path d="M0 0h30l-4 32h-22z" fill="#F8FAFC" stroke={SCENE_OUT} strokeWidth={1.6} /><Path d="M1.6 4.5h26.8l-.4 3.5h-26z" fill="#B7793F" /><Path d="M30 6c10 0 10 14 -2 14" fill="none" stroke={SCENE_OUT} strokeWidth={1.6} /></G>
    <G><Rect x={62} y={94} width={36} height={18} rx={9} fill="#D9A35F" stroke={SCENE_OUT} strokeWidth={1.6} /><Path d="M71 99l4 8M79 99l4 8M87 99l4 8" stroke="#F3D19C" strokeWidth={2} strokeLinecap="round" /></G>
    <G transform="translate(114 78)"><Path d="M0 0h24l-3 34h-18z" fill="#F8FAFC" stroke={SCENE_OUT} strokeWidth={1.6} /><Path d="M3 6.5h18" stroke="#CBD5E1" strokeWidth={1.2} /></G>
    <G><Path d="M154 112h36v-17l-36 9z" fill="#FCD34D" stroke={SCENE_OUT} strokeWidth={1.6} strokeLinejoin="round" /><Circle cx={166} cy={106} r={2.2} fill="#F59E0B" /><Circle cx={178} cy={103} r={2} fill="#F59E0B" /><Circle cx={182} cy={108.5} r={1.8} fill="#F59E0B" /></G>
    <G transform="translate(206 78)"><Path d="M0 0h24l-3 34h-18z" fill="#FFFFFF" stroke={SCENE_OUT} strokeWidth={1.6} /><Path d="M1.3 6.5h21.4l-2.4 26h-16.6z" fill="#FB923C" /></G>
    <G><Ellipse cx={264} cy={111} rx={22} ry={3.5} fill="#FFFFFF" stroke={SCENE_OUT} strokeWidth={1.4} /><Ellipse cx={256} cy={99} rx={8} ry={10.5} fill="#FDF2E0" stroke={SCENE_OUT} strokeWidth={1.6} /><Ellipse cx={272} cy={99} rx={8} ry={10.5} fill="#FDF2E0" stroke={SCENE_OUT} strokeWidth={1.6} /></G>
  </>;
}
/** A lost-and-found shelf (two boards) with bags and cups; a cool wall so white items stand out. */
function ShelfArt({ items }: { items: NonNullable<DrawnSceneData['spots'][number]['item']>[] }) {
  return <>
    <Rect x={0} y={0} width={300} height={194} fill="#E9EDF3" />
    <Rect x={8} y={84} width={284} height={9} rx={3} fill={WOOD} stroke={SCENE_OUT} strokeWidth={1} /><Rect x={8} y={178} width={284} height={9} rx={3} fill={WOOD} stroke={SCENE_OUT} strokeWidth={1} />
    <Rect x={8} y={6} width={7} height={181} fill={WOOD_DARK} /><Rect x={285} y={6} width={7} height={181} fill={WOOD_DARK} />
    {items.map((it, i) => <G key={i} transform={`translate(${it.at[0]} ${it.at[1]}) scale(1.35)`}>
      {it.kind === 'bag'
        ? <><Path d="M0 14h44l4 28h-52z" fill={SCENE_COLOR[it.color]} stroke={SCENE_OUT} strokeWidth={1.6} /><Path d="M11 14c0-11 22-11 22 0" fill="none" stroke={SCENE_OUT} strokeWidth={2.4} /></>
        : <><Path d="M0 0h30l-4 32h-22z" fill={SCENE_COLOR[it.color]} stroke={SCENE_OUT} strokeWidth={1.6} /><Path d="M30 6c10 0 10 14 -2 14" fill="none" stroke={SCENE_OUT} strokeWidth={1.6} /></>}
    </G>)}
  </>;
}
/** The scene shrinks with the screen like a picture, but never below 60% (user-approved exception, 8 Dec 2026): the
 *  numbered circles must stay ≥52 px apart. Below 80% the circles are 32 px (hitSlop keeps the touch area ≥52 px). */
export function DrawnScene({ drawn, value, onPick, mark, disabled }: {
  drawn: DrawnSceneData; value: string; onPick: (o: string) => void; mark?: Mark; disabled?: boolean;
}) {
  // Report the full height with OUR factor (the clamped one), so the lesson screen's picture maths stays right.
  const art = Math.max(.6, useArtFit()); const report = useContext(ArtReport); const key = useId();
  const onArt = report ? (e: LayoutChangeEvent) => report(key, e.nativeEvent.layout.height / art) : undefined;
  const small = art < .8;
  const picked = drawn.spots.find(sp => sp.option === value);
  const ringColor = markColor(mark, d.purple);
  return <View onLayout={onArt} style={[s.mapBox, { backgroundColor: 'transparent' }, art < 1 && { width: `${Math.round(art * 100)}%`, alignSelf: 'center' }]}
    accessibilityLabel="Səhnə: nömrəyə toxun">
    <Svg width="100%" height="100%" viewBox="0 0 300 194">
      {drawn.scene === 'room' ? <RoomArt /> : drawn.scene === 'table' ? <TableArt /> : <ShelfArt items={drawn.spots.flatMap(sp => sp.item ? [sp.item] : [])} />}
      {picked ? <Ellipse cx={picked.ring[0]} cy={picked.ring[1]} rx={picked.ring[2]} ry={picked.ring[3]} fill="none" stroke={ringColor} strokeWidth={3} /> : null}
    </Svg>
    {drawn.spots.map((sp, i) => {
      const on = value === sp.option;
      const color = on ? markColor(mark, d.purple) : d.purple;
      return <Pressable key={sp.option} accessibilityRole="radio" accessibilityLabel={`${i + 1}: ${sp.option}`} accessibilityState={{ selected: on, disabled }} disabled={disabled}
        onPress={() => onPick(sp.option)} hitSlop={10}
        style={[s.spot, small && s.spotSmall, { left: `${(sp.pin[0] / 300) * 100}%`, top: `${(sp.pin[1] / 194) * 100}%`, borderColor: color, backgroundColor: on ? color : '#fff' }, on && { shadowColor: color, shadowOpacity: .4, shadowRadius: 8 }]}>
        <Text style={[s.spotText, small && { fontSize: 16 }, { color: on ? '#fff' : d.purple }]}>{i + 1}</Text>
      </Pressable>;
    })}
  </View>;
}

/** “Xəritədə tap” (Bölmə 3, approved mockup 15 Nov 2026): a simple code-drawn map. Only the option countries are numbered
 *  and tappable; their names are never shown (that would give the answer). Azerbaijan is orange with “Sən buradasan”. */
type MapShape = { path: string; pin: [number, number] };
const MAPS: Record<'neighbours' | 'world', { w: number; h: number; sea?: string; home: string; label: [number, number]; shapes: Record<string, MapShape> }> = {
  neighbours: {
    w: 300, h: 200, sea: 'M226 70 Q246 80 240 120 Q236 140 224 128 Q218 100 226 70 Z', home: 'Azerbaijan', label: [186, 122],
    shapes: {
      Russia: { path: 'M8 8 H292 V66 Q220 74 160 62 Q96 70 8 64 Z', pin: [150, 34] },
      Georgia: { path: 'M100 70 Q130 64 160 74 L156 90 Q128 94 104 86 Z', pin: [130, 80] },
      Azerbaijan: { path: 'M160 74 Q186 70 210 80 L206 108 Q182 112 160 102 Z', pin: [184, 92] },
      Turkey: { path: 'M8 96 Q62 88 104 92 Q130 98 150 108 L148 146 Q86 156 8 148 Z', pin: [76, 122] },
      Iran: { path: 'M152 112 Q186 116 212 112 Q250 120 288 134 L284 192 H160 Q148 168 152 112 Z', pin: [222, 160] },
    },
  },
  world: {
    w: 300, h: 180, home: 'Azerbaijan', label: [236, 112],
    shapes: {
      'the USA': { path: 'M10 52 Q50 40 96 50 L92 104 Q60 116 18 104 Z', pin: [54, 78] },
      'the UK': { path: 'M120 34 Q130 28 134 40 L132 58 Q124 62 120 54 Z', pin: [127, 46] },
      England: { path: 'M120 34 Q130 28 134 40 L132 58 Q124 62 120 54 Z', pin: [127, 46] },
      France: { path: 'M128 70 Q142 64 154 70 L152 92 Q138 98 128 90 Z', pin: [141, 81] },
      Germany: { path: 'M146 46 Q160 42 170 48 L168 68 Q156 72 148 66 Z', pin: [158, 57] },
      Russia: { path: 'M176 14 Q236 6 292 16 V60 Q236 66 180 58 Z', pin: [236, 36] },
      Turkey: { path: 'M174 82 Q196 76 216 84 L214 98 Q194 102 176 96 Z', pin: [195, 90] },
      Azerbaijan: { path: 'M222 80 Q230 78 236 84 L234 94 Q226 96 222 92 Z', pin: [229, 87] },
    },
  },
};
/** Bounding box of a map path (M, L, Q, H, V, Z commands only). */
function pathBox(path: string) {
  const xs: number[] = [], ys: number[] = []; let x = 0, y = 0;
  for (const [, cmd, args] of path.matchAll(/([MLQHVZ])([^MLQHVZ]*)/g)) {
    const n = (args.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
    if (cmd === 'H') n.forEach(v => { x = v; xs.push(x); ys.push(y); });
    else if (cmd === 'V') n.forEach(v => { y = v; xs.push(x); ys.push(y); });
    else for (let i = 0; i + 1 < n.length; i += 2) { x = n[i]; y = n[i + 1]; xs.push(x); ys.push(y); }
  }
  const x0 = Math.min(...xs) - 2, y0 = Math.min(...ys) - 2;
  return { x: x0, y: y0, w: Math.max(...xs) - x0 + 4, h: Math.max(...ys) - y0 + 4 };
}

/** Simplified flags drawn into a country's box (user, 20 Nov 2026: the map keeps its shape, each country wears its flag). */
function Flag({ name, b }: { name: string; b: { x: number; y: number; w: number; h: number } }) {
  const { x, y, w, h } = b;
  const rows = (colors: string[]) => colors.map((c, i) => <Rect key={i} x={x} y={y + i * h / colors.length} width={w} height={h / colors.length + .5} fill={c} />);
  const cols = (colors: string[]) => colors.map((c, i) => <Rect key={i} x={x + i * w / colors.length} y={y} width={w / colors.length + .5} height={h} fill={c} />);
  const cx = x + w / 2, cy = y + h / 2, u = Math.min(w, h);
  const cross = (c: string, t: number) => <><Rect x={cx - t / 2} y={y} width={t} height={h} fill={c} /><Rect x={x} y={cy - t / 2} width={w} height={t} fill={c} /></>;
  const crescent = (bg: string, r: number, dx = 0) => <><Circle cx={cx + dx} cy={cy} r={r} fill="#fff" /><Circle cx={cx + dx + r * .28} cy={cy} r={r * .8} fill={bg} /></>;
  switch (name) {
    case 'Russia': return <>{rows(['#FFFFFF', '#1C57A5', '#D52B1E'])}</>;
    case 'Iran': return <>{rows(['#239F40', '#FFFFFF', '#DA0000'])}</>;
    case 'Germany': return <>{rows(['#000000', '#DD0000', '#FFCE00'])}</>;
    case 'France': return <>{cols(['#0055A4', '#FFFFFF', '#EF4135'])}</>;
    case 'Azerbaijan': return <>{rows(['#0092BC', '#E4002B', '#00AF66'])}{crescent('#E4002B', u * .12)}</>;
    case 'Turkey': return <><Rect x={x} y={y} width={w} height={h} fill="#E30A17" />{crescent('#E30A17', u * .2, -u * .06)}<Circle cx={cx + u * .2} cy={cy} r={u * .05} fill="#fff" /></>;
    case 'England': return <><Rect x={x} y={y} width={w} height={h} fill="#fff" />{cross('#CE1124', u * .16)}</>;
    // Georgia: the four small crosses keep it apart from England.
    case 'Georgia': return <><Rect x={x} y={y} width={w} height={h} fill="#fff" />{cross('#E8112D', u * .14)}
      {[[.25, .25], [.75, .25], [.25, .75], [.75, .75]].map(([px, py], i) => <G key={i}><Rect x={x + px * w - u * .03} y={y + py * h - u * .1} width={u * .06} height={u * .2} fill="#E8112D" />
        <Rect x={x + px * w - u * .1} y={y + py * h - u * .03} width={u * .2} height={u * .06} fill="#E8112D" /></G>)}</>;
    case 'the UK': return <><Rect x={x} y={y} width={w} height={h} fill="#012169" />
      <Path d={`M${x} ${y} L${x + w} ${y + h} M${x + w} ${y} L${x} ${y + h}`} stroke="#fff" strokeWidth={u * .18} /><Path d={`M${x} ${y} L${x + w} ${y + h} M${x + w} ${y} L${x} ${y + h}`} stroke="#C8102E" strokeWidth={u * .06} />
      {cross('#fff', u * .26)}{cross('#C8102E', u * .14)}</>;
    case 'the USA': return <>{Array.from({ length: 7 }, (_, i) => <Rect key={i} x={x} y={y + i * h / 7} width={w} height={h / 7 + .5} fill={i % 2 ? '#fff' : '#B22234'} />)}
      <Rect x={x} y={y} width={w * .42} height={h * 4 / 7} fill="#3C3B6E" /></>;
    default: return <Rect x={x} y={y} width={w} height={h} fill="#fff" />;
  }
}

/** “Sən buradasan” without words: a location pin with a slowly widening live ring (still under reduced motion). */
function LivePin({ left, top }: { left: string; top: string }) {
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined; let alive = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(reduce => {
      if (!alive || reduce) return;
      loop = Animated.loop(Animated.timing(pulse, { toValue: 1, duration: 1600, easing: Easing.out(Easing.quad), useNativeDriver: true }));
      loop.start();
    });
    return () => { alive = false; loop?.stop(); };
  }, [pulse]);
  return <View pointerEvents="none" accessibilityLabel="Sən buradasan" style={{ position: 'absolute', left: left as `${number}%`, top: top as `${number}%`, width: 0, height: 0, alignItems: 'center', justifyContent: 'center' }}>
    <Animated.View style={{ position: 'absolute', width: 34, height: 34, borderRadius: 17, backgroundColor: d.orange,
      opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [.45, 0] }), transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [.4, 1.4] }) }] }} />
    <View style={{ position: 'absolute', width: 14, height: 14, borderRadius: 7, backgroundColor: d.orange, borderWidth: 2.5, borderColor: '#fff' }} />
    <Svg width={24} height={30} viewBox="0 0 24 30" style={{ position: 'absolute', top: -36 }}>
      <Path d="M12 29 C12 29 2 17.5 2 11 A10 10 0 0 1 22 11 C22 17.5 12 29 12 29 Z" fill={d.orange} stroke="#fff" strokeWidth={2} />
      <Circle cx={12} cy={11} r={3.6} fill="#fff" />
    </Svg>
  </View>;
}

/** “Müəllim izahı” (approved mockup 20 Nov 2026): mascot bubble, numbered parts, “Diqqət et”. */
/** Colours the English forms (Hello, Hi …) inside an Azerbaijani sentence. */
function marked(text: string, forms: string[], style: object) {
  if (!forms.length) return text;
  const set = new Set(forms);
  return text.split(/([A-Za-z']+)/).map((part, i) => set.has(part) ? <Text key={i} style={style}>{part}</Text> : part);
}

/** “Müəllim izahı” (design of 24 Nov 2026): caption + big title, mascot bubble, form cards side by side with the
 *  same sound button, an optional Səmimi … Rəsmi scale, the explanation in a white card and the “Diqqət” box. */
/** Müəllim izahı phrase card (25 Nov 2026): tapping it (or its ▶) plays the phrase, pops the card, glows its border
 *  lavender and shows a small Glow Line for a moment. */
function FormCard({ on, onPlay, label, children, width }: { on: boolean; onPlay: () => void; label: string; children: (play: () => void) => ReactNode; /** measured column width; none yet = share the row */ width?: number }) {
  const [lit, setLit] = useState(false);
  const dense = useContext(DenseFit);
  const k = useSharedValue(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const play = () => {
    tapHaptic(); onPlay(); setLit(true);
    k.value = withSequence(withTiming(1.04, { duration: 110 }), withSpring(1, { damping: 10, stiffness: 220 }));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setLit(false), 1500);
  };
  const a = useAnimatedStyle(() => ({ transform: [{ scale: k.value }] }));
  return <Reanimated.View style={[s.tvForm, width != null ? { width } : { flex: 1 }, dense && { padding: 8, gap: 2 }, on ? s.tvFormOn : null, lit && s.tvFormLit, a]}>
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={play} style={{ gap: 4 }}>
      {children(play)}
    </Pressable>
  </Reanimated.View>;
}

/** The forms of a “Müəllim izahı” section: all in one row when each form (and its tag) fits its column, else two columns, else
 *  one column where a form may wrap. Measured on the device (the row's width, invisible one-line copies of the texts) — never
 *  shrunk or cut, never tied to a sentence or a language (owner, 17 Dec 2026: no cut text; “My favorite food is cake.” was cut
 *  to “…” in a half card, and German or Russian forms will be longer). */
function FormPairs({ pairs, dense, onPlay }: { pairs: { en: string; az: string; tag?: string }[]; dense?: boolean; onPlay: (t: string) => void }) {
  const [rowW, setRowW] = useState(0);
  const [need, setNeed] = useState<Record<string, number>>({});
  const sound = dense ? 32 : 40, gap = 10;
  // A tag stands in a row with the ▶ button: its pill padding, the 6 pt gap and the button count too.
  const widest = Math.max(0, ...Object.entries(need).map(([key, w]) => (key.startsWith('tag:') ? w + 2 * s.tvTag.paddingHorizontal + 6 + sound : w)));
  // A column's width, and the room inside its card (FormCard: padding 12, compact 8, and the border).
  const colW = (c: number) => Math.floor((rowW - gap * (c - 1)) / c);
  const room = (c: number) => colW(c) - 2 * (dense ? 8 : s.tvForm.padding) - 2 * s.tvForm.borderWidth;
  const measured = rowW > 0 && pairs.every(p => need[`en:${p.en}`] != null && (!p.tag || need[`tag:${p.en}`] != null));
  const cols = !measured ? pairs.length : [pairs.length, 2, 1].find(c => c <= pairs.length && widest <= room(c) + .5) ?? 1;
  const wide = measured && cols === 1;
  const measure = (key: string) => (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setNeed(m => (Math.abs((m[key] ?? -1) - w) < .5 ? m : { ...m, [key]: w }));
  };
  return <View onLayout={e => { const w = e.nativeEvent.layout.width; setRowW(v => (Math.abs(v - w) < .5 ? v : w)); }}
    style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
    {/* Invisible one-line copies: their natural width decides the layout. */}
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={s.tvMeasure}>
      {pairs.map(p => <View key={p.en} style={{ flexDirection: 'row' }}>
        <Text style={[s.tvFormEn, dense && { fontSize: 24 }]} onLayout={measure(`en:${p.en}`)}>{nameSlot(p.en)}</Text>
        {p.tag ? <Text style={s.tvTagText} onLayout={measure(`tag:${p.en}`)}>{p.tag.toLocaleUpperCase('az')}</Text> : null}
      </View>)}
    </View>
    {pairs.map((p, k) => <FormCard key={p.en} on={k % 2 === 1} onPlay={() => onPlay(p.en)} label={`Dinlə: ${p.en}`} width={rowW > 0 ? colW(cols) : undefined}>
      {lit => {
        const tag = p.tag ? <View style={[s.tvTag, k % 2 ? { backgroundColor: d.purpleSoft } : null]}><Text style={[s.tvTagText, k % 2 ? { color: d.purple } : null]}>{p.tag.toLocaleUpperCase('az')}</Text></View> : null;
        const play = <SoundButton size={sound} label={`Dinlə: ${p.en}`} onPress={lit} />;
        const en = <Text style={[s.tvFormEn, dense && { fontSize: 24 }]}>{nameSlot(p.en)}</Text>, az = <Text style={s.tvFormAz}>{p.az}</Text>;
        // One column: the card is wide, so ▶ stands beside the texts instead of on a row of its own (about 40 pt lower a card).
        return wide ? <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ flex: 1, gap: 4, alignItems: 'flex-start' }}>{tag}{en}{az}</View>{play}
        </View> : <>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>{tag ?? <View />}{play}</View>
          {en}{az}
        </>;
      }}
    </FormCard>)}
  </View>;
}

/** A formality marker that glides from the middle to its place when the card opens. */
function ScaleMark({ at, children }: { at: number; children: ReactNode }) {
  const x = useRef(new Animated.Value(.5)).current;
  useEffect(() => { Animated.spring(x, { toValue: at, friction: 8, tension: 50, useNativeDriver: false }).start(); }, [at, x]);
  return <Animated.View style={[s.tvMarkAt, { left: x.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]}>{children}</Animated.View>;
}

/** One page of a split “Müəllim izahı” (owner, 17 Dec 2026): sections `from`…`to - 1` of `count` pages. */
export type ExplainPage = { from: number; to: number; page: number; count: number; onBack?: () => void };

/** “1/2” beside the screen chip of a card shown in parts; on a later part it is also the way back (← 2/2). */
export function PartPill({ part }: { part: { page: number; count: number; onBack?: () => void } }) {
  return <Pressable disabled={!part.onBack} onPress={part.onBack} hitSlop={12} accessibilityRole={part.onBack ? 'button' : 'text'}
    accessibilityLabel={part.onBack ? `Hissə ${part.page + 1} / ${part.count}. Əvvəlki hissəyə qayıt` : `Hissə ${part.page + 1} / ${part.count}`}
    style={s.tvPartPill}>
    {part.onBack ? <Icon name="back" size={14} color={d.purple} /> : null}
    <Text style={s.tvPartText}>{part.page + 1}/{part.count}</Text>
  </Pressable>;
}

export function TeacherView({ card, onPlay, playing = false, part, onMeasure }: { card: ExplainCard; onPlay: (t: string) => void; playing?: boolean;
  /** When the whole card does not fit even compact, it is shown in parts (1/2, 2/2) — the fit system chooses them by measured height. */
  part?: ExplainPage;
  /** Unsplit only: reports each block's place (top, bubble, s0…sN, att) so the fit system can cut it at section borders. */
  onMeasure?: (key: string, y: number, h: number) => void }) {
  const forms = [...new Set(card.sections.flatMap(sec => [
    ...(sec.pairs ?? []).map(p => p.en.replace(/[!?.,]+$/, '')), ...(sec.scale?.marks ?? []).map(m => m.en)]))].filter(f => /[A-Za-z]/.test(f));
  const heading = card.heading ?? card.sections[0]?.title;
  const crossed = (full: string, drop: string) => {
    const at = full.indexOf(` ${drop}`) + 1 || full.indexOf(drop);
    return <Text style={s.tvBig}>{full.slice(0, at)}<Text style={{ color: d.purpleDisabledText, textDecorationLine: 'line-through' }}>{drop}</Text>{full.slice(at + drop.length)}</Text>;
  };
  const bold = { color: d.ink, ...font.extrabold };
  // The “Diqqət” box slides under the white card above it (design 24 Nov 2026) when the last section has one.
  const lastSec = card.sections[card.sections.length - 1];
  // Not when Diqqət is a part of its own (a split card whose last part has no section): nothing to slide under.
  const tucked = Boolean(lastSec && (lastSec.text || lastSec.scale || lastSec.short || lastSec.build)) && !(part && part.from >= card.sections.length);
  // Compact (30 Nov 2026, screen check): tighter cards and gaps, smaller avatar and ▶ — text sizes stay.
  const dense = useContext(DenseFit);
  // 3 Dec 2026 (screen check, 12 cards 4–238 pt over): compact heading 24 pt, tighter form cards, cards and gaps.
  // Split (owner, 17 Dec 2026): the parts cut only between sections; the bubble is on the first part, “Diqqət” on the last.
  const caption = useContext(LessonCaption);
  const from = part ? part.from : 0, to = part ? part.to : card.sections.length;
  const first = !part || part.page === 0, last = !part || part.page === part.count - 1;
  const at = (key: string) => onMeasure && !part ? (e: LayoutChangeEvent) => onMeasure(key, e.nativeEvent.layout.y, e.nativeEvent.layout.height) : undefined;
  return <View style={{ gap: dense ? 6 : 12 }}>
    <View style={{ gap: 2 }} onLayout={at('top')}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        {/* In parts the chip drops the lesson caption (“DƏRS 1 · 1-Cİ HİSSƏ”): 1/2 must fit beside it on a 360 pt phone,
            and two “hissə” numbers side by side would only confuse. */}
        <LessonCaption.Provider value={part ? '' : caption}><KindChip kind="Müəllim izahı" icon="bulb" /></LessonCaption.Provider>
        {part ? <PartPill part={part} /> : null}
      </View>
      {heading ? <Text accessibilityRole="header" style={[s.tvHeading, dense && { fontSize: 24, lineHeight: 29 }]}>{heading}</Text> : null}
    </View>
    {first ? <View onLayout={at('bubble')} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <Avatar who="M" size={dense ? 40 : 52} talking={playing} />
      <View style={[s.tvBubble, dense && { paddingVertical: 6 }]}><View style={s.tvTail} /><Text style={ds.body}>{forms.length ? marked(card.lead, forms, { color: d.purple, ...font.extrabold })
        : (card.focus ? card.lead.split(card.focus) : [card.lead]).map((p, i, all) => <Text key={i}>{p}{i < all.length - 1 ? <Text style={{ color: d.purple, ...font.bold }}>{card.focus}</Text> : null}</Text>)}</Text></View>
    </View> : null}
    {card.sections.map((sec, i) => {
      if (i < from || i >= to) return null;
      const label = !card.heading && i > 0 ? <Text style={ds.label}>{sec.title}</Text> : null;
      const pairs = sec.pairs ? <FormPairs pairs={sec.pairs} dense={dense} onPlay={onPlay} /> : null;
      const inner = sec.text || sec.scale || sec.short || sec.build ? <View style={[s.tvCard, dense && { padding: 10, gap: 6 }]}>
        {label}
        {sec.scale ? <View style={{ gap: 6 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={s.tvScaleEnd}>{sec.scale.left}</Text><Text style={s.tvScaleEnd}>{sec.scale.right}</Text></View>
          <View style={s.tvScale}>
            <View style={s.tvScaleLine} />
            {sec.scale.marks.length > 1 ? (() => {
              const at = sec.scale!.marks.map(m => m.at), lo = Math.min(...at), hi = Math.max(...at);
              return <View style={[s.tvScaleSpan, { left: `${Math.round(lo * 100)}%`, width: `${Math.round((hi - lo) * 100)}%` }]} />;
            })() : null}
            {sec.scale.marks.map((m, k) => <ScaleMark key={m.en} at={m.at}>
              <View style={[s.tvMark, { backgroundColor: k % 2 ? d.ink : d.purple }]}><Text style={s.tvMarkText}>{m.en}</Text></View></ScaleMark>)}
          </View>
        </View> : null}
        {sec.text ? <Text style={ds.body}>{marked(sec.text, forms, bold)}</Text> : null}
        {sec.short ? <>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            {crossed(sec.short.full, sec.short.drop)}<Text style={[s.tvBig, { color: d.purple }]}>→</Text><Text style={[s.tvBig, { color: d.purple }]}>{sec.short.short}</Text>
            <View style={{ flex: 1 }} />
            <SoundButton size={dense ? 36 : 44} onPress={() => onPlay(`${sec.short!.full}. ${sec.short!.short}`)} />
          </View>
          <Text style={[ds.body, { color: d.lavenderText }]}>{sec.short.note}</Text>
        </> : null}
        {sec.build ? <>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>{sec.build.parts.map((p, k) => <View key={k} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            {k ? <Text style={ds.strong}>+</Text> : null}<View style={[s.tvPiece, { backgroundColor: k % 2 ? d.orangeSoft : d.purpleSoft }]}><Text style={ds.strong}>{nameSlot(p)}</Text></View></View>)}</View>
          {sec.build.examples.map(e => <View key={e.en} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <SoundButton size={dense ? 30 : 36} label={`Dinlə: ${e.en}`} onPress={() => onPlay(e.en)} />
            <View style={{ flex: 1 }}><Text style={ds.strong}>{nameSlot(e.en)}</Text><Text style={[ds.body, { color: d.lavenderText }]}>{e.az}</Text></View></View>)}
        </> : null}
      </View> : null;
      return <View key={i} onLayout={at(`s${i}`)} style={[{ gap: dense ? 4 : 8 }, inner ? { zIndex: 1 } : null]}>{pairs && label && !inner ? label : null}{pairs}{inner}</View>;
    })}
    {card.attention && last ? <View onLayout={at('att')} style={[s.tvAttention, tucked && s.tvAttentionTucked, dense && { padding: 10 }, dense && tucked && { paddingTop: 34 + 10 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Icon name="bulb" size={18} color={d.purple} /><Text style={s.tvAttentionTitle}>Diqqət:</Text></View>
      <Text style={ds.body}>{marked(card.attention, forms, bold)}</Text>
    </View> : null}
  </View>;
}

export function CountryMap({ map, options, value, onPick, mark, disabled }: {
  map: 'neighbours' | 'world'; options: string[]; value: string; onPick: (o: string) => void; mark?: Mark; disabled?: boolean;
}) {
  const m = MAPS[map];
  const homeShape = m.shapes[m.home];
  const art = useArtFit(); const onArt = useArtLayout();
  const drawn = Object.entries(m.shapes).filter(([name]) => !(name === 'England' && !options.includes('England')) && !(name === 'the UK' && options.includes('England')));
  return <View onLayout={onArt} style={[s.mapBox, art < 1 && { width: `${Math.round(art * 100)}%`, alignSelf: 'center' }]} accessibilityLabel="Xəritə: nömrəli ölkəyə toxun">
    <Svg width="100%" height="100%" viewBox={`0 0 ${m.w} ${m.h}`}>
      <Rect x={0} y={0} width={m.w} height={m.h} rx={14} fill="#E3EEFB" />
      {m.sea ? <Path d={m.sea} fill="#C9DDF6" /> : null}
      <Defs>{drawn.map(([name, sh]) => <ClipPath key={name} id={`${map}-${name.replace(/\W/g, '')}`}><Path d={sh.path} /></ClipPath>)}</Defs>
      {drawn.map(([name, sh]) => {
        const option = options.includes(name);
        const home = name === m.home;
        const on = option && value === name;
        const stroke = on ? markColor(mark, d.purple) : home ? d.orange : '#3A2E55';
        return <G key={name} onPress={option && !disabled ? () => onPick(name) : undefined}>
          <G clipPath={`url(#${map}-${name.replace(/\W/g, '')})`} opacity={option || home ? 1 : .35}><Flag name={name} b={pathBox(sh.path)} /></G>
          <Path d={sh.path} fill="none" stroke={stroke} strokeOpacity={option || home ? 1 : .35} strokeWidth={on ? 3 : home ? 2.5 : 1.4} strokeLinejoin="round" />
        </G>;
      })}
    </Svg>
    {homeShape ? <LivePin left={`${(homeShape.pin[0] / m.w) * 100}%`} top={`${(homeShape.pin[1] / m.h) * 100}%`} /> : null}
    {options.map((o, i) => {
      const sh = m.shapes[o];
      if (!sh) return null;
      const on = value === o;
      const color = on ? markColor(mark, d.purple) : d.purple;
      return <Pressable key={o} accessibilityRole="radio" accessibilityLabel={`${i + 1}`} accessibilityState={{ selected: on, disabled }} disabled={disabled}
        onPress={() => onPick(o)} hitSlop={12}
        style={[s.spot, { left: `${(sh.pin[0] / m.w) * 100}%`, top: `${(sh.pin[1] / m.h) * 100}%`, borderColor: color, backgroundColor: on ? color : '#fff' }, on && { shadowColor: color, shadowOpacity: .4, shadowRadius: 8 }]}>
        <Text style={[s.spotText, { color: on ? '#fff' : d.purple }]}>{i + 1}</Text>
      </Pressable>;
    })}
  </View>;
}

/** “Dinlə və təkrarla”: the phrase, with the stressed word in orange. */
export function PhraseCard({ text, stress, note, reading }: { text: string; stress?: string; note?: string; reading?: string }) {
  const parts = splitStress(text, stress);
  // Snug (17 Dec 2026): less padding, same text.
  const snug = useContext(SnugFit);
  return <View style={[s.phrase, snug && { padding: 12, gap: 4 }]}>
    {/* Stress: orange + underline, seen without colour too (docs/telaffuz/STANDART_EN.md §4, 18 Dec 2026). */}
    <Text style={s.phraseText}>{parts.map((p, i) => p.on ? <Text key={i} style={{ color: d.orangeText, textDecorationLine: 'underline', textDecorationColor: d.orangeText }}>{p.t}</Text> : nameSlot(p.t))}</Text>
    {reading ? <Reading text={reading} /> : null}
    {note ? <Text style={s.phraseNote}>{note}</Text> : null}
  </View>;
}

/** Azerbaijani-letter reading: moved to ./Reading (18 Dec 2026), kept here so existing imports work. */
export { Reading } from './Reading';

function InfoRow({ icon, label, children, first, tight, bare }: { icon: IconName; label: string; children: ReactNode; first?: boolean; tight?: boolean;
  /** Snug (17 Dec 2026): no decorative icon — the text gets its 50 pt of width (fewer lines). */ bare?: boolean }) {
  return <View style={[s.infoRow, !first && s.infoLine, tight && { paddingVertical: 4 }]}>
    {bare ? null : <View style={s.infoIcon}><Icon name={icon} size={18} color={d.purple} /></View>}
    <View style={{ flex: 1, gap: tight ? 2 : 4 }}><Text style={s.rowLabel}>{label.toLocaleUpperCase('az')}</Text>{children}</View>
  </View>;
}

/** Text with “[ad]”-style slots shown as a soft lavender inline pill (25 Nov 2026). */
export function Slotted({ text, style }: { text: string; style: any }) {
  return <Text style={style}>{nameSlot(text).split(/(\[[^\]]+\])/).map((p, i) => p.startsWith('[') ? <Text key={i} style={s.slotPill}>{` ${p} `}</Text> : p)}</Text>;
}

/** “[ad]” inside a pattern is the name slot, shown in lavender. */
function Pattern({ text, small }: { text: string; small?: boolean }) {
  return <View style={[s.pattern, small && { paddingVertical: 4, paddingHorizontal: 12 }]}><Text style={[s.patternText, small && { fontSize: 15 }]}>{text.split(/(\[[^\]]+\])/).map((p, i) => p.startsWith('[') ? <Text key={i} style={{ color: d.lavender }}>{p}</Text> : p)}</Text></View>;
}

/** Teaching card for Yeni söz and Öyrən (one look, 27 Nov 2026): a white card with the phrase, its reading and the
 *  ▶ | speed capsule, then Mənası · Qısa forma · Quruluşu · Nümunə · one tip. The old mascot banner is gone. */
export function LearnView({ chip, title, lead, phrases, az, reading, ipa, structure, notes, example, scenes, dialog, shortForm, onPlay, onWord, rate = 1, onRate, playing, dense, big = 1, glossParts, part }: {
  chip: string; title?: string; lead?: string; phrases: string[]; az: string; reading?: string; ipa?: string; structure?: string[];
  notes?: string[]; example?: { en: string; az: string }; scenes?: string[];
  /** A short conversation (girl and boy take turns) instead of one phrase in the banner. */
  dialog?: { en: string; az: string }[];
  /** Yeni söz: “Where is → Where's” shown as one compact row inside the card. */
  shortForm?: { full: string; short: string };
  onPlay: (t: string, rate?: number) => void; onWord?: (w: string) => void;
  /** Lesson speed (1x → 0.75x → 0.5x → 1.25x), shared with every normal sound button. */ rate?: number; onRate?: () => void; playing?: boolean;
  /** Compact rows — only when the card does not fit at normal size (decided by the lesson screen). */ dense?: boolean;
  /** A short card that has room: phrase, icons and key text grow by this factor (≤ 1.25) — the width stays (29 Nov 2026). */ big?: number;
  /** The word-by-word strip is shown under the card, so a word-by-word note would only repeat it. */ glossParts?: boolean;
  /** In two parts when even the compact card does not fit (17 Dec 2026, like “Müəllim izahı”): the phrase with ▶ stays on both;
   *  part 1 = Mənası · Qısa forma · Quruluşu, part 2 = Nümunə · note (and, on Yeni söz, the word-by-word strip). */
  part?: { page: number; count: number; onBack?: () => void };
}) {
  const rowsA = !part || part.page === 0, rowsB = !part || part.page === part.count - 1;
  const caption = useContext(LessonCaption);
  // Approved simple card (user, 13 Nov 2026): one phrase, its reading in the bubble, then Mənası · (Quruluşu) · Nümunə · one short note.
  // No scrolling, no phonetic line (that stays in the word pop-up and Lüğətim).
  const [openLines, setOpenLines] = useState<Record<number, boolean>>({});
  const image = sceneImage(scenes);
  const spoken = phrases.join('. ');
  const long = phrases.join(' ').length > 16;
  // Yeni söz cards must fit the screen without scrolling (user, 21 Nov 2026): no big picture slot, tighter rows;
  // a word that has a picture shows it small beside the phrase instead (28 Nov 2026).
  const word = chip === 'Yeni söz';
  // Letter cards (“B, W”, “G, P”) get no picture (3 Dec 2026, user): the picture showed the example, not the letters.
  const letters = phrases.join(',').split(/[\s,·]+/).filter(Boolean).every(x => /^[A-Za-z]$/.test(x));
  const hero = word && Boolean(image) && !letters;
  const oneLine = phrases.length > 1 && phrases.join(' · ').length <= 18;
  // Compact: a list of 3+ phrases (thirteen · fourteen · …) flows as one wrapped line instead of one line each (30 Nov 2026).
  // Roomy by default; compact only on cards that would not fit (user, 25 Nov 2026: “why is it squeezed”).
  const tight = Boolean(dense);
  // Snug + compact (17 Dec 2026, 360×640: Yeni söz cards were up to 176 pt too tall): the rows' decorative icons go, so
  // the text and the Quruluşu pills get the full width; nothing is hidden.
  const noIcons = useContext(SnugFit) && tight;
  void ipa;
  // No repeats on Yeni söz (user, 25 Nov 2026): a Quruluşu that only restates the phrase and a note that only glosses
  // the words (the strip below already does) are hidden. Rows keep their natural size (approved picture, 25 Nov 2026).
  const bare = (x: string) => x.toLowerCase().replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
  const showStructure = Boolean(structure?.length) && !(word && structure!.every(p => phrases.some(ph => bare(ph) === bare(p))));
  // A pure gloss: only “word — meaning” pairs (after an optional “Who’s = Who is:” lead). Notes with any other hint stay.
  const pureGloss = (n: string) => { const pieces = n.replace(/^[^:=]+=[^:]+:\s*/, '').replace(/\.$/, '').split(/[,;]\s*/);
    return pieces.length >= 2 && pieces.every(piece => /^[A-Za-z’'.]+ — [^:“”.]+$/.test(piece.trim())); };
  // A note that only restates the Qısa forma row (“Where's — where is-in qısası”) is hidden too (user, 25 Nov 2026).
  const restatesShort = (n: string) => Boolean(shortForm) && /qısa/i.test(n) && n.toLowerCase().includes(shortForm!.short.toLowerCase().replace('’', "'"));
  const note = notes?.[0] && !(glossParts && pureGloss(notes[0])) && !restatesShort(notes[0].replace(/’/g, "'")) ? notes[0] : '';
  return <View style={{ gap: tight ? 6 : 10 }}>
    <View style={{ gap: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <LessonCaption.Provider value={part ? '' : caption}><KindChip kind={chip} icon={chip === 'Yeni söz' ? 'tag' : 'layers'} /></LessonCaption.Provider>
        {part ? <PartPill part={part} /> : null}
      </View>
      {title && !dialog ? <Text accessibilityRole="header" style={ds.title}>{title}</Text> : null}
      {lead ? <Text style={ds.subtitle}>{lead}</Text> : null}
    </View>
    {/* A picture only where a real scene exists (dialog cards); no empty frame. */}
    {!word && image ? <PictureBand source={image} /> : null}
    {/* Dialog cards (3 Dec 2026, user): no title, 16 pt lines; a line's meaning opens under it when the line is tapped. */}
    {dialog ? <View style={[s.info, shadow, { paddingVertical: tight ? 6 : 10, gap: tight ? 4 : 10 }]}>{dialog.map((l, i) => <View key={l.en} style={s.moreRow}>
      <Avatar who={i % 2 ? 'B' : 'G'} size={tight ? 32 : 40} />
      <Pressable accessibilityRole="button" accessibilityHint="Tərcüməni görmək üçün toxun" onPress={() => setOpenLines(o => ({ ...o, [i]: !o[i] }))} style={{ flex: 1 }}>
        <Text style={s.dialogEn}>{l.en}</Text>{openLines[i] ? <Text style={s.moreAz}>{l.az}</Text> : null}</Pressable>
      <PlayButton onPress={() => onPlay(l.en)} size={tight ? 34 : 40} label={`Dinlə: ${l.en}`} />
    </View>)}</View> : <View style={[s.banner, s.softShadow, hero && s.heroRow, hero && tight && { paddingVertical: 4 }]}>
      {/* Yeni söz with a picture (3 Dec 2026, user's design): two columns — the picture in a 104 pt lavender frame on the
          left (130 pt, 96 when tight; picture fills it, 3 Dec 2026), the phrase, reading and the [▶ | 1x] capsule centred on the right.
          Without a picture the card stays one centred column. */}
      {hero ? <View style={[s.heroPic, tight && { width: 96, height: 96, borderRadius: 16 }]}>
        <Image source={image} style={{ width: '100%', height: '100%' }} contentFit="cover" accessibilityIgnoresInvertColors />
      </View> : null}
      <View style={[s.bannerBubble, hero && { flex: 1, paddingHorizontal: 0, paddingVertical: 0 }, tight && { paddingVertical: hero ? 0 : noIcons ? 4 : 8, gap: 4 }]}>
        {/* Short phrase pairs on one line: “Hello! · Hi!” (user, 25 Nov 2026). */}
        {(oneLine || (tight && phrases.length > 2) ? [phrases.join(' · ')] : phrases).map(p => <Text key={p} accessibilityRole="header" style={[s.bannerText, big > 1 && { fontSize: Math.round((long ? 24 : 30) * big), lineHeight: Math.round((long ? 30 : 36) * big) }, big === 1 && long && { fontSize: 24, lineHeight: 30 }, tight && phrases.length > 1 && !oneLine && { fontSize: 22, lineHeight: 27 }, hero && long && { fontSize: tight ? 20 : 22, lineHeight: tight ? 25 : 28 }]}>{nameSlot(p)}</Text>)}
        {/* Snug + compact (17 Dec 2026, 360×640): the reading and the [▶ | 1x] capsule share one line when they fit side by side
            (a long reading wraps the capsule under it, as before) — measured by the layout, not by the text. */}
        <View style={noIcons ? { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', columnGap: 12, rowGap: 4 } : { alignItems: 'center', gap: tight ? 4 : 8 }}>
        {reading ? <Reading text={reading} /> : null}
        {/* ▶ and the lesson speed in one capsule (approved picture, 25 Nov 2026). */}
        <View style={s.audioCapsule}><PlayButton onPress={() => onPlay(spoken)} size={tight ? 36 : Math.round(44 * big)} label={playing ? 'Dinləmə gedir' : 'Dinlə'} />
          {onRate ? <View style={s.capsuleBar} /> : null}
          {onRate ? <Pressable accessibilityRole="button" accessibilityLabel={`Sürət ${rate}x. Dəyişmək üçün toxun`} onPress={() => { tapHaptic(); onRate(); }} style={({ pressed }) => [s.speedPlain, pressed && { opacity: .8 }]}>
            <Text style={s.capRateText}>{rate}x</Text></Pressable> : null}
        </View>
        </View>
      </View>
    </View>}
    <View style={[s.info, s.softShadow, s.infoTight]}>
      {dialog || !rowsA ? null : <InfoRow first icon="tag" label="Mənası" tight={tight} bare={noIcons}><Slotted text={az} style={[s.infoStrong, big > 1 && { fontSize: Math.round(20 * big), lineHeight: Math.round(26 * big) }, tight && { fontSize: 18, lineHeight: 23 }]} /></InfoRow>}
      {shortForm && rowsA ? <View style={[s.infoRow, s.infoLine, { alignItems: 'center', paddingVertical: tight ? 4 : 6 }]} accessibilityLabel="Qısa forma">
        {/* Short forms are explained where they first appear, without grammar terms (20 Nov 2026). */}
        {noIcons ? null : <View style={s.infoIcon}><Icon name="layers" size={20} color={d.purple} /></View>}
        <View style={{ flex: 1, gap: 3 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <Text style={s.rowLabel}>QISA FORMA</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={`Dinlə: ${shortForm.full}`} onPress={() => onPlay(shortForm.full)} style={s.sfChip}><Text style={s.sfWord}>{shortForm.full}</Text></Pressable>
            <Text style={s.sfWord}>→</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={`Dinlə: ${shortForm.short}`} onPress={() => onPlay(shortForm.short)} style={[s.sfChip, s.partChipNew]}><Text style={[s.sfWord, { color: d.purple }]}>{shortForm.short}</Text></Pressable>
          </View>
          {/* Compact (3 Dec 2026, screen check B2 D2 “It's zero five zero…”: 15 pt): the same note in one line. */}
          <Text style={s.partAz}>{tight ? "Mənası eynidir; (') düşən hərfin yeridir." : "Danışıqda qısa deyilir, mənası eynidir. (') düşən hərfin yerini göstərir."}</Text>
        </View>
      </View> : null}
      {showStructure && rowsA ? <InfoRow icon="layers" label="Quruluşu" tight={tight} bare={noIcons}><View style={[s.patterns, tight && { gap: 6 }]}>{structure.map(p => <Pattern key={p} text={p} small={tight} />)}</View></InfoRow> : null}
      {example && rowsB ? <View style={[s.infoRow, !dialog && rowsA && s.infoLine, { alignItems: 'center' }, tight && { paddingVertical: 4 }]}>
        {noIcons ? null : <View style={s.infoIcon}><Icon name="chat" size={20} color={d.purple} /></View>}
        <View style={{ flex: 1, gap: 1 }}><Text style={s.rowLabel}>NÜMUNƏ</Text><TapText text={example.en} style={[s.exampleEn, big > 1 && { fontSize: Math.round(18 * big) }, tight && { fontSize: 17 }]} onWord={onWord} /><Text style={[s.moreAz, word && { color: d.slate }]}>{nameSlot(example.az)}</Text></View>
        <PlayButton onPress={() => onPlay(example.en)} size={Math.round(40 * big)} label="Nümunəni dinlə" />
      </View> : null}
      {note && rowsB ? <View style={[s.infoRow, (example || (!dialog && rowsA)) && s.infoLine, { alignItems: 'center' }, s.tipStrip, tight && { paddingVertical: 4 }]}>
        {noIcons ? null : <View style={[s.infoIcon, s.tipIcon]}><Icon name="bulb" size={20} color="#B45309" /></View>}
        <Text style={[s.noteText, s.tipText, { flex: 1 }, tight && { fontSize: 14, lineHeight: 19 }]}>{note}</Text>
      </View> : null}
    </View>
  </View>;
}

/** Söz-söz (25 Nov 2026): an iOS-style segmented control. Every segment keeps its word AND meaning visible (rule:
 *  each new word explained separately); the white pill springs to the tapped word, which is spoken. Up to 4 words per
 *  row — longer phrases wrap into a second row. Under it: the active word's note (th sound). */
function WordParts({ parts, onPlay, thNote, dense }: { parts: { word: string; az: string; fresh?: boolean }[]; onPlay: (t: string) => void; thNote: boolean; dense?: boolean }) {
  const [active, setActive] = useState(0);
  const rows: typeof parts[] = [];
  for (let i = 0; i < parts.length; i += 4) rows.push(parts.slice(i, i + 4));
  const note = thNote && /th/i.test(parts[active]?.word ?? '') ? 'th — dilin ucu dişlərin arasında, Thank you-dakı kimi.'
    : thNote && parts.some(p => p.fresh && /th/i.test(p.word)) ? 'th — dilin ucu dişlərin arasında, Thank you-dakı kimi.' : '';
  return <View style={[s.parts, dense && { padding: 6, gap: 4 }, s.softShadow]} accessibilityLabel="Söz-söz izah">
    {rows.map((row, r) => <Segments key={r} dense={dense} items={row} active={active - r * 4} onPick={k => { tapHaptic(); setActive(r * 4 + k); onPlay(row[k].word); }} />)}
    {note ? <Text style={s.partNote}><Text style={{ color: d.purple, ...font.extrabold }}>th</Text>{note.slice(2)}</Text> : null}
  </View>;
}
/** The row is shared so that each meaning takes about this many lines (a word's own width is the least a segment gets). */
const SEG_MEANING_LINES = 2;
const longestWord = (t: string) => t.split(/\s+/).reduce((m, w) => (w.length > m.length ? w : m), '');
function Segments({ items, active, onPick, dense }: { items: { word: string; az: string; fresh?: boolean }[]; active: number; onPick: (k: number) => void; dense?: boolean }) {
  // A segment is at least as wide as its word on one line (measured: invisible one-line copies), the row is
  // shared by max(word, meaning ÷ SEG_MEANING_LINES), so a long meaning gets the room; when the words do not fit in one row the segments wrap. Meanings wrap freely. Nothing is shrunk or cut
  // (owner, 17 Dec 2026: no cut text, and longer languages later — “understand”, “umbrella” were cut in a quarter row).
  const [need, setNeed] = useState<Record<string, number>>({});
  const [box, setBox] = useState<Record<number, { x: number; y: number; w: number; h: number }>>({});
  const px = useSharedValue(0), py = useSharedValue(0), pw = useSharedValue(0), ph = useSharedValue(0);
  const on = active >= 0 && active < items.length;
  const shown = useSharedValue(on ? 1 : 0);
  const b = on ? box[active] : undefined;
  useEffect(() => {
    shown.value = withTiming(on ? 1 : 0, { duration: 160 });
    if (!b) return;
    const first = pw.value === 0, go = (v: number) => (first ? v : withSpring(v, { damping: 18, stiffness: 220 }));
    px.value = go(b.x); py.value = go(b.y); pw.value = go(b.w); ph.value = go(b.h);
  }, [on, b, px, py, pw, ph, shown]);
  const pill = useAnimatedStyle(() => ({ opacity: shown.value, width: pw.value, height: ph.value, transform: [{ translateX: px.value }, { translateY: py.value }] }));
  const pad = s.seg.paddingHorizontal;
  return <View style={s.segTrack}>
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={s.tvMeasure}>
      {items.map(p => <View key={p.word} style={{ flexDirection: 'row' }}><Text style={s.segWord} onLayout={e => {
        const w = e.nativeEvent.layout.width; setNeed(m => (Math.abs((m[p.word] ?? -1) - w) < .5 ? m : { ...m, [p.word]: w }));
      }}>{p.word}</Text><Text style={s.segAz} onLayout={e => {
        const w = e.nativeEvent.layout.width, k = `az:${p.word}`; setNeed(m => (Math.abs((m[k] ?? -1) - w) < .5 ? m : { ...m, [k]: w }));
      }}>{p.az}</Text>
        {/* Longer languages: the meaning's longest single word must fit the segment too (a word is never broken in the middle). */}
        <Text style={s.segAz} onLayout={e => {
          const w = e.nativeEvent.layout.width, k = `lw:${p.word}`; setNeed(m => (Math.abs((m[k] ?? -1) - w) < .5 ? m : { ...m, [k]: w }));
        }}>{longestWord(p.az)}</Text></View>)}
    </View>
    {b ? <Reanimated.View pointerEvents="none" style={[s.segPill, pill]} /> : null}
    {items.map((p, k) => <Pressable key={p.word} accessibilityRole="tab" accessibilityState={{ selected: k === active }} accessibilityLabel={`${p.word}, ${p.az}. Dinlə`} onPress={() => onPick(k)}
      onLayout={e => { const { x, y, width, height } = e.nativeEvent.layout; setBox(m => ({ ...m, [k]: { x, y, w: width, h: height } })); }}
      style={[s.seg, need[p.word] != null && need[`az:${p.word}`] != null && { minWidth: Math.ceil(Math.max(need[p.word], need[`lw:${p.word}`] ?? 0)) + 2 * pad, flexGrow: Math.max(need[p.word], need[`az:${p.word}`] / SEG_MEANING_LINES) }, dense && { paddingVertical: 3 }]}>
      <Text style={[s.segWord, p.fresh && { color: d.purple }]}>{p.word}</Text>
      <Text style={s.segAz}>{p.az}</Text>
    </Pressable>)}
  </View>;
}

/** “Yeni söz” card on the approved teaching layout. */
export function WordView({ card, onPlay, onWord, rate, onRate, playing, dense, big, part }: { card: WordCard; onPlay: (t: string, rate?: number) => void; onWord?: (w: string) => void; rate?: number; onRate?: () => void; playing?: boolean; dense?: boolean; big?: number; part?: { page: number; count: number; onBack?: () => void } }) {
  const parts = wordParts(card);
  // Cards start at the top at full size (centering them made the auto-fit shrink the text — user, 25 Nov 2026).
  return <View style={{ gap: dense ? 6 : 10 }}>
    <LearnView chip="Yeni söz" phrases={card.word.split(/\s*·\s*/)} az={card.az} reading={card.reading} ipa={card.pronunciation} structure={card.structure}
      notes={card.notes} example={{ en: card.example, az: card.exampleAz }} scenes={card.scenes} shortForm={card.shortForm} onPlay={onPlay} onWord={onWord} rate={rate} onRate={onRate} playing={playing} dense={dense} big={big} glossParts={parts.length > 0} part={part} />
    {parts.length && (!part || part.page === part.count - 1) ? <WordParts parts={parts} onPlay={onPlay} dense={dense} thNote={!card.notes?.some(n => /\bth\b/i.test(n))} /> : null}
  </View>;
}

// Which card first teaches each English word (course order) — a word is “new” only on that card.
let FIRST: Map<string, string> | null = null;
const tokens = (text: string) => (text.match(/[A-Za-z]+(?:'[a-z]+)?/g) ?? []).map(w => w.toLowerCase());
function firstTaught() {
  if (FIRST) return FIRST;
  FIRST = new Map();
  // Lazy require keeps the screen module free of a data import cycle.
  const { designLessons } = require('../../data/designLessons') as typeof import('../../data/designLessons');
  for (const l of designLessons) for (const c of l.cards) if (c.type === 'word') for (const w of tokens(c.word)) if (!FIRST.has(w)) FIRST.set(w, c.id);
  return FIRST;
}
function wordParts(card: WordCard) {
  const words = [...new Set(tokens(card.word))];
  // Single words, letter groups and number groups need no breakdown: the meaning line already says it.
  // Two or three phrases on one card (“Hello! · Hi!”): one segment per phrase with its own meaning (user, 25 Nov 2026).
  if (card.word.includes(' · ')) {
    const phrases = card.word.split(/\s*·\s*/), az = card.az.split(/\s*·\s*/);
    return phrases.length >= 2 && phrases.length <= 4 && az.length === phrases.length && !phrases.every(p => p.replace(/[^A-Za-z]/g, '').length <= 1)
      ? phrases.map((p, i) => ({ word: p, az: az[i], fresh: true })) : [];
  }
  if (words.length < 2 || words.every(w => w.length === 1)) return [];
  const first = firstTaught();
  // Show each word as written in the phrase (“I'm”, “OK”), not in the glossary's lower case.
  const asWritten = (w: string) => card.word.match(new RegExp(`(?:^|[^A-Za-z'’])(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![A-Za-z])`, 'i'))?.[1] ?? w;
  return words.map(w => { const g = glossOf(w); return g ? { word: asWritten(w), az: g.az, fresh: first.get(w) === card.id } : undefined; })
    .filter((x): x is { word: string; az: string; fresh: boolean } => Boolean(x));
}

const s = StyleSheet.create({
  parts: { gap: 8, padding: 10, borderRadius: 24, backgroundColor: '#fff' },
  segTrack: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: '#F1F0F7', borderRadius: 16, padding: 4 },
  segPill: { position: 'absolute', left: 0, top: 0, borderRadius: 12, backgroundColor: '#fff', shadowColor: '#0F172A', shadowOpacity: .1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  seg: { flexGrow: 1, flexShrink: 0, flexBasis: 0, alignItems: 'center', paddingVertical: 6, paddingHorizontal: 4 },
  segWord: { color: d.title, fontSize: 18, ...font.extrabold },
  segAz: { color: d.inkSoft, fontSize: 13, ...font.semibold },
  slotPill: { color: d.purple, backgroundColor: '#F3F0FF', ...font.extrabold },
  softShadow: { shadowColor: '#5B4B9A', shadowOpacity: .08, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  hero: { alignItems: 'center', gap: 6, backgroundColor: '#fff', borderRadius: 24, paddingVertical: 16, paddingHorizontal: 14 },
  heroText: { color: d.title, fontSize: 32, lineHeight: 38, textAlign: 'center', ...font.extrabold },
  capsule: { flexDirection: 'row', alignItems: 'center', gap: 10, alignSelf: 'center', backgroundColor: '#F5F3FF', borderRadius: 999, padding: 5, paddingRight: 16, marginTop: 4 },
  capPlay: { width: 48, height: 48, borderRadius: 24, backgroundColor: d.purple, alignItems: 'center', justifyContent: 'center' },
  capLine: { width: 1, height: 24, backgroundColor: '#DDD6FE' },
  capRate: { minWidth: 48, alignItems: 'center' },
  capRateText: { color: d.purple, fontSize: 17, ...font.extrabold },
  rowLabel: { color: '#64748B', fontSize: 13, letterSpacing: 1, ...font.extrabold },
  // The tip stands out in warm yellow (28 Nov 2026, user): yellow is used nowhere else, so it reads as “note this”.
  tipIcon: { backgroundColor: '#FDE7B5' },
  tipText: { color: '#6B4206' },
  tipStrip: { backgroundColor: '#FEF3D6', borderTopWidth: 1, borderTopColor: '#FBE2A6', marginHorizontal: -14, paddingHorizontal: 14, paddingVertical: 8, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  partsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  partChip: { minWidth: 64, maxWidth: 150, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, backgroundColor: d.surface, borderWidth: 1, borderColor: d.border },
  partChipNew: { borderColor: d.purple, backgroundColor: d.purpleSoft },
  partWord: { color: d.ink, fontSize: 17, ...font.extrabold },
  partAz: { color: d.inkSoft, fontSize: 13, ...font.bold },
  partNote: { color: d.ink, fontSize: 14, lineHeight: 20, ...font.semibold, paddingHorizontal: 4 },
  imageSlot: { alignItems: 'center', justifyContent: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, borderWidth: 2, borderStyle: 'dashed', borderColor: d.orange, backgroundColor: d.orangeSoft },
  slotNote: { color: '#B4530A', fontSize: 14, textAlign: 'center', ...font.extrabold },
  sayRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  sayCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: radius.card, backgroundColor: d.surface, borderWidth: 1, borderColor: d.border },
  vline: { width: 1, alignSelf: 'stretch', backgroundColor: d.border },
  playRound: { backgroundColor: d.purple, alignItems: 'center', justifyContent: 'center' },
  slowRound: { backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  banner: { borderRadius: 24, backgroundColor: '#fff' },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 16, paddingHorizontal: 16 },
  heroPic: { width: 130, height: 130, borderRadius: 20, backgroundColor: '#F3F0FF', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  bannerBubble: { alignItems: 'center', gap: 8, backgroundColor: '#fff', borderRadius: 22, paddingVertical: 20, paddingHorizontal: 10 },
  bannerText: { color: d.ink, fontSize: 30, lineHeight: 36, textAlign: 'center', ...font.extrabold },
  audioCapsule: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: d.purpleSoft, borderRadius: 999, padding: 4, paddingRight: 16 },
  capsuleBar: { width: 1, height: 22, backgroundColor: '#C4B5FD' },
  speedPlain: { height: 44, justifyContent: 'center' },
  info: { borderRadius: radius.card, backgroundColor: d.surface, borderWidth: 1, borderColor: d.border, paddingHorizontal: 14, paddingVertical: 4 },
  // Yeni söz breakdown card: borderless, soft shadow, hairline rows (25 Nov 2026).
  infoRow: { flexDirection: 'row', gap: 12, paddingVertical: 12 },
  noteText: { color: d.ink, fontSize: 15, lineHeight: 21, ...font.semibold },
  infoLine: { borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  infoTight: { paddingTop: 2, paddingBottom: 0, borderWidth: 0, borderRadius: 24 },
  sfChip: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: d.surface, borderWidth: 1, borderColor: d.border },
  sfWord: { color: d.ink, fontSize: 15, ...font.extrabold },
  infoIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#F5F3FF', alignItems: 'center', justifyContent: 'center' },
  infoStrong: { color: d.ink, fontSize: 20, lineHeight: 26, ...font.extrabold },
  patterns: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  // maxWidth (17 Dec 2026, 360 pt: “three → thirty; four → forty; five → fifty” ran out of the card): a long pattern wraps inside its pill.
  pattern: { maxWidth: '100%', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 999, backgroundColor: d.purpleSoft },
  patternText: { color: d.ink, fontSize: 17, ...font.extrabold },
  moreRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 2 },
  dialogEn: { color: d.ink, fontSize: 16, lineHeight: 21, ...font.extrabold },
  moreAz: { color: d.lavenderText, fontSize: 15, ...font.bold },
  sayBubble: { flex: 1, gap: 10, paddingHorizontal: 16, paddingVertical: 14, borderRadius: 22, borderTopLeftRadius: 6, backgroundColor: '#fff', borderWidth: 1, borderColor: d.border },
  sayText: { color: d.ink, fontSize: 20, lineHeight: 27, ...font.extrabold },
  // Highlighted new word, variant B (8 Dec 2026): purple + lavender background + underline; the “YENİ” mark follows it.
  fresh: { color: d.purple, backgroundColor: d.purpleSoft, textDecorationLine: 'underline', textDecorationStyle: 'solid', textDecorationColor: d.lavender, ...font.extrabold },
  freshTag: { marginLeft: 2, paddingHorizontal: 5, paddingVertical: 1, borderRadius: 999, borderWidth: 1, borderColor: d.lavenderMist, backgroundColor: d.purpleTint, transform: [{ translateY: -7 }] },
  freshTagText: { color: d.purple, fontSize: 9, lineHeight: 11, letterSpacing: .5, ...font.extrabold },
  sayAudio: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  outChips: { backgroundColor: d.purpleSoft, borderColor: d.borderStrong, paddingHorizontal: 8, paddingVertical: 8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'flex-end' },
  chip: { minHeight: 40, paddingHorizontal: 14, borderRadius: 14, backgroundColor: d.purple, justifyContent: 'center' },
  chipText: { color: '#fff', fontSize: 17, ...font.extrabold },
  reading: { color: d.purple, fontSize: 17, textAlign: 'center', ...font.extrabold },
  inRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  mineRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  inBubble: { maxWidth: '78%', paddingHorizontal: 16, paddingVertical: 11, borderRadius: 20, borderBottomLeftRadius: 6, backgroundColor: '#fff', ...shadow, shadowOpacity: .06 },
  bubbleText: { color: d.ink, fontSize: 17, lineHeight: 23, ...font.bold },
  thread: { borderRadius: 24, backgroundColor: '#F7F6FC', borderWidth: 1, borderColor: '#EEF0F5' },
  threadSub: { color: d.inkSoft, fontSize: 13, ...font.semibold },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: d.inkSoft },
  today: { alignSelf: 'center', backgroundColor: '#ECEAF4', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 3 },
  todayText: { color: d.inkSoft, fontSize: 12, ...font.semibold },
  msgTime: { color: d.inkSoft, fontSize: 12, ...font.regular },
  threadHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomWidth: 1, borderBottomColor: d.purpleSoft },
  /** Longer languages: the help button wraps its label inside this share, the partner's name keeps ≥ 96 pt. */
  helpSlot: { flexShrink: 1, maxWidth: '55%' },
  threadName: { color: d.ink, fontSize: 17, ...font.extrabold },
  /** A group member's name above their message (the R1 group chat's row: 13 / 17, extra bold). */
  groupFrom: { fontSize: 13, lineHeight: 17, ...font.extrabold },
  threadBody: { gap: 10, padding: 14, minHeight: 120, justifyContent: 'flex-end' },
  waitBubble: { minWidth: 120, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderBottomRightRadius: 6, backgroundColor: d.purpleTint, borderWidth: 1.5, borderColor: d.purpleSoft, borderStyle: 'dashed' },
  waitText: { color: d.lavenderText, fontSize: 15, lineHeight: 20, ...font.semibold, textAlign: 'center' },
  outBubble: { alignSelf: 'flex-end', maxWidth: '82%', minWidth: 90, paddingHorizontal: 16, paddingVertical: 11, borderRadius: 20, borderBottomRightRadius: 6, backgroundColor: d.purple, borderWidth: 2, borderColor: d.purple },
  outEmpty: { backgroundColor: 'transparent', borderStyle: 'dashed', borderColor: d.lavender },
  tray: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: d.purpleSoft },
  tile: { minHeight: 44, minWidth: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: '#C5ADF2', backgroundColor: '#F4EEFD', alignItems: 'center', justifyContent: 'center' },
  tileUsed: { backgroundColor: '#F7F3FC', borderStyle: 'dashed', borderColor: '#DCD0F0' },
  tileText: { color: d.ink, fontSize: 17, ...font.bold },
  emojiKey: { minHeight: 44, minWidth: 48, paddingHorizontal: 10, borderRadius: 14, borderWidth: 1, borderColor: d.border, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  emojiKeyOn: { borderColor: d.purple, backgroundColor: d.purpleSoft },
  emojiText: { fontSize: 22 },
  gapText: { color: d.ink, fontSize: 32, lineHeight: 44, ...font.extrabold },
  gapTextDense: { fontSize: 26, lineHeight: 36 },
  // Compact gap capsule (3 Dec 2026, screen check: Sözü/Söhbəti tamamla 17–20 pt): as high as the 26 pt line, not 52.
  gapCapDense: { minHeight: 42, minWidth: 84 },
  gapCenter: { textAlign: 'center' },
  gapFlow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', columnGap: 9, rowGap: 6 },
  gapCap: { minWidth: 96, minHeight: 52, paddingHorizontal: 14, borderRadius: 999, borderWidth: 2, borderColor: d.purple, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  gapTools: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  gapTool: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 40, paddingHorizontal: 18, borderRadius: 999, backgroundColor: d.purpleSoft },
  gapToolLine: { borderWidth: 1, borderColor: '#DDD6FE' },
  gapToolText: { color: d.purple, fontSize: 15, ...font.extrabold },
  gapSlot: { color: d.purple, backgroundColor: d.purpleSoft },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  pill: { minHeight: 60, minWidth: 100, alignItems: 'center', paddingHorizontal: 24, borderRadius: 30, borderWidth: 2, borderColor: 'transparent', backgroundColor: '#fff', justifyContent: 'center' },
  pillOn: { borderWidth: 2, borderColor: d.purple, backgroundColor: d.purpleSoft },
  pillText: { color: d.ink, fontSize: 21, ...font.extrabold },
  matchRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mCard: { backgroundColor: '#fff', borderRadius: 20, padding: 12, gap: 10, ...shadow, shadowOpacity: .07, shadowRadius: 14, shadowOffset: { width: 0, height: 4 } },
  mCardDense: { padding: 8, gap: 6 },
  mTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  mAvatar: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden', backgroundColor: d.purpleSoft },
  mEn: { flex: 1, color: d.ink, fontSize: 16, lineHeight: 21, ...font.extrabold },
  gapLine: { fontSize: 19, lineHeight: 27 },
  gapBubble: { flex: 1, paddingHorizontal: 18, paddingVertical: 16, borderRadius: 18, borderBottomLeftRadius: 6, backgroundColor: '#fff', ...shadow, shadowOpacity: .06 },
  gapWord: { ...font.extrabold, borderRadius: 6 },
  gapOn: { color: d.violet, backgroundColor: '#EDE9FE' },
  gapEmpty: { color: '#B8BCCB', backgroundColor: '#F3F4F8' },
  gapTray: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center', paddingTop: 12 },
  gapChip: { minHeight: 54, minWidth: 92, paddingHorizontal: 20, borderRadius: 14, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  mSlot: { minHeight: 46, borderRadius: 12, paddingHorizontal: 14, justifyContent: 'center' },
  mSlotFilled: { borderWidth: 1.5, borderColor: 'transparent', backgroundColor: d.purpleSoft }, // same border width as the empty slot: no shift
  mSlotActive: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: d.violet, backgroundColor: '#F5F3FF' },
  mSlotWaiting: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#E2E8F0', backgroundColor: '#FAFAFC' },
  mFilledRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mFilledText: { flex: 1, color: d.purple, fontSize: 16, ...font.extrabold },
  mPrompt: { color: d.lavenderText, fontSize: 16, ...font.semibold },
  mGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  mCell: { width: '48.5%' },
  mChip: { minHeight: 50, borderRadius: 14, borderWidth: 1, borderColor: '#DDD6FE', backgroundColor: '#fff', paddingHorizontal: 10, alignItems: 'center', justifyContent: 'center' },
  mChipUsed: { backgroundColor: '#EEF0F5', borderColor: '#EEF0F5' },
  mChipText: { color: d.ink, fontSize: 15, textAlign: 'center', ...font.extrabold },
  matchBubble: { flex: 1, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16, borderBottomLeftRadius: 6, backgroundColor: '#fff', borderWidth: 1, borderColor: d.border },
  matchEn: { color: d.ink, fontSize: 17, ...font.extrabold },
  slot: { width: 120, minHeight: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  slotEmpty: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: d.borderStrong },
  slotFilled: { borderWidth: 1, borderColor: d.borderStrong, backgroundColor: d.purpleSoft },
  slotActive: { borderWidth: 2, borderStyle: 'solid', borderColor: d.purple, backgroundColor: d.purpleSoft },
  slotText: { color: d.purple, fontSize: 15, textAlign: 'center', ...font.extrabold },
  meanings: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 12, borderRadius: 18, backgroundColor: d.surface, borderWidth: 1, borderColor: d.border },
  meaning: { minHeight: 44, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1, borderColor: '#C5ADF2', backgroundColor: '#F4EEFD', justifyContent: 'center' },
  meaningText: { color: d.ink, fontSize: 15, ...font.extrabold },
  turn: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  turnNo: { width: 26, height: 26, borderRadius: 13, backgroundColor: d.purple, alignItems: 'center', justifyContent: 'center' },
  turnNoText: { color: '#fff', fontSize: 13, ...font.extrabold },
  meTag: { height: 26, minWidth: 40, paddingHorizontal: 8, borderRadius: 13, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  meTagText: { color: d.purple, fontSize: 13, ...font.extrabold },
  turnSlot: { flex: 1, minHeight: 46, borderRadius: 16, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 8 },
  turnFilled: { backgroundColor: '#fff', borderWidth: 1, borderColor: d.border },
  turnText: { color: d.ink, fontSize: 16, lineHeight: 22, ...font.extrabold },
  orderTray: { gap: 8, padding: 10, borderRadius: 18, backgroundColor: d.surface, borderWidth: 1, borderColor: d.border },
  orderChip: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, paddingHorizontal: 10, borderRadius: 14, borderWidth: 1, borderColor: '#C5ADF2', backgroundColor: '#F4EEFD' },
  chipPlay: { width: 26, height: 26, borderRadius: 13, backgroundColor: d.purple, alignItems: 'center', justifyContent: 'center', paddingLeft: 2 },
  scene: { width: '100%', aspectRatio: 1.55, borderRadius: 24, overflow: 'hidden', backgroundColor: d.purpleSoft, borderWidth: 1, borderColor: d.border },
  spot: { position: 'absolute', width: 40, height: 40, marginLeft: -20, marginTop: -20, borderRadius: 20, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  spotSmall: { width: 32, height: 32, marginLeft: -16, marginTop: -16, borderRadius: 16 },
  spotText: { fontSize: 18, ...font.extrabold },
  tvTail: { position: 'absolute', left: -7, top: '50%', marginTop: -7, width: 14, height: 14, backgroundColor: '#fff', borderLeftWidth: 1.5, borderBottomWidth: 1.5, borderColor: d.purpleSoft, transform: [{ rotate: '45deg' }] },
  tvScaleSpan: { position: 'absolute', height: 8, borderRadius: 4, backgroundColor: '#B3A9D6' },
  tvHeading: { color: d.ink, fontSize: 30, lineHeight: 36, ...font.extrabold },
  // Part marker of a split explanation (1/2, 2/2): same pill shape and lavender as KindChip, outlined so it reads as a marker, not a second chip.
  tvPartPill: { flexDirection: 'row', alignItems: 'center', gap: 2, borderRadius: 999, borderWidth: 1.5, borderColor: d.border, backgroundColor: '#fff', paddingHorizontal: 10, paddingVertical: 3 },
  tvPartText: { color: d.purple, fontSize: 13, ...font.extrabold },
  tvForm: { gap: 4, backgroundColor: '#fff', borderRadius: 20, borderWidth: 1.5, borderColor: d.border, padding: 12, ...shadow },
  tvFormOn: { backgroundColor: '#F4EFFF', borderColor: '#B9A4F2' },
  tvFormLit: { borderColor: d.lavenderMist, borderWidth: 2, shadowColor: d.violetLight, shadowOpacity: .28, shadowRadius: 12 },
  tvTag: { flexShrink: 1, backgroundColor: '#EEF0F5', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  tvTagText: { color: d.inkSoft, fontSize: 12, letterSpacing: .4, ...font.extrabold },
  tvFormEn: { color: d.ink, fontSize: 28, ...font.extrabold },
  tvMeasure: { position: 'absolute', left: 0, right: 0, top: 0, opacity: 0, overflow: 'hidden', alignItems: 'flex-start' },
  tvFormAz: { color: d.inkSoft, fontSize: 17, lineHeight: 22, ...font.semibold },
  tvScaleEnd: { color: d.inkSoft, fontSize: 14, ...font.semibold },
  tvScale: { height: 36, justifyContent: 'center' },
  tvScaleLine: { height: 8, borderRadius: 4, backgroundColor: '#E3E0EC' },
  tvMarkAt: { position: 'absolute', top: 0, bottom: 0, width: 120, marginLeft: -60, alignItems: 'center', justifyContent: 'center' },
  tvMark: { borderRadius: 10, paddingHorizontal: 12, paddingVertical: 5, ...shadow },
  tvMarkText: { color: '#fff', fontSize: 15, ...font.extrabold },
  tvAttention: { gap: 6, backgroundColor: '#F4EFFF', borderRadius: 20, borderWidth: 1, borderColor: '#DCD0FA', padding: 14 },
  tvAttentionTucked: { marginTop: -34, paddingTop: 34 + 14, borderTopLeftRadius: 0, borderTopRightRadius: 0, borderTopWidth: 0 },
  tvAttentionTitle: { color: d.purple, fontSize: 16, ...font.extrabold },
  tvBubble: { flex: 1, backgroundColor: '#fff', borderRadius: 18, borderWidth: 1.5, borderColor: d.purpleSoft, paddingHorizontal: 14, paddingVertical: 10, ...shadow },
  tvCard: { backgroundColor: '#fff', borderRadius: 22, borderWidth: 1.5, borderColor: d.purpleSoft, padding: 16, gap: 14, ...shadow },
  tvDivider: { borderTopWidth: 1, borderTopColor: d.purpleSoft, paddingTop: 14 },
  tvPair: { flex: 1, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 },
  /** A piece of a “build” formula: its own text width (as tvPair with flex 0 on a phone; on the web flex 0 meant a 0 width
   *  and the words stood letter by letter — screen check 17 Dec 2026). */
  tvPiece: { borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 },
  tvBig: { color: d.ink, fontSize: 22, ...font.extrabold },
  tvPlay: { width: 44, height: 44, borderRadius: 22, backgroundColor: d.purple, alignItems: 'center', justifyContent: 'center' },
  mapBox: { width: '100%', aspectRatio: 1.55, borderRadius: 18, overflow: 'hidden', borderWidth: 1, borderColor: d.border, backgroundColor: '#E3EEFB' },
  phrase: { alignItems: 'center', gap: 6, padding: 18, borderRadius: radius.card, backgroundColor: '#fff', borderWidth: 1, borderColor: d.border },
  phraseText: { color: d.ink, fontSize: 26, lineHeight: 34, textAlign: 'center', ...font.extrabold },
  phraseNote: { color: d.ink, fontSize: 15, textAlign: 'center', ...font.semibold },
  band: { width: PIC_W, maxWidth: '100%', height: PIC_H, alignSelf: 'center', borderRadius: 22, overflow: 'hidden', backgroundColor: d.purpleSoft },
  bandWide: { width: '100%', height: undefined, aspectRatio: PIC_W / PIC_H },
  bandTitle: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 22, paddingBottom: 10 },
  bandTitleText: { color: '#fff', fontSize: 19, letterSpacing: .5, ...font.extrabold },
  bandSub: { color: '#E6DAFB', fontSize: 14, ...font.bold },
  ipa: { color: d.ink, fontSize: 14, ...font.semibold },
  exampleEn: { color: d.ink, fontSize: 18, ...font.extrabold },
});

// ---------- Bölmə 2 screens (14 noyabr 2026) ----------
// “Nömrəni yığ”: a phone keypad. The number appears on a phone-style display in groups of 3–2–2.
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
const groupDigits = (v: string) => v.replace(/(\d{3})(\d{0,3})(\d{0,2})(\d*)/, (_, a, b, c, rest) => [a, b, c, rest].filter(Boolean).join(' ')) || v;
export function PhoneKeypad({ value, onChange, disabled, mark, label }: { value: string; onChange: (v: string) => void; disabled?: boolean; mark?: Mark; label: string }) {
  const color = markColor(mark, d.ink);
  // Compact (30 Nov 2026, screen check: every keypad screen was 64 pt too tall): lower keys and display, same widths and text.
  const dense = useContext(DenseFit);
  // Snug (17 Dec 2026, 360×640): only the gaps get smaller — the label stays above the number, so the number keeps its full
  // width and size (a row layout shrank “050 555 12 34” to ~20 pt, review 17 Dec 2026); keys keep their size.
  const snug = useContext(SnugFit);
  const kh = dense ? 40 : 52;
  return <View style={[n.phone, dense && { gap: 8 }, snug && { gap: 6 }]}>
    <View style={[n.display, dense && { paddingVertical: 4 }, snug && n.displaySnug, mark === 'correct' && { borderColor: d.green }, mark === 'wrong' && { borderColor: d.red }]} accessibilityLabel={`${label}: ${value || 'boş'}`}>
      <Text style={n.displayLabel}>{label}</Text>
      <Text style={[n.displayText, dense && { lineHeight: 34 }, { color }, !value && { color: d.purpleDisabledText }]} numberOfLines={1} adjustsFontSizeToFit>{value ? groupDigits(value) : '— — —'}</Text>
    </View>
    <View style={[n.keys, dense && { rowGap: 6 }]}>
      {KEYS.map((k, i) => k === '' ? <View key={i} style={[n.keySpace, { height: kh }]} /> : <Pressable key={i} disabled={disabled || (k === '⌫' && !value)}
        accessibilityRole="button" accessibilityLabel={k === '⌫' ? 'Sil' : k}
        onPress={() => onChange(k === '⌫' ? value.slice(0, -1) : (value + k).slice(0, 15))}
        style={({ pressed }) => [n.key, { height: kh, borderRadius: kh / 2 }, k === '⌫' && n.keyErase, pressed && { backgroundColor: d.purpleSoft, transform: [{ scale: .96 }] }, disabled && { opacity: .5 }]}>
        <Text style={[n.keyText, k === '⌫' && { color: d.purple, fontSize: 22 }]}>{k}</Text>
      </Pressable>)}
    </View>
  </View>;
}

/** “Hərfləri tut”: big letter boxes fill from left to right; tapping a placed letter takes it back. Letters are not voiced (that would give the answer away). */
export function LetterBoard({ letters, picked, onPick, onRemove, disabled, mark, length }: {
  letters: string[]; picked: number[]; onPick: (i: number) => void; onRemove: (i: number) => void; disabled?: boolean; mark?: Mark; length: number;
}) {
  const slots = Math.max(length, picked.length);
  const border = mark === 'correct' ? d.green : mark === 'wrong' ? d.red : d.borderStrong;
  return <View style={{ gap: 18 }}>
    <View style={n.slots} accessibilityLabel={`Cavab: ${picked.map(i => letters[i]).join(' ') || 'boş'}`}>
      {Array.from({ length: slots }, (_, k) => {
        const i = picked[k];
        return <Pressable key={k} disabled={disabled || i === undefined} accessibilityRole="button" accessibilityLabel={i === undefined ? 'Boş yer' : `${letters[i]}, geri qaytar`}
          onPress={() => i !== undefined && onRemove(i)} style={[n.slot, { borderColor: i === undefined ? d.border : border }, i !== undefined && { backgroundColor: '#fff' }]}>
          <Text style={[n.slotText, { color: markColor(mark, d.purple) }]}>{i === undefined ? '' : letters[i]}</Text>
        </Pressable>;
      })}
    </View>
    <View style={n.letters}>
      {letters.map((l, i) => {
        const used = picked.includes(i);
        return <Pressable key={i} disabled={disabled || used} accessibilityRole="button" accessibilityLabel={used ? `${l}, artıq cavabdadır` : l}
          onPress={() => onPick(i)} style={({ pressed }) => [n.letter, used && n.letterUsed, pressed && { transform: [{ scale: .94 }] }]}>
          <Text style={[n.letterText, used && { color: d.purpleDisabledText }]}>{l}</Text>
        </Pressable>;
      })}
    </View>
  </View>;
}

/** “Formanı doldur”: a printed registration form — header band, numbered rows with a line to write on. */
export function FormSheet({ title, subtitle, cover, stamp, children }: { title: string; subtitle?: string; cover?: ImageSource | number; /** V2 W1.forma: shown on the header once the form is accepted */ stamp?: string; children: ReactNode }) {
  const dense = useContext(DenseFit);
  // With a picture (2 Dec 2026): the picture is the form's top, the title sits on it — no separate purple bar.
  return <View style={[n.form, shadow]}>
    {cover ? <View style={{ paddingTop: dense ? 8 : 12 }}><PictureBand source={cover} title={title} subtitle={subtitle} /></View> : <View style={[n.formHead, dense && { paddingVertical: 8 }]}>
      <Icon name="doc" size={22} color="#fff" />
      <View style={{ flex: 1 }}><Text style={n.formTitle}>{title}</Text>{subtitle ? <Text style={n.formSub}>{subtitle}</Text> : null}</View>
      {stamp ? <View style={n.formStamp} accessibilityLabel={stamp}><Icon name="check" size={14} color={d.greenText} /><Text style={n.formStampText}>{stamp}</Text></View> : null}
    </View>}
    <View style={[n.formBody, dense && { padding: 10, gap: 6 }]}>{children}</View>
  </View>;
}

const n = StyleSheet.create({
  phone: { gap: 14, alignItems: 'center' },
  display: { alignSelf: 'stretch', borderRadius: 20, borderWidth: 2, borderColor: d.border, backgroundColor: '#fff', paddingHorizontal: 18, paddingVertical: 10, gap: 2 },
  displaySnug: { paddingVertical: 4, gap: 0 },
  displayLabel: { color: d.lavenderText, fontSize: 14, ...font.bold },
  displayText: { fontSize: 32, lineHeight: 40, letterSpacing: 2, ...font.extrabold },
  keys: { width: 264, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  key: { width: 80, height: 52, borderRadius: 26, backgroundColor: '#fff', borderWidth: 1.5, borderColor: d.border, alignItems: 'center', justifyContent: 'center' },
  keyErase: { backgroundColor: d.purpleSoft, borderColor: d.purpleSoft },
  keySpace: { width: 80, height: 52 },
  keyText: { color: d.ink, fontSize: 26, ...font.extrabold },
  slots: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  slot: { width: 48, height: 58, borderRadius: 14, borderWidth: 2, borderStyle: 'dashed', backgroundColor: d.surface, alignItems: 'center', justifyContent: 'center' },
  slotText: { fontSize: 30, ...font.extrabold },
  letters: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  letter: { width: 54, height: 54, borderRadius: 16, backgroundColor: '#fff', borderWidth: 1.5, borderColor: d.borderStrong, alignItems: 'center', justifyContent: 'center', ...shadow },
  letterUsed: { backgroundColor: d.surface, borderColor: d.border, shadowOpacity: 0, elevation: 0 },
  letterText: { color: d.purple, fontSize: 26, ...font.extrabold },
  formStamp: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#fff', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  formStampText: { color: d.greenText, fontSize: 13, ...font.extrabold },
  form: { borderRadius: 22, backgroundColor: '#fff', overflow: 'hidden', borderWidth: 1, borderColor: d.border },
  formHead: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: d.purple, paddingHorizontal: 16, paddingVertical: 12 },
  formTitle: { color: '#fff', fontSize: 19, letterSpacing: .5, ...font.extrabold },
  formSub: { color: '#E6DAFB', fontSize: 14, ...font.bold },
  formBody: { padding: 16, gap: 14 },
});
