// Faza 3 (19 Dec 2026, owner): Bölmə 1 lessons d1–d3 moved onto the existing V2 modes. One file per lesson group so the
// group agents work in parallel; helpers come from ./unit1. Every id here waits in F3_D13 (src/config/screensPilot.ts)
// until the group is checked; then it leaves the list.
// Only recordings the app already has, each in its speaker's own voice (AGENTS 22); only existing pictures (AGENTS 24):
// İlora and Lamir talk with their own faces, Nora is the bun face (one face, one person — owner, 18 Dec 2026). Tessa is
// not in Bölmə 1–3 (owner, 19 Dec 2026).
import { lesson1Design } from '../lesson1Design';
import { unit1Pools } from '../unit1/pools';
import { lesson3 } from '../unit1/lesson3';
import { ex, goal, insteadOf, other, pick } from '../unit1/build';
import type { ChoiceTask, DesignTask, VoiceTask, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';
import { strangerVoice } from './speakScene';

type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
const card = <T extends DesignTask>(id: string): Old<T> =>
  [...lesson1Design.cards, ...lesson3.cards, ...(unit1Pools[lesson1Design.id] ?? [])].find(c => c.id === id) as unknown as Old<T>;

/** S1 over an old voice card whose content stays word for word (check-screens SAME_CONTENT): only the task text (no
 *  answer in it), the situation (who speaks, Kömək's examples), the channel and a pictured stranger's voice are new. */
function speakSame(id: string, screen: 'S1.cavab' | 'S1.basla', main: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = card<VoiceTask>(id);
  return { ...rest, ...main, screen, channel: 'face', review: { ...oldReview, ...review, screen, channel: 'face' } };
}

/** W1.cavab over an old written chat card: everything is the old card's, word for word; only the chat is drawn anew. */
function writeSame(id: string, chat: NonNullable<WriteTask['chat']>, reviewChat: NonNullable<WriteTask['chat']>): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review, ...rest } = card<WriteTask>(id);
  return { ...rest, chat, screen: 'W1.cavab', review: { ...review, chat: reviewChat, screen: 'W1.cavab' } };
}

// Dərs 1's two rules (lesson1Design): a greeting, a goodbye.
const GREET = goal(['greet'], ['Hi!', 'Hello!']);
const FAREWELL = goal(['farewell'], ['Bye!', 'Goodbye!']);

/** S1.basla “Sən başla” for a goodbye said first (the learner leaves): the named partner only answers, in their voice. */
function byeFirst(who: 'G' | 'B', prompt: string, reply: string, why: string): Omit<VoiceTask, 'id' | 'number' | 'type' | 'hintAssists'> {
  const name = `{${who}}`;
  return {
    screen: 'S1.basla', channel: 'face', speaker: who, title: 'Sən başla', why,
    hint: 'Sən gedirsən. Görüş bitəndə nə deyilir?', prompt, rule: FAREWELL, reply,
    situation: { who: name, samples: ['Bye!', 'Goodbye!'] },
    variants: [
      insteadOf('greet', `Sən gedirsən. Salam isə görüşü başladır.`,
        ex('səslə Bye! / Goodbye!', 'Hello və Hi görüşü başladır, sən isə gedirsən.', 'Ayrılarkən: Bye! / Goodbye!', 'Bye!'), 'situation'),
      other('Ayrılarkən sağollaşma sözü de.', ex('səslə Bye! / Goodbye!', 'Dediyin söz sağollaşma deyil.', 'Görüşü sağollaşma ilə bitir.', 'Goodbye!')),
    ],
  };
}
/** S1.basla for a greeting said first. */
function hiFirst(who: 'G' | 'B', prompt: string, reply: string): Omit<VoiceTask, 'id' | 'number' | 'type' | 'hintAssists'> {
  const name = `{${who}}`;
  return {
    screen: 'S1.basla', channel: 'face', speaker: who, title: 'Sən başla', why: 'Görüşü salamla özün başlatdın.',
    hint: 'Görüş başlayır və ilk sözü sən deyirsən.', prompt, rule: GREET, reply,
    situation: { who: name, samples: ['Hi!', 'Hello!'] },
    variants: [
      insteadOf('farewell', 'Görüş indi başlayır. Sağollaşma isə onu bitirir.',
        ex('səslə Hello! / Hi!', 'Yeni qarşılaşırsan, sağollaşma isə görüşü bitirir.', 'Görüşəndə: Hello! / Hi!', 'Hi!'), 'situation'),
      other('Görüşəndə salam sözü de.', ex('səslə Hello! / Hi!', 'Dediyin söz salam deyil.', 'Yeni görüşü salamla başlat.', 'Hello!')),
    ],
  };
}

// Dərs 3: Nora's voice message (the bun face, strangerF).
const MEET = goal(['meet'], ['You too!', 'Nice to meet you too!']);
function meetNote(prompt: string, audio: string, chat: NonNullable<WriteTask['chat']>, voice: 'strangerF' | 'strangerM', who: string): Omit<WriteTask, 'id' | 'number' | 'type' | 'hintAssists'> {
  return {
    screen: 'W1.sesli', title: 'Səsli mesaja yaz', why: 'Xoş sözə “You too” ilə cavab verdin.',
    hint: 'Mesajı bir də dinlə: o sənə xoş söz deyir, yoxsa sual verir?', prompt,
    audio, heard: { who: 'other', voice }, placeholder: 'Cavabını yaz', rule: MEET, chat,
    variants: [
      insteadOf('askName', `${who} adını artıq dedi. İndi xoş sözə cavab ver.`,
        ex('You too! / Nice to meet you too!', `${who} sual vermədi, xoş söz dedi.`, 'Nice to meet you! → You too!', 'Nice to meet you! — You too!'), 'reply'),
      insteadOf('farewell', 'Söhbət yenicə başlayır.',
        ex('You too! / Nice to meet you too!', 'Tanışlıq indi başladı, hələ sağollaşmırsan.', 'Nice to meet you! → You too!', 'Nice to meet you! — You too!'), 'situation'),
      other('Xoş sözə qısa cavab ver.', ex('You too! / Nice to meet you too!', '“Nice to meet you” tanışlığın xoş sözüdür, ona “You too” ilə cavab verilir.', 'Nice to meet you! → You too!', 'You too!')),
    ],
  };
}

// R1.cavabsiz d3_c13: who answered whom — Nora's “You too, …!” names the one she answers.
const NICE = (answer: string, reason: string) => ex(answer, reason, 'Nice to meet you! — cavab gözləyir: You too!', 'Nice to meet you! — You too!');

export const unit1D13Screens: Record<string, ScreenOverride> = {
  // ── Dərs 1 ──
  // d1_c03 (CSV: W1.sesli) is not here: with it live, d1_c03 and the old chat d1_c04 come one after another on the same
  // screen type (check-taught monotony rule) — it waits for the owner's decision on the order (Faza 3 report).
  // d1_c05: the first face-to-face greeting, at the course door (İlora's close face, no table).
  d1_c05: speakSame('d1_c05', 'S1.cavab', {
    prompt: 'Səhər kursun qapısında {G} ilə rastlaşırsan.\nOnu dinlə və cavab ver.', situation: { who: '{G}', samples: ['Hi!', 'Hello!'] },
  }, {
    prompt: 'Ertəsi gün həyətdə {G} ilə yenə rastlaşırsan.\nOnu dinlə və cavab ver.', situation: { who: '{G}', samples: ['Hello!', 'Hi!'] },
  }),
  // d1_c07a (old “Oxu və seç”): class is over, the learner leaves first and says goodbye to Lamir (his own “Bye!”).
  // Review: the library, İlora stays reading (not the café: d1_c08 says goodbye to her at the café next).
  d1_c07a: {
    type: 'voice', ...byeFirst('B', 'Dərs bitdi, sinifdən çıxırsan. {B} hələ partada oturur.\nÇıxarkən ona bir söz de.', 'Bye!', 'Gedəndə sağollaşdın.'),
    review: byeFirst('G', 'Kitabxanadan çıxırsan. {G} hələ kitab oxuyur.\nÇıxarkən ona bir söz de.', 'Bye!', 'Gedəndə sağollaşdın.'),
  },
  // d1_c08: later the same day İlora says goodbye at the café table (SPEAK_PLACE); review: the course lounge.
  d1_c08: speakSame('d1_c08', 'S1.cavab', {
    prompt: 'Axşam kafedə {G} ilə oturmusan. Görüş bitir.\nOnu dinlə və cavab ver.', situation: { who: '{G}', samples: ['Bye!', 'Goodbye!'] },
  }, {
    prompt: 'Dərsdən sonra kursda {G} ilə söhbət edirsən. Söhbət bitir.\nOnu dinlə və cavab ver.', situation: { who: '{G}', samples: ['Goodbye!', 'Bye!'] },
  }),
  // d1_c11a: the next morning, the learner greets İlora first (her answer is the old card's, in her voice).
  d1_c11a: speakSame('d1_c11a', 'S1.basla', {
    prompt: 'Ertəsi səhər kursun dəhlizində {G:acc} görürsən.\nSöhbəti sən başlat.', situation: { who: '{G}', samples: ['Hi!', 'Hello!'] },
  }, {
    prompt: 'Yeni gün kursun həyətində {g:acc} görürsən.\nSöhbəti sən başlat.', situation: { who: '{G}', samples: ['Hello!', 'Hi!'] },
  }),
  // d1_p2 (pool, old choice “Nə deyirsən?”): the bus comes, the learner leaves Lamir; review: the morning metro, İlora.
  d1_p2: {
    type: 'voice', ...byeFirst('B', 'Dayanacaqda {B} ilə söhbət edirsən. Avtobusun gəldi.\nMinməzdən əvvəl ona bir söz de.', 'Bye!', 'Gedəndə sağollaşdın.'),
    review: hiFirst('G', 'Səhər metroda {G:acc} görürsən.\nSöhbəti sən başlat.', 'Hi!'),
  },

  // ── Dərs 3 ──
  // d3_c11: the learner meets Nora (the bun face, her own strangerF voice) at the course table; review: the café.
  d3_c11: speakSame('d3_c11', 'S1.cavab', {
    prompt: 'Kursda Nora ilə tanış olursan. Adlarınızı artıq dediniz.\nOnu dinlə və cavab ver.', voice: strangerVoice('d3_c11'),
    situation: { who: 'Nora', samples: ['You too!', 'Nice to meet you too!'] },
  }, {
    prompt: 'Kafedə Nora ilə tanış olursan. Adlarınızı artıq dediniz.\nOnu dinlə və cavab ver.', voice: strangerVoice('d3_c11@review'),
    situation: { who: 'Nora', samples: ['Nice to meet you too!', 'You too!'] },
  }),
  // d3_c12 (CSV: W1.sesli; the old card is already a text chat, and a voice message would change its content — so
  // W1.cavab, word for word): Nora writes after class; review: Lamir says bye.
  d3_c12: writeSame('d3_c12',
    { partner: 'Nora', from: 'other', face: 'bun', voice: 'strangerF', lines: [{ from: 'other', text: 'Nice to meet you!', voice: 'strangerF' }], reply: '👋' },
    { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Bye!' }], reply: '👋' }),
  // d3_c13 (old “Kim nə dedi?”): Nora is new in the course chat. Lamir and İlora both write “Nice to meet you”; Nora
  // answers one of them by name. Review: the party chat, another order (the unanswered one in the middle).
  d3_c13: {
    type: 'choice', screen: 'R1.cavabsiz', title: 'Cavabsız qalan mesaj',
    why: '{G} “Nice to meet you!” yazdı, amma Nora ona hələ cavab verməyib.',
    hint: 'Nora kimə cavab verib? Mesajındakı ada bax.',
    prompt: 'Nora kursun çatına yeni qoşulub. Bir mesaj cavabsız qalıb.\nOnu tap və toxun.',
    chatPick: { group: 'Kurs', members: 3, lines: [
      { from: 'B', name: '{B}', text: 'Hi, Nora! Nice to meet you!' },
      { from: 'other', name: 'Nora', text: 'You too, {NE:B}!', face: 'bun' },
      { from: 'G', name: '{G}', text: 'Hello, Nora! Nice to meet you!' },
    ] },
    options: ['Hi, Nora! Nice to meet you!', 'You too, {NE:B}!', 'Hello, Nora! Nice to meet you!'], answer: 'Hello, Nora! Nice to meet you!',
    // Kömək: Nora's answer goes dark (it waits for nothing) — the two “Nice to meet you” messages stay.
    fewerDrop: ['You too, {NE:B}!'],
    variants: [
      pick('Hi, Nora! Nice to meet you!', '{B:gen} mesajına Nora cavab verib.', NICE('{G} — Hello, Nora! Nice to meet you!', 'Nora “You too, {NE:B}!” yazıb: bu, {B:dat} cavabdır. {G:gen} mesajına isə hələ cavab yoxdur.'), 'reply'),
      pick('You too, {NE:B}!', 'Bu mesaj cavabdır: Nora {B:dat} yazır.', NICE('{G} — Hello, Nora! Nice to meet you!', '“You too” cavabdır, cavab gözləmir. Cavab gözləyən {G:gen} mesajıdır.'), 'reply'),
    ],
    review: {
      title: 'Cavabsız qalan mesaj', screen: 'R1.cavabsiz',
      why: '{B} “Nice to meet you!” yazdı, amma Nora ona hələ cavab verməyib.',
      hint: 'Nora kimə cavab verib? Mesajındakı ada bax.',
      prompt: 'Ziyafətdən sonra Nora qonaqların çatına qoşulub. Bir mesaj cavabsız qalıb.\nOnu tap və toxun.',
      chatPick: { group: 'Ziyafət', members: 3, lines: [
        { from: 'G', name: '{G}', text: 'Hi, Nora! Nice to meet you!' },
        { from: 'B', name: '{B}', text: 'Hello, Nora! Nice to meet you!' },
        { from: 'other', name: 'Nora', text: 'You too, {NE:G}!', face: 'bun' },
      ] },
      options: ['Hi, Nora! Nice to meet you!', 'Hello, Nora! Nice to meet you!', 'You too, {NE:G}!'], answer: 'Hello, Nora! Nice to meet you!',
      fewerDrop: ['You too, {NE:G}!'],
      variants: [
        pick('Hi, Nora! Nice to meet you!', '{G:gen} mesajına Nora cavab verib.', NICE('{B} — Hello, Nora! Nice to meet you!', 'Nora “You too, {NE:G}!” yazıb: bu, {G:dat} cavabdır. {B:gen} mesajına isə hələ cavab yoxdur.'), 'reply'),
        pick('You too, {NE:G}!', 'Bu mesaj cavabdır: Nora {G:dat} yazır.', NICE('{B} — Hello, Nora! Nice to meet you!', '“You too” cavabdır, cavab gözləmir. Cavab gözləyən {B:gen} mesajıdır.'), 'reply'),
      ],
    },
  } satisfies ScreenOverride & Partial<ChoiceTask>,
  // d3_p2 (pool, old choice “Cavab ver”): Nora's voice message after class; review: after the party (her own voice).
  d3_p2: {
    type: 'write', ...meetNote('Kursdan sonra Nora sənə səsli mesaj göndərdi.\nDinlə və ona yazılı cavab ver.', 'Nice to meet you!',
      { partner: 'Nora', from: 'other', face: 'bun', voice: 'strangerF', lines: [], reply: '😊' }, 'strangerF', 'Nora'),
    review: meetNote('Ziyafətdən sonra Nora sənə səsli mesaj göndərdi.\nDinlə və ona yazılı cavab ver.', 'Hi! Nice to meet you!',
      { partner: 'Nora', from: 'other', face: 'bun', voice: 'strangerF', lines: [], reply: '👋' }, 'strangerF', 'Nora'),
  },
};
