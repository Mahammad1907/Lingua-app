# Bölmə 5 — learner's-eye logic findings

### 5-1  [A serious]
card: u5d8_c09 (main)   file: src/data/unit5/lesson8.ts:213
quote: "{G} {F:abl} şarj cihazı istəyir. {F:gen} şarj cihazı yoxdur." / why: "{F:gen} şarj cihazı yoxdur: Sorry, I don't have a charger." / dialog gap.speaker=F
conflicts with: u5d6_c11 (main) rows2 from F: "I have a charger. Here you go." and u5d6_c13 (main): "{F} sabah sənə gələcək, onun şarj cihazı var."
why illogical (learner's view): In Bölmə 5 lesson 6 Tessa is the one who HAS a charger (she lends it to Lamir, and the learner is told she has one). In the final lesson she suddenly has none.
fix: swap roles in u5d8_c09: "{G} {B:abl} şarj cihazı istəyir. {B:gen} şarj cihazı yoxdur." (gap.speaker=B, why/variants: {B:gen}), or use another object Tessa lacks (e.g. "Can I have a book, please?" / "Sorry, I don't have a book.")   needs new audio: yes (speaker/voice of the reply line changes; if the item changes, also the dialog line)

### 5-2  [B medium]
card: u5d8_c08 (REVIEW)   file: src/data/unit5/lesson8.ts:207
quote: "Telefonunun enerjisi bitir. {B:gen} şarj cihazı var. {B:abl} nəzakətlə şarj cihazı istə."
conflicts with: u5d6_c01 (main) "{B:gen} telefonunun şarjı bitir" + u5d6_c11: B himself asks for a charger because he has none and G has none.
why illogical (learner's view): Lamir is the one with no charger in the story; here he has one and lends it.
fix: replace B by F ("{F:gen} şarj cihazı var. {F:abl} …", speaker F, audio "Hi!") — Tessa has a charger in the main story.   needs new audio: yes (speaker voice)

### 5-3  [B medium]
card: u5d6_c10 (main)   file: src/data/unit5/lesson6.ts:162 (context :75)
quote: "Dərsdə {G} səndən dəftər istəyir. Sənin iki dəftərin var."
conflicts with: u5d6_c01 "Sənin qələmin yoxdur" and u5d6_c04 "Dərs başlayır, çantan evdə qalıb."
why illogical (learner's view): The learner has no pen and the bag is at home in the same lesson, yet now has two notebooks to give.
fix: "Dərsdə {G} səndən dəftər istəyir. Çantan evdə qalıb, amma stolun üstündə iki dəftər var." or move the bag-at-home wording out of u5d6_c04 ("Dərs başlayır, qələmin yoxdur.").   needs new audio: no (prompt text only)

### 5-4  [B medium]
card: u5d5_c24 (main) vs u5d8_c05 (main) / u5d8_c06 (REVIEW)   file: src/data/unit5/lesson5.ts:299 ; lesson8.ts:150, 178
quote: "{F} {G:gen} fincanını göstərib səndən soruşur. Fincan mavidir." (rule.answers It's blue.)
conflicts with: u5d8_c05 (main) G: "My cup is red." and u5d8_c06 REVIEW rows1 G: "What color is my cup? — It's red." (also u5d5_c07 REVIEW / u5d5_c09 REVIEW: Lamir's cup is red, but u5d8_c05 REVIEW Lamir: "My cup is white.")
why illogical (learner's view): İlora's cup is blue in lesson 5.2 and red in the final lesson; Lamir's cup is red in lesson 5 REVIEWs and white in lesson 8 REVIEW.
fix: make İlora's cup red everywhere: u5d5_c24 prompt "Fincan qırmızıdır", answer "It's red." (why/variant texts). Lamir's cup: change u5d8_c05 REVIEW to "My cup is red" (and options) or u5d5_c07/c09 REVIEW to white.   needs new audio: yes for u5d5_c24 (reply/answer is spoken by learner only → prompt text no audio; check options audio) / u5d8_c05 REVIEW yes if sentence changes

### 5-5  [B medium]
card: u5d5_c10 (REVIEW), u5d5_c26 (REVIEW) vs u5d8_c10 (main)   file: src/data/unit5/lesson5.ts:208, 339 ; lesson8.ts:235
quote: u5d5_c10 REVIEW: "Sən ofisdə çantanı unutmusan, o qırmızıdır." ; u5d5_c26 REVIEW: "Sənin çantan mavidir." ; u5d8_c10 main: "Sənin çantan qaradır."; u5x_c14 "What color is your bag? — It's black."
conflicts with: each other
why illogical (learner's view): The learner's own bag is red, blue and black in different cards of the same unit.
fix: pick black (main/exam): u5d5_c10 REVIEW "o qaradır"/"It's black."; u5d5_c26 REVIEW "Sənin çantan qaradır"/"No, it's black." (F asks "Is your bag brown?" keeps).   needs new audio: yes if answer words are voiced as examples; at least re-check

### 5-6  [B medium]
card: u5d6_c11 (REVIEW)   file: src/data/unit5/lesson6.ts:181-183
quote: "{F} rəfdən ağ çanta götürür." rows: "Is this your bag?" (F) → "Yes, it is! My bag is white." (G)
conflicts with: u5d5_c06 (main) F: "My bag is white." (F's white bag is on the lost-and-found shelf)
why illogical (learner's view): The white bag on the café shelf already belongs to Tessa; now İlora claims a white bag from the same shelf.
fix: make the bag black or red in this REVIEW ("{F} rəfdən qırmızı çanta götürür" / "My bag is red.") — İlora's bag is red in u5d5_c05 REVIEW.   needs new audio: yes (line "Yes, it is! My bag is white.")

### 5-7  [B medium]
card: u5d4_c08 (main)   file: src/data/unit5/lesson4.ts:168
quote: "Dünən {F} sənin evində idi, indi qələmlərini tapa bilmirsən."
conflicts with: u5d4_c01 "Həmin səhər. {F} artıq gedib" and u5d4_c28 "Onun kitabları səhər burada qalıb"; u5d1_c01 "{F} {G:dat} qonaq gəlib, sən də oradasan" (it is İlora's home)
why illogical (learner's view): Tessa was there this very morning (not yesterday) and the home is İlora's, not the learner's.
fix: "Bu səhər {F} {G:gen} evində idi, indi qələmlərini tapa bilmirsən." (REVIEW says "Dünən {G} ilə kafedə idin" – fine.)   needs new audio: no

### 5-8  [B medium]
card: u5d2_c03 (main)   file: src/data/unit5/lesson2.ts:77
quote: "{F} kafedə masaları yığışdırır və bir əşyanı göstərib soruşur."
conflicts with: u5d1_c01 (Tessa is a guest/friend of İlora); the waiter ("Ofisiant") is the café staff
why illogical (learner's view): Tessa is a visiting friend, not staff; she would not clear the café's tables.
fix: "{F} kafedə qalan əşyalara baxır və birini göstərib soruşur."   needs new audio: no

### 5-9  [B medium]
card: u5d8_p3 pool (b5_d8_p3 main) vs u5x_c09 (main)   file: src/data/unit5/pools.ts:178 ; src/data/unit5/exam.ts:111
quote: pool: "Sənin telefonun qırmızıdır." ; exam: "Sənin telefonun göydür."
conflicts with: each other (learner's own phone)
why illogical (learner's view): The learner's phone is red in one task and blue in another.
fix: make exam c09 "Sənin telefonun qırmızıdır" (rule.answers "It's red. / My phone is red.", variants) or pool "göydür".   needs new audio: no/yes only if example audio of the colour word is attached

### 5-10  [C small]
card: b5_d8_p4 (POOL REVIEW)   file: src/data/unit5/pools.ts:185 (and 178 for p3)
quote: "İtmiş əşyalar rəfində qara telefon var. {F} yanındadır — bəlkə onundur." ; p3 main: "{F} kafedən ağ telefonun şəklini göndərir: “Is this your phone?”"
conflicts with: u5d5_c08 / u5d5_c28 (main): Tessa's phone is white
why illogical (learner's view): Tessa's phone is white; asking whether a black phone might be hers, or Tessa asking whether a white phone from the café is the learner's, clashes with what we learned.
fix: p4 REVIEW: "…ağ telefon var" (answer unchanged); p3: let {G} or {B} send the photo instead of {F}.   needs new audio: no (prompt) / yes only if sender voice is played

### 5-11  [C small]
card: u5d8_c10 (main)   file: src/data/unit5/lesson8.ts:236 (context :172-174, :7)
quote: "{B} idman zalından ağ çantanın şəklini göndərir."
conflicts with: u5d8_c06 (main) "Where's {NE:B}? — He's at work." and u5d8_c07 "{B} işdən sənə yazır"
why illogical (learner's view): Same lesson, same day: Lamir is at work, then at the gym.
fix: "{B} işdən ağ çantanın şəklini göndərir." (or "{G} idman zalından …" with chat.from G).   needs new audio: no (if only the place word changes)

### 5-12  [C small]
card: u5d2_c10 (REVIEW), u5x_c03 (main) vs u5d2_c08 (main), u5d8_c06 (main)   file: src/data/unit5/lesson2.ts:175 ; exam.ts:45
quote: "Sən bilirsən: bu, {G:gen} dəftəridir." (REVIEW) / "Bu, sənin yox, {G:gen} dəftəridir." (exam)
conflicts with: u5d2_c08 main "Bu, {B:gen} dəftəridir" and u5d8_c06 main "Is this your notebook? — No, it isn't. It's {NE:B}'s."
why illogical (learner's view): The notebook that was left in the café is Lamir's in the main story; in REVIEW/exam it is İlora's.
fix: change exam c03 and u5d2_c10 REVIEW to {B} ("{B:gen} dəftəri", "It's {NE:B}'s.") or make the object a different one (e.g. a pen).   needs new audio: yes for the exam line/answers if audio is attached to {NE:B}'s

### 5-13  [C small]
card: u5d1_c10 (REVIEW)   file: src/data/unit5/lesson1.ts:168-170
quote: "Kafedə dostlar tanış olur və masadakı əşyalardan danışır." rows1: "What's your name?" → "I'm Tom." (from G)
conflicts with: Bölmə 1–4 (the three friends already know each other)
why illogical (learner's view): The prompt says friends are meeting, but İlora, Lamir and Tessa are old friends; "Tom" is a person nobody knows.
fix: replace row1 by "Is this your key? – Yes, it is." or "Who's this? — This is my friend." and prompt "Kafedə dostlar masadakı əşyalardan danışır."   needs new audio: yes if rows change

### 5-14  [C small]
card: u5d2_c11 (REVIEW)   file: src/data/unit5/lesson2.ts:193-195
quote: "Axşam dostlar kafedə yenə görüşür" rows2: "What's your name?" → "I'm Tom."
conflicts with: the same friends meeting "again"
why illogical (learner's view): Friends who "meet again" ask each other's name; "Tom" is unknown.
fix: replace row2 with "Who's this? — This is my friend." (as in main).   needs new audio: yes if row changes

### 5-15  [C small]
card: u5d5_c09 (main)   file: src/data/unit5/lesson5.ts:187-189
quote: "What color is your umbrella?" (F) → "It's red." (G), after "Is this your umbrella?" "No, it isn't."
conflicts with: u5d5_c07 (main): G already said "My umbrella is red." to Tessa
why illogical (learner's view): Tessa has just been told the colour (and the umbrella is on the intro), so asking again is a repeat.
fix: prompt: "{F} rəfdən daha bir çətir götürür. {G} onun rəngini də deyir." or make rows2 "Is it red?"/"Yes, it is." — or change c07 so G only says "No, it isn't."   needs new audio: yes if rows change

### 5-16  [C small]
card: u5d3_c02 (REVIEW)   file: src/data/unit5/lesson3.ts:75-76
quote: "Kafedə {B} pəncərənin yanındakı masanı göstərib deyir: “It's my table.”"
conflicts with: situation itself
why illogical (learner's view): A café table is not Lamir's; "my table" makes no sense (main uses "It's a table!").
fix: "…deyir: “It's a table.”" (why: "It’s a table. — What’s that? sualının cavabıdır.")   needs new audio: yes (line "It's my table.")

### 5-17  [C small]
card: u5d8_c03/c04 (main)   file: src/data/unit5/lesson8.ts:120, 139
quote: "Hi! I have your umbrella. It's red!" / "Qırmızı çətir sənindir."
conflicts with: u5d5_c07, u5d5_c20, u5d5_c23 (main): İlora's umbrella is red and was "yenə itirib"
why illogical (learner's view): Two red umbrellas (learner's and İlora's, both lost at the café) in the same days; the learner may think it is İlora's umbrella.
fix: make the learner's umbrella another colour (e.g. blue: audio "…It's blue!", options/why) in u5d7_c11, u5d8_c03, u5d8_c04.   needs new audio: yes (u5d8_c03)

### 5-18  [C small]
card: u5d2_c08 (main), u5d2_c09 (main), u5d2_c12 (main), u5d5_c05 (main)   file: src/data/unit5/lesson2.ts:131,~150,200 ; lesson5.ts:~120
quote: "Bu, {B:gen} dəftəridir. Hansı söz çatmır?" ; "Bu, {B:gen} fincanıdır. Cavab ver." ; "Soruş: bu sənin noutbukundur?" ; "Fincan qaradır."
conflicts with: situation itself
why illogical (learner's view): The prompt gives the exact content of the answer; it is translation, not choosing/producing from the situation (rule 21).
fix: let the situation show it without naming: "…{B} dəftərini unutmuşdu" etc., or turn some of them into free tasks.   needs new audio: no
