import { mascotText } from '../../utils/mascot';
import { useEffect, useState } from 'react';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';
import { Text } from '../AppText';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const bili = require('../../../assets/mascot/bili_normal.webp');

/** 2D Bili (single picture) fades in above the review card. */
export default function LessonReviewIntro() {
  const reduced = useReducedMotion();
  const [opacity] = useState(() => new Animated.Value(0));
  useEffect(() => {
    opacity.setValue(reduced ? 1 : 0);
    if (reduced) return;
    const animation = Animated.timing(opacity, { toValue: 1, duration: 500, easing: Easing.out(Easing.quad), useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [opacity, reduced]);
  return <View style={s.body}>
    <Animated.View accessibilityLabel={mascotText("BirFox səni təkrara dəvət edir")} style={[s.art, { opacity }]}>
      <Image source={bili} style={s.image} resizeMode="contain" />
    </Animated.View>
    <View style={s.card}><Text style={s.title}>Etdiyin səhvlərin təkrarı</Text><Text style={s.text}>Bu hissədə çətinlik oldu. İndi başqa vəziyyətdə yenidən məşq edək.</Text></View>
  </View>;
}
const s = StyleSheet.create({ body: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18, paddingHorizontal: 20 }, art: { width: 192, height: 236 }, image: { width: '100%', height: '100%' }, card: { width: '100%', padding: 18, borderRadius: 20, borderWidth: 1, borderColor: '#8066AD', backgroundColor: '#211D3C', gap: 8 }, title: { color: '#FAF7FF', fontSize: 20, lineHeight: 27, fontWeight: '800' }, text: { color: '#D3C8EA', fontSize: 15, lineHeight: 22 } });
