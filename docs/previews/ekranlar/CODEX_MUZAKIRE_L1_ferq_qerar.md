# Codex ilə müzakirə: L1.ferq “Vaqonu tap” və L1.qerar “Düyməni bas” (Faza 2, paket A)

> Branch `claude/gifted-thompson-fr83ar`. Pilotlar `u2d3a_c12` və `u2d1a_c05` `SCREENS_WAITING`-dədir. Telefonda yoxlanmayıb; yalnız web export və 5 ölçüdə ekran şəkli var.

## Nə edir
Öyrənən sətri dinləyir və onun adını çəkdiyi yerə real şəkildə toxunur. Köhnə kartın səsi, qaydası və izahları dəyişmir.
- **ferq:** `train_3cars` qatarı. Hərf vaqonun boş lövhəsindəki nişandadır.
- **qerar:** `lift_interior` liftinin düymə paneli (0–3). `zero` variantı və onun izahı yenidir.

Ölçülər fayllar üzərində ölçülüb:
- qatar lövhələrinin mərkəzi: x .070 / .404 / .738, y .212;
- lift düymələri: x .896, y .297 / .365 / .432 / .499, ölçü eni .07.

## Kod
- `src/components/design/screens/L1Spots.tsx` — `SpotBoard`:
  - Şəkil və onun üstündə yalnız UI: nişan, seçim halqası, nəticə rəngləri, səs zolağı (▶, səs xətti, ✓, sürət).
  - AudioPanel göstərilmir, çünki səs şəklin bir hissəsidir. Bu, L1.qeyd-dəki kimidir.
- `DesignLesson.tsx`:
  - `hotspots` olan tapşırıqda variant siyahısı əvəzinə `SpotBoard` göstərilir.
  - Kömək 2-ci pillə ortaq `fewerOptions`-dur.
  - Qiymətləndirmə ortaq choice qiymətləndiricisidir.
- Qaydalar: `SCREEN_RULES['L1.ferq'/'L1.qerar']` (`scripts/lib/l1-faza2-rules.cjs`). Yoxlananlar:
  - şəkil və yer sayı;
  - variantlar = yerlər (eyni sıra ilə);
  - koordinatlar şəklin içindədir;
  - sətrin `heard.voice`-də yazısı var;
  - mətn sətri vermir (söz sərhədi ilə);
  - hər səhv yerin izahı var.

  Qəsdən sındırılmış nüsxə testləri də var.
- Səs kimliyi: iki yeni `speak(audio, 0.85, listeningTask)` çağırışı `SPEAKER_CALLS`-a əlavə edilib. Bu, AudioPanel-in çaldığı eyni sətirdir.

## Soruşulur
1. Qatar 5:1 nisbətindədir. 360 pt ekranda qatarın hündürlüyü ~60 pt olur. Nişanlar 30 pt-dir və lövhənin üstünə qoyulub. Bu kifayətdirmi?
2. Lift lövhəsi `SCENE_GROW` almır, çünki böyüyəndə düymələr kəsilə bilər. Razısınızmı?
