// Press-and-hold microphone (25 Nov 2026 design system; recording look changed by the owner, 16 Dec 2026, QERARLAR
// “6 detal” 1). Idle: a royal-purple gradient circle with soft lavender halo rings. While recording the button stays the
// same purple circle (the white mic icon stays on it, HoldToTalk) and three rings — lavender, purple, orange — spread
// out from it like waves, one after another; a louder voice makes the circle swell a little. Reduce motion on: the
// three rings stand still around the button (no spreading), so recording is still visible. One shared clock drives the
// rings (light on weak devices: three views, transform + opacity only).
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { Easing, cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withTiming, type SharedValue } from 'react-native-reanimated';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { d } from './theme';

export const ORB = 112;          // the button itself
export const ORB_BOX = 230;      // room for the rings
const BOX = ORB_BOX;
/** The rings' colours, from the inside out (owner, 16 Dec 2026). */
export const RING_COLORS = [d.lavenderMist, d.violetLight, d.actionLight] as const;
const SPREAD = BOX / ORB;        // a ring grows from the button's edge to the box's edge
const WAVE_MS = 1800;            // one ring's travel

/** One ring: phase 0…1 of the shared clock, shifted by a third per ring. Still (reduce motion): fixed in its own place. */
function useRing(on: SharedValue<number>, clock: SharedValue<number>, i: number, still: boolean) {
  return useAnimatedStyle(() => {
    if (still) return { opacity: on.value * .8, transform: [{ scale: 1.14 + i * .16 }] };
    const p = (clock.value + i / 3) % 1;
    return { opacity: on.value * (1 - p) * .9, transform: [{ scale: 1 + (SPREAD - 1) * p }] };
  });
}

export default function VoiceOrb({ active, disabled, level = 0 }: { active: boolean; disabled?: boolean; /** 0…1 voice loudness */ level?: number }) {
  const reduced = useReducedMotion();
  const on = useSharedValue(0), clock = useSharedValue(0), loud = useSharedValue(0);
  useEffect(() => { loud.value = withTiming(active ? level : 0, { duration: 140 }); }, [level, active, loud]);
  useEffect(() => {
    on.value = withTiming(active ? 1 : 0, { duration: active ? 240 : 320, easing: Easing.inOut(Easing.cubic) });
    if (active && !reduced) { clock.value = 0; clock.value = withRepeat(withTiming(1, { duration: WAVE_MS, easing: Easing.linear }), -1, false); }
    else cancelAnimation(clock);
    return () => cancelAnimation(clock);
  }, [active, reduced, on, clock]);
  const r0 = useRing(on, clock, 0, reduced), r1 = useRing(on, clock, 1, reduced), r2 = useRing(on, clock, 2, reduced);
  const halo = useAnimatedStyle(() => ({ opacity: 1 - on.value }));
  const swell = useAnimatedStyle(() => ({ transform: [{ scale: 1 + .08 * loud.value }] }));
  const ring = (style: ReturnType<typeof useRing>, color: string) =>
    <Animated.View style={[s.layer(ORB), { borderRadius: ORB / 2, borderWidth: 3, borderColor: color }, style]} />;
  return <View pointerEvents="none" style={[s.box, disabled && { opacity: .5 }]}>
    {/* Idle halo rings */}
    <Animated.View style={[s.layer(ORB + 56), { borderRadius: (ORB + 56) / 2, backgroundColor: 'rgba(196,181,253,.16)' }, halo]} />
    <Animated.View style={[s.layer(ORB + 26), { borderRadius: (ORB + 26) / 2, backgroundColor: 'rgba(196,181,253,.28)' }, halo]} />
    {/* Recording: three waves */}
    {ring(r0, RING_COLORS[0])}{ring(r1, RING_COLORS[1])}{ring(r2, RING_COLORS[2])}
    {/* The purple button, idle and recording alike */}
    <Animated.View style={[s.layer(ORB), swell]}>
      <LinearGradient colors={[d.violetLight, d.purple]} start={{ x: .2, y: 0 }} end={{ x: .8, y: 1 }} style={s.circle} />
    </Animated.View>
  </View>;
}

const at = (size: number) => ({ position: 'absolute' as const, width: size, height: size, left: (BOX - size) / 2, top: (BOX - size) / 2 });
const s = {
  ...StyleSheet.create({
    box: { width: BOX, height: BOX, position: 'relative' },
    circle: { width: ORB, height: ORB, borderRadius: ORB / 2 },
  }),
  /** Every layer gets its own exact square, centred in the box — no absoluteFill/alignment (layers drifted on device). */
  layer: at,
};
