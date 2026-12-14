# Shared context for BilTalk screen catalog V2 (read fully)

BilTalk (repo /home/user/Lingua-app): English app for Azerbaijani adults, CEFR A1, Expo/React Native, phone screens 360x640.
6 units, lessons split into parts. All instructions to the learner are in Azerbaijani; English only what the unit teaches.

## The job
The user wants a NEW, much deeper screen catalog (V2) that replaces EVERY Duolingo-like task screen. Goal: 0% Duolingo-like screens.
Only the new-word screens ('word', 'teach') keep the old format; 'intro' and 'explain' are not tasks.
The full brief (by ChatGPT, approved by the user) is /home/user/Lingua-app/docs/ekran-v2/00_CHATGPT_TAPSIRIGI.md — READ ALL OF IT, it is the spec (sections 1–19, 21, 26 matter for design).
V1 catalog (7 screens S1 S2 S3 L1 R1 W1 W2), which V2 must improve: /home/user/Lingua-app/docs/YENI_EKRANLAR_KATALOQU.md.

## Verified facts (from code, Stage 1 audit: /home/user/Lingua-app/docs/ekran-v2/01_AUDIT.md — read it)
- 640 unique lesson task IDs (incl. 85 exam tasks in 6 unit exams); 555 review versions; 159 pool tasks (each with a review).
- Skill checks and daily review are assembled at runtime from tasks/review versions/pools — no separate tasks.
- Old skill balance (lesson tasks): speaking 169 / writing 147 / listening 110 / reading 214. Pools: reading 128, listening 28, writing 3, speaking 0.
- Per unit (sp/wr/li/re): U1 31/20/8/30 · U2 25/31/41/30 · U3 29/29/20/49 · U4 27/31/22/30 · U5 31/22/9/46 · U6 26/14/10/29.
- Skill of a task is decided by its TYPE in src/utils/skills.ts (voice→speaking, two→writing, write→listening if audio+letters/keypad else writing, choice/drag/profile→listening if audio else reading, match→reading). A new screen must state which ONE skill it records.
- 85 parts (79 lesson parts + 6 exams): 4–15 tasks each, median 7; 35 parts have ≤6 tasks. Variety rules must be feasible for small parts.
- Unit 1 same-screen pairs in real card order (V1 mapping): only 3 (d1_c11a–c11b S1, d5_c02–c04 L1, d7_c02–c05 L1); only 1 directly adjacent. (V1 catalog's "11" was wrong.)
- Speech: the on-device recognizer (expo-speech-recognition) is NOT available in Expo Go. Cloud path src/utils/cloudSpeech.ts → server/speech-proxy (Azure short-audio REST) is a private pilot, "not production", F0 tier (1 concurrent request), and EXPO_PUBLIC_SPEECH_PROXY_URL is not set in the repo. So on the phone today a spoken answer may always end as "Yoxlanmadı" (unverified, never an error). Every speaking screen needs a complete written path ("Yazaraq cavab ver" — recorded as writing, not speaking). Azure has Pronunciation Assessment that could be added to the same proxy (P1).
- Verified: cloud recognition recognizeRecording is called only in the old src/components/lesson/PacketLesson.tsx:285; the current lesson screen DesignLesson.tsx never calls it (onRecording sets result 'unverified' immediately). So in Expo Go EVERY spoken answer in all 6 units is 'Yoxlanmadı' today, even if a proxy existed. Wiring DesignLesson to cloudSpeech + deploying the proxy is a prerequisite for any speaking-heavy catalog.
- Verified: src/data/reviewSession.ts:28 excludes type 'voice' from the daily review (`reviewable`), because Expo Go has no recognizer. So speaking tasks never get spaced review today.
- User condition (docs/AGILLI_OYRENIM.md): no paid external AI (no LLM API); smart features are on-device rules; the app never claims "AI". Free answers are checked by rules/regex variants (see src/data/designLessonTypes.ts variants, src/utils grading), not by an LLM.
- Audio: every spoken line of the 640 tasks has a recorded file (except 9 display-only lines in U2). Voices: narrator, girl=İlora {G}, boy=Lamir {B}, friend=Tessa {F}, strangerF, strangerM, mascot. Every NEW English line needs a new recording (count them; the app size must not grow much — prefer reusing existing lines from audio/audio_manifest.json).

## User decisions that must NOT change
- Points, XP, bonuses, skill-ring coefficients, review intervals (1/3/7/14/30 days, src/utils/spacedReview.ts) and the progress system stay as they are. One task = one recorded result. Retention metrics (1/7/30 days) may only be proposed as a separate report.
- Lessons are not edited directly: an override map replaces a task by its ID with a new screen (same ID → progress and review keep working), switched on per pilot, unit by unit (Unit 1 first).
- Situation text on a screen: max 2, at most 3 short lines of Azerbaijani (learners do not read long text).
- Each unit has its own theme screen (docs/EKRAN_STRATEGIYASI.md §12: one code-drawn theme scene per unit, not a new task type).
- Audio serial (docs/SERIAL_HEKAYE.md) exists as a reward plan; AI phone call (docs/AI_ZENG.md) is postponed to the end (needs dev build + server).

## AGENTS.md rules that bind every design (/home/user/Lingua-app/AGENTS.md)
- No untaught English inside a unit (check docs/BOLME_1_XERITESI.md … BOLME_6_XERITESI.md and src/data/taskWords.ts). No "…" shown to the learner. No Azerbaijani city except Baku.
- Face to face → speak; message → write.
- Orange = forward/partial; green/red only after an answer.
- No scroll at 360x640.
- Free answers: the situation must never hand the learner the answer.
- New screen types need a mockup first.

## Material to use (read what your angle needs)
- Old task data dumped per unit (full content, review version, neighbours, skill, audio status): /tmp/claude-0/s/003599019786/scratchpad/audit/tasks_u1.json … tasks_u6.json and pools_u1.json … pools_u6.json (large: grep/sample, do not read whole).
- Inventory of the 640 old tasks by subtype (140 subtypes, counts, examples): /tmp/claude-0/s/003599019786/scratchpad/inventory.md.
- Docs: AGENTS.md, docs/BIRTALK.md, docs/EKRAN_STRATEGIYASI.md, docs/DERS_STANDARTI.md, docs/SITUASIYA_VE_REAKSIYA_ANALIZ.md (§6 pilot), docs/QIYMETLENDIRME_KOMEK.md, docs/SERBEST_CAVAB_NAMIZEDLER.md, docs/AGILLI_OYRENIM.md, docs/SERIAL_HEKAYE.md, docs/AI_ZENG.md, docs/AZ_OYRENEN_SEHVLERI.md, docs/REUSABLE_3D_SCENES.md, docs/SEKIL_SIYAHISI.md, docs/BOLME_*_XERITESI.md, docs/previews/ekranlar/claude-sohbeti-sen-baslat-maket.html (G1 mockup text).
- Code: src/data/designLessonTypes.ts, src/components/design/* (DesignLesson.tsx, NewTaskScreens.tsx, TaskScreens.tsx, ChatTimeline.tsx, LiveChat.tsx, PhotoCard.tsx, HoldToTalk.tsx, VoiceOrb.tsx, LessonSheets.tsx, parts.tsx, theme.ts, fit.ts), src/utils/skills.ts, voiceRole.ts, cloudSpeech.ts, speechEngine.ts, smartReview.ts, spacedReview.ts, src/data/reviewSession.ts, src/data/regroup.ts, server/speech-proxy/README.md.

## The 16 candidates + P1 (from the brief §3–4)
S1 Situasiya cavabı · S2 Söhbəti sən başlat · S3 Mini dialoq · S4 Tərcüməçi ol · S5 Şəkli danışdır / Mənə izah et · S6 Anlaşılmazlığı həll et ·
L1 Dinlə və et · L2 Mənim sifarişim · L3 Nə dəyişdi? · R1 Oxu və et · R2 Detektiv ol · R3 Gününü planlaşdır ·
W1 Mesaja cavab · W2 Səhvi tap · W3 Xəbər çatdır · M1 Missiya · P1 Tələffüz məşqi.
For each: decide own screen / mode of another screen / scenario layer over several screens / optional practice / drop — with reasons.

## Honesty
Never invent numbers. If you estimate, label it "təxmin". Never claim anything was tested on a phone.
