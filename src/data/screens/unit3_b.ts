// Faza 5 B (19 Dec 2026, owner): Bölmə 3 tasks moved onto the existing V2 modes — the L1 and speaking (S1 / S3) part
// (docs/ekran-v2/faza5/EHTIYACLAR.md; the plan rows of BUTUN_640_TAPSIRIQ_XERITESI.csv, re-read against the cards in
// src/data/unit3). Every id waits in SCREENS_WAITING (block “Faza 5 B”) and unit 3 is switched off anyway.
// Canon (owner, 19 Dec 2026): no Tessa in Bölmə 1–3. The unnamed “Yeni tanış” is the woman with glasses (strangerF, her
// table pose `glasses`): one face, one person. Every line is a recording the app already has in her voice — no new audio.
// The face-to-face scenes sit at the places the table art has (course / café); the hostel, train and club pictures do not
// exist yet (EHTIYACLAR §2.2), so the situations moved there.
import { unit3Lessons } from '../unit3';
import { ex, goal, other } from '../unit1/build';
import type { DesignTask, Variant, VoiceTask, WriteTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

type Old<T> = T & { review: Omit<T, 'id' | 'number' | 'type'> };
/** The original card of Bölmə 3 (lesson card or pool card). */
function oldCard<T extends DesignTask>(id: string): Old<T> {
  for (const l of unit3Lessons) for (const c of [...l.cards, ...(l.pool ?? [])]) if (c.id === id) return c as unknown as Old<T>;
  throw new Error(`unit3_b: ${id} yoxdur`);
}

/** S1.cavab over an old voice card: its content word for word; the task text, channel, voice and situation are new. */
function speakOver(id: string, main: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = oldCard<VoiceTask>(id);
  return { ...rest, ...main, screen: 'S1.cavab', review: { ...oldReview, ...review, screen: 'S1.cavab' } } as ScreenOverride;
}
const NEW = 'Yeni tanış';
const face = (prompt: string, samples: string[], parts?: NonNullable<VoiceTask['situation']>['parts']): Partial<VoiceTask> =>
  ({ prompt, channel: 'face', voice: 'strangerF', situation: { who: NEW, samples, ...(parts ? { parts } : {}) } });


/** S3.budaq over an old voice card (as unit1 talkOver): the first turn is the old card word for word; its old reaction
 *  (`reply`) becomes the partner's next line inside the talk, so the card itself has none (S3: the talk leads). */
function talkOver(id: string, main: { prompt: string; reason: string; close: string; next?: LearnerTurn },
  review: { prompt: string; reason: string; close: string; next?: LearnerTurn }): ScreenOverride {
  const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = oldCard<VoiceTask>(id);
  const why = 'Söhbətdə hər sözə cavab verdin.';
  const talk = (first: Omit<VoiceTask, 'id' | 'number' | 'type'>, v: typeof main): Partial<VoiceTask> => ({
    why, prompt: v.prompt, voice: 'strangerF', reply: undefined,
    dialogue: {
      role: { name: NEW, mood: 'Əhvalın: 😊', reason: v.reason },
      steps: [
        { kind: 'partner', text: first.audio! },
        { kind: 'learner', id: 'first', rule: first.rule, variants: first.variants, samples: first.rule.answers.concat(SAMPLES[id] ?? []), repair: first.audio!, hint: first.hint! },
        { kind: 'partner', text: first.reply! },
        v.next ?? BYE,
        { kind: 'partner', text: v.close },
      ],
    },
  });
  return { ...rest, ...talk(rest, main), screen: 'S3.budaq', review: { ...oldReview, ...talk(oldReview, review), screen: 'S3.budaq' } } as ScreenOverride;
}
type LearnerTurn = { kind: 'learner'; id: string; rule: VoiceTask['rule']; variants: Variant[]; samples: string[]; hint: string; reasonLit?: boolean };
/** More Kömək examples for the old first turn (each graded right by the old rule). */
const SAMPLES: Record<string, string[]> = { u3d2b_c13: ["I'm from Baku. And you?"], u3d4_c07: ["No, I'm not. I'm from Azerbaijan."] };
// The goodbye turn (as unit1 talkOver): the role card says the learner is in a hurry.
const BYE: LearnerTurn = {
  kind: 'learner', id: 'bye', rule: goal(['farewell'], ['Bye!', 'Goodbye!']), samples: ['Bye!', 'Goodbye!'], reasonLit: true,
  hint: 'Rol kartına bax: tələsirsən. Söhbəti necə bitirərsən?',
  variants: [other('Tələsirsən — söhbəti bitirmək lazımdır.', ex('Bye! / Goodbye!', 'Tələsəndə söhbəti sağollaşaraq bitirirsən.', 'Bye! — gedəndə deyilir.', 'Goodbye!'))],
};
// u3d4_c07: after “No, I'm not.” she asks where the learner is from (the old card's reaction): the learner says it.
const FROM_EX = (model: string) => ex(model, 'Haradan olduğunu “I’m from” ilə deyirsən, sonra ölkənin və ya şəhərin adı gəlir.', "I'm from Azerbaijan. — Azərbaycandanam.", "I'm from Baku.");
const SAY_FROM: LearnerTurn = {
  kind: 'learner', id: 'from', samples: ["I'm from Azerbaijan.", "I'm from Baku."], hint: 'İndi o soruşur: haradansan? Öz cavabını de.',
  rule: { answers: ["I'm from Azerbaijan."], pattern: String.raw`^(?:(?:oh|ok(?:ay)?)[,!.]?\s+)?(?:i'?m|i am)\s+from\s+(?!(?:azerbaijani|turkish|russian|georgian|english|american|german|french|british|azeri|iranian)\b)(?:the\s+)?\p{L}[\p{L}'’-]*(?:\s+\p{L}[\p{L}'’-]*){0,2}\s*[.!]?$` },
  variants: [
    { match: { pattern: String.raw`^i\s+from\b` }, kind: 'be', short: 'I ilə am gəlir: I’m from…', explain: FROM_EX("I'm from Azerbaijan.") },
    { match: { pattern: String.raw`\bfrom\s+(?:azerbaijani|azeri)\b` }, short: 'from-dan sonra ölkə gəlir, millət yox.', explain: ex("I'm from Azerbaijan.", 'Azerbaijani millətdir. from-dan sonra ölkənin adı gəlir: Azerbaijan.', "I'm from Azerbaijan. I'm Azerbaijani.", "I'm from Baku.") },
    other('Haradan olduğunu de.', FROM_EX("I'm from Azerbaijan.")),
  ],
};

/** S1.cavab pool card over an old choice pool card (NEW_CONTENT: choice → voice): the rule and explanations of the lesson
 *  card that teaches the same answer (`from`), a new partner line and situation. */
function poolSpeak(from: string, v: { title: string; why: string; hint: string }, main: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const o = oldCard<VoiceTask>(from);
  const base = { screen: 'S1.cavab' as const, ...v, rule: o.rule, variants: o.variants };
  return { type: 'voice', ...base, ...main, review: { ...base, ...review } } as ScreenOverride;
}
const askBack: NonNullable<VoiceTask['situation']>['parts'] = [
  { pattern: String.raw`\bfrom\b`, done: 'Haradan olduğunu dedin.', todo: 'Haradan olduğunu de.' },
  { pattern: String.raw`\b(?:and\s+you|where\s+are\s+you\s+from)\b`, done: 'Ondan da soruşdun.', todo: 'Ondan da soruş.' },
];

export const unit3PackB: Record<string, ScreenOverride> = {
  // ── S1.cavab “Cavab ver”: the woman with glasses asks face to face (her table pose, her own recordings). ──
  // u3d4_c16 (CSV: a passenger on the train; the train interior picture does not exist — the café's next table).
  u3d4_c16: speakOver('u3d4_c16',
    face('Kafedə yeni tanış soruşur.\nSən Azərbaycandansan. Cavab ver.', ['Yes, I am.', "Yes, I am. I'm from Baku."]),
    face('Kursda yeni tanış soruşur.\nSən azərbaycanlısan. Cavab ver.', ['Yes, I am.', "Yes, I am. I'm Azerbaijani."])),
  // u3d5b_c11 (CSV: the hostel kitchen): a girl / a boy sits beside the learner; the woman asks about them.
  u3d5b_c11: speakOver('u3d5b_c11',
    face('Yanında fransız qız oturub.\nYeni tanış soruşur. Cavab ver.', ["No, she isn't.", "No, she isn't. She's from France."]),
    face('Yanında gürcü oğlan oturub.\nYeni tanış soruşur. Cavab ver.', ["No, he isn't.", "No, he isn't. He's from Georgia."])),
  // u3d6_c05: the café as before; the review (CSV: a tour bus) — the course table, she asks everyone in turn.
  u3d6_c05: speakOver('u3d6_c05',
    face('Kafedə yeni tanış qadın soruşur.\nHarada yaşadığını de.', ['I live in Baku.', 'I live in Baku, Azerbaijan.']),
    face('Kursda yeni tanış hamıdan soruşur.\nHarada yaşadığını de.', ['I live in Baku.', 'I live in Baku, Azerbaijan.'])),
  // u3d8_c09: she asks about a boy / a girl; the task says only the city — the nationality the learner says from it.
  u3d8_c09: speakOver('u3d8_c09',
    face('Oğlan Bakıdandır, tanış soruşur.\nŞəhərini və millətini de.', ["He's from Baku. He's Azerbaijani.", 'He is from Baku. He is Azerbaijani.']),
    face('Qız Bakıdandır, tanış soruşur.\nŞəhərini və millətini de.', ["She's from Baku. She's Azerbaijani.", 'She is from Baku. She is Azerbaijani.'])),

  // ── S3.budaq “Mini dialoq”: the same woman, a short talk; the old card is its first turn. ──
  // u3d2b_c13: she asks, the learner answers and asks back, she says where she is from, the learner has to go.
  u3d2b_c13: talkOver('u3d2b_c13',
    { prompt: 'Kafedə yeni tanış qadın səninlə danışır.\nHər dediyinə cavab ver.', reason: 'Sən avtobusa tələsirsən ⏰', close: 'Bye!' },
    { prompt: 'Dərsdən sonra kafedəsən. Yeni tanış qadın səninlə danışır.\nHər dediyinə cavab ver.', reason: 'Sən dərsə tələsirsən ⏰', close: 'Bye!' }),
  // u3d4_c07: “Are you from …?” — no; she asks where from (the old reaction), the learner says it, she is pleased.
  u3d4_c07: talkOver('u3d4_c07',
    { prompt: 'Kursda yeni tanış qadın səninlə danışır. Sən Türkiyədən deyilsən.\nHər dediyinə cavab ver.', reason: 'Fasilədir, vaxtın var ☕', close: 'Oh, nice!', next: SAY_FROM },
    { prompt: 'Dərsdən sonra kursda yeni tanış qadın səninlə danışır. Sən İrandan deyilsən.\nHər dediyinə cavab ver.', reason: 'Fasilədir, vaxtın var ☕', close: 'Really? Nice!', next: SAY_FROM }),

  // ── Pools (CSV: S1.cavab), NEW_CONTENT: the old choice pool card becomes saying it, face to face. ──
  // b3_d4_p2: “Are you from …?” — the learner is not from there (u3d4_c07's rule and explanations).
  b3_d4_p2: poolSpeak('u3d4_c07', { title: 'Cavab ver', why: 'Xeyr cavabı No, I’m not. deyilir.', hint: 'Sən o ölkədən deyilsən — “xeyr” cavabını xatırla.' },
    { ...face('Kursda yeni tanış qadın sənə baxıb soruşur. Sən Rusiyadan deyilsən.\nQısa cavab ver.', ["No, I'm not.", "No, I'm not. I'm from Azerbaijan."]), audio: 'Are you from Russia?', reply: 'Oh, OK!' },
    { ...face('Kafedə yeni tanış qadın sənə yaxınlaşıb soruşur. Sən Gürcüstandan deyilsən.\nQısa cavab ver.', ["No, I'm not.", "No, I'm not. I'm from Baku."]), audio: 'Are you from Georgia?', reply: 'Oh, sorry!' }),
  // b3_d8_p1: she asks where the learner is from; the answer and the question back (u3d2b_c13's rule and explanations).
  b3_d8_p1: poolSpeak('u3d2b_c13', { title: 'Cavab ver və soruş', why: 'Haradan olduğunu dedin və ondan da soruşdun.', hint: 'Əvvəl öz cavabını de, sonra qısa geri sualı əlavə et.' },
    { ...face('Kafedə yeni tanış qadın səninlə danışır. Sən Bakıdansan.\nCavab ver və ondan da soruş.', ["I'm from Baku. And you?", "I'm from Baku. Where are you from?"], askBack), audio: 'Hello! Where are you from?', reply: "I'm from France." },
    { ...face('Kursda yeni tanış qadın səninlə danışır. Sən Azərbaycandansan.\nCavab ver və ondan da soruş.', ["I'm from Azerbaijan. And you?", "I'm from Azerbaijan. Where are you from?"], askBack), audio: 'Hi! Where are you from?', reply: "I'm from Russia." }),

  // ── L1.qeyd “Altyazı yaz” (CSV): the old “Dinlə və yaz” card's audio, rule and explanations; the line is said in a video. ──
  u3d2b_c07: (() => {
    const { id: _id, number: _n, hintAssists: _h, review: oldReview, ...rest } = oldCard<WriteTask>('u3d2b_c07');
    const heard = { who: 'other' as const, sub: 'Videoda yeni tanış', voice: 'strangerF' as const };
    return {
      ...rest, screen: 'L1.qeyd', title: 'Altyazı yaz', heard,
      prompt: 'Yeni tanış qadın kafedə video çəkib, özünü təqdim edir.\n“from”dan sonra eşitdiyini altyazıya yaz.',
      caption: { place: 'cafe', art: 'glasses', voice: 'strangerF', title: 'Kafe videosu' },
      review: {
        ...oldReview, screen: 'L1.qeyd', title: 'Altyazı yaz', heard,
        prompt: 'Yeni tanış qadın kursda video çəkib, özünü təqdim edir.\n“from”dan sonra eşitdiyini altyazıya yaz.',
        caption: { place: 'course', art: 'glasses', voice: 'strangerF', title: 'Kurs videosu' },
      },
    } as ScreenOverride;
  })(),
};
