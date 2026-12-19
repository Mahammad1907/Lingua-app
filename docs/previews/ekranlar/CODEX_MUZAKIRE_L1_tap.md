# Codex ilə müzakirə: L1.tap “Səsli mesajlar” / “Kim soruşur?” (Faza 2, paket A)

> Branch `claude/gifted-thompson-fr83ar`. Pilotlar `SCREENS_WAITING`-dədir: öyrənən görmür. Telefonda yoxlanmayıb; yalnız web export + 5 ölçü ekran şəkli.

## Nə edir
Öyrənən 3 səsi dinləyir və eşitdiyi sətri deyənə toxunur. Bir mühərrik, iki səhnə:
- **chat** (`d3_c05`): qrup çatında 3 səsli mesaj. Hər sətir: üz + ▶ + ad + dalğa xətti. Yoxladıqdan sonra mətnlər açılır, düzgün cavabda hədəfdən reaksiya gəlir.
- **table** (`d5_c02`): L1.kime-nin masası (`GiveBoard`). Fərq: əşya yoxdur (`noItem`), şəxs seçilir (`pickMark`).

Hər iki səhnədə L1.kime mühərriki işləyir: “Hamısı”, sürət, `heardAll` (hamısı dinlənməyincə Yoxla bağlıdır).

## Kod
- `src/components/design/screens/L1Tap.tsx` — `TapBoard`. Table səhnəsi `GiveBoard`-u çağırır, yeni masa kodu yoxdur.
- `src/components/design/screens/L1Boards.tsx` — `GiveBoard`-a iki optional prop (`noItem`, `pickMark`). Bu proplar olmayanda L1.kime əvvəlki kimidir (əvvəl/sonra şəkilləri müqayisə edilib).
- `src/components/design/DesignLesson.tsx` — `tapLines` → `runList`; `heardAll`, `chatUp`, `giveRight` budaqları; Kömək 2-ci pillə (`fewerDrop`: bir mesaj sönür).
- Qaydalar: `scripts/lib/l1-faza2-rules.cjs` (`SCREEN_RULES['L1.tap']` + qəsdən sındırılmış nüsxə testləri).
- Data: `src/data/screens/l1Faza2.ts`.

## Qiymət / XP
Ortaq choice qiymətləndiricisi istifadə olunur, dəyişiklik yoxdur. Kömək pillələri: ipucu → bir variant söndürmə (`fewerOptions`) → Mətni göstər.

## Səs
Hər sətir danışanın öz mövcud yazısıdır (`hasRecording` yoxlayır). Yeni səs yoxdur. Şəkildəki yad üzlərin dodaq hərəkəti üçün `lipsync-scene.json`-a sətirlər əlavə edilib.

## Soruşulur
1. Table səhnəsində `SCENE_GROW` 1.6-dır (L1.kime ilə eyni). Chat səhnəsi böyümür. Bu düzgündürmü?
2. `fewerDrop` sönən mesajın ▶ düyməsini gizlədir. Söndürmə dinləmə vəziyyətinə toxunurmu? (`heardAll` sönmüş mesajı sayırmı?)
3. Düzgün cavabdan sonra chat reaksiyası `giveRight`-a bağlıdır. Sizcə başqa vəziyyət lazımdırmı?
