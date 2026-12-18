# Bölmə 5 — round 5 findings (seen-before column added after own pass)

### 5-1  [B medium]
card: u5d5_c08 (main) + u5d5_c06 (main)   file: src/data/unit5/lesson5.ts:175-176 (conflict: lesson4.ts:168 u5d4_c08, u5d4_c28)
quote: "{F} deyir ki, dünən telefonunu da burada unudub. Sən rəfdə axtarmaq istəyirsən." (reply "It's white!")
conflicts with: u5d4_c08 "Bu səhər {F} {G:gen} evində idi, sən də oradaydın ... {F} sənə yazıb." and u5d4_c28 "{F} sənə yazır" (chat "Hi! Where are my books?") — Tessa writes messages on day 2 morning, but d5 (day 2 afternoon) says her phone was forgotten at the café "yesterday".
why illogical (learner's view): Tessa texted me this morning from her phone, yet now she says she left her phone in the café yesterday.
fix: "{F} deyir ki, köhnə telefonunu da burada unudub." (or "bir telefonunu"); the shelf phone (white) stays hers.   needs new audio: no
seen before: no (round 2 5-7 only fixed the "Dünən F sənin evində" part of u5d4_c08; the phone was never raised)

### 5-2  [B medium]
card: u5d7_c07 (main)   file: src/data/unit5/lesson7.ts:144-145 (intro :72)
quote: "Səhərdir, sən işdəsən. {F} sənə yazır." with chat "Hi! I'm at the cafe. Where are you?"
conflicts with: u5d7_c01 intro "Axşamdır, dil kafesində dərs bitib." (whole lesson is one evening: c03 "Axşamdır", c05 "Axşam evdəsən", c12 "Axşamdır, sən evdəsən")
why illogical (learner's view): the lesson is one evening after class; one card suddenly says it is morning and I am at work, then the next cards are evening again.
fix: "Axşamdır, sən hələ işdəsən. {F} sənə yazır." (rule.answers unchanged "I'm at work."); the card's REVIEW may stay "Səhərdir".   needs new audio: no
seen before: yes (4-5) — but that fix (home -> "Səhərdir") created this time jump; problem still in data = NEW

### 5-3  [B medium]
card: b5_d8_p2 (POOL main + POOL REVIEW)   file: src/data/unit5/pools.ts:172-176
quote: main "Səhərdir, {G} tələsir, evdə açarlarını və çantasını axtarır; {B} də yazır." rows: "Where are my keys? — They're on the table." (G) / "Where are you? — I'm at home." (B) ; REVIEW "Bazar günüdür, {G:gen} evindəsiniz. {G} eynəyini və fincanını axtarır; {F} də yazır." row "Where are you? — I'm at home." (F)
conflicts with: situation itself — the learner answers G's questions in person (so the learner is at G's home) and in the REVIEW the prompt says "{G:gen} evindəsiniz", then the learner writes "I'm at home" to F.
why illogical (learner's view): I am standing in İlora's flat, so telling Tessa/Lamir "I'm at home" is wrong.
fix: put the learner at his own home and let G phone: main "Səhərdir, sən evdəsən. {G} tələsir, açarlarını və çantasını axtarır, sənə zəng edir; {B} də yazır." ; REVIEW "Bazar günüdür, sən evdəsən. {G} eynəyini və fincanını axtarır, sənə zəng edir; {F} də yazır."   needs new audio: no (text only)
seen before: yes (3-11) — the 3-11 fix wrote "{G:gen} evindəsiniz", which produced this; NEW

### 5-4  [C small]
card: u5d6_c12 (REVIEW)   file: src/data/unit5/lesson6.ts:202-206
quote: "Sən artıq ofisdən çıxmısan. {F} kafedədir, sənin qələmini istəyir. Qələm masadakı qutunun içindədir."
conflicts with: situation itself (main c12: "Kitabın kafedə, masanın üstündə qalıb" states where the thing is)
why illogical (learner's view): I left the office and Tessa is in the café; where is my pen — in the office box (then she cannot take it) or in the café? Not clear.
fix: "Qələm kafedə, masadakı qutunun içində qalıb."   needs new audio: no
seen before: partly (3-9 changed "ofisdədir" to "kafedədir"; the pen location stayed unclear) = NEW

### 5-5  [C small]
card: u5d5_c10 (main + REVIEW)   file: src/data/unit5/lesson5.ts:203 (main), :209 (REVIEW)
quote: main "Hi! I have your cup! What color is it?" ; REVIEW "Hi! I have your bag! What color is it?"
conflicts with: situation itself
why illogical (learner's view): Lamir/Tessa is already holding my cup and says it is mine; he can see its colour — why ask me?
fix: "Hi! I have a cup here. What color is your cup?" / "Hi! I have a bag here. What color is your bag?" (chat text only; if the chat lines are voiced, record).   needs new audio: no (written chat)
seen before: no (2-15 only touched u5d5_c09)

### 5-6  [C small]
card: u5d5_c21 (main) + REVIEW   file: src/data/unit5/lesson5.ts:247-256
quote: "Öz çantanı düşün və cavab ver." choices [black / white / red] ; REVIEW "Öz telefonunu düşün" choices [black / white / red]
conflicts with: u5d7_c11 REVIEW (lesson7.ts:213) "What color is your phone? — It's blue." and u5d8_p3 / u5x_c09 "Sənin telefonun göydür"; u5d8_c10 / u5x_c14 "Sənin çantan qaradır" — the learner's phone is blue, bag black.
why illogical (learner's view): I was told to pick any colour (blue is not even offered), later the course says my phone is blue and my bag is black.
fix: replace the free choice with the fixed fact: bag -> "It's black." ; phone -> choices [black / white / blue]; or add "blue" to phone choices and say in the prompt "Telefonun göydür." (then it is not free).   needs new audio: no
seen before: related to 2-5 (bag colour fixed everywhere else) but this card was left free = NEW

### 5-7  [C small]
card: u5d7_c11 (main), u5d4_c27 (main)   file: src/data/unit5/lesson7.ts:206 ; lesson4.ts:322
quote: "Axşam telefonunda üç mesaj var: {F}, {B} və qonşu yazıb." ; "Qapıda son sual-cavab: {G}, {B} və qonşu soruşur."
conflicts with: u5d1_c10 "{G:gen} evinə qonşusu da gəlib" (İlora's neighbour) — nobody ever says whose neighbour or who writes to me.
why illogical (learner's view): a "neighbour" writes to my phone (whose neighbour? mine? İlora's?) and has no name or voice.
fix: u5d7_c11: "...{F}, {B} və tanımadığın bir nömrə yazıb." ; u5d4_c27: "...{G}, {B} və {G:gen} qonşusu soruşur."   needs new audio: no
seen before: no

### 5-8  [C small]
card: b5_d2_p3 (POOL main + REVIEW)   file: src/data/unit5/pools.ts:44-47
quote: main "It's {NE:F}'s laptop." (G) ; "It's {NE:G}'s cup." (B) ; REVIEW "It's {NE:G}'s wallet." (B) ; "It's {NE:B}'s book." (F)
conflicts with: u5d2_c08 REVIEW / u5d2_c12 main: the laptop is Lamir's ("Bu, {B:gen} noutbukudur", "I don't have my laptop!"); u5d2_c09 / u5d3_c27 / u5x_c13: the cup and the wallet are Lamir's.
why illogical (learner's view): in the lesson the laptop, cup and wallet left in the café were Lamir's; the pool gives them to Tessa and İlora.
fix: main rows "It's {NE:B}'s laptop." / "It's {NE:F}'s notebook." / "It's {NE:G}'s cup." (cup is İlora's in d5 too, keep) ; REVIEW "It's {NE:B}'s wallet." — i.e. keep laptop and wallet with Lamir; extra distractor adjusted.   needs new audio: yes (new lines)
seen before: no
