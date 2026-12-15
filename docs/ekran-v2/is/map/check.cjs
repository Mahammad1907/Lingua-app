// Stage 3 checker: validates the per-ID mapping (map/out/<chunk>.json) against the catalog V2 rules.
// Usage: node docs/ekran-v2/is/map/check.cjs [u1|u2|...|all] [--json] [--only <chunk>]   (reads the repo read-only)
// Portable since 15 Dec 2026 (Codex risk 20): the repo is found from this file, the task and pool lists are built from
// src/data/designLessons.ts (no /tmp dump), the mapping rows are read from map/out/ next to this file.
const fs = require('node:fs'); const path = require('node:path'); const ts = require('typescript');
const R = path.resolve(__dirname, '../../../..');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true } }).outputText, f);
const L = require(R + '/src/utils/designLesson.ts');
const { designLessons } = require(R + '/src/data/designLessons.ts');
const { untaughtWords, buildTaughtIndex } = require(R + '/scripts/lib/taught-words.cjs');
const { atCard, atLessonEnd } = buildTaughtIndex(designLessons, L);
// Same lists the 15 Dec audit dump had: every task of every lesson part and exam (skill checks and review sessions are
// not lessons), in flow order, with its current (old-screen) skill; and every pool task with its lesson.
const { skillOf } = require(R + '/src/utils/skills.ts');
const tasks = []; const pools = [];
for (const l of designLessons) {
  if (l.skillCheck || l.reviewOf) continue;
  L.lessonFlow(l).filter(L.isTask).forEach((t, pos) => tasks.push({ id: t.id, unit: l.unit, lesson: l.id, exam: Boolean(l.exam), pos, skill: skillOf(t) }));
  for (const p of l.pool ?? []) pools.push({ id: p.id, unit: l.unit, lesson: l.id });
}
const manifest = require(R + '/audio/audio_manifest.json').entries;
const norm = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const audioKeys = new Set(manifest.map(e => e.role + '|' + norm(e.text)));
const audioAny = new Set(manifest.map(e => norm(e.text)));

const MODES = {
  S1: ['cavab', 'basla', 'ozun', 'sekil', 'otur', 'duzelt', 'novbe'], S2: ['sec', 'qeyd', 'hazirla'], S3: ['budaq', 'baslat', 'temir', 'duzelis'],
  L1: ['tap', 'kime', 'qeyd', 'hazirla', 'qerar', 'ferq'], R1: ['kime', 'hara', 'son', 'cavabsiz', 'detektiv'],
  W1: ['cavab', 'ilk', 'sesli', 'iki', 'forma', 'sekil', 'xeber', 'qaralama'],
};
const SKILL = { S1: 'speaking', S2: 'speaking', S3: 'speaking', L1: 'listening', R1: 'reading', W1: 'writing' };
const MIC = new Set(['S1', 'S2', 'S3']);
const isKeyboard = (s, m) => s === 'W1' || (s === 'L1' && m === 'qeyd') || (s === 'S2' && m === 'qeyd');
const CITIES = /\b(G[əa]nc[əa]|Ganja|Sumqay[ıi]t|Sumgait|Şəki|Sheki|Quba|Guba|L[əa]nk[əa]ran|Lankaran|Şamaxı|Shamakhi|Ming[əa]ç[əe]vir|Mingachevir|Naxç[ıi]van|Nakhchivan|Q[əa]b[əa]l[əa]|Gabala|Şirvan|Shirvan|Yevlax|Zaqatala|Qazax|Ağdam|Şuşa|Shusha|Xankəndi|Bərdə)\b/i;
const ROLES = new Set(['narrator', 'girl', 'boy', 'friend', 'strangerF', 'strangerM', 'mascot']);

const arg = process.argv[2] || 'all'; const asJson = process.argv.includes('--json');
const OUT = path.join(__dirname, 'out');
const files = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter(f => f.endsWith('.json')) : [];
const ONLY_CHUNK = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
const want = f => ONLY_CHUNK ? f === ONLY_CHUNK + '.json' : (arg === 'all' || f.startsWith(arg + '_'));
const rows = new Map(); const errs = []; const warns = [];
const E = (id, m) => errs.push(`${id}: ${m}`); const W = (id, m) => warns.push(`${id}: ${m}`);
for (const f of files.filter(want)) {
  let data; try { data = JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')); } catch (e) { E(f, 'JSON parse error ' + e.message); continue; }
  const list = Array.isArray(data) ? data : data.rows;
  if (!Array.isArray(list)) { E(f, 'no rows array'); continue; }
  for (const r of list) { if (rows.has(r.id)) E(r.id, `duplicate (in ${f} and ${rows.get(r.id)._file})`); rows.set(r.id, { ...r, _file: f }); }
}
const units = arg === 'all' ? [1, 2, 3, 4, 5, 6] : [Number(arg.slice(1))];
const isPoolFile = f => /_pool\.json$/.test(f);
const ONLY = ONLY_CHUNK ? new Set([...rows.values()].map(r => r.id)) : null; // --only <chunk>: the ids of that out/ file
const lessonTasks = tasks.filter(t => units.includes(t.unit) && (!ONLY || ONLY.has(t.id)));
const unitPools = pools.filter(p => units.includes(p.unit) && (!ONLY || ONLY.has(p.id)));

const texts = r => ({
  accepted: (r.accepted || []).map(String), partner: (r.partner_lines || []).map(x => typeof x === 'string' ? x : x.text),
  shown: (r.shown_english || []).map(String), fresh: (r.new_audio || []).map(x => typeof x === 'string' ? x : x.text),
});
function checkRow(r, key, isReview, base) {
  const id = r.id + (isReview ? ' (review)' : '');
  const [s, m] = String(r.mode || '').split('.');
  if (!MODES[r.screen] || r.screen !== s || !MODES[s].includes(m)) E(id, `bad screen/mode ${r.screen}/${r.mode}`);
  else if (r.skill !== SKILL[s]) E(id, `skill ${r.skill} != ${SKILL[s]} for ${s}`);
  const sit = String(r.situation_az || ''); const lines = sit.split('\n').filter(x => x.trim());
  if (!sit.trim()) E(id, 'empty situation_az');
  if (lines.length > 3) E(id, `situation has ${lines.length} lines (max 3)`);
  lines.forEach(l => { if (l.length > 70) W(id, `long situation line (${l.length}): ${l.slice(0, 50)}…`); });
  const all = [sit, r.learner_action, ...Object.values(texts(r)).flat()].join(' \n ');
  if (/…|\.\.\./.test(all)) E(id, 'contains "…" (learner-facing text)');
  if (CITIES.test(all)) E(id, `Azerbaijani city other than Baku: ${all.match(CITIES)[0]}`);
  if (!(r.accepted || []).length && s !== 'L1' && s !== 'R1') W(id, 'no accepted answers listed');
  const idx = key && (isReview ? atLessonEnd.get(key.split(':')[0]) : atCard.get(key));
  if (idx) {
    const T = texts(r);
    for (const [k, arr] of Object.entries(T)) for (const t of arr) { const u = untaughtWords(t, idx.here, idx.names); if (u.length) E(id, `untaught English in ${k}: [${u.join(', ')}] in "${t}"`); }
  } else if (key) W(id, 'no taught-word index (check manually)');
  for (const p of r.partner_lines || []) {
    if (typeof p !== 'object') continue;
    if (p.role && !ROLES.has(p.role)) E(id, `unknown voice role ${p.role}`);
    const has = audioKeys.has(p.role + '|' + norm(p.text));
    if (p.existing && !has) E(id, `partner line marked existing but no recording for ${p.role}: "${p.text}"${audioAny.has(norm(p.text)) ? ' (exists in another voice)' : ''}`);
    if (!p.existing && has) W(id, `partner line marked new but ${p.role} recording exists: "${p.text}"`);
  }
  for (const a of r.new_audio || []) { const t = typeof a === 'string' ? a : a.text; const role = a.role; if (role && audioKeys.has(role + '|' + norm(t))) W(id, `new_audio already recorded (${role}): "${t}"`); }
  if (!r.komek || (Array.isArray(r.komek) && r.komek.length < 2 && !['L1', 'R1'].includes(s))) W(id, 'komek steps missing');
}

// --- per task ---
const byLesson = new Map();
for (const t of lessonTasks) {
  const r = rows.get(t.id);
  if (!r) { E(t.id, 'MISSING mapping row'); continue; }
  if (isPoolFile(r._file)) E(t.id, 'lesson task mapped in a pool file');
  checkRow(r, `${t.lesson}:${t.id}`, false);
  if (t.exam) { if (['W1.qaralama', 'S1.duzelt'].includes(r.mode)) E(t.id, `${r.mode} not allowed in exams`); if (r.review_variant) W(t.id, 'exam task has a review_variant (exams have none)'); }
  else if (!r.review_variant) E(t.id, 'missing review_variant');
  else {
    const rv = { ...r, ...r.review_variant, id: r.id };
    if (rv.screen !== r.screen || rv.skill !== r.skill) E(t.id, `review screen/skill differs (${rv.screen}/${rv.skill})`);
    checkRow(rv, `${t.lesson}:${t.id}`, true);
    if (SKILL[r.screen] === 'speaking') {
      const tw = r.written_twin;
      if (!tw) E(t.id, 'speaking task without written_twin (assumption Q1)');
      else checkRow({ ...rv, ...tw, id: r.id, screen: 'W1', mode: tw.mode || 'W1.cavab', skill: 'writing' }, `${t.lesson}:${t.id}`, true);
    }
  }
  if (t.unit === 1 && !t.exam && r.mode === 'W1.qaralama') E(t.id, 'W1.qaralama in a Unit 1 lesson (assumption Q19 = no)');
  (byLesson.get(t.lesson) || byLesson.set(t.lesson, []).get(t.lesson)).push({ t, r });
}
for (const [id, r] of rows) if (!isPoolFile(r._file) && !lessonTasks.some(t => t.id === id) && units.includes(Number(r._file[1]))) E(id, 'row for an unknown task id');

// --- per part (lesson id = part) ---
const minScreens = n => n <= 4 ? 3 : n <= 6 ? 3 : n <= 9 ? 4 : 5;
const minModes = n => n <= 4 ? 3 : n <= 6 ? 4 : n <= 9 ? 5 : 6;
const maxPer = n => n <= 6 ? 2 : n <= 9 ? 3 : Math.ceil(0.3 * n);
const partStats = [];
for (const [lesson, list] of byLesson) {
  list.sort((a, b) => a.t.pos - b.t.pos);
  const seq = list.map(x => x.r); const n = seq.length; const P = `[part ${lesson}]`;
  const u1d1 = /^a1_en_b1_v2_d1$/.test(lesson); const exam = list[0].t.exam;
  for (let i = 1; i < n; i++) {
    if (seq[i].mode === seq[i - 1].mode) E(P, `same screen+mode adjacent: ${seq[i - 1].id}, ${seq[i].id} (${seq[i].mode})`);
    if (i >= 2 && seq[i].screen === seq[i - 1].screen && seq[i].screen === seq[i - 2].screen) E(P, `same screen 3 in a row ending ${seq[i].id} (${seq[i].screen})`);
    if (i >= 2 && [0, 1, 2].every(k => MIC.has(seq[i - k].screen))) E(P, `3 microphone tasks in a row ending ${seq[i].id}`);
    if (i >= 2 && [0, 1, 2].every(k => isKeyboard(seq[i - k].screen, (seq[i - k].mode || '').split('.')[1]))) E(P, `3 keyboard tasks in a row ending ${seq[i].id}`);
  }
  const screens = new Set(seq.map(r => r.screen)); const modes = new Set(seq.map(r => r.mode));
  const needS = u1d1 ? 3 : minScreens(n), needM = u1d1 ? 4 : minModes(n);
  if (screens.size < needS) E(P, `${screens.size} screens < ${needS} (n=${n})`);
  if (modes.size < needM) E(P, `${modes.size} screen+modes < ${needM} (n=${n})`);
  const cnt = {}; seq.forEach(r => cnt[r.screen] = (cnt[r.screen] || 0) + 1);
  const letters = /b2_d1|b2_d2|b2_d3|b2_d4|b2_d5|b2_d6/.test(lesson); // hərf və rəqəm bölməsi (U2): L1 may reach 50% / 40%
  for (const [s, c] of Object.entries(cnt)) {
    let lim = u1d1 ? 5 : maxPer(n); if (letters && s === 'L1') lim = Math.max(lim, n <= 6 ? Math.floor(n / 2) : Math.floor(0.4 * n));
    if (c > lim) E(P, `${s} ${c}× > ${lim} (n=${n})`);
  }
  const prod = seq.some(r => ['S1', 'S2', 'S3', 'W1'].includes(r.screen)), comp = seq.some(r => ['L1', 'R1'].includes(r.screen));
  if (!prod) E(P, 'no production task (speaking/writing)');
  if (!comp && !u1d1) E(P, 'no comprehension task (listening/reading)');
  if (seq.filter(r => r.screen === 'S3').length > 1) E(P, 'Mini dialoq > 1 in part');
  if (seq.filter(r => r.mode === 'L1.qerar').length > 1) E(P, 'Son qərar > 1 in part');
  partStats.push({ lesson, n, exam, seq: seq.map(r => r.mode).join(' ') });
}
// lesson-day limits (≤1 Qaralamanı düzəlt, ≤1 Düzəlt) and unit limit (Detektiv ≤ 2)
const day = l => (l.match(/^(a1_en_b\d_(?:v2_)?(?:d\d|exam))/) || [])[1] || l;
const dayCount = {};
for (const t of lessonTasks) { const r = rows.get(t.id); if (!r) continue; const k = day(t.lesson); dayCount[k] ||= {}; dayCount[k][r.mode] = (dayCount[k][r.mode] || 0) + 1; }
for (const [k, c] of Object.entries(dayCount)) { if ((c['W1.qaralama'] || 0) > 1) E(`[day ${k}]`, `Qaralamanı düzəlt ${c['W1.qaralama']}× > 1`); if ((c['S1.duzelt'] || 0) > 1) E(`[day ${k}]`, `Düzəlt ${c['S1.duzelt']}× > 1`); }

// --- pools ---
for (const p of unitPools) {
  const r = rows.get(p.id);
  if (!r) { E(p.id, 'MISSING pool mapping row'); continue; }
  checkRow(r, null, false); // pool: taught index = end of its lesson
  if (!r.review_variant) E(p.id, 'missing review_variant (pool)');
  else if (r.review_variant.screen && r.review_variant.screen !== r.screen) E(p.id, 'pool review screen differs');
  const idx = atLessonEnd.get(p.lesson);
  if (idx) for (const [k, arr] of Object.entries(texts(r))) for (const t of arr) { const u = untaughtWords(t, idx.here, idx.names); if (u.length) E(p.id, `untaught English in ${k}: [${u.join(', ')}] in "${t}"`); }
}

// --- balances ---
const bal = {};
for (const t of lessonTasks) { const r = rows.get(t.id); if (!r) continue; const u = 'U' + t.unit; bal[u] ||= { old: {}, new: {}, screens: {}, modes: {} };
  bal[u].old[t.skill] = (bal[u].old[t.skill] || 0) + 1; bal[u].new[r.skill] = (bal[u].new[r.skill] || 0) + 1; bal[u].screens[r.screen] = (bal[u].screens[r.screen] || 0) + 1; bal[u].modes[r.mode] = (bal[u].modes[r.mode] || 0) + 1;
  const d = t.unit; if (r.mode === 'R1.detektiv') { bal[u].detektiv = (bal[u].detektiv || 0) + 1; } }
for (const [u, b] of Object.entries(bal)) if ((b.detektiv || 0) > 2) E(`[unit ${u}]`, `Detektiv ${b.detektiv}× > 2`);
const poolBal = {}; for (const p of unitPools) { const r = rows.get(p.id); if (r) poolBal[r.skill] = (poolBal[r.skill] || 0) + 1; }

const report = { units, mapped: lessonTasks.filter(t => rows.has(t.id)).length, of: lessonTasks.length, poolMapped: unitPools.filter(p => rows.has(p.id)).length, poolOf: unitPools.length,
  errors: errs.length, warnings: warns.length, balance: bal, poolBalance: poolBal };
if (asJson) console.log(JSON.stringify({ ...report, errs, warns, partStats }, null, 1));
else {
  console.log(`mapped ${report.mapped}/${report.of} lesson tasks, ${report.poolMapped}/${report.poolOf} pool; ${errs.length} errors, ${warns.length} warnings`);
  for (const [u, b] of Object.entries(bal)) console.log(u, 'old', JSON.stringify(b.old), 'new', JSON.stringify(b.new), 'screens', JSON.stringify(b.screens));
  console.log('pool skills', JSON.stringify(poolBal));
  if (errs.length) console.log('\nERRORS\n' + errs.join('\n'));
  if (warns.length) console.log('\nWARNINGS\n' + warns.slice(0, 200).join('\n'));
}
process.exitCode = errs.length ? 1 : 0;
