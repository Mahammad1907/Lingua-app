# Bölmə 2 — round 3 fixes
| Finding | Verdict | Change |
|---|---|---|
| 2-1 "Thanks!" after question (u2d8_c03 REVIEW) | REFUTED (thanks-in-advance is natural) | none |
| 2-2 👋 already sent vs "first message" (lesson5 u2d5_c16 main+REVIEW) | CONFIRMED | prompts: "Hasanova / Guliyev sənə 👋 göndərdi." (lesson5.ts) |
| 2-3 "-yeva" in why (exam u2x_c10) | CONFIRMED | why -> "-ova ilə bitən…" (exam.ts) |
| 2-4 lift/cafe order (u2d1a_c12) | (a) REFUTED ("Four, please. Thank you!" natural); (b) CONFIRMED learner becomes waiter | REVIEW prompt "Rol oyunu: kafedə ofisiantsan, səs-küy var." (lesson1a.ts:145) |
| 2-5 "And you?" ignored (u2d8_c13 REVIEW) | CONFIRMED | reply "Nice!" -> "I'm thirty-two." (lesson8.ts:197) |
| 2-6 greeting ignored (u2d2_c04 REVIEW) | CONFIRMED | partner line "Hello!" (lesson2.ts) |
| 2-7 gender handed in prompt (u2d5_c17) | CONFIRMED | removed "O qadındır/kişidir" from prompt, hints now "Soyadın sonuna bax" (lesson5.ts) |
| 2-8 learner's greeting in stranger voice (u2d5_c09, u2x_c10) | CONFIRMED | speaker is now a bystander: "Qonşu tələbə / İş yoldaşı ona salam verir." voices unchanged (lesson5.ts:196,204, exam.ts) |
| 2-9 taxi number (u2d1b_c12 REVIEW) | CONFIRMED | "avtobusun nömrəsini" (lesson1b.ts) |
| 2-10 stranger surname Mammadov | REFUTED (common surname; double-M spelling is the lesson's point; "Mammadova" persona accepted) | none |
| 2-11 Kurs yoldaşı | REFUTED (known) | none |
| 2-12 "etdin" in why (u2d2_c14 REVIEW) | CONFIRMED | why "Qız yavaş danışmağı xahiş etdi.", hint "…qız nə xahiş edir?" (lesson2.ts) |

## Spoken lines to record
- "Hello!" | strangerM | u2d2_c04 REVIEW (check if a recording of exactly this text+voice exists)
- "I'm thirty-two." | strangerF (reply) | u2d8_c13 REVIEW (same text as main card; likely reuses existing recording)
No test files or errorKindTags keys needed changing.

## New names: none.

## check-all
First line: "58 keçdi, 6 səhv, 0 paket yoxdur". Errors, all from other units (none in Bölmə 2): check-compile (unit1/exam.ts:95), check-error-kinds (unit4 b4_d7_p1, u4d8_c08), check-remote-audio, check-voice-identity (8 in units 4,5,6), check-word-memory (taskWords.ts stale, needs build-task-words by owner after all fixes), check-situation passed on rerun.
