// V2 R1 “Hara / hansı” — a photo post with comments (Faza 2, package B; pilot d8_c13). Reading only (R1 rule): nothing
// is heard before the answer. Someone put a photo in the chat; three comments stand under it; their reply waits at the
// bottom. The learner taps the comment the reply belongs to: the reply moves under it (tap another comment: it moves
// there). One reply, three places — graded as a choice of the comment (gradeChoice), like R1 “Cavabsız qalan”.
//  • The photo is the shared library's art only (AGENTS 24): a place (bg_party_room / bg_cafe_counter) with two of the
//    R1 guests' waist-up figures standing in front of it, cut by the photo's own lower edge (a photo's frame — nothing
//    floats). The photo shrinks first (rule 9); the comments and the reply keep their size.
//  • A comment carries its writer's name (no face circle: the course has no chat face for every one of them, and a
//    grey circle is not allowed — AGENTS 25); the poster's own portrait is in the post's header.
import { Image } from 'expo-image';
import { useContext } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../AppText';
import type { ChoiceTask, Who } from '../../../data/designLessonTypes';
import { TABLE_PLACE } from '../../../data/screens/tableArt';
import { ART_MIN, useArtFit, useArtLayout } from '../fit';
import { DenseFit } from '../parts';
import { Avatar } from '../TaskScreens';
import { d } from '../theme';

/** The photo's places and the people in it (the R1 guests' figures, 388×545 each, waist-up). `party_group` is a whole
 *  photo with its people in it (the owner's party_photo, 1024×683: İlora, Lamir and the young man with curly hair) —
 *  no figure stands over it. */
const PLACE = { party: require('../../../../assets/screens/r1/bg_party_room.webp'), cafe: TABLE_PLACE.cafe, party_group: require('../../../../assets/art/scenes/party_photo.webp') } as const;
/** Where the photo is cut when the box is wider than it: the places keep their upper part; the group photo keeps the
 *  faces (their middle stands at ≈ 25 % of its height). */
const PLACE_AT: Record<keyof typeof PLACE, string> = { party: '18%', cafe: '18%', party_group: '22%' };
const FIGURE = {
  curly: require('../../../../assets/screens/r1/curly_neutral.webp'),
  glasses: require('../../../../assets/screens/r1/glasses_neutral.webp'),
  bun: require('../../../../assets/screens/r1/bun_neutral.webp'),
} as const;
export type PostPlace = keyof typeof PLACE;
export type PostFigure = keyof typeof FIGURE;
const FIG_RATIO = 388 / 545;
/** The photo at art 1 and its smallest, the last resort (the face stays readable: a head ≈ 30 % of the figure). */
const PHOTO_H = 200, PHOTO_MIN = 80;
/** Each figure is FIG_SHARE of the photo's height; their centres stand at these shares of its width. */
const FIG_SHARE = 0.92, FIG_AT: Record<number, number[]> = { 1: [0.5], 2: [0.36, 0.64] };

const nameColor = (who: Who) => who === 'G' ? d.purple : who === 'B' ? d.orangeText : d.slate;

function Photo({ place, people }: { place: PostPlace; people: PostFigure[] }) {
  const art = useArtFit(); const onArt = useArtLayout();
  const h = Math.max(PHOTO_MIN, Math.round(PHOTO_H * Math.max(art, ART_MIN)));
  const figH = h * FIG_SHARE, figW = figH * FIG_RATIO;
  return <View onLayout={onArt} style={[p.photo, { height: h }]} accessibilityRole="image" accessibilityLabel="Şəkil">
    <Image source={PLACE[place]} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition={{ top: PLACE_AT[place] }} accessible={false} />
    {people.map((f, i) => <View key={f} style={{ position: 'absolute', bottom: 0, height: figH, width: figW, left: `${(FIG_AT[people.length]?.[i] ?? 0.5) * 100}%`, marginLeft: -figW / 2 }}>
      <Image source={FIGURE[f]} style={StyleSheet.absoluteFill} contentFit="contain" contentPosition="bottom" accessible={false} />
    </View>)}
  </View>;
}

/** `choice` = the comment the reply sits under (''), `shown` = the comments still on (Kömək), `mark` the check's verdict
 *  on the placed reply, `rightMark` the right comment (outlined after a practice miss / a wrong answer with no practice). */
export function PostReplyBoard({ task, choice, onPick, shown, mark, rightMark, disabled }: {
  task: ChoiceTask; choice: string; onPick: (v: string) => void; shown: string[]; mark?: 'correct' | 'wrong'; rightMark?: string; disabled?: boolean;
}) {
  const dense = useContext(DenseFit);
  const chat = task.chatPick!; const post = chat.post!; const reply = chat.reply!;
  // The writer's name stands before the words on the same line (screen audit 19 Dec 2026: two-line rows left the photo
  // 96 pt on a 375×667 phone).
  const replyBubble = (placed: boolean) => <View style={[p.reply, p.inline, placed && p.replyPlaced, placed && mark === 'correct' && p.right, placed && mark === 'wrong' && p.wrong]}
    accessibilityLabel={`${reply.name}: ${reply.text}`}>
    <Text style={[p.from, { color: nameColor(reply.from) }]}>{reply.name}</Text>
    <Text style={[p.text, dense && p.textDense]}>{reply.text}</Text>
    {placed && mark ? <View style={[p.tick, mark === 'wrong' && { backgroundColor: d.red }]}><Text style={p.tickText}>{mark === 'wrong' ? '✕' : '✓'}</Text></View> : null}
  </View>;
  return <View style={[p.card, dense && { padding: 8, gap: 6 }]}>
    <View style={p.head}>
      <Avatar who={post.from} size={30} />
      <Text style={p.headName}>{post.name}</Text>
      <Text style={p.headSub}>{chat.group} · {chat.members} nəfər</Text>
    </View>
    <Photo place={post.photo} people={post.people} />
    <View style={{ gap: dense ? 4 : 6 }}>
      {chat.lines.map(l => {
        const on = shown.includes(l.text); const here = choice === l.text;
        return <View key={l.text} style={{ gap: 4 }}>
          <Pressable accessibilityRole="button" accessibilityLabel={`Şərh. ${l.name}: ${l.text}`} accessibilityState={{ selected: here, disabled: disabled || !on }}
            disabled={disabled || !on} onPress={() => onPick(here ? '' : l.text)}
            style={[p.comment, p.inline, dense && { paddingVertical: 5 }, here && p.commentOn, rightMark === l.text && !here && p.commentRight, !on && { opacity: .35 }]}>
            <Text style={[p.from, { color: nameColor(l.from) }]}>{l.name}</Text>
            <Text style={[p.text, dense && p.textDense]}>{l.text}</Text>
          </Pressable>
          {here ? <View style={p.thread}>{replyBubble(true)}</View> : null}
        </View>;
      })}
    </View>
    {/* The reply's waiting place: it stays here (dashed) until it is put under a comment. */}
    {choice ? null : <View style={p.dock}>{replyBubble(false)}</View>}
  </View>;
}

const p = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 22, padding: 10, gap: 8, borderWidth: 1, borderColor: '#E4E1EE', shadowColor: d.shadow, shadowOpacity: .08, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headName: { fontSize: 16, fontWeight: '800', color: d.ink },
  headSub: { fontSize: 13, fontWeight: '700', color: d.inkSoft, flexShrink: 1 },
  photo: { borderRadius: 16, overflow: 'hidden', backgroundColor: '#F1E3D3' },
  comment: { backgroundColor: '#F6F4FB', borderRadius: 16, paddingVertical: 7, paddingHorizontal: 12, borderWidth: 2, borderColor: 'transparent' },
  commentOn: { borderColor: d.purple, backgroundColor: d.purpleSoft },
  commentRight: { borderColor: d.green, borderStyle: 'dashed' },
  from: { fontSize: 13, lineHeight: 17, fontWeight: '800' },
  text: { fontSize: 17, lineHeight: 23, fontWeight: '700', color: d.ink, flexShrink: 1 },
  textDense: { lineHeight: 21 },
  thread: { marginLeft: 28, borderLeftWidth: 2, borderLeftColor: '#E4E1EE', paddingLeft: 8 },
  reply: { alignSelf: 'flex-start', backgroundColor: '#fff', borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12, borderWidth: 2, borderColor: d.violetLight, borderStyle: 'dashed' },
  replyPlaced: { borderStyle: 'solid', borderColor: d.purple },
  right: { borderColor: d.green, backgroundColor: d.greenSoft },
  wrong: { borderColor: d.red, backgroundColor: d.redSoft },
  dock: { alignItems: 'center' },
  inline: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  tick: { position: 'absolute', right: -8, top: -8, width: 22, height: 22, borderRadius: 11, backgroundColor: d.purple, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  tickText: { color: '#fff', fontSize: 12, fontWeight: '900', lineHeight: 14 },
});
