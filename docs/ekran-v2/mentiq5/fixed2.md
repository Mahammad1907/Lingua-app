# Bölmə 2 round 5 — fixed2_r5
## 1. Verdicts
| finding | verdict | change |
|---|---|---|
| 2-1 hints name the number | CONFIRMED | lesson1a c09 hint; lesson1b c08 main+review hints; lesson7a c11 main+review hints -> neutral listening hints |
| 2-2 u2d1a_c09 REVIEW digit in prompt | CONFIRMED | lesson1a review prompt "Oğlan liftdə mərtəbəni deyir. Qulaq as…", explanation "3-cü mərtəbəni deyir" |
| 2-3 u2d6_c16 situation hands "email" | CONFIRMED | lesson6 main+review prompts "…sənə nəsə soruşur. Qulaq as…", hints "Sözün mənasını kartdan xatırla." |
| 2-4 Guliyev/Hasanova reused | CONFIRMED | lesson5 c15 "katib yeni müdirə" (+ heard strangerF label so voice stays strangerF, existing recording); c10 REVIEW reply -> "It's Mahmudova."; pools b2_d5_p2 -> Rustamov / Mahmudova; errorKindTags keys renamed |
| 2-5 hints name letter sounds | CONFIRMED | lesson3a c08 (+ review hint of c10-type "ilk hərfin oxunuşu"), lesson3b c05 review, lesson3c c05 review, lesson3c c12 hint -> "diqqətlə qulaq as" |
| 2-6 u2d2_c14 hint | CONFIRMED | lesson2 hint reworded |
| 2-7 u2d4_c13 first balloon | CONFIRMED | prompt-only: "…qonaq/yolçu şəhərini dedi." (main+review), no new audio |
| 2-8 u2d7b_c12 review "mesajda yazır" | CONFIRMED | "Qız yaşını tam cümlə ilə deyir. Qulaq as…" |
| 2-9 missing stranger voices | PARTLY REFUTED / OWNER DECISION | Tried F/M alternation on voiceless rows: check-written-quotes fails ("same character speaks two lines" — only 2 stranger voices exist, 3-row matches/4-row dialogs repeat a voice). Reverted all row edits. Kept only u2x_c11 chat line voice strangerF (single line). Option: give distinct third voice or leave voiceless. |
| 2-10 pool age 20/18 | CONFIRMED | pools b2_d7_p2 -> 25 (options twenty-five / two five; I'm five / My name is twenty-five); errorKindTags renamed |
| 2-11 u2d6_c17 "Kurs yoldaşı" | CONFIRMED | prompt + chat.partner -> "Yeni iş yoldaşı" |
| 2-12 u2d7b_c07 coach lockers | CONFIRMED | "…yoldaşlarının dörd/üç dolabının nömrəsini deyir" |
Reviewer items: 6 u2d6_c15 CONFIRMED (title "Əlaqəni soruş", hint neutral, prompt "…əlaqə saxlamaq istəyirsən, amma bunun üçün lazım olan məlumatı bilmirsən" — "mesaj yaz" wording failed check-situation); 7 u2d5_c10 REVIEW CONFIRMED (reworded); 8 u2d4_c12/c15 REVIEW CONFIRMED ("necə yazıldığını bilmirsən"); 9 u2d1a_c10 REVIEW "Sinif otağın"; 10 u2d1b_c08 "avtobusun nömrəsini soruşur" (main+review). Items 1-2 = 2-1/2-2.
## 2. Spoken lines to record
- It's Mahmudova. | strangerF | u2d5_c10 (review)   (only new recording; "Hello, Mr. Guliyev!" strangerF already exists)
- optional (2-9 not applied): none
## 3. New names
Mahmudova / Mahmudov / Rustamov (0 hits before in src/data).
## 4. check-all
"check-all: 62 keçdi, 2 səhv". Left: check-voice-identity (1: missing recording "It's Mahmudova." strangerF u2d5_c10@review); check-remote-audio (audio_manifest.json stale — rebuild after recording: node scripts/build-audio-manifest.cjs). Also ran node scripts/build-task-words.cjs (regenerated src/data/taskWords.ts, needed by check-word-memory). Edited errorKindTags.ts only b2_d5_p2/b2_d7_p2 keys.
