# Bölmə 2 — learner's-eye logic audit (findings)

Note: in Bölmə 2 the voice slots G / B are mostly anonymous NPCs ("yeni tanış", "kurs yoldaşı", "qəbul"). No İlora / Lamir / Tessa / Nora / Ofisiant fact is stated except the café waiter (d1b REVIEW, d7a REVIEW), who is not contradicted. `own(...)` rules accept any name/number/email by pattern; the listed "answers" are the model answers the learner sees, so contradictions there are real but low-severity.

### 2-1  [B serious-medium]
card: u2d2_2_c14 (REVIEW)   file: src/data/unit2/lesson2.ts:237 (hint) and :242 (explanation)
quote: hint "Nömrə çox sürətli deyildi — nə xahiş edirsən?" and explain "Nömrə çox sürətli deyildi, ona görə “More slowly”."
conflicts with: situation itself (G says "Sorry? More ___, please." because she could not follow B's number)
why illogical (learner's view): The text says the number was NOT fast, yet the correct answer is "More slowly". The reason contradicts the answer; the learner is told to ask for slower speech because it was not fast.
fix: "Nömrə çox sürətli idi — nə xahiş edirsən?" / "Nömrə çox sürətli idi, ona görə “More slowly”."   needs new audio: no

### 2-2  [B]
card: u2d6_c05 (REVIEW)   file: src/data/unit2/lesson6.ts:84
quote: prompt "Kurs yoldaşının e-poçtunu soruş." with chat.lines0 (G) "OK, bye!"
conflicts with: situation itself
why illogical (learner's view): The course mate has just said goodbye, and only then do you ask for the email. Saying goodbye at the start of the exchange; the learner is asked to write to someone who is leaving.
fix: change the partner line to "Hi! Nice to meet you!" (as in the main version, spoken by G) or "Hello!"   needs new audio: no (chat line is text)

### 2-3  [B]
card: u2d4_c07 (main and REVIEW)   file: src/data/unit2/lesson4.ts:56 (main), :62 (REVIEW)
quote: main "Qonaq çatda tanımadığın şəhəri yazdı." / REVIEW "Tanışın mesajda tanımadığın şəhəri yazdı." — chat line is "🎤" (a voice message)
conflicts with: the chat line "🎤" (u2d4_c15 says correctly "Qonaq səsli mesaj göndərib")
why illogical (learner's view): If the guest WROTE the city, you can see the spelling and "How do you spell it?" makes no sense. The thing shown is a voice message, so the prompt must say he/she SENT A VOICE MESSAGE.
fix: "Qonaq çatda səsli mesajla tanımadığın şəhərin adını dedi." / "Tanış səsli mesajla tanımadığın şəhərin adını dedi."   needs new audio: no

### 2-4  [B]
card: u2d2_c13 (main + REVIEW)   file: src/data/unit2/lesson2.ts:197 (main replies), :215 (REVIEW replies), :12 (model answer)
quote: REVIEW thread.replies "055 742 18 90" but the model second message is "050 321 45 67? Is that right?"; main: new member replies "050 321 45 67"
conflicts with: u2d2_c06 / u2d7b_c11 / u2d8_c10 / u2x_c11 — "050 321 45 67" is the LEARNER's own number
why illogical (learner's view): (a) In REVIEW the new gym member gives 055 742 18 90, but the shown model answer repeats 050 321 45 67 — the model answer checks a number that was never sent. (b) In the main version the other person's number is exactly the learner's own number (050 321 45 67), so asking for it and checking it is pointless/confusing.
fix: REVIEW model answer "055 742 18 90? Is that right?" (or generate from replies); main reply a different number, e.g. "055 281 40 96".   needs new audio: no

### 2-5  [B]
card: u2d2_c12 (REVIEW)   file: src/data/unit2/lesson2.ts:184, :191
quote: "İdman zalının qəbulu nömrəni mesajla yoxlayır. Nömrə düzdür. Təsdiqlə." chat "055 219 03 88? Is that right?"
conflicts with: u2d2_c06 "It's zero five zero, three two one, four five, six seven." (learner's number = 050 321 45 67) and u2d2_c15 main where 055 219 03 88 is a classmate's number
why illogical (learner's view): The gym reception checks "your" number but it is a different number than the learner's own, so "Nömrə düzdür" is false for the learner.
fix: use the learner's number "050 321 45 67? Is that right?" or say "dostunun nömrəsini yazıb"   needs new audio: no

### 2-6  [B]
card: u2d7a_2_c12, u2d7a_2_c13, u2d7b_c15, u2x_c12 (main + REVIEW)   file: src/data/unit2/lesson7a.ts:222, :231, :242, :247; lesson7b.ts:148, :156; exam.ts (u2x_c12)
quote: c12 "Qəbul sənin dolabını deyir." (seventeen); c13 "Sənin dolabın 18-dir."; u2d7b_c15 "Qəbul sənin dolabını deyir." (thirty-two); exam "qəbul dolabının nömrəsini deyir" (fourteen). REVIEW: nineteen / 13-dür / forty-one.
conflicts with: each other
why illogical (learner's view): The learner's own locker is 17, then 18, then 32 (and 14 in the exam) in the same gym within a few lessons. REVIEW has 19, 13, 41. A learner remembers a locker number.
fix: pick one number for "your locker" (e.g. 17) in all main cards; for the pool/REVIEW (swimming pool) one other fixed number (e.g. 19); other people's lockers stay different but say "başqa dolab"/"dostunun dolabı".   needs new audio: yes for those that use sound (c13 reply, u2d7b_c15 audio, exam c12)

### 2-7  [B]
card: u2d5_2_c09 vs u2d5_2_c17 (main), and c09/c16/c17 (REVIEW)   file: src/data/unit2/lesson5.ts:196 (c09), :214 (c17), :226 (c16), :204 / :219 / :231 (REVIEW)
quote: c09 "Kursun yeni müəllimi gəldi, soyadı Hasanova." ; c17 "Dərsdən əvvəl yeni müəllimin sinfə gəlir. O qadındır, soyadı Abbasova."
conflicts with: each other (and d5_2 c16 "Kursun müəllimi Hasanovaya", c15 REVIEW "yeni müəllimə … Ms. Aliyeva", u2d6_2_c09 "Ms. Abbasova", d8 c11 REVIEW registrar "Aliyeva", exam c10 "Kursun yeni müəlliminin soyadı Aliyeva")
why illogical (learner's view): The "new teacher" of the same course is Hasanova in one card and Abbasova in another; later she is Aliyeva. REVIEW: "yeni müdir" is Guliyev (c09, c16) and Aliyev (c17) in the same lesson. A learner cannot tell who the new teacher/manager is.
fix: decide: teacher = Ms. Hasanova everywhere (c17 → Hasanova; u2d6_2_c09 "Ms. Hasanova", c15 REVIEW/d8 c11 REVIEW/exam c10 → Hasanova or say "başqa müəllim"); manager = Mr. Guliyev (c17 REVIEW Aliyev → Guliyev). Audio changes needed where the surname is spoken.   needs new audio: yes (c17 main/REVIEW reply?, c15 REVIEW audio "Hello, Ms. Aliyeva!", u2d6_2_c09 audio)

### 2-8  [C small]
card: u2d6_c10 / u2d6_c17 / u2d6_c12 / u2d8_c12 / u2d8_c10 / u2x_c04 / u2x_c11   file: src/data/unit2/lesson6.ts:10 (MY = "It's K-B at mail dot com."), :210-216, :229, :243
quote: model answer for the learner's email: c10 "It's K-B at mail dot com." but c17/c12/d8/exam "paris5@mail.com"
conflicts with: u2d6_c11 (main) "Oğlan e-poçtunu deyir: kb@mail.com" (K-B is the boy's) and u2d6_c11 REVIEW / c13 "Qız e-poçtunu deyir: paris5@mail.com" (paris5 is the girl's)
why illogical (learner's view): The learner's example email is first the boy's address, then the girl's address — and both are shown as the learner's. Surnames likewise: learner form model "Mammadova" (a woman's form) with first-name model "A-L-I" (a man), d8 c09 "A-L-I-Y-E-V", exam c04 "Hasanova".
fix: use one persona (e.g. "kb@mail.com" or a neutral "ad@mail.com", surname "Mammadov"/"Mammadova" with a matching first name) in all model answers.   needs new audio: no (model answers only)

### 2-9  [C]
card: u2d4_c03, u2d4_c09 vs u2d4_c12, u2d4_c07, u2d4_c15 (main/REVIEW)   file: src/data/unit2/lesson4.ts:166, :222 vs :154-155, :55, :184
quote: c03 "Otel resepsiyasındasan. Şəhərinin adını dedin. Resepsiyaçı nə istəyir?" vs c12 "Oteldə qonaq şəhərini deyir, sən onu tanımırsan."
conflicts with: each other
why illogical (learner's view): In one card the learner is the hotel guest, in the next the learner is the receptionist. Same lesson, same hotel, the learner's role flips every card.
fix: keep the learner as the receptionist/registrar in all asking tasks and as the guest only in the "say your own name" tasks, and say it in the prompt ("Sən resepsiyaçısan" / "Sən qonaqsan").   needs new audio: no

### 2-10  [C]
card: u2d8_c03 (REVIEW)   file: src/data/unit2/lesson8.ts:47
quote: "Ziyafətin sonunda iş yoldaşı sənə yaxınlaşır."
conflicts with: u2d8_c01 "Kursun açılış ziyafəti"
why illogical (learner's view): The party is a course party; a "work colleague" has not been introduced there. Place/people jump.
fix: "Ziyafətin sonunda kurs yoldaşı sənə yaxınlaşır."   needs new audio: no

### 2-11  [C]
card: u2d7b_c14 (main, REVIEW), u2d7b_c16, u2d7b_c12, u2d8_c14 REVIEW   file: src/data/unit2/lesson7b.ts:100-108, :174; lesson8.ts:212
quote: G "I'm thirty. And you?" (c14 main), G "I'm twenty-five. How old are you?" (c16 main), B "I'm forty. And you?" (c14 REVIEW), B "I'm thirty years old" (c12 main), B "I'm thirty-five" (d8 c14 REVIEW), G "I'm thirty" (d8 c14 REVIEW)
conflicts with: each other (same voice slot, same gym/course, three different ages)
why illogical (learner's view): If G and B are the same two people the learner keeps meeting, their ages jump 25/30 and 30/35/40. Also pool: "Sən 20 yaşındasan" / "Sən 18 yaşındasan" vs the learner's model age 25 in forms and answers.
fix: mark the others clearly as different people ("yeni yoldaş", "başqa tanış") or keep G = 30, B = 35 everywhere; learner model age 25 in pool prompts.   needs new audio: yes if ages change

### 2-12  [C]
card: u2d4_c11 (main)   file: src/data/unit2/lesson4.ts:210-213
quote: audio "It's H-A-S-A-N-O-V." hint "Hər hərfi eşidən kimi yaz; “ey” və “i” səslərini qarışdırma."
conflicts with: the task itself (there is no E or I in Hasanov)
why illogical (learner's view): The hint warns about "i" (E) which is not in the word; it points the learner at a sound that does not occur.
fix: hint "Hər hərfi eşidən kimi yaz; A — “ey”, O — “ou”."   needs new audio: no

### 2-13  [C]
card: u2d4_c12, u2d4_c15 (main + REVIEW)   file: src/data/unit2/lesson4.ts:154-160, :184-190
quote: prompt "…nəzakətlə xahiş et" — accepted answer list includes "How do you spell it?"
conflicts with: the prompt
why illogical (learner's view): The prompt demands a polite request, but a non-polite sentence is also accepted (and the reason shows only "Can you spell it, please?").
fix: accept only "Can you spell it, please?" or drop "nəzakətlə" from the prompt.   needs new audio: no

### 2-14  [C]
card: b2_d1_p1, b2_d2_p3, b2_d4_p2, b2_d4_p3, b2_d6_p1, b2_d6_p3, b2_d7_p1, b2_d8_p3 (POOL and POOL REVIEW)   file: src/data/unit2/pools.ts
quote: wrong option feedback "Bu cavab vəziyyətə uyğun gəlmir." with reason e.g. "seven — 7." / "double — eyni hərf iki dəfə."
conflicts with: the wrong option the learner chose
why illogical (learner's view): The feedback after a wrong tap explains the CORRECT answer, not why the chosen option is wrong, and the same text appears for both wrong options.
fix: write one specific line per wrong option (e.g. "“1” — one, səsdə “seven” var.").   needs new audio: no

### 2-15  [C]
card: u2d6_c13 (main)   file: src/data/unit2/lesson6.ts (u2d6_c13)
quote: rows2 B "Paris? How do you spell it?" after G "It's paris five at mail dot com."
conflicts with: situation itself
why illogical (learner's view): "Paris" is a word the learner knows; asking how to spell "paris" while it is the city the learner just learned (d3b) feels odd. The unclear word is "five" or the address as a whole.
fix: use an unusual name, e.g. "It's lamiro five at mail dot com." → "Lamiro? How do you spell it?"   needs new audio: yes
