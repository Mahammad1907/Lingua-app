// “Canlı söhbət” (9 Dec 2026 approved mockup: docs/previews/ekranlar/antigravity-maket.html v2).
// Replaces MatchBoard for `type: 'match', mode: 'reply'` (~27 tasks). One turn at a time inside a ChatTimeline-styled
// card (“Söhbət · N / M”), reusing Avatar, SoundButton, ChoiceOption, TapText and theme.ts tokens.
import { useContext, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Reanimated, { FadeInDown } from 'react-native-reanimated';
import { Text } from '../AppText';
import type { MatchTask, Who, StrangerVoice } from '../../data/designLessonTypes';
import { liveChatOptions, speakerLabel } from '../../utils/liveChat';
import Icon from './Icons';
import { ChoiceOption, DenseFit, nameSlot } from './parts';
import { Avatar, SoundButton, TapText } from './TaskScreens';
import { d, font, shadow } from './theme';

export interface LiveChatTurnDone {
  en: string;
  az: string;
  from?: Who | 'me';
}

export interface LiveChatProps {
  task: MatchTask;
  /** Zero-based index of the active row in `task.rows`. */
  turn: number;
  /** Already completed turns (0..turn-1, or all rows when `finished`). */
  done: LiveChatTurnDone[];
  /** Currently selected option for the active turn (before Yoxla). */
  pick: string;
  /** Wrong attempt on the current turn (clears when learner taps “Yenidən seç”). */
  wrong?: { pick: string } | null;
  /** Partner's reaction on a wrong turn (e.g. “Sorry?” from B1 D7 on; undefined before D7). */
  wrongReact?: string;
  /** All turns completed correctly (shows all green turns above “Əla!” ResultPanel). */
  finished: boolean;
  onPick: (option: string) => void;
  onSay?: (text: string) => void;
  /** The reaction to a wrong pick (“Sorry?”), in the voice of the turn's partner `who` (AUDIT_3 §7). */
  onSayReact?: (text: string, who: Who, voice?: StrangerVoice) => void;
  onWord?: (word: string) => void;
}

export function LiveChat({
  task,
  turn,
  done,
  pick,
  wrong,
  wrongReact,
  finished,
  onPick,
  onSay,
  onSayReact,
  onWord,
}: LiveChatProps) {
  const dense = useContext(DenseFit);
  const total = task.rows.length;
  const activeIndex = Math.min(turn, Math.max(0, total - 1));
  const row = task.rows[activeIndex];
  const options = useMemo(() => liveChatOptions(task, activeIndex), [task, activeIndex]);
  const who: Who = row?.from && row.from !== 'me' ? row.from : 'other';
  const whoLabel = speakerLabel(who);
  const lastDone = done.length ? done[done.length - 1] : undefined;
  const earlierDoneCount = Math.max(0, done.length - 1);
  const stepText = `${finished ? total : activeIndex + 1} / ${total}`;
  const showOptions = !finished && !wrong;

  return (
    <View style={{ gap: dense ? 6 : 12 }}>
      <View style={[s.card, shadow]}>
        {/* Generic header: “Söhbət” + N / M + step dots (never a single person's name) */}
        <View style={[s.head, dense && s.headDense]}>
          <View style={s.headLeft}>
            <Text style={s.headTitle}>Söhbət</Text>
            <View style={[s.stepPill, finished && s.stepPillDone]}>
              <Text style={[s.stepText, finished && { color: d.greenText }]}>{stepText}</Text>
            </View>
          </View>
          <View style={s.dots} accessibilityLabel={`Növbə ${stepText}`}>
            {task.rows.map((r, i) => {
              const isDone = finished || i < done.length;
              const isActive = !finished && i === activeIndex;
              return (
                <View
                  key={r.en}
                  style={[s.dot, isDone ? s.dotDone : isActive ? s.dotActive : s.dotTodo]}
                />
              );
            })}
          </View>
        </View>

        {/* Body */}
        {finished ? (
          <View style={[s.body, s.bodyTight]}>
            {done.map((item, idx) => {
              const itemWho: Who = item.from && item.from !== 'me' ? item.from : 'other';
              const itemName = speakerLabel(itemWho);
              return (
                <View key={item.en} style={[s.miniPair, idx === done.length - 1 && s.miniPairLast]}>
                  <View style={s.miniLeft}>
                    <Avatar who={itemWho} size={dense ? 22 : 26} />
                    <View style={{ flex: 1, minWidth: 0 }}>
                      {itemName ? <Text style={s.miniWho} numberOfLines={1}>{itemName}</Text> : null}
                      <Text style={s.miniQ} numberOfLines={1}>{nameSlot(item.en)}</Text>
                    </View>
                  </View>
                  <View style={s.outOk}>
                    <Icon name="check" size={12} color="#FFFFFF" stroke={3} />
                    <Text style={s.outOkText} numberOfLines={1}>{nameSlot(item.az)}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        ) : (
          <View style={[s.body, (dense || Boolean(wrong)) && s.bodyTight]}>
            {/* Completed turns collapse to a single strip (latest turn + “✓ N” counter for earlier ones) so 360×640 never scrolls;
                hidden while dense wrong-feedback sheet is open so the wrong turn + reaction bubble stay uncovered. */}
            {lastDone && !(dense && wrong) ? (() => {
              const itemWho: Who = lastDone.from && lastDone.from !== 'me' ? lastDone.from : 'other';
              const itemName = speakerLabel(itemWho);
              return (
                <View style={s.doneStrip}>
                  {earlierDoneCount > 0 ? (
                    <View style={s.doneCountBadge} accessibilityLabel={`${earlierDoneCount} əvvəlki növbə tamamlanıb`}>
                      <Icon name="check" size={10} color={d.greenText} stroke={3} />
                      <Text style={s.doneCountText}>{earlierDoneCount}</Text>
                    </View>
                  ) : (
                    <Icon name="check" size={12} color={d.greenText} stroke={3} />
                  )}
                  <Text style={s.doneStripText} numberOfLines={1}>
                    {itemName ? `${itemName}: ` : ''}{nameSlot(lastDone.en)} → {nameSlot(lastDone.az)}
                  </Text>
                </View>
              );
            })() : null}

            {/* Current incoming speaker turn */}
            {row ? (
              <Reanimated.View key={row.en} entering={FadeInDown.duration(220)} style={s.inRow}>
                <Avatar who={who} size={dense || wrong ? 28 : 34} />
                <View style={s.inCol}>
                  {whoLabel ? <Text style={s.speaker}>{whoLabel}</Text> : null}
                  <View style={[s.inBubble, (dense || Boolean(wrong)) && s.inBubbleCompact]}>
                    <TapText
                      text={row.en}
                      style={[s.bubbleText, (dense || Boolean(wrong)) && s.bubbleTextCompact, { flexShrink: 1 }]}
                      onWord={onWord}
                    />
                    {onSay ? (
                      <SoundButton
                        soft
                        size={dense || wrong ? 26 : 30}
                        label={`Dinlə: ${row.en}`}
                        onPress={() => onSay(row.en)}
                      />
                    ) : null}
                  </View>
                </View>
              </Reanimated.View>
            ) : null}

            {/* Learner's outgoing turn: wrong struck-through bubble (silent) OR picked preview OR “Cavabın…” */}
            {wrong ? (
              <>
                <View style={s.outRow}>
                  <View style={s.outWrong} accessibilityLabel={`Səhv cavab: ${wrong.pick}`}>
                    <Text style={s.outWrongText}>{nameSlot(wrong.pick)}</Text>
                  </View>
                </View>
                {wrongReact ? (
                  <Reanimated.View entering={FadeInDown.duration(220)} style={s.inRow}>
                    <Avatar who={who} size={dense ? 24 : 28} />
                    <View style={s.inCol}>
                      <View style={[s.inBubble, s.inBubbleCompact, s.reactBubble]}>
                        <Text style={[s.bubbleText, s.bubbleTextCompact]}>{wrongReact}</Text>
                        {onSayReact ? (
                          <SoundButton
                            soft
                            size={24}
                            label={`Dinlə: ${wrongReact}`}
                            onPress={() => onSayReact(wrongReact, who, row?.voice)}
                          />
                        ) : null}
                      </View>
                    </View>
                  </Reanimated.View>
                ) : null}
              </>
            ) : pick ? (
              <View style={s.outRow}>
                <View style={[s.outPicked, dense && s.outCompact]}>
                  <Text style={[s.outPickedText, dense && s.outCompactText]}>{nameSlot(pick)}</Text>
                </View>
              </View>
            ) : (
              <View style={[s.outWaiting, dense && s.outCompact]}>
                <Text style={[s.outWaitingText, dense && s.outCompactText]}>Cavabın…</Text>
              </View>
            )}
          </View>
        )}
      </View>

      {/* Up to 3 reply choices (hidden while wrong/finished ResultPanel is up so chat is never covered) */}
      {showOptions ? (
        <View style={{ gap: dense ? 5 : 10 }}>
          {options.map(opt => (
            <ChoiceOption
              key={opt}
              label={opt}
              selected={pick === opt}
              compact={dense}
              onPress={() => onPick(opt)}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  card: { borderRadius: 20, backgroundColor: '#F7F6FC', borderWidth: 1, borderColor: '#EEF0F5', overflow: 'hidden' },
  head: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8,
    paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#FFFFFF',
    borderBottomWidth: 1, borderBottomColor: '#EEF0F5',
  },
  headDense: { paddingVertical: 6 },
  headLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headTitle: { color: d.title, fontSize: 15, ...font.extrabold },
  stepPill: { backgroundColor: d.purpleSoft, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  stepPillDone: { backgroundColor: d.greenSoft },
  stepText: { color: d.purple, fontSize: 12, ...font.extrabold },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dot: { height: 7, borderRadius: 999 },
  dotDone: { width: 7, backgroundColor: d.green },
  dotActive: { width: 16, backgroundColor: d.purple },
  dotTodo: { width: 7, backgroundColor: '#CBD5E1' },
  body: { paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  bodyTight: { paddingHorizontal: 10, paddingVertical: 5, gap: 4 },
  doneStrip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10,
    backgroundColor: '#ECFDF5', borderWidth: 1, borderColor: '#A7F3D0',
  },
  doneCountBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 2,
    paddingHorizontal: 5, paddingVertical: 1, borderRadius: 999,
    backgroundColor: '#D1FAE5',
  },
  doneCountText: { color: d.greenText, fontSize: 11, lineHeight: 14, ...font.extrabold },
  doneStripText: { flex: 1, color: d.greenText, fontSize: 12, lineHeight: 16, ...font.bold },
  inRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  inCol: { flex: 1, alignItems: 'flex-start', minWidth: 0 },
  speaker: { color: d.inkSoft, fontSize: 11.5, lineHeight: 14, ...font.bold, marginBottom: 2, marginLeft: 2 },
  inBubble: {
    flexDirection: 'row', alignItems: 'center', gap: 8, maxWidth: '94%',
    paddingHorizontal: 13, paddingVertical: 8, borderRadius: 18, borderBottomLeftRadius: 6,
    backgroundColor: '#FFFFFF', ...shadow, shadowOpacity: 0.06,
  },
  inBubbleCompact: { paddingHorizontal: 11, paddingVertical: 5, gap: 6 },
  reactBubble: { borderWidth: 1, borderColor: '#DDD6FE' },
  bubbleText: { color: d.ink, fontSize: 16, lineHeight: 21, ...font.bold },
  bubbleTextCompact: { fontSize: 14.5, lineHeight: 19 },
  outRow: { alignItems: 'flex-end' },
  outPicked: {
    maxWidth: '86%', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, borderBottomRightRadius: 6,
    backgroundColor: d.purple, ...shadow, shadowColor: d.purple, shadowOpacity: 0.22,
  },
  outPickedText: { color: '#FFFFFF', fontSize: 15.5, lineHeight: 20, ...font.bold },
  outWrong: {
    maxWidth: '86%', paddingHorizontal: 13, paddingVertical: 5, borderRadius: 18, borderBottomRightRadius: 6,
    backgroundColor: d.redText,
  },
  outWrongText: { color: '#FFFFFF', fontSize: 14.5, lineHeight: 19, ...font.bold, textDecorationLine: 'line-through' },
  outWaiting: {
    alignSelf: 'flex-end', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, borderBottomRightRadius: 6,
    borderWidth: 1.5, borderStyle: 'dashed', borderColor: d.violet, backgroundColor: '#FFFFFF',
  },
  outWaitingText: { color: d.violet, fontSize: 15, lineHeight: 20, ...font.bold },
  outCompact: { paddingHorizontal: 12, paddingVertical: 4 },
  outCompactText: { fontSize: 14, lineHeight: 18 },
  miniPair: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8,
    paddingVertical: 5, borderBottomWidth: 1, borderBottomColor: '#EAE8F3',
  },
  miniPairLast: { borderBottomWidth: 0, paddingBottom: 0 },
  miniLeft: { flexDirection: 'row', alignItems: 'center', gap: 7, flex: 1, minWidth: 0 },
  miniWho: { color: d.inkSoft, fontSize: 10.5, lineHeight: 13, ...font.bold },
  miniQ: { color: d.slate, fontSize: 12.5, lineHeight: 16, ...font.bold },
  outOk: {
    flexDirection: 'row', alignItems: 'center', gap: 5, flexShrink: 0,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 16, borderBottomRightRadius: 5,
    backgroundColor: d.greenText,
  },
  outOkText: { color: '#FFFFFF', fontSize: 13, lineHeight: 17, ...font.bold },
});
