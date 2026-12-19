#!/usr/bin/env node
// The selective fit check's chooser (scripts/lib/fit-changed.cjs; owner, 19 Dec 2026): it may run only the changed
// tasks' lessons when — and only when — every changed line is pinned to a task id; anything else must run the full check.
// Run: node scripts/check-fit-changed.cjs
const assert = require('assert');
const { classify } = require('./lib/fit-changed.cjs');

const lesson = [
  "export const lesson8: DesignLesson = {",
  "  id: 'a1_en_b1_v2_d8', order: 8, title: 'Bölmə söhbəti',",
  "  cards: [",
  "    {",
  "      type: 'choice', id: 'd8_c04', number: 4, prompt: 'A',",
  "      review: {",
  "        prompt: 'B',",
  "      },",
  "    },",
  "  ],",
  "  vocabulary: [",
  "    { en: 'hello', teachCard: 'd8_c04' },",
  "  ],",
  "};",
].join('\n');
const over = [
  "const helper = (x: string) => x;",
  "export const unit1Screens = {",
  "  d8_c13: {",
  "    prompt: 'A',",
  "  },",
  "  'd4_c12@review': 'cafe',",
  "};",
].join('\n');
const M = (path, oldText, newText, lines) => ({ path, status: 'M', oldText, newText, oldLines: lines, newLines: lines });

// Pinned to a task: a card line, its review, an override key's block, a waiting id, a generated line with ids.
assert.deepStrictEqual(classify([M('src/data/unit1/lesson8.ts', lesson, lesson, [5, 7])]), { tasks: ['d8_c04'] });
assert.deepStrictEqual(classify([M('src/data/screens/unit1.ts', over, over, [4, 6])]), { tasks: ['d4_c12', 'd8_c13'] });
assert.deepStrictEqual(classify([M('src/config/screensPilot.ts', "const F2_B = ['d8_c13'];", "const F2_B = ['d8_c13', 'u6d8_c10'];", [1])]), { tasks: ['d8_c13', 'u6d8_c10'] });
assert.deepStrictEqual(classify([M('src/data/taskWords.ts', '  "a1:d1_c05": [],', '  "a1:d1_c05": ["hi"],', [1])]), { tasks: ['d1_c05'] });
// Never the layout: documents, sound, the checks, mouth timelines.
assert.deepStrictEqual(classify([{ path: 'docs/x.md', status: 'M' }, { path: 'audio/a.mp3', status: 'A' }, { path: 'scripts/check-screens.cjs', status: 'M' }, M('src/data/lipSync.ts', 'a', 'b', [1])]), { tasks: [] });

// Full: anything not pinned to a task.
const isFull = (files, what) => assert.ok(classify(files).full, what);
isFull([M('src/data/unit1/lesson8.ts', lesson, lesson, [12])], 'a vocabulary line (fresh-word marks reach other tasks)');
isFull([M('src/data/unit1/lesson8.ts', lesson, lesson, [2])], "the lesson's own header");
isFull([M('src/data/screens/unit1.ts', over, over, [1])], 'a shared helper in an override file');
isFull([{ path: 'src/components/design/theme.ts', status: 'M' }], 'the theme');
isFull([{ path: 'src/components/design/screens/R1Post.tsx', status: 'M' }], 'a shared screen component');
isFull([{ path: 'assets/fonts/x.ttf', status: 'M' }], 'a font');
isFull([{ path: 'assets/art/places/bg_cafe_door.webp', status: 'A' }], 'a picture');
isFull([{ path: 'src/data/screens/tableArt.ts', status: 'M' }], 'a shared art list');
isFull([{ path: 'scripts/audit-fit.cjs', status: 'M' }], 'the audit script itself');
isFull([{ path: 'src/data/screens/unit1_d9.ts', status: 'A' }], 'a new screen data file');
isFull([M('src/config/screensPilot.ts', 'export const SCREENS_ON = { 1: true };', 'export const SCREENS_ON = { 1: true, 2: true };', [1])], 'a unit switch');
isFull([M('src/data/taskWords.ts', 'export const X = 1;', 'export const X = 2;', [1])], 'a generated line without ids');
// Opus review (19 Dec 2026): a generated id list that is new or deleted, and a spread at a key's depth.
isFull([{ path: 'src/data/taskWords.ts', status: 'D' }], 'a deleted generated id list');
isFull([{ path: 'src/config/screensPilot.ts', status: 'A' }], 'a new pilot file');
const spread = ["export const unit1Screens = {", "  d8_c13: {", "    prompt: 'A',", "  },", "  ...extra,", "};"].join('\n');
isFull([M('src/data/screens/unit1.ts', spread, spread, [5])], 'a spread among the keys');
// One unpinned file among pinned ones still makes it full.
isFull([M('src/data/unit1/lesson8.ts', lesson, lesson, [5]), { path: 'src/components/design/fit.ts', status: 'M' }], 'mixed change');

console.log('OK: seçmə sığma yoxlaması yalnız tapşırığa bağlanan dəyişikliyi seçir; qalan hər şey tam yoxlamaya gedir.');
