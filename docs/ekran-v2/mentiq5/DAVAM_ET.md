# Yeni söhbət üçün: məntiq yoxlaması harada qaldı (18 Dek 2026)

> **Əvvəl oxu:** `docs/ekran-v2/SAHIB_QERARLARI_18DEK.md` — sahibin 18 Dek qərarları (S2, DE/RU, U5–U6 şəkilləri, budaq, audit dayanma qaydası).

Budaq: `claude/gifted-thompson-fr83ar`. Sahib bu söhbəti limit səbəbindən bağladı. Əvvəl `docs/ekran-v2/MENTIQ_AUDITI_18DEK.md` faylını oxu (1–4-cü yoxlama).

## Bitən (commit olunub)
- 1–4-cü yoxlama və düzəlişləri: `mentiq2/`, `mentiq3/`, `mentiq4/`.
- Bölmə 2-nin 9 köhnə tapşırığı (sahib: “başla”): vəziyyət cavabı demir. Cədvəl `mentiq4/fixed2_6.md`-dədir.
- **5-ci yoxlama**, Bölmə 1, 3, 4, 5, 6 (`mentiq5/find*.md`). Təsdiqlənənləri Claude özü mətndə düzəltdi:
  - **B1:** d3_p2 (adını dedi + Nice to meet you), d1_c09 başlığı “Dostunla sağollaş”, d3_c05 ipucu.
  - **B3:** u3d2b_c15 why/hint (əsas + təkrar), u3d4_c03 pasport, b3_d8_p2 “söhbət qızdan gedir”, b3_d7_p2 “Yeni tanış”.
  - **B4:** lesson2a otherMember izahı, u4d4_c09 təkrar səhnəsi, u4d5_c14 “Kurs yoldaşın”, u4d3_drag təkrarı (qonşunun bacısı Kamala, əri Orxan; yeni səs).
  - **B5:** u5d5_c08 “köhnə telefonunu”, u5d7_c07 “Axşamdır, sən hələ işdəsən”, b5_d8_p2 (İlora sənin evində / sənə qonaq), u5d6_c12 təkrar (qələm kafedə), b5_d2_p3 (noutbuk və pul kisəsi Lamirindir; yeni səslər).
  - **B6:** u6x_c12 “{F} şorbanı dadır”, b6_d7_p1 təkrarı (sevimli içki qəhvə; yeni səslər).
  - 8 yeni səs yazıldı. `REMOTE_AUDIO_BASE` yeniləndi. check-all 0 səhv.
- **Rədd edilən (səbəbi ilə):**
  - **B1:** 1-3 (səs-küy dərsi, səsin aydın olması texniki məsələdir).
  - **B3:** 3-5 (yad adam azərbaycanlıdan “Do you speak Azerbaijani?” soruşa bilər).
  - **B4:**
    - 4-4 (qapılar ayrı səhnələrdir);
    - 4-5 (“istəsən, uydura bilərsən” — sərbəst yaş);
    - 4-6 (20 yaşlı qardaşın həyat yoldaşı ola bilər — sahib istəsə dəyişək).
  - **B5:**
    - 5-5 (yoxlama sualıdır);
    - 5-6 (“Öz çantanı düşün” öyrənənin real çantasıdır, sərbəst seçim);
    - 5-7 (qonşu ola bilər).
  - **B6:**
    - 6-3 (“No, thanks. I'm full.” təbii cavabdır);
    - 6-4 (Tessa işə gedə bilər, evi var).

## QALAN (yeni söhbətdə)
1. **Bölmə 2-nin 5-ci yoxlaması bitib:** `mentiq5/find2.md`-də 12 tapıntı var (A yoxdur, B 4, C 8). **Düzəldilməyib.** Ən vacibləri:
   - 2-1: təzə yazılmış prompt-ların ipucuları rəqəmi deyir (dörd, yeddi…);
   - 2-2: u2d1a_c09 təkrarında “3-cü mərtəbə” qalıb;
   - 2-3: u2d6_c16-da cavab “email” prompt-da deyilir;
   - 2-4: Mr. Guliyev və Ms. Hasanova müxtəlif rollardadır.
   Bir Sonnet düzəldicisi işlət (`mentiq4/FIX_PROMPT.md` qəlibi ilə: əvvəl yoxla, sonra düzəlt).
2. **5-ci dövr düzəlişlərinin məzmun yoxlaması** (qayda 13/22, Sonnet) **edilməyib**. `git diff a51b548e -- src/data` ilə bir yoxlayıcıya ver, sonra eyni yoxlayıcı son dəfə baxsın (qayda 19).
3. **Ekran sığması** 5-ci dövrdən sonra yerli yoxlanmayıb. GitHub-un “Ekran sığması” nəticəsinə bax, yaxud audit-fit 360×640.
4. **Dayanma qaydası:** sahibə təklif olunub ki, 5-ci dövrdə yalnız kiçik tapıntılar qalırsa, onlar düzəlsin və yoxlama dayansın. 5-ci dövrdə A yoxdur, B azdır.
5. **Sahibin qərarını gözləyənlər:**
   - Bölmə 4-dəki “De: …” tərcümə tapşırıqları (4-8 nümunəsi). Qayda 21 köhnə bölmələrə tətbiq olunsunmu?
   - Bölmə 4, 4-6: qardaşın həyat yoldaşı.
   - S2 şəkilləri və mikrofon variantı, DE/RU, budaq adı, BIRTALK.md → BILTALK.md (`vizual/GECE_HESABAT_18DEK.md` §8).
6. **Qulaqla yoxlanacaq:** bir neçə səs pik səbəbindən -17 LUFS-ə yaxın qalıb. Biri `unit6/narrator_d9795c4c2c` -17.1-dir (yanlış cavab variantıdır, diktor səsi).

## 18 Dek, ikinci söhbət — görülən iş (budaq `claude/gifted-thompson-fr83ar`)
- **QALAN 1 bitdi:** Bölmə 2-nin 12 tapıntısından 11-i düzəldi (`fixed2.md`). **2-9 sahibə qalır:** Bölmə 2-də səssiz yad adam sətirləri — ya səssiz qalır, ya üçüncü yad adam səsi lazımdır (iki səslə növbə “eyni adam iki sətirdə” yoxlamasını pozur).
- **QALAN 2 bitdi:** 5-ci dövr düzəlişlərinin məzmun yoxlaması və yekun təkrar baxış (`yoxlama_r5.md`). Düzələnlər: d3_c05 təkrar ipucu, d3_p2 “öz adını”, u3d4_c03 təkrar, u3d2b_c15 ipucu, u4d4_c09 danışan, Bölmə 2-dən 6 kart. Yeni adlar: Rustamov, Mahmudov(a) (yalnız pool), Karimova (idman zalı). **Rədd:** b5_d2_p3 sahiblər — ayrı səhnələr, əsas dərs də əşyaları səhnəyə görə fərqli adamlara verir.
- 13 yeni Bölmə 2 səsi yazıldı. check-all 64/0.
- **Dayanma qaydası (§10):** 5-ci dövr bitdi; 6–7-ci geniş audit başlanmır.
- **S2:** `S2Act.tsx`, askAct düzəlişləri, §5 testləri — `../S2_HESABAT_18DEK.md`, rəy `../S2_REY_18DEK.md` (Opus, təkrar baxış OK). Ekran `SCREENS_WAITING` arxasındadır. §3-ün 4 diktor səsi ekran açılanda yazılır (indi heç yerə bağlanmır).
- **tender-sagan müqayisəsi:** `TENDER_SAGAN_MUQAYISE.md` — köçürülmədi, faydalı olanlar siyahıdadır (AZ “İ” kiçilməsi, `acceptedAnswers`, typo siyahısı, complete.tsx ScrollView…).
- **Qulaqla yoxlanacaq:** `unit6`-da 5 səs -17.3…-17.7 LUFS (relevel ≥1 LU qaldıra bilmir), Bölmə 2 `strangerM_4292ea153f` “Hi!” -17.1.
- **Hələ sahibin qərarını gözləyən:** 4-6 (qardaşın həyat yoldaşı), “De: …” tapşırıqları (qayda 21), Bölmə 2 2-9.
- **DE/RU mətn sığması (§6):** tətbiqdə DE/RU dili hələ yoxdur; ölçü süni uzun mətnlə (`../de-ru/pseudo.cjs`) 1447 ekranda, veb + 360×640. Ümumi komponent düzəlişləri (`parts.tsx`, ChatTimeline, TaskScreens, NewTaskScreens, PhotoCard, StonesReview), ekrandan çıxan element DE 216→0, RU 175→0. Hesabat və rəy: `../de-ru/`. Cihazda yoxlanmayıb (`adjustsFontSizeToFit` vebdə işləmir).
- **GitHub “Ekran sığması” (18 Dek, `3b099f08`):** 5 ölçüdən 4-ü yaşıl; 360×640-da 1 kart: u3d8_c13 (2-ci variant) 7 pt sürüşür. Bu, tələffüz işinin commit-i `ac15e6cd` ilə gəlib (həmin commit-in öz yoxlamasında da var) — tələffüz işini aparan həll etməlidir.
