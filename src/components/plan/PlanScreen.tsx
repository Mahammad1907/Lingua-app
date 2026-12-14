// Planım (docs/AGILLI_OYRENIM.md §4, mockup v4 approved 9 Dec 2026): today's personal plan and the progress behind it.
// Replaces Analiz; Analiz's cards stay at the bottom of “İrəliləyiş”. Every number comes from the stored data
// (src/data/todayPlan.ts → src/utils/planView.ts); the screen only shows it.
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Text } from '../AppText';
import { d, font, shadow } from '../design/theme';
import Icon from '../design/Icons';
import { MainButton, Sheet } from '../design/parts';
import { AnalysisCards } from '../analysis/AnalysisScreen';
import type { TodayPlan } from '../../data/todayPlan';
import { plannedToday } from '../../data/reviewSession';
import { useMistakeStore } from '../../store/mistakeStore';
import { usePlanStore } from '../../store/planStore';
import { useWordMemoryStore } from '../../store/wordMemoryStore';
import { useUserStore } from '../../store/userStore';
import { getDesignLesson } from '../../data/designLessons';
import { goals, ONBOARDING_KEY, practiceMinutes, type GoalId } from '../../utils/onboarding';
import { kindList, planView, weekDays, wordCounts, type KindLevel, type PlanRow, type PlanView } from '../../utils/planView';
import { weekSummary } from '../../utils/personalPlan';
import { localDay } from '../../utils/rewards';

const TONE = { review: d.purple, weak: d.action, part: d.green, done: d.lavenderMist, free: d.track } as const;
const LEVEL: Record<KindLevel, { bars: number; color: string; tag: string; text: string }> = {
  weak: { bars: 1, color: d.action, tag: 'zəif', text: d.orangeText },
  learning: { bars: 2, color: d.lavender, tag: 'öyrənilir', text: d.lavenderText },
  strong: { bars: 3, color: d.green, tag: 'möhkəm', text: d.greenText },
};

export default function PlanScreen() {
  const router = useRouter(); const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'today' | 'progress'>('today');
  const [data, setData] = useState<TodayPlan | null>(null);
  const [sheet, setSheet] = useState(false);
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => {
    let live = true;
    void useWordMemoryStore.getState().load().catch(() => {});
    void plannedToday().then(t => { if (live && t) setData(t); }, () => {});
    return () => { live = false; };
  }, [version]); // eslint-disable-line react-hooks/exhaustive-deps
  // Coming back from the review or a lesson part shows what is left.
  useFocusEffect(refresh);
  const view = data ? planView(data.facts) : null;

  const start = () => {
    if (!view?.button || !data) return;
    if (view.button.target === 'part' && data.part) router.push({ pathname: '/lesson/session', params: { id: data.part.lessonId, from: 'plan' } });
    else router.push({ pathname: '/lesson/session', params: { id: 'review', from: 'plan' } });
  };

  return <View style={[s.screen, { paddingTop: insets.top }]}>
    <View style={s.top}>
      <Pressable accessibilityRole="button" accessibilityLabel="Geri" onPress={() => router.back()} style={s.back}><Icon name="back" size={20} color={d.ink} /></Pressable>
      <Text accessibilityRole="header" style={s.title}>Planım</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Planı dəyiş" onPress={() => setSheet(true)} style={[s.tune, shadow]}><Icon name="sliders" size={20} color={d.purple} stroke={2.2} /></Pressable>
    </View>
    <View accessibilityRole="tablist" style={s.tabs}>
      {(['today', 'progress'] as const).map(t => <Pressable key={t} accessibilityRole="tab" accessibilityState={{ selected: tab === t }} onPress={() => setTab(t)}
        style={[s.tab, tab === t && s.tabOn]}><Text style={[s.tabText, tab === t && s.tabTextOn]}>{t === 'today' ? 'Bu gün' : 'İrəliləyiş'}</Text></Pressable>)}
    </View>
    <ScrollView contentContainerStyle={[s.body, { paddingBottom: tab === 'today' ? 12 : insets.bottom + 24 }]}>
      {tab === 'today' ? view ? <TodayCard view={view} /> : null : <Progress />}
    </ScrollView>
    {tab === 'today' && view?.button ? <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}><MainButton label={view.button.label} onPress={start} /></View> : null}
    <PlanSheet visible={sheet} minutes={data?.minutes ?? 10} goal={data?.goal} onClose={() => setSheet(false)} onSaved={() => { setSheet(false); setVersion(v => v + 1); }} />
  </View>;
}

function TodayCard({ view }: { view: PlanView }) {
  const [open, setOpen] = useState<string | null>(null);
  return <View style={[s.card, shadow, { gap: 14 }]}>
    <View style={s.head}>
      <Text style={s.big}>{view.title}</Text>
      <Text style={s.count}>{view.count}</Text>
    </View>
    <View style={s.bar} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {view.bar.map(b => <View key={b.key} style={{ flex: b.seconds, borderRadius: 5, backgroundColor: TONE[b.tone] }} />)}
    </View>
    {view.rows.map(r => <Row key={r.key} row={r} open={open === r.key} onToggle={() => setOpen(open === r.key ? null : r.key)} />)}
    {view.forecast ? <View style={s.forecast}>
      <Icon name="trend" size={18} color={d.lavenderText} stroke={2.2} />
      <Text style={s.forecastText}>{view.forecast}</Text>
    </View> : null}
    {view.note ? <Text style={s.note}>{view.note}</Text> : null}
  </View>;
}

function Row({ row, open, onToggle }: { row: PlanRow; open: boolean; onToggle: () => void }) {
  const muted = row.tone === 'empty' || row.tone === 'done';
  return <View style={{ gap: 6 }}>
    <View style={s.row}>
      {row.tone === 'done' ? <Icon name="check" size={14} color={d.greenText} stroke={3} />
        : <View style={[s.dot, row.tone === 'empty' ? s.dotEmpty : { backgroundColor: TONE[row.tone] }]} />}
      <View style={{ flex: 1 }}>
        <Text style={[s.rowTitle, muted && { color: d.slate }]}>{row.title}</Text>
        <Text style={s.rowShort}>{row.short}</Text>
      </View>
      {row.why ? <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={`${row.title}: niyə?`} onPress={onToggle} style={s.why}>
        <Text style={s.whyText}>Niyə?</Text></Pressable> : null}
    </View>
    {open && row.why ? <Text style={s.whyBox}>{row.why}</Text> : null}
  </View>;
}

function Progress() {
  const stats = useMistakeStore(st => st.stats);
  const words = useWordMemoryStore(st => st.items);
  const days = usePlanStore(st => st.days);
  const progress = useUserStore(st => st.lessonProgress);
  const [all, setAll] = useState(false);
  const now = Date.now(), today = localDay(new Date(now));
  const kinds = kindList(stats, now);
  const w = wordCounts(words, today);
  const week = weekDays(days, today);
  // Parts of the week: finished lessons with evidence that are not an exam or a skill check (docs/AGILLI_OYRENIM.md §4.5).
  const completedDays = progress.filter(p => p.completed && p.evidence && p.completedAt && getDesignLesson(p.lessonId) && !getDesignLesson(p.lessonId)!.exam)
    .map(p => localDay(new Date(p.completedAt!)));
  const sum = weekSummary({ days, completedDays, kinds: stats, today, now });
  const right = week.reduce((a, x) => a + x.right, 0), wrong = week.reduce((a, x) => a + x.wrong, 0);
  const max = Math.max(1, ...week.map(x => x.right + x.wrong));
  const shown = all ? kinds : kinds.slice(0, 3);
  return <>
    <View style={[s.card, { gap: 8 }]}>
      <View style={s.cardHead}><Text accessibilityRole="header" style={s.cardTitle}>Diqqət istəyir</Text>
        {kinds.length > 3 ? <Pressable accessibilityRole="button" onPress={() => setAll(!all)} style={s.more}><Text style={s.whyText}>{all ? 'Azalt' : `Hamısı (${kinds.length})`}</Text></Pressable> : null}</View>
      {shown.length ? shown.map(k => <View key={k.kind} style={s.kind} accessibilityLabel={`${k.label}: ${LEVEL[k.level].tag}`}>
        <Text style={s.kindLabel}>{k.label}</Text>
        <View style={s.kindBars}>{[1, 2, 3].map(i => <View key={i} style={[s.kindBar, { backgroundColor: i <= LEVEL[k.level].bars ? LEVEL[k.level].color : d.track }]} />)}</View>
        <Text style={[s.kindTag, { color: LEVEL[k.level].text }]}>{LEVEL[k.level].tag}</Text>
      </View>) : <Text style={s.cardText}>Hələ yoxlanmış cavab azdır. Dərslərdə cavab verdikcə hansı mövzunun diqqət istədiyi burada görünəcək.</Text>}
    </View>
    <View style={[s.card, { gap: 8 }]}>
      <View style={s.cardHead}><Text accessibilityRole="header" style={s.cardTitle}>Sözlər</Text><Text style={s.count}>{w.total} söz</Text></View>
      {w.total ? <>
        <View style={[s.bar, { height: 8 }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {w.strong ? <View style={{ flex: w.strong, borderRadius: 4, backgroundColor: d.green }} /> : null}
          {w.learning ? <View style={{ flex: w.learning, borderRadius: 4, backgroundColor: d.lavender }} /> : null}
          {w.due ? <View style={{ flex: w.due, borderRadius: 4, backgroundColor: d.action }} /> : null}
        </View>
        <Text style={s.wordText}>{w.strong} möhkəm (14+ gün yadda) · {w.learning} öyrənilir · {w.due} unudulmaq üzrə</Text>
      </> : <Text style={s.cardText}>Dərsdə öyrəndiyin sözlər burada görünəcək.</Text>}
    </View>
    <View style={[s.card, { gap: 8 }]}>
      <View style={s.cardHead}><Text accessibilityRole="header" style={s.cardTitle}>Bu həftə</Text><Text style={s.count}>{right} düz · {wrong} səhv</Text></View>
      <View style={s.week} accessible accessibilityRole="image" accessibilityLabel={`Bu həftə: ${week.filter(x => x.right + x.wrong).length} gün məşq, ${right + wrong} cavab, ${right}-i düz`}>
        {week.map(x => <View key={x.day} style={s.weekCol}>
          {x.wrong ? <View style={{ height: x.wrong / max * 64, borderRadius: 3, backgroundColor: '#F0A9B8' }} /> : null}
          <View style={{ height: x.right ? x.right / max * 64 : 4, borderRadius: 3, backgroundColor: x.right ? d.purple : d.track }} />
        </View>)}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>{week.map(x => <Text key={x.day} style={s.weekDay}>{x.label}</Text>)}</View>
      <Text style={s.nextWeek}>{sum.next}</Text>
    </View>
    <AnalysisCards />
  </>;
}

/** “Planı dəyiş”: the daily minutes and the goal, saved in the onboarding preferences (the plan reads them from there). */
function PlanSheet({ visible, minutes, goal, onClose, onSaved }: { visible: boolean; minutes: number; goal?: GoalId; onClose: () => void; onSaved: () => void }) {
  const [m, setM] = useState(minutes);
  // No stored goal stays no goal unless one is picked (never a silent “daily”, as in reviewSession).
  const [g, setG] = useState<GoalId | undefined>(goal);
  const [error, setError] = useState('');
  const [wasOpen, setWasOpen] = useState(false);
  // Each opening starts from the saved choice.
  if (visible !== wasOpen) { setWasOpen(visible); if (visible) { setM(minutes); setG(goal); setError(''); } }
  const save = async () => {
    try {
      const raw = await AsyncStorage.getItem(ONBOARDING_KEY);
      let saved: Record<string, unknown> = {};
      try { const v: unknown = raw ? JSON.parse(raw) : null; if (v && typeof v === 'object') saved = v as Record<string, unknown>; } catch { /* broken value: rewritten below */ }
      await AsyncStorage.setItem(ONBOARDING_KEY, JSON.stringify({ ...saved, minutes: m, ...(g ? { goal: g } : {}) }));
      onSaved();
    } catch { setError('Saxlanmadı. Yenidən cəhd et.'); }
  };
  return <Sheet visible={visible} onClose={onClose} title="Planı dəyiş">
    <Text style={s.label}>Gündə neçə dəqiqə</Text>
    <View accessibilityRole="radiogroup" style={s.seg}>
      {practiceMinutes.map(v => <Pressable key={v} accessibilityRole="radio" accessibilityState={{ checked: v === m }} onPress={() => setM(v)}
        style={[s.segItem, v === m && s.chipOn]}><Text style={[s.chipText, v === m && { color: '#fff' }]}>{v} dəq</Text></Pressable>)}
    </View>
    <Text style={s.label}>Məqsəd</Text>
    <View accessibilityRole="radiogroup" style={s.goals}>
      {goals.map(x => <Pressable key={x.id} accessibilityRole="radio" accessibilityState={{ checked: x.id === g }} onPress={() => setG(x.id)}
        style={[s.chip, x.id === g && s.chipOn]}><Text style={[s.chipText, x.id === g && { color: '#fff' }]}>{x.title}</Text></Pressable>)}
    </View>
    <Text style={s.cardText}>Dərslər hamı üçün eynidir; məqsəd əlavə məşqlərin vəziyyətlərini seçir.</Text>
    {error ? <Text style={[s.cardText, { color: d.redText }]}>{error}</Text> : null}
    <MainButton label="Yadda saxla" onPress={() => { void save(); }} />
  </Sheet>;
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: d.bg },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, height: 56 },
  back: { width: 44, height: 44, borderRadius: 22, backgroundColor: d.purpleSoft, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, color: d.ink, fontSize: 24, ...font.extrabold },
  tune: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  tabs: { flexDirection: 'row', marginTop: 4, marginHorizontal: 16, marginBottom: 14, padding: 4, borderRadius: 999, backgroundColor: d.purpleSoft },
  tab: { flex: 1, minHeight: 40, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: '#fff', shadowColor: d.shadow, shadowOpacity: .15, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  tabText: { color: d.slate, fontSize: 15, ...font.extrabold },
  tabTextOn: { color: d.purple },
  body: { paddingHorizontal: 16, gap: 12 },
  card: { padding: 16, borderRadius: 22, backgroundColor: '#fff', borderWidth: 1, borderColor: d.border },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 },
  big: { flexShrink: 1, color: d.ink, fontSize: 26, lineHeight: 32, ...font.extrabold },
  count: { color: d.inkSoft, fontSize: 14, ...font.bold },
  bar: { flexDirection: 'row', gap: 3, height: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  dotEmpty: { borderWidth: 2, borderColor: d.borderStrong },
  rowTitle: { color: d.ink, fontSize: 15, ...font.extrabold },
  rowShort: { color: d.inkSoft, fontSize: 13, ...font.semibold },
  why: { minHeight: 44, paddingHorizontal: 4, justifyContent: 'center' },
  whyText: { color: d.lavenderText, fontSize: 13, ...font.extrabold },
  whyBox: { marginLeft: 22, backgroundColor: d.purpleTint, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, color: d.ink, fontSize: 13, lineHeight: 18, overflow: 'hidden', ...font.semibold },
  forecast: { flexDirection: 'row', gap: 10, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#EEF0F5', paddingTop: 12 },
  forecastText: { flex: 1, color: d.ink, fontSize: 14, lineHeight: 19, ...font.bold },
  note: { backgroundColor: d.purpleTint, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, color: d.ink, fontSize: 13, lineHeight: 18, overflow: 'hidden', ...font.semibold },
  footer: { paddingTop: 12, paddingHorizontal: 16 },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 44 },
  cardTitle: { color: d.ink, fontSize: 17, ...font.extrabold },
  cardText: { color: d.inkSoft, fontSize: 13, lineHeight: 18, ...font.semibold },
  more: { minHeight: 44, justifyContent: 'center' },
  kind: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  kindLabel: { flex: 1, color: d.ink, fontSize: 14, ...font.extrabold },
  kindBars: { flexDirection: 'row', gap: 3 },
  kindBar: { width: 14, height: 6, borderRadius: 3 },
  kindTag: { width: 72, textAlign: 'right', fontSize: 13, ...font.extrabold },
  wordText: { color: d.slate, fontSize: 13, ...font.bold },
  week: { flexDirection: 'row', gap: 8, alignItems: 'flex-end', height: 72 },
  weekCol: { flex: 1, justifyContent: 'flex-end', gap: 2, height: 72 },
  weekDay: { flex: 1, textAlign: 'center', color: d.inkSoft, fontSize: 12, ...font.bold },
  nextWeek: { backgroundColor: d.purpleTint, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, color: d.ink, fontSize: 14, lineHeight: 20, overflow: 'hidden', ...font.bold },
  label: { color: d.slate, fontSize: 14, ...font.extrabold },
  seg: { flexDirection: 'row', padding: 4, borderRadius: 999, backgroundColor: d.purpleTint },
  segItem: { flex: 1, minHeight: 44, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  goals: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 44, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: d.borderStrong, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: d.purple, borderColor: d.purple },
  chipText: { color: d.purple, fontSize: 15, ...font.extrabold },
});
