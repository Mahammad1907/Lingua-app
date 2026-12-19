// “Şəkil göndərdi” (26 Nov 2026, user): the photo a task talks about is shown as a chat photo card. Until the real
// pictures are added, the photo area is an empty frame (code-drawn people were rejected). `shows` says what goes there.
import { useContext, useId } from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '../AppText';
import type { PhotoSpec } from '../../data/designLessonTypes';
import { nameSlot, SnugFit } from './parts';
import { Avatar } from './TaskScreens';
import { ArtFit, ArtReport, useArtLayout } from './fit';
import { d, font } from './theme';
import { PHOTO_ART, type PhotoArt } from '../../data/screens/photoArt';

export function PhotoCard({ photo, mine, grow = 0 }: { photo: PhotoSpec; /** V2 W1.sekil: the learner sent it */ mine?: boolean;
  /** V2 W1.sekil (Faza 2): free screen height the photo takes on top of its size (at most PHOTO_GROW, see below). */ grow?: number }) {
  // A picture like any other (17 Dec 2026, 360×640): it shrinks with the screen's picture step (ArtFit), never below ART_MIN.
  const art = useContext(ArtFit); const onArt = useArtLayout();
  // The grown photo still reports its art-1 height (PHOTO_H): the added height is the screen's pad, not the picture's size.
  const report = useContext(ArtReport); const key = useId();
  // Snug (17 Dec 2026, 360×640: the photo the task asks about fell to 105 pt): the frame around it gets lower, so the photo keeps ≥ 120 pt.
  const snug = useContext(SnugFit);
  // V2 W1.sekil (Faza 2): the learner's own picture in the chat — on the right like their messages, no sender row.
  const pic = photo.art && photo.art in PHOTO_ART ? PHOTO_ART[photo.art as PhotoArt] : undefined;
  if (pic && mine) return <View style={[s.mine, snug && { padding: 4 }]} accessibilityLabel={`Sənin şəklin: ${nameSlot(photo.shows)}`}>
    <View onLayout={report ? () => report(key, PHOTO_H) : undefined} style={[s.pic, { height: Math.round(PHOTO_H * art) + Math.max(0, Math.floor(grow)) }]}>
      <Image source={pic.src} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: pic.top }} />
    </View>
  </View>;
  return <View style={[s.card, snug && { padding: 6, gap: 4 }]} accessibilityLabel={`Şəkil: ${nameSlot(photo.shows)}`}>
    <View style={s.head}>
      <Avatar who={photo.who ?? 'other'} size={snug ? 24 : 30} />
      <Text style={s.from} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>{nameSlot(photo.from)}</Text>
    </View>
    {pic ? <View onLayout={onArt} style={[s.pic, { height: Math.round(PHOTO_H * art) }]}>
      <Image source={pic.src} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ left: '50%', top: pic.top }} /></View>
      : <View onLayout={onArt} style={[s.photo, { height: Math.round(PHOTO_H * art) }]}><Text style={s.wait}>Şəkil burada olacaq</Text></View>}
  </View>;
}

const PHOTO_H = 150;
/** V2 W1.sekil: how much the learner's photo may grow into free height (owner via Codex, 19 Dec 2026: a small photo in a big
 *  empty chat). 150 + 60 = 210 pt at most: a landscape frame (taller ones showed mostly the floor); the pictures are 1024 px wide, so even the widest frame (340 pt) keeps 3 px/pt. */
export const PHOTO_GROW = 60;
const s = StyleSheet.create({
  card: { alignSelf: 'center', width: '78%', maxWidth: 320, backgroundColor: '#fff', borderRadius: 22, padding: 10, gap: 8,
    shadowColor: '#5B4B9A', shadowOpacity: .1, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 },
  from: { flex: 1, color: d.title, fontSize: 15, ...font.extrabold },
  wait: { color: '#9AA0B2', fontSize: 13, ...font.bold },
  // The learner's own picture: the chat's sent-message purple as its frame, right-aligned like their bubbles.
  mine: { alignSelf: 'flex-end', width: '86%', maxWidth: 340, backgroundColor: d.purple, borderRadius: 20, borderBottomRightRadius: 6, padding: 5 },
  pic: { borderRadius: 16, overflow: 'hidden', backgroundColor: d.purpleSoft },
  photo: { borderRadius: 16, backgroundColor: '#EEF0F5', borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#D5D8E2', alignItems: 'center', justifyContent: 'center' },
});
