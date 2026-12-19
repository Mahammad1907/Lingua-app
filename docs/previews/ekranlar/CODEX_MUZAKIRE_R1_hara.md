# Codex müzakirəsi — R1 “Hara / hansı” (Faza 2, paket B)

**Pilot:** `d8_c13` (Bölmə 1, Dərs 8; köhnə “Cavab cütü” match) + təkrar versiyası. `SCREENS_WAITING`-dədir.
**Kod:** `src/components/design/screens/R1Post.tsx`, data `src/data/screens/unit1.ts` (`d8_c13`), qayda `scripts/check-screens.cjs` `R1.hara`.
**Ekran şəkilləri:** `docs/ekran-v2/faza2/ekranlar/B/R1_hara/` (5 ölçü × 7 vəziyyət, sürüşmə yoxdur).

## Ekran nə edir
- Lamir ziyafətin şəklini çata qoyub, altında 3 şərh var: İlora “Thank you! 🎉”, qıvrımsaç oğlan “Nice to meet you! 🙂”, Nora “Sorry! 😢”.
- Lamirin cavabı (“You too!”) aşağıda gözləyir. Öyrənən şərhə toxunur, cavab o şərhin altına keçir (başqasına toxunsa, ora köçür). Sonra Yoxla.
- Qiymət `gradeChoice` (R1 “Cavabsız qalan” kimi seçim). Cavabdan əvvəl səs yoxdur. Səhvdə yalnız istiqamət, sonra məşq (practice).
- Kömək: ipucu → bir şərh söner (`fewerDrop`: Nora).
- Şəkil: mövcud `bg_party_room` + qıvrımsaç gəncin R1 fiquru (fotonun aşağı kənarı onu kəsir, heç nə havada deyil). Kiçik ekranda şəkil əvvəl kiçilir (5 ölçüdə ≥ 120 pt). Şərhdə ad və mətn bir sətirdədir.
- Təkrar: İlora kafe şəklini qoyur (`bg_cafe_counter` + eynəkli qadın), cavabı “You're welcome!”, düz şərh Lamirin “Thank you! 🎉”.

## Vəziyyətlər
1 sual · 2 seçilib · 3 düz · 4 səhv · 5 Kömək · 6 təkrar sual · 7 təkrar düz.

## Açıq suallar
1. **Kanon:** Ali/Murad çıxarıldı (BIRTALK §2 16a), Tessa yoxdur. Qıvrımsaç gənc şərhdə “Qıvrımsaç oğlan” adlanır. Amma `d4_c02`-də eyni şəkil “Ali” adlanır (bir ad — bir insan). Hansı qalsın?
2. **Son şəkil:** sahibin `party_photo` şəkli (İlora, Lamir, qıvrımsaç gənc; SEKIL_EHTIYACI #8) gələndə indiki kompozisiyanı əvəz edəcək.
3. CSV-dəki 3-cü Kömək pilləsi (“You too — sənə də”) qoyulmadı: seçim ekranında `helpSteps` mənanı göstərmir, mənası da cavabı verir. Lazımdırmı?
4. Şərhlərdə üz dairəsi yoxdur, yalnız ad var: hər yazan üçün çat üzü yoxdur, boz dairə qadağandır.
