// Faza 4 G4 (19 Dec 2026, owner): Bölmə 2's speaking tasks moved onto the approved S1 / S3 modes — only the ones that
// need no new picture and no new recording (docs/ekran-v2/faza4/HAZIRLIQ.md §5). Every id waits in SCREENS_WAITING
// (src/config/screensPilot.ts, “Faza 4 G4 (S)”) until the group is checked; unit 2's switch stays off.
// The cast (AGENTS 26; no Tessa in Bölmə 1–3): Lamir and İlora on the phone (their own recordings); Nora is the bun face
// (strangerF); the woman with glasses (strangerF) is, in Bölmə 2, the course's registrar — “Qeydiyyatçı” on every card
// (one face, one person). Every line below already exists in its speaker's voice (src/data/audioFiles.ts).
import { lesson2Part2 } from '../unit2/lesson2';
import { lesson3b } from '../unit2/lesson3b';
import { lesson3c } from '../unit2/lesson3c';
import { lesson4Part2 } from '../unit2/lesson4';
import { lesson5Part2 } from '../unit2/lesson5';
import { lesson8 } from '../unit2/lesson8';
import { ex, goal, other } from '../unit1/build';
import { NAME_SPELLED, own } from '../unit2/shared';
import type { DesignLesson, VoiceTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';
import { strangerVoice } from './speakScene';
import { code, said, shown } from './unit2c';

type Old = VoiceTask & { review: Omit<VoiceTask, 'id' | 'number' | 'type'> };
const LESSONS: DesignLesson[] = [lesson2Part2, lesson3b, lesson3c, lesson4Part2, lesson5Part2, lesson8];
const card = (id: string) => LESSONS.flatMap(l => l.cards).find(c => c.id === id) as unknown as Old;

/** S1.cavab over an old voice card, word for word (check-screens SAME_CONTENT): only the task text (no answer in it),
 *  the situation (who speaks, Kömək's examples), the channel and the pictured partner's own voice are new. */
function speakSame(id: string, main: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = card(id);
  return { ...rest, ...main, voice: strangerVoice(id), screen: 'S1.cavab', channel: 'face',
    review: { ...oldReview, ...review, voice: strangerVoice(`${id}@review`), screen: 'S1.cavab', channel: 'face' } } as ScreenOverride;
}

// ── S3.budaq “Mini dialoq”: the registrar (glasses, strangerF) asks, the learner spells; she thanks them; the role card
// says the learner is in a hurry, so the talk ends with a goodbye (the d4_c12 pattern). Turn 1 is the old card (its rule,
// explanations, hint and line, word for word). The old `reply` becomes the registrar's line after turn 1 (S3 has no
// separate reaction: the dialogue carries every partner line), so the key is left without a value.
const FAREWELL = goal(['farewell'], ['Bye!', 'Goodbye!']);
const byeTurn = (hint: string) => ({
  kind: 'learner' as const, id: 'bye', rule: FAREWELL, samples: ['Bye!', 'Goodbye!'], reasonLit: true, hint,
  variants: [other('Tələsirsən — söhbəti bitir.', ex('Bye! / Goodbye!', 'Tələsəndə söhbəti sağollaşaraq bitirirsən.', 'Bye! — gedəndə deyilir.', 'Goodbye!'))],
});
type Spell = { prompt: string; reason: string; samples: string[]; thanks: string; bye: string };
function spellTalk(id: string, main: Spell, review: Spell): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = card(id);
  const talk = (c: Omit<VoiceTask, 'id' | 'number' | 'type'>, x: Spell) => ({
    prompt: x.prompt, reply: undefined, voice: strangerVoice(id), screen: 'S3.budaq' as const,
    dialogue: {
      role: { name: 'Qeydiyyatçı', mood: 'Əhvalın: 😊', reason: x.reason },
      steps: [
        { kind: 'partner' as const, text: c.audio! },
        { kind: 'learner' as const, id: 'answer', rule: c.rule, variants: c.variants, samples: x.samples, repair: c.audio!, hint: c.hint! },
        { kind: 'partner' as const, text: x.thanks },
        byeTurn('Rol kartına bax: tələsirsən. Söhbəti necə bitirərsən?'),
        { kind: 'partner' as const, text: x.bye },
      ],
    },
  });
  return { ...rest, ...talk(rest, main), review: { ...oldReview, ...talk({ ...rest, ...oldReview }, review) } } as ScreenOverride;
}

// ── S1.sekil “Şəkildən de” (the approved u2d3a_c04 pilot's mechanic): letters on a card only the learner has, said on a
// phone call to Lamir (review: İlora). The task text never lists them; Kömək's steps never say them before Nümunə.
const V_FOR_W = String.raw`(?:\bv|\bvi|\bvee)\s*[.!]?\s*$`;
const P_FOR_B = String.raw`^\s*(?:it'?s\s+|it\s+is\s+)?(?:p|pi|pee)\b`;
const J_FOR_G = String.raw`^\s*(?:it'?s\s+|it\s+is\s+)?(?:j|jay|cey)\b`;
const B_FOR_P = String.raw`^\s*(?:it'?s\s+|it\s+is\s+)?(?:g|gee|ci)[\s,.-]*(?:b|bi|bee)\b`;
const BMW = ['B', 'M', 'W'], GPS = ['G', 'P', 'S'];
const brandCall: ScreenOverride = {
  type: 'voice', screen: 'S1.sekil', channel: 'phone', speaker: 'B',
  title: 'Markanı de', why: 'B-M-W: W — “dabəlyu”.',
  hint: 'Hərfləri kartdakı sıra ilə bir-bir de. Sonuncu hərf üç hecadır.',
  prompt: '{B} ofisin parkinqindadır, sənə zəng edir: mühafizəçi maşının markasını soruşur. Maşının kartı səndədir.\nMarkanı ona hərf-hərf de.',
  audio: 'Hi!', reply: 'Thank you!',
  rule: { answers: [said(BMW)], pattern: code(...BMW) },
  situation: { who: '{B}', samples: [said(BMW), `It's ${said(BMW)}`] },
  shown: shown(BMW),
  variants: [
    { match: { pattern: V_FOR_W }, short: 'Sonuncu hərf V deyil: W “dabəlyu” oxunur.', explain: ex(said(BMW), 'Kartdakı son hərf W-dir.', 'W — dabəlyu; V — vi.', 'B, M, W.') },
    { match: { pattern: P_FOR_B }, short: 'İlk hərf P deyil: B “bi” oxunur.', explain: ex(said(BMW), 'Kartdakı ilk hərf B-dir.', 'B — bi; P — pi.', 'B, M, W.') },
    other('Kartdakı hərfləri sırası ilə de.', ex(said(BMW), 'Markanın hərfləri kartdakı sıra ilə deyilir.', 'B — bi; M — em; W — dabəlyu.', 'B, M, W.')),
  ],
  review: {
    screen: 'S1.sekil', channel: 'phone', speaker: 'G',
    title: 'Tətbiqi de', why: 'G-P-S: G — “ci”.',
    hint: 'Hərfləri kartdakı sıra ilə bir-bir de. İlk hərfin oxunuşuna diqqət et.',
    prompt: '{G} taksidədir, sürücü yolu tapmır. {G} sənə zəng edir: telefonda hansı tətbiqi açsınlar? Tətbiqin adı səndəki kartdadır.\nOnu ona hərf-hərf de.',
    audio: 'Hello!', reply: 'Thanks!',
    rule: { answers: [said(GPS)], pattern: code(...GPS) },
    situation: { who: '{G}', samples: [said(GPS), `It's ${said(GPS)}`] },
    shown: shown(GPS),
    variants: [
      { match: { pattern: J_FOR_G }, short: 'İlk hərf J deyil: G “ci” oxunur.', explain: ex(said(GPS), 'Kartdakı ilk hərf G-dir.', 'G — ci; J — cey.', 'G, P, S.') },
      { match: { pattern: B_FOR_P }, short: 'Ortadakı hərf B deyil: P “pi” oxunur.', explain: ex(said(GPS), 'Kartdakı ortadakı hərf P-dir.', 'P — pi; B — bi.', 'G, P, S.') },
      other('Kartdakı hərfləri sırası ilə de.', ex(said(GPS), 'Tətbiqin adı kartdakı sıra ilə deyilir.', 'G — ci; P — pi; S — es.', 'G, P, S.')),
    ],
  },
} as ScreenOverride;

// u2d3b_c16 (old “Hərfi oxunuşuna qoş”, a match; the CSV's Tessa is Lamir — no Tessa in Bölmə 1–3): the gym door's code on
// a card only the learner has; the old distractors (“ce”, V for W) are the mistakes. Review: İlora at her new building.
const CE_FOR_C = String.raw`^\s*(?:it'?s\s+|it\s+is\s+)?ce\b`;
const V_FOR_W_MID = String.raw`^\s*(?:it'?s\s+|it\s+is\s+)?(?:c|see|cee|si)[\s,.-]*(?:v|vi|vee)\b`;
const V_FOR_W_FIRST = String.raw`^\s*(?:it'?s\s+|it\s+is\s+)?(?:v|vi|vee)\b`;
const J_FOR_G_LAST = String.raw`(?:\bj|\bjay|\bcey)\s*[.!]?\s*$`;
const CWB = ['C', 'W', 'B'], WCG = ['W', 'C', 'G'];
const doorCode: ScreenOverride = {
  type: 'voice', screen: 'S1.sekil', channel: 'phone', speaker: 'B',
  title: 'Kodu de', why: 'Hər hərfin ingiliscə adını dedin.',
  hint: 'Hərfləri kartdakı sıra ilə bir-bir de. Hərfləri Azərbaycan əlifbasındakı kimi oxuma.',
  prompt: '{B} idman zalının qapısındadır, sənə zəng edir. Qapının kodu yalnız səndəki kartdadır.\nKodu ona ingiliscə de.',
  audio: 'Hello!', reply: 'Thanks!',
  rule: { answers: [said(CWB)], pattern: code(...CWB) },
  situation: { who: '{B}', samples: [said(CWB), `It's ${said(CWB)}`] },
  shown: shown(CWB),
  variants: [
    { match: { pattern: CE_FOR_C }, short: 'C ingiliscə “si” oxunur, “ce” yox.', explain: ex(said(CWB), 'İlk hərfi Azərbaycan əlifbasındakı kimi oxudun.', 'C — si; W — dabəlyu; B — bi.', 'C, W, B.') },
    { match: { pattern: V_FOR_W_MID }, short: 'Ortadakı hərf V deyil: W “dabəlyu” oxunur.', explain: ex(said(CWB), 'Kartdakı ortadakı hərf W-dir.', 'W — dabəlyu; V — vi.', 'C, W, B.') },
    other('Kartdakı hərfləri sırası ilə de.', ex(said(CWB), 'Kodun hərfləri kartdakı sıra ilə deyilir.', 'C — si; W — dabəlyu; B — bi.', 'C, W, B.')),
  ],
  review: {
    screen: 'S1.sekil', channel: 'phone', speaker: 'G',
    title: 'Kodu de', why: 'Hər hərfin ingiliscə adını dedin.',
    hint: 'Hərfləri kartdakı sıra ilə bir-bir de. İlk hərfin oxunuşuna diqqət et.',
    prompt: '{G} yeni binasının qapısındadır, sənə zəng edir. Kod kartı səndədir.\nKodu ona ingiliscə de.',
    audio: 'Hi!', reply: 'Thank you!',
    rule: { answers: [said(WCG)], pattern: code(...WCG) },
    situation: { who: '{G}', samples: [said(WCG), `It's ${said(WCG)}`] },
    shown: shown(WCG),
    variants: [
      { match: { pattern: V_FOR_W_FIRST }, short: 'İlk hərf V deyil: W “dabəlyu” oxunur.', explain: ex(said(WCG), 'Kartdakı ilk hərf W-dir.', 'W — dabəlyu; V — vi.', 'W, C, G.') },
      { match: { pattern: J_FOR_G_LAST }, short: 'Sonuncu hərf J deyil: G “ci” oxunur.', explain: ex(said(WCG), 'Kartdakı son hərf G-dir.', 'G — ci; J — cey.', 'W, C, G.') },
      other('Kartdakı hərfləri sırası ilə de.', ex(said(WCG), 'Kodun hərfləri kartdakı sıra ilə deyilir.', 'W — dabəlyu; C — si; G — ci.', 'W, C, G.')),
    ],
  },
} as ScreenOverride;

// b2_d6_p3 (pool, old “Sözü tamamla”: the missing “at”; NEW_CONTENT): Nora asks for the learner's email — it is in the
// task text written with @ and the dot, and is said with “at” and “dot”. Review: at the course, the learner's work address.
const emailSaid = (name: string) => String.raw`^\s*(?:it'?s\s+|it\s+is\s+|my\s+email\s+is\s+)?${name}\s+at\s+mail\s+dot\s+com\s*[.!]?\s*$`;
const NO_AT = String.raw`^(?![\s\S]*\bat\b)[\s\S]*\bmail\b`;
const NO_DOT = String.raw`^(?![\s\S]*\bdot\b)[\s\S]*\bat\b`;
const AT_RULE = 'at — @; dot — .';
const emailTo = (name: string): Pick<VoiceTask, 'rule' | 'situation' | 'variants'> => ({
  rule: { answers: [`It's ${name} at mail dot com.`], pattern: emailSaid(name) },
  situation: { who: 'Nora', samples: [`It's ${name} at mail dot com.`, `${name[0].toUpperCase()}${name.slice(1)} at mail dot com.`] },
  variants: [
    { match: { pattern: NO_AT }, short: 'Ünvanda @ işarəsi “at” deyilir.', explain: ex(`It's ${name} at mail dot com.`, '@ işarəsi səslə “at” deyilir.', AT_RULE, `${name} at mail dot com`) },
    { match: { pattern: NO_DOT }, short: 'Ünvanda nöqtə “dot” deyilir.', explain: ex(`It's ${name} at mail dot com.`, 'Nöqtə səslə “dot” deyilir.', AT_RULE, `${name} at mail dot com`) },
    other('E-poçtunu at və dot ilə de.', ex(`It's ${name} at mail dot com.`, 'Ünvanı hərfi-hərfinə: ad, at, sayt, dot, com.', AT_RULE, `It's ${name} at mail dot com.`)),
  ],
});
const emailAsked: ScreenOverride = {
  type: 'voice', screen: 'S1.cavab', channel: 'face', voice: strangerVoice('b2_d6_p3'),
  title: 'E-poçtunu de', why: '@ işarəsini “at” dedin.', hint: 'Ünvandakı işarələri səslə necə deyirsən?',
  prompt: 'Kafedə Nora sənə dərs faylını göndərmək istəyir. Sənin e-poçtun: five@mail.com.\nOnu dinlə və cavab ver.',
  audio: "Hi! What's your email?", reply: 'Thanks!', ...emailTo('five'),
  review: {
    screen: 'S1.cavab', channel: 'face', voice: strangerVoice('b2_d6_p3@review'),
    title: 'E-poçtunu de', why: '@ işarəsini “at” dedin.', hint: 'Ünvandakı işarələri səslə necə deyirsən?',
    prompt: 'Kursda Nora sənə iş faylını göndərmək istəyir. Sənin iş e-poçtun: seven@mail.com.\nOnu dinlə və cavab ver.',
    audio: "What's your email?", reply: 'Thanks!', ...emailTo('seven'),
  },
} as ScreenOverride;

// ── S1.cavab u2d4_c03 (old “Dinlə və anla”, choice → voice; NEW_CONTENT): the registrar repeats the city and asks how it
// is spelled; the learner answers with the letters. The word said alone (“Baku.”) is the old distractor “she asks the
// name” — a situation mistake. Review: she did not catch the learner's last name — any last name, spelled.
const BAKU_SPELLED = String.raw`^\s*(?:baku[.,!]?\s+)?(?:it'?s\s+|it\s+is\s+)?b(?:ee)?[\s,.-]+a[\s,.-]+k[\s,.-]+u\s*[.!]?\s*$`;
const WORD_ONLY = String.raw`^\s*(?:it'?s\s+|it\s+is\s+)?baku\s*[.!]?\s*$`;
const SPELL_RULE = 'How do you spell it? — hərf-hərf de; More slowly, please. — yavaş.';
const spellCity: ScreenOverride = {
  type: 'voice', screen: 'S1.cavab', channel: 'face', voice: strangerVoice('u2d4_c03'),
  title: 'Hərf-hərf de', why: '“spell” — hərf-hərf demək.', hint: 'Sualın sonundakı yeni sözə qulaq as.',
  prompt: 'Kursun qeydiyyatındasan, qeydiyyatçı formanı doldurur. Şəhərinin adını dedin.\nOnu dinlə və cavab ver.',
  audio: 'Baku? How do you spell it?', reply: 'Thanks!',
  rule: { answers: ["It's B-A-K-U."], pattern: BAKU_SPELLED },
  situation: { who: 'Qeydiyyatçı', samples: ["It's B-A-K-U.", 'B-A-K-U.'] },
  variants: [
    { match: { pattern: WORD_ONLY }, kind: 'situation', short: 'Adı artıq dedin — indi hərfləri de.', explain: ex("It's B-A-K-U.", 'O, adı təkrar edir və “spell” deyir — hərfləri istəyir.', SPELL_RULE, "Baku? How do you spell it? — It's B-A-K-U.") },
    other('Şəhərin adını hərf-hərf de.', ex("It's B-A-K-U.", '“How do you spell it?” — sözün hərflərini soruşur.', SPELL_RULE, "It's B-A-K-U.")),
  ],
  review: {
    screen: 'S1.cavab', channel: 'face', voice: strangerVoice('u2d4_c03@review'),
    title: 'Hərf-hərf de', why: '“spell” — hərf-hərf demək.', hint: 'Sualın sonundakı sözlərə qulaq as.',
    prompt: 'Ertəsi gün qeydiyyatçı siyahını yoxlayır. Soyadını dedin, o yaxşı eşitmədi.\nOnu dinlə və cavab ver (istəsən, uydurma soyad).',
    audio: 'Sorry? Can you spell it, please?', reply: 'OK, thank you!',
    rule: own(NAME_SPELLED, "It's A-L-I-Y-E-V."),
    situation: { who: 'Qeydiyyatçı', samples: ["It's A-L-I-Y-E-V.", "It's H-A-S-A-N-O-V-A."] },
    variants: [
      other('Soyadını hərf-hərf de.', ex("It's A-L-I-Y-E-V.", '“Can you spell it, please?” — hərfləri istəyir.', 'Can you spell it, please? — hərf-hərf; Thank you! — təşəkkür.', "It's H-A-S-A-N-O-V-A.")),
    ],
  },
} as ScreenOverride;

export const unit2SScreens: Record<string, ScreenOverride> = {
  // ── Dərs 2 (2-ci hissə) ──
  // u2d2_c15: Nora (the bun face) tells her number at the course; review: the registrar says the course office's number.
  u2d2_c15: speakSame('u2d2_c15', {
    prompt: 'Kursda Nora telefon nömrəsini deyir, sən onu qeyd edirsən.\nNömrəni təkrar et və düz olduğunu soruş.',
    situation: { who: 'Nora', samples: ['055 219 03 88? Is that right?', 'Zero five five, two one nine, zero three, eight eight? Is that right?'] },
  }, {
    prompt: 'Qeydiyyatçı kursun ofis nömrəsini deyir, sən onu qeyd edirsən.\nNömrəni təkrar et və düz olduğunu soruş.',
    situation: { who: 'Qeydiyyatçı', samples: ['070 339 10 25? Is that right?', 'Zero seven oh, three three nine, one oh, two five? Is that right?'] },
  }),
  // ── Dərs 3b ── (CSV: S1.sekil; the guard and the driver have no face of their own — Lamir and İlora call instead)
  u2d3b_c11: brandCall,
  u2d3b_c16: doorCode, // pool card
  // ── Dərs 3c ──
  u2d3c_c11: spellTalk('u2d3c_c11',
    { prompt: 'Kursun qeydiyyatındasan, qeydiyyatçı formanı doldurur.\nHər dediyinə cavab ver: adını hərf-hərf de (Ş → SH, Ə → A).', reason: 'Sən dərsə tələsirsən ⏰', samples: ["It's N-A-D-I-A.", 'N-A-D-I-A.'], thanks: 'Thanks!', bye: 'Bye!' },
    { prompt: 'Ertəsi gün qeydiyyatçı siyahıda adını yoxlayır.\nHər dediyinə cavab ver: adını hərf-hərf de (Ş → SH, Ə → A).', reason: 'Sən avtobusa tələsirsən ⏰', samples: ["It's N-A-D-I-A.", 'N-A-D-I-A.'], thanks: 'OK, thank you!', bye: 'Goodbye!' }),
  // ── Dərs 5 (2-ci hissə) ── the registrar asks the last name (old: a teacher; review: a hotel) — any last name.
  u2d5_c12: spellTalk('u2d5_c12',
    { prompt: 'Kursun qeydiyyatındasan, qeydiyyatçı formanı doldurur.\nHər dediyinə cavab ver (istəsən, uydurma soyad).', reason: 'Sən dərsə tələsirsən ⏰', samples: ['My last name is Aliyeva.', "It's Hasanov."], thanks: 'Thanks!', bye: 'Bye!' },
    { prompt: 'Ertəsi gün qeydiyyatçı siyahını yoxlayır.\nHər dediyinə cavab ver (istəsən, uydurma soyad).', reason: 'Sən avtobusa tələsirsən ⏰', samples: ["It's Mammadova.", 'My last name is Guliyev.'], thanks: 'OK, thank you!', bye: 'Goodbye!' }),
  // ── Dərs 4 (2-ci hissə) ──
  u2d4_c03: spellCity,
  // ── Dərs 8 ──
  u2d8_c09: spellTalk('u2d8_c09',
    { prompt: 'Kursun qeydiyyatındasan, qeydiyyatçı yeni formanı doldurur.\nHər dediyinə cavab ver: soyadını hərf-hərf de (Ş → SH, Ə → A).', reason: 'Sən dərsə tələsirsən ⏰', samples: ['My last name is M-A-double M-A-D-O-V-A.', "It's A-L-I-Y-E-V."], thanks: 'Thanks!', bye: 'Bye!' },
    { prompt: 'Qeydiyyatçı formada adını da yazmaq istəyir.\nHər dediyinə cavab ver: adını hərf-hərf de (Ş → SH, Ə → A).', reason: 'Sən avtobusa tələsirsən ⏰', samples: ["It's N-A-D-I-A.", 'N-A-D-I-A.'], thanks: 'OK, thank you!', bye: 'Goodbye!' }),
  // b2_d6_p3 (pool of Dərs 6, 2-ci hissə)
  b2_d6_p3: emailAsked,
  // u2d8_c13: Nora asks your age at the café, you tell yours and ask back; review: at the course, filling in a form.
  u2d8_c13: speakSame('u2d8_c13', {
    prompt: 'Axşam kafedə Nora ilə oturmusan, o sənə sual verir.\nCavab ver və eyni sualı ona da ver (istəsən, uydurma yaş de).',
    situation: { who: 'Nora', samples: ["I'm twenty-five. And you?", "I'm thirty. And you?"] },
  }, {
    prompt: 'Kursda Nora üzvlük formasını doldurur və sənə sual verir.\nCavab ver və eyni sualı ona da ver (istəsən, uydurma yaş de).',
    situation: { who: 'Nora', samples: ["I'm twenty-five. And you?", "I'm thirty. And you?"] },
  }),
};
