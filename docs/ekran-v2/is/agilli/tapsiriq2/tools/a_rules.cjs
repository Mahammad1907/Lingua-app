#!/usr/bin/env node
// e_rules.cjs-i DƏYİŞMƏDƏN yaddaşda yükləyir və --moves-a "F" hərfini əlavə edir: F = a_fix_moves.json-dakı
// plan (və ya A_FIX=alt). Məs.: node a_rules.cjs --moves F ; node a_rules.cjs --moves ACEF ; A_FIX=alt node a_rules.cjs --moves ACEF
'use strict';
const fs = require('fs'); const path = require('path'); const Module = require('module');
const file = path.resolve(__dirname, '../../tools/e_rules.cjs');
let src = fs.readFileSync(file, 'utf8');
const FIXFILE = path.join(__dirname, 'a_fix_moves.json').replace(/\\/g, '/');
const hook = `
{ const FX = JSON.parse(require('fs').readFileSync('${FIXFILE}', 'utf8'))[process.env.A_FIX || 'plan'];
  if (mv && /F/.test(mv)) {
    order = applyMoves(order, FX.moves.map((m) => [m[0], m[1]]));
    order = Object.fromEntries(Object.entries(order).map(([k, ts]) => [k, ts.map((t) => ({ ...t, tag: FX.retag[t.id] || tagOf[t.id] }))]));
  }
  if (mv && /O/.test(mv)) { // a_open_end.json: open (x before y), insert (pool task first), end (x last in its part)
    const OE = JSON.parse(require('fs').readFileSync(process.env.A_OE || '${FIXFILE.replace('a_fix_moves.json', 'a_open_end.json')}', 'utf8')).moves;
    const pool = Object.fromEntries(C.tasks.filter((t) => t.kind === 'pool').map((t) => [t.id, t]));
    for (const m of OE) {
      const pid = Object.keys(order).find((k) => order[k].some((t) => t.id === (m.kind === 'end' ? m.x : m.y)));
      const ts = order[pid].slice();
      if (m.kind === 'insert') { const p = pool[m.x]; const y = ts.find((t) => t.id === m.y);
        ts.unshift({ id: m.x + '_yad', unit: y.unit, lesson: y.lesson, part: y.part, order: 0, exam: false, screen: p.screen, mode: p.mode, skill: p.skill, tag: m.tag || 'yungul', difficulty: p.D }); }
      else { const i = ts.findIndex((t) => t.id === m.x); const [tx] = ts.splice(i, 1);
        if (m.kind === 'end') ts.push(tx); else ts.splice(ts.findIndex((t) => t.id === m.y), 0, tx); }
      order[pid] = ts;
    }
  } }
// ---------- scopes`;
if (!src.includes('// ---------- scopes')) throw new Error('e_rules.cjs changed');
src = src.replace('// ---------- scopes', hook).replace(/^#!.*\n/, '');
const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
m._compile(src, file);
