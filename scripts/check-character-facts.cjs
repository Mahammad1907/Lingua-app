// Character facts (owner, 18 Dec 2026: “bütün məntiqsizləri yoxla”; docs/ekran-v2/MENTIQ_AUDITI_18DEK.md, 2-ci yoxlama, Canon).
// İlora (girl voice), Lamir (boy voice) and Tessa (friend voice) are the same people in every unit: a line said in
// their voice must not contradict who they are. Read from every voiced line (src/utils/voiceRole.ts voicedLines) of every
// card, its review version and the lesson pool, with the V2 screens switched on.
//   friends  — İlora and Lamir are the learner's friends from Bölmə 1 on: in their voice nobody introduces themself, asks
//              the learner's name or says “Nice to meet you” in Bölmə 1–3 (that is a one-time person: from 'other' + voice).
//   origin   — İlora and Lamir are from Baku, Azerbaijani: never “I'm from <somewhere else>” or another nationality.
//   tessa    — Tessa appears only from Bölmə 4 on.
//   likes    — the likes / dislikes / family of the canon (CANON below) are never said the other way round.
// No known-list: a problem is fixed in the lesson, never allowed here.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert');
const ts = require('typescript');
const compile = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true, jsx: ts.JsxEmit.React },
}).outputText, f);
require.extensions['.ts'] = compile;
require.extensions['.tsx'] = compile;
for (const ext of ['.m4a', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ttf', '.otf']) require.extensions[ext] = (m, f) => { m.exports = f; };

const ROOT = path.join(__dirname, '..');
const { designLessons } = require(path.join(ROOT, 'src/data/designLessons.ts'));
const { withScreens } = require(path.join(ROOT, 'src/data/screens/index.ts'));
const { voicedLines } = require(path.join(ROOT, 'src/utils/voiceRole.ts'));

const unitOf = id => Number((id.match(/_b(\d+)_/) || [])[1] || 0);
const norm = t => t.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
const STRANGER_TALK = [
  [/\bwhat'?s your (?:first |last )?name\b/i, 'adını soruşur'],
  [/\bnice to meet you\b/i, '“Nice to meet you” deyir'],
  [/\bmy name is\b/i, 'özünü təqdim edir'],
  [/\bI'?m \{NE:[GB]\}/i, 'özünü təqdim edir'],
];
const NOT_BAKU = /\bI'?m from (?!Baku\b|Azerbaijan\b)[A-Z]/;
const NATIONALITY = /\bI'?m (?:Turkish|Russian|Georgian|American|German|French|English|British|Italian|Spanish|Chinese|Japanese|Iranian|Ukrainian)\b/i;
/** The canon (MENTIQ_AUDITI_18DEK.md 2C): what each friend never says in their own voice. */
const CANON = {
  girl: [/\bI don'?t like (?:tea|coffee|bananas)\b/i, /\bI like sugar\b/i],
  boy: [/\bI don'?t like (?:juice|salad)\b/i, /\bI don'?t have a (?:brother|daughter)\b/i],
  friend: [/\bI like (?:milk|bananas)\b/i, /\bI don'?t like (?:coffee|apples|oranges|pizza)\b/i, /\bI don'?t have a (?:brother|sister|son|daughter)\b/i],
};
const NAME = { girl: 'İlora', boy: 'Lamir', friend: 'Tessa' };

function problemsOf(task, unit, where) {
  const out = [];
  for (const { role, text } of voicedLines(task)) {
    if (!NAME[role]) continue;
    const t = norm(text), who = NAME[role];
    if (role === 'friend' && unit >= 1 && unit <= 3) out.push(`tessa: ${where} — Tessa Bölmə ${unit}-də danışır (yalnız Bölmə 4-dən): “${t}”`);
    if ((role === 'girl' || role === 'boy') && unit <= 3)
      for (const [re, what] of STRANGER_TALK) if (re.test(t)) out.push(`friends: ${where} — ${who} ${what} (dostdur, yad adam deyil — from 'other' + voice): “${t}”`);
    if (role === 'girl' || role === 'boy') {
      if (NOT_BAKU.test(t)) out.push(`origin: ${where} — ${who} Bakıdandır: “${t}”`);
      if (NATIONALITY.test(t)) out.push(`origin: ${where} — ${who} azərbaycanlıdır: “${t}”`);
    }
    for (const re of CANON[role]) if (re.test(t)) out.push(`likes: ${where} — ${who} kanona zidd deyir: “${t}”`);
  }
  return out;
}

function lessonProblems(raw) {
  const l = withScreens(raw, { 1: true, 6: true }, new Set());
  const unit = unitOf(l.id) || 1;
  const cards = [...(l.cards || []).map(c => [c, '']), ...(l.pool || []).map(c => [c, ' (pool)'])];
  const out = [];
  for (const [c, tag] of cards) {
    if (!c || !('type' in c)) continue;
    out.push(...problemsOf(c, unit, `${l.id} ${c.id}${tag}`));
    if (c.review) out.push(...problemsOf({ ...c, ...c.review }, unit, `${l.id} ${c.id}${tag} (təkrar)`));
  }
  return out;
}

// Self-test: made-up tasks that must fail, and ones that must pass.
const chat = (from, text) => ({ type: 'write', prompt: 'x', chat: { partner: 'x', from, lines: [{ from, text }] } });
assert.ok(problemsOf(chat('G', "Hello! What's your name?"), 2, 't').some(p => p.startsWith('friends')), 'self-test: İlora asks the name');
assert.ok(problemsOf(chat('B', "I'm from Georgia."), 3, 't').some(p => p.startsWith('origin')), 'self-test: Lamir from Georgia');
assert.ok(problemsOf(chat('B', "I'm Russian."), 3, 't').some(p => p.startsWith('origin')), 'self-test: Lamir Russian');
assert.ok(problemsOf(chat('F', 'Hi!'), 2, 't').some(p => p.startsWith('tessa')), 'self-test: Tessa in Bölmə 2');
assert.ok(problemsOf(chat('F', 'I like bananas.'), 6, 't').some(p => p.startsWith('likes')), 'self-test: Tessa likes bananas');
assert.ok(problemsOf(chat('G', "I don't like coffee."), 6, 't').some(p => p.startsWith('likes')), 'self-test: İlora dislikes coffee');
assert.ok(problemsOf(chat('B', "I don't have a brother."), 4, 't').some(p => p.startsWith('likes')), 'self-test: Lamir has no brother');
assert.deepEqual(problemsOf({ ...chat('other', "Hello! What's your name?"), chat: { partner: 'Yeni tanış', from: 'other', lines: [{ from: 'other', text: "Hello! What's your name?", voice: 'strangerF' }] } }, 2, 't'), [], 'self-test: a stranger may ask the name');
assert.deepEqual(problemsOf(chat('G', "I'm from Baku."), 3, 't'), [], 'self-test: İlora from Baku is right');
assert.deepEqual(problemsOf(chat('G', 'Nice to meet you!'), 4, 't'), [], 'self-test: İlora meets Tessa in Bölmə 4');

const all = designLessons.flatMap(lessonProblems);
if (all.length) {
  console.error(`check-character-facts: ${all.length} problem\n` + all.map(p => '  ' + p).join('\n'));
  process.exit(1);
}
console.log(`check-character-facts: ${designLessons.length} dərs, İlora / Lamir / Tessa sətirləri kanona uyğundur.`);
