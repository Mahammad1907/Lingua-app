// Voice identity (user, 15 Dec 2026: “this error must never happen again”; docs/ekran-v2/SES_KIMLIYI_AUDIT_3.md):
// a line is never played in another person's voice, and the sound never gives the answer away.
// Every rule below lists problems. Problems known on 15 Dec 2026 are in scripts/lib/voice-identity-known.json:
//   “fix” — to be fixed (the list only shrinks), “ok” — checked by hand and right as it is (with the reason).
// A problem that is in neither list fails the check. A listed problem that is gone fails too: delete its line.
//   node scripts/check-voice-identity.cjs            — the check
//   node scripts/check-voice-identity.cjs --list     — print every current problem (also the listed ones)
// Rules:
//   named   — the task (its line, heard.name, or the chat / thread partner) names İlora, Lamir or Tessa, but a line of
//             the task is in a stranger's voice: write `speaker` / `heard.who` / `replyBy` / `from` so the line gets that
//             character's voice.
//   gender  — a stranger's man/woman voice is read from the task line (no heard.name / situation.who / partner says who
//             speaks: voiceRole.ts genderContext), and that line names a relative (ata, qardaş, baba, əmi, dayı + ending).
//             The relative is someone in a photo, not the speaker, but MALE would read him as the speaker. Say who
//             speaks: heard: { who: 'other', name: '…' } (15 Dec 2026; MALE now reads Azerbaijani letters and endings).
//   two     — the same text is said by two different people in one task (the screen plays the first one's voice).
//   own     — a line the screen plays in a character's voice (dialog, chat, call, voice task, Söhbəti sırala /
//             tamamla rows, live chat “Sorry?” (liveReactLines), call reaction) has no recording in that character's
//             voice, in a unit that is already recorded. Record it (docs/SESLENDIRME.md).
// Code guards (fixed 15 Dec 2026, must stay fixed — they fail at once, there is no list for them):
//   audioFor — lessonAudio.audioFor plays the line's own voice, else the narrator, else nothing (expo-speech): never
//              another character's recording (before, Tessa's “OK!” played a strange woman until Bölmə 5 was downloaded).
//   who reads — answer options, word tiles, samples, answers, rule cards and the learner's own messages are read by the
//              narrator (sayN / speak(…, 'narrator')); every call that uses the speaker's voice is in SPEAKER_CALLS /
//              SAY_USES; “Sözü tamamla” options and “Söhbəti sırala” chips are silent in exams. A character's voice on the
//              right option gave it away. Söhbəti sırala / tamamla: chips by the narrator, the speaker's voice only after
//              Yoxla; live chat “Sorry?” in the voice of the turn's partner.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const compile = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true, jsx: ts.JsxEmit.React },
}).outputText, f);
require.extensions['.ts'] = compile;
require.extensions['.tsx'] = compile;
for (const ext of ['.m4a', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ttf', '.otf']) require.extensions[ext] = (m, f) => { m.exports = f; };

const ROOT = path.join(__dirname, '..');
const assert = require('node:assert');
// expo-audio and the downloaded files are native: lessonAudio.audioFor runs here with them replaced by stand-ins.
const Module = require('node:module');
const realLoad = Module._load;
let REMOTE_AUDIO_FILES_FOR_GUARD = {};
let audioKeyForGuard = t => t;
const remoteCalls = [];
let downloaded = true; // the stand-in answers as if the unit's files are on the phone (true) or not yet (false)
Module._load = function load(request, parent, isMain) {
  if (request === 'expo-audio') return { createAudioPlayer: () => ({}) };
  if (/remoteAudio$/.test(request) && /lessonAudio\.ts$/.test(parent?.filename || '')) {
    return { remoteAudioFor: (text, role, exact) => {
      remoteCalls.push({ text, role, exact });
      const voices = downloaded ? REMOTE_AUDIO_FILES_FOR_GUARD[audioKeyForGuard(text)] : undefined;
      if (!voices) return undefined;
      if (exact) return voices[role] ? { uri: `remote:${role}` } : undefined;
      const any = voices[role] ? role : voices.narrator ? 'narrator' : Object.keys(voices)[0];
      return { uri: `remote:${any}` };
    } };
  }
  return realLoad.call(this, request, parent, isMain);
};
const { designLessons } = require('../src/data/designLessons.ts');
const { resolveLesson, isTask, reviewTask } = require('../src/utils/designLesson.ts');
const { voicedLines, liveReactLines, genderContext, roleOfWho, audioKey } = require('../src/utils/voiceRole.ts');
// The man/woman word rule (MALE in voiceRole.ts) on its own — the `own` rule only notices a slip in units already recorded.
for (const w of ['oğlanın', 'kişidir', 'Albomdakı kişi həkimdir', 'sürücüsü', 'müdirin', 'atası', 'qardaşım', 'Mr. Smith', 'polisdir', 'cənab'])
  assert.equal(roleOfWho('other', w), 'strangerM', `MALE: “${w}” is a man`);
for (const w of ['qələmi', 'nömrə', 'əmin', 'əminəm', 'Mrs. Smith', 'ofisiantka', 'sürücülük', 'müdiriyyət', 'qız', 'qadındır', 'Yeni tanış'])
  assert.equal(roleOfWho('other', w), 'strangerF', `MALE: “${w}” is not a man`);
const { AUDIO_FILES } = require('../src/data/audioFiles.ts');
const { REMOTE_AUDIO_FILES, REMOTE_AUDIO_UNITS } = require('../src/data/remoteAudioFiles.ts');
const { liveChatWrongReact, taskOriginOrder } = require('../src/utils/liveChat.ts');
REMOTE_AUDIO_FILES_FOR_GUARD = REMOTE_AUDIO_FILES;
audioKeyForGuard = audioKey;
const { audioFor } = require('../src/utils/lessonAudio.ts');
Module._load = realLoad;

// Guard: audioFor gives exactly: own voice (built in, then downloaded) → narrator (built in, then downloaded) → none.
// Never another character's recording, and the speaker's own downloaded file before the built-in narrator.
const ROLES = ['narrator', 'girl', 'boy', 'friend', 'strangerF', 'strangerM', 'strangerM2'];
let guarded = 0;
const guardKeys = [...new Set([...Object.keys(AUDIO_FILES), ...Object.keys(REMOTE_AUDIO_FILES)])];
for (const state of [true, false]) for (const key of guardKeys) for (const role of ROLES) {
  downloaded = state;
  const voices = AUDIO_FILES[key] || {};
  const remote = state ? REMOTE_AUDIO_FILES[key] || {} : {};
  const want = voices[role] !== undefined ? voices[role]
    : role !== 'narrator' && remote[role] ? { uri: `remote:${role}` }
    : voices.narrator !== undefined ? voices.narrator
    : remote.narrator ? { uri: 'remote:narrator' } : undefined;
  remoteCalls.length = 0;
  assert.deepStrictEqual(audioFor(key, role), want, `audioFor(“${key}”, ${role})${state ? '' : ', yükləmədən əvvəl,'} öz səs → diktor → heç nə sırasını pozur (başqa personajın faylı?) — AGENTS 22`);
  assert.ok(remoteCalls.every(c => c.exact), `audioFor(“${key}”, ${role}) yüklənən faylı dəqiq olmayan rolla axtarır — AGENTS 22`);
  guarded += 1;
}

// Guard: who reads what on the lesson screen. Every speak() call without the narrator, and every place that uses `say`
// (the line's speaker in this task), is listed here: these are the lines a character says (or cards with no task, where
// the speaker is the narrator anyway). Options, tiles, samples, answers, rules and the learner's own words use
// sayN / speak(…, 'narrator'). A new or changed call fails until it is added here — decide who reads it first.
const SPEAKER_CALLS = [
  'speak()', // a comment (“speak() picks the voice …”)
  'speak(reply)', 'speak(react)', // the partner's answer after a right answer
  'speak(t, 0.85)', 'speak(t, 0.85)', 'speak(t, r ?? 0.85)', 'speak(t, r ?? 0.85)', // cards with no task: stones, word, explain, teach
  "speak(current.word.split(/\\s*·\\s*/).join('. '), 0.85)", "speak(current.phrases.map(p => p.en).join('. '), 0.85)",
  "speak(t.replace(/…/g, ''), 0.85)", // say(): the speaker of the line
  'speak(audio!, 0.85)', 'speak(audio!, 0.85)', 'speak(audio, 0.85)', 'speak(audio, 0.85)', 'speak(audio, 0.85, false)', 'speak(audio!, 0.85, true)',
  'speak(audio, 0.85, listeningTask)', 'speak(audio, 0.85, listeningTask)', 'speak(audio, 0.85, listeningTask)', 'speak(audio, 0.85, listeningTask)',
  'speak(audio, 0.85, hearFirst)', 'speak(audio, 0.85, hearFirst)', // V2 W1.sesli: the voice message in the chat (▶ and speed), the recording's own voice
  'speak(bubbleText, 0.85)',
  "speak(t.replace(/…/g, ''), 0.85, false, listeningTask && t === audio ? undefined : 'narrator')", // the heard recording again, else the narrator
  "speak(t.replace(/…/g, ''), 0.85, false, listeningTask && t === audio ? undefined : 'narrator')", // the same in the practice-right panel (17 Dec 2026)
  'speak(t, 0.85, false, voice ?? roleOfWho(who, genderContext(task)))', // sayAs: live chat “Sorry?” in the voice of the turn's partner (its written stranger voice first, 18 Dec 2026)
  // V2 L1 “Kimə?”: each person's line, and the target's “Thanks!”, in the voice the data names (give.people[].voice).
  'speak(p.line, 0.85, true, p.voice, ok => { if (ok) setGiveHeard(h => h.includes(p.label) ? h : [...h, p.label]); then?.(ok); })',
  'speak(prep.thanks.text, 0.85, false, roleOfWho(prep.thanks.from, genderContext(task)))', // L1 “Hazırla”: the customer who takes the tray thanks in their own voice (Faza 1)
  'speak(give.thanks, 0.85, false, to?.voice)',
  // V2 S1.novbe (Faza 1, 18 Dec 2026): the two people's lines at the table, each in the voice the data names (overheard.people[].voice).
  'speak(p.line, 0.85, false, p.voice, ok => { const at = sequence.current; setTalkGap(false); if (!ok || i + 1 >= overheard.people.length) return; setTalkGap(true); setTimeout(() => { if (sequence.current === at) step(i + 1); else setTalkGap(false); }, TALK_GAP); })',
  // V2 S1 “Danış” (17 Dec 2026): the partner's line in their own voice (roleForText of the task) — the phone call card's
  // ▶ and speed, and the line playing once by itself when the card opens.
  'speak(audio!, 0.85)', 'speak(audio!, 0.85)', 'speak(sAuto, 0.85)',
  // V2 S3 “Mini dialoq” (17 Dec 2026): the partner's lines (and their replay) in their own voice — roleForText of the task,
  // which voicedLines gives the stranger's voice (dialogue partner lines, branches, repair); examples go through sayNarrator.
  'speak(text, rate, false, undefined, onEnd)',
  // V2 S2 “Soruş və hazırla” (18 Dec 2026): the named partner's answer, “Sorry?” and “Oh, thanks!” (act lines, voicedLines
  // gives them the replyBy character's voice — check-screens S2.hazirla asserts it).
  'speak(text, rate, false, undefined, onEnd)',
  // Faza 2 L1 “Qeyd et”: the video's line (▶ and speed) in the pictured woman's voice (task.heard.voice → roleForText).
  'speak(audio, 0.85, listeningTask)', 'speak(audio, 0.85, listeningTask)',
  // L1 “Fərqi eşit” / “Son qərar” (Faza 2, SpotBoard): the task's line on the picture's ▶ and its speed pill — the same task audio in heard.voice, as AudioPanel.
  'speak(audio, 0.85, listeningTask)', 'speak(audio, 0.85, listeningTask)',
].sort();
const SAY_USES = ['say(task.callReact!.text) in <SoundButton>', 'say(l.text) in <SayBubble>', '<LiveChat onSay={say}>', '<MatchBoard onSay={say}>',
  '<ChatThread onSay={say}>', '<SituationTalk onSay={say}>'].sort();
const DL = fs.readFileSync(path.join(ROOT, 'src/components/design/DesignLesson.tsx'), 'utf8');
function callAt(src, i) {
  let depth = 0, quote = null;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (quote) { if (c === '\\') j++; else if (c === quote) quote = null; continue; }
    if (c === "'" || c === '"' || c === '`') quote = c;
    else if (c === '(') depth++;
    else if (c === ')' && --depth === 0) return src.slice(i, j + 1).replace(/\s+/g, ' ');
  }
  return src.slice(i, i + 80);
}
function argsOf(call) {
  const inner = call.slice(call.indexOf('(') + 1, -1), out = [];
  let depth = 0, quote = null, cur = '';
  for (let j = 0; j < inner.length; j++) {
    const c = inner[j]; cur += c;
    if (quote) { if (c === '\\') cur += inner[++j]; else if (c === quote) quote = null; continue; }
    if (c === "'" || c === '"' || c === '`') quote = c;
    else if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) depth--;
    else if (c === ',' && !depth) { out.push(cur.slice(0, -1).trim()); cur = ''; }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
const speakerCalls = [...DL.matchAll(/(?<![\w.])speak\(/g)].map(m => callAt(DL, m.index)).filter(c => argsOf(c)[3] !== "'narrator'").sort();
const sayUses = [...DL.matchAll(/(?<![\w.])say\(|=\{say\}/g)].map(m => {
  const comp = (DL.slice(0, m.index).match(/<([A-Z]\w*)(?![\s\S]*<[A-Z])/) || [])[1];
  return m[0] === '={say}' ? `<${comp} onSay={say}>` : `${callAt(DL, m.index)} in <${comp}>`;
}).sort();
assert.deepStrictEqual(speakerCalls, SPEAKER_CALLS, 'DesignLesson: speak() çağırışları dəyişib — variant, cavab, nümunə, qayda, öyrənənin öz sözü diktorla (sayN / speak(…, \'narrator\')); personaj sətridirsə SPEAKER_CALLS-a əlavə et — AGENTS 22');
assert.deepStrictEqual(sayUses, SAY_USES, 'DesignLesson: `say` (danışanın səsi) yeni yerdə işlənir — variant/daş/nümunə/öyrənənin sözü sayN ilə; personaj sətridirsə SAY_USES-a əlavə et — AGENTS 22');
// `say` / `speak` passed as a value (onSay={ say }, cond ? say : …, onPlay={speak}) would slip past the two lists above:
// apart from calls, `={say}` and the definitions, only these two comment words may use the names.
const bareUses = ['say', 'speak'].flatMap(id => [...DL.matchAll(new RegExp(`(?<![\\p{L}\\d_$.'"])${id}(?![\\p{L}\\d_$'"])`, 'gu'))]
  .filter(m => !/^\(/.test(DL.slice(m.index + id.length)) && !/^=\{say\}/.test(DL.slice(m.index - 2)) && !/^\s*=\s*useCallback|^\s*=\s*\(t: string\)/.test(DL.slice(m.index + id.length)))
  .map(m => DL.slice(m.index, m.index + id.length + 4)));
assert.deepStrictEqual(bareUses.sort(), ['say it.', 'speak now'], 'DesignLesson: `say`/`speak` başqa yolla ötürülür (məs. onSay={ say }) — sayN işlət və ya siyahıya əlavə et — AGENTS 22');
assert.ok(/const sayN = \(t: string\) => speak\([^)]*\), 0\.85, false, 'narrator'\);/.test(DL), 'DesignLesson: sayN (diktor) yoxdur');
assert.ok(/const file = audioFor\(value, voice \?\? roleForText\(taskRef\.current, value\)\);/.test(DL), 'DesignLesson: speak() verilən səsi (voice) audioFor-a ötürmür');
assert.ok(/<GapSentence[^\n]*onSay=\{lesson\.exam \|\| lesson\.skillCheck \? undefined : sayN\}/.test(DL), 'DesignLesson: “Sözü tamamla” variantları diktorla və imtahanda səssiz olmalıdır');
assert.ok(/reactTimer\.current = setTimeout\(\(\) => speak\(reply\), 350\)/.test(DL) && /const stopAudio = [^\n]*clearTimeout\(reactTimer\.current\)/.test(DL), 'DesignLesson: cavab səsi (reply) kart dəyişəndə və ekrandan çıxanda dayanmalıdır (reactTimer)');
const TS = fs.readFileSync(path.join(ROOT, 'src/components/design/TaskScreens.tsx'), 'utf8');
// W1 (16 Dec 2026): the ▶ reads the sentence as it should be (sayAs: spelling fixed) — still by onSayMine (narrator);
// “Bir hissə qaldı”: the earlier message(s) get their own ▶, also onSayMine, never the partner's onSay.
assert.ok(/onPress=\{\(\) => onSayMine\(sayAs \? sayAs\(mine\) : mine\)\}/.test(TS) && /onPress=\{\(\) => onSayMine\(sayAs \? sayAs\(m\) : m\)\}/.test(TS)
  && !/onSay\((?:sayAs\()?(?:mine|m)\b/.test(TS), 'ChatThread: öyrənənin öz mesajları (əvvəlkilər də) partnyorun səsi ilə oxunur — onSayMine');
// A wrong answer is never read in the narrator's (model) voice (owner, 16 Dec 2026, every chat): no ▶ under a wrong message.
const CT = fs.readFileSync(path.join(ROOT, 'src/components/design/ChatTimeline.tsx'), 'utf8');
assert.ok((TS.match(/!missed && onSayMine/g) || []).length === 2 && /missed=\{single\?\.status === 'wrong' \|\| \(textHelpActive && single\?\.status === 'unknown'\)\}/.test(DL)
  && /checked && onSay && st\.mark !== 'wrong' \? <SoundButton/.test(CT), 'Çat: səhv cavabda öyrənənin balonunda ▶ olmamalıdır (diktor səhv cümləni oxumur) — missed / st.mark');
assert.ok(/<ChatTimeline[\s\S]{0,400}?onSay=\{sayN\}/.test(DL), 'ChatTimeline: öyrənənin öz mesajları diktorla (sayN) oxunmalıdır');
// Söhbəti sırala / tamamla (15 Dec 2026, SES_KIMLIYI_AUDIT_3 §3): the speaker's voice on a chip or a ▶ before Yoxla would
// give the order (or the right word) away — chips by the narrator (silent in exams), the speaker's voice only after Yoxla.
assert.ok(/<MatchBoard[^\n]*\n[^\n]*onSayN=\{lesson\.exam \|\| lesson\.skillCheck \? undefined : sayN\}/.test(DL), 'DesignLesson: “Söhbəti sırala” çipləri diktorla (onSayN={… sayN}) və imtahanda səssiz olmalıdır');
assert.ok(/onPress=\{\(\) => \{ onSayN\?\.\(t\.replace\(\/\\s\*\\\(\[\^\)\]\*\\\)\/g, ''\)\); onPlace\(t\); \}\}/.test(TS) && !/onSay\?\.\(t\); onPlace\(t\)/.test(TS), 'OrderBoard: çip (cavab variantı) diktorla oxunmalıdır — onSayN, mötərizədəki Azərbaycanca qeyd oxunmur (d7_c09)');
assert.ok(/onPress=\{\(\) => \(disabled \? onSay\?\.\(value\) : onActive\(r\.en\)\)\}/.test(TS), 'OrderBoard: yerləşən sətir danışanın səsi ilə yalnız Yoxla-dan sonra oxunur');
assert.ok(/\{onSay && value && disabled && mark !== 'wrong' \? <SoundButton/.test(TS) && !/\{onSay && value \? <SoundButton/.test(TS) && !/\{onSay && value && disabled \? <SoundButton/.test(TS),
  'GapBoard: ▶ yalnız Yoxla-dan sonra (əvvəl düz söz personajın, səhv söz robotun səsi idi) və səhv sətirdə ▶ yoxdur — səhv cümlə oxunmur (sahib, 17 Dek)');
// Live chat “Sorry?” (AUDIT_3 §7): in the voice of the turn's partner, not looked up by text (a chat has several partners).
const LCS = fs.readFileSync(path.join(ROOT, 'src/components/design/LiveChat.tsx'), 'utf8');
assert.ok(/<LiveChat\b[\s\S]{0,400}?onSayReact=\{sayAs\}/.test(DL) && /onPress=\{\(\) => onSayReact\(wrongReact, who, row\?\.voice\)\}/.test(LCS) && !/onSay\(wrongReact\)/.test(LCS),
  'LiveChat: “Sorry?” növbənin partnyorunun səsi ilə oxunmalıdır (onSayReact={sayAs}, who, the row’s written stranger voice) — AUDIT_3 §7');

const KNOWN_FILE = path.join(__dirname, 'lib', 'voice-identity-known.json');
const STRANGER = new Set(['strangerF', 'strangerM', 'strangerM2']);
const spoken = text => /[A-Za-z]/.test(text || '');
// A main character named in the task text: the name with any case ending, or a {G|B|F[:case]} name slot.
const NAMED = [['G', /(?<!\p{L})(İlora|Ilora)/u, /\{G(?::\w+)?\}/], ['B', /(?<!\p{L})Lamir/u, /\{B(?::\w+)?\}/], ['F', /(?<!\p{L})Tessa/u, /\{F(?::\w+)?\}/]];
// Where the task names its people: the task line, heard.name / heard.sub, and the chat / thread partner.
const namedText = t => [t.prompt, t.heard?.name, t.heard?.sub, t.chat?.partner, t.thread?.partner].filter(Boolean).join(' ');
// A relative with any ending (atan, qardaşın, babası, əmisi, dayın): in a task line he is someone in a photo.
const FAMILY = /(?<!\p{L})(ata|qardaş|baba|əmi|dayı)\p{L}*/iu;

// Which recordings exist: built-in (AUDIO_FILES) and downloaded, per unit (REMOTE_AUDIO_UNITS lists what a unit fetches).
const remoteIn = unit => new Set(REMOTE_AUDIO_UNITS[unit] || []);
const remoteCache = new Map();
function hasOwn(text, role, unit) {
  const key = audioKey(text);
  if (AUDIO_FILES[key]?.[role] !== undefined) return 'app';
  const p = REMOTE_AUDIO_FILES[key]?.[role];
  if (!p) return '';
  if (!remoteCache.has(unit)) remoteCache.set(unit, remoteIn(unit));
  return remoteCache.get(unit).has(p) && fs.existsSync(path.join(ROOT, 'audio-remote', 'en', `${p}.m4a`)) ? 'remote' : '';
}

/** Lines the screen plays in a character's voice: voicedLines (call reaction included) without the fields the screen
 *  only shows (chat.reply, thread lines and replies), without the gap sentence (read by expo-speech after the answer),
 *  with the sentences of Söhbəti sırala / tamamla labelled 'order row', and the live chat “Sorry?” of each partner.
 *  The thread stays with its partner and no lines, so the man/woman rule reads the same context as the screen. */
function playedLines(t, lessonOrder) {
  const shown = { ...t, gap: undefined, thread: t.thread && { ...t.thread, lines: [], replies: [] }, chat: t.chat && { ...t.chat, reply: undefined } };
  const order = t.type === 'match' && t.mode === 'order';
  if (order) shown.rows = undefined;
  const out = voicedLines(shown).map(l => ({ ...l, field: 'line' }));
  const ctx = genderContext(t);
  if (order) for (const r of t.rows || []) if (r.from && r.from !== 'me') out.push({ role: r.voice ?? roleOfWho(r.from, ctx), text: r.line ? r.line.replace('___', () => r.az ?? '') : r.az, field: 'order row' });
  for (const l of liveReactLines(t, liveChatWrongReact(t, taskOriginOrder(t.id, designLessons, lessonOrder)))) out.push({ ...l, field: 'wrongReact' });
  return out.filter(l => spoken(l.text));
}

const problems = new Map(); // key → description
let into = problems; // where add() writes: the app's lessons, or (below) the lessons with every override let in
const add = (rule, src, detail) => into.set(`${rule}|${src}|${detail}`, true);
const recordedUnits = new Set();
const tasksOf = lessons => { const tasks = []; for (const raw of lessons) {
  const lesson = resolveLesson(raw);
  const unit = lesson.unit ?? 1;
  for (const card of [...lesson.cards, ...(lesson.pool || [])]) {
    if (!isTask(card)) continue;
    const { review: _r, ...main } = card;
    const versions = [['', main]];
    if (card.review) versions.push(['@review', reviewTask({ ...lesson, cards: [card], pool: [] }, card.id)]);
    for (const [v, t] of versions) tasks.push({ lesson, unit, src: `${lesson.id}/${card.id}${v}`, t });
  }
} return tasks; };
const tasks = tasksOf(designLessons);
// A unit counts as recorded once any of its played lines has its own recording (Bölmə 7+ before voicing is skipped).
for (const { unit, t, lesson } of tasks) if (!recordedUnits.has(unit) && playedLines(t, lesson.order).some(l => hasOwn(l.text, l.role, unit))) recordedUnits.add(unit);

const collect = list => { for (const { lesson, unit, src, t } of list) {
  const names = namedText(t);
  const all = voicedLines(t);
  // named
  const named = NAMED.filter(([, name, slot]) => name.test(names) || slot.test(names)).map(([who]) => who);
  if (named.length) for (const l of all) if (STRANGER.has(l.role) && spoken(l.text)) add('named', src, `${l.role}: ${audioKey(l.text)}`);
  // gender: the man/woman rule reads the task line (nothing names the speaker) and the line names a relative
  const fromLine = genderContext(t) === `${t.prompt || ''} ${t.heard?.sub || ''}`;
  if (fromLine && FAMILY.test(t.prompt || '')) for (const l of all) if (STRANGER.has(l.role) && spoken(l.text)) add('gender', src, `${l.role}: ${audioKey(l.text)}`);
  // two
  const byKey = new Map();
  for (const l of all) { const k = audioKey(l.text); if (!byKey.has(k)) byKey.set(k, new Set()); byKey.get(k).add(l.role); }
  for (const [k, roles] of byKey) if (roles.size > 1 && spoken(k)) add('two', src, `${[...roles].join('+')}: ${k}`);
  // own / offline
  for (const l of playedLines(t, lesson.order)) {
    if (l.role === 'narrator') continue;
    const own = hasOwn(l.text, l.role, unit);
    if (!own && recordedUnits.has(unit)) add('own', src, `${l.role} (${l.field}): ${audioKey(l.text)}`);
  }
} };
collect(tasks);

const current = [...problems.keys()].sort();
if (process.argv.includes('--list')) { for (const k of current) console.log(k); console.log(`\n${current.length} problem`); process.exit(0); }
const known = JSON.parse(fs.readFileSync(KNOWN_FILE, 'utf8'));
const listed = new Set([...Object.keys(known.fix || {}), ...Object.keys(known.ok || {})]);
const fresh = current.filter(k => !listed.has(k));
// The V2 switch (19 Dec 2026, screens-switch-test OFF). A listed problem that is gone fails, as before — with one
// exception: its task is a V2 override the app does not show now (its unit's SCREENS_ON is off, or the id waits in
// SCREENS_WAITING) AND the very same problem is still found when every override is let in (the same pipeline as
// designLessons.ts). Then the entry belongs to the V2 card, which is only switched off, not fixed. ON with nothing
// waiting: no task is exempt, the rule is exactly as before. New problems (fresh) are never exempt in any state.
const { rawDesignLessons } = require('../src/data/designLessons.ts');
const { SCREEN_OVERRIDES, withScreens } = require('../src/data/screens/index.ts');
const { SCREENS_ON, SCREENS_WAITING } = require('../src/config/screensPilot.ts');
const hidden = new Set(); // `${lesson.id}/${card.id}` of every override the app does not show now
const replaced = new Set(); // … and of every override it does show (the old card under it is not shown)
for (const raw of rawDesignLessons) { const u = raw.unit ?? 1; for (const id of Object.keys(SCREEN_OVERRIDES[u] ?? {})) (!SCREENS_ON[u] || SCREENS_WAITING.has(id) ? hidden : replaced).add(`${raw.id}/${id}`); }
const srcCard = k => k.split('|')[1].replace(/@review$/, '');
let gone = [...listed].filter(k => !problems.has(k));
const switchedOff = [];
if (gone.some(k => hidden.has(srcCard(k)))) {
  const { withOrder } = require('../src/data/lessonOrder.ts'), { withExplains } = require('../src/data/explainCards.ts');
  const { withKindTags } = require('../src/data/errorKindTags.ts'), { withPronunciation } = require('../src/data/pronunciation/index.ts');
  const allOn = Object.fromEntries(Object.keys(SCREEN_OVERRIDES).map(u => [u, true]));
  const v2 = new Map(); into = v2;
  collect(tasksOf(rawDesignLessons.map(raw => withScreens(raw, allOn, new Set())).map(l => withOrder(l)).map(withExplains).map(withKindTags).map(withPronunciation)));
  into = problems;
  for (const k of gone) if (hidden.has(srcCard(k)) && v2.has(k)) switchedOff.push(k);
  gone = gone.filter(k => !switchedOff.includes(k));
}
// The same rule the other way (19 Dec 2026, u6d5_c08: the old card speaks strangerF, the V2 card strangerM): a listed
// problem of an OLD card that a shown V2 override replaces is kept when the very same problem is still found with every
// override switched off. Fresh problems are never exempt.
const oldShown = [];
if (gone.some(k => replaced.has(srcCard(k)))) {
  const { withOrder } = require('../src/data/lessonOrder.ts'), { withExplains } = require('../src/data/explainCards.ts');
  const { withKindTags } = require('../src/data/errorKindTags.ts'), { withPronunciation } = require('../src/data/pronunciation/index.ts');
  const allOff = Object.fromEntries(Object.keys(SCREEN_OVERRIDES).map(u => [u, false]));
  const old = new Map(); into = old;
  collect(tasksOf(rawDesignLessons.map(raw => withScreens(raw, allOff, new Set())).map(l => withOrder(l)).map(withExplains).map(withKindTags).map(withPronunciation)));
  into = problems;
  for (const k of gone) if (replaced.has(srcCard(k)) && old.has(k)) oldShown.push(k);
  gone = gone.filter(k => !oldShown.includes(k));
}
const byRule = {};
for (const k of current) { const r = k.split('|')[0]; byRule[r] = (byRule[r] || 0) + 1; }
if (fresh.length || gone.length) {
  if (fresh.length) console.log(`FAIL: ${fresh.length} yeni səs xətası (scripts/check-voice-identity.cjs başındakı qaydalara bax):\n  ${fresh.slice(0, 40).join('\n  ')}${fresh.length > 40 ? '\n  …' : ''}`);
  if (gone.length) console.log(`FAIL: ${gone.length} xəta artıq yoxdur — scripts/lib/voice-identity-known.json-dan sil:\n  ${gone.slice(0, 40).join('\n  ')}${gone.length > 40 ? '\n  …' : ''}`);
  process.exit(1);
}
console.log(`PASS: səs kimliyi — audioFor ${guarded} hal, variantlar diktorla; yeni xəta yoxdur; düzəlməli qalan ${Object.keys(known.fix || {}).length}, yoxlanıb düz sayılan ${Object.keys(known.ok || {}).length} (${Object.entries(byRule).map(([r, n]) => `${r} ${n}`).join(', ')}).${switchedOff.length ? ` V2 açarı sönük — bu kartlar köhnə ekrandadır, qeyd V2 kartınındır: ${switchedOff.join('; ')}` : ''}${oldShown.length ? ` V2 kartı açıqdır — bu qeydlər onun altındakı köhnə kartındır: ${oldShown.join('; ')}` : ''}`);
