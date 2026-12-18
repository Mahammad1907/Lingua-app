# Bölmə 3 fixes (src/data/unit3/* only)

## 1. Findings
| id | change |
|---|---|
| 3-1 | lesson5a.ts c07 prompt: "{G} video zəngdə yeni qoşulan kişi dostunu göstərir" (the Turkish man is a new man, the Georgian one stays c08); c03 + c07 name {G} instead of anonymous "Qız"; lesson5b.ts c04 prompt "{G}" |
| 3-2 | lesson5b.ts c11 prompt: French friend is now in the hostel kitchen (no video call); audio "Is she from Germany?" unchanged |
| 3-3 | refuted, not changed |
| 3-4 | lesson6.ts c12 (main+REVIEW): model answer is now "I'm from [ölkə]. I live in [şəhər]." with example "I'm from Azerbaijan. I live in Baku." (rule already accepted both forms); "but" stays only in c09 (role play) |
| 3-5 | lesson3a.ts (c14 main/REVIEW, c11 main/REVIEW) and lesson3b.ts (c16 main/REVIEW): prompt "Eşitdiyin millətin adını yaz." |
| 3-6 | "Rol oyunu:" added: lesson1.ts c05R, c14 main, c14R; lesson6.ts c09; lesson4.ts c10R |
| 3-7 | lesson4.ts c03R "biletini" (no Georgian bag), c16 "sənə baxıb" (no passport) |
| 3-8 | lesson1.ts c05R and c11R and lesson4.ts c15R: partner "Yeni üzv" instead of "İş yoldaşı" (also moved to stranger voice) |
| 3-9 | refuted, not changed |
| 3-10 | lesson3b.ts c11 REVIEW: SMITH ANNA -> SMITH MARIE (name field rule, explanations) |
| 3-11 | lesson1.ts c13 REVIEW: option "slowly" -> "Baku" (and its explanation). NEEDS lead action: src/data/errorKindTags.ts line 507 key `a1_en_b3_d1_2|u3d1_c13|review|option="slowly"` must become option="Baku" (check-error-kinds fails until then) |
| A8 (first audit) | lesson4.ts: QUESTION_MISTAKES -> questionMistakes(country); each task's own country (Turkey/Russia/Georgia/Germany) |
| A9 | exam.ts u3x_c14 (main + regrouped copy): "Really? Me too! I live here too." -> "Really? I live here too!" |
| first audit, u3d2a_c12 | lesson2a.ts: prompt now contains the friend's written question "Bu hansı ölkədədir?" (main + REVIEW) |
| first audit, u3d6_c09 | lesson6.ts: "Rol oyunu: kafedə tanış olduğun adama sonra mesaj yazırsan; ..." (no face-to-face writing) |
| first audit, u3d4_c15R | see 3-8 |
| X-17 | pools.ts b3_d5_p1: Ali -> Mehmet |
| X-18 | lesson1.ts u3d1_c16 REVIEW: Murad -> Ivan; lesson6.ts u3d6_c15 REVIEW: Murad -> Hans |
| X-19 | pools.ts b3_d8_p2: the Turkish "Aysel" is now "rəfiqən" (no name) |
| X-20 | see 3-10 |
| 3 other first-audit C items ("adam -> qız", "c13/c17 ilk dəfə", "L16 letter tasks") | not changed: too vague to locate a concrete contradiction |

## 2. X-1 (Bölmə 3)
All G/B lines of unit 3 were mechanically moved to `from: 'other'` + explicit `voice` (G -> strangerF, B -> strangerM; also gap.speaker). 152 spoken lines changed voice only (list in rec3.txt); per card-group: d1 14, d2a 8, d2b 7, d3a 12, d3b 12, d4 14, d5b 14, d7 14, d8 15, d6 4, exam 3, pools 20 (b3_d2/d3/d5/d6/d7 4 each), d5a 5 (the 5 in d5a are the {G} cards below were NOT moved; the 5 counted there are the anonymous review lines). voices-of now shows only 5 [girl] lines left.
In two-person talks (order tasks, dialog+gap) the second speaker got the other gender so both are not the same voice (u3d1_c13, u3d2b_c17, u3d3a_c12, u3d4_c13R, u3d5b_c13, u3d7_c13R, u3d8_c14).
Left with İlora (named {G} in the prompt, video call with a friend, nothing contradicts canon): u3d5a_c03 "He is OK."; u3d5a_c07 gap "He's from Turkey." (speaker 'G'); u3d5a_c08 main "Really? Nice!" and REVIEW "Really? Thanks!" (train, {G} already named); u3d5b_c04 reply "He's from Georgia." (replyBy 'G', video call). No İlora/Lamir line is a stranger, asks the learner's name or says Nice to meet you.
check-character-facts: 0 problems in unit 3 (4 left are unit 6).

## 3. Lines to record
Full list (155 lines, text | voice | card | note): /tmp/claude-0/s/316845319468/scratchpad/audit2/rec3.txt
Only 5 have NEW text: "Hello! My name is Ivan." strangerF u3d1_c16 REVIEW; "Hello! My name is Hans." strangerF u3d6_c15 REVIEW; "Really? I live here too!" strangerM u3x_c14 (+ regrouped copy); the other lines whose text did not change need a re-record only for the voice (G->strangerF, B->strangerM). u3d2a_c12 prompt quote ("Bu hansı ölkədədir?") is a written chat message, not voiced.
Note: the chat reply lines ("Me too!" etc.) keep their text; their voice follows `voice` now.

## 4. New names
Ivan, Hans (Murad), Mehmet (Ali), Marie (Anna in SMITH passport). Nothing else.

## 5. check-all
`check-all: 49 keçdi, 15 səhv, 0 paket yoxdur`. Unit 3 related errors left, not fixable in my files:
- check-error-kinds: errorKindTags.ts stale key `...u3d1_c13|review|option="slowly"` -> "Baku" (outside my files).
- check-written-quotes: "eyni personaj iki sətirdə danışır / ard-arda" for EVERY multi-stranger match task of units 1-3 (all rows are from 'other'); the script must compare from+voice instead of from. Cannot be satisfied in data with only two stranger voices.
- check-remote-audio / manifest stale (audio_manifest.json must be rebuilt after recording).
- check-voice-identity 238 (none mention b3_), check-unit4/unit6/word-memory/parts etc: other units (yesIDo undefined in unit6).
- check-situation: no unit 3 problem remains.
check-unit3, check-taught, check-cities, check-pools, check-free-answers, check-quality: PASS.
