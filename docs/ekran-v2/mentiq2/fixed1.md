# Bölmə 1 fixes (agent 1)
Files touched: src/data/lesson1Design.ts, src/data/unit1/{lesson2,3,5,6,7,8,pools,exam}.ts, src/data/screens/unit1.ts. Nothing committed.

## 1. Findings
| id | change |
|---|---|
| 1-1 / A1 | screens/unit1.ts d4_c05: waiter removed from the tea/water table. Main = {B}(lamir, boy "I'm fine, thanks."), Nora, {G}; review = {B}, Nora (strangerF "I'm fine, thanks."), {G}. Options, answers, fewerDrop, wrong-answer lines updated. Prompt now starts "Hamıdan halını soruşdun." (old B item: nobody asks How are you). |
| 1-2 / X-21 | lesson6.ts d6_c13 main: "Başqa kafedə ofisiant…" (not the d4_c12 waiter). |
| 1-3 | d3_c12 partner "Qonşu qız"/G -> "Yeni tanış"/other strangerF; d5_c09 "Qonşu qız" -> "Kurs yoldaşı" (İlora kept), prompt "Kurs yoldaşın…"; d5_c10 "Qonşu oğlan" -> "Dostun" (Lamir kept), prompt "Dostun yazır…"; pools d2_p3 review "Qonşu oğlan" -> "Kursda yeni oğlan"; pools d5_p2 review "Qonşu qız üçün" -> "Yanındakı qız üçün". |
| 1-4 / X-17 | Ali removed from d2_p3 (Leyla / Adam), d6_c13 (Emil / Sara). Ali stays only party guest + gym chat. |
| 1-5 | lesson5 d5_c08 review: learner thanks İlora, she answers: "{G:dat} təşəkkür etdin. O cavab verir." (gap.speaker G now right). |
| 1-6 | lesson1Design d1_c09 main + review: "...mesajda “Hello!”/“Hi!” yazır" (message channel). |
| 1-7 | screens d4_c12 role card reasons: "Sən dərsə / avtobusa tələsirsən ⏰". |
| 1-10 | lesson6 d6_c09: partner "Kömək edən qız", prompt "…qıza mesaj yazırsan…", from other (not G); review same with oğlan (from other, not B). |
| 1-11 | lesson3 d3_c09 review: "İdman zalında gördüyün oğlan…" (no "tanış"). |
| 1-12 | lesson8 d8_c03: "Ziyafətdə oğlan adını dedi və sənə deyir." |
| 1-8, 1-9 | refuted, not changed. |
| A2 (old audit) | NOT changed: Nora says "I'm Nora." again at the Dərs 4 party (R1 d4_c02). The bun face = Nora is fixed across Dərs 4 by the owner (check-screens one-face-one-person); fixing needs a new face/art or a mockup. Decision for owner. |
| old B: d6_c02R / d8_c05 "Dəyməz" fits two answers | extra distractor "Dəyməz." -> "Sağ ol." in both. |
| old C: d2_c03R "Qonşun" + class picture | "Sinif yoldaşın adını demək istəyir." |
| old C: d4_c10R "Axşam" vs daytime picture | "Ertəsi gün {g} yenə səndən soruşur." |
| not changed (design / not a logic bug) | R1 "qeyd yazmaq" to guests in front of you; Nora in 4 roles; waiter sits behind table (art); c10–c11 two How are you?; chat header member count; d1_c10 goodbye-before-meeting wording (the pills already say after); screens/unit1.ts old header comment. |

## 2. X-1 (Bölmə 1, voiced lines moved from İlora/Lamir to a stranger)
- Dərs 1: 0 (already strangers; İlora/Lamir lines are greetings/goodbyes, fit friends).
- Dərs 2: 10 (d2_c04 main G + review B gap; d2_c05 main G "I'm [ad]", review B "My name is [ad]"; d2_c08 main+review B; d2_c09 main+review B; pool d2_p1 main B + review G). New teacher / new group are strangerF.
- Dərs 3: 8 (d3_c04 main B + review G; d3_c05 main B + review G; d3_c13 main B "What's your name?", G "Nice to meet you." (now no avatar, narrator), review B "My name is [ad]", G "Hi!" kept; d3_c12 main G). d3_c10 review Murad: man's voice via "yeni oğlan". d3_c02/c09 written intros use Sara/Emil/Nina instead of {NE:G}/{NE:B}.
- Dərs 4: 0 moved (V2 cards use İlora/Lamir/Nora as friends).
- Dərs 5: 1 (d5_c13 review G "What's your name?"); d5_c09/c10 stay with İlora/Lamir.
- Dərs 6: 1 (d6_c08 main gap G).
- Dərs 7: 2 (d7_c09 review G rows).
- Dərs 8: 7 (d8_c04 review B gap; d8_c08 main G x2, review B x2; d8_c09 main G + review B chat lines).
- Exam: 6 (u1x_c04 gap B -> strangerM colleague; u1x_c14 rows rewritten: learner speaks as "me", partner strangerF; u1x_c06 stays G/B but prompt now "iki dostun və bir yad adam").
- Kept with İlora/Lamir: greetings, goodbyes, thanks, sorry/no problem, "How are you?" / "I'm fine" lines, "Thank you/You're welcome", "You too" (d3_c13 main row 3 B), friend chat partners ("Tanışın", "Dostun", "Kurs yoldaşı", "Zal yoldaşı") — none introduce themselves, ask the learner's name or say Nice to meet you.
- Rule found: check-written-quotes allows only ONE `from: 'other'` per non-order match task and no repeated speaker in "Söhbəti sırala", so d3_c13 has one row without `from` (narrator, no avatar) and other tasks use at most one stranger row.

## 3. New/changed spoken lines to record (text | voice | card)
Hi! I am [ad] | strangerF | d2_c04 (main)   [check says existing; still voice changed from girl]
Hello! I am [ad] | strangerM | d2_c04 (review)
I'm [ad] | strangerM | d2_c05
My name is [ad] | strangerM | d2_c05 review, d2_p1 pool, d3_c13 review
Hello! My name is [ad] | strangerF | d2_p1 pool review
Hello! I'm Leyla. | strangerF | d2_p3 (was "…I'm Ali.", strangerF)
My name is Adam. | strangerM | d2_p3 review (was "…Ali.")
Hello! | strangerM | d3_c04
What's your name? | strangerM | d3_c05, d3_c13
I'm Murad. Nice to meet you! | strangerM | d3_c10 review (was strangerF)
You too. | boy | d3_c13 main
I'm fine, thanks. | boy | d4_c05 main;  | strangerF | d4_c05 review
Excuse me, what's your name? | strangerF | d6_c08 main gap
My name is Emil. | strangerM | d6_c13 main (was Ali)
My name is Sara. | strangerF | d6_c13 review (was Aysel)
Nice to meet you. | strangerM | d8_c08 review
Hello! What's your name? | strangerM | d8_c08 review
I'm OK. What's your name? | strangerF | d8_c08 main
Hiwhat'syourname? | strangerF | d8_c09 main;  Hellohowareyou? | strangerM | d8_c09 review
I'm not great. | strangerM | u1x_c04
Excuse me. | strangerF | u1x_c06 (was girl)
My name is [ad]. Nice to meet you. | strangerM->none: u1x_c14 row 4 is now the learner's own line ("me", narrator)
Also re-voiced but probably already recorded: Bye!/Hi!/Hello!/Goodbye! strangerF in d2_c08/c09; What's your name? / Hi! What's your name? strangerF in d3_c05 review, d7_c09 review, d5_c13 review, d8_c08 main; Nice to meet you. strangerF d3_c12, d8_c08 review row.
(check-voice-identity "own" rule ignores row.voice in Söhbəti sırala, so it shows strangerF for rows that really play strangerM — rely on this list.)

## 4. New names
Sara (d3_c02 main written intro; reused d6_c13 review librarian), Emil (d3_c02 review written intro; reused d6_c13 main waiter), Nina (d3_c09 main), Leyla (d2_p3 pool), Adam (d2_p3 pool review). Removed: Ali (d2_p3, d6_c13), Aysel (d6_c13). Sara/Emil reused in two unrelated one-time roles because the pool has 5 names for 7 strangers.

## 5. check-all
First line: "check-all: 57 keçdi, 7 səhv, 0 paket yoxdur, 2 köhnə". No error is in my files. Before my work: 5 errors (character-facts, remote-audio, voice-identity, word-memory, written-quotes). Remaining and not mine: check-error-kinds (b3/b4 tags), check-help ("mockup task" – other unit), check-unit6 (u6d1_c10), check-word-memory (taskWords.ts stale: run build-task-words.cjs once all units finish), check-written-quotes (b2–b6 rows), check-remote-audio (audio_manifest.json stale: run build-audio-manifest.cjs), check-voice-identity (only "own" = missing recordings of my list above; b2–b6 for others). check-character-facts: 0 problems in Bölmə 1 (4 left in Bölmə 6). check-screens earlier failed only on u6d4_c08 (unit 6 agent), passes for unit 1 parts.
