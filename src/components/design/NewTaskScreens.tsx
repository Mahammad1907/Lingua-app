// Task screens approved as mockups (21 Nov 2026): “Söz sürüklə” (drag), “Profil kartı” (profile). “Ailə ağacı” removed 25 Nov 2026 (user).
// Code-drawn only (react-native-svg + Views); colours from theme `d`; Animated/PanResponder only; reduced motion = no movement.
import { useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Animated, PanResponder, Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { Text } from '../AppText';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect as SvgRect, Stop } from 'react-native-svg';
import type { ChoiceTask, DragTask, ProfileTask } from '../../data/designLessonTypes';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import Icon from './Icons';
import { DenseFit, ds, nameSlot, SnugFit } from './parts';
import { FormSheet, PhoneKeypad, RoomArt } from './TaskScreens';
import { ROOM_PLACES } from '../../data/scenePlaces';
import { ArtReport, useArtFit } from './fit';
import { d, font, shadow } from './theme';

type Mark = 'correct' | 'wrong' | undefined;
const tone = (m: Mark) => m === 'correct' ? { borderColor: d.green, backgroundColor: d.greenSoft } : m === 'wrong' ? { borderColor: d.red, backgroundColor: d.redSoft } : null;
const ink = (m: Mark, fallback: string) => m === 'correct' ? d.greenText : m === 'wrong' ? d.redText : fallback;

/** Pastel circle with a code-drawn person; `tint` picks one of four theme pairs. */
const TINTS: [string, string][] = [[d.purpleSoft, d.lavender], [d.orangeSoft, d.orange], [d.surfaceStrong, d.inkSoft], [d.surface, d.yellow]];
export function PersonDot({ tint = 0, size = 46, ring }: { tint?: number; size?: number; ring?: string }) {
  const [bg, body] = TINTS[tint % TINTS.length];
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, borderWidth: ring ? 3 : 1.5, borderColor: ring ?? d.border, overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end' }}>
    <Svg width={size * .8} height={size * .72} viewBox="0 0 40 36">
      <Path d="M5 36c1-8 7-12 15-12s14 4 15 12z" fill={body} />
      <Circle cx={20} cy={14} r={8} fill={body} opacity={.75} />
    </Svg>
  </View>;
}

/** One short shake when `on` turns true (skipped with reduced motion). */
function useShake(on: boolean) {
  const reduced = useReducedMotion();
  const x = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!on || reduced) return;
    Animated.sequence([3, -3, 2, 0].map(v => Animated.timing(x, { toValue: v, duration: 80, useNativeDriver: true }))).start();
  }, [on, reduced, x]);
  return x;
}

type Rect = { x: number; y: number; w: number; h: number };

function DragChip({ word, selected, wrong, disabled, onTap, onDrop, onGrab, onMove, onEnd, icon, hint = 'Seç, sonra adamın altındakı boş yerə toxun. Və ya sürüklə.' }: {
  word: string; selected: boolean; wrong: boolean; disabled?: boolean; onTap: () => void; onDrop: (x: number, y: number) => boolean; onGrab: () => void;
  /** While dragging: the finger's window position (“Səhnəyə qoy” lights the nearest place). */
  onMove?: (x: number, y: number) => void; icon?: ReactNode; hint?: string;
  /** The drag ended (dropped, or taken away by the system). */ onEnd?: () => void;
}) {
  const reduced = useReducedMotion();
  const pos = useRef(new Animated.ValueXY()).current;
  // “Səhnəyə qoy” (onMove given): the chip lifts while it is dragged — orange, a little bigger and tilted (approved mockup).
  const [lifted, setLifted] = useState(false);
  const cb = useRef({ onTap, onDrop, onGrab, onMove, onEnd, disabled, reduced, lifted }); cb.current = { onTap, onDrop, onGrab, onMove, onEnd, disabled, reduced, lifted };
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => !cb.current.disabled,
    onPanResponderGrant: () => cb.current.onGrab(),
    onPanResponderMove: Animated.event([null, { dx: pos.x, dy: pos.y }], { useNativeDriver: false, listener: (...args: unknown[]) => { const g = args[1] as { moveX: number; moveY: number; dx: number; dy: number }; if (Math.abs(g.dx) + Math.abs(g.dy) > 8 && cb.current.onMove) { if (!cb.current.lifted) setLifted(true); cb.current.onMove(g.moveX, g.moveY); } } }),
    onPanResponderTerminationRequest: () => false,
    onPanResponderRelease: (_e, g) => {
      const moved = Math.abs(g.dx) + Math.abs(g.dy) > 8;
      const placed = moved ? cb.current.onDrop(g.moveX, g.moveY) : false;
      setLifted(false); cb.current.onEnd?.();
      if (!moved) cb.current.onTap();
      if (placed || cb.current.reduced) pos.setValue({ x: 0, y: 0 });
      else Animated.spring(pos, { toValue: { x: 0, y: 0 }, useNativeDriver: false, friction: 6 }).start();
    },
    onPanResponderTerminate: () => { pos.setValue({ x: 0, y: 0 }); setLifted(false); cb.current.onEnd?.(); },
  })).current;
  return <Animated.View {...pan.panHandlers} accessible accessibilityRole="button" accessibilityState={{ selected, disabled }}
    accessibilityLabel={`${word}${selected ? ', seçilib' : ''}`} accessibilityHint={hint}
    onAccessibilityTap={onTap} accessibilityActions={[{ name: 'activate' }]} onAccessibilityAction={e => { if (e.nativeEvent.actionName === 'activate') onTap(); }}
    style={[t.chip, icon ? t.chipIcon : null, selected && t.chipOn, wrong && { borderColor: d.red, borderWidth: 2 }, lifted && [t.chipOn, t.chipLifted], { transform: [...pos.getTranslateTransform(), ...(lifted && !reduced ? [{ scale: 1.08 }, { rotate: '-3deg' }] : [])], zIndex: 9 }]}>
    {icon}<Text style={[t.chipText, wrong && { color: d.redText }]}>{nameSlot(word)}</Text>
  </Animated.View>;
}

function DropSlot({ label, value, mark, active, disabled, onPress, refSet }: {
  label: string; value?: string; mark: Mark; active: boolean; disabled?: boolean; onPress: () => void; refSet: (v: View | null) => void;
}) {
  const shake = useShake(mark === 'wrong');
  const shown = mark === 'wrong' ? undefined : value; // a wrong chip goes back to the tray
  return <Animated.View style={{ transform: [{ translateX: shake }] }}>
    <View ref={refSet} collapsable={false}>
      <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
        accessibilityLabel={`${label}: ${shown ?? (mark === 'wrong' ? 'səhv söz, geri qayıtdı' : 'boş yer')}${shown && !disabled ? '. Geri qaytarmaq üçün toxun' : ''}`}
        style={[t.slot, shown ? t.slotFilled : null, active && !shown && t.slotActive, tone(mark)]}>
        {/* Wraps, never “…” (owner, 17 Dec 2026: “Hərf-hərf deyə bilərsən, zəhmət olmasa?” was cut in its place). */}
        {shown ? <Text style={[t.chipText, { color: ink(mark, d.purple), textAlign: 'center' }]}>{nameSlot(shown)}</Text>
          : mark === 'wrong' ? <Icon name="close" size={18} color={d.redText} /> : null}
      </Pressable>
    </View>
  </Animated.View>;
}

/** placed = person id → chip. Tap a chip then a slot, or drag the chip onto the slot; tap a filled slot to send the chip back. */
export function DragBoard({ task, placed, onChange, marks, disabled, onSay }: {
  task: DragTask; placed: Record<string, string>; onChange: (next: Record<string, string>) => void; marks?: Record<string, 'correct' | 'wrong'>; disabled?: boolean; onSay?: (w: string) => void;
}) {
  const [selected, setSelected] = useState('');
  const refs = useRef<Record<string, View | null>>({});
  const rects = useRef<Record<string, Rect>>({});
  const measure = () => task.people.forEach(p => refs.current[p.id]?.measureInWindow((x, y, w, h) => { rects.current[p.id] = { x, y, w, h }; }));
  const put = (pid: string, word: string) => {
    const next = Object.fromEntries(Object.entries(placed).filter(([k, v]) => v !== word && k !== pid));
    onChange({ ...next, [pid]: word }); setSelected('');
  };
  const live = Object.entries(placed).filter(([pid]) => marks?.[pid] !== 'wrong').map(([, w]) => w);
  const wrongWords = new Set(Object.entries(placed).filter(([pid]) => marks?.[pid] === 'wrong').map(([, w]) => w));
  // Compact (30 Nov 2026, screen check): smaller person dots and gaps — text sizes stay.
  const dense = useContext(DenseFit);
  // Snug (17 Dec 2026, 360×640): smaller dots and gaps again; the slots and word chips keep their touch size.
  const snug = useContext(SnugFit) && dense;
  return <View style={{ gap: snug ? 6 : dense ? 10 : 18 }}>
    <View style={t.people}>
      {task.people.map((p, i) => <View key={p.id} style={[t.person, snug && { gap: 4 }]}>
        <PersonDot tint={i} size={snug ? 32 : dense ? 40 : 52} />
        {p.label ? <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={t.personLabel}>{nameSlot(p.label)}</Text> : null}
        <DropSlot label={p.label || `${i + 1}-ci adam`} value={placed[p.id]} mark={marks?.[p.id]} active={Boolean(selected)} disabled={disabled}
          refSet={v => { refs.current[p.id] = v; }}
          onPress={() => { if (selected) put(p.id, selected); else if (placed[p.id]) { const { [p.id]: _gone, ...rest } = placed; onChange(rest); } }} />
      </View>)}
    </View>
    <View style={[t.tray, snug && { gap: 6 }]}>
      {task.chips.filter(c => !live.includes(c)).map(c => <DragChip key={c} word={c} selected={selected === c} wrong={wrongWords.has(c)} disabled={disabled}
        onGrab={measure} onTap={() => { onSay?.(c); setSelected(v => v === c ? '' : c); }}
        onDrop={(x, y) => {
          const hit = task.people.find(p => { const r = rects.current[p.id]; return r && x >= r.x - 8 && x <= r.x + r.w + 8 && y >= r.y - 8 && y <= r.y + r.h + 8; });
          if (!hit) return false; put(hit.id, c); return true;
        }} />)}
    </View>
  </View>;
}

// ---------- Bölmə 6 (12 Dec 2026, approved mockups): “Qutuya qoy”, “Vərəqdə işarələ”, “Menyudan seç” ----------
/** Fruit drawn in code for “Qutuya qoy” chips (24×24, from the approved mockup; portağal added for the review version). */
function FruitIcon({ item, size = 24 }: { item: string; size?: number }) {
  const line = { stroke: '#3A2E55', strokeWidth: 1.4, strokeLinejoin: 'round' as const };
  const art = item === 'alma' ? <><Path d="M12 7c-3-2-8-1-8 5s4 8 6 8c1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 6-2 6-8s-5-7-8-5z" fill="#D9485F" {...line} /><Path d="M12 7c0-2 1-3.5 3-4" stroke="#3A2E55" strokeWidth={1.4} fill="none" strokeLinecap="round" /></>
    : item === 'banan' ? <Path d="M5 8c2 9 10 12 15 8-6 1-11-2-13-8z" fill="#F4C430" {...line} />
    : item === 'limon' ? <Path d="M3.5 12c0-4 4-7 8.5-7s8.5 3 8.5 7-4 7-8.5 7-8.5-3-8.5-7z" fill="#FCE38A" {...line} />
    : item === 'portağal' ? <><Circle cx={12} cy={13} r={7.5} fill="#F59E0B" {...line} /><Path d="M12 5.5c1-2 3-2.6 4.6-2.2-.6 1.8-2.4 2.8-4.6 2.2z" fill="#4CA65A" {...line} /></>
    : null;
  return art ? <Svg width={size} height={size} viewBox="0 0 24 24">{art}</Svg> : null;
}

/** “Qutuya qoy” (DragTask with `boxes`): placed = item id → box (chip). Tap an item then a box, or drag it onto a box; a box
 *  holds any number of items; tap an item in a box to send it back. After a check a wrong item goes back to the tray with a
 *  red border and its box turns red with ✕; right items stay green in their box. */
export function SortBoard({ task, placed, onChange, marks, disabled, onSay }: {
  task: DragTask; placed: Record<string, string>; onChange: (next: Record<string, string>) => void; marks?: Record<string, 'correct' | 'wrong'>; disabled?: boolean; onSay?: (w: string) => void;
}) {
  const [selected, setSelected] = useState('');
  const refs = useRef<Record<string, View | null>>({});
  const rects = useRef<Record<string, Rect>>({});
  const boxes = Object.entries(task.boxes ?? {});
  const measure = () => boxes.forEach(([b]) => refs.current[b]?.measureInWindow((x, y, w, h) => { rects.current[b] = { x, y, w, h }; }));
  const nameOf = (id: string) => task.people.find(p => p.id === id)?.label || id;
  const put = (item: string, box: string) => { onChange({ ...placed, [item]: box }); setSelected(''); };
  const takeBack = (item: string) => { const { [item]: _gone, ...rest } = placed; onChange(rest); };
  const dense = useContext(DenseFit);
  return <View style={{ gap: dense ? 10 : 18 }}>
    <View style={{ flexDirection: 'row', gap: 12 }}>
      {boxes.map(([box, mark]) => {
        const inside = task.people.filter(p => placed[p.id] === box && marks?.[p.id] !== 'wrong');
        const x = task.people.some(p => placed[p.id] === box && marks?.[p.id] === 'wrong');
        const ready = Boolean(selected) && !disabled;
        return <View key={box} style={{ flex: 1, gap: 6, alignItems: 'center' }}>
          <Text style={t.personLabel}>{mark} {box}</Text>
          <View ref={v => { refs.current[box] = v; }} collapsable={false} style={{ alignSelf: 'stretch' }}>
            {/* VoiceOver reads the box as one element, so its items are listed in the label and taken back by an action. */}
            <Pressable accessibilityRole="button" disabled={disabled} onPress={() => { if (selected) put(selected, box); }}
              accessibilityLabel={`${box} qutusu: ${inside.map(p => `${nameOf(p.id)}${marks?.[p.id] === 'correct' ? ', düzdür' : ''}`).join(', ') || 'boş'}${x ? ', səhv var' : ''}`}
              accessibilityActions={disabled ? undefined : inside.map(p => ({ name: p.id, label: `${nameOf(p.id)} geri qaytar` }))}
              onAccessibilityAction={e => { if (!disabled && inside.some(p => p.id === e.nativeEvent.actionName)) takeBack(e.nativeEvent.actionName); }}
              style={[t.box, dense && { minHeight: 96 }, inside.length || x ? t.boxFilled : null, ready && t.slotActive, x && { borderColor: d.red, borderWidth: 2, backgroundColor: d.redSoft }]}>
              {x ? <Icon name="close" size={18} color={d.redText} /> : null}
              {inside.map(p => {
                const m = marks?.[p.id];
                return <Pressable key={p.id} accessibilityRole="button" disabled={disabled} onPress={() => { if (selected) put(selected, box); else takeBack(p.id); }}
                  accessibilityLabel={`${nameOf(p.id)}${disabled ? '' : selected ? `, ${nameOf(selected)} bu qutuya qoymaq üçün toxun` : ', geri qaytarmaq üçün toxun'}`}
                  style={[t.boxItem, m === 'correct' && { borderWidth: 2, borderColor: d.green, backgroundColor: d.greenSoft }]}>
                  <FruitIcon item={p.id} /><Text style={[t.chipText, { color: ink(m, d.purple) }]}>{nameSlot(nameOf(p.id))}</Text>
                </Pressable>;
              })}
            </Pressable>
          </View>
        </View>;
      })}
    </View>
    <View style={[t.tray, { minHeight: 48 }]}>
      {task.people.filter(p => !placed[p.id] || marks?.[p.id] === 'wrong').map(p => <DragChip key={p.id} word={nameOf(p.id)} selected={selected === p.id} wrong={marks?.[p.id] === 'wrong'} disabled={disabled}
        icon={<FruitIcon item={p.id} />} hint="Seç, sonra qutuya toxun. Və ya sürüklə."
        onGrab={measure} onTap={() => { onSay?.(nameOf(p.id)); setSelected(v => v === p.id ? '' : p.id); }}
        onDrop={(x, y) => {
          const hit = boxes.find(([b]) => { const r = rects.current[b]; return r && x >= r.x - 8 && x <= r.x + r.w + 8 && y >= r.y - 8 && y <= r.y + r.h + 8; });
          if (!hit) return false; put(p.id, hit[0]); return true;
        }} />)}
    </View>
  </View>;
}

/** “Vərəqdə işarələ” (ChoiceTask with `sheet`): a printed order form, every option a checkbox, two to a row. After a check:
 *  a right tick green, a wrong tick red, a missed option dashed green with “buraxılıb”. */
export function OrderSheet({ sheet, options, ticked, onToggle, marks, disabled }: {
  sheet: NonNullable<ChoiceTask['sheet']>; options: string[]; ticked: string[]; onToggle: (o: string) => void; marks?: Record<string, 'correct' | 'wrong'>; disabled?: boolean;
}) {
  const dense = useContext(DenseFit);
  return <FormSheet title={sheet.title} subtitle={sheet.subtitle}>
    <View accessibilityLabel="Sifariş vərəqi" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: dense ? 8 : 14 }}>
      {options.map(o => {
        const on = ticked.includes(o), m = marks?.[o];
        const state = m === 'wrong' ? (on ? 'bad' : 'miss') : m === 'correct' && on ? 'ok' : on ? 'on' : '';
        const edge = state === 'ok' ? d.green : state === 'bad' ? d.red : state === 'on' ? d.purple : d.borderStrong;
        return <Pressable key={o} accessibilityRole="checkbox" accessibilityState={{ checked: on, disabled }} accessibilityLabel={`${o}${state === 'miss' ? ', buraxılıb' : state === 'bad' ? ', səhv' : state === 'ok' ? ', düzdür' : ''}`}
          disabled={disabled} onPress={() => onToggle(o)}
          style={[t.row, t.sheetRow, dense && { minHeight: 36 }, state === 'on' && t.rowOn, tone(state === 'ok' ? 'correct' : state === 'bad' ? 'wrong' : undefined), state === 'ok' || state === 'bad' ? { borderWidth: 2 } : null,
            state === 'miss' && { borderWidth: 2, borderStyle: 'dashed', borderColor: d.green }]}>
          <View style={[t.tick, { borderColor: edge, backgroundColor: on ? edge : '#fff' }]}>
            {on ? <Svg width={14} height={14} viewBox="0 0 24 24"><Path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Svg> : null}
          </View>
          <View><Text style={[t.rowValue, { flex: 0, color: state === 'ok' ? d.greenText : state === 'bad' ? d.redText : d.ink }]}>{o}</Text>
            {state === 'miss' ? <Text style={t.missed}>buraxılıb</Text> : null}</View>
        </Pressable>;
      })}
    </View>
  </FormSheet>;
}

/** “Menyudan seç” (ChoiceTask with `menu`): the options written on a café chalkboard in a wooden frame. Rows follow
 *  the approved mockup: ChoiceOption's dense size (50) on a normal screen, its compact size (44) when DenseFit is on; light text on the dark board. As in the mockup, only the picked row is marked. */
export function MenuBoard({ options, value, onPick, mark, disabled }: {
  options: string[]; value: string; onPick: (o: string) => void; mark?: 'correct' | 'wrong'; disabled?: boolean;
}) {
  const dense = useContext(DenseFit);
  return <View style={[t.menuFrame, shadow]}>
    <View accessibilityRole="radiogroup" accessibilityLabel="Kafe menyusu" style={[t.menuBoard, { padding: dense ? 8 : 12, gap: dense ? 4 : 6 }]}>
      {options.map(o => {
        const on = value === o;
        const c = on ? (mark === 'correct' ? '#22C55E' : mark === 'wrong' ? '#EF4444' : '#C4B5FD') : 'transparent';
        return <Pressable key={o} accessibilityRole="radio" accessibilityState={{ selected: on, disabled }} accessibilityLabel={o} disabled={disabled} onPress={() => onPick(o)}
          style={[t.menuRow, { minHeight: dense ? 44 : 50, paddingHorizontal: dense ? 14 : 20, gap: dense ? 12 : 16, borderColor: c }, on && { backgroundColor: 'rgba(255,255,255,.10)' }]}>
          <View style={[t.menuRadio, dense && { width: 22, height: 22, borderRadius: 11 }, { borderColor: on ? c : 'rgba(248,250,252,.55)' }]}>
            {on ? <View style={{ width: dense ? 11 : 14, height: dense ? 11 : 14, borderRadius: dense ? 5.5 : 7, backgroundColor: c }} /> : null}
          </View>
          <Text style={[t.menuText, dense && { fontSize: 16.5 }]}>{nameSlot(o)}</Text>
        </Pressable>;
      })}
    </View>
  </View>;
}

// ---------- “Səhnəyə qoy” (9 Dec 2026, approved mockup) ----------
/** A small code-drawn item, its bottom centre at (0, 0) of a 32×28 box (x −16…16, y −27…1). */
function ItemArt({ item }: { item: string }) {
  if (item === 'phone') return <><Defs><LinearGradient id="sqScreen" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#BFDBFE" /><Stop offset="1" stopColor="#60A5FA" /></LinearGradient></Defs>
    <SvgRect x={-8} y={-27} width={16} height={26} rx={3.5} fill="#1F2937" stroke="#3A2E55" strokeWidth={1} /><SvgRect x={-5.6} y={-23.6} width={11.2} height={18} rx={1.6} fill="url(#sqScreen)" /><Circle cx={0} cy={-3.6} r={1} fill="#6B7280" /></>;
  if (item === 'key') return <><Circle cx={-8} cy={-6} r={5.4} fill="none" stroke="#A16207" strokeWidth={2.6} /><Path d="M-2.6 -6h15M8 -6v4.4M11.6 -6v3.4" stroke="#CA8A04" strokeWidth={2.6} strokeLinecap="round" fill="none" /></>;
  if (item === 'keys') return <><Circle cx={-10} cy={-9} r={3.2} fill="none" stroke="#6B7280" strokeWidth={1.6} /><Path d="M-8 -7l12 -6M1 -11.5l1.6 3M4 -13l1.6 3" stroke="#CA8A04" strokeWidth={2.4} strokeLinecap="round" fill="none" /><Path d="M-8 -7l14 3M3 -4.6l-.8 3.2M6 -4l-.8 3.2" stroke="#A16207" strokeWidth={2.4} strokeLinecap="round" fill="none" /></>;
  if (item === 'glasses') return <><Circle cx={-7.5} cy={-6} r={5.6} fill="rgba(191,219,254,.55)" stroke="#1F2937" strokeWidth={2} /><Circle cx={7.5} cy={-6} r={5.6} fill="rgba(191,219,254,.55)" stroke="#1F2937" strokeWidth={2} /><Path d="M-2 -7q2-2 4 0M-13 -7l-3-2M13 -7l3-2" stroke="#1F2937" strokeWidth={1.8} fill="none" strokeLinecap="round" /></>;
  return null;
}
const ITEM_DRAWN = new Set(['phone', 'key', 'keys', 'glasses']);
function ItemIcon({ item, size = 26 }: { item: string; size?: number }) {
  return ITEM_DRAWN.has(item) ? <Svg width={size} height={size} viewBox="-16 -27 32 30"><ItemArt item={item} /></Svg> : null;
}

/** An item standing on the scene: drops in softly when it is put down (no movement with reduced motion). */
// `reduced` comes from the board: useReducedMotion starts as true until it has asked the system, which would skip the drop.
function PutItem({ item, x, y, k, reduced }: { item: string; x: number; y: number; k: number; reduced: boolean }) {
  const [drop] = useState(() => new Animated.Value(reduced ? 1 : 0));
  useEffect(() => { if (!reduced) Animated.spring(drop, { toValue: 1, friction: 5, tension: 120, useNativeDriver: true }).start(); }, [drop, reduced]);
  const w = 32 * k, h = 30 * k;
  return <Animated.View pointerEvents="none" style={{ position: 'absolute', left: x * k - w / 2, top: (y - 27) * k, width: w, height: h,
    opacity: drop, transform: [{ translateY: drop.interpolate({ inputRange: [0, 1], outputRange: [-9 * k, 0] }) }] }}>
    <Svg width={w} height={h} viewBox="-16 -27 32 30">
      <Ellipse cx={0} cy={0} rx={item === 'phone' ? 9 : 12} ry={2.6} fill="rgba(58,46,85,.2)" />
      <ItemArt item={item} />
    </Svg>
  </Animated.View>;
}

/** “Səhnəyə qoy”: placed = item id → place (ROOM_PLACES key). Tap an item then a place, or drag the item onto a place;
 *  the nearest place lights up while dragging. Tap a place with an item to send it back. After a check a right place gets
 *  a green ring and ✓, a wrong one a red ✕ and the item goes back to the tray with a red border. Place names are never
 *  shown as text (screen readers hear them). The scene shrinks with the screen but never below 84%: the places stay
 *  ≥52 px apart on a 360 px phone. */
export function ScenePlaceBoard({ task, placed, onChange, marks, disabled, onSay }: {
  task: DragTask; placed: Record<string, string>; onChange: (next: Record<string, string>) => void; marks?: Record<string, 'correct' | 'wrong'>; disabled?: boolean; onSay?: (w: string) => void;
}) {
  const reduced = useReducedMotion();
  const dense = useContext(DenseFit);
  const [selected, setSelected] = useState('');
  const [hover, setHover] = useState<string | null>(null); // null = not dragging; '' = dragging, no place near
  const [width, setWidth] = useState(0);
  const box = useRef<View | null>(null);
  const rect = useRef<Rect | null>(null);
  const art = Math.max(.84, useArtFit()); const report = useContext(ArtReport); const key = useId();
  const onLayout = (e: LayoutChangeEvent) => { setWidth(e.nativeEvent.layout.width); report?.(key, e.nativeEvent.layout.height / art); };
  const k = width / 300;
  const places = task.chips.filter(c => ROOM_PLACES[c]);
  const label = (id: string) => task.people.find(p => p.id === id)?.label ?? id;
  const live = Object.entries(placed).filter(([id]) => marks?.[id] !== 'wrong');
  const at = Object.fromEntries(live.map(([id, pl]) => [pl, id]));
  const wrongAt = new Set(Object.entries(placed).filter(([id]) => marks?.[id] === 'wrong').map(([, pl]) => pl));
  const rightAt = new Set(Object.entries(placed).filter(([id]) => marks?.[id] === 'correct').map(([, pl]) => pl));
  const measure = () => box.current?.measureInWindow((x, y, w, h) => { rect.current = { x, y, w, h }; });
  const nearest = (x: number, y: number) => {
    const r = rect.current; if (!r || !r.w) return '';
    const vx = (x - r.x) / r.w * 300, vy = (y - r.y) / r.h * 194;
    let best = '', bestD = 1;
    for (const p of places) {
      const [cx, cy, rx, ry] = ROOM_PLACES[p].ring;
      const dist = ((vx - cx) / (rx + 14)) ** 2 + ((vy - cy) / (ry + 16)) ** 2;
      if (dist < bestD) { bestD = dist; best = p; }
    }
    return best;
  };
  const put = (item: string, place: string) => {
    const next = Object.fromEntries(Object.entries(placed).filter(([id, pl]) => id !== item && !(pl === place && marks?.[id] !== 'wrong')));
    onChange({ ...next, [item]: place }); setSelected(''); setHover(null);
  };
  const active = Boolean(selected) || hover !== null;
  const hint = disabled ? '' : hover !== null ? (hover ? 'Burax — yer seçildi.' : 'Əşyanı halqanın üstünə gətir.') : selected ? 'İndi səhnədə yerə toxun.' : '';
  return <View style={{ gap: dense ? 10 : 14 }}>
    <View ref={box} collapsable={false} onLayout={onLayout} style={[t.sceneBox, art < 1 && { width: `${Math.round(art * 100)}%` }]}>
      <Svg width="100%" height="100%" viewBox="0 0 300 194">
        <RoomArt />
        {places.map(p => {
          const [cx, cy, rx, ry] = ROOM_PLACES[p].ring;
          const ok = rightAt.has(p), bad = wrongAt.has(p), on = hover === p, full = Boolean(at[p]);
          const stroke = ok ? d.green : bad ? d.red : on ? d.purple : active ? '#7C5BD6' : d.lavender;
          const solid = ok || bad || on;
          return <Ellipse key={p} cx={cx} cy={cy} rx={rx} ry={ry} stroke={stroke} strokeWidth={solid ? 3 : 2} strokeDasharray={solid ? undefined : '5 4'}
            opacity={solid || active ? 1 : full ? 0 : .7} fill={on ? 'rgba(237,233,254,.85)' : active && !full ? 'rgba(237,233,254,.45)' : 'none'} />;
        })}
      </Svg>
      {k ? live.map(([id, pl]) => ROOM_PLACES[pl] && ITEM_DRAWN.has(id) ? <PutItem key={`${id}-${pl}`} item={id} x={ROOM_PLACES[pl].at[0]} y={ROOM_PLACES[pl].at[1]} k={k} reduced={reduced} /> : null) : null}
      {k ? places.filter(p => rightAt.has(p) || wrongAt.has(p)).map(p => {
        const ok = rightAt.has(p), [ax, ay] = ROOM_PLACES[p].at;
        return <View key={`m-${p}`} pointerEvents="none" style={[t.badge, { left: (ok ? ax + 17 : ax) * k, top: (ay - (ok ? 26 : 12)) * k, backgroundColor: ok ? d.green : '#fff', borderColor: ok ? '#fff' : d.redText }]}>
          <Icon name={ok ? 'check' : 'close'} size={11} color={ok ? '#fff' : d.redText} stroke={3} />
        </View>;
      }) : null}
      {places.map(p => {
        const [cx, cy, rx, ry] = ROOM_PLACES[p].ring, item = at[p];
        const w = Math.max(52, rx * 2.3), h = Math.max(44, ry * 2.4);
        return <Pressable key={`hit-${p}`} accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled}
          accessibilityLabel={`${ROOM_PLACES[p].name}: ${item ? label(item) : wrongAt.has(p) ? 'səhv yer, əşya geri qayıtdı' : 'boş'}${item && !disabled ? '. Geri qaytarmaq üçün toxun' : ''}`}
          onPress={() => { if (selected) put(selected, p); else if (item) { const { [item]: _gone, ...rest } = placed; onChange(rest); } }}
          style={{ position: 'absolute', left: `${cx / 3}%`, top: `${cy / 1.94}%`, width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, borderRadius: h / 2 }} />;
      })}
      {hint ? <View pointerEvents="none" style={t.sceneHint}><Text style={t.sceneHintText}>{hint}</Text></View> : null}
    </View>
    <View style={[t.tray, { minHeight: 48 }]}>
      {task.people.filter(p => !live.some(([id]) => id === p.id)).map(p => <DragChip key={p.id} word={p.label ?? p.id} icon={<ItemIcon item={p.id} />}
        selected={selected === p.id} wrong={marks?.[p.id] === 'wrong'} disabled={disabled} hint="Seç, sonra səhnədə yerə toxun. Və ya sürüklə."
        onGrab={() => { measure(); setHover(null); }} onEnd={() => setHover(null)} onTap={() => { setHover(null); onSay?.(p.label ?? p.id); setSelected(v => v === p.id ? '' : p.id); }}
        onMove={(x, y) => { const n = nearest(x, y); setHover(h => h === n ? h : n); }}
        onDrop={(x, y) => { const n = nearest(x, y); setHover(null); if (!n) return false; put(p.id, n); return true; }} />)}
      {task.people.every(p => live.some(([id]) => id === p.id)) ? <Text style={t.trayDone}>{task.people.length === 2 ? 'Hər iki əşya səhnədədir.' : 'Bütün əşyalar səhnədədir.'}</Text> : null}
    </View>
  </View>;
}

// ---------- “Profil kartı” ----------
/** values = row id → chip or digits. The active row's chips (or the keypad for a number row) are shown under the card. */
export function ProfileCard({ task, values, onChange, marks, notes, disabled, onSay }: {
  task: ProfileTask; values: Record<string, string>; onChange: (next: Record<string, string>) => void;
  marks?: Record<string, 'correct' | 'wrong'>; notes?: Record<string, string>; disabled?: boolean; onSay?: (w: string) => void;
}) {
  const [active, setActive] = useState(task.rows[0]?.id ?? '');
  const row = task.rows.find(r => r.id === active);
  const set = (id: string, v: string, advance: boolean) => {
    const next = { ...values, [id]: v }; onChange(next);
    if (advance) setActive(task.rows.find(r => r.id !== id && !next[r.id])?.id ?? id);
  };
  const dense = useContext(DenseFit);
  // Compact (2 Dec 2026, screen check: 16–74 pt too tall): smaller head dot, lower rows and chips; text stays.
  // Snug + compact (17 Dec 2026, 360×640: 39 pt too tall): the card's own “Profil” head goes — the screen title “Profil kartı”
  // already says it; rows, values and chips keep their sizes.
  const snug = useContext(SnugFit) && dense;
  return <View style={{ gap: snug ? 4 : dense ? 6 : 14 }}>
    <View style={[t.card, dense && { padding: 8, gap: 4 }, snug && { padding: 6, gap: 3 }, shadow]} accessibilityLabel={snug ? 'Profil' : undefined}>
      {snug ? null : <View style={t.cardHead}><PersonDot tint={1} size={dense ? 28 : 56} /><Text style={[ds.strong, { flex: 1 }]}>Profil</Text></View>}
      {task.rows.map(r => {
        const m = marks?.[r.id], on = active === r.id && !disabled;
        return <View key={r.id} style={{ gap: 4 }}>
          <Pressable accessibilityRole="button" disabled={disabled} onPress={() => setActive(r.id)} accessibilityState={{ selected: on }}
            accessibilityLabel={`${r.label}: ${values[r.id] || 'boş'}`} accessibilityHint="Bu sətri doldurmaq üçün toxun"
            style={[t.row, dense && { minHeight: 36 }, on && t.rowOn, tone(m)]}>
            <Text style={t.rowLabel}>{r.label}</Text>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={[t.rowValue, { color: ink(m, values[r.id] ? d.ink : d.purpleDisabledText) }]}>{values[r.id] ? nameSlot(values[r.id]) : '—'}</Text>
          </Pressable>
          {m === 'wrong' && notes?.[r.id] ? <Text style={[ds.small, { color: d.redText }]}>{notes[r.id]}</Text> : null}
        </View>;
      })}
    </View>
    {row && !disabled && row.number ? <PhoneKeypad label={row.label} value={values[row.id] ?? ''} onChange={v => set(row.id, v.replace(/\D/g, '').slice(0, 3), false)} /> : null}
    {row && !disabled && !row.number ? <View style={[t.tray, dense && { gap: 6 }, snug && { rowGap: 4 }]}>
      {(row.options ?? []).map(o => <Pressable key={o} accessibilityRole="radio" accessibilityState={{ selected: values[row.id] === o }} accessibilityLabel={`${row.label}: ${o}`}
        onPress={() => { onSay?.(o); set(row.id, o, true); }} style={({ pressed }) => [t.chip, dense && { minHeight: 40 }, values[row.id] === o && t.chipOn, pressed && { transform: [{ scale: .96 }] }]}>
        <Text style={t.chipText}>{nameSlot(o)}</Text>
      </Pressable>)}
    </View> : null}
  </View>;
}

const t = StyleSheet.create({
  people: { flexDirection: 'row', justifyContent: 'space-around', gap: 8 },
  person: { flex: 1, alignItems: 'center', gap: 6, maxWidth: 110 },
  personLabel: { color: d.inkSoft, fontSize: 14, ...font.bold },
  slot: { minWidth: 84, minHeight: 46, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: d.borderStrong, backgroundColor: d.surface, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  slotFilled: { borderStyle: 'solid', backgroundColor: d.purpleSoft },
  slotActive: { borderColor: d.purple, borderWidth: 2 },
  tray: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  chip: { minHeight: 48, minWidth: 64, paddingHorizontal: 18, borderRadius: 24, borderWidth: 1, borderColor: d.borderStrong, backgroundColor: d.surfaceStrong, alignItems: 'center', justifyContent: 'center' },
  chipOn: { borderWidth: 2, borderColor: d.orange, backgroundColor: d.orangeSoft },
  chipIcon: { flexDirection: 'row', gap: 8, paddingLeft: 12 },
  chipLifted: { shadowColor: '#1C1A2E', shadowOpacity: .22, shadowRadius: 12, shadowOffset: { width: 0, height: 12 }, elevation: 8 },
  trayDone: { color: d.inkSoft, fontSize: 15, ...font.semibold, alignSelf: 'center' },
  sceneBox: { width: '100%', aspectRatio: 1.55, borderRadius: 18, overflow: 'hidden', borderWidth: 1, borderColor: d.border, alignSelf: 'center' },
  sceneHint: { position: 'absolute', top: 8, alignSelf: 'center', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, backgroundColor: 'rgba(255,255,255,.94)', ...shadow },
  sceneHintText: { color: d.purple, fontSize: 14, ...font.bold },
  badge: { position: 'absolute', width: 18, height: 18, marginLeft: -9, marginTop: -9, borderRadius: 9, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5 },
  chipText: { color: d.ink, fontSize: 18, ...font.extrabold },
  card: { borderRadius: 22, backgroundColor: d.surfaceStrong, borderWidth: 1, borderColor: d.border, padding: 14, gap: 10 },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1.5, borderColor: d.border, backgroundColor: d.surface },
  rowOn: { borderColor: d.purple, borderWidth: 2, backgroundColor: d.purpleSoft },
  rowLabel: { width: 52, color: d.lavenderText, fontSize: 15, ...font.extrabold },
  rowValue: { flex: 1, fontSize: 19, ...font.extrabold },
  box: { minHeight: 132, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: d.borderStrong, backgroundColor: d.surface, padding: 8, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'flex-start', alignItems: 'center', justifyContent: 'center', gap: 6 },
  boxFilled: { borderStyle: 'solid', backgroundColor: d.purpleSoft },
  boxItem: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 40, paddingLeft: 8, paddingRight: 12, borderRadius: 20, borderWidth: 1, borderColor: d.borderStrong, backgroundColor: d.purpleSoft },
  sheetRow: { flexBasis: '40%', flexGrow: 1 },
  tick: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  missed: { color: d.greenText, fontSize: 12, ...font.bold },
  menuFrame: { borderRadius: 18, padding: 8, backgroundColor: '#C9A27A', borderWidth: 1.4, borderColor: '#3A2E55' },
  menuBoard: { borderRadius: 12, backgroundColor: '#2F3A36', borderWidth: 1, borderColor: '#B08560' },
  menuRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 2 },
  menuRadio: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  menuText: { flex: 1, color: '#F8FAFC', fontSize: 19, ...font.bold },
});
