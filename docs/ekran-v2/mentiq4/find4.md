# Learner's-eye logic audit — Bölmə 4 (round 4)

Files: /home/user/Lingua-app/src/data/unit4/. Pass done over all 358 lines of full4.txt.

### 4-1  [B medium]
card: b4_d7_p2 (POOL)   file: src/data/unit4/pools.ts:126
quote: "Bacın mühəndisdir. İngiliscə necə deyirsən?" (answer "She's an engineer.")
conflicts with: u4d8_c14 main "Şəkildəki qız bacındır, həkimdir" (answer "She's a doctor."); u4d8_c02 "This is my sister. Her name is Nigar. ... She's a doctor."; u4x_c11 "Bacının adı Nigardır, həkimdir"; u4x_c09 "Her name is Nigar. She's a doctor."
why illogical (learner's view): The learner's sister Nigar is a doctor in Dərs 8 and in the exam; the repeat pool of Dərs 7 makes "your sister" an engineer (a fixed answer, not marked as invented).
fix: change to "Anan mühəndisdir." / "She's an engineer." (mother Leyla is an engineer in u4d8_c13 REVIEW and u4x_c10) and the explain line "Anan qadındır, onun üçün She's deyilir."   needs new audio: no (pool is text)
seen before: no

### 4-2  [C small]
card: u4d5_c07 (main + REVIEW), u4d5_c16 (main), u4d5_c15 (main), u4d5_c01 intro   file: src/data/unit4/lesson5.ts:161 (c07), :112 (c16), intro :30
quote: c07 "{F} mesajda bacın olub-olmadığını soruşur. Tutaq ki, bacın yoxdur."; c01 "{F} video zəngdə ailə albomunu göstərir və sənin ailəni soruşur."; c15 "{f} sənin ailən haqqında maraqlanır. Qardaşın və bacın var."
conflicts with: u4d3_c13 chat F "Is she your sister?" / u4d4_c03 F "Is she ___ sister?" / u4d4_c13 F "Who's he?" -> "He's my brother" / u4d6_c10 F "Is this your sister? How old is she?"
why illogical (learner's view): Tessa has looked at the learner's sister and brother in three earlier lessons, yet in Dərs 5 she asks by message whether the learner has a sister, and "interested in your family" as if for the first time.
fix: c07 and c16: make the asker a course-mate ("Kurs yoldaşın mesajda ... soruşur", as c10/c13/c09 already do) or let Tessa ask about something new ("Do you have a son too?" / her own "I have a brother. And you?" is fine as a sentence about herself); intro: "{F} video zəngdə ailə albomunu göstərir və öz ailəsindən danışır."   needs new audio: no (c07, intro are text; c16 line "I have a brother. And you?" can stay)
seen before: partly (3-10 / 2-13 fixed only c09, c10, c13; c07, c16, c15, intro still ask as if new)

### 4-3  [C small]
card: u4d1_c13 (main + REVIEW) vs u4d1_c17 / u4d1_c01 / u4d1_c10   file: src/data/unit4/lesson1.ts:266 (c13), :232 (c17), :44 (c01)
quote: c13 "{F} ilk dəfə sənin evinə gəlir. Qapını açırsan. Onu qarşıla." ; c17 "{F:gen} evinə ilk dəfə gəlirsən. O, qapını açır." ; c01 "{F} sənə evinin qapısını açır və ailə albomunu göstərir."
conflicts with: each other (whose home, who is the first-time guest)
why illogical (learner's view): The part opens at Tessa's door (Tessa is host, learner is guest), then in one card Tessa is the first-time guest at the learner's door, then the door is İlora's (c14). The "first time" at two different homes in one short lesson, with the intro promising only Tessa's door.
fix: c13 prompt: "{F} ilk dəfə sənin evinə gəlir" -> "{F:gen} qonağı gəlir. Qapını sən açırsan, onu qarşıla." is still odd; simplest: keep c17 as is and make c13 "{F} sənə qonaq gəldi — qapını açırsan"; or move c13 REVIEW/main to a neutral scene ("Qonşu sənin qapına gəlir").   needs new audio: no
seen before: no

### 4-4  [C small]
card: u4d8_c10 (main + REVIEW)   file: src/data/unit4/lesson8.ts:158 (main), :163 (REVIEW)
quote: "Tanışın dediyi yaşı yığ." with audio "Is he sixty-five?" / REVIEW audio "Is she thirty-six?"
conflicts with: situation itself
why illogical (learner's view): The prompt says the acquaintance "said the age", but what is heard is a question about a guess ("Is he sixty-five?"), so no age is stated; the learner is asked to type a number that nobody told.
fix: prompt "Tanışın soruşduğu yaşı yığ." (or change the audio to "He's sixty-five." / "She's thirty-six.").   needs new audio: no if only the prompt is changed
seen before: no (round 2 only added the context line)
