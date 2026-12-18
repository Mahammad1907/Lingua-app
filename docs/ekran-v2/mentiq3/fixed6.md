# Bölmə 6 — round 3 fixes
| # | verdict | change |
|---|---|---|
| 6-1 | CONFIRMED (offer "More soup?" in a text chat) | exam.ts u6x_c16 G row -> "Are you hungry?" / "No, I'm not. I'm full."; extra 'Yes, I am.' -> 'Yes, I like.'; ex text updated |
| 6-2 | CONFIRMED | lesson1.ts u6d1_c02 prompt: "qapısında sənə yaxınlaşır" |
| 6-3 | CONFIRMED | lesson1.ts u6d1_c10 prompt: "Səhər yeməyindən sonra {B} kafedən sənə yazır..."; lesson2.ts u6d2_c10 prompt: "{B} yenə yazır: o hələ kafedədir..." (text only; d2 question is different from d1, so no repeat) |
| 6-4 | CONFIRMED | pools.ts b6_d3_p1 2nd task: lemons -> apples (prompt, options, answer, ex, why, hint) |
| 6-5 | CONFIRMED | lesson8.ts u6d8_c07 REVIEW G row "Do you like oranges?" -> "Do you like lemons?" (+ ex) |
| 6-6 | CONFIRMED | pools.ts b6_d7_p4 REVIEW: favorite drink tea -> coffee (prompt, tiles, rule, variants, emoji, reply text) |
| 6-7 | CONFIRMED | lesson8.ts u6d8_c06 prompt "İşçi içkini verir..." |
| 6-8 | CONFIRMED | lesson5.ts u6d5_c01 subtitle "Axşama yaxındır, dil kafesindəsən." |
| 6-9 | CONFIRMED (Tessa has no office) | exam.ts u6x_c02 speaker F -> B, prompt {B}; lesson3.ts u6d3_c08 REVIEW prompt {G:gen}, rows F -> G |
| 6-10 | CONFIRMED | pools.ts b6_d2_p3 "Milk?" -> "Do you like milk?" / "No, I don't." (hint/ex updated); b6_d4_p3 REVIEW "Bread?" -> "Bread or cheese?" / "Cheese, please." (hint updated) |

Not touched: scripts/unit6-mistakes, errorKindTags (check-error-kinds failures are Bölmə 4 only).

## Spoken lines to record
- Coffee or tea? | Lamir (boy) | u6x_c02  (flagged by check-voice-identity)
- It's an orange. / Yes, I do! | İlora (girl) | u6d3_c08 review (Yes, I do! flagged)
- Bread or cheese? | Tessa (friend F) | b6_d4_p3 review (flagged)
- Are you hungry? | İlora | u6x_c16 (likely exists; verify)
- Do you like lemons? | İlora | u6d8_c07 review (verify)
- Do you like milk? | İlora | b6_d2_p3 (verify)

## New names: none

## check-all
"check-all: 58 keçdi, 6 səhv, 0 paket yoxdur, 2 köhnə". Errors left, none from the logic changes: check-voice-identity (3 of 8 are my missing recordings above; 5 are Bölmə 4/5), check-compile (unit1/exam.ts:95), check-error-kinds (Bölmə 4 only), check-word-memory (taskWords.ts stale — needs `node scripts/build-task-words.cjs`, shared file), check-remote-audio (manifest, likely same recording gaps), check-situation passes now (the earlier flagged one, if any, is gone).
