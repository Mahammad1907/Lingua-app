# Bölmə 4 — learner's-eye logic audit, round 3 (findings)

Files are under /home/user/Lingua-app/src/data/unit4/. Line numbers = start of the card (REVIEW is inside the same object, a few lines below).
"seen before" = compared with docs/ekran-v2/mentiq2/find4.md (round 2) AFTER my own pass.

### 4-1  [B medium]
card: u4d8_c08 (REVIEW)   file: src/data/unit4/lesson8.ts:131
quote: "{F} şəkildəki kişini göstərib soruşur. Bu, sənin qardaşındır, qırx yaşındadır." (answer "He's forty.")
conflicts with: b4_d6_p2 POOL REVIEW "Qardaşın iyirmi yaşındadır." (pools.ts:109, "He's twenty."); u4d6_c13 REVIEW "He's my brother. He's twenty." (lesson6.ts:297); canon: learner's brother Elvin is 20. (Also u4d3_c13 REVIEW / u4d3_c15 main: this 20-year-old brother already has "his wife".)
why illogical (learner's view): The learner's brother Elvin is 20 in Dərs 6 and the pool; here the same "sənin qardaşın" is fixed as 40 (a fixed, not free, answer).
fix: change prompt to "... qardaşındır, iyirmi yaşındadır." and the answer to "He's twenty." (variants "forty/fourteen" -> "twenty/twelve"); or make the picture a friend's brother. needs new audio: no (learner says it; Tessa's audio "How old is he?" unchanged)
seen before: no

### 4-2  [C small]
card: u4d8_c14 (REVIEW) vs b4_d7_p1 (POOL REVIEW)   file: src/data/unit4/lesson8.ts:244 ; src/data/unit4/pools.ts:122
quote: "Şəkildəki oğlan qardaşındır, mühəndisdir." / "Sənin qardaşın müəllimdir."
conflicts with: each other (same person, the learner's brother Elvin, 20)
why illogical (learner's view): The learner's brother is an engineer in one repeat and a teacher in another; main data never fixes his job.
fix: use one job for the brother everywhere (e.g. "tələbədir" / student, fits age 20, taught in Dərs 7) in both REVIEW/POOL REVIEW. needs new audio: no (typed/spoken by learner; check pool is text only)
seen before: no

### 4-3  [B medium]
card: u4d8_c07 (main + REVIEW)   file: src/data/unit4/lesson8.ts:102-103
quote: main prompt "Yeni tanışa bacının şəklini göstərirsən və adını deyirsən." gap {voice: strangerF, before "This is my sister.", after "name is Nigar."} ; REVIEW "Yeni tanışa qardaşının şəklini göstərirsən və adını deyirsən." gap.voice strangerM "This is my brother. ___ name is Elvin."
conflicts with: situation itself (the line is the learner's own, but it is played in the new acquaintance's voice)
why illogical (learner's view): The learner is the one showing the picture and naming "my sister Nigar / my brother Elvin", yet a stranger's voice says "This is my sister ... name is Nigar" – it sounds like the stranger's own sister.
fix: make the voice the learner's own side: either prompt "Yeni tanış sənin bacının şəklinə baxır və adını soruşur..." (stranger asks, sentence is a reply to be completed, audio = narrator/none), or drop the stranger voice and read the line in the narrator voice. needs new audio: yes (re-voice both lines)
seen before: no (round 2 only changed gap.speaker -> gap.voice, the mismatch remained)

### 4-4  [C small]
card: u4d2a_c11 (REVIEW)   file: src/data/unit4/lesson2a.ts:203
quote: "Ofisdə iş yoldaşına telefonundakı şəkli göstərirsən. Şəkildə sənin qardaşın var." gap {speaker: B, before "Hi! This is"}
conflicts with: situation itself
why illogical (learner's view): The learner shows his own brother's picture, but the opening "Hi! This is ___" is voiced by Lamir (B); a named friend is made to "introduce my brother" while the prompt says "you".
fix: remove gap.speaker (narrator/own voice) or rewrite prompt so Lamir shows his picture ("Video zəngdə {b} qardaşının şəklini göstərir"). needs new audio: yes if the speaker changes
seen before: no

### 4-5  [C small]
card: u4d2b_c11 (main) ; u4d2a_c11 (main) ; u4d3_c14 (main) ; u4x_c04 ; u4x_c06   file: lesson2b.ts:243 ; lesson2a.ts:195 ; lesson3.ts:176 ; exam.ts:60, :78
quote: "{F} qızının şəklini göstərir. ... This is my daughter." ; "{F} albomundakı şəkildə öz bacısını göstərir." ; "{f} bacısını, sonra yanındakı kişini göstərir ... This is her husband." ; exam "{F:gen} yanında kiçik qız var ... Is this your daughter?"
conflicts with: canon for Tessa (parents in London, brother 34 doctor, son Leo 10) — a daughter, a sister and a brother-in-law (her sister's husband) are not in her canon; u4d5_c03/u4d6_c14/u4x_c15 give her only a son Leo.
why illogical (learner's view): Tessa has a son Leo (10) when she says "I have a son", but earlier in Dərs 2b she also shows "her daughter", and a sister plus sister's husband appear that the learner never hears of as Tessa's elsewhere (only brother Ben and his wife Lucy).
fix: decide Tessa's family once (add daughter/sister to the fact list, or change these lines to "{F} dostunun/qonşusunun ..."). If kept, add the facts to the canon so later units do not contradict them. needs new audio: no (if only canon is extended) / yes if re-voiced
seen before: no

### 4-6  [C small]
card: u4d4_c07 (main + REVIEW)   file: src/data/unit4/lesson4.ts:115-116
quote: main "Video zəngdə üç nəfər şəkildəki qadın haqqında və sənin haqqında suallar verir." rows "Is this your brother?" (F), "Are you from Baku?" (G), "Is she Turkish?" (B). REVIEW "Is he from Baku?" (G), "Do you speak English?" (B)
conflicts with: situation itself ; canon (İlora and Lamir are the learner's course friends from Baku)
why illogical (learner's view): The prompt says the questions are about "the woman in the picture", but the first row is "your brother" (a man). And İlora/Lamir, the learner's friends since Bölmə 1, ask the learner "Are you from Baku?" / "Do you speak English?", which they already know.
fix: prompt "... şəkildəki adamlar və sənin haqqında" with row0 about "Is this your sister?"; give the two "about you" questions to F (Tessa, who does not know the learner yet) — the "about the photo" questions can stay with G/B. needs new audio: yes (voices change)
seen before: partly (2-15 prompt/referent, fixed in text; the friend-knows-the-answer and brother-vs-woman problem remain)

### 4-7  [C small]
card: u4d7_c05 (main) ; u4d2a_c09 (REVIEW)   file: src/data/unit4/lesson7.ts:66 ; src/data/unit4/lesson2a.ts:161
quote: "{F} albomdakı şəkillərin altına yazılar qoyub." (rows voiced F / G / B) ; "Video zəngdə {f} yeni şəkillər göstərir." rows "This is my brother." (F) "This is my mother." (G) "This is my father." (B)
conflicts with: situation itself
why illogical (learner's view): Tessa wrote the captions / shows the pictures, yet İlora and Lamir read them in their own voices, saying "my mother", "my father" about Tessa's pictures — it sounds like İlora's mother, not Tessa's.
fix: prompt "Albomun altındakı yazıları üç nəfər oxuyur" (like u4d8_c06) and do not mention Tessa as the author/presenter. needs new audio: no
seen before: yes (2-23); the same wording is still in these two cards

### 4-8  [C small]
card: u4d3_c09 (main)   file: src/data/unit4/lesson3.ts:116
quote: prompt "Şəkildəki bacının adı Nigardır. De: bu, bacımdır, onun adı Nigardır." reply "Hi, Nigar!"
conflicts with: situation itself (Nigar is only in a photo)
why illogical (learner's view): After the learner says the sister is in the photo, the other person answers "Hi, Nigar!" — greeting someone who is not there.
fix: reply "Nice name!" / "Nice!" (as in u4d2a_c14). (REVIEW reply "Nice to meet you, Aysel!" is fine: Aysel is next to you.) needs new audio: yes (reply line)
seen before: no

### 4-9  [C small]
card: u4d3_c05 (REVIEW)   file: src/data/unit4/lesson3.ts:73
quote: prompt "Şəkildəki dostunun adı Turaldır." photo.shows "{B} və dostu Tural" (sent by Lamir)
conflicts with: situation itself
why illogical (learner's view): "your friend Tural" is written, but the picture sent by Lamir shows Lamir's friend; learner does not know Tural.
fix: prompt "Şəkildəki {B:gen} dostunun adı Turaldır. Sözlərdən cümlə qur: “Onun adı Turaldır.”" needs new audio: no
seen before: no

### 4-10  [C small]
card: u4d5_c10 (main) ; u4d5_c13 (main)   file: src/data/unit4/lesson5.ts:198 ; lesson5.ts:256
quote: "{F} ailən haqqında soruşur. ..." audio "Do you have a brother?" ; chat F "I have a brother and a sister. And you?" (prompt "{F} ailən haqqında soruşur. Yaz: qardaşın və bacın var, yoxsa yox? (uydura bilərsən)")
conflicts with: u4d3_c13 "Is she your sister?" (F) ; u4d4_c13 "Who's he?" -> "He's my brother" (F) ; u4d3_c09 "Nigar"
why illogical (learner's view): Tessa has already looked at the learner's sister and brother in earlier lessons and now asks "Do you have a brother?".
fix: change asker to a new person ("Kursda yeni yoldaş ... soruşur", like u4d5_c09 after round 2) or {B}/{G}; or Tessa: "Do you have a sister too?" needs new audio: yes for c10 (Tessa's line); no for c13
seen before: partly (2-13 fixed only c09; c10 and c13 still the same)

### 4-11  [C small]
card: u4d1_c16 (main)   file: src/data/unit4/lesson1.ts:112
quote: "Parkda {f} yanındakı qızı sənə təqdim edir." (gap speaker F "Hi! This ___ my friend.")
conflicts with: u4d1_c01 intro "{F} sənə evinin qapısını açır və ailə albomunu göstərir. Bir tanışını təqdim edir"
why illogical (learner's view): The lesson starts at Tessa's door with the album, and a card in the same lesson suddenly happens in a park.
fix: "Qapıda {f} yanındakı qızı sənə təqdim edir." needs new audio: no
seen before: no

### 4-12  [C small]
card: u4d8_c12 (main) vs u4d6_c12   file: src/data/unit4/lesson8.ts:185 ; lesson6.ts:267
quote: rows "This is my father." / "How old is he?" / "He's fifty." ; vs u4d6_c12 Father field (sample answer 55)
conflicts with: u4d6_c12 "Atanın yaşını yaz (istəsən, uydura bilərsən)" with model "55" ; u4d6_c12 mother "50" fits u4d8_c08 "Anan əlli yaşındadır"
why illogical (learner's view): The learner's father is suggested as 55 in Dərs 6 and is 50 in the Dərs 8 dialogue (Tessa's father is 55 in u4d6_profile / u4x_c12).
fix: u4d8_c12 "He's fifty-five." (and the chip/hint text), or accept Dərs 6 sample as 50. needs new audio: no (chips/texts; check that the order cards are read aloud by the narrator -> yes if audio keyed on text)
seen before: no

### 4-13  [C small]
card: u4d1_c07 (main)   file: src/data/unit4/lesson1.ts:130
quote: "Qrupa öz dostunu əlavə etdin." chat.partner {F}, only line "Hi!"
conflicts with: situation itself
why illogical (learner's view): "Qrupa" (to the group) but the chat window shows one person (Tessa); the learner then writes "This is my friend." to one person.
fix: "Söhbətə öz dostunu əlavə etdin." (the REVIEW already says "Söhbətə"). needs new audio: no
seen before: no

### 4-14  [C small]
card: u4x_c08 (main)   file: src/data/unit4/exam.ts:98
quote: rows "How old is he?" -> "He's ten." (from B) in prompt "Ailə yeməyində üç nəfər sənə suallar verir."
conflicts with: situation itself
why illogical (learner's view): The learner has to answer "He's ten." but nobody "he" is in the scene (the learner's brother is 20, Tessa's son appears only in another card).
fix: add the referent: "... {b} yanındakı oğlanı göstərir" or change to "How old are you?" -> "I'm twenty-five." needs new audio: no
seen before: yes (2-20 partial; the referent problem remains)
