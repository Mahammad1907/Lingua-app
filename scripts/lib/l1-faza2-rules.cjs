// Faza 2, package A (L1): the rules of the new L1 screens, added to check-screens' SCREEN_RULES, and their broken-copy
// tests (each broken copy must fail on ITS rule). Kept in its own file so parallel packages never edit the same lines.
const fs = require('node:fs');
const path = require('node:path');

/** Which recordings exist (text → voices), read from the generated lists (no audio file is loaded). */
function recorded() {
  const out = new Map();
  for (const f of ['audioFiles.ts', 'remoteAudioFiles.ts']) {
    const src = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'data', f), 'utf8');
    for (const m of src.matchAll(/^ {2}("(?:[^"\\]|\\.)*"): \{([^\n]*)\},?$/gm)) {
      const text = JSON.parse(m[1]);
      const voices = [...m[2].matchAll(/(\w+): /g)].map(x => x[1]);
      out.set(text, [...(out.get(text) ?? []), ...voices]);
    }
  }
  return out;
}
const REC = recorded();
const hasRecording = (text, voice) => (REC.get(text.replace(/…/g, '').replace(/\s+/g, ' ').trim()) ?? []).includes(voice);

/** The voice each chat face / character speaks with (AGENTS 22, 26: one face, one person, one voice). */
const FACE_VOICE = { bun: 'strangerF', glasses: 'strangerF', cafeman: 'strangerM', curly: 'strangerM2' };
const WHO_VOICE = { G: 'girl', B: 'boy', F: 'friend' };
const bare = s => s.replace(/[.!?]+$/, '').trim();
/** The pictures of the seated people and their voices (giveArt.ts), and the lines a pictured stranger's mouth can move with. */
const GIVE_ART_VOICE = { cafeman: 'strangerM', bun: 'strangerF', glasses: 'strangerF', ilora: 'girl', lamir: 'boy', curly: 'strangerM2' };
const SCENE_LIPS = JSON.parse(fs.readFileSync(path.join(__dirname, 'lipsync-scene.json'), 'utf8'));
const PLACES = ['course', 'cafe', 'office'];

const rules = {
  // L1 “Tap” (Faza 2, d3_c05): voice messages in a group chat; the learner taps the one the task asks for.
  'L1.tap'(t) {
    const g = t.tap;
    // Faza 4 G3 (19 Dec 2026): “Səhnədə tap” on a real picture — the places the line names (SpotBoard, the scene pictures).
    if (t.type === 'choice' && !g && t.hotspots) return spotRule(t, 'L1.tap', SCENE_ART);
    if (t.type !== 'choice' || !g) return ['L1.tap = choice + tap'];
    const out = [];
    if (t.audio || t.heard || t.chatPick || t.give || t.prepare || t.gap) out.push('L1.tap-da audio / heard / chatPick / give / prepare / gap olmaz — sətirlər tap.targets-dədir');
    const table = g.stage === 'table';
    if (g.stage !== 'chat' && !table) out.push(`L1.tap: naməlum səhnə “${g.stage}”`);
    if (table && !['course', 'cafe'].includes(g.place)) out.push(`L1.tap: masanın yeri “${g.place}” deyil (course / cafe)`);
    if (table ? g.targets.length !== 3 : g.targets.length < 3 || g.targets.length > 4) out.push(table ? 'L1.tap masa: üç nəfər (lövhə üç sütundur)' : 'L1.tap: 3–4 hədəf');
    const labels = g.targets.map(m => m.label);
    if (new Set(labels).size !== labels.length) out.push('hər hədəfin ayrı adı');
    if (JSON.stringify([...t.options].sort()) !== JSON.stringify([...labels].sort())) out.push('variantlar = hədəflər (tap.targets label)');
    const target = g.targets.find(m => m.label === t.answer);
    if (!target) out.push('cavab hədəflərdən deyil');
    for (const m of g.targets) {
      if (!m.line?.trim()) { out.push(`${m.label}: sətir boşdur`); continue; }
      // A face speaks only with its own voice; someone without a character has one of the app's faces (never the neutral mark).
      // At the table the person is their table pose: its voice is the picture's, and a stranger's mouth needs the line's timeline.
      if (table) {
        if (!GIVE_ART_VOICE[m.art]) out.push(`${m.label}: masa şəkli (art) yoxdur`);
        else if (GIVE_ART_VOICE[m.art] !== m.voice) out.push(`${m.label}: şəkil “${m.art}” ${GIVE_ART_VOICE[m.art]} səsi ilə danışır, datada ${m.voice}`);
        if (/^stranger/.test(m.voice) && !(SCENE_LIPS[m.voice] ?? []).includes(m.line)) out.push(`${m.label}: “${m.line}” lipsync-scene.json-da (${m.voice}) yoxdur — ağız tərpənməz`);
      } else {
        const want = m.who === 'other' ? FACE_VOICE[m.face] : WHO_VOICE[m.who];
        if (m.who === 'other' && !m.face) out.push(`${m.label}: üzü yoxdur (neytral işarə son vizual deyil)`);
        else if (want !== m.voice) out.push(`${m.label}: ${m.face ?? m.who} ${want ?? '?'} səsi ilə danışır, datada ${m.voice}`);
      }
      // No new audio: every line is a recording the app has, in that voice.
      if (!hasRecording(m.line, m.voice)) out.push(`${m.label}: “${m.line}” ${m.voice} səsində yazılmayıb`);
      if (target && m !== target && bare(m.line) === bare(target.line)) out.push(`${m.label} hədəflə eyni sözü deyir — eşidərək ayırmaq olmur`);
    }
    // The task text never hands over the heard line (AGENTS 21).
    if (target && `${t.prompt} ${t.hint ?? ''}`.includes(bare(target.line))) out.push('tapşırıq mətni hədəfin sətrini verir');
    for (const v of t.variants) if ('option' in v.match && !labels.includes(v.match.option)) out.push(`variant “${v.match.option}” hədəfi yoxdur`);
    for (const l of labels) if (l !== t.answer && !t.variants.some(v => v.match.option === l)) out.push(`“${l}” üçün səhv izahı yoxdur`);
    if (!t.fewerDrop?.length) out.push('Kömək üçün fewerDrop yoxdur');
    for (const o of t.fewerDrop ?? []) if (!labels.includes(o) || o === t.answer) out.push(`fewerDrop “${o}” səhv hədəf deyil`);
    if (labels.length - (t.fewerDrop?.length ?? 0) < 2) out.push('Kömək-dən sonra ən azı iki hədəf qalır');
    if (!g.narrowNote?.trim() || (!table && !g.react?.trim())) out.push('tap: react (çat) və narrowNote lazımdır');
    return out;
  },
  // L1 “Qeyd et” (Faza 2, d1_c07b): one line heard in a video, written as its subtitle (the lesson's answer field).
  'L1.qeyd'(t) {
    const c = t.caption;
    if (t.type !== 'write' || !c) return ['L1.qeyd = write + caption'];
    const out = [];
    if (!t.audio?.trim()) out.push('L1.qeyd: videonun sətri (audio) yoxdur');
    if (t.chat || t.tiles || t.letters || t.keypad || t.photo) out.push('L1.qeyd-də chat / tiles / letters / keypad / photo olmaz — cavab altyazıdır');
    if (!PLACES.includes(c.place)) out.push(`L1.qeyd: naməlum yer “${c.place}”`);
    // The pictured person speaks with their own voice, and the data says so (AGENTS 22): the picture, caption and heard agree.
    if (GIVE_ART_VOICE[c.art] !== c.voice) out.push(`şəkil “${c.art}” ${GIVE_ART_VOICE[c.art] ?? '?'} səsi ilə danışır, datada ${c.voice}`);
    if (t.heard?.voice !== c.voice) out.push(`heard.voice (${t.heard?.voice ?? 'yoxdur'}) videodakı adamın səsi (${c.voice}) deyil`);
    if (t.audio) {
      if (!hasRecording(t.audio, c.voice)) out.push(`“${t.audio}” ${c.voice} səsində yazılmayıb`);
      // A pictured stranger's mouth moves with their own recording (Faza 0): the line needs a timeline.
      if (/^stranger/.test(c.voice) && !(SCENE_LIPS[c.voice] ?? []).includes(t.audio)) out.push(`“${t.audio}” lipsync-scene.json-da (${c.voice}) yoxdur — ağız tərpənməz`);
      // Nothing English before the answer (AGENTS 21): the task text never shows the heard line.
      if (`${t.prompt} ${t.hint ?? ''} ${t.placeholder ?? ''} ${c.title}`.includes(bare(t.audio))) out.push('tapşırıq mətni eşidilən sətri verir');
    }
    if (!c.title?.trim()) out.push('L1.qeyd: videonun adı (title) yoxdur');
    return out;
  },
  'L1.ferq'(t) { return spotRule(t, 'L1.ferq', ['train_3cars', 'bg_gym_lockers']); },
  'L1.qerar'(t) { return spotRule(t, 'L1.qerar', ['lift_interior']); },
};

/** L1 “Fərqi eşit” (train cars) / “Son qərar” (lift buttons): the task's audio, in the speaker's own named voice; the options
 *  are places on the real picture, measured on the file. */
/** Each picture and how many places it has (train cars, lift buttons, lockers, gates, mats — counted on the files). */
const SPOT_ART = { train_3cars: 3, lift_interior: 4, bg_gym_lockers: 4, bg_airport_board: 4, mats_numbered_blank_4: 4 };
const SPOT_UNIT = { train_3cars: 'vaqon', lift_interior: 'düymə', bg_gym_lockers: 'dolab', bg_airport_board: 'qapı', mats_numbered_blank_4: 'döşək' };
/** L1.tap on a picture (Faza 4): the scene pictures of Bölmə 2. */
const SCENE_ART = ['bg_gym_lockers', 'bg_airport_board', 'mats_numbered_blank_4'];
const says = (text, line) => new RegExp(`(^|[^\\p{L}])${bare(line).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\p{L}]|$)`, 'u').test(text);
function spotRule(t, mode, arts) {
  const h = t.hotspots;
  if (t.type !== 'choice' || !h) return [`${mode} = choice + hotspots`];
  const out = [];
  if (t.tap || t.give || t.chatPick || t.prepare || t.gap || t.spots || t.map || t.drawn || t.sheet || t.menu) out.push(`${mode}-də tap / give / chatPick / prepare / gap / spots / map / drawn / sheet / menu olmaz`);
  const n = SPOT_ART[h.art];
  if (!n) out.push(`${mode}: naməlum şəkil “${h.art}”`);
  else if (!arts.includes(h.art)) out.push(`${mode}: şəkil ${arts.join(' / ')} olmalıdır, datada ${h.art}`);
  else if (h.spots.length !== n) out.push(`${mode}: ${n} yer (şəkildə ${n} ${SPOT_UNIT[h.art]} var)`);
  if (!h.unit?.trim()) out.push(`${mode}: unit (ekran oxuyucu üçün) yoxdur`);
  const opts = h.spots.map(x => x.option);
  if (new Set(opts).size !== opts.length) out.push('hər yerin ayrı variantı');
  if (JSON.stringify(opts) !== JSON.stringify(t.options)) out.push('variantlar = yerlər, eyni sıra ilə (hotspots.spots option)');
  if (!opts.includes(t.answer)) out.push('cavab yerlərdən deyil');
  const inside = v => typeof v === 'number' && v >= 0 && v <= 1;
  for (const x of h.spots) {
    if (![x.x, x.y].every(inside) || !(x.w > 0 && x.w <= 1 && x.h > 0 && x.h <= 1)) out.push(`${x.option}: yer şəklin içində deyil`);
    if (x.badge && !x.badge.every(inside)) out.push(`${x.option}: nişan şəklin içində deyil`);
  }
  // The heard line: the speaker named, in their own voice, an existing recording (AGENTS 22) — never shown before the answer.
  if (!t.audio?.trim()) out.push(`${mode}: eşidilən sətir (audio) yoxdur`);
  else {
    if (!t.heard?.voice) out.push(`${mode}: kim deyir (heard.voice) yoxdur`);
    else if (!hasRecording(t.audio, t.heard.voice)) out.push(`“${t.audio}” ${t.heard.voice} səsində yazılmayıb`);
    if (says(`${t.prompt} ${t.hint ?? ''} ${t.title}`, t.audio)) out.push('tapşırıq mətni eşidilən sətri verir');
  }
  for (const v of t.variants) if ('option' in v.match && !opts.includes(v.match.option)) out.push(`variant “${v.match.option}” yeri yoxdur`);
  for (const o of opts) if (o !== t.answer && !t.variants.some(v => v.match.option === o)) out.push(`“${o}” üçün səhv izahı yoxdur`);
  return out;
}

/** Broken copies of the L1.ferq / L1.qerar overrides must fail on their own rule; the real ones pass. */
function selfTestSpots({ assert, screenProblems, overrides }) {
  for (const mode of ['L1.ferq', 'L1.qerar']) {
    const q = Object.values(overrides).flatMap(list => Object.values(list)).find(o => o.screen === mode);
    if (!q) continue;
    assert.deepEqual(screenProblems(mode, q), [], `${mode} pilotu qaydalardan keçməlidir`);
    assert.deepEqual(screenProblems(mode, { ...q, ...q.review }), [], `${mode} təkrarı qaydalardan keçməlidir`);
    const fails = (what, t, needle) => assert.ok(screenProblems('test', t).some(e => e.includes(needle)), `${mode}: ${what} (“${needle}” gözlənilirdi)`);
    fails('hotspots-suz', { ...q, hotspots: undefined }, 'choice + hotspots');
    fails('başqa şəkil', { ...q, hotspots: { ...q.hotspots, art: mode === 'L1.ferq' ? 'lift_interior' : 'train_3cars' } }, 'olmalıdır');
    fails('bir yer əskik', { ...q, hotspots: { ...q.hotspots, spots: q.hotspots.spots.slice(1) } }, 'yer (şəkildə');
    fails('variantlar başqa sıra ilə', { ...q, options: [...q.options].reverse() }, 'eyni sıra ilə');
    fails('şəkildən kənar yer', { ...q, hotspots: { ...q.hotspots, spots: q.hotspots.spots.map((x, i) => i ? x : { ...x, x: 1.4 }) } }, 'şəklin içində deyil');
    fails('səs adı yoxdur', { ...q, heard: undefined }, 'heard.voice');
    fails('yazılmamış sətir', { ...q, heard: { ...q.heard, voice: 'boy' } }, 'səsində yazılmayıb');
    fails('sətri verən mətn', { ...q, prompt: `${q.prompt} ${q.audio}` }, 'eşidilən sətri verir');
    fails('izahsız səhv yer', { ...q, variants: [] }, 'səhv izahı yoxdur');
  }
}

/** Broken copies of every L1.tap override must fail on their own rule; the real ones pass. */
function selfTest({ assert, screenProblems, overrides }) {
  const all = Object.values(overrides).flatMap(list => Object.values(list));
  const tap = all.find(o => o.screen === 'L1.tap' && o.tap?.stage === 'chat');
  if (!tap) return;
  assert.deepEqual(screenProblems('L1.tap', tap), [], 'L1.tap pilotu qaydalardan keçməlidir');
  assert.deepEqual(screenProblems('L1.tap', { ...tap, ...tap.review }), [], 'L1.tap təkrarı qaydalardan keçməlidir');
  const fails = (what, t, needle) => assert.ok(screenProblems('test', t).some(e => e.includes(needle)), `${what} (“${needle}” gözlənilirdi)`);
  const g = tap.tap, wrong = g.targets.find(m => m.label !== tap.answer), right = g.targets.find(m => m.label === tap.answer);
  const swap = (label, patch) => ({ ...tap, tap: { ...g, targets: g.targets.map(m => m.label === label ? { ...m, ...patch } : m) } });
  fails('tap-sız L1.tap tutulmalıdır', { ...tap, tap: undefined }, 'L1.tap = choice + tap');
  fails('səsli L1.tap tutulmalıdır', { ...tap, audio: 'Hello!' }, 'sətirlər tap.targets-dədir');
  fails('hədəfdən olmayan cavab tutulmalıdır', { ...tap, answer: 'nobody' }, 'cavab hədəflərdən deyil');
  fails('başqa səslə danışan üz tutulmalıdır', swap(wrong.label, { voice: wrong.voice === 'boy' ? 'girl' : 'boy' }), 'səsi ilə danışır');
  fails('üzsüz yad adam tutulmalıdır', swap(wrong.label, { who: 'other', face: undefined }), 'üzü yoxdur');
  fails('yazılmamış sətir tutulmalıdır', swap(wrong.label, { line: 'Good night, everyone!' }), 'səsində yazılmayıb');
  fails('hədəfin sətrini deyən yayındırıcı tutulmalıdır', swap(wrong.label, { line: right.line, voice: right.voice, who: right.who, face: right.face }), 'hədəflə eyni sözü deyir');
  fails('sətri verən tapşırıq mətni tutulmalıdır', { ...tap, prompt: `${tap.prompt} ${right.line}` }, 'hədəfin sətrini verir');
  fails('izahı olmayan yayındırıcı tutulmalıdır', { ...tap, variants: tap.variants.filter(v => v.match.option !== wrong.label) }, `“${wrong.label}” üçün səhv izahı yoxdur`);
  fails('fewerDrop-suz L1.tap tutulmalıdır', { ...tap, fewerDrop: undefined }, 'Kömək üçün fewerDrop yoxdur');
  fails('hədəfi söndürən Kömək tutulmalıdır', { ...tap, fewerDrop: [tap.answer] }, 'səhv hədəf deyil');
  fails('react-sız L1.tap tutulmalıdır', { ...tap, tap: { ...g, react: '' } }, 'react (çat) və narrowNote');
  // The table stage: the same rules, and its own.
  const tab = all.find(o => o.screen === 'L1.tap' && o.tap.stage === 'table');
  if (!tab) return;
  assert.deepEqual(screenProblems('L1.tap', tab), [], 'L1.tap masa pilotu qaydalardan keçməlidir');
  assert.deepEqual(screenProblems('L1.tap', { ...tab, ...tab.review }), [], 'L1.tap masa təkrarı qaydalardan keçməlidir');
  const tg = tab.tap, tw = tg.targets.find(m => m.label !== tab.answer && /^stranger/.test(m.voice)) ?? tg.targets.find(m => m.label !== tab.answer);
  const tswap = patch => ({ ...tab, tap: { ...tg, targets: tg.targets.map(m => m === tw ? { ...m, ...patch } : m) } });
  fails('başqa səslə danışan masa şəkli tutulmalıdır', tswap({ art: tw.art === 'lamir' ? 'ilora' : 'lamir' }), 'səsi ilə danışır');
  fails('şəkilsiz masa adamı tutulmalıdır', tswap({ art: undefined }), 'masa şəkli (art) yoxdur');
  fails('dörd nəfərlik masa tutulmalıdır', { ...tab, tap: { ...tg, targets: [...tg.targets, { ...tw, label: 'x' }] }, options: [...tab.options, 'x'] }, 'üç nəfər');
  fails('naməlum masa yeri tutulmalıdır', { ...tab, tap: { ...tg, place: 'moon' } }, 'masanın yeri');
  const strangerAt = tg.targets.find(m => /^stranger/.test(m.voice));
  if (strangerAt) fails('ağzı tərpənməyən sətir tutulmalıdır', { ...tab, tap: { ...tg, targets: tg.targets.map(m => m === strangerAt ? { ...m, line: 'Hello!' } : m) } }, 'lipsync-scene.json-da');
}

/** Broken copies of every L1.qeyd override must fail on their own rule; the real ones pass. */
function selfTestQeyd({ assert, screenProblems, overrides }) {
  const q = Object.values(overrides).flatMap(list => Object.values(list)).find(o => o.screen === 'L1.qeyd');
  if (!q) return;
  assert.deepEqual(screenProblems('L1.qeyd', q), [], 'L1.qeyd pilotu qaydalardan keçməlidir');
  assert.deepEqual(screenProblems('L1.qeyd', { ...q, ...q.review }), [], 'L1.qeyd təkrarı qaydalardan keçməlidir');
  const fails = (what, t, needle) => assert.ok(screenProblems('test', t).some(e => e.includes(needle)), `${what} (“${needle}” gözlənilirdi)`);
  fails('caption-suz L1.qeyd tutulmalıdır', { ...q, caption: undefined }, 'L1.qeyd = write + caption');
  fails('səssiz L1.qeyd tutulmalıdır', { ...q, audio: undefined }, 'sətri (audio) yoxdur');
  fails('çatlı L1.qeyd tutulmalıdır', { ...q, chat: { partner: 'x', from: 'other', lines: [] } }, 'cavab altyazıdır');
  fails('başqa səslə danışan şəkil tutulmalıdır', { ...q, caption: { ...q.caption, art: 'lamir' } }, 'səsi ilə danışır');
  fails('heard səsi uyğun olmayan L1.qeyd tutulmalıdır', { ...q, heard: { ...q.heard, voice: 'strangerM' } }, 'videodakı adamın səsi');
  fails('yazılmamış sətir tutulmalıdır', { ...q, audio: 'Good night, everyone!' }, 'səsində yazılmayıb');
  fails('ağzı tərpənməyən sətir tutulmalıdır', { ...q, audio: 'Hello!' }, 'lipsync-scene.json-da');
  fails('sətri verən tapşırıq mətni tutulmalıdır', { ...q, prompt: `${q.prompt} ${q.audio}` }, 'eşidilən sətri verir');
  fails('naməlum yer tutulmalıdır', { ...q, caption: { ...q.caption, place: 'moon' } }, 'naməlum yer');
}

module.exports = { rules, selfTest, selfTestQeyd, selfTestSpots, hasRecording };
