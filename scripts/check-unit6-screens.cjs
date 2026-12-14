// Bölmə 6 new screens (12 Dec 2026, approved mockups): “Vərəqdə işarələ” (choice + sheet), “Menyudan seç” (choice + menu),
// “Qutuya qoy” (drag + boxes) and emoji keys on a tile chat (write + emoji). Every such task in the course — lesson cards and
// pools, main and review versions — must be well-formed and graded right, and every wrong row must be explained.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');
// Fruit drawn in code for “Qutuya qoy” (FruitIcon in src/components/design/NewTaskScreens.tsx).
const screens = fs.readFileSync(require('node:path').join(__dirname, '../src/components/design/NewTaskScreens.tsx'), 'utf8');
const drawnFruit = new Set([...screens.matchAll(/item === '([^']+)' \?/g)].map(m => m[1]));
const count = { sheet: 0, menu: 0, boxes: 0, emoji: 0 };

for (const raw of designLessons) {
  const lesson = L.resolveLesson(raw);
  for (const card of [...lesson.cards, ...(lesson.pool ?? [])].filter(L.isTask)) {
    const views = [['main', card], ...(card.review ? [['review', L.reviewTask(lesson, card.id)]] : [])];
    for (const [label, t] of views) {
      const where = `${lesson.id} ${card.id} ${label}`;
      assert.ok(!JSON.stringify(t).match(/\{[FGB][:}]/), `${where}: unresolved name token`);
      if (t.type === 'choice' && t.sheet) {
        count.sheet++;
        assert.ok(t.audio, `${where}: a sheet is filled from a recording`);
        assert.ok(t.sheet.answers.length >= 1 && t.sheet.answers.every(a => t.options.includes(a)), `${where}: sheet answers are options`);
        assert.ok(t.sheet.answers.length < t.options.length, `${where}: some options stay unticked`);
        assert.equal(t.answer, t.options.filter(o => t.sheet.answers.includes(o)).join(', '), `${where}: answer = the ticked options in option order`);
        assert.equal(L.gradeSheet(t, []).status, 'empty', `${where}: nothing ticked is empty`);
        assert.equal(L.gradeSheet(t, t.sheet.answers).status, 'correct', `${where}: the right ticks are correct`);
        assert.equal(L.sheetPicks([...t.sheet.answers].join(L.SHEET_SEP)).join(), t.sheet.answers.join(), `${where}: picks round-trip`);
        for (const o of t.options) {
          const ticked = t.sheet.answers.includes(o) ? t.sheet.answers.filter(x => x !== o) : [...t.sheet.answers, o];
          if (!ticked.length) continue;
          const g = L.gradeSheet(t, ticked);
          assert.equal(g.status, 'wrong', `${where}: ${o} changed is wrong`);
          assert.equal(g.rows[o], 'wrong', `${where}: ${o} row marked`);
          assert.ok(g.notes[o] && g.explain?.reason && g.kind, `${where}: ${o} explained, with its kind`);
          assert.equal(g.explain.yourAnswer, t.options.filter(x => ticked.includes(x)).join(', '), `${where}: your answer lists the ticks`);
        }
      }
      if (t.type === 'choice' && t.menu) {
        count.menu++;
        assert.ok(!t.audio && !t.drawn && !t.gap && !t.sheet, `${where}: a menu is read, not heard or drawn`);
        assert.equal(t.options.length, 4, `${where}: four dishes on the menu`);
        assert.ok(t.options.every(o => /^[A-Z][a-z]+$/.test(o)), `${where}: the menu is written in English`);
        assert.equal(L.gradeChoice(t, t.answer).status, 'correct', where);
        for (const o of t.options.filter(o => o !== t.answer)) {
          const g = L.gradeChoice(t, o);
          assert.ok(g.status === 'wrong' && g.explain?.reason && g.kind, `${where}: ${o} explained, with its kind`);
        }
      }
      if (t.type === 'drag' && t.boxes) {
        count.boxes++;
        assert.ok(t.audio, `${where}: sorted from a recording`);
        assert.deepEqual([...t.chips].sort(), Object.keys(t.boxes).sort(), `${where}: the chips are the boxes`);
        for (const p of t.people) {
          assert.ok(t.chips.includes(t.answers[p.id]), `${where}: ${p.id} has a box`);
          assert.ok(drawnFruit.has(p.id), `${where}: ${p.id} is drawn (FruitIcon)`);
          assert.ok(p.label && /^[a-zəğıöüşç]+$/.test(p.label), `${where}: ${p.id} has a lower-case Azerbaijani label`);
        }
        assert.ok(new Set(Object.values(t.answers)).size === t.chips.length, `${where}: every box gets something`);
        assert.equal(L.gradeDrag(t, t.answers).status, 'correct', where);
        for (const p of t.people) {
          const other = t.chips.find(c => c !== t.answers[p.id]);
          const g = L.gradeDrag(t, { ...t.answers, [p.id]: other });
          assert.ok(g.status === 'wrong' && g.rows[p.id] === 'wrong' && g.notes[p.id] && g.kind, `${where}: ${p.id} in the wrong box explained`);
        }
      }
      if (t.type === 'write' && t.emoji) {
        count.emoji++;
        assert.ok(t.chat && t.tiles, `${where}: emoji keys sit on a tile chat`);
        assert.ok(t.emoji.length >= 1 && t.emoji.length <= 3 && t.emoji.every(e => e && !/[A-Za-z0-9]/.test(e)), `${where}: emoji keys are emoji`);
        // Every model answer is built from the tiles (each once); the emoji is never needed.
        const tiles = t.tiles.filter(x => !/^[.,!?]+$/.test(x));
        for (const answer of t.rule.answers) {
          const words = answer.replace(/[.!?]$/, '').split(/\s+/);
          const pool = [...tiles];
          for (const w of words) { const i = pool.indexOf(w); assert.ok(i >= 0, `${where}: tile “${w}” for “${answer}”`); pool.splice(i, 1); }
          const end = t.rule.answers[0].match(/[.!?]$/)?.[0] ?? '';
          assert.equal(L.gradeText(t, L.joinTiles(words) + end, false).status, 'correct', `${where}: tiles build “${answer}”`);
        }
        const extra = tiles.find(x => !t.rule.answers[0].split(/[\s.!?]+/).includes(x));
        assert.ok(extra, `${where}: a tile that is not in the answer`);
        const g = L.gradeText(t, `${t.rule.answers[0].replace(/[.!?]$/, '')} ${extra}`, false);
        assert.notEqual(g.status, 'correct', `${where}: an extra tile is not accepted`);
      }
    }
  }
}
// Bölmə 6 has each screen (user, 12 Dec 2026): sheet and menu in Dərs 5, boxes in Dərs 3, emoji in Dərs 7 — main + review.
for (const k of Object.keys(count)) assert.ok(count[k] >= 2, `${k}: at least one task with its review (${count[k]})`);
const pool = id => designLessons.find(l => l.id === id)?.pool ?? [];
assert.ok(pool('a1_en_b6_d3').some(t => t.type === 'drag' && t.boxes), 'Dərs 3: Qutuya qoy');
assert.ok(pool('a1_en_b6_d5').some(t => t.type === 'choice' && t.sheet) && pool('a1_en_b6_d5').some(t => t.type === 'choice' && t.menu), 'Dərs 5: Vərəq və Menyu');
assert.ok(pool('a1_en_b6_d7').some(t => t.type === 'write' && t.emoji), 'Dərs 7: emoji');
for (const id of ['a1_en_b6_d2', 'a1_en_b6_d4']) assert.ok(pool(id).some(t => t.type === 'choice' && t.drawn?.scene === 'table'), `${id}: süfrə`);
for (const l of designLessons) for (const t of [...l.cards, ...(l.pool ?? [])]) if (t.drawn?.scene === 'table') assert.ok(['a1_en_b6_d2', 'a1_en_b6_d4'].includes(l.id), `${l.id}: süfrə only in Dərs 2 and Dərs 4`);
console.log(`check-unit6-screens: Vərəq ${count.sheet}, Menyu ${count.menu}, Qutuya qoy ${count.boxes}, emoji ${count.emoji} (əsas + təkrar) — düzgün qiymətləndirilir, hər səhv sətir izah olunur; süfrə yalnız Dərs 2 və 4-də.`);
