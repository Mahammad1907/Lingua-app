// Writes src/data/taskWords.ts (söz yaddaşı, docs/AGILLI_OYRENIM.md §2). Run after any lesson or vocabulary change:
//   node scripts/build-task-words.cjs
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);

const L = require('../src/utils/designLesson.ts');
const { designLessons } = require('../src/data/designLessons.ts');
const { buildTaskWords, renderTaskWords } = require('./lib/task-words.cjs');

const map = buildTaskWords(designLessons, L);
const file = path.join(__dirname, '..', 'src', 'data', 'taskWords.ts');
fs.writeFileSync(file, renderTaskWords(map));
console.log(`taskWords.ts: ${Object.keys(map).length} tapşırıq/sahə, ${new Set(Object.values(map).flat()).size} söz`);
