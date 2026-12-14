export const meta = {
  name: 'screens-v2-map-640',
  description: 'Stage 3: map every old task ID of the given chunks to a catalog V2 screen/mode (23-column data), self-checked by check.cjs',
  phases: [{ title: 'Map', detail: 'one mapper per lesson day / exam / pool' }],
}
const S = '/tmp/claude-0/s/003599019786/scratchpad/v2'
const M = `${S}/map`
const chunks = args.chunks
const unit = args.unit

const FORMAT = `OUTPUT FILE ${M}/out/<chunk>.json — a JSON array, one object per task ID of your chunk, in the chunk's order:
{
 "id": "old task id (unchanged)",
 "goal": "Tədris məqsədi — Azərbaycanca, 1 sətir (from the old task's 'why' and what it teaches)",
 "screen": "S1|S2|S3|L1|R1|W1", "mode": "e.g. S1.cavab (one of the 33 mode ids below)", "skill": "speaking|writing|listening|reading (must match the screen)",
 "situation_az": "max 3 short Azerbaijani lines separated by \\n (≤60 chars each); never gives the answer or its translation",
 "learner_action": "Öyrənənin görəcəyi iş — 1-2 sentences",
 "accepted": ["accepted English answers for production screens (all natural correct variants you would accept)"],
 "partner_lines": [{"role": "girl|boy|friend|strangerF|strangerM|narrator|mascot", "text": "English line the learner hears", "existing": true}],
 "shown_english": ["English visible on screen before answering (message text, menu, card, notice)"],
 "action_result": "Hərəkət və nəticə — what happens on screen after a correct answer (partner reaction, object moves)",
 "new_audio": [{"role": "...", "text": "..."}],
 "visual": "mövcud: <existing scene/image/component> | yeni: <new art needed>",
 "komek": ["İpucu: ...", "İlk söz / Hədəfləri azalt: ...", "Nümunə və səs / Mətni göstər: ..."],
 "review_variant": {"situation_az": "...", "accepted": [], "partner_lines": [], "shown_english": [], "change": "what changed: adam / yer / fakt / polyarlıq"},
 "written_twin": {"mode": "W1.cavab", "situation_az": "message situation", "accepted": [], "shown_english": ["the incoming message"]},
 "reason": "Dəyişiklik səbəbi — why this screen/mode for this task",
 "risk": "Risk və istisna; name any assumption used (fərziyyə Q1 …)"
}
- exam tasks: NO review_variant, NO written_twin (exams have no review), no Kömək (komek: []).
- written_twin only for speaking screens (S1/S2/S3) outside exams; review_variant keeps the SAME screen and mode as the main version.
- partner_lines "existing": true ONLY if that exact role + text is in /home/user/Lingua-app/audio/audio_manifest.json (grep it; punctuation/emoji differences are ignored by the checker). Prefer the old task's own recorded lines and other existing lines; every line not recorded goes to new_audio too.
MODE IDS: S1.cavab S1.basla S1.ozun S1.sekil S1.otur S1.duzelt S1.novbe | S2.sec S2.qeyd S2.hazirla | S3.budaq S3.baslat S3.temir S3.duzelis | L1.tap L1.kime L1.qeyd L1.hazirla L1.qerar L1.ferq | R1.kime R1.hara R1.son R1.cavabsiz R1.detektiv | W1.cavab W1.ilk W1.sesli W1.iki W1.forma W1.sekil W1.xeber W1.qaralama`

const RULES = `RULES (all binding):
1. Same task ID, same teaching goal: the new screen must practise what the old task practised (read its prompt, audio, options/answer, variants, 'why', and the neighbouring cards prev/next). Use only English taught by that card (the checker computes this from the real lessons; review/written twin may use anything taught by the end of the lesson).
2. Not Duolingo: no meaning-option lists, no word tiles on screen (a word bank only as Kömək step 3 in Units 1–2), no match pairs, no isolated repeat-after-me, no "fill one gap from 3 options".
3. Situation max 3 short lines; it must not hand the learner the answer (AGENTS rule 21: do not translate the target sentence into Azerbaijani — give the need/goal, show facts visually). Face to face → speak (S1/S2/S3), message → write (W1). No "…" anywhere the learner sees. No Azerbaijani city except Baku.
4. Variety per part (part = the task's "lesson" field, order = "pos"), from catalog §7: no same screen+mode adjacent; same screen at most 2 in a row; at most 2 microphone (S1/S2/S3) and 2 keyboard tasks in a row; part size 4: ≥3 screens/≥3 screen+modes, max 2 per screen; 5–6: ≥3/≥4, max 2; 7–9: ≥4/≥5, max 3; 10–15: ≥5/≥6, max ceil(30%); every part ≥1 production (S*/W1) and ≥1 comprehension (L1/R1); Mini dialoq ≤1 per part; Son qərar ≤1 per part; Qaralamanı düzəlt ≤1 and Düzəlt ≤1 per lesson day; Detektiv ≤2 per unit. Exams: no W1.qaralama, no S1.duzelt.
5. Skill balance: aim for the unit's V2 target in catalog §8 (the old skill is in the input's "skill" field). Do not move a task to a skill that loses its teaching goal.
6. Keep recordings low: reuse existing lines; count every new line.
7. Points/XP/bonus/skill ring/review intervals are frozen — never propose changes in a row.`

const res = await pipeline(chunks, c => agent(
  `You map old BilTalk tasks to the new screen catalog V2. Unit ${unit}, chunk "${c}".\n` +
  `READ FIRST: ${S}/context.md; the final catalog ${S}/out/YENI_EKRANLAR_KATALOQU_V2.md (all of it: screens §4–§5, rules §7, balance §8, pools/reviews/exams §9); the mechanics ${S}/out/EKRAN_MEXANIKALARI_VE_REJIMLER.md §3 for the modes you use; the working assumptions ${M}/assumptions.md; /home/user/Lingua-app/docs/BOLME_${unit}_XERITESI.md (what the unit teaches).\n` +
  `INPUT: ${M}/in/${c}.json — every old task of the chunk with full content (task = the card, review = its current review version, audio = recorded lines, prev/next = neighbour cards, newWords).${c.endsWith('_pool') ? ' These are POOL tasks (extra practice, skill check, weak-error practice). Pools are mapped one by one (no part variety rules) but the unit pool as a whole must move away from reading (catalog §9: reading ≤ ~25% of the pool). Pools need review_variant; speaking pools need written_twin. Use the taught words at the end of the pool\'s lesson.' : ''}\n` +
  `The repo /home/user/Lingua-app is READ-ONLY (no edits, no git). You may only write ${M}/out/${c}.json.\n\n${FORMAT}\n\n${RULES}\n\n` +
  `THEN run: node ${M}/check.cjs u${unit} --only ${c}\nFix every ERROR in your file and re-run until 0 errors (MISSING rows of other chunks cannot appear with --only). Fix warnings that are real. The checker's untaught-English and recording checks come from the real lesson data — trust them over your memory.\n` +
  `Return a short summary.`,
  { label: `map:${c}`, phase: 'Map', schema: { type: 'object', properties: {
    chunk: { type: 'string' }, rows: { type: 'number' }, errors_left: { type: 'number' }, new_audio_lines: { type: 'number' },
    screens: { type: 'string', description: 'count per screen' }, skills: { type: 'string', description: 'old → new skill counts' }, notes: { type: 'string' },
  }, required: ['chunk', 'rows', 'errors_left', 'new_audio_lines', 'screens', 'skills', 'notes'] } }))
return res
