// Audio manifest (4 Dec 2026, docs/SESLENDIRME.md): every English line the lesson screens can play, with the role that
// says it (src/config/voices.ts). Colab reads this file and makes one file per entry with Voice Clone.
// Usage: node scripts/build-audio-manifest.cjs            → writes audio/audio_manifest.json
//        node scripts/build-audio-manifest.cjs --check    → fails if the file on disk is out of date
// Lines that are not known in advance (the learner's own answer) are not here: the app reads those with expo-speech.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: 1, target: 9, esModuleInterop: true, resolveJsonModule: true } }).outputText, f);
const { designLessons, rawDesignLessons } = require('../src/data/designLessons.ts');
const { withScreens } = require('../src/data/screens/index.ts');
const { SCREENS_ON, SCREENS_WAITING } = require('../src/config/screensPilot.ts');
const { resolveLesson } = require('../src/utils/designLesson.ts');
const { VOICES } = require('../src/config/voices.ts');
const { glossOf } = require('../src/data/unit1/glossary.ts');
const { voicedLines, liveReactLines, audioKey } = require('../src/utils/voiceRole.ts');
const { liveChatWrongReact, taskOriginOrder } = require('../src/utils/liveChat.ts');

const OUT = path.join(__dirname, '..', 'audio', 'audio_manifest.json');
// The app's list of recordings (text → voice → file). Only lines whose .m4a exists; the rest stay on expo-speech.
const INDEX = path.join(__dirname, '..', 'src', 'data', 'audioFiles.ts');
const AUDIO_DIR = path.join(__dirname, '..', 'assets', 'audio');
// Bölmə 5+ (AGENTS rule 16): recordings kept outside the app (audio-remote/<lang>/unitN/<id>.m4a, lang from src/config/remoteAudio.ts), downloaded when a lesson of the
// unit opens (src/utils/remoteAudio.ts). Their list has no require(), so it adds nothing to the app's size.
const REMOTE_LANG = /REMOTE_AUDIO_LANG = '([a-z]+)'/.exec(fs.readFileSync(path.join(__dirname, '..', 'src', 'config', 'remoteAudio.ts'), 'utf8'))?.[1];
if (!REMOTE_LANG) throw new Error("src/config/remoteAudio.ts: REMOTE_AUDIO_LANG = '<dil>' tapılmadı (məs. 'en')");
const REMOTE_DIR = path.join(__dirname, '..', 'audio-remote', REMOTE_LANG);
const REMOTE_INDEX = path.join(__dirname, '..', 'src', 'data', 'remoteAudioFiles.ts');
const AZ = /[əğıöüçşƏĞİÖÜÇŞ]|\b(dolab|verir|salam|oturan|adam|Masada)\b|\d+-(ci|cı|cu|cü)\b/;

// Numbers as the lessons teach them: a phone number digit by digit, a small number as a word.
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const numberWord = n => n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '');
const digits = g => g.split('').map(d => ONES[+d]).join(' ');
const sayNumbers = t => t
  .replace(/\b\d+(?: \d+){2,}\b/g, all => all.split(' ').map(digits).join(', '))   // 050 321 45 67
  .replace(/\d+/g, g => (g.length > 2 || (g.length > 1 && g[0] === '0') ? digits(g) : numberWord(+g)))
  .replace(/@/g, ' at ').replace(/\.com\b/g, ' dot com');

/** What the screen shows → what the app plays (same rules as speak() in DesignLesson.tsx). */
const shown = audioKey;
/** What the model reads: no Azerbaijani note in brackets, no [ad] slot, letters of a spelling apart, and “!” as “.”
 *  so the voice does not jump (docs/SESLENDIRME.md, rule 1). */
const toSay = t => shown(t).replace(/\s*\((?=[^)]*[əğıöüçşƏĞİÖÜÇŞ])[^)]*\)/g, '').replace(/\[[^\]]*\]/g, ' ')
  .replace(/[“”"]/g, '')
  .replace(/([a-z])([A-Z]{2,})\b/g, (_a, x, y) => x + y.toLowerCase()) // stress mark: underSTAND
  // 6 Dec 2026: “twenty-five” stays one number (Chirp read “twenty, five” as two: “20. 5”); only spelled letters split.
  .replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(one|two|three|four|five|six|seven|eight|nine)\b/gi, '$1~$2')
  .replace(/(\S)-(?=\S)/g, '$1, ').replace(/~/g, '-').replace(/!/g, '.').replace(/([.?,])\s+—\s+/g, '$1 ').replace(/\s+—\s+/g, ', ').replace(/\s+/g, ' ').replace(/\s+([.,?])/g, '$1')
  // 5 Dec 2026 (Whisper check): no emoji, list marks (· → –) become pauses, a name slot leaves no “Hi,.”, no comma at the end.
  .replace(/[^\x00-\x7F’]+/gu, m => (/[·→–]/.test(m) ? '. ' : ' ')).replace(/\s+/g, ' ').replace(/\s+([.,?])/g, '$1')
  .replace(/,([.?])/g, '$1').replace(/([.?])\s*\./g, '$1').replace(/,$/, '.').trim();
const english = t => /[A-Za-z]/.test(t) && !AZ.test(t);
/** 5 Dec 2026 (Whisper check, 5 tries each): the model cannot say these alone — it gives silence, “hmm” or babble.
 *  They go to the model written as they sound (key: the model text before this step); the screen still shows the text. */
/** 15 Dec 2026 (voice fix B, Whisper base.en + small.en): one take each, keyed by entry id so other voices of the same
 *  text keep their recordings. The model made up a name in the [ad] pause, heard “her” as “your”, dropped the “A” of
 *  “A little” and read BAKU as one word. Azerbaijani: small.en right, base.en “Azerbaijan” (no variant passed both). */
const SPOKEN_ID = {
  boy_26d175ba5e: 'My name is... Nice to meet you.',
  friend_1fdfc2d8dc: "What's her job.",
  strangerF_1a6822cfae: 'Hello. Do you speak, Azerbaijani?',
  strangerF_a4976be93a: "A little! I'm Turkish.",
  boy_de785c4ffe: 'B, A, K, U, nine, at mail dot com.',
  // The narrator's takes of the same chips (16 Dec 2026, Söhbəti sırala tray).
  narrator_e8517e7fd9: 'B, A, K, U, nine, at mail dot com.',
  narrator_85e8b0cb99: 'I, S, T, A, N, B, U, L.',
  narrator_ad20c12c2d: "What's her job.",
  narrator_0c64a09f45: 'Hello. Do you speak, Azerbaijani?',
  narrator_7fb8470190: "A little! I'm Turkish.",
};
const SPOKEN = {
  E: 'Ee.', 'S.': 'Ess.', T: 'Tee.', N: 'En.', M: 'Em.', D: 'Dee.', 'E, I': 'Ee, eye.', 'E, I.': 'Ee, eye.',
  'E, five.': 'Ee, five.', ten: 'Ten.', a: 'uh.', am: 'Am.', 'Ms.': 'Miz.',
  "It's A, double B, A, S, O, V, A at mail dot com.": "It's A. Double B. A, S, O, V, A, at mail dot com.",
};

// Who says a line: src/utils/voiceRole.ts (the lesson screen picks the recording with the same rule).

/** A line that plays another line's take in the same voice: role → text as the screen shows it → the recorded text.
 *  The entry lists it in `also`, and audioFiles.ts / remoteAudioFiles.ts map both texts to the one file.
 *  15 Dec 2026 (SES_KIMLIYI_AUDIT_3 §3): d7_c09's Söhbəti sırala row “Hellohowareyou! (çox sürətlə)” carries an
 *  Azerbaijani note, so english() keeps it out; Lamir's fast take of “Hellohowareyou?” (d8_c09) is that line. */
const SAME_TAKE = { boy: { 'Hellohowareyou! (çox sürətlə)': 'Hellohowareyou?' } };

const entries = new Map();
/** Every unit a line is used in (entries keep only 5 sources, so a unit's download list is built from this, not from them). */
const unitsOf = new Map();
function add(role, text, source) {
  const screen = shown(text);
  const t = SAME_TAKE[role]?.[screen] ?? screen;
  if (!t || !english(t)) return;
  const base = sayNumbers(toSay(t)).replace(/\s+/g, ' ').trim();
  const say = SPOKEN[base] ?? base;
  if (!say || !/[A-Za-z]/.test(say)) return;
  const key = `${role}\n${t}`;
  let e = entries.get(key);
  if (!e) {
    const id = `${role}_${crypto.createHash('sha1').update(key).digest('hex').slice(0, 10)}`;
    e = { id, role, text: t, say: SPOKEN_ID[id] ?? say, sources: [] };
    entries.set(key, e);
  }
  if (e.sources.length < 5 && !e.sources.includes(source)) e.sources.push(source);
  if (t !== screen && !e.also?.includes(screen)) (e.also ??= []).push(screen);
  const unit = +(/^a1_en_b(\d+)_/.exec(source)?.[1] ?? 0);
  if (unit) { if (!unitsOf.has(key)) unitsOf.set(key, new Set()); unitsOf.get(key).add(unit); }
}

function learnCard(c, src) {
  const n = 'narrator';
  if (c.type === 'teach') {
    for (const p of c.phrases || []) add(n, p.en, src);
    if (c.example) add(n, c.example.en, src);
    if (c.shortForm) { add(n, c.shortForm.full, src); add(n, c.shortForm.short, src); }
  } else if (c.type === 'word') {
    add(n, c.word.split(/\s*·\s*/).join('. '), src);
    for (const w of c.word.split(/\s*·\s*/)) add(n, w, src);
    add(n, c.example, src);
    if (c.shortForm) { add(n, c.shortForm.full, src); add(n, c.shortForm.short, src); }
  } else if (c.type === 'explain') {
    for (const s of c.sections || []) {
      for (const p of s.pairs || []) add(n, p.en, src);
      for (const m of s.scale?.marks || []) add(n, m.en, src);
      if (s.short) add(n, `${s.short.full}. ${s.short.short}`, src);
      for (const e of s.build?.examples || []) add(n, e.en, src);
    }
  }
}

// Tapping an option reads it only outside exams and listening tasks, and only when a word of it is in the glossary
// (sayOption in DesignLesson.tsx).
const sayable = o => o.split(/[^A-Za-z'’]+/).some(w => w && glossOf(w));
function task(t, src, quiet, order) {
  const n = 'narrator';
  for (const l of voicedLines(t)) add(l.role, l.text, src);
  // Canlı söhbət: the partner's “Sorry?” after a wrong pick, in the voice of each speaker of the chat (AUDIT_3 §7).
  for (const l of liveReactLines(t, liveChatWrongReact(t, taskOriginOrder(t.id, designLessons, order)))) add(l.role, l.text, src);
  if (t.type === 'voice') {
    if (t.sample) add(n, t.sample, src);
    if (t.rule?.answers?.[0]) add(n, t.rule.answers[0], src);
    for (const x of t.situation?.samples || []) add(n, x, src); // Kömək's examples (Situasiya cavabı)
    // V2 S3: each turn's Kömək examples, first answer and explanation examples are read by the narrator (the partner's
    // own lines come from voicedLines).
    for (const st of t.dialogue?.steps || []) if (st.kind === 'learner') {
      for (const x of st.samples) add(n, x, src);
      if (st.rule.answers[0]) add(n, st.rule.answers[0], src);
      for (const v of st.variants || []) add(n, v.explain?.example, src);
    }
  }
  if (t.type === 'choice') {
    const listening = Boolean(t.audio);
    // R1 “Cavabsız qalan” (V2 chatPick): a reading task — tapping a message selects it, nothing is read aloud.
    if (!quiet && !listening && !t.chatPick) for (const o of t.options || []) if (sayable(o)) add(n, o, src);
  }
  // R1 “Kimə?” (V2): after a right answer the notes are heard again (TƏLƏFFÜZÜ DİNLƏ), in the narrator's voice — listed
  // here on their own so the sound never depends on another task having the same line (Codex R1 risk 9).
  if (t.type === 'drag' && t.guests) for (const c of t.chips || []) add(n, c, src);
  if (t.type === 'write') for (const w of t.tiles || []) if (!/^[.,!?]+$/.test(w)) add(n, w, src);
  if (t.type === 'match' && t.mode === 'reply') for (const r of t.rows || []) add(n, r.az, src);
  if (t.type === 'match') for (const r of t.rows || []) if (!r.from || r.from === 'me') add(n, r.en, src);
  // “Söhbəti sırala” tray chips: the narrator reads them (OrderBoard onSayN, silent in exams; an Azerbaijani “(…)” note
  // is not read). 16 Dec 2026, owner: record them instead of the robot voice.
  if (t.type === 'match' && t.mode === 'order' && !quiet) for (const x of [...(t.rows || []).map(r => r.az), ...(t.extra || [])]) if (x) add(n, x.replace(/\s*\([^)]*\)/g, ''), src);
  for (const v of t.variants || []) add(n, v.explain?.example, src);
}

for (const raw of designLessons) {
  const lesson = resolveLesson(raw);
  const cards = [...(lesson.cards || []), ...(lesson.pool || [])];
  for (const c of cards) {
    const src = `${lesson.id}/${c.id}`;
    if (['intro', 'teach', 'word', 'explain'].includes(c.type)) { learnCard(c, src); continue; }
    const quiet = Boolean(lesson.exam || lesson.skillCheck);
    task(c, src, quiet, lesson.order);
    if (c.review) task({ ...c, ...c.review }, `${src}/review`, quiet, lesson.order);
  }
  for (const v of lesson.vocabulary || []) { add('narrator', v.word, `${lesson.id}/vocabulary`); add('narrator', v.example, `${lesson.id}/vocabulary`); }
}
// V2 screens that wait for their pictures (SCREENS_WAITING, unit switched on): their lines are listed ahead, so they are
// recorded and the screen has its voices the day it opens (owner 18 Dec 2026, SAHIB_QERARLARI §3: the S2 narrator lines).
// Nothing plays them before; a unit's download list takes a file only once it exists in audio-remote.
for (const raw of rawDesignLessons) {
  if (!SCREENS_ON[raw.unit ?? 1]) continue;
  const lesson = resolveLesson(withScreens(raw, SCREENS_ON, new Set()));
  for (const c of [...(lesson.cards || []), ...(lesson.pool || [])]) if (SCREENS_WAITING.has(c.id) && c.screen) {
    const src = `${lesson.id}/${c.id}`, quiet = Boolean(lesson.exam || lesson.skillCheck);
    task(c, src, quiet, lesson.order);
    if (c.review) task({ ...c, ...c.review }, `${src}/review`, quiet, lesson.order);
  }
}

const list = [...entries.values()].sort((a, b) => a.role.localeCompare(b.role) || a.text.localeCompare(b.text));
const voices = Object.fromEntries(Object.entries(VOICES).map(([role, v]) => [role, { clip: v.clip, clipText: v.clipText }]));
const manifest = { note: 'Made by scripts/build-audio-manifest.cjs — do not edit by hand.', voices, entries: list };
const json = JSON.stringify(manifest, null, 1) + '\n';

// A role needs a voice: the Qwen clip or (strangerM2, 18 Dec 2026: Chirp 3 HD only) a cloudVoice.
const missing = Object.entries(VOICES).filter(([, v]) => !v.clip && !v.cloudVoice).map(([r]) => r);
if (missing.length) { console.error(`Nümunəsi olmayan rol: ${missing.join(', ')}`); process.exit(1); }

const byText = {};
for (const e of list) {
  if (!fs.existsSync(path.join(AUDIO_DIR, `${e.id}.m4a`))) continue;
  for (const t of [e.text, ...(e.also || [])]) (byText[t] ??= []).push(e);
}
const index = [
  '// Made by scripts/build-audio-manifest.cjs from audio/audio_manifest.json — do not edit by hand.',
  '// Text as the screen shows it (audioKey) → voice → recorded file (assets/audio, docs/SESLENDIRME.md).',
  "import type { VoiceRole } from '../config/voices';",
  '',
  'export const AUDIO_FILES: Record<string, Partial<Record<VoiceRole, number>>> = {',
  ...Object.keys(byText).sort().map(t => `  ${JSON.stringify(t)}: { ${byText[t].map(e => `${e.role}: require('../../assets/audio/${e.id}.m4a')`).join(', ')} },`),
  '};',
  '',
].join('\n');
const recorded = list.filter(e => fs.existsSync(path.join(AUDIO_DIR, `${e.id}.m4a`))).length;

// Remote recordings: where each file lies (unitN/<id>) and which files a unit's lessons need. A line shared by two units
// is recorded once (in the folder of the unit voiced first), so a unit's list may point into another unit's folder.
const remoteFolders = fs.existsSync(REMOTE_DIR) ? fs.readdirSync(REMOTE_DIR).filter(d => /^unit\d+$/.test(d)).sort() : [];
const remotePath = {};
for (const d of remoteFolders) for (const f of fs.readdirSync(path.join(REMOTE_DIR, d))) if (f.endsWith('.m4a')) remotePath[f.slice(0, -4)] ??= `${d}/${f.slice(0, -4)}`;
const remoteByText = {};
const remoteUnits = {};
for (const e of list) {
  if (fs.existsSync(path.join(AUDIO_DIR, `${e.id}.m4a`)) || !remotePath[e.id]) continue;
  for (const t of [e.text, ...(e.also || [])]) (remoteByText[t] ??= []).push(e);
  for (const u of unitsOf.get(`${e.role}\n${e.text}`) ?? []) (remoteUnits[u] ??= new Set()).add(remotePath[e.id]);
}
const remoteIndex = [
  '// Made by scripts/build-audio-manifest.cjs from audio/audio_manifest.json and audio-remote/ — do not edit by hand.',
  '// Recordings kept OUTSIDE the app (AGENTS rule 16): text (audioKey) → voice → path under audio-remote/<lang> (unitN/<id>, no .m4a).',
  '// They are downloaded when a lesson of the unit opens (src/utils/remoteAudio.ts); no require(), so the app does not grow.',
  "import type { VoiceRole } from '../config/voices';",
  '',
  'export const REMOTE_AUDIO_FILES: Record<string, Partial<Record<VoiceRole, string>>> = {',
  ...Object.keys(remoteByText).sort().map(t => `  ${JSON.stringify(t)}: { ${remoteByText[t].map(e => `${e.role}: '${remotePath[e.id]}'`).join(', ')} },`),
  '};',
  '',
  '/** Unit → every remote file its lessons can play (downloaded when one of its lessons opens). */',
  'export const REMOTE_AUDIO_UNITS: Record<number, string[]> = {',
  ...Object.keys(remoteUnits).map(Number).sort((a, b) => a - b).map(u => `  ${u}: [${[...remoteUnits[u]].sort().map(p => `'${p}'`).join(', ')}],`),
  '};',
  '',
].join('\n');
const remote = Object.values(remoteByText).reduce((n, l) => n + l.length, 0);

if (process.argv.includes('--check')) {
  const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (old !== json) { console.error('audio/audio_manifest.json köhnədir: node scripts/build-audio-manifest.cjs'); process.exit(1); }
  const oldIndex = fs.existsSync(INDEX) ? fs.readFileSync(INDEX, 'utf8') : '';
  if (oldIndex !== index) { console.error('src/data/audioFiles.ts köhnədir: node scripts/build-audio-manifest.cjs'); process.exit(1); }
  const oldRemote = fs.existsSync(REMOTE_INDEX) ? fs.readFileSync(REMOTE_INDEX, 'utf8') : '';
  if (oldRemote !== remoteIndex) { console.error('src/data/remoteAudioFiles.ts köhnədir: node scripts/build-audio-manifest.cjs'); process.exit(1); }
  console.log(`audio manifest: ${list.length} sətir, ${recorded} səs faylı tətbiqdə, ${remote} yüklənən (audio-remote), aktualdır`);
} else {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, json);
  fs.writeFileSync(INDEX, index);
  fs.writeFileSync(REMOTE_INDEX, remoteIndex);
  const by = {}; for (const e of list) by[e.role] = (by[e.role] || 0) + 1;
  console.log(`audio/audio_manifest.json: ${list.length} sətir`, by, `· src/data/audioFiles.ts: ${recorded} fayl · src/data/remoteAudioFiles.ts: ${remote} fayl`);
}
