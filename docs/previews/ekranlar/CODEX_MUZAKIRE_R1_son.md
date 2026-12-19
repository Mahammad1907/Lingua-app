# Codex müzakirəsi — R1 “Son vəziyyət” (Faza 2, paket B)

**Pilot:** `u6d8_c10` (Bölmə 6, Dərs 8; köhnə “Söhbəti sırala”) + təkrar versiyası. `SCREENS_WAITING`-dədir.
CSV-nin ilk tapşırığı `u2d1b_c08`-dir (avtobus dayanacağı). Onun şəkli yoxdur (`buses_3`, SEKIL_EHTIYACI #5), Bölmə 2-nin açarı da bağlıdır. Ona görə mexanika mövcud şəkilləri olan Bölmə 6 tapşırığında quruldu.
**Kod:** `src/components/design/screens/R1Son.tsx`, əşyalar `src/data/screens/r1SonArt.ts`, data `src/data/screens/unit6.ts` (`u6d8_c10`), qayda `check-screens` `R1.son`.
**Ekran şəkilləri:** `docs/ekran-v2/faza2/ekranlar/B/R1_son/` (5 ölçü × 8 vəziyyət, sürüşmə yoxdur).

## Ekran nə edir
- Üstdə Tessanın çatı: “Coffee, please. ☕” → “Oh, sorry! Tea, please. 🍵” → (sən) “Anything else?” → “That's all, thanks. 😊”.
- Altda kafe piştaxtası. Kamera əşyalara yaxındır, arxada işçi yoxdur (L1 “Hazırla”dan fərqli). Piştaxtada coffee, sandwich, tea, water var, hamısı mövcud HD şəkillərdir. Öyrənən birinə toxunur, o siniyə keçir. Sonra Yoxla.
- Qiymət `gradeChoice`. Səs yoxdur. Səhvdə yalnız istiqamət verilir (“Son mesajlara bax”), sonra məşq.
- Kömək: ipucu → iki əşya söner (heç kimin istəmədikləri). İlk plan (qəhvə) qalır, fikir dəyişməsi oxunmalıdır.
- Şəkil yüklənmirsə (offline), etiket qalır, “Yüklənir…” / “Şəkil yüklənmədi.” görünür (8-ci vəziyyət).
- Təkrar: Lamir, ofis kafesi (`bg_office`): sendviç → “No sandwich. A salad, please.”

## Açıq suallar
1. CSV son sifarişi “qəhvə + sendviç” idi (iki şey, tort). Tort şəkli yoxdur, iki seçim isə qiymət kodunu dəyişməyi tələb edir. Ona görə tək son şey seçildi: qəhvə → çay. Razısınızmı?
2. `u2d1b_c08` üçün `buses_3` şəkli və Bölmə 2 açarı lazımdır. Data şəkil gələndə yazılacaq (İlora mesaj yazır, Tessa yoxdur).
3. Bu mexanika L1 “Hazırla” ilə eyni piştaxta və sinidən istifadə edir (bacarıq fərqlidir: oxu). Monotonluq üçün yaxın kamera kifayətdirmi?
