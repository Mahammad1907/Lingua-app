#!/usr/bin/env node
// Tapşırıq 2, analitik A. Yalnız oxuyur, heç nə yazmır.
// Bir hissənin / günün sırasını (zolağını) teq, rejim, D, danışan və səs ilə çap edir; günlərin açılış/bağlanış
// cədvəlini və statistikasını verir.
//   node a_strip.cjs --part a1_en_b5_d6 [--moves ACE+F]
//   node a_strip.cjs --day U5D6 [--moves ACE+F]
//   node a_strip.cjs --edges [--moves ...] [--json]      # 48 günün ilk və son tapşırığı
// --moves: A, C, E (e_rules.cjs ilə eyni siyahılar) və F (bu qovluqdakı a_fix_moves.json: 8 pozuntu planı).
'use strict';
const fs = require('fs');
const path = require('path');
const AG = path.resolve(__dirname, '../..');
const V2 = path.resolve(AG, '../..');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? (args[i + 1] || true) : null; };

function parseCsv(text) {
  const rows = []; let row = []; let f = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c;
  }
  if (f.length || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift().map((h) => h.replace(/^﻿/, ''));
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
const C = JSON.parse(fs.readFileSync(path.join(AG, 'C_metrics.json'), 'utf8'));
const tagOf = Object.fromEntries(parseCsv(fs.readFileSync(path.join(AG, 'B_vizual_teq.csv'), 'utf8')).map((r) => [r.id, r]));
const csv = Object.fromEntries(parseCsv(fs.readFileSync(path.join(V2, 'BUTUN_640_TAPSIRIQ_XERITESI.csv'), 'utf8')).map((r) => [r['Tapşırıq ID-si'], r]));
const map = {};
const MAPDIR = path.join(V2, 'is', 'map', 'out');
for (const f of fs.readdirSync(MAPDIR)) if (/^u\d_(d\d|exam|pool)\.json$/.test(f)) for (const t of JSON.parse(fs.readFileSync(path.join(MAPDIR, f), 'utf8'))) map[t.id] = t;

const tasks = C.tasks.filter((t) => t.kind !== 'pool').map((t) => ({
  id: t.id, unit: t.unit, day: t.kind === 'exam' ? `U${t.unit}X` : t.day, part: t.part, pos: t.pos, exam: t.kind === 'exam',
  screen: t.screen, mode: t.mode, skill: t.skill, D: t.D, tag: tagOf[t.id] && tagOf[t.id].tag,
}));
const partOrder = []; const parts = {};
for (const t of tasks) { if (!parts[t.part]) { parts[t.part] = []; partOrder.push(t.part); } parts[t.part].push(t); }
for (const p of partOrder) parts[p].sort((a, b) => a.pos - b.pos);

function readMoves(file, listName) {
  const src = fs.readFileSync(path.join(AG, 'tools', file), 'utf8');
  const start = src.indexOf(listName + ' = ['); const end = src.indexOf('\n]', start);
  const out = []; const rx = /^\s*\('([\w]+)',\s*'after',\s*'([\w]+)'/gm; let m;
  const block = src.slice(start, end); while ((m = rx.exec(block))) out.push([m[1], m[2]]); return out;
}
const MOVES_E = [['u5x_c09', 'u5x_c06'], ['u2x_c02', 'u2x_c03'], ['u1x_c11', 'u1x_c13']];
const RETAG_E = { d5_c11: 'yungul', u5d3_c24: 'yungul', u5d6_c10: 'yungul', u6d2_c05: 'yungul', u3d3a_c14: 'yungul' };
const FIX = fs.existsSync(path.join(__dirname, 'a_fix_moves.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'a_fix_moves.json'), 'utf8')) : { moves: [], retag: {} };
function applyMoves(order, moves) {
  const ps = Object.fromEntries(Object.entries(order).map(([k, v]) => [k, v.slice()]));
  for (const [x, y] of moves) {
    const pid = Object.keys(ps).find((k) => ps[k].some((t) => t.id === x));
    const ids = ps[pid]; const i = ids.findIndex((t) => t.id === x); const [tx] = ids.splice(i, 1);
    const j = ids.findIndex((t) => t.id === y); if (j < 0) throw new Error(`move ${x} after ${y}: not in the same part`);
    ids.splice(j + 1, 0, tx);
  }
  return ps;
}
function movesFor(mv) {
  const out = [];
  if (/A/.test(mv)) out.push(...readMoves('a_moves.py', 'MOVES'));
  if (/C/.test(mv)) out.push(...readMoves('c_moves.py', 'MOVES_C'));
  if (/E/.test(mv)) out.push(...MOVES_E);
  if (/F/.test(mv)) out.push(...FIX[process.env.A_FIX || 'plan'].moves.map((m) => [m[0], m[1]]));
  return out;
}
let order = parts; const mv = opt('--moves') || '';
order = applyMoves(order, movesFor(mv));
const retag = /F/.test(mv) ? FIX[process.env.A_FIX || 'plan'].retag : (/E/.test(mv) ? RETAG_E : {});
for (const p of partOrder) order[p] = order[p].map((t) => (retag[t.id] ? { ...t, tag: retag[t.id] } : t));
if (/O/.test(mv)) { // a_open_end.json (same rule as a_rules.cjs)
  const OE = JSON.parse(fs.readFileSync(process.env.A_OE || path.join(__dirname, 'a_open_end.json'), 'utf8')).moves;
  const pool = Object.fromEntries(C.tasks.filter((t) => t.kind === 'pool').map((t) => [t.id, t]));
  for (const m of OE) {
    const pid = partOrder.find((k) => order[k].some((t) => t.id === (m.kind === 'end' ? m.x : m.y)));
    const ts = order[pid].slice();
    if (m.kind === 'insert') { const q = pool[m.x]; const y = ts.find((t) => t.id === m.y);
      ts.unshift({ ...y, id: m.x + '_yad', pool: m.x, pos: 0, screen: q.screen, mode: q.mode, skill: q.skill, D: q.D, tag: 'yungul?' }); }
    else { const i = ts.findIndex((t) => t.id === m.x); const [tx] = ts.splice(i, 1);
      if (m.kind === 'end') ts.push(tx); else ts.splice(ts.findIndex((t) => t.id === m.y), 0, tx); }
    order[pid] = ts;
  }
}

const speakers = (id) => { const m = map[id] || map[id.replace(/_yad$/, '')]; if (!m) return ''; const r = [...new Set((m.partner_lines || []).map((l) => l.role))]; return r.join('+'); };
const short = (s, n) => (s || '').replace(/\s+/g, ' ').slice(0, n);
function line(t, i) {
  const r = csv[t.id] || {};
  return `${String(i + 1).padStart(2)} ${t.id.padEnd(11)} ${t.mode.padEnd(10)} ${String(t.tag).padEnd(8)} D${t.D} ${String(t.skill).padEnd(8)} [${speakers(t.id)}] ${short(r['Öyrənənin görəcəyi iş'], 110)}`;
}
const days = () => { const d = {}; for (const p of partOrder) { const ts = order[p]; if (ts[0].exam) continue; (d[ts[0].day] = d[ts[0].day] || []).push(p); } return d; };

if (opt('--part')) { const p = opt('--part'); order[p].forEach((t, i) => console.log(line(t, i))); }
if (opt('--day')) { const ps = days()[opt('--day')] || [opt('--day')]; for (const p of ps) { console.log('--- ' + p); order[p].forEach((t, i) => console.log(line(t, i))); } }
if (args.includes('--edges')) {
  const out = [];
  for (const [day, ps] of Object.entries(days())) {
    const first = order[ps[0]][0]; const lastP = order[ps[ps.length - 1]]; const last = lastP[lastP.length - 1];
    const ends = ps.map((p) => order[p][order[p].length - 1].id);
    out.push({ day, first: { ...first, who: speakers(first.id), act: short((csv[first.id] || {})['Öyrənənin görəcəyi iş'], 160) },
      last: { ...last, who: speakers(last.id), act: short((csv[last.id] || {})['Öyrənənin görəcəyi iş'], 160) }, partEnds: ends });
  }
  if (args.includes('--json')) console.log(JSON.stringify(out, null, 1));
  else {
    for (const o of out) console.log(`${o.day.padEnd(5)} OPEN ${o.first.id.padEnd(11)} ${o.first.mode.padEnd(10)} ${String(o.first.tag).padEnd(8)} D${o.first.D} [${o.first.who}] | END ${o.last.id.padEnd(11)} ${o.last.mode.padEnd(10)} ${String(o.last.tag).padEnd(8)} D${o.last.D}`);
    const cnt = (f) => { const c = {}; for (const o of out) { const k = f(o); c[k] = (c[k] || 0) + 1; } return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k}=${n}`).join(' '); };
    console.log('opening mode:', cnt((o) => o.first.mode));
    console.log('opening screen:', cnt((o) => o.first.screen));
    console.log('closing mode:', cnt((o) => o.last.mode));
    console.log('closing screen:', cnt((o) => o.last.screen));
  }
}
