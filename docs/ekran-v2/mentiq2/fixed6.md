# Bölmə 6 fixes (files: src/data/unit6/*, src/data/screens/unit6.ts; nothing committed)

## 1. Findings
| id | change |
|---|---|
| 6-1 | pools.ts b6_d3_p4 main: audio "I like apples. I like oranges. I don't like bananas."; answers match |
| 6-2/6-3 | pools.ts b6_d5_p5: main speaker F, "I'm hungry. I don't like salad."; review (G) "I'm thirsty. I don't like milk.", answer Juice |
| 6-4/6-5 | pools.ts b6_d2_p4: main F "I don't like milk. Tea, please."; review B "I don't like milk. Juice, please." |
| 6-6 | lesson6 c07 "nənənin şorbasını" |
| 6-7 | lesson2 c05 main+review: 'No, thanks. I like milk.' removed from answers |
| 6-8 | lesson1 c08 prompt reworded (no dictated answer) |
| 6-9 | lesson1 c10 free choice juice/coffee (+review water/juice); pools b6_d1_p1 question neutral |
| 6-10 | lesson3 c11 free choice (apples/bananas; review oranges/bananas) |
| 6-11 | lesson4 c10 free choice (water/juice; review tea/water); pools b6_d4_p2 review neutral |
| 6-12 | lesson5 c03 prompts no longer dictate the answer |
| 6-13 | lesson8 c04, c06 free choice; exam u6x_c02 free choice coffee/tea (speaker F) |
| 6-14 | lesson3 c10 review + c09 review row: lemons instead of bananas/oranges |
| 6-15 | pools b6_d2_p2 main: sugar -> milk (canon) |
| 6-16 | pools b6_d7_p3 review: pizza / favorite food pizza / drink coffee |
| 6-17 | pools b6_d7_p4 review reply 'Oh, nice! 🍵' |
| 6-18 | lesson8 c13 review reply 'Cake! 🍰' |
| 6-19 | lesson2 c10 main+review: typed free yes/no write cards, reply 'Oh, OK!' |
| 6-20 | NOT changed: S1 pilot (waiter, strangerM) is owner-approved and check-situation-pilot asserts it; reverted my edit |
| 6-21 | hints of lesson1 c02, lesson3 c10, lesson4 c09, lesson2 c07/c10 no longer give the answer |
| 6-22, 6-24 | refuted, unchanged |
| 6-23 | lesson6 c10 review + lesson8 c10 review prompts: possessive of the right host |
| 6-25 | pools b6_d2_p3 review: "Ofisdə {B} içki hazırlayır..." |
| X-22..X-29 / canon | İlora dislikes sugar (lesson2 c07 review, screens S2 review "No, I don't." tray plain), lesson8 c11 reply 'Oh, nice!', lesson2 c10 replies; strangers already strangerF/M |
| old audit B/C | lesson8 c07 review + pools b6_d6_p3 review: "Are you hungry?" -> "No, I'm not. I'm full."; 'Cake or bread?' -> 'Tea or coffee?' |
| check-character-facts | passes |

## 2. X-1 line counts: 0 (all stranger lines were already strangerF/strangerM).

## 3. Lines to record (text | voice | card)
- No, I don't. | girl | u6d2_c07 review (S2)
- Do you like sugar? | boy | u6d2_c07 review (old dialog card)
- Oh, OK! 😄 | boy / friend | u6d2_c10 main / review
- Hi! Do you like lemons? 🍋 | girl | u6d3_c10 review
- Do you like lemons? | boy | u6d3_c09 review
- I like apples. I like oranges. I don't like bananas. | friend | b6_d3_p4
- I don't like milk. Tea, please. | friend | b6_d2_p4 main
- I don't like milk. Juice, please. | boy | b6_d2_p4 review
- I'm hungry. I don't like salad. | friend | b6_d5_p5 main
- I'm thirsty. I don't like milk. | girl | b6_d5_p5 review
- Oh, nice! 😄 | boy | u6d8_c11 review
- Oh, nice! 🍵 | boy | b6_d7_p4 review
- (Cake! 🍰, Tea or coffee? already exist)
Diff list: /tmp/claude-0/s/316845319468/scratchpad/audit2/voices6_after.txt vs voices6_before.txt

## 4. New names: none.

## 5. Checks
check-all earlier: 55 keçdi, 9 səhv (before the 6-20 revert). Now PASS: character-facts, situation-pilot, screens, taught, pools, free-answers, parts. Remaining failures not fixable by me (scripts / generated / other units):
- check-unit6: scripts/unit6-mistakes/d1.cjs:11, d2.cjs:15, d3.cjs:13, d4.cjs:12-13, d5.cjs, d8.cjs:5, exam.cjs:4 still encode the OLD dictated answers; the R21 free-choice rewrites (6-9,6-10,6-11,6-12,6-13,6-19) make them wrong. They need rewriting by whoever owns scripts (and accepts.cjs for the same cards).
- check-help: scripts/check-help.cjs:107-108 expects u6d4_c10 to have a 'first' word step ("Water"); free choice has none.
- check-word-memory: run node scripts/build-task-words.cjs (generated src/data/taskWords.ts).
- check-remote-audio / manifest: new lines in section 3 need recording + manifest.
- check-error-kinds, check-voice-identity, check-written-quotes: remaining failures are other units (no b6_/u6 lines).
