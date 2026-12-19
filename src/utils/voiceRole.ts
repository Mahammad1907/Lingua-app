// Who says a line of a lesson task (5 Dec 2026, docs/SESLENDIRME.md). One rule for both sides:
// scripts/build-audio-manifest.cjs uses it to decide which voice records a line, and the lesson screen uses it to pick
// that recording again — so a line is never played in another character's voice.
// No React here, so the Node scripts can load it.
import type { VoiceRole } from '../config/voices';

type Who = 'M' | 'G' | 'B' | 'F' | 'other';
type SV = 'strangerF' | 'strangerM' | 'strangerM2';
interface Line { from: Who | 'me'; text: string; voice?: SV }
/** The fields of a task that carry speech (any task type; missing fields are simply absent). */
export interface VoicedTask {
  type: string; prompt?: string; speaker?: 'mascot' | 'G' | 'B' | 'F'; audio?: string; reply?: string; replyBy?: 'G' | 'B' | 'F';
  /** Voice only: the voice of a partner without a character (no `speaker` / `replyBy`) — a pictured stranger speaks in
   *  their picture's voice (screens/speakScene strangerVoice: SPEAK_STRANGER → GIVE_ART_VOICE), never the word guess. */
  voice?: SV;
  heard?: { who: Who; name?: string; sub?: string; voice?: SV };
  repeat?: unknown; answer?: string;
  situation?: { who?: string; replies?: { text: string }[] };
  /** V2 S3: the partner's lines (and branch lines) and each turn's repair line. */
  dialogue?: { steps: ({ kind: 'partner'; text: string; branches?: Record<string, string> } | { kind: 'learner'; repair?: string })[] };
  /** V2 S2: the partner's answer, thanks and repair. */
  act?: { answer: string; thanks: string; repair: string; /** Faza 2: the partner's first line, before the question. */ opener?: string };
  gap?: { speaker?: Who; before: string; after: string; voice?: SV };
  dialog?: Line[];
  chat?: { partner?: string; from: Who; lines: Line[]; reply?: string; voice?: SV };
  thread?: { partner?: string; from: Who; lines: Line[]; replies?: string[]; voice?: SV };
  mode?: string; callReact?: { who: Who; text: string };
  /** L1 “Kimə?”: each person's line in the voice the data names (designLessonTypes GivePerson). */
  give?: { people: { label: string; voice: VoiceRole; line: string }[]; thanks: string };
  /** L1 “Hazırla”: the dialog lines are in `dialog`; the one who takes the tray thanks in their own voice. */
  prepare?: { thanks: { from: Who; text: string } };
  /** V2 S1.novbe: the two people at the table talk first, each in the voice the data names. */
  overheard?: { people: { label: string; voice: VoiceRole; line: string }[] };
  /** L1 “Tap” (Faza 2): each target's line in the voice the data names. */
  tap?: { targets: { voice: VoiceRole; line: string }[] };
  /** Match rows. “Söhbəti sırala / tamamla” (mode 'order'): en is only the turn number and az is the line; in the word
   *  version (utils/orderGaps) az is the missing word and `line` is the sentence with “___”. In other modes en is the line. */
  rows?: { en: string; az?: string; line?: string; from?: Who | 'me'; voice?: SV }[];
}

/** The key a recording is found by: the text as the screen shows it, without “…” and extra spaces. */
export const audioKey = (text: string) => (text || '').replace(/…/g, '').replace(/\s+/g, ' ').trim();

/** A speaker label at the start (“{F}: …”, “Dostun: …”) is never read aloud (same rule as the lesson screen). */
export const spokenAudio = (raw?: string) => raw?.replace(/^(?:\{[A-Za-z:]+\}|[^\s:]*[əğıöüşçƏĞİÖÜŞÇ][^\s:]*):\s+/, '');

/** Someone without a character: a man when the task says so, else a woman. */
// 15 Dec 2026 (docs/ekran-v2/SES_KIMLIYI_AUDIT_3.md §2): Azerbaijani letters are letters (JS \b saw only a–z, so “qələmi”
// matched “əmi” and “nömrə” “Mr”), and a man's word may carry its case / possessive ending (oğlanın, kişidir, sürücüsü,
// müdirin) — but “əmin” (sure), “ofisiantka”, “sürücülük”, “müdiriyyət” and “Mrs” are not a man.
const MALE = /(?<!\p{L})(?:(?:kişi|oğlan|ata|qardaş|baba|əmi(?!n(?:əm|sən|ik|siniz|dir)?(?!\p{L}))|dayı|müdir(?!iyy)|aşpaz|sürücü|polis|ofisiant|cənab)[ıiuüaəlrmnsdyz]*|mr\.?)(?!\p{L})/iu;
const ROLE_OF: Record<string, VoiceRole> = { G: 'girl', B: 'boy', F: 'friend' };

/** The partner of a task with a `speaker` (legacy 'mascot' = the friend, 28 Nov 2026). */
export const partnerOf = (task: { speaker?: 'mascot' | 'G' | 'B' | 'F' }): Who | undefined =>
  task.speaker === 'mascot' ? 'F' : task.speaker;

/** What the man/woman rule reads (one helper for voicedLines, liveReactLines and the lesson screen; any card: a field
 *  that is not there is simply absent): the speaker the task names (heard.name / heard.sub, situation.who, the chat /
 *  thread partner), else the task line. A task line often names other people (“Şəkildə qardaşın var”), so the named
 *  speaker wins (AGENTS 22). */
export const genderContext = (task: object): string => {
  const t = task as VoicedTask;
  return (t.heard?.who === 'other' && (t.heard.name || t.heard.sub) ? `${t.heard.name ?? ''} ${t.heard.sub ?? ''}` : undefined)
    ?? t.situation?.who
    ?? (t.chat?.from === 'other' ? t.chat.partner : undefined) ?? (t.thread?.from === 'other' ? t.thread.partner : undefined)
    ?? `${t.prompt || ''} ${t.heard?.sub || ''}`;
};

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
  const ctx = genderContext(task);
  const out: { role: VoiceRole; text: string }[] = [];
  const add = (role: VoiceRole, text?: string) => { if (text) out.push({ role, text }); };
  const quote = quoteOf(task);
  const named = partnerOf(task) ?? task.replyBy;
  const counterpart = named ? roleOfWho(named, ctx) : task.type === 'voice' && task.voice ? task.voice : roleOfWho('other', ctx);
  if (quote?.heard) add(roleOfWho(quote.who, ctx), quote.text);
  const audio = spokenAudio(task.audio);
  if (audio) {
    if (task.type === 'voice' && task.repeat) add('narrator', audio); // the model phrase to imitate
    else if (task.type === 'voice') add(counterpart, audio);
    else add(task.heard?.voice ?? roleOfWho(task.heard?.who ?? quote?.who ?? 'other', ctx), audio);
  }
  // V2 S1.novbe: the two people's lines before the learner's turn, each in its own voice (the data names it).
  if (task.type === 'voice') for (const p of task.overheard?.people || []) add(p.voice, p.line);
  if (task.type === 'voice') add(counterpart, task.reply);
  if (task.type === 'voice') for (const r of task.situation?.replies || []) add(counterpart, r.text);
  // V2 S3 “Mini dialoq”: the partner's lines, the branch lines and each turn's repair (“Sorry?”) — all in the partner's voice.
  if (task.type === 'voice') for (const st of task.dialogue?.steps || []) {
    if (st.kind === 'partner') { add(counterpart, st.text); for (const x of Object.values(st.branches || {})) add(counterpart, x); }
    else add(counterpart, st.repair);
  }
  // V2 S2 “Soruş və hazırla”: the partner's answer, thanks and repair (“Sorry?”) — the named partner's voice (replyBy).
  if (task.type === 'voice' && task.act) { add(counterpart, task.act.answer); add(counterpart, task.act.thanks); add(counterpart, task.act.repair); }
  if (task.type === 'voice' && task.act?.opener) add(counterpart, task.act.opener); // Faza 2 S2.sec / S2.qeyd
  if (task.gap) add(task.gap.voice ?? roleOfWho(task.gap.speaker, ctx), `${task.gap.before} ${task.answer ?? ''}${/^[.,!?]/.test(task.gap.after) ? '' : ' '}${task.gap.after}`);
  for (const l of task.dialog || []) add(l.voice ?? roleOfWho(l.from, ctx), l.text);
  for (const l of task.chat?.lines || []) add(l.voice ?? roleOfWho(l.from, ctx), l.text);
  if (task.chat?.reply) add(task.chat.voice ?? roleOfWho(task.chat.from, ctx), task.chat.reply);
  for (const l of task.thread?.lines || []) add(l.voice ?? roleOfWho(l.from, ctx), l.text);
  for (const r of task.thread?.replies || []) add(task.thread!.voice ?? roleOfWho(task.thread!.from, ctx), r);
  // Söhbəti sırala / tamamla (SES_KIMLIYI_AUDIT_3 §3): the sentence, not the turn number. The word version puts its
  // missing word back, so both versions give the same line and use the same recording.
  const order = task.type === 'match' && task.mode === 'order';
  for (const r of task.rows || []) if (r.from && r.from !== 'me') add(r.voice ?? roleOfWho(r.from, ctx), order ? (r.line ? r.line.replace('___', () => r.az ?? '') : r.az) : r.en);
  // L1 “Kimə?” (V2): each person's line in the voice the data names, and the target's “Thanks!” in theirs.
  if (task.type === 'choice' && task.give) {
    for (const p of task.give.people) add(p.voice, p.line);
    const target = task.give.people.find(p => p.label === task.answer);
    if (target) add(target.voice, task.give.thanks);
  }
  if (task.type === 'choice' && task.prepare) add(roleOfWho(task.prepare.thanks.from, ctx), task.prepare.thanks.text);
  // L1 “Tap” (Faza 2): each target's line in the voice the data names.
  if (task.type === 'choice' && task.tap) for (const m of task.tap.targets) add(m.voice, m.line);
  // Zəng: the caller's reaction after a right answer (“Oh, OK!”, AUDIT_3 §7).
  if (task.type === 'choice' && task.callReact) add(roleOfWho(task.callReact.who, ctx), task.callReact.text);
  return out;
}

/** Canlı söhbət (match, mode 'reply'): the reaction to a wrong pick (`react` = liveChatWrongReact(…), “Sorry?”) is said
 *  by the speaker of that turn, so it is needed in every voice of the chat (AUDIT_3 §7). Not in voicedLines: one text
 *  said by several people would make roleForText pick the first; the screen passes the turn's voice (LiveChat onSayReact). */
export function liveReactLines(task: VoicedTask, react: string | undefined): { role: VoiceRole; text: string }[] {
  if (!react || task.type !== 'match' || task.mode !== 'reply') return [];
  const ctx = genderContext(task);
  const roles = new Set((task.rows || []).map(r => r.voice ?? roleOfWho(r.from && r.from !== 'me' ? r.from : 'other', ctx)));
  return [...roles].map(role => ({ role, text: react }));
}

/** The voice of a line the screen is about to play: its speaker in this task, else the narrator.
 *  Any card is accepted (a profile row has no `en`: voicedLines skips rows without `from`). */
export function roleForText(task: object | undefined, text: string): VoiceRole {
  if (!task) return 'narrator';
  const key = audioKey(text);
  return voicedLines(task as VoicedTask).find(l => audioKey(l.text) === key)?.role ?? 'narrator';
}
