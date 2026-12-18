# Bölmə 2 — round 5 logic audit (independent pass first, then compared with rounds 2–4)

Note: İlora, Lamir, Tessa and Nora do not appear in Bölmə 2 at all; no canon contradiction found. All strangers carry a stranger voice except the rows listed in 2-9. Round-4 rewritten prompts (table fixed2_6.md) were checked with special care: the prompts are now neutral, but the HINTS of the same cards now give the answer (2-1) and one REVIEW was missed (2-2).

### 2-1  [B medium]
card: u2d1a_c09 (main), u2d1b_c08 (main + REVIEW), u2d7a_c11 (main + REVIEW)   file: src/data/unit2/lesson1a.ts:96 ; lesson1b.ts:87 ; lesson7a.ts:185
quote: u2d1a_c09 hint "Üç söz eyni hərflə başlayır, yalnız biri dörd deməkdir — kartı xatırla." ; u2d1b_c08 hint "Yeddi sözünün iki hecası var — kartı xatırla." ; u2d1b_c08 REVIEW hint "Səkkizin yazılışında oxunmayan hərflər var — kartı xatırla." ; u2d7a_c11 hint "On ikinin öz ayrıca sözü var — kartı xatırla." ; u2d7a_c11 REVIEW hint "On birin öz ayrıca sözü var — kartı xatırla."
conflicts with: the round-4 rewrite of the same cards ("Qulaq as: hansı söz çatmır?" — the prompt no longer names the number precisely so the learner must catch it by ear)
why illogical (learner's view): The prompt was made neutral so that the learner hears which number is missing, but the hint (shown on request) now says which number it is ("dörd", "yeddi", "səkkiz", "on iki", "on bir") — the answer is handed over by the hint instead of the prompt. Rule 21: hints never give the answer.
fix: neutral hints that point to the skill only, e.g. u2d1a_c09 "Rəqəmin ilk səsinə qulaq as — kartı xatırla."; u2d1b_c08 "Rəqəmin hecalarına və ilk səsinə qulaq as — kartı xatırla." (both main and REVIEW); u2d7a_c11 "Sözün sonuna qulaq as: “teen” var, yoxsa yox? — kartı xatırla." (both)   needs new audio: no
seen before: no (round 4, 2-6 said "hints unchanged (they only point to card memory)" — but after the prompts became neutral the hints are the only place naming the number, so this is new)

### 2-2  [B medium]
card: u2d1a_c09 (REVIEW)   file: src/data/unit2/lesson1a.ts:96 (review block)
quote: "Oğlan 3-cü mərtəbəyə gedir. Hansı söz çatmır?" (gap: "Excuse me, ___, please."; options tea / three / two)
conflicts with: the same card's main version, which round 4 rewrote to "Qız liftdə mərtəbəni deyir. Qulaq as: hansı söz çatmır?"
why illogical (learner's view): The REVIEW still states the digit in the prompt, so the answer "three" is read off the prompt (digit -> word translation) and the listening is pointless; the explanation of the wrong option ("oğlan isə 3-cü mərtəbəyə gedir") repeats it.
fix: prompt "Oğlan liftdə mərtəbəni deyir. Qulaq as: hansı söz çatmır?" ; explanations "“two” ikidir, oğlan isə 3-cü mərtəbəni deyir." ; "“tea” çaydır, rəqəm deyil."   needs new audio: no
seen before: partly (4-2-6 listed u2d1a_c09 and fixed only the main card; the REVIEW was missed → still in the data, so NEW)

### 2-3  [B medium]
card: u2d6_c16 (main + REVIEW)   file: src/data/unit2/lesson6.ts:58
quote: main "Ofisdə yeni iş yoldaşı sənin e-poçtunu öyrənmək istəyir. Hansı söz çatmır?" (gap "Hi! What's your ___?", answer email) ; REVIEW "Kursda müəllim siyahı üçün e-poçtunu soruşur. Hansı söz çatmır?" (gap "What's your ___, please?", answer email)
conflicts with: situation itself (the situation names the answer's content)
why illogical (learner's view): The prompt says outright that the colleague wants your "e-poçt" and the answer is "email" — pure translation, the learner does not have to hear anything. The hint ("O, ünvanı yazmaq istəyir — telefon yox.") adds to it. Same kind of fault that round 4 fixed in the other cards.
fix: main "Ofisdə yeni iş yoldaşı sənə nəsə soruşur. Qulaq as: hansı söz çatmır?" ; REVIEW "Kursda müəllim siyahı üçün sənə nəsə soruşur. Qulaq as: hansı söz çatmır?" ; hints "Sözün mənasını kartdan xatırla." (both)   needs new audio: no
seen before: no (round 2 only removed a gender word from the hint; 4-2-6 did not list it)

### 2-4  [B medium]
card: u2d5_2_c15 (main) vs u2d5_2_c09 REVIEW, u2d5_2_c16 REVIEW, u2d5_2_c17 REVIEW (+ u2d5_c10 REVIEW, b2_d5_p2 POOL REVIEW)   file: src/data/unit2/lesson5.ts:177 (c15 main) ; :204 (c09 REVIEW) ; :231 (c16 REVIEW) ; :219 (c17 REVIEW) ; u2d5_c10 review ; pools.ts b2_d5_p2
quote: c15 main "Ofisdə katib yeni gələn qonağa salam verir." audio "Hello, Mr. Guliyev!" ; c09 REVIEW "Ofisdə yeni müdirin soyadı Guliyev. İş yoldaşı ona salam verir." ; c17 REVIEW "Ofisdə yeni müdirin yanına gedirsən, soyadı Guliyev." ; POOL b2_d5_p2 "Müəllim kişi tələbəni soyadı ilə çağırır: Guliyev." ; u2d5_c10 REVIEW "İdman zalında yeni üzv adını dedi… It's Hasanova." ; POOL REVIEW "Həkim qadın xəstəni soyadı ilə çağırır: Hasanova."
conflicts with: each other — in the same lesson Mr. Guliyev is a "new guest" (c15) and the "new manager" (c09 R, c16 R, c17 R) and in the pool a male student; Ms. Hasanova is the new teacher (c09, c16, c17, exam c10) but also a gym member and a patient
why illogical (learner's view): The learner is taught "Hasanova = the new teacher, Guliyev = the new manager" (rounds 2 decided so), then the same surnames are guests, students, patients. One name = one person.
fix: c15 main: "Ofisdə katib yeni müdirə salam verir." (audio unchanged); u2d5_c10 REVIEW reply surname "It's Rustamova." (new audio) or keep and accept ; POOL names: "Mr. Aliyev" / "Ms. Rustamova" (pool audio only if spoken — they are options, not audio)   needs new audio: no for c15; yes only if u2d5_c10 REVIEW reply is changed
seen before: partly (2-2/2-7 round 2 fixed teacher=Hasanova, manager=Guliyev in c09/c16/c17; c15 main "qonaq" and the pool/gym uses were not touched, so NEW)

### 2-5  [C small]
card: u2d3c_c12 (main), u2d3a_c08 (main), u2d3a_c14 (POOL REVIEW), u2d3b_c05 (REVIEW), u2d3c_c05 (REVIEW)   file: src/data/unit2/lesson3c.ts:171 ; lesson3a.ts:101 ; lesson3b.ts ; lesson3c.ts
quote: u2d3c_c12 hint "Birinci hərf “kyu”, ikinci “zi” kimi səslənir." (audio "Q, Z", answer QZ) ; u2d3a_c08 hint "İlk hərfin oxunuşu “ay”dır — kartı xatırla." ; u2d3a_c14 POOL REVIEW hint "ilk hərfin oxunuşu “ay”dır" ; u2d3b_c05 REVIEW hint "ortadakı hərfin oxunuşu “ay”dır" ; u2d3c_c05 REVIEW hint "ortadakı hərf “ou” oxunur"
conflicts with: the task (the learner is supposed to recognise the letters by ear)
why illogical (learner's view): The hint names the sound(s) that the learner is meant to identify, so the answer is given away; u2d3c_c12 literally lists both letters (Q, Z).
fix: u2d3c_c12 "Hər hərfə ayrıca qulaq as — Q ilə K-nı qarışdırma."; u2d3a_c08 "İlk hərfə diqqətlə qulaq as — kartı xatırla."; others "Ortadakı hərfə diqqətlə qulaq as." (no sound named)   needs new audio: no
seen before: no

### 2-6  [C small]
card: u2d2_c14 (main)   file: src/data/unit2/lesson2.ts:229
quote: hint "Oğlan “Is that right?” soruşdu — qız nömrənin düz olduğunu deyir."
conflicts with: the task (gap "Yes, that's ___"; answer "right")
why illogical (learner's view): The hint says what the girl answers ("nömrənin düz olduğunu deyir") — it gives the content of the gap, and the same kind of hint was already removed in the REVIEW in round 3 (2-12).
fix: hint "Oğlan nömrəni təkrar edib soruşdu — qız ona təsdiq cavabı verir. Kartdakı cavabı xatırla."   needs new audio: no
seen before: partly (3-2-12 changed the REVIEW hint only; the main hint is still in the data → NEW)

### 2-7  [C small]
card: u2d4_c13 (main + REVIEW)   file: src/data/unit2/lesson4.ts:196
quote: main first balloon "Istanbul? How do you spell it?" ; REVIEW first balloon "Paris? Can you spell it, please?" (prompts "Otel resepsiyası. Balonlara toxun…" / "Hava limanında qeydiyyat…")
conflicts with: situation itself (nobody has said the city yet)
why illogical (learner's view): The conversation, put in order, starts with a question that repeats a city name the guest never said; as a real dialogue it begins with an echo of something nobody said, so the "first" balloon is not obviously first (the learner can only guess from the hint).
fix: add the guest's line as the first balloon ("It's Istanbul." / "It's Paris.") or change the prompt to "Qonaq şəhərini dedi. Balonlara toxun, söhbəti sıraya düz."   needs new audio: yes if a balloon is added, no for the prompt fix
seen before: no

### 2-8  [C small]
card: u2d7b_c12 (REVIEW)   file: src/data/unit2/lesson7b.ts:202
quote: "Qız mesajda yaşını tam cümlə ilə yazır. Hansı söz çatmır?" (gap.voice strangerF, "I'm forty-two ___")
conflicts with: situation itself (message = writing)
why illogical (learner's view): The situation says the girl WRITES in a message, but the card is a listening/spoken gap with her voice. Rule 6: message → write.
fix: prompt "Qız yaşını tam cümlə ilə deyir. Qulaq as: hansı söz çatmır?" (or "Qız səsli mesaj göndərdi…")   needs new audio: no
seen before: no

### 2-9  [C small]
card: u2x_c11, u2x_c16 (exam); u2d1a_c08 (main row 3, REVIEW row 3); u2d2_c10 (main row 3); u2d1b_c09 (rows), u2d4_c16; also lesson6.ts:152,158; lesson8.ts:94,100; lesson7a.ts:93,99; pools.ts:115,117   file: src/data/unit2/exam.ts:104 (chat), :145 (rows 1 and 3) ; lesson1a.ts:84, :90 ; lesson2.ts:160, :166 ; lesson4.ts:142,148 ; lesson1b.ts:107,113
quote: exam u2x_c11 chat line "Phone number and email, please." (`from: 'other'`, no voice) ; exam u2x_c16 balloons 1 and 3 "Hello! What's your phone number?" / "Zero five zero, … Is that right?" (no voice, while balloons 2 and 4 are strangerM) ; u2d1a_c08 "Zero, please." / REVIEW "Two, please. Thank you!" (no voice, the other rows have strangerF/strangerM)
conflicts with: canon (every stranger in Bölmə 1–3 is `from:'other'` with an explicit voice — strangerF/strangerM)
why illogical (learner's view): Where the voice is missing the game picks a default voice, so the same conversation (u2x_c16: registrar asks, the other answers) is heard with an unrelated, possibly named-character voice; the two speakers of one dialogue do not stay two distinct people.
fix: give each such line an explicit `voice` (u2x_c16 balloons 1 and 3 strangerF; u2x_c11 chat strangerF/strangerM; the single rows of u2d1a_c08 etc. strangerF/strangerM, alternating with the neighbouring rows)   needs new audio: yes (the lines may already exist with a default voice — check build-audio-manifest)
seen before: no (2-X-1 of round 2 converted only the G/B lines; lines that never had a voice were not covered)

### 2-10  [C small]
card: b2_d7_p2 (POOL + POOL REVIEW) vs u2d7b_c11 / u2d8_c10 (learner persona)   file: src/data/unit2/pools.ts:106 ; lesson7b.ts form answers ; lesson8.ts form answers
quote: POOL "Həkim soruşur: “How old are you?” Sən 20 yaşındasan." ; POOL REVIEW "Sən 18 yaşındasan." ; forms: "How old are you?" answer [25] ; model answer "I'm twenty-five."
conflicts with: u2d7b_c09/c11, u2d8_c10/c13 model answers (the learner is 25) and the canon (the learner's brother Elvin is 20)
why illogical (learner's view): In the lessons the learner is Nadia, 25 (every form and model answer), but the pool says "you are 20" and "you are 18" — a different age for the same "you".
fix: POOL "Sən 25 yaşındasan." with options "I'm twenty-five. / I'm fine, thanks. / It's two five." ; POOL REVIEW "Sən 25 yaşındasan." with options "I'm twenty-five. / I'm five. / My name is twenty-five." (the 18/eight contrast changes to 25/five)   needs new audio: no (options are texts)
seen before: no

### 2-11  [C small]
card: u2d6_c17 (main)   file: src/data/unit2/lesson6.ts:208
quote: "Kurs yoldaşın mesaj yazır. Öz e-poçtunu yaz (istəsən, uydurma)." (chat partner "Kurs yoldaşı")
conflicts with: u2d6_c01 "Ofisdə ilk günündür: e-poçt ünvanları mübadiləsi." and the other main cards of the lesson (all "iş yoldaşı" / office)
why illogical (learner's view): The whole lesson is the first office day and every other main card has an office colleague; here suddenly a "course mate" writes. Round 4 moved the earlier lessons' office wording away from "iş yoldaşı", but this card in the office lesson itself now says "kurs".
fix: "Yeni iş yoldaşı mesaj yazır. Öz e-poçtunu yaz (istəsən, uydurma)." chat.partner "Yeni iş yoldaşı"   needs new audio: no
seen before: no

### 2-12  [C small]
card: u2d7b_c07 (main + REVIEW)   file: src/data/unit2/lesson7b.ts (u2d7b_c07)
quote: main "İdman zalında məşqçi dörd dolabın nömrəsini deyir. Hansı nömrələrdir?" (audio "Thirteen, forty, fifty, sixty") ; REVIEW "Hovuzda qəbul üç dolabın nömrəsini deyir."
conflicts with: u2d7a_c12 / c13 ("Qəbul sənin dolabını deyir", "Sənin dolabın 17-dir") — one locker is yours
why illogical (learner's view): Elsewhere the reception tells YOU your one locker; here a coach announces four unrelated lockers for no reason, so it is unclear why the learner would need them.
fix: "İdman zalında məşqçi dörd dolabın kodunu deyir: sənin yoldaşların dolabları." or "Qəbul dostlarının dörd dolabının nömrəsini deyir." (REVIEW likewise)   needs new audio: no
seen before: no
