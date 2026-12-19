// check-screens part for the Faza 2 W1 modes (package D, FAZA2_ISBOLGUSU §2): the screen rules and their broken-copy
// tests, kept out of check-screens.cjs so the shared file only gets two lines. Loaded by check-screens (its TypeScript
// hook is already in place).
const assert = require('node:assert/strict');
const { PHOTO_ART } = require('../../src/data/screens/photoArt.ts');

module.exports = function w1Faza2({ L, resolveNames }) {
  /** What every written W1 message here shares: typed in a chat, nothing heard first, every model answer right and none
   *  of them in the task text (AGENTS 21). */
  function writeCommon(mode, t0) {
    if (t0.type !== 'write') return [[`${mode} = write`], undefined];
    const t = resolveNames(t0);
    const out = [];
    if (t.audio || t.heard) out.push(`${mode}-də səs olmaz — cavabdan əvvəl heç nə eşidilmir`);
    if (!t.chat?.partner || !t.chat.from) out.push(`${mode}-də söhbət (chat: partner, from) yoxdur`);
    if (!t.chat?.reply) out.push(`${mode}: tərəfin cavabı (chat.reply) yoxdur`);
    if (t.tiles || t.keypad || t.letters || t.draft) out.push(`${mode}-də kafel / klaviş / hərf / qaralama olmaz — cavab yazılır`);
    if (!t.rule?.answers?.length) return [[...out, `${mode}-də nümunə cavab (rule.answers) yoxdur`], t];
    for (const a of t.rule.answers) { const g = L.gradeText(t, a, false, { partial: true }); if (g.status !== 'correct') out.push(`nümunə “${a}” düz sayılmır (${g.status})`); }
    const plain = s => s.toLowerCase().replace(/\[ad\]/g, '').replace(/[.!?]+$/, '').trim();
    for (const a of t.rule.answers) if (plain(a) && t.prompt.toLowerCase().includes(plain(a))) out.push(`tapşırıq mətni cavabı verir: “${a}”`);
    return [out, t];
  }
  /** The two-field W1 screens (W1.iki, W1.forma): each field's model answers are right on their own. */
  function twoCommon(mode, t0) {
    if (t0.type !== 'two') return [`${mode} = two`];
    const t = resolveNames(t0);
    const out = [];
    if (t.fields.length < 2) out.push(`${mode}-də ən azı iki sahə olmalıdır`);
    for (const f of t.fields) {
      if (!f.label?.trim() || !f.empty?.trim()) out.push(`${mode}: “${f.id}” sahəsinin adı / boş qalanda sətri yoxdur`);
      for (const a of f.rule.answers) {
        const g = L.gradeTwo({ ...t, fields: t.fields }, Object.fromEntries(t.fields.map(x => [x.id, x.id === f.id ? a : x.rule.answers[0]])));
        if (g.fields[f.id].status !== 'correct') out.push(`${f.id}: nümunə “${a}” düz sayılmır`);
        if (!/\[(?:ad|soyad)\]/.test(a) && a.length > 3 && t.prompt.toLowerCase().includes(a.toLowerCase().replace(/[.!?]+$/, '')) && mode !== 'W1.forma') out.push(`tapşırıq mətni cavabı verir: “${a}”`);
      }
    }
    for (const v of t.variants) if (v.field && !t.fields.some(f => f.id === v.field)) out.push(`variant “${v.field}” sahəsi yoxdur`);
    return out;
  }
  const rules = {
    // W1.ilk “İlk mesaj”: the chat is empty — the learner's message opens it; the partner only reacts after it.
    'W1.ilk'(t0) {
      const [out, t] = writeCommon('W1.ilk', t0);
      if (!t) return out;
      if (t.chat?.lines?.length) out.push('W1.ilk-də çat boşdur — ilk mesajı öyrənən yazır (chat.lines boş olmalıdır)');
      if (t.photo || t.relay) out.push('W1.ilk-də şəkil / başqa çatın mesajı olmaz');
      return out;
    },
  };

  /** Broken copies of the real overrides must fail on their own rule (and the real ones pass). */
  function tests({ screenProblems, overrides, withScreens, rawDesignLessons, allOn }) {
    const fails = (what, t, needle) => assert.ok(screenProblems('test', t).some(e => e.includes(needle)), `${what} (“${needle}” gözlənilirdi)`);
    const find = id => Object.values(overrides).map(l => l[id]).find(Boolean);
    const onCard = id => {
      const lesson = rawDesignLessons.find(l => [...l.cards, ...(l.pool ?? [])].some(c => c.id === id));
      const on = L.resolveLesson(withScreens(lesson, allOn, new Set()));
      return [[...on.cards, ...(on.pool ?? [])].find(c => c.id === id), on];
    };
    // W1.ilk d1_c04: empty chat, a greeting is right, a farewell is the old card's mistake; the review is the group chat.
    {
      const o = find('d1_c04'), t = { ...o, id: 'd1_c04', number: 4 };
      assert.deepEqual(screenProblems('test', t), [], 'W1.ilk d1_c04 qaydaları keçir');
      assert.deepEqual(screenProblems('test', { ...t, ...o.review }), [], 'W1.ilk d1_c04 (təkrar) qaydaları keçir');
      fails('write olmayan W1.ilk tutulmalıdır', { ...t, type: 'voice' }, 'W1.ilk = write');
      fails('tərəfin mesajı olan W1.ilk tutulmalıdır', { ...t, chat: { ...t.chat, lines: [{ from: 'other', text: '👋' }] } }, 'çat boşdur');
      fails('səsli W1.ilk tutulmalıdır', { ...t, audio: 'Hello!' }, 'səs olmaz');
      fails('reaksiyasız W1.ilk tutulmalıdır', { ...t, chat: { ...t.chat, reply: undefined } }, 'chat.reply');
      fails('kafelli W1.ilk tutulmalıdır', { ...t, tiles: ['Hi'] }, 'kafel');
      fails('cavabı verən W1.ilk mətni tutulmalıdır', { ...t, prompt: `${t.prompt} Hello!` }, 'cavabı verir');
      fails('düz sayılmayan nümunəli W1.ilk tutulmalıdır', { ...t, rule: { ...t.rule, answers: ['Bye!'] } }, 'düz sayılmır');
      const [card] = onCard('d1_c04');
      assert.equal(card.screen, 'W1.ilk', 'd1_c04 W1.ilk ekranındadır (gözləmədən çıxanda)');
      for (const x of [card, { ...card, ...card.review }]) {
        const g = v => L.gradeText(x, v, false, { partial: true });
        for (const v of ['Hello!', 'Hi!', 'hi', 'Hello']) assert.equal(g(v).status, 'correct', `d1_c04: “${v}” düzdür`);
        for (const v of ['Bye!', 'Goodbye!']) assert.equal(g(v).status, 'wrong', `d1_c04: “${v}” sağollaşmadır — səhv`);
      }
    }
  }
  return { rules, tests };
};
