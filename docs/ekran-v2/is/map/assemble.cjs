// Builds the Stage 3 deliverables from map/out/*.json + the audit dump:
//   BUTUN_640_TAPSIRIQ_XERITESI.csv (23 columns), POOL_VE_REVIEW_XERITESI.csv, SES_VE_VIZUAL_EHTIYACLAR.csv, stats.json
// Usage: node assemble.cjs <outDir>
const fs = require('node:fs'); const path = require('node:path');
const OUTDIR = path.resolve(process.argv[2] || '/tmp/claude-0/s/003599019786/scratchpad/v2/out'); fs.mkdirSync(OUTDIR, { recursive: true });
const MAP = '/tmp/claude-0/s/003599019786/scratchpad/v2/map/out';
const tasks = require('/tmp/claude-0/s/003599019786/scratchpad/audit/tasks.json');
const pools = require('/tmp/claude-0/s/003599019786/scratchpad/audit/pools.json');
const synth = require('/tmp/claude-0/s/003599019786/scratchpad/v2/synth_result.json').catalog;
const SCREEN = Object.fromEntries(synth.screens.map(s => [s.id, s.name_az]));
const MODE = Object.fromEntries(synth.screens.flatMap(s => s.modes.map(m => [m.id, m.name_az])));
const SK = { speaking: 'danışıq', writing: 'yazı', listening: 'dinləmə', reading: 'oxu' };
const rows = new Map();
for (const f of fs.readdirSync(MAP).filter(f => f.endsWith('.json'))) { const d = JSON.parse(fs.readFileSync(path.join(MAP, f), 'utf8')); for (const r of (Array.isArray(d) ? d : d.rows)) rows.set(r.id, { ...r, _file: f }); }
const csvCell = v => { const s = v == null ? '' : String(v); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const line = a => a.map(csvCell).join(',');
const lines = a => (a || []).map(x => typeof x === 'string' ? x : `${x.role ? x.role + ': ' : ''}${x.text}`).join(' | ');
const audioOld = r => (r.audio || []).map(a => a.error ? '?' : `${a.role}: ${a.text} [${a.file ? 'fayl var' : 'fayl yoxdur'}]`).join(' | ');
const review = v => !v ? '' : [v.change && `Dəyişən: ${v.change}`, v.situation_az && `Situasiya: ${v.situation_az.replace(/\n/g, ' / ')}`, (v.accepted || []).length && `Qəbul: ${v.accepted.join(' / ')}`, (v.partner_lines || []).length && `Səs: ${lines(v.partner_lines)}`].filter(Boolean).join('. ');

const H = ['Bölmə', 'Dərs', 'Hissə', 'Aktiv sıra', 'Tapşırıq ID-si', 'Köhnə ekran', 'Köhnə bacarıq', 'Tədris məqsədi', 'Yeni ekran', 'Yeni rejim', 'Yeni bacarıq', 'Yeni situasiya mətni', 'Öyrənənin görəcəyi iş', 'Qəbul edilən cavab nümunəsi', 'Hərəkət və nəticə', 'Mövcud səs', 'Lazım olan yeni səs', 'Lazım olan vizual', 'Kömək pillələri', 'Review variantı', 'Dəyişiklik səbəbi', 'Risk və istisna', 'Təsdiq vəziyyəti'];
const out = [line(H)]; const missing = [];
const sorted = [...tasks].sort((a, b) => a.unit - b.unit || 0);
for (const t of sorted) {
  const r = rows.get(t.id); if (!r) { missing.push(t.id); continue; }
  const accepted = [...(r.accepted || []), ...((r.shown_english || []).length && !(r.accepted || []).length ? [] : [])];
  out.push(line([t.unit, `${t.lessonTitle || ''} (${t.lesson})`, t.lesson + (t.exam ? ' (imtahan)' : ''), t.seq + 1, t.id, `${t.type} | ${t.title}`, SK[t.skill] || t.skill,
    r.goal, `${r.screen} ${SCREEN[r.screen] || ''}`, `${r.mode} ${MODE[r.mode] || ''}`, SK[r.skill] || r.skill, (r.situation_az || '').replace(/\n/g, ' / '),
    r.learner_action, accepted.join(' / ') + ((r.shown_english || []).length ? `  [ekranda: ${r.shown_english.join(' | ')}]` : '') + ((r.partner_lines || []).length ? `  [eşidir: ${lines(r.partner_lines)}]` : ''),
    r.action_result, audioOld(t), lines(r.new_audio), r.visual, (r.komek || []).join(' → '),
    t.exam ? 'imtahan: review yoxdur' : review(r.review_variant) + (r.written_twin ? ` || Yazılı əkiz: ${review(r.written_twin)}` : ''),
    r.reason, r.risk, 'təklif — istifadəçi təsdiqi gözlənilir']));
}
fs.writeFileSync(path.join(OUTDIR, 'BUTUN_640_TAPSIRIQ_XERITESI.csv'), '﻿' + out.join('\n') + '\n');

// pool + review map
const PH = ['Növ', 'Bölmə', 'Dərs', 'ID', 'Köhnə ekran', 'Köhnə bacarıq', 'Yeni ekran', 'Yeni rejim', 'Yeni bacarıq', 'Situasiya', 'Qəbul / eşidilən', 'Nə dəyişir (review)', 'Yeni səs', 'Qeyd'];
const pout = [line(PH)]; const pmissing = [];
for (const p of pools) {
  const r = rows.get(p.id); if (!r) { pmissing.push(p.id); continue; }
  pout.push(line(['pool', p.unit, p.lesson, p.id, `${p.type} | ${p.title}`, SK[p.skill] || p.skill, `${r.screen} ${SCREEN[r.screen] || ''}`, `${r.mode} ${MODE[r.mode] || ''}`, SK[r.skill] || r.skill, (r.situation_az || '').replace(/\n/g, ' / '), [(r.accepted || []).join(' / '), lines(r.partner_lines)].filter(Boolean).join(' | '), review(r.review_variant), lines(r.new_audio), r.risk]));
  if (r.written_twin) pout.push(line(['pool yazılı əkiz', p.unit, p.lesson, p.id, '', '', 'W1 Yaz', `${r.written_twin.mode || 'W1.cavab'}`, 'yazı', (r.written_twin.situation_az || '').replace(/\n/g, ' / '), (r.written_twin.accepted || []).join(' / '), '', '', 'fərziyyə Q1']));
}
for (const t of sorted) {
  const r = rows.get(t.id); if (!r || t.exam) continue;
  pout.push(line(['review', t.unit, t.lesson, t.id, `${t.type} | ${t.title}`, SK[t.skill] || t.skill, `${r.screen} ${SCREEN[r.screen] || ''}`, `${r.mode} ${MODE[r.mode] || ''}`, SK[r.skill] || r.skill, (r.review_variant?.situation_az || '').replace(/\n/g, ' / '), [(r.review_variant?.accepted || []).join(' / '), lines(r.review_variant?.partner_lines)].filter(Boolean).join(' | '), r.review_variant?.change || '', lines(r.review_variant?.new_audio), '']));
  if (r.written_twin) pout.push(line(['review yazılı əkiz', t.unit, t.lesson, t.id, '', '', 'W1 Yaz', r.written_twin.mode || 'W1.cavab', 'yazı', (r.written_twin.situation_az || '').replace(/\n/g, ' / '), (r.written_twin.accepted || []).join(' / '), 'kanal: üz-üzə → mesaj', '', 'fərziyyə Q1 (istifadəçi qərarı)']));
}
fs.writeFileSync(path.join(OUTDIR, 'POOL_VE_REVIEW_XERITESI.csv'), '﻿' + pout.join('\n') + '\n');

// audio & visual needs
const need = new Map(); const vis = new Map();
const addA = (role, text, id, kind) => { const k = role + '|' + text; const e = need.get(k) || { role, text, ids: new Set(), kinds: new Set() }; e.ids.add(id); e.kinds.add(kind); need.set(k, e); };
for (const [id, r] of rows) {
  for (const a of r.new_audio || []) addA(a.role || '?', a.text || a, id, 'əsas');
  for (const a of r.review_variant?.new_audio || []) addA(a.role || '?', a.text || a, id, 'review');
  for (const a of r.review_variant?.partner_lines || []) if (a && a.existing === false) addA(a.role || '?', a.text, id, 'review');
  const v = String(r.visual || ''); const m = v.match(/yeni:\s*([^|]+)/i); if (m && !/^\s*(yox|—|-|0|heç)/i.test(m[1])) { const k = m[1].trim(); const e = vis.get(k) || { text: k, ids: new Set() }; e.ids.add(id); vis.set(k, e); }
}
const AH = ['Növ', 'Səs (rol)', 'Mətn / təsvir', 'Neçə tapşırıq', 'Tapşırıq ID-ləri', 'Harada'];
const aout = [line(AH)];
for (const e of [...need.values()].sort((a, b) => b.ids.size - a.ids.size)) aout.push(line(['səs', e.role, e.text, e.ids.size, [...e.ids].join(' '), [...e.kinds].join('/')]));
for (const e of [...vis.values()].sort((a, b) => b.ids.size - a.ids.size)) aout.push(line(['vizual', '', e.text, e.ids.size, [...e.ids].join(' '), '']));
fs.writeFileSync(path.join(OUTDIR, 'SES_VE_VIZUAL_EHTIYACLAR.csv'), '﻿' + aout.join('\n') + '\n');

// stats for the analysis documents
const unitOf = id => (tasks.find(t => t.id === id) || pools.find(p => p.id === id) || {}).unit;
const stats = { missing, poolMissing: pmissing, newAudioLines: need.size, newVisuals: vis.size, units: {}, course: { old: {}, new: {}, screens: {}, modes: {} }, parts: [] };
for (const t of tasks) { const r = rows.get(t.id); if (!r) continue; const U = (stats.units['U' + t.unit] ||= { n: 0, old: {}, new: {}, screens: {}, modes: {}, exam: {} });
  U.n++; U.old[t.skill] = (U.old[t.skill] || 0) + 1; U.new[r.skill] = (U.new[r.skill] || 0) + 1; U.screens[r.screen] = (U.screens[r.screen] || 0) + 1; U.modes[r.mode] = (U.modes[r.mode] || 0) + 1;
  if (t.exam) U.exam[r.skill] = (U.exam[r.skill] || 0) + 1;
  for (const k of ['old', 'new']) { const s = k === 'old' ? t.skill : r.skill; stats.course[k][s] = (stats.course[k][s] || 0) + 1; }
  stats.course.screens[r.screen] = (stats.course.screens[r.screen] || 0) + 1; stats.course.modes[r.mode] = (stats.course.modes[r.mode] || 0) + 1; }
const byPart = {}; for (const t of tasks) (byPart[t.lesson] ||= []).push(t);
for (const [lesson, list] of Object.entries(byPart)) { list.sort((a, b) => a.pos - b.pos); const seq = list.map(t => rows.get(t.id)).filter(Boolean);
  const sk = seq.map(r => r.skill); let switches = 0; for (let i = 1; i < sk.length; i++) if (sk[i] !== sk[i - 1]) switches++;
  const oldSeq = list.map(t => t.type + '|' + t.title); let oldAdj = 0; for (let i = 1; i < oldSeq.length; i++) if (oldSeq[i] === oldSeq[i - 1]) oldAdj++;
  let newAdj = 0; for (let i = 1; i < seq.length; i++) if (seq[i].mode === seq[i - 1].mode) newAdj++;
  const share = {}; seq.forEach(r => share[r.screen] = (share[r.screen] || 0) + 1);
  stats.parts.push({ lesson, unit: list[0].unit, exam: list[0].exam, n: list.length, screens: Object.keys(share).length, modes: new Set(seq.map(r => r.mode)).size, maxShare: Math.max(...Object.values(share)) / seq.length,
    oldDistinct: new Set(oldSeq).size, oldAdjacentSame: oldAdj, newAdjacentSame: newAdj, skillSwitches: switches, mic: seq.filter(r => /^S/.test(r.screen)).length, keyboard: seq.filter(r => r.screen === 'W1').length,
    newAudio: seq.reduce((s, r) => s + (r.new_audio || []).length, 0), seq: seq.map(r => r.mode).join(' ') }); }
const poolSkills = {}; for (const p of pools) { const r = rows.get(p.id); if (r) poolSkills[r.skill] = (poolSkills[r.skill] || 0) + 1; } stats.pool = { old: { reading: 128, listening: 28, writing: 3 }, new: poolSkills };
fs.writeFileSync(path.join(OUTDIR, '..', 'map', 'stats.json'), JSON.stringify(stats, null, 1));
console.log(`640-map rows: ${out.length - 1} (missing ${missing.length}); pool/review rows: ${pout.length - 1} (pool missing ${pmissing.length}); new audio lines: ${need.size}; new visuals: ${vis.size}`);
