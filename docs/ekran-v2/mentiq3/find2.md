# Bölmə 2 — third-round logic audit (findings)

Overall: after rounds 1–2 the unit is largely coherent (numbers, spelled words, audio digits, voice/gender of named stranger lines all checked and consistent). Remaining items are small. No İlora/Lamir/Tessa/Nora fact appears in Bölmə 2 (all strangers are strangerF/strangerM); no contradiction with canon found.

### 2-1  [B medium]
card: u2d8_c03 (REVIEW)   file: src/data/unit2/lesson8.ts:47
quote: audio "Excuse me, what's your email? Thanks!"  (prompt: "Ziyafətin sonunda kurs yoldaşı sənə yaxınlaşır. O nə soruşur?")
conflicts with: situation itself
why illogical (learner's view): The person thanks you in the same breath as asking, before you have given anything. "Thanks!" is a reaction to a received thing, so the learner hears thanking before being given.
fix: audio "Excuse me, what's your email, please?" (options/answer unchanged)   needs new audio: yes
seen before: no (round 2 changed only "iş yoldaşı" → "kurs yoldaşı" in this card, 2-10; the "Thanks!" is still in the data)

### 2-2  [C small]
card: u2d5_2_c16 (main + REVIEW)   file: src/data/unit2/lesson5.ts:226 (main), :231 (REVIEW)
quote: prompt "Kursun müəllimi Hasanovaya ilk dəfə mesaj yazırsan." / "Yeni müdirin Guliyevə ilk dəfə mesaj yazırsan." — but chat.lines0 from the partner is "👋"
conflicts with: the chat itself (the partner's 👋 is already a message to you)
why illogical (learner's view): "You write the first message" while the chat already shows her/his wave sent before yours. Not the first message.
fix: "…Hasanova sənə 👋 göndərdi. Ona nəzakətlə salam yaz." / "…Guliyev sənə 👋 göndərdi. …" (or remove the 👋 line)   needs new audio: no
seen before: no

### 2-3  [C small]
card: u2x_c10 (exam)   file: src/data/unit2/exam.ts:93
quote: why "-yeva ilə bitən soyad qadınındır — Ms."  (surname in the task: Hasanova)
conflicts with: the task (Hasanova ends in -ova, not -yeva); u2d5_2_c09 says "-ova ilə bitən soyad qadınındır — Ms."
why illogical (learner's view): The explanation names an ending that is not in the surname shown.
fix: "-ova ilə bitən soyad qadınındır — Ms."   needs new audio: no
seen before: no

### 2-4  [C small]
card: u2d1a_c12 (main + REVIEW)   file: src/data/unit2/lesson1a.ts:~145 (REVIEW prompt "Kafedə səs-küy var."), main just above
quote: main rows "Four, please. Thank you!" (strangerF) then "You're welcome."; REVIEW rows "One tea, please. Thank you!" (strangerM) then "You're welcome."; REVIEW prompt "Kafedə səs-küy var." with the learner's own row "Sorry? Say that again, please." (the learner acts as the server)
conflicts with: u2d1a_c03 main "Kafedəsən, çay sifariş edirsən." (learner is the customer) and the order of events
why illogical (learner's view): (a) the other person says "Thank you!" right after repeating the request, before the lift button is pressed / the tea is served; (b) in the café REVIEW the learner has become the waiter ("Sorry? Say that again"), while elsewhere in the lesson the learner orders tea.
fix: (a) move "Thank you!" into the last line: rows2 "Four, please." and rows3 "Thank you!"/"You're welcome." as a pair, or have the learner's reply come after an action; (b) REVIEW prompt "Kafedə səs-küy var. Ofisiant sənin sifarişini eşitmir." with the learner's lines as the customer.   needs new audio: yes if lines change
seen before: no

### 2-5  [C small]
card: u2d8_c13 (REVIEW)   file: src/data/unit2/lesson8.ts:198
quote: model answer "I'm twenty-five. And you?" — reply "Nice!"
conflicts with: the learner's own question "And you?"
why illogical (learner's view): The learner asks "And you?" and the colleague answers "Nice!" — the question is ignored (the main version answers "I'm thirty-two.").
fix: reply "I'm thirty-five. Nice!" or "I'm thirty. Nice to meet you!"   needs new audio: yes
seen before: no (2-11 is about ages jumping, not this)

### 2-6  [C small]
card: u2d2_c04 (REVIEW)   file: src/data/unit2/lesson2.ts:60
quote: chat partner (Yeni iş yoldaşı) "Hello! How are you?" — prompt "Yeni iş yoldaşına mesaj yazırsan. Sözlərdən nömrəsini soruşan sual qur."
conflicts with: situation itself
why illogical (learner's view): The colleague greets with "How are you?" and the learner's only answer is a question about the phone number; the greeting is ignored. (The main version "Hi! Nice to meet you!" has the same shape but is milder.)
fix: partner line "Hello!" (as in other REVIEWs, e.g. u2d6_c05 REVIEW)   needs new audio: no
seen before: no

### 2-7  [C small]
card: u2d5_2_c17 (main + REVIEW)   file: src/data/unit2/lesson5.ts:214 (main), :219 (REVIEW)
quote: "O qadındır, soyadı Hasanova." / "O kişidir, soyadı Guliyev." → answer "Hello, Ms. Hasanova!" / "Hello, Mr. Guliyev!"
conflicts with: situation itself
why illogical (learner's view): The situation states the gender, so Mr./Ms. is read off the prompt and not chosen by the learner (translation, not speaking). A real learner would have to decide from the name or the person.
fix: "Dərsdən əvvəl yeni müəllim sinfə gəlir: Hasanova. Ona nəzakətlə salam ver." (the learner decides Ms. from -ova; card c08/c09 teach it)   needs new audio: no
seen before: no

### 2-8  [C small]
card: u2d5_2_c09 (main, REVIEW) and u2x_c10   file: src/data/unit2/lesson5.ts:196, :204; exam.ts:94
quote: prompt "Kursun yeni müəllimi gəldi, soyadı Hasanova. Ona salam verirsən. Hansı söz çatmır?" gap.voice strangerM; REVIEW "…Guliyev. Ona salam verirsən." gap.voice strangerF
conflicts with: who speaks ("sən" = the learner, but the sentence is played in a stranger's voice, male in one card and female in the next)
why illogical (learner's view): The learner is told "you greet her" but hears a man (or a different woman) say the greeting; the learner's own line has a changing stranger voice.
fix: prompt "…Kursun yeni müəllimi gəldi (Hasanova). Qonşu tələbə ona salam verir." with the speaker as that student (gap.voice matching), or keep "sən" and note the voice is a model.   needs new audio: no
seen before: no (round 2 moved G/B to strangers, 2-7 only about names)

### 2-9  [C small]
card: u2d1b_c12 (REVIEW)   file: src/data/unit2/lesson1b.ts:152
quote: "İş yoldaşına taksinin nömrəsini yazdın. O təşəkkür edir." — chat "Eight? Thanks!"
conflicts with: situation itself
why illogical (learner's view): "Taksinin nömrəsi" is unclear (plate? phone?) and a colleague asking "Eight?" does not follow from it. The main version (bus number to a classmate) is clear.
fix: "İş yoldaşına liftin mərtəbəsini yazdın: 8. O təşəkkür edir." (or "taksi nömrəsi" → "avtobusun nömrəsi")   needs new audio: no
seen before: no

### 2-10  [C small]
card: u2d5_c10 (main), u2d4_c10 (main)   file: src/data/unit2/lesson5.ts (u2d5_c10 reply), lesson4.ts (u2d4_c10 gap "Mammadov")
quote: u2d5_c10 reply "It's Mammadov. M-A-double M-A-D-O-V." ; u2d4_c10 prompt "…oğlan qonağın soyadını hərf-hərf oxuyur: Mammadov." ; learner's own model surname "Mammadova"
conflicts with: persona "Nadia Mammadova" (accepted persona, but strangers share the same surname)
why illogical (learner's view): The new student at the registration desk is "Mammadov", the learner is "Mammadova" in the next form — looks like the same person/relative. Different strangers should not repeat the learner's surname.
fix: use another surname for the strangers (e.g. "Rustamov" / "Rustamova")   needs new audio: yes (u2d5_c10 reply, u2d4_c10 gap)
seen before: no

### 2-11  [C small]
card: u2d1b_c12, u2d2_c06, u2d2_c12, u2d6_c17, u2d7b_c13 REVIEW ("Kurs yoldaşı" with stranger voice)   file: lesson1b.ts:144, lesson2.ts, lesson6.ts, lesson7b.ts
quote: prompts "Kurs yoldaşına avtobusun nömrəsini yazdın", "Kurs yoldaşın soruşur", chat.partner "Kurs yoldaşı" with strangerM/strangerF
conflicts with: canon — İlora and Lamir are the learner's course friends (Bölmə 1)
why illogical (learner's view): "Kurs yoldaşı" (course mate) is an unnamed stranger voice while the learner already has two named course friends; the learner may wonder why İlora/Lamir are not the course mates.
fix: where the partner is not meant to be İlora/Lamir say "yeni kurs yoldaşı" / "başqa qrupdan yoldaş"   needs new audio: no
seen before: no (round 2 note says the G/B slots are anonymous NPCs by design)

### 2-12  [C small]
card: u2d2_c14 (REVIEW)   file: src/data/unit2/lesson2.ts:238
quote: why "Yavaş danışmağı xahiş etdin." (task: dialog of two strangers, gap voice strangerF "Sorry? More ___, please.")
conflicts with: the task (the learner is not in the dialog)
why illogical (learner's view): The learner only completes a dialog between others, but the explanation says "you asked". Round 2 fixed the hint wording, but the "etdin" remained.
fix: "Qız yavaş danışmağı xahiş etdi."   needs new audio: no
seen before: partly (2-1 fixed the hint "sürətli idi"; this "etdin" is new)
