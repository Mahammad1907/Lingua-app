// DERS_YUKU_AUDITI.md üçün bütün rəqəmlər. Repo yalnız oxunur.
// Usage: node ders_yuku.cjs  → writes ders_yuku.json + ders_yuku_tables.md next to this script.
const fs = require('node:fs'); const path = require('node:path'); const ts = require('typescript');
const R = '/home/user/Lingua-app';
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true } }).outputText, f);
const L = require(R + '/src/utils/designLesson.ts');
const { designLessons } = require(R + '/src/data/designLessons.ts');
const { CARD_SECONDS } = require(R + '/src/utils/personalPlan.ts');
const V2 = '/tmp/claude-0/s/003599019786/scratchpad/v2';
const tasks = require('/tmp/claude-0/s/003599019786/scratchpad/audit/tasks.json'); // extract.cjs output (repo → tasks)
const pools = require('/tmp/claude-0/s/003599019786/scratchpad/audit/pools.json');
const rows = new Map();
for (const f of fs.readdirSync(V2 + '/map/out')) for (const r of JSON.parse(fs.readFileSync(V2 + '/map/out/' + f, 'utf8'))) rows.set(r.id, { ...r, _f: f });

// ---------- assumptions (all təxmin unless stated) ----------
const SEC_NEW = { S1: 25, S2: 40, S3: 75, L1: 30, R1: 30, W1: 50 };       // catalog §8 "Məşq vaxtına görə" (təxmin)
const SEC_OLD = CARD_SECONDS;                                              // app's own estimate per card (personalPlan.ts:28)
const W_NEW = r => r.screen === 'S3' ? 2.5 : (r.mode === 'W1.iki' || r.mode === 'W1.forma') ? 1.5 : 1; // catalog §8 weights
const W_OLD = t => t.type === 'two' ? 1.5 : 1;
const S3_THREE = new Set(['u3d2b_c13', 'u3d5b_c08', 'u5d8_c06', 'u6d8_c07', 'b6_d5_p2']); // learner_action says 3 turns / "2–3"
const s3Turns = r => S3_THREE.has(r.id) ? 3 : 2;
const MIC = new Set(['S1', 'S2', 'S3']);
const isKb = r => r.screen === 'W1' || r.mode === 'L1.qeyd' || r.mode === 'S2.qeyd';   // same as check.cjs
const oldMic = t => t.type === 'voice'; const oldKb = t => t.type === 'write' || t.type === 'two';
const proxyReq = r => r.screen === 'S3' ? s3Turns(r) : MIC.has(r.screen) ? 1 : 0;      // 1 request per spoken turn (mechanics §3 line 553)
const day = l => (l.match(/^(a1_en_b\d_(?:v2_)?(?:d\d|exam))/) || [])[1] || l;
const dayLabel = (u, d) => `U${u} ${d.replace(/^a1_en_b\d_(v2_)?/, '').toUpperCase()}`;
const maxRun = (arr, f) => { let m = 0, c = 0; for (const x of arr) { c = f(x) ? c + 1 : 0; m = Math.max(m, c); } return m; };
const runsOver = (arr, f, lim) => { const out = []; let cur = []; for (const x of arr) { if (f(x)) cur.push(x.id); else { if (cur.length > lim) out.push(cur); cur = []; } } if (cur.length > lim) out.push(cur); return out; };
const r1 = x => Math.round(x * 10) / 10;

// ---------- lesson card counts from the repo ----------
const cardsOf = {}; const optVoice = {};
for (const l0 of designLessons) { if (l0.reviewOf || l0.skillCheck) continue; const l = L.resolveLesson(l0); cardsOf[l.id] = L.partCards(l); optVoice[l.id] = L.lessonTaskIds(l).optional.length; }

// ---------- per part ----------
const parts = new Map();
for (const t of tasks) (parts.get(t.lesson) || parts.set(t.lesson, []).get(t.lesson)).push(t);
const P = [];
for (const [lesson, list] of parts) {
  list.sort((a, b) => a.pos - b.pos);
  const seq = list.map(t => ({ ...rows.get(t.id), t }));
  const n = list.length; const cards = cardsOf[lesson]; const other = cards - n;
  const p = {
    unit: list[0].unit, lesson, day: day(lesson), exam: list[0].exam, n, cards, other, title: list[0].lessonTitle, part: list[0].part,
    oldMic: list.filter(oldMic).length, oldKb: list.filter(oldKb).length, oldMicRun: maxRun(list, oldMic), oldKbRun: maxRun(list, oldKb),
    newMic: seq.filter(r => MIC.has(r.screen)).length, newKb: seq.filter(isKb).length, newMicRun: maxRun(seq, r => MIC.has(r.screen)), newKbRun: maxRun(seq, isKb),
    oldMin: cards * SEC_OLD / 60, newMin: (other * SEC_OLD + seq.reduce((s, r) => s + SEC_NEW[r.screen], 0)) / 60,
    oldTaskMin: n * SEC_OLD / 60, newTaskMin: seq.reduce((s, r) => s + SEC_NEW[r.screen], 0) / 60,
    oldLoad: list.reduce((s, t) => s + W_OLD(t), 0), newLoad: seq.reduce((s, r) => s + W_NEW(r), 0),
    proxy: seq.reduce((s, r) => s + proxyReq(r), 0), oldVoice: list.filter(oldMic).length, optVoice: optVoice[lesson],
    s3: seq.filter(r => r.screen === 'S3').map(r => r.id), seq: seq.map(r => r.mode), ids: seq.map(r => r.id), oldTypes: list.map(t => t.type),
    oldSameTypeAdj: list.slice(1).filter((t, i) => t.type === list[i].type && t.skill === list[i].skill).length,
    oldMic3: runsOver(list, oldMic, 2), oldKb3: runsOver(list, oldKb, 2), newMic3: runsOver(seq, r => MIC.has(r.screen), 2), newKb3: runsOver(seq, isKb, 2),
    sameSkill3: runsOver(seq.map((r, i) => ({ ...r, i })), () => true, 99), // placeholder replaced below
  };
  // A6: same skill 3+ in a row (warning)
  const a6 = []; let cur = [seq[0]]; for (let i = 1; i < n; i++) { if (seq[i].skill === seq[i - 1].skill) cur.push(seq[i]); else { if (cur.length > 2) a6.push(cur.map(r => r.id)); cur = [seq[i]]; } } if (cur.length > 2) a6.push(cur.map(r => r.id));
  p.sameSkill3 = a6;
  // old A6 for comparison
  const a6o = []; cur = [list[0]]; for (let i = 1; i < n; i++) { if (list[i].skill === list[i - 1].skill) cur.push(list[i]); else { if (cur.length > 2) a6o.push(cur.map(t => t.id)); cur = [list[i]]; } } if (cur.length > 2) a6o.push(cur.map(t => t.id));
  p.oldSameSkill3 = a6o;
  // A5: S1.duzelt right after a mic task
  p.a5 = seq.slice(1).filter((r, i) => r.mode === 'S1.duzelt' && MIC.has(seq[i].screen)).map(r => r.id);
  // §7 re-check (A1–A4, B1–B3, C1–C2, D1–D2) independent from check.cjs
  const v = [];
  for (let i = 1; i < n; i++) { if (seq[i].mode === seq[i - 1].mode) v.push('A1 ' + seq[i].id); if (i >= 2 && seq[i].screen === seq[i - 1].screen && seq[i].screen === seq[i - 2].screen) v.push('A2 ' + seq[i].id); }
  if (p.newMic3.length) v.push('A3'); if (p.newKb3.length) v.push('A4');
  const sc = {}; seq.forEach(r => sc[r.screen] = (sc[r.screen] || 0) + 1);
  p.screens = sc; p.nScreens = Object.keys(sc).length; p.nModes = new Set(p.seq).size;
  p.skills = [...new Set(seq.map(r => r.skill))];
  p.violations = v;
  P.push(p);
}

// ---------- per lesson day ----------
const D = new Map();
for (const p of P) { const k = p.day; const d = D.get(k) || { unit: p.unit, day: k, label: dayLabel(p.unit, k), exam: p.exam, parts: [] }; d.parts.push(p); D.set(k, d); }
const seenModes = new Set(); const seenScreens = new Set();
const DAYS = [...D.values()];
for (const d of DAYS) {
  const ps = d.parts; const seq = ps.flatMap(p => p.ids.map(id => rows.get(id))); const old = ps.flatMap(p => p.ids.map(id => tasks.find(t => t.id === id)));
  const sum = k => ps.reduce((s, p) => s + p[k], 0);
  Object.assign(d, { nParts: ps.length, n: sum('n'), cards: sum('cards'), oldMin: sum('oldMin'), newMin: sum('newMin'), oldLoad: sum('oldLoad'), newLoad: sum('newLoad'),
    proxy: sum('proxy'), oldMic: sum('oldMic'), oldKb: sum('oldKb'), newMic: sum('newMic'), newKb: sum('newKb'), maxPartMin: Math.max(...ps.map(p => p.newMin)) });
  const indep = seq.filter(r => MIC.has(r.screen) && r.mode !== 'S1.novbe').length;
  const indepAll = seq.filter(r => MIC.has(r.screen)).length;
  const sc = {}; seq.forEach(r => sc[r.screen] = (sc[r.screen] || 0) + 1);
  const letters = /b2_d[1-7]/.test(d.day);
  const lim = letters ? 0.5 : 0.3;
  d.indep = indep; d.indepAll = indepAll; d.oldSpeak = old.filter(t => t.skill === 'speaking').length;
  d.screenShare = Object.entries(sc).map(([s, c]) => [s, c, c / d.n]).filter(([, , f]) => f > lim).map(([s, c]) => `${s} ${c}/${d.n}`);
  d.skills = new Set(seq.map(r => r.skill)).size; d.oldSkills = new Set(old.map(t => t.skill)).size;
  d.freshModes = [...new Set(seq.map(r => r.mode))].filter(m => !seenModes.has(m)); d.freshModes.forEach(m => seenModes.add(m));
  d.freshScreens = [...new Set(seq.map(r => r.screen))].filter(s => !seenScreens.has(s)); d.freshScreens.forEach(s => seenScreens.add(s));
  d.qaralama = seq.filter(r => r.mode === 'W1.qaralama').length; d.duzelt = seq.filter(r => r.mode === 'S1.duzelt').length;
  d.ids = seq.map(r => r.id); d.modes = seq.map(r => r.mode);
}

// ---------- unit / course rules ----------
const unitRules = {};
for (const u of [1, 2, 3, 4, 5, 6]) {
  const ts_ = tasks.filter(t => t.unit === u); const rs = ts_.map(t => ({ ...rows.get(t.id), t }));
  unitRules[u] = {
    detektiv: rs.filter(r => r.mode === 'R1.detektiv').map(r => r.id),
    relayEarly: rs.filter(r => ['S1.otur', 'W1.xeber'].includes(r.mode) && (u < 3 || (u === 3 && /b3_d[1-4]/.test(r.t.lesson)))).map(r => r.id),
    temirEarly: rs.filter(r => r.mode === 'S3.temir' && u === 1 && /b1_v2_d[1-6]/.test(r.t.lesson)).map(r => r.id),
    qerarEarly: rs.filter(r => r.mode === 'L1.qerar' && u === 1).map(r => r.id),
    draftU12: rs.filter(r => r.mode === 'W1.qaralama' && u <= 2 && !r.t.exam).map(r => r.id),
    examBad: rs.filter(r => r.t.exam && ['W1.qaralama', 'S1.duzelt', 'S3.duzelis'].includes(r.mode)).map(r => r.id),
  };
}
const course = { screens: {}, modes: {} };
for (const t of tasks) { const r = rows.get(t.id); course.screens[r.screen] = (course.screens[r.screen] || 0) + 1; course.modes[r.mode] = (course.modes[r.mode] || 0) + 1; }
const oldTypes = {}; for (const t of tasks) oldTypes[t.type] = (oldTypes[t.type] || 0) + 1;

// ---------- audio / visual per lesson day (lesson + its pool) ----------
const poolLesson = new Map(pools.map(p => [p.id, p.lesson]));
const isCode = s => /kodla|panel|lövhə|skelet|göstərici|DialogueRunner|ActEngine|sahə|qoşul|hədəfi|bloku|çərçivə|balon|lent|ekran|siyahı/i.test(s);
const newVis = r => { const m = String(r.visual || '').match(/yeni:\s*([^|]+)/i); return m && !/^\s*(yox|—|-|0|heç)/i.test(m[1]) ? m[1].trim() : null; };
for (const d of DAYS) { d.audio = 0; d.audioIds = []; d.visTasks = 0; d.visArt = 0; d.visCode = 0; d.visArtIds = []; d.poolVis = 0; }
const dayOfLesson = l => D.get(day(l));
for (const [id, r] of rows) {
  const lesson = tasks.find(t => t.id === id)?.lesson || poolLesson.get(id); if (!lesson) continue; const d = dayOfLesson(lesson); if (!d) continue;
  const a = (r.new_audio || []).length + (r.review_variant?.new_audio || []).length + (r.written_twin?.new_audio || []).length;
  if (a) { d.audio += a; d.audioIds.push(id); }
  const v = newVis(r); if (v) { d.visTasks++; if (isCode(v)) d.visCode++; else { d.visArt++; d.visArtIds.push(id); } if (poolLesson.has(id)) d.poolVis++; }
}

// ---------- summary ----------
const lessonParts = P.filter(p => !p.exam); const examParts = P.filter(p => p.exam);
const S = {
  parts: P.length, lessonParts: lessonParts.length, examParts: examParts.length, days: DAYS.length, tasks: tasks.length,
  sec: { SEC_NEW, SEC_OLD },
  totals: { oldMin: r1(P.reduce((s, p) => s + p.oldMin, 0)), newMin: r1(P.reduce((s, p) => s + p.newMin, 0)), oldTaskMin: r1(P.reduce((s, p) => s + p.oldTaskMin, 0)), newTaskMin: r1(P.reduce((s, p) => s + p.newTaskMin, 0)),
    oldMic: P.reduce((s, p) => s + p.oldMic, 0), newMic: P.reduce((s, p) => s + p.newMic, 0), oldKb: P.reduce((s, p) => s + p.oldKb, 0), newKb: P.reduce((s, p) => s + p.newKb, 0),
    oldLoad: P.reduce((s, p) => s + p.oldLoad, 0), newLoad: P.reduce((s, p) => s + p.newLoad, 0), proxy: P.reduce((s, p) => s + p.proxy, 0), optVoice: P.reduce((s, p) => s + p.optVoice, 0) },
  partSize: Object.entries(P.reduce((m, p) => (m[p.n] = (m[p.n] || 0) + 1, m), {})),
  oldMicRunDist: P.reduce((m, p) => (m[p.oldMicRun] = (m[p.oldMicRun] || 0) + 1, m), {}), newMicRunDist: P.reduce((m, p) => (m[p.newMicRun] = (m[p.newMicRun] || 0) + 1, m), {}),
  oldKbRunDist: P.reduce((m, p) => (m[p.oldKbRun] = (m[p.oldKbRun] || 0) + 1, m), {}), newKbRunDist: P.reduce((m, p) => (m[p.newKbRun] = (m[p.newKbRun] || 0) + 1, m), {}),
  oldMic3Parts: P.filter(p => p.oldMic3.length).map(p => p.lesson + ': ' + p.oldMic3.map(x => x.join(' ')).join(' / ')),
  oldKb3Parts: P.filter(p => p.oldKb3.length).map(p => p.lesson + ': ' + p.oldKb3.map(x => x.join(' ')).join(' / ')),
  newViol: P.filter(p => p.violations.length).map(p => p.lesson + ' ' + p.violations.join(',')),
  a5: P.flatMap(p => p.a5), sameSkill3: P.filter(p => p.sameSkill3.length).map(p => `${p.lesson}: ${p.sameSkill3.map(x => x.join(' ')).join(' / ')}`),
  oldSameSkill3Parts: P.filter(p => p.oldSameSkill3.length).length,
  oldSameTypeAdj: P.reduce((s, p) => s + p.oldSameTypeAdj, 0),
  f1: DAYS.filter(d => !d.exam && d.indep < 2).map(d => `${d.label} indep=${d.indep} (S1.novbe daxil ${d.indepAll})`),
  f4: DAYS.filter(d => d.screenShare.length).map(d => `${d.label}: ${d.screenShare.join(', ')} (n=${d.n})`),
  skills4: DAYS.filter(d => d.skills < 4).map(d => `${d.label} new=${d.skills} old=${d.oldSkills}`),
  oldSkills4: DAYS.filter(d => d.oldSkills < 4).map(d => `${d.label} old=${d.oldSkills}`),
  fresh: DAYS.map(d => `${d.label}: ${d.freshModes.length} (${d.freshModes.join(' ')}) screens+${d.freshScreens.join('')}`),
  freshOver2: DAYS.filter(d => d.freshModes.length > 2).length,
  unitRules, course, oldTypes,
  proxyDays: DAYS.map(d => [d.label, d.proxy, d.nParts, Math.max(...d.parts.map(p => p.proxy))]),
  proxyOver20: DAYS.filter(d => d.proxy > 20).map(d => d.label),
  partProxyMax: Math.max(...P.map(p => p.proxy)),
  audioTotal: DAYS.reduce((s, d) => s + d.audio, 0), visTasks: DAYS.reduce((s, d) => s + d.visTasks, 0), visArt: DAYS.reduce((s, d) => s + d.visArt, 0), visCode: DAYS.reduce((s, d) => s + d.visCode, 0),
};
fs.writeFileSync(path.join(__dirname, 'ders_yuku.json'), JSON.stringify({ S, P, DAYS: DAYS.map(d => ({ ...d, parts: d.parts.map(p => p.lesson) })) }, null, 1));

// ---------- markdown tables ----------
const f1 = x => x.toFixed(1).replace('.', ',');
let md = '';
md += `\n### Hissələr (${P.length})\n\n| Hissə | Gün | n | Kart | Mik köhnə→yeni | Klav köhnə→yeni | Ən uzun mik k→y | Ən uzun klav k→y | Dəq köhnə→yeni (təxmin) | Çəkili yük k→y | Proxy |\n|---|---|---|---|---|---|---|---|---|---|---|\n`;
for (const p of P) md += `| ${p.lesson.replace('a1_en_', '')} | ${dayLabel(p.unit, p.day)} | ${p.n} | ${p.cards} | ${p.oldMic}→${p.newMic} | ${p.oldKb}→${p.newKb} | ${p.oldMicRun}→${p.newMicRun} | ${p.oldKbRun}→${p.newKbRun} | ${f1(p.oldMin)}→${f1(p.newMin)} | ${f1(p.oldLoad)}→${f1(p.newLoad)} | ${p.proxy} |\n`;
md += `\n### Dərslər (${DAYS.length})\n\n| Dərs | Hissə | Tapşırıq | Dəq köhnə→yeni (təxmin) | Ən ağır hissə dəq | Yük k→y | Mik k→y | Klav k→y | Proxy | Yeni səs | Yeni vizual (tapşırıq: art / kod) | İlk dəfə rejim |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n`;
for (const d of DAYS) md += `| ${d.label} | ${d.nParts} | ${d.n} | ${f1(d.oldMin)}→${f1(d.newMin)} | ${f1(d.maxPartMin)} | ${f1(d.oldLoad)}→${f1(d.newLoad)} | ${d.oldMic}→${d.newMic} | ${d.oldKb}→${d.newKb} | ${d.proxy} | ${d.audio} | ${d.visTasks}: ${d.visArt} / ${d.visCode} | ${d.freshModes.length} |\n`;
const top = [...DAYS].sort((a, b) => b.newMin - a.newMin).slice(0, 10);
md += `\n### Ən ağır 10 dərs (yeni dəqiqəyə görə)\n\n| # | Dərs | Hissə | Tapşırıq | Dəq köhnə→yeni | Yük k→y | S3 | W1.iki/forma | Proxy |\n|---|---|---|---|---|---|---|---|---|\n`;
top.forEach((d, i) => md += `| ${i + 1} | ${d.label} | ${d.nParts} | ${d.n} | ${f1(d.oldMin)}→${f1(d.newMin)} | ${f1(d.oldLoad)}→${f1(d.newLoad)} | ${d.modes.filter(m => m.startsWith('S3')).length} | ${d.modes.filter(m => m === 'W1.iki' || m === 'W1.forma').length} | ${d.proxy} |\n`);
const topP = [...P].sort((a, b) => b.newMin - a.newMin).slice(0, 10);
md += `\n### Ən ağır 10 hissə (bir oturuş)\n\n| # | Hissə | n | Dəq köhnə→yeni | S3 ID | W1 sayı | Proxy |\n|---|---|---|---|---|---|---|\n`;
topP.forEach((p, i) => md += `| ${i + 1} | ${p.lesson.replace('a1_en_', '')} | ${p.n} | ${f1(p.oldMin)}→${f1(p.newMin)} | ${p.s3.join(' ') || '—'} | ${p.seq.filter(m => m.startsWith('W1')).length} | ${p.proxy} |\n`);
fs.writeFileSync(path.join(__dirname, 'ders_yuku_tables.md'), md);
console.log(JSON.stringify(S, null, 1));
console.log('top days', top.map(d => d.label + ' ' + f1(d.newMin)).join('; '));
console.log('top parts', topP.map(p => p.lesson + ' ' + f1(p.newMin)).join('; '));

// ---------- brief §14 targets per part (5–8 dəq, 7–10 tapşırıq, 3–5 yeni söz) ----------
const vocab = {}; for (const l0 of designLessons) { if (l0.reviewOf || l0.skillCheck) continue; const l = L.resolveLesson(l0); vocab[l.id] = (l.vocabulary || []).length; }
const LP = P.filter(p => !p.exam);
const B = {
  lessonParts: LP.length,
  tasks7to10: LP.filter(p => p.n >= 7 && p.n <= 10).length, tasksUnder7: LP.filter(p => p.n < 7).length, tasksOver10: LP.filter(p => p.n > 10).length,
  oldMin5to8: LP.filter(p => p.oldMin >= 5 && p.oldMin <= 8).length, newMin5to8: LP.filter(p => p.newMin >= 5 && p.newMin <= 8).length,
  oldUnder5: LP.filter(p => p.oldMin < 5).length, newUnder5: LP.filter(p => p.newMin < 5).length, oldOver8: LP.filter(p => p.oldMin > 8).map(p => p.lesson), newOver8: LP.filter(p => p.newMin > 8).map(p => p.lesson),
  examOld: P.filter(p => p.exam).map(p => [p.lesson, r1(p.oldMin), r1(p.newMin)]),
  words: LP.map(p => vocab[p.lesson]), words3to5: LP.filter(p => vocab[p.lesson] >= 3 && vocab[p.lesson] <= 5).length, wordsOver5: LP.filter(p => vocab[p.lesson] > 5).map(p => p.lesson + ':' + vocab[p.lesson]), wordsUnder3: LP.filter(p => vocab[p.lesson] < 3).length,
  daysOver8old: DAYS.filter(d => !d.exam && d.oldMin > 8).length, daysOver8new: DAYS.filter(d => !d.exam && d.newMin > 8).length, lessonDays: DAYS.filter(d => !d.exam).length,
  minPartMin: r1(Math.min(...LP.map(p => p.newMin))), maxPartMinLesson: r1(Math.max(...LP.map(p => p.newMin))),
};
// F4 with §7 rounding (ceil 30%, U2 hərf/rəqəm 50%/40%) instead of strict 30%
B.f4ceil = DAYS.filter(d => { const sc = {}; d.modes.forEach(m => { const s = m.split('.')[0]; sc[s] = (sc[s] || 0) + 1; }); const letters = /b2_d[1-7]/.test(d.day);
  const lim = Math.max(Math.ceil(0.3 * d.n), letters ? Math.floor((d.n <= 6 ? 0.5 : 0.4) * d.n) : 0); return Object.values(sc).some(c => c > lim); }).map(d => d.label);

// ---------- what-if: proposed fixes, re-checked with the same part/day rules ----------
const FIX = { 'u5d7_c07': 'S1.ozun', 'u6d7_c11': 'S1.ozun', 'u2d3b_c03': 'R1.kime', 'u6d2_c08': 'R1.kime', 'd1_c07b': 'W1.sesli', 'u2d8_c11': 'R1.son' };
const SK = { S1: 'speaking', S2: 'speaking', S3: 'speaking', L1: 'listening', R1: 'reading', W1: 'writing' };
const minS = n => n <= 6 ? 3 : n <= 9 ? 4 : 5, minM = n => n <= 4 ? 3 : n <= 6 ? 4 : n <= 9 ? 5 : 6, maxPer = n => n <= 6 ? 2 : n <= 9 ? 3 : Math.ceil(0.3 * n);
const W = {};
for (const lesson of new Set(Object.keys(FIX).map(id => tasks.find(t => t.id === id).lesson))) {
  const p = P.find(x => x.lesson === lesson); const seq = p.ids.map(id => { const r = rows.get(id); const mode = FIX[id] || r.mode; const screen = mode.split('.')[0]; return { id, mode, screen, skill: SK[screen] }; });
  const e = []; const n = seq.length; const u1d1 = lesson === 'a1_en_b1_v2_d1';
  for (let i = 1; i < n; i++) { if (seq[i].mode === seq[i - 1].mode) e.push('A1 ' + seq[i].id); if (i >= 2 && seq[i].screen === seq[i - 1].screen && seq[i - 1].screen === seq[i - 2].screen) e.push('A2 ' + seq[i].id); }
  if (runsOver(seq, r => MIC.has(r.screen), 2).length) e.push('A3'); if (runsOver(seq, isKb, 2).length) e.push('A4');
  const sc = {}; seq.forEach(r => sc[r.screen] = (sc[r.screen] || 0) + 1);
  if (Object.keys(sc).length < (u1d1 ? 3 : minS(n))) e.push('B1'); if (new Set(seq.map(r => r.mode)).size < (u1d1 ? 4 : minM(n))) e.push('B2');
  const letters = /b2_d[1-6]/.test(lesson);
  for (const [s, c] of Object.entries(sc)) { let lim = u1d1 ? 5 : maxPer(n); if (letters && s === 'L1') lim = Math.max(lim, n <= 6 ? Math.floor(n / 2) : Math.floor(0.4 * n)); if (c > lim) e.push(`B3 ${s} ${c}`); }
  if (!seq.some(r => ['S1', 'S2', 'S3', 'W1'].includes(r.screen))) e.push('C1'); if (!u1d1 && !seq.some(r => ['L1', 'R1'].includes(r.screen))) e.push('C2');
  const dd = D.get(p.day); const dseq = dd.parts.flatMap(pp => pp.ids.map(id => { const mode = FIX[id] || rows.get(id).mode; return { mode, screen: mode.split('.')[0] }; }));
  const newMin = (p.other * SEC_OLD + seq.reduce((s, r) => s + SEC_NEW[r.screen], 0)) / 60;
  W[lesson] = { errors: e, seq: seq.map(r => r.mode).join(' '), daySkills: new Set(dseq.map(r => SK[r.screen])).size, dayIndep: dseq.filter(r => MIC.has(r.screen) && r.mode !== 'S1.novbe').length,
    dayFreshModes: new Set(dseq.map(r => r.mode)).size, dayScreens: new Set(dseq.map(r => r.screen)).size, minBefore: r1(p.newMin), minAfter: r1(newMin), proxyBefore: p.proxy, proxyAfter: seq.reduce((s, r) => s + (r.screen === 'S3' ? 2 : MIC.has(r.screen) ? 1 : 0), 0) };
}
// unit skill counts after fixes (vs catalog §8 targets)
const unitSkill = {}; for (const t of tasks) { const r = rows.get(t.id); const mode = FIX[t.id] || r.mode; const sk = SK[mode.split('.')[0]]; const u = 'U' + t.unit; unitSkill[u] ||= { now: {}, after: {} }; unitSkill[u].now[r.skill] = (unitSkill[u].now[r.skill] || 0) + 1; unitSkill[u].after[sk] = (unitSkill[u].after[sk] || 0) + 1; }
fs.writeFileSync(path.join(__dirname, 'ders_yuku_brief_whatif.json'), JSON.stringify({ B, W, unitSkill }, null, 1));
console.log(JSON.stringify({ B, W, unitSkill }, null, 1));

// ---------- proxy outside lessons: pools and spoken reviews (if Q1 = "xeyr") ----------
const poolRows = pools.map(p => rows.get(p.id)).filter(Boolean);
const X = { poolMic: poolRows.filter(r => MIC.has(r.screen)).length, poolProxy: poolRows.reduce((s, r) => s + proxyReq(r), 0),
  speakNonExam: tasks.filter(t => !t.exam && MIC.has(rows.get(t.id).screen)).length,
  speakNonExamProxy: tasks.filter(t => !t.exam).reduce((s, t) => s + proxyReq(rows.get(t.id)), 0),
  examProxy: tasks.filter(t => t.exam).reduce((s, t) => s + proxyReq(rows.get(t.id)), 0),
  nonTaskCards: P.reduce((s, p) => s + p.other, 0), mic2parts: P.filter(p => p.newMicRun === 2).length, kb2parts: P.filter(p => p.newKbRun === 2).length,
  rowsTotal: rows.size, unusedModes: ['S1.duzelt', 'S3.duzelis', 'R1.detektiv'].filter(m => ![...rows.values()].some(r => r.mode === m)) };
fs.writeFileSync(path.join(__dirname, 'ders_yuku_proxy.json'), JSON.stringify(X, null, 1));
console.log('PROXY_X', JSON.stringify(X));

// ---------- course shares (H1: screen ≤25%, mode ≤10%) ----------
const H = { screens: Object.entries(course.screens).map(([k, v]) => [k, v, r1(100 * v / tasks.length)]).sort((a, b) => b[1] - a[1]),
  modesOver8: Object.entries(course.modes).map(([k, v]) => [k, v, r1(100 * v / tasks.length)]).filter(x => x[2] > 8).sort((a, b) => b[1] - a[1]),
  oldTypes: Object.entries(oldTypes).map(([k, v]) => [k, v, r1(100 * v / tasks.length)]) };
fs.writeFileSync(path.join(__dirname, 'ders_yuku_course.json'), JSON.stringify(H, null, 1));
console.log('COURSE', JSON.stringify(H));

// ---------- visual strings: how many are shared (from SES_VE_VIZUAL_EHTIYACLAR.csv) ----------
const csv = fs.readFileSync(V2 + '/out/SES_VE_VIZUAL_EHTIYACLAR.csv', 'utf8').replace(/^﻿/, '').split('\n').slice(1).filter(Boolean);
const parseLine = s => { const out = []; let cur = '', q = false; for (const ch of s) { if (ch === '"') q = !q; else if (ch === ',' && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; };
const vis = csv.map(parseLine).filter(c => c[0] === 'vizual');
const VS = { strings: vis.length, shared: vis.filter(c => Number(c[3]) > 1).length, art: vis.filter(c => !isCode(c[2])).length, code: vis.filter(c => isCode(c[2])).length,
  sceneWords: vis.filter(c => /səhnə/i.test(c[2])).length, audioUnique: csv.map(parseLine).filter(c => c[0] === 'səs').length };
console.log('VIS', JSON.stringify(VS));
fs.writeFileSync(path.join(__dirname, 'ders_yuku_visual.json'), JSON.stringify(VS, null, 1));

// ---------- checks for statements in the text ----------
const w1max = Math.max(...P.map(p => p.seq.filter(m => m.startsWith('W1')).length));
const C = { w1max, w1maxParts: P.filter(p => p.seq.filter(m => m.startsWith('W1')).length === w1max).map(p => p.lesson),
  proxy6: P.filter(p => p.proxy === S.partProxyMax).map(p => p.lesson),
  proxy8: DAYS.filter(d => d.proxy === Math.max(...DAYS.map(x => x.proxy))).map(d => d.label),
  topDayPartMax: ['U3 D2', 'U2 D3', 'U2 D7'].map(l => [l, r1(DAYS.find(d => d.label === l).maxPartMin)]),
  sceneRepeat: ['qatar vaqonu', 'kafe vitrini', 'kafe piştaxtası', 'bazar'].map(k => [k, [...rows.values()].filter(r => String(r.visual).includes(k)).map(r => r.id)]) };
console.log('CHK', JSON.stringify(C));
