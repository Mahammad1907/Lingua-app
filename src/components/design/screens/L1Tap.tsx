// V2 L1 “Tap” (Faza 2, package A; pilot d3_c05, CODEX_MUZAKIRE_L1_tap.md): the learner hears several lines and taps the
// one the task asks for. Built from approved parts only (no new mechanic, no code-drawn things — AGENTS 24, 25, 28.5):
//  • stage 'chat' — a group chat on the phone (R1 “Cavabsız qalan”'s desk N7 and phone body N8, the same measures), whose
//    messages are voice messages: each a sound bubble like L1 “Kimə?”'s (▶ SoundButton + GlowLine, ✓ heard to the end),
//    in its sender's own voice (AGENTS 22: the data names it). Nothing English before the answer: the lines open after
//    the check, or with Kömək's “Mətni göstər”. ▶ Hamısı / ■ Dayan and the speed pill are L1's own (L1Boards).
//  • Tapping a message (not its ▶) picks it; tapping it again puts it back. After the check: green / red, and the right
//    one dashed after a miss (as L1). After a right answer the sender replies with a short message (an emoji: no sound).
//  • Kömək step 2 turns one message off (its room stays, faded, no ▶); a message turned off is never heard again.
import { Image } from 'expo-image';
import { useContext, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../AppText';
import type { ChoiceTask, TapTarget, Who } from '../../../data/designLessonTypes';
import { resolveNames } from '../../../config/characters';
import { R1_PROPS } from '../../../data/screens/tableArt';
import GlowLine from '../GlowLine';
import { DenseFit, SpeedPill } from '../parts';
import { Avatar, SoundButton } from '../TaskScreens';
import { d, font, scene } from '../theme';
import { AllPill, GiveBoard, Tick } from './L1Boards';

/** The phone's body (N8, three parts) round the chat, as R1 “Cavabsız qalan” draws it: as wide as the phone, its pixels →
 *  pt by that width, the chat PHONE_TUCK pt under the body's inner edge. */
const PHONE = R1_PROPS.phone, PHONE_TUCK = 2;
/** A voice message's sound row (L1 “Kimə?” bubble: ▶ 36, the sound line 28 high). */
const PLAY = 34, LINE_H = 20;

/** Who a chat name is coloured as (R1 chat: İlora purple, Lamir orange, anyone else slate). */
const nameColor = (who: Who) => who === 'G' ? d.purple : who === 'B' ? d.orangeText : d.slate;

export type TapMark = 'correct' | 'wrong';

export function TapBoard({ task, choice, onPick, shown, heard, speaking, onPlay, all, onAll, rate, onRate, revealed, reacted, mark, rightMark, disabled }: {
  task: ChoiceTask & { tap: NonNullable<ChoiceTask['tap']> };
  /** The picked label ('' = none). */ choice: string; onPick: (label: string) => void;
  /** Kömək step 2: only these labels stay. */ shown: string[];
  /** Labels heard to the end (✓). */ heard: string[];
  /** The label playing now. */ speaking: string;
  onPlay: (t: TapTarget) => void; all: boolean; onAll: () => void; rate: number; onRate: () => void;
  /** The lines are open (after the check, or Kömək's “Mətni göstər”). */ revealed: boolean;
  /** After a right answer: the target's short reply stands under the messages. */ reacted: boolean;
  /** The picked message after the check. */ mark?: TapMark;
  /** After a miss: the right one, dashed. */ rightMark?: string;
  disabled: boolean;
}) {
  const dense = useContext(DenseFit);
  const [devW, setDevW] = useState(0);
  const tap = task.tap;
  // Stage 'table': L1 “Kimə?”'s board itself, without the item and the plate (noItem) — the learner taps the person.
  if (tap.stage === 'table') {
    const people = tap.targets.map(m => ({ label: m.label, art: m.art!, voice: m.voice, line: m.line }));
    return <GiveBoard task={{ ...task, give: { place: tap.place, item: 'tea', people, thanks: '', narrowNote: tap.narrowNote } }} choice={choice} onPick={onPick}
      shown={shown} heard={heard} speaking={speaking} onPlay={p => { const m = tap.targets.find(x => x.label === p.label); if (m) onPlay(m); }}
      all={all} onAll={onAll} rate={rate} onRate={onRate} revealed={revealed} rightMark={rightMark} disabled={disabled} noItem pickMark={mark} />;
  }
  const k = (devW || 300) / PHONE.w;
  const target = tap.targets.find(t => t.label === task.answer);
  return <View style={[t.desk, dense && { padding: 6 }]}>
    <Image source={R1_PROPS.desk} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
    <View style={t.device} onLayout={e => setDevW(e.nativeEvent.layout.width)}>
      <View style={[t.screen, { marginTop: PHONE.inTop * k - PHONE_TUCK, marginBottom: PHONE.inBot * k - PHONE_TUCK, marginHorizontal: PHONE.side * k - PHONE_TUCK, borderRadius: PHONE.radius * k }]}>
        <View style={[t.bar, dense && { paddingVertical: 4, marginBottom: 2 }]}><Text style={t.barTitle}>{tap.group}</Text><Text style={t.barSub}>{tap.members} nəfər</Text></View>
        <View style={{ gap: dense ? 2 : 5, paddingHorizontal: 8, paddingBottom: dense ? 4 : 6 }}>
          {tap.targets.map(m => {
            const off = !shown.includes(m.label);
            const sel = choice === m.label;
            const on = speaking === m.label;
            const name = resolveNames(m.label);
            const state = sel && mark ? mark : sel ? 'sel' : rightMark === m.label ? 'miss' : '';
            return <Pressable key={m.label} accessibilityRole="button"
              accessibilityLabel={`${name}: ${revealed ? m.line : 'səsli mesaj'}. ${sel ? 'Seçilib. Geri götür' : 'Seç'}${state === 'correct' ? ', düzdür' : state === 'wrong' ? ', səhv' : state === 'miss' ? ', düz cavab' : ''}`}
              accessibilityState={{ selected: sel, disabled: disabled || off }} disabled={disabled || off} onPress={() => onPick(sel ? '' : m.label)}
              style={[t.msg, state === 'sel' && t.msgSel, state === 'correct' && t.msgRight, state === 'wrong' && t.msgWrong, state === 'miss' && t.msgMiss, off && { opacity: 1 - scene.offOpacity }]}>
              <Avatar who={m.who} size={30} face={m.face} label={m.face ? name : undefined} />
              {/* One row: ▶, then the sender's name over the sound line (or, once open, over the line's text). */}
              <View style={[t.bubble, on && t.bubbleOn, dense && { paddingVertical: 3 }]}>
                {/* A message Kömək turned off keeps its room but has no ▶: it is never heard again (as L1 “Kimə?”). */}
                {off ? <View style={{ width: PLAY, height: PLAY }} />
                  : <SoundButton size={PLAY} label={`${name} — dinlə`} onPress={() => onPlay(m)} />}
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[t.from, { color: on ? d.surface : nameColor(m.who) }]}>{name}</Text>
                  {revealed
                    ? <Text style={[t.line, on && { color: d.surface }]}>{m.line}</Text>
                    : <GlowLine active={on} rate={rate} height={LINE_H} />}
                </View>
                {heard.includes(m.label) ? <Tick /> : null}
              </View>
            </Pressable>;
          })}
          {/* The sender's reply after a right answer: a short message of their own (Dərs 1–3: an emoji — no sound). */}
          {reacted && target ? <View accessible accessibilityLabel={`${resolveNames(target.label)}: ${tap.react}`} style={t.msg}>
            <Avatar who={target.who} size={30} face={target.face} label={target.face ? resolveNames(target.label) : undefined} />
            <View style={[t.bubble, t.reactBubble]}><Text style={t.react}>{tap.react}</Text></View>
          </View> : null}
        </View>
        {/* L1's own controls: the speed and ▶ Hamısı / ■ Dayan (both go after the check, as in L1 “Hazırla”). */}
        {disabled ? null : <View style={t.tools}>
          <SpeedPill rate={rate} onRate={onRate} />
          <AllPill all={all} onAll={onAll} />
        </View>}
      </View>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Image source={PHONE.top} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: PHONE.topH * k }} contentFit="fill" accessible={false} />
        <Image source={PHONE.mid} style={{ position: 'absolute', left: 0, right: 0, top: PHONE.topH * k, bottom: PHONE.botH * k }} contentFit="fill" accessible={false} />
        <Image source={PHONE.bot} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: PHONE.botH * k }} contentFit="fill" accessible={false} />
      </View>
    </View>
  </View>;
}

const t = StyleSheet.create({
  desk: { borderRadius: 24, overflow: 'hidden', padding: 11, alignItems: 'center' },
  device: { width: '100%', maxWidth: 320 },
  screen: { backgroundColor: d.purpleTint, overflow: 'hidden' },
  bar: { flexDirection: 'row', alignItems: 'baseline', gap: 8, paddingVertical: 9, paddingHorizontal: 16, backgroundColor: d.surface, borderBottomWidth: 1, borderBottomColor: d.border, marginBottom: 6 },
  barTitle: { fontSize: 16, color: d.ink, ...font.extrabold },
  barSub: { fontSize: 13, color: d.inkSoft, ...font.bold },
  msg: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, borderRadius: 18, padding: 2, borderWidth: 3, borderColor: 'transparent' },
  msgSel: { borderColor: d.purple, backgroundColor: d.purpleSoft },
  msgRight: { borderColor: d.green, backgroundColor: d.greenSoft },
  msgWrong: { borderColor: d.red, backgroundColor: d.redSoft },
  msgMiss: { borderStyle: 'dashed', borderColor: d.green },
  bubble: { flex: 1, minWidth: 0, backgroundColor: d.surface, borderTopLeftRadius: 18, borderTopRightRadius: 18, borderBottomRightRadius: 18, borderBottomLeftRadius: 6,
    flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 5, paddingLeft: 6, paddingRight: 12, shadowColor: d.shadow, shadowOpacity: .06, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 1 },
  bubbleOn: { backgroundColor: d.purple },
  from: { fontSize: 13, lineHeight: 16, ...font.extrabold },
  line: { color: d.ink, fontSize: 16, lineHeight: 20, ...font.bold },
  reactBubble: { flex: 0, alignSelf: 'flex-start', paddingVertical: 3, paddingHorizontal: 12 },
  react: { fontSize: 18, lineHeight: 22 },
  tools: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 10, paddingBottom: 8 },
});
