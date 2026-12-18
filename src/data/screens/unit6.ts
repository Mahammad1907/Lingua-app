// V2 screens, Bölmə 6 (owner's S1 task, 17 Dec 2026): u6d4_c08 on the S1 “Danış” screen. The lesson file stays as it
// is (owner, 15 Dec 2026); src/data/screens/index.ts swaps this in by id while the unit's switch is on.
import { lesson4 } from '../unit6/lesson4';
import { ex, other } from '../unit1/build';
import { said } from '../unit3/shared';
import { LEAD, TAIL, v } from '../unit6/shared';
import type { VoiceTask } from '../designLessonTypes';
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
 *  answer (a fixed canon fact, never seeded) and prepares the drink. It stays off (SCREENS_WAITING) until its pictures
 *  are approved; the old card's required place in the lesson does not change (T4 B). */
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

export const unit6Screens: Record<string, ScreenOverride> = {
  // The café worker (“Kafe işçisi”, the apron face, strangerM; owner 18 Dec 2026) offers “Cheese?”; the review: a
  // colleague at the office, face to face. check-situation-pilot asserts the café worker.
  u6d4_c08: speakOver('u6d4_c08', 'face', 'face', 'Kafe işçisi'),
  // S2 (waits for pictures — SCREENS_WAITING): ask Tessa, hear “No, I don't.”, give the coffee without milk; review:
  // İlora, tea, “No, I don't.” (İlora does not like sugar: canon), the tea stays plain.
  u6d2_c07: askAndAct(),
};
