# Bölmə 6 — third-round learner's-eye logic audit

### 6-1  [B medium]
card: u6x_c16 (exam, main)   file: src/data/unit6/exam.ts:195-197
quote: prompt "Axşam evdəsən. Telefonunda üç mesaj var: {F}, {B} və {G} yazıb." rows2 en="More soup?" az="No, thanks. I'm full." from=G
conflicts with: situation itself (message screen vs. an offer that only works face to face)
why illogical (learner's view): İlora cannot offer "More soup?" by text to someone who is at home with no soup; "I'm full" has nothing to refer to. Offer of food = speech, message = writing.
fix: change the G row to a real message, e.g. en="Are you hungry?" az="No, I'm not. I'm full." and replace the extra "Yes, I am." by "I'm too!" (otherwise "Yes, I am." fits too).   needs new audio: yes (G line text changes; or no if chat lines are text-only)
seen before: no

### 6-2  [C small]
card: u6d1_c02 (main)   file: src/data/unit6/lesson1.ts:82 (intro) and :91 (task)
quote: intro "Sən və {F} {G:gen} evinə səhər yeməyinə gəlmisiniz." / c02 "{F} {G:gen} qapısında səni görür."
conflicts with: u6d1_c01 intro (you and Tessa arrived together)
why illogical (learner's view): If both came together, Tessa does not "see you at İlora's door" and then ask whether you have her pen as if meeting.
fix: "{F} {G:gen} qapısında sənə yaxınlaşır." (or "...qapısında dayanıb səndən soruşur.")   needs new audio: no
seen before: no

### 6-3  [C small]
card: u6d1_c10 (main) + u6d2_c10 (main)   file: src/data/unit6/lesson1.ts:190 ; src/data/unit6/lesson2.ts:162-163
quote: d1 "{B} kafedədir və sənə içki almaq istəyir." chat "Hi! I'm at the cafe. Coffee or juice?" / d2 "{B} hələ kafedədir, sənə içki almaq istəyir." chat "Hi! I'm at the cafe. Do you like juice?"
conflicts with: each other + d1/d2 intro (you are at İlora's breakfast table with coffee/tea in front of you)
why illogical (learner's view): Lamir already asked "Coffee or juice?" and got an answer in d1; in d2 he is "still at the cafe" and asks again whether you like juice. Also he wants to buy a drink for someone sitting at another house at breakfast.
fix: d2 c10 prompt "{B} sənə yenə yazır, o hələ kafedədir. O soruşur..." and change the chat line to a new question that does not repeat d1 (e.g. "Do you like tea?" — Lamir buys tea), or add in d1 "Səhər yeməyindən sonra, kafedəki {B} sənə yazır." so the drink is for later.   needs new audio: no (chat text)
seen before: partly (2-19 touched d2 c10 "already bought juice"); the repeat of the d1 offer is still in the data.

### 6-4  [C small]
card: b6_d3_p1 (POOL REVIEW)   file: src/data/unit6/pools.ts:91
quote: "Kafedə limonlu çay içirsən. {B:dat} demək istəyirsən: “Limon sevirəm.”" (answer "I like lemons.")
conflicts with: u6d3_c10 (main + REVIEW) "Sən limon sevmirsən." ; u6d3_c09 REVIEW "Do you like lemons?" -> "No, I don't."
why illogical (learner's view): Two cards ago (after the round-2 change) the learner dislikes lemons everywhere in the lesson; the repeat pool says the learner likes lemons and drinks lemon tea.
fix: change the pool review to another fruit the learner likes (e.g. "Kafedə meyvə şirəsi içirsən... “Alma sevirəm.” -> I like apples.") with options/why/variants updated.   needs new audio: no
seen before: no (round 2 fixed c10/c09 REVIEW to lemons, which created this mismatch; round-2 6-14 is about bananas/oranges)

### 6-5  [C small]
card: u6d8_c07 (REVIEW) vs b6_d3_p1 (POOL main) / u6x_c08 (exam)   file: src/data/unit6/lesson8.ts:149 ; src/data/unit6/pools.ts:89 ; src/data/unit6/exam.ts:107
quote: d8 c07 REVIEW rows "Do you like oranges?" az "No, I don't." / d3 p1 "Mağazada meyvə alırsan. {F:dat} demək istəyirsən: “Portağal sevirəm.”"
conflicts with: each other (the learner's taste for oranges)
why illogical (learner's view): In d3 the learner says "I like oranges"; in the Bölmə-conversation review the same learner says "No, I don't" to oranges. (exam c08 leaves it free, so it is fine.)
fix: in d8 c07 REVIEW use lemons: rows2 "Do you like lemons?" -> "No, I don't." (learner dislikes lemons everywhere else; "lemons" was taught in d3).   needs new audio: yes if the G row is voiced
seen before: no

### 6-6  [C small]
card: b6_d7_p4 (POOL REVIEW) vs u6d7_c07 (main) / u6d7_c09 / u6d7_c10 REVIEW   file: src/data/unit6/pools.ts:237 ; src/data/unit6/lesson7.ts:150
quote: p4 REVIEW "Ən sevdiyin içki çaydır. {B:dat} cavab yaz." (My favorite drink is tea.) / c07 "Sən ən çox qəhvəni sevirsən." ; c09 rows "My favorite drink is coffee."; c10 REVIEW "My favorite drink is coffee. And you?"
conflicts with: the learner's favorite drink stated as coffee in c07, c09, c10 REVIEW
why illogical (learner's view): The same learner's favorite drink flips from coffee to tea inside one lesson (the repeat pool).
fix: p4 REVIEW prompt "Ən sevdiyin içki qəhvədir." with tiles/answer "My favorite drink is coffee." (chat.reply "Oh, nice! ☕"); keep Lamir's reply unchanged.   needs new audio: no (Lamir question unchanged, reply is text)
seen before: no (round-2 6-16/6-17 touched other p3/p4 rows)

### 6-7  [C small]
card: u6d8_c04 (main + REVIEW) -> u6d8_c06 (main)   file: src/data/unit6/lesson8.ts:85 ; :121
quote: c04 "Kassada işçi səndən soruşur. İkisindən birini seç və cavab ver." (Coffee or tea?) / c06 "İşçi çayını verir və soruşur. Sən acsan, bir şey də istəyirsən."
conflicts with: u6d8_c04 (the learner may have chosen "Coffee, please.")
why illogical (learner's view): After round 2 made c04 a free choice, a learner who answered "Coffee, please." is then handed "çayını" (tea) in c06.
fix: c06 prompt "İşçi içkini verir və soruşur." (REVIEW already neutral "qəhvəni" -> use "içkini" too since c04 REVIEW is water/juice).   needs new audio: no
seen before: no (created by the round-2 free-choice fix, 2-13)

### 6-8  [C small]
card: u6d5_c02 (main)   file: src/data/unit6/lesson5.ts:62
quote: "Dil kafesində masaya oturursan. Kafe işçisi soruşur. Sən çox acsan. Cavab ver." (intro: "Günortadan sonradır")
conflicts with: u6d4_c10 "Yeməkdən sonra {F} içki tökür..." (the lunch at İlora's just ended in d4)
why illogical (learner's view): Right after a full lunch the learner is "çox ac" again in the same afternoon, with no time gap said.
fix: intro d5 subtitle "Axşama yaxındır, dil kafesindəsən." (or "Ertəsi gün günorta") so the hunger is believable.   needs new audio: no
seen before: no

### 6-9  [C small]
card: u6x_c02 (exam) and u6d3_c08 (REVIEW)   file: src/data/unit6/exam.ts:47 ; src/data/unit6/lesson3.ts:130
quote: exam "Səhər ofisdə {F} içki hazırlayır və səndən soruşur." / d3 c08 REVIEW "Ofisdə {B} {F:gen} masasındakı meyvəni görür."
conflicts with: situation itself (Tessa is the American friend met through İlora; nothing in Bölmə 4-6 makes her a colleague with a desk in the learner's office; all other office cards use Lamir/İlora)
why illogical (learner's view): Tessa suddenly has an office, a desk and prepares the office drinks.
fix: exam c02 -> speaker B, "{B} içki hazırlayır" (voice Lamir); d3 c08 REVIEW -> "Ofisdə {B} {G:gen} masasındakı meyvəni görür." with F rows -> G.   needs new audio: yes (exam c02 voice; c08 REVIEW rows from F)
seen before: yes (2-22 for the exam card; marked "refuted, unchanged" — problem still in data); d3 c08 REVIEW is new.

### 6-10  [C small]
card: b6_d2_p3 (POOL main), b6_d4_p3 (POOL REVIEW)   file: src/data/unit6/pools.ts:66-67 ; :133-135
quote: d2 p3 "Axşam {G} sənə çay dəvəti yazır." rows "Milk?" -> "No, thanks." / d4 p3 REVIEW "{F} kafedən sənə mesajlar yazır." rows "Bread?" -> "Yes, please."
conflicts with: situation itself (message screen, but the offer "Milk?" / "Bread?" is a face-to-face act)
why illogical (learner's view): A friend elsewhere cannot offer milk or bread by text and expect "No, thanks." / "Yes, please."
fix: d2 p3: replace "Milk?" by "Do you like milk?" -> "No, I don't." (extra "Yes, I am." stays wrong); d4 p3 REVIEW: replace "Bread?" by "Are you hungry?" is already row0, so use "Bread or cheese?" -> "Cheese, please."   needs new audio: no
seen before: no
