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
- S2 məlumat qatı: `u6d2_c07` override (`screens/unit6.ts`, “Soruş və hazırla”, Tessa/qəhvə/süd; təkrar: İlora/çay/şəkər), `act` tipi, `voicedLines`-də act sətirləri, `SCREENS_WAITING` açarı (S2 tətbiqdə görünmür), `check-screens`-də `S2.hazirla` qaydası + 6 sınıq-nüsxə testi. Sonnet məzmun yoxlaması: cavabı verən izah nümunələri və sualı verən ipucu düzəldildi, `do` regexi daraldıldı.

## Səhər hesabatı (10 bənd)

**1. Tam hazır ekranlar** (tətbiqdə açıq, yoxlamalar yaşıl): R1 d4_c02, d4_c07 · L1 d4_c05 · W1 d4_c09 · S1 d4_c10, u6d4_c08 · S3 d4_c12.

**2. Yarımçıq:** S2 u6d2_c07 — mexanika (`askAct`, 241 vəziyyət testi), məlumat, səs rolları və yoxlama hazırdır; **ekran komponenti (`S2Act.tsx`) və DesignLesson qoşulması yazılmayıb**. Açar arxasındadır (`SCREENS_WAITING`) — tətbiqdə köhnə kart qalır.

**3. Əvvəl/sonra:** `gece/ba_<id>.jpg` (7 ekran, 360×640; solda köhnə, sağda V2).

**4. İşləyən animasiyalar:** S1/S3 danışan üz (dodaq sinxronu, yalnız tərəfin sətrində), S3 növbə keçidləri, L1 çay vermə. S2 tökmə/vermə animasiyası hələ yoxdur.

**5. Həll olunan texniki problemlər:** S3 bağlanış sətrində ▶ söhbəti dondururdu; ağız başqa səslərdə tərpənirdi; 2-ci variant səhnəni versiyadan yox `reviewing`-dən götürürdü (GitHub 360×640 xətası); skill-check versiyası; water_glass-da yad qövs.

**6. Keçən yoxlamalar:** check-all 63/0 səhv/0 paket yoxdur; tsc baza (6); GitHub `e0f873af`: check-all + 5 ölçüdə fit — hamısı yaşıl; yerli fit auditi 1447 ekran, 0 problem; Opus rəyçi S3 və versiya düzəlişlərinə OK.

**7. Sahibin hazırlamalı olduğu şəkillər:** Tessa masa pozası (+ `talk/tessa`, `cut/tessa_*` birlikdə — barmaqlar kəsik); qəhvə dəsti (50.5 KB — təsdiq); şəkər qabı/çaydan (İlora təkrarı); kiçik: table_lamir barmaq ucları, R1 bun/curly/glasses yumruq əllər. Promptlar: `v3/SEKIL_ANATOMIYA_AUDITI.md`.

**8. Sahibin qərarını gözləyənlər:**
1. S2 təkrar mətni (mənim törəməm): “{G:dat} çay hazırlayırsan. / Şəkər qatmazdan əvvəl onun zövqünü soruş.”
2. S2 ipucu: “Zövq soruşanda sual kiçik bir sözlə başlayır.” (köhnə “Süd sevir? — Do you like…?” cavabı verirdi).
3. S2 üçün 4 yeni diktor səsi: “Do you like milk?”, “Do you like sugar?”, “Do you like tea?”, “Do you like sugar? — Yes, I do.” (AGENTS 16).
4. S2 mikrofon variantı və kompakt zolaq (S2_plan sual 1–3); masa pozası əvəzinə yaxın TalkingFace olsunmu.
5. U5–U6 şəkil planı (~185 KB).
6. water_glass düzəlişi (geri qaytarıla bilər).
7. DE/RU düzəlişləri (`DIL_UZUNLUQ_YOXLAMASI.md`: W1 adı, KindChip “…”, “Mətni göstər” çipi, SideButton/kapsul sarınması).
8. S3 əhval sətri.
9. Branch: iş `claude/gifted-thompson-fr83ar`-dadır; sistem `claude/adoring-gates-nx63zq` adını verir — hansında qalaq?

**9. Telefonda yoxlanacaq (heç biri telefonda yoxlanmayıb):** S1 d4_c10 və u6d4_c08 (üz, səs, 2-ci variantda səhnə); S3 d4_c12 (səhv → keç, düz → “Əla!”, “Davam et”, ▶ bağlanışda); L1 d4_c05 (masada stəkan — qövs yoxdur); R1/W1 dəyişməyib — bir keçid kifayətdir.

**10. Qalan iş (təxmini):** S2 ekranı + qoşulma + animasiya ~4–5 saat (şəkil qərarından sonra), S2 səsləri ~20 dəq; DE/RU düzəlişləri ~1.5 saat; Tessa şəkli gələndə yerləşdirmə ~30 dəq.
