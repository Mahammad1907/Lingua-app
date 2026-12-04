import { CHARACTERS } from '../config/characters';

// The mascot's name lives in src/config/characters.ts. Older lessons (2–7) still
// contain the placeholder "BirFox" inside their grading data, so they keep that
// placeholder until a real name is written in the config; then it applies everywhere.
export const MASCOT_NAME: string = CHARACTERS.mascot.az.trim() || 'BirFox';

// How English speech recognition writes the name (“Bili” sounds like “Billy”): all of these count as the name.
const HEARD_AS: Record<string, string[]> = { bili: ['bili', 'billy', 'billie', 'bilie'] };
export const MASCOT_HEARD: string[] = HEARD_AS[MASCOT_NAME.toLowerCase()] ?? [MASCOT_NAME.toLowerCase()];

// Azerbaijani suffixes follow the last vowel; override them here for names with
// unusual pronunciation. The default preserves the existing lesson text exactly.
// Suffixes attach (Bilinin, Biliyə) unless the config asks for a hyphen (foreign names: BirFox-un).
const MASCOT_HYPHEN: boolean = CHARACTERS.mascot.hyphen;

export function mascotText(text: string, name = MASCOT_NAME, dash = MASCOT_HYPHEN): string {
  if (name === 'BirFox') return text;
  const last = Array.from(name.toLocaleLowerCase('az')).reverse().find(c => 'aıoueiöüə'.includes(c)) || 'a';
  const back = 'aıou'.includes(last);
  const vowelEnd = /[aıoueiöüə]$/iu.test(name);
  const genitive: Record<string, string> = { a: 'ın', ı: 'ın', o: 'un', u: 'un', e: 'in', i: 'in', ö: 'ün', ü: 'ün', ə: 'in' };
  const endings: Record<string, string> = {
    un: `${vowelEnd ? 'n' : ''}${genitive[last]}`,
    a: `${vowelEnd ? 'y' : ''}${back ? 'a' : 'ə'}`,
    am: `${vowelEnd ? 'y' : ''}${back ? 'am' : 'əm'}`, dur: back ? 'dır' : 'dir', dan: back ? 'dan' : 'dən',
  };
  return text.replace(/BirFox(?:-(un|am|dur|dan|a)|(?=(?:am|dur)\b)(am|dur))?/g,
    (_all, hyphen, joined) => hyphen || joined ? `${name}${dash ? '-' : ''}${endings[hyphen || joined]}` : name);
}

// Transform both values and keys: audio-text translation dictionaries use text as keys.
export function resolveMascot<T>(value: T, name = MASCOT_NAME, dash = MASCOT_HYPHEN): T {
  if (typeof value === 'string') return mascotText(value, name, dash) as T;
  if (Array.isArray(value)) return value.map(item => resolveMascot(item, name, dash)) as T;
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [mascotText(key, name, dash), resolveMascot(item, name, dash)]),
  ) as T;
  return value;
}
