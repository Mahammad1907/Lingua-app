# Antigravity üçün tapşırıq — iki yeni ekranın maketi (müqayisə üçün)

Əvvəlcə budağı çək: `git fetch origin claude/birtalk-word-memory-continue-5e01ur && git checkout claude/birtalk-word-memory-continue-5e01ur && git pull`.
(Əvvəlki rəyində `docs/EKRAN_STRATEGIYASI.md`-ni tapmamışdın — o, bu budaqdadır.)

**Kod yazma, dərs faylını dəyişmə.** Yalnız bir HTML maket faylı yarat: `docs/previews/ekranlar/antigravity-maket.html`.
Claude da eyni tapşırığı ayrıca edir (`claude-maket.html`). Ona baxma: iki maket müstəqil olmalıdır ki, istifadəçi müqayisə edə bilsin.

## Nə qurulur

Sənin öz rəyində ilk iki ekran seçdiyin bunlar idi:

1. **Canlı söhbət.** Bu, köhnə “Cavab cütü” tapşırığını əvəz edir (`type: 'match', mode: 'reply'`).
   - Məlumat: `src/data/unit5/lesson2.ts`, tapşırıq `u5d2_c11` (rows, extra, variants, hint, why).
2. **Zəng / səsli mesaj.** Bu, köhnə “Dinlə və anla” tapşırığını əvəz edir (`type: 'choice'` + `audio`).
   - Məlumat: `src/data/unit4/lesson5.ts`, tapşırıq `u4d5_c05` (İlora video zəngdə, “I have a sister.”).

Hər ekran üçün 3 vəziyyət çək: başlanğıc, səhv cavabdan sonra, düz cavabdan sonra. Cəmi 6 telefon kadrı olacaq.

## Qaydalar (layihənin qaydalarıdır, pozulmamalıdır)

- **Ölçü:** hər kadr 360×640 px-dir və **sürüşmür**. Hamısı bir ekrana sığmalıdır.
- **Rəng, ölçü və şrift koddan götürülür, təxmin edilmir:**
  - rənglər `src/components/design/theme.ts`-dəki `d`-dən;
  - şrift Nunito;
  - başlıq çubuğu, `KindChip`, `ChoiceOption`, `MainButton` (`src/components/design/parts.tsx`);
  - söhbət balonları `ChatTimeline.tsx`-dən;
  - avatarlar və halqa rəngləri `Avatar`-dan (`TaskScreens.tsx`): İlora `#5B21B6`, Lamir `#F27A12`, Tessa `#14B8A6`;
  - şəkillər `assets/characters/*.webp`.
- **Düymələr:** irəli düyməsi və irəliləmə zolağı narıncıdır (`d.action`). Cavabdan sonra düymə yaşıl (düz) və ya qırmızı (səhv) olur. Dinləmə işarəsi hər yerdə ▶-dir.
- **Mətn:** öyrədilməmiş ingiliscə söz olmaz. Yeni reaksiya sətri əlavə edirsənsə, yalnız əvvəlki dərslərdə öyrədilmiş sözlərdən istifadə et və bunu yaz. Placeholder “…” olmaz.
- **Bakıdan başqa Azərbaycan şəhəri olmaz.**
- **Personajlar:** Tessa ABŞ-dandır, ingilis dili onun ana dilidir — səhv ingiliscə danışmır. Bili yalnız müəllimdir, tapşırıqda danışan tərəf deyil.
- **Situasiya ekrana uyğun olmalıdır:** üz-üzə danışmaq bir ekrandır, mesaj başqa ekrandır (`docs/MENTIQ_YOXLAMASI.md`).
- **Emoji və koddan olmayan ikon işlətmə.** İkonlar yalnız `src/components/design/Icons.tsx`-dəkilərdir. Ekranda istifadə olunmayan ikonu (məs. `turtle` — yavaş dinləmə heç bir ekranda yoxdur) gətirmə.
- **Səs dalğası çəkmə:** istifadəçinin qərarıdır (27 Noy 2026) — ▶ kifayətdir (`SayBubble`).
- **Səhv ingiliscə cümlə səsləndirilmir** (öz rəyindəki qayda).
- **Mövcud məlumat dəyişmir.** Hər yeni sahəni və ya yeni sətri ayrıca siyahıla.

## Təhvil verəndə yaz

1. Hər kadrın altında 1 sətirlik izah.
2. Koddan götürülə bilməyən və təxmini olan nə varsa, onun siyahısı.
3. Yeni məzmun və ya sahə lazımdırsa, nə qədər və hansı.
4. Bu iki ekran köhnə tapşırıqların neçəsini avtomatik əhatə edir və hansıları əhatə etmir (rəqəmlə).

Cavabı azərbaycanca yaz.
