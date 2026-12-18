# Audit 3 — Bölmə 1 findings (learner's-eye logic)

### 1-1  [B medium]
card: u1x_c09 (main)   file: src/data/unit1/exam.ts:92
quote: chat line "Hello! Nice to meet you." (strangerF, "Yeni həmkar") ; prompt "Yeni həmkar sənə yazır. Ona cavab yaz və özünü təqdim et."
conflicts with: d3_c06 note "Nice to meet you. — Adları deyəndən sonra deyilir."
why illogical (learner's view): The course taught that "Nice to meet you" comes after the names are said. Here the colleague says it in her very first message, before any name, and the learner is asked to introduce himself only afterwards.
fix: change her line to "Hello! I'm Aynur." (then "Nice to meet you" answer still fits) or prompt "…Yeni həmkar adını yazıb: “Hello! I'm Aynur.” Ona cavab yaz…"; keep rule answers.   needs new audio: yes (chat line voice)
seen before: no

### 1-2  [B medium]
card: d4_c12 (main + REVIEW)   file: src/data/screens/unit1.ts:62
quote: why="Tanışlığa cavab verdin, halını dedin və sağollaşdın."
conflicts with: the task itself (rule.goals=[meet / feeling]; prompt asks only to answer "Nice to meet you! How are you?")
why illogical (learner's view): After a correct answer the learner is told he also said goodbye, but no goodbye was asked or said.
fix: why="Tanışlığa cavab verdin və halını dedin."   needs new audio: no
seen before: partly (2-7 quoted the same why line as "conflicts with prompt" but the fix only changed the role-card reason; the why text is still in the data = still open)

### 1-3  [C small]
card: d1_c09 (main + REVIEW)   file: src/data/lesson1Design.ts:192 (main), :203 (REVIEW)
quote: "{B} görüşü bitirib gedir və mesajda “Hello!” yazır. Onun yerinə uyğun sağollaşma yaz." / REVIEW "{B} qonaqlıqdan çıxıb gedir və mesajda “Hi!” yazır."
conflicts with: situation itself
why illogical (learner's view): A friend who is leaving writes "Hello!" and the learner must write the goodbye "in his place" — nobody greets while leaving, and "in his place" is unclear (is the learner writing B's message?).
fix: "{B} görüşü bitirib gedir. Ona mesajla sağollaş." (hint: "Gedən dostuna nə yazırsan?")   needs new audio: no
seen before: partly (2-6 fixed only the channel word "mesajda"; the odd "leaving person says Hello" content stays)

### 1-4  [C small]
card: d1_c10 (main + REVIEW)   file: src/data/lesson1Design.ts:216-226
quote: pills "14:00 · Görüşdən əvvəl / ☕ Görüş bitdi · 16:30" ; REVIEW "19:00 · Zəngdən əvvəl / 📹 Zəng bitdi · 19:20", fields1.label "Görüşdən sonra"/"Zəngdən sonra"
conflicts with: lesson 1 meaning of Goodbye (said when parting)
why illogical (learner's view): The learner writes "Goodbye!" in a message AFTER the meeting/call has already ended — one says it at parting, not later.
fix: pills "… / ☕ Görüş bitir · 16:30" and labels "Ayrılarkən" / "Zəng bitəndə".   needs new audio: no
seen before: yes (2 "not changed: d1_c10 goodbye-before-meeting wording")

### 1-5  [C small]
card: d3_c13 (REVIEW)   file: src/data/unit1/lesson3.ts:132
quote: prompt "Başqa tanışlıq. …" rows: "Hi!" (from G), "My name is [ad]" (strangerM), "Nice to meet you."
conflicts with: canon (İlora/Lamir never take part in introductions)
why illogical (learner's view): A "tanışlıq" scene mixes İlora's greeting with a stranger man's name line; a learner reads it as İlora meeting the man for the first time while she is his course friend.
fix: use a stranger voice for "Hi!" (no `from: 'G'`) or change prompt to "Hər cümləyə mənasını qoş." (no scene claim).   needs new audio: no if only `from` removed (narrator/stranger already recorded) / yes if strangerF needed
seen before: partly (2 notes G "Hi!" kept deliberately)

### 1-6  [C small]
card: d4_c02 (REVIEW)   file: src/data/screens/unit1.ts:105-107
quote: "Ziyafət bitir. {G} qonaqlara yenə qeyd yazıb." with guest Nora says "How are you?" and guest "Nice to meet you!"
conflicts with: main d4_c02 (Nora already said "I'm Nora." at arrival)
why illogical (learner's view): At the end of the party a guest asks "How are you?" and another says "Nice to meet you!" as if everybody just arrived; greeting-time sentences at departure time.
fix: prompt "Ziyafət davam edir. {G} qonaqlara yenə qeyd yazıb." and keep Ali "door out" only if the Goodbye line stays; or move "How are you?" to a guest who just came in.   needs new audio: no
seen before: no

### 1-7  [C small]
card: d6_c09 (main + REVIEW)   file: src/data/unit1/lesson6.ts:111 (main), :115 (REVIEW)
quote: "Sənə kömək edən qıza mesaj yazırsan, adını bilmirsən." / "Sənə kömək edən oğlana mesaj yazırsan…"
conflicts with: situation itself
why illogical (learner's view): You have a chat with someone whose name you do not know; "Excuse me" (taught in d6_c03 as a spoken call-out to a stranger) is typed. Where did you get her contact?
fix: "Kafedə sənə kömək edən qızı səsləyirsən, adını bilmirsən…" but then it becomes speech; or keep writing and say "Qız sənə kömək etdi və öz nömrəsini verdi, adını yazmadı."   needs new audio: no
seen before: yes (2-10, partner renamed; the "no contact" doubt remains)

### 1-8  [C small]
card: u1x_c05 (main)   file: src/data/unit1/exam.ts:58 (why on next line)
quote: prompt "…yanındakı qadını kursdan tanıyırsan, amma adını bilmirsən." / why "Yeni tanışın adını soruşdun."
conflicts with: own prompt (she is known from the course, not a new acquaintance)
why illogical (learner's view): The woman is described as someone from the course, but the feedback calls her "yeni tanış".
fix: why="Tanışın adını soruşdun." or prompt "…yanındakı qadını ilk dəfə görürsən…".   needs new audio: no
seen before: no

### 1-9  [C small]
card: u1x_c13 (main)   file: src/data/unit1/exam.ts:120
quote: "İşdə həmkarın sənə kömək etdi və evə getdi. Ona bir mesaj yaz: həm təşəkkür et, həm sağollaş."
conflicts with: Goodbye = said when parting (lesson 1)
why illogical (learner's view): He has already gone home, so "Goodbye" is said after parting by message — odd after a lesson that ties it to leaving.
fix: "…kömək etdi və indi evə gedir. Ona mesaj yaz…"   needs new audio: no
seen before: no
