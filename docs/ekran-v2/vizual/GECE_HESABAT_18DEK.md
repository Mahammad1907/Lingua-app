# Gecə işi — 17→18 Dek 2026 (sahib yatır; səhər vahid hesabat)

Bu fayl gecə işinin jurnalıdır. Söhbət sıxlaşsa, iş buradan davam edir. Səhər hesabatı sonda, §Hesabat bölməsindədir.

## Gecədən əvvəl bitən (S1 → S3 → S2 tapşırığı)
- S1 “Danış”: d4_c10 (`9adbe608`), u6d4_c08 (`faf6063b`).
- S3 “Mini dialoq”: d4_c12 (`7494b9e6`), yoxlayıcı düzəlişləri (`887e0180`).
- 2-ci variantın şəkli (`0c40fcec`): ofis variantında kafe çıxırdı, Bacarıq yoxlaması da daxil.
- GitHub: `0c40fcec`-də 6 yoxlamanın hamısı yaşıldır.
- S2 u6d2_c07 dayanıb: şəkillər sahibin təsdiqini gözləyir.

## V2 ekranları (bu gecə yoxlananlar)
| Ekran | Tapşırıq | Dərs |
|---|---|---|
| R1 | d4_c02, d4_c07 | a1_en_b1_v2_d4 |
| L1 | d4_c05 | a1_en_b1_v2_d4 |
| W1 | d4_c09 | a1_en_b1_v2_d4 |
| S1 | d4_c10 | a1_en_b1_v2_d4 |
| S1 | u6d4_c08 | a1_en_b6_d4 |
| S3 | d4_c12 | a1_en_b1_v2_d4 |

## Gecə planı
1. Ortaq danışıq komponentləri, S1, S3: bitib. Yalnız reqressiya yoxlanır.
2. S2 mexanikası: `askAct` reduktoru, hook və ekran kodu.
   - Görünüş şəkillərdən asılıdır: Tessa pozası, qəhvə dəsti, şəkər qabı. Şəkillər tətbiqə əlavə olunmur.
   - Ekran açar arxasındadır və sönülüdür. Önizləmə veb qurulumunda `cut/` şəkilləri ilə çəkilir, tətbiqə düşmür.
3. Avtomatik yoxlamaların genişlənməsi: 2-ci variantın səhnəsi və variant seçiminin testi.
4. Əvvəl/sonra görüntüləri. “Əvvəl” = köhnə ekran (açar sönülü), “sonra” = V2.
5. Reqressiya: R1, W1, L1. GitHub-un 5 ölçüdə audit nəticəsi, switch testi, gəzinti.
6. Paralel agentlər:
   - Sonnet: şəkil anatomiyası və ChatGPT promptları.
   - Sonnet: alman və rus dillərində uzun mətnlərin sığması.

## Jurnal
- (başladı) plan yazıldı.
- Qoruyucu test: kartın variantı (`src/utils/screens/cardVersion.ts`, `isSecondVersion`) — 8 hal check-screens-də; DesignLesson səhnə açarını ondan alır.
- Əvvəl/sonra: 7 V2 tapşırığı, 360×640, köhnə ekran (açar sönülü qurulum) və V2 yan-yana (`scratchpad/ba/ba_*.png`).
- Şəkil anatomiyası (Sonnet agent): `v3/SEKIL_ANATOMIYA_AUDITI.md` — ~125 fayl; water_glass-ın sağ kənarındakı yad qövs təmizləndi (tətbiqdə, ölçü kiçildi).
- Alman/rus uzun mətn (Sonnet agent): `DIL_UZUNLUQ_YOXLAMASI.md` — sürüşmə yoxdur, kəsilmələr W1 adında, KindChip-də, “Mətni göstər” çipində, SideButton etiketlərində.
