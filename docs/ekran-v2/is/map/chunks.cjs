// Group the 640 tasks into mapping chunks: one chunk = one lesson day (all its parts), exams separate.
const fs = require('fs');
const t = require('/tmp/claude-0/s/003599019786/scratchpad/audit/tasks.json');
const pools = require('/tmp/claude-0/s/003599019786/scratchpad/audit/pools.json');
const chunkOf = r => { const m = r.lesson.match(/^a1_en_b(\d)_(?:v2_)?(d\d|exam|x)/); return m ? `u${m[1]}_${m[2]}` : 'u?_' + r.lesson; };
const C = {};
for (const r of t) (C[chunkOf(r)] ||= []).push(r);
const list = [];
for (const [k, rows] of Object.entries(C)) {
  const file = `in/${k}.json`;
  fs.writeFileSync(file, JSON.stringify(rows, null, 1));
  list.push({ chunk: k, unit: rows[0].unit, n: rows.length, parts: [...new Set(rows.map(r => r.lesson + '#' + r.part))].length, file, bytes: fs.statSync(file).size });
}
for (const u of [1,2,3,4,5,6]) { const f = `in/u${u}_pool.json`; fs.writeFileSync(f, JSON.stringify(pools.filter(p => p.unit === u), null, 1)); list.push({ chunk: `u${u}_pool`, unit: u, n: pools.filter(p => p.unit === u).length, file: f, pool: true }); }
fs.writeFileSync('chunks.json', JSON.stringify(list, null, 1));
console.log(list.map(c => `${c.chunk}:${c.n}${c.bytes ? '/' + Math.round(c.bytes / 1024) + 'k' : ''}`).join(' '));
console.log('tasks', list.filter(c => !c.pool).reduce((s, c) => s + c.n, 0), 'chunks', list.length);
