# Bölmə 6 — learner's-eye logic findings

### 6-1  [A serious]
card: b6_d3_p4 (POOL)   file: src/data/unit6/pools.ts:103
quote: "I like apples. I like bananas. I don't like lemons." (heard.who=F; why: "alma və banan sevir, limon sevmir")
conflicts with: u6d3_c08 (main) F: "Do you like bananas?" -> F: "No, I don't."
why illogical (learner's view): Tessa said in the same lesson she does not like bananas; in the repeat pool she suddenly likes them.
fix: make Tessa like apples + oranges and dislike bananas: "I like apples. I like oranges. I don't like bananas." (answers: alma Sevir, portağal Sevir, banan Sevmir; fix chips/boxes/variants texts too)   needs new audio: yes

### 6-2  [A serious]
card: b6_d5_p5 (POOL)   file: src/data/unit6/pools.ts:183
quote: "Kafedə {B} deyir: “I'm hungry. I don't like salad.”" (why: "{B} acdır və salat sevmir: sendviç uyğundur")
conflicts with: u6d5_c08 / u6d5_c09 (main) B at the cashier: "Can I have a salad, please?" ... "That's all, thanks."
why illogical (learner's view): In the same lesson Lamir orders a salad at the counter; in the pool he says he does not like salad.
fix: use another person: speaker G (or F): "I'm hungry. I don't like salad." (Tessa/İlora have no salad order in this lesson) or change to "I don't like cheese." with options Sandwich/Cheese...; keep the person consistent in prompt, why, variants   needs new audio: yes

### 6-3  [B medium]
card: b6_d5_p5 (POOL REVIEW)   file: src/data/unit6/pools.ts:183
quote: "Ofisin kafesində {G} deyir: “I'm thirsty. I don't like coffee.”"
conflicts with: u6d2_c08 (main) G: "Me too! Milk?" after F says "No, thanks. I like coffee." (G also likes coffee); also u6d2_c05 G gives you coffee
why illogical (learner's view): İlora agreed "me too" about liking coffee in Bölmə 6 lesson 2; now she does not like coffee. (She likes tea: u6d2_c03, favorite drink tea u6d7_c06 REVIEW.)
fix: change "Me too!" in u6d2_c08 to a neutral line e.g. "Oh, OK! Milk?" (no coffee claim), OR keep "Me too" and change pool to "I don't like milk" with Juice/Tea options. Simplest: u6d5 pool -> "I'm thirsty. I don't like milk." options Water/Milk...; or keep coffee and drop d2 c08 "Me too!"   needs new audio: yes (either way)

### 6-4  [B medium]
card: u6d2_c03 (REVIEW) vs b6_d2_p4 (POOL REVIEW)   file: src/data/unit6/lesson2.ts:62 ; src/data/unit6/pools.ts:70
quote: u6d2_c03 REVIEW: "{B} şirəsini götürüb deyir ... I like juice."  /  b6_d2_p4 REVIEW: "{B} deyir: “I don't like juice. Tea, please.”"
conflicts with: each other (Lamir likes juice vs. does not like juice, same lesson)
why illogical (learner's view): Lamir "likes juice" in one repeat and "doesn't like juice" in another repeat of the same lesson.
fix: change p4 REVIEW to another dislike: B: "I don't like milk. Tea, please." (options çay/süd/şirə -> answer çay unchanged; adjust why/variants "süd sevmir")   needs new audio: yes

### 6-5  [B medium]
card: b6_d2_p4 (POOL)   file: src/data/unit6/pools.ts:70
quote: "{F} deyir: “I don't like milk. Juice, please.”"
conflicts with: u6d2_c08 (main) F: "No, thanks. I like coffee." (answer to G's "Juice?")
why illogical (learner's view): At the same breakfast table Tessa refuses juice and says she likes coffee; in the pool she asks for juice.
fix: change the pool to "I don't like milk. Coffee, please." with options çay/süd/qəhvə, answer qəhvə (or "Tea, please." answer çay)   needs new audio: yes

### 6-6  [B medium]
card: u6d6_c07 (main)   file: src/data/unit6/lesson6.ts:119-120
quote: "{G} nənənin plovunu dadır və {F:dat} deyir."
conflicts with: u6d6_c01 intro: "Nənə şorba və tort bişirib."; u6d6_c02 soup, c09/c10 cake
why illogical (learner's view): The grandmother cooked soup and cake; no plov is on the table anywhere in the lesson.
fix: "{G} nənənin şorbasını dadır və {F:dat} deyir."   needs new audio: no (audio is "Oh, it's delicious!")

### 6-7  [C small]
card: u6d2_c05 (main + REVIEW)   file: src/data/unit6/lesson2.ts:87
quote: rule.answers "No, thanks. I like milk."
conflicts with: situation itself (+ variants0.short "Sevmədiyin şeyi qəbul etmək qəribə səslənir")
why illogical (learner's view): Refusing milk and then giving "I like milk" as the reason makes no sense; the card's own explanations say the reason must fit the answer.
fix: remove "No, thanks. I like milk." from rule.answers (keep "No, thanks. I don't like milk." and "Yes, please. I like milk.")   needs new audio: no

### 6-8  [C small]
card: u6d1_c08 (main)   file: src/data/unit6/lesson1.ts:149
quote: rows2 "Can I have a cup, please?" -> "Sure. Here you go." (from G); prompt "Süfrə hazırdır ... {G} fincanları düzür"
conflicts with: situation itself
why illogical (learner's view): İlora is the host setting the table with cups; it is odd that she asks the guest to give her a cup.
fix: change the row to "Can I have a spoon, please?"-type item with an already taught word, or let G say "Can I have your cup, please?" only after "Is this your cup?" — simplest: replace by "Can I have a pen, please?" is not fitting either; use "Can I have the sugar, please?" is not taught -> keep Can I have a cup but prompt: "{G} fincanları yuyur ..." (G collects cups)   needs new audio: yes if the row text changes

### 6-9  [B medium]
card: u6d1_c10 (main + REVIEW), b6_d1_p1 (POOL + REVIEW)   file: src/data/unit6/lesson1.ts:185 ; src/data/unit6/pools.ts:37
quote: "Sən şirə istəyirsən." (c10) / "Sən su istəyirsən." (REVIEW) / "Sən qəhvə istəyirsən. Nə deyirsən?" (p1) / "Sən su istəyirsən." (p1 REVIEW)
conflicts with: situation itself (red rule 21: the situation hands the answer)
why illogical (learner's view): The learner is told what to want and only translates; it is not a real choice.
fix: drop the sentence "Sən X istəyirsən." and give a closed free choice: "Sən istədiyini seç." (options in chat/choice list: juice/coffee, rule.answers both Coffee, please. / Juice, please.)   needs new audio: no

### 6-10  [B medium]
card: u6d3_c11 (main + REVIEW)   file: src/data/unit6/lesson3.ts:168
quote: "Sən alma istəyirsən. Cavab ver." / REVIEW "Sən banan istəyirsən. Cavab ver." (variants1 "Tapşırıqda nə istədiyin yazılıb — onu seç.")
conflicts with: situation itself
why illogical (learner's view): The prompt gives the content of the answer.
fix: "Hansını istəyirsənsə, onu de." with rule.answers [Apples, please. / Bananas, please.] (REVIEW: Oranges/Bananas)   needs new audio: no

### 6-11  [B medium]
card: u6d4_c10 (main + REVIEW), b6_d4_p2 (POOL REVIEW)   file: src/data/unit6/lesson4.ts:214 ; src/data/unit6/pools.ts:126
quote: "Sən susamısan, su istəyirsən. Su istə və susadığını de." (c10 main + REVIEW) / "Sən pendir istəyirsən. Nə deyirsən?" (p2 REVIEW)
conflicts with: situation itself (answer handed)
why illogical (learner's view): The learner is told "you want water" and answers "Water, please."
fix: c10: "Sən susamısan. İkisindən birini seç və susadığını de." rule.answers add [Juice, please. I'm thirsty.] etc; p2 REVIEW: let learner choose bread or cheese (two accepted)   needs new audio: no

### 6-12  [B medium]
card: u6d5_c03 (main + REVIEW), u6d5_c12 (main + REVIEW)   file: src/data/unit6/lesson5.ts:78 ; src/data/unit6/lesson5.ts:192
quote: "Sən sendviç istəyirsən. Nəzakətlə necə istəyirsən?" / "Qəhvə istəyirsən." / "İndi bir salat da istəyirsən. Salat istə." / "Sən bir sendviç də istəyirsən. Sendviç istə."
conflicts with: situation itself
why illogical (learner's view): The prompt names exactly the item that the answer repeats (pure translation).
fix: c03 choice: "İşçi menyunu qoyur. Nəzakətlə bir şey istə." (options keep structure with sandwich/coffee); c12: "Bir şey də istəyirsən. Menyudan seç və istə." (accept salad/sandwich/tea)   needs new audio: no

### 6-13  [B medium]
card: u6d8_c04 (main + REVIEW), u6d8_c06 (main + REVIEW), u6x_c02, u6d8_c11 ok   file: src/data/unit6/lesson8.ts:82 ; src/data/unit6/exam.ts:45
quote: "Sən çay istəyirsən. Cavab ver." / "Sən şirə istəyirsən." / "Sən acsan, bir sendviç də istəyirsən." / "Sən bir salat da istəyirsən." / exam c02 "Sən qəhvə istəyirsən. Cavab ver."
conflicts with: situation itself (answer handed)
why illogical (learner's view): the end-of-unit conversation (and the exam) should test free choice but the prompt dictates the item.
fix: remove the dictated item; "Seç və cavab ver." and accept all items offered in the audio (Tea/Coffee ; Juice/Water)   needs new audio: no

### 6-14  [C small]
card: u6d3_c10 (REVIEW), u6d3_c09 (main + REVIEW), u6d3_c11 REVIEW, b6_d3_p1 (POOL)   file: src/data/unit6/lesson3.ts:137 ; :151 ; src/data/unit6/pools.ts:88
quote: c10 REVIEW "Sən banan sevmirsən." vs c09 main row "Do you like bananas?" -> "Yes, I do."; c09 REVIEW "Do you like oranges?" -> "No, I don't." vs b6_d3_p1 "Mağazada meyvə alırsan ... “Portağal sevirəm.”"
conflicts with: each other (the learner's own tastes flip inside one lesson)
why illogical (learner's view): The learner "likes bananas" in one card and "does not like bananas" / "does not like oranges" in the next.
fix: fix the learner's tastes for the lesson: likes apples, bananas, oranges?; dislikes lemons only (c10 main already). Change c10 REVIEW to "Sən limon sevmirsən" with "Do you like lemons?" and c09 REVIEW row to "Do you like lemons? No, I don't."   needs new audio: yes for the changed chat line only if voiced (chat lines are text)

### 6-15  [C small]
card: b6_d2_p2 (POOL)   file: src/data/unit6/pools.ts:60
quote: "{F} sənə şəkər təklif edir. Sən demək istəyirsən: “Şəkər sevmirəm.”"
conflicts with: u6d2_c09 (main + REVIEW) "Sən şəkər sevirsən." ; b6_d2_p3 REVIEW "Sugar?" -> "Yes, please."
why illogical (learner's view): The learner likes sugar in the lesson but "does not like sugar" in the pool.
fix: "Süd sevmirəm." / "I don't like milk." (consistent with c05, c08)   needs new audio: no

### 6-16  [B medium]
card: b6_d7_p3 (POOL REVIEW)   file: src/data/unit6/pools.ts:223
quote: rows "Do you like pizza?" -> "No, I don't." ; "What's your favorite food?" -> "My favorite food is cake." ; "What's your favorite drink?" -> "My favorite drink is water."
conflicts with: u6d7_c07 REVIEW "Sən ən çox pizzanı sevirsən."; u6d7_c08 REVIEW "Sən pizzanı sevirsən."; b6_d7_p1 "Sən ən çox pizzanı sevirsən."; b6_d7_p4 pizza; main c07 coffee, c09 pizza
why illogical (learner's view): The learner's favorite food is pizza all through the lesson, then suddenly pizza is disliked and cake is the favorite.
fix: rows -> "Do you like pizza?" "Yes, I do." ; "My favorite food is pizza." ; "My favorite drink is coffee."   needs new audio: no

### 6-17  [C small]
card: b6_d7_p4 (POOL REVIEW)   file: src/data/unit6/pools.ts:228
quote: chat.reply "Me too! 🍵" (B) after the learner's "My favorite drink is tea."
conflicts with: u6d7_c06 REVIEW "{B} ən çox qəhvəni sevir." ("My favorite drink is coffee."); u6d7_c02 REVIEW B "I have coffee"
why illogical (learner's view): Lamir's favorite drink is coffee, yet he answers "Me too!" to tea.
fix: chat.reply "Oh, nice! 🍵"   needs new audio: no

### 6-18  [C small]
card: u6d7_c08 (REVIEW)   file: src/data/unit6/lesson7.ts:166
quote: thread.replies "Great! 😄 / Cake! 🍰" (Lamir's favorite food)
conflicts with: u6d8_c13 REVIEW thread.replies "Great! 😄 / Soup! 🍲" (Lamir's favorite food) file: src/data/unit6/lesson8.ts:244
why illogical (learner's view): Lamir's favorite food is cake in one chat and soup in another.
fix: change u6d8_c13 REVIEW reply to "Cake! 🍰"   needs new audio: no

### 6-19  [C small]
card: u6d2_c10 (main)   file: src/data/unit6/lesson2.ts:161
quote: "{B} hələ kafedədir, sənə şirə alıb. O sənə yazır. Sən şirə sevirsən." chat: "Hi! I'm at the cafe. Do you like juice?"
conflicts with: situation itself
why illogical (learner's view): He already bought you juice, then asks if you like juice; and the prompt tells you the answer.
fix: "{B} hələ kafedədir, sənə içki almaq istəyir. O sənə yazır." and let the learner choose yes/no (accept both)   needs new audio: no

### 6-20  [C small]
card: u6d4_c08 (main)   file: src/data/unit6/lesson4.ts:181 ; src/data/screens/unit6.ts:70
quote: "Kafedəsən. İşçi sənə bir şey təklif edir." (audio "Cheese?")
conflicts with: u6d4_c01 intro "Günortadır. Bazardan {G:gen} evinə qayıtmısınız ... {G} mətbəxdə süfrə açır." (all other c02–c07, c10 are at İlora's home)
why illogical (learner's view): In the middle of lunch at İlora's home you are suddenly in a café with a waiter.
fix: "{G:gen} evindəsən. {G} süfrədə sənə bir şey təklif edir." (who=G instead of Ofisiant; the audio voice must change to İlora -> speaker G)   needs new audio: yes

### 6-21  [C small]
card: u6d1_c02 (main), u6d3_c10, u6d4_c09 hints   file: src/data/unit6/lesson1.ts:86 ; lesson3.ts:151 ; lesson4.ts:193
quote: u6d1_c02 hint "Əvvəl “hə, məndədir” — Yes, I do. Sonra verəndə deyilən ifadə." ; u6d3_c10 hint "“Yox” cavabında don’t gəlir." ; u6d4_c09 hint "Qısa cavabda am gəlir, sonra “acmışam”."
conflicts with: red rule "hints never give the answer"
why illogical (learner's view): The hint spells out the answer (Yes, I do. / don't / am).
fix: u6d1_c02: "Əvvəl nəyisə soruşana “hə, məndədir” de, sonra əşyanı ver." ; u6d3_c10: "Sual Do ilə başlayır. Cavabda hansı köməkçi söz gəlir?" ; u6d4_c09: "Sual Are ilə başlayır. Cavab da həmin sözlə başlayır."   needs new audio: no

### 6-22  [C small]
card: u6x_c02 (exam)   file: src/data/unit6/exam.ts:45
quote: "Səhər ofisdə {F} içki hazırlayır və səndən soruşur."
conflicts with: situation itself / facts of the story: Tessa is the American friend met in cafe/İlora's home; office drinks are made by Lamir/İlora in all other cards (u6d1_c06 REVIEW B, u6d2_c07 REVIEW G)
why illogical (learner's view): Tessa is never shown as an office person.
fix: "Səhər ofisdə {B} içki hazırlayır..." with speaker B (voice Lamir)   needs new audio: yes

### 6-23  [C small]
card: u6d6_c10 (REVIEW), b6_d6 (see)   file: src/data/unit6/lesson6.ts:167 (review block)
quote: "Restoranda {B} və {G} şam yeməyindədir." rows0 "Soup?" from B; rows3 "More soup?" from B
conflicts with: situation itself
why illogical (learner's view): At a restaurant a guest (Lamir) offers his companion soup and "More soup?" — that is the waiter's/host's role.
fix: "{B:gen} evində {B} və {G} şam yeməyindədir." (B cooked: matches u6d8_c08 REVIEW)   needs new audio: no

### 6-24  [C small]
card: u6d7_c10 (main)   file: src/data/unit6/lesson7.ts:211
quote: rows1 "My favorite food is pizza. And you?" -> F "Pizza! I like pizza." -> "Me too!"
conflicts with: u6d7_c06 (main) F in the group chat: "My favorite food is pizza! 🍕 What's your favorite food, İlora?"
why illogical (learner's view): Tessa announced "pizza" two cards earlier; asking "And you?" back and hearing "Pizza!" as news is odd.
fix: change the learner's answer in c10 to "My favorite food is cake. And you?" -> F "Pizza! I like pizza." ... "Me too!" no longer fits; use F: "Cake! I like cake." ; "Me too!"   needs new audio: yes (F voice row)

### 6-25  [C small]
card: b6_d2_p3 (POOL REVIEW)   file: src/data/unit6/pools.ts:65
quote: "Ofisdə {B} qəhvə hazırlayır və səndən soruşur." rows2 "Coffee or juice?" -> "Coffee, please."
conflicts with: situation itself
why illogical (learner's view): He is already preparing coffee but asks "Coffee or juice?"
fix: "Ofisdə {B} içki hazırlayır və səndən soruşur."   needs new audio: no
