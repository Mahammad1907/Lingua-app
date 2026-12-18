# Bölmə 6 — learner's-eye logic audit, round 5 (18 Dec 2026)

Full pass over all 8 lessons + exam (main, REVIEW, POOL). Most earlier problems are fixed; what remains is small.

### 6-1  [C small]
card: u6x_c12 (exam, main)   file: src/data/unit6/exam.ts:153
quote: "{F} nənənin şorbasını dadır və tərifləmək istəyir. Hansı cümlə düzdür?"
conflicts with: situation itself (no owner of "nənə"; the grandmother is only introduced in u6d6_c01 as "{G:gen} nənəsi")
why illogical (learner's view): the exam card stands alone; "the grandmother" of whom? Tessa has parents in London, so the learner may think it is Tessa's own grandmother or a new person. u6x_c13 (next-but-one) does say "{G:gen} nənəsinin evində".
fix: "{F} {G:gen} nənəsinin şorbasını dadır və tərifləmək istəyir."   needs new audio: no
seen before: no (round 2 fixed the same wording only in lesson6 c07, whose intro gives the owner; the exam card was not touched)

### 6-2  [C small]
card: b6_d7_p1 (POOL REVIEW)   file: src/data/unit6/pools.ts:216
quote: "{G} soruşur: “What's your favorite drink?” Sən ən çox şirəni sevirsən. ..." (answer "My favorite drink is juice.")
conflicts with: u6d7_c07 main "Sən ən çox qəhvəni sevirsən."; u6d7_c09 rows "My favorite drink is coffee."; b6_d7_p4 REVIEW (fixed in round 3 to coffee) "Ən sevdiyin içki qəhvədir."; b6_d7_p3 main az "My favorite drink is coffee."; u6d7_c10 REVIEW "My favorite drink is coffee. And you?"
why illogical (learner's view): all the persona-fixed cards in lesson 7 make the learner's favourite drink coffee; this one suddenly says juice (round 3 already unified p4 REVIEW for the same reason).
fix: change juice -> coffee (prompt "Sən ən çox qəhvəni sevirsən.", options, answer, why, hint "…is coffee.")   needs new audio: no (learner line; options are narrator)
seen before: no (3-6 fixed only b6_d7_p4 REVIEW)

### 6-3  [C small]
card: u6d6_c08 (main + REVIEW), u6d8_c12 (main)   file: src/data/unit6/lesson6.ts:139 ; lesson6.ts:146 ; src/data/unit6/lesson8.ts:226
quote: main d6: "Hi! I have cake! 🍰 Are you hungry?" -> accepted "No, thanks. I'm full." ; REVIEW d6: "I'm at the cafe. I have soup and bread. Are you hungry?" -> "No, thanks. I'm full." ; d8 c12: "Hi! I have soup and bread. Are you hungry? 🍲" -> "No, thanks. I'm full."
conflicts with: the same lesson's pool b6_d6_p3 REVIEW and u6d8_c07 REVIEW, where "Are you hungry?" is answered "No, I'm not. I'm full." ; u6d4_c09 / u6d5_c02 "Are you hungry?" -> "Yes, I am."
why illogical (learner's view): the learner was taught that "Are you…?" is answered with "Yes, I am / No, I'm not"; here the question "Are you hungry?" must be answered "No, thanks." (the tiles contain no "not"/"am"), so the same question has two different "correct" answers in the unit. Only the "I have cake!" part makes "thanks" natural.
fix: keep the chat line but add the tile "not" and accept "No, I'm not. I'm full." alongside "No, thanks. I'm full." (or change the question to a real offer already taught, e.g. "I have cake! 🍰 Cake?")   needs new audio: no (text chat)
seen before: no (round 2 fixed only the pool/d8 c07 REVIEW forms to "No, I'm not. I'm full.")

### 6-4  [C small]
card: b6_d4_p4 (POOL REVIEW) and b6_d6 REVIEW/POOL cards ({F:gen} evində)   file: src/data/unit6/pools.ts:145 ; lesson6.ts:160 ; lesson6.ts:189 ; pools.ts:198 ; pools.ts:201
quote: "Səhər {F} işə gedir. {F} deyir: “I'm hungry. Can I have the eggs, please?”" ; "{F:gen} evində axşam yeməyidir." ; "{F:gen} evində tort dadırsan."
conflicts with: Bölmə 4–5 (Tessa is a guest/visitor: "{F} yenə qonaqdır", "{F} {G:dat} qonaq gəlib") and u6d1_c01 / u6d6_c01 where she is a guest at İlora's; round 3 already ruled that "Tessa has no office"
why illogical (learner's view): Tessa is only shown as a visitor in Baku, never with a workplace or a home of her own; "Tessa goes to work" and "dinner at Tessa's home" appear without any preparation.
fix: pools.ts:145 -> "Səhər {F} {G:gen} evindən çıxır." (or "{F} səhər yeməyindədir"); for "Tessanın evində" replace by "{G:gen} evində" (hosts she is known to have) or "kirayə evində"; adapt possessive forms in why/hint   needs new audio: no
seen before: partly (3-9: Tessa has no office)
