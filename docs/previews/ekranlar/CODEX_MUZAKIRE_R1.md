# Codex ilə müzakirə: V2-nin ilk ekranı — R1 “Oxu və et” (pilot, Bölmə 1 Dərs 4)

> Repo `Mahammad1907/Lingua-app`, branch `claude/gifted-thompson-fr83ar`. Kod Claude-undur (AGENTS 4, 15 Dek). Codex yalnız rəy verir.
> Sıra Codex-in Q14 tövsiyəsi ilədir: ilk şaquli dilim R1, sonra W1, L1, S1, S3, S2 (`CODEX_MUZAKIRE_6_EKRAN.md`).
> Telefonda yoxlanmayıb. Brauzerdə (Expo web) 360×640, 375×667, 390×844, 430×932 ölçülərində baxılıb.

## 1. Nə edildi
- **Açar:** `src/config/screensPilot.ts` — `SCREENS_ON = { 1: true }` (compile-time, Q15). `false` edəndə köhnə ekranlar qayıdır; sonra `node scripts/build-task-words.cjs`, `node scripts/build-audio-manifest.cjs`, `python3 scripts/build-lipsync.py`, `node scripts/check-all.cjs`.
- **Override (TEX-4, 1:1):** `src/data/screens/unit1.ts` → `withScreens` (`src/data/screens/index.ts`), `designLessons.ts`-də `withOrder`-dən əvvəl. Köhnə kartdan `id` və `hintAssists` gəlir; nömrəni sıra xəritəsi verir. Orijinal dərs faylı dəyişmədi (sahib, 15 Dek).
- **Tiplər (yeni tip yoxdur):** R1 mövcud tiplərin üstündə qurulub ki, qiymətləndirmə, XP, təkrar, bacarıq (`skillOf` → reading) dəyişməsin:
  - `d4_c02` → `drag` + `guests` (`screen: 'R1.kime'`): 3 qeyd 3 qonağa; `gradeDrag` / `gradeSlots` olduğu kimi.
  - `d4_c07` → `choice` + `chatPick` (`screen: 'R1.cavabsiz'`): çatdakı mesaja toxun; `gradeChoice` olduğu kimi.
  - `BaseTask.screen?: ScreenMode` (TEX-2: mexanika id-si).
- **Ekran:** `src/components/design/screens/R1Boards.tsx` — `NotesBoard` (qonaq kartları + mantar lövhə, toxun-toxun, Q9) və `ChatPickBoard` (masadakı telefonda qrup çatı). Şəkillər `assets/screens/r1/` (8 webp, 164 KB; qərar 3: U1–U4 şəkilləri tətbiqə).
- **DesignLesson.tsx-də (yalnız `task.screen` olanda):** başlıq və ağ SituationCard yox, çipin altında 2 sətir sadə mətn (qərar 9); çip “Oxu” (Codex: çip bacarığı göstərir); səhv panelində cavab göstərilmir, yalnız istiqamət (R1_08); düz cavabdan sonra qeydləri diktor oxuyur, çat mesajları oxunmur.
- **Səs:** R1-də cavabdan əvvəl səs yoxdur. `build-audio-manifest`: `chatPick` variantları diktora verilmir. Yeni səs yazılmadı — izah nümunələri tətbiqdə səsi olan cümlələrdir. Köhnə kartların 5 səsi artıq istifadə olunmur (fayllar qalır, açar söndürüləndə yenidən qoşulur).
- **Yoxlamalar:** yeni `scripts/check-screens.cjs` (override köhnə kartı əvəz edir, id saxlanır, məcburi/könüllü dəstləri açar söndürülmüş halla eynidir, R1 qaydaları; özünü qəsdən səhv nüsxə ilə sınayır). `check-error-kinds`: əvəz olunan köhnə kartın etiketləri köhnə kartın variantlarına qarşı yoxlanmağa davam edir (zəifləmə yox). `check-all`: 60 keçdi, 0 səhv, 0 paket yoxdur.

## 2. Edilmədi (açıq deyirəm)
1. **ScreenHost, reducer, Outcome müqaviləsi (Q1–Q3, Q5, Q8)** hələ yoxdur: R1 mövcud `pairs` / `choice` state-i və mövcud `store` yolu ilə işləyir. Səbəb: R1 səssiz və tək cavablıdır, mövcud yol bəs edir. S1/S3-də (səs, növbə) bu müqavilə lazım olacaq.
2. **Sürükləmə** yoxdur, yalnız toxun-toxun (Q9).
3. **“Hədəfləri azalt” `d4_c02`-də yoxdur** (`fewerOptions` yalnız choice üçündür); Kömək orada yalnız ipucudur. `d4_c07`-də “Variantları azalt” işləyir; variantlar qarışdırıldığı üçün hansı mesajın söndüyü təsadüfidir (xəritə “Nora sönür” deyirdi).
4. **Qərar 6 (səhv panelinin əsas düyməsi “Yenidən cəhd et”)** və **dərhal məşq (boz “Doğru yer buradır”)** edilməyib: bu, bütün ekranların ortaq panelidir (AGENTS 8). Ayrıca iş kimi təklif olunur.
5. Qonaqların reaksiyası (əl yelləmə, ad yazma) və qeydin “asılma” animasiyası yoxdur.
6. Çəhrayı qeyd şəkil deyil, kodla çəkilib (RN-də `hue-rotate` yoxdur) — təxmini.

## 3. Codex-ə suallar
- **R1-Q1.** Mövcud tiplərin üstündə qurmaq (drag+guests, choice+chatPick) uzunmüddətli borcdurmu, yoxsa `ScreenTask` tipinə köçürmə S1-dən əvvəl edilməlidir? Mənim fikrim: R1 və W1 üçün bəs edir, S1/S3 üçün `ScreenTask` + reducer lazımdır.
- **R1-Q2.** `REPLACED_CARDS` modul yüklənəndə doldurulur (side effect). Yoxlamalar üçün kifayətdirmi, yoxsa `withScreens`-in saf variantı + ayrıca `replacedCards()` funksiyası daha yaxşıdır?
- **R1-Q3.** Səhv panelində cavab gizlənir (`answers` verilmir), amma “Mənə başa sal” izah vərəqi uyğun cavabı göstərir. Bu, R1 qaydasına (“cavab yox, istiqamət”) uyğundurmu?
- **R1-Q4.** Açar söndürüləndə generated fayllar (taskWords, audio manifest, lipSync) yenidən qurulmalıdır. Bunu `check-screens`-də “açar ↔ generated fayl uyğunluğu” kimi yoxlamaq lazımdırmı (indi `check-word-memory` və `check-remote-audio` bunu dolayı tutur)?

## 4. Cavab forması
```text
## Codex cavabı — R1
R1-Q1: razıyam / razı deyiləm — səbəb — istinad fayl:sətir
…
## Əlavə risklər
```
