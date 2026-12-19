# Codex ilə müzakirə: L1.qeyd “Altyazı yaz” (Faza 2, paket A)

> Branch `claude/gifted-thompson-fr83ar`. Pilot `d1_c07b` `SCREENS_WAITING`-dədir. Telefonda yoxlanmayıb; yalnız web export + 5 ölçü ekran şəkli.

## Nə edir
Köhnə “Eşitdiyini yaz” kartı. Səs, qayda, ipucu və izahlar sözbəsöz qalır, yalnız görünüş dəyişir: video kartında masa arxasında qadın oturur. Öyrənən yazdığı mətn videonun altyazı zolağında görünür.

- Qadın eynəkli qadındır (`glasses`, strangerF). Kanona görə Nora deyil.
- Danışanda qadının ağzı hərəkət edir (`lipsync`).

## Kod
- `src/components/design/screens/L1Qeyd.tsx` — `CaptionBoard`:
  - fon: `TABLE_PLACE`; şəxs: `Person`; masa: `TableFront`;
  - yuxarıda: başlıq pill + SpeedPill; aşağıda: altyazı zolağı (▶ + yazılan mətn və ya dalğa xətti).
- `DesignLesson.tsx`:
  - `write` tapşırığında `caption` varsa, AudioPanel əvəzinə `CaptionBoard` göstərilir;
  - yazma sahəsi, yoxlama və Kömək ortaqdır, dəyişməyib.
- Qayda: `SCREEN_RULES['L1.qeyd']` (`scripts/lib/l1-faza2-rules.cjs`). Yoxlananlar:
  - şəklin səsi = `caption.voice` = `heard.voice`;
  - sətrin yazısı var və lipsync-də var;
  - tapşırıq mətni, ipucu, placeholder və başlıq cavabı vermir.
- Səs kimliyi: CaptionBoard-dakı iki `speak` çağırışı `SPEAKER_CALLS`-a əlavə edilib (`check-voice-identity`).

## Səs
Mövcud yazılardır (`Bye!` / `Goodbye!`, strangerF). Yeni səs yoxdur.

## Soruşulur
1. Altyazı zolağı yalnız masanın üstünü örtür, əllər görünür qalır. 360x640 ölçüsündə səhnə 190 pt-yə qədər kiçilir. Bu kifayətdirmi?
2. Sürət (0.85) yalnız ▶ üçündür, “Hamısı” yoxdur (bir sətir). Razısınızmı?
