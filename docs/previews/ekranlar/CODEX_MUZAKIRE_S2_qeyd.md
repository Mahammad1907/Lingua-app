# Codex müzakirəsi — S2.qeyd “Soruş və qeyd et” (Faza 2, paket E, 19 Dek 2026)

**Pilot:** `u2d4_c12` (Bölmə 2, Dərs 4 “Hərf-hərf soruş”) + təkrar versiyası. `SCREENS_WAITING`-dədir. Bölmə 2-nin açarı (`SCREENS_ON[2]`) hələ yoxdur — inteqrasiyada qərar.
**Kod:** S2.sec ilə eyni mühərrik (`S2Ask.tsx`, `S2Act.tsx`, `askAct.ts`); qeyd sahəsi `S2NoteField` (kartın içində, klaviatura onu örtmür).

## Ekran nə edir
1. Ofis, eynəkli həmkar (u6d4_c08@review-dakı “Həmkarın”, `strangerF`) solda, balon sağda.
2. O “It's Tbilisi.” deyir — mətn **bağlı** qalır (yazılış cavabdır).
3. Öyrənən hərf-hərf deməyi xahiş edir. Köhnə kartın qaydası, ipucu və izahları sözbəsöz qalır.
4. Həmkar “It's T-B-I-L-I-S-I.” deyir → “Şəhər” sahəsi açılır, öyrənən yazır və ↑ göndərir. Müqayisə yalnız hərflərlə (böyük/kiçik, defis fərq etmir).
5. Düz → “Thanks!”, sahə yaşıl, mətn açılır. Səhv hərf → boz “Bir də dinlə” (məşq).
6. Təkrar: kursda Nora soyadını deyir — “It's Guliyeva.” / “It's G-U-L-I-Y-E-V-A.” (mövcud səslər).

## Vəziyyətlər (`qeyd_*`, `qeydR_*`, 5 ölçü)
`1sual` · `2komek` · `3sehv` · `4hereket` · `5mesq` · `6dogru`. Sürüşmə yoxdur.

## Açıq suallar
- **Q1.** CSV-də yer otel idi; otel resepsiyası şəkli yoxdur — mövcud ofis və həmkar götürüldü. Otel lazımdırsa, yeni fon şəkli istənməlidir.
- **Q2.** Təkrarda Noranın soyadı “Guliyeva” olur — kanona yeni fakt. Qəbul edilirmi?
- **Q3.** Səhv sual panelində köhnə kartın qısa sətri “Can you spell it, please?”dir (S2.hazirla-da da belədir: `Do you like milk?`). Saxlanılsın?
- **Q4.** Hərf lövhəsi (LetterBoard) əvəzinə klaviatura: 7 hərfli lövhə 360×640-da səhnə ilə sığmır.
