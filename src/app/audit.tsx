// “Ekran yoxlaması” (30 Nov 2026, user: “birini düzəldirik, biri gedir” — fix it at the root). Developer only: opens
// every screen of every lesson (main version, then the review version of tasks that have one) on THIS phone,
// lets the lesson screen fit it as usual, and lists the screens that still do not fit (they would scroll).
// Opened from the lesson menu (⚙) in Expo Go / a dev build. Nothing is saved; no sound is played.
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DesignLesson, { type AuditRow } from '../components/design/DesignLesson';
import { designLessons } from '../data/designLessons';

export default function AuditScreen() {
  const router = useRouter(); const insets = useSafeAreaInsets(); const { width, height } = useWindowDimensions();
  const runs = useMemo(() => designLessons.flatMap(l => {
    const hasReview = l.cards.some(c => 'review' in c && Boolean((c as { review?: unknown }).review));
    return [{ lesson: l, variant: 'main' as const }, ...(hasReview ? [{ lesson: l, variant: 'review' as const }] : [])];
  }), []);
  const [at, setAt] = useState(0);
  const [checked, setChecked] = useState(0);
  const [rows, setRows] = useState<AuditRow[]>([]);
  const [stopped, setStopped] = useState(false);
  const restart = () => { setAt(0); setChecked(0); setRows([]); setStopped(false); };
  const running = !stopped && at < runs.length;

  if (running) {
    const run = runs[at];
    return <View style={{ flex: 1 }}>
      <DesignLesson key={`${at}-${run.lesson.id}-${run.variant}`} source={run.lesson} audit={{
        variant: run.variant,
        onCard: row => { setChecked(n => n + 1); if (row.over > 0 || row.scroll) setRows(r => [...r, row]); },
        onDone: () => setAt(a => a + 1),
      }} />
      <View style={[s.bar, { top: insets.top + 4 }]}>
        <Text style={s.barText}>Yoxlanılır {at + 1}/{runs.length} · {checked} ekran · {rows.length} sığmır</Text>
        <Pressable accessibilityRole="button" onPress={() => setStopped(true)} hitSlop={8}><Text style={s.stop}>Dayandır</Text></Pressable>
      </View>
    </View>;
  }

  return <View style={[s.page, { paddingTop: insets.top + 12 }]}>
    <Text style={s.h1}>Ekran yoxlaması</Text>
    <Text style={s.meta}>{stopped ? 'Dayandırıldı. ' : ''}{checked} ekran yoxlandı · ekran {Math.round(width)}×{Math.round(height)} pt</Text>
    <Text style={[s.summary, { color: rows.length ? '#B91C1C' : '#15803D' }]}>{rows.length ? `${rows.length} ekran sığmır` : 'Bütün ekranlar sığır'}</Text>
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: 8, paddingBottom: 16 }}>
      {rows.map((r, i) => <View key={i} style={s.row}>
        <Text style={s.rowTitle}>Bölmə {r.unit} · {r.lesson} · №{r.number}{r.variant === 'review' ? ' (2-ci variant)' : ''}</Text>
        <Text style={s.rowText}>{r.title}</Text>
        <Text style={s.rowNote}>{r.over > 0 ? `${r.over} pt artıq` : 'ölçü yoxdur'}{r.scroll ? ' · sürüşür' : ''}{r.dense ? ' · yığcam' : ''}{r.art < 1 ? ` · şəkil ${Math.round(r.art * 100)}%` : ''}{r.done ? '' : ' · bitmədi'}</Text>
      </View>)}
    </ScrollView>
    <View style={[s.actions, { paddingBottom: insets.bottom + 12 }]}>
      <Pressable accessibilityRole="button" onPress={restart} style={s.btn}><Text style={s.btnText}>Yenidən yoxla</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={[s.btn, s.btnGhost]}><Text style={[s.btnText, { color: '#5B21B6' }]}>Bağla</Text></Pressable>
    </View>
  </View>;
}

const s = StyleSheet.create({
  bar: { position: 'absolute', left: 12, right: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, backgroundColor: 'rgba(17,24,39,.85)' },
  barText: { color: '#fff', fontSize: 13, fontWeight: '700', flexShrink: 1 },
  stop: { color: '#FCA5A5', fontSize: 14, fontWeight: '800' },
  page: { flex: 1, backgroundColor: '#F6F7FB', paddingHorizontal: 16, gap: 6 },
  h1: { color: '#111827', fontSize: 26, fontWeight: '800' },
  meta: { color: '#4B5563', fontSize: 14 },
  summary: { fontSize: 18, fontWeight: '800', marginBottom: 6 },
  row: { backgroundColor: '#fff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#E5E7EB', gap: 2 },
  rowTitle: { color: '#111827', fontSize: 15, fontWeight: '800' },
  rowText: { color: '#374151', fontSize: 15 },
  rowNote: { color: '#B91C1C', fontSize: 13, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 10, paddingTop: 8 },
  btn: { flex: 1, minHeight: 48, borderRadius: 24, backgroundColor: '#6D28D9', alignItems: 'center', justifyContent: 'center' },
  btnGhost: { backgroundColor: '#EDE9FE' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
