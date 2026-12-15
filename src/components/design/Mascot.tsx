// The mascot as one component (user, 2 Dec 2026): every screen asks only for a mood, never for a picture or a motion.
// Today the moods are drawn in code with reanimated on the existing pictures (works in Expo Go); later the inside of
// this file can switch to a Rive file or to separate body / eye / mouth pictures without touching any screen.
// • idle   — slow breathing (always, when nothing else happens)
// • happy  — two quick hops, then idle (lesson done, intro greeting)
// • sad    — head tilts down a little and stays (lesson not finished)
// • talk   — the head nods softly in speech rhythm while `talking` is true (teacher explanation, radio)
// • travel — slow sway left and right (radio / postcard)
// Mouth shapes: when the 3 mouth pictures exist (closed, half, open) they go into MOUTHS and switch while talking.
// Reduce Motion: no movement at all, the picture stands still.
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

// 2D Bili (15 Dec 2026: no 3D art in the app). Full body per mood; head for the small variant.
const FULL = require('../../../assets/mascot/bili_normal.webp');
const HAPPY = require('../../../assets/mascot/bili_happy.webp');
const SAD = require('../../../assets/mascot/bili_sad.webp');
const HEAD = require('../../../assets/mascot/bili_head.webp');
/** Mouth pictures, in order closed · half · open — empty until they are drawn (then the mouth moves while talking). */
const MOUTHS: number[] = [];

export type MascotMood = 'idle' | 'happy' | 'sad' | 'talk' | 'travel';

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let alive = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(v => { if (alive) setReduce(v); });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce);
    return () => { alive = false; sub.remove(); };
  }, []);
  return reduce;
}

export function Mascot({ mood = 'idle', variant = 'full', width, height, talking = false, label = 'Maskot', style }: {
  mood?: MascotMood; variant?: 'full' | 'head'; width: number; height: number; talking?: boolean; label?: string; style?: StyleProp<ViewStyle>;
}) {
  const reduce = useReducedMotion();
  const breath = useSharedValue(0);   // 0…1 loop
  const hop = useSharedValue(0);      // px up
  const tilt = useSharedValue(0);     // degrees
  const sway = useSharedValue(0);     // px sideways
  const [mouth, setMouth] = useState(0);

  // Breathing runs under every mood.
  useEffect(() => {
    if (reduce) { breath.value = 0; return; }
    breath.value = withRepeat(withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.sin) }), -1, true);
    return () => cancelAnimation(breath);
  }, [reduce, breath]);

  useEffect(() => {
    cancelAnimation(hop); cancelAnimation(tilt); cancelAnimation(sway);
    hop.value = 0; tilt.value = 0; sway.value = 0;
    if (reduce) return;
    if (mood === 'happy') {
      hop.value = withSequence(withTiming(-14, { duration: 180, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: 220, easing: Easing.in(Easing.quad) }),
        withTiming(-8, { duration: 150, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: 180, easing: Easing.in(Easing.quad) }));
    } else if (mood === 'sad') {
      tilt.value = withTiming(-7, { duration: 500, easing: Easing.out(Easing.quad) });
      hop.value = withTiming(3, { duration: 500 });
    } else if (mood === 'travel') {
      sway.value = withRepeat(withSequence(withTiming(-5, { duration: 900, easing: Easing.inOut(Easing.sin) }), withTiming(5, { duration: 900, easing: Easing.inOut(Easing.sin) })), -1, true);
    }
  }, [mood, reduce, hop, tilt, sway]);

  // Talking: a soft nod in speech rhythm (and the mouth, once its pictures exist).
  const speaking = (mood === 'talk' || talking) && !reduce;
  useEffect(() => {
    if (!speaking) { cancelAnimation(tilt); tilt.value = withTiming(mood === 'sad' && !reduce ? -7 : 0, { duration: 150 }); setMouth(0); return; }
    tilt.value = withRepeat(withSequence(withTiming(3, { duration: 160 }), withTiming(-2, { duration: 180 })), -1, true);
    if (!MOUTHS.length) return;
    const t = setInterval(() => setMouth(m => (m + 1 + Math.floor(Math.random() * 2)) % MOUTHS.length), 110);
    return () => clearInterval(t);
  }, [speaking, mood, tilt, reduce]);

  const anim = useAnimatedStyle(() => ({
    transform: [
      { translateX: sway.value },
      { translateY: hop.value - breath.value * 2 },
      { rotate: `${tilt.value}deg` },
      { scaleY: 1 + breath.value * 0.02 },
    ],
  }));

  return <View style={[{ width, height }, style]} accessible accessibilityRole="image" accessibilityLabel={label}>
    <Animated.View style={[{ width, height }, anim]}>
      <Image source={variant === 'head' ? HEAD : mood === 'happy' ? HAPPY : mood === 'sad' ? SAD : FULL} style={{ width, height }} contentFit="contain" />
      {MOUTHS.length && speaking ? <Image source={MOUTHS[mouth]} style={{ position: 'absolute', left: 0, top: 0, width, height }} contentFit="contain" /> : null}
    </Animated.View>
  </View>;
}
