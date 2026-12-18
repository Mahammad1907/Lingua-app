// “Şəkil göndərdi” (26 Nov 2026, user): the photo a task talks about is shown as a chat photo card. Until the real
// pictures are added, the photo area is an empty frame (code-drawn people were rejected). `shows` says what goes there.
import { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../AppText';
import type { PhotoSpec } from '../../data/designLessonTypes';
import { nameSlot, SnugFit } from './parts';
import { Avatar } from './TaskScreens';
import { ArtFit, useArtLayout } from './fit';
import { d, font } from './theme';

export function PhotoCard({ photo }: { photo: PhotoSpec }) {
  // A picture like any other (17 Dec 2026, 360×640): it shrinks with the screen's picture step (ArtFit), never below ART_MIN.
  const art = useContext(ArtFit); const onArt = useArtLayout();
  // Snug (17 Dec 2026, 360×640: the photo the task asks about fell to 105 pt): the frame around it gets lower, so the photo keeps ≥ 120 pt.
  const snug = useContext(SnugFit);
  return <View style={[s.card, snug && { padding: 6, gap: 4 }]} accessibilityLabel={`Şəkil: ${nameSlot(photo.shows)}`}>
    <View style={s.head}>
      <Avatar who={photo.who ?? 'other'} size={snug ? 24 : 30} />
      <Text style={s.from} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>{nameSlot(photo.from)}</Text>
    </View>
    <View onLayout={onArt} style={[s.photo, { height: Math.round(PHOTO_H * art) }]}><Text style={s.wait}>Şəkil burada olacaq</Text></View>
  </View>;
}

const PHOTO_H = 150;
const s = StyleSheet.create({
  card: { alignSelf: 'center', width: '78%', maxWidth: 320, backgroundColor: '#fff', borderRadius: 22, padding: 10, gap: 8,
    shadowColor: '#5B4B9A', shadowOpacity: .1, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 },
  from: { flex: 1, color: d.title, fontSize: 15, ...font.extrabold },
  wait: { color: '#9AA0B2', fontSize: 13, ...font.bold },
  photo: { borderRadius: 16, backgroundColor: '#EEF0F5', borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#D5D8E2', alignItems: 'center', justifyContent: 'center' },
});
