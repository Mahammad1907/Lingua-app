# Bölmə 2 fixes (src/data/unit2/* only; nothing committed)

## 1. Findings
| id | change |
|---|---|
| 2-1 | lesson2.ts REVIEW u2d2_c14: hint and explanation now "çox sürətli idi" |
| 2-2 | lesson6.ts:84 u2d6_c05 REVIEW: partner line "OK, bye!" -> "Hello!" (stranger woman) |
| 2-3 | lesson4.ts u2d4_c07 main+REVIEW: "…səsli mesaj göndərdi: tanımadığın şəhərin adı orada səslənir." (avoids check-situation face-to-face words) |
| 2-4 | lesson2.ts u2d2_c13: main partner reply 055 637 20 41 (model answer `check` follows); REVIEW model answer = new `checkGym` 055 742 18 90 |
| 2-5 | lesson2.ts u2d2_c12 REVIEW chat line now the learner's number "050 321 45 67? Is that right?" |
| 2-6 | learner's locker = 17 (main) / 19 (pool REVIEW): lesson7a u2d7a_c13 main 18 to 17 ("Seventeen. Thank you!"), REVIEW 13 to 19 ("Nineteen. Thank you!"); lesson7b u2d7b_c15 main+REVIEW "dostunun dolabını"; exam u2x_c12 "dostunun dolabının" (numbers kept) |
| 2-7 | teacher = Hasanova: lesson5 u2d5_c17 (was Abbasova), u2d5_c15 REVIEW audio (was Aliyeva), exam u2x_c10 (was Aliyeva); manager = Guliyev: lesson5 u2d5_c17 REVIEW (was Aliyev). Registrar Aliyeva (lesson8 c11 REVIEW) is a different person, kept. Abbasova in lesson6 c09 is not stated as the teacher, kept |
| 2-8 | one learner persona: last name Mammadova, first name Nadia (N-A-D-I-A), e-mail nadia@mail.com ("It's N-A-D-I-A at mail dot com."); replaced K-B / paris5 / A-L-I / A-L-I-Y-E-V / Hasanova model answers in lesson3c, 4, 5, 6, 8, exam, pools. Partner e-mails (kb, paris5) stay the partners' |
| 2-9 | lesson4: prompts now say who the learner is ("Sən qonaqsan" / "Sən resepsiyaçısan" / "Sən yeni üzvsən") in c03, c12, c15, c09, exam u2x_c08 |
| 2-10 | lesson8 u2d8_c03 REVIEW: "kurs yoldaşı" |
| 2-11 | refuted, not changed |
| 2-12 | lesson4 u2d4_c11 hint: "A — “ey”, O — “ou”." |
| 2-13 | dropped "nəzakətlə" (prompt/why/hint) in lesson4 c12, c15 and exam u2x_c08; the shared goal `askSpell` accepts both phrases and cannot be narrowed without touching other files |
| 2-14 | pools.ts: specific wrong-option feedback for all 16 choice tasks that used `{}` |
| 2-15 | refuted, not changed |
| first audit A10 | = 2-1. u2d2_c13R = 2-4. u2d6_c05R = 2-2. u2d4_c07 = 2-3. u2d4_c14: prompt now says the guest spells the surname at the receptionist's request (and REVIEW: new student at the teacher's request) |
| first audit C: "D, seven" bus seat | lesson3b u2d3b_c17 main: train + conductor ("Qatarda konduktor sənin yerini deyir") |
| first audit C: guard spells BMW | lesson3b: "…jurnala yazmaq üçün hərf-hərf deyir" |
| first audit C: u2d6_c16 gender in hint | hint "O, ünvanı yazmaq istəyir…" |
| first audit C: "yeni müəllimin sinfə gəlir" | fixed with 2-7 |
| first audit C: u2d7a prompt gives the number (c13 "Sənin dolabın 17-dir") | NOT changed: it is a read-the-number drill, the learner owns no data there |


## 2. X-1 (unit 2)
All 89 nameless G/B voiced lines of Bölmə 2 (rows, dialog, chat/thread, gap.speaker, heard.who, pool rows/gaps, exam) were moved to strangers: `from:'other'` + `voice` (G -> strangerF, B -> strangerM); gap.speaker -> gap.voice; heard.who -> 'other' + voice. Per lesson (cards incl. REVIEW): 1a 6, 1b 8, 2 12, 3a 4, 3b 2, 3c 2, 4 10, 5 8, 6 12, 7a 4, 7b 8, 8 8, pools 6, exam 3 (counts are replaced fields). Bölmə 2 never names İlora/Lamir (no {G}/{B}), every G/B was a passenger, bus rider, teacher, receptionist, new classmate, new acquaintance or a name-asker. Lines left with İlora/Lamir: none; check: `voices-of.cjs _b2_` shows 0 girl/boy. "Dostun qısaltmanın əvvəlini deyir" (3a, 3b) -> "Qısaltmanın əvvəlini deyirlər." Full after-list: /tmp/claude-0/s/316845319468/scratchpad/audit2/voices_b2_after.txt; before: voices_b2_before.txt; cards whose voice changed: voice_only_cards.txt.

## 3. To record
(a) Text changed (new text | voice | card):
- Hello, Ms. Hasanova! | strangerF | u2d5_c15 REVIEW
- Hello, ___ Hasanova! (gap: "Hello, Ms. Hasanova!") | strangerM | u2x_c10
- Seventeen. Thank you! | strangerF | u2d7a_c13 main
- Nineteen. Thank you! | strangerF | u2d7a_c13 REVIEW
- 055 637 20 41 | strangerM (line 2 of chat; "Hi! 👋" and 👍 are emoji lines) | u2d2_c13 main
- 050 321 45 67? Is that right? | strangerM | u2d2_c12 REVIEW
(b) Same English text, only the voice changes (girl/boy -> strangerF/strangerM): every card in voice_only_cards.txt (89 cards: the lines in voices_b2_after.txt marked strangerF/strangerM that were [girl]/[boy] in voices_b2_before.txt).

## 4. New names
None of the pool names were used as persons. The learner persona (model answers only) is Nadia Mammadova, nadia@mail.com (Nadia is on the pool list). Existing: Hasanova = new teacher (all cards), Guliyev = manager.

## 5. check-all
"check-all: 54 keçdi, 10 səhv, 0 paket yoxdur, 2 köhnə". None of the 10 are in unit2 (character-facts: 3 Bölmə 6 pool lines; error-kinds/unit6/word-memory/help/screens/situation-pilot: other units; remote-audio/voice-identity: missing recordings = `own|` lines of Bölmə 2 plus other units). check-voice-identity has no named/gender/two problems in a1_en_b2_*. check-situation and check-compile pass. Open: `node scripts/check-written-quotes.cjs` FAILS for every Bölmə 2 (and other units') Kim nə dedi?/Söhbəti sırala task with several `from:'other'` rows ("eyni personaj iki sətirdə", "eyni adam ard-arda"), because the check compares `from` only and not `voice`. I did not touch scripts/; the check needs to compare (from, voice) or accept distinct `voice`s.
