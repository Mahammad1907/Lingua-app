// V2 screens, Bölmə 1 — Faza 2 paket C (S1 / S3 modes; docs/ekran-v2/FAZA2_ISBOLGUSU.md §2). Every pilot here waits in
// SCREENS_WAITING until the owner accepts it. As unit1.ts: the lesson files stay as they are; the old card's rule, hint,
// audio and explanations are kept, the task text and the new fields (speaker, situation, channel) come from the plan
// (docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv). Canon (owner, 19 Dec 2026): no Tessa in Bölmə 1–3.
import type { DesignLesson, DialogueSpecData, VoiceTask } from '../designLessonTypes';
import { lesson1Design } from '../lesson1Design';
import { ex, other } from '../unit1/build';
import { lesson2 } from '../unit1/lesson2';
import { lesson7 } from '../unit1/lesson7';
import type { ScreenOverride } from './index';

/** A V2 speaking screen over an old voice card of `lesson` (as unit1.ts voiceOver, for any lesson of the unit). */
function voiceOf(lesson: DesignLesson, id: string, screen: VoiceTask['screen'], extra: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const old = lesson.cards.find(c => c.id === id) as VoiceTask & { review: Omit<VoiceTask, 'id' | 'number' | 'type'> };
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = old;
  return { ...rest, ...extra, screen, review: { ...oldReview, ...review, screen } };
}

// S1.ozun “Özün haqqında” (d2_c08): the learner says something true about themself — here their own name, any name
// (the rule's [ad]). Two parts: the greeting back and the name (“Bir hissə qaldı”). The old card showed its model on the
// screen (`sample`); the V2 screen shows none — the example is Kömək's last step (CSV risk note).
const greetName: NonNullable<VoiceTask['situation']>['parts'] = [
  { pattern: String.raw`\b(?:hi|hello|hey)\b`, done: 'Salamına cavab verdin.', todo: 'Əvvəl salamına cavab ver.' },
  { pattern: String.raw`\b(?:i'?m|i\s+am|my\s+name\s+is)\s+\S`, done: 'Adını dedin.', todo: 'Adını da de.', tried: String.raw`\b(?:i'?m|i|my|name)\b` },
];

type Old = VoiceTask & { review: Omit<VoiceTask, 'id' | 'number' | 'type'> };
const card = (lesson: DesignLesson, id: string) => lesson.cards.find(c => c.id === id) as Old;

// S3.temir “Başa düşmədim” (d7_c13): the partner's first line is too fast (rate 1.1 → about 1.3×). Turn 1: the learner
// asks for it again (a repair — the lesson's phrases) or, having caught it, answers at once; never a mistake either way.
// Asked → the partner repeats slowly (0.64 → 0.75×), turn 2 is the old card (state + thanks, its rule and explanations
// word for word). Answered at once → turn 2 is left out (skipOn). The talk ends with the partner's own state.
const REPAIR = String.raw`^\s*(?:sorry[?.!,]*\s*)?(?:(?:(?:more\s+)?slowly|say\s+(?:that|it)\s+again|again|i\s+don'?t\s+understand)[,.!?]*\s*(?:please[.!?]*\s*)?)+$`;
const FEEL_THANKS = String.raw`^\s*(?:(?:hi|hello)[,!.]?\s+)?i(?:'m|\s+am)\s+(?:fine|ok(?:ay)?|good|great)[,.!]?\s*(?:thanks|thank\s+you)[.!]?(?:\s*and\s+you\??)?\s*$`;
const feelThanks: NonNullable<VoiceTask['situation']>['parts'] = [
  { pattern: String.raw`\bI(?:'?m|\s+am)\s+(?:fine|ok(?:ay)?|good|great)\b`, done: 'Halını dedin.', todo: 'Halını de.', tried: String.raw`\b(?:fine|ok(?:ay)?|good|great)\b` },
  { pattern: String.raw`\b(?:thanks|thank\s+you)\b`, done: 'Təşəkkür etdin.', todo: 'Təşəkkür də et.' },
];
function fastTalk(old: Pick<VoiceTask, 'rule' | 'variants' | 'hint'>, fast: string, slow: string, closing: string): DialogueSpecData['steps'] {
  return [
    { kind: 'partner', text: fast, rate: 1.1 },
    { kind: 'learner', id: 'repair', reasonLit: true, rule: { goals: ['slow'], answers: ['Sorry? More slowly, please.', 'More slowly, please.'], pattern: `${REPAIR}|${FEEL_THANKS}` },
      samples: ['Sorry? More slowly, please.', 'Sorry? Say that again, please.'], tags: { answered: FEEL_THANKS, asked: REPAIR },
      hint: 'Sözləri tutmadın. Ondan nə istəyirsən?',
      variants: [other('Sözləri tutmadınsa, yavaş danışmasını xahiş et.', ex('Sorry? More slowly, please.', 'Çox tez danışanda onu yavaş danışmağa çağırırsan.', 'More slowly, please. — Daha yavaş, zəhmət olmasa.', 'Sorry? Say that again, please.'))] },
    { kind: 'partner', text: '', onlyBranch: true, branches: { asked: slow }, rate: 0.64 },
    { kind: 'learner', id: 'answer', skipOn: 'answered', rule: old.rule, variants: old.variants, samples: old.rule.answers, parts: feelThanks, hint: old.hint! },
    { kind: 'partner', text: closing },
  ];
}
const d7 = card(lesson7, 'd7_c13');

// S3.baslat “Sən başlat” (d1_c11b): the learner opens the talk and closes it — nothing is heard before the first turn.
// Turn 1 greets (the partner greets back with the other word: Hi → Hello, Hello → Hi); the role card's reason (time to
// go) lights up on turn 2, which is the old card (the goodbye, its rule and explanations word for word).
const d1a = card(lesson1Design, 'd1_c11a'), d1b = card(lesson1Design, 'd1_c11b');
function openClose(greetVariants: VoiceTask['variants'], bye: Pick<VoiceTask, 'rule' | 'variants' | 'hint'>, samples: [string[], string[]], closing: string): DialogueSpecData['steps'] {
  return [
    { kind: 'learner', id: 'hi', rule: d1a.rule, variants: greetVariants, samples: samples[0], hint: d1a.hint!,
      tags: { hello: String.raw`\bhello\b`, hi: String.raw`\bhi\b` } },
    { kind: 'partner', text: 'Hi!', branches: { hello: 'Hi!', hi: 'Hello!' } },
    { kind: 'learner', id: 'bye', reasonLit: true, rule: bye.rule, variants: bye.variants, samples: samples[1], hint: bye.hint! },
    { kind: 'partner', text: closing },
  ];
}

export const unit1PackC: Record<string, ScreenOverride> = {
  // Main: Lamir comes up to the learner at the course (his close face — he stands, no table); the review: İlora comes
  // to the learner's table at the café (speakScene SPEAK_PLACE) — another place, another person, another camera.
  d2_c08: voiceOf(lesson2, 'd2_c08', 'S1.ozun', {
    speaker: 'B', channel: 'face', sample: undefined,
    prompt: 'Kursda {B} sənə yaxınlaşır və sənin adını soruşmaq istəyir.\nSalamına cavab ver və özünü tanıt.',
    situation: { who: '{B}', parts: greetName, samples: ["Hello! I'm [ad]", "Hi! I'm [ad]"] },
  }, {
    speaker: 'G', channel: 'face', sample: undefined,
    prompt: 'Kafedə {G} sənin masana yaxınlaşır və sənin adını soruşmaq istəyir.\nSalamına cavab ver və özünü tanıt.',
    situation: { who: '{G}', parts: greetName, samples: ["Hi! I'm [ad]", 'Hello! My name is [ad]'] },
  }),
  // Main: Lamir at the course entrance; the review: İlora the next day at the course (the same table scene, another person).
  d7_c13: voiceOf(lesson7, 'd7_c13', 'S3.temir', {
    speaker: 'B', audio: 'Hello! How are you?', why: 'Tez danışsa da, söhbəti başa düşdün və halını dedin.',
    prompt: 'Kursun istirahət otağında {B} sənə nəsə deyir, amma çox tez danışır.\nBaşa düşməsən, xahiş et, sonra cavab ver.',
    dialogue: { role: { name: '{B}', mood: 'Əhvalın: 😊', reason: 'O, çox tez danışır ⏩' }, steps: fastTalk(d7, 'Hello! How are you?', 'How are you?', "I'm fine, thanks.") },
  }, {
    speaker: 'G', audio: 'Hi! How are you?', why: 'Tez danışsa da, söhbəti başa düşdün və halını dedin.',
    prompt: 'Ertəsi gün kursda {G} sənə nəsə deyir, o da çox tez danışır.\nBaşa düşməsən, xahiş et, sonra cavab ver.',
    dialogue: { role: { name: '{G}', mood: 'Əhvalın: 😊', reason: 'O, çox tez danışır ⏩' }, steps: fastTalk({ ...d7, ...d7.review }, 'Hi! How are you?', 'How are you?', "I'm OK, thanks!") },
  }),
  // Main: Lamir at a terrace table by the café door (bg_cafe_door, speakScene SPEAK_PLACE_LIB); the review: İlora there the next day. No line before the learner's first turn.
  d1_c11b: voiceOf(lesson1Design, 'd1_c11b', 'S3.baslat', {
    speaker: 'B', reply: undefined, why: 'Görüşü özün açdın və sağollaşaraq özün bitirdin.',
    prompt: 'Kafenin terrasında {B} ilə görüşürsən.\nSöhbəti sən aç, sonda da sən bağla.',
    dialogue: { role: { name: '{B}', mood: 'Əhvalın: 😊', reason: 'Bir saat keçdi, getməlisən ⏰' },
      steps: openClose(d1a.variants, d1b, [['Hi, Lamir!', 'Hello!'], ['Bye, Lamir!', 'Goodbye!']], 'Bye!') },
  }, {
    speaker: 'G', reply: undefined, why: 'Görüşü özün açdın və sağollaşaraq özün bitirdin.',
    prompt: 'Ertəsi gün kafenin terrasında {G} ilə görüşürsən.\nSöhbəti sən aç, sonda da sən bağla.',
    dialogue: { role: { name: '{G}', mood: 'Əhvalın: 😊', reason: 'Bir saat keçdi, getməlisən ⏰' },
      steps: openClose(d1a.review.variants, { ...d1b, ...d1b.review }, [['Hello!', 'Hi!'], ['Goodbye!', 'Bye!']], 'Goodbye!') },
  }),
};
