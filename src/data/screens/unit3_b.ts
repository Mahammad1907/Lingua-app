// Faza 5 B (19 Dec 2026, owner): Bölmə 3 tasks moved onto the existing V2 modes — the L1 and speaking (S1 / S3) part
// (docs/ekran-v2/faza5/EHTIYACLAR.md; the plan rows of BUTUN_640_TAPSIRIQ_XERITESI.csv, re-read against the cards in
// src/data/unit3). Every id waits in SCREENS_WAITING (block “Faza 5 B”) and unit 3 is switched off anyway.
// Canon (owner, 19 Dec 2026): no Tessa in Bölmə 1–3. The unnamed “Yeni tanış” is the woman with glasses (strangerF, her
// table pose `glasses`): one face, one person. Every line is a recording the app already has in her voice — no new audio.
// The face-to-face scenes sit at the places the table art has (course / café); the hostel, train and club pictures do not
// exist yet (EHTIYACLAR §2.2), so the situations moved there.
import { unit3Lessons } from '../unit3';
import { ex, goal, other } from '../unit1/build';
import type { DesignTask, Variant, VoiceTask } from '../designLessonTypes';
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
const SAMPLES: Record<string, string[]> = {};
// The goodbye turn (as unit1 talkOver): the role card says the learner is in a hurry.
const BYE: LearnerTurn = {
  kind: 'learner', id: 'bye', rule: goal(['farewell'], ['Bye!', 'Goodbye!']), samples: ['Bye!', 'Goodbye!'], reasonLit: true,
  hint: 'Rol kartına bax: tələsirsən. Söhbəti necə bitirərsən?',
  variants: [other('Tələsirsən — söhbəti bitirmək lazımdır.', ex('Bye! / Goodbye!', 'Tələsəndə söhbəti sağollaşaraq bitirirsən.', 'Bye! — gedəndə deyilir.', 'Goodbye!'))],
};
// One face, one person (owner via coordinator, 19 Dec 2026): the woman with glasses has no canon origin — she only
// asks and reacts, never says where she is from. Cards whose partner must state a country (u3d2b_c13, b3_d8_p1,
// u3d2b_c07) stay on the old screen until a partner with a canon origin can be pictured there.
// u3d4_c07: after “No, I'm not.” she asks where the learner is from (the old card's reaction): the learner says it.
const FROM_EX = (model: string) => ex(model, 'Haradan olduğunu “I’m from” ilə deyirsən, sonra ölkənin və ya şəhərin adı gəlir.', "I'm from Azerbaijan. — Azərbaycandanam.", "I'm from Baku.");
const SAY_FROM: LearnerTurn = {
  kind: 'learner', id: 'from', samples: ["I'm from Azerbaijan.", "I'm from Baku."], hint: 'İndi o soruşur: haradansan? Öz cavabını de.',
  rule: { answers: ["I'm from Azerbaijan."], pattern: String.raw`^(?:(?:oh|ok(?:ay)?)[,!.]?\s+)?(?:i'?m|i am)\s+from\s+(?:the\s+)?(?:azerbaijan|baku)(?:\s*,\s*(?:azerbaijan|baku))?\s*[.!]?$` },
  variants: [
    { match: { pattern: String.raw`^i\s+from\b` }, kind: 'be', short: 'I ilə am gəlir: I’m from…', explain: FROM_EX("I'm from Azerbaijan.") },
    { match: { pattern: String.raw`\bfrom\s+(?:azerbaijani|azeri)\b` }, short: 'from-dan sonra ölkə gəlir, millət yox.', explain: ex("I'm from Azerbaijan.", 'Azerbaijani millətdir. from-dan sonra ölkənin adı gəlir: Azerbaijan.', "I'm from Azerbaijan. I'm Azerbaijani.", "I'm from Baku.") },
    // She asked “Are you from Turkey / Iran?” and the learner said no (AGENTS 21: the contradiction variant).
    { match: { pattern: String.raw`\bfrom\s+(?:turkey|iran)\b` }, kind: 'situation', short: 'Sən buna xeyr dedin.', explain: ex("I'm from Azerbaijan.", 'Sən o ölkədən deyilsən — bunu indicə “No, I’m not.” ilə dedin. Öz ölkəni və ya şəhərini de.', "I'm from Azerbaijan. — Azərbaycandanam.", "I'm from Baku.") },
    other('Haradan olduğunu de.', FROM_EX("I'm from Azerbaijan.")),
  ],
};

/** S1.cavab pool card over an old choice pool card (NEW_CONTENT: choice → voice): the rule and explanations of the lesson
 *  card that teaches the same answer (`from`), a new partner line and situation. */
function poolSpeak(from: string, v: { title: string; why: string; hint: string }, main: Partial<VoiceTask>, review: Partial<VoiceTask>): ScreenOverride {
  const o = oldCard<VoiceTask>(from);
  // The lesson card's examples name its own question (“Are you from Turkey?”): here they name this task's question.
  const own = (q: string): Variant[] => o.variants.map(x => (x.explain ? { ...x, explain: { ...x.explain, example: x.explain.example.replace(o.audio!, q), rule: x.explain.rule.replace(o.audio!, q) } } : x));
  const base = { screen: 'S1.cavab' as const, ...v, rule: o.rule };
  return { type: 'voice', ...base, variants: own(main.audio!), ...main, review: { ...base, variants: own(review.audio!), ...review } } as ScreenOverride;
}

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
  // u3d8_c09: she asks about a boy (café) / a girl (course); the task states both facts the rule needs.
  u3d8_c09: speakOver('u3d8_c09',
    face('Kafedə oğlan Bakıdandır, azərbaycanlıdır. Tanış soruşur.\nİki cümlə ilə de: haradandır və milləti nədir.', ["He's from Baku. He's Azerbaijani.", 'He is from Baku. He is Azerbaijani.']),
    face('Kursda qız Bakıdandır, azərbaycanlıdır. Tanış soruşur.\nİki cümlə ilə de: haradandır və milləti nədir.', ["She's from Baku. She's Azerbaijani.", 'She is from Baku. She is Azerbaijani.'])),

  // ── S3.budaq “Mini dialoq”: the same woman, a short talk; the old card is its first turn. ──
  // u3d4_c07: “Are you from …?” — no; she asks where from (the old reaction), the learner says it, she is pleased.
  u3d4_c07: talkOver('u3d4_c07',
    { prompt: 'Kursda yeni tanış qadın səninlə danışır. Sən Türkiyədən deyilsən.\nHər dediyinə cavab ver.', reason: 'Fasilədir, vaxtın var ☕', close: 'Oh, nice!', next: SAY_FROM },
    { prompt: 'Dərsdən sonra kursda yeni tanış qadın səninlə danışır. Sən İrandan deyilsən.\nHər dediyinə cavab ver.', reason: 'Fasilədir, vaxtın var ☕', close: 'Oh, nice!', next: SAY_FROM }),

  // ── Pools (CSV: S1.cavab), NEW_CONTENT: the old choice pool card becomes saying it, face to face. ──
  // b3_d4_p2: “Are you from …?” — the learner is not from there (u3d4_c07's rule and explanations).
  b3_d4_p2: poolSpeak('u3d4_c07', { title: 'Cavab ver', why: 'Xeyr cavabı No, I’m not. deyilir.', hint: 'Sən o ölkədən deyilsən — “xeyr” cavabını xatırla.' },
    { ...face('Kursda yeni tanış qadın sənə baxıb soruşur. Sən Rusiyadan deyilsən.\nQısa cavab ver.', ["No, I'm not.", "No, I'm not. I'm from Azerbaijan."]), audio: 'Are you from Russia?', reply: 'Oh, OK!' },
    { ...face('Kafedə yeni tanış qadın sənə yaxınlaşıb soruşur. Sən Gürcüstandan deyilsən.\nQısa cavab ver.', ["No, I'm not.", "No, I'm not. I'm from Baku."]), audio: 'Are you from Georgia?', reply: 'Oh, sorry!' }),

};
