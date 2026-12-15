// Who says a line of a lesson task (5 Dec 2026, docs/SESLENDIRME.md). One rule for both sides:
// scripts/build-audio-manifest.cjs uses it to decide which voice records a line, and the lesson screen uses it to pick
// that recording again — so a line is never played in another character's voice.
// No React here, so the Node scripts can load it.
import type { VoiceRole } from '../config/voices';

type Who = 'M' | 'G' | 'B' | 'F' | 'other';
interface Line { from: Who | 'me'; text: string }
/** The fields of a task that carry speech (any task type; missing fields are simply absent). */
export interface VoicedTask {
  type: string; prompt?: string; speaker?: 'mascot' | 'G' | 'B' | 'F'; audio?: string; reply?: string; replyBy?: 'G' | 'B' | 'F';
  heard?: { who: Who; name?: string; sub?: string };
  repeat?: unknown; answer?: string;
  situation?: { replies?: { text: string }[] };
  gap?: { speaker?: Who; before: string; after: string };
  dialog?: Line[];
  chat?: { from: Who; lines: Line[]; reply?: string };
  thread?: { from: Who; lines: Line[]; replies?: string[] };
  rows?: { en: string; from?: Who | 'me' }[];
}

/** The key a recording is found by: the text as the screen shows it, without “…” and extra spaces. */
export const audioKey = (text: string) => (text || '').replace(/…/g, '').replace(/\s+/g, ' ').trim();

/** A speaker label at the start (“{F}: …”, “Dostun: …”) is never read aloud (same rule as the lesson screen). */
export const spokenAudio = (raw?: string) => raw?.replace(/^(?:\{[A-Za-z:]+\}|[^\s:]*[əğıöüşçƏĞİÖÜŞÇ][^\s:]*):\s+/, '');

/** Someone without a character: a man when the task says so, else a woman. */
// Kept exactly as the recordings were made with (4 Dec 2026): changing it moves lines to another voice.
const MALE = /\b(kişi|oğlan|ata|atası|qardaş|baba|əmi|dayı|müdir|aşpaz|sürücü|polis|ofisiant|satıcı oğlan|cənab|Mr\.?)\b/i;
const ROLE_OF: Record<string, VoiceRole> = { G: 'girl', B: 'boy', F: 'friend' };

/** The partner of a task with a `speaker` (legacy 'mascot' = the friend, 28 Nov 2026). */
export const partnerOf = (task: { speaker?: 'mascot' | 'G' | 'B' | 'F' }): Who | undefined =>
  task.speaker === 'mascot' ? 'F' : task.speaker;

/** M is the friend inside a task: the mascot is the teacher and never a speaker there (28 Nov 2026). */
export function roleOfWho(who: Who | 'me' | undefined, context: string): VoiceRole {
  if (!who || who === 'other') return MALE.test(context) ? 'strangerM' : 'strangerF';
  if (who === 'M') return 'friend';
  return ROLE_OF[who] ?? 'narrator';
}

/** “Qız deyir: “…”” in the task line, and who says it. A written quote (mesaj, yazır) is a message: shown, not heard
 *  (`heard: false`), but its sender still names the speaker of the task's audio. */
export function quoteOf(task: VoicedTask): { who: Who; text: string; heard: boolean } | undefined {
  const line = (task.prompt || '').split('\n').find(l => /“[^”]+”/.test(l) && /(deyir|yazır|soruşur|edir)\s*:/.test(l));
  if (!line) return undefined;
  const who: Who = /^Qız/.test(line) ? 'G' : /^Oğlan/.test(line) ? 'B' : partnerOf(task) ?? 'other';
  return { who, text: line.match(/“([^”]+)”/)![1], heard: !/(mesaj|yazır|yazıb|yazdı)/i.test(line) };
}

/** Every line of the task that a character (not the narrator) says, with its voice. */
export function voicedLines(task: VoicedTask): { role: VoiceRole; text: string }[] {
  const ctx = `${task.prompt || ''} ${task.heard?.name || ''} ${task.heard?.sub || ''}`;
  const out: { role: VoiceRole; text: string }[] = [];
  const add = (role: VoiceRole, text?: string) => { if (text) out.push({ role, text }); };
  const quote = quoteOf(task);
  const counterpart = roleOfWho(partnerOf(task) ?? task.replyBy ?? 'other', ctx);
  if (quote?.heard) add(roleOfWho(quote.who, ctx), quote.text);
  const audio = spokenAudio(task.audio);
  if (audio) {
    if (task.type === 'voice' && task.repeat) add('narrator', audio); // the model phrase to imitate
    else if (task.type === 'voice') add(counterpart, audio);
    else add(roleOfWho(task.heard?.who ?? quote?.who ?? 'other', ctx), audio);
  }
  if (task.type === 'voice') add(counterpart, task.reply);
  if (task.type === 'voice') for (const r of task.situation?.replies || []) add(counterpart, r.text);
  if (task.gap) add(roleOfWho(task.gap.speaker, ctx), `${task.gap.before} ${task.answer ?? ''}${/^[.,!?]/.test(task.gap.after) ? '' : ' '}${task.gap.after}`);
  for (const l of task.dialog || []) add(roleOfWho(l.from, ctx), l.text);
  for (const l of task.chat?.lines || []) add(roleOfWho(l.from, ctx), l.text);
  if (task.chat?.reply) add(roleOfWho(task.chat.from, ctx), task.chat.reply);
  for (const l of task.thread?.lines || []) add(roleOfWho(l.from, ctx), l.text);
  for (const r of task.thread?.replies || []) add(roleOfWho(task.thread!.from, ctx), r);
  for (const r of task.rows || []) if (r.from && r.from !== 'me') add(roleOfWho(r.from, ctx), r.en);
  return out;
}

/** The voice of a line the screen is about to play: its speaker in this task, else the narrator.
 *  Any card is accepted (a profile row has no `en`: voicedLines skips rows without `from`). */
export function roleForText(task: object | undefined, text: string): VoiceRole {
  if (!task) return 'narrator';
  const key = audioKey(text);
  return voicedLines(task as VoicedTask).find(l => audioKey(l.text) === key)?.role ?? 'narrator';
}
