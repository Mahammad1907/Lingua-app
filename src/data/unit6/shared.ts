// Bölmə 6 — shared answer patterns and typical mistakes (Dərs 2–8 and the exam). Dərs 1 keeps its own (lesson1.ts).
import type { Variant } from '../designLessonTypes';
import { ex } from '../unit1/build';

export const SECTION = 'Yemək və içki';
/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
export const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;
export const LEAD = String.raw`^(?:(?:hi|hello|oh|${NAMES})[,!.]?\s*){0,2}`;
export const TAIL = String.raw`(?:[,\s]+${NAMES})?\s*[.!]*$`;

/** One typical mistake with its explanation. */
export const v = (pattern: string, short: string, model: string, reason: string, rule: string, example: string, kind: Variant['kind']): Variant =>
  ({ match: { pattern }, short, explain: ex(model, reason, rule, example), kind });

/** “I like coffee.”, “Yes, I like coffee.”, “Yes, please. I like sugar.”, “Yes, thanks. I like sugar.”, “Sure. I like sugar.”, “Oh, I really like tea, Ilora!” */
export const like = (thing: string) =>
  String.raw`${LEAD}(?:(?:yes|sure|ok(?:ay)?|thanks|thank\s+you)[,!.]?\s*(?:(?:please|thanks|thank\s+you|i\s+do)[,!.]?\s*)?)?i\s+(?:really\s+)?like\s+${thing}${TAIL}`;
/** “I don't like milk.”, “No, thanks. I don't like milk.”, “Sorry, I don't like milk.” */
export const dontLike = (thing: string) =>
  String.raw`${LEAD}(?:no[,!.]?\s*(?:thanks|thank\s+you)?[,!.]?\s*)?(?:sorry[,!.]?\s*)?(?:no[,!.]?\s*i\s+don't[,!.]?\s*)?i\s+(?:don't|do\s+not)\s+like\s+${thing}${TAIL}`;
/** “Yes, I do.”, “Yes, I do. I like coffee.” */
export const yesIDo = (thing: string) =>
  String.raw`${LEAD}yes[,!.]?\s*i\s+do(?:[,!.]?\s*i\s+(?:really\s+)?like\s+(?:${thing}))?${TAIL}`;
/** “No, I don't.”, “No, I don't. I like coffee.” */
export const noIDont = (other: string) =>
  String.raw`${LEAD}no[,!.]?\s*i\s+(?:don't|do\s+not)(?:[,!.]?\s*i\s+(?:really\s+)?like\s+(?:${other}))?${TAIL}`;

/** like is a verb: no am, the “no” is don't, no -s after I. */
export const likeMistakes = (model: string, example: string): Variant[] => [
  v(String.raw`\b(?:i\s+am|i'm)\s+(?:not\s+)?like\b`, 'like ilə am işlənmir: I like…', model, 'like özü “sevirəm” deməkdir — qarşısında am olmur.', 'I like coffee. — düzdür; I am like coffee. — olmur.', example, 'be'),
  v(String.raw`\bi\s+(?:not|no)\s+like\b`, 'Sevmirəm — I don’t like.', model, '“Sevmirəm” deyəndə don’t lazımdır: I don’t like. not və no burada tək işlənmir.', "I don't like milk. — düzdür; I not like milk. — olmur.", example, 'do'),
  v(String.raw`\bi\s+(?:don't\s+)?likes\b`, 'I ilə like-ın sonunda s olmur.', model, 'I like — s yoxdur.', 'I like tea. — düzdür.', example, 'verb-s'),
];
/** “Do you like…?” is answered with do: “Yes, I do.” / “No, I don't.” */
export const doMistakes = (model: string, example: string): Variant[] => [
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|no)[,!.]?\s*i\s+(?:don't\s+)?like\s*[.!]*$`, 'Qısa cavabda like təkrar olunmur: Yes, I do.', model, 'Do you like…? sualına do ilə cavab verirsən: Yes, I do. / No, I don’t.', "Do you like tea? — Yes, I do.; Yes, I like. — olmur.", example, 'do'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|no)[,!.]?\s*(?:i\s+am|i'm)\b`, 'Sual do ilə başlayır — cavabda da do.', model, 'Do you…? — Yes, I do.; Are you…? — Yes, I am.', 'Do you like tea? — Yes, I do.', example, 'do'),
  v(String.raw`^(?:\p{L}+[,!.]?\s+)?no[,!.]?\s*i\s+(?:not|no)\b`, 'Qısa “yox”: No, I don’t.', model, '“Yox” cavabında don’t lazımdır.', "Do you like milk? — No, I don't.; No, I not. — olmur.", example, 'do'),
];
