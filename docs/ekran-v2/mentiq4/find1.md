# Bölmə 1 — round 4 findings (learner's-eye)

### 1-1  [B medium]
card: d3_c12 (REVIEW)   file: src/data/unit1/lesson3.ts:165-166
quote: "Zal yoldaşınla yazışma bitir. Mesajla sağollaş." chat partner "Zal yoldaşı", from B, line "Bye!"
conflicts with: d3_c09 REVIEW (lesson3.ts:121) "İdman zalında gördüyün oğlan mesajda soruşur: “Hello! What’s your name?”" (the gym boy is a stranger who asks the learner's name; Lamir never asks the learner's name in Bölmə 1-3)
why illogical (learner's view): The only "gym boy" the learner knows is the stranger who asked his name two cards earlier; here "Zal yoldaşı" is voiced/labelled as Lamir (from B), so Lamir looks like a gym stranger, or the gym boy suddenly is Lamir.
fix: make the chat from 'other' with a stranger voice (strangerM), partner "Zal yoldaşı" unchanged, or rename partner to "Dostun" if it really is Lamir.   needs new audio: no (Bye! by strangerM exists in the narrator set; check)
seen before: partly (2-fixed1 kept "Zal yoldaşı" with B on purpose as a "friend chat partner"); NEW reason: the same gym context is a stranger in d3_c09 REVIEW.

### 1-2  [C small]
card: d1_c09 (main + REVIEW)   file: src/data/lesson1Design.ts:192 (main), :203 (REVIEW)
quote: "{B} görüşü bitirib gedir. Ona mesajla sağollaş." (scene d1/boy-leaving) / "{B} qonaqlıqdan çıxıb gedir. Ona mesajla sağollaş." (scene d1/boy-party-leaving)
conflicts with: situation itself (picture shows him leaving in front of you; present tense "gedir")
why illogical (learner's view): He is walking away right now, yet the learner is told to text him instead of saying goodbye to his face.
fix: "{B} görüşü bitirib getdi. Ona mesajla sağollaş." (REVIEW: "…çıxıb getdi.")   needs new audio: no
seen before: yes (3-3, prompt changed to the current text; the present tense "gedir" + picture remain)

### 1-3  [C small]
card: d3_c08 (main + REVIEW) and d3_c11 (main + REVIEW)   file: src/data/unit1/lesson3.ts:103, :109, :149, :152
quote: "Oğlanı dinlə. Necə cavab verərsən?" audio "Nice to meet you!" / "Yeni tanışın deyir: “Nice to meet you!” Cavab ver."
conflicts with: d3_c06 note "Adları deyəndən sonra deyilir." (no name was said in the scene)
why illogical (learner's view): The learner was just taught that "Nice to meet you" comes after names are said, but here it is the first and only thing a stranger says; nobody has said a name.
fix: add "Adlarınızı dediniz." / "O adını dedi." to the prompts (as d8_c03 already does: "Ziyafətdə oğlan adını dedi və sənə deyir.").   needs new audio: no
seen before: yes (3-1 fixed the same pattern in the exam card u1x_c09 only; the lesson 3 cards were not touched)

### 1-4  [C small]
card: u1x_c11 (main)   file: src/data/unit1/exam.ts:105-106
quote: "Kursda fasilədir. …" row "Goodbye!" → "Bye!" (from other, strangerF)
conflicts with: situation itself
why illogical (learner's view): At a course break nobody leaves, and the Goodbye is said by an unknown woman, while Thanks!/How are you? come from İlora and Lamir.
fix: prompt "Kursda dərs bitdi. …" (the break → end of class), keep the rows.   needs new audio: no
seen before: no
