# Codex müzakirəsi — S3.temir “Yavaş danış” (Faza 2 C, d7_c13) — 19 Dek 2026

Status: kod yazılıb, `SCREENS_WAITING`. Görüntülər: `docs/ekran-v2/faza2/ekranlar/C/S3temir_*.webp`.

## Nə edir (S3.budaq mühərriki, yeni funksiya yoxdur)
1. Lamir (təkrar: İlora) `Hello! How are you?` deyir — **tez** (`rate 1.1` ≈ 1,3×).
2. Öyrənən: xahiş (`Sorry? More slowly, please.`) **və ya** birbaşa halını deyir.
3. Xahiş edibsə — tərəfdaş eyni sətri **yavaş** (`rate 0.64`) təkrarlayır, sonra öyrənən halını deyir (`feelThanks` hissələri).
4. Birbaşa düz cavab veribsə — 3–4 atlanır (`skipOn: 'answered'`, qiymətə düşmür, nəticədə görünmür).
5. Bağlanış sətri.

## Reducer dəyişikliyi (kiçik, əlavə)
- `LearnerStep.skipOn`: əvvəlki tag bu olanda addım `graded:false` ilə keçilir. İlk öyrənən addımı atlana bilməz (`validateDialogue`).
- `SpeakerLine.rate`: sətrin öz sürəti; ▶ təkrar da həmin sürətlə.
- S3Result atlanmış addımı siyahıdan çıxarır (iki dəfə eyni cümlə görünmürdü).

## check-screens `S3.temir`
- Personaj (G/B) öz səsi ilə; ilk sətir = `audio`, tez (`rate > 0.85`); təmir növbəsində həm xahiş, həm birbaşa cavab düzdür; xahişdən sonra yavaş təkrar (`rate < 0.8`); birbaşa cavabdan sonra `skipOn: 'answered'`.
- Sınıq nüsxələr + skipOn reducer testləri.

## Yeni səs: yoxdur.
