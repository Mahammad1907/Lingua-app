# Round 4: verify and fix the logic findings of Bölmə {U}

Repo `/home/user/Lingua-app` (Expo app teaching English to Azerbaijani speakers). The owner approved fixing all CONFIRMED logic findings. Other agents fix the other units AT THE SAME TIME — edit ONLY your files: {FILES}. You may also edit `scripts/unit{U}-mistakes/*` (or `scripts/check-unit2-mistakes.cjs` for Bölmə 2) ONLY to update a test that pinned an old text/answer you changed (never weaken: keep the same number of rejects/accepts, a rejected wrong answer stays rejected), and in the shared `src/data/errorKindTags.ts` ONLY the keys of your own unit's card ids (rename a key whose text you changed; use exact Edit replacements). Never touch package.json, src/components, src/utils, designLessonTypes.ts, voice-identity-known.json, fit-known.json, audio files, other units' files. Do not commit, do not run git stash/checkout/reset.

## Step 1 — verify (be skeptical)
Findings: `/tmp/claude-0/s/316845319468/scratchpad/audit4/find{U}.md`. For EACH finding open the cited file:line and decide: CONFIRMED (the quoted text is in the data and a learner going through the lessons in order would really be confused) or REFUTED (the quote is not there, the agent misread, it is a deliberate role play/separate scene clearly marked, or it contradicts nothing in the canon below). Small stylistic doubts are REFUTED. Write the verdict + one-line reason for each.
Known: 5-1 (İlora HAS a son — Bölmə 4 says so; check src/data/unit4 and refute if so). Structural items that need re-ordering lessons or rewriting many old tasks (e.g. Bölmə 2 "Kursa yazılırsan" after already attending, rule-21 prompts that state the answer content across old Bölmə 2 tasks) are NOT fixed by you: mark them "OWNER DECISION" with a 2-line description of the smallest option; fix only single-card text where it is safe.

## Step 2 — fix every CONFIRMED finding
Pick the smallest change that makes the story true. Prefer changing the later / REVIEW / POOL card over the main card. Prompts/hints/why/explanations are not voiced — text change only. A changed English line that is played (chat/dialog/row/heard/gap/reply lines, voice-task replies) needs a new recording: you do NOT record; list it.

## Canon
- İlora ({G}) and Lamir ({B}): the learner's course friends from Bölmə 1, from Baku. In Bölmə 1–3 they never introduce themselves, ask the learner's name, or say "Nice to meet you"; they never voice a stranger. İlora: likes tea, coffee, bananas; not sugar; has a sister and a son; works in an office. Lamir: likes juice; has a brother and a daughter; 25.
- Tessa ({F}), only from Bölmə 4: American friend; parents in London (mother 50 teacher, father 55); brother 34, a doctor; a sister who has a husband; son Leo (10) and a daughter. Likes coffee, apples, oranges, pizza; not milk or bananas.
- The learner: from Baku, lives in Baku; course + office; sister Nigar (30, doctor), brother Elvin (20), father Anar (doctor, 50 — make other ages agree with the first mention), mother Leyla. A card where the learner is someone else says "Rol oyunu: …".
- The learner's own lines are NEVER played in a stranger's or friend's voice (use the narrator: no `voice`, `from: 'me'` where the type allows).
- Possessions keep one colour everywhere (use the colour of the FIRST/main mention; change pools/reviews/exam to match).
- One name = one person. A new one-time person gets a name that has 0 hits in `grep -rnw <Name> src/data` — log it.
- Strangers: `from: 'other'` with explicit `voice: 'strangerF'|'strangerM'` (chat line / row / dialog line / gap.voice / heard.voice / chat.voice / thread.voice).
Accepted by the owner, do not change: Bölmə 2 sample persona "Nadia Mammadova"; the waiter in u6d4_c08.

## Hard rules (AGENTS.md)
No untaught English word (check-taught). No Azerbaijani city except Baku. Hints never give the answer; the situation never hands the answer's content. Face to face → speak, message → write. Natural Azerbaijani. Never weaken a check; grading/XP/pass rules unchanged.
Tools (need `NODE_PATH=/tmp/claude-0/s/316845319468/scratchpad/tsdeps/node_modules`): `node scripts/dump-cards.cjs _b{U}_`; `node /tmp/claude-0/s/316845319468/scratchpad/voices-of.cjs <lesson-or-card id>` (every voiced line + voice). After editing run `node scripts/check-all.cjs` (same NODE_PATH) and fix every error caused by your files; ignore only "recording/lip-sync missing" for lines you changed and errors from other units (list them).

## Report — write to `/tmp/claude-0/s/316845319468/scratchpad/audit4/fixed{U}.md` and reply with its short summary
1. Table: finding → CONFIRMED/REFUTED (reason) → change (file:line) 2. Spoken lines to record: `text | voice role | card id` 3. New names 4. check-all first line + errors left.
