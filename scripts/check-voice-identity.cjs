// Voice identity (user, 15 Dec 2026: “this error must never happen again”; docs/ekran-v2/SES_KIMLIYI_AUDIT_3.md):
// a line is never played in another person's voice, and the sound never gives the answer away.
// Every rule below lists problems. Problems known on 15 Dec 2026 are in scripts/lib/voice-identity-known.json:
//   “fix” — to be fixed (the list only shrinks), “ok” — checked by hand and right as it is (with the reason).
// A problem that is in neither list fails the check. A listed problem that is gone fails too: delete its line.
//   node scripts/check-voice-identity.cjs            — the check
//   node scripts/check-voice-identity.cjs --list     — print every current problem (also the listed ones)
// Rules:
//   named   — the task names İlora, Lamir or Tessa, but a line of the task is in a stranger's voice: write
//             `speaker` / `heard.who` / `replyBy` / `from` so the line gets that character's voice.
//   gender  — the man/woman rule for a stranger (voiceRole.ts MALE) gives another answer than the same rule with
//             Azerbaijani letters read as letters (“qələmi” is not “əmi”, “sürücü” is a man). Say who speaks
//             (heard.name) or reword; MALE itself changes only together with new recordings.
//   two     — the same text is said by two different people in one task (the screen plays the first one's voice).
//   own     — a line the screen plays in a character's voice (dialog, chat, call, voice task, Söhbəti sırala /
//             tamamla rows, live chat “Sorry?”, call reaction) has no recording in that character's voice, in a unit
//             that is already recorded. Record it (docs/SESLENDIRME.md).
//   offline — the line's own recording is only downloaded (Bölmə 5+) and, before the download, the app's built-in
//             files hold another character's recording of the same text and no narrator one.
//   options — an answer option plays in a character's voice (it gives the answer away or sounds like a person):
//             options are read by the narrator.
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
const { designLessons } = require('../src/data/designLessons.ts');
const { resolveLesson, isTask, reviewTask } = require('../src/utils/designLesson.ts');
const { voicedLines, roleForText, roleOfWho, audioKey } = require('../src/utils/voiceRole.ts');
const { AUDIO_FILES } = require('../src/data/audioFiles.ts');
const { REMOTE_AUDIO_FILES, REMOTE_AUDIO_UNITS } = require('../src/data/remoteAudioFiles.ts');
const { liveChatWrongReact, taskOriginOrder } = require('../src/utils/liveChat.ts');

const KNOWN_FILE = path.join(__dirname, 'lib', 'voice-identity-known.json');
const STRANGER = new Set(['strangerF', 'strangerM']);
const spoken = text => /[A-Za-z]/.test(text || '');
// A main character named in the task text: the name with any case ending, or a {G|B|F[:case]} name slot.
const NAMED = [['G', /(?<!\p{L})(İlora|Ilora)/u, /\{G(?::\w+)?\}/], ['B', /(?<!\p{L})Lamir/u, /\{B(?::\w+)?\}/], ['F', /(?<!\p{L})Tessa/u, /\{F(?::\w+)?\}/]];
// voiceRole.ts MALE with Azerbaijani letters counted as letters: JS \b sees only a–z, so “qələmi” matched “əmi” and
// “nömrə” matched “Mr”, while “sürücü”, “dayı”, “qardaş” never matched. Same words, same whole-word rule, only the
// letter test is fixed, so a difference is this bug and nothing else.
const MALE_FIXED = /(?<!\p{L})(kişi|oğlan|ata|atası|qardaş|baba|əmi|dayı|müdir|aşpaz|sürücü|polis|ofisiant|satıcı oğlan|cənab|Mr\.?)(?!\p{L})/iu;
const ctxOf = t => `${t.prompt || ''} ${t.heard?.name || ''} ${t.heard?.sub || ''}`;
// The roleOfWho() decision for a stranger, with the fixed rule.
const fixedStranger = ctx => (MALE_FIXED.test(ctx) ? 'strangerM' : 'strangerF');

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

/** Lines the screen plays in a character's voice: voicedLines without the fields the screen only shows
 *  (chat.reply, thread lines and replies), without the gap sentence (read by expo-speech after the answer), and with the
 *  sentences of Söhbəti sırala / tamamla (rows[].az; rows[].en there is the turn number). */
function playedLines(t, lessonOrder) {
  const shown = { ...t, gap: undefined, thread: undefined, chat: t.chat && { ...t.chat, reply: undefined } };
  const order = t.type === 'match' && t.mode === 'order';
  if (order) shown.rows = undefined;
  const out = voicedLines(shown).map(l => ({ ...l, field: 'line' }));
  const ctx = ctxOf(t);
  if (order) for (const r of t.rows || []) if (r.from && r.from !== 'me') out.push({ role: roleOfWho(r.from, ctx), text: r.az, field: 'order row' });
  if (t.type === 'choice' && t.callReact?.text) out.push({ role: roleOfWho(t.callReact.who, ctx), text: t.callReact.text, field: 'callReact' });
  if (t.type === 'match' && t.mode === 'reply') {
    const react = liveChatWrongReact(t, taskOriginOrder(t.id, designLessons, lessonOrder));
    if (react) for (const who of new Set((t.rows || []).map(r => (r.from && r.from !== 'me' ? r.from : 'other')))) out.push({ role: roleOfWho(who, ctx), text: react, field: 'wrongReact' });
  }
  return out.filter(l => spoken(l.text));
}

const problems = new Map(); // key → description
const add = (rule, src, detail) => problems.set(`${rule}|${src}|${detail}`, true);
const recordedUnits = new Set();
const tasks = [];
for (const raw of designLessons) {
  const lesson = resolveLesson(raw);
  const unit = lesson.unit ?? 1;
  for (const card of [...lesson.cards, ...(lesson.pool || [])]) {
    if (!isTask(card)) continue;
    const { review: _r, ...main } = card;
    const versions = [['', main]];
    if (card.review) versions.push(['@review', reviewTask({ ...lesson, cards: [card], pool: [] }, card.id)]);
    for (const [v, t] of versions) tasks.push({ lesson, unit, src: `${lesson.id}/${card.id}${v}`, t });
  }
}
// A unit counts as recorded once any of its played lines has its own recording (Bölmə 7+ before voicing is skipped).
for (const { unit, t, lesson } of tasks) if (!recordedUnits.has(unit) && playedLines(t, lesson.order).some(l => hasOwn(l.text, l.role, unit))) recordedUnits.add(unit);

for (const { lesson, unit, src, t } of tasks) {
  const ctx = ctxOf(t);
  const all = voicedLines(t);
  // named
  const named = NAMED.filter(([, name, slot]) => name.test(ctx) || slot.test(ctx)).map(([who]) => who);
  if (named.length) for (const l of all) if (STRANGER.has(l.role) && spoken(l.text)) add('named', src, `${l.role}: ${audioKey(l.text)}`);
  // gender: only lines whose stranger voice came from the man/woman rule
  for (const l of all) if (STRANGER.has(l.role) && roleOfWho('other', ctx) === l.role && fixedStranger(ctx) !== l.role) add('gender', src, `${l.role}→${fixedStranger(ctx)}: ${audioKey(l.text)}`);
  // two
  const byKey = new Map();
  for (const l of all) { const k = audioKey(l.text); if (!byKey.has(k)) byKey.set(k, new Set()); byKey.get(k).add(l.role); }
  for (const [k, roles] of byKey) if (roles.size > 1 && spoken(k)) add('two', src, `${[...roles].join('+')}: ${k}`);
  // own / offline
  for (const l of playedLines(t, lesson.order)) {
    if (l.role === 'narrator') continue;
    const own = hasOwn(l.text, l.role, unit);
    if (!own && recordedUnits.has(unit)) add('own', src, `${l.role} (${l.field}): ${audioKey(l.text)}`);
    if (own === 'remote') {
      const app = AUDIO_FILES[audioKey(l.text)];
      if (app && app.narrator === undefined && Object.keys(app).some(r => r !== l.role)) add('offline', src, `${l.role}→${Object.keys(app)[0]}: ${audioKey(l.text)}`);
    }
  }
  // options
  if (t.type === 'choice') for (const o of t.options || []) { const r = roleForText(t, o); if (r !== 'narrator' && spoken(o)) add('options', src, `${r}: ${audioKey(o)}`); }
}

const current = [...problems.keys()].sort();
if (process.argv.includes('--list')) { for (const k of current) console.log(k); console.log(`\n${current.length} problem`); process.exit(0); }
const known = JSON.parse(fs.readFileSync(KNOWN_FILE, 'utf8'));
const listed = new Set([...Object.keys(known.fix || {}), ...Object.keys(known.ok || {})]);
const fresh = current.filter(k => !listed.has(k));
const gone = [...listed].filter(k => !problems.has(k));
const byRule = {};
for (const k of current) { const r = k.split('|')[0]; byRule[r] = (byRule[r] || 0) + 1; }
if (fresh.length || gone.length) {
  if (fresh.length) console.log(`FAIL: ${fresh.length} yeni səs xətası (scripts/check-voice-identity.cjs başındakı qaydalara bax):\n  ${fresh.slice(0, 40).join('\n  ')}${fresh.length > 40 ? '\n  …' : ''}`);
  if (gone.length) console.log(`FAIL: ${gone.length} xəta artıq yoxdur — scripts/lib/voice-identity-known.json-dan sil:\n  ${gone.slice(0, 40).join('\n  ')}${gone.length > 40 ? '\n  …' : ''}`);
  process.exit(1);
}
console.log(`PASS: səs kimliyi — yeni xəta yoxdur; düzəlməli qalan ${Object.keys(known.fix || {}).length}, yoxlanıb düz sayılan ${Object.keys(known.ok || {}).length} (${Object.entries(byRule).map(([r, n]) => `${r} ${n}`).join(', ')}).`);
