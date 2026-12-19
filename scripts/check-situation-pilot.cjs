// Situasiya cavabı — pilot (17 Dec 2026, ChatGPT + user; mockup docs/previews/ekranlar/claude-situasiya-maket-v3).
// Only u6d4_c08 (main + review). The learner takes the offer or not (their choice) and gives a reason.
// Checks: both choices are right; one part alone is “Bir hissə qaldı!” (missing — not a language error, not partial,
// not unverified) and the next answer is graded with the held part; contradictions are `reply`; language mistakes keep
// their kinds; Kömək is hint → two examples (no first word: it would be the choice); the partner reacts to the choice
// only after a right/partial answer, with recorded lines; a typed answer counts as writing, never speaking, and typing
// is not Kömək; the pilot is in no other task but the V2 S1 screens (S1.cavab).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
const L = require('../src/utils/designLesson.ts');
const { voicedLines } = require('../src/utils/voiceRole.ts');
const { designLessons } = require('../src/data/designLessons.ts');

let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };
const { SCREENS_ON, SCREENS_WAITING } = require('../src/config/screensPilot.ts');
const lesson = L.resolveLesson(designLessons.find(l => l.id === 'a1_en_b6_d4'));
// The V2 switch (19 Dec 2026, screens-switch-test OFF): ON = Bölmə 6 on and u6d4_c08 not waiting — the app shows the
// S1.cavab override (the pictured café worker, his own voice); OFF = the old Situasiya card (no picture, no `voice`).
// Every check below runs in both states; only the partner's voice (section 7) is pinned per state. The state is read
// from the switch AND confirmed on the card itself, so the check cannot take the wrong branch silently.
const v2 = Boolean(SCREENS_ON[lesson.unit ?? 1]) && !SCREENS_WAITING.has('u6d4_c08');
const main = lesson.cards.find(c => c.id === 'u6d4_c08');
const review = L.reviewTask(lesson, 'u6d4_c08');
const T = { main, review };
for (const [k, t] of Object.entries(T)) assert.equal(t.screen, v2 ? 'S1.cavab' : undefined, `${k}: the switch says ${v2 ? 'V2 S1.cavab' : 'the old card'}`);

// 0. Only the pilot task uses the screen.
for (const raw of designLessons) {
  const l = L.resolveLesson(raw);
  for (const c of [...l.cards, ...(l.pool ?? [])]) {
    const has = Boolean(c.situation || c.review?.situation);
    // V2 S1 “Danış” (owner, 17 Dec 2026) is built on this mechanic: its overrides carry a situation too (check-screens).
    assert.ok(!has || c.id === 'u6d4_c08' || /^S1\./.test(c.screen ?? ''), `${c.id}: Situasiya cavabı is a pilot of u6d4_c08 (and V2 S1) only`);
  }
}
ok(main.type === 'voice' && review.type === 'voice' && main.situation && review.situation, 'u6d4_c08 main + review are Situasiya tasks');

const g = (t, a, voice) => L.gradeText(t, a, voice);
const expect = (key, a, want, only) => {
  for (const voice of only === 'typed' ? [false] : only === 'spoken' ? [true] : [true, false]) {
    const r = g(T[key], a, voice);
    const where = `${key} ${voice ? 'nitq' : 'yazı'}: “${a}”`;
    if (want === 'correct' || want === 'unknown' || want === 'partial') ok(r.status === want, `${where} → ${want} (got ${r.status} ${r.kind ?? ''})`);
    else ok(r.status === 'wrong' && r.kind === want, `${where} → ${want} (got ${r.status} ${r.kind ?? ''})`);
  }
};

// 1. Both choices with a reason are right; other right phrasings too.
for (const a of ["Yes, please. I'm hungry.", "No, thanks. I don't like cheese.", 'Yes, please. I like cheese.', "Sure. I'm hungry.",
  "Thank you. I'm hungry.", "Cheese, please. I'm hungry.", "No, thank you. I don't like cheese.", "Sorry, I don't like cheese.",
  "No, thanks. I'm not hungry.", "No, thanks. I'm full.", "Yes, please. I'm hungry, Ilora.",
  // Refusing what you like politely: accepted, as “No, thanks. I like milk.” in Dərs 2 (16 Dec decision).
  'No, thanks. I like cheese.']) expect('main', a, 'correct');
for (const a of ["Yes, please. I'm thirsty.", "No, thanks. I don't like milk.", 'Yes, please. I like milk.', "No, thanks. I'm not thirsty."]) expect('review', a, 'correct');
// 2. One part alone: incomplete (missing).
for (const a of ['Yes, please.', 'No, thanks.', "I'm hungry.", "I don't like cheese.", 'Cheese, please.', 'Sure.']) expect('main', a, 'missing');
for (const a of ['Yes, please.', 'No, thanks.', "I'm thirsty."]) expect('review', a, 'missing');
for (const a of ['Yes, please.', "I'm hungry.", 'No, thanks.']) ok(L.isMissingPart(main, g(main, a, true)), `“${a}” is “Bir hissə qaldı!”`);
// 3. Not fitting the situation (reply), never a language error.
expect('main', "Yes, please. I don't like cheese.", 'reply'); expect('main', "No, thanks. I'm hungry.", 'reply'); expect('main', "No, I don't.", 'reply');
expect('main', "Yes, please. I'm full.", 'reply'); expect('main', "Yes, please. I'm not hungry.", 'reply'); expect('main', 'Thank you.', 'missing');
expect('review', "Yes, please. I don't like milk.", 'reply'); expect('review', "No, thanks. I'm thirsty.", 'reply');
// 4. Language mistakes keep their kinds (and are not “Bir hissə qaldı!”).
expect('main', 'Yes, please. I hungry.', 'be'); expect('main', 'Yes, please. I have hungry.', 'literal'); expect('main', "No, thanks. I not like cheese.", 'do');
expect('review', 'Yes, please. I thirsty.', 'be');
ok(!L.isMissingPart(main, g(main, 'Yes, please. I hungry.', true)), 'a be mistake is not an incomplete answer');
// Partial stays as narrow as before (written apostrophe only).
{ const r = L.gradeText(main, 'Yes, please. Im hungry.', false, { partial: true }); ok(r.status === 'partial' && r.kind === 'apostrophe', 'written “Im” → partial apostrophe'); }

// 5. “Bir hissə qaldı!”: ✓ the part said, ○ the part to add (texts as approved).
assert.deepEqual(L.situationParts(main, 'Yes, please.'), [{ done: true, text: 'Təklifə cavab verdin.' }, { done: false, text: 'İndi səbəbini də de.' }]); n++;
assert.deepEqual(L.situationParts(main, "I'm hungry.").map(p => p.done), [false, true]); n++;
// The missing part alone is graded together with the held part, in either order.
const join = (t, before, now) => L.joinSituation(t, before, now, true);
ok(join(main, ['Yes, please.'], "I'm hungry.")?.graded.status === 'correct', 'Yes, please. + I’m hungry. → right');
ok(join(main, ["I'm hungry."], 'Yes, please.')?.graded.status === 'correct', 'I’m hungry. + Yes, please. → right');
ok(join(main, ['No, thanks.'], "I don't like cheese.")?.graded.status === 'correct', 'No, thanks. + I don’t like cheese. → right');
ok(join(review, ['No, thanks.'], "I don't like milk.")?.graded.status === 'correct', 'review: No, thanks. + I don’t like milk. → right');
ok(join(main, ['Yes, please.'], "I don't like cheese.")?.graded.kind === 'reply', 'Yes, please. + I don’t like cheese. → reply');
ok(join(main, ['Yes, please.'], 'I hungry.')?.graded.kind === 'be', 'Yes, please. + I hungry. → be');
ok(join(main, ['Yes, please.'], 'Yes, please.') === undefined, 'the same part twice stays incomplete');
ok(join(main, [], "I'm hungry.") === undefined, 'nothing held → no joining');

// 6. Kömək: hint (meaning) → two examples, one per choice; no first word (it would be the choice).
for (const [k, t] of Object.entries(T)) {
  assert.deepEqual(L.helpSteps(t, { listening: false, sampleOnScreen: false }), ['hint', 'sample'], `${k}: Kömək steps`); n++;
  ok(t.situation.samples.length === 2 && /^Yes\b/.test(t.situation.samples[0]) && /^No\b/.test(t.situation.samples[1]), `${k}: one example per choice`);
  for (const x of t.situation.samples) ok(g(t, x, true).status === 'correct' && g(t, x, false).status === 'correct', `${k}: example “${x}” is right`);
  ok(t.hintAssists === true, `${k}: the meaning hint makes the answer “Köməklə”`);
  ok(L.sampleNote(t) === 'Bunlar nümunədir. Birini de və ya öz cavabını ver.', `${k}: sample note`);
  // The situation gives only the situation and the goal: it does not name the food or drink, nor make the choice.
  ok(!/pendir|süd|acsan|susamısan|istəyirsən|sevirsən|sevmirsən/i.test(t.prompt), `${k}: the task text does not give the content`);
  ok(/Təklifə cavab ver və səbəbini de\.$/.test(t.prompt), `${k}: goal line`);
}

// 7. Partner reactions: by the choice, recorded in the partner's voice; none for a wrong answer (the screen calls
//    situationReply only for a right or partial answer).
const R = (t, a) => L.situationReply(t, a);
ok(R(main, "Yes, please. I'm hungry.") === 'Here you go!' && R(main, "No, thanks. I don't like cheese.") === 'Oh, OK!' && R(main, "Sorry, I don't like cheese.") === 'Oh, OK!', 'main reactions');
ok(R(review, "Yes, please. I'm thirsty.") === 'Here you go!' && R(review, "No, thanks. I don't like milk.") === 'Oh, OK!', 'review reactions');
ok(L.situationModel(main, "No, thanks. I'm full.") === "No, thanks. I don't like cheese." && L.situationModel(main, "Sure. I like cheese.") === "Yes, please. I'm hungry.", 'the example to hear follows the choice');
const manifest = JSON.parse(fs.readFileSync('audio/audio_manifest.json', 'utf8')).entries;
const voiced = (role, text) => manifest.some(e => e.role === role && e.text === text);
for (const [k, t] of Object.entries(T)) {
  const lines = voicedLines(t);
  for (const text of [t.audio, t.reply, ...t.situation.replies.map(r => r.text)]) {
    const role = lines.find(l => l.text === text)?.role;
    // The partner's own voice. ON (V2): at the café the café worker (“Kafe işçisi”, strangerM from his picture — one face,
    // one person, owner 18 Dec 2026), at the office the colleague (strangerF) — exactly as before.
    // OFF (the old card, nothing pictured, no `voice`): the old card's voice, measured 19 Dec 2026 — strangerF for both
    // (voiceRole's guess; it is what the app plays with the switch off). Still pinned per line and still in the manifest.
    const want = (v2 ? { main: 'strangerM', review: 'strangerF' } : { main: 'strangerF', review: 'strangerF' })[k];
    ok(k !== 'main' || t.situation.who === 'Kafe işçisi', 'main: the café partner is the café worker (Kafe işçisi)');
    ok(role === want && voiced(role, text), `${k}: “${text}” is said by the partner (${want}) and is in the manifest`);
  }
  for (const x of t.situation.samples) ok(voiced('narrator', x), `${k}: example “${x}” is in the manifest`);
}
const dl = fs.readFileSync('src/components/design/DesignLesson.tsx', 'utf8');
ok(/const react = ok \? situationReply\(task, text0\) : undefined;/.test(dl), 'the partner reacts only to a right or partial answer');
ok(/if \(!voiceRetry && isMissingPart\(task, graded, text0\)\) \{[^}]*setHeld\(parts\)/.test(dl), 'an incomplete answer is held, not stored');
ok(/onContinue=\{situRetry \? retrySituation : next\}/.test(dl) && /situRetry = task\.type === 'voice' && Boolean\(task\.situation\) && !reviewing && !voiceRetried/.test(dl), 'a wrong answer: trying again is the main action (once), Davam et second');
ok(/title="Bir hissə qaldı!"[\s\S]{0,600}continueLabel=\{typing \? 'Qalanını yaz' : 'Qalanını de'\}[\s\S]{0,120}label="Davam et" onPress=\{leaveMissingPart\}/.test(dl), '“Bir hissə qaldı!”: Qalanını de first (QERARLAR 7), Davam et second');

// 8. Writing instead of speaking: stored as written input and as the writing skill; switching to it is not Kömək;
//    an unrecognised answer is never stored as a mistake.
ok(/store\(task\.id, ok, spoken, graded\.kind, graded\.status === 'partial'\);\s*if \(!spoken && !reviewing\) update\(task\.id, \{ written: true \}\);/.test(dl), 'a typed answer is stored as writing');
ok(/skill: recs\.some\(r => r!\.written\) \? 'writing' : skillOf\(t\)/.test(dl), 'a typed answer counts for writing, not speaking');
const toWrite = dl.match(/label="Yazaraq cavab ver" onPress=\{\(\) => \{([^}]*)\}/);
ok(toWrite && !/useHelp|setSampleShown|setHintUsed/.test(toWrite[1]), 'switching to writing is not Kömək');
const situBody = dl.slice(dl.indexOf('const answerSituation'), dl.indexOf('const leaveMissingPart'));
ok(/graded\.status === 'unknown' \|\| graded\.status === 'empty'\) \{[^}]*\}[^}]*setResult\(\{ kind: 'unverified'/.test(situBody) && situBody.indexOf("kind: 'unverified'") < situBody.indexOf('store('), 'unrecognised → Yoxlanmadı, never stored');

ok(/task\.situation && \(voiceRetry \|\| held\.length\) \? <Capsule tone="ghost"(?: small=\{chromeSnug\})? label="Davam et" onPress=\{voiceRetry \? next : leaveMissingPart\} \/>/.test(dl), 'retry / held part: the way out is Davam et, never “İndi danışa bilmirəm” (skipped)');
ok(/task\.situation && \(voiceRetry \|\| held\.length\)\) \{ setNotice\(/.test(dl), 'not checkable on the device during a retry / held part: a notice, nothing settled');
ok(/clearTimeout\(reactTimer\.current\)/.test(dl), 'the reaction never plays on the next card');
console.log(`PASS: Situasiya cavabı pilotu (u6d4_c08 əsas + təkrar) — ${n} yoxlama`);
