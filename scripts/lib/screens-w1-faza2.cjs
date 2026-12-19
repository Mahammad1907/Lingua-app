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
    // [ad] is the learner's own name: graded with a sample name in its place.
    for (const a of t.rule.answers) { const g = L.gradeText(t, a.replace(/\[ad\]/g, 'Aysel'), false, { partial: true }); if (g.status !== 'correct') out.push(`nümunə “${a}” düz sayılmır (${g.status})`); }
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
    // W1.sekil “Şəkil altı”: the learner's picture (existing HD art) is in the chat; the caption is the answer.
    'W1.sekil'(t0) {
      const [out, t] = writeCommon('W1.sekil', t0);
      if (!t) return out;
      if (!t.photo) return [...out, 'W1.sekil-də şəkil (photo) yoxdur'];
      if (!t.photo.art || !PHOTO_ART[t.photo.art]) out.push(`W1.sekil: şəkil “${t.photo.art}” PHOTO_ART-da yoxdur — yalnız mövcud HD şəkil (AGENTS 24)`);
      if (!t.photo.shows?.trim()) out.push('W1.sekil: şəklin nə göstərdiyi (photo.shows) yazılmayıb');
      if (t.chat?.lines?.length) out.push('W1.sekil-də çat boşdur — şəkli və yazını öyrənən göndərir');
      if (t.relay) out.push('W1.sekil-də başqa çatın mesajı olmaz');
      return out;
    },
    // W1.forma “Forma”: a registration form of UI elements (FormSheet: a title, labelled fields), no chat.
    'W1.forma'(t0) {
      const out = twoCommon('W1.forma', t0);
      if (t0.type !== 'two') return out;
      if (!t0.form?.title?.trim()) out.push('W1.forma-da formanın başlığı (form.title) yoxdur');
      if (t0.thread) out.push('W1.forma-da çat olmaz (W1.iki)');
      if (new Set(t0.fields.map(f => f.label)).size !== t0.fields.length) out.push('W1.forma: hər sahənin öz adı olmalıdır');
      return out;
    },
    // W1.xeber “Xəbər çatdır”: the message from another chat stays on screen; the learner tells it to someone else,
    // so copying it word for word is never right; the friend is not in that chat (another chat's name).
    'W1.xeber'(t0) {
      const [out, t] = writeCommon('W1.xeber', t0);
      if (!t) return out;
      const r = t.relay;
      if (!r?.place?.trim() || !r.from?.trim() || !r.text?.trim()) return [...out, 'W1.xeber-də başqa çatın mesajı (relay: place, from, text) yoxdur'];
      if (r.place === t.chat?.partner) out.push('W1.xeber: xəbər başqa çatdan gəlir — relay.place çatın tərəfi ola bilməz');
      if (t.chat?.lines?.length) out.push('W1.xeber-də çat boşdur — xəbəri öyrənən yazır');
      if (t.photo) out.push('W1.xeber-də şəkil olmaz');
      const copy = L.gradeText(t, r.text, false, { partial: true });
      if (copy.status !== 'wrong' || !copy.kind) out.push(`W1.xeber: mesajı olduğu kimi köçürmək (“${r.text}”) səhv sayılmalıdır (kind ilə) — ${copy.status}`);
      return out;
    },
    // W1.iki “İki mesaj”: a chat timeline, one time pill and one partner reaction per message; no form.
    'W1.iki'(t0) {
      const out = twoCommon('W1.iki', t0);
      if (t0.type !== 'two') return out;
      const th = t0.thread;
      if (!th?.partner || !th.from) return [...out, 'W1.iki-də söhbət (thread: partner, from) yoxdur'];
      if (t0.form) out.push('W1.iki-də forma olmaz (W1.forma)');
      if (th.pills.length !== t0.fields.length) out.push('W1.iki: hər mesajın öz vaxt nişanı olmalıdır (pills = fields)');
      if ((th.replies ?? []).length !== t0.fields.length) out.push('W1.iki: hər mesaja tərəfin reaksiyası (replies = fields)');
      if (th.lines.some(l => l.from !== th.from)) out.push('W1.iki: çatın mesajları tərəfindir (thread.lines)');
      // One face, one person: an unnamed partner is never drawn with a character's portrait.
      const named = { G: '{G}', B: '{B}', F: '{F}' };
      if (named[th.from] && th.partner !== named[th.from]) out.push(`W1.iki: ${th.from} portreti “${th.partner}” adı ilə — bir üz, bir adam`);
      if (!t0.variants.some(v => 'swapped' in v.match && v.kind === 'order')) out.push('W1.iki: sıra səhvinin (swapped) izahı və kind order yoxdur');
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
    // W1.iki d1_c10: two timed messages; the order is graded as before (a farewell first = order), Lamir's name is fine.
    {
      const o = find('d1_c10'), t = { ...o, id: 'd1_c10', number: 11 };
      assert.deepEqual(screenProblems('test', t), [], 'W1.iki d1_c10 qaydaları keçir');
      assert.deepEqual(screenProblems('test', { ...t, ...o.review }), [], 'W1.iki d1_c10 (təkrar) qaydaları keçir');
      fails('two olmayan W1.iki tutulmalıdır', { ...t, type: 'write' }, 'W1.iki = two');
      fails('vaxt nişanı çatmayan W1.iki tutulmalıdır', { ...t, thread: { ...t.thread, pills: t.thread.pills.slice(0, 1) } }, 'vaxt nişanı');
      fails('reaksiyası çatmayan W1.iki tutulmalıdır', { ...t, thread: { ...t.thread, replies: ['😊'] } }, 'reaksiyası');
      fails('formalı W1.iki tutulmalıdır', { ...t, form: { title: 'x' } }, 'forma olmaz');
      fails('başqa adla xarakter portreti tutulmalıdır', { ...t, thread: { ...t.thread, from: 'B', lines: [{ from: 'B', text: '👋' }] } }, 'bir üz, bir adam');
      fails('sıra səhvi kind-siz W1.iki tutulmalıdır', { ...t, variants: t.variants.map(v => ('swapped' in v.match ? { ...v, kind: undefined } : v)) }, 'kind order');
      fails('düz sayılmayan nümunəli W1.iki tutulmalıdır', { ...t, fields: [{ ...t.fields[0], rule: { ...t.fields[0].rule, answers: ['Bye!'] } }, t.fields[1]] }, 'düz sayılmır');
      const [card] = onCard('d1_c10');
      assert.equal(card.screen, 'W1.iki', 'd1_c10 W1.iki ekranındadır (gözləmədən çıxanda)');
      for (const x of [card, { ...card, ...card.review }]) {
        const [a, b] = x.fields.map(f => f.id);
        assert.equal(L.gradeTwo(x, { [a]: 'Hi!', [b]: 'Bye!' }).status, 'correct', 'd1_c10: Hi! / Bye! düzdür');
        const sw = L.gradeTwo(x, { [a]: 'Bye!', [b]: 'Hello!' });
        assert.ok(sw.status === 'wrong' && sw.fields[a].kind === 'order', 'd1_c10: əvvəl sağollaşma — sıra səhvi (order)');
      }
      const r = { ...card, ...card.review }, [ra, rb] = r.fields.map(f => f.id);
      assert.equal(L.gradeTwo(r, { [ra]: 'Hi, Lamir!', [rb]: 'Bye, Lamir!' }).status, 'correct', 'd1_c10 (təkrar): Lamirin adı ilə düzdür');
    }
    // W1.sekil d2_c03: any own sentence with the name is right; the old card's two wrong options keep their kinds.
    {
      const o = find('d2_c03'), t = { ...o, id: 'd2_c03', number: 3 };
      assert.deepEqual(screenProblems('test', t), [], 'W1.sekil d2_c03 qaydaları keçir');
      assert.deepEqual(screenProblems('test', { ...t, ...o.review }), [], 'W1.sekil d2_c03 (təkrar) qaydaları keçir');
      fails('şəkilsiz W1.sekil tutulmalıdır', { ...t, photo: undefined }, 'şəkil (photo) yoxdur');
      fails('mövcud olmayan şəkilli W1.sekil tutulmalıdır', { ...t, photo: { ...t.photo, art: 'drawn_avatar' } }, 'PHOTO_ART-da yoxdur');
      fails('tərəfin mesajı olan W1.sekil tutulmalıdır', { ...t, chat: { ...t.chat, lines: [{ from: 'other', text: '👋' }] } }, 'çat boşdur');
      fails('write olmayan W1.sekil tutulmalıdır', { ...t, type: 'choice' }, 'W1.sekil = write');
      fails('cavabı verən W1.sekil mətni tutulmalıdır', { ...t, prompt: `${t.prompt} My name is` }, 'cavabı verir');
      const [card, on] = onCard('d2_c03');
      assert.equal(card.screen, 'W1.sekil', 'd2_c03 W1.sekil ekranındadır (gözləmədən çıxanda)');
      for (const x of [card, { ...card, ...card.review }]) {
        const g = v => L.gradeText(x, v, false, { partial: true, beTarget: L.lessonTeachesBe(on) });
        for (const v of ['My name is Aysel', 'Hi! My name is Kamran.', 'Hello! My name is Aysel', "I'm Aysel", "Hi! I'm Aysel", 'I am Kamran']) assert.equal(g(v).status, 'correct', `d2_c03: “${v}” düzdür`);
        assert.ok(g('My name Aysel').status === 'wrong' && g('My name Aysel').kind === 'be', 'd2_c03: is buraxılıb (be)');
        assert.ok(g('I name is Aysel').status === 'wrong' && g('I name is Aysel').kind === 'possessive', 'd2_c03: I yox My (possessive)');
        assert.equal(g('Aysel').status, 'wrong', 'd2_c03: tək ad cümlə deyil');
        assert.equal(g('Im Aysel').status, 'partial', 'd2_c03: apostrofsuz — kiçik düzəliş');
      }
    }
    // W1.forma u2d5_c05: own name and surname are right; in the review a name in the other's line is a meaning mistake.
    {
      const o = find('u2d5_c05'), t = { ...o, id: 'u2d5_c05', number: 5 };
      assert.deepEqual(screenProblems('test', t), [], 'W1.forma u2d5_c05 qaydaları keçir');
      assert.deepEqual(screenProblems('test', { ...t, ...o.review }), [], 'W1.forma u2d5_c05 (təkrar) qaydaları keçir');
      fails('formasız W1.forma tutulmalıdır', { ...t, form: undefined }, 'form.title');
      fails('çatlı W1.forma tutulmalıdır', { ...t, thread: { partner: 'x', from: 'other', lines: [], pills: [] } }, 'çat olmaz');
      fails('eyni adlı sahələr tutulmalıdır', { ...t, fields: t.fields.map(f => ({ ...f, label: 'Name' })) }, 'öz adı');
      fails('two olmayan W1.forma tutulmalıdır', { ...t, type: 'write' }, 'W1.forma = two');
      const [card] = onCard('u2d5_c05');
      assert.equal(card.screen, 'W1.forma', 'u2d5_c05 W1.forma ekranındadır (gözləmədən çıxanda)');
      const [a, b] = card.fields.map(f => f.id);
      assert.equal(L.gradeTwo(card, { [a]: 'Aysel', [b]: 'Mammadova' }).status, 'correct', 'u2d5_c05: öz ad və soyad düzdür');
      const r = { ...card, ...card.review };
      const ids = Object.fromEntries(r.fields.map(f => [f.label, f.id]));
      assert.equal(L.gradeTwo(r, { [ids['Last name']]: 'Aliyev', [ids['First name']]: 'Kamran' }).status, 'correct', 'u2d5_c05 (təkrar): Aliyev / Kamran düzdür');
      const sw = L.gradeTwo(r, { [ids['Last name']]: 'Kamran', [ids['First name']]: 'Aliyev' });
      assert.ok(sw.status === 'wrong' && sw.fields[ids['Last name']].kind === 'meaning' && sw.fields[ids['First name']].kind === 'meaning', 'u2d5_c05 (təkrar): ad ilə soyadın yeri dəyişib — meaning');
    }
    // W1.xeber u3d5a_c10: she/he's from + the country is right; the copied I'm, the other pronoun and no is are mistakes.
    {
      const o = find('u3d5a_c10'), t = { ...o, id: 'u3d5a_c10', number: 10 };
      assert.deepEqual(screenProblems('test', t), [], 'W1.xeber u3d5a_c10 qaydaları keçir');
      assert.deepEqual(screenProblems('test', { ...t, ...o.review }), [], 'W1.xeber u3d5a_c10 (təkrar) qaydaları keçir');
      fails('mənbəsiz W1.xeber tutulmalıdır', { ...t, relay: undefined }, 'relay');
      fails('eyni çatdan W1.xeber tutulmalıdır', { ...t, relay: { ...t.relay, place: t.chat.partner } }, 'başqa çatdan');
      fails('köçürməni qəbul edən W1.xeber tutulmalıdır', { ...t, rule: { ...t.rule, answers: [...t.rule.answers, t.relay.text], pattern: `${t.rule.pattern}|^hi! i'm from germany\\.?$` } }, 'olduğu kimi köçürmək');
      fails('tərəfin mesajı olan W1.xeber tutulmalıdır', { ...t, chat: { ...t.chat, lines: [{ from: 'B', text: 'Hi!' }] } }, 'çat boşdur');
      fails('cavabı verən W1.xeber mətni tutulmalıdır', { ...t, prompt: `${t.prompt} She's from Germany.` }, 'cavabı verir');
      const [card] = onCard('u3d5a_c10');
      assert.equal(card.screen, 'W1.xeber', 'u3d5a_c10 W1.xeber ekranındadır (gözləmədən çıxanda)');
      const cases = [[card, 'she', 'Germany', 'Lamir', 'İlora'], [{ ...card, ...card.review }, 'he', 'Iran', 'İlora', 'Lamir']];
      for (const [x, who, c, name, otherName] of cases) {
        const g = v => L.gradeText(x, v, false, { partial: true });
        const She = who === 'she' ? 'She' : 'He', Other = who === 'she' ? 'He' : 'She';
        for (const v of [`${She}'s from ${c}.`, `${She} is from ${c}`, `Hi, ${name}! ${She}'s from ${c}.`, `${name}, ${who}'s from ${c}.`]) assert.equal(g(v).status, 'correct', `u3d5a_c10: “${v}” düzdür`);
        for (const v of [`I'm from ${c}.`, `Hi! I'm from ${c}.`, `${Other}'s from ${c}.`]) assert.ok(g(v).status === 'wrong' && g(v).kind === 'pronoun', `u3d5a_c10: “${v}” — pronoun`);
        assert.ok(g(`${She} from ${c}.`).status === 'wrong' && g(`${She} from ${c}.`).kind === 'be', `u3d5a_c10: is yoxdur — be`);
        assert.ok(g(`Hi, ${otherName}! ${She}'s from ${c}.`).kind === 'situation', 'u3d5a_c10: başqa ad — situation');
      }
    }
  }
  return { rules, tests };
};
