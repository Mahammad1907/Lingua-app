// V2 screens pilot (16 Dec 2026, src/data/screens + src/config/screensPilot.ts). Codex reviews: CODEX_MUZAKIRE_6_EKRAN.md
// and CODEX_MUZAKIRE_R1.md (Q2, Q4, risks 6, 7, 11). Three parts:
// 1. Shared rules, for EVERY override whether its unit's switch is on or off: it replaces a real card of the original
//    lessons, has a retry version with the same screen, and its screen has rules below (an unknown screen fails).
// 2. Rules per screen (R1.kime, R1.cavabsiz, W1.sesli, L1.kime). A new screen adds its own function to SCREEN_RULES.
// 3. The switch: withScreens is pure and idempotent; off = the lesson files exactly; on → off → on gives the same
//    lessons; only the listed cards change and they keep id, number, hintAssists; required / optional progress is the
//    same as with the switch off (T4 B) — also for a voice card replaced by another type (tested on a made-up override).
// The rules are tested on broken copies: each copy must fail on the message of the rule it breaks.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
}).outputText, filename);
require.extensions['.webp'] = module => { module.exports = 1; }; // tableArt.ts: only which pictures exist is read here

const L = require('../src/utils/designLesson.ts');
const { designLessons, rawDesignLessons } = require('../src/data/designLessons.ts');
const { SCREEN_OVERRIDES, replacedCards, withScreens } = require('../src/data/screens/index.ts');
const { SCREENS_ON, SCREENS_WAITING } = require('../src/config/screensPilot.ts');
const { GIVE_ART_VOICE, GIVE_TALK_ART } = require('../src/data/screens/giveArt.ts');
const { voicedLines, roleOfWho } = require('../src/utils/voiceRole.ts');
const { resolveNames } = require('../src/config/characters.ts');
const D = require('../src/utils/screens/dialogue.ts');
const { SPEAK_PLACE, SPEAK_STRANGER } = require('../src/data/screens/speakScene.ts');
const { TABLE_ART, TABLE_PLACE } = require('../src/data/screens/tableArt.ts');
const { PREP_ART, PREP_SERVER } = require('../src/data/screens/prepArt.ts');
const { R1_SON_ITEMS } = require('../src/data/screens/r1SonArt.ts');
const SCENE_LIPS = JSON.parse(fs.readFileSync(require('node:path').join(__dirname, 'lib/lipsync-scene.json'), 'utf8'));

// ── 2. Rules per screen ──
/** R1 = reading: nothing is heard before the answer. */
function r1Common(t) {
  return t.audio || t.heard || t.speaker ? ['R1 cavabdan əvvəl səs vermir (audio / heard / speaker olmaz)'] : [];
}
const SCREEN_RULES = {
  'R1.kime'(t) {
    const out = r1Common(t);
    if (t.type !== 'drag' || !t.guests) return [...out, 'R1.kime = drag + guests'];
    for (const p of t.people) {
      if (!t.guests[p.id]) out.push(`${p.id} qonağının şəkli yoxdur`);
      if (!t.chips.includes(t.answers[p.id])) out.push(`${p.id} cavabı qeydlərdən deyil`);
      // Every guest has its own direction for a wrong note (R1: the direction, never the answer).
      if (!t.variants.some(v => v.field === p.id)) out.push(`${p.id} qonağı üçün səhv izahı yoxdur`);
    }
    if (new Set(Object.values(t.answers)).size !== t.people.length) out.push('hər qonağa ayrı qeyd');
    for (const v of t.variants) if (v.field && !t.people.some(p => p.id === v.field)) out.push(`variant “${v.field}” qonağı yoxdur`);
    if (t.helpPlace && !t.people.some(p => p.id === t.helpPlace)) out.push(`Kömək qonağı “${t.helpPlace}” yoxdur`);
    if (!t.helpPlace) out.push('Kömək 2-ci pillə üçün helpPlace yoxdur (R1_12)');
    return out;
  },
  'R1.cavabsiz'(t) {
    const out = r1Common(t);
    const lines = t.chatPick?.lines.map(l => l.text) ?? [];
    if (t.type !== 'choice' || !lines.length) return [...out, 'R1.cavabsiz = choice + chatPick'];
    if (JSON.stringify([...t.options].sort()) !== JSON.stringify([...lines].sort())) out.push('variantlar = çatın mesajları');
    if (!lines.includes(t.answer)) out.push('cavab çatın mesajı deyil');
    for (const v of t.variants) if ('option' in v.match && !t.options.includes(v.match.option)) out.push(`variant “${v.match.option}” mesajı yoxdur`);
    for (const o of t.options) if (o !== t.answer && !t.variants.some(v => v.match.option === o)) out.push(`“${o}” mesajı üçün səhv izahı yoxdur`);
    // Kömək turns off a message named in the data (never the answer), and at least two stay (Codex R1 risk 4).
    if (!t.fewerDrop?.length) out.push('Kömək üçün fewerDrop yoxdur');
    for (const o of t.fewerDrop ?? []) if (!t.options.includes(o) || o === t.answer) out.push(`fewerDrop “${o}” çatın səhv mesajı deyil`);
    if (t.options.length - (t.fewerDrop?.length ?? 0) < 2) out.push('Kömək-dən sonra ən azı iki mesaj qalır');
    return out;
  },
  // R1 “Hara / hansı” (Faza 2, package B): the comments under a photo post are the options (the same rules as the chat
  // above); the poster's own reply is what is put under one of them, and the photo shows one or two shared figures.
  'R1.hara'(t) {
    const out = SCREEN_RULES['R1.cavabsiz'](t).map(e => e.replace('R1.cavabsiz = choice + chatPick', 'R1.hara = choice + chatPick'));
    const c = t.chatPick;
    if (!c?.post || !c?.reply) return [...out, 'R1.hara = şəkil postu (chatPick.post) + cavab (chatPick.reply)'];
    if (c.reply.from !== c.post.from || c.reply.name !== c.post.name) out.push('cavabı şəkli qoyan özü yazır (reply = post-un sahibi)');
    if (!c.reply.text.trim()) out.push('cavabın mətni yoxdur');
    // A ready group photo (party_group) holds its people itself; a place photo gets 1–2 figures over it.
    if (c.post.photo === 'party_group') { if (c.post.people.length) out.push('hazır qrup şəklinin üstünə fiqur qoyulmur'); }
    else if (!c.post.people.length || c.post.people.length > 2) out.push('şəkildə 1–2 adam olur');
    if (c.lines.some(l => l.name === c.post.name)) out.push('şəkli qoyan öz postuna şərh yazmır');
    return out;
  },
  // R1 “Son vəziyyət” (Faza 2, package B): someone writes, changes their mind once; the options are the things on the
  // counter (pictures of the shared library), the answer is the last plan — and the first plan is among the options.
  'R1.son'(t) {
    const out = r1Common(t);
    const c = t.lastPick;
    if (t.type !== 'choice' || !c) return [...out, 'R1.son = choice + lastPick'];
    for (const o of t.options) if (!R1_SON_ITEMS[o]) out.push(`“${o}” piştaxtanın şəkli olan əşyası deyil (R1_SON_ITEMS)`);
    if (!t.options.includes(t.answer)) out.push('cavab piştaxtada yoxdur');
    if (t.options.length < 3) out.push('piştaxtada ən azı 3 əşya olur');
    const theirs = c.lines.filter(l => !l.mine).map(l => l.text.toLowerCase());
    if (theirs.length < 2) out.push('yazan fikrini dəyişmək üçün ən azı iki mesaj yazır');
    const said = it => theirs.findIndex(x => new RegExp(`\\b${it}\\b`).test(x));
    // The last plan: the answer is named in a later message than the first plan (a change of mind), never only in the first.
    const first = t.options.filter(o => o !== t.answer && said(o) >= 0);
    if (!first.length) out.push('ilk plan (səhv əşya) mesajlarda yoxdur — fikir dəyişmir');
    if (said(t.answer) < 0 || first.some(o => said(o) >= said(t.answer) && !theirs[said(o)].includes('no ' + o))) out.push('cavab son plan deyil (ilk planda adı çəkilən əşya ondan sonra gəlməməlidir)');
    for (const o of t.options) if (o !== t.answer && !t.variants.some(v => v.match.option === o)) out.push(`“${o}” üçün səhv izahı yoxdur`);
    if (!t.fewerDrop?.length) out.push('Kömək üçün fewerDrop yoxdur');
    for (const o of t.fewerDrop ?? []) if (!t.options.includes(o) || o === t.answer) out.push(`fewerDrop “${o}” səhv əşya deyil`);
    if (first.some(o => t.fewerDrop?.includes(o))) out.push('Kömək ilk planı söndürmür (fikir dəyişməsi oxunmalıdır)');
    return out;
  },
  // L1 “Kimə?” (listening): three people speak, the learner gives the item to the one the task asks for (L1_plan).
  'L1.kime'(t) {
    const g = t.give;
    if (t.type !== 'choice' || !g) return ['L1.kime = choice + give'];
    const out = [];
    // Nothing else is heard or read before the answer: the lines are in `give`, each in its speaker's voice.
    if (t.audio || t.heard || t.chatPick) out.push('L1.kime-də audio / heard / chatPick olmaz — sətirlər give.people-dadır');
    if (g.people.length !== 3) out.push('L1.kime: üç nəfər (lövhə üç sütundur)');
    const labels = g.people.map(p => p.label);
    if (JSON.stringify([...t.options].sort()) !== JSON.stringify([...labels].sort())) out.push('variantlar = adamlar (give.people label)');
    const target = g.people.find(p => p.label === t.answer);
    if (!target) out.push('cavab lövhədəki adam deyil');
    // Only a target with a “Thanks!” mouth can say it on the board (tableArt.ts).
    else if (!GIVE_TALK_ART.includes(target.art)) out.push(`hədəfin (${target.art}) “Thanks!” ağzı yoxdur`);
    for (const p of g.people) {
      if (!p.line?.trim()) out.push(`${p.label}: sətir boşdur`);
      // A picture speaks only with its own voice (AGENTS 22): İlora never in a stranger's voice.
      if (GIVE_ART_VOICE[p.art] !== p.voice) out.push(`${p.label}: şəkil “${p.art}” ${GIVE_ART_VOICE[p.art] ?? '?'} səsi ilə danışır, datada ${p.voice}`);
      // A pictured stranger's mouth moves with its own recording (Faza 0 canlılıq, 18 Dec 2026): its line, and the target's
      // “Thanks!”, need a timeline in that voice (scripts/lib/lipsync-scene.json → build-lipsync.py).
      if (/^stranger/.test(p.voice)) for (const l of [p.line, ...(p === target ? [g.thanks] : [])]) if (!(SCENE_LIPS[p.voice] ?? []).includes(l)) out.push(`${p.label}: “${l}” lipsync-scene.json-da (${p.voice}) yoxdur — ağız tərpənməz`);
      if (target && p !== target && p.line.replace(/[.!?]+$/, '') === target.line.replace(/[.!?]+$/, '')) out.push(`${p.label} hədəflə eyni sözü deyir — eşidərək ayırmaq olmur`);
    }
    if (new Set(labels).size !== labels.length) out.push('hər adamın ayrı adı');
    for (const v of t.variants) if ('option' in v.match && !labels.includes(v.match.option)) out.push(`variant “${v.match.option}” adamı yoxdur`);
    for (const l of labels) if (l !== t.answer && !t.variants.some(v => v.match.option === l)) out.push(`“${l}” üçün səhv izahı yoxdur`);
    // Kömək 2 turns off one named person (never the target); two stay (L1_12).
    if (!t.fewerDrop?.length) out.push('Kömək üçün fewerDrop yoxdur');
    for (const o of t.fewerDrop ?? []) if (!labels.includes(o) || o === t.answer) out.push(`fewerDrop “${o}” səhv adam deyil`);
    if (labels.length - (t.fewerDrop?.length ?? 0) < 2) out.push('Kömək-dən sonra ən azı iki adam qalır');
    if (!g.thanks?.trim() || !g.narrowNote?.trim()) out.push('give: thanks və narrowNote lazımdır');
    return out;
  },
  // L1 “Hazırla” (Faza 1, u6d5_c08): an order is heard at the café counter (dialog, text hidden), the learner puts on
  // the tray only what was ordered (graded per item, like the order sheet).
  'L1.hazirla'(t0) {
    const p = t0.prepare;
    if (t0.type !== 'choice' || !p) return ['L1.hazirla = choice + prepare'];
    const t = resolveNames(t0);
    const out = [];
    if (t.audio || t.heard || t.chatPick || t.give || t.sheet || t.gap || t.menu) out.push('L1.hazirla-da audio / heard / chatPick / give / sheet / gap / menu olmaz — söhbət dialog-dadır');
    const opts = t.options;
    for (const o of opts) if (!PREP_ART[o]) out.push(`“${o}” piştaxtanın şeyi deyil (prepArt.ts)`);
    if (opts.length < 3 || opts.length > 4) out.push('L1.hazirla: piştaxtada 3–4 şey');
    if (new Set(opts).size !== opts.length) out.push('piştaxtada eyni şey iki dəfədir');
    if (!p.answers.length || p.answers.some(a => !opts.includes(a))) out.push('prepare.answers piştaxtanın şeyləridir və boş deyil');
    if (p.answers.length >= opts.length) out.push('hamısı istənilə bilməz — seçim olmalıdır');
    if (t.answer !== opts.filter(o => p.answers.includes(o)).join(', ')) out.push('answer = prepare.answers (piştaxta sırası ilə, “, ”)');
    // Every item has its own note (a missed one, or one put on the tray that nobody ordered), and it is a hearing mistake.
    for (const o of opts) if (!t.variants.some(v => v.field === o)) out.push(`“${o}” üçün səhv izahı yoxdur`);
    for (const v of t.variants) { if (!opts.includes(v.field)) out.push(`variant “${v.field}” piştaxtada yoxdur`); else if (v.kind !== 'hearing') out.push(`“${v.field}” izahı hearing növlü deyil`); }
    // The dialog (AGENTS 22): one customer — a named character — and the pictured Kafe işçisi in his own voice; the
    // customer orders every answer by its name; nothing else on the counter is said; the worker never names a thing.
    const lines = t.dialog ?? [];
    const worker = lines.filter(l => l.from === 'other'), customer = lines.filter(l => l.from !== 'other');
    if (lines.length < 2 || !worker.length || !customer.length) out.push('dialog: müştəri və Kafe işçisi danışır');
    // L1Prepare moves the worker's mouth with his first line only (Opus review, 18 Dec 2026): one worker line.
    if (worker.length > 1) out.push('dialog: Kafe işçisinin bir sətri olur (L1Prepare onun yalnız ilk sətrini oynadır)');
    for (const l of worker) if (l.voice !== GIVE_ART_VOICE[PREP_SERVER]) out.push(`Kafe işçisi “${l.text}” öz səsi ilə (${GIVE_ART_VOICE[PREP_SERVER]}) deyil: ${l.voice ?? 'səs yazılmayıb'}`);
    const who = new Set(customer.map(l => l.from));
    if (who.size !== 1 || !['G', 'B', 'F'].includes([...who][0])) out.push('müştəri bir personajdır (G / B / F), datada yazılır');
    if (p.thanks?.from !== [...who][0] || !p.thanks?.text?.trim()) out.push('thanks: sinini alan müştəri öz səsi ilə');
    const says = (text, o) => new RegExp(`\\b${o}\\b`, 'i').test(text);
    for (const o of opts) {
      const heard = customer.some(l => says(l.text, o));
      if (p.answers.includes(o) && !heard) out.push(`“${o}” müştərinin sözündə eşidilmir`);
      if (!p.answers.includes(o) && heard) out.push(`“${o}” istənilmir, amma müştəri onu deyir`);
      if (worker.some(l => says(l.text, o))) out.push(`Kafe işçisi “${o}” deyir — cavabı verir`);
    }
    for (const l of lines) if (!l.text?.trim()) out.push('dialog: boş sətir');
    // Kömək 2: two or more things stay, every ordered one among them.
    if (!t.fewerDrop?.length) out.push('Kömək üçün fewerDrop yoxdur');
    for (const o of t.fewerDrop ?? []) if (!opts.includes(o) || p.answers.includes(o)) out.push(`fewerDrop “${o}” artıq şey deyil`);
    if (opts.length - (t.fewerDrop?.length ?? 0) < 2) out.push('Kömək-dən sonra ən azı iki şey qalır');
    if (!p.narrowNote?.trim()) out.push('prepare: narrowNote lazımdır');
    return out;
  },
  // W1 “Səsli mesaja yaz”: a voice message in a chat, answered by a typed message sent with ↑ (W1_plan).
  'W1.sesli'(t) {
    if (t.type !== 'write') return ['W1.sesli = write'];
    const out = [];
    if (!t.audio) out.push('W1.sesli-də səsli mesaj (audio) yoxdur');
    if (!t.chat?.partner || !t.chat.from) out.push('W1.sesli-də söhbət (chat: partner, from) yoxdur');
    if (t.tiles || t.keypad || t.letters || t.photo) out.push('W1.sesli-də kafel / klaviş / hərf / şəkil olmaz — cavab yazılır');
    if (!t.rule?.answers?.length) out.push('W1.sesli-də nümunə cavab (rule.answers) yoxdur — Kömək nümunəsi və məşq paneli onu göstərir');
    // “Bir hissə qaldı”: ≥ 2 parts, each with its texts; every model answer has every part (else a right answer would
    // read as incomplete).
    if (t.parts) {
      if (t.parts.length < 2) out.push('parts: ən azı 2 hissə');
      for (const p of t.parts) {
        try { new RegExp(p.pattern, 'iu'); } catch { out.push(`parts: “${p.pattern}” düzgün regex deyil`); continue; }
        if (!p.done || !p.todo) out.push('parts: done və todo mətni lazımdır');
      }
      for (const a of t.rule.answers) if (L.situationParts(t, a).some(x => !x.done)) out.push(`parts: nümunə “${a}” bütün hissələri ödəmir`);
    }
    return out;
  },
  // W1 “Cavab yaz” (Faza 1, FAZA1_PILOT_PLANI §1 d4_c06): as W1.sesli, but the partner's message is TEXT in the chat
  // (no voice message); the learner writes the reply. Every model answer is right; the task text never hands it over.
  'W1.cavab'(t) { return w1TextProblems('W1.cavab', t); },
  // W1 “Qaralamanı düzəlt” (EKRAN_MEXANIKALARI §3.6 W1.draft): the reply is already drafted in the field with ONE mistake.
  // The draft is never a right answer, and sent unchanged the grader marks it wrong with the draft's own kind.
  'W1.qaralama'(t) {
    const out = w1TextProblems('W1.qaralama', t);
    const dr = t.draft;
    if (!dr?.text?.trim() || !dr.kind) return [...out, 'W1.qaralama-da qaralama (draft: text, kind) yoxdur'];
    if (/\p{Extended_Pictographic}/u.test(dr.text)) out.push('qaralamada emoji olmaz');
    const r = resolveNames(t);
    if (r.rule.answers.some(a => a.trim() === r.draft.text.trim())) out.push('qaralama nümunə cavabla eynidir — səhvi yoxdur');
    // Its mistake is a real one: without the unchanged-draft guard the grader alone already marks it wrong, with that kind.
    const plain = L.gradeText({ ...r, draft: undefined }, r.draft.text, false, { partial: true });
    if (plain.status !== 'wrong' || plain.kind !== dr.kind) out.push(`qaralama “${r.draft.text}” öz-özünə ${dr.kind} səhvi sayılmır (${plain.status}${plain.kind ? ` ${plain.kind}` : ''})`);
    const sent = L.gradeText(r, r.draft.text, false, { partial: true });
    if (sent.status !== 'wrong' || sent.kind !== dr.kind) out.push('dəyişməmiş qaralama səhv sayılmır');
    if (t.chat?.lines.some(l => l.text === dr.text)) out.push('qaralama çatın mesajı deyil, öyrənənin sahəsindədir');
    return out;
  },
  // S1 “Danış” (S1_HAZIRLIQ §0, v3/S1_plan): the partner speaks first, the learner answers by voice (or “Yaz”); the
  // situation names who speaks, gives Kömək's examples and the goal's parts; the partner reacts in their own voice.
  'S1.cavab'(t0) {
    if (t0.type !== 'voice') return ['S1.cavab = voice'];
    const t = resolveNames(t0); // lesson rules carry {NE:…} name slots until the lesson is resolved
    const out = [];
    if (!t.audio) out.push('S1.cavab-da tərəf əvvəl danışır (audio yoxdur)');
    return [...out, ...s1Common(t0, t, 'S1.cavab')];
  },
  // S1.basla “Sən başla” (Faza 1, FAZA1_PILOT_PLANI §1): the learner speaks first — nothing is heard before the answer;
  // the named partner (speaker) only answers, `reply`, in their own voice.
  'S1.basla'(t0) {
    if (t0.type !== 'voice') return ['S1.basla = voice'];
    const t = resolveNames(t0);
    const out = [];
    if (t.audio || t.overheard || t.dialogue || t.act) out.push('S1.basla-da cavabdan əvvəl səs olmaz (audio / overheard / dialogue / act) — öyrənən başlayır');
    if (!t.reply?.trim()) out.push('S1.basla-da tərəfin cavabı (reply) yoxdur');
    if (!['G', 'B', 'F'].includes(t.speaker)) out.push('S1.basla: cavab verən personaj (speaker) adla verilir — üzü çəkilir');
    return [...out, ...s1Common(t0, t, 'S1.basla')];
  },
  // S1.novbe “Növbə sənindir” (Faza 1, FAZA1_PILOT_PLANI §1): two people at a table talk first (overheard), each in the
  // voice of their own picture; the first one is the task's speaker (who then turns to the learner and reacts). What is
  // heard is never a right answer (AGENTS 21: the learner says their own sentence, not the one heard).
  'S1.novbe'(t0) {
    if (t0.type !== 'voice') return ['S1.novbe = voice'];
    const t = resolveNames(t0);
    const out = [];
    const ov = t.overheard;
    if (t.audio || t.dialogue || t.act) out.push('S1.novbe: audio / dialogue / act olmaz — eşidilənlər overheard-dadır');
    if (!ov || ov.people?.length !== 2) return [...out, 'S1.novbe: masada iki nəfər danışır (overheard.people = 2)'];
    if (!TABLE_PLACE_KEYS.includes(ov.place)) out.push(`S1.novbe: yer “${ov.place}” TABLE_PLACE-də yoxdur`);
    if (!['G', 'B', 'F'].includes(t.speaker)) out.push('S1.novbe: öyrənənə dönən personaj (speaker) adla verilir');
    else if (roleOfWho(t.speaker, '') !== ov.people[0].voice) out.push(`S1.novbe: ilk danışan (${ov.people[0].label}) speaker deyil — sonra öyrənənə o dönür`);
    if (ov.people[0].art === ov.people[1].art) out.push('S1.novbe: masada iki ayrı adam');
    if (!t.reply?.trim()) out.push('S1.novbe-də reaksiya (reply) yoxdur');
    // The reaction is the first one's (voiceRole: overheard lines come before reply) — never the second one's line too.
    else if (ov.people[1].line === t.reply) out.push(`S1.novbe: reaksiya “${t.reply}” ikinci danışanın sətri ilə eynidir — səsi qarışar`);
    for (const p of ov.people) {
      if (!p.line?.trim()) out.push(`${p.label}: sətir boşdur`);
      if (!TABLE_ART[p.art]) out.push(`${p.label}: “${p.art}” masa şəkli yoxdur`);
      // A picture speaks only with its own voice (AGENTS 22), and a pictured stranger's mouth needs its timeline.
      if (GIVE_ART_VOICE[p.art] !== p.voice) out.push(`${p.label}: şəkil “${p.art}” ${GIVE_ART_VOICE[p.art] ?? '?'} səsi ilə danışır, datada ${p.voice}`);
      if (/^stranger/.test(p.voice) && !(SCENE_LIPS[p.voice] ?? []).includes(p.line)) out.push(`${p.label}: “${p.line}” lipsync-scene.json-da (${p.voice}) yoxdur — ağız tərpənməz`);
      // The heard line is never the learner's answer (repeating it is not speaking — AGENTS 21).
      if (L.gradeText(t, p.line, true, {}).status === 'correct' || L.gradeText(t, p.line, false, {}).status === 'correct') out.push(`eşidilən “${p.line}” düz cavab sayılır — öyrənən onu təkrar edər`);
    }
    // The first one's lines (the question, then the reaction) are in their voice; the second one says only their line.
    for (const x of [ov.people[0].line, t.reply]) if (!voicedLines(t).some(l => l.text === x && l.role === ov.people[0].voice)) out.push(`“${x}” ${ov.people[0].label} səsi ilə deyilmir`);
    if (t.situation?.parts?.length) out.push('S1.novbe: cavab bir cümlədir (situation.parts boş)');
    return [...out, ...s1Common(t0, t, 'S1.novbe')];
  },
};
// Faza 2 package A (L1): its screens' rules live in their own file.
const L1F2 = require('./lib/l1-faza2-rules.cjs');
Object.assign(SCREEN_RULES, L1F2.rules);
const TABLE_PLACE_KEYS = Object.keys(TABLE_PLACE);
/** What every S1 mode shares: who speaks is in the data, a known channel, the situation (who, Kömək's examples that are
 *  graded right, the goal's parts), and no task text that hands over the answer. */
function s1Common(t0, t, mode) {
    const out = [];
    if (t.repeat) out.push(`${mode} təkrar (repeat) deyil`);
    // Who speaks (AGENTS 22): a character is named in the data (speaker / replyBy); someone without a character is named
    // by the situation (situation.who) and speaks in a stranger's voice, never a character's.
    const roles = voicedLines(t).filter(l => l.text === t.audio || l.text === t.reply).map(l => l.role);
    const named = /\{[A-Za-z]/.test(`${t0.situation?.who ?? ''} ${t0.prompt ?? ''}`); // a character's name slot ({G}, {b}, …)
    if (!t.speaker && !t.replyBy && (named || roles.some(r => !/^stranger/.test(r)))) out.push(`${mode}: kim danışır datada yazılmalıdır (speaker / replyBy, AGENTS 22) — səs ${roles.join(', ')}`);
    if (t.channel && !['face', 'phone', 'video'].includes(t.channel)) out.push(`naməlum kanal “${t.channel}”`);
    const si = t.situation;
    if (!si) return [...out, `${mode}-da situation yoxdur`];
    if (!si.who?.trim()) out.push('situation.who boşdur');
    if (!si.samples?.length) out.push('situation.samples boşdur (Kömək nümunəsi)');
    // Every Kömək example and every model answer is graded right (an example the checker rejects would teach a mistake).
    for (const x of [...(si.samples ?? []), ...t.rule.answers]) {
      const g = L.gradeText(t, x, true, {});
      if (g.status !== 'correct') out.push(`nümunə “${x}” düz sayılmır (${g.status})`);
    }
    if (si.parts && !(mode === 'S1.novbe' && !si.parts.length)) {
      if (si.parts.length < 2) out.push('parts: ən azı 2 hissə');
      for (const p of si.parts) {
        try { new RegExp(p.pattern, 'iu'); } catch { out.push(`parts: “${p.pattern}” düzgün regex deyil`); continue; }
        if (!p.done || !p.todo) out.push('parts: done və todo mətni lazımdır');
      }
      for (const a of [...t.rule.answers, ...si.samples]) if (L.situationParts(t, a).some(x => !x.done)) out.push(`parts: nümunə “${a}” bütün hissələri ödəmir`);
    }
    // The task text never hands over the answer (AGENTS 21): no English model answer in the prompt.
    for (const a of [...t.rule.answers, ...(si.samples ?? [])]) if (t.prompt.toLowerCase().includes(a.toLowerCase())) out.push(`tapşırıq mətni cavabı verir: “${a}”`);
    return out;
}
const SCREEN_RULES_MORE = {
  // S3 “Mini dialoq” (v3/S3_plan.md, owner's task 17 Dec 2026): partner lines and learner turns, one result. Someone
  // without a character speaks (a stranger's voice); each turn is graded on its own and its examples are right.
  'S3.budaq'(t0) {
    if (t0.type !== 'voice') return ['S3.budaq = voice'];
    const t = resolveNames(t0);
    const out = [];
    const dl = t.dialogue;
    if (!dl) return ['S3.budaq-da dialogue yoxdur'];
    if (t.repeat || t.situation || t.reply) out.push('S3.budaq: repeat / situation / reply olmur (dialoq özü aparır)');
    const steps = dl.steps;
    if (!steps.length || steps[0].kind !== 'partner' || steps[0].text !== t.audio) out.push('S3.budaq: ilk sətir audio-dur (tərəf əvvəl danışır)');
    const spec = { turns: steps.map(st => (st.kind === 'partner' ? { kind: 'partner', speaker: 'P', text: st.text, branches: st.branches, onlyBranch: st.onlyBranch } : { kind: 'learner', id: st.id })) };
    out.push(...D.validateDialogue(spec).map(e => `dialoq: ${e}`));
    if (!dl.role?.name?.trim() || !dl.role?.mood?.trim() || !dl.role?.reason?.trim()) out.push('rol kartı: ad, əhval və səbəb lazımdır');
    // Who speaks (AGENTS 22): nobody named — one stranger's voice for every partner line.
    if (t.speaker || t.replyBy || /\{[A-Za-z]/.test(`${t0.prompt} ${t0.dialogue?.role?.name ?? ''}`)) out.push('S3.budaq: personaj yox, adsız tanış danışır');
    const roles = new Set(voicedLines(t).map(l => l.role));
    if (roles.size !== 1 || ![...roles].every(r => /^stranger/.test(r))) out.push(`S3.budaq: tərəfin bütün sətirləri bir adsız səslə (${[...roles].join(', ')})`);
    const tags = new Set();
    for (const st of steps) {
      if (st.kind === 'partner') { Object.keys(st.branches ?? {}).forEach(k => tags.add(k)); continue; }
      const tt = { ...t, rule: st.rule, variants: st.variants, situation: { who: '', samples: st.samples, parts: st.parts ?? [] } };
      if (!st.samples?.length) out.push(`${st.id}: Kömək nümunəsi yoxdur`);
      for (const x of [...(st.samples ?? []), ...st.rule.answers]) { const g = L.gradeText(tt, x, true, {}); if (g.status !== 'correct') out.push(`${st.id}: nümunə “${x}” düz sayılmır (${g.status})`); }
      for (const p of st.parts ?? []) { try { new RegExp(p.pattern, 'iu'); } catch { out.push(`${st.id}: parts “${p.pattern}” regex deyil`); } }
      if (st.parts) for (const x of st.samples) if (L.situationParts(tt, x).some(q => !q.done)) out.push(`${st.id}: nümunə “${x}” bütün hissələri ödəmir`);
      for (const [k, re] of Object.entries(st.tags ?? {})) { try { new RegExp(re, 'iu'); } catch { out.push(`${st.id}: teq ${k} regex deyil`); } }
      // Kömək's first step and the task text never hand over the answer (AGENTS 21).
      for (const a of [...st.samples, ...st.rule.answers]) {
        if ((st.hint ?? '').toLowerCase().includes(a.toLowerCase().replace(/[.!?]+$/, ''))) out.push(`${st.id}: ipucu cavabı verir: “${a}”`);
        if (t.prompt.toLowerCase().includes(a.toLowerCase())) out.push(`tapşırıq mətni cavabı verir: “${a}”`);
      }
      if (!st.hint?.trim()) out.push(`${st.id}: ipucu yoxdur`);
    }
    // A branch must be reachable: some turn names that tag.
    const named = new Set(steps.flatMap(st => (st.kind === 'learner' ? Object.keys(st.tags ?? {}) : [])));
    for (const k of tags) if (!named.has(k)) out.push(`budaq “${k}” heç bir növbədə teq deyil`);
    return out;
  },
  // S2 “Soruş və hazırla” (mechanics §3.2, v3/S2_plan.md, utils/screens/askAct.ts): the learner asks the named partner,
  // hears the answer and acts on it. The partner is named (replyBy) and says every act line; the task text and the step
  // lines never hand over the question or the answer; the right act follows the answer (no → plain, yes → added).
  'S2.hazirla'(t0) {
    if (t0.type !== 'voice') return ['S2.hazirla = voice'];
    const t = resolveNames(t0);
    const out = [];
    const a = t.act;
    if (!a) return ['S2.hazirla-da act yoxdur'];
    if (!t0.replyBy) out.push('S2.hazirla: cavab verən personaj (replyBy) adla verilir');
    if (t.audio || t.repeat || t.situation || t.reply || t.dialogue) out.push('S2.hazirla: audio / repeat / situation / reply / dialogue olmur (əvvəl öyrənən soruşur)');
    for (const k of ['answer', 'thanks', 'repair']) if (!a[k]?.trim()) out.push(`act.${k} yoxdur`);
    for (const k of ['listen', 'prepare', 'done']) if (!a.steps?.[k]?.trim()) out.push(`act.steps.${k} yoxdur`);
    const yes = /^yes\b/i.test(a.answer), no = /^no\b/i.test(a.answer);
    if (yes === no) out.push(`act.answer hə və ya yox ilə başlayır (“${a.answer}”)`);
    else if ((yes ? 'added' : 'plain') !== a.tray?.right) out.push(`act.tray.right cavaba uyğun deyil (“${a.answer}” → ${yes ? 'added' : 'plain'})`);
    // The answer is a canon fact (owner 18 Dec 2026 §4; MENTIQ_AUDITI_18DEK 2C): a pair that is not in S2_CANON is not
    // guessed — it is added there first, from the canon.
    const likes = S2_CANON[t0.replyBy]?.[a.tray?.add];
    if (likes === undefined) out.push(`S2 kanonu: ${t0.replyBy} / ${a.tray?.add} S2_CANON-da yoxdur`);
    else if (yes !== likes) out.push(`S2 kanonu: ${t0.replyBy} ${a.tray?.add} ${likes ? 'sevir' : 'sevmir'}, cavab “${a.answer}”`);
    // The answer is heard only: no line on the screen before the act gives it (or the question) away.
    const shown = [t.prompt, t.hint, a.steps?.listen, a.steps?.prepare].join(' ').toLowerCase();
    for (const x of [a.answer, ...t.rule.answers]) if (shown.includes(x.toLowerCase().replace(/[.!?]+$/, ''))) out.push(`ekran mətni cavabı verir: “${x}”`);
    for (const x of t.rule.answers) { const g = L.gradeText(t, x, false, {}); if (g.status !== 'correct') out.push(`nümunə “${x}” düz sayılmır (${g.status})`); }
    // The partner's voice says every act line (AGENTS 22).
    const want = roleOfWho(t0.replyBy, '');
    for (const x of [a.answer, a.thanks, a.repair]) if (!voicedLines(t).some(l => l.text === x && l.role === want)) out.push(`“${x}” ${t0.replyBy} səsi ilə deyilmir`);
    return out;
  },
};
Object.assign(SCREEN_RULES, SCREEN_RULES_MORE);
// Faza 2 W1 modes (package D): rules and broken-copy tests in their own file.
const W1F2 = require('./lib/screens-w1-faza2.cjs')({ L, resolveNames }); Object.assign(SCREEN_RULES, W1F2.rules);
// Faza 2 paket E (askModes.ts): S2.sec / S2.qeyd — S2's ask / answer turn with a pictured stranger (act.partner) standing in
// a place; the act is a card to give (pick) or a line to fill (note).
Object.assign(SCREEN_RULES, { 'S2.sec': t => s2ModeProblems('S2.sec', t), 'S2.qeyd': t => s2ModeProblems('S2.qeyd', t) });
/** Letters only, one case (S2Act noteLetters). */
const noteLetters = v => String(v ?? '').toUpperCase().replace(/[^\p{L}]/gu, '');
function s2ModeProblems(mode, t0) {
  if (t0.type !== 'voice') return [`${mode} = voice`];
  const t = resolveNames(t0);
  const out = [];
  const a = t.act;
  if (!a) return [`${mode}-da act yoxdur`];
  // A pictured stranger (one face, one person): their picture, its own voice on every line, a mouth timeline for each.
  if (t0.replyBy || t0.speaker) out.push(`${mode}: şəkildəki adsız tanış danışır — replyBy / speaker olmur`);
  const voice = a.partner && GIVE_ART_VOICE[a.partner.art];
  if (!voice || !/^stranger/.test(voice)) out.push(`${mode}: act.partner şəkli (bun / cafeman / glasses) yoxdur`);
  else if (t0.voice !== voice) out.push(`${mode}: səs şəklin öz səsi deyil (${t0.voice ?? 'yoxdur'} ≠ ${voice})`);
  if (!a.partner?.label?.trim()) out.push(`${mode}: act.partner.label yoxdur`);
  if (!a.place) out.push(`${mode}: act.place yoxdur`);
  if (t.audio || t.repeat || t.situation || t.reply || t.dialogue || a.tray) out.push(`${mode}: audio / repeat / situation / reply / dialogue / tray olmur (ilk sətir act.opener-dir)`);
  for (const k of ['answer', 'repair']) if (!a[k]?.trim()) out.push(`act.${k} yoxdur`);
  // An empty thanks is a silent smile (d3_c10, owner 19 Dec 2026); a missing one or only spaces is a mistake.
  if (typeof a.thanks !== 'string' || (a.thanks !== '' && !a.thanks.trim())) out.push('act.thanks yoxdur (səssiz gülüş üçün boş sətir)');
  for (const k of ['listen', 'prepare', 'done']) if (!a.steps?.[k]?.trim()) out.push(`act.steps.${k} yoxdur`);
  if (voice) for (const x of [a.opener, a.answer, a.thanks, a.repair].filter(Boolean)) {
    if (!voicedLines(t).some(l => l.text === x && l.role === voice)) out.push(`“${x}” ${voice} səsi ilə deyilmir`);
    if (!(SCENE_LIPS[voice] ?? []).includes(x)) out.push(`“${x}” lipsync-scene.json-da (${voice}) yoxdur — ağız tərpənməz`);
  }
  // The act follows the answer: the card the answer names (and no other), or the letters the answer spells.
  let secret = '';
  if (mode === 'S2.sec') {
    const p = a.pick, opts = (p?.options ?? []).map(o => resolveNames(o));
    if (!p) out.push('S2.sec: act.pick yoxdur');
    else {
      secret = resolveNames(p.right);
      if (opts.length < 3 || opts.length > 4 || new Set(opts).size !== opts.length) out.push('S2.sec: 3–4 fərqli kart');
      if (!opts.includes(secret)) out.push('S2.sec: düz kart seçimlərin arasında deyil');
      const named = opts.filter(o => new RegExp(`\\b${o}\\b`, 'iu').test(a.answer));
      if (named.length !== 1 || named[0] !== secret) out.push(`S2.sec: cavab (“${a.answer}”) yalnız düz kartı adlandırmalıdır (${named.join(', ') || 'heç birini'})`);
    }
  } else {
    const n = a.note;
    if (!n?.label?.trim() || !noteLetters(n?.answer)) out.push('S2.qeyd: act.note (label, answer) yoxdur');
    else {
      secret = n.answer;
      const said = a.answer.replace(/^It's\s*/i, '').replace(/[.!?]+$/, '');
      if (!/^(?:\p{L}-)+\p{L}$/u.test(said) || noteLetters(said) !== noteLetters(n.answer)) out.push(`S2.qeyd: cavab (“${a.answer}”) qeydin hərflərini (${n.answer}) demir`);
    }
  }
  // Nothing on the screen before the act gives the answer away: the task text, the hint, the step lines, the partner's
  // label (“Yeni tanış”, never her name), and the first line said before the question (S2.sec: never the name).
  const shown = [t.prompt, t.hint, a.steps?.listen, a.steps?.prepare, a.partner?.label].join(' ').toLowerCase();
  for (const x of [a.answer, ...t.rule.answers, secret].filter(Boolean)) if (shown.includes(x.toLowerCase().replace(/[.!?]+$/, ''))) out.push(`ekran mətni cavabı verir: “${x}”`);
  const spelled = a.answer.replace(/^It's\s*/i, '').replace(/[.!?]+$/, '');
  if (a.opener && secret && (mode === 'S2.sec' ? a.opener.toLowerCase().includes(secret.toLowerCase()) : a.opener.includes(spelled)))
    out.push(`act.opener cavabı verir: “${a.opener}”`);
  for (const x of t.rule.answers) { const g = L.gradeText(t, x, false, {}); if (g.status !== 'correct') out.push(`nümunə “${x}” düz sayılmır (${g.status})`); }
  return out;
}
/** W1.cavab / W1.qaralama: a written reply to a TEXT message in a chat (no voice message, nothing heard first). */
function w1TextProblems(mode, t0) {
  if (t0.type !== 'write') return [`${mode} = write`];
  const t = resolveNames(t0);
  const out = [];
  if (t.audio || t.heard) out.push(`${mode}-də səsli mesaj olmaz — tərəfin mesajı mətndir (chat.lines)`);
  if (!t.chat?.partner || !t.chat.from) out.push(`${mode}-də söhbət (chat: partner, from) yoxdur`);
  else if (!t.chat.lines.length || t.chat.lines[t.chat.lines.length - 1].from !== t.chat.from) out.push(`${mode}: çatın son mesajı tərəfindir (chat.lines)`);
  if (t.tiles || t.keypad || t.letters || t.photo) out.push(`${mode}-də kafel / klaviş / hərf / şəkil olmaz — cavab yazılır`);
  if (mode === 'W1.cavab' && t.draft) out.push('W1.cavab-da qaralama olmaz (W1.qaralama)');
  if (!t.rule?.answers?.length) return [...out, `${mode}-də nümunə cavab (rule.answers) yoxdur`];
  for (const a of t.rule.answers) { const g = L.gradeText(t, a, false, { partial: true }); if (g.status !== 'correct') out.push(`nümunə “${a}” düz sayılmır (${g.status})`); }
  for (const a of t.rule.answers) if (t.prompt.toLowerCase().includes(a.toLowerCase().replace(/[.!?]+$/, ''))) out.push(`tapşırıq mətni cavabı verir: “${a}”`);
  if (t.parts) for (const a of t.rule.answers) if (L.situationParts(t, a).some(x => !x.done)) out.push(`parts: nümunə “${a}” bütün hissələri ödəmir`);
  return out;
}
/** S2 “Soruş və hazırla”: who likes what may be added to their drink (the canon, MENTIQ_AUDITI_18DEK.md 2C): Tessa does
 *  not like milk, İlora does not like sugar. A new S2 card adds its pair here; the answer must follow it. */
const S2_CANON = { F: { milk: false }, G: { sugar: false } };
/** Owner 18 Dec 2026 §4: the right act is not always “add nothing” — once there are enough S2 cards, some must be yes. */
const S2_MIN_FOR_MIX = 4;
// W1.sesli (pilot): only how the card is drawn changes — every content field is the old card's, word for word.
const CONTENT_KEYS = ['title', 'why', 'prompt', 'audio', 'placeholder', 'rule', 'hint', 'variants', 'speaker', 'heard'];
// The ONLY text changes the owner approved (16 Dec 2026, decision c): the wrong-answer lines no longer hand over “And
// you?”. Per task: new line → the old line it replaces. Any other difference still fails.
const APPROVED_SHORTS = {
  d4_c09: { 'Əvvəlcə öz halını de.': 'Halını da de.', 'Öz halını de, sonra onun da halını soruş.': 'Halını de və “And you?” soruş.' },
  // S1 (owner, 17 Dec 2026): the same decision as d4_c09 — the line no longer hands over “And you?”.
  d4_c10: { 'Öz halını de, sonra onun da halını soruş.': 'Halını de və “And you?” soruş.' },
};
// The ONLY explanation reasons changed (owner, 18 Dec 2026: one face, one person — the neighbour's face is Nora): per
// task, new reason → the old reason it replaces.
const APPROVED_REASONS = {
  d4_c09: { 'Nora soruşdu, sən cavab verib eyni sualı ona qaytarırsan.': 'Qonşun soruşdu, sən cavab verib eyni sualı ona qaytarırsan.' },
};
// S1 (owner's S1 task, 17 Dec 2026): the task text is new (situation, no answer in it); the situation, the partner's
// reaction and the channel are new fields; `voice` is the pictured partner's own voice (speakScene strangerVoice —
// owner 18 Dec 2026: “Kafe işçisi” has no man's word, so the picture says who speaks; sceneProblems checks it against
// the picture). Everything else is the old card's.
const S1_NEW_TEXT = ['prompt'], S1_NEW_KEYS = ['situation', 'reply', 'channel', 'voice'];
// S3 (owner's task, 17 Dec 2026): the talk is new (the turns, the goodbye) and so are its task text and “why”; the first
// turn inside it must still be the old card word for word (checked below), everything else is the old card's.
const S3_NEW_TEXT = ['prompt', 'why'], S3_NEW_KEYS = ['dialogue', 'voice'];
// NEW_CONTENT (owner, 18 Dec 2026, Faza 1 — FAZA1_PILOT_PLANI §0.2): the ONLY overrides whose task is new — the task
// type changes (choice → write, match → drag, …) or the old card's content cannot carry the new screen. For these ids
// the word-for-word rule below (sameContentProblems) does not apply: the screen's own rule (SCREEN_RULES) and the
// AGENTS 13 content review replace it. Every other override keeps the old card's type, and a W1 / S1 / S3 override keeps
// its content word for word. Per id: why its content is new and who approved it. An entry with no override fails.
const NEW_CONTENT = {
  d4_c02: 'R1.kime (owner, 16 Dec 2026, CODEX_MUZAKIRE_R1.md): the match card becomes notes handed to guests (drag + guests).',
  d4_c06: 'W1.cavab (owner, 18 Dec 2026, Faza 1 — FAZA1_PILOT_PLANI §1): the gap choice “I ___ fine” becomes a written reply to Lamir.',
  d4_p1: 'W1.cavab (owner, 18 Dec 2026, Faza 1 — FAZA1_PILOT_PLANI §2): the pool choice “Cavab ver” becomes a written reply.',
  d4_p2: 'W1.qaralama (owner, 18 Dec 2026, Faza 1 — FAZA1_PILOT_PLANI §2): the pool gap “And ___?” becomes a draft to fix.',
  u6d6_c06: 'W1.qaralama (owner, 18 Dec 2026, Faza 1 — FAZA1_PILOT_PLANI §1): the choice “I have full” becomes a draft to fix.',
  // Same type, a screen with no word-for-word rule (Opus review, 18 Dec 2026): listed so every new content is named here.
  d4_c05: 'L1.kime (owner, 16 Dec 2026, mockup v3/L1.html): the choice card “Dinlə və anla” becomes giving tea / water to the one who asked (choice + give).',
  d4_c07: 'R1.cavabsiz (owner, 16 Dec 2026, mockup v3/R1.html R1_20): the choice card becomes the unanswered message in the course chat.',
  u6d8_c10: 'R1.son (owner approved Faza 2, 19 Dec 2026 — FAZA2_ISBOLGUSU §2 B): the match “Söhbəti sırala” becomes Tessa’s changed order put on the tray (choice + lastPick).',
  d8_c13: 'R1.hara (owner approved Faza 2, 19 Dec 2026 — FAZA2_ISBOLGUSU §2 B): the match card “Cavab cütü” becomes a reply put under the comment it answers (choice + chatPick.post).',
  d4_p3: 'L1.kime pool (owner, 18 Dec 2026, Faza 1 — FAZA1_PILOT_PLANI §2): the d4_c05 skill in the course lounge, another order and target.',
  d4_c08: 'S1.novbe (owner, 18 Dec 2026, Faza 1 — FAZA1_PILOT_PLANI §1): the “Dinlə və təkrarla” drill becomes your turn after two people talk.',
  u6d5_c08: 'L1.hazirla (owner, 18 Dec 2026, Faza 1 — FAZA1_PILOT_PLANI §1): the dialog gap becomes a heard order put on the tray.',
  // Faza 3 d5–d6 (owner, 19 Dec 2026: Faza 3 approved; BUTUN_640_TAPSIRIQ_XERITESI / POOL_VE_REVIEW_XERITESI proposals).
  d5_c06: 'R1.kime (Faza 3, owner 19 Dec 2026): the meaning match becomes İlora’s notes to the guests (thanks → You’re welcome).',
  d5_c07: 'L1.kime (Faza 3, owner 19 Dec 2026): the choice “Cavabı seç” becomes giving tea to the helper — the one who answers the thanks.',
  d5_c13: 'R1.cavabsiz (Faza 3, owner 19 Dec 2026): the reply-pair match becomes the unanswered thanks in the course chat.',
  d5_p1: 'W1.cavab pool (Faza 3, owner 19 Dec 2026): the choice “Nə deyirsən?” becomes a written thanks.',
  d5_p2: 'W1.sesli pool (Faza 3, owner 19 Dec 2026): the choice “Cavab ver” becomes a written reply to İlora’s voice message.',
  d5_p3: 'W1.qaralama pool (Faza 3, owner 19 Dec 2026): the gap “Thank ___!” becomes a draft to fix.',
  d6_c02: 'L1.kime (Faza 3, owner 19 Dec 2026): the recall match becomes giving the last tea to the one who asks (please).',
  d6_c06: 'R1.kime (Faza 3, owner 19 Dec 2026): the scene choice becomes İlora’s notes (Excuse me + name, No problem, Hello).',
  d6_c08: 'R1.cavabsiz (Faza 3, owner 19 Dec 2026): the gap choice becomes the unanswered apology in the course chat.',
  d6_p3: 'R1.cavabsiz pool (Faza 3, owner 19 Dec 2026): the choice “Cavab ver” becomes the unanswered thanks in the course chat.',
  // Faza 3 (owner, 19 Dec 2026), Bölmə 1 d7–d8 (unit1_d7d8.ts): new content on the existing modes; AGENTS 13 review.
  d7_c08: 'W1.cavab (owner, 19 Dec 2026, Faza 3): the gap choice “I ___ understand” becomes a written reply to an emoji message.',
  d8_c04: 'W1.sesli (owner, 19 Dec 2026, Faza 3): the gap choice “I’m fine, ___” becomes a written reply to a voice message.',
  d8_c05: 'L1.kime (owner, 19 Dec 2026, Faza 3): the match “Kim nə dedi?” becomes giving tea / water to the one who says Excuse me.',
  d8_c06: 'R1.kime (owner, 19 Dec 2026, Faza 3): the “Səhnədə tap” choice becomes cards handed to arriving / leaving guests.',
  d8_c08: 'R1.cavabsiz (owner, 19 Dec 2026, Faza 3): the order card becomes the unanswered question in a chat.',
  d8_p1: 'W1.cavab pool (owner, 19 Dec 2026, Faza 3): the choice “Sən də soruş” becomes a written reply that asks back.',
  u6d2_c07: 'S2.hazirla (owner, 17 Dec 2026, v3/S2_plan.md): the choice card becomes a spoken question and an act (voice + act).',
  // Faza 2 paket C (owner approved Faza 2, 19 Dec 2026; CSV BUTUN_640_TAPSIRIQ_XERITESI) — wait in SCREENS_WAITING.
  d7_c13: 'S3.temir (Faza 2 C, 19 Dec 2026): “İndi başa düşdün” becomes a fast line, a repair (or a direct answer) and the old card as turn 2.',
  d1_c11b: 'S3.baslat (Faza 2 C, 19 Dec 2026): “Sağollaşmanı sən başlat” becomes a talk the learner opens and closes; the old card is turn 2.',
  u2d3a_c04: 'S1.sekil (Faza 2 C, 19 Dec 2026): matching letters to their readings becomes reading a code card out on a phone call (match → voice).',
  u2d3a_c12: 'L1.ferq (Faza 2 package A; waits in SCREENS_WAITING): the same audio, rule and explanations; the letter options become the cars of a train (train_3cars), the learner taps the car the announcement names.',
  u2d1a_c05: 'L1.qerar (Faza 2 package A; waits in SCREENS_WAITING): the same audio, rule and explanations; the number options become the buttons of a real lift panel (lift_interior, 0–3), so “zero” and its explanation are new.',
  d5_c02: 'L1.tap table (Faza 2 package A; waits in SCREENS_WAITING): the same skill (How are you? = halını soruşur); three people at the table each say a line in their own voice and the learner taps the one who asks.',
  d1_c07b: 'L1.qeyd (Faza 2 package A, owner approved Faza 2 on 19 Dec 2026; waits in SCREENS_WAITING): the same audio, rule and explanations; the task line becomes a video whose subtitle the learner writes.',
  d3_c05: 'L1.tap (Faza 2 package A, owner approved Faza 2 on 19 Dec 2026; waits in SCREENS_WAITING): the written gap “What’s ___ name?” becomes tapping, by ear, the voice message that asks your name.',
  // Faza 2 W1 (owner approved coding 19 Dec 2026, FAZA2_ISBOLGUSU; CSV plan; waiting — SCREENS_WAITING):
  d1_c04: 'W1.ilk (Faza 2): the reply to a 👋 becomes the first message in an empty chat; review in the course group chat.',
  d1_c10: 'W1.iki (Faza 2): the two-message thread on the W1 screen; new task text and time pills, review with Lamir, order kind.',
  d2_c03: 'W1.sekil (Faza 2): the choice “Düzgün cümləni seç” becomes a caption the learner writes under their picture (write + photo).',
  u2d5_c05: 'W1.forma (Faza 2): the registration form on the W1 screen, stamped when right; new task text; review swap = meaning.',
  u3d5a_c10: 'W1.xeber (Faza 2): the word tiles become a written message passing a group-chat line on (I’m → She’s) to Lamir.',
  // Faza 3 (owner, 19 Dec 2026 — Bölmə 1 onto the existing modes; group d1–d3, unit1_d1d3.ts):
  d1_c07a: 'S1.basla (owner, 19 Dec 2026, Faza 3): the choice “Oxu və seç” becomes saying goodbye first to Lamir face to face.',
  d1_p2: 'S1.basla pool (owner, 19 Dec 2026, Faza 3): the choice “Nə deyirsən?” becomes saying it first, face to face.',
  d3_c13: 'R1.cavabsiz (owner, 19 Dec 2026, Faza 3): the match card becomes the unanswered message in the course chat.',
  d3_p2: 'W1.sesli pool (owner, 19 Dec 2026, Faza 3): the choice “Cavab ver” becomes Nora’s voice message answered in writing.',
  // Faza 2 paket E (owner approved Faza 2 coding, 19 Dec 2026; FAZA2_ISBOLGUSU §2): the old voice card's rule, hint and
  // explanations stay word for word; the partner now answers and the learner acts on it. Waits in SCREENS_WAITING.
  d3_c10: 'S2.sec (Faza 2, 19 Dec 2026, FAZA2_ISBOLGUSU §2): the name question is answered and the right name card given (voice + act.pick).',
  // Faza 5 B (L1, S) — owner, 19 Dec 2026: Bölmə 3 tasks on the existing modes start now (src/data/screens/unit3_b.ts).
  b3_d4_p2: 'S1.cavab pool (Faza 5 B, owner 19 Dec 2026; waits in SCREENS_WAITING): the choice “Cavab ver” becomes answering the woman with glasses face to face (u3d4_c07’s rule and explanations).',
  // Faza 5 A (W1, R1) — Bölmə 3 (owner, 19 Dec 2026: start the tasks that move with the existing modes; unit3_a.ts;
  // waits in SCREENS_WAITING). AGENTS 13 review before release.
  u3d1_c08: 'Faza 5 A, W1.qaralama: the gap choice from / at / is becomes the learner’s drafted reply “I’m at Baku.” to fix.',
  u3d2b_c03: 'Faza 5 A, W1.ilk: the gap “I’m from ___ UK.” becomes a role-play first message in a group chat.',
  u3d2b_c05: 'Faza 5 A, W1.qaralama: the option choice (the England) becomes a drafted role-play reply to fix.',
  u3d2a_c16: 'Faza 5 A, R1.cavabsiz: the reply-pair match becomes the unanswered question in the hostel group chat.',
  u3d3a_c05: 'Faza 5 A, W1.qaralama: the gap “I’m from Turkey. I’m ___.” becomes a draft with the country in the nationality’s place.',
  u3d3a_c07: 'Faza 5 A, R1.kime: the meaning match becomes your reply cards (nationality / country / greeting) handed to three guests.',
  u3d3a_c12: 'Faza 5 A, R1.cavabsiz: the order card becomes the unanswered “And you?” in the hostel group chat.',
  u3d4_c14: 'Faza 5 A, R1.kime: the meaning match becomes reply cards (Yes / No, I’m not / the place / I’m fine) for three people; Ali only asks how you are.',
  u3d5b_c06: 'Faza 5 A, W1.ilk: the word tiles become a typed first message asking İlora “Is he from Russia?”.',
  u3d5b_c15: 'Faza 5 A, R1.cavabsiz: the meaning match becomes the unanswered he / she question in the kitchen chat.',
  u3d6_c13: 'Faza 5 A, W1.iki: the old two fields on the W1 screen; the order mistake gets kind order; the review gets its own thread.',
  u3d7_c05: 'Faza 5 A, W1.ilk: the word tiles become a typed first message “Do you speak Russian?” to Lamir.',
  u3d7_c07: 'Faza 5 A, R1.cavabsiz: the reply-pair match becomes the unanswered Do-question at the language table chat.',
  u3d7_c11: 'Faza 5 A, W1.qaralama: the gap “No, I ___.” becomes a drafted “No, I’m not.” for a Do-question to fix.',
  u3d7_c13: 'Faza 5 A, R1.kime: the order card becomes reply cards (Yes, I do / A little / No, I don’t / Hello / Bye) for three people; Ali only comes or goes.',
  u3d8_c11: 'Faza 5 A, R1.cavabsiz: the reply-pair match becomes the unanswered question in the party chat.',
  b3_d1_p1: 'Faza 5 A, W1.cavab pool: the old pool choice becomes a written reply in a chat (POOL_VE_REVIEW_XERITESI).',
  b3_d1_p2: 'Faza 5 A, W1.cavab pool: the old pool choice becomes a written reply in a chat (POOL_VE_REVIEW_XERITESI).',
  b3_d4_p1: 'Faza 5 A, W1.cavab pool: the old pool choice becomes a written reply in a chat (POOL_VE_REVIEW_XERITESI).',
  b3_d4_p3: 'Faza 5 A, W1.cavab pool: the old pool choice becomes a written reply in a chat (POOL_VE_REVIEW_XERITESI).',
  b3_d6_p1: 'Faza 5 A, W1.cavab pool: the old pool choice becomes a written reply in a chat (POOL_VE_REVIEW_XERITESI).',
  b3_d7_p1: 'Faza 5 A, W1.cavab pool: the old pool choice becomes a written reply in a chat (POOL_VE_REVIEW_XERITESI).',
  b3_d7_p2: 'Faza 5 A, W1.qaralama pool: the old pool choice becomes a written reply in a chat (POOL_VE_REVIEW_XERITESI).',
  b3_d8_p1: 'Faza 5 A, W1.cavab pool: the old pool choice becomes a written reply in a chat (POOL_VE_REVIEW_XERITESI).',
  // Faza 4 G1 (W1) (owner approved Faza 4 coding, 19 Dec 2026 — faza4/HAZIRLIQ.md; waits in SCREENS_WAITING):
  u2d1b_c09: 'W1.cavab (Faza 4 G1): the counting match becomes the next three numbers written in a course group chat game.',
  u2d7a_c09: 'W1.cavab (Faza 4 G1): the counting match becomes the next rep number written in the gym group chat.',
  u2d3b_c17: 'W1.sesli (Faza 4 G1): the seat choice D7 / C7 / G7 becomes the seat heard in Nora’s voice message, written back (hearing kinds).',
  u2d6_c12: 'W1.forma (Faza 4 G1): the office form on the W1 screen as the u2d5_c05 pilot; an email with at / dot is a spelling mistake.',
  u2d8_c10: 'W1.forma (Faza 4 G1): the course / gym form on the W1 screen as the u2d5_c05 pilot; age and email slips get their kinds.',
  u2d2_c13: 'W1.iki (Faza 4 G1): the two-message thread (ask the number, check it) with Lamir / İlora; order kind.',
  b2_d2_p2: 'W1.cavab pool (Faza 4 G1): the choice “Təsdiq et” becomes a written confirmation to İlora / Lamir.',
  b2_d5_p3: 'W1.cavab pool (Faza 4 G1): the choice “Nə soruşursan?” becomes a written last-name / first-name question.',
  b2_d6_p1: 'W1.sesli pool (Faza 4 G1): the email choice becomes the address heard in a voice message, written back.',
  b2_d6_p2: 'W1.ilk pool (Faza 4 G1): the choice “Nə soruşursan?” becomes the first message asking Lamir / İlora for the email.',
  b2_d8_p2: 'W1.ilk pool (Faza 4 G1): the choice “Hansı sual?” becomes the first message asking for the form’s empty box.',
  u2d1b_c11: 'W1.ilk (Faza 4 G1): the number written in words becomes the first message telling İlora / Lamir which bus to take.',
  // Faza 6 (existing material)
  u4d6_c12: 'W1.forma (Faza 6, owner 19 Dec 2026): the guest list on the W1 screen as the u2d5_c05 pilot; age slips with have / years get their kinds.',
  u4d5_c12: 'W1.iki (Faza 6, owner 19 Dec 2026): the two-message thread with Lamir / the new course mate (recorded lines); the question before the fact is the order kind.',
  b4_d4_p1: 'W1.cavab pool (Faza 6, owner 19 Dec 2026): the choice “Cavab ver” becomes a written Yes, it is. to Tessa / İlora about the photo.',
  b4_d4_p3: 'W1.ilk pool (Faza 6, owner 19 Dec 2026): the choice “Nə soruşursan?” becomes the first message asking Tessa / Lamir who is in the photo.',
  b4_d5_p2: 'W1.cavab pool (Faza 6, owner 19 Dec 2026): the choice “Ailəni say” becomes a written reply to Tessa / Lamir: one person you have, one you do not.',
  b4_d6_p2: 'W1.sesli pool (Faza 6, owner 19 Dec 2026): the choice “Yaşı de” becomes the age written back to a voice message (course mate / Lamir).',
  // Faza 4 G3 (L1) (owner approved Faza 4 coding, 19 Dec 2026; HAZIRLIQ §1; waits in SCREENS_WAITING):
  u2d1a_c07: 'L1.qeyd: the keypad “Nömrəni yığ” becomes the subtitle of the colleague’s / Nora’s video (same audio and explanations).',
  u2d2_c08: 'L1.qeyd: the keypad becomes a video subtitle; digits may be spaced (055 281 40 96).',
  u2d3b_c05: 'L1.qeyd: the letter tiles become a video subtitle (letters may be spaced).',
  u2d4_c11: 'L1.qeyd: the spelled surname is written as a video subtitle (same rule and explanations).',
  u2d5_c11: 'L1.qeyd: the spelled surname is written as a video subtitle (same rule and explanations).',
  u2d6_c14: 'L1.qeyd: the address end is written as a video subtitle (same rule and explanations).',
  u2d6_c09: 'L1.qeyd: the spelled e-mail address is written as a video subtitle (same rule and explanations).',
  u2d7a_c14: 'L1.qeyd: the letter tiles become a video subtitle (letters may be spaced).',
  u2d8_c04: 'L1.qeyd: the letter tiles become a video subtitle (letters may be spaced).',
  u2d8_c06: 'L1.qeyd: the keypad becomes a video subtitle; digits may be spaced.',
  u2d3a_c14: 'L1.qeyd pool: the letter tiles become a video subtitle (letters may be spaced).',
  u2d3b_c14: 'L1.qeyd pool: the choice of three spellings becomes writing the heard letters as a subtitle (choice → write).',
  u2d2_c03: 'L1.tap table: “what does he want?” becomes tapping, by ear, the one who asks your phone number.',
  u2d2_c16: 'L1.tap table: “what is she doing?” becomes tapping the one who checks the number (review: the one who confirms it).',
  u2d6_c03: 'L1.tap table: “what does she want?” becomes tapping the one who asks for your e-mail.',
  u2d8_c03: 'L1.tap chat (review: table): “what does she ask?” becomes tapping the voice message that asks your last name.',
  u2d3a_c15: 'L1.ferq pool: the letter-reading match becomes the train car the announcement names (match → choice).',
  u2d3b_c13: 'L1.ferq pool: the same audio and explanations; the letter options become the train’s cars.',
  u2d1b_c07: 'L1.qeyd: the keypad becomes a video subtitle at the office / course (a table pose cannot stand at the bus stop, AGENTS 25).',
  u2d3c_c05: 'L1.qeyd: the letter tiles become a video subtitle (airport codes said in a café / office video).',
  u2d4_c05: 'L1.qeyd: the letter tiles become a video subtitle (a spelled city).',
  u2d7a_c05: 'L1.qeyd: the keypad becomes a video subtitle (a locker / door code said in a video).',
  u2d7b_c05: 'L1.qeyd: the keypad becomes a video subtitle (thirty / thirteen code said in a video).',
  u2d3a_c06: 'L1.qeyd: the letter tiles become a video subtitle (a TV channel said in a video).',
  u2d3b_c15: 'L1.qeyd: the letter tiles become a video subtitle (a news channel said in a video).',
  u2d5_c15: 'L1.tap table (coordinator 19 Dec 2026, instead of L1.kime): tapping who greets the man (Mr.) / the woman (Ms.) teacher.',
  u2d7a_c12: 'L1.tap on a picture: the scene list “Səhnədə tap” becomes tapping your locker on the real lockers (bg_gym_lockers).',
  u2d7b_c07: 'L1.ferq on the lockers: the sequence choice becomes one -teen / -ty locker number heard and tapped.',
  u2d7b_c15: 'L1.tap on a picture: the number choice becomes tapping your numbered mat (mats_numbered_blank_4).',
  u2d3b_c07: 'L1.tap on a picture: the scene list becomes tapping your gate on the airport picture (bg_airport_board).',
  // Faza 4 G4 (S) (owner approved Faza 4 coding, 19 Dec 2026; HAZIRLIQ §1): Bölmə 2 choice cards onto approved S1 modes.
  u2d3b_c11: 'S1.sekil (Faza 4, 19 Dec 2026, CSV): hearing a brand spelled becomes saying it from a card on a call to Lamir (choice → voice).',
  u2d4_c03: 'S1.cavab (Faza 4, 19 Dec 2026, CSV): understanding “How do you spell it?” becomes answering it with the letters (choice → voice).',
  u2d3b_c16: 'S1.sekil (Faza 4, 19 Dec 2026, CSV): matching letters to readings becomes saying a door code from a card on a call to Lamir (match → voice).',
  b2_d6_p3: 'S1.cavab pool (Faza 4, 19 Dec 2026, CSV): choosing the missing “at” becomes saying your own email to Nora (choice → voice).',
};
/** W1 / S1 / S3 screens whose override keeps the old card's content (sameContentProblems): free text fields, new keys. */
const SAME_CONTENT = { 'W1.sesli': [[], []], 'W1.cavab': [[], []], 'W1.qaralama': [[], []], 'S1.cavab': [S1_NEW_TEXT, S1_NEW_KEYS], 'S1.basla': [S1_NEW_TEXT, S1_NEW_KEYS], 'S3.budaq': [S3_NEW_TEXT, S3_NEW_KEYS] };
// ── Faza 2 paket C (S1 / S3 modes, docs/ekran-v2/FAZA2_ISBOLGUSU.md §2) ──
/** A learner's own fact in a model answer: the rule's free slot ([ad], [yaş] …) — any real value is right. */
const OWN_SLOT = /\[[^\]]+\]/;
Object.assign(SCREEN_RULES, {
  // S1.ozun “Özün haqqında”: the partner speaks first, the learner tells a true fact about themself (any name, age …).
  // Every model answer and Kömək example carries the free slot, and two different real values fill it right.
  'S1.ozun'(t0) {
    if (t0.type !== 'voice') return ['S1.ozun = voice'];
    const t = resolveNames(t0);
    const out = [];
    if (!t.audio) out.push('S1.ozun-da tərəf əvvəl danışır (audio yoxdur)');
    if (t.overheard || t.dialogue || t.act) out.push('S1.ozun: overheard / dialogue / act olmaz');
    if (!['G', 'B'].includes(t.speaker)) out.push('S1.ozun: tərəf personajdır (speaker), adı datada yazılır');
    for (const a of [...t.rule.answers, ...(t.situation?.samples ?? [])]) {
      if (!OWN_SLOT.test(a)) { out.push(`S1.ozun: “${a}” öyrənənin öz faktı deyil (boş yer [..] yoxdur)`); continue; }
      for (const v of ['Leyla', 'Kamran']) { const x = a.replace(OWN_SLOT, v); if (L.gradeText(t, x, true, {}).status !== 'correct') out.push(`S1.ozun: “${x}” düz sayılmır — hər real dəyər düz olmalıdır`); }
    }
    // The task text never hands over the answer's frame (AGENTS 21): “Hello! I'm” in the prompt is the answer without the name.
    for (const a of [...t.rule.answers, ...(t.situation?.samples ?? [])]) { const frame = a.split(OWN_SLOT)[0].trim().toLowerCase(); if (frame && t.prompt.toLowerCase().includes(frame)) out.push(`tapşırıq mətni cavabı verir: “${a}”`); }
    // The shared S1 checks grade the examples: with the slot filled (the learner says a real name, never “[ad]”).
    const fill = x => x.replace(OWN_SLOT, 'Leyla');
    const tf = { ...t, rule: { ...t.rule, answers: t.rule.answers.map(fill) }, ...(t.situation ? { situation: { ...t.situation, samples: (t.situation.samples ?? []).map(fill) } } : {}) };
    return [...out, ...s1Common(t0, tf, 'S1.ozun')];
  },
  // S1.sekil “Şəkildən de”: a picture only the learner has (shown, a library prop with marks in its boxes) on a phone call
  // with a named character; the learner reads the marks out. The task text never lists them (the picture does), the
  // marks fit the picture's boxes, the order matters (a code), and the partner thanks them in their own voice.
  'S1.sekil'(t0) {
    if (t0.type !== 'voice') return ['S1.sekil = voice'];
    const t = resolveNames(t0);
    const out = [];
    if (!t.audio) out.push('S1.sekil-də tərəf əvvəl danışır (audio yoxdur)');
    if (t.overheard || t.dialogue || t.act) out.push('S1.sekil: overheard / dialogue / act olmaz');
    if (!['G', 'B'].includes(t.speaker)) out.push('S1.sekil: tərəf personajdır (speaker), adı datada yazılır');
    if (t.channel !== 'phone') out.push('S1.sekil: tərəf şəkli görmür — zəng kanalı (phone)');
    if (!t.reply) out.push('S1.sekil: tərəf təşəkkür edir (reply)');
    const sh = t.shown;
    if (!sh || sh.art !== 'codeCard') return [...out, 'S1.sekil: shown (codeCard) yoxdur'];
    if (!sh.marks.length || sh.marks.length > 4 || sh.marks.some(m => !/^[A-Z0-9]$/.test(m))) out.push('S1.sekil: kod kartında 1–4 xanaya bir hərf / rəqəm');
    const marks = sh.marks.join(', ');
    if (L.gradeText(t, `${marks}.`, true, {}).status !== 'correct') out.push(`S1.sekil: kartdakı “${marks}” düz sayılmır`);
    if (sh.marks.length > 1 && L.gradeText(t, `${[...sh.marks].reverse().join(', ')}.`, true, {}).status === 'correct') out.push('S1.sekil: başqa sıra düz sayılır (kodun sırası var)');
    const words = (t.prompt + ' ' + (t.hint ?? '')).split(/[^A-Za-z]+/);
    if (sh.marks.length > 1 && sh.marks.every(m => words.includes(m))) out.push('tapşırıq mətni / ipucu kodu verir');
    return [...out, ...s1Common(t0, t, 'S1.sekil')];
  },
});
/** S3 with a character as the partner (S3.temir, S3.baslat): the shared talk rules — İlora or Lamir named in the data, every
 *  partner line in their voice, the dialogue valid, each turn's examples right and never handed over. */
function s3CharTalk(mode, t0) {
  if (t0.type !== 'voice') return [`${mode} = voice`];
  const t = resolveNames(t0);
  const out = [];
  const dl = t.dialogue;
  if (!dl) return [`${mode}-da dialogue yoxdur`];
  if (t.repeat || t.situation || t.reply) out.push(`${mode}: repeat / situation / reply olmur (dialoq özü aparır)`);
  if (!['G', 'B'].includes(t0.speaker)) out.push(`${mode}: tərəf personajdır (speaker G / B), datada yazılır`);
  const steps = dl.steps;
  const spec = { turns: steps.map(st => (st.kind === 'partner' ? { kind: 'partner', speaker: 'P', text: st.text, branches: st.branches, onlyBranch: st.onlyBranch } : { kind: 'learner', id: st.id, skipOn: st.skipOn })) };
  out.push(...D.validateDialogue(spec).map(e => `dialoq: ${e}`));
  if (!dl.role?.name?.trim() || !dl.role?.mood?.trim() || !dl.role?.reason?.trim()) out.push('rol kartı: ad, əhval və səbəb lazımdır');
  // Who speaks (AGENTS 22): every partner line in the named character's own voice.
  const want = roleOfWho(t0.speaker, '');
  const roles = new Set(voicedLines(t).map(l => l.role));
  if (roles.size !== 1 || !roles.has(want)) out.push(`${mode}: tərəfin bütün sətirləri ${want} səsi ilə (${[...roles].join(', ')})`);
  const named = new Set();
  for (const st of steps) {
    if (st.kind === 'partner') continue;
    Object.keys(st.tags ?? {}).forEach(k => named.add(k));
    const tt = { ...t, rule: st.rule, variants: st.variants, situation: { who: '', samples: st.samples, parts: st.parts ?? [] } };
    if (!st.samples?.length) out.push(`${st.id}: Kömək nümunəsi yoxdur`);
    for (const x of [...(st.samples ?? []), ...st.rule.answers]) { const g = L.gradeText(tt, x, true, {}); if (g.status !== 'correct') out.push(`${st.id}: nümunə “${x}” düz sayılmır (${g.status})`); }
    for (const p of st.parts ?? []) { try { new RegExp(p.pattern, 'iu'); } catch { out.push(`${st.id}: parts “${p.pattern}” regex deyil`); } }
    if (st.parts) for (const x of st.samples) if (L.situationParts(tt, x).some(q => !q.done)) out.push(`${st.id}: nümunə “${x}” bütün hissələri ödəmir`);
    for (const [k, re] of Object.entries(st.tags ?? {})) { try { new RegExp(re, 'iu'); } catch { out.push(`${st.id}: teq ${k} regex deyil`); } }
    for (const a of [...st.samples, ...st.rule.answers]) {
      if ((st.hint ?? '').toLowerCase().includes(a.toLowerCase().replace(/[.!?]+$/, ''))) out.push(`${st.id}: ipucu cavabı verir: “${a}”`);
      if (t.prompt.toLowerCase().includes(a.toLowerCase().replace(/[.!?]+$/, ''))) out.push(`tapşırıq mətni cavabı verir: “${a}”`);
    }
    if (!st.hint?.trim()) out.push(`${st.id}: ipucu yoxdur`);
  }
  for (const st of steps) for (const k of [...Object.keys(st.branches ?? {}), ...(st.skipOn ? [st.skipOn] : [])]) if (!named.has(k)) out.push(`budaq / skipOn “${k}” heç bir növbədə teq deyil`);
  return out;
}
const turnTask = (t, st) => ({ ...resolveNames(t), rule: st.rule, variants: st.variants, situation: { who: '', samples: st.samples, parts: st.parts ?? [] } });
Object.assign(SCREEN_RULES, {
  // S3.temir “Başa düşmədim”: the partner's first line is fast; turn 1 asks for it again (or answers at once — both right,
  // and the tags tell which); asked → the slow repeat, then the answer turn; answered → that turn is left out.
  'S3.temir'(t0) {
    const out = s3CharTalk('S3.temir', t0);
    const steps = t0.dialogue?.steps ?? [];
    if (steps[0]?.kind !== 'partner' || steps[0].text !== t0.audio) out.push('S3.temir: ilk sətir audio-dur (tərəf əvvəl danışır)');
    if (!(steps[0]?.rate > 0.85)) out.push('S3.temir: ilk sətir sürətlidir (rate > 0.85)');
    const repair = steps.find(st => st.kind === 'learner' && st.tags?.asked && st.tags?.answered);
    if (!repair) return [...out, 'S3.temir: təmir növbəsində asked / answered teqləri yoxdur'];
    const tt = turnTask(t0, repair);
    for (const x of ['Sorry? More slowly, please.', "I'm fine, thanks!"]) if (L.gradeText(tt, x, true, {}).status !== 'correct') out.push(`S3.temir: təmir növbəsində “${x}” düz sayılmır — xahiş də, birbaşa cavab da düzdür`);
    const slow = steps.find(st => st.kind === 'partner' && st.onlyBranch && st.branches?.asked);
    if (!slow || !(slow.rate < 0.8)) out.push('S3.temir: xahişdən sonra tərəf yavaş təkrarlayır (onlyBranch asked, rate < 0.8)');
    if (!steps.some(st => st.kind === 'learner' && st.skipOn === 'answered')) out.push('S3.temir: birbaşa cavabdan sonra cavab növbəsi buraxılır (skipOn answered)');
    return out;
  },
  // S3.baslat “Sən başlat”: nothing is heard before the learner's first turn (they open the talk); the last turn closes
  // it, with the role card's reason lit (time to go).
  'S3.baslat'(t0) {
    const out = s3CharTalk('S3.baslat', t0);
    const steps = t0.dialogue?.steps ?? [];
    if (t0.audio) out.push('S3.baslat: öyrənən başlayır — audio olmaz');
    if (steps[0]?.kind !== 'learner') out.push('S3.baslat: ilk addım öyrənənin növbəsidir');
    const turns = steps.filter(st => st.kind === 'learner');
    if (!turns[turns.length - 1]?.reasonLit) out.push('S3.baslat: son növbədə rol kartının səbəbi işıqlanır (vaxt bitdi)');
    return out;
  },
});
// S1.ozun keeps the old card's content; the named speaker (AGENTS 22) is the one new content key besides S1's.
SAME_CONTENT['S1.ozun'] = [[...S1_NEW_TEXT, 'speaker'], [...S1_NEW_KEYS, 'speaker']];
/** Canon (owner, 19 Dec 2026): Tessa appears only from Bölmə 4 — no 'F' and no 'friend' voice in Bölmə 1–3 overrides. */
function tessaCanonProblems(overrides) {
  const out = [];
  for (const [unit, list] of Object.entries(overrides)) if (Number(unit) <= 3) for (const [id, o] of Object.entries(list)) {
    const s = JSON.stringify(o);
    if (/"(?:speaker|replyBy|from|who)":"F"/.test(s) || /"voice":"friend"/.test(s) || /\{F[:}]/.test(s)) out.push(`${id}: Bölmə ${unit}-də Tessa (F / friend) — o yalnız Bölmə 4-dən görünür`);
  }
  return out;
}
/** The allow-list itself: every entry names a real override and says why (a stale entry would let a later override in). */
function newContentListProblems(allow, overrides) {
  const out = [];
  for (const [id, why] of Object.entries(allow)) {
    if (!Object.values(overrides).some(list => list[id])) out.push(`NEW_CONTENT ${id}: belə override yoxdur`);
    if (typeof why !== 'string' || !why.trim()) out.push(`NEW_CONTENT ${id}: səbəb (kim, nə vaxt təsdiqləyib) yazılmayıb`);
  }
  return out;
}
function sameContentProblems(id, o, old, free = [], extra = []) {
  const out = [];
  const backOne = v => {
    const x = APPROVED_SHORTS[id]?.[v.short] ? { ...v, short: APPROVED_SHORTS[id][v.short] } : v;
    return APPROVED_REASONS[id]?.[x.explain?.reason] ? { ...x, explain: { ...x.explain, reason: APPROVED_REASONS[id][x.explain.reason] } } : x;
  };
  const back = x => (x && x.variants ? { ...x, variants: x.variants.map(backOne) } : x);
  const a = back(o), ar = back(o.review);
  for (const k of CONTENT_KEYS) if (!free.includes(k) && JSON.stringify(a[k]) !== JSON.stringify(old[k])) out.push(`${id}: “${k}” köhnə kartdakından fərqlidir`);
  for (const k of CONTENT_KEYS) if (!free.includes(k) && JSON.stringify(ar?.[k]) !== JSON.stringify(old.review?.[k])) out.push(`${id} (təkrar): “${k}” köhnə kartdakından fərqlidir`);
  // Every approved line must really be in use (a stale approval would hide a later change).
  for (const n of Object.keys(APPROVED_SHORTS[id] ?? {})) if (![...o.variants, ...(o.review?.variants ?? [])].some(v => v.short === n)) out.push(`${id}: təsdiqlənmiş “${n}” sətri işlənmir`);
  for (const n of Object.keys(APPROVED_REASONS[id] ?? {})) if (![...o.variants, ...(o.review?.variants ?? [])].some(v => v.explain?.reason === n)) out.push(`${id}: təsdiqlənmiş izah “${n}” işlənmir`);
  // Nothing else may come in: only the screen and the chat are new (review 16 Dec 2026: sample / tiles / choices slipped by).
  const keys = x => Object.keys(x ?? {}).filter(k => !['id', 'number', 'hintAssists', 'review', 'screen', 'chat', 'parts', ...extra].includes(k)).sort().join(',');
  if (keys(o) !== keys(old)) out.push(`${id}: köhnə kartda olmayan sahə var (${keys(o)} ≠ ${keys(old)})`);
  if (keys(o.review) !== keys(old.review)) out.push(`${id} (təkrar): köhnə kartda olmayan sahə var`);
  return out;
}
const screenProblems = (where, t) => (SCREEN_RULES[t.screen] ? SCREEN_RULES[t.screen](t) : [`naməlum ekran “${t.screen}”`]).map(e => `${where}: ${e}`);

/** L1 “Hazırla” is let in (out of SCREENS_WAITING) only when the Kafe işçisi's mouth can move with his own recording:
 *  his line is in lipsync-scene.json (check-lipsync then needs that recording). While it waits the line may still be
 *  unrecorded (Faza 1: “Sure. Anything else?” in strangerM is to be recorded). */
function prepReleaseProblems(id, o, waiting = SCREENS_WAITING) {
  if (o.screen !== 'L1.hazirla' || waiting.has(id)) return [];
  return [o, { ...o, ...o.review }].flatMap(x => (x.dialog ?? []).filter(l => l.from === 'other' && !(SCENE_LIPS[l.voice] ?? []).includes(l.text)))
    .map(l => `${id}: Kafe işçisinin “${l.text}” sətri lipsync-scene.json-da (${l.voice}) yoxdur — gözləmədən çıxa bilməz`);
}
// ── 1. Shared rules, switch on or off ──
const allOn = Object.fromEntries(Object.keys(SCREEN_OVERRIDES).map(u => [u, true]));
const allOff = Object.fromEntries(Object.keys(SCREEN_OVERRIDES).map(u => [u, false]));
function overrideProblems(overrides, raw, allow = NEW_CONTENT) {
  const out = [];
  const replaced = replacedCards(raw, Object.fromEntries(Object.keys(overrides).map(u => [u, true])), new Set());
  for (const [unit, list] of Object.entries(overrides)) for (const [id, o] of Object.entries(list)) {
    const at = [...replaced.keys()].filter(k => k.endsWith(`|${id}`));
    if (at.length !== 1) out.push(`${id}: Bölmə ${unit}-də ${at.length} köhnə kart tapıldı (1 olmalıdır)`);
    if (!o.screen) out.push(`${id}: screen yoxdur`);
    if (!o.review) out.push(`${id}: təkrar versiyası yoxdur (TEX-3)`);
    else if (o.review.screen !== o.screen) out.push(`${id}: təkrar versiyasının ekranı fərqlidir`);
    if ('id' in o || 'number' in o || 'hintAssists' in o || 'progress' in o) out.push(`${id}: id / number / hintAssists / progress köhnə kartdan gəlir, override yazmır`);
    out.push(...screenProblems(id, o));
    if (o.review) out.push(...screenProblems(`${id} (təkrar)`, { ...o, ...o.review }));
    out.push(...prepReleaseProblems(id, o));
    if (at.length !== 1) continue;
    const was = replaced.get(at[0]);
    // A task whose type changes is new content: only an id on NEW_CONTENT may do it.
    if (o.type !== was.type && !allow[id]) out.push(`${id}: tipi dəyişir (${was.type} → ${o.type}), amma NEW_CONTENT siyahısında yoxdur`);
    // A screen with no word-for-word rule (R1, L1, S1.novbe, S2 …) gives the old card new content: it must be listed too
    // (Opus review, 18 Dec 2026: d4_c08 and u6d5_c08 slipped by with the same type).
    if (o.type === was.type && !SAME_CONTENT[o.screen] && !allow[id]) out.push(`${id}: ${o.screen} köhnə kartın məzmununu sözbəsöz saxlamır — NEW_CONTENT siyahısında olmalıdır`);
    // …and a list entry may not switch the word-for-word rule off for a same-type W1 / S1 / S3 override.
    if (allow[id] && o.type === was.type && SAME_CONTENT[o.screen]) out.push(`${id}: NEW_CONTENT girişi ${o.screen}-in sözbəsöz qaydasını söndürür — tip dəyişmir, siyahıdan çıxar`);
    if (allow[id]) continue; // new content: the screen rule above and the AGENTS 13 review judge it, not the old card
    if (SAME_CONTENT[o.screen]) out.push(...sameContentProblems(id, o, was, ...SAME_CONTENT[o.screen]));
    // S1.basla (Faza 1): the old “you start” card already had the partner's answer: it stays the old card's, word for word.
    if (o.screen === 'S1.basla') {
      if (o.reply !== was.reply) out.push(`${id}: “reply” köhnə kartdakından fərqlidir`);
      if (o.review?.reply !== was.review?.reply) out.push(`${id} (təkrar): “reply” köhnə kartdakından fərqlidir`);
    }
    if (o.screen === 'S3.budaq') {
      const old = was;
      // The first turn is the old card: its rule and explanations, word for word, and it answers the old card's line.
      for (const [x, was, tag] of [[o, old, ''], [{ ...o, ...o.review }, { ...old, ...old.review }, ' (təkrar)']]) {
        const turn = x.dialogue?.steps.find(st => st.kind === 'learner');
        if (!turn || JSON.stringify(turn.rule) !== JSON.stringify(was.rule) || JSON.stringify(turn.variants) !== JSON.stringify(was.variants)) out.push(`${id}${tag}: 1-ci növbə köhnə kartın qaydası və izahı deyil`);
        if (x.dialogue?.steps[0]?.text !== was.audio) out.push(`${id}${tag}: ilk sətir köhnə kartın sətri deyil`);
      }
    }
  }
  return out;
}
const errors = [...overrideProblems(SCREEN_OVERRIDES, rawDesignLessons), ...newContentListProblems(NEW_CONTENT, SCREEN_OVERRIDES)];
errors.push(...tessaCanonProblems(SCREEN_OVERRIDES));

// ── 3. The switch ──
const json = x => JSON.stringify(x);
function switchProblems(raw, on, ws = withScreens) {
  const out = [];
  const a = ws(raw, on);
  if (json(ws(raw, on)) !== json(a)) out.push(`${raw.id}: withScreens eyni girişə fərqli nəticə verir`);
  if (json(ws(a, on)) !== json(a)) out.push(`${raw.id}: iki dəfə çevirmək nəticəni dəyişir`);
  if (ws(raw, allOff) !== raw && json(ws(raw, allOff)) !== json(raw)) out.push(`${raw.id}: açar sönük olanda dərs faylı dəyişir`);
  if (json(ws(ws(raw, allOff), on)) !== json(a)) out.push(`${raw.id}: ON → OFF → ON eyni deyil`);
  const list = on[raw.unit ?? 1] ? SCREEN_OVERRIDES[raw.unit ?? 1] ?? {} : {};
  for (const key of ['cards', 'pool']) (raw[key] ?? []).forEach((c, i) => {
    const o = a[key][i];
    // A waiting override (SCREENS_WAITING) is not swapped in: the old card stays, untouched.
    if (!list[c.id] || SCREENS_WAITING.has(c.id)) { if (o !== c) out.push(`${c.id}: override olmayan kart dəyişib`); return; }
    if (o.id !== c.id || o.number !== c.number || Boolean(o.hintAssists) !== Boolean(c.hintAssists)) out.push(`${c.id}: id / nömrə / hintAssists köhnə kartdan gəlmir`);
    if (!o.screen) out.push(`${c.id}: V2 ekranı qoyulmayıb`);
  });
  // T4 B: the lesson's and the pool's required / optional tasks are the same as with the switch off.
  if (json(L.lessonTaskIds(a)) !== json(L.lessonTaskIds(raw))) out.push(`${raw.id}: məcburi/könüllü tapşırıqlar dəyişib (T4 B)`);
  if (json(L.lessonTaskIds({ ...a, cards: a.pool ?? [] })) !== json(L.lessonTaskIds({ ...raw, cards: raw.pool ?? [] }))) out.push(`${raw.id}: pool-un məcburi/könüllü tapşırıqları dəyişib (T4 B)`);
  return out;
}
for (const raw of rawDesignLessons) errors.push(...switchProblems(raw, allOn), ...switchProblems(raw, SCREENS_ON));
if (json([...replacedCards(rawDesignLessons)]) !== json([...replacedCards(rawDesignLessons)])) errors.push('replacedCards eyni girişə fərqli nəticə verir');
assert.equal(replacedCards(rawDesignLessons, allOff).size, 0, 'açar sönük: əvəz olunan kart yoxdur');

// The app's lessons: the cards of switched-on units show their V2 screen (and only those carry `screen`).
let shown = 0;
for (const lesson of designLessons) for (const c of [...lesson.cards, ...(lesson.pool ?? [])]) {
  if (!L.isTask(c) || !c.screen) continue;
  shown++;
  if (!SCREENS_ON[lesson.unit ?? 1] || !SCREEN_OVERRIDES[lesson.unit ?? 1]?.[c.id]) errors.push(`${lesson.id} ${c.id}: açarı sönük bölmədə V2 ekranı`);
  errors.push(...screenProblems(`${lesson.id} ${c.id}`, c));
  if (c.review) errors.push(...screenProblems(`${lesson.id} ${c.id} (təkrar)`, L.reviewTask(lesson, c.id)));
}
const expected = Object.entries(SCREEN_OVERRIDES).filter(([u]) => SCREENS_ON[u]).reduce((n, [, list]) => n + Object.keys(list).filter(id => !SCREENS_WAITING.has(id)).length, 0);
for (const id of SCREENS_WAITING) if (!Object.values(SCREEN_OVERRIDES).some(list => list[id])) errors.push(`gözləyən ${id}: belə override yoxdur`);
if (shown !== expected) errors.push(`tətbiqdə ${shown} V2 tapşırığı görünür, ${expected} olmalıdır`);
// S2 (owner §4): across every S2 version (waiting ones too) the right act is not always “plain” once there are enough.
function s2MixProblems(overrides) {
  const s2 = Object.values(overrides).flatMap(list => Object.values(list)).filter(o => o.screen === 'S2.hazirla').flatMap(o => [o, { ...o, ...o.review }]);
  return s2.length >= S2_MIN_FOR_MIX && !s2.some(o => o.act?.tray?.right === 'added') ? [`S2: ${s2.length} versiyanın hamısında düz hərəkət “heç nə əlavə etmə”dir — müsbət cavablar da olmalıdır (kanona uyğun)`] : [];
}
errors.push(...s2MixProblems(SCREEN_OVERRIDES));
{
  // Its broken copies: two more “no” S2 cards (4 versions, all plain) must fail; one of them “yes” must pass.
  const o = SCREEN_OVERRIDES[6].u6d2_c07;
  const yes = { ...o, act: { ...o.act, answer: 'Yes, I do.', tray: { ...o.act.tray, right: 'added' } } };
  assert.ok(s2MixProblems({ 6: { a: o, b: o } }).length === 1, 'S2: 4 versiyanın hamısı “plain” olanda tutulmalıdır');
  assert.deepEqual(s2MixProblems({ 6: { a: o, b: yes } }), [], 'S2: bir “added” versiya varsa keçməlidir');
  assert.deepEqual(s2MixProblems({ 6: { a: o } }), [], 'S2: 2 versiya hələ qaydaya düşmür');
}

// ── The check catches what it should ──
const [unit1] = Object.keys(SCREEN_OVERRIDES);
const list1 = SCREEN_OVERRIDES[unit1];
const kime = Object.values(list1).find(o => o.screen === 'R1.kime');
const chat = Object.values(list1).find(o => o.screen === 'R1.cavabsiz');
// Each broken copy must fail on ITS rule (the message is searched), not just on some other rule (review 16 Dec 2026).
const fails = (what, t, needle) => assert.ok(screenProblems('test', t).some(e => e.includes(needle)), `${what} (“${needle}” gözlənilirdi)`);
const [g0, g1] = kime.people.map(p => p.id);
fails('R1-də səs tutulmalıdır', { ...kime, audio: 'Hello!' }, 'səs vermir');
fails('qeyd olmayan cavab tutulmalıdır', { ...kime, answers: { ...kime.answers, [g0]: 'Hi!' } }, `${g0} cavabı qeydlərdən deyil`);
fails('şəkli olmayan qonaq tutulmalıdır', { ...kime, guests: { ...kime.guests, [g0]: undefined } }, `${g0} qonağının şəkli yoxdur`);
fails('eyni qeyd iki qonağa tutulmalıdır', { ...kime, answers: { ...kime.answers, [g1]: kime.answers[g0] } }, 'hər qonağa ayrı qeyd');
fails('izahı olmayan qonaq tutulmalıdır', { ...kime, variants: kime.variants.filter(v => v.field !== g0) }, `${g0} qonağı üçün səhv izahı yoxdur`);
fails('olmayan qonağın izahı tutulmalıdır', { ...kime, variants: [...kime.variants, { ...kime.variants[0], field: 'nobody' }] }, 'variant “nobody” qonağı yoxdur');
fails('olmayan Kömək qonağı tutulmalıdır', { ...kime, helpPlace: 'nobody' }, 'Kömək qonağı “nobody” yoxdur');
fails('Kömək qonağı olmayan R1.kime tutulmalıdır', { ...kime, helpPlace: undefined }, 'helpPlace yoxdur');
fails('drag olmayan R1.kime tutulmalıdır', { ...kime, guests: undefined }, 'R1.kime = drag + guests');
const wrong0 = chat.options.find(o => o !== chat.answer);
fails('çatda olmayan cavab tutulmalıdır', { ...chat, answer: 'Bye!' }, 'cavab çatın mesajı deyil');
fails('çatda olmayan variant tutulmalıdır', { ...chat, options: [...chat.options.slice(1), 'Bye!'] }, 'variantlar = çatın mesajları');
fails('olmayan mesajın izahı tutulmalıdır', { ...chat, variants: [...chat.variants, { ...chat.variants[0], match: { option: 'Bye!' } }] }, 'variant “Bye!” mesajı yoxdur');
fails('izahı olmayan mesaj tutulmalıdır', { ...chat, variants: chat.variants.filter(v => v.match.option !== wrong0) }, 'mesajı üçün səhv izahı yoxdur');
fails('cavabı söndürən Kömək tutulmalıdır', { ...chat, fewerDrop: [chat.answer] }, 'çatın səhv mesajı deyil');
fails('fewerDrop-suz çat tutulmalıdır', { ...chat, fewerDrop: undefined }, 'fewerDrop yoxdur');
fails('bir mesaj qoyan Kömək tutulmalıdır', { ...chat, fewerDrop: chat.options.filter(o => o !== chat.answer).concat(chat.answer) }, 'ən azı iki mesaj qalır');
fails('çatsız R1.cavabsiz tutulmalıdır', { ...chat, chatPick: undefined }, 'R1.cavabsiz = choice + chatPick');
// R1 “Hara / hansı” (Faza 2): its broken copies fail on its own rules.
const post = Object.values(list1).find(o => o.screen === 'R1.hara');
fails('postsuz R1.hara tutulmalıdır', { ...post, chatPick: { ...post.chatPick, post: undefined } }, 'şəkil postu');
fails('başqasının cavabı tutulmalıdır', { ...post, chatPick: { ...post.chatPick, reply: { ...post.chatPick.reply, name: 'Nora', from: 'other' } } }, 'reply = post-un sahibi');
fails('adamsız şəkil tutulmalıdır', { ...post, chatPick: { ...post.chatPick, post: { ...post.chatPick.post, photo: 'party', people: [] } } }, 'şəkildə 1–2 adam');
fails('qrup şəklinin üstündə fiqur tutulmalıdır', { ...post, chatPick: { ...post.chatPick, post: { ...post.chatPick.post, photo: 'party_group', people: ['curly'] } } }, 'qrup şəklinin üstünə');
fails('öz postuna şərh tutulmalıdır', { ...post, chatPick: { ...post.chatPick, lines: [...post.chatPick.lines.slice(1), { from: post.chatPick.post.from, name: post.chatPick.post.name, text: post.options[0] }] } }, 'öz postuna şərh');
fails('şərh olmayan cavab tutulmalıdır', { ...post, answer: 'Bye!' }, 'cavab çatın mesajı deyil');
fails('cavabı söndürən Kömək (R1.hara) tutulmalıdır', { ...post, fewerDrop: [post.answer] }, 'çatın səhv mesajı deyil');
fails('izahı olmayan şərh tutulmalıdır', { ...post, variants: post.variants.slice(1) }, 'mesajı üçün səhv izahı yoxdur');
fails('R1.hara-da səs tutulmalıdır', { ...post, audio: 'You too!' }, 'səs vermir');
fails('çatsız R1.hara tutulmalıdır', { ...post, chatPick: undefined }, 'R1.hara = choice + chatPick');
// R1 “Son vəziyyət” (Faza 2): its broken copies fail on its own rules.
const son = SCREEN_OVERRIDES[6].u6d8_c10;
const sonFirst = son.options.find(o => o !== son.answer && son.lastPick.lines.some(l => !l.mine && l.text.toLowerCase().includes(o)));
fails('lastPick-siz R1.son tutulmalıdır', { ...son, lastPick: undefined }, 'R1.son = choice + lastPick');
fails('şəkli olmayan əşya tutulmalıdır', { ...son, options: [...son.options, 'cake'] }, 'R1_SON_ITEMS');
fails('fikir dəyişməyən söhbət tutulmalıdır', { ...son, lastPick: { ...son.lastPick, lines: son.lastPick.lines.filter(l => l.mine || !l.text.toLowerCase().includes(sonFirst)) } }, 'fikir dəyişmir');
fails('ilk plan cavab olanda tutulmalıdır', { ...son, answer: sonFirst }, 'cavab son plan deyil');
fails('izahı olmayan əşya tutulmalıdır', { ...son, variants: son.variants.slice(1) }, 'səhv izahı yoxdur');
fails('ilk planı söndürən Kömək tutulmalıdır', { ...son, fewerDrop: [sonFirst] }, 'ilk planı söndürmür');
fails('cavabı söndürən Kömək (R1.son) tutulmalıdır', { ...son, fewerDrop: [son.answer] }, 'səhv əşya deyil');
fails('R1.son-da səs tutulmalıdır', { ...son, audio: 'Tea, please.' }, 'səs vermir');
const w1 = Object.values(list1).find(o => o.screen === 'W1.sesli');
fails('səssiz W1.sesli tutulmalıdır', { ...w1, audio: undefined }, 'səsli mesaj (audio) yoxdur');
fails('çatsız W1.sesli tutulmalıdır', { ...w1, chat: undefined }, 'söhbət (chat');
fails('kafelli W1.sesli tutulmalıdır', { ...w1, tiles: ['I'] }, 'kafel / klaviş');
fails('nümunəsiz W1.sesli tutulmalıdır', { ...w1, rule: { ...w1.rule, answers: [] } }, 'nümunə cavab');
fails('write olmayan W1.sesli tutulmalıdır', { ...w1, type: 'voice' }, 'W1.sesli = write');
const l1 = Object.values(list1).find(o => o.screen === 'L1.kime');
const l1Wrong = l1.options.find(o => o !== l1.answer);
const l1People = l1.give.people;
fails('give-siz L1.kime tutulmalıdır', { ...l1, give: undefined }, 'L1.kime = choice + give');
fails('səsli L1.kime tutulmalıdır', { ...l1, audio: 'Hello!' }, 'audio / heard / chatPick olmaz');
fails('iki nəfərlik L1.kime tutulmalıdır', { ...l1, give: { ...l1.give, people: l1People.slice(0, 2) } }, 'üç nəfər');
fails('adamla düz gəlməyən variant tutulmalıdır', { ...l1, options: [...l1.options.slice(1), 'Uşaq'] }, 'variantlar = adamlar');
fails('lövhədə olmayan cavab tutulmalıdır', { ...l1, answer: 'Uşaq' }, 'cavab lövhədəki adam deyil');
fails('“Thanks!” ağzı olmayan hədəf tutulmalıdır', { ...l1, give: { ...l1.give, people: l1People.map(p => p.label === l1.answer ? { ...p, art: 'tessa' } : p) } }, '“Thanks!” ağzı yoxdur');
fails('hədəflə eyni sətir tutulmalıdır', { ...l1, give: { ...l1.give, people: l1People.map(p => p.label === l1Wrong ? { ...p, line: l1People.find(x => x.label === l1.answer).line } : p) } }, 'hədəflə eyni sözü deyir');
fails('izahı olmayan adam tutulmalıdır', { ...l1, variants: l1.variants.filter(v => v.match.option !== l1Wrong) }, `“${l1Wrong}” üçün səhv izahı yoxdur`);
fails('hədəfi söndürən Kömək tutulmalıdır', { ...l1, fewerDrop: [l1.answer] }, 'səhv adam deyil');
fails('fewerDrop-suz L1 tutulmalıdır', { ...l1, fewerDrop: undefined }, 'Kömək üçün fewerDrop yoxdur');
fails('bir adam qoyan Kömək tutulmalıdır', { ...l1, fewerDrop: l1.options.filter(o => o !== l1.answer).concat(l1.answer) }, 'ən azı iki adam qalır');
fails('thanks-sız L1 tutulmalıdır', { ...l1, give: { ...l1.give, thanks: '' } }, 'thanks və narrowNote');
fails('narrowNote-suz L1 tutulmalıdır', { ...l1, give: { ...l1.give, narrowNote: ' ' } }, 'thanks və narrowNote');
fails('heard-li L1 tutulmalıdır', { ...l1, heard: { who: 'other' } }, 'audio / heard / chatPick olmaz');
fails('chatPick-li L1 tutulmalıdır', { ...l1, chatPick: { lines: [] } }, 'audio / heard / chatPick olmaz');
fails('boş sətir tutulmalıdır', { ...l1, give: { ...l1.give, people: l1People.map(p => p.label === l1Wrong ? { ...p, line: ' ' } : p) } }, `${l1Wrong}: sətir boşdur`);
fails('başqa səslə danışan şəkil tutulmalıdır', { ...l1, give: { ...l1.give, people: l1People.map(p => p.art === 'ilora' ? { ...p, voice: 'strangerF' } : p) } }, 'şəkil “ilora”');
fails('ağız xətti olmayan L1 yad sətri tutulmalıdır', { ...l1, give: { ...l1.give, people: l1People.map(p => p.art === 'bun' ? { ...p, line: "I'm OK." } : p) } }, 'lipsync-scene.json');
fails('olmayan adamın izahı tutulmalıdır', { ...l1, variants: [...l1.variants, { ...l1.variants[0], match: { option: 'Uşaq' } }] }, 'variant “Uşaq” adamı yoxdur');
fails('eyni adlı iki adam tutulmalıdır', { ...l1, options: [...l1.options.slice(0, 2), l1.options[0]], give: { ...l1.give, people: l1People.map((p, i) => i === 2 ? { ...p, label: l1People[0].label } : p) } }, 'hər adamın ayrı adı');
const prep = SCREEN_OVERRIDES[6].u6d5_c08;
const prepWrong = prep.options.find(o => !prep.prepare.answers.includes(o));
fails('prepare-siz L1.hazirla tutulmalıdır', { ...prep, prepare: undefined }, 'L1.hazirla = choice + prepare');
fails('səsli L1.hazirla tutulmalıdır', { ...prep, audio: 'Hello!' }, 'söhbət dialog-dadır');
fails('naməlum şey tutulmalıdır', { ...prep, options: [...prep.options.slice(0, 3), 'cake'] }, '“cake” piştaxtanın şeyi deyil');
fails('hamısı istənən L1.hazirla tutulmalıdır', { ...prep, prepare: { ...prep.prepare, answers: prep.options }, answer: prep.options.join(', ') }, 'seçim olmalıdır');
fails('answers-ə uymayan answer tutulmalıdır', { ...prep, answer: prepWrong }, 'answer = prepare.answers');
fails('izahı olmayan şey tutulmalıdır', { ...prep, variants: prep.variants.filter(v => v.field !== prepWrong) }, `“${prepWrong}” üçün səhv izahı yoxdur`);
fails('hearing olmayan izah tutulmalıdır', { ...prep, variants: prep.variants.map(v => v.field === prepWrong ? { ...v, kind: 'meaning' } : v) }, 'hearing növlü deyil');
fails('başqa səsli Kafe işçisi tutulmalıdır', { ...prep, dialog: prep.dialog.map(l => l.from === 'other' ? { ...l, voice: 'strangerF' } : l) }, 'öz səsi ilə');
fails('iki müştərili dialog tutulmalıdır', { ...prep, dialog: [...prep.dialog, { from: 'G', text: 'Hi!' }] }, 'müştəri bir personajdır');
fails('başqasının təşəkkürü tutulmalıdır', { ...prep, prepare: { ...prep.prepare, thanks: { from: 'G', text: 'Thanks!' } } }, 'sinini alan müştəri');
fails('eşidilməyən sifariş tutulmalıdır', { ...prep, dialog: prep.dialog.map(l => l.from === 'other' ? l : { ...l, text: l.text.replace(/salad/g, 'pizza') }) }, '“salad” müştərinin sözündə eşidilmir');
fails('istənilməyən şeyi deyən müştəri tutulmalıdır', { ...prep, dialog: [...prep.dialog, { from: prep.dialog[0].from, text: `No ${prepWrong}.` }] }, `“${prepWrong}” istənilmir`);
fails('şeyi adlandıran Kafe işçisi tutulmalıdır', { ...prep, dialog: prep.dialog.map(l => l.from === 'other' ? { ...l, text: 'A salad?' } : l) }, 'cavabı verir');
fails('sifarişi söndürən Kömək tutulmalıdır', { ...prep, fewerDrop: prep.prepare.answers }, 'artıq şey deyil');
fails('fewerDrop-suz L1.hazirla tutulmalıdır', { ...prep, fewerDrop: undefined }, 'Kömək üçün fewerDrop yoxdur');
fails('iki sətirli Kafe işçisi tutulmalıdır', { ...prep, dialog: [...prep.dialog, prep.dialog.find(l => l.from === 'other')] }, 'Kafe işçisinin bir sətri olur');
fails('narrowNote-suz L1.hazirla tutulmalıdır', { ...prep, prepare: { ...prep.prepare, narrowNote: '' } }, 'narrowNote');
// Its grading is the order sheet's (DesignLesson: gradeSheet with sheet.answers = prepare.answers), per item:
{
  const g = picks => L.gradeSheet({ ...prep, sheet: { title: '', answers: prep.prepare.answers } }, picks);
  assert.equal(g(prep.prepare.answers).status, 'correct', 'L1.hazirla: yalnız sifariş sinidə → düz');
  assert.equal(g([]).status, 'empty', 'L1.hazirla: boş sini → cavab yoxdur');
  const extra = g([...prep.prepare.answers, prepWrong]);
  assert.ok(extra.status === 'wrong' && extra.kind === 'hearing' && extra.short === prep.variants.find(v => v.field === prepWrong).short, 'L1.hazirla: artıq şey → səhv, onun öz izahı, hearing');
  const missed = g([prepWrong]);
  assert.ok(missed.status === 'wrong' && missed.short === prep.variants.find(v => v.field === prep.prepare.answers[0]).short, 'L1.hazirla: sifariş yoxdur → səhv, sifarişin izahı');
}
// The release gate: out of SCREENS_WAITING, a worker's line with no mouth timeline is caught.
assert.ok(prepReleaseProblems('u6d5_c08', { ...prep, dialog: prep.dialog.map(l => l.from === 'other' ? { ...l, text: 'Anything else today?' } : l) }, new Set()).length > 0, 'L1.hazirla: lipsync-siz Kafe işçisi gözləmədən çıxanda tutulmalıdır');
assert.equal(prepReleaseProblems('u6d5_c08', { ...prep, dialog: [] }, new Set(['u6d5_c08'])).length, 0, 'gözləyən L1.hazirla hələ yazılmamış sətirlə qala bilər');
const s1 = Object.values(list1).find(o => o.screen === 'S1.cavab');
const s1Id = Object.keys(list1).find(k => list1[k] === s1);
fails('voice olmayan S1 tutulmalıdır', { ...s1, type: 'write' }, 'S1.cavab = voice');
fails('səssiz S1 tutulmalıdır', { ...s1, audio: undefined }, 'audio yoxdur');
fails('danışanı yazılmayan S1 tutulmalıdır', { ...s1, speaker: undefined }, 'kim danışır');
fails('situasiyasız S1 tutulmalıdır', { ...s1, situation: undefined }, 'situation yoxdur');
fails('naməlum kanal tutulmalıdır', { ...s1, channel: 'radio' }, 'naməlum kanal');
fails('nümunəsiz S1 tutulmalıdır', { ...s1, situation: { ...s1.situation, samples: [] } }, 'samples boşdur');
fails('düz sayılmayan nümunə tutulmalıdır', { ...s1, situation: { ...s1.situation, samples: ['Bye!'] } }, 'düz sayılmır');
fails('cavabı verən S1 mətni tutulmalıdır', { ...s1, prompt: `De: ${s1.situation.samples[0]}` }, 'cavabı verir');
fails('hissəsi çatmayan S1 nümunəsi tutulmalıdır', { ...s1, situation: { ...s1.situation, parts: [s1.situation.parts[0], { ...s1.situation.parts[1], pattern: 'zzz' }] } }, 'bütün hissələri ödəmir');
fails('naməlum ekran tutulmalıdır', { ...kime, screen: 'X9.test' }, 'naməlum ekran');
// Shared override rules.
const sharedFails = (what, broken, needle) => assert.ok(overrideProblems({ [unit1]: { ...list1, ...broken } }, rawDesignLessons).some(e => e.includes(needle)), `${what} (“${needle}”)`);
const [id0] = Object.keys(list1);
const w1Id = Object.keys(list1).find(k => list1[k] === w1);
sharedFails('təsdiqsiz sətir dəyişikliyi tutulmalıdır', { [w1Id]: { ...w1, variants: w1.variants.map((v, i) => (i ? v : { ...v, short: 'Başqa sətir.' })) } }, '“variants” köhnə kartdakından fərqlidir');
// S1 d4_c10 on the real task (owner's S1 task, 17 Dec 2026): one part → “Bir hissə qaldı!”, the second part joins it;
// every answer the old card took is still right (“I'm not great. And you?” too); a grammar mistake stays a mistake;
// İlora reacts only to a right answer, in her own recorded voice.
{
  // With every unit switched on (the switch test turns them off; the rules hold either way).
  const card = rawDesignLessons.map(l => L.resolveLesson(withScreens(l, allOn))).flatMap(l => l.cards).find(c => c.id === s1Id);
  assert.equal(card.screen, 'S1.cavab', `${s1Id}: S1 ekranıdır (açar ON)`);
  const old = rawDesignLessons.flatMap(l => l.cards).find(c => c.id === s1Id);
  for (const [t, o] of [[card, old], [{ ...card, ...card.review }, { ...old, ...old.review }]]) {
    const g = (v, spoken) => L.gradeText(t, v, spoken, { partial: true });
    for (const spoken of [true, false]) {
      for (const v of ["I'm fine, thanks.", "I'm OK.", 'And you?']) assert.ok(L.isMissingPart(t, g(v, spoken), v), `${s1Id}: “${v}” → Bir hissə qaldı`);
      for (const v of ["I'm fine, thanks. And you?", "I'm OK. And you?", "I'm not great. And you?", "I'm good, thanks. How are you?"]) {
        // Never stricter than the old card: what it took, S1 takes.
        if (L.gradeText(o, v, spoken, {}).status === 'correct') assert.equal(g(v, spoken).status, 'correct', `${s1Id}: “${v}” köhnə kartda düz idi`);
      }
      for (const v of ['I fine. And you?', 'Bye!']) assert.ok(!L.isMissingPart(t, g(v, spoken), v) && g(v, spoken).status !== 'correct', `${s1Id}: “${v}” natamam deyil, düz də deyil`);
      assert.equal(L.joinSituation(t, ["I'm fine, thanks."], 'And you?', spoken, { partial: true })?.graded.status, 'correct', `${s1Id}: iki hissə birlikdə düzdür`);
    }
    assert.ok(L.situationReply(t, "I'm fine, thanks. And you?"), `${s1Id}: düz cavaba reaksiya var`);
    const lines = voicedLines(t);
    assert.ok(lines.some(l => l.text === t.reply && l.role === 'girl'), `${s1Id}: reaksiya “${t.reply}” İloranın (girl) səsidir`);
    assert.ok(lines.some(l => l.text === t.audio && l.role === 'girl'), `${s1Id}: sual İloranın səsidir`);
  }
}
sharedFails('S1-də dəyişmiş qayda tutulmalıdır', { [s1Id]: { ...s1, hint: 'Başqa ipucu.' } }, '“hint” köhnə kartdakından fərqlidir');
sharedFails('S1-də yeni sahə tutulmalıdır', { [s1Id]: { ...s1, tiles: ['I'] } }, 'köhnə kartda olmayan sahə');
// S1.novbe d4_c08 (Faza 1, waiting): broken copies fail on their own rule; on the real task the learner's own 😊 state
// is right (fine / OK / good, with or without “And you?”), the heard “I'm not great.” is a mistake (situation), “I fine”
// a be-mistake, a question back a reply-mistake; İlora reacts only to a right answer, in her own voice; nothing is heard
// before the two people's lines.
{
  const nv = list1.d4_c08, nvt = { ...nv, id: 'd4_c08', number: 8 };
  assert.equal(nv?.screen, 'S1.novbe', 'd4_c08 S1.novbe override-dır');
  assert.deepEqual(screenProblems('d4_c08', nvt), [], 'd4_c08 S1.novbe qaydalarını ödəyir');
  assert.deepEqual(screenProblems('d4_c08 (təkrar)', { ...nvt, ...nv.review }), [], 'd4_c08 təkrarı S1.novbe qaydalarını ödəyir');
  const ppl = (f) => ({ ...nvt, overheard: { ...nvt.overheard, people: f(nvt.overheard.people) } });
  fails('bir nəfərlik S1.novbe tutulmalıdır', ppl(p => [p[0]]), 'iki nəfər danışır');
  fails('başqa səslə danışan şəkil tutulmalıdır', ppl(p => [p[0], { ...p[1], voice: 'strangerF' }]), 'səsi ilə danışır');
  fails('düz cavabı eşidən S1.novbe tutulmalıdır', ppl(p => [p[0], { ...p[1], line: "I'm fine, thanks." }]), 'düz cavab sayılır');
  fails('ilk danışanı speaker olmayan S1.novbe tutulmalıdır', { ...nvt, speaker: 'B' }, 'speaker deyil');
  fails('reaksiyasız S1.novbe tutulmalıdır', { ...nvt, reply: undefined }, 'reply) yoxdur');
  fails('əvvəl səsli S1.novbe tutulmalıdır', { ...nvt, audio: 'How are you?' }, 'eşidilənlər overheard-dadır');
  fails('yeri olmayan S1.novbe tutulmalıdır', { ...nvt, overheard: { ...nvt.overheard, place: 'park' } }, 'TABLE_PLACE-də yoxdur');
  fails('reaksiyası ikinci danışanınkı olan S1.novbe tutulmalıdır', { ...nvt, reply: nvt.overheard.people[1].line }, 'ikinci danışanın sətri ilə eynidir');
  fails('iki eyni adamlı S1.novbe tutulmalıdır', ppl(p => [p[0], { ...p[0], label: 'X' }]), 'iki ayrı adam');
  fails('cavabı verən S1.novbe mətni tutulmalıdır', { ...nvt, prompt: "Dinlə.\nDe: I'm fine, thanks." }, 'cavabı verir');
  { // Nora's line with no mouth timeline (taken out of lipsync-scene.json)
    const saved = SCENE_LIPS.strangerF; SCENE_LIPS.strangerF = saved.filter(x => x !== "I'm not great.");
    try { fails('ağız xətti olmayan S1.novbe tutulmalıdır', { ...nvt, ...nv.review }, 'lipsync-scene.json'); } finally { SCENE_LIPS.strangerF = saved; }
  }
  const card = rawDesignLessons.map(l => L.resolveLesson(withScreens(l, allOn, new Set()))).flatMap(l => l.cards).find(c => c.id === 'd4_c08');
  assert.equal(card.screen, 'S1.novbe', 'd4_c08: S1.novbe ekranıdır (gözləmə siyahısı olmadan)');
  for (const t of [card, { ...card, ...card.review }]) {
    for (const spoken of [true, false]) {
      const g = v => L.gradeText(t, v, spoken, { partial: true });
      for (const v of ["I'm fine, thanks.", "I'm OK, thanks.", "I'm OK.", 'OK, thanks.', 'Fine, thanks.', "I'm good.", "I'm fine, thanks. And you?", "I'm OK, thank you. And you?", 'I am fine.']) assert.equal(g(v).status, 'correct', `d4_c08: “${v}” düzdür`);
      for (const [v, kind] of [["I'm not great.", 'situation'], ["I'm not OK.", 'situation'], ['How are you?', 'reply']]) { const r = g(v); assert.ok(r.status === 'wrong' && r.kind === kind, `d4_c08: “${v}” → səhv (${kind}), alındı ${r.status}/${r.kind}`); }
      assert.equal(g('I fine.').kind, 'be', 'd4_c08: “I fine” → be səhvi');
      for (const v of ["I'm fine, thanks.", 'Bye!']) assert.ok(!L.isMissingPart(t, g(v), v), `d4_c08: “${v}” Bir hissə qaldı deyil`);
    }
    assert.equal(L.situationReply(t, "I'm fine, thanks."), 'Great! 😄', 'd4_c08: düz cavaba İloranın reaksiyası');
    const lines = voicedLines(t);
    assert.ok(lines.some(l => l.text === 'Great! 😄' && l.role === 'girl'), 'd4_c08: “Great! 😄” İloranın (girl) səsidir');
    assert.ok(!t.audio, 'd4_c08: iki nəfərin sətrindən başqa əvvəlcədən səs yoxdur');
  }
}
// S1.basla d4_c11 (Faza 1, waiting): broken copies fail on their own rule; on the real task every answer the old card
// took is still right, one part → “Bir hissə qaldı!”, the two parts join; telling her own state is a mistake; İlora
// answers in her own voice only.
{
  const sb = list1.d4_c11, sbt = { ...sb, id: 'd4_c11', number: 11 };
  assert.equal(sb?.screen, 'S1.basla', 'd4_c11 S1.basla override-dır');
  assert.deepEqual(screenProblems('d4_c11', sbt), [], 'd4_c11 S1.basla qaydalarını ödəyir');
  fails('səsi əvvəl gələn S1.basla tutulmalıdır', { ...sbt, audio: 'How are you?' }, 'öyrənən başlayır');
  fails('cavabsız (reply-siz) S1.basla tutulmalıdır', { ...sbt, reply: undefined }, 'reply) yoxdur');
  fails('personajsız S1.basla tutulmalıdır', { ...sbt, speaker: undefined }, 'speaker) adla verilir');
  fails('situasiyasız S1.basla tutulmalıdır', { ...sbt, situation: undefined }, 'situation yoxdur');
  fails('cavabı verən S1.basla mətni tutulmalıdır', { ...sbt, prompt: 'De: Hi! How are you?' }, 'cavabı verir');
  sharedFails('S1.basla-da dəyişmiş qayda tutulmalıdır', { d4_c11: { ...sb, hint: 'Başqa ipucu.' } }, 'd4_c11: “hint” köhnə kartdakından fərqlidir');
  sharedFails('S1.basla-da dəyişmiş reaksiya tutulmalıdır', { d4_c11: { ...sb, review: { ...sb.review, reply: 'Hi!' } } }, 'd4_c11 (təkrar): “reply” köhnə');
  const card = rawDesignLessons.map(l => L.resolveLesson(withScreens(l, allOn, new Set()))).flatMap(l => l.cards).find(c => c.id === 'd4_c11');
  const old = rawDesignLessons.flatMap(l => l.cards).find(c => c.id === 'd4_c11');
  assert.equal(card.screen, 'S1.basla', 'd4_c11: S1.basla ekranıdır (gözləmə siyahısı olmadan)');
  for (const [t, o] of [[card, old], [{ ...card, ...card.review }, { ...old, ...old.review }]]) {
    const g = (v, spoken) => L.gradeText(t, v, spoken, { partial: true });
    for (const spoken of [true, false]) {
      for (const v of ['Hi! How are you?', 'Hello! How are you?', 'Hi, Ilora! How are you?', ...o.rule.answers]) if (L.gradeText(o, v, spoken, {}).status === 'correct') assert.equal(g(v, spoken).status, 'correct', `d4_c11: “${v}” köhnə kartda düz idi`);
      for (const v of ['Hi!', 'Hello!', 'How are you?']) assert.ok(L.isMissingPart(t, g(v, spoken), v), `d4_c11: “${v}” → Bir hissə qaldı`);
      assert.equal(L.joinSituation(t, ['Hi!'], 'How are you?', spoken, { partial: true })?.graded.status, 'correct', 'd4_c11: iki hissə birlikdə düzdür');
      for (const v of ["I'm fine, thanks.", 'Bye!']) assert.ok(!L.isMissingPart(t, g(v, spoken), v) && g(v, spoken).status !== 'correct', `d4_c11: “${v}” natamam deyil, düz də deyil`);
    }
    assert.ok(!t.audio, 'd4_c11: cavabdan əvvəl səs yoxdur');
    assert.ok(voicedLines(t).length === 1 && voicedLines(t)[0].text === t.reply && voicedLines(t)[0].role === 'girl', `d4_c11: yalnız İloranın cavabı (girl) səslənir`);
  }
}
fails('hissəsi çatmayan nümunə tutulmalıdır', { ...w1, parts: [w1.parts[0], { ...w1.parts[1], pattern: 'zzz' }] }, 'bütün hissələri ödəmir');
fails('tək hissəli parts tutulmalıdır', { ...w1, parts: [w1.parts[0]] }, 'ən azı 2 hissə');
// “Bir hissə qaldı” on the real task (owner, 16 Dec 2026): one part → held; a grammar mistake → a mistake; the two
// messages together, in either order → right; the same part twice → no loop, the usual verdict.
{
  const card = rawDesignLessons.map(l => L.resolveLesson(withScreens(l, allOn))).flatMap(l => l.cards).find(c => c.id === w1Id);
  for (const t of [card, { ...card, ...card.review }]) {
    const g = v => L.gradeText(t, v, false, { partial: true });
    const missing = v => L.isMissingPart(t, g(v), v);
    assert.ok(missing("I'm fine, thanks."), `${w1Id}: yalnız hal → Bir hissə qaldı`);
    assert.ok(missing('And you?'), `${w1Id}: yalnız sual → Bir hissə qaldı`);
    assert.ok(missing("I'm fine, thank you."), `${w1Id}: “thank you” sual deyil → Bir hissə qaldı`);
    assert.ok(missing('im ok'), `${w1Id}: apostrofsuz hal → Bir hissə qaldı`);
    for (const v of ['I fine, thanks.', 'I fine. And you?', "I'm fine. How you?", 'Bye!', 'Hello!']) assert.ok(!missing(v), `${w1Id}: “${v}” natamam deyil, səhvdir`);
    assert.equal(L.joinSituation(t, ["I'm fine, thanks."], 'And you?', false, { partial: true })?.graded.status, 'correct', `${w1Id}: iki mesaj birlikdə düzdür`);
    assert.equal(L.joinSituation(t, ['And you?'], "I'm OK.", false, { partial: true })?.graded.status, 'correct', `${w1Id}: əks sıra da düzdür`);
    assert.notEqual(L.joinSituation(t, ["I'm fine, thanks."], "I'm OK.", false, { partial: true })?.graded.status, 'correct', `${w1Id}: eyni hissə iki dəfə düz deyil`);
    // Decision c: no wrong-answer line hands over the English answer.
    for (const v of t.variants) assert.ok(!/And you/i.test(v.short), `${w1Id}: “${v.short}” cavabı verir`);
  }
}
sharedFails('mətni dəyişən W1 tutulmalıdır', { [w1Id]: { ...w1, prompt: `${w1.prompt}!` } }, '“prompt” köhnə kartdakından fərqlidir');
sharedFails('yeni sahə əlavə edən W1 tutulmalıdır', { [w1Id]: { ...w1, sample: 'Hi!' } }, 'köhnə kartda olmayan sahə var');
sharedFails('təkrarına yeni sahə əlavə edən W1 tutulmalıdır', { [w1Id]: { ...w1, review: { ...w1.review, choices: ['a'] } } }, '(təkrar): köhnə kartda olmayan sahə var');
sharedFails('təkrar mətnini dəyişən W1 tutulmalıdır', { [w1Id]: { ...w1, review: { ...w1.review, audio: 'Bye!' } } }, '(təkrar): “audio” köhnə kartdakından fərqlidir');
sharedFails('təkrar ekranı fərqli override tutulmalıdır', { [id0]: { ...kime, review: { ...kime.review, screen: 'R1.cavabsiz' } } }, 'təkrar versiyasının ekranı fərqlidir');
sharedFails('progress yazan override tutulmalıdır', { [id0]: { ...kime, progress: 'optional' } }, 'köhnə kartdan gəlir');
sharedFails('screen-siz override tutulmalıdır', { [id0]: { ...kime, screen: undefined } }, 'screen yoxdur');
// W1.cavab d4_c06 (waiting, checked anyway): broken copies fail on their own rule; on the real task an am-mistake is a
// mistake (kind be, never “Fikrin aydındır”), any own state is right, a missing apostrophe is partial.
{
  const wc = { ...list1.d4_c06, id: 'd4_c06', number: 5 };
  assert.deepEqual(screenProblems('test', wc), [], 'W1.cavab d4_c06 qaydaları keçir');
  fails('write olmayan W1.cavab tutulmalıdır', { ...wc, type: 'voice' }, 'W1.cavab = write');
  fails('səsli mesajlı W1.cavab tutulmalıdır', { ...wc, audio: 'Hi! How are you?' }, 'səsli mesaj olmaz');
  fails('mesajsız W1.cavab tutulmalıdır', { ...wc, chat: { ...wc.chat, lines: [] } }, 'son mesajı tərəfindir');
  fails('kafelli W1.cavab tutulmalıdır', { ...wc, tiles: ['I'] }, 'kafel / klaviş');
  fails('düz sayılmayan nümunəli W1.cavab tutulmalıdır', { ...wc, rule: { ...wc.rule, answers: ['Bye!'] } }, 'düz sayılmır');
  fails('cavabı verən W1.cavab mətni tutulmalıdır', { ...wc, prompt: `${wc.prompt} I'm fine, thanks.` }, 'cavabı verir');
  fails('qaralamalı W1.cavab tutulmalıdır', { ...wc, draft: { text: 'I fine.', kind: 'be' } }, 'qaralama olmaz');
  const lesson = rawDesignLessons.find(l => l.cards.some(c => c.id === 'd4_c06'));
  const on = L.resolveLesson(withScreens(lesson, allOn, new Set()));
  const card = on.cards.find(c => c.id === 'd4_c06');
  assert.equal(card.screen, 'W1.cavab', 'd4_c06 W1.cavab ekranındadır (gözləmədən çıxanda)');
  for (const t of [card, { ...card, ...card.review }]) {
    const g = v => L.gradeText(t, v, false, { partial: true, beTarget: L.lessonTeachesBe(on) });
    // The mood 😊 is a condition (owner, 19 Dec 2026): a good state is right, “not …” is a situation mistake.
    for (const v of ["I'm fine, thanks.", 'I am fine.', 'Fine, thanks.', "I'm fine, thanks. And you?", "I'm OK, thanks.", "I'm good.", "I'm great!"]) assert.equal(g(v).status, 'correct', `d4_c06: “${v}” düzdür`);
    for (const v of ["I'm not great.", "I'm not OK."]) assert.ok(g(v).status === 'wrong' && g(v).kind === 'situation', `d4_c06: “${v}” əhvala ziddir (situation)`);
    for (const v of ['I fine, thanks.', 'I is fine.', 'I are fine.']) assert.ok(g(v).status === 'wrong' && g(v).kind === 'be', `d4_c06: “${v}” am səhvidir (be)`);
    assert.equal(g('How are you?').kind, 'reply', 'd4_c06: halını demədən sual — uyğun cavab deyil');
    assert.equal(g('Im fine').status, 'partial', 'd4_c06: apostrofsuz — kiçik düzəliş');
    // The partner's name in an address position (owner, 19 Dec 2026): the right name is right; another name, extra text, the
    // greeting or name alone are not; a name never changes another mistake's kind.
    const who = t.chat.partner, otherName = who === 'Lamir' ? 'Tessa' : 'Lamir';
    for (const v of [`Hi, ${who}! I'm fine, thanks.`, `Hello ${who}, I'm OK.`, `${who}, I'm fine.`, `I'm fine, thanks, ${who}.`, `hi ${who.toLowerCase()} I'm good`]) assert.equal(g(v).status, 'correct', `d4_c06: “${v}” (${who}) düzdür`);
    assert.equal(g(`Hi, ${who}! Im fine, thanks.`).status, 'partial', 'd4_c06: adla apostrofsuz — kiçik düzəliş');
    for (const v of [`Hi, ${otherName}! I'm fine, thanks.`, `I'm fine, thanks, ${otherName}.`]) assert.ok(g(v).status === 'wrong' && g(v).kind === 'situation', `d4_c06: başqa ad “${v}” səhvdir (situation)`);
    for (const v of [`Hi, ${who}!`, `${who}.`, `${who}!`, `Hi, ${who}! I'm fine, thanks. Pizza.`, `Hi, ${who}! ${who}!`]) assert.equal(g(v).status, 'wrong', `d4_c06: natamam / artıq mətn “${v}” düz deyil`);
    for (const [v, kind] of [[`Hi, ${who}! I fine.`, 'be'], [`Hi, ${otherName}! I fine.`, 'be'], [`Hi, ${who}! I'm not great.`, 'situation'], [`Hi, ${who}! How are you?`, 'reply']]) assert.equal(g(v).kind, kind, `d4_c06: “${v}” → ${kind}`);
    // Without a partner the name is not set aside (the grader is as before).
    assert.notEqual(L.gradeText({ ...t, chat: { ...t.chat, partner: undefined } }, `Hi, ${who}! I'm fine, thanks.`, false, {}).status, 'correct', 'd4_c06: tərəfsiz tapşırıqda ad kənara qoyulmur');
  }
}
// The address-name helper on its own: only a known name in an address position is set aside.
{
  assert.deepEqual(L.withoutAddress("Hi, Lamir! I'm fine."), { text: "Hi! I'm fine.", names: ['lamir'] }, 'ad salamdan sonra');
  assert.deepEqual(L.withoutAddress("I'm fine, thanks, İlora."), { text: "I'm fine, thanks.", names: ['ilora'] }, 'ad sonda');
  for (const v of ["Hi, I'm fine.", "I'm Lamir.", 'My name is Lamir.', 'Lamir.', "Hi, Pizza! I'm fine."]) assert.equal(L.withoutAddress(v), undefined, `“${v}”: müraciət adı yoxdur`);
  assert.ok(L.partnerNames({ speaker: 'B' }).has('lamir') && !L.partnerNames({ speaker: 'B' }).has('ilora'), 'speaker B → yalnız Lamir');
  assert.ok(L.partnerNames({ chat: { partner: 'Nora' } }).has('nora') && L.partnerNames({}).size === 0, 'chat.partner → ad; tərəfsiz → boş');
}
// W1.sesli d4_c09 (Nora): her name after the greeting is right, another one is not.
{
  const card = rawDesignLessons.map(l => L.resolveLesson(withScreens(l, allOn, new Set()))).flatMap(l => l.cards).find(c => c.id === 'd4_c09');
  const g = v => L.gradeText(card, v, false, { partial: true });
  assert.equal(card.chat.partner, 'Nora', 'd4_c09: tərəf Noradır');
  assert.equal(g("Hi, Nora! I'm fine, thanks. And you?").status, 'correct', 'd4_c09: “Hi, Nora! …” düzdür');
  assert.equal(g("Hi, Mila! I'm fine, thanks. And you?").kind, 'situation', 'd4_c09: başqa ad səhvdir');
  assert.notEqual(g('Hi, Nora!').status, 'correct', 'd4_c09: yalnız salam və ad düz deyil');
}
// W1.qaralama (d4_p2, u6d6_c06; waiting, checked anyway): the draft teaches nothing (no new-word card points at it), its
// broken copies fail on their own rule, and on the real tasks the unchanged draft is that mistake, the fix is right.
{
  for (const l of rawDesignLessons.map(x => withScreens(x, allOn, new Set()))) for (const v of l.vocabulary ?? []) {
    const c = [...l.cards, ...(l.pool ?? [])].find(x => x.id === v.teachCard);
    if (c?.screen === 'W1.qaralama') errors.push(`${c.id}: qaralama söz öyrətmir (vocabulary teachCard “${v.word}”)`);
  }
  const qd = { ...SCREEN_OVERRIDES[6].u6d6_c06, id: 'u6d6_c06', number: 6 };
  assert.deepEqual(screenProblems('test', qd), [], 'W1.qaralama u6d6_c06 qaydaları keçir');
  fails('qaralamasız W1.qaralama tutulmalıdır', { ...qd, draft: undefined }, 'qaralama (draft');
  fails('səhvsiz qaralama tutulmalıdır', { ...qd, draft: { ...qd.draft, text: qd.rule.answers[0] } }, 'nümunə cavabla eynidir');
  fails('düz qaralama tutulmalıdır', { ...qd, draft: { ...qd.draft, text: 'No, thanks. I am full.' } }, 'öz-özünə literal səhvi sayılmır');
  fails('başqa növlü qaralama tutulmalıdır', { ...qd, draft: { ...qd.draft, kind: 'be' } }, 'öz-özünə be səhvi sayılmır');
  fails('emojili qaralama tutulmalıdır', { ...qd, draft: { ...qd.draft, text: `${qd.draft.text} 😄` } }, 'emoji');
  fails('çatda duran qaralama tutulmalıdır', { ...qd, chat: { ...qd.chat, lines: [...qd.chat.lines, { from: 'G', text: qd.draft.text }] } }, 'öyrənənin sahəsindədir');
  for (const [unit, id] of [[1, 'd4_p2'], [6, 'u6d6_c06']]) {
    const lesson = rawDesignLessons.find(l => [...l.cards, ...(l.pool ?? [])].some(c => c.id === id));
    const on = L.resolveLesson(withScreens(lesson, allOn, new Set()));
    const card = [...on.cards, ...(on.pool ?? [])].find(c => c.id === id);
    assert.equal(card.screen, 'W1.qaralama', `${id} W1.qaralama ekranındadır (Bölmə ${unit})`);
    for (const t of [card, { ...card, ...card.review }]) {
      const g = v => L.gradeText(t, v, false, { partial: true, beTarget: L.lessonTeachesBe(on) });
      for (const v of [t.draft.text, `${t.draft.text} `, t.draft.text.replace(/[.!?]/g, '')]) assert.ok(g(v).status === 'wrong' && g(v).kind === t.draft.kind, `${id}: dəyişməmiş qaralama “${v}” ${t.draft.kind} səhvidir`);
      for (const a of t.rule.answers) assert.equal(g(a).status, 'correct', `${id}: düzəldilmiş “${a}” düzdür`);
    }
  }
}
// NEW_CONTENT (owner, 18 Dec 2026): a type change off the list fails; on the list it skips only the word-for-word rule —
// the screen's own rule still runs; the list itself names real overrides and says why.
{
  const typeErr = e => e.includes('tipi dəyişir');
  const real = overrideProblems(SCREEN_OVERRIDES, rawDesignLessons, {}).filter(typeErr);
  for (const id of Object.keys(NEW_CONTENT)) {
    const was = rawDesignLessons.flatMap(l => [...l.cards, ...(l.pool ?? [])]).find(c => c.id === id);
    const o = Object.values(SCREEN_OVERRIDES).map(list => list[id]).find(Boolean);
    if (o && was && o.type !== was.type) assert.ok(real.some(e => e.startsWith(`${id}:`)), `${id}: siyahısız tip dəyişikliyi tutulmalıdır`);
  }
  assert.ok(!overrideProblems(SCREEN_OVERRIDES, rawDesignLessons).some(typeErr), 'siyahıdakı tip dəyişikliyi keçməlidir');
  // Same type on a screen with no word-for-word rule (L1, R1, S1.novbe …): off the list it fails; a list entry for a
  // same-type W1 / S1 / S3 override fails too (it would switch the word-for-word rule off).
  const listErr = e => e.includes('NEW_CONTENT siyahısında olmalıdır');
  const unlisted = overrideProblems(SCREEN_OVERRIDES, rawDesignLessons, {}).filter(listErr);
  for (const id of ['d4_c05', 'd4_c07', 'd4_c08', 'u6d5_c08']) assert.ok(unlisted.some(e => e.startsWith(`${id}:`)), `${id}: siyahısız eyni tipli yeni məzmun tutulmalıdır`);
  assert.ok(overrideProblems(SCREEN_OVERRIDES, rawDesignLessons, { ...NEW_CONTENT, d4_c11: 'test' }).some(e => e.startsWith('d4_c11: NEW_CONTENT girişi')), 'S1.basla-nın sözbəsöz qaydasını söndürən giriş tutulmalıdır');
  // A made-up W1.sesli (write) over the choice card d4_c07 (replacedCards finds only ids that have an override): off the list → the type rule; on the list → no word-for-word
  // errors, but W1.sesli's own rule still catches a missing voice message.
  const choiceId = 'd4_c07';
  const fake = { ...w1, review: { ...w1.review } };
  const off = overrideProblems({ [unit1]: { [choiceId]: fake } }, rawDesignLessons, {});
  assert.ok(off.some(e => e.startsWith(`${choiceId}: tipi dəyişir (choice → write)`)), 'NEW_CONTENT-də olmayan tip dəyişikliyi tutulmalıdır');
  assert.ok(off.some(e => e.includes('köhnə kartdakından fərqlidir')), 'siyahıda olmayan W1 sözbəsöz yoxlanmalıdır');
  const on = overrideProblems({ [unit1]: { [choiceId]: fake } }, rawDesignLessons, { [choiceId]: 'test' });
  assert.deepEqual(on, [], 'siyahıdakı yeni məzmunlu W1 öz qaydasını ödəyirsə keçməlidir');
  const onBroken = overrideProblems({ [unit1]: { [choiceId]: { ...fake, audio: undefined } } }, rawDesignLessons, { [choiceId]: 'test' });
  assert.ok(onBroken.some(e => e.includes('səsli mesaj (audio) yoxdur')), 'siyahıdakı override-ın ekran qaydası yenə işləməlidir');
  // The same content rule stays strict for an override off the list whose type is the same (existing W1 tests above).
  assert.ok(newContentListProblems({ nope_c99: 'x' }, SCREEN_OVERRIDES).some(e => e.includes('belə override yoxdur')), 'köhnəlmiş NEW_CONTENT girişi tutulmalıdır');
  assert.ok(newContentListProblems({ [choiceId]: ' ' }, { [unit1]: { [choiceId]: fake } }).some(e => e.includes('səbəb')), 'səbəbsiz NEW_CONTENT girişi tutulmalıdır');
}
// Switch rules: a broken withScreens must be caught (it changes a card without override / loses the progress).
{
  // A lesson with an override that is shown (a waiting one keeps the old card, so nothing could be caught there).
  const raw = rawDesignLessons.find(l => (l.unit ?? 1) === Number(unit1) && l.cards.some(c => list1[c.id] && !SCREENS_WAITING.has(c.id)));
  const catches = (what, ws, needle) => assert.ok(switchProblems(raw, allOn, ws).some(e => e.includes(needle)), `${what} (“${needle}”)`);
  assert.equal(switchProblems(raw, allOn).length, 0, 'düzgün withScreens keçməlidir');
  catches('override olmayan kartı dəyişən withScreens', (l, on) => { const a = withScreens(l, on); return { ...a, cards: a.cards.map(c => list1[c.id] ? c : { ...c }) }; }, 'override olmayan kart dəyişib');
  catches('nömrəni itirən withScreens', (l, on) => { const a = withScreens(l, on); return { ...a, cards: a.cards.map(c => list1[c.id] ? { ...c, number: 99 } : c) }; }, 'id / nömrə / hintAssists');
  catches('irəliləməni dəyişən withScreens', (l, on) => { const a = withScreens(l, on); return { ...a, cards: a.cards.map(c => list1[c.id] ? { ...c, progress: 'optional' } : c) }; }, 'T4 B');
  catches('iki dəfə çevirəndə dəyişən withScreens', (l, on) => withScreens({ ...l, title: `${l.title}!` }, on), 'iki dəfə çevirmək');
  catches('sönük açarda dərsi dəyişən withScreens', (l, on) => on[unit1] ? withScreens(l, on) : { ...l, title: 'x' }, 'açar sönük olanda');
  catches('ON → OFF → ON-da fərqli withScreens', (() => { let off = 0; return (l, on) => { if (!on[unit1]) off++; const a = withScreens(l, on); return off > 1 ? { ...a, title: `${a.title}#` } : a; }; })(), 'ON → OFF → ON');
  catches('V2 ekranını qoymayan withScreens', (l, on) => { const a = withScreens(l, on); return { ...a, cards: a.cards.map(c => list1[c.id] ? { ...c, screen: undefined } : c) }; }, 'V2 ekranı qoyulmayıb');
  catches('təsadüfi nəticə verən withScreens', (() => { let n = 0; return (l, on) => { const a = withScreens(l, on); n++; return { ...a, title: `${a.title}${n}` }; }; })(), 'fərqli nəticə');
}
const { review: _r, ...noReview } = kime;
assert.ok(overrideProblems({ [unit1]: { ...list1, [Object.keys(list1)[0]]: noReview } }, rawDesignLessons).length, 'təkrarsız override tutulmalıdır');
assert.ok(overrideProblems({ [unit1]: { ...list1, nope_c99: kime } }, rawDesignLessons).length, 'köhnə kartı olmayan override tutulmalıdır');
assert.ok(overrideProblems({ [unit1]: { ...list1, [Object.keys(list1)[0]]: { ...kime, number: 1 } } }, rawDesignLessons).length, 'nömrə yazan override tutulmalıdır');
// T4 B on a made-up override: a VOICE card replaced by an R1 drag stays optional (the old card decides).
const voiceLesson = rawDesignLessons.find(l => (l.unit ?? 1) === Number(unit1) && l.cards.some(c => c.type === 'voice'));
const voice = voiceLesson.cards.find(c => c.type === 'voice');
const saved = SCREEN_OVERRIDES[unit1];
SCREEN_OVERRIDES[unit1] = { [voice.id]: kime };
try {
  const fake = withScreens(voiceLesson, { [unit1]: true }, new Set()); // made-up override: nothing waits
  assert.equal(fake.cards.find(c => c.id === voice.id).type, 'drag', 'sınaq override-ı tətbiq olunmalıdır');
  assert.ok(L.lessonTaskIds(fake).optional.includes(voice.id), 'səs kartının yerinə gələn kart könüllü qalmalıdır (T4 B)');
  assert.deepEqual(L.lessonTaskIds(fake), L.lessonTaskIds(voiceLesson), 'irəliləmə köhnə kartla eyni qalmalıdır');
} finally { SCREEN_OVERRIDES[unit1] = saved; }

// The L1 pictures and their “Thanks!” mouths are the ones scripts/build-table-art.py makes (the mouth over the same
// picture, measured — owner, 17 Dec 2026: the reaction must not make anyone jump).
{
  const { spawnSync } = require('child_process');
  const has = spawnSync('python3', ['-c', 'import PIL'], { encoding: 'utf8' });
  if (has.status !== 0) { console.error("Cannot find module 'pillow' (python3 -m pip install pillow)"); process.exit(1); }
  const r = spawnSync('python3', [require('path').join(__dirname, 'build-table-art.py'), '--check'], { encoding: 'utf8' });
  if (r.status !== 0) errors.push(`L1 şəkilləri: ${(r.stderr || r.stdout).trim()}`);
  const art = require('fs').readFileSync(require('path').join(__dirname, '../src/data/screens/tableArt.ts'), 'utf8');
  for (const a of GIVE_TALK_ART) if (!new RegExp(`\\b${a}: \\{ src: require\\([^)]*\\), talk: \\{`).test(art)) errors.push(`${a}: tableArt.ts-də “Thanks!” ağzı yoxdur`);
}

// S1 table scenes (speakScene.ts, owner's S1 task 17 Dec 2026): every place key is an S1 face-to-face card (main or
// `id@review`) of a switched-on unit; a pictured stranger has no character, speaks in the picture's own voice
// (GIVE_ART_VOICE — the café worker is strangerM, never another voice, AGENTS 22; the card's `voice` says it, never the
// man/woman word guess) and every line has a mouth timeline.
function sceneProblems(places, strangers, lessons) {
  const out = [];
  const card = key => {
    const [id, rev] = key.split('@');
    for (const l of lessons) if ([...l.cards, ...(l.pool ?? [])].some(c => c.id === id)) return rev ? L.reviewTask(l, id) : [...l.cards, ...(l.pool ?? [])].find(c => c.id === id);
    return undefined;
  };
  for (const key of new Set([...Object.keys(places), ...Object.keys(strangers)])) {
    const t = card(key);
    if (!t) { out.push(`səhnə ${key}: belə kart tətbiqdə yoxdur`); continue; }
    if (!(['S1.cavab', 'S1.ozun'].includes(t.screen) && (t.channel ?? 'face') === 'face') && !['S3.budaq', 'S3.temir', 'S3.baslat'].includes(t.screen)) out.push(`səhnə ${key}: S1 üz-üzə və ya S3 kartı deyil`);
    if (!places[key]) out.push(`səhnə ${key}: yer (SPEAK_PLACE) yoxdur`);
    const art = strangers[key];
    if (!art) { if (t.speaker !== 'G' && t.speaker !== 'B') out.push(`səhnə ${key}: masada oturan yoxdur (İlora / Lamir və ya SPEAK_STRANGER)`); continue; }
    if (t.speaker) out.push(`səhnə ${key}: ${art} personaj deyil, amma kartda speaker var`);
    if (!TABLE_ART[art]) out.push(`səhnə ${key}: ${art} masa şəkli yoxdur`);
    const voice = GIVE_ART_VOICE[art];
    // Every line the pictured partner says on screen: the S1 line, or each S3 partner line (branches and repairs too).
    const said = t.dialogue ? voicedLines(resolveNames(t)) : voicedLines(resolveNames(t)).filter(l => l.text === t.audio);
    if (!said.length || said.some(l => l.role !== voice)) out.push(`səhnə ${key}: ${art} ${voice} səsi ilə danışmalıdır (${said.map(l => `“${l.text}” ${l.role}`).join(', ') || 'səssiz'})`);
    for (const l of said) if (!(SCENE_LIPS[voice] ?? []).includes(l.text)) out.push(`səhnə ${key}: “${l.text}” lipsync-scene.json-da (${voice}) yoxdur — ağız tərpənməz`);
  }
  return out;
}
// Checked on the lessons with every unit switched on: a unit switched off simply shows no V2 card (and no scene).
// Waiting overrides too (SCREENS_WAITING): their scenes and faces are checked before they are let in.
const onLessons = rawDesignLessons.map(l => withScreens(l, allOn, new Set()));
errors.push(...sceneProblems(SPEAK_PLACE, SPEAK_STRANGER, onLessons));
{
  const bad = (what, places, strangers, needle) => assert.ok(sceneProblems(places, strangers, onLessons).some(e => e.includes(needle)), `${what} (“${needle}” gözlənilirdi)`);
  bad('ofisdəki təkrar kafe şəklini almamalıdır', { ...SPEAK_PLACE, 'u6d4_c08@review': 'cafe' }, { ...SPEAK_STRANGER, 'u6d4_c08@review': 'cafeman' }, 'strangerM səsi ilə');
  { // a pictured line with no mouth timeline (the office colleague's “Milk?” taken out of lipsync-scene.json)
    const saved = SCENE_LIPS.strangerF; SCENE_LIPS.strangerF = saved.filter(t => t !== 'Milk?');
    try { bad('ağız xətti olmayan səhnə tutulmalıdır', SPEAK_PLACE, SPEAK_STRANGER, 'lipsync-scene.json'); } finally { SCENE_LIPS.strangerF = saved; }
  }
  bad('S1 / S3 olmayan kart səhnə ala bilməz', { ...SPEAK_PLACE, d4_c09: 'course' }, SPEAK_STRANGER, 'S1 üz-üzə və ya S3 kartı deyil');
  bad('kafe işçisi başqa səslə danışa bilməz', SPEAK_PLACE, { ...SPEAK_STRANGER, u6d4_c08: 'bun' }, 'strangerF səsi ilə');
  bad('yeri olmayan səhnə tutulmalıdır', {}, SPEAK_STRANGER, 'yer (SPEAK_PLACE) yoxdur');
  { // without the card's own `voice` the word guess reads “Kafe işçisi” as a woman — that must be caught (AGENTS 22)
    const noVoice = onLessons.map(l => ({ ...l, cards: l.cards.map(c => (c.id === 'u6d4_c08' ? (({ voice: _v, ...c2 }) => c2)(c) : c)) }));
    assert.ok(sceneProblems(SPEAK_PLACE, SPEAK_STRANGER, noVoice).some(e => e.includes('u6d4_c08') && e.includes('strangerM səsi ilə')), 'səsi göstərilməyən kafe işçisi tutulmalıdır');
  }
  bad('olmayan kart tutulmalıdır', { nope_c99: 'cafe' }, {}, 'belə kart tətbiqdə yoxdur');
}
// One face, one person (owner, 18 Dec 2026): a picture is always the same person in a unit — the R1 guest, the L1
// person, the W1 chat face, the S1 / S3 pictured partner. Its name on screen is the same on every card (Nora, Kafe işçisi).
// One card's two versions tell the same moment twice, so there an unnamed guest may be described by what they do
// (an R1 guest described by what they do); across cards the name must be the same.
function facePeople(lessons, strangers) {
  const seen = new Map(); // `unit|art` → Map(name → where)
  const add = (unit, art, name, where) => {
    if (!art || !name) return;
    const k = `${unit}|${art}`;
    if (!seen.has(k)) seen.set(k, new Map());
    const card = where.split('@')[0];
    if (![...seen.get(k)].some(([n, w]) => n === name || w.split('@')[0] === card)) seen.get(k).set(name, where);
  };
  for (const l of lessons) {
    const unit = l.unit ?? 1;
    for (const c of [...l.cards, ...(l.pool ?? [])]) {
      if (!L.isTask(c)) continue;
      for (const [t0, tag] of [[c, ''], ...(c.review ? [[L.reviewTask(l, c.id), '@review']] : [])]) {
        const t = resolveNames(t0), where = `${c.id}${tag}`;
        for (const p of t.people ?? []) add(unit, t.guests?.[p.id]?.art, p.label, where);
        for (const p of t.give?.people ?? []) add(unit, p.art, p.label, where);
        for (const p of t.overheard?.people ?? []) add(unit, p.art, p.label, where);
        if (t.chat?.face) add(unit, t.chat.face, t.chat.partner, where);
        if (t.thread?.face) add(unit, t.thread.face, t.thread.partner, where); // W1.iki: the timeline partner's face
        if (t.chat?.group?.replyBy?.face) add(unit, t.chat.group.replyBy.face, t.chat.group.replyBy.name, where); // W1 group chat: the member who reacts
        for (const l of t.chatPick?.lines ?? []) add(unit, l.face, l.name, where);
        const art = strangers[where] ?? (tag ? undefined : strangers[c.id]);
        if (art && t.screen) add(unit, art, t.dialogue?.role?.name ?? t.situation?.who, where);
      }
    }
  }
  const out = [];
  for (const [k, names] of seen) if (names.size > 1) out.push(`bir sifət — bir adam: ${k} ${[...names].map(([n, w]) => `“${n}” (${w})`).join(', ')}`);
  return out;
}
errors.push(...facePeople(onLessons, SPEAK_STRANGER));
// W1 group chats (Opus review, 19 Dec 2026): the member who reacts is named by their own placeholder ({G} for G …), and
// the reaction is emoji only — a group line with words would be voiced from chat.from, not from this member (rule 22).
function groupChatProblems(lessons) {
  const out = [];
  for (const l of lessons) for (const c of [...l.cards, ...(l.pool ?? [])]) {
    if (!L.isTask(c)) continue;
    for (const [t, where] of [[c, c.id], ...(c.review ? [[L.reviewTask(l, c.id), `${c.id}@review`]] : [])]) {
      const g = t.chat?.group; if (!g) continue;
      const r = g.replyBy;
      if (!r || !['G', 'B', 'F'].includes(r.from) || r.name !== `{${r.from}}`) out.push(`${where}: chat.group.replyBy — from (${r?.from}) və ad (${r?.name}) eyni adam deyil`);
      if (!Number.isInteger(g.members) || g.members < 3) out.push(`${where}: chat.group.members ən azı 3`);
      if (/\p{L}/u.test(t.chat.reply ?? '')) out.push(`${where}: qrup reaksiyası yalnız emoji olur (söz chat.from səsi ilə oxunardı)`);
    }
  }
  return out;
}
errors.push(...groupChatProblems(onLessons));
{
  const withGroup = (patch) => onLessons.map(l => ({ ...l, cards: l.cards.map(c => (c.id === 'd2_c03' ? { ...c, chat: { ...c.chat, ...patch(c.chat) } } : c)) }));
  assert.ok(onLessons.some(l => l.cards.some(c => c.id === 'd2_c03' && c.chat?.group)), 'd2_c03 qrup çatı olmalıdır (yoxlamanın özünü sınamaq üçün)');
  assert.ok(groupChatProblems(withGroup(ch => ({ group: { ...ch.group, replyBy: { from: 'B', name: '{G}' } } }))).some(e => e.includes('eyni adam deyil')), 'qrupda from/ad uyğunsuzluğu tutulmalıdır');
  assert.ok(groupChatProblems(withGroup(() => ({ reply: 'Hi! 👋' }))).some(e => e.includes('yalnız emoji')), 'qrupda sözlü reaksiya tutulmalıdır');
}
{ // S2.sec: an empty thanks is a silent smile; only spaces or none is still a mistake.
  const c10 = onLessons.flatMap(l => l.cards).find(c => c.id === 'd3_c10');
  assert.ok(c10?.act && c10.act.thanks === '', 'd3_c10: səssiz gülüş (boş thanks) gözlənilirdi');
  assert.ok(!s2ModeProblems('S2.sec', c10).some(e => e.includes('act.thanks')), 'boş thanks (səssiz gülüş) xəta sayılmamalıdır');
  for (const bad of ['  ', undefined]) assert.ok(s2ModeProblems('S2.sec', { ...c10, act: { ...c10.act, thanks: bad } }).some(e => e.includes('act.thanks yoxdur')), `thanks ${JSON.stringify(bad)} tutulmalıdır`);
}
{
  const two = facePeople(onLessons.map(l => ({ ...l, cards: l.cards.map(c => (c.id === 'd4_c05' ? { ...c, give: { ...c.give, people: c.give.people.map(p => (p.art === 'bun' ? { ...p, label: 'Qadın' } : p)) } } : c)) })), SPEAK_STRANGER);
  assert.ok(two.some(e => e.includes('1|bun')), 'eyni sifətə ikinci ad tutulmalıdır (bir sifət — bir adam)');
  // W1.iki's timeline partner (thread.face) is counted too: the acquaintance under another name is caught.
  assert.ok(onLessons.some(l => l.cards.some(c => c.id === 'd1_c10' && c.thread?.face === 'glasses')), 'd1_c10: tanışın sifəti (glasses) gözlənilirdi');
  const renamed = facePeople(onLessons.map(l => ({ ...l, cards: l.cards.map(c => (c.id === 'd1_c10' ? { ...c, thread: { ...c.thread, partner: 'Tanışın' } } : c)) })), SPEAK_STRANGER);
  assert.ok(renamed.some(e => e.includes('1|glasses')), 'W1.iki: thread sifətinə ikinci ad tutulmalıdır');
}
// S3 d4_c12 on the real task: turn 1 is the old card (every answer it took is still right; one part → held, “I fine” →
// a mistake, never held); asking back tags “andYou” (her “OK, thanks!”); turn 2 is a goodbye. Broken copies fail on their rule.
{
  const talk = rawDesignLessons.map(l => L.resolveLesson(withScreens(l, allOn))).flatMap(l => l.cards).find(c => c.id === 'd4_c12');
  assert.equal(talk?.screen, 'S3.budaq', 'd4_c12 S3 ekranındadır (açar ON)');
  const oldTalk = rawDesignLessons.flatMap(l => l.cards).find(c => c.id === 'd4_c12');
  for (const [t, o] of [[talk, oldTalk], [{ ...talk, ...talk.review }, { ...oldTalk, ...oldTalk.review }]]) {
    const [meet, bye] = t.dialogue.steps.filter(st => st.kind === 'learner');
    const as = st => ({ ...t, rule: st.rule, variants: st.variants, situation: { who: '', samples: st.samples, parts: st.parts ?? [] } });
    const g = (st, v) => L.gradeText(as(st), v, true, { partial: true });
    for (const v of ["You too! I'm fine, thanks.", "Nice to meet you too! I'm OK. And you?", 'You too! Fine, thanks.', ...o.rule.answers]) {
      const was = L.gradeText(o, v, true, { partial: true }).status;
      if (was === 'correct') assert.equal(g(meet, v).status, 'correct', `d4_c12: “${v}” köhnə kartda düz idi, 1-ci növbədə də düzdür`);
    }
    assert.ok(L.partsMissing(as(meet), 'You too!'), 'd4_c12: yalnız xoş söz → Bir hissə qaldı');
    assert.ok(L.partsMissing(as(meet), "I'm fine, thanks."), 'd4_c12: yalnız hal → Bir hissə qaldı');
    assert.ok(!L.partsMissing(as(meet), 'I fine.'), 'd4_c12: “I fine” səhvdir, Bir hissə qaldı deyil');
    assert.ok(!L.partsMissing(as(meet), "You too! I'm fine."), 'd4_c12: tam cavab saxlanmır');
    assert.ok(new RegExp(meet.tags.andYou, 'iu').test("You too! I'm fine. And you?") && !new RegExp(meet.tags.andYou, 'iu').test("You too! I'm fine."), 'd4_c12: andYou teqi yalnız geri soruşanda');
    for (const v of ['Bye!', 'Goodbye!', 'OK, bye!']) assert.equal(g(bye, v).status, 'correct', `d4_c12: 2-ci növbədə “${v}” düzdür`);
    for (const v of ['Hello!', "I'm fine.", 'You too!']) assert.notEqual(g(bye, v).status, 'correct', `d4_c12: 2-ci növbədə “${v}” sağollaşma deyil`);
    assert.equal(g(meet, 'Bye!').status === 'correct', false, 'd4_c12: 1-ci növbədə “Bye!” düz deyil');
  }
  const s3 = talk;
  const step = (i, patch) => ({ ...s3, dialogue: { ...s3.dialogue, steps: s3.dialogue.steps.map((st, j) => (j === i ? { ...st, ...patch } : st)) } });
  const learner1 = s3.dialogue.steps.findIndex(st => st.kind === 'learner');
  fails('voice olmayan S3 tutulmalıdır', { ...s3, type: 'write' }, 'S3.budaq = voice');
// S2 (waiting override, checked anyway): broken copies fail on their own rule.
{
  const s2 = SCREEN_OVERRIDES[6].u6d2_c07;
  const t2 = { ...s2, id: 'u6d2_c07', number: 8 };
  assert.deepEqual(screenProblems('test', t2), [], 'S2 u6d2_c07 qaydaları keçir');
  fails('cavaba uyğun olmayan hərəkət tutulmalıdır', { ...t2, act: { ...t2.act, tray: { ...t2.act.tray, right: 'added' } } }, 'cavaba uyğun deyil');
  fails('cavabı verən tapşırıq mətni tutulmalıdır', { ...t2, prompt: `${t2.prompt} No, I don't.` }, 'ekran mətni cavabı verir');
  fails('sualı verən ipucu tutulmalıdır', { ...t2, hint: 'De: Do you like milk?' }, 'ekran mətni cavabı verir');
  fails('adsız tərəf tutulmalıdır', { ...t2, replyBy: undefined }, 'replyBy');
  fails('act-sız S2 tutulmalıdır', { ...t2, act: undefined }, 'act yoxdur');
  fails('əvvəlcədən səs tutulmalıdır', { ...t2, audio: 'Coffee?' }, 'əvvəl öyrənən soruşur');
  // Canon (owner §4): Tessa saying yes to milk, or İlora to sugar, is against the canon even when the tray follows it.
  fails('kanona zidd cavab tutulmalıdır', { ...t2, act: { ...t2.act, answer: 'Yes, I do.', tray: { ...t2.act.tray, right: 'added' } } }, 'S2 kanonu');
  fails('kanona zidd təkrar (İlora şəkər) tutulmalıdır', { ...t2, ...t2.review, act: { ...t2.review.act, answer: 'Yes, I do.', tray: { ...t2.review.act.tray, right: 'added' } } }, 'S2 kanonu: G sugar sevmir');
  fails('kanonda olmayan cüt tutulmalıdır', { ...t2, replyBy: 'B' }, 'S2_CANON-da yoxdur');
}
// Faza 2 paket E: S2.sec (d3_c10) and S2.qeyd (u2d4_c12) — both versions pass; broken copies fail on their own rule.
{
  const { askModeScreens, s2QeydHeld } = require('../src/data/screens/askModes.ts');
  const sec = { ...askModeScreens[1].d3_c10, id: 'd3_c10', number: 10 }, qeyd = { ...s2QeydHeld.u2d4_c12, id: 'u2d4_c12', number: 12 };
  for (const [what, x] of [['S2.sec d3_c10', sec], ['S2.sec d3_c10 review', { ...sec, ...sec.review }], ['S2.qeyd u2d4_c12', qeyd], ['S2.qeyd u2d4_c12 review', { ...qeyd, ...qeyd.review }]])
    assert.deepEqual(screenProblems('test', x), [], `${what} qaydaları keçir`);
  assert.ok(SCREENS_WAITING.has('d3_c10'), 'Faza 2 S2.sec pilotu SCREENS_WAITING-də gözləyir');
  assert.ok(!Object.values(SCREEN_OVERRIDES).some(list => list.u2d4_c12), 'u2d4_c12 saxlanılıb: öyrənən köhnə kartı görür (sahib, 19 Dek 2026)');
  // Canon (owner 19 Dec 2026, BIRTALK §1.15): no Tessa before Bölmə 4 — no 'F' partner and no friend voice in these cards.
  for (const x of [sec, sec.review, qeyd, qeyd.review]) assert.ok(x.voice !== 'friend' && x.replyBy !== 'F' && !JSON.stringify(x).includes('{F'), 'Bölmə 1–3 S2: Tessa yoxdur');
  const act = (x, patch) => ({ ...x, act: { ...x.act, ...patch } });
  fails('S2.sec: adını verən yazı tutulmalıdır', { ...sec, prompt: 'Ziyafətdə Nora ilə tanış ol.\nKartını ona ver.' }, 'ekran mətni cavabı verir');
  fails('S2.sec: adla çağırılan tanış tutulmalıdır', act(sec, { partner: { art: 'bun', label: 'Nora' } }), 'ekran mətni cavabı verir');
  fails('S2.sec: adı deyən ilk sətir tutulmalıdır', act(sec, { opener: "Hi! I'm Nora." }), 'act.opener cavabı verir');
  fails('S2.sec: cavaba uyğun olmayan kart tutulmalıdır', act(sec, { pick: { ...sec.act.pick, right: '{NE:G}' } }), 'yalnız düz kartı');
  fails('S2.sec: seçimlərdə olmayan kart tutulmalıdır', act(sec, { pick: { options: ['{NE:B}', '{NE:G}', 'Mina'], right: 'Nora' } }), 'düz kart seçimlərin arasında deyil');
  fails('S2.sec: başqa səslə danışan şəkil tutulmalıdır', { ...sec, voice: 'strangerM' }, 'şəklin öz səsi deyil');
  fails('S2.sec: personaj (replyBy) tutulmalıdır', { ...sec, replyBy: 'G' }, 'replyBy / speaker olmur');
  fails('S2.sec: ağzı tərpənməyən sətir tutulmalıdır', act(sec, { thanks: 'Thank you!' }), 'lipsync-scene.json');
  fails('S2.sec: şəkilsiz tanış tutulmalıdır', act(sec, { partner: undefined }), 'act.partner şəkli');
  fails('S2.sec: sualdan əvvəl səs (audio) tutulmalıdır', { ...sec, audio: 'Hi!' }, 'ilk sətir act.opener-dir');
  fails('S2.qeyd: hərfləri deməyən cavab tutulmalıdır', act(qeyd, { answer: "It's Tbilisi." }), 'qeydin hərflərini');
  fails('S2.qeyd: hərfləri deyən ilk sətir tutulmalıdır', act(qeyd, { opener: "It's T-B-I-L-I-S-I." }), 'act.opener cavabı verir');
  fails('S2.qeyd: cavabı yazan tapşırıq mətni tutulmalıdır', { ...qeyd, prompt: 'Həmkarın Tbilisi şəhərindəndir.\nYaz.' }, 'ekran mətni cavabı verir');
  fails('S2.qeyd: qeydsiz S2.qeyd tutulmalıdır', act(qeyd, { note: undefined }), 'act.note');
  fails('S2.qeyd: voice olmayan tutulmalıdır', { ...qeyd, type: 'write' }, 'S2.qeyd = voice');
}
  fails('dialoqsuz S3 tutulmalıdır', { ...s3, dialogue: undefined }, 'dialogue yoxdur');
  fails('audio ilə başlamayan dialoq tutulmalıdır', step(0, { text: 'Hello!' }), 'ilk sətir audio-dur');
  fails('bağlanışı olmayan dialoq tutulmalıdır', { ...s3, dialogue: { ...s3.dialogue, steps: s3.dialogue.steps.slice(0, -1) } }, 'closing');
  fails('rolsuz dialoq tutulmalıdır', { ...s3, dialogue: { ...s3.dialogue, role: { ...s3.dialogue.role, reason: '' } } }, 'rol kartı');
  fails('personajın danışdığı S3 tutulmalıdır', { ...s3, speaker: 'G' }, 'adsız tanış danışır');
  fails('səhv nümunə tutulmalıdır', step(learner1, { samples: ['Bye!'] }), 'nümunə “Bye!” düz sayılmır');
  fails('cavabı verən ipucu tutulmalıdır', step(learner1, { hint: "Sadəcə de: You too! I'm fine, thanks." }), 'ipucu cavabı verir');
  fails('cavabı verən tapşırıq mətni tutulmalıdır', { ...s3, prompt: "Kursdasan.\nDe: You too! I'm fine, thanks." }, 'tapşırıq mətni cavabı verir');
  fails('teqi olmayan budaq tutulmalıdır', step(learner1, { tags: {} }), 'heç bir növbədə teq deyil');
  sharedFails('1-ci növbəsi köhnə kart olmayan S3 tutulmalıdır', { d4_c12: { ...list1.d4_c12, dialogue: { ...list1.d4_c12.dialogue, steps: list1.d4_c12.dialogue.steps.map(st => (st.kind === 'learner' && st.id === 'meet' ? { ...st, variants: [] } : st)) } } }, '1-ci növbə köhnə kartın');
}
// u6d4_c08 on S1 (the café worker): a speaking task with no character passes the S1 rule; with a character's voice it fails.
{
  const cafe = onLessons.flatMap(l => l.cards).find(c => c.id === 'u6d4_c08');
  assert.equal(cafe?.screen, 'S1.cavab', 'u6d4_c08 S1 ekranında olmalıdır');
  assert.deepEqual(screenProblems('u6d4_c08', cafe), [], 'u6d4_c08 S1 qaydalarını ödəməlidir');
  fails('xarakter səsi ilə adsız danışan tutulmalıdır', { ...cafe, situation: { ...cafe.situation, who: '{G}' } }, 'kim danışır datada yazılmalıdır');
}

// The card's version on screen (17 Dec 2026: the office version of u6d4_c08 showed the café, because the picture
// followed the end-of-lesson retry pass instead of the version). Every way a card is shown, with its expected version.
{
  const { isSecondVersion: v } = require('../src/utils/screens/cardVersion.ts');
  const cases = [
    [{ hasReview: true, reviewing: false, swapped: false }, false, 'dərsdə, dəyişdirilməyən kart → əsas'],
    [{ hasReview: true, reviewing: false, swapped: true }, true, 'dərsdə, dəyişdirilmiş kart → 2-ci'],
    [{ hasReview: true, reviewing: true, swapped: false }, true, 'sonda təkrar, dəyişdirilməyən kart → 2-ci'],
    [{ hasReview: true, reviewing: true, swapped: true }, false, 'sonda təkrar, dəyişdirilmiş kart → əsas'],
    [{ hasReview: true, checkVersion: 'review', reviewing: false, swapped: false }, true, 'Bacarıq yoxlaması 2-ci'],
    [{ hasReview: true, checkVersion: 'main', reviewing: false, swapped: true }, false, 'Bacarıq yoxlaması əsas'],
    [{ hasReview: false, reviewing: true, swapped: false }, false, '2-ci variantı olmayan kart həmişə əsas'],
    [{ hasReview: false, checkVersion: 'review', reviewing: false, swapped: true }, false, '2-ci variantı olmayan kart (yoxlamada da) əsas'],
  ];
  for (const [o, want, what] of cases) assert.equal(v(o), want, `kartın variantı: ${what}`);
  // The screen asks this helper (not `reviewing` alone) for its picture key.
  const dl = fs.readFileSync(path.join(__dirname, '../src/components/design/DesignLesson.tsx'), 'utf8');
  assert.ok(/const sceneKey = isSecondVersion\(/.test(dl), 'S1 səhnəsinin açarı isSecondVersion ilə seçilməlidir');
}

// Faza 2 paket C: S1.ozun d2_c08 (waits in SCREENS_WAITING) — its rule passes, broken copies fail.
{
  const o = SCREEN_OVERRIDES[1].d2_c08;
  assert.equal(o?.screen, 'S1.ozun', 'd2_c08 S1.ozun override-dur');
  const ozun = { ...o, id: 'd2_c08', number: 8 };
  assert.deepEqual(screenProblems('d2_c08', ozun), [], 'd2_c08 S1.ozun qaydalarını ödəməlidir');
  assert.deepEqual(screenProblems('d2_c08 (təkrar)', { ...ozun, ...o.review }), [], 'd2_c08 təkrarı S1.ozun qaydalarını ödəməlidir');
  fails('səssiz S1.ozun tutulmalıdır', { ...ozun, audio: undefined }, 'audio yoxdur');
  fails('danışanı yazılmayan S1.ozun tutulmalıdır', { ...ozun, speaker: undefined }, 'tərəf personajdır');
  fails('öz faktı olmayan nümunə tutulmalıdır', { ...ozun, situation: { ...ozun.situation, samples: ["Hello! I'm Lamir"] } }, 'öyrənənin öz faktı deyil');
  fails('tək hissəli S1.ozun tutulmalıdır', { ...ozun, situation: { ...ozun.situation, parts: ozun.situation.parts.slice(0, 1) } }, 'ən azı 2 hissə');
  fails('cavabı verən mətn tutulmalıdır', { ...ozun, prompt: "De: Hello! I'm [ad]" }, 'cavabı verir');
  assert.ok(SCREENS_WAITING.has('d2_c08'), 'd2_c08 sahib təsdiqləyənə qədər SCREENS_WAITING-dədir');
  assert.equal(tessaCanonProblems({ 1: { x: { ...o, speaker: 'F' } } }).length, 1, 'Bölmə 1-də Tessa tutulmalıdır');
  assert.equal(tessaCanonProblems({ 4: { x: { ...o, speaker: 'F' } } }).length, 0, 'Bölmə 4-də Tessa ola bilər');

  // S3.temir d7_c13 / S3.baslat d1_c11b: their rules pass (main and review), broken copies fail.
  const temir = { ...SCREEN_OVERRIDES[1].d7_c13, id: 'd7_c13', number: 13 }, baslat = { ...SCREEN_OVERRIDES[1].d1_c11b, id: 'd1_c11b', number: 13 };
  for (const [k, x] of [['d7_c13', temir], ['d1_c11b', baslat]]) {
    assert.deepEqual(screenProblems(k, x), [], `${k} ${x.screen} qaydalarını ödəməlidir`);
    assert.deepEqual(screenProblems(`${k} (təkrar)`, { ...x, ...x.review }), [], `${k} təkrarı qaydaları ödəməlidir`);
    assert.ok(SCREENS_WAITING.has(k), `${k} SCREENS_WAITING-dədir`);
  }
  const steps = temir.dialogue.steps;
  const swap = (i, st) => ({ ...temir, dialogue: { ...temir.dialogue, steps: steps.map((x, j) => (j === i ? st : x)) } });
  fails('sürətsiz ilk sətir tutulmalıdır', swap(0, { ...steps[0], rate: undefined }), 'sürətlidir');
  fails('yavaş olmayan təkrar tutulmalıdır', swap(2, { ...steps[2], rate: undefined }), 'yavaş təkrarlayır');
  fails('buraxılmayan cavab növbəsi tutulmalıdır', swap(3, { ...steps[3], skipOn: undefined }), 'skipOn answered');
  fails('birbaşa cavabı qəbul etməyən təmir tutulmalıdır', swap(1, { ...steps[1], rule: { goals: ['slow'], answers: steps[1].rule.answers } }), 'birbaşa cavab da düzdür');
  fails('adı yazılmayan tərəf tutulmalıdır', { ...temir, speaker: undefined }, 'tərəf personajdır');
  fails('cavabı verən ipucu tutulmalıdır', swap(1, { ...steps[1], hint: 'De: More slowly, please' }), 'ipucu cavabı verir');
  const bs = baslat.dialogue.steps;
  fails('əvvəl danışan tərəf tutulmalıdır (S3.baslat)', { ...baslat, audio: 'Hi!', dialogue: { ...baslat.dialogue, steps: [{ kind: 'partner', text: 'Hi!' }, ...bs] } }, 'öyrənən başlayır');
  fails('səbəbi işıqlanmayan son növbə tutulmalıdır', { ...baslat, dialogue: { ...baslat.dialogue, steps: bs.map(x => (x.id === 'bye' ? { ...x, reasonLit: false } : x)) } }, 'səbəbi işıqlanır');
  // skipOn in the reducer: a direct answer on turn 1 leaves turn 2 out (not graded, the talk is right); a repair plays the slow line.
  const spec = { turns: steps.map(st => (st.kind === 'partner' ? { kind: 'partner', speaker: 'P', text: st.text, branches: st.branches, onlyBranch: st.onlyBranch, rate: st.rate } : { kind: 'learner', id: st.id, skipOn: st.skipOn })) };
  let ds = D.dialogueReducer(D.initDialogue(spec), { type: 'partnerEnd', seq: 1 });
  const direct = D.dialogueReducer(ds, { type: 'answer', seq: ds.seq, status: 'correct', written: false, tag: 'answered' });
  assert.equal(direct.line?.text, steps[4].text, 'birbaşa cavabdan sonra yavaş təkrar və 2-ci növbə buraxılır');
  assert.equal(direct.turns.answer.graded, false, 'buraxılan növbə qiymətləndirilmir');
  assert.equal(D.dialogueReducer(direct, { type: 'partnerEnd', seq: direct.seq }).outcome, 'correct', 'birbaşa düz cavab: söhbət düzdür');
  const asked = D.dialogueReducer(ds, { type: 'answer', seq: ds.seq, status: 'correct', written: false, tag: 'asked' });
  assert.equal(asked.line?.text, 'How are you?', 'xahişdən sonra yavaş təkrar');
  assert.ok(asked.line?.rate < 0.8, 'yavaş təkrar öz sürəti ilə');
  assert.ok(D.validateDialogue({ turns: [{ kind: 'learner', id: 'a', skipOn: 'x' }, { kind: 'partner', speaker: 'P', text: 'Bye!' }] }).length > 0, 'ilk növbə buraxıla bilməz');
}
// Faza 2 paket C: S1.sekil u2d3a_c04 (unit 2, switched off; waits) — its rule passes, broken copies fail.
{
  const o = SCREEN_OVERRIDES[2]?.u2d3a_c04;
  assert.equal(o?.screen, 'S1.sekil', 'u2d3a_c04 S1.sekil override-dur');
  const sk = { ...o, id: 'u2d3a_c04', number: 4 };
  assert.deepEqual(screenProblems('u2d3a_c04', sk), [], 'u2d3a_c04 S1.sekil qaydalarını ödəməlidir');
  assert.deepEqual(screenProblems('u2d3a_c04 (təkrar)', { ...sk, ...o.review }), [], 'u2d3a_c04 təkrarı S1.sekil qaydalarını ödəməlidir');
  assert.ok(SCREENS_WAITING.has('u2d3a_c04'), 'u2d3a_c04 SCREENS_WAITING-dədir');
  // The letters are graded by the recognizer's text: the letter or its English name, in the card's order (Opus review, 19 Dec 2026).
  const re = new RegExp(o.rule.pattern, 'iu'), reR = new RegExp(o.review.rule.pattern, 'iu');
  for (const s of ['F, L, X, N.', 'ef el ex en', "It's F L X N", 'eff, ell, eks, en!']) assert.ok(re.test(s), `u2d3a_c04 “${s}” düz sayılmalıdır`);
  for (const s of ['F L N X', 'ef el ex em', 'F L X', 'and', 'ef el xe en']) assert.ok(!re.test(s), `u2d3a_c04 “${s}” düz sayılmamalıdır`);
  for (const s of ['N, F, M, S.', 'en ef em es']) assert.ok(reR.test(s), `u2d3a_c04 təkrar “${s}” düz sayılmalıdır`);
  for (const s of ['en ef en es', 'N F S M']) assert.ok(!reR.test(s), `u2d3a_c04 təkrar “${s}” düz sayılmamalıdır`);
  fails('şəkilsiz S1.sekil tutulmalıdır', { ...sk, shown: undefined }, 'shown (codeCard) yoxdur');
  fails('üz-üzə S1.sekil tutulmalıdır', { ...sk, channel: 'face' }, 'zəng kanalı');
  fails('kodu yazan mətn tutulmalıdır', { ...sk, prompt: sk.prompt + ' (F L X N)' }, 'kodu verir');
  fails('sırasız kod tutulmalıdır', { ...sk, rule: { ...sk.rule, pattern: '^[flxn,\\s.]+$' } }, 'başqa sıra');
  fails('kartla uyğun olmayan cavab tutulmalıdır', { ...sk, shown: { art: 'codeCard', marks: ['M', 'L', 'X', 'N'] } }, 'düz sayılmır');
  fails('beş xanalı kod tutulmalıdır', { ...sk, shown: { art: 'codeCard', marks: ['F', 'L', 'X', 'N', 'S'] } }, '1–4 xanaya');
  fails('təşəkkürsüz S1.sekil tutulmalıdır', { ...sk, reply: undefined }, 'reply');
  assert.ok(L.gradeText(sk, 'F L X N', true, {}).status === 'correct' && L.gradeText(sk, "It's FLXN", true, {}).status === 'correct', 'boşluqsuz və It\'s ilə də düzdür');
  assert.notEqual(L.gradeText(sk, 'F, L, xe, N.', false, {}).status, 'correct', 'xe düz deyil');
}
// Faza 2 package A (L1): broken copies of its screens fail on their own rule.
L1F2.selfTest({ assert, screenProblems, overrides: SCREEN_OVERRIDES });
L1F2.selfTestQeyd({ assert, screenProblems, overrides: SCREEN_OVERRIDES });
L1F2.selfTestSpots({ assert, screenProblems, overrides: SCREEN_OVERRIDES });
W1F2.tests({ screenProblems, overrides: SCREEN_OVERRIDES, withScreens, rawDesignLessons, allOn });
// Faza 5 A (unit3_a.ts): the content review's accepted forms are graded right, on the real overrides (review, 19 Dec 2026).
{
  const u3 = SCREEN_OVERRIDES[3];
  const g = (id, rev, v) => { const o = u3[id]; return L.gradeText(resolveNames(rev ? { ...o, ...o.review } : o), v, false, { partial: true }).status; };
  for (const [id, rev, v, want] of [
    ['u3d7_c11', false, "No, I don't speak German.", 'correct'], ['u3d7_c11', false, "No, I don't.", 'correct'], ['u3d7_c11', false, "No, I'm not.", 'wrong'],
    ['b3_d7_p1', true, "No, I don't speak Russian.", 'correct'],
    ['b3_d6_p1', true, 'I live in Baku too.', 'correct'], ['b3_d6_p1', true, "I'm from Baku.", 'wrong'],
    ['b3_d1_p2', false, "I'm from Azerbaijan too!", 'correct'], ['b3_d1_p2', false, 'Me, too!', 'correct'], ['b3_d1_p2', false, 'You too!', 'wrong'], ['b3_d1_p2', false, "I'm from Turkey too!", 'wrong'], ['b3_d1_p2', true, "I'm from Baku too!", 'correct'], ['b3_d1_p2', true, "I'm from Turkey too!", 'wrong'],
  ]) assert.equal(g(id, rev, v), want, `${id}${rev ? ' (təkrar)' : ''}: “${v}” ${want} olmalıdır`);
}

// Merge seams (Opus review, 19 Dec 2026): SCREEN_OVERRIDES is built by spreading each package's file into its unit, and a
// later spread silently replaces an earlier one. The sources never share a task id; every Faza 2/3 override waits
// (SCREENS_WAITING) until the owner approves it — opening one is a deliberate change here, never a merge's side effect.
{
  const src = {
    unit1: require('../src/data/screens/unit1.ts').unit1Screens,
    unit6: require('../src/data/screens/unit6.ts').unit6Screens,
    d1d3: require('../src/data/screens/unit1_d1d3.ts').unit1D13Screens,
    d5d6: require('../src/data/screens/unit1_d5d6.ts').unit1D56Screens,
    d7d8: require('../src/data/screens/unit1_d7d8.ts').unit1D78Screens,
    unit1c: require('../src/data/screens/unit1c.ts').unit1PackC,
    unit2c: require('../src/data/screens/unit2c.ts').unit2PackC,
    l1u1: require('../src/data/screens/l1Faza2.ts').l1Unit1Screens,
    l1u2: require('../src/data/screens/l1Faza2.ts').l1Unit2Screens,
    u3b: require('../src/data/screens/unit3_b.ts').unit3PackB, // Faza 5 B (L1, S)
    unit3a: require('../src/data/screens/unit3_a.ts').unit3AScreens,
    u2w1: require('../src/data/screens/unit2_w1.ts').unit2W1Screens, // Faza 4 G1 (W1)
    g3_l1: require('../src/data/screens/unit2_l1.ts').unit2L1Screens, // Faza 4 G3 (L1)
    unit2s: require('../src/data/screens/unit2_s.ts').unit2SScreens, // Faza 4 G4 (S)
    unit4a: require('../src/data/screens/unit4_a.ts').unit4AScreens, // Faza 6 (existing material)
  };
  for (const [u, list] of Object.entries(require('../src/data/screens/w1Faza2.ts').W1_FAZA2)) src[`w1_${u}`] = list;
  for (const [u, list] of Object.entries(require('../src/data/screens/askModes.ts').askModeScreens)) src[`ask_${u}`] = list;
  const owner = new Map();
  for (const [name, list] of Object.entries(src)) for (const id of Object.keys(list)) {
    if (owner.has(id)) errors.push(`${id}: həm ${owner.get(id)}, həm ${name} faylında — birləşmədə biri o birini əzir`);
    else owner.set(id, name);
  }
  const shownIds = new Set(Object.values(SCREEN_OVERRIDES).flatMap(l => Object.keys(l)));
  assert.deepStrictEqual([...shownIds].sort(), [...owner.keys()].sort(), 'SCREEN_OVERRIDES-dəki hər tapşırıq yuxarıdakı mənbələrdən birindən gəlir');
  for (const [name, list] of Object.entries(src)) if (!['unit1', 'unit6'].includes(name)) for (const id of Object.keys(list))
    if (!SCREENS_WAITING.has(id)) errors.push(`${id} (${name}): Faza 2/3 tapşırığı SCREENS_WAITING-də deyil — sahib təsdiqləmədən öyrənənə açılmasın`);
}

// Faza 5 B (u3d4_c07, review 19 Dec 2026): the learner's “I'm from …” turn takes only the learner's canon (Baku /
// Azerbaijan); the country they just said no to is the situation mistake, the nationality after from its own mistake.
{
  const o = SCREEN_OVERRIDES[3]?.u3d4_c07;
  if (o) for (const x of [o, { ...o, ...o.review }]) {
    const turn = resolveNames(x).dialogue.steps.find(st => st.id === 'from');
    const g = a => L.gradeText({ ...resolveNames(x), rule: turn.rule, variants: turn.variants, situation: { who: '', samples: turn.samples, parts: [] } }, a, true, {});
    for (const a of ["I'm from Baku.", "I'm from Azerbaijan.", "OK, I'm from Baku, Azerbaijan."]) assert.equal(g(a).status, 'correct', `u3d4_c07: “${a}” düz sayılmalıdır`);
    for (const a of ["I'm from Turkey.", "I'm from Iran."]) assert.equal(g(a).kind, 'situation', `u3d4_c07: “${a}” situasiya səhvidir (xeyr dedin)`);
    assert.notEqual(g("I'm from Azerbaijani.").status, 'correct', 'u3d4_c07: from + millət düz sayılmamalıdır');
    assert.notEqual(g("I'm from France.").status, 'correct', 'u3d4_c07: başqa ölkə düz sayılmamalıdır');
  }
}
if (errors.length) { console.error(`check-screens: ${errors.length} FAIL\n  ${errors.join('\n  ')}`); process.exit(1); }
console.log(`check-screens: ok — ${Object.values(SCREEN_OVERRIDES).reduce((n, l) => n + Object.keys(l).length, 0)} override (açar ON/OFF yoxlandı), tətbiqdə ${shown} V2 tapşırığı, irəliləmə köhnə kartla eynidir`);
