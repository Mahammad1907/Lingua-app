// Pure logic for “Canlı söhbət” (match mode: 'reply') and “Zəng” (choice + audio + callKind) — no React imports,
// so Node checks (scripts/check-live-screens.cjs) test the exact runtime code.
import { characterAz, resolveNames } from '../config/characters';
import type { ChoiceTask, DesignLesson, MatchTask, Who } from '../data/designLessonTypes';

/** Default partner reaction on a wrong turn of Canlı söhbət (taught in Bölmə 1, Dərs 7). */
export const DEFAULT_WRONG_REACT = 'Sorry?';
export const SORRY_TAUGHT_ORDER = 7;

export const CALL_KIND_LABEL: Record<NonNullable<ChoiceTask['callKind']>, string> = {
  video: 'Video zəng',
  phone: 'Telefon',
  voice: 'Səsli mesaj',
};

/** The channel line under the speaker's name in a listening card (AudioPanel), from the task text (15 Dec 2026):
 *  “səs mesajı” → Səsli mesaj, “video zəng” → Video zəng, a phone call → Telefon, an announcement → Elan, anything
 *  else is said face to face.
 *  Before, every card said “Səsli mesaj”, also when the speaker stood next to the learner. */
export function listenChannel(prompt: string): string {
  if (/səs(li)? mesaj|mesajla cavab/i.test(prompt)) return CALL_KIND_LABEL.voice; // “Dinlə, mesajla cavab ver”: a voice message
  if (/video ?zəng/i.test(prompt)) return CALL_KIND_LABEL.video;
  if (/telefonla|telefonda danış|zəng (edir|vurur|edib|eləyir)/i.test(prompt)) return CALL_KIND_LABEL.phone;
  if (/\belan/i.test(prompt)) return 'Elan'; // an airport or station loudspeaker
  return 'Üz-üzə';
}

function stableHash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Up to 3 reply options for turn `turnIndex` of a `mode: 'reply'` task: the right `az` answer plus up to 2 distractors
 *  drawn from unanswered `rows[*].az` and `extra`. Deterministic order (never changes on re-open), zero duplicates. */
export function liveChatOptions(task: Pick<MatchTask, 'id' | 'rows' | 'extra'>, turnIndex: number): string[] {
  const row = task.rows[turnIndex];
  if (!row) return [];
  const right = row.az.trim();
  const seen = new Set<string>([right]);
  const distractors: string[] = [];
  const push = (candidate: string) => {
    const clean = candidate?.trim();
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    distractors.push(clean);
  };
  for (const r of task.rows.slice(turnIndex + 1)) push(r.az);
  for (const x of task.extra ?? []) push(x);
  const picked = [right, ...distractors.slice(0, 2)];
  return picked.sort((a, b) => {
    const diff = stableHash(`${task.id}:${turnIndex}:${a}`) - stableHash(`${task.id}:${turnIndex}:${b}`);
    return diff !== 0 ? diff : a.localeCompare(b, 'en');
  });
}

/** Finds the course lesson order where a task belongs (so Daily Review / Skill Check / Extra Practice respect when
 *  “Sorry?” was taught). */
export function taskOriginOrder(
  taskId: string,
  lessons: Pick<DesignLesson, 'order' | 'cards' | 'pool'>[],
  fallbackOrder: number,
): number {
  const found = lessons.find(
    l => l.cards.some(c => c.id === taskId) || (l.pool ?? []).some(p => p.id === taskId),
  );
  return found ? found.order : fallbackOrder;
}

/** Partner's reaction on a wrong turn of Canlı söhbət: explicit `task.wrongReact` if set, otherwise “Sorry?” only
 *  from Bölmə 1 Dərs 7 onwards (where “Sorry?” is taught). Earlier lessons return undefined (no reaction bubble). */
export function liveChatWrongReact(
  task: Pick<MatchTask, 'wrongReact'>,
  originOrder: number,
): string | undefined {
  if (task.wrongReact !== undefined) {
    const custom = task.wrongReact.trim();
    return custom || undefined;
  }
  return originOrder >= SORRY_TAUGHT_ORDER ? DEFAULT_WRONG_REACT : undefined;
}

/** Human-readable speaker label shown above a bubble (empty for unnamed `other` so prompt roles are never contradicted). */
export function speakerLabel(who: Who | 'me' | undefined): string {
  if (who === 'G') return characterAz('girl');
  if (who === 'B') return characterAz('boy');
  if (who === 'F') return characterAz('friend');
  if (who === 'me') return 'Sən';
  return '';
}

/** Resolves caller avatar & display name for a Zəng card without altering audio voice mappings. */
export function callSpeaker(task: {
  heard?: { who: 'G' | 'B' | 'F' | 'other'; name?: string; sub?: string };
  speaker?: 'mascot' | 'G' | 'B' | 'F';
  prompt: string;
}): { who: 'G' | 'B' | 'F' | 'other'; name: string } {
  if (task.heard) {
    const name = task.heard.name ? resolveNames(task.heard.name) : task.heard.who === 'other' ? 'Dostun' : speakerLabel(task.heard.who);
    return { who: task.heard.who, name };
  }
  if (task.speaker) {
    const who: 'G' | 'B' | 'F' = task.speaker === 'mascot' ? 'F' : task.speaker;
    return { who, name: speakerLabel(who) };
  }
  const text = resolveNames(task.prompt || '');
  const girl = characterAz('girl');
  const boy = characterAz('boy');
  const friend = characterAz('friend');
  const hits: { at: number; who: 'G' | 'B' | 'F'; name: string }[] = [];
  const check = (pattern: RegExp, who: 'G' | 'B' | 'F', name: string) => {
    const m = pattern.exec(text);
    if (m) hits.push({ at: m.index, who, name });
  };
  if (girl) check(new RegExp(girl, 'i'), 'G', girl);
  if (boy) check(new RegExp(boy, 'i'), 'B', boy);
  if (friend) check(new RegExp(friend, 'i'), 'F', friend);
  check(/\bqız\b/i, 'G', girl || 'Qız');
  check(/\boğlan\b/i, 'B', boy || 'Oğlan');
  if (hits.length) {
    hits.sort((a, b) => a.at - b.at);
    return { who: hits[0].who, name: hits[0].name };
  }
  if (/iş yoldaşı/i.test(text)) return { who: 'other', name: 'İş yoldaşın' };
  return { who: 'other', name: 'Dostun' };
}
