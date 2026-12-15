#!/usr/bin/env node
// Evaluates docs/ekran-v2/is/agilli/rules.json over the V2 task order.
// Read-only: it reads C_metrics.json (order, skill, D), B_vizual_teq.csv (tag),
// and, with --moves, the move lists in a_moves.py / c_moves.py. It writes nothing.
//
// Usage:
//   node e_rules.cjs                 # current order
//   node e_rules.cjs --moves A       # after Agent A's 17 moves
//   node e_rules.cjs --moves AC      # after A + C main list (25)
//   node e_rules.cjs --moves ACE     # after A + C + this document's proposals (MOVES_E, RETAG_E)
//   node e_rules.cjs --list R16      # print every violation of one rule
//   node e_rules.cjs --json          # machine output
// Exit code: 1 if any "must" rule has a violation (after exceptions), else 0.
// Note: with --moves, difficulty D is NOT recomputed (C's c_moves.py does that); curve rules are indicative only.
'use strict';
const fs = require('fs');
const path = require('path');

const DIR = path.resolve(__dirname, '..');
const RULES = JSON.parse(fs.readFileSync(path.join(DIR, 'rules.json'), 'utf8'));
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? (args[i + 1] || true) : null; };

// ---------- load ----------
function parseCsv(text) {
  const rows = []; let row = []; let f = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { f += '"'; i++; }
      else if (c === '"') q = false;
      else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f.length || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift().map((h) => h.replace(/^﻿/, ''));
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

const C = JSON.parse(fs.readFileSync(path.join(DIR, 'C_metrics.json'), 'utf8'));
const tagOf = Object.fromEntries(parseCsv(fs.readFileSync(path.join(DIR, 'B_vizual_teq.csv'), 'utf8')).map((r) => [r.id, r.tag]));

const tasks = C.tasks.filter((t) => t.kind !== 'pool').map((t) => ({
  id: t.id, unit: 'U' + t.unit, lesson: t.kind === 'exam' ? `U${t.unit}X` : t.day, part: t.part, order: t.pos,
  exam: t.kind === 'exam', screen: t.screen, mode: t.mode, skill: t.skill, tag: tagOf[t.id], difficulty: t.D,
}));
const missingTag = tasks.filter((t) => !t.tag).map((t) => t.id);
if (missingTag.length) { console.error('missing tag:', missingTag.join(' ')); process.exit(2); }

// parts in data order (C_metrics keeps CSV part order)
const partOrder = [];
const partIds = {};
for (const t of tasks) { if (!partIds[t.part]) { partIds[t.part] = []; partOrder.push(t.part); } partIds[t.part].push(t); }
for (const p of partOrder) partIds[p].sort((a, b) => a.order - b.order);
const byId = Object.fromEntries(tasks.map((t) => [t.id, t]));

// ---------- moves (parsed from the analysts' python files, same apply rule) ----------
function readMoves(file, listName) {
  const src = fs.readFileSync(path.join(__dirname, file), 'utf8');
  const start = src.indexOf(listName + ' = [');
  const end = src.indexOf('\n]', start);
  const block = src.slice(start, end);
  const out = [];
  const rx = /^\s*\('([\w]+)',\s*'after',\s*'([\w]+)'/gm;
  let m; while ((m = rx.exec(block))) out.push([m[1], m[2]]);
  return out;
}
function applyMoves(order, moves) {
  const parts = Object.fromEntries(Object.entries(order).map(([k, v]) => [k, v.slice()]));
  for (const [x, y] of moves) {
    const pid = Object.keys(parts).find((k) => parts[k].some((t) => t.id === x));
    const ids = parts[pid];
    const i = ids.findIndex((t) => t.id === x);
    const [tx] = ids.splice(i, 1);
    const j = ids.findIndex((t) => t.id === y);
    if (j < 0) throw new Error(`move ${x} after ${y}: not in the same part`);
    ids.splice(j + 1, 0, tx);
  }
  return parts;
}
// Proposals of this document (AGILLI_DERS_SISTEMI.md §3). Exams teach nothing, so an exam task may move earlier.
const MOVES_E = [
  ['u5x_c09', 'u5x_c06'],   // U5 exam: break 5 scenes in a row (and 4 room scenes) with a voice-message task
  ['u2x_c02', 'u2x_c03'],   // U2 exam: do not open with a picture-less dictation
  ['u1x_c11', 'u1x_c13'],   // U1 exam: two D7 tasks (S3.temir, L1.kime) not side by side
];
const RETAG_E = { d5_c11: 'yungul', u5d3_c24: 'yungul', u5d6_c10: 'yungul', u6d2_c05: 'yungul', u3d3a_c14: 'yungul' };
let order = partIds;
const mv = opt('--moves');
if (mv) {
  if (/A/.test(mv)) order = applyMoves(order, readMoves('a_moves.py', 'MOVES'));
  if (/C/.test(mv)) order = applyMoves(order, readMoves('c_moves.py', 'MOVES_C'));
  if (/X/.test(mv)) order = applyMoves(order, readMoves('c_moves.py', 'MOVES_C_CONFLICT'));
  if (/E/.test(mv)) {
    order = applyMoves(order, MOVES_E);
    order = Object.fromEntries(Object.entries(order).map(([k, ts]) => [k, ts.map((t) => (RETAG_E[t.id] ? { ...t, tag: RETAG_E[t.id] } : t))]));
  }
}

// ---------- scopes ----------
function scopes(name) {
  const out = [];
  if (name === 'part' || name === 'exam') {
    for (const p of partOrder) { const ts = order[p]; if ((name === 'exam') === ts[0].exam) out.push({ id: p, tasks: ts, bounds: [] }); }
  } else if (name === 'day') {
    const days = {};
    for (const p of partOrder) {
      const ts = order[p]; if (ts[0].exam) continue;
      const d = days[ts[0].lesson] || (days[ts[0].lesson] = { id: ts[0].lesson, tasks: [], bounds: [] });
      if (d.tasks.length) d.bounds.push(d.tasks.length);
      d.tasks.push(...ts);
    }
    out.push(...Object.values(days));
  } else if (name === 'unit') {
    for (let u = 1; u <= 6; u++) {
      const days = scopes('day').filter((d) => d.tasks[0].unit === 'U' + u);
      const exam = scopes('exam').filter((d) => d.tasks[0].unit === 'U' + u);
      out.push({ id: 'U' + u, tasks: days.flatMap((d) => d.tasks), days, exam });
    }
  } else if (name === 'course') {
    out.push({ id: 'course', tasks: scopes('day').flatMap((d) => d.tasks) });
  }
  return out;
}

// ---------- helpers ----------
function val(t, field) {
  const d = RULES.derived[field];
  return d ? d.map[t[d.from]] : t[field];
}
const groupRx = new RegExp(RULES.groupSuffix);
const groupKey = (t) => { const m = t.id.match(groupRx); return m ? m[1] : t.id; };
const median = (a) => { const s = a.slice().sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;

function curveFlags(ds, check, gap) {
  const n = ds.length; const med = median(ds); const mx = Math.max(...ds); const mn = Math.min(...ds);
  const second = ds.slice().sort((a, b) => b - a)[1]; const peak = ds.indexOf(mx);
  if (mx - mn <= 1) return [];
  const f = [];
  if (check === 'hardStart' && ds[0] >= second && ds[0] >= med + gap) f.push([0]);
  if (check === 'hardPair') for (let k = 0; k < n - 1; k++) if (ds[k] >= second && ds[k + 1] >= second && Math.min(ds[k], ds[k + 1]) >= med + gap) f.push([k, k + 1]);
  if (check === 'hardEnd' && ds[n - 1] === mx && ds[n - 1] >= med + gap) f.push([n - 1]);
  if (check === 'earlyPeak' && peak > 0 && peak < n / 3 && mx >= med + gap) f.push([peak]);
  return f;
}

// ---------- rule kinds ----------
function evalRule(r) {
  const out = [];
  for (const sname of r.scopes) {
    for (const s of scopes(sname)) {
      if ((r.except || []).includes(s.id)) continue;
      const ts = s.tasks;
      const v = (t) => val(t, r.field);
      switch (r.kind) {
        case 'maxRun': {
          let run = []; let prev;
          const key = (t) => (r.minValue != null ? (v(t) >= r.minValue) : v(t));
          const counts = (t) => (r.minValue != null ? key(t) === true : (!r.values || r.values.includes(key(t))));
          const flush = () => { if (run.length > r.max) out.push({ scope: s.id, ids: run.map((t) => t.id), value: String(key(run[0])) }); };
          for (const t of ts) {
            const k = key(t);
            const same = run.length && k === prev && counts(t) && !(r.useGroups && groupKey(t) === groupKey(run[run.length - 1]));
            if (same) run.push(t); else { flush(); run = counts(t) ? [t] : []; }
            prev = k;
          }
          flush();
          break;
        }
        case 'share': {
          if (r.minN && ts.length < r.minN) break;
          const sh = ts.filter((t) => r.values.includes(v(t))).length / ts.length;
          if ((r.max != null && sh > r.max + 1e-9) || (r.min != null && sh < r.min - 1e-9)) out.push({ scope: s.id, value: sh.toFixed(3) });
          break;
        }
        case 'maxShare': {
          if (r.minN && ts.length < r.minN) break;
          const cnt = {}; for (const t of ts) cnt[v(t)] = (cnt[v(t)] || 0) + 1;
          for (const [k, n] of Object.entries(cnt)) if (n / ts.length > r.max + 1e-9) out.push({ scope: s.id, value: `${k} ${n}/${ts.length}` });
          break;
        }
        case 'distinct': {
          const n = new Set(ts.map(v)).size;
          if (n < r.min) out.push({ scope: s.id, value: String(n) });
          break;
        }
        case 'covers': {
          const have = new Set(ts.map(v));
          const miss = r.requireAll.filter((x) => !have.has(x));
          if (miss.length) out.push({ scope: s.id, value: 'missing ' + miss.join('+') });
          break;
        }
        case 'edge': {
          const t = r.position === 'first' ? ts[0] : ts[ts.length - 1];
          const x = v(t);
          if ((r.allowed && !r.allowed.includes(x)) || (r.forbidden && r.forbidden.includes(x))) out.push({ scope: s.id, ids: [t.id], value: x });
          break;
        }
        case 'adjacentEdge': {
          const edges = s.days.map((d) => (r.position === 'first' ? d.tasks[0] : d.tasks[d.tasks.length - 1]));
          for (let i = 1; i < edges.length; i++) if (v(edges[i]) === v(edges[i - 1])) out.push({ scope: s.id, ids: [edges[i - 1].id, edges[i].id], value: v(edges[i]) });
          break;
        }
        case 'edgeCount': {
          const cnt = {};
          for (const d of s.days) { const t = r.position === 'first' ? d.tasks[0] : d.tasks[d.tasks.length - 1]; (cnt[v(t)] = cnt[v(t)] || []).push(t.id); }
          for (const [k, ids] of Object.entries(cnt)) if (ids.length > r.max) out.push({ scope: s.id, ids, value: `${k} ${ids.length}` });
          break;
        }
        case 'curve': {
          if (ts.length < r.minN) break;
          const ds = ts.map(v);
          for (const pos of curveFlags(ds, r.check, r.gap)) out.push({ scope: s.id, ids: pos.map((i) => ts[i].id), value: pos.map((i) => ds[i]).join('+') });
          break;
        }
        case 'examVsLessons': {
          const les = mean(s.tasks.map(v)); const ex = mean(s.exam.flatMap((e) => e.tasks).map(v));
          if (ex - les < r.minDelta) out.push({ scope: s.id, value: `exam ${ex.toFixed(2)} vs lessons ${les.toFixed(2)}` });
          break;
        }
        default: throw new Error('unknown kind ' + r.kind);
      }
    }
  }
  return out;
}

// ---------- run ----------
const results = RULES.rules.map((r) => ({ id: r.id, area: r.area, level: r.level, n: 0, items: evalRule(r) }));
for (const x of results) x.n = x.items.length;
if (opt('--json')) { console.log(JSON.stringify({ moves: mv || 'none', tasks: tasks.length, results }, null, 1)); }
else if (opt('--list')) {
  const x = results.find((y) => y.id === opt('--list'));
  for (const it of x.items) console.log(it.scope, (it.ids || []).join(' '), it.value || '');
  console.log(`${x.id}: ${x.n}`);
} else {
  console.log(`tasks ${tasks.length}, parts ${partOrder.length}, moves: ${mv || 'none'}`);
  for (const x of results) console.log(`${x.id.padEnd(4)} ${x.level.padEnd(4)} ${x.area.padEnd(8)} ${String(x.n).padStart(3)}  ${x.items.slice(0, 6).map((i) => i.scope + (i.ids ? ':' + i.ids[0] : '') + (i.value ? '(' + i.value + ')' : '')).join(', ')}${x.n > 6 ? ' …' : ''}`);
}
const failed = results.filter((x) => x.level === 'must' && x.n > 0);
if (!opt('--json') && !opt('--list')) console.log(failed.length ? `MUST failed: ${failed.map((x) => x.id + '=' + x.n).join(' ')}` : 'MUST: all pass');
process.exit(failed.length ? 1 : 0);
