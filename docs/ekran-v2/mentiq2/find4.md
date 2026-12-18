# Bölmə 4 — learner's-eye logic audit (findings)

Files are under /home/user/Lingua-app/src/data/unit4/. Line numbers are the start of the card or the row group.

### 4-1  [A serious]
card: u4d5_c07 (main)   file: src/data/unit4/lesson5.ts:161
quote: "Bacın yoxdur." (prompt "{F} mesajda bacın olub-olmadığını soruşur. Bacın yoxdur." -> I don't have a sister.)
conflicts with: u4d3_c09 "Şəkildəki bacının adı Nigardır. De: bu, bacımdır" (lesson3.ts:116); u4d2a_c12 "Bu qız sənin bacındır"; u4d4_c03 "{f:dat} bacının şəklini göstərirsən"; u4d6_c10 "o, 16 yaşındadır" (sister); u4d5_c15 main "Qardaşın və bacın var. Bunu de."
why illogical (learner's view): For four lessons the learner showed and named their sister (Nigar), and one lesson earlier the task said "Qardaşın və bacın var". Now the prompt states as fact that the learner has no sister.
fix: Make it a free answer like u4d5_c16 ("Bacın olub-olmadığını uydura bilərsən") or say "Tessa-nın bacısı yoxdur, sənin bacın var" / change prompt to "Fərz et ki, bacın yoxdur (uydurma)."   needs new audio: no (write card)

### 4-2  [A serious]
card: u4d5_c07 (REVIEW) and b4_d5_p1 (POOL, POOL REVIEW), b4_d5_p2 (POOL)   file: src/data/unit4/lesson5.ts:166 ; src/data/unit4/pools.ts:85,89
quote: "Kurs yoldaşın mesajda soruşur. Qardaşın yoxdur." / "Dostun soruşur: “Do you have a brother?” Sənin qardaşın yoxdur." / "Sənin bacın var, qardaşın yoxdur."
conflicts with: u4d3_c05 "Şəkildəki qardaşının adı Elvindir" (lesson3.ts:62); u4d4_c13 "Şəkildəki oğlan sənin qardaşındır"; u4d5_c15 main "Qardaşın və bacın var"; u4d8_c04 "Bu, sənin qardaşındır"
why illogical (learner's view): The learner's brother Elvin was shown repeatedly; now they are told they have no brother (and in POOL p2 no brother but a sister).
fix: Prefix with "(uydurma)" / "Fərz et ki," as in u4d5_c16, or switch to a different relative the learner never had (e.g. "Oğlun yoxdur" is also contradicted by u4d2b_c17 - use "uydura bilərsən" wording).   needs new audio: no

### 4-3  [A serious]
card: u4x_c11 and u4x_c09 sample answer (main)   file: src/data/unit4/exam.ts:125 ; exam.ts:106
quote: "Bacının adı Linadır, tələbədir." / "Yes, I do. Her name is Lina. She's a student."
conflicts with: u4d8_c02 "This is my sister. Her name is Lina. ... She's a doctor." (lesson8.ts:39-40) and u4d8_c14 "Şəkildəki qız bacındır, həkimdir" (lesson8.ts:233) and u4d8_c12 REVIEW "Is this your sister? ... What's her job? She's a teacher."
why illogical (learner's view): In the Bölmə 4 final lesson the learner's sister Lina is a doctor (and in the REVIEW a teacher); in the exam of the same Bölmə the same Lina is a student.
fix: Exam c11 -> "Bacının adı Linadır, həkimdir." with answers "She's a doctor."; exam c09 sample -> "She's a doctor."; and change u4d8_c12 REVIEW to "She's a doctor." or give that sister another name.   needs new audio: no (answers are typed; check if exam c11 has audio - it is a write card)

### 4-4  [B medium]
card: u4d3_c09 / u4d8_c02 / u4d8_c05 / u4d8_c07 REVIEW / POOL REVIEW d8_p1   file: src/data/unit4/lesson3.ts:116 ; lesson8.ts:39 ; lesson8.ts:111 ; pools.ts:140
quote: "Şəkildəki bacının adı Nigardır." ... "This is my sister. Her name is Lina." ; "This is my brother. His name is Kamal." (REVIEW) vs "Bu sənin qardaşındır, adı Elvindir" (POOL REVIEW)
conflicts with: each other (learner's sister Nigar vs Lina; learner's brother Elvin (d3_c05, d8 POOL REVIEW) vs Kamal (d8_c07 REVIEW); u4d4_c14 REVIEW "He's my grandfather. His name is Kamal" - Kamal is also a grandfather)
why illogical (learner's view): The learner's own sister and brother change name from lesson to lesson, and the name Kamal is a brother in one place and a grandfather in another.
fix: Fix one name per relative: sister = Nigar, brother = Elvin; replace Lina/Kamal in d8 (and exam) accordingly, or make Lina/Kamal clearly a different person ("my friend's sister").   needs new audio: yes (lesson8 and exam lines that carry the name, e.g. audio of u4d8_c02 phrase 3, u4d8_c05)

### 4-5  [B medium]
card: u4d3_c08 / u4d3 POOL REVIEW p1 / u4d8_c13 REVIEW / u4x_c13   file: src/data/unit4/lesson3.ts:112 ; pools.ts:50 ; lesson8.ts:215 ; exam.ts (c13 sample)
quote: "She's my mother. Her name is Leyla." / "Ananın adı Leyladır." vs "Ananın adı Aysudur, mühəndisdir." vs sample "This is my mother. Her name is Lala."
conflicts with: each other
why illogical (learner's view): The learner's mother is Leyla in Dərs 3, Aysu in Dərs 8, and the exam's model answer calls her Lala (and Lala is also Elvin's wife in u4d3_drag).
fix: Pick one (e.g. Leyla). d8 c13 REVIEW -> "Ananın adı Leyladır, mühəndisdir." / answer "Her name is Leyla."; exam sample -> Leyla.   needs new audio: no (write cards)

### 4-6  [A serious]
card: u4x_c12 (main)   file: src/data/unit4/exam.ts:146
quote: "Video zəngdə {f} atasının şəklini göstərir. Atasının neçə yaşında olduğunu soruş." reply "He's sixty."
conflicts with: u4d6_profile "This is my father. He's fifty-five." (lesson6.ts:230, heard.who=F)
why illogical (learner's view): Tessa's father is 55 in Dərs 6; in the exam the same father answers "He's sixty".
fix: reply -> "He's fifty-five." (the audio/reply string)   needs new audio: yes (Tessa's reply "He's sixty." -> "He's fifty-five.")

### 4-7  [A serious]
card: u4x_profile (main) vs u4d6_c15 (main)   file: src/data/unit4/exam.ts:157 ; lesson6.ts:128
quote: "This is my brother. He's thirty-four. He's a doctor." vs "{f} qardaşının şəklini göstərir. Soruş: o neçə yaşındadır?" reply "Twenty!"
conflicts with: each other (Tessa's brother is 20 in Dərs 6, 34 and a doctor in the exam). Also u4d6_c17 and u4d3_drag (Tessa's brother Elvin with a wife Lala) - a 20-year-old married is odd.
why illogical (learner's view): The same brother of Tessa changes from 20 to 34.
fix: Exam profile -> "He's twenty." and a job taught in the unit that fits a 20-year-old (student): "This is my brother. He's twenty. He's a student."; or change d6 reply to "Thirty-four!"   needs new audio: yes (exam profile audio, or u4d6_c15 reply)

### 4-8  [B medium]
card: u4d2b_c12 (REVIEW vs main)   file: src/data/unit4/lesson2b.ts:114-123
quote: main "De: ata-anan Bakıdadır." -> "My parents are in Baku." ; REVIEW "Qonşu sənin ailən haqqında soruşur. De: ata-anan Parisdədir."
conflicts with: main u4d2b_c12 (the learner's parents are in Baku)
why illogical (learner's view): The learner's parents are in Baku on the main card and in Paris on the review of the same card.
fix: REVIEW -> "De: ata-anan Bakıdadır." with a different asker/wording, or make the main "uydura bilərsən (şəhər)" for both.   needs new audio: no (typed/spoken by learner; check reply audio unchanged)

### 4-9  [B medium]
card: u4d3_c16 (REVIEW)   file: src/data/unit4/lesson3.ts:250-256
quote: rows2 "This is my husband." from=B (Lamir) ; rows0 "This is his wife." from=F ; rows1 "Her name is Lala." from=G
conflicts with: situation itself (B is Lamir, a man; "husband" = a woman's husband per the word card "ər (qadının həyat yoldaşı)")
why illogical (learner's view): The man's voice says "This is my husband." The learner hears a male speaker use the word the course teaches for a woman's spouse.
fix: Give that row to a woman's voice (from=G) and give "This is his wife." to B.   needs new audio: yes (swap voices of two rows)

### 4-10  [B medium]
card: b4_d5_p3 (POOL)   file: src/data/unit4/pools.ts:94-96
quote: rows2 "I don't have a sister." from=G
conflicts with: u4d5_c05 "I have a sister." heard.who=G (lesson5.ts:68) and u4d2a_c13 "This is my sister." from=G (lesson2a.ts:162) and POOL REVIEW p3 rows0 "I have a sister." from=G
why illogical (learner's view): İlora says in the main lesson that she has a sister; the repeat pool lets her deny it.
fix: from=G -> from=F? No, F has a sister too. Use from=B for "I don't have a sister." (B has not been given a sister) or change the sentence to "I don't have a brother." from=G.   needs new audio: yes

### 4-11  [B medium]
card: b4_d5_p3 (POOL REVIEW) and u4x_c14 (main)   file: src/data/unit4/pools.ts:96 ; src/data/unit4/exam.ts:190
quote: "I don't have a brother." from=B (both)
conflicts with: u4d2a_c09 main rows2 "This is my brother." from=B (lesson2a.ts:156) ; u4d2a_c13 REVIEW "This is my brother." from=B ; u4d3_c14 REVIEW "This is my brother. This is his wife." heard.who=B
why illogical (learner's view): Lamir presents his brother in Dərs 2-3, then says he has no brother.
fix: use from=G for "I don't have a brother" only if İlora has one; safest: change the sentence to "I don't have a daughter." for B? (B has a daughter in u4d2b_c14). Best: "I don't have a son." from=B.   needs new audio: yes

### 4-12  [B medium]
card: u4d5_c12 (main)   file: src/data/unit4/lesson5.ts:230
quote: "{F} yazdı: “I have a brother and a sister.” İki mesaj yaz: ... 2. Soruş: oğlu varmı?" (answer "Do you have a son?")
conflicts with: u4d5_c03 "I have a son. His name is Leo." (F, same Bölmə lesson) ; u4d5_c16 F chat "I have a son. And you?" ; u4d2b_c16, u4d2b_drag (F's son)
why illogical (learner's view): The learner already saw Tessa's son Leo and read "I have a son" from her; asking "Do you have a son?" is asking something that was just told.
fix: ask something not yet known: "2. Soruş: bacısının adı nədir?" is untaught; use "Do you have a daughter?" only if F's daughter is not yet known (it is: d2b c11). Alternative: ask G/B: "{B} yazdı ... Soruş: oğlu varmı?" (Lamir's son is not established).   needs new audio: no

### 4-13  [C small]
card: u4d5_c09 (main)   file: src/data/unit4/lesson5.ts:179
quote: "Video zəngdə {f:dat} sual vermək istəyirsən: qardaşı varmı?"
conflicts with: u4d2a_c09 REVIEW F "This is my brother." ; u4d3_drag F "This is my brother. His name is Elvin." ; u4d6_c15 F's brother's photo
why illogical (learner's view): Tessa has shown her brother in three earlier lessons; asking if she has one is odd.
fix: "Kursda yeni yoldaşa sual vermək istəyirsən: qardaşı varmı?" (the REVIEW already uses a new classmate).   needs new audio: no

### 4-14  [B medium]
card: u4d1_c10 (main)   file: src/data/unit4/lesson1.ts:213
quote: "{F:gen} qapısında hamı bir-birini tanıyır." rows: "What's your name? / I'm Tom.", "Nice to meet you. / You too."
conflicts with: situation itself
why illogical (learner's view): The prompt says everyone knows each other, but the pairs are asking names and saying "Nice to meet you".
fix: "{F:gen} qapısında yeni qonaqlar gəlir, hamı tanış olur." (like the REVIEW "hamı tanış olur").   needs new audio: no

### 4-15  [C small]
card: u4d4_c07 (main, REVIEW)   file: src/data/unit4/lesson4.ts:116
quote: main prompt "{f} sənə suallar verir." rows "Are you from Baku?" from=G, "Is she Turkish?" from=B ; REVIEW "Is he from Baku?"
conflicts with: situation itself
why illogical (learner's view): The prompt says Tessa asks, but the questions are voiced by İlora and Lamir; "Is she Turkish?" / "Is he from Baku?" have no "she/he" in the scene, so the learner does not know who is meant.
fix: Add the referent to the prompt ("{f} şəkildəki qadın və kişi haqqında soruşur") and give all rows from=F in main.   needs new audio: yes (if voices change)

### 4-16  [C small]
card: u4d4_c13 (REVIEW)   file: src/data/unit4/lesson4.ts:21
quote: variants1.explain.reason "his və her “onun” deməkdir; burada “o, mənim qardaşımdır” deyirsən." ; variants3 "Azərbaycancada “qardaşım” bir sözdür"
conflicts with: the REVIEW task itself (grandmother: "She's my grandmother")
why illogical (learner's view): After a wrong answer on the grandmother task the feedback talks about a brother.
fix: Make the explanation use the task's own word (grandmother / “nənəm”).   needs new audio: no

### 4-17  [C small]
card: u4d3_c05 (REVIEW)   file: src/data/unit4/lesson3.ts:72
quote: hint "Tural kişidir — “onun” üçün kişi sözünü seç, sıra My name is kimidir."
conflicts with: rule "hints never give the answer"
why illogical (learner's view): The hint tells which word (the male one = His) to choose, which is the whole point of the task.
fix: hint -> "Dostun adının ardınca hansı “onun” sözü gəlir? Sıra My name is kimidir."   needs new audio: no

### 4-18  [C small]
card: u4d7_c14 (main)   file: src/data/unit4/lesson7.ts:235
quote: "Kişi müəllimdir, qadın mühəndisdir. İki mesaj yaz: 1. Kişinin peşəsi. 2. Qadının peşəsi."
conflicts with: situation itself (thread partner Tessa has only sent "👋")
why illogical (learner's view): No man or woman has been mentioned or shown, so writing "He's a teacher" to Tessa is an unprompted message about unknown people.
fix: Add a photo/context: "Şəkildə iki nəfər var: kişi müəllimdir, qadın mühəndisdir. {F:dat} yaz."   needs new audio: no

### 4-19  [C small]
card: u4d6_c10 (main) vs b4_d6_p2 (POOL)   file: src/data/unit4/lesson6.ts:215 ; pools.ts:107
quote: "De: o, 16 yaşındadır." (learner's sister) vs "Bacın iyirmi yaşındadır." (POOL) and u4d6_c13 sample "She's my sister. She's twenty."
conflicts with: each other
why illogical (learner's view): The learner's sister is 16 in the lesson, 20 in the repeat pool (and in the model answer).
fix: Use 16 everywhere or mark pool/sample as "uydurma".   needs new audio: no (pool is text; check pool audio none)

### 4-20  [C small]
card: u4x_c08 (main)   file: src/data/unit4/exam.ts:98
quote: rows "Do you have a son?" -> "No, I don't." ; "Is she your wife?" -> "Yes, she is."
conflicts with: u4d2b_c17 main "Şəkildəki oğlan sənin oğlundur" ; u4d5_c15 REVIEW "Sənin oğlun və qızın var" ; pools.ts:53 "Sən qadınsan və ərini ..."
why illogical (learner's view): The learner has been a parent of a son and (as a woman) a husband; here the fixed answers say no son and a wife.
fix: Replace the two questions by ones that do not fix the learner's family ("Is this your mother? / Yes, it is.").   needs new audio: yes (row audio)

### 4-21  [C small]
card: u4d2b_c01/c03/drag/c14   file: src/data/unit4/lesson2b.ts:36, :50, :195, :254
quote: intro "{F} albomun son səhifələrini açır" vs c03 "albomun ikinci səhifəsində", drag "albomun ikinci səhifəsində iki şəkil", c14 "Albomun ikinci səhifəsi"
conflicts with: each other
why illogical (learner's view): The intro says the last pages, the tasks say the second page (three times).
fix: Change the intro to "albomun növbəti səhifələrini".   needs new audio: no

### 4-22  [C small]
card: u4d3_c05 / u4d3_drag   file: src/data/unit4/lesson3.ts:62 ; :256
quote: "Şəkildəki qardaşının adı Elvindir." (learner's brother) vs F: "This is my brother. His name is Elvin. This is his wife. Her name is Lala."
conflicts with: each other
why illogical (learner's view): Two different brothers (the learner's and Tessa's) are both named Elvin; Lala is also the husband-word example (c12) and the exam mother.
fix: Rename Tessa's brother (e.g. Brian) and wife (e.g. Emma) in u4d3_drag.   needs new audio: yes (drag audio)

### 4-23  [C small]
card: u4d5_c11, u4d8_c11, u4d8_c06, u4x_c14 (main)   file: src/data/unit4/lesson5.ts (c11), lesson8.ts (c06, c11), exam.ts:190
quote: "{F} ailə albomunu vərəqləyir və suallar verir." rows from=F/G/B ; "{F} ... yazıları oxuyur" rows from=F/G/B
conflicts with: situation itself
why illogical (learner's view): The prompt says Tessa asks/reads, but the lines come in three different voices (İlora, Lamir); a learner hears two strangers' voices inside Tessa's call.
fix: Use from=F for all rows or rewrite the prompt ("Albomdakı yazıları üç nəfər oxuyur").   needs new audio: yes
