# Bölmə 4 — round 3 fixes
| # | Verdict | Change |
|---|---|---|
| 4-1 | CONFIRMED (brother Elvin 20 elsewhere) | lesson8.ts u4d8_c08 REVIEW: qırx->iyirmi, He's forty->He's twenty, fourteen->twelve variant; errorKindTags key renamed |
| 4-2 | CONFIRMED (teacher vs engineer) | pools.ts b4_d7_p1 2nd task: brother = engineer (matches u4d8_c14); options/hints a/an; errorKindTags keys renamed |
| 4-3 | REFUTED | the learner shows his own picture; the gap line is just the voiced sentence in a stranger-voice role play (clearly the new acquaintance side; round 2 already fixed gap.voice). Not changed. |
| 4-4 | CONFIRMED | lesson2a.ts u4d2a_c11 REVIEW: prompt now "Video zəngdə {B} qardaşının şəklini göstərir." (Lamir has a brother; his voice stays, no new audio) + hint |
| 4-5 | REFUTED (known) | none |
| 4-6 | CONFIRMED | lesson4.ts u4d4_c07: prompt "şəkildəki adamlar"; "about you" question moved to F (Tessa: "Are you from Baku?"), G now "Is this your brother?"; REVIEW: "Do you speak English?" -> new stranger (from other, strangerM), G "Is this your father?", B "Is he from Baku?" |
| 4-7 | CONFIRMED | lesson7.ts u4d7_c05 and lesson2a.ts u4d2a_c09 REVIEW: prompt "…altındakı yazıları üç nəfər oxuyur" (no Tessa as author) |
| 4-8 | CONFIRMED | lesson3.ts u4d3_c09 reply "Hi, Nigar!" -> "Nice!" |
| 4-9 | CONFIRMED | lesson3.ts u4d3_c05 REVIEW prompt "Şəkildəki {B:gen} dostunun adı Turaldır." |
| 4-10 | CONFIRMED | lesson5.ts u4d5_c10: asker is now a new course-mate (speaker undefined, heard other/strangerF; same line text, strangerF voice already recorded); u4d5_c13: new course-mate (other, strangerF) instead of Tessa, prompt changed |
| 4-11 | CONFIRMED | lesson1.ts u4d1_c16 "Parkda" -> "Qapıda" |
| 4-12 | CONFIRMED (ambiguous) | lesson6.ts u4d6_c12 (main): prompt/placeholders/labels now say these are Tessa's mother and father ({F:gen} anasının və atasının; 50 / 55 = Tessa canon). Learner's father stays 50 in u4d8_c12. Review (grandparents) unchanged. |
| 4-13 | CONFIRMED | lesson1.ts u4d1_c07 "Qrupa" -> "Söhbətə" |
| 4-14 | CONFIRMED | exam.ts u4x_c08 prompt adds referent: "Masada kiçik oğlan da var." (no audio change) |

## 2. Spoken lines to record
- Are you from Baku? | F (Tessa) | u4d4_c07 main  (check-voice-identity "friend")
- Is this your brother? | G (İlora) | u4d4_c07 main (check did not flag — recording may exist)
- Is this your father? | G (İlora) | u4d4_c07 REVIEW
- Is he from Baku? | B (Lamir) | u4d4_c07 REVIEW
- Do you speak English? | strangerM | u4d4_c07 REVIEW (may exist)
- I have a brother and a sister. And you? | strangerF | u4d5_c13 main
- Nice! | default reply voice | u4d3_c09 (not flagged)

## 3. New names
None.

## 4. check-all
"check-all: 59 keçdi, 5 səhv, 0 paket yoxdur". Left: check-compile (unit1/exam.ts:95 syntax, other agent), check-remote-audio (manifest), check-word-memory (taskWords.ts stale: run build-task-words.cjs once all units finish), check-voice-identity (my recordings missing: u4d4_c07 x3, u4d5_c13 x1; plus b5_d5_p3, u6d3_c08, b6_d4_p3, u6x_c02 from other units), check-error-kinds (fixed after run; now ok).
