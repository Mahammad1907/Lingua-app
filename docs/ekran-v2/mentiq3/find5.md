# Bölmə 5 — round 3 findings (learner's-eye logic)

### 5-1  [B medium]
card: b5_d5_p2 (POOL), u5d7_c11 (REVIEW), b5_d8_p3 (POOL), u5x_c09 (main)   file: src/data/unit5/pools.ts:119 ; lesson7.ts:213 ; pools.ts:178 ; exam.ts:111
quote: "Sənin telefonun ağdır." (b5_d5_p2) / "What color is your phone? — It's black." (u5d7_c11 REVIEW) / "Sənin telefonun göydür." (b5_d8_p3 and u5x_c09)
conflicts with: each other (the learner's own phone)
why illogical (learner's view): My own phone is white in one task, black in another, blue in a third. Round 2 only unified red -> blue; white and black remain.
fix: make the learner's phone blue everywhere: pools.ts b5_d5_p2 ("Sənin telefonun göydür", options "No, it's blue.", why/variants) and lesson7.ts u5d7_c11 REVIEW row az "It's blue." (+ex, extra). (Tessa's phone is white, so white also clashes with c08/c28.)   needs new audio: yes (u5d7_c11 REVIEW answer line, if answers are voiced)
seen before: partly (5-9 unified red->blue); white/black residue = NEW

### 5-2  [B medium]
card: b5_d5_p1 (POOL)   file: src/data/unit5/pools.ts:114
quote: "Mağazada çantanı unutmusan. Satıcı ... “What color is your bag?” Sənin çantan yaşıldır."
conflicts with: u5d5_c26 REVIEW "Sənin çantan qaradır"; u5d8_c10 main "Sənin çantan qaradır"; b5_d5_p2 REVIEW "Sənin çantan qaradır"; b5_d8_p3 REVIEW "Sənin çantan qaradır"; u5x_c14 "What color is your bag? — It's black."
why illogical (learner's view): My bag is black everywhere except this pool task, where it is green.
fix: "Sənin çantan qaradır", correct option "It's black.", why "It's black." (+variant texts).   needs new audio: no (choice options only)
seen before: no (5-5 unified the other cards but missed this one) = NEW

### 5-3  [B medium]
card: b5_d5_p3 (POOL)   file: src/data/unit5/pools.ts:124 (vs lesson5.ts:137)
quote: "My bag is brown." (from F)
conflicts with: u5d5_c06 (main) F: "My bag is white." (Tessa's bag, forgotten at the café)
why illogical (learner's view): Tessa's bag was white when she found it on the shelf; here she says her bag is brown.
fix: change F's row to another object/colour, e.g. "My phone is white." (Tessa's phone is white) and move B's row to "My bag is brown"? — simplest: F row = "My phone is white. / Telefonum ağdır." and B row = "My key is black." (check extra/ex strings).   needs new audio: yes (new sentences)
seen before: no

### 5-4  [B medium]
card: u5x_c08 (main)   file: src/data/unit5/exam.ts:101
quote: "{B} sənə çantasını təsvir edir." audio "My bag is brown."
conflicts with: u5d5_c06 REVIEW "My bag is black." (B) and u5d5_c23 REVIEW "{B:gen} çantası qaradır" "My bag is black"
why illogical (learner's view): Lamir's bag is black in the lessons, brown in the exam.
fix: exam c08: audio "My bag is black.", options "Çantam qaradır. / Çantam qəhvəyidir. / Çantam yaşıldır." answer "Çantam qaradır.", why/variants swapped (black/brown).   needs new audio: yes (My bag is black. by B)
seen before: no

### 5-5  [B medium]
card: b5_d5_p3 (POOL)   file: src/data/unit5/pools.ts:124 (vs lesson8.ts:150-151, 178-180)
quote: "My cup is blue." (from G) ... extra "Fincanım yaşıldır."
conflicts with: u5d8_c05 (main) G: "My cup is red." and u5d8_c06 REVIEW G: "What color is my cup? — It's red."
why illogical (learner's view): İlora's cup is red in the last lesson and blue in this pool task. Round 2 wrote "Ilora's cup red everywhere" — the pool row was missed (the problem is still in the data).
fix: G row "My cup is red. / Fincanım qırmızıdır." (extra "Fincanım mavidir."), why/variant strings.   needs new audio: yes ("My cup is red." by G)
seen before: yes (5-4), but NOT fully fixed = NEW

### 5-6  [B medium]
card: u5d8_c06 (REVIEW)   file: src/data/unit5/lesson8.ts:178 (prompt :174-176)
quote: "{G} tələsir, kafedə əşyalarını axtarır və səndən soruşur." row: "What color is my cup?" (G) -> "It's red."
conflicts with: situation itself
why illogical (learner's view): İlora is looking for her own cup and asks me what colour her own cup is; she knows it (c05: "My cup is red.").
fix: replace the row by "What color is it?" -> "It's red." (G holds a cup from the shelf) or "Where's my cup?" -> "It's on the table."   needs new audio: yes if the row changes
seen before: no

### 5-7  [C small]
card: u5d3_c28 (main) -> u5d4_c01 (intro)   file: src/data/unit5/lesson3.ts:342 ; lesson4.ts:350 (u5d4_c29)
quote: u5d3_c28 reply "Thank you! Bye!" ; u5d4_c01 "Həmin səhər. ... {G} qapıdadır — amma açarları, ayaqqabıları, eynəyi yenə yoxdur." ; u5d4_c29 reply "Oh, yes! Thanks! Bye!"
conflicts with: situation itself
why illogical (learner's view): İlora says goodbye at the door at the end of lesson 3, then is still at the door searching in lesson 4, and says "Bye!" again at its end.
fix: u5d3_c28 reply "Oh, thank you!" (no Bye).   needs new audio: yes (reply line, İlora)
seen before: no

### 5-8  [C small]
card: u5d6_c10 (main) with u5d6_c04 (main)   file: src/data/unit5/lesson6.ts:162 (c04 :75)
quote: c04 "Dərs başlayır, çantan evdə qalıb. ... Can I have ilə bir şey istə: qələm, dəftər və ya kitab." ; c10 "Çantan evdə qalıb, amma masanın üstündə iki dəftər var."
conflicts with: u5d6_c04
why illogical (learner's view): In c04 I have nothing and must borrow a notebook; in c10 I have two notebooks on the table. Whose notebooks are they?
fix: c10 prompt "Dərsdə {G} səndən dəftər istəyir. Sənin masanda iki dəftər var, dərsdə hamıya paylamaq üçün." or give the pen/book instead of notebook and make c04 ask for a book only.   needs new audio: no
seen before: yes (5-3), residue after the fix

### 5-9  [C small]
card: u5d6_c09 (REVIEW), u5d6_c12 (REVIEW), u5x_c03 (main), b5_d2_p3 (POOL), b5_d3_p2 (POOL), u5d3_c25 (REVIEW), b5_d3_p3 / b5_d4_p3 (POOL)   file: lesson6.ts:152,202 ; exam.ts:45 ; pools.ts:45,65,95 ; lesson3.ts:298
quote: "Ofisdə {F} {B:dat} deyir: “Can I have a pen, please?”" ; "{F} ofisdədir, sənin qələmini istəyir." ; "{F} ofisdən dəftərin şəklini göndərir." ; "Ofisdə masanın üstündə əşyalar var. {G}, {F} və {B}..." ; "Oteldə {B} çarpayıya baxıb deyir..." ; "Hava limanında hər kəs bir şey soruşur: {G}, {F} və {B}."
conflicts with: u5d1_c01 / u5d3_c01 (Tessa is a visiting guest, "qonaq"; the story is café, İlora's flat, the learner's home)
why illogical (learner's view): Tessa is shown working in an office with us, and all four of us are in a hotel or at an airport; the story never had a hotel, airport or shared office.
fix: use café/home/class in REVIEW/POOL prompts (e.g. "Dil kafesində" instead of "Ofisdə" for Tessa; "Evdə" instead of "Oteldə"); keep "ofis" only for İlora/Lamir/learner work lines.   needs new audio: no
seen before: no

### 5-10  [C small]
card: u5x_c12 (main)   file: src/data/unit5/exam.ts:146
quote: "Axşamdır, sən evdəsən. {B} telefonunu sizdə unudub." chat: "Hi! I'm at work. Where are you?" / "Where's my phone?"
conflicts with: situation itself
why illogical (learner's view): Lamir left his phone at my place yet is texting me from work (from what phone?).
fix: prompt "{B} telefonunu sizdə unudub, iş yoldaşının telefonundan yazır." or make the second message "Is my phone with you?" is not possible -> simplest: add the phrase "iş yoldaşının telefonundan" to the prompt.   needs new audio: no
seen before: no

### 5-11  [C small]
card: u5d8_c12 (REVIEW), b5_d8_p2 (POOL REVIEW)   file: src/data/unit5/lesson8.ts:274 ; pools.ts:176
quote: "{B} evdə ayaqqabılarını axtarır, {G:abl} soruşur." / "Bazar günüdür, {G} ilə evdəsiniz. {G} eynəyini və fincanını axtarır; {F} də yazır."
conflicts with: canon (İlora and Lamir are course friends, not housemates); u5d4_c01 "{B} {G:acc} götürməyə gəlib"
why illogical (learner's view): Lamir searching for his shoes at home and asking İlora implies they share a home; the second one puts me and İlora at home with Tessa writing "Where are you?" (fine) but unclear whose home.
fix: u5d8_c12 REVIEW: "{B} {G:gen} evində ayaqqabılarını axtarır, {G:abl} soruşur." ; pool: "{G:gen} evindəsiniz."   needs new audio: no
seen before: no

### 5-12  [C small]
card: b5_d1_p2 (POOL main + REVIEW)   file: src/data/unit5/pools.ts:21,23
quote: "{G} kiçik qardaşının məktəb çantasını açır." / "{B} bacısının məktəb çantasını açır."
conflicts with: canon (Lamir has a brother and a daughter; no sister; İlora's family not stated)
why illogical (learner's view): A school bag belongs to a child; Lamir has a daughter, not a sister; "kiçik qardaş" for İlora is a new fact.
fix: REVIEW "{B} qızının məktəb çantasını açır."; main keep or "{G} qohumunun uşağının"... (check against other units' İlora family facts).   needs new audio: no
seen before: no

## Round-2 findings re-checked (round-2 ids 5-N) in current data
5-1 fixed OK. 5-2 OK. 5-3 residue (our 5-8). 5-4 NOT fully fixed (our 5-5: pool b5_d5_p3 cup blue). 5-5 residue (our 5-2: pool green bag). 5-6 OK. 5-7 OK. 5-8 OK. 5-9 residue (our 5-1: white/black phone remain). 5-10 OK. 5-11 OK. 5-13/5-14 OK. 5-15 OK. 5-16 OK. 5-17 OK. 5-18 partly (u5d2_c08/c09 prompts still state the owner "Bu, {B:gen} dəftəridir" - left by design).
