// “Bir az da məşq” (docs/AGILLI_OYRENIM.md §3, mockup v4 approved 9 Dec 2026): optional, after a finished lesson part
// or daily review in which one error kind went wrong 2+ times. Never changes the score. “Sabaha saxla” keeps the tasks
// in the review queue from tomorrow (they are in the schedule already; bringTomorrow makes sure they are not due later).
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../AppText';
import { d, font } from './theme';
import { ERROR_KIND_LABEL, type ErrorKind } from '../../utils/errorKinds';
import { taskSeconds } from '../../utils/personalPlan';
import { useReviewStore } from '../../store/reviewStore';
import { usePlanStore } from '../../store/planStore';

export interface ExtraPick { kind: ErrorKind; taskIds: string[]; times: number; mine?: string; right?: string }

export default function ExtraOffer({ pick, review, onTake }: { pick: ExtraPick; review: boolean; onTake: () => void }) {
  const [saved, setSaved] = useState(false);
  const n = pick.taskIds.length;
  const minutes = Math.max(1, Math.round(n * taskSeconds(usePlanStore.getState().timing) / 60));
  if (saved) return <Text accessibilityLiveRegion="polite" style={s.saved}>Yaxşı. Bu {n} tapşırıq sabahdan təkrar növbəsindədir.</Text>;
  return <View style={s.card}>
    <Text style={s.label}>BİR AZ DA MƏŞQ</Text>
    <Text style={s.text}>Bu {review ? 'təkrarda' : 'dərsdə'} “{ERROR_KIND_LABEL[pick.kind]}” mövzusunda {pick.times} dəfə səhv etdin{pick.mine && pick.right ? ':' : '.'}</Text>
    {pick.mine && pick.right ? <View style={s.example}>
      <Text style={s.line}><Text style={[s.who, { color: d.redText }]}>Sən: </Text><Text style={s.mine}>{pick.mine}</Text></Text>
      <Text style={s.line}><Text style={[s.who, { color: d.greenText }]}>Düz: </Text><Text style={s.right}>{pick.right}</Text></Text>
    </View> : null}
    <Text style={s.text}>Eyni qaydadan, başqa vəziyyətdə {n} tapşırıq — ~{minutes} dəqiqə.</Text>
    <View style={s.buttons}>
      <Pressable accessibilityRole="button" onPress={onTake} style={({ pressed }) => [s.take, pressed && { opacity: .85 }]}><Text style={s.takeText}>Məşq et</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => { useReviewStore.getState().bringTomorrow(pick.taskIds); setSaved(true); }}
        style={({ pressed }) => [s.later, pressed && { opacity: .85 }]}><Text style={s.laterText}>Sabaha saxla</Text></Pressable>
    </View>
  </View>;
}

const s = StyleSheet.create({
  card: { borderRadius: 22, borderWidth: 1, borderColor: '#F7CFA6', backgroundColor: '#FFF6EC', padding: 16, gap: 10 },
  label: { color: d.orangeText, fontSize: 13, letterSpacing: .6, ...font.extrabold },
  text: { color: d.ink, fontSize: 15, lineHeight: 21, ...font.semibold },
  example: { backgroundColor: '#fff', borderRadius: 14, paddingVertical: 10, paddingHorizontal: 12, gap: 4 },
  line: { fontSize: 15, lineHeight: 21 },
  who: { ...font.extrabold },
  mine: { color: d.ink, textDecorationLine: 'line-through', textDecorationColor: d.red, ...font.semibold },
  right: { color: d.ink, ...font.bold },
  buttons: { flexDirection: 'row', gap: 10 },
  take: { flex: 1, minHeight: 44, borderRadius: 999, borderWidth: 1, borderColor: d.orange, backgroundColor: d.orangeSoft, alignItems: 'center', justifyContent: 'center' },
  takeText: { color: d.orangeText, fontSize: 16, ...font.extrabold },
  later: { flex: 1, minHeight: 44, borderRadius: 999, borderWidth: 1, borderColor: '#E6E3F0', backgroundColor: '#F8F7FC', alignItems: 'center', justifyContent: 'center' },
  laterText: { color: d.purple, fontSize: 16, ...font.bold },
  saved: { borderRadius: 22, borderWidth: 1, borderColor: '#BFE6CC', backgroundColor: '#F2FBF8', paddingVertical: 14, paddingHorizontal: 16, color: d.greenText, fontSize: 15, lineHeight: 21, overflow: 'hidden', ...font.bold },
});
