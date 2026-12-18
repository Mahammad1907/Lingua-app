# Bölmə 2 fixes (round 4)
| finding | verdict | change |
|---|---|---|
| 2-1 course enrolment order | CONFIRMED (text-level) | lesson5.ts:21,59,59(form subtitle) "yeni mərhələyə yazılırsan"; lesson3a.ts:24 "Yeni qrupun siyahısı… Yeni müəllim"; lesson3c.ts:154 "Yeni müəllim adını soruşur". Full re-order = OWNER DECISION not needed; story now true |
| 2-2 opening party | CONFIRMED | lesson8.ts:2,19 "Kursun yeni mərhələsinin ziyafəti…" |
| 2-3 office before Dərs 6 | CONFIRMED | lesson1a.ts:55,120; lesson1b.ts:152-153; lesson2.ts:43,59-60,80,149,165,239 -> kurs yoldaşı / kurs binası / Kursda |
| 2-4 Ms. Abbasova | CONFIRMED | lesson6.ts:171 prompt "Ofisdə Ms. Abbasova e-poçt ünvanını deyir.\nÜnvanı yaz." |
| 2-5 Tbilisi "tanımırsan" | CONFIRMED | lesson4.ts:155,157,185,187; exam.ts:82,84 -> "amma yazılışını bilmirsən" (city unchanged, no new audio) |
| 2-6 prompts hand the answer | CONFIRMED but OWNER DECISION | Spans ~9 old tasks across 6 lessons. Smallest option: rewrite each voice prompt as a situation ("Düymələrə çatmırsan, 2-ci mərtəbəyə gedirsən"); gap prompts describe the speech instead of the digit. Not done. |
No audio changes: no spoken line changed. Partner names in chat headers changed (Kurs/Yeni kurs yoldaşı) - not voiced.
New names: none. errorKindTags.ts: no keys touched (none matched).
## check-all: "61 keçdi, 3 səhv, 0 paket yoxdur"
Left (none from unit2): check-voice-identity (own|a1_en_b6_d5/b6_d5_p4@review, unit 6); check-word-memory (src/data/taskWords.ts stale; regenerating changes 1 line, no u2 entries - needs build-task-words after all units finish, I restored it); check-remote-audio (audio_manifest.json stale: build-audio-manifest.cjs; run after all units).
