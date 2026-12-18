// “Sürətli təkrar” — stepping stones over OLD words (29 Nov 2026, user's Gemini design, adapted to our system).
// A path climbs from “Başlanğıc” to the lesson goal; each row has two stones: the English word for the meaning shown
// above, and a decoy. A right stone: the stone presses and fills green, a green ring spreads, sparks fly, the glowing
// orb jumps along an arc, the path is drawn to it and the next row slides to the middle. A wrong stone shakes and is
// struck through — no window, no Yoxla. After the last row the path reaches the goal, it glows, and the lesson goes on.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../AppText';
import * as Haptics from 'expo-haptics';
import Animated, {
  Easing, interpolateColor, useAnimatedProps, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import Icon from './Icons';
import { KindChip } from './parts';
import { d, font } from './theme';
import type { StonePair } from '../../utils/designLesson';

const APath = Animated.createAnimatedComponent(Path);
const ROW = 78, STONE_H = 60, GAP = 14, PAD = 16, END = 70;
/** Room under the “Başlanğıc” pill (2 Dec 2026, user's screenshot: the pill was cut at the bottom of the zone). */
const FOOT = 24;
const GREEN = '#22C55E';

type StoneState = 'idle' | 'future' | 'right' | 'wrong' | 'past';

export default function StonesReview({ pairs, goal, onSpeak, onDone }: {
  pairs: StonePair[]; goal: string; onSpeak: (en: string) => void; onDone: (missed: string[], hit: string[]) => void;
}) {
  const n = pairs.length;
  const [zone, setZone] = useState({ w: 0, h: 0 });
  const [step, setStep] = useState(0);                       // active row
  const [wrong, setWrong] = useState<Record<string, boolean>>({}); // `${row}:${side}`
  const [burst, setBurst] = useState<{ x: number; y: number; k: number; bad?: boolean } | null>(null);
  const [done, setDone] = useState(false);
  const missed = useRef(new Set<string>());

  const contentH = (n + 2) * ROW + END + FOOT;
  const stoneW = zone.w ? (zone.w - PAD * 2 - GAP) / 2 : 0;
  // Centre of row r (r = -1 start, n goal), measured from the top of the content.
  const cy = (r: number) => contentH - END / 2 - ROW * (r + 1) - 8 - FOOT;
  const cx = (row: number, right: boolean) => (row < 0 || row >= n) ? zone.w / 2 : right ? PAD + stoneW + GAP + stoneW / 2 : PAD + stoneW / 2;
  const chosen = (r: number) => cx(r, pairs[r].right);

  // Keep the active row a little below the middle of the zone.
  const shift = useSharedValue(0);
  // First row: the path's bottom sits on the zone's bottom, so the “Başlanğıc” pill is never cut (9 Dec 2026).
  const target = (r: number) => r <= 0 ? Math.min(0, zone.h - contentH) : Math.max(Math.min(0, zone.h * .64 - cy(r)), zone.h - contentH);
  useEffect(() => { if (zone.h) shift.value = withTiming(target(done ? n : step), { duration: 480, easing: Easing.out(Easing.cubic) }); }, [step, zone.h, done]); // eslint-disable-line react-hooks/exhaustive-deps
  const slide = useAnimatedStyle(() => ({ transform: [{ translateY: shift.value }] }));

  // Glowing orb: jumps along an arc from the last stone to the new one.
  const from = useSharedValue({ x: 0, y: 0 }); const to = useSharedValue({ x: 0, y: 0 }); const t = useSharedValue(1); const land = useSharedValue(1);
  useEffect(() => { if (zone.w) { const p = { x: zone.w / 2, y: cy(-1) }; from.value = p; to.value = p; } }, [zone.w]); // eslint-disable-line react-hooks/exhaustive-deps
  const orb = useAnimatedStyle(() => {
    const x = from.value.x + (to.value.x - from.value.x) * t.value;
    const arc = Math.sin(Math.PI * t.value);
    const y = from.value.y + (to.value.y - from.value.y) * t.value - arc * 20;
    return { transform: [{ translateX: x - 17 }, { translateY: y - 17 }, { scale: (1 + .25 * arc) * land.value }] };
  });
  const glow = useSharedValue(1);
  useEffect(() => { glow.value = withRepeat(withSequence(withTiming(1.35, { duration: 900 }), withTiming(1, { duration: 900 })), -1); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const glowStyle = useAnimatedStyle(() => ({ transform: [{ scale: glow.value }], opacity: 1.6 - glow.value }));
  const jump = (x: number, y: number) => {
    const cur = { x: from.value.x + (to.value.x - from.value.x) * t.value, y: from.value.y + (to.value.y - from.value.y) * t.value };
    from.value = cur; to.value = { x, y }; t.value = 0;
    // Arc hop (320 ms), then a soft landing on the stone.
    t.value = withTiming(1, { duration: 320, easing: Easing.inOut(Easing.quad) }, done => {
      if (done) land.value = withSequence(withTiming(.94, { duration: 70 }), withTiming(1, { duration: 120 }));
    });
  };

  // Path: done part solid (purple → green as it grows), the newest segment drawn in; the centre guide dashed.
  const seg = (a: number, b: number) => {
    const ax = a < 0 ? zone.w / 2 : chosen(a), ay = cy(a), bx = b >= n ? zone.w / 2 : chosen(b), by = cy(b);
    const my = (ay + by) / 2;
    return `M ${ax} ${ay} C ${ax} ${my}, ${bx} ${my}, ${bx} ${by}`;
  };
  const lastRow = done ? n - 1 : step - 1;        // last row answered right
  const oldPath = useMemo(() => { let p = ''; for (let r = -1; r <= lastRow - 2; r++) p += seg(r, r + 1) + ' '; return p; }, [lastRow, zone.w]); // eslint-disable-line react-hooks/exhaustive-deps
  const draw = useSharedValue(0);
  const drawProps = useAnimatedProps(() => ({ strokeDashoffset: 400 * (1 - draw.value) }));
  const goalDraw = useSharedValue(0);
  const goalDrawProps = useAnimatedProps(() => ({ strokeDashoffset: 400 * (1 - goalDraw.value) }));
  const goalPath = done ? seg(n - 1, n) : '';

  const goalGlow = useSharedValue(0);
  const goalStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + goalGlow.value * .08 }],
    backgroundColor: interpolateColor(goalGlow.value, [0, 1], ['#FFFFFF', '#ECFDF3']),
    borderColor: interpolateColor(goalGlow.value, [0, 1], ['#C4B5FD', GREEN]),
  }));

  const tap = (row: number, side: boolean) => {
    if (row !== step || done) return;
    const p = pairs[row];
    if (side === p.right) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      onSpeak(p.en);
      const x = cx(row, side), y = cy(row);
      setBurst({ x, y, k: Date.now() }); jump(x, y);
      draw.value = 0; draw.value = withTiming(1, { duration: 320 });
      if (row === n - 1) {
        setDone(true);
        setTimeout(() => { jump(zone.w / 2, cy(n)); goalDraw.value = withTiming(1, { duration: 520 }); }, 420);
        goalGlow.value = withDelay(820, withSequence(withTiming(1, { duration: 260 }), withTiming(.85, { duration: 240 })));
        setTimeout(() => onDone([...missed.current], pairs.map(q => q.key).filter(k => !missed.current.has(k))), 1400);
      } else setStep(row + 1);
    } else {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      missed.current.add(p.key);
      setBurst({ x: cx(row, side), y: cy(row), k: Date.now(), bad: true });
      setWrong(w => ({ ...w, [`${row}:${side}`]: true }));
    }
  };

  const active = pairs[Math.min(step, n - 1)];
  return <View style={{ flex: 1, gap: 12 }}>
    <KindChip kind="Sürətli təkrar" icon="check" />
    <View style={s.hint} accessibilityLiveRegion="polite">
      <View style={s.hintIcon}><Icon name="sparkle" size={20} color={d.purple} /></View>
      <View style={{ flex: 1 }}>
        <Text style={s.hintSmall}>Düzgün sözə toxun · {Math.min(step + 1, n)}/{n}</Text>
        <Text style={s.hintBig} numberOfLines={2}>{done ? 'Əla! Yol tamamdır.' : active.az}</Text>
      </View>
    </View>
    <View style={s.zone} onLayout={e => setZone({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {/* Absolute: the long path must not make the zone taller than the screen (29 Nov 2026: the active row was off-screen). */}
      {zone.w > 0 ? <Animated.View style={[{ position: 'absolute', left: 0, top: 0, height: contentH, width: zone.w }, slide]}>
        <Svg width={zone.w} height={contentH} style={StyleSheet.absoluteFill}>
          {/* soft waves in the gaps BETWEEN the rows still to come, never over a word (9 Dec 2026, user's screenshot) */}
          {pairs.map((_, r) => r > step && r < n - 1 && !done ? <Path key={`w${r}`} d={`M ${PAD + 6} ${cy(r) - ROW / 2} C ${zone.w * .3} ${cy(r) - ROW / 2 - 5}, ${zone.w * .6} ${cy(r) - ROW / 2 + 5}, ${zone.w - PAD - 6} ${cy(r) - ROW / 2}`}
            stroke={r % 2 ? '#DCD6F5' : '#D6E8F5'} strokeWidth={2} fill="none" strokeLinecap="round" opacity={.45} /> : null)}
          <Path d={`M ${zone.w / 2} ${cy(n)} L ${zone.w / 2} ${cy(-1)}`} stroke="#CFC6F3" strokeWidth={2} strokeDasharray="6 7" />
          {/* the path behind is lit: a wide soft glow under the line */}
          {oldPath ? <Path d={oldPath} stroke={GREEN} strokeWidth={14} strokeLinecap="round" fill="none" opacity={.16} /> : null}
          {lastRow >= 0 && !done ? <APath d={seg(lastRow - 1, lastRow)} stroke={GREEN} strokeWidth={14} strokeLinecap="round" fill="none" opacity={.16} strokeDasharray="400" animatedProps={drawProps} /> : null}
          {done ? <Path d={seg(n - 2, n - 1)} stroke={GREEN} strokeWidth={14} strokeLinecap="round" fill="none" opacity={.16} /> : null}
          {oldPath ? <Path d={oldPath} stroke={GREEN} strokeWidth={4} strokeLinecap="round" fill="none" opacity={.85} /> : null}
          {lastRow >= 0 && !done ? <APath d={seg(lastRow - 1, lastRow)} stroke={GREEN} strokeWidth={4} strokeLinecap="round" fill="none" strokeDasharray="400" animatedProps={drawProps} /> : null}
          {done ? <Path d={seg(n - 2, n - 1)} stroke={GREEN} strokeWidth={4} strokeLinecap="round" fill="none" opacity={.85} /> : null}
          {goalPath ? <APath d={goalPath} stroke={GREEN} strokeWidth={4} strokeLinecap="round" fill="none" strokeDasharray="400" animatedProps={goalDrawProps} /> : null}
        </Svg>
        {/* Goal portal */}
        <Animated.View style={[s.goal, { top: cy(n) - 22, left: zone.w / 2 - 110 }, goalStyle]}>
          <Text style={s.goalStar}>★</Text><Text style={s.goalText} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>{goal}</Text>
        </Animated.View>
        {/* Start */}
        <View style={[s.start, { top: cy(-1) + 2, left: zone.w / 2 - 74 }]}><Text style={s.startText}>Başlanğıc</Text></View>
        {pairs.map((p, r) => [false, true].map(side => {
          const word = side === p.right ? p.en : p.decoy;
          const state: StoneState = r > step && !done ? 'future' : (r < step || done) ? (side === p.right ? 'right' : 'past')
            : wrong[`${r}:${side}`] ? 'wrong' : 'idle';
          return <Stone key={`${r}:${side}`} word={word} state={state} disabled={r !== step || done || Boolean(wrong[`${r}:${side}`])}
            style={{ top: cy(r) - STONE_H / 2, left: side ? PAD + stoneW + GAP : PAD, width: stoneW }} onPress={() => tap(r, side)} />;
        }))}
        {burst ? <Burst key={burst.k} x={burst.x} y={burst.y} bad={burst.bad} /> : null}
        <Animated.View pointerEvents="none" style={[s.orbWrap, orb]}>
          <Animated.View style={[s.orbGlow, glowStyle]} />
          <Svg width={34} height={34}>
            <Defs><LinearGradient id="orbG" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#FB923C" /><Stop offset="0.55" stopColor="#C026D3" /><Stop offset="1" stopColor="#6D28D9" /></LinearGradient></Defs>
            <Circle cx={17} cy={17} r={15} fill="url(#orbG)" stroke="#FFFFFF" strokeWidth={3} />
            <Circle cx={17} cy={17} r={5} fill="#FFFFFF" />
          </Svg>
        </Animated.View>
      </Animated.View> : null}
    </View>
  </View>;
}

function Stone({ word, state, disabled, style, onPress }: { word: string; state: StoneState; disabled: boolean; style: object; onPress: () => void }) {
  const press = useSharedValue(1), shake = useSharedValue(0), fill = useSharedValue(state === 'right' ? 1 : 0);
  const sink = useSharedValue(state === 'wrong' ? 1 : 0), crack = useSharedValue(state === 'wrong' ? 1 : 0);
  useEffect(() => {
    if (state === 'right' && fill.value < 1) {
      // 80 ms press and spring back, then soft green.
      press.value = withSequence(withTiming(.95, { duration: 40 }), withTiming(1, { duration: 40 }));
      fill.value = withTiming(1, { duration: 260 });
    }
    if (state === 'wrong' && sink.value === 0) {
      // Three at once: a quick shake (40 ms steps), sinking (smaller, faded, lower, thin edge), a crack drawn across.
      shake.value = withSequence(withTiming(8, { duration: 40 }), withTiming(-8, { duration: 40 }), withTiming(5, { duration: 40 }), withTiming(-4, { duration: 40 }), withTiming(0, { duration: 40 }));
      sink.value = withTiming(1, { duration: 240, easing: Easing.out(Easing.quad) });
      crack.value = withDelay(60, withTiming(1, { duration: 220 }));
    }
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps
  // Rows still to come are solid (2 Dec 2026, user's screenshot: the waves behind showed through the faded words);
  // they look waiting through a pale edge and pale text instead of transparency.
  const base = state === 'past' ? .3 : 1;
  const anim = useAnimatedStyle(() => ({
    opacity: base * (1 - .58 * sink.value),
    borderBottomWidth: 6 - 4 * sink.value,
    transform: [{ translateX: shake.value }, { translateY: 3 * sink.value }, { scale: press.value * (1 - .07 * sink.value) }],
    backgroundColor: sink.value > 0 ? interpolateColor(sink.value, [0, 1], ['#FFFFFF', '#FEF2F2']) : interpolateColor(fill.value, [0, 1], ['#FFFFFF', '#ECFDF3']),
    borderColor: sink.value > 0 ? interpolateColor(sink.value, [0, 1], ['#7C3AED', '#FCA5A5'])
      : interpolateColor(fill.value, [0, 1], [state === 'idle' ? '#7C3AED' : '#ECE8F8', GREEN]),
  }));
  const crackProps = useAnimatedProps(() => ({ strokeDashoffset: 120 * (1 - crack.value) }));
  return <Animated.View style={[s.stone, style, anim]}>
    <Pressable accessibilityRole="button" accessibilityLabel={word} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={s.stoneHit}>
      <Text style={[s.stoneText, state === 'future' && { color: d.purpleDisabledText }, state === 'wrong' && s.stoneWrong, state === 'right' && { color: '#15803D' }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={.75}>{word}</Text>
    </Pressable>
    {state === 'wrong' ? <Svg pointerEvents="none" style={StyleSheet.absoluteFill} viewBox="0 0 100 60" preserveAspectRatio="none">
      <APath d="M 24 10 L 36 22 L 31 28 L 47 36 L 43 42 L 58 48" stroke="#DC2626" strokeWidth={1.6} fill="none" opacity={.75} strokeDasharray="120" animatedProps={crackProps} />
    </Svg> : null}
  </Animated.View>;
}

/** A ring spreading out once; on a right stone also eight sparks (green), on a wrong one a pale red ring only. */
function Burst({ x, y, bad }: { x: number; y: number; bad?: boolean }) {
  const v = useSharedValue(0);
  useEffect(() => { v.value = withTiming(1, { duration: 520, easing: Easing.out(Easing.quad) }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const ring = useAnimatedStyle(() => ({ opacity: .7 * (1 - v.value), transform: [{ scale: .6 + v.value * 1.4 }] }));
  return <View pointerEvents="none" style={{ position: 'absolute', left: x, top: y }}>
    <Animated.View style={[s.ring, bad && { borderColor: '#FCA5A5' }, ring]} />
    {bad ? null : Array.from({ length: 8 }, (_, i) => <Spark key={i} angle={(Math.PI * 2 * i) / 8} v={v} />)}
  </View>;
}
function Spark({ angle, v }: { angle: number; v: { value: number } }) {
  const st = useAnimatedStyle(() => ({
    opacity: 1 - v.value,
    transform: [{ translateX: Math.cos(angle) * 54 * v.value - 3 }, { translateY: Math.sin(angle) * 40 * v.value - 3 }, { scale: 1 - v.value * .5 }],
  }));
  return <Animated.View style={[s.spark, { backgroundColor: angle % 2 < 1 ? d.action : GREEN }, st]} />;
}

const s = StyleSheet.create({
  hint: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 20, borderWidth: 1.5, borderColor: '#DDD6FE', paddingVertical: 12, paddingHorizontal: 14 },
  hintIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F3F0FB', alignItems: 'center', justifyContent: 'center' },
  hintSmall: { color: '#64748B', fontSize: 14, ...font.semibold },
  hintBig: { color: d.ink, fontSize: 22, lineHeight: 28, ...font.extrabold },
  zone: { flex: 1, minHeight: 280, borderRadius: 28, backgroundColor: '#F1EFFC', borderWidth: 1.5, borderColor: '#E4DEFA', overflow: 'hidden' },
  stone: { position: 'absolute', height: STONE_H, borderRadius: 20, borderWidth: 2, borderBottomWidth: 6, shadowColor: '#4C1D95', shadowOpacity: .08, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  stoneHit: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  stoneText: { color: d.ink, fontSize: 19, lineHeight: 23, textAlign: 'center', ...font.extrabold },
  stoneWrong: { color: '#B91C1C', textDecorationLine: 'line-through' },
  goal: { position: 'absolute', width: 220, height: 44, borderRadius: 22, borderWidth: 1.5, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  goalStar: { color: d.action, fontSize: 18, ...font.extrabold },
  goalText: { flexShrink: 1, color: d.purple, fontSize: 16, ...font.extrabold },
  start: { position: 'absolute', width: 148, height: 48, paddingTop: 16, borderRadius: 24, backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#DDD6FE', alignItems: 'center', justifyContent: 'center' },
  startText: { color: '#7C3AED', fontSize: 16, ...font.extrabold },
  orbWrap: { position: 'absolute', left: 0, top: 0, width: 34, height: 34, alignItems: 'center', justifyContent: 'center', shadowColor: '#C026D3', shadowOpacity: .55, shadowRadius: 12, shadowOffset: { width: 0, height: 0 } },
  orbGlow: { position: 'absolute', width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(192,38,211,.28)' },
  orb: { width: 26, height: 26, borderRadius: 13, backgroundColor: d.purple, borderWidth: 3, borderColor: '#FDBA74', alignItems: 'center', justifyContent: 'center', shadowColor: d.action, shadowOpacity: .6, shadowRadius: 10, shadowOffset: { width: 0, height: 0 }, elevation: 4 },
  orbCore: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FFFFFF' },
  ring: { position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: GREEN },
  spark: { position: 'absolute', width: 6, height: 6, borderRadius: 3 },
});
