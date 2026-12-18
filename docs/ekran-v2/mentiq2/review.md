# Review of the six agents' content fixes (Bölmə 1–6) — rule 13 meaning + rule 22 voices

Read: diff1–6 (word-diffed), fixed1–6, who_says_what.txt, dump-cards of _b1_–_b6_ after the change, voices-of for every unit.
Tools used: `dump-cards.cjs`, `voices-of.cjs`, a join script (prompt gender word vs voice role), `check-all` (now: 61 pass, 3 fail: check-lipsync = 2 missing mouth timelines "I'm fine, thanks." boy, check-remote-audio / check-voice-identity = only missing recordings).
Severity: must-fix = a contradiction a learner will notice; should-fix = wrong/unclear text or rule breach, cheap to fix; ok = checked, fine (or a note).

Counts: must-fix 1 · should-fix 9 · ok 14 (see the end).

---

## MUST-FIX

### 1. [must-fix] Learner's sister Nigar is 16 AND a doctor
- `src/data/unit4/lesson6.ts:214-219` (u4d6_c10, "She's sixteen."), `lesson6.ts:293` (u4d6_c13 sample "She's my sister. She's sixteen."), `src/data/unit4/pools.ts:106-108` (b4_d6_p2 "Bacın on altı yaşındadır"), versus `src/data/unit4/lesson8.ts:41` (u4d8_c02 teach card "She's a doctor." right after "This is my sister. Her name is Nigar."), `lesson8.ts:233` (u4d8_c14 "Şəkildəki qız bacındır, həkimdir"), `src/data/unit4/exam.ts:106,125,129` (u4x_c09/c11 "Her name is Nigar. She's a doctor.", "Bacının adı Nigardır, həkimdir").
- Why: agent 4 (finding 4-3) made the exam sister a doctor to match lesson 8 and made the sister 16 everywhere (4-19). Both are now consistent with themselves but not with each other: one and the same sister (Nigar) is 16 in lesson 6 and a doctor in lesson 8 and in the exam. The old audit item was exactly "sister student vs doctor"; the age fix created the new clash.
- Fix (pick one, lead decides; I recommend A because the doctor line is already recorded/taught):
  - A. keep "doctor", change the age to an adult number that lesson 6 already teaches (thirty): u4d6_c10 `num('thirty','30')`, "She's thirty.", why/hint/ex strings ("six-TEEN / sixteen vs sixty" variants at line 218 must go or become "thirteen vs thirty"), prompt "De: o, 30 yaşındadır."; u4d6_c13 sample "She's thirty."; pools b4_d6_p2 "Bacın otuz yaşındadır" with options "She's thirty." (+ errorKindTags keys at errorKindTags.ts ~1334-1335 again). Reply texts are typed, so no new recording; but u4d6_c10's teen/ty contrast task then loses its point — if lesson 6 needs that contrast keep a different card for it.
  - B. keep 16, change the job: u4d8_c02 phrases[4] "She's a student." (needs 1 new narrator recording), u4d8_c14 prompt/rules (lesson8.ts:233-240), exam c09/c11 (4 places), lesson8 c12 REVIEW back to a student.

---

## SHOULD-FIX

### 2. [should-fix] d3_c13: Lamir answers "You too." in an introduction scene
- `src/data/unit1/lesson3.ts:126` (d3_c13 main). Rows now: stranger M "What's your name?" / no-avatar "Nice to meet you." / Lamir (`from: 'B'`) "You too."
- Why: a stranger asks a name, someone says "Nice to meet you", and Lamir answers "You too" — reads as Lamir meeting a new person, which the canon forbids (friends never play the new acquaintance). It is also a new recording ("You too." boy) only to keep a friend in a stranger scene.
- Fix: make row 3 `from: 'me'` (the learner's own reply; no recording, same as d8_c08 rows) and, if you want the middle row to have a face, nothing else changes. check-written-quotes allows `me` rows.

### 3. [should-fix] Name "Leyla" now means two people
- `src/data/unit1/pools.ts:41` (d2_p3 audio "Hello! I'm Leyla." strangerF; the card text + 2 `ex()` strings + `hint`) vs the learner's mother Leyla in Bölmə 4 (`unit4/lesson3.ts:112,119-122,152`, `lesson8.ts` c13, `exam.ts` c13) and `b1Exam.ts:7`.
- Why: canon "one name = one person". The pool list given to agent 1 contained Leyla although Bölmə 4 already uses it for the mother (agent 4 made mother = Leyla, 4-5).
- Fix: in `unit1/pools.ts:41` replace "Leyla" by an unused name (e.g. "Aynur" — grep shows it is unused) in the audio, the two `ex("Hello! I'm Leyla.")` strings and the option texts; re-record the line (it is on your recording list anyway: strangerF "Hello! I'm Aynur.").

### 4. [should-fix] u5d1_c10 REVIEW: prompt says "objects", one row is a person
- `src/data/unit5/lesson1.ts:167`: prompt "Kafedə dostlar masadakı əşyalardan danışır." but rows now contain "Who's this? — This is my friend." (a person) and hint "Əvvəl “Bu nədir?” sualını tap." (fine).
- Why: agent 5 (5-13) removed "tanış olur və" together with the name row but the replacement row is about a person.
- Fix: prompt → "Kafedə dostlar masadakı əşyalardan danışır, yanlarında yeni bir adam da var." (keeps the card readable as one story).

### 5. [should-fix] u5d2_c11 REVIEW: a stranger asks "Who's this?" in a talk of friends
- `src/data/unit5/lesson2.ts:192` prompt "Axşam dostlar kafedə yenə görüşür və masadakı əşyalardan danışır." — row 3 "Who's this?" has `voice: 'strangerF'` (a stranger woman).
- Why: prompt says friends talk, a stranger voice speaks the person question; and the main card (u5d2_c11, row 3 has no `from`) has the same pattern.
- Fix: prompt REVIEW → "Axşam dostlar kafedə yenə görüşür. Masadakı əşyalardan danışırlar, bir qonaq da yanlarına gəlib." Main prompt: "Bu gün kafedə eşitdiyin suallar və cavablar, bir qonaq da var." (or keep main; its third row has no avatar, so no voice problem).

### 6. [should-fix] u3d5b_c11 main: "qızın rəfiqəsi" has no antecedent
- `src/data/unit3/lesson5b.ts:223`: "Hostelin mətbəxində qızın rəfiqəsi oturub. O, Fransadandır. Yeni tanış soruşur." (REVIEW line 229 "oğlanın otaq yoldaşı gürcüdür" has the same problem, pre-existing).
- Why: after moving the scene from a video call to a hostel kitchen, "the girl's friend" refers to nobody (which girl?).
- Fix main: "Hostelin mətbəxində rəfiqən oturub. O, Fransadandır. Yeni tanış soruşur.\nQısa cavab ver."; REVIEW: "Hostelin mətbəxində otaq yoldaşın oturub. O gürcüdür. Yeni tanış soruşur.\nQısa cavab ver." (audio unchanged, so no recording).

### 7. [should-fix] Bölmə 6: u6d5_c11 still dictates the answer (the rest of the "Sən X istəyirsən" cards are free now)
- `src/data/unit6/lesson5.ts:213-240` (u6d5_c11 main+REVIEW): prompt "1. Çay istə.", rule only `Tea, please.`, variants `lesson5.ts:221,237` "Sən çay istəyirsən: Tea, please." / "Tapşırıqda nə istədiyin yazılıb — onu seç."
- Why: the text is true for this card (the prompt does say "Çay istə"), so it is not a bug — but it is exactly the translation-not-speaking pattern rule 21 removed from c08/c10/c11 of the other lessons (6-9…6-13). One partner offers "Coffee or tea?", the task orders the answer.
- Fix (if you want it consistent): same recipe as `u6d1_c10`: prompt "1. İkisindən birini seç və istə.", `choices: ['coffee','tea']`, rule `said(`(?:${choose('tea')})|(?:${choose('coffee')})`, …)`, replace the two `v(... coffee ...)` variants by `...chooseMistakes('tea','', 'Tea, please.', 'Coffee or tea? — Tea, please.', ['tea','coffee'])`. Otherwise leave and add the card to the "Müvəqqəti həllər" list.

### 8. [should-fix] Free-choice feedback still names ONE drink
- `src/data/unit6/lesson1.ts:38-40` (`chooseMistakes`, branch `not === ''`): `short: 'Birini seç: ${model}'` and `short: 'Bu, hə/yox sualı deyil — seçim sualıdır: ${model}'` with `model` = the first drink ("Coffee, please." in u6x_c02 / u6d1_c10 / u6d8_c04 …). A learner who chose tea and wrote "Yes, tea" is told "…: Coffee, please."
- Also `lesson1.ts:44-45`: the branch that prints "Tapşırıqda nə istədiyin yazılıb" is now dead code (all 7 callers pass `not = ''`).
- Fix: in the `not === ''` case build the model from the pair: `const shown = not ? model : `${cap(pair[0])}, please. / ${cap(pair[1])}, please.``; use `shown` in the two `short:` strings and the first `ex()`; delete the dead `...(not ? [{… 'Tapşırıqda …' }] : [])` or keep it only for fixed cards.

### 9. [should-fix] Fourth "Anna"
- `src/data/unit4/lesson8.ts:81-84` (u4d8_c05 REVIEW audio "This is my sister. Her name is A-N-N-A.") — Anna is already the Berlin girl (b3 d1_c16), Tessa's acquaintance (u4d1_c03), and (u4d1_c14 REVIEW) the office guest. Agent 4 only changed the prompt to "Tanış adı hərf-hərf deyir" and kept the name.
- Why: canon "one name = one person"; the stranger's sister is a fourth Anna.
- Fix: spell another unused name, e.g. "S-A-R-A" is used in B1; take "L-E-Y-L-A"? (no, see 3). Suggest "N-I-N-A" is B1 too — pick a name from outside the pools, e.g. "A-Y-N-U-R" (then tiles `letters: ['A','Y','N','U','R','E','M']`, rule ANAYUR→AYNUR, why/hint/ex strings, one recording). Low priority; may stay as a decision for the owner if you accept "one name = one role".

### 10. [should-fix] "Fərz et ki, bacın yoxdur (uydurma)." wording (question C2)
- `src/data/unit4/lesson5.ts:161,166`, `pools.ts` b4_d5_p1/p2.
- Answer: understandable and now true to the story (the learner does have a sister), but "Fərz et ki" and "(uydurma)" say the same thing twice, and two other cards use "(uydura bilərsən)" (lesson5 c12 prompt, c16) and the exam "(istəsən, uydurma)". Three styles for one idea.
- Fix: one style everywhere: "Tutaq ki, bacın yoxdur (uydurma)." (or drop the bracket: "Tutaq ki, bacın yoxdur."). No script needs the word "uydur" (grep scripts: none).

---

## SPECIFIC DOUBTS (C1–C4)

### C1. [should-fix] Bölmə 2 persona "Nadia Mammadova / nadia@mail.com"
- It is only the **model/display** text: every rule is `own(...)` (the learner's own value is accepted), so nobody is graded against "Nadia". The female signal is: first name Nadia, surname with "-ova" ("Soyadım Məmmədovadır", `unit2/lesson5.ts:55,153`), and the e-mail. The app rule "gender open" is therefore touched only by the displayed examples and the narrator recordings (it/its spelled N-A-D-I-A, M-A-double M-A-D-O-V-A).
- Smallest fix with no re-recording: leave the data, but make sure every place that shows the persona is labelled as an example, never as a statement about the learner (the `ex()` third argument is already "Nümunə"; the pool wrong-option text `unit2/pools.ts:31` "My name is Nadia." and `:69` "First name: Nadia" are examples). If the owner wants a neutral persona: use a unisex first name and a "-lı/-li" surname instead (e.g. "Ulvi Mammadli", ulvi@mail.com) — that is 13+ strings and ~10 narrator recordings, so only do it if the owner insists.
- Note for coherence: the director of lesson 8 is "Mr. Mammadov" (`unit2/lesson8.ts` c11) — the same surname as the learner persona; harmless but a learner may think "my father"; use "Mr. Guliyev"? (Guliyev is the manager of lesson 5 — pick "Mr. Rzayev" and re-record "Hello, Mr. Rzayev! Nice to meet you." strangerF).

### C2. Tessa's brother 34
- `grep` over `dump-cards _b4_`, unit5, unit6 and `src/data/unit4/*.ts`: no card still gives Tessa's brother 20. 34 appears in u4d6_c15 main reply ("Thirty-four!", Tessa) and u4x_profile ("This is my brother. He's thirty-four. He's a doctor.", heard F). [ok]
- Side effects to record: the Canon text in FIX_PROMPT_1.md still says "one brother (20)" — update it; `scripts/unit4-mistakes/exam.cjs:31` already matches 34. Tessa's brother Ben (u4d3_drag, 34, wife Lucy) is consistent with "doctor, 34" (nothing says Ben = the doctor, nothing contradicts).
- Wording: see finding 10.

### C3. d4_c05 L1 "Kimə?" without the waiter  [ok]
- `src/data/screens/unit1.ts:162-211`. Story: the learner is host at the café table, asks everybody how they are ("Hamıdan halını soruşdun."), then gives the tea (water in the review) to the one who is "not great". Main: Lamir "I'm fine, thanks." / Nora strangerF "I'm not great." / İlora "I'm fine, thanks!"; answer Nora. Review: Lamir "I'm not great.", Nora "I'm fine, thanks.", İlora "I'm fine, thanks!"; answer {B}. Nobody is served by a waiter; the learner serves; the one who receives is the one who needs it. Options, answers, `fewerDrop`, wrong-answer lines were updated consistently. Nora's voice strangerF matches her other cards (d3_c10, d4_c09).
- One thing to check on the device (not in code): the L1 art with `place: 'cafe'` — fixed1 says "the waiter sits behind the table (art)". If the picture still draws the apron man behind the table, nothing in the text mentions him; it is only background. I could not check pixels.

### C4. Bölmə 6 free choices — leftover fixed answers
- Remaining "Tapşırıqda nə istədiyin yazılıb": `lesson5.ts:221,237` (u6d5_c11, legitimately still fixed, see 7) and the dead branch `lesson1.ts:45` (see 8). No explanation of the free cards u6d1_c10, u6d1_c10R, u6d3_c11(+R), u6d4_c10(+R), u6d5_c12(+R), u6d8_c04, c06, u6x_c02 says "it is written what you want"; their `why` is neutral ("Seçdiyin içkinin adını yazdın."). The `short:` strings of the two common variants name the first drink (finding 8).
- Pools: `b6_d1_p1`/`b6_d4_p2` questions are neutral now ("Nəzakətlə necə cavab verirsən?") but are 3-option choice cards with the single option "Coffee, please." — fine for a choice card.

---

## B. VOICES (rule 22) — every row of who_says_what.txt

All 270 lines were read against the card text (dump-cards + voices-of). Result:

- [ok] İlora/Lamir/Tessa lines (boy/girl/friend list): all fit the canon — Lamir "I don't have a son" (has a daughter), "I have a brother and a sister" (cross.md: Lamir has a sister in b5_d1_p2 REVIEW), "Sorry, I don't have a charger", "My cup is red", "It's a table", "Oh, nice! 🍵"; İlora "I don't have a daughter" (has a son), "Who's this?", "My bag is red", "I'm thirsty. I don't like milk." (milk is not in her canon); Tessa "He's fifty-five." (father 55), "Thirty-four!" (brother), "I have a brother. And you?", "I like apples… oranges… don't like bananas.", "I don't like milk. Tea, please.", "Hi! I have your umbrella. It's blue!". No friend introduces himself/herself, asks the learner's name, or says "Nice to meet you" — except finding 2.
- [ok] Stranger names ↔ voice: Ivan, Hans, Adam, Emil, Samir, Murad → strangerM; Leyla, Rena, Nora, Sara/Nina (written) → F; teachers/officials: Ms. Hasanova → F (strangerF in u2d5_c15 R, strangerM in u2d5_c09/u2x_c10 are the LEARNER'S greeting line, gender-neutral gap voice — fine), Mr. Guliyev/"Guliyev (müdir)" → M, "Hasanova (müəllim)" → F, "Kurs müəllimi" chat F, "İdman zalının qəbulu" M, "Otel resepsiyası" M.
- [ok] The join script (prompt gender word vs stranger voice) produced 14 hits; all are "a man/woman is the topic, the speaker is someone else" (e.g. "Where's he from?" said by a woman) — no wrong voice.
- [ok] Two people in one task with the same voice: none found. All multi-stranger match/dialog cards alternate F/M (d8_c08, u1x_c14, u2d1a_c12, u3d3a_c12, u3d4_c13, u3d8_c14 …); same-voice multi-line cards (u6d5_c10, u6x_c15, voice cards with a partner's 2–3 lines, u3d1_c16 "Hi! I'm Anna." / "I'm from Berlin.") are one person each.
- [ok] The learner's own gap lines u4d8_c07 main (strangerF "This is my sister. Her name is Nigar.") and REVIEW (strangerM "This is my brother. His name is Elvin.", heard "Danışan"): a gap sentence cannot be narrator (roleOfWho(undefined) → stranger), so a stranger voice is the app's convention for the learner's sentence; main and review use different genders, fine for an open-gender learner.
- [should-fix, see 2] boy "You too." d3_c13.
- Missing/odd: **fixed1.md does not match the data** for d6_c13: report says "My name is Emil / Sara", data (and who_says_what) has "My name is Samir" (strangerM) and "My name is Rena" (strangerF) — both names are unused elsewhere (grep over src/data), so OK; just correct the new-names log (Samir, Rena added; Emil/Sara only in the d3_c02 written intros, which are not reused).
- Nora (strangerF) is Nora in d3_c10, d4_c05 (new), d4_c09; the apron waiter Ofisiant is strangerM in d4_c12, S3, b6 S1 — consistent.
- Wrong-English options are read by the narrator ("I no like milk.", "I'm not like milk.", "No, my bag black.", "It's a black."): that is the existing option-reading convention; only mention: if you re-record these, confirm the owner really wants wrong English spoken.

## A. MEANING — other checks (all [ok] unless listed above)

- [ok] Unit 1: d1_c09/R (message "Hello!/Hi!" instead of spoken); d2_c03R "Sinif yoldaşın"; d3_c02/c09 written intros "I'm Sara/Nina", "My name is Emil" (a girl/boy writes — names fit); d3_c09 R "İdman zalında gördüyün oğlan" ✓; d3_c10R "Kursda yeni oğlan" + "I'm Murad." ✓; d5_c08R ("{G:dat} təşəkkür etdin. O cavab verir." with gap speaker G) ✓; d5_c09/c10 ("Kurs yoldaşın", "Dostun" – İlora/Lamir kept, nobody introduces) ✓; d6_c09/R ("Kömək edən qıza/oğlana mesaj yazırsan" – message → write ✓); d6_c13 ("Başqa kafedə ofisiant…", Samir) ✓; d4_c12 role cards "Sən dərsə/avtobusa tələsirsən" ✓; u1x_c06 "iki dostun və bir yad adam" with G, B, strangerF ✓; u1x_c14 learner rows `me` ✓; extra distractor "Sağ ol." instead of "Dəyməz." ✓.
- [ok] Unit 2: u2d2_c12/13/14 numbers consistent (learner 050 321 45 67; partner 055 637 20 41 → the check message repeats it; gym member 055 742 18 90 → `checkGym`); lockers 17/19 ("on yeddi-dir", "on doqquz-dur" are the correct suffixes); u2d2_c14R hint "Nömrə çox sürətli idi — nə xahiş edirsən?" ✓; teacher Hasanova / manager Guliyev unified; "Sən qonaqsan / Sən resepsiyaçısan / Sən yeni üzvsən" ✓; "nəzakətlə" removed from the cards that do not require the polite goal ✓; u2d4_c11 hint "A — “ey”, O — “ou”." does not give the dictated name ✓.
- [ok] Unit 3: all G/B → strangerF/M moves keep the English text; "Eşitdiyin millətin adını yaz." ✓; "Rol oyunu:" added where the learner is not themself ✓; u3d1_c13R gap options "again / Baku / too" ("Baku" replaces "slowly" because the card is "Say that again") ✓ and the errorKindTags key was updated ✓; questionMistakes(country) ✓; u3d6_c12 answer "I'm from [ölkə]. I live in [şəhər]." with example Azerbaijan/Baku ✓.
- [ok] Unit 4: u4d5_c12 main now Lamir ("I have a brother and a sister." – the learner asks "Do you have a son?" he has a daughter; fine); u4d5_c16 Tessa "I have a brother. And you?" ✓; u4d3_c16R ("This is his wife." Lamir / "Her name is Lala." İlora / "This is my husband." stranger woman) ✓; u4d8_c11 "Do you have a sister? Yes, I do." ✓; u4x_c08 rows ✓ (learner has brother Elvin); mother Leyla / sister Nigar / brother Elvin / father Anar unified; "Tessa asks/reads" removed in favour of "üç nəfər" where F/G/B all speak ✓.
- [ok] Unit 5: umbrella colours (learner blue, İlora red), bag black, phone blue, cup (İlora red, Lamir red, shelf cup blue), charger swap (u5d8_c09 Lamir has none, u5d8_c08R Tessa has it), u5d4_c08 "Bu səhər {F} {G:gen} evində idi, sən də oradaydın." ✓ — no contradiction found. Possessives {G:gen}/{B:gen}/{F:abl} match the speaker (checked c08, c09, c11, d5_c09).
- [ok] Unit 6: canon facts fixed (Tessa: apples/oranges, no bananas/milk; İlora: no sugar, S2 review "No, I don't." tray `plain`; Lamir: juice, favourite food cake, `Cake! 🍰`, `Oh, nice! 🍵` neutral); pools b6_d3_p4, b6_d5_p5, b6_d2_p4 voices match the speaker's canon; "Are you hungry? No, I'm not. I'm full." ✓.
- [ok] Untaught English: no suspicious new word. New/changed English strings only reuse taught items (names, numbers, Mr./Ms., "Is that right?", "Here you go", "plain"/"sugar"/"lemons" were in the unit; check-taught/check-cities/check-pools/check-free-answers pass in the last check-all).
- [ok] Hints: all changed hints reviewed; none gives the answer (u6 "Cavabda hansı köməkçi söz gəlir?", u2d2_c14R, u4d3_c05R, u2d4_c11).

## YOXLAMA_SIYAHISI items that apply to content
- 6/7 (3 options, no guessable answer): free-choice cards fine; u6d5_c11 see 7.
- 8 (situation fits screen): all `write` cards that were moved to messages are messages (d1_c09, d6_c09, u3d6_c09, u2d4_c07/c15 voice message). Spoken scenes stay spoken. Findings 4–6 are story/scene mismatches.
- 9/9a (story reads as one): findings 1, 4, 5, 6.
- 9b (other correct answers): free-choice rules accept both drinks/foods; `u6d2_c10` accepts yes+no.
- 9c (my/your/his/her matches speaker/owner): pool and review checked for u5d8, u4d3, u4d8 — fine.
- 9d (why/explanation/hint/rule agree): fixed except finding 8 (variants naming one drink) and finding 1 (why of u4d6 vs lesson 8).
- 11a (docs): update `FIX_PROMPT_1.md` canon (brother 34, "Leyla" only mother, new names Samir/Rena/Ivan/Hans/Mehmet/Marie/Max/Ben/Lucy), `docs/YOXLAMA_VE_ISLER.md` (recordings list; the open scripts: unit6-mistakes and check-help were edited in the working tree; confirm they were meant to be).
- 13 (check-all): last run 61 pass / 3 fail; the failures are missing recordings (23 lines in Bölmə 1 alone, e.g. "You too.") and two lip-sync timelines — no content error.

## Counts
must-fix 1, should-fix 9 (findings 2–10; C1 is also should-fix), ok 14.

---

## Re-check (after the coordinator's fixes; whole working tree re-read, voices-of run on changed cards)

check-all now: 61 pass / 3 fail (check-lipsync 2, check-remote-audio "Bölmə 1: 22 sətrin səsi yoxdur (məs. Hello! I'm Aynur.)", check-voice-identity 231 = missing recordings). 0 packages missing. No content check fails.

### R1. [should-fix] Bölmə 2 lesson 8: persona surname is now split in two (Mammadova vs Rzayeva)
- `src/data/unit2/lesson8.ts:134,140,148,154` form model/explain "Rzayeva" (own() example, "My last name is Rzayeva.") but the same persona in `lesson8.ts:107,109` (audio "It's M-A-double M-A-D-O-V-A at mail dot com.", mammadova@mail.com) and `:120-121` ("My last name is M-A-double M-A-D-O-V-A.") and lesson 5 ("Soyadım Məmmədovadır") is Mammadova; e-mail in the form is nadia@mail.com.
- Why: only the director had to change (Mammadov -> Rzayev); the learner's form example was changed with it, so one persona has two surnames in one lesson.
- Fix: put 'Mammadova' back in the four form strings (lines 134, 140, 148, 154: `own(NAME, 'Mammadova')`, `ex('Mammadova', ... 'My last name is Mammadova.')`). Director stays Mr. Rzayev. No recording involved.

### R2. [should-fix] Siblings Nigar and Elvin are both thirty
- `src/data/unit4/lesson6.ts:216-219` (sister "She's thirty."), `:299-300` (REVIEW c13, brother "He's thirty."), `src/data/unit4/pools.ts:107-110` (b4_d6_p2: sister otuz, and the second choiceTask: brother otuz). Nothing says they are twins; the learner's own example age in `lesson8.ts:126,137` is also "I'm thirty".
- Fix: make the brother twenty-something: lesson6.ts:299-300 "He's twenty." (+ the wrong-example string "She's my sister. She's twenty." at :301 becomes "...She's thirty."), pools.ts:109-110 brother "yirmi yaşındadır", options "He's twenty." / "She's twenty." / "I'm twenty.", ex strings "He's twenty.". No recording (all typed). Optional/cosmetic if the owner accepts twins.

### R3. Nigar thirty vs other cards  [ok]
- No card gives Nigar sixteen or "student" any more (grep over unit4: only the generic comment `exam.ts:23` mentions "She's a student" as an example fact format). u4d6_c10 prompt/why/hint/variants all say thirty/30; thirteen-vs-thirty variant replaces the sixteen/sixty one and its short/explain are correct (THIR-ty 30; thir-TEEN 13). u4d8_c02/c14, exam c09/c11 still "doctor" - consistent. u4d8_c14 review "How old is she? — She's thirty." matches.
- Tessa's brother is 34 everywhere (u4d6_c15, u4x_profile); no card says 20.

### R4. Names Aynur / Sevda / Rzayev unused elsewhere  [ok]
- Aynur: only `src/data/unit1/pools.ts:41` (one stranger). Sevda: only `unit4/lesson8.ts:81-84` (S-E-V-D-A; tiles `S,E,V,D,A,N,M` fit the word, rule/why/ex updated). Leyla: no longer in Bölmə 1; remaining Leyla = the learner's mother (Bölmə 4). A-N-N-A spelling is gone; Anna stays Berlin girl / Tessa's acquaintance / office guest (pre-existing, one name in several scenes of one story - accepted).
- Rzayev: only `unit2/lesson8.ts:163-167` (director, Mr. Rzayev, strangerF greeting; wrong-option "Ms. Rzayeva" in ex is a grammar example) + R1.

### R5. u6d5_c11 free choice  [ok]
- `src/data/unit6/lesson5.ts:213-240`: prompt "1. İkisindən birini seç və istə.", `choices: ['tea','coffee']`, rule accepts TEA or COFFEE, text "Tapşırıqda nə istədiyin yazılıb" is gone; review identical; variants use the pair text. Voices: main friend (Tessa) "Coffee or tea? 😊" / review boy (Lamir) "Coffee or tea?" - fine, partner replies "OK!/Sure!" voiced by the same partner (existing convention).

### R6. chooseMistakes text in every caller  [ok]
- `unit6/lesson1.ts:34-50` now builds `model` = "Tea, please. / Coffee, please." (pair order) when `not` is empty; all 9 callers pass `not = ''` (lesson1 x4 incl. juice/coffee and water/juice pairs, lesson5 x2, lesson8 x2, exam x1) so the Yes, both-drinks, please-first and "other drink" variants show both answers (please-first shows the drink the learner wrote). The old "Tapşırıqda..." branch is gone. The `example` argument still names one drink ("Coffee or tea? — Tea, please.") - only an example, not a correction.

### R7. Fixed items from the first review  [ok]
- d3_c13: row 3 no longer voiced by Lamir (main voices-of: only strangerM "What's your name?", review girl "Hi!" + strangerM "My name is [ad]"). Scene reads as an introduction by strangers.
- u3d5b_c11, u5d1_c10, u5d2_c11, u4d8_c05/c07 voices-of: roles fit the speakers (strangerF/strangerM for strangers, girl/boy/friend only for İlora/Lamir/Tessa lines; u5d1_c10 REVIEW "Who's this?" is İlora, main is a stranger woman - prompts were updated to mention a newcomer/guest). No two different people share a voice in one task.
- d4_c05 voices-of: main boy (Lamir) / strangerF (Nora) / girl (İlora) + learner's "Thanks!" strangerF; review boy / strangerF / girl + "Thanks!" boy. Consistent with the story (the learner serves the one who is not fine).
- Bölmə 4 wording "Tutaq ki, bacın yoxdur." and "(istəsən, uydura bilərsən)" now consistent (grep: no "Fərz et ki ... (uydurma)" left).

### Counts (re-check): must-fix 0, should-fix 2 (R1, R2), ok 5 (R3-R7).

---

## Final

Verified: check-all = 64 pass, 0 errors, 0 packages missing (recordings now present; the earlier 3 failures are gone).
- [ok] R1: unit2/lesson8.ts:134,140,148,154 use 'Mammadova'; persona surname is one again; director Mr. Rzayev (only remaining 'Rzayeva' is the Ms. grammar example at :166).
- [ok] R2: unit4/lesson6.ts:299-301 brother "He's twenty." (wrong example now sister twenty vs sister thirty elsewhere, harmless); pools.ts:109-110 brother iyirmi, options He's/She's/I'm twenty; errorKindTags.ts:1334-1337 keys match the options (main thirty, review twenty). Siblings now 30 / 20, no twin contradiction.
- [ok] u4d8_c10 prompt "Tanışın dediyi yaşı yığ." fits both audio lines (he/she neutral).
- [ok] check-voice-identity.cjs:222 reads r.voice for order rows; check passes.

Final counts: must-fix 0, should-fix 0, ok 4. Whole change: no open content findings.

---

## Round 3

Read: audit3/diff.patch (all +/- lines), fixed1-6 (verdicts), who_says_what.txt (20 lines), grep over src/data for Elvin/Nigar jobs/ages, Sabina/Kamil/Dilara/Aynur uniqueness, voices of changed cards.

### 3-A. [should-fix] Wrong number in an explanation: "He's twenty. — 40"
- `src/data/unit4/lesson8.ts:136` (u4d8_c14 REVIEW, hearing variant for twelve/12): `"He's twenty. — 40; He's twelve. — 12."`. The fixer changed forty -> twenty but left "— 40".
- Fix: `"He's twenty. — 20; He's twelve. — 12."`. Text only, no recording.

### 3-B. [ok] Elvin's job / age
- Only one job for the learner's brother: engineer (u4d8_c14 main/review, `lesson8.ts:245-250`; pool b4_d7_p1 "He's an engineer." with errorKindTags keys renamed to match; pools.ts:140-141 Elvin card has no job). Age twenty (u4d8_c14 and u4d6_c13 REVIEW, pool b4_d6_p2). No card gives Elvin forty, doctor, teacher or student. The "student, 25" brother (`lesson7.ts:207-217`) and "doctor, 34" (`exam.ts:156-166`) belong to a stranger and to Tessa; nothing says they are Elvin. Nigar thirty/doctor unchanged.

### 3-C. [ok] u4d8_c07 stranger's sister Sabina / brother Kamil (coordinator's edit)
- Prompts say "Yeni tanış qadın / kişi sənə bacısının / qardaşının şəklini göstərir"; gap voice strangerF / strangerM matches the person; recordings exist (Sabina strangerF_c94aa2a4d2, Kamil strangerM_7a7d124beb). Hints and ex strings updated everywhere (Her name is Sabina / His name is Kamil); the learner's line is no longer in a stranger's voice about their own family. Sabina, Kamil, Dilara appear nowhere else in src/data (grep). Aynur is only the Bölmə 1 pool classmate; Dilara is the new colleague in u1x_c09 - one name = one person holds.

### 3-D. [ok] Bölmə 1
- u1x_c09: stranger now introduces first ("Hello! I'm Dilara."), answer "Nice to meet you!" - fixes the "nice to meet you before any name" finding; rule/variant text consistent. d1_c09/c10 prompts: the friend leaves, the learner writes the goodbye (message -> write); pills "Görüş bitir / Zəng bitir" fit. d3_c13: Hi! row narrator (recorded), name row strangerM. Screen S "Ali isə gedir" - Ali is a name already used in that screen set; OK.

### 3-E. [ok] Bölmə 2
- "Hasanova / Guliyev sənə 👋 göndərdi" fits the written greeting; "Qonşu tələbə / İş yoldaşı ona salam verir" gives the gap line to a bystander with a stranger voice (no learner line in another voice); u2d5_c17 hints "-ova, yoxsa -ov?" teach the method without handing the answer (the name is in the prompt, the ending rule is the lesson); u2d8_c13 REVIEW reply "I'm thirty-two." answers the learner's "And you?"; "avtobusun nömrəsi" removes the taxi mismatch; "Rol oyunu: kafedə ofisiantsan" marks the role switch. Refutations 2-1, 2-4a, 2-10, 2-11 are acceptable ("Thanks!" in advance is natural; Mammadov/Mammadova pair is the lesson's point).

### 3-F. [ok] Bölmə 3
- u3d6_c05/c09/c11, u3d5b_c06, u3d5a_c08 ("göstərir"), u3d7_c12 ("çox az bilirsən. Qısa cavab yaz." no longer gives the answer): all natural Azerbaijani, scenes fit. Refutation 3-5 (different men on different calls) is correct.

### 3-G. [ok] Bölmə 4
- Tessa/İlora/Lamir lines re-distributed in u4d4 main/review (F asks "Are you from Baku?", G "Is this your brother?", B "Is she Turkish?"; review stranger M / G / B) - roles consistent with the who_says list ("Are you from Baku?" friend, "Is he from Baku?" boy, "Is this your father?" girl). u4d5_c10/c13 no longer name Tessa for the stranger-classmate question (heard: Kurs yoldaşı, strangerF) and keep canon (Tessa's brother/sister not claimed by a stranger). u4d6 form "{F:gen} anasının və atasının yaşı" with labels "Anasının/Atasının yaşı" = Tessa's parents 50/55, grammar correct. Nigar reply "Nice!" instead of "Hi, Nigar!" (no name repeat). u4d3 / u4d2a / u4d7 "üç nəfər oxuyur" prompts fine. Refutation 4-3 is moot after the coordinator's Sabina/Kamil edit; 4-5 known.

### 3-H. [ok] Bölmə 5
- Kafe instead of ofis/hotel for Tessa and for the shared-items cards; bag black / phone blue / cup red are consistent with the earlier-fixed canon; "{G} oğlunun" (İlora has a son) and "{B} qızının" (Lamir has a daughter) fit; u5x_c08 black bag audio and hearing options updated consistently (answer and distractors both changed); u5d8 "What color is it?" with "rəfdəki fincanı göstərib" removes the out-of-nowhere "my cup". Refutation 5-9 (hotel/airport are plan settings) acceptable.

### 3-I. [ok] Bölmə 6
- u6x_c02 now Lamir offers the drink (boy voice "Coffee or tea?", Here you go!); u6 exam match "Are you hungry? No, I'm not. I'm full." for İlora; pools "Do you like milk? No, I don't." (İlora; matches canon - no milk for Tessa/İlora confirmed by who_says and cards), "Bread or cheese? Cheese, please." Tessa (friend voice), "I like apples" with "meyvə şirəsi", drink "coffee" with "Oh, nice! ☕" (boy) - not in conflict, the learner's favourite is a free choice and this pool card dictates it only as a typed example (other cards say "Hər içki olar").
- The extra distractor "Yes, I like." in u6x match and the wrong-English options ("I am like apples.", "I'm not like milk.") are spoken by the narrator as before; confirm the owner wants wrong English recorded (existing practice).

### Counts (Round 3): must-fix 0, should-fix 1 (3-A), ok 8 (3-B to 3-I).

---

## Round 3 Final

- [ok] 3-A fixed: `unit4/lesson8.ts:136` now "He's twenty. — 20; He's twelve. — 12."; no other "twenty — 40/30/14" mismatch in the added diff lines (grep).
- [ok] Re-read of the whole round-3 diff against the rules: no new contradiction (Elvin engineer/20 only; Nigar thirty doctor; Sabina/Kamil/Dilara unique; stranger voices match gender; learner's own lines not in another person's voice; hints do not give answers).
- [ok] check-all: 64 pass, 0 errors, 0 packages missing.

Counts (Round 3 Final): must-fix 0, should-fix 0, ok 3.

---

## Round 4

Read: audit4/diff.patch (all added lines), fixed1-6, voices-of on u6d7_c10, u6d5_c12, b6_d5_p4, d3_c12; askMistakes/haveA regexes; mother Leyla engineer grep.

### 4-A. [should-fix] Azerbaijani typo (pre-existing, same card family as the mother-engineer edit)
- `src/data/unit4/lesson8.ts:215`: "Ananın adı Leyladur, mühəndisdir." Harmony: "Leyladır". Fix: "Ananın adı Leyladır, mühəndisdir." Text only.

### 4-B. [ok] Mother Leyla engineer
- pools.ts b4_d7_p2 "Anan mühəndisdir." / "She's an engineer." (distractor "He's an engineer." explained "Anan qadındır"), exam u4x c13 and lesson8 c? all say engineer; no card gives Leyla another job (grep). Sister Nigar doctor, brother Elvin engineer: unchanged and distinct.

### 4-C. [ok] Bölmə 6 changes
- b6_d5_p4 REVIEW: Tessa (friend voice) orders sandwich + tea, "That's all, thanks."; the sheet/answers/options/each() explanations all moved salad -> sandwich consistently; no salad for Tessa (p5 says she does not like salad) - contradiction fixed. Main card is Lamir (boy) sandwich + water: fine.
- u6d5_c12 main: [salad, coffee] after the sandwich in c07 and "yenə" - story fits (the earlier sandwich offer is gone). "a coffee": acceptable - "a coffee" is normal cafe English; the rule `haveA` makes the article optional (`(?:a\s+)?`) so "Coffee, please." is also accepted, and only "an coffee" is flagged. No change needed. Voices: worker strangerF for both lines; learner's line is typed.
- u6d7_c10 main: learner rows 'me' (not voiced), only Tessa's two lines voiced (friend); "Pizza! I like pizza." matches Tessa's likes; "Oh, nice!" replaces the learner's "Me too!" (learner does not claim Tessa's pizza after saying it first). The narrator recording "I like pizza. — Oh, nice!" is not played by any current role in voices-of (learner rows are silent) - harmless, may be unused.
- u6d7_c10 hint "Əvvəl {F} soruşur. Oh, nice! sonda gəlir." names the last and first rows; same style as the old hint ("… Me too! sonda gəlir"), order cards have no other way to hint; accepted.
- lesson4 amMistakes: "Acam — I'm hungry; have yox." / "Susamışam — I'm thirsty" now follow the word (hungry/thirsty); correct Azerbaijani (acam, susamışam).
- screens/unit6 S2: "ikinci fincan qəhvə hazırlayırsan" removes "already made"; Tessa no milk / İlora no sugar canon intact.

### 4-D. [ok] Bölmə 1-5 fixes
- d1_c09 "getdi" (past) + "Ona mesajla sağollaş" fits a message; d3_c08/c11 "adını dedi və sənə deyir" removes the name-less "Nice to meet you"; d3_c12 REVIEW partner "Dostun" with Lamir's "Bye!" (boy voice) fits a friend chat; hints do not give the answer. u1x "Kursda dərs bitdi."
- Bölmə 2: kurs/yeni mərhələ wording is consistent (enrolment, party, lift in "kurs binası", Ms. Abbasova "Ofisdə" kept as the lesson's office, Tbilisi "yazılışını bilmirsən" - fixes "tanımırsan" and the receptionist role is stated).
- Bölmə 3: "Rol oyunu:" added to pool cards where the learner is Turkish/Georgian; hostel/club wording removes the room-mate/friend nationality clash; "hal-əhval" instead of "hal"; the three video-call members are called members, not friends.
- Bölmə 4: pool engineer fix; u4d5 c01/c07/c15 no longer treat Tessa as a newcomer ("Kurs yoldaşın mesajda ... Tutaq ki, bacın yoxdur" natural; "{f} öz ailəsindən danışır. Sənin qardaşın və bacın var" keeps Tessa's own family out of the learner's mouth); u4d1_c13 "Qapını açırsan"; u4d8_c10 "Tanışın soruşduğu yaşı yığ." matches the question audio.
- Bölmə 5: charger "Başqa gün", "Dərs başlayır, qələmin yoxdur", "Səhərdir, sən işdəsən", Tessa leaves/returns - scene order now consistent.

### 4-E. Refutations and owner decision
- [ok] 3-2 (İlora "Really?" reaction) - correct to refute: natural reaction, no gender/canon issue. 5-1 (İlora "This is my son") - correct: she has a son (canon). 4-2 c16 (Tessa "I have a brother. And you?" speaks about herself) - correct.
- [ok] 2-6 left as owner decision: agree. About nine prompts across six lessons; rewriting them as situations changes teaching flow and is not a logic error; keep on the owner list in docs/YOXLAMA_VE_ISLER.md.

Counts (Round 4): must-fix 0, should-fix 1 (4-A), ok 5 (4-B to 4-E, 2-6 and refutations counted as one each).

---

## Round 4 Final

- [ok] 4-A fixed: `unit4/lesson8.ts:215` reads "Leyladır, mühəndisdir."; no other "-dur" harmony slip on a name in the added lines.
- [ok] Whole round-4 diff re-read against the rules: no new contradiction; check-all 64 pass, 0 errors, 0 packages missing.

Counts (Round 4 Final): must-fix 0, should-fix 0, ok 2.
