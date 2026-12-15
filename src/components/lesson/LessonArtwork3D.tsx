import { StyleSheet, View } from 'react-native';
import { Text } from '../AppText';
import { lessonTheme as t } from '../../constants/lessonTheme';
import type { LessonArtworkKind } from '../../utils/lessonArtwork';

// 15 Dec 2026 (owner): no 3D art in the app. The 3D pictures were deleted; the board is drawn in code and the
// cards show only their text (no empty frame). The file name stays so the screens that import it need no change.
export function TeacherBoard3D({ text, correction = false }: { text: string; correction?: boolean }) {
  return <View style={s.board}>
    <Text style={[s.boardLabel, correction && { color: '#FFD39A' }]} maxFontSizeMultiplier={1.3}>{correction ? 'SƏHVİ TAP' : 'BİRFOX İLƏ MƏŞQ'}</Text>
    <Text style={[s.chalk, text.length > 40 && s.smallChalk]} maxFontSizeMultiplier={1.3} adjustsFontSizeToFit minimumFontScale={0.8} numberOfLines={4}>{text}</Text>
  </View>;
}

// No timers, frame loops, video or network image URLs.
export default function LessonArtwork3D({ kind, boardText = '', correction = false }: {
  kind: LessonArtworkKind; boardText?: string; correction?: boolean;
}) {
  if (kind === 'board') return <TeacherBoard3D text={boardText} correction={correction} />;
  if (kind === 'conversation') return null;
  if (kind === 'listening') return <View style={s.card}>
    <View style={s.copy}><Text style={s.title}>Bir səs, üç səhnə</Text><Text style={s.subtitle}>Dinlə və günün vaxtını seç.</Text></View>
  </View>;
  if (kind === 'identity') return <View style={s.card}>
    <View style={s.copy}><Text style={s.eyebrow}>İLK TANIŞLIQ</Text><Text style={s.title}>Özünü təqdim et</Text><Text style={s.subtitle}>Adınla başlayan kiçik bir söhbət.</Text></View>
  </View>;
  return <View style={s.card}>
    <View style={s.copy}><Text style={s.eyebrow}>SÖHBƏTİN DAVAMI</Text><Text style={s.title}>Söz indi səndədir</Text><Text style={s.subtitle}>Qarşı tərəfə uyğun cavab hazırla.</Text></View>
  </View>;
}

const s = StyleSheet.create({
  board: { width: '100%', minHeight: 150, marginBottom: 14, borderRadius: 20, borderWidth: 5, borderColor: '#4A3424', backgroundColor: '#1D3B33', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 14 },
  boardLabel: { color: '#B9DACA', fontSize: 8, fontWeight: '700', letterSpacing: 0.7, marginBottom: 9, textAlign: 'center' },
  chalk: { color: '#F4F4DD', fontSize: 20, lineHeight: 27, fontWeight: '700', textAlign: 'center', flexShrink: 1 },
  smallChalk: { fontSize: 15, lineHeight: 20 },
  copy: { flex: 1, minWidth: 0 }, title: { color: t.text, fontSize: 18, lineHeight: 24, fontWeight: '800' },
  subtitle: { color: t.muted, fontSize: 12, lineHeight: 18, marginTop: 7 },
  eyebrow: { color: t.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1, marginBottom: 6 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 24, backgroundColor: '#19172D', borderWidth: 1, borderColor: '#3D3157', marginBottom: 18 },
});
