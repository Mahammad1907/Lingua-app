# Round 4 - Bölmə 4
| Finding | Verdict | Change |
|---|---|---|
| 4-1 pool b4_d7_p2 "Bacın mühəndisdir" | CONFIRMED (sister Nigar is a doctor) | pools.ts:126 prompt -> "Anan mühəndisdir."; distractor explanation -> "Anan qadındır, onun üçün She's deyilir." (answer unchanged) |
| 4-2 Tessa asks as if new | CONFIRMED (c07, c15, intro); c16 REFUTED (Tessa speaks about herself, "I have a brother. And you?") | lesson5.ts c07 main prompt -> "Kurs yoldaşın mesajda ..."; c15 prompt -> "{f} öz ailəsindən danışır. Sənin qardaşın və bacın var."; c01 subtitle -> "... və öz ailəsindən danışır." |
| 4-3 u4d1_c13 first-time guest at learner's home | CONFIRMED (minor) | lesson1.ts c13 main prompt -> "{F} sənə qonaq gəlir. Qapını açırsan." (c17 keeps learner as first-time guest at Tessa's) |
| 4-4 u4d8_c10 "dediyi yaşı" vs question audio | CONFIRMED | lesson8.ts main + review prompt -> "Tanışın soruşduğu yaşı yığ." (audio unchanged) |

Spoken lines to record: none (text-only changes).
New names: none.
check-all: "61 keçdi, 3 səhv, 0 paket yoxdur". Errors left, none from my edits to unit4 content logic:
- check-voice-identity: b6_d5_p4@review (Bölmə 6, other agent)
- check-word-memory: src/data/taskWords.ts stale (generated; run node scripts/build-task-words.cjs once all units finish)
- check-remote-audio: audio/audio_manifest.json stale (node scripts/build-audio-manifest.cjs; shared, run at the end)
Not touched: errorKindTags.ts, tests (no keys/answers changed).
