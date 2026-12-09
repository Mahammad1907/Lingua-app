const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => {
  let source = fs.readFileSync(filename, 'utf8');
  // Simulate choosing another name in the single config file (a foreign-style name written with a hyphen).
  if (filename.replace(/\\/g, '/').endsWith('/config/characters.ts')) source = source.replace(/mascot: \{ az: '[^']*', en: '[^']*', hyphen: (?:true|false)/, "mascot: { az: 'Lopuki', en: '', hyphen: true");
  module._compile(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText, filename);
};
const { mascotText, resolveMascot } = require('../src/utils/mascot.ts');
assert.equal(mascotText('BirFox-un adını soruş. BirFox-a salam ver.'), 'Lopuki-nin adını soruş. Lopuki-yə salam ver.');
assert.deepEqual(resolveMascot({ 'I’m BirFox.': 'Mən BirFox-am.' }), { 'I’m Lopuki.': 'Mən Lopuki-yəm.' });
// The real name (4 Dec 2026, user): “Bili”, suffixes attached.
assert.equal(mascotText('BirFox-un adını soruş. BirFox-a salam ver.', 'Bili', false), 'Bilinin adını soruş. Biliyə salam ver.');
assert.equal(mascotText('Mən BirFox-am. BirFox-dan soruş. Bu BirFox-dur.', 'Bili', false), 'Mən Biliyəm. Bilidən soruş. Bu Bilidir.');
const { b1Packet } = require('../src/data/b1Course.ts');
const { b1Exams } = require('../src/data/b1Exam.ts');
const { firstConversationSessions, firstConversationLessons } = require('../src/data/firstConversation.ts');
for (const content of [b1Packet, b1Exams, firstConversationSessions, firstConversationLessons]) {
  const json = JSON.stringify(content);
  assert.ok(json.includes('Lopuki'));
  assert.ok(!json.includes('BirFox'));
}
const { checkSpokenAnswer } = require('../src/utils/spokenAnswer.ts');
assert.equal(checkSpokenAnswer('Hello Lopuki', 'greeting').correct, true);
assert.equal(checkSpokenAnswer('Bye Lopuki', 'farewell').correct, true);
assert.equal(checkSpokenAnswer('Hello Lopuki I am Ali', 'introduce', 'Ali').correct, true);
// Real config: the phone writes “Bili” as “Billy” / “Billie”.
delete require.cache[require.resolve('../src/utils/spokenAnswer.ts')];
delete require.cache[require.resolve('../src/utils/mascot.ts')];
delete require.cache[require.resolve('../src/config/characters.ts')];
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText, filename);
const real = require('../src/utils/spokenAnswer.ts');
for (const heard of ['Hello Bili', 'Hello Billy', 'Hi, Billie!']) assert.equal(real.checkSpokenAnswer(heard, 'greeting').correct, true, heard);
assert.equal(real.checkSpokenAnswer('Goodbye Billy', 'farewell').correct, true);
assert.equal(real.checkSpokenAnswer('Hello Billy I am Ali', 'introduce', 'Ali').correct, true);
assert.equal(real.checkSpokenAnswer('Hello Bob', 'greeting').correct, false);
console.log('PASS: mascot name in lessons, exams, audio translations and voice grading.');
