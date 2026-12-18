# Fixed 1 (Bölmə 1)
| # | verdict | change |
|---|---|---|
| 1-1 | CONFIRMED (stranger says "Nice to meet you" before any name) | src/data/unit1/exam.ts:92 chat line -> "Hello! I'm Aynur." (strangerF; ALREADY recorded, used in pools d2_p3). rule answers -> "Hi! I'm [ad]. Nice to meet you!" / "Hello! My name is [ad]. Nice to meet you!"; why + variant ex texts adjusted (:91,:95). check-exam-stage1 still green. |
| 1-2 | CONFIRMED (no goodbye asked/said in the why) | src/data/screens/unit1.ts:62 why -> "Tanışlığa cavab verdin və halını dedin." |
| 1-3 | CONFIRMED (friend leaving "writes Hello") | src/data/lesson1Design.ts:192 + :203 prompts -> "{B} görüşü bitirib gedir.\nOna mesajla sağollaş." (review: "...qonaqlıqdan çıxıb gedir. Ona mesajla sağollaş."), hints -> "Gedən dostuna nə yazırsan?" |
| 1-4 | CONFIRMED (Goodbye written after meeting ended) | lesson1Design.ts:216-231: pills "Görüş bitir · 16:30"/"Zəng bitir · 19:20", labels "Ayrılarkən"/"Zəng bitəndə" |
| 1-5 | CONFIRMED (İlora's "Hi!" in a stranger intro scene) | src/data/unit1/lesson3.ts:132 removed `from: 'G'` from the "Hi!" row (now narrator; narrator "Hi!" is recorded) |
| 1-6 | CONFIRMED (greeting phrases at "party ends") | src/data/screens/unit1.ts:~105 review prompt -> "Ziyafət davam edir, Ali isə gedir. {G} qonaqlara yenə qeyd yazıb." |
| 1-7 | REFUTED (small stylistic doubt; she may have given her contact, "Excuse me" typed is fine) | - |
| 1-8 | CONFIRMED | exam.ts:57 why -> "Tanışın adını soruşdun." |
| 1-9 | CONFIRMED | exam.ts:120 "...kömək etdi və indi evə gedir." |

Known refutations (4-5, 2-11) untouched.

## Spoken lines to record
None. The new u1x_c09 line "Hello! I'm Aynur." (strangerF) already has a recording (audioFiles.ts:265). d3_c13 review "Hi!" now narrator (existing narrator recording of "Hi!" assumed present; check-all raised no missing-audio error for it).

## New names
None new (Aynur already used in pools d2_p3 as the new classmate/colleague; same "newcomer" role).

## check-all (NODE_PATH tsdeps)
First line: "check-all: 61 keçdi, 3 səhv, 0 paket yoxdur, 2 köhnə". check-compile OK. Remaining 3, none a logic error from my files:
- check-word-memory: src/data/taskWords.ts is generated and stale; my change drops "you too" from "a1_en_b1_exam:u1x_c09" (now ["hi","i'm","nice to meet you"]); other units also stale. Run `node scripts/build-task-words.cjs` once after all agents finish (I did not, it rewrites other units' entries).
- check-remote-audio: audio/audio_manifest.json stale (`node scripts/build-audio-manifest.cjs`), same reason (generated; run at the end).
- check-voice-identity: 8 errors all in Bölmə 4-6 (u4d4_c07, u4d5_c13, b5_d5_p3, u6d3_c08, b6_d4_p3, u6x_c02), other units.
(Earlier transient check-error-kinds / check-situation errors were Bölmə 3-4 cards of other agents.)
