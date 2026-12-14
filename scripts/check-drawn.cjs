// “Səhnədə tap” with a code-drawn scene (Bölmə 5, 8 Dec 2026; DrawnScene in TaskScreens.tsx, approved mockup in
// docs/BOLME_5_XERITESI.md §4). Checks every task (and its retry and pool versions) that has `drawn`, and — so the rules are
// never untested — the two approved mockup scenes below. Never weaken: fix the lesson data instead.
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');

const W = 300, H = 194;
// What the code draws (keep in step with RoomArt / ShelfArt in TaskScreens.tsx): boxes [x1, y1, x2, y2] a pin must not touch.
const ROOM = [[24, 88, 144, 97], [32, 97, 39, 166], [129, 97, 136, 166], [180, 44, 188, 110], [180, 106, 260, 114], [182, 114, 189, 166], [251, 114, 258, 166]];
const SHELF = [[8, 84, 292, 93], [8, 178, 292, 187], [8, 6, 15, 187], [285, 6, 292, 187]];
// TableArt (Bölmə 6): table top and legs, then tea cup (with handle), bread, milk, cheese, juice, the egg plate.
const TABLE = [[10, 112, 290, 121], [22, 121, 29, 166], [271, 121, 278, 166], [19, 80, 57, 112], [62, 94, 98, 112], [114, 78, 138, 112],
  [154, 95, 190, 112], [206, 78, 230, 112], [242, 88.5, 286, 114.5]];
const itemBox = it => it.kind === 'bag'
  ? [it.at[0] - 4 * 1.35, it.at[1] + 5 * 1.35, it.at[0] + 48 * 1.35, it.at[1] + 42 * 1.35]
  : [it.at[0], it.at[1], it.at[0] + 40 * 1.35, it.at[1] + 32 * 1.35];
const touches = ([x, y], r, [x1, y1, x2, y2]) => Math.hypot(x - Math.max(x1, Math.min(x, x2)), y - Math.max(y1, Math.min(y, y2))) < r;
const { GLOSSARY } = require('../src/data/unit1/glossary.ts');
const EN = new Set([...Object.keys(GLOSSARY).flatMap(k => k.toLowerCase().split(/[^a-z']+/)), 'the', 'a', 'an', 'my', 'your', 'is', 'it', 'on', 'under', 'in', 'bag', 'cup', 'table', 'chair', 'black', 'white', 'red'].filter(Boolean));
// The scene never shrinks below 60% of a 324 px wide card (360 px phone): 1 unit ≈ 0.648 px.
// A 32 px circle is ~25 units from its centre to its edge; centres ≥52 px apart need ≥81 units.
const EDGE = 25, MIN_GAP = 81;

function problems(t, where) {
  const out = [];
  const dr = t.drawn;
  if (!dr) return out;
  if (t.type !== 'choice') return [`${where}: drawn yalnız seçim tapşırığında olur`];
  if (t.gap || t.spots || t.map) out.push(`${where}: drawn ilə gap/spots/map birlikdə olmaz`);
  const opts = dr.spots.map(s => s.option);
  if (opts.length !== 3) out.push(`${where}: 3 variant olmalıdır (BIRTALK §2), var: ${opts.length}`);
  if (new Set(opts).size !== opts.length) out.push(`${where}: eyni variant iki dəfə`);
  if (JSON.stringify([...opts].sort()) !== JSON.stringify([...t.options].sort())) out.push(`${where}: options ilə drawn.spots eyni deyil`);
  if (!opts.includes(t.answer)) out.push(`${where}: answer səhnədə yoxdur`);
  if (opts.some(o => o.toLowerCase().replace(/[’‘]/g, "'").split(/[^a-z'əğıöüşç]+/).some(w => EN.has(w)))) out.push(`${where}: variant adları Azərbaycanca olmalıdır (ekran oxuyucu üçün; ingiliscə cavabı açar)`);
  dr.spots.forEach((s, i) => {
    const [x, y] = s.pin;
    if (x < EDGE || x > W - EDGE || y < EDGE || y > H - EDGE) out.push(`${where}: ${i + 1} nömrə kənara çox yaxındır (${x}, ${y}) — kəsilər`);
    const [cx, cy, rx, ry] = s.ring;
    if (cx - rx - 2 < 0 || cx + rx + 2 > W || cy - ry - 2 < 0 || cy + ry + 2 > H) out.push(`${where}: ${i + 1} halqa səhnədən çıxır`);
    const boxes = dr.scene === 'room' ? ROOM : dr.scene === 'table' ? TABLE : [...SHELF, ...dr.spots.flatMap(o => o.item ? [itemBox(o.item)] : [])];
    if (boxes.some(b => touches(s.pin, EDGE, b))) out.push(`${where}: ${i + 1} nömrə çəkilmiş əşyanın üstünə düşür — yanına qoy`);
    if (s.item) { const [a, b, c, e] = itemBox(s.item); if (a < 0 || b < 0 || c > W || e > H) out.push(`${where}: ${i + 1} əşya səhnədən çıxır`); }
    if (dr.scene === 'shelf' && !s.item) out.push(`${where}: rəfdə ${i + 1} nömrənin əşyası yoxdur`);
    if (dr.scene === 'room' && s.item) out.push(`${where}: otaqda əşya çəkilmir (yer seçilir)`);
    if (dr.scene === 'table' && s.item) out.push(`${where}: süfrədə əşyalar kodla hazır çəkilib (item olmur)`);
    for (let j = i + 1; j < dr.spots.length; j++) {
      const d = Math.hypot(x - dr.spots[j].pin[0], y - dr.spots[j].pin[1]);
      if (d < MIN_GAP) out.push(`${where}: ${i + 1} və ${j + 1} nömrə çox yaxındır (${Math.round(d)} < ${MIN_GAP})`);
    }
  });
  if (dr.scene === 'shelf' && dr.spots.every(s => s.item)) {
    // The answer must not be the item that shares a feature with both others (guessable without reading/listening).
    const it = dr.spots.map(s => s.item);
    const shares = (a, b) => a.kind === b.kind || a.color === b.color;
    const middle = it.findIndex((a, i) => it.every((b, j) => i === j || shares(a, b)));
    const ans = opts.indexOf(t.answer);
    if (middle === ans)
      out.push(`${where}: düz cavab hər iki yanlışla ortaq əlaməti olan əşyadır — məntiqlə tapılır`);
  }
  return out;
}

// The two approved mockup scenes (docs/BOLME_5_XERITESI.md §4) — must pass.
const room = { type: 'choice', options: ['masanın üstü', 'stulun altı', 'masanın altı'], answer: 'stulun altı', drawn: { scene: 'room', spots: [
  { option: 'masanın üstü', pin: [84, 58], ring: [84, 76, 44, 14] },
  { option: 'stulun altı', pin: [220, 150], ring: [220, 142, 30, 22] },
  { option: 'masanın altı', pin: [84, 140], ring: [84, 134, 40, 24] }] } };
const shelf = { type: 'choice', options: ['qırmızı fincan', 'ağ fincan', 'ağ çanta'], answer: 'ağ çanta', drawn: { scene: 'shelf', spots: [
  { option: 'qırmızı fincan', pin: [44, 58], ring: [100, 62, 34, 30], item: { kind: 'cup', color: 'red', at: [76, 40] } },
  { option: 'ağ fincan', pin: [174, 58], ring: [230, 62, 34, 30], item: { kind: 'cup', color: 'white', at: [206, 40] } },
  { option: 'ağ çanta', pin: [114, 152], ring: [177, 153, 44, 32], item: { kind: 'bag', color: 'white', at: [146, 121] } }] } };
// Bölmə 6 breakfast table (approved mockup 12 Dec 2026; the second row's pins 6 units higher so the egg plate stays free).
const table = { type: 'choice', options: ['çay', 'süd', 'şirə'], answer: 'şirə', drawn: { scene: 'table', spots: [
  { option: 'çay', pin: [34, 48], ring: [37, 96, 25, 22] },
  { option: 'süd', pin: [126, 48], ring: [126, 95, 20, 23] },
  { option: 'şirə', pin: [218, 48], ring: [218, 95, 20, 23] }] } };
const table2 = { type: 'choice', options: ['çörək', 'pendir', 'yumurta'], answer: 'pendir', drawn: { scene: 'table', spots: [
  { option: 'çörək', pin: [80, 62], ring: [80, 103, 25, 15] },
  { option: 'pendir', pin: [172, 62], ring: [172, 103, 25, 14] },
  { option: 'yumurta', pin: [264, 62], ring: [264, 101, 26, 16] }] } };
const all = [...problems(room, 'maket: otaq'), ...problems(shelf, 'maket: rəf'), ...problems(table, 'maket: süfrə 1'), ...problems(table2, 'maket: süfrə 2')];
// …and broken versions must fail (the rules really work).
const must = (name, t, part) => { if (!problems(t, name).some(p => p.includes(part))) all.push(`özünü yoxlama: “${name}” tutulmadı (${part})`); };
must('4 variant', { ...room, options: [...room.options, 'x'], drawn: { ...room.drawn, spots: [...room.drawn.spots, { option: 'x', pin: [200, 40], ring: [200, 40, 10, 10] }] } }, '3 variant');
must('yaxın nömrələr', { ...room, drawn: { ...room.drawn, spots: [room.drawn.spots[0], { ...room.drawn.spots[1], pin: [84, 110] }, room.drawn.spots[2]] } }, 'çox yaxındır');
must('əşyanın üstündə', { ...room, drawn: { ...room.drawn, spots: [{ ...room.drawn.spots[0], pin: [84, 92] }, ...room.drawn.spots.slice(1)] } }, 'üstünə düşür');
must('kənar', { ...room, drawn: { ...room.drawn, spots: [{ ...room.drawn.spots[0], pin: [84, 10] }, ...room.drawn.spots.slice(1)] } }, 'kənara');
must('ingiliscə variant', { ...room, options: ['under the chair', 'stulun altı', 'masanın altı'], drawn: { ...room.drawn, spots: [{ ...room.drawn.spots[0], option: 'under the chair' }, ...room.drawn.spots.slice(1)] } }, 'Azərbaycanca');
must('təxmin olunan', { ...shelf, options: ['ağ fincan', 'qara çanta', 'ağ çanta'], drawn: { scene: 'shelf', spots: [
  { ...shelf.drawn.spots[0], option: 'ağ fincan', item: { kind: 'cup', color: 'white', at: [76, 40] } },
  { ...shelf.drawn.spots[1], option: 'qara çanta', item: { kind: 'bag', color: 'black', at: [206, 40] } },
  { ...shelf.drawn.spots[2], option: 'ağ çanta' }] } }, 'məntiqlə');
must('boşqabın üstündə', { ...table2, drawn: { ...table2.drawn, spots: [...table2.drawn.spots.slice(0, 2), { ...table2.drawn.spots[2], pin: [264, 70] }] } }, 'üstünə düşür');
must('süfrədə item', { ...table, drawn: { ...table.drawn, spots: [{ ...table.drawn.spots[0], item: { kind: 'cup', color: 'white', at: [100, 120] } }, ...table.drawn.spots.slice(1)] } }, 'item olmur');

// Real lessons.
let count = 0;
for (const raw of designLessons) {
  const lesson = L.resolveLesson(raw);
  for (const c of [...lesson.cards, ...(raw.pool ?? [])]) {
    if (!L.isTask(c)) continue;
    if (c.drawn) count++;
    all.push(...problems(c, `${lesson.id} ${c.id}`));
    if (c.review) { const r = L.reviewTask(lesson, c.id); if (r?.drawn) all.push(...problems(r, `${lesson.id} ${c.id} (təkrar)`)); }
  }
}
if (all.length) { console.error(`check-drawn: ${all.length} problem:\n` + all.join('\n')); process.exit(1); }
console.log(`check-drawn: kodla çəkilmiş səhnələr qaydalara uyğundur (${count} tapşırıq + 4 təsdiqlənmiş maket + 8 özünü yoxlama).`);
