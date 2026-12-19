// Faza 3 (19 Dec 2026, owner): Bölmə 1 lessons d1–d3 moved onto the existing V2 modes. One file per lesson group so the
// group agents work in parallel; helpers come from ./unit1. Every id here waits in F3_D13 (src/config/screensPilot.ts)
// until the group is checked; then it leaves the list.
// Only recordings the app already has, each in its speaker's own voice (AGENTS 22); only existing pictures (AGENTS 24):
// İlora and Lamir talk with their own faces, Nora is the bun face (one face, one person — owner, 18 Dec 2026). Tessa is
// not in Bölmə 1–3 (owner, 19 Dec 2026).
import { lesson1Design } from '../lesson1Design';
import { unit1Pools } from '../unit1/pools';
import { ex, goal, insteadOf, other } from '../unit1/build';
import type { DesignTask, VoiceTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
const card = <T extends DesignTask>(id: string): Old<T> =>
  [...lesson1Design.cards, ...(unit1Pools[lesson1Design.id] ?? [])].find(c => c.id === id) as unknown as Old<T>;

/** S1 over an old voice card whose content stays word for word (check-screens SAME_CONTENT): only the task text (no
 *  answer in it), the situation (who speaks, Kömək's examples), the channel and a pictured stranger's voice are new. */
function speakSame(id: string, screen: 'S1.cavab' | 'S1.basla', main: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = card<VoiceTask>(id);
  return { ...rest, ...main, screen, channel: 'face', review: { ...oldReview, ...review, screen, channel: 'face' } };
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
  // Review: the café door, İlora stays at the table.
  d1_c07a: {
    type: 'voice', ...byeFirst('B', 'Dərs bitdi, sinifdən çıxırsan. {B} hələ partada oturur.\nÇıxarkən ona bir söz de.', 'Bye!', 'Gedəndə sağollaşdın.'),
    review: byeFirst('G', 'Kafedə görüşünüz bitdi, sən gedirsən. {G} masada qalır.\nQapıdan çıxarkən ona bir söz de.', 'Bye!', 'Gedəndə sağollaşdın.'),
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
  // d1_p2 (pool, old choice “Nə deyirsən?”): the bus comes, the learner leaves Lamir; review: the morning yard, İlora.
  d1_p2: {
    type: 'voice', ...byeFirst('B', 'Dayanacaqda {B} ilə söhbət edirsən. Avtobusun gəldi.\nMinməzdən əvvəl ona bir söz de.', 'Bye!', 'Gedəndə sağollaşdın.'),
    review: hiFirst('G', 'Səhər həyətdə {G:acc} görürsən.\nSöhbəti sən başlat.', 'Hi!'),
  },

};
