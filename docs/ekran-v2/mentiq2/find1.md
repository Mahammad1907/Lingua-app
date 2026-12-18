### 1-1  [B medium]
card: d4_c05 (main + REVIEW)   file: src/data/screens/unit1.ts:157-190 (waiter entry line 168)
quote: "Kim özünü yaxşı hiss etmir? Dinlə və çayı ona ver." / people0.label=Ofisiant, line="I'm fine, thanks." / give.thanks=Thanks!  (REVIEW: "…suyu ona ver", options [{B} / Ofisiant / {G}])
conflicts with: situation itself (the waiter is the one who serves tea/water)
why illogical (learner's view): The learner hands tea/water TO the café waiter, who says "Thanks!" — a waiter is a server, not a guest being served. A learner who has seen the café waiter elsewhere finds this backwards.
fix: Replace "Ofisiant" by a seated guest (e.g. "Qonşu masadakı kişi" / "Kişi qonaq"), keep voice strangerM and the line. Prompt can stay "çayı ona ver".   needs new audio: no (same voice/line)

### 1-2  [B medium]
card: d6_c13 (main)   file: src/data/unit1/lesson6.ts:155 (and src/data/screens/unit1.ts:225)
quote: "Kafedə ofisiant sənə kömək etdi, adını bilmirsən. Diqqətini çək və adını soruş." (reply "My name is Ali.")
conflicts with: d4_c12 "Kafedə yeni ofisiantla indicə adlarınızı dediniz."
why illogical (learner's view): In Lesson 4 the learner and the café waiter have just exchanged names ("adlarınızı dediniz"); in Lesson 6 the café waiter's name is again unknown. Also his name "Ali" is already the name of a party guest (d4_c02), a gym member (d4_c07 REVIEW), a new classmate/neighbour (d2_p3).
fix: Make d6_c13 a different place/person ("Kafedə yanaşı oturan qonşu masadakı qız sənə kömək etdi" or "Kitabxanadakı işçi") and give the reply another name; or change d4_c12 to "Kafedə yeni ofisiantla indicə salamlaşdınız" (no names exchanged).   needs new audio: yes if the reply name changes (reply line), no if only d4_c12 prompt text changes

### 1-3  [B medium]
card: d3_c12 / d5_c09 / d5_c10 / d5_c08 REVIEW / d5_p2 POOL REVIEW / d1_p2 POOL REVIEW / d2_p3 POOL REVIEW   file: src/data/unit1/lesson3.ts:159; lesson5.ts:112,124-125,105; pools.ts:91,42,19
quote: d3_c12 partner="Qonşu qız" lines0.from=G; d5_c09 partner="Qonşu qız" from=G "Hi! How are you?"; d5_c10 "Qonşun yazır ki, yerə saldığın açarı tapıb." partner="Qonşu oğlan" from=B; d5_c08 REVIEW "Qonşun təşəkkür etdi." gap.speaker=G; d2_p3 REVIEW "Qonşu oğlan danışır." audio "My name is Ali."
conflicts with: src/data/screens/unit1.ts:210 (owner 18 Dec: "The neighbour is Nora now (one face, one person)"; d4_c09 partner=Nora)
why illogical (learner's view): The neighbour is a girl (Nora) in one card, a girl with İlora's face/voice (from=G) in others, and a boy (B / "Ali") in others. The learner cannot build one neighbour.
fix: Decide: neighbour = Nora. Change "Qonşu oğlan" cards (d5_c10, d2_p3 REVIEW) to "Qonşu qız"/Nora or to "Yoldaş"; for "Qonşu qız" cards (d3_c12, d5_c09, d5_p2 REVIEW) use Nora's face/voice instead of G, or rename partner to "Kurs yoldaşı".   needs new audio: only for d2_p3 REVIEW if the voice changes (audio "My name is Ali" is a boy); d5_c08 REVIEW if voice changes

### 1-4  [B medium]
card: d2_p3 POOL, d2_p3 POOL REVIEW, d6_c13   file: src/data/unit1/pools.ts:41,43; lesson6.ts:155; src/data/screens/unit1.ts:87,106
quote: POOL "Yeni yoldaşın danışır." audio "Hello! I'm Ali."; POOL REVIEW "Qonşu oğlan danışır." audio "My name is Ali."; d6_c13 reply "My name is Ali."; d4_c02 guest "Ali"; d4_c07 REVIEW "Ali: Hello! How are you?" (gym chat)
conflicts with: each other (Ali = new classmate, neighbour, party guest, gym member, café waiter)
why illogical (learner's view): "Ali" introduces himself as a stranger again and again, in different roles; the learner has already met an Ali (d4_c02 guest) before the waiter/neighbour Ali say "My name is Ali".
fix: Give pool/waiter characters other names (e.g. d2_p3 audio "I'm Samir", waiter "Elnur"), keep Ali only for the party guest/gym friend.   needs new audio: yes (pool audio lines and d6_c13 reply)

### 1-5  [C small]
card: d5_c08 (REVIEW)   file: src/data/unit1/lesson5.ts:105
quote: "Qonşun təşəkkür etdi. Cavabında hansı söz çatmır?" gap.speaker=G gap.before="You're"
conflicts with: situation itself
why illogical (learner's view): The learner is the one who answers, but the gap sentence "You're ___" is played/shown as İlora speaking; the neighbour who thanked is not İlora's role.
fix: Change speaker to the answering person's voice neutral (no speaker) or reword: "Qız sənə təşəkkür etdi. Sən cavab verirsən…" and remove gap.speaker=G.   needs new audio: no

### 1-6  [C small]
card: d1_c09 (main + REVIEW)   file: src/data/lesson1Design.ts:192
quote: "{B} görüşü bitirib gedir, amma “Hello!” deyir. Onun yerinə uyğun sağollaşma yaz." / REVIEW "{B} qonaqlıqdan gedir, amma “Hi!” deyir."
conflicts with: situation itself (face to face = speech, but screen is "write")
why illogical (learner's view): B is physically leaving and speaking; the learner is asked to WRITE what B should have said — no message channel exists in the situation.
fix: Add "mesajda": "{B} görüşdən sonra mesajda “Hello!” yazır. Ona uyğun sağollaşma yaz." (REVIEW likewise "qonaqlıqdan evə çatıb, mesajda “Hi!” yazır").   needs new audio: no

### 1-7  [C small]
card: d4_c12 (main + REVIEW)   file: src/data/screens/unit1.ts:57-78 (why line 62; role cards 225-226)
quote: why="Tanışlığa cavab verdin, halını dedin və sağollaşdın." ; role name="Ofisiant" mood="Əhvalın: 😊" reason="Dərsə tələsirsən ⏰" / "Avtobusa tələsirsən ⏰"
conflicts with: prompt (only meet + feeling are asked first); role card labelled "Ofisiant"
why illogical (learner's view): The card titled "Ofisiant" says "Dərsə tələsirsən" — reads as the waiter rushing to class; also the prompt never mentions leaving, and the waiter (who "tələsir") is the café worker.
fix: Role card name = "Sən" (learner), or reason "Ofisiant sifarişlə məşğuldur; sən dərsə tələsirsən ⏰".   needs new audio: no

### 1-8  [C small]
card: d8_c10 (REVIEW)   file: src/data/unit1/lesson8.ts:147
quote: "Ertəsi gün {g} yenə soruşur. Salam ver, halını de və onu da soruş."
conflicts with: lesson intro d8_c01 "Ziyafətdə hamı ilə tanış olursan." (the whole lesson is one party)
why illogical (learner's view): Inside the party lesson a card jumps to "next day"; "Ertəsi gün … yenə" does not fit "Ziyafət", and G "yenə soruşur" while the greeting is first-time in the main card.
fix: "Ziyafətdə {g} səni yenə görür. Salam ver, halını de və onu da soruş."   needs new audio: no

### 1-9  [C small]
card: d8_c12 (main) vs d4_c02 (main/REVIEW)   file: src/data/unit1/lesson8.ts:175; src/data/screens/unit1.ts:86,105
quote: d8_c12 "Ziyafət sənin evindədir və bitir. {G} deyir: “Thank you! Bye!”" ; d4_c02 "{G} qonaqlara qeyd yazıb. … Ziyafət bitir. {G} qonaqlara yenə qeyd yazıb."
conflicts with: each other
why illogical (learner's view): In Lesson 4 İlora arranges the party (writes the guests' cards); in Lesson 8 the party is the learner's own and İlora is the guest who thanks the host.
fix: d4_c02 → "Qonaqlıqda {G} qonaqlara qeyd yazıb" no ownership issue is implied, or d8_c12 → "{G}-nin ziyafəti bitir… {G} deyir: “Thank you! Bye!” → learner as guest cannot say 'You're welcome'". Simplest: d4_c02 "Siz birlikdə qonaqlıq hazırlayırsınız. {G} qonaqlara qeyd yazıb."   needs new audio: no

### 1-10  [C small]
card: d6_c09 (main + REVIEW)   file: src/data/unit1/lesson6.ts:111-116
quote: "Sənə kömək edən qızın adını bilmirsən. Sözlərdən nəzakətli sual qur." partner="Otelin resepsiyası"; REVIEW partner="Kömək edən oğlan"
conflicts with: situation itself / d6_c03 note "tanımadığın adamı səsləyəndə deyilir" (spoken call-out)
why illogical (learner's view): A girl who helped you is a hotel reception chat — no hotel was mentioned in the course; "Excuse me" is a spoken attention-getter but here it is typed to someone whose chat contact you do not have.
fix: partner="Kömək edən qız" (like REVIEW) and prompt "Sənə kömək edən qıza mesaj yazırsan, adını bilmirsən."   needs new audio: no

### 1-11  [C small]
card: d3_c09 (REVIEW)   file: src/data/unit1/lesson3.ts:121
quote: "İdman zalından tanış oğlan mesajda soruşur: “Hello! What’s your name?”"
conflicts with: situation itself
why illogical (learner's view): A boy you already know from the gym asks you "What's your name?" — acquaintances know each other's name.
fix: "İdman zalında gördüyün oğlan mesajda soruşur…" (no "tanış").   needs new audio: no

### 1-12  [C small]
card: d8_c03 (main)   file: src/data/unit1/lesson8.ts:41
quote: "Ziyafətdə oğlan sənə nəsə deyir. Necə cavab verərsən?" audio "Nice to meet you!"
conflicts with: d3_c06 note "Adları deyəndən sonra deyilir."
why illogical (learner's view): The boy says "Nice to meet you!" with no earlier introduction in the scene, although the course taught that it comes after names.
fix: "Ziyafətdə oğlan adını dedi və sənə deyir:" (introduce the name first in the prompt).   needs new audio: no
