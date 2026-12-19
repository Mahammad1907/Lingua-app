// “Ekran yoxlaması” (30 Nov 2026, user: “birini düzəldirik, biri gedir” — fix it at the root). Developer only: opens
// every screen of every lesson (main version, then the review version of tasks that have one) on THIS phone,
// lets the lesson screen fit it as usual, and lists the screens that still do not fit (they would scroll).
// 2 Dec 2026 (user): it also lists screens where a picture had to shrink too much (SMALL_PIC_PT / SMALL_ART).
// Opened from the lesson menu (⚙) in Expo Go / a dev build. Nothing is saved; no sound is played.
// 17 Dec 2026 (owner: “gələcəkdə yeni ekranlarda sürüşmə … aşkar edilsin”): the same check runs in a browser at five phone
// sizes (scripts/audit-fit.cjs, CI). On the web it takes ?from=&to= (a slice of the lessons, so several pages share the
// work) and leaves its result in window.__fitAudit; nothing changes on the phone.
// 19 Dec 2026 (owner: the selective fit check): ?tasks=d8_c13,d1_c08 runs only the lessons that hold these tasks (main
// and review version, so every changed card is fitted in both); ids no lesson holds are reported (`unknown`) so the
// script can fall back to the full check.
// 19 Dec 2026 (Opus review): ?pending=1 fits the lessons as they will be when the owner opens the pilots (every unit on,
// no override waiting); without ?tasks it runs only the lessons that hold a waiting override (`pendingIds`).
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DesignLesson, { type AuditRow } from '../components/design/DesignLesson';
import { designLessons, pendingDesignLessons } from '../data/designLessons';
import { SCREEN_OVERRIDES } from '../data/screens';
import { SCREENS_ON, SCREENS_WAITING } from '../config/screensPilot';
import { PIC_READABLE } from '../components/design/fit';

/** A picture lower than this on screen is too small to read (pt), or shrunk below this share of its full size. */
const SMALL_PIC_PT = PIC_READABLE;
const SMALL_ART = 0.6;
const smallPic = (r: AuditRow) => r.pic > 0 && (r.pic < SMALL_PIC_PT || r.art < SMALL_ART);
/** Owner, 17 Dec 2026: no cut text. On the web a text the screen cuts ends in “…” (one line) or has more lines than it may
 *  show; a text that is cut on the web is too long for its place on the phone too (there it shrinks or ends in “…”). */
const cutTexts = (): string[] => {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return [];
  const root = document.getElementById('fit-lesson'); if (!root) return [];
  const out: string[] = [];
  root.querySelectorAll('[dir="auto"]').forEach(e => {
    const el = e as HTMLElement; if (!el.offsetParent) return;
    const st = getComputedStyle(el) as CSSStyleDeclaration & { webkitLineClamp?: string };
    const oneLine = st.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1;
    const lines = Boolean(st.webkitLineClamp && st.webkitLineClamp !== 'none') && el.scrollHeight > el.clientHeight + 1;
    if (oneLine || lines) out.push((el.innerText || el.textContent || '').replace(/\s+/g, ' ').slice(0, 40));
  });
  return out;
};
const bad = (r: AuditRow) => r.over > 0 || r.scroll || smallPic(r) || Boolean(r.cut?.length);

export default function AuditScreen() {
  const router = useRouter(); const insets = useSafeAreaInsets(); const { width, height } = useWindowDimensions();
  const params = useLocalSearchParams<{ from?: string; to?: string; tasks?: string; pending?: string }>();
  const { runs, total, unknown, lessons } = useMemo(() => {
    const pend = Platform.OS === 'web' && params.pending === '1';
    const source = pend ? pendingDesignLessons() : designLessons;
    // The overrides a learner does not see yet: their unit is switched off, or they wait for the owner.
    const pendingIds = Object.entries(SCREEN_OVERRIDES).flatMap(([u, l]) => Object.keys(l).filter(id => !SCREENS_ON[+u] || SCREENS_WAITING.has(id)));
    const all = source.flatMap(l => {
      const hasReview = l.cards.some(c => 'review' in c && Boolean((c as { review?: unknown }).review));
      return [{ lesson: l, variant: 'main' as const }, ...(hasReview ? [{ lesson: l, variant: 'review' as const }] : [])];
    });
    const from = Number(params.from ?? 0) || 0, to = params.to ? Number(params.to) : all.length;
    // The selective check: the lessons whose cards or pool hold one of the tasks.
    const wanted = Platform.OS === 'web' && params.tasks ? params.tasks.split(',').filter(Boolean) : pend ? pendingIds : undefined;
    const ids = (l: (typeof designLessons)[number]) => [...l.cards, ...(l.pool ?? [])].map(c => c.id);
    const unknown = wanted ? wanted.filter(t => !source.some(l => ids(l).includes(t))) : [];
    const picked = wanted ? all.filter(r => ids(r.lesson).some(t => wanted.includes(t))) : all;
    return { runs: Platform.OS === 'web' ? picked.slice(from, to) : all, total: picked.length, unknown, lessons: [...new Set(picked.map(r => r.lesson.id))] };
  }, [params.from, params.to, params.tasks, params.pending]);
  const [at, setAt] = useState(0);
  const [checked, setChecked] = useState(0);
  const [rows, setRows] = useState<AuditRow[]>([]);
  const [stopped, setStopped] = useState(false);
  const restart = () => { setAt(0); setChecked(0); setRows([]); setStopped(false); };
  const running = !stopped && at < runs.length;
  // Browser runs (scripts/audit-fit.cjs) read the result from here.
  useEffect(() => {
    if (Platform.OS === 'web') (globalThis as { __fitAudit?: unknown }).__fitAudit = { done: !running, runs: runs.length, total, unknown, lessons, checked, rows, width, height };
  }, [running, runs.length, total, unknown, lessons, checked, rows, width, height]);

  if (running) {
    const run = runs[at];
    return <View style={{ flex: 1 }} nativeID="fit-lesson">
      <DesignLesson key={`${at}-${run.lesson.id}-${run.variant}`} source={run.lesson} audit={{
        variant: run.variant,
        onCard: raw => { const cut = cutTexts(); const row = cut.length ? { ...raw, cut } : raw; setChecked(n => n + 1); if (bad(row)) setRows(r => [...r, row]); },
        onDone: () => setAt(a => a + 1),
      }} />
      <View style={[s.bar, { top: insets.top + 4 }]}>
        <Text style={s.barText}>Yoxlanılır {at + 1}/{runs.length} · {checked} ekran · {rows.filter(r => r.over > 0 || r.scroll).length} sığmır · {rows.filter(smallPic).length} kiçik şəkil · {rows.filter(r => r.cut?.length).length} kəsik mətn</Text>
        <Pressable accessibilityRole="button" onPress={() => setStopped(true)} hitSlop={8}><Text style={s.stop}>Dayandır</Text></Pressable>
      </View>
    </View>;
  }

  return <View style={[s.page, { paddingTop: insets.top + 12 }]}>
    <Text style={s.h1}>Ekran yoxlaması</Text>
    <Text style={s.meta}>{stopped ? 'Dayandırıldı. ' : ''}{checked} ekran yoxlandı · ekran {Math.round(width)}×{Math.round(height)} pt</Text>
    {(() => { const over = rows.filter(r => r.over > 0 || r.scroll).length, small = rows.filter(smallPic).length; return <Text style={[s.summary, { color: rows.length ? '#B91C1C' : '#15803D' }]}>
      {rows.length ? [over ? `${over} ekran sığmır` : '', small ? `${small} ekranda şəkil kiçikdir (${SMALL_PIC_PT} pt-dən az və ya ${Math.round(SMALL_ART * 100)}%-dən kiçik)` : ''].filter(Boolean).join(' · ') : 'Bütün ekranlar sığır, şəkillər normal ölçüdədir'}</Text>; })()}
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: 8, paddingBottom: 16 }}>
      {rows.map((r, i) => <View key={i} style={s.row}>
        <Text style={s.rowTitle}>Bölmə {r.unit} · {r.lesson} · №{r.number}{r.variant === 'review' ? ' (2-ci variant)' : ''}</Text>
        <Text style={s.rowText}>{r.title}</Text>
        <Text style={s.rowNote}>{[r.over > 0 ? `${r.over} pt artıq` : r.scroll ? '' : '', r.scroll ? 'sürüşür' : r.over > 0 ? 'kəsilir' : '', r.snug ? 'sıx' : '', r.dense ? 'yığcam' : '', r.pic > 0 ? `şəkil ${r.pic} pt · ${Math.round(r.art * 100)}%${smallPic(r) ? ' (kiçik)' : ''}` : '', r.cut?.length ? `kəsik mətn: ${r.cut.join(' | ')}` : '', !r.done ? 'ölçü bitmədi' : ''].filter(Boolean).join(' · ')}</Text>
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
