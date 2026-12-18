import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Animated, Modal, PixelRatio, Pressable, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Text, TextInput } from '../AppText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import GlowLine from './GlowLine';
import * as Haptics from 'expo-haptics';
import Reanimated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';

import { useReducedMotion } from '../../hooks/useReducedMotion';
import { resolveNames } from '../../config/characters';
import Icon, { type IconName } from './Icons';
import { d, radius, shadow, font } from './theme';
import { Reading } from './Reading';

/** Light tap feedback (25 Nov 2026): selections, ▶, speed, Kömək, ↑ send. Never throws. */
export const tapHaptic = () => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); };

const APressable = Reanimated.createAnimatedComponent(Pressable);
/** A pressable that springs to `to` (0.94 by default) while pressed — used by every ▶ button. */
export function Pop({ to = .94, style, children, onPressIn, onPressOut, ...rest }: Omit<ComponentProps<typeof Pressable>, 'style'> & { to?: number; style?: StyleProp<ViewStyle> }) {
  const k = useSharedValue(1);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: k.value }] }));
  return <APressable {...rest} style={[style, a]}
    onPressIn={e => { k.value = withSpring(to, { damping: 15, stiffness: 400 }); onPressIn?.(e); }}
    onPressOut={e => { k.value = withSpring(1, { damping: 12, stiffness: 300 }); onPressOut?.(e); }}>{children as ReactNode}</APressable>;
}

/** “…” standing alone in an English line is the name slot: it is shown as [ad] (earlier item 10). “Slowly…” keeps its dots. */
export const nameSlot = (text: string) => text.replace(/(^|[\s,(“"])…/g, '$1[ad]');

export function Header({ progress, onBack, onMenu, streak = 0, snug }: { title?: string; progress: number; onBack: () => void; onMenu?: () => void; streak?: number;
  /** Snug screen (SnugFit): the back button 44 pt (still a full touch target) and thinner padding — 16 pt lower. */ snug?: boolean }) {
  const reduced = useReducedMotion();
  const width = useRef(new Animated.Value(progress)).current;
  const bump = useRef(new Animated.Value(1)).current;
  const shine = useRef(new Animated.Value(0)).current;
  const last = useRef(progress);
  useEffect(() => {
    const grew = progress > last.current; last.current = progress;
    if (reduced) { width.setValue(progress); return; }
    Animated.spring(width, { toValue: progress, friction: 9, tension: 60, useNativeDriver: false }).start();
    if (!grew) return;
    // Filling feels alive (23 Nov 2026): a short bounce of the bar and a glint at its tip.
    Animated.sequence([
      Animated.timing(bump, { toValue: 1.35, duration: 140, useNativeDriver: false }),
      Animated.spring(bump, { toValue: 1, friction: 4, useNativeDriver: false }),
    ]).start();
    shine.setValue(0);
    Animated.sequence([
      Animated.delay(250),
      Animated.timing(shine, { toValue: 1, duration: 180, useNativeDriver: false }),
      Animated.timing(shine, { toValue: 0, duration: 420, useNativeDriver: false }),
    ]).start();
  }, [progress, reduced, width, bump, shine]);
  // 3+ correct answers in a row: the bar turns bright mascot orange.
  const hot = streak >= 3;
  return <View style={[s.header, snug && s.headerSnug]}>
    <Pressable accessibilityRole="button" accessibilityLabel="Geri" onPress={onBack} hitSlop={8} style={[s.round, snug && s.roundSnug]}><Icon name="back" size={20} color={d.ink} /></Pressable>
    <Animated.View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }} style={[s.track, { transform: [{ scaleY: bump }] }]}>
      <Animated.View style={[s.fill, { width: width.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]}>
        <LinearGradient colors={hot ? [d.actionHot, d.actionLight] : [d.actionLight, d.action]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
        <Animated.View pointerEvents="none" style={[s.glint, { opacity: shine }]} />
      </Animated.View>
    </Animated.View>
    {onMenu ? <Pressable accessibilityRole="button" accessibilityLabel="Menyu" onPress={onMenu} hitSlop={10} style={s.dots}><Icon name="dots" size={22} color={d.inkSoft} /></Pressable> : <View style={s.dots} />}
  </View>;
}

/** The lesson's own label, given once by the lesson screen to every card: one text (“Dərs 1”, “Bölmə imtahanı” …) or its
 *  segments, most important first (“Dərs 3”, “1-ci hissə”) — KindChip drops the later segments when the row is narrow. */
export const LessonCaption = createContext<string | readonly string[]>('');
/** Compact mode of the lesson screen (30 Nov 2026): true only when the card does not fit. Shared parts read it and
 *  get tighter (padding, heights, small icons) — text sizes stay. One switch for every screen type. */
export const DenseFit = createContext(false);
/** Snug mode (17 Dec 2026, owner: 75 of 128 listening tasks scrolled at 360×640): the FIRST step when a screen does not
 *  fit — before any picture shrinks. Spacing and decoration get tighter (header, footer, gaps, the situation card's doc
 *  icon, the audio card's wave line); text sizes stay and every touch target stays at least 44 pt. Set by the lesson
 *  screen for the card AND its footer; DenseFit still comes later (card padding). */
export const SnugFit = createContext(false);
/** Size step of a conversation board (Söhbəti sırala / tamamla), 4 Dec 2026 (user: the bubbles looked tiny with empty
 *  screen around them): 0 full, 1 medium, 2 light, 3 tight. The lesson screen goes one step down at a time and stops at
 *  the first one that fits; only the board shrinks in steps 1–2, the rest of the screen keeps its full size. */
export const TalkFit = createContext(0);
/** Longer languages (German, Russian): a one-word label that is still too wide shrinks at most this far (the app's one floor,
 *  as on StonesReview and the board label: 0.8) before a line may break inside the word; otherwise labels wrap to 2 lines. */
const LONG_WORD_SCALE = 0.8;
const upAz = (v: string) => v.replace(/i/g, 'İ').toUpperCase();
/** KindChip's fixed parts beside its label (s.kind padding 12 + 12, icon 16, gap 6) and the room it keeps spare once it is
 *  short of space (GitHub's fonts render 1–5 pt wider than a local browser). */
const CHIP_SIDE = 12 + 16 + 6 + 12, CHIP_SPARE = 6;
/** Natural label widths, kept across cards (the same few labels come back on every card: no hidden first frame). */
const chipWidths = new Map<string, number>();
/** THE screen-type label, the same on every lesson screen (rule G7, 24 Nov 2026): icon + “DƏRS 1 · NÖV”.
 *  Adaptive (owner, 18 Dec 2026): “DƏRS 3 · 1-Cİ HİSSƏ · DANIŞIQ” when it fits, else “DƏRS 3 · DANIŞIQ” (the header
 *  above still names the part). Measured, not guessed: an in-flow, zero-height copy of the full chip asks for its width,
 *  so the chip's slot is the full width when there is room and the real room when there is not; hidden texts give each
 *  variant's own width. If even the short one does not fit: no letter spacing, then smaller (at most to 0.8), then two
 *  lines — never “…”. The screen reader always hears the full label. */
export function KindChip({ kind, icon, tight, inRow, short }: { kind: string; icon: IconName; /** A row too narrow for it: no letter spacing. */ tight?: boolean;
  /** In a row beside other parts (Kömək, 1/2): the chip gives way to them. */ inRow?: boolean;
  /** Always the short form (an invisible copy that measures the least room the chip needs). */ short?: boolean }) {
  const caption = useContext(LessonCaption);
  const parts = (typeof caption === 'string' ? [caption] : [...caption]).filter(Boolean);
  const full = [...parts, kind].map(upAz).join(' · '), brief = [...parts.slice(0, 1), kind].map(upAz).join(' · ');
  // The ways to show it, best first: [label, letter spacing].
  const steps: [string, number][] = [];
  const add = (t: string, sp: number) => { if (!steps.some(([a, b]) => a === t && b === sp)) steps.push([t, sp]); };
  if (!short) add(full, tight ? 0 : .6);
  if (!tight) add(brief, .6);
  add(brief, 0);
  const keyOf = (t: string, sp: number) => `${PixelRatio.getFontScale()}|${sp}|${t}`;
  const [slot, setSlot] = useState(0);
  const [, setMeasured] = useState(0);
  const widths = steps.map(([t, sp]) => chipWidths.get(keyOf(t, sp)));
  const ready = slot > 0 && widths.every(w => w !== undefined);
  let pick = steps.length - 1, scale = 1, lines = 1;
  if (ready) {
    const room = slot - CHIP_SIDE;
    // Not short of space (the slot is the full chip's own width): the first way, as it always was.
    if (room >= widths[0]! - .5) pick = 0;
    else {
      const i = widths.findIndex(w => w! <= room - CHIP_SPARE);
      if (i >= 0) pick = i;
      else { scale = Math.max(LONG_WORD_SCALE, (room - CHIP_SPARE) / widths[pick]!); if (widths[pick]! * scale > room - CHIP_SPARE) lines = 2; }
    }
  }
  const [text, spacing] = steps[pick];
  return <View style={[s.kindSlot, inRow && s.kindInRow]} onLayout={e => { const w = e.nativeEvent.layout.width; setSlot(v => (Math.abs(v - w) < .5 ? v : w)); }}>
    {/* The full chip's width, asked for but not drawn: the slot is never narrower than this unless the row is. */}
    <View pointerEvents="none" aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={s.kindGhost}>
      <Text style={[s.kindText, { letterSpacing: steps[0][1] }]}>{steps[0][0]}</Text></View>
    {/* Each way's natural width, in a wide box that is clipped to nothing. */}
    <View pointerEvents="none" aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={s.kindMeasureBox}>
      <View style={s.kindMeasure}>{steps.filter(([t, sp]) => !chipWidths.has(keyOf(t, sp))).map(([t, sp]) =>
        <Text key={keyOf(t, sp)} style={[s.kindText, { letterSpacing: sp, alignSelf: 'flex-start' }]}
          onLayout={e => { chipWidths.set(keyOf(t, sp), e.nativeEvent.layout.width); setMeasured(n => n + 1); }}>{t}</Text>)}</View></View>
    <View style={[s.kind, !ready && { opacity: 0 }]} accessible accessibilityRole="text" accessibilityLabel={parts.length ? `${parts.join(' · ')}, ${kind}` : kind}>
      <Icon name={icon} size={16} color={d.purple} />
      <Text style={[s.kindText, { letterSpacing: spacing }, scale < 1 && { fontSize: 14 * scale }]} numberOfLines={lines}>{text}</Text>
    </View>
  </View>;
}
export function Chip({ label }: { label: string }) {
  return <View style={s.chip}><Text style={s.chipText}>{label}</Text></View>;
}

export function Capsule({ label, icon, onPress, tone = 'soft', disabled, small, accessibilityLabel, align = 'center', iconOnly }: { label: string; icon?: IconName; onPress: () => void; tone?: 'soft' | 'ghost' | 'outline' | 'orange' | 'neutral'; disabled?: boolean; small?: boolean; accessibilityLabel?: string; align?: 'center' | 'flex-start' | 'flex-end' | 'stretch'; /** Only the icon, in a round button of the capsule's height (the label stays its accessibility name). */ iconOnly?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? label} accessibilityState={{ disabled }} disabled={disabled} onPress={() => { tapHaptic(); onPress(); }} hitSlop={6}
    style={({ pressed }) => [s.capsule, { alignSelf: align }, align === 'stretch' && { justifyContent: 'flex-start' }, tone === 'outline' && s.capsuleOutline, tone === 'ghost' && s.capsuleGhost, tone === 'orange' && s.capsuleOrange, tone === 'neutral' && s.capsuleNeutral, small && s.capsuleSmall, iconOnly && icon && (small ? s.capsuleRoundSmall : s.capsuleRound), pressed && { opacity: .75 }, disabled && { opacity: .5 }]}>
    {icon ? <View style={tone === 'soft' ? s.capsuleIcon : undefined}><Icon name={icon} size={small ? 17 : 19} color={tone === 'ghost' ? d.inkSoft : d.purple} /></View> : null}
    {iconOnly && icon ? null : <Text style={[s.capsuleText, small && { fontSize: 14 }, tone === 'ghost' && { color: d.inkSoft }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={LONG_WORD_SCALE}>{label}</Text>}
  </Pressable>;
}

/** V2 speaking screens (S1/S2/S3, v3/S1_plan “Yaz · Mikrofon · Kömək”): a round button beside the microphone — the
 *  capsule's purple-soft circle with its icon, the word under it. 48 pt circle; the whole button is ≥ 44 pt both ways. */
export function SideButton({ label, icon, onPress, disabled }: { label: string; icon: IconName; onPress: () => void; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={() => { tapHaptic(); onPress(); }} hitSlop={6}
    style={({ pressed }) => [s.side, pressed && { opacity: .75 }, disabled && { opacity: .35 }]}>
    <View style={s.sideCircle}><Icon name={icon} size={22} color={d.purple} /></View>
    <Text style={s.sideText} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={LONG_WORD_SCALE}>{label}</Text>
  </Pressable>;
}

export type ButtonTone = 'purple' | 'green' | 'red';
export function MainButton({ label, onPress, disabled, tone = 'purple', arrow }: { label: string; onPress: () => void; disabled?: boolean; tone?: ButtonTone; arrow?: boolean }) {
  const bg = disabled ? d.purpleDisabled : tone === 'green' ? d.green : tone === 'red' ? d.red : d.action;
  const snug = useContext(SnugFit);
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
    style={({ pressed }) => [s.main, snug && s.mainSnug, { backgroundColor: bg }, !disabled && { ...shadow, shadowColor: bg, shadowOpacity: .28, shadowRadius: 14, shadowOffset: { width: 0, height: 6 } }, pressed && { opacity: .88, transform: [{ scale: .98 }] }]}>
    {/* Gradients (25 Nov 2026): warm orange forward; after a check green (#16A34A→#15803D, darker than #22C55E so white text reads) / red. */}
    {!disabled ? <LinearGradient colors={tone === 'green' ? ['#16A34A', '#15803D'] : tone === 'red' ? ['#EF4444', '#DC2626'] : [d.actionLight, d.action]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[StyleSheet.absoluteFill, { borderRadius: radius.pill }]} /> : null}
    <Text style={[s.mainText, disabled && { color: d.purpleDisabledText }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={LONG_WORD_SCALE}>{label}</Text>
    {arrow && !disabled ? <Icon name="arrow" size={24} color="#fff" /> : null}
  </Pressable>;
}

export function Sheet({ visible, onClose, children, title, icon, right, tall, dismissible = true, onDismiss, top }: { visible: boolean; onClose: () => void; children: ReactNode; title?: string; icon?: IconName; right?: ReactNode; tall?: boolean; dismissible?: boolean; onDismiss?: () => void;
  /** Replaces the title row's left side (e.g. the “YENİ SÖZ” mark); ✕ stays on the right. */ top?: ReactNode }) {
  const insets = useSafeAreaInsets();
  // White panel (3 Dec 2026, user's design, every sheet): white, 28 corners, light-gray handle and ✕,
  // light backdrop that fades in while the panel springs up; on close it slides down before the Modal hides.
  const [shown, setShown] = useState(visible);
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (visible) { setShown(true); anim.setValue(0); Animated.spring(anim, { toValue: 1, damping: 22, stiffness: 220, mass: 1, useNativeDriver: true }).start(); }
    else if (shown) Animated.timing(anim, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => setShown(false));
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps
  const slide = { transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [600, 0] }) }] };
  return <Modal visible={shown} transparent animationType="none" onRequestClose={onClose} onDismiss={onDismiss} statusBarTranslucent>
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: anim.interpolate({ inputRange: [0, 1], outputRange: [0, 1], extrapolate: 'clamp' }) }]}>
      {dismissible ? <Pressable accessibilityLabel="Bağla" style={s.backdrop} onPress={onClose} /> : <View style={s.backdrop} />}
    </Animated.View>
    <Animated.View style={[s.sheet, { paddingBottom: Math.max(18, insets.bottom + 8) }, tall && { maxHeight: '86%' }, slide]}>
      <View style={s.handle} />
      <View style={s.sheetTop}>
        <View style={s.sheetTitleRow}>
          {top}
          {icon ? <View style={s.sheetIcon}><Icon name={icon} size={24} color={d.purple} /></View> : null}
          {title ? <Text accessibilityRole="header" style={s.sheetTitle}>{title}</Text> : null}
        </View>
        <View style={s.sheetActions}>{right}<Pressable accessibilityRole="button" accessibilityLabel="Bağla" onPress={onClose} hitSlop={8} style={s.closeBtn}><Icon name="close" size={16} color="#64748B" /></Pressable></View>
      </View>
      <ScrollView bounces={false} contentContainerStyle={{ gap: 10 }}>{children}</ScrollView>
    </Animated.View>
  </Modal>;
}

/** The word-meaning panel's body (3 Dec 2026, user's design): word + reading with our own speed · ▶, a light card with
 *  “MƏNASI” (and “BU CÜMLƏDƏ” when written), and for a new word the “Lüğətimə əlavə olundu” strip. */
export function GlossBody({ word, reading, meaning, role, context, isNew, rate, onRate, onPlay, note }: { word: string; reading?: string; meaning?: string; role?: string; context?: string; isNew?: boolean; rate: number; onRate: () => void; onPlay: () => void; note?: string }) {
  return <View style={{ gap: 14 }}>
    <View style={s.glossHead}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text accessibilityRole="header" style={s.glossWord}>{word}</Text>
        {reading ? <Reading text={reading} left style={s.glossReading} /> : null}
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={`Sürət ${rate}x. Dəyişmək üçün toxun`} onPress={() => { tapHaptic(); onRate(); }} hitSlop={6} style={({ pressed }) => [s.slowPill, s.slowPillSmall, pressed && { opacity: .8 }]}>
        <Text style={s.slowPillText}>{rate}x</Text>
      </Pressable>
      <Pop accessibilityRole="button" accessibilityLabel={`Dinlə: ${word}`} onPress={() => { tapHaptic(); onPlay(); }} style={[s.play, s.playSmall, { paddingLeft: 3 }]}>
        <Icon name="play" size={24} color="#fff" />
      </Pop>
    </View>
    {meaning || context ? <View style={s.glossCard}>
      {meaning ? <View style={{ gap: 4 }}><Text style={s.glossLabel}>MƏNASI</Text><Text style={s.glossMeaning}>{meaning}</Text>{role ? <Text style={s.glossRole}>{role}</Text> : null}</View> : null}
      {meaning && context ? <View style={s.glossLine} /> : null}
      {context ? <View style={{ gap: 4 }}><Text style={s.glossLabel}>BU CÜMLƏDƏ</Text><Text style={s.glossRole}>{context}</Text></View> : null}
    </View> : null}
    {isNew ? <View style={s.glossSaved}><Icon name="tag" size={18} color={d.purple} /><Text style={s.glossSavedText}>Lüğətimə əlavə olundu</Text></View> : null}
    {note ? <Text style={ds.small}>{note}</Text> : null}
  </View>;
}

/** “YENİ SÖZ” mark for the panel's top row. */
export function NewWordMark() {
  return <View style={s.newMark}><Icon name="sparkle" size={14} color={d.purple} /><Text style={s.newMarkText}>YENİ SÖZ</Text></View>;
}

export function SheetOption({ label, icon, note, onPress, highlight }: { label: string; icon: IconName; note?: string; onPress: () => void; highlight?: boolean }) {
  return <View>
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [s.option, highlight && s.optionOrange, pressed && { opacity: .8 }]}>
      <Icon name={icon} size={24} color={d.ink} /><Text style={s.optionText}>{label}</Text>
    </Pressable>
    {note ? <Text style={s.optionNote}>{note}</Text> : null}
  </View>;
}

/** The app's one speed pill (1x → 0.75x → 0.5x → 1.25x; each tap starts the sound again): AudioPanel, CallPanel and the
 *  V2 L1 table (corner of the scene) use this same element. */
export function SpeedPill({ rate, onRate }: { rate: number; onRate: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={`Sürət ${rate}x. Dəyişmək üçün toxun`} onPress={() => { tapHaptic(); onRate(); }} hitSlop={6} style={({ pressed }) => [s.slowPill, s.slowPillSmall, pressed && { opacity: .8 }]}>
    <Text style={s.slowPillText}>{rate}x</Text>
  </Pressable>;
}

/** Shared audio controls (speed pill + purple ▶/⏸, with optional inline GlowLine) used by AudioPanel and CallPanel. */
export function AudioBar({ playing, onPlay, rate, onRate, waveHeight, snug }: {
  playing: boolean; onPlay: () => void; rate: number; onRate: () => void; waveHeight?: number; /** ▶ 46 pt (SnugFit). */ snug?: boolean;
}) {
  return <>
    {waveHeight ? <View style={{ flex: 1, minWidth: 0 }}><GlowLine active={playing} rate={rate} height={waveHeight} /></View> : null}
    <SpeedPill rate={rate} onRate={onRate} />
    <Pop accessibilityRole="button" accessibilityLabel={playing ? 'Dinləmə gedir' : 'Səsi dinlə'} onPress={() => { tapHaptic(); onPlay(); }} style={[s.play, s.playSmall, snug && s.playSnug, !playing && { paddingLeft: 3 }]}>
      <Icon name={playing ? 'pause' : 'play'} size={24} color="#fff" />
    </Pop>
  </>;
}

/** THE audio card, shared by every listening / speaking screen (one row since 28 Nov 2026): avatar badge, bold title +
 *  muted subtitle with the length, the speed pill (1x → 0.75x → 0.5x → 1.25x) and purple ▶/⏸; the Glow Line below. */
export function AudioPanel({ playing, onPlay, avatar, name, title, sub, seconds, rate = 1, onRate }: { playing: boolean; onPlay: () => void; avatar?: ReactNode; name?: string;
  /** Replaces the name line, e.g. the spoken sentence with tappable words. */ title?: ReactNode; sub?: string; seconds?: number; rate?: number; onRate: () => void }) {
  const total = Math.max(1, Math.round((seconds ?? 2) / rate));
  const mm = `0:${String(total).padStart(2, '0')}`;
  const subtitle = sub ?? 'Səsli mesaj';
  // One compact card (28 Nov 2026, user: the picture had no room): avatar, who / what, ▶ and speed in one row,
  // the Glow Line under them. About 50 pt lower than the old two-row card.
  const dense = useContext(DenseFit); const snug = useContext(SnugFit);
  const [nameH, setNameH] = useState(0);
  const lenUp = nameH > 0 && nameH <= s.audioName.lineHeight + .5; // “name · 0:07” stays on one line at the column's width
  const len = <Text accessibilityLabel={`Uzunluq ${total} saniyə`}>{mm}</Text>;
  // A spoken sentence (title) goes under the row, full width (30 Nov 2026, user: squeezed between avatar and ▶ it
  // broke into six lines and the screen had to scroll). The row keeps avatar · who + length · speed · ▶.
  return <View style={[s.audio, dense && { paddingTop: 10, gap: 4 }, snug && s.audioSnug, shadow]}>
    <View style={s.audioTop}>
      {avatar ? <View style={s.avatar}>{avatar}</View> : null}
      <View style={{ flex: 1, gap: 1 }}>
        {/* No “…” (owner, 17 Dec 2026: no cut text; 360 pt: “Danışan · 0:03”, “Video zəng · 0:07” were cut beside ▶ and speed).
            With a name: when “name · 0:07” fits on one line (an invisible copy at the column's width) the length stands there in the muted
            sub style and the kind gets the second line; otherwise the length joins the kind. Without a name, who + length share
            a line. A line may wrap (no line cap: German/Russian kinds later), never “…”; “· 0:07” stays together. */}
        {!title && name ? <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={s.measure}>
          <Text style={s.audioName} onLayout={e => { const h = e.nativeEvent.layout.height; setNameH(v => (Math.abs(v - h) < .5 ? v : h)); }}>{resolveNames(name)} <Text style={s.audioSub}>·{'\u00A0'}{mm}</Text></Text>
        </View> : null}
        {!title && name ? <Text style={s.audioName}>{resolveNames(name)}{lenUp ? <Text style={s.audioSub}> ·{'\u00A0'}{len}</Text> : null}</Text> : null}
        {!title && name ? <Text style={s.audioSub}>{resolveNames(subtitle)}{lenUp ? null : <> ·{'\u00A0'}{len}</>}</Text>
          : <Text style={s.audioName}>{resolveNames(subtitle)} ·{'\u00A0'}{len}</Text>}
      </View>
      <AudioBar playing={playing} onPlay={onPlay} rate={rate} onRate={onRate} snug={snug} />
    </View>
    {title ? <View>{title}</View> : null}
    <GlowLine active={playing} rate={rate} height={snug ? 10 : dense ? 16 : 22} />
  </View>;
}

/** “Zəng” card (9 Dec 2026 approved mockup): large caller avatar, name, call-kind badge + duration, revealed sentence
 *  only after checking (`transcript`), and the shared BilTalk audio bar (GlowLine, 1x speed pill, purple ▶/⏸). */
export function CallPanel({ playing, heard, onPlay, avatar, name, kindLabel, seconds, rate = 1, onRate, transcript }: {
  playing: boolean; heard?: boolean; onPlay: () => void; avatar: ReactNode; name: string; kindLabel: string;
  seconds?: number; rate?: number; onRate: () => void; transcript?: ReactNode;
}) {
  const total = Math.max(1, Math.round((seconds ?? 2) / rate));
  const mm = `0:${String(total).padStart(2, '0')}`;
  const dense = useContext(DenseFit);
  return <View style={[s.audio, dense && { paddingTop: 8, paddingBottom: 6, gap: 4 }, shadow]}>
    <View style={[s.callHero, dense && { gap: 8 }]}>
      <View style={[s.callAvatarWrap, !heard && s.callHalo]}>{avatar}</View>
      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
        <Text style={[s.callName, dense && { fontSize: 16.5, lineHeight: 20 }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>{resolveNames(name)}</Text>
        <View style={s.callMetaRow}>
          <View style={s.callBadge}>
            <Icon name="phone" size={11} color={d.purple} />
            <Text style={s.callBadgeText}>{kindLabel}</Text>
          </View>
          <Text style={s.callTime} accessibilityLabel={`Uzunluq ${total} saniyə`}>{mm}</Text>
        </View>
        {!dense && transcript ? <View style={s.callTranscript}>{transcript}</View> : null}
      </View>
      {dense ? <AudioBar playing={playing} onPlay={onPlay} rate={rate} onRate={onRate} /> : null}
    </View>
    {dense && transcript ? <View style={s.callTranscript}>{transcript}</View> : null}
    {dense ? <GlowLine active={playing} rate={rate} height={14} /> : (
      <View style={s.callAudioBar}>
        <AudioBar playing={playing} onPlay={onPlay} rate={rate} onRate={onRate} waveHeight={20} />
      </View>
    )}
  </View>;
}

/** The task's situation (28 Nov 2026, user: the plain grey line did not draw the eye): a white card with a purple frame
 *  and icon on every task screen; the last line — what to do — is bold. */
export function SituationCard({ lines, dense: denseProp, who }: { lines: string[]; dense?: boolean;
  /** The writer's round face in place of the icon (9 Dec 2026, “Səhnəyə qoy”: the note's writer), same 34 px. */ who?: ReactNode }) {
  const dense = useContext(DenseFit) || denseProp; const snug = useContext(SnugFit);
  const shown = lines.map(l => l.trim()).filter(Boolean);
  if (!shown.length) return null;
  // Compact (30 Nov 2026): only when the screen does not fit — less padding, same text size.
  // Snug: the doc icon (decoration) goes, so the text gets the full width and often one line less; a writer's face stays.
  return <View style={[s.situation, dense && { paddingVertical: 8 }, snug && { paddingVertical: dense ? 6 : 8 }]} accessibilityRole="text">
    {who ?? (snug ? null : <View style={s.situationIcon}><Icon name="doc" size={18} color={d.purple} /></View>)}
    <View style={{ flex: 1, gap: 2 }}>
      {shown.map((l, i) => <Text key={i} style={i === shown.length - 1 ? s.situationAsk : s.situationText}>{resolveNames(l)}</Text>)}
    </View>
  </View>;
}

export function ChoiceOption({ label, selected, state, onPress, disabled, compact, renderLabel }: { label: string; selected: boolean; state?: 'correct' | 'wrong'; onPress: () => void; disabled?: boolean;
  /** Tighter 44 px row for dense multi-element screens like Canlı söhbət on 360×640. */ compact?: boolean;
  /** Draws the label itself in the option's text style (8 Dec 2026: an option with a highlighted new word, TapText). */ renderLabel?: (style: any) => ReactNode }) {
  const border = state === 'wrong' ? d.red : state === 'correct' ? d.green : selected ? d.purple : d.borderStrong;
  // Selecting springs the card 0.98 → 1 and fades the purple border/tint in (25 Nov 2026).
  const k = useSharedValue(1), tint = useSharedValue(selected ? 1 : 0);
  useEffect(() => {
    tint.value = withTiming(selected ? 1 : 0, { duration: 180 });
    if (selected) k.value = withSequence(withTiming(.98, { duration: 70 }), withSpring(1, { damping: 10, stiffness: 260 }));
  }, [selected, k, tint]);
  const a = useAnimatedStyle(() => ({ transform: [{ scale: k.value }] }));
  const glow = useAnimatedStyle(() => ({ opacity: tint.value }));
  const dense = useContext(DenseFit); const snug = useContext(SnugFit);
  const textStyle = compact ? [s.choiceText, s.choiceTextCompact] : s.choiceText;
  return <APressable accessibilityRole="radio" accessibilityState={{ selected, disabled }} accessibilityLabel={label} disabled={disabled} onPress={() => { tapHaptic(); onPress(); }}
    style={[s.choice, dense && { minHeight: 50, paddingVertical: 6 }, snug && (dense ? s.choiceSnugDense : s.choiceSnug), compact && s.choiceCompact, { borderColor: border }, state && { borderWidth: 2 }, selected && !state && { borderWidth: 2 }, a]}>
    {!state ? <Reanimated.View pointerEvents="none" style={[s.choiceTint, glow]} /> : null}
    <View style={[s.radio, compact && s.radioCompact, selected && { borderColor: border }]}>{selected ? <View style={[s.radioDot, compact && s.radioDotCompact, { backgroundColor: border }]} /> : null}</View>
    {renderLabel ? renderLabel(textStyle) : <Text style={textStyle}>{nameSlot(label)}</Text>}
  </APressable>;
}

export function Field({ value, onChange, placeholder, state, editable = true, label, onSubmit, onSend, sendDisabled }: { value: string; onChange: (v: string) => void; placeholder: string; state?: 'correct' | 'wrong'; editable?: boolean; label?: string; onSubmit?: () => void;
  /** Chat screens: a round purple ↑ inside the right edge sends the message. */ onSend?: () => void; sendDisabled?: boolean }) {
  const [focused, setFocused] = useState(false);
  const dense = useContext(DenseFit);
  const input = <TextInput accessibilityLabel={label ?? placeholder} value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor="#9A9FB2" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    editable={editable} autoCapitalize="none" autoCorrect={false} spellCheck={false} maxLength={200} returnKeyType={onSend ? 'send' : 'done'} onSubmitEditing={onSend ?? onSubmit} submitBehavior={onSend ? 'submit' : 'blurAndSubmit'}
    style={[s.field, dense && { minHeight: 44 }, onSend && { paddingRight: 64 }, focused && s.fieldFocus, state === 'wrong' && { borderColor: d.red }, state === 'correct' && { borderColor: d.green }]} />;
  if (!onSend) return input;
  const off = sendDisabled || !editable || !value.trim();
  return <View>{input}
    <Pop accessibilityRole="button" accessibilityLabel="Göndər" accessibilityState={{ disabled: off }} disabled={off} onPress={() => { tapHaptic(); onSend(); }} hitSlop={6}
      style={[s.send, off && { backgroundColor: d.purpleDisabled }]}><Icon name="up" size={22} color={off ? d.purpleDisabledText : '#fff'} stroke={2.4} /></Pop>
  </View>;
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[s.card, shadow, style]}>{children}</View>;
}

/** Task title (25 Nov 2026): the first word in ink, the action words after it in royal purple — no underline. */
export function accentTitle(title: string): ReactNode {
  const i = title.indexOf(' ');
  if (i < 0) return title;
  return <>{title.slice(0, i + 1)}<Text style={{ color: d.purple }}>{title.slice(i + 1)}</Text></>;
}

export const ds = StyleSheet.create({
  title: { color: d.title, fontSize: 32, lineHeight: 38, ...font.extrabold, letterSpacing: -.5 },
  titleLarge: { color: d.ink, fontSize: 30, lineHeight: 36, ...font.extrabold, letterSpacing: -.5 },
  // Situation + task lines must read clearly (user, repeated): strong purple and dark ink, extra bold, larger.
  instruction: { color: d.ink, fontSize: 19, lineHeight: 26, ...font.extrabold },
  subtitle: { color: d.purple, fontSize: 18, lineHeight: 25, ...font.extrabold },
  body: { color: d.ink, fontSize: 16, ...font.regular, lineHeight: 23 },
  small: { color: d.ink, fontSize: 14, ...font.semibold, lineHeight: 20 },
  label: { color: d.lavenderText, fontSize: 14, lineHeight: 19, ...font.bold },
  strong: { color: d.ink, fontSize: 17, lineHeight: 24, ...font.bold },
});

const s = StyleSheet.create({
  kind: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: d.purpleSoft, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
  kindSlot: { alignSelf: 'flex-start', maxWidth: '100%', flexShrink: 1, minWidth: 0 },
  kindInRow: { alignSelf: 'auto' },
  kindGhost: { height: 0, overflow: 'hidden', opacity: 0, paddingLeft: 12 + 16 + 6, paddingRight: 12 },
  kindMeasureBox: { position: 'absolute', left: 0, top: 0, width: 0, height: 0, overflow: 'hidden', opacity: 0 },
  kindMeasure: { width: 2000, alignItems: 'flex-start' },
  kindText: { flexShrink: 1, color: d.purple, fontSize: 14, letterSpacing: .6, ...font.extrabold },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingTop: 6, paddingBottom: 10 },
  headerSnug: { paddingTop: 2, paddingBottom: 4 },
  roundSnug: { width: 44, height: 44, borderRadius: 22 },
  round: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#FFFFFF', borderWidth: 0, alignItems: 'center', justifyContent: 'center', ...shadow },
  track: { flex: 1, height: 10, borderRadius: 5, backgroundColor: d.track, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5, backgroundColor: d.action, overflow: 'hidden' },
  glint: { position: 'absolute', right: 0, top: 0, bottom: 0, width: 22, borderRadius: 5, backgroundColor: 'rgba(255,255,255,.75)' },
  dots: { width: 28, alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  chip: { alignSelf: 'flex-start', maxWidth: '100%', backgroundColor: d.purpleSoft, borderRadius: radius.pill, paddingHorizontal: 16, paddingVertical: 6 },
  chipText: { flexShrink: 1, color: d.purple, fontSize: 15, ...font.bold },
  capsule: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, alignSelf: 'center', flexShrink: 1, maxWidth: '100%', minHeight: 44, paddingVertical: 4, paddingHorizontal: 18, borderRadius: radius.pill, borderWidth: 1, borderColor: d.border, backgroundColor: d.purpleSoft, ...shadow },
  capsuleGhost: { backgroundColor: 'transparent', borderWidth: 0, shadowOpacity: 0, elevation: 0 },
  capsuleNeutral: { backgroundColor: '#F8F7FC', borderColor: '#E6E3F0', shadowOpacity: 0, elevation: 0 },
  capsuleOutline: { backgroundColor: 'transparent', borderColor: d.purple, shadowOpacity: 0, elevation: 0 },
  capsuleOrange: { backgroundColor: d.orangeSoft, borderColor: d.orange },
  capsuleSmall: { minHeight: 38, paddingHorizontal: 14, paddingVertical: 2 },
  capsuleRound: { width: 44, flexShrink: 0, paddingHorizontal: 0, justifyContent: 'center' },
  capsuleRoundSmall: { width: 38, flexShrink: 0, paddingHorizontal: 0, justifyContent: 'center' },
  capsuleIcon: { flexShrink: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  capsuleText: { flexShrink: 1, color: d.purple, fontSize: 16, textAlign: 'center', ...font.semibold },
  side: { alignItems: 'center', gap: 4, minWidth: 56, maxWidth: 84 },
  sideCircle: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: d.border, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center', ...shadow },
  sideText: { alignSelf: 'stretch', color: d.purple, fontSize: 14, lineHeight: 18, ...font.semibold, textAlign: 'center' },
  main: { minHeight: 60, paddingVertical: 6, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10, paddingHorizontal: 20 },
  mainSnug: { minHeight: 52 },
  mainText: { flexShrink: 1, color: '#fff', fontSize: 20, textAlign: 'center', ...font.bold },
  backdrop: { flex: 1, backgroundColor: 'rgba(15,23,42,.25)' },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 20, paddingTop: 10, gap: 10, maxHeight: '75%', ...shadow },
  handle: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: '#E2E8F0' },
  sheetTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  sheetTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, paddingTop: 6 },
  sheetIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  sheetTitle: { color: d.ink, fontSize: 26, lineHeight: 32, ...font.extrabold, flexShrink: 1 },
  sheetActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  glossHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  glossWord: { color: d.ink, fontSize: 30, lineHeight: 36, ...font.extrabold },
  glossReading: { color: '#64748B', fontSize: 16, lineHeight: 20, ...font.semibold },
  glossCard: { backgroundColor: '#F6F7FB', borderRadius: 18, borderWidth: 1, borderColor: '#EEF0F4', padding: 16, gap: 12 },
  glossLabel: { color: '#94A3B8', fontSize: 12, letterSpacing: .8, ...font.extrabold },
  glossMeaning: { color: d.ink, fontSize: 22, lineHeight: 28, ...font.extrabold },
  glossRole: { color: '#475569', fontSize: 16, lineHeight: 22, ...font.semibold },
  glossLine: { height: 1, backgroundColor: '#EEF0F4' },
  glossSaved: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#F5F3FF', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 },
  glossSavedText: { color: d.purple, fontSize: 15, ...font.bold },
  newMark: { flexDirection: 'row', alignItems: 'center', gap: 5, alignSelf: 'center', backgroundColor: '#F5F3FF', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  newMarkText: { color: d.purple, fontSize: 12, letterSpacing: .8, ...font.extrabold },
  option: { flexDirection: 'row', alignItems: 'center', gap: 18, minHeight: 56, paddingHorizontal: 20, borderRadius: radius.field, borderWidth: 1.5, borderColor: d.borderStrong, backgroundColor: '#F2EAFE' },
  optionOrange: { backgroundColor: d.orangeSoft, borderColor: d.orange },
  optionText: { flex: 1, flexShrink: 1, color: d.ink, fontSize: 19, ...font.bold },
  optionNote: { color: d.purple, fontSize: 13, ...font.regular, textAlign: 'center', marginTop: 4 },
  wave: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3 },
  situation: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: 18, borderWidth: 1.5, borderColor: '#DDD6FE', paddingVertical: 12, paddingHorizontal: 14 },
  situationIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#F3F0FB', alignItems: 'center', justifyContent: 'center' },
  situationText: { color: '#475569', fontSize: 17, lineHeight: 23, ...font.semibold },
  situationAsk: { color: d.ink, fontSize: 17, lineHeight: 23, ...font.extrabold },
  audio: { gap: 6, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8, borderRadius: 24, borderWidth: 1, borderColor: '#EEF0F5', backgroundColor: '#FFFFFF' },
  audioTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  audioBottom: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  audioName: { color: d.ink, fontSize: 18, lineHeight: 23, ...font.extrabold },
  measure: { position: 'absolute', left: 0, right: 0, top: 0, opacity: 0 },
  audioSub: { color: d.inkSoft, fontSize: 15, lineHeight: 20, ...font.regular },
  audioTime: { color: d.inkSoft, fontSize: 16, ...font.semibold, alignSelf: 'flex-start' },
  slowPill: { minHeight: 46, minWidth: 76, paddingHorizontal: 16, borderRadius: radius.pill, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  slowPillSmall: { minHeight: 40, minWidth: 58, paddingHorizontal: 10 },
  playSmall: { width: 52, height: 52, borderRadius: 26 },
  playSnug: { width: 46, height: 46, borderRadius: 23 },
  audioSnug: { paddingTop: 8, paddingBottom: 4, gap: 2 },
  slowPillText: { color: d.purple, fontSize: 18, ...font.extrabold },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F3F0FB', alignItems: 'center', justifyContent: 'center' },
  vline: { width: 1, alignSelf: 'stretch', backgroundColor: d.border },
  play: { width: 60, height: 60, borderRadius: 30, backgroundColor: d.purple, alignItems: 'center', justifyContent: 'center', ...shadow, shadowColor: d.purple, shadowOpacity: .25 },
  slowIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  choiceTint: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderRadius: radius.field - 1, backgroundColor: d.purpleTint },
  send: { position: 'absolute', right: 8, top: 8, bottom: 8, aspectRatio: 1, borderRadius: 999, backgroundColor: d.purple, alignItems: 'center', justifyContent: 'center' },
  choice: { flexDirection: 'row', alignItems: 'center', gap: 16, minHeight: 64, paddingHorizontal: 20, paddingVertical: 4, borderRadius: radius.field, borderWidth: 1, backgroundColor: d.surface, overflow: 'hidden' },
  choiceCompact: { minHeight: 44, paddingVertical: 4, paddingHorizontal: 14, gap: 12 },
  radio: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: d.borderStrong, alignItems: 'center', justifyContent: 'center' },
  radioCompact: { width: 22, height: 22, borderRadius: 11 },
  radioDot: { width: 14, height: 14, borderRadius: 7 },
  radioDotCompact: { width: 11, height: 11, borderRadius: 5.5 },
  choiceSnug: { minHeight: 56 },
  choiceSnugDense: { minHeight: 46, paddingVertical: 4 },
  choiceText: { color: d.ink, fontSize: 19, ...font.bold, flex: 1 },
  choiceTextCompact: { fontSize: 16.5, lineHeight: 21 },
  fieldFocus: { borderWidth: 2, borderColor: d.purple, shadowColor: d.violetLight, shadowOpacity: 0.22, shadowRadius: 10, shadowOffset: { width: 0, height: 0 }, elevation: 2 },
  field: { minHeight: 60, borderRadius: 18, borderWidth: 1, borderColor: d.border, backgroundColor: '#FFFFFF', paddingHorizontal: 20, fontSize: 20, color: d.ink, ...font.semibold },
  card: { borderRadius: radius.card, borderWidth: 1, borderColor: d.border, backgroundColor: d.surface, padding: 16 },
  callHero: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  callAvatarWrap: { borderRadius: 999, padding: 3 },
  callHalo: { borderWidth: 2, borderColor: 'rgba(142,99,232,0.45)' },
  callName: { color: d.title, fontSize: 19, lineHeight: 23, ...font.extrabold },
  callMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  callBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: d.purpleSoft, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  callBadgeText: { color: d.purple, fontSize: 11.5, ...font.extrabold },
  callTime: { color: d.inkSoft, fontSize: 13, ...font.bold },
  callTranscript: { alignSelf: 'flex-start', marginTop: 2, backgroundColor: d.purpleTint, borderWidth: 1, borderColor: '#DDD6FE', borderRadius: 10, paddingHorizontal: 9, paddingVertical: 3 },
  callAudioBar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 6, borderTopWidth: 1, borderTopColor: '#EEF0F5' },
});
