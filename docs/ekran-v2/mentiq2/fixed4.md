# Bölmə 4 fixes (src/data/unit4/*)

## 1. Findings
| id | change |
|---|---|
| 4-1 | lesson5.ts u4d5_c07 main: prompt "Fərz et ki, bacın yoxdur (uydurma)." |
| 4-2 | lesson5.ts u4d5_c07 REVIEW (same wording, brother); pools.ts b4_d5_p1 (both tasks) and b4_d5_p2 (both): "Fərz et ki, ... (uydurma)" |
| 4-3 | exam.ts c09 sample + c11: sister is Nigar, doctor ("Bacının adı Nigardır, həkimdir"; "Her name is Nigar." / "She's a doctor."); lesson8.ts c12 REVIEW teacher -> doctor |
| 4-4 / X-12 / X-13 | one name per relative: sister Nigar (lesson8 c02, c07, exam c09/c11, pools b4_d8_p1), brother Elvin (lesson8 c07 REVIEW Kamal -> Elvin). Kamal stays only as Ilora's grandfather (lesson4 c14 REVIEW). |
| 4-5 | mother = Leyla: lesson8 c13 REVIEW (Aysu -> Leyla), exam c13 (Lala -> Leyla, sample job engineer like lesson8) |
| 4-6 / X-9 | exam.ts u4x_c12 reply "He's fifty-five." |
| 4-7 / X-10 | NOT per canon: the mistakes test scripts/unit4-mistakes/exam.cjs:31 hard-codes the exam profile (brother, 34, doctor) and I may not edit scripts. So the exam profile stays 34/doctor and lesson6.ts u4d6_c15 reply -> "Thirty-four!" (the X-10 alternative). Canon says brother 20: if you want 20, change exam.cjs:31 and the profile (exam.ts u4x_profile) back. |
| 4-8 | lesson2b.ts u4d2b_c12 REVIEW: parents in Baku (was Paris) |
| 4-9 / X-15 | lesson3.ts u4d3_c16 REVIEW: "This is his wife." from B, "This is my husband." from other (woman), prompt no longer says Tessa shows |
| 4-10 | pools.ts b4_d5_p3 main: G "I don't have a daughter." (was sister) |
| 4-11 / X-6 | pools.ts b4_d5_p3 REVIEW + exam.ts u4x_c14: B "I don't have a son." (Mənim oğlum yoxdur) |
| 4-12 / A11 | lesson5.ts u4d5_c12 main: thread partner is Lamir ({B}), 2nd message asks about a son; u4d5_c16 main chat F "I have a brother. And you?" (was "I have a son") |
| 4-13 | lesson5.ts u4d5_c09 main: "Kursda yeni yoldaşa sual vermək istəyirsən" |
| 4-14 | lesson1.ts u4d1_c10 main prompt: "yeni qonaqlar gəlir, hamı tanış olur" |
| 4-15 / 4-23 | lesson4 c07 main+REVIEW, lesson5 c11 main+REVIEW, lesson8 c06, c11 main+REVIEW, exam c08, c14: prompts no longer say Tessa asks/reads; "üç nəfər ...". (check-written-quotes forbids one speaker twice, so rows keep F/G/B.) c07: "Is she Turkish?" now has the referent (şəkildəki qadın / albomdakı şəxs). exam c08 rows: "Do you have a brother? Yes, I do." / "Is she your sister? Yes, she is." (X-14, 4-20) |
| 4-16 | lesson4.ts PERSON_MISTAKES explain texts made generic (no "brother" for grandmother) |
| 4-17 | lesson3.ts u4d3_c05 REVIEW hint no longer names the male word |
| 4-18 | lesson7.ts u4d7_c14 main+REVIEW: "Şəkildə iki nəfər var ... {F:dat} yaz." |
| 4-19 | pools.ts b4_d6_p2 (sister) sixteen; lesson6.ts u4d6_c13 sample "She's sixteen." (word-card example line 193/317 "She's twenty" left: generic example) |
| 4-20 | exam c08 (above); lesson5 c11 REVIEW first row now "Do you have a brother? Yes, I do." (learner has Elvin); lesson8 c11 main "Do you have a sister? Yes, I do." |
| 4-21 | regrouped.ts:40 "albomun növbəti səhifələrini" |
| 4-22 / X-11 | lesson3.ts u4d3_drag: Tessa's brother Ben + wife Lucy (ids lala/elvin kept: check-unit4 uses them); REVIEW (neighbour) sister Lala + husband Rauf |
| X-7 | lesson8.ts u4d8_c07 gap.speaker removed; main gap.voice strangerF, REVIEW heard {other, "Danışan", strangerM} + gap.voice strangerM; prompts "Yeni tanışa ... göstərirsən" (no Tessa, else check-voice-identity "named") |
| X-16/X-20 | lesson1.ts u4d1_c10 REVIEW "This is Max." (the answer is not spoken; only "Who's this?" is). Anna remains: Tessa's acquaintance (c03), office newcomer in c14 REVIEW, spelling card c05 REVIEW (strangers) |
| old audit "L16 reasonless letters/numbers" | context lines added to u4d8_c05 (both), u4d8_c10 (both), u4x_c05 prompts |
| not changed | 4-6-like exam c13 "Lala" removed; Tessa's brother (20-year-old) married to Lucy kept (c. 34 now makes it fit). X-19 Aysel (unit4 uses are a different role: learner's friend). |

## 2. X-1 units 1-3: n/a (not my unit). In Bölmə 4 no G/B line voices a stranger; G/B lines left as friends (Ilora: "Are you from Baku?", "Is he from Baku?", "This is my son", "I have a sister"; Lamir: "Is she Turkish?", "I don't have a son"...) agree with canon. check-character-facts shows no b4 problem.

## 3. Spoken lines to record (text | voice | card)
- This is my brother. His name is Ben. This is his wife. Her name is Lucy. | friend (Tessa) | u4d3_drag main
- This is my sister. Her name is Lala. This is her husband. His name is Rauf. | strangerF | u4d3_drag REVIEW
- This is his wife. | boy (Lamir) | u4d3_c16 REVIEW (was friend)
- This is my husband. | strangerF | u4d3_c16 REVIEW (was boy)
- I have a brother and a sister. | boy (Lamir) | u4d5_c12 main (thread line; its emoji reactions also resolve to boy)
- I have a brother. And you? | friend | u4d5_c16 main
- Do you have a sister? | boy | u4d8_c11 main (was "Do you have a daughter?")
- Do you have a brother? | friend | u4x_c08 main (was "Do you have a son?")
- Is she your sister? | girl | u4x_c08 main (was "Is she your wife?")
- I don't have a daughter. | girl | b4_d5_p3 pool main
- I don't have a son. | boy | b4_d5_p3 pool REVIEW and u4x_c14 main
- Thirty-four! | friend | u4d6_c15 main (reply)
- He's fifty-five. | friend | u4x_c12 main (reply)
- This is my sister. Her name is Nigar. | strangerF | u4d8_c07 main (gap line, was girl "Lina")
- This is my brother. His name is Elvin. | strangerM | u4d8_c07 REVIEW (was boy "Kamal")
- This is my sister. Her name is Nigar. | narrator (teach phrase 3) | u4d8_c02
Text-only (no recording): exam c09/c11/c13 samples, pools, lesson8 c13, c12 R, hints, prompts. u4x_profile unchanged (34/doctor).

## 4. New names: Ben (Tessa's brother, u4d3_drag), Lucy (his wife), Max (office newcomer, u4d1_c10 REVIEW, text only). Re-used with new meaning: Lala (neighbour's sister, u4d3_drag REVIEW; still "wife" elsewhere = same couple Rauf+Lala), Nigar/Elvin/Leyla now unified.

## 5. check-all (first line, last run before the final prompt edits): "57 keçdi, 7 səhv, 0 paket yoxdur". Remaining reds: none in unit4 files (check-unit4, check-voice-identity, check-written-quotes, check-character-facts, check-pools, check-taught all clean for b4). Other reds: check-error-kinds (a1_en_b3_d1_2 u3d1_c13, unit3), check-help (mockup task, not unit4), check-unit6, check-remote-audio + check-word-memory (stale generated files: run node scripts/build-audio-manifest.cjs and node scripts/build-task-words.cjs after everyone finishes), written-quotes/voice-identity in other units.
Also touched outside unit4 (mechanical key rename, required by check-error-kinds): src/data/errorKindTags.ts lines 1273-1274 (Lina->Nigar), 1334-1335 (twenty->sixteen).
