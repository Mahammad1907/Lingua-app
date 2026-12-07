// Single source of truth for the names of the recurring lesson characters.
// The final names are not chosen yet, so every name is empty on purpose.
// Write a name here once and it is used in every lesson, audio text, explanation
// and vocabulary example. While a name is empty, Azerbaijani text uses the
// neutral fallback word and English examples simply leave the name out.

export type CharacterRole = 'mascot' | 'girl' | 'boy' | 'friend';
export type AzCase = 'nom' | 'gen' | 'dat' | 'acc' | 'abl' | 'loc';

interface CharacterConfig {
  /** Name in Azerbaijani text. Empty = not chosen yet. */
  az: string;
  /** Name in English text. Empty = same as `az`. */
  en: string;
  /** Write suffixes with a hyphen (foreign names: BirFox-un) or attach them (Leylanın). */
  hyphen: boolean;
  /** Temporary name (25 Nov 2026, user) — shown only by `{N:X}` where a task must give a name, until `az` is chosen. */
  temp?: string;
  /** How English speech recognition may write the name; all count as the name in spoken and typed answers. */
  heard?: string[];
  /** Neutral Azerbaijani words used while the name is empty. */
  fallback: Record<AzCase, string>;
}

export const CHARACTERS: Record<CharacterRole, CharacterConfig> = {
  // Main mascot: orange hooded cloak, dark indigo face, white round eyes, purple star badge (2D, 7 Dec 2026: docs/2d/bili.jpg; the old 3D had a brown face and yellow eyes). Name “Bili” (4 Dec 2026, user); suffixes attach: Bilinin, Biliyə.
  mascot: { az: 'Bili', en: '', hyphen: false, fallback: { nom: 'dostun', gen: 'dostunun', dat: 'dostuna', acc: 'dostunu', abl: 'dostundan', loc: 'dostunda' } },
  // Names (4 Dec 2026, user): B-İ-L-T — Bili, İlora, Lamir, Tessa (BilTalk; the boy was Luka until 5 Dec 2026). None of them is used elsewhere in lessons.
  // Silver-haired girl in purple.
  girl: { az: 'İlora', en: 'Ilora', hyphen: false, temp: 'İlora', heard: ['elora', 'alora', 'illora'], fallback: { nom: 'qız', gen: 'qızın', dat: 'qıza', acc: 'qızı', abl: 'qızdan', loc: 'qızda' } },
  // Boy in orange.
  boy: { az: 'Lamir', en: '', hyphen: false, temp: 'Lamir', heard: ['lameer', 'lamear', 'lemir', 'la mir', 'lamia'], fallback: { nom: 'oğlan', gen: 'oğlanın', dat: 'oğlana', acc: 'oğlanı', abl: 'oğlandan', loc: 'oğlanda' } },
  // Third recurring human (18 Nov 2026, user): the foreign friend — a woman from the USA who speaks English.
  // Used from Bölmə 4 on, where the learner already knows her. One-time foreign speakers stay unnamed (“Yeni tanış”).
  friend: { az: 'Tessa', en: '', hyphen: false, temp: 'Tessa', heard: ['tesa', 'tessah'], fallback: { nom: 'dostun', gen: 'dostunun', dat: 'dostuna', acc: 'dostunu', abl: 'dostundan', loc: 'dostunda' } }, // no “xarici” (user, 25 Nov 2026)
};

const VOWELS = 'aıoueəiöü';

/** Azerbaijani case suffix for a proper name, following vowel harmony. */
export function azSuffix(name: string, kind: AzCase): string {
  if (kind === 'nom' || !name) return '';
  const lower = Array.from(name.toLocaleLowerCase('az'));
  const last = [...lower].reverse().find(c => VOWELS.includes(c)) || 'a';
  const vowelEnd = VOWELS.includes(lower[lower.length - 1] ?? '');
  const four = ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', ə: 'i', i: 'i', ö: 'ü', ü: 'ü' } as Record<string, string>)[last] ?? 'ı';
  const two = 'aıou'.includes(last) ? 'a' : 'ə';
  switch (kind) {
    case 'gen': return `${vowelEnd ? 'n' : ''}${four}n`;
    case 'acc': return `${vowelEnd ? 'n' : ''}${four}`;
    case 'dat': return `${vowelEnd ? 'y' : ''}${two}`;
    case 'abl': return `d${two}n`;
    case 'loc': return `d${two}`;
  }
}

const capitalize = (text: string) => text ? text.charAt(0).toLocaleUpperCase('az') + text.slice(1) : text;

export function characterAz(role: CharacterRole, kind: AzCase = 'nom', config = CHARACTERS): string {
  const c = config[role];
  if (!c.az.trim()) return c.fallback[kind];
  const suffix = azSuffix(c.az, kind);
  return suffix ? `${c.az}${c.hyphen ? '-' : ''}${suffix}` : c.az;
}

export function characterEn(role: CharacterRole, config = CHARACTERS): string {
  const c = config[role];
  return (c.en || c.az).trim();
}

export const hasCharacterName = (role: CharacterRole, config = CHARACTERS) => Boolean(config[role].az.trim());

/** Lower-case, Latin-only form of a name, for comparing answers (“İlora” → “ilora”, “Kənan” → “kenan”). */
export const plainName = (name: string) => name.toLocaleLowerCase('az').replace(/\u0307/g, '').replace(/ə/g, 'e').replace(/ı/g, 'i')
  .replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').trim();

/** Every spelling that counts as this name: if it is a recurring character's name, also its English form and `heard`. */
export function nameVariants(name: string, config = CHARACTERS): string[] {
  const plain = plainName(name);
  const role = (['girl', 'boy', 'friend'] as const).find(r => [config[r].az, config[r].en, config[r].temp ?? '']
    .some(n => n.trim() && plainName(n) === plain));
  if (!role) return [plain];
  const c = config[role];
  return [...new Set([c.az, c.en, c.temp ?? '', ...(c.heard ?? [])].map(plainName).filter(Boolean))];
}

// Older lessons (Bölmə 1 packets and exams) have the placeholder names Leyla (girl) and Əli / Ali (boy) written into
// their data. Once a name is chosen it replaces them, and suffixes follow the new name's vowels and ending (Əlinin → Lamirin, Əliyəm → Lamirəm).
const LETTERS = '[a-zəıöüğçş]';
function harmonize(suffix: string, name: string): string {
  const lastAz = [...name.toLocaleLowerCase('az')].reverse().find(ch => VOWELS.includes(ch)) ?? 'a';
  const four = ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', ə: 'i', i: 'i', ö: 'ü', ü: 'ü' } as Record<string, string>)[lastAz] ?? 'ı';
  const two = 'aıou'.includes(lastAz) ? 'a' : 'ə';
  // “-gil” never changes, and what follows it agrees with “gil” itself (İloragildən).
  const at = suffix.indexOf('gil');
  const head = at < 0 ? suffix : suffix.slice(0, at);
  return head.replace(/[ıiuü]/g, four).replace(/[aə]/g, two) + (at < 0 ? '' : suffix.slice(at));
}
// English or Azerbaijani spelling (Ilora / İlora): a name with a suffix is Azerbaijani; otherwise the part of the
// sentence just before it decides — Latin words with no Azerbaijani letters (“My name is ”, “Hello. I’m ”) mean English.
const AZ_LETTERS = /[əğışçöüƏĞİŞÇÖÜ]/; // not “I”: English uses it too
const AZ_WORDS = /(?:^|[^\p{L}])(?:salam|adın|ad|rol|bu|amma|indi|sonra|onun|deyir|nümunə)(?:[^\p{L}]|$)/iu;
function englishAt(text: string, offset: number): boolean {
  const before = (text.slice(0, offset).split(/[\n:“”"—]|\.\s/).pop() ?? '').slice(-12);
  if (!AZ_LETTERS.test(text) && !AZ_WORDS.test(text)) return true;
  return /[A-Za-z]/.test(before) && !AZ_LETTERS.test(before) && !AZ_WORDS.test(before);
}
function swapName(text: string, pattern: RegExp, role: CharacterRole, config: typeof CHARACTERS): string {
  if (!hasCharacterName(role, config)) return text;
  const c = config[role];
  return text.replace(pattern, (_all, dash: string | undefined, suffix: string | undefined, offset: number) => {
    const name = !suffix && englishAt(text, offset) ? characterEn(role, config) : c.az;
    // The old names end in a vowel (Leyla, Əli): after a consonant the buffer n / y goes (Əlinin → Lamirin, Əliyə → Lamirə).
    const consonantEnd = !VOWELS.includes((name.toLocaleLowerCase('az').slice(-1)));
    const tail = suffix && consonantEnd ? suffix.replace(/^[ny](?=[aıoueəiöü])/, '') : suffix;
    return `${name}${tail && c.hyphen ? '-' : ''}${tail ? harmonize(tail, name) : ''}`;
  });
}
export function legacyNames<T>(value: T, config = CHARACTERS): T {
  const swap = (text: string) => {
    let out = swapName(text, new RegExp(`(?<!\\p{L})Leyla(-?)(${LETTERS}*)`, 'gu'), 'girl', config);
    out = swapName(out, new RegExp(`(?<!\\p{L})Əli(-?)(${LETTERS}*)`, 'gu'), 'boy', config);
    out = swapName(out, new RegExp(`(?<!\\p{L})Ali(?:(-)(${LETTERS}+))?(?!\\p{L})`, 'gu'), 'boy', config);
    return out;
  };
  if (typeof value === 'string') return swap(value) as T;
  if (Array.isArray(value)) return value.map(item => legacyNames(item, config)) as T;
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [swap(key), legacyNames(item, config)]),
  ) as T;
  return value;
}

const roles: Record<string, CharacterRole> = { m: 'mascot', g: 'girl', b: 'boy', f: 'friend' };

/**
 * Replaces name tokens in lesson text:
 * - `{M}` / `{m}` (mascot), `{G}` / `{g}` (girl), `{B}` / `{b}` (boy), `{F}` / `{f}` (foreign friend): Azerbaijani,
 *   upper-case letter = capitalised. Optional case: `{M:gen}`, `{m:dat}`, `{m:acc}`, `{m:abl}`, `{m:loc}`.
 * - `{,G}`: Azerbaijani name with a leading comma (", Leyla"), or nothing while empty.
 * - `{en:M}`: English name, `{en,G}`: English name with a leading comma, or nothing while empty.
 * - `{N:G}` / `{N:B}` / `{N:F}`: the character's real name, or its temporary name (`temp`) while none is chosen —
 *   for tasks that must tell the learner a name (“Dostunun adı: {N:B}.”).
 * - `{NE:G}` / `{NE:B}` / `{NE:F}`: the same in English text (English name, else Azerbaijani, else temporary) —
 *   model answers and corrections then use the name the task gave (user, 25 Nov 2026).
 */
export function withNames(text: string, config = CHARACTERS): string {
  return text
    .replace(/\{NE:([MGBF])\}/g, (_all, letter: string) => { const c = config[roles[letter.toLowerCase()]]; return (c.en || c.az || c.temp || '').trim(); })
    .replace(/\{N:([MGBF])\}/g, (_all, letter: string) => { const c = config[roles[letter.toLowerCase()]]; return (c.az || c.temp || '').trim(); })
    .replace(/\{en(,)?:?([MGBF])\}/g, (_all, comma: string, letter: string) => {
      const name = characterEn(roles[letter.toLowerCase()], config);
      return name ? `${comma ? ', ' : ''}${name}` : '';
    })
    .replace(/\{,([MGBFmgbf])\}/g, (_all, letter: string) => {
      const role = roles[letter.toLowerCase()];
      return hasCharacterName(role, config) ? `, ${characterAz(role, 'nom', config)}` : '';
    })
    .replace(/\{([MGBFmgbf])(?::(gen|dat|acc|abl|loc))?\}/g, (_all, letter: string, kind?: AzCase) => {
      const value = characterAz(roles[letter.toLowerCase()], kind ?? 'nom', config);
      return letter === letter.toUpperCase() ? capitalize(value) : value;
    });
}

/** Applies `withNames` to every string (and object key) of a data structure. */
export function resolveNames<T>(value: T, config = CHARACTERS): T {
  if (typeof value === 'string') return withNames(value, config) as T;
  if (Array.isArray(value)) return value.map(item => resolveNames(item, config)) as T;
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [withNames(key, config), resolveNames(item, config)]),
  ) as T;
  return value;
}
