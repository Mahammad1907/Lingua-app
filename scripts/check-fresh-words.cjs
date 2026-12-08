// Self-test of the new-word highlight rules (8 Dec 2026). Bölmə 5 has no lessons yet, so check-taught never meets a
// highlighted word in real content; this runs scripts/lib/fresh-words.cjs on small made-up tasks, so a later change that
// weakens the rules turns red at once. The made-up tasks are only here, never in the app.
const { visibleTexts, freshProblems } = require('./lib/fresh-words.cjs');

const task = (extra = {}) => ({ id: 't1', type: 'choice', prompt: 'Dostun deyir: “This is my bag.”\nNə deyirsən?', options: ['Nice!', 'I\'m fine.'], answer: 'Nice!', ...extra });
const entry = (extra = {}) => ({ word: 'bag', translation: 'çanta', reading: 'beq', example: 'This is my bag.', exampleAz: 'Bu mənim çantamdır.', usageNote: '', pronunciation: '/bæɡ/', teachCard: 't1', ...extra });
const known = new Set(['this', 'is', 'my', 'nice', 'i', 'm', 'am', 'fine']);
const run = (o = {}) => freshProblems({ task: task(o.task), entries: [entry(o.entry)], known: o.known ?? known, earlier: o.earlier ?? [], unit: o.unit ?? 5, where: 'test' });

const fails = [];
const expect = (name, problems, part) => {
  const ok = part ? problems.some(p => p.includes(part)) : problems.length === 0;
  if (!ok) fails.push(`${name}: gözlənilən ${part ? `“${part}”` : 'problemsiz'}, alındı: ${JSON.stringify(problems)}`);
};

expect('düzgün vurğu', run());
expect('Bölmə 1–4', run({ unit: 4 }), 'Bölmə 5');
expect('ifadə', run({ entry: { word: 'my bag', example: 'This is my bag.' } }), 'tək söz');
expect('məna yoxdur', run({ entry: { translation: '' } }), 'mənası');
expect('oxunuş yoxdur', run({ entry: { reading: undefined } }), 'oxunuşu');
expect('yeni deyil', run({ known: new Set([...known, 'bag']) }), 'yeni deyil');
expect('mətndə yoxdur', run({ task: { prompt: 'Nə deyirsən?' } }), 'görünən');
expect('əvvəl görünüb', run({ earlier: ['Where is my bag?'] }), 'ilk görünüş');
expect('nümunə başqa söz', run({ entry: { example: 'This is my phone.' } }), 'nümunə');
expect('nümunə tərcüməsiz', run({ entry: { exampleAz: '' } }), 'exampleAz');
expect('“bags” “bag” deyil', run({ task: { prompt: 'Dostun deyir: “These are my bags.”' } }), 'görünən');
expect('variantda vurğu', run({ task: { prompt: 'Nə deyirsən?', options: ['My bag!', 'Nice!'] } }));
expect('xəritə variantı görünmür', run({ task: { prompt: 'Nə deyirsən?', options: ['My bag!'], map: 'world' } }), 'görünən');
expect('çatda vurğu', run({ task: { type: 'write', prompt: 'Cavab yaz.', chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Is this your bag?' }] }, rule: { answers: [] } } }));

expect('dinləmədə balon toxunulmur', run({ task: { audio: 'This is my bag.' } }), 'görünən');
expect('danışıqda sitat yox, səs sətri', run({ task: { type: 'voice', audio: 'Hello!', rule: { answers: [] } } }), 'görünən');
expect('öz çatı olan yazı tapşırığı', run({ task: { type: 'write', chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi!' }] }, rule: { answers: [] } } }), 'görünən');
expect('durğu işarəsi ilə', run({ task: { prompt: 'Dostun deyir: “My bag: nice!”' }, entry: { example: 'My bag: nice!' } }));
expect('Bölmə yazılmayıb', freshProblems({ task: task(), entries: [entry()], known, earlier: [], unit: undefined, where: 'test' }), 'Bölmə 5');

const v = visibleTexts({ type: 'voice', prompt: 'Danış.', audio: 'Is this your bag?', rule: { answers: [] } });
if (v[0] !== 'Is this your bag?') fails.push(`danışıq sətri görünən mətndə deyil: ${JSON.stringify(v)}`);

if (fails.length) { console.error(`check-fresh-words: ${fails.length} problem:\n` + fails.join('\n')); process.exit(1); }
console.log('check-fresh-words: highlighted new words — every rule (first appearance, meaning, reading, example, visible, Bölmə 5+) works.');
