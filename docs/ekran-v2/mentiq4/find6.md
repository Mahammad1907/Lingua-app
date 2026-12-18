# Bölmə 6 — fourth-round learner's-eye logic audit

### 6-1  [B medium]
card: b6_d5_p4 (POOL REVIEW) vs b6_d5_p5 (POOL main)   file: src/data/unit6/pools.ts:174-180 (p4 REVIEW, SHEET_B / ORDER_B) ; src/data/unit6/pools.ts:184-186 (p5)
quote: p4 REVIEW: "Hava limanının kafesində {F} sifariş verir." audio "Can I have a salad, please? Tea, please. That's all, thanks." (answer "çay, salat")  /  p5 main: "Kafedə {F} deyir: “I'm hungry. I don't like salad.”" (why "{F} acdır və salat sevmir")
conflicts with: each other (both Tessa, same pool of lesson 5)
why illogical (learner's view): In one repeat card Tessa orders a salad herself; in the next she says she does not like salad. The round-2 fix for the old Lamir/salad clash moved the "no salad" fact to Tessa and created a new clash with her own salad order.
fix: in p5 change the disliked food to something Tessa never orders, e.g. "I'm hungry. I don't like cheese." with options Sandwich/Cheese/Coffee/Juice (answer Sandwich), or make p4 REVIEW order "Can I have a sandwich, please? Tea, please." (answer çay, sendviç).   needs new audio: yes
seen before: partly - round 2 (2-6-2) flagged the same p5 salad line with Lamir; the fix (speaker F) is what created this new conflict. NEW.

### 6-2  [B medium]
card: u6d4_c08 (REVIEW), u6d4_c10 (main + REVIEW)   file: src/data/unit6/lesson4.ts:26 (amMistakes, short text `Acam — I’m ${word}; have yox.`) and lesson4.ts:25 (`${word} “ac/susuz” deməkdir`)
quote: u6d4_c08 REVIEW variants9.short "Acam — I’m thirsty; have yox." ; u6d4_c10 variants1.short "Acam — I’m thirsty; have yox." (same in REVIEW) ; u6d4_c08 REVIEW variants8.explain "thirsty “ac/susuz” deməkdir" ; u6d4_c03 / c07 / c08 / c09 "hungry “ac/susuz” deməkdir"
conflicts with: u6d4_c02 word card "hungry — ac" / u6d4_c04 "thirsty — susuz"
why illogical (learner's view): After a wrong answer about thirst the feedback says "Acam" (I am hungry) = "I'm thirsty", and says hungry means "ac/susuz" (hungry/thirsty). The learner was just taught hungry = ac, thirsty = susuz, so the feedback states a wrong fact.
fix: make the template word-aware: "Susamışam — I’m thirsty; have yox." for thirsty and "Acam — I’m hungry; have yox." for hungry; in the reason use `hungry “ac” deməkdir` / `thirsty “susuz” deməkdir`.   needs new audio: no
seen before: no (pools.ts:125 already has the correct "Susamışam — I’m thirsty"; the template line was never fixed).

### 6-3  [C small]
card: u6d5_c12 (main)   file: src/data/unit6/lesson5.ts:195
quote: "Bir az sonra işçi yenə masana gəlir və soruşur. Bir şey də istəyirsən. Menyudan seç və istə." choices=[salad / sandwich]; answers "Can I have a sandwich, please?"
conflicts with: u6d5_c03 (main) "Can I have a sandwich, please?" and u6d5_c07 (main) "İşçi sənin sendviçini gətirir ... Sənə başqa heç nə lazım deyil" -> "That's all, thanks."
why illogical (learner's view): The sandwich was already ordered and served in this lesson (and the learner said "That's all"); now one of the two choices for "something more" is the same sandwich again.
fix: make the second item different from the first order, e.g. choices [salad / cake] (or prompt "Bir az sonra ... qəhvə də istəyirsən", answers "Can I have a coffee, please?"); keep REVIEW as is (coffee then sandwich/salad is fine).   needs new audio: no (Can I have a salad/ a cake - cake may need recording)
seen before: no.

### 6-4  [C small]
card: u6d7_c10 (main)   file: src/data/unit6/lesson7.ts:211-213
quote: rows "My favorite food is pizza. And you?" (me) -> F "Pizza! I like pizza." -> "Me too!"
conflicts with: the learner's own row 2 in the same card
why illogical (learner's view): The learner has just said his own favorite is pizza; Tessa answers "Pizza! I like pizza." and the learner replies "Me too!" - there is nothing left to agree with, the learner said it first.
fix: let the learner's row be "My favorite food is cake. And you?" with F "Pizza! I like pizza." and last row "Me too!" removed/replaced by "Oh, nice!"; or keep pizza for both and make the last row "Oh, nice!" (from F is not needed).   needs new audio: yes (if F row changes)
seen before: round 2 (2-6-24) raised a different angle (Tessa had said pizza earlier) and refuted it. The new reason here is the learner's own "Me too!" after his own pizza answer; round 2's refutation does not cover it.

### 6-5  [C small]
card: u6d2_c07 (main)   file: src/data/screens/unit6.ts:37
quote: "{F:dat} qəhvə hazırlayırsan.\nSüd qatmazdan əvvəl onun zövqünü soruş."
conflicts with: u6d2_c01 intro "{F} qəhvəsini içir, {G} süd və şəkər gətirir." and u6d2_c09 "{F} qəhvəsinə şəkər qoyur"
why illogical (learner's view): The intro and c09 show Tessa already has her coffee and is drinking/sugaring it; c07 has the learner making her coffee and asking about milk as if she had none yet.
fix: "{F:dat} ikinci fincan qəhvə hazırlayırsan." or "{F:dat} qəhvəsinə süd əlavə etmək istəyirsən. Əvvəl onun zövqünü soruş."   needs new audio: no
seen before: no.
