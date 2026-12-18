// V2 R1 “Oxu və et” boards (pilot, 16 Dec 2026). Mockup: docs/ekran-v2/vizual/v3/R1.html (frames R1_01–R1_14, R1_20),
// plan v3/R1_plan.md. Reading only: nothing here is read aloud before the answer (R1 rule), so no onSay.
// Tap a note, then a guest (Codex Q9: tap-tap is the main way for the pilot; dragging is not built yet).
import { Image } from 'expo-image';
import { useContext, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { Text } from '../../AppText'; // system font size capped (MAX_FONT_SCALE), as on every lesson screen
import type { ChoiceTask, DragTask, Guest, Who } from '../../../data/designLessonTypes';
import { ART_MIN, useArtFit, useArtLayout } from '../fit';
import { DenseFit } from '../parts';
import { Avatar } from '../TaskScreens';
import { R1_PROPS } from '../../../data/screens/tableArt';
import { d, scene } from '../theme';
import { practiceOrder } from './practice';

const ART = {
  room: require('../../../../assets/screens/r1/bg_party_room.webp'),
  curly: require('../../../../assets/screens/r1/curly_neutral.webp'),
  glasses: require('../../../../assets/screens/r1/glasses_neutral.webp'),
  bun: require('../../../../assets/screens/r1/bun_talk.webp'),
  bag: require('../../../../assets/screens/r1/backpack.webp'),
  sticky: require('../../../../assets/screens/r1/sticky_note.webp'),
  // The pink note: the same sticky-note drawing, recoloured (scripts/build-table-art.py) — no code-drawn paper (AGENTS 24).
  pink: require('../../../../assets/screens/r1/sticky_note_pink.webp'),
  torn: require('../../../../assets/screens/r1/note_torn.webp'),
  pin: require('../../../../assets/screens/r1/pushpin.webp'),
};
// Paper of each note, in chip order (mockup: yellow sticky, torn white page, pink sticky).
const PAPER = ['sticky', 'torn', 'pink'] as const;
const TILT = ['-4deg', '3deg', '-2deg'];
/** Every guest is one crop of their Paket 1 HD pose at one scale (scripts/build-table-art.py R1_GUEST_CROP): 388×545. */
const FIG_RATIO = 388 / 545;
/** The pin (cut/pushpin.webp, 72×104): drawn PIN_W wide; its needle's tip (column 0.093, the last row) pierces the note
 *  PIN_IN below the paper's top edge, at the note's middle. */
const PIN_W = 18, PIN_H = PIN_W * 104 / 72, PIN_TIP_X = 0.093, PIN_IN = 5;
/** The blank name badge on the glasses guest's chest (N6 name_tag_blank): BADGE_W pt wide. */
const BADGE_W = 24;
/** The phone's body (N8 phone_frame, three parts: R1_PROPS.phone) round the chat: as wide as the phone, its pixels → pt by
 *  that width; the chat sits PHONE_TUCK pt under the body's inner edge all round (no gap at the round corners). */
const PHONE = R1_PROPS.phone, PHONE_TUCK = 2;

/** Full height of the scene at art 1 (guests strip + cork board); it shrinks with the picture factor like every picture. */
const SCENE_H = 350;
/** The guest card (STRIP) and, above it, the caption row (CAP_H: the name tag or the speech bubble, two lines of 13 pt at
 *  most — owner, 18 Dec 2026, rule 25: they covered the guest's hair and, on a 360 pt phone, the face). The guest is drawn
 *  FIG_H tall whatever the card's height (388×545 at 3 px/pt, scripts/build-table-art.py). */
const STRIP = 92, CAP_H = 36, CAP_GAP = 4, STRIP_ALL = CAP_H + CAP_GAP + STRIP, FIG_H = 1.85 * 98;
/** Smallest scene: guests strip + a board that still holds the notes with readable text (review, 16 Dec 2026; 280 since
 *  the handed notes got their own row, 18 Dec 2026). */
const MIN_H = 310;
/** A handed note (owner, 18 Dec 2026 — rule 25: it covered the guest's chin and chest): it hangs just under the guest's
 *  card (HELD_TOP below the strip), never over the picture, HELD_W wide; the board's notes start under that row (NOTES_TOP),
 *  so a handed note and a note still on the board never overlap (the board's upper notes sit a further 20 pt down: their
 *  pin, PIN_H − PIN_IN above the paper, stays under the handed row). */
const HELD_W = 70, HELD_TOP = 3, HELD_H = Math.ceil(HELD_W * 306 / 320), NOTES_TOP = STRIP_ALL + HELD_TOP + HELD_H + 4, NOTE_STEP = 20;
/** After the check, with every note handed (coordinator, 18 Dec 2026 — rule 9: on a 360×640 phone the result state
 *  scrolled 28 pt): the board's row holds only empty places, so it goes — the scene ends DONE_PAD under the handed notes.
 *  The guests and their notes stay where they were (the scene keeps its top); only the empty cork below goes. */
const DONE_PAD = 10, DONE_H = NOTES_TOP + DONE_PAD;

function Paper({ kind, width, children }: { kind: typeof PAPER[number]; width: number; children: React.ReactNode }) {
  const h = kind === 'torn' ? width * 271 / 320 : width * 306 / 320;
  return <View style={{ width, height: h }}>
    <Image source={ART[kind]} style={StyleSheet.absoluteFill} contentFit="contain" />
    {children}
  </View>;
}

function NoteText({ text, size }: { text: string; size: number }) {
  return <View style={[StyleSheet.absoluteFill, n.noteTextBox]}><Text style={[n.noteText, { fontSize: size, lineHeight: size + 4 }]}>{text}</Text></View>;
}

function GuestCard({ guest, label, height, children, zone, mark, faded, onPress }: {
  guest: Guest; label: string; height: number; children?: React.ReactNode; zone: boolean; mark?: 'correct' | 'wrong'; faded?: boolean; onPress?: () => void;
}) {
  const figH = FIG_H;
  const caption = guest.says ? <View style={n.says}><Text style={n.saysText}>{guest.says}</Text></View>
    : label && !guest.blankBadge ? <Text style={n.name}>{label}</Text> : null;
  return <>
  <View style={n.caption}>{caption}</View>
  <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={!onPress} onPress={onPress}
    style={[n.guest, { height }, zone && n.zone, mark === 'correct' && n.right, mark === 'wrong' && n.wrong, faded && { opacity: .55 }]}>
    <View style={n.guestClip}>
      {/* The doorway (N5, owner's drawing): the code keeps only its light — dimmer for a guest who comes in from the night. */}
      {guest.door ? <Image source={R1_PROPS.door} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} /> : null}
      {guest.door === 'in' ? <View style={[StyleSheet.absoluteFill, { backgroundColor: scene.doorShade, opacity: scene.doorInDim }]} /> : null}
      <View style={[n.figure, { height: figH, width: figH * FIG_RATIO }]}>
        <Image source={ART[guest.art]} style={StyleSheet.absoluteFill} contentFit="contain" />
        {guest.blankBadge ? <Image source={R1_PROPS.badge} style={[n.badge, { height: BADGE_W * R1_PROPS.badgeRatio }]} contentFit="contain" accessible={false} /> : null}
      </View>
      {guest.door ? <Image source={ART.bag} style={n.bag} contentFit="contain" /> : null}
    </View>
    {children}
  </Pressable>
  </>;
}

/** R1 “Kimə?”: notes on a cork board, guests above. placed = guest id → note. `fixed`: Kömək handed this guest its
 *  note (locked, ✓, the guest fades). `meanings`: Kömək step 3, each note's meaning under it on the board (no sound —
 *  R1 reads nothing aloud before the answer). `mixed`: the practice try puts the notes back in a new order. */
export function NotesBoard({ task, placed, onChange, marks, disabled, fixed, meanings, mixed }: {
  task: DragTask; placed: Record<string, string>; onChange: (next: Record<string, string>) => void; marks?: Record<string, 'correct' | 'wrong'>; disabled?: boolean;
  fixed?: string; meanings?: Record<string, string>; mixed?: boolean;
}) {
  const art = useArtFit(); const onArt = useArtLayout(); const dense = useContext(DenseFit);
  const [selected, setSelected] = useState('');
  const [width, setWidth] = useState(0);
  // Pictures shrink first (rule 9), but never below the size where three notes still fit on the board under the guests.
  const heldOf = (note: string) => Object.entries(placed).find(([, v]) => v === note)?.[0];
  const done = Boolean(disabled) && task.chips.every(c => heldOf(c));
  const height = done ? DONE_H : Math.max(MIN_H, Math.round(SCENE_H * Math.max(art, ART_MIN)));
  // Done, its height is fixed (not the pictures' to shrink): out of the fitting, as a face with the keyboard up.
  useEffect(() => { if (done) onArt?.({ nativeEvent: { layout: { height: 0 } } } as LayoutChangeEvent); }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  const board = height - STRIP_ALL - 12;
  const noteW = Math.min(98, Math.round(board * 0.5), Math.floor((height - 6 - NOTES_TOP - NOTE_STEP) / 0.96));
  // Kömək may hand over the very note that is lifted: drop the lift, so it cannot be taken off the locked guest (review).
  // (React's “state from a changed prop” pattern, not an effect: no extra render pass.)
  const [lockedFor, setLockedFor] = useState(fixed);
  if (lockedFor !== fixed) { setLockedFor(fixed); setSelected(''); }
  const give = (guest: string) => {
    if (guest === fixed) return;
    if (selected && fixed && selected === placed[fixed]) { setSelected(''); return; } // the locked guest's note stays
    if (!selected) {
      // Tap a handed note: it goes back to the board.
      if (placed[guest]) { const { [guest]: _gone, ...rest } = placed; onChange(rest); }
      return;
    }
    const rest = Object.fromEntries(Object.entries(placed).filter(([k, v]) => k === fixed || (v !== selected && k !== guest)));
    onChange({ ...rest, [guest]: selected }); setSelected('');
  };
  const guests = task.people.map(p => ({ ...p, guest: task.guests?.[p.id] })).filter(p => p.guest);
  return <View onLayout={e => { if (!done) onArt?.(e); setWidth(e.nativeEvent.layout.width); }} style={[n.scene, { height }]}>
    <Image source={ART.room} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top" />
    {/* The cork board (N4, owner's drawing; its wooden frame along the top). */}
    <View style={[n.board, { top: STRIP_ALL + 12 }]}><Image source={R1_PROPS.cork} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top" accessible={false} /></View>
    {/* The strip holds the handed-notes row too (a note outside its parent's box could not be tapped on Android). */}
    <View pointerEvents="box-none" style={[n.strip, { height: NOTES_TOP - 6, gap: dense ? 6 : 8 }]}>
      {guests.map(p => {
        const note = placed[p.id]; const i = task.chips.indexOf(note);
        return <View key={p.id} pointerEvents="box-none" style={n.col}>
          <GuestCard guest={p.guest!} label={p.label ?? ''} height={STRIP} zone={Boolean(selected) && !disabled && p.id !== fixed} mark={marks?.[p.id]} faded={p.id === fixed}
            onPress={disabled || p.id === fixed ? undefined : () => give(p.id)} />
          {/* The handed note is a target too (Codex R1 risk 3): its whole visible part takes it back, or takes the lifted note. */}
          {note ? <Pressable accessibilityRole="button" accessibilityLabel={`${p.label ?? ''}: ${note}`} accessibilityHint={p.id === fixed ? undefined : 'Qeydi geri götür'}
            disabled={disabled || p.id === fixed} onPress={() => give(p.id)} style={[n.held, { top: STRIP_ALL + HELD_TOP, transform: [{ rotate: TILT[i] ?? '0deg' }] }]}>
            <Paper kind={PAPER[i] ?? 'sticky'} width={HELD_W}><NoteText text={note} size={14} /></Paper>
            {p.id === fixed ? <View style={[n.tick, { right: -6, top: -6 }]}><Text style={n.tickText}>✓</Text></View> : null}
          </Pressable> : null}
        </View>;
      })}
    </View>
    {/* box-none: the empty parts of the board row must not swallow a tap on a handed note above it (its lower part
        reaches into this row — Codex R1 risk 3, seen in the browser 16 Dec 2026). */}
    {done ? null : <View pointerEvents="box-none" style={[n.notes, { top: NOTES_TOP, bottom: 6 }]}>
      {(mixed ? practiceOrder(task.chips) : task.chips).map((c, at) => {
        const i = task.chips.indexOf(c); // the paper stays with its note; only the place on the board changes
        const given = Boolean(heldOf(c));
        const odd = at % 2 === 0;
        return <View key={c} pointerEvents="box-none" style={[n.noteCol, { justifyContent: odd ? 'flex-start' : 'flex-end', paddingTop: odd ? NOTE_STEP : 0 }]}>
          {given ? <View style={[n.spot, { width: noteW, height: noteW * 0.9 }]} />
            : <Pressable accessibilityRole="button" accessibilityLabel={`Qeyd: ${c}`} accessibilityState={{ selected: selected === c, disabled }} disabled={disabled}
              onPress={() => setSelected(v => v === c ? '' : c)}
              style={[n.note, { transform: [{ rotate: selected === c ? '0deg' : TILT[i] ?? '0deg' }, { scale: selected === c ? 1.06 : 1 }] }, selected === c && n.lift]}>
              <Image source={ART.pin} style={[n.pin, { width: PIN_W, height: PIN_H, top: PIN_IN - PIN_H, marginLeft: -PIN_TIP_X * PIN_W }]} contentFit="contain" />
              <Paper kind={PAPER[i] ?? 'sticky'} width={noteW}><NoteText text={c} size={noteW < 84 || (width && width < 330) ? 15 : 18} /></Paper>
              {meanings?.[c] ? <View style={n.meaning}><Text style={n.meaningText} numberOfLines={2}>{meanings[c]}</Text></View> : null}
            </Pressable>}
        </View>;
      })}
    </View>}
  </View>;
}

const nameColor = (who: Who) => who === 'G' ? d.purple : who === 'B' ? d.orangeText : d.slate;

/** R1 “Cavabsız qalan”: a group chat on a phone lying on the desk; tap the message. `shown` = the options still on (Kömək). */
export function ChatPickBoard({ task, choice, onPick, shown, mark, disabled }: {
  task: ChoiceTask; choice: string; onPick: (v: string) => void; shown: string[]; mark?: 'correct' | 'wrong'; disabled?: boolean;
}) {
  const dense = useContext(DenseFit);
  const [devW, setDevW] = useState(0);
  const chat = task.chatPick!;
  // The body's pixels in pt: as wide as the phone (measured; 300 until then — it is laid out once before it is shown).
  const k = (devW || 300) / PHONE.w;
  return <View style={[n.desk, dense && { padding: 6 }]}>
    {/* The desk (N7) and the phone's body (N8): the owner's drawings; the chat inside is the app's own interface. */}
    <Image source={R1_PROPS.desk} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
    <View style={n.device} onLayout={e => setDevW(e.nativeEvent.layout.width)}>
      <View style={[n.screen, { marginTop: PHONE.inTop * k - PHONE_TUCK, marginBottom: PHONE.inBot * k - PHONE_TUCK, marginHorizontal: PHONE.side * k - PHONE_TUCK, borderRadius: PHONE.radius * k }]}>
        <View style={[n.bar, dense && { paddingVertical: 6, marginBottom: 4 }]}><Text style={n.barTitle}>{chat.group}</Text><Text style={n.barSub}>{chat.members} nəfər</Text></View>
        <View style={{ gap: dense ? 4 : 6, paddingHorizontal: 8, paddingBottom: 8 }}>
          {chat.lines.map(l => {
            const on = shown.includes(l.text); const sel = choice === l.text;
            return <Pressable key={l.text} accessibilityRole="button" accessibilityLabel={`${l.name}: ${l.text}`} accessibilityState={{ selected: sel, disabled: disabled || !on }}
              disabled={disabled || !on} onPress={() => onPick(sel ? '' : l.text)}
              style={[n.msg, sel && n.msgSel, sel && mark === 'correct' && n.msgRight, sel && mark === 'wrong' && n.msgWrong, !on && { opacity: .35 }]}>
              <Avatar who={l.from} size={32} face={l.face} label={l.face ? l.name : undefined} />
              <View style={[n.bubble, dense && { paddingVertical: 6 }]}>
                <Text style={[n.from, { color: nameColor(l.from) }]}>{l.name}</Text>
                <Text style={[n.msgText, dense && n.msgTextDense]}>{l.text}</Text>
              </View>
              {sel ? <View style={[n.tick, mark === 'wrong' && { backgroundColor: d.red }]}><Text style={n.tickText}>{mark === 'wrong' ? '✕' : '✓'}</Text></View> : null}
            </Pressable>;
          })}
        </View>
      </View>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Image source={PHONE.top} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: PHONE.topH * k }} contentFit="fill" accessible={false} />
        <Image source={PHONE.mid} style={{ position: 'absolute', left: 0, right: 0, top: PHONE.topH * k, bottom: PHONE.botH * k }} contentFit="fill" accessible={false} />
        <Image source={PHONE.bot} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: PHONE.botH * k }} contentFit="fill" accessible={false} />
      </View>
    </View>
  </View>;
}

const n = StyleSheet.create({
  scene: { borderRadius: 24, overflow: 'hidden', backgroundColor: '#F1E3D3' },
  strip: { position: 'absolute', left: 8, right: 8, top: 6, flexDirection: 'row', zIndex: 4 },
  col: { flex: 1, minWidth: 0 },
  guest: { borderRadius: 16, borderWidth: 3, borderColor: '#fff', backgroundColor: 'rgba(255,248,238,.55)', shadowColor: '#3C1E0A', shadowOpacity: .22, shadowRadius: 5, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  guestClip: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderRadius: 13, overflow: 'hidden', alignItems: 'center' },
  figure: { position: 'absolute', top: 4 },
  zone: { borderColor: d.violetLight, borderStyle: 'dashed' },
  right: { borderColor: d.green },
  wrong: { borderColor: d.red },
  bag: { position: 'absolute', left: 2, bottom: 2, width: 30, height: 35 },
  badge: { position: 'absolute', left: '55%', top: '44%', width: BADGE_W, transform: [{ rotate: '-4deg' }] },
  caption: { height: CAP_H, marginBottom: CAP_GAP, justifyContent: 'flex-end', alignItems: 'center' },
  name: { backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 10, fontSize: 15, lineHeight: 20, fontWeight: '800', color: d.ink, overflow: 'hidden' },
  says: { backgroundColor: '#fff', borderTopLeftRadius: 12, borderTopRightRadius: 12, borderBottomRightRadius: 12, borderBottomLeftRadius: 4, paddingHorizontal: 5, paddingVertical: 2, maxWidth: '100%', shadowColor: '#1C1A2E', shadowOpacity: .16, shadowRadius: 4, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  saysText: { fontSize: 13, lineHeight: 16, fontWeight: '800', color: d.ink, textAlign: 'center' },
  held: { position: 'absolute', alignSelf: 'center', zIndex: 6, shadowColor: '#281405', shadowOpacity: .35, shadowRadius: 3, shadowOffset: { width: 0, height: 3 }, elevation: 4 },
  board: { position: 'absolute', left: 0, right: 0, bottom: 0, borderTopLeftRadius: 22, borderTopRightRadius: 22, overflow: 'hidden' },
  notes: { position: 'absolute', left: 8, right: 8, flexDirection: 'row', zIndex: 5 },
  noteCol: { flex: 1, alignItems: 'center' },
  note: { shadowColor: '#3C1E0A', shadowOpacity: .28, shadowRadius: 2, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  lift: { shadowOpacity: .35, shadowRadius: 10, shadowOffset: { width: 0, height: 16 }, elevation: 8 },
  pin: { position: 'absolute', left: '50%', zIndex: 2 },
  meaning: { position: 'absolute', left: -6, right: -6, bottom: -10, backgroundColor: d.purple, borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2 },
  meaningText: { color: '#fff', fontSize: 12, lineHeight: 15, fontWeight: '800', textAlign: 'center' },
  spot: { borderWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,.75)', borderRadius: 12 },
  noteTextBox: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingTop: 6 },
  noteText: { textAlign: 'center', color: '#23306B', fontWeight: '800' },
  desk: { borderRadius: 24, overflow: 'hidden', padding: 11, alignItems: 'center' },
  device: { width: '100%', maxWidth: 320 },
  screen: { backgroundColor: '#F6F4FB', overflow: 'hidden' },
  bar: { flexDirection: 'row', alignItems: 'baseline', gap: 8, paddingVertical: 9, paddingHorizontal: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E4E1EE', marginBottom: 6 },
  barTitle: { fontSize: 16, fontWeight: '800', color: d.ink },
  barSub: { fontSize: 13, fontWeight: '700', color: d.inkSoft },
  msg: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, borderRadius: 18, padding: 3, borderWidth: 3, borderColor: 'transparent' },
  msgSel: { borderColor: d.purple, backgroundColor: d.purpleSoft },
  msgRight: { borderColor: d.green, backgroundColor: d.greenSoft },
  msgWrong: { borderColor: d.red, backgroundColor: d.redSoft },
  bubble: { flexShrink: 1, backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, borderBottomRightRadius: 20, borderBottomLeftRadius: 6, paddingVertical: 11, paddingHorizontal: 16, shadowColor: d.shadow, shadowOpacity: .06, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 1 },
  from: { fontSize: 13, lineHeight: 17, fontWeight: '800' },
  msgText: { fontSize: 17, lineHeight: 23, fontWeight: '700', color: d.ink },
  // Compact rows (dense): tighter lines, same letters — 360×640 wrong panel, 2-line messages (18 Dec 2026: the board ran 3 pt under the panel).
  msgTextDense: { lineHeight: 21 },
  tick: { position: 'absolute', right: -4, top: -6, width: 22, height: 22, borderRadius: 11, backgroundColor: d.purple, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  tickText: { color: '#fff', fontSize: 12, fontWeight: '900', lineHeight: 14 },
});
