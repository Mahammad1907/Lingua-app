// S2 “Soruş və hazırla” with the REAL microphone panel (owner, 18 Dec 2026: React #185 must never come back).
// The real useS2Act (src/components/design/screens/S2Act.tsx) and the real S2Footer with the real HoldToTalk are rendered
// with react-test-renderer; only the native modules are stand-ins (the recorder: expo-audio). Both S2 cards are driven —
// the main one (Tessa) and its review copy (İlora) — through: the mic pressed and let go too soon (the panel's message
// “Yazı çox qısa oldu…”), the same again (retry), a real take (an unchecked recording on a device without recognition),
// the switch to the written mode and back to the mic. Every step must end without “Maximum update depth” and with a
// small number of renders (the bug: the panel hands its message over in an effect that runs on every render, S2's
// handler made a new state every time — the two looped).
// A broken copy (S2Act without the “already shown” guard) must fail, so this check cannot go quietly green.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const React = require('react');

const ROOT = path.join(__dirname, '..');
const S2ACT = path.join(ROOT, 'src/components/design/screens/S2Act.tsx');
const GUARD = 'if (aux.msg === text) return;';
let broken = false;

// ── stand-ins for the native side ──
const host = name => { const C = ({ children }) => React.createElement(name, null, children); C.displayName = name; return C; };
/** Any other module: components render their children, hooks give inert values, functions give inert results. */
const inert = (name, comp = /(^|\.)[A-Z][^.]*$|default$/.test(name)) => new Proxy(function () {}, {
  get(_t, k) {
    if (k === '__esModule') return true;
    if (k === 'default') return inert(`${name}.default`);
    if (typeof k !== 'string') return undefined;
    if (/^use/.test(k)) return k === 'useReducedMotion' ? () => true : k === 'useSharedValue' ? v => ({ value: v }) : () => ({});
    if (/^[A-Z]/.test(k)) return inert(`${name}.${k}`);
    return (...a) => a[0];
  },
  // Called as a component (props): renders its children; called as a helper: gives back its first argument.
  // A component (a capitalised name, a default export) renders its children; a helper gives back its first argument
  // (withTiming(v) → v, Easing.inOut(f) → f, createAnimatedComponent(View) → View).
  apply: (_t, _s, a) => (comp && a[0] && typeof a[0] === 'object' && !Array.isArray(a[0]) ? React.createElement(name, null, a[0].children) : a[0]),
});
const recorder = { isRecording: false, currentTime: 0, uri: 'file:///take.m4a', nextLength: 0,
  async prepareToRecordAsync() {}, record() { this.isRecording = true; this.currentTime = this.nextLength; }, async stop() { this.isRecording = false; } };
const expoAudio = {
  AudioModule: { requestRecordingPermissionsAsync: async () => ({ granted: true }) }, RecordingPresets: { HIGH_QUALITY: {} },
  setAudioModeAsync: async () => {}, useAudioRecorder: () => recorder, useAudioRecorderState: () => ({ metering: -160, durationMillis: 0 }),
  useAudioPlayer: () => ({ play() {}, pause() {}, replace() {}, seekTo: async () => {}, remove() {} }), createAudioPlayer: () => ({ play() {}, pause() {}, replace() {}, remove() {} }),
};
const rnNames = ['View', 'Text', 'Pressable', 'TextInput', 'ScrollView', 'Image', 'KeyboardAvoidingView', 'Modal', 'TouchableOpacity', 'ActivityIndicator'];
const rn = new Proxy({
  StyleSheet: { create: x => x, absoluteFill: {}, absoluteFillObject: {}, hairlineWidth: 1, flatten: x => x },
  Platform: { OS: 'ios', select: o => o.ios ?? o.native ?? o.default },
  AppState: { currentState: 'active', addEventListener: () => ({ remove() {} }) },
  Dimensions: { get: () => ({ width: 390, height: 844, scale: 2, fontScale: 1 }), addEventListener: () => ({ remove() {} }) },
  PixelRatio: { get: () => 2, getFontScale: () => 1, roundToNearestPixel: x => x },
  AccessibilityInfo: { isReduceMotionEnabled: async () => false, isScreenReaderEnabled: async () => false, addEventListener: () => ({ remove() {} }), announceForAccessibility() {} },
  Keyboard: { addListener: () => ({ remove() {} }), dismiss() {} },
  I18nManager: { isRTL: false },
  useWindowDimensions: () => ({ width: 390, height: 844, scale: 2, fontScale: 1 }),
  Animated: inert('Animated'), Easing: inert('Easing'), Vibration: { vibrate() {} }, Linking: { openURL: async () => {} },
}, { get: (t, k) => (k in t ? t[k] : rnNames.includes(k) || /^[A-Z]/.test(String(k)) ? k : undefined) });

const nativeLoad = Module._load;
Module._load = function (id, parent, ...rest) {
  if (id === 'react') return React;
  if (id === 'react-native') return rn;
  if (id === 'expo-audio') return expoAudio;
  if (id === 'expo-speech') return { stop: async () => {}, speak() {}, isSpeakingAsync: async () => false };
  if (id === 'expo') return { requireOptionalNativeModule: () => null, requireNativeModule: () => ({}), EventEmitter: class { addListener() { return { remove() {} }; } } };
  if (id === 'expo-haptics') return inert('haptics');
  if (id === '@react-native-async-storage/async-storage') return { getItem: async () => null, setItem: async () => {}, removeItem: async () => {}, multiGet: async k => k.map(x => [x, null]) };
  if (/^(expo-|@expo\/|react-native-|@react-native|@react-navigation)/.test(id)) return inert(id);
  return nativeLoad.call(this, id, parent, ...rest);
};
for (const ext of ['.ts', '.tsx']) require.extensions[ext] = (module, filename) => {
  let src = fs.readFileSync(filename, 'utf8');
  if (broken && filename === S2ACT) { assert.ok(src.includes(GUARD), `S2Act: “${GUARD}” yoxdur`); src = src.replace(GUARD, ''); }
  module._compile(ts.transpileModule(src, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true } }).outputText, filename);
};
for (const ext of ['.png', '.webp', '.jpg', '.m4a', '.mp3', '.wav', '.ttf', '.otf', '.gif']) require.extensions[ext] = (module, filename) => { module.exports = filename; };
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const { act, create } = require('react-test-renderer');

// The real S2 card of U6 D2 (taken out of SCREENS_WAITING here, as check-screen-askact does).
require('../src/config/testAccess.ts').TEST_OPEN_SECTIONS.length = 0;
const { rawDesignLessons } = require('../src/data/designLessons.ts');
const { withScreens } = require('../src/data/screens/index.ts');
const { resolveLesson, gradeText } = require('../src/utils/designLesson.ts');
const raw = rawDesignLessons.find(l => l.cards.some(c => c.id === 'u6d2_c07'));
const card = resolveLesson(withScreens(raw, { 6: true }, new Set())).cards.find(c => c.id === 'u6d2_c07');
assert.equal(card.screen, 'S2.hazirla', 'u6d2_c07 is the S2 card');
const variants = [['əsas (Tessa)', card], ['review (İlora)', { ...card, ...card.review }]];

const errors = [];
const nativeError = console.error;
console.error = (...a) => { const m = a.map(String).join(' '); if (/Maximum update depth|#185/.test(m)) errors.push(m.slice(0, 200)); };

async function runVariant(task) {
  const S2 = require(S2ACT);
  let renders = 0, stepStart = 0;
  function Screen() {
    const t = S2.useS2Act({ task, cardKey: 'k', audit: false, playing: false, sayLine: (_text, _rate, onEnd) => onEnd?.(true), stopAudio() {}, sayNarrator() {},
      grade: (x, value, spoken) => gradeText(x, value, spoken, { partial: true }), onStore() {}, unknownText: 'Səsin yoxlanmadı.' });
    renders++;
    // A loop of passive updates does not always reach React's own limit here (no layout effect in the chain, as the
    // web's StackScreen was): stop it ourselves, so a loop fails the check instead of hanging it.
    if (renders - stepStart > 200) throw new Error(`render dövrü: ${renders - stepStart} render bir addımda (React #185)`);
    return t ? React.createElement(S2.S2Footer, { t, playing: false, recording: false, onBusy() {}, suspended: false, snug: false, onNext() {}, onReport() {}, collapsed: false, onCollapse() {}, onExpand() {}, onPlayTake() {} }) : null;
  }
  let tree;
  const step = async (name, fn) => {
    const before = renders; stepStart = renders; errors.length = 0;
    try { await act(async () => { await fn(); }); } catch (e) { throw new Error(`${name}: ${String(e.message).slice(0, 160)}`); }
    for (let i = 0; i < 3; i++) await act(async () => { await new Promise(r => setTimeout(r, 0)); });
    assert.deepEqual(errors, [], `${name}: React “Maximum update depth” (#185)`);
    const n = renders - before;
    assert.ok(n <= 40, `${name}: ${n} render — dövr var (React #185 riski)`);
    return n;
  };
  const text = () => JSON.stringify(tree.toJSON());
  const words = () => tree.root.findAll(n => n.type === 'Text', { deep: true }).flatMap(n => [n.props.children].flat(3).filter(x => typeof x === 'string')).join(' · ');
  const find = pred => tree.root.findAll(n => typeof n.type === 'string' && pred(n.props), { deep: true });
  const mic = () => { const m = find(p => typeof p.onPressIn === 'function' && typeof p.onPressOut === 'function'); assert.ok(m.length, 'mikrofon düyməsi yoxdur'); return m[0]; };
  const press = label => { const b = find(p => typeof p.onPress === 'function' && JSON.stringify(p.accessibilityLabel ?? '').includes(label)); return b[0]; };
  const hold = async length => { recorder.nextLength = length; await mic().props.onPressIn({}); await new Promise(r => setTimeout(r, 600)); await mic().props.onPressOut({}); };
  const counts = [];
  counts.push(await step('açılış', async () => { tree = create(React.createElement(Screen)); }));
  // The mic opens after the task line's first moment (START_DELAY).
  await step('mikrofon açılır', () => new Promise(r => setTimeout(r, 700)));
  counts.push(await step('mikrofon: çox qısa', () => hold(0.1)));
  assert.match(text(), /Yazı çox qısa oldu/, 'qısa yazı: panelin mesajı görünür');
  counts.push(await step('mikrofon: yenə çox qısa (təkrar cəhd)', () => hold(0.1)));
  counts.push(await step('mikrofon: yazı (yoxlanmayan səs)', () => hold(1.2)));
  assert.match(words(), /Özünü dinlə/, 'yazı S2-yə çatdı (“Özünü dinlə” göründü)');
  const write = press('danışa bilmirəm') ?? find(p => typeof p.onPress === 'function' && /danışa bilmirəm/.test(JSON.stringify(p.children ?? '')))[0];
  assert.ok(write, '“İndi danışa bilmirəm” düyməsi yoxdur');
  counts.push(await step('yazılı rejimə keçid', () => write.props.onPress()));
  assert.match(words(), /Danışaraq soruş/, 'yazılı rejim açıldı');
  // “İndi danışa bilmirəm” keeps this card written (by design the mic does not come back on it; the field is DesignLesson's).
  assert.equal(find(p => typeof p.onPressIn === 'function').length, 0, 'yazılı rejimdə mikrofon yoxdur');
  await act(async () => tree.unmount());
  return counts;
}

(async () => {
  const out = [];
  for (const [name, task] of variants) out.push(`${name} ${(await runVariant(task)).join('/')}`);
  // The broken copy: without the guard the same run must hit the loop.
  broken = true; delete require.cache[S2ACT];
  let caught = null;
  try { await runVariant(card); } catch (e) { caught = e; }
  delete require.cache[S2ACT]; broken = false;
  assert.ok(caught && /Maximum update depth|#185|render — dövr|render dövrü/.test(caught.message), `sınıq nüsxə (qoruyucusuz S2Act) dövrü tutulmalı idi: ${caught ? caught.message : 'keçdi'}`);
  console.error = nativeError;
  console.log(`PASS: S2 mikrofon (həqiqi useS2Act + S2Footer + HoldToTalk) — qısa yazı, təkrar, yazı, yazılı rejim, #185 yoxdur; render sayı: ${out.join('; ')}; sınıq nüsxə tutuldu`);
})().catch(e => { console.error = nativeError; console.error(e); process.exitCode = 1; })
  // A stand-in module may leave a handle open: the check ends here.
  .finally(() => process.exit());
