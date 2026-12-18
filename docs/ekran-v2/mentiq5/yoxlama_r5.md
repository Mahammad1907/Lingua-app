# Review of `git diff a51b548e 0b2f87a9 -- src/data` (round-5 text fixes)

Method: read the diff, then each changed card at 0b2f87a9 (git show, not the working tree). Checked remote/local audio entries, taskWords, lipSync, name uniqueness (Kamala, Orxan: 0 other hits; Rauf/Lala no longer in the changed card).
Format: card id | file:line | problem | fix text | severity

## Findings

1. u2d1a_c09 REVIEW | src/data/unit2/lesson1a.ts (review block of u2d1a_c09, ~line 105) | The main card was made neutral ("Qız liftdə mərtəbəni deyir. Qulaq as…") but the REVIEW still says "Oğlan 3-cü mərtəbəyə gedir." and the wrong-option explanations repeat "3-cü". Answer "three" is read off the digit. (find2 2-2, not fixed.) | prompt: "Oğlan liftdə mərtəbəni deyir.\nQulaq as: hansı söz çatmır?" ; explanation of wrong options: "“two” ikidir, oğlan isə 3-cü mərtəbəni deyir." / "“tea” çaydır, rəqəm deyil." | B

2. u2d1a_c09, u2d1b_c08 (main + REVIEW), u2d7a_c11 (main + REVIEW) | lesson1a.ts:96 ; lesson1b.ts:87,95 ; lesson7a.ts:185,193 | The prompts were made neutral in this range, but the hints still name the answer: "Üç söz eyni hərflə başlayır, yalnız biri dörd deməkdir", "Yeddi sözünün iki hecası var", "Səkkizin yazılışında…", "On ikinin öz ayrıca sözü var", "On birin öz ayrıca sözü var". The fix is undone by the hint. | hints: 1a_c09 "Rəqəmin ilk səsinə qulaq as — kartı xatırla."; 1b_c08 (main+review) "Rəqəmin hecalarına və ilk səsinə qulaq as — kartı xatırla."; 7a_c11 (main+review) "Sözün sonuna qulaq as: “teen” var, yoxsa yox? — kartı xatırla." | B

3. d3_c05 REVIEW | src/data/unit1/lesson3.ts:73 | Only the main hint was changed. REVIEW hint still "“Sən” yox, “sənin” mənasındakı sözü seç." = translates the answer (the exact finding 1-4), and differs from main. | "Qız kimin adını soruşur: öz adını, yoxsa oğlanın?" | B

4. d3_c05 main | lesson3.ts:65 | New hint "Oğlan kimin adını soruşur: öz adını, yoxsa qızın?" only repeats the prompt ("Oğlan qızın adını soruşur") — circular, no new help, but it no longer hands the word. Acceptable. | optional: "Adı kim deyir, kimin adı soruşulur? my — mənim, your — sənin deyil, qarşı tərəfin." NO: that gives answer; keep as is | C

5. d3_p2 main + REVIEW | src/data/unit1/pools.ts:53,55 | "Yeni tanışın adını dedi və sənə deyir" is ambiguous Azerbaijani: reads as "(someone) said the new acquaintance's name" (izafet), not "the acquaintance said his own name". Same for "Müəllim adını dedi". | main: "Yeni tanış öz adını dedi və sənə deyir: “Nice to meet you.”" ; REVIEW: "Müəllim öz adını dedi və sənə deyir: “Nice to meet you!”" | B

6. u2d6_c15 main + REVIEW | src/data/unit2/lesson6.ts:108-114 | Prompt "amma ünvanını bilmirsən" is ambiguous (ünvan = home address; the learner may answer "What's your address?", not taught), while title "E-poçtu soruş" and hint "Telefon yox, e-poçt soruşursan" still name the answer, so neutrality is moot (find2 2-3 partly). | Either keep prompt but say "e-poçt ünvanını" (consistent with title) or make title/hint neutral: title "Əlaqəni soruş", hint "Yazmaq üçün nə lazımdır — kartdakı sualı xatırla." and prompt "…amma ona yazmaq üçün lazım olanı bilmirsən." | B

7. u2d5_c10 REVIEW | lesson5.ts:122 | "İdman zalında yeni üzv adını dedi. Onun adı formada yazılıb, amma bir xana boşdur." is awkward/redundant (name said AND written) and does not say which field is empty, unlike main ("soyadı formada boşdur"). Title "Soyadı soruş"/hint "Ad yox, soyad soruşulur" name the answer anyway (consistent with 6). | "İdman zalında yeni üzvün adı formada yazılıb, soyadı xanası boşdur.\nOnunla danış." | B

8. u2d4_c12 REVIEW + u2d4_c15 REVIEW | lesson4.ts:160,190 | "Formaya düzgün yazmalısan, amma yazılışını bilmirsən" is clunky (Azerbaijani). Meaning OK. | c12: "Soyadı formaya yazmalısan, amma necə yazıldığını bilmirsən.\nNə edərdin?" ; c15: "…Onu siyahıya yazmalısan, amma necə yazıldığını bilmirsən.\nMesajla cavab yaz." | C

9. u2d1a_c10 REVIEW | lesson1a.ts:120 | "Sinfin 5-ci mərtəbədədir" can be read as "of the class". | "Sinif otağın 5-ci mərtəbədədir." (main "Ofisin 2-ci mərtəbədədir" is OK) | C

10. u2d1b_c08 main/REVIEW | lesson1b.ts:88,96 | "sürücüdən nömrəni soruşur" odd (asks which number the bus is). | "…avtobus gözləyir və sürücüdən avtobusun nömrəsini soruşur." | C

11. u4d4_c09 REVIEW | src/data/unit4/lesson4.ts:184 | Prompt now says "yeni tanış" but heard label is still `name: 'Danışan'` (other cards of the lesson use 'Yeni tanış'). | `heard: { who: 'other', name: 'Yeni tanış' }` | C

12. u3d4_c03 REVIEW | src/data/unit3/lesson4.ts:~72 | Only main was fixed. REVIEW "Qatarda qonşu sərnişin sənin biletini görür və soruşur" + "Are you from Georgia?" – a ticket does not show where you are from (same flaw as the old "pasport"). Also both gaps use `speaker: 'other'` with no explicit `voice` (canon: strangers need strangerF/strangerM). | "Qatarda qonşu sərnişin səninlə söhbətə başlayır və soruşur." ; add `voice: 'strangerM'` (main) / `'strangerF'` (review) only if recordings exist (else leave) | C

13. b5_d2_p3 (POOL) | src/data/unit5/pools.ts:44-47 | Owners now differ from the main lesson 5/2: notebook = Lamir's in main (u5d2_c08, lesson8:172), Ilora's in review/exam/pool(36), now Tessa's here; cup = Lamir's in main (lesson2:155), now Ilora's here. Rule "one possession = one owner" (first/main mention) is not kept. Laptop/wallet (Lamir) and pen (Tessa), book (Lamir) are consistent. Audio for all rows exists (checked remoteAudioFiles). | card 1: notebook -> Lamir's, laptop -> Tessa's? (Tessa's laptop was removed deliberately) : safest: card 1 rows "It's {NE:B}'s notebook." (from G, existing audio girl_753d51bf60), "It's {NE:F}'s…" keep only items not owned elsewhere; cup -> "{NE:B}'s cup" would collide with laptop owner, so use "It's {NE:G}'s cup" ONLY if lesson2:155 is accepted as the exception. Owner decision, minimal option: change main-pool owner of notebook to Lamir's and of cup to Lamir's, put Tessa on pen only. | B (needs owner decision; story still readable as a different scene)

14. u3d2b_c15 REVIEW | src/data/unit3/lesson2b.ts:117 | Shared hint "Seçdiyin adda gəlirmi?" in the USA review effectively says "yes, 'the' comes" (only "the USA" is accepted). Mild leak; "Seçdiyin adda" is also odd for a voice card (nothing is chosen). | main/REVIEW hint: "Bəzi ölkə adlarından əvvəl kiçik söz gəlir. Dediyin ölkədə gəlirmi?" (main), REVIEW: "Ölkə adından əvvəl kiçik söz lazımdırmı — yadına sal." | C

## Checked, OK (no problems)
- d1_c09 main + REVIEW (lesson1Design.ts:192,203): title "Dostunla sağollaş" fits, both consistent, not voiced.
- u2d1a_c03 main ("Kafedə sifariş verməyə hazırsan") ok; u2d1a_c09 main prompt; u2d1a_c10 main ("Ofisin 2-ci mərtəbədədir").
- u2d7a_c11 main + REVIEW prompts (neutral, consistent).
- u2d4_c12 / c15 main prompts ("Nə edərdin?", "Mesajla cavab yaz.").
- u2d5_c10 main prompt; u2d6_c15 main/REVIEW prompt text (modulo item 6).
- u3d2b_c15 main why/hint (UK/England contradiction removed; accepts both; no voice change).
- u3d4_c03 main prompt ("yeni tanış səninlə danışır").
- b3_d7_p2 main ("Yeni tanış soruşur"; REVIEW "Turist" consistent) – the pool/lang consistent.
- b3_d8_p2 (hint + variant "Söhbət qızdan gedir"; prompt/hint/variant now agree; wrong option text unchanged).
- u4d2a otherMember (explanation now matches the spoken answer "This is my + word").
- u4d3 drag REVIEW (Kamala/Orxan): names unique in src/data (0 other hits); why/hint/variants/explain/audio text all updated consistently (the ids rauf/nigar are internal only); audio: new strangerF line "This is my sister. Her name is Kamala. This is her husband. His name is Orxan." and narrator "This is my husband. His name is Orxan." both added to audioFiles.ts and the .m4a files exist in assets/audio.
- u4d4_c09 REVIEW prompt (grandfather, ok apart from item 11); u4d5_c14 ("Kurs yoldaşın", consistent with REVIEW "Kurs yoldaşın").
- u5d5_c08 ("köhnə telefonunu", no audio change).
- u5d6_c12 REVIEW (qələm kafedə, qutuda) – consistent with the pen-in-the-box rule.
- u5d7_c07 ("Axşamdır, sən hələ işdəsən"; F's chat "I'm at the cafe" fits evening).
- b5_d8_p2 both cards ("G sənin evində qalıb" / "G sənə qonaq gəlib"): consistent with "your bag", "I'm at home"; no new contradiction.
- b5_d2_p3 audio: all 6 rows have recordings in remoteAudioFiles with the matching voice (G=girl, B=boy, F=friend); lipSync entries present for the new girl/boy lines. Removed lines ("Ilora's wallet", "Tessa's laptop", Lamir's notebook friend) have no remaining users in src.
- u6x_c12 ("{F} şorbanı dadır"; options unchanged, c13 sets the grandmother scene).
- b6_d7_p1 REVIEW juice -> coffee: prompt, options, wrong-option notes, example line all updated; audio entries "My favorite drink are coffee." (new narrator), "Favorite drink is coffee." (new), "My favorite drink is coffee." and the combined "What's your favorite drink? — My favorite drink is coffee." already exist; taskWords juice -> your is right (the card now contains "your", no "juice"). Note: u6 exam.ts:176 still accepts "juice" as an alternative answer (fine, different card).
- audioFiles/remoteAudioFiles/lipSync/taskWords edits: consistent with the text changes (no spoken English line changed without audio, apart from items listed).

## Spoken-line audio check (item 6)
Changed voiced English lines in range: Kamala/Orxan lines (audio added), Lamir/Tessa pool rows (audio exists), favorite-drink coffee lines (audio exists). No other changed voiced English line. Nothing missing.

## Re-check (working-tree diff of unit1-4 + errorKindTags)
Checked all hunks. Fixed correctly: items 1-12, 14 (hints neutral, prompts neutral, d3_p2 "öz adını", d3_c05 review hint, u2d6_c15/c16, u2d5_c15 "müdirə" + heard strangerF, u2d4 wording, u2d1a/1b, u3d4_c03 review, u4d4_c09 heard label, 2-6/2-7/2-8/2-10/2-11). Audio: "It's Mahmudova.", Mr./Ms. Rustamov/Mahmudova(v), "Hello, Mr./Ms. …", "I'm five.", "It's two five." exist in audio_manifest.json and audioFiles.ts. errorKindTags keys match the new option texts.
Remaining:
- R1 (B) Mahmudova = two people: gym member (u2d5_c10 REVIEW reply "It's Mahmudova.", lesson5.ts:122) and woman patient (unit2/pools.ts b2_d5_p2 review). Fix: pool review -> another surname with 0 hits (e.g. "Alizada"/"Ms. Alizada", wrong options "Mr. Alizada"/"Ms. Alizadə"... needs new narrator audio + errorKindTags key rename), or change the c10 reply to a different new surname. Mahmudov appears only as a wrong option (ok).
- R2 (C) lesson7b.ts u2d7b_c07 main+REVIEW: "məşqçi yoldaşlarının dörd dolabının…" reads as the coach's colleagues; use "sənin yoldaşlarının" (main) / "dostlarının" (review): "…məşqçi sənin yoldaşlarının dörd dolabının nömrəsini deyir." ; "Hovuzda qəbul sənin yoldaşlarının üç dolabının nömrəsini deyir."
- R3 (C, optional) u2d6_c15 prompt "lazım olan məlumatı bilmirsən" is vague but acceptable; the learner is only guided by the hint "Mesaj yazmaq üçün nə lazımdır" (no leak).
Everything else OK.
