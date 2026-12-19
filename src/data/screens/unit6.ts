// V2 screens, Bölmə 6 (owner's S1 task, 17 Dec 2026): u6d4_c08 on the S1 “Danış” screen. The lesson file stays as it
// is (owner, 15 Dec 2026); src/data/screens/index.ts swaps this in by id while the unit's switch is on.
import { lesson4 } from '../unit6/lesson4';
import { lesson6 } from '../unit6/lesson6';
import { ex, other, pick } from '../unit1/build';
import { said } from '../unit3/shared';
import { LEAD, TAIL, v } from '../unit6/shared';
import type { Explanation, Variant, VoiceTask, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';
import { strangerVoice } from './speakScene';

/** A V2 speaking screen over an old voice card whose content stays word for word the same: only the screen and the
 *  channel are new (the card is already a Situasiya task: its parts, samples and reactions come with it). */
function speakOver(id: string, channel: VoiceTask['channel'], reviewChannel: VoiceTask['channel'], who?: string): ScreenOverride {
  const old = lesson4.cards.find(c => c.id === id) as VoiceTask & { review: Omit<VoiceTask, 'id' | 'number' | 'type'> };
  const { id: _id, number: _n, hintAssists: _h, review, ...rest } = old;
  // `who`: the pictured person's name on the screen (one face, one person — owner, 18 Dec 2026); it also picks the voice.
  const situation = who && rest.situation ? { ...rest.situation, who } : rest.situation;
  // The pictured partner's own voice for each version (speakScene strangerVoice), never the word guess (AGENTS 22).
  const voice = strangerVoice(id), reviewVoice = strangerVoice(`${id}@review`);
  return { ...rest, ...(situation ? { situation } : {}), ...(voice ? { voice } : {}), screen: 'S1.cavab', channel,
    review: { ...review, voice: reviewVoice, screen: 'S1.cavab', channel: reviewChannel } };
}

/** S2 “Do you like X?” to a named partner: the question alone, the name at the front or the back (LEAD/TAIL carry it). */
const askLike = (thing: string) => String.raw`${LEAD}do\s+you\s+(?:really\s+)?like\s+${thing}\s*\??${TAIL.replace(String.raw`\s*[.!]*$`, String.raw`\s*[?.!]*$`)}`;
/** The usual question mistakes, most specific first: are for do (“Are you like milk?”), another drink (situation), no Do (“You like milk?”). */
const askMistakes = (thing: string, other_: string, model: string, example: string) => [
  v(String.raw`\bare\s+you\s+like\b`, 'like ilə are işlənmir: Do you like…?', model, 'like özü feldir — sualda Do gəlir, are yox.', `Do you like ${thing}? — düzdür; Are you like ${thing}? — olmur.`, example, 'be'),
  v(String.raw`\bdo\s+you\s+like\s+(?:${other_})\b`, 'Soruşduğun şey bu deyil.', model, `Qatmaq istədiyin şeyi soruş: ${thing}.`, `Do you like ${thing}?`, example, 'situation'),
  v(String.raw`^(?:(?!do\b|are\b)\p{L}+[,!.]?\s+)?you\s+like\b`, 'Sual Do ilə başlayır: Do you like…?', model, 'Sual qurmaq üçün əvvələ Do gəlir.', `Do you like ${thing}? — düzdür; You like ${thing}? — olmur.`, example, 'do'),
];

/** V2 S2 “Soruş və hazırla” over the old “Söhbəti tamamla” (u6d2_c07): the learner asks the named partner, hears the
 *  answer (a fixed canon fact, never seeded) and prepares the drink. It waited (SCREENS_WAITING) for its pictures until
 *  18 Dec 2026, when the owner's images came; the old card's required place in the lesson does not change (T4 B). */
function askAndAct(): ScreenOverride {
  return {
    type: 'voice', screen: 'S2.hazirla', channel: 'face', replyBy: 'F', title: 'Soruş və hazırla',
    why: 'Soruşdun, cavabı eşitdin və ona görə hazırladın.',
    hint: 'Belə sualı hansı köməkçi sözlə başlayırıq?',
    prompt: '{F:dat} ikinci fincan qəhvə hazırlayırsan.\nSüd qatmazdan əvvəl onun zövqünü soruş.',
    rule: said(askLike('milk'), 'Do you like milk?', '{NE:F}, do you like milk?', 'Do you like milk, {NE:F}?'),
    variants: [
      ...askMistakes('milk', 'coffee|tea|sugar|juice|water', 'Do you like milk?', 'Do you like milk?'),
      other('Do you like milk?', ex('Do you like milk?', 'Sual Do ilə başlayır: Do you like + şey?', 'Do you like milk? — düzdür.', 'Do you like milk?')),
    ],
    act: {
      answer: "No, I don't.", thanks: 'Oh, thanks!', repair: 'Sorry?',
      tray: { drink: 'coffee', add: 'milk', right: 'plain' },
      steps: { listen: 'Dinlə: {F} nə deyir?', prepare: 'Dinlədin. İndi qəhvəni hazırla.', done: '{F} qəhvəni aldı.' },
    },
    review: {
      screen: 'S2.hazirla', channel: 'face', replyBy: 'G', title: 'Soruş və hazırla',
      why: 'Soruşdun, cavabı eşitdin və ona görə hazırladın.',
      hint: 'Belə sualı hansı köməkçi sözlə başlayırıq?',
      prompt: '{G:dat} çay hazırlayırsan.\nŞəkər qatmazdan əvvəl onun zövqünü soruş.',
      rule: said(askLike('sugar'), 'Do you like sugar?', '{NE:G}, do you like sugar?', 'Do you like sugar, {NE:G}?'),
      variants: [
        ...askMistakes('sugar', 'coffee|tea|milk|juice|water', 'Do you like sugar?', 'Do you like sugar?'),
        other('Do you like sugar?', ex('Do you like sugar?', 'Sual Do ilə başlayır: Do you like + şey?', 'Do you like sugar? — düzdür.', 'Do you like sugar?')),
      ],
      act: {
        answer: "No, I don't.", thanks: 'Oh, thanks!', repair: 'Sorry?',
        tray: { drink: 'tea', add: 'sugar', right: 'plain' },
        steps: { listen: 'Dinlə: {G} nə deyir?', prepare: 'Dinlədin. İndi çayı hazırla.', done: '{G} çayı aldı.' },
      },
    },
  };
}

/** L1 “Hazırla”: one note per item on the counter (field = the item): a missed one or one put on the tray that nobody
 *  ordered — what was heard decides, so every mistake is `hearing`. */
/** R1 “Son vəziyyət” (u6d8_c10): the explanation of every wrong thing — the last plan counts. */
const SON_A = ex('tea', '{F} əvvəl qəhvə istədi, sonra yazdı: Oh, sorry! Tea, please. Sonra “That’s all, thanks.” yazdı: başqa heç nə lazım deyil.', 'Oh, sorry! — fikrini dəyişir; That’s all — bu qədər.', 'Tea, please.');
// Review (owner, 19 Dec 2026: not the main version's template again): the learner offers, Lamir says yes, then changes
// his mind — the offer is off, a salad instead.
const SON_B = ex('salad', 'Sən sendviç təklif etdin, {B} “Yes, please!” yazdı. Sonra fikrini dəyişdi: Oh, sorry! No sandwich. Can I have a salad, please?', 'Oh, sorry! — fikrini dəyişir; No sandwich — sendviç yox.', 'Can I have a salad, please?');
const item = (field: string, short: string, explain: Explanation): Variant => ({ field, ...other(short, explain, 'hearing') });
const PREP_A = ex('salad', '{B} salat istədi, sonra kafe işçisinin “Anything else?” sualına “That’s all, thanks.” dedi: başqa heç nə lazım deyil.', 'Anything else? — Başqa nəsə?; That’s all, thanks. — Bu qədər, sağ ol.', "Anything else? — That's all, thanks.");
const PREP_B = ex('sandwich', '{F} sendviç istədi, sonra kafe işçisinin “Anything else?” sualına “That’s all, thanks.” dedi: başqa heç nə lazım deyil.', 'Anything else? — Başqa nəsə?; That’s all, thanks. — Bu qədər, sağ ol.', "Anything else? — That's all, thanks.");

/** V2 L1 “Hazırla” over the old “Söhbəti tamamla” (u6d5_c08; Faza 1 pilot, owner 18 Dec 2026): the order is heard at
 *  the café counter (text hidden until the check), the learner puts on the tray only what was ordered. The Kafe işçisi
 *  (the apron man, strangerM) asks “Sure. Anything else?”. Review: Tessa at the same café (the old card's train café has
 *  no counter picture, and the Kafe işçisi works at this café — one name, one person). Waits in SCREENS_WAITING. */
function prepareOrder(): ScreenOverride {
  return {
    type: 'choice', screen: 'L1.hazirla', title: 'Siniyə qoy',
    why: '{B:dat} başqa heç nə lazım deyil: That’s all, thanks.',
    hint: '{B} əvvəl bir şey istəyir. Kafe işçisinin sualından sonra {B:gen} cavabına diqqət et.',
    prompt: 'Kafedə {B} sifariş verir, sinini sən aparırsan.\nDinlə və siniyə yalnız onun istədiyini qoy.',
    dialog: [{ from: 'B', text: 'Can I have a salad, please?' }, { from: 'other', voice: 'strangerM', text: 'Sure. Anything else?' }, { from: 'B', text: "That's all, thanks." }],
    prepare: { place: 'cafe', answers: ['salad'], thanks: { from: 'B', text: 'Thanks!' }, narrowNote: 'Kafe işçisinin sualından sonra {B} nə deyir? Diqqətlə dinlə.' },
    options: ['salad', 'sandwich', 'tea', 'water'], answer: 'salad', fewerDrop: ['sandwich', 'water'],
    variants: [
      item('salad', '{B} salat istədi: Can I have a salad, please?', PREP_A),
      item('sandwich', '{B} sendviç istəmədi. That’s all — başqa heç nə.', PREP_A),
      item('tea', '{B} çay istəmədi. That’s all — başqa heç nə.', PREP_A),
      item('water', '{B} su istəmədi. That’s all — başqa heç nə.', PREP_A),
    ],
    review: {
      screen: 'L1.hazirla', title: 'Siniyə qoy',
      why: '{F:dat} başqa heç nə lazım deyil: That’s all, thanks.',
      hint: '{F} əvvəl bir şey istəyir. Kafe işçisinin sualından sonra {F:gen} cavabına diqqət et.',
      prompt: 'Başqa gün kafedə {F} sifariş verir, sinini sən aparırsan.\nDinlə və siniyə yalnız onun istədiyini qoy.',
      dialog: [{ from: 'F', text: 'Can I have a sandwich, please?' }, { from: 'other', voice: 'strangerM', text: 'Sure. Anything else?' }, { from: 'F', text: "That's all, thanks." }],
      prepare: { place: 'cafe', answers: ['sandwich'], thanks: { from: 'F', text: 'Oh, thanks!' }, narrowNote: 'Kafe işçisinin sualından sonra {F} nə deyir? Diqqətlə dinlə.' },
      options: ['tea', 'sandwich', 'water', 'salad'], answer: 'sandwich', fewerDrop: ['water', 'salad'],
      variants: [
        item('sandwich', '{F} sendviç istədi: Can I have a sandwich, please?', PREP_B),
        item('tea', '{F} çay istəmədi. That’s all — başqa heç nə.', PREP_B),
        item('water', '{F} su istəmədi. That’s all — başqa heç nə.', PREP_B),
        item('salad', '{F} salat istəmədi. That’s all — başqa heç nə.', PREP_B),
      ],
    },
  };
}

/** W1.qaralama over u6d6_c06 (Faza 1 — FAZA1_PILOT_PLANI §1; NEW_CONTENT): your reply to an offer is drafted with “I have
 *  full” (the unit's literal mistake); you fix it and send. Rule and explanations are the lesson's own (u6d6_c08 — the
 *  same goal “No, thanks. I'm full.”, its FULL pattern and fullMistakes), so nothing new is graded. */
const fullCard = lesson6.cards.find(c => c.id === 'u6d6_c08') as WriteTask;
function fullDraft(prompt: string, chat: NonNullable<WriteTask['chat']>, draft: string, model: string): Omit<WriteTask, 'id' | 'number' | 'type' | 'hintAssists'> {
  return {
    screen: 'W1.qaralama', title: 'Qaralamanı düzəlt', why: 'Düzəltdin: doymuşam — I’m full.', hint: 'Hər sözə bax: biri səhvdir.',
    prompt, placeholder: 'Cavabını yaz', chat, draft: { text: draft, kind: 'literal' },
    // c08's explanations, with its “More cake?” example said as an offer here (cake is taught only at c08 — check-taught).
    rule: { ...fullCard.rule, answers: [model, ...fullCard.rule.answers.filter(a => a !== model)] },
    variants: fullCard.variants.map(v => ({ ...v, explain: { ...v.explain, rule: v.explain.rule.replace('More cake? —', 'Are you hungry? —'), example: v.explain.example.replace('More cake? —', 'Are you hungry? —') } })),
  };
}

export const unit6Screens: Record<string, ScreenOverride> = {
  // u6d6_c06 (old “Söhbəti tamamla” choice): the next day İlora offers soup; the review: Tessa writes from the café.
  u6d6_c06: {
    type: 'write', ...fullDraft('Ertəsi gün günorta {G} sənə yazır. Sən indicə nahar etmisən.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi! I have soup and bread. Are you hungry? 🍲' }], reply: 'OK! 😄' }, 'No, thanks. I have full.', "No, thanks. I'm full."),
    review: fullDraft('Nahardan sonra {F} kafedən sənə yazır. Sən artıq doymusan.\nCavabını yazmısan, amma qaralamada bir səhv var. Düzəlt və göndər.',
      { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "I'm at the cafe. I have bread and cheese. Are you hungry?" }], reply: 'OK! 😄' }, 'Sorry! I have full.', "Sorry! I'm full."),
  },
  // The café worker (“Kafe işçisi”, the apron face, strangerM; owner 18 Dec 2026) offers “Cheese?”; the review: a
  // colleague at the office, face to face. check-situation-pilot asserts the café worker.
  u6d4_c08: speakOver('u6d4_c08', 'face', 'face', 'Kafe işçisi'),
  // S2 (on since 18 Dec 2026, the owner's pictures): ask Tessa, hear “No, I don't.”, give the coffee without milk; review:
  // İlora, tea, “No, I don't.” (İlora does not like sugar: canon), the tea stays plain.
  u6d2_c07: askAndAct(),
  // L1 “Hazırla” (Faza 1 pilot, waits — SCREENS_WAITING): Lamir orders a salad; review: Tessa, a sandwich.
  u6d5_c08: prepareOrder(),
  // R1 “Son vəziyyət” (Faza 2, package B; CSV u6d8_c10): the old “Söhbəti sırala” becomes Tessa's chat — she changes her
  // mind once — and the counter: the learner puts on the tray only her last order (R1Son.tsx; existing pictures only).
  // Review: Lamir at the office café; another pattern — the learner offers, he says yes, then changes his mind. Nothing is heard before the answer. Waits in SCREENS_WAITING.
  u6d8_c10: {
    type: 'choice', screen: 'R1.son', title: 'Son sifariş',
    why: '{F} əvvəl qəhvə istədi, sonra fikrini dəyişdi: Oh, sorry! Tea, please.',
    hint: '{F} fikrini bir dəfə dəyişir. Sonrakı mesajlara diqqət et.',
    prompt: 'Sən kassaya gedirsən, {F} masada qalır. O sənə yazır.\n{F:gen} son sifarişini oxu və siniyə qoy.',
    lastPick: { from: 'F', name: '{F}', place: 'cafe', lines: [
      { text: 'Coffee, please. ☕' }, { text: 'Oh, sorry! Tea, please. 🍵' }, { mine: true, text: 'Anything else?' }, { text: "That's all, thanks. 😊" },
    ] },
    options: ['coffee', 'sandwich', 'tea', 'water'], answer: 'tea',
    // Kömək: the two things nobody asked for go dark — the first plan and the last stay to think about.
    fewerDrop: ['sandwich', 'water'],
    variants: [
      pick('coffee', '{F} sonra fikrini dəyişdi. Son mesajlara bax.', SON_A, 'meaning'),
      pick('sandwich', '{F} sendviç istəmədi. That’s all — başqa heç nə.', SON_A, 'meaning'),
      pick('water', '{F} su istəmədi. That’s all — başqa heç nə.', SON_A, 'meaning'),
    ],
    review: {
      screen: 'R1.son', title: 'Son sifariş',
      why: '{B} əvvəl sendviçə razı oldu, sonra fikrini dəyişdi: Oh, sorry! No sandwich. Can I have a salad, please?',
      hint: '{B} fikrini bir dəfə dəyişir. Sonrakı mesajlara diqqət et.',
      prompt: 'Ofisin kafesində kassadasan, {B} masada qalır. O sənə yazır.\n{B:gen} son sifarişini oxu və siniyə qoy.',
      lastPick: { from: 'B', name: '{B}', place: 'office', lines: [
        { mine: true, text: 'Sandwich? 🥪' }, { text: 'Yes, please! 😊' }, { text: 'Oh, sorry! No sandwich. Can I have a salad, please? 🥗' }, { mine: true, text: 'Sure!' },
      ] },
      options: ['salad', 'tea', 'sandwich', 'coffee'], answer: 'salad',
      fewerDrop: ['tea', 'coffee'],
      variants: [
        pick('sandwich', '{B} sonra fikrini dəyişdi. Son mesajlara bax.', SON_B, 'meaning'),
        pick('tea', '{B} çay istəmədi. Yalnız salat istədi.', SON_B, 'meaning'),
        pick('coffee', '{B} qəhvə istəmədi. Yalnız salat istədi.', SON_B, 'meaning'),
      ],
    },
  },
};
