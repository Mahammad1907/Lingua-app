// V2 W1.xeber “Xəbər çatdır” (Faza 2): the message the learner saw in another chat stays on screen above the chat they
// write in — a compact quote of that chat (its name, who wrote, the text). Text only: never sounded, nothing to press
// but the words (their meaning, as in every chat bubble). The same tokens as the chat (ChatThread's lavender body and
// white partner bubble), so it reads as “another chat”, not as a hint.
import { StyleSheet, View } from 'react-native';
import { Text } from '../../AppText';
import type { WriteTask } from '../../../data/designLessonTypes';
import Icon from '../Icons';
import { nameSlot } from '../parts';
import { TapText } from '../TaskScreens';
import { d, font, shadow } from '../theme';

export function RelayCard({ relay, onWord }: { relay: NonNullable<WriteTask['relay']>; onWord?: (w: string) => void }) {
  return <View style={[s.card, shadow]} accessibilityLabel={`${nameSlot(relay.place)} çatı. ${nameSlot(relay.from)}: ${relay.text}`}>
    <View style={s.head}>
      <Icon name="chat" size={16} color={d.lavenderText} />
      <Text style={s.place} numberOfLines={1}>{nameSlot(relay.place)}</Text>
    </View>
    <View style={s.bubble}>
      <Text style={s.from} numberOfLines={1}>{nameSlot(relay.from)}</Text>
      <TapText text={relay.text} style={s.text} onWord={onWord} />
    </View>
  </View>;
}

const s = StyleSheet.create({
  card: { borderRadius: 20, backgroundColor: '#F7F6FC', borderWidth: 1, borderColor: '#EEF0F5', paddingHorizontal: 12, paddingVertical: 8, gap: 6 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  place: { flex: 1, color: d.lavenderText, fontSize: 13, ...font.extrabold },
  bubble: { alignSelf: 'flex-start', maxWidth: '86%', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, borderBottomLeftRadius: 6, backgroundColor: '#fff', gap: 2 },
  from: { color: d.inkSoft, fontSize: 13, ...font.bold },
  text: { color: d.ink, fontSize: 17, lineHeight: 23, ...font.bold },
});
