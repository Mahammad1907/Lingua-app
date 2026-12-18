// Böyük İ / I (sahib, 18 Dec 2026): Azərbaycan cavabında İ → i, I → ı; ingiliscə I → i. İki dilin hərf qaydası qarışmır.
// Əvvəl `toLowerCase()` “İ”-ni “i̇” (i + nöqtə işarəsi) edirdi: “İran” yazan “iran” ilə tam bərabər sayılmırdı.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const { lowerFor } = require('../src/utils/letterCase.ts');
const { isAnswerCorrect, isWordMatch } = require('../src/utils/answerCheck.ts');

// Azərbaycan qaydası
assert.equal(lowerFor('İran', 'az'), 'iran');
assert.equal(lowerFor('İNGİLTƏRƏ', 'az'), 'ingiltərə');
assert.equal(lowerFor('IŞIQ', 'az'), 'ışıq');
assert.equal(lowerFor('Ilıq', 'az'), 'ılıq');
assert.ok(!lowerFor('İran', 'az').includes('\u0307'), 'az: birləşən nöqtə qalmamalıdır');
// İngilis qaydası (Azərbaycan qaydası tətbiq olunmur)
assert.equal(lowerFor('I like tea', 'en'), 'i like tea');
assert.equal(lowerFor('IRAN', 'en'), 'iran');
assert.equal(lowerFor('Is it?', 'en'), 'is it?');

// Cavab yoxlaması: böyük İ ilə yazılan Azərbaycan cavabı düzdür, yazı səhvi icazəsi xərclənmir
assert.ok(isAnswerCorrect('iran', 'İran', 'az'));
assert.ok(isAnswerCorrect('İRAN', 'iran', 'az'));
assert.ok(isAnswerCorrect('İngiltərə', 'ingiltərə', 'az'));
assert.ok(isWordMatch('işıq', 'İşıq', 'az'));
// Kiçik və böyük İ eyni hərfdir
assert.ok(isWordMatch('isti', 'İsti', 'az'));
// İngiliscə cavablar dəyişmir
assert.ok(isAnswerCorrect('I like tea.', 'i like tea', 'en'));
assert.ok(isAnswerCorrect('i LIKE tea', 'I like tea.', 'en'));
assert.ok(!isAnswerCorrect('I like coffee', 'I like tea', 'en'));
// I və ı fərqli hərfdir (Azərbaycan): “Ilan” → “ılan”, “ilan” deyil
assert.notEqual(lowerFor('Ilan', 'az'), 'ilan');
// İngilis klaviaturası: öyrənənin böyük “I”-si İ ola bilər (Iki = İki), həm də ı (Işıq = Işıq); ikisi də sınanır
assert.ok(isAnswerCorrect('Iki', 'iki', 'az'));
assert.ok(isAnswerCorrect('Iş', 'iş', 'az'));
assert.ok(isAnswerCorrect('Işıq', 'ışıq', 'az'));
assert.ok(!isAnswerCorrect('Iki', 'üç', 'az'));
console.log('check-letter-case: ok (az İ/i, I/ı; en I/i)');
