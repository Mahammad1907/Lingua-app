export const meta = {
  name: 'screens-v2-unit-verify',
  description: 'Stage 3b: one Opus verifier per unit checks the mapped rows, fixes defects and rebalances skills toward the catalog §8 target',
  phases: [{ title: 'Verify', detail: 'one verifier per unit, edits map/out/<chunk>.json in place' }],
}
const S = '/tmp/claude-0/s/003599019786/scratchpad/v2'
const M = `${S}/map`
const TARGET = { 1: '27/21/20/21', 2: '32/30/38/27', 3: '37/30/29/31', 4: '32/27/26/25', 5: '32/25/26/25', 6: '25/17/18/19' }
const NOW = {
  1: '35/24/16/14', 2: '39/29/38/21', 3: '41/31/31/24', 4: '38/27/26/19', 5: '35/28/25/20', 6: '30/21/16/12' }
const units = (args && args.units) || [1, 2, 3, 4, 5, 6]
const SCHEMA = { type: 'object', properties: {
  unit: { type: 'number' }, errors_left: { type: 'number' },
  skills_after: { type: 'string' }, rows_changed: { type: 'number' },
  new_audio_total: { type: 'number' }, summary_az: { type: 'string' },
  open_questions: { type: 'array', items: { type: 'string' } } },
  required: ['unit', 'errors_left', 'skills_after', 'rows_changed', 'summary_az', 'open_questions'] }
const prompt = u => `You are the UNIT VERIFIER for Unit ${u} of the BilTalk catalog-V2 mapping (Lingua-app, an English app for Azerbaijani A1 adults). Mappers already wrote one JSON file per chunk: ${M}/out/u${u}_*.json (lesson days, exam, pool). Each passes \`node ${M}/check.cjs u${u} --only <chunk>\` with 0 errors. Your job: find what the checker cannot see, fix it in place, and rebalance skills.

Read first (only what you need): ${S}/out/YENI_EKRANLAR_KATALOQU_V2.md (§3 modes, §4 old-type mapping, §6 audio, §7 variety rules, §8 balance, §9 exams/pools, §12 assumptions Q1–Q20) and ${S}/out/EKRAN_MEXANIKALARI_VE_REJIMLER.md as reference; the repo is /home/user/Lingua-app (AGENTS.md rules 5, 6, 16, 21 matter most; do NOT edit the repo). The FORMAT of a row is in ${M}/wf_map.js (const FORMAT).

1) DEFECT REVIEW of every row of Unit ${u}. Fix in the JSON directly:
 - AGENTS 21: a situation_az / Kömək step 1 that gives away the answer or translates it (e.g. "De: ..."). Kömək step 3 may show the model.
 - Untaught English anywhere the learner sees or hears it (the checker covers main fields; you also check review_variant and written_twin of pool rows).
 - Voice = identity: a named character (Tessa=friend, İlora=girl, Lamir=boy) only speaks in their own recorded voice; strangerF/strangerM = unnamed people. Every partner line with existing:true must be in the manifest under that role (the checker does this for main fields).
 - Rule 6: face to face → speak, message → write. Channel must match screen.
 - Canon: don't invent new facts for named characters; if a row does, move it to an unnamed person or mark "kanon gözləyir (Q5)" in risk.
 - Variety per part (§7): ≤ cap per screen, no same screen+mode adjacent, ≤2 mic or ≤2 keyboard in a row, ≤1 Mini dialoq (S3) per part, ≥1 production and ≥1 comprehension. Lesson day: ≥2 independent speaking tasks where the old lesson had speaking goals.
 - Cross-chunk duplicates: the same situation reused in neighbouring days.
2) REBALANCE. Current Unit ${u} lesson skills (speaking/writing/listening/reading) = ${NOW[u]}; catalog §8 target = ${TARGET[u]}. Speaking is over target and reading under in the whole course. Move tasks so each skill ends within ±3 of target WHERE THE TEACHING GOAL ALLOWS: prefer turning speaking rows whose old type was comprehension/reading (a choice, match, ordering, gap) back to R1 (or L1), and keep every speaking row whose goal is producing speech. Never break the part variety rules; never add a new recording to rebalance (0 new audio for your changes). If the target cannot be met honestly, stop short and explain why.
3) Run \`node ${M}/check.cjs u${u}\` until 0 errors (warnings "komek steps missing" on exam rows are expected). Keep row order and IDs.
4) Write a short change log ${M}/verify/u${u}.md (Azerbaijani, plain words): each changed ID, old → new, why; and the remaining risks.

Return: errors_left, skills_after (sp/wr/li/re for lesson rows), rows_changed, new_audio_total (whole unit, lesson+pool), summary_az (short Azerbaijani, plain words, no claims of phone testing), open_questions (Azerbaijani, only real decisions for the owner).`
phase('Verify')
const res = await parallel(units.map(u => () => agent(prompt(u), { label: `verify:u${u}`, phase: 'Verify', schema: SCHEMA })))
return res