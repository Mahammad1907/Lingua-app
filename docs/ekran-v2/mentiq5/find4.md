# Learner's-eye logic audit - Bölmə 4 (round 5)

Pass done over all 358 lines of full4.txt. Source: /home/user/Lingua-app/src/data/unit4/. After the pass I compared with mentiq2/3/4 find4.md + fixed4.md. Most earlier problems are really fixed; what is left is small.

### 4-1  [C small]
card: u4d2a_c14 (main + REVIEW), u4d2a_c12 (main + REVIEW), and every card using otherMember()   file: src/data/unit4/lesson2a.ts:13
quote: "Ailə üzvünü This is my və onun adı ilə deyirsən."  (explain.reason of the wrong-answer variant "This is my mother." / "This is my sister.")
conflicts with: the tasks themselves (u4d2a_c14: "Şəkildəki qadın sənin anandır"; u4d2a_c12: "Bu qız sənin bacındır") - no name is asked or given
why illogical (learner's view): After a wrong answer the feedback says you say "This is my ... and her/his NAME", but the task has no name; the learner looks for a name that does not exist. (lesson2b.ts:185/191 already say "və ailə sözü ilə" - correct.)
fix: change to "Ailə üzvünü This is my və ailə sözü ilə deyirsən."   needs new audio: no
seen before: no

### 4-2  [C small]
card: u4d4_c09 (REVIEW)   file: src/data/unit4/lesson4.ts:186
quote: "O kişi atan deyil, babandır.\nQısa cavab ver."  (audio "Is this your father?", hint "Masadakı kişi sənin atan deyil")
conflicts with: situation itself
why illogical (learner's view): No scene is given - no table, no picture, no one who asks. "O kişi" has no earlier mention; the learner does not know who is asking or what photo is meant (all sister REVIEWs of this part name the call or the table).
fix: "Ailə yeməyində yeni tanış masadakı kişini göstərib soruşur. O kişi atan deyil, babandır.\nQısa cavab ver."   needs new audio: no
seen before: no

### 4-3  [C small]
card: u4d5_c14 (main)   file: src/data/unit4/lesson5.ts:87
quote: "{F} mesajda ailən haqqında soruşur. Qardaşın var. Sözlərdən cümlə qur."  (answer "I have a brother.")
conflicts with: u4d4_c13 "{F} çatda sənin şəklinə baxıb yazır. Şəkildəki oğlan sənin qardaşındır." ; u4d3_c13 F "Is she your sister?" ; u4d5_c15 (same lesson, fixed) "{f} öz ailəsindən danışır"
why illogical (learner's view): Tessa has already looked at the learner's brother and sister in Dərs 3-4, yet here she asks by message whether the learner has a brother, as if for the first time. Round 4 fixed c07/c15/intro but not c14 (its REVIEW already uses a course-mate).
fix: "Kurs yoldaşın mesajda ailən haqqında soruşur. Qardaşın var. Sözlərdən cümlə qur."   needs new audio: no
seen before: partly (4-2 round 4 pattern; c14 was not in its list)

### 4-4  [C small]
card: u4d1_c13 (main + REVIEW) / u4d1_c14 (main)   file: src/data/unit4/lesson1.ts:266 ; :277
quote: c13 "{F} sənə qonaq gəlir. Qapını açırsan." ; c14 "{G:gen} qapısı. {B} dostu ilə gəlir." ; intro u4d1_c20 "{F} ailə albomunu göstərir. ... sonra qonağı qarşılayırsan."
conflicts with: u4d1_c17 "{F:gen} evinə ilk dəfə gəlirsən. O, qapını açır." and u4d1_c09 (Tessa's album)
why illogical (learner's view): In one short part the door is Tessa's (c17, c09), then the learner's own (c13), then İlora's (c14) with no sign of a move; the intro promises only Tessa's album and a guest.
fix: c14 prompt "{G:gen} qapısı" -> keep, but add intro line "...sonra müxtəlif qapılarda qonaqları qarşılayırsan"; or make c13 "{F:gen} qapısındasan, o səni qarşılayır - sən də ona Hello! Welcome! de (qonaq özü ilə yeni dost gətirib)". Simplest: change intro u4d1_c20 subtitle to "Ailə albomuna baxırsan, sonra qonaqları qarşılayır və tanış edirsən."   needs new audio: no
seen before: yes (4-3 round 4: only "ilk dəfə" wording fixed, the place changes remain)

### 4-5  [C small]
card: u4d6_c12 (REVIEW) vs u4d6_c10 (REVIEW)   file: src/data/unit4/lesson6.ts:278 ; lesson6.ts:~228
quote: c12 REVIEW "Nənənin ad günü üçün qonaq siyahısı. Babanın və nənənin yaşını yaz (istəsən, uydura bilərsən)." answers 65 / 60 ; c10 REVIEW "Is this your grandfather? How old is he?" -> "He's sixty-two."
conflicts with: each other (the learner's grandfather)
why illogical (learner's view): "Nənənin ad günü" = the learner's grandmother's birthday, so "baban" is the learner's grandfather, fixed as 62 in c10 REVIEW and shown as 65 in the model answer here.
fix: grandfather model answer 62 (or "Nənənin" -> "Kurs yoldaşının nənəsinin ad günü ... babasının və nənəsinin yaşı")   needs new audio: no
seen before: partly (3-12 only changed the main card; review "unchanged")

### 4-6  [C small]
card: u4d3_c15 (main) and u4d3_c13 (REVIEW)   file: src/data/unit4/lesson3.ts:222 ; :204
quote: "Telefonunda {f:dat} şəkil göstərirsən: qardaşın və həyat yoldaşı.\nDe: bu, qardaşımdır. Bu da onun həyat yoldaşıdır." / "Çatda şəklinə baxırlar: qardaşın və həyat yoldaşı."
conflicts with: u4d6_c13 REVIEW "He's my brother. He's twenty." ; u4d3_c05 "qardaşının adı Elvindir" (learner's brother = Elvin, 20, engineer/student)
why illogical (learner's view): The same learner's brother is a 20-year-old student/engineer in other lessons but here he is married; the learner has never been told he has a wife (only the sister's husband is established).
fix: make the picture Tessa's/friend's brother ("{f} ... qardaşı və həyat yoldaşı" - the learner says "This is his wife" about her brother) or "dostunun qardaşı"   needs new audio: no (learner-spoken)
seen before: yes (3-1 note; round 2 left it "kept")

### 4-7  [C small]
card: u4d3_c12 (word example) / b4_d3_p2 (POOL REVIEW) / u4d3_drag (REVIEW) / u4d3_c16 (REVIEW)   file: src/data/unit4/lesson3.ts (c12 example, drag REVIEW), pools.ts (b4_d3_p2)
quote: "This is my wife. Her name is Lala." ; "Sən kişisən və həyat yoldaşını ... Onun adı Laladır." ; REVIEW "This is my sister. Her name is Lala. This is her husband. His name is Rauf." ; "This is my husband. His name is Rauf." (example / pool)
conflicts with: each other (Lala = the learner's/speaker's wife in three places, the neighbour's sister in the drag REVIEW; Rauf = husband of the speaker, of the learner's persona, and of the neighbour's sister)
why illogical (learner's view): One name = one person: Lala is a wife and a sister, Rauf is "my husband" for different speakers; the learner cannot tell who they are.
fix: drag REVIEW: sister Sevda / husband Elvin-free name (e.g. Aysel / Murad); keep Lala+Rauf only as the two example/pool "invented spouse" names   needs new audio: yes (drag REVIEW line)
seen before: partly (2-22 renamed Tessa's brother; Lala/Rauf reuse remains)

### 4-8  [C small]
card: pattern - u4d2b_c12, u4d3_c09, u4d3_c15, u4d6_c10, u4d6_c13, u4d8_c08, u4d8_c13, u4d8_c14   file: src/data/unit4/lesson2b.ts:114 ; lesson3.ts:116,221 ; lesson6.ts:214,... ; lesson8.ts
quote: "De: ata-anan Bakıdadır." / "De: bu, bacımdır, onun adı Nigardır." / "De: o, 30 yaşındadır." / "De: bu, qardaşımdır. Bu da onun həyat yoldaşıdır."
conflicts with: rule "the situation never hands the learner the answer's content"
why illogical (learner's view): The prompt gives the full Azerbaijani sentence and the learner only translates it; the "situation" (someone asks) is only decoration.
fix: not a text fix - accepted drill pattern if the owner decides ("De:" = translation task). Mention only so the pool/REVIEW can later use free versions (e.g. "Sənin bacın var - kim olduğunu və adını de").   needs new audio: no
seen before: no (never raised; likely owner-accepted)
