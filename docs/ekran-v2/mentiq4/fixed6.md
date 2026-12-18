# Bölmə 6 - fixed6
| Finding | Verdict | Change |
|---|---|---|
| 6-1 Tessa orders salad (p4 REVIEW) vs "I don't like salad" (p5) | CONFIRMED | pools.ts: ORDER_B / SHEET_B / why / options / answer / variants of b6_d5_p4 review changed salad -> sandwich ("Can I have a sandwich, please? Tea, please. That's all, thanks.", answer çay, sendviç). p5 untouched. |
| 6-2 "Acam — I'm thirsty" / "hungry = ac/susuz" | CONFIRMED | lesson4.ts:25-26 amMistakes made word-aware (Acam/Susamışam; ac/susuz). Text only. |
| 6-3 u6d5_c12 offers sandwich again | CONFIRMED | lesson5.ts: c12 main choices [salad, coffee], rule/variants/ex use coffee; askMistakes type widened to include 'coffee'. REVIEW unchanged. Text only, spoken answers are the learner's own. |
| 6-4 u6d7_c10 "Me too!" after own pizza | CONFIRMED | lesson7.ts c10 main: row 4 "Me too!" -> "Oh, nice!" (learner line, narrator; already taught/used in review), why/hint/ex texts updated. F row unchanged. |
| 6-5 u6d2_c07 coffee already made | CONFIRMED | screens/unit6.ts:37 prompt "ikinci fincan qəhvə hazırlayırsan". |
(6-5 prior: none REFUTED; 5-1 not in this list.)

## Spoken lines to record
- Can I have a sandwich, please? Tea, please. That's all, thanks. | friend/F (Tessa) | b6_d5_p4@review (heard, replaces the salad version)
- Oh, nice! | narrator (learner 'me' row) | u6d7_c10 main (likely already recorded from review)
- Learner coffee answers in u6d5_c12 are learner lines (not played by others); no other new audio.

## New names: none

## check-all
"61 keçdi, 3 səhv, 0 paket yoxdur". Errors left, all from the pending recording / generated files, none logic:
- check-voice-identity: own|b6_d5_p4@review|friend: new sandwich line has no recording yet.
- check-remote-audio (build-audio-manifest --check): manifest stale (same reason; other units too).
- check-word-memory: src/data/taskWords.ts stale; run `node scripts/build-task-words.cjs` once after all units finish (shared generated file, I did not regenerate it to avoid clashing with other agents; b6_d5_p4@review words salad->sandwich, plus u6d5_c12).
