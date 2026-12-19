# Faza 4 — Bölmə 2 köçürməsinin hazırlığı (19 Dek 2026)

**Vəziyyət:** hazırlıq sənədidir. Kod, data, səs və şəkil dəyişməyib. Sahib Faza 4-ü təsdiqləməyib, heç nə köçürülmür. Təsdiq gələn kimi iş §5-dəki sıra ilə başlayır.
**Mənbələr** (təkrar yazılmır): plan `KOCURME_PLANI_640.md` “Faza 3–8” və “Hər bölmə fazasında addımlar”; hər tapşırığın hədəfi `BUTUN_640_TAPSIRIQ_XERITESI.csv`; rejimlər `FAZA2_ISBOLGUSU.md`; mövcud şəkillər `faza2/SEKIL_EHTIYACI.md`; şəkil sorğusu formatı `vizual/SEKIL_SORGUSU_FAZA0.md`; səs qaydası `SES_KIMLIYI_AUDIT_3.md`.
**Əhatə:** Bölmə 2-nin **112** dərs tapşırığı (`u2d1a_c03` … `u2d8_c13`, 17 dərs hissəsi). 15 imtahan tapşırığı (`u2x_*`) Faza 9-dadır. `FAZA2_ISBOLGUSU.md`-dəki Bölmə 2 sayları (məs. L1.tap 13) imtahanı da sayır; burada L1.tap 11-dir.
**Yoxlama üsulu:** CSV-nin 112 sətri, `src/data/unit2/*.ts`, `src/data/screens/*`, `screensPilot.ts`, `check-screens.cjs` qaydaları və səs fayllarının hər biri `audioFiles.ts` (tətbiqdə) və `remoteAudioFiles.ts` (yalnız U5–U6 açılanda yüklənir) ilə tutuşdurulub. Şəkil fayllarına **baxılmayıb**: uyğunluq fayl adına və `SEKIL_EHTIYACI.md` təsvirinə əsaslanır. Telefonda heç nə yoxlanmayıb.

## 0. Xülasə

| | Say |
|---|---|
| Tapşırıq | 112 |
| Rejimi təsdiqli (Faza 0/1) ✅ | **45** |
| Rejimi hələ gözləyən Faza 2 pilotu ⏳ | **66** |
| Rejim saxlanılıb ⏸ (`u2d4_c12`, S2.qeyd) | 1 |
| Bu bölmədə artıq yazılmış override (hamısı `SCREENS_WAITING`-də) | 4 (`u2d1a_c05`, `u2d3a_c12`, `u2d3a_c04`, `u2d5_c05`) + 1 saxlanılan (`u2d4_c12`) |
| **Sərt bloklu** tapşırıq (§2.1) | **49** |
| Qayda ziddiyyəti, düzəliş məlum (§2.2) | Tessa 16 · SAME_CONTENT 15 |
| Yeni şəkil sorğusu | **14** fayl (§3) |
| Yeni səs sətri | **18** (≈ 397 KB) + 10 ixtiyari (≈ 204 KB) (§4) |
| Sessiya təxmini | 7–9 (§5) |

Rejimlər:

| Rejim | Say | Status | Pilotu |
|---|---|---|---|
| L1.qeyd | 17 | ⏳ gözləyir | d1_c07b |
| W1.cavab | 12 | ✅ təsdiqli | — (Faza 0/1) |
| L1.tap | 11 | ⏳ gözləyir | d3_c05 |
| R1.kime | 8 | ✅ təsdiqli | — (Faza 0/1) |
| R1.hara | 8 | ⏳ gözləyir | d8_c13 |
| S1.novbe | 6 | ✅ təsdiqli | — (Faza 0/1) |
| W1.sesli | 6 | ✅ təsdiqli | — (Faza 0/1) |
| S1.ozun | 6 | ⏳ gözləyir | d2_c08 |
| S1.sekil | 6 | ⏳ gözləyir | u2d3a_c04 |
| R1.son | 5 | ⏳ gözləyir | u6d8_c10 |
| S1.cavab | 5 | ✅ təsdiqli | — (Faza 0/1) |
| W1.forma | 4 | ⏳ gözləyir | u2d5_c05 |
| W1.ilk | 3 | ⏳ gözləyir | d1_c04 |
| S3.budaq | 3 | ✅ təsdiqli | — (Faza 0/1) |
| S1.basla | 2 | ✅ təsdiqli | — (Faza 0/1) |
| L1.ferq | 2 | ⏳ gözləyir | u2d3a_c12 |
| L1.kime | 2 | ✅ təsdiqli | — (Faza 0/1) |
| L1.qerar | 1 | ⏳ gözləyir | u2d1a_c05 |
| S3.temir | 1 | ⏳ gözləyir | d7_c13 |
| W1.iki | 1 | ⏳ gözləyir | d1_c10 |
| S2.qeyd | 1 | ⏸ saxlanılıb | u2d4_c12 (saxlanılıb) |
| S2.sec | 1 | ⏳ gözləyir | d3_c10 |
| R1.cavabsiz | 1 | ✅ təsdiqli | — (Faza 0/1) |

Faza 2 pilotları sahib tərəfindən qəbul edilməyibsə, o rejimdəki tapşırıqlar override yazılsa da `SCREENS_WAITING`-də qalır (köhnə ekran). Ona görə 66 tapşırığın işi qəbuldan əvvəl **yazıla** bilər, **açıla** bilməz.

## 1. Tapşırıqlar

**Sütunlar.** *Köhnə kart* = `növ · başlıq`. *Rejim* ✅ təsdiqli · ⏳ gözləyən Faza 2 pilotu · ⏸ saxlanılıb. *Vizual* yolları (qısaltma): `l1/` = `assets/screens/l1/`, `r1/` = `assets/screens/r1/`, `pl/` = `assets/art/places/`, `pr/` = `assets/art/props/`, `cut/` = `docs/ekran-v2/vizual/cut/` (kəsilib, hələ kitabxanada deyil, istifadədən əvvəl sahib təsdiqi lazımdır). `UI` = yalnız kod interfeysi (düymə, çat, forma, hərf lövhəsi), şəkil istəmir. `Y01…Y14` = yeni şəkil (§3).
**Qeyd.** `T` Tessa kanonu · `K` SAME_CONTENT · `Ş` şəkil gözlənilir · `S` yeni səs lazımdır · `Q` sahib qərarı · `A` W1.sesli üçün köhnə kartda səs yoxdur · `kod var` override yazılıb.
Dərslər kursdakı aktiv sıra ilə verilib (CSV-nin “Aktiv sıra”sı). Nömrələmə `cNN` ilə sıra eyni deyil.


**Rəqəmlər 0–5 (a1_en_b2_d1a)** — 8 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d1a_c03` | voice · Dinlə və təkrarla | S1.novbe | ✅ | l1/bg_cafe_counter + l1/table_ilora + l1/table_cafeman + l1/tea_cup; UI: sifariş kartı | S |
| `u2d1a_c05` | choice · Dinlə və seç | L1.qerar | ⏳ | pl/lift_interior (pilot yazılıb) | kod var |
| `u2d1a_c07` | write · Nömrəni yığ | L1.qeyd | ⏳ | pr/phone_frame_top/mid/bot + UI: düymə yığımı (CSV-nin “otaq telefonu” smartfon çərçivəsi olur) |  |
| `u2d1a_c08` | match · Kim nə dedi? | R1.kime | ✅ | pl/lift_interior; UI: mərtəbə kartları, çat | T |
| `u2d1a_c09` | choice · Sözü tamamla | R1.hara | ⏳ | Y03; UI: çat | Ş |
| `u2d1a_c10` | voice · Mərtəbəni de | S1.basla | ✅ | pl/lift_interior + l1/table_ilora (mockup yoxlanır) | T |
| `u2d1a_c12` | match · Söhbəti sırala | S3.temir | ⏳ | pr/coat_hanger_2 + pl/bg_registration_desk + l1/table_ilora; UI: növbə göstəricisi | S |
| `u2d1a_c11` | write · Dinlə və yaz | W1.sesli | ✅ | UI: çat + səsli mesaj | K S |

**Rəqəmlər 6–10 (a1_en_b2_d1b)** — 8 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d1b_c05` | choice · Səhnədə tap | L1.tap | ⏳ | Y01 + pr/buses_3 | Ş |
| `u2d1b_c03` | voice · Dinlə və təkrarla | S1.novbe | ✅ | Y01 + l1/table_ilora + l1/table_lamir; UI: ✓ nişanları | T Ş S |
| `u2d1b_c07` | write · Nömrəni yığ | L1.qeyd | ⏳ | Y01 (bilet aparatı) + UI: düymə yığımı | Ş |
| `u2d1b_c08` | choice · Sözü tamamla | R1.son | ⏳ | Y01 + pr/buses_3; UI: çat | Ş |
| `u2d1b_c09` | match · Cavab cütü | W1.cavab | ✅ | UI: çat | T |
| `u2d1b_c10` | voice · Bilet al | S1.cavab | ✅ | Y01 (kassa) + l1/table_glasses | Ş |
| `u2d1b_c11` | write · Rəqəmi yaz | W1.ilk | ⏳ | UI: çat; Y01 (dayanacaq dirəyi, “8” kodla örtülür) | T Ş |
| `u2d1b_c12` | write · Mesaj yaz | W1.cavab | ✅ | UI: çat | T K |

**Telefon nömrəsi (a1_en_b2_d2)** — 4 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d2_c03` | choice · Dinlə və anla | L1.tap | ⏳ | l1/bg_course_lounge + pr/name_tag_blank + cut/phone + cut/business_card (cut/ tətbiqə keçirilir) |  |
| `u2d2_c04` | write · Sualı qur | W1.cavab | ✅ | UI: çat | K |
| `u2d2_c06` | voice · Nömrəni de | S1.ozun | ⏳ | l1/bg_course_lounge + l1/table_lamir; telefon: pr/phone_frame_* | S |
| `u2d2_c08` | write · Nömrəni yığ | L1.qeyd | ⏳ | UI: düymə yığımı (CSV: şəkil yoxdur) |  |

**Nömrəni yoxla (a1_en_b2_d2_2)** — 6 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d2_c16` | choice · Dinlə və anla | L1.tap | ⏳ | l1/bg_course_lounge + l1/table_ilora/lamir/glasses + cut/phone ×3 (masada; mockup yoxlanır) |  |
| `u2d2_c10` | match · Kim nə dedi? | R1.kime | ✅ | mövcud R1 üzləri (r1/bun_neutral, r1/curly_neutral, cut/ilora_*, cut/lamir_*); UI: kartlar | T |
| `u2d2_c12` | write · Cavab yaz | W1.cavab | ✅ | UI: çat; UI: nömrə kartı | K |
| `u2d2_c15` | voice · Nömrəni yoxla | S1.cavab | ✅ | l1/bg_course_lounge + l1/table_glasses; UI: telefon qeydi |  |
| `u2d2_c13` | two · İki mesaj yaz | W1.iki | ⏳ | UI: çat |  |
| `u2d2_c14` | choice · Söhbəti tamamla | R1.son | ⏳ | pr/phone_frame_*; UI: 3 kontakt kartı |  |

**Hərflər 1: adın və ilk hərflər (a1_en_b2_d3a)** — 6 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d3a_c02` | write · Adını yaz | W1.cavab | ✅ | UI: çat; pr/form_sheet_blank (kurs siyahısı) | K |
| `u2d3a_c04` | match · Hərfi oxunuşuna qoş | S1.sekil | ⏳ | pr/code_card_blank + pr/phone_frame_* (pilot yazılıb) | kod var |
| `u2d3a_c06` | write · Hərfləri tut | L1.qeyd | ⏳ | Y08; UI: hərf lövhəsi | Ş |
| `u2d3a_c08` | choice · Dinlə və seç | L1.tap | ⏳ | Y06 (pul kisəsində 3 kart: ID, bilet, üzvlük) | Ş |
| `u2d3a_c13` | match · Qısaltmanı tamamla | S1.novbe | ✅ | Y12 + pr/code_card_blank + l1/table_ilora + l1/table_glasses | Ş S |
| `u2d3a_c12` | choice · Cütü ayır: E yoxsa I? | L1.ferq | ⏳ | pr/train_3cars (pilot yazılıb) | kod var |

**Hərflər 2: USA, GPS, CD, BMW (a1_en_b2_d3b)** — 6 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d3b_c03` | match · Hərfi oxunuşuna qoş | S1.novbe | ✅ | pr/code_card_blank + l1/table_ilora + l1/table_glasses | S |
| `u2d3b_c05` | write · Hərfləri tut | L1.qeyd | ⏳ | pr/phone_frame_*; UI: hərf lövhəsi, tətbiq axtarışı |  |
| `u2d3b_c07` | choice · Səhnədə tap | L1.tap | ⏳ | Y09 | Ş |
| `u2d3b_c17` | choice · Dinlə və seç | W1.sesli | ✅ | UI: çat + səsli mesaj; UI: yer sxemi |  |
| `u2d3b_c11` | choice · Dinlə və seç | S1.sekil | ⏳ | pr/code_card_blank + pr/phone_frame_* + l1/table_lamir |  |
| `u2d3b_c15` | write · Hərfləri tut | L1.qeyd | ⏳ | Y08 + Y12; UI: hərf lövhəsi | Ş |

**Hərflər 3: OK, HD, QR (a1_en_b2_d3c)** — 6 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d3c_c03` | voice · Dinlə və təkrarla | S1.novbe | ✅ | pr/code_card_blank + l1/table_ilora + l1/table_glasses | S |
| `u2d3c_c05` | write · Hərfləri tut | L1.qeyd | ⏳ | Y09; UI: hərf lövhəsi | Ş |
| `u2d3c_c07` | voice · Kodu de | S1.sekil | ⏳ | Y06 (uçuş bileti) + pr/phone_frame_* + l1/table_lamir | T Ş |
| `u2d3c_c09` | choice · Səhnədə tap | L1.tap | ⏳ | Y09 | Ş |
| `u2d3c_c11` | voice · Adını hərf-hərf de | S3.budaq | ✅ | pr/form_sheet_blank + pl/bg_registration_desk + l1/table_glasses |  |
| `u2d3c_c12` | choice · Dinlə və seç | L1.kime | ✅ | Y09 + Y06 (bilet nişanları); UI: give lövhəsi | Ş |

**Hərf-hərf de (a1_en_b2_d4)** — 4 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d4_c07` | write · Sualı qur | W1.sesli | ✅ | UI: çat + səsli mesaj | K A |
| `u2d4_c05` | write · Hərfləri tut | L1.qeyd | ⏳ | Y13 (qarşılama lövhəsi); UI: hərf lövhəsi | Ş |
| `u2d4_c10` | choice · Sözü tamamla | S1.sekil | ⏳ | Y06 (pasport) + l1/table_ilora; UI: siyahı | Ş S |
| `u2d4_c14` | choice · Dinlə və seç | L1.tap | ⏳ | pl/bg_registration_desk + Y07 | Ş |

**Hərf-hərf xahiş et (a1_en_b2_d4_2)** — 7 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d4_c16` | match · Kim nə dedi? | R1.kime | ✅ | pr/form_sheet_blank + Y14 + Y13 + l1/tea_cup; mövcud R1 üzləri | T Ş |
| `u2d4_c12` | voice · Hərf-hərf soruş | S2.qeyd | ⏸ | l1/bg_office + l1/table_glasses (qaldı; owner qərarı) | Q |
| `u2d4_c03` | choice · Dinlə və anla | S1.cavab | ✅ | pl/bg_registration_desk + l1/table_glasses |  |
| `u2d4_c15` | write · Mesajla xahiş et | W1.sesli | ✅ | UI: çat + səsli mesaj | K A |
| `u2d4_c13` | match · Söhbəti sırala | R1.hara | ⏳ | Y06 (qonaq siyahısı); UI: yazılış kartları | Ş |
| `u2d4_c11` | write · Dinlə və yaz | L1.qeyd | ⏳ | UI: forma + hərf lövhəsi (CSV: şəkil yoxdur) |  |
| `u2d4_c09` | voice · Adını hərf-hərf de | S1.ozun | ⏳ | pl/bg_registration_desk + l1/table_ilora; UI: forma | S |

**Ad və soyad (a1_en_b2_d5)** — 6 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d5_c03` | choice · Oxu və seç | R1.hara | ⏳ | pl/bg_registration_desk; UI: sürüşən kartlar |  |
| `u2d5_c05` | two · Formanı doldur | W1.forma | ⏳ | UI: FormSheet (pilot yazılıb; pr/form_sheet_blank istifadə edilmir) | kod var |
| `u2d5_c14` | write · Cavab yaz | S1.ozun | ⏳ | l1/bg_course_lounge + l1/table_ilora (təkrar: Y05) | Ş S |
| `u2d5_c07` | write · Sualı qur | W1.cavab | ✅ | UI: çat | K |
| `u2d5_c10` | voice · Soyadı soruş | S2.sec | ⏳ | l1/bg_course_lounge + l1/table_ilora + pr/name_tag_blank |  |
| `u2d5_c11` | write · Dinlə və yaz | L1.qeyd | ⏳ | pr/name_tag_blank; UI: hərf lövhəsi |  |

**Mr. və Ms. (a1_en_b2_d5_2)** — 6 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d5_c15` | choice · Dinlə və anla | L1.kime | ✅ | l1/bg_office + l1/table_glasses + pr/name_tag_blank |  |
| `u2d5_c09` | choice · Sözü tamamla | R1.hara | ⏳ | Y02 | Ş |
| `u2d5_c17` | voice · Salam ver | S1.basla | ✅ | l1/bg_course_lounge + l1/table_ilora (təkrar: l1/bg_office + l1/table_lamir) |  |
| `u2d5_c16` | write · Mesajda salam yaz | W1.ilk | ⏳ | UI: çat |  |
| `u2d5_c12` | voice · Soyadını de | S3.budaq | ✅ | pl/bg_registration_desk + l1/table_glasses |  |
| `u2d5_c13` | match · Kim nə dedi? | R1.kime | ✅ | pr/name_tag_blank; UI: give lövhəsi |  |

**E-poçt (a1_en_b2_d6)** — 5 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d6_c03` | choice · Dinlə və anla | L1.tap | ⏳ | pl/bg_registration_desk; UI: FormSheet |  |
| `u2d6_c16` | choice · Sözü tamamla | R1.kime | ✅ | UI: ikon kartlar + pr/name_tag_blank |  |
| `u2d6_c05` | write · Sualı qur | W1.cavab | ✅ | UI: çat | K |
| `u2d6_c14` | write · Dinlə və yaz | L1.qeyd | ⏳ | UI: forma (CSV: şəkil yoxdur) |  |
| `u2d6_c15` | voice · E-poçtu soruş | S1.cavab | ✅ | l1/bg_office + l1/table_glasses + cut/business_card |  |

**E-poçt ünvanı (a1_en_b2_d6_2)** — 7 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d6_c07` | match · Kim nə dedi? | R1.son | ⏳ | UI: ikon kartlar + pr/name_tag_blank | T |
| `u2d6_c09` | write · Dinlə və yaz | L1.qeyd | ⏳ | UI: forma (CSV: şəkil yoxdur) |  |
| `u2d6_c13` | match · Söhbəti sırala | R1.son | ⏳ | UI: forma sətri + ünvan kartları |  |
| `u2d6_c10` | voice · E-poçtunu de | S1.ozun | ⏳ | l1/bg_office + l1/table_ilora; telefon: pr/phone_frame_* | S |
| `u2d6_c17` | write · Cavab yaz | W1.cavab | ✅ | UI: çat | K |
| `u2d6_c11` | choice · Sözü tamamla | R1.hara | ⏳ | r1/sticky_note + UI: ünvan kitabçası |  |
| `u2d6_c12` | two · Formanı doldur | W1.forma | ⏳ | UI: FormSheet (CSV: şəkil yoxdur) |  |

**Rəqəmlər 11–20 (a1_en_b2_d7a)** — 6 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d7a_c03` | choice · Dinlə və seç | R1.hara | ⏳ | Y03 + Y07 | Ş |
| `u2d7a_c05` | write · Kodu yığ | L1.qeyd | ⏳ | Y03 + Y04; UI: rəqəm klaviaturası | Ş |
| `u2d7a_c07` | voice · Dinlə və təkrarla | S1.novbe | ✅ | Y05 + l1/table_ilora + l1/table_lamir; UI: sayğac | Ş S |
| `u2d7a_c09` | match · Cavab cütü | W1.cavab | ✅ | UI: çat | T |
| `u2d7a_c14` | write · Hərfləri tut | L1.qeyd | ⏳ | pr/phone_frame_*; UI: Wi-Fi siyahısı, hərf lövhəsi |  |
| `u2d7a_c15` | write · Kodu yığ | S1.sekil | ⏳ | pr/code_card_blank + Y04 + pr/phone_frame_* + l1/table_lamir | T Ş |

**Zalda rəqəmlər və yaş (a1_en_b2_d7a_2)** — 9 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d7a_c10` | write · Dinlə və yaz | W1.sesli | ✅ | UI: çat + səsli mesaj | K |
| `u2d7a_c11` | choice · Sözü tamamla | R1.kime | ✅ | Y07; UI: give lövhəsi | T Ş |
| `u2d7a_c17` | choice · Dinlə və seç | R1.hara | ⏳ | Y05 | Ş |
| `u2d7a_c12` | choice · Səhnədə tap | L1.tap | ⏳ | Y03 | Ş |
| `u2d7a_c13` | voice · Dolabını de | S1.sekil | ⏳ | Y05 + Y07 + l1/table_lamir | Ş |
| `u2d7b_c03` | choice · Dinlə və anla | R1.kime | ✅ | UI: məlumat kartları |  |
| `u2d7b_c13` | write · Sualı qur | W1.cavab | ✅ | UI: çat | K |
| `u2d7b_c05` | write · Kodu yığ | L1.qeyd | ⏳ | Y03 + Y04; UI: rəqəm klaviaturası | Ş |
| `u2d7b_c07` | choice · Cütü ayır: -teen yoxsa -ty? | L1.ferq | ⏳ | Y03 | Ş |

**Yaşını de (a1_en_b2_d7b)** — 6 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d7b_c15` | choice · Dinlə və seç | L1.tap | ⏳ | Y10 | Ş |
| `u2d7b_c14` | match · Söhbəti sırala | R1.son | ⏳ | UI: forma + yaş kartları |  |
| `u2d7b_c16` | write · Cavab yaz | W1.cavab | ✅ | UI: çat | K |
| `u2d7b_c09` | voice · Yaşını de | S1.ozun | ⏳ | Y05 + l1/table_ilora | Ş S |
| `u2d7b_c12` | choice · Sözü tamamla | R1.kime | ✅ | Y11; UI: rəqəm şamı kartları, give lövhəsi | Ş |
| `u2d7b_c11` | two · Formanı doldur | W1.forma | ⏳ | UI: FormSheet + Y06 (üzvlük kartı) | Ş |

**Bölmə söhbəti: qeydiyyat (a1_en_b2_d8)** — 12 tapşırıq

| ID | Köhnə kart | Hədəf rejim | Rejim | Vizual | Qeyd |
|---|---|---|---|---|---|
| `u2d8_c03` | choice · Dinlə və anla | L1.tap | ⏳ | pl/bg_registration_desk; UI: FormSheet |  |
| `u2d8_c04` | write · Hərfləri tut | L1.qeyd | ⏳ | r1/bg_party_room + pr/name_tag_blank; UI: hərf lövhəsi |  |
| `u2d8_c05` | voice · Nömrəni de | S1.ozun | ⏳ | pl/bg_registration_desk + l1/table_lamir (təkrar: r1/bg_party_room) | S |
| `u2d8_c06` | write · Nömrəni yığ | L1.qeyd | ⏳ | pr/phone_frame_*; UI: düymə yığımı, zəng |  |
| `u2d8_c07` | match · Cavab cütü | R1.cavabsiz | ✅ | UI: qrup çatı | T |
| `u2d8_c08` | write · Dinlə və yaz | W1.sesli | ✅ | UI: çat + səsli mesaj | K |
| `u2d8_c09` | voice · Soyadını hərf-hərf de | S3.budaq | ✅ | pl/bg_registration_desk + l1/table_glasses (təkrar: l1/bg_course_lounge + l1/table_bun) | T |
| `u2d8_c10` | two · Formanı doldur | W1.forma | ⏳ | UI: FormSheet (CSV: şəkil yoxdur) |  |
| `u2d8_c11` | choice · Sözü tamamla | W1.ilk | ⏳ | UI: çat (direktor avatarı: adsız kişi üzü yoxdur — baş hərfli dairə) |  |
| `u2d8_c14` | match · Söhbəti sırala | R1.hara | ⏳ | pr/phone_frame_*; UI: 3 kontakt kartı | T |
| `u2d8_c12` | write · Mesaj yaz | W1.cavab | ✅ | UI: çat | K |
| `u2d8_c13` | voice · Yaşını de və soruş | S1.cavab | ✅ | r1/bg_party_room + l1/table_glasses |  |

## 2. Bloklu tapşırıqlar

### 2.1 Sərt bloklar (49): kənardan nəsə gəlməsə bitmir

Maneələr: şəkil 37 · səs 15 · sahib qərarı 1 · səssiz W1.sesli 2 (üst-üstə düşür). Hər sətirdə **ən kiçik düzəliş** yazılıb.

| ID | Maneə | Ən kiçik düzəliş |
|---|---|---|
| `u2d1a_c03` | səs yoxdur: S1.novbe: ilk danışan adlı olmalıdır (İlora). girl “Tea, please.”; təkrar: boy “Three, please.” yoxdur | 2 yeni sətir (§4); kassir üçün “OK, thanks!” (strangerM, var) |
| `u2d1a_c09` | şəkil yoxdur: Y03 `bg_gym_lockers` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d1a_c11` | səs yoxdur: Göndərən Lamirdir. boy “Three, please.” yoxdur (strangerF-də var) | 1 yeni sətir (u2d1a_c03 ilə ortaq) |
| `u2d1a_c12` | səs yoxdur: S3.temir yalnız İlora/Lamir qəbul edir. girl “Excuse me, four, please.”; təkrar: boy “Excuse me, five, please.” yoxdur | 2 yeni sətir; “OK, bye!” əvəzinə “Bye!” (girl, var) |
| `u2d1b_c03` | şəkil yoxdur: Y01 `bg_bus_stop`; səs yoxdur: Tessa → İlora. girl “Seven, six” yoxdur; əsas variantın ilk danışan sətri CSV-də yoxdur | §3 sorğusu; gələnə qədər `SCREENS_WAITING`; 1 yeni sətir; reaksiya “Thanks!” (girl, var) |
| `u2d1b_c05` | şəkil yoxdur: Y01 `bg_bus_stop` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d1b_c07` | şəkil yoxdur: Y01 `bg_bus_stop` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d1b_c08` | şəkil yoxdur: Y01 `bg_bus_stop` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d1b_c10` | şəkil yoxdur: Y01 `bg_bus_stop` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d1b_c11` | şəkil yoxdur: Y01 `bg_bus_stop` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d2_c06` | səs yoxdur: S1.ozun adlı tərəf tələb edir (Lamir). boy “What's your phone number?”, “Excuse me, what's your phone number?” yoxdur | 2 yeni sətir (u2d8_c05 ilə ortaq) |
| `u2d3a_c06` | şəkil yoxdur: Y08 `bg_hotel_room` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d3a_c08` | şəkil yoxdur: Y06 `docs_blank_8` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d3a_c13` | şəkil yoxdur: Y12 `tv_blank`; səs yoxdur: S1.novbe: ilk danışan adlı. Təkrar: girl “TV.” yoxdur; “Great!” yalnız yüklənən (U5) nüsxədədir; əsas variantın sətirləri CSV-də yoxdur | §3 sorğusu; gələnə qədər `SCREENS_WAITING`; 1 yeni sətir + “Great!”-in tətbiqə köçürülməsi (mövcud fayl) və ya “Thanks!” |
| `u2d3b_c03` | səs yoxdur: S1.novbe: təkrar: girl “TV.” yoxdur; “Great!” yalnız yüklənəndə; əsas sətirlər CSV-də yoxdur | “TV.” (u2d3a_c13 ilə ortaq) + “Great!” eyni qayda |
| `u2d3b_c07` | şəkil yoxdur: Y09 `bg_airport_board` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d3b_c15` | şəkil yoxdur: Y08 `bg_hotel_room`, Y12 `tv_blank` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d3c_c03` | səs yoxdur: S1.novbe: təkrar: girl “D, J.” yoxdur; “Great!” yalnız yüklənəndə; əsas sətirlər CSV-də yoxdur | 1 yeni sətir + “Great!” eyni qayda |
| `u2d3c_c05` | şəkil yoxdur: Y09 `bg_airport_board` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d3c_c07` | şəkil yoxdur: Y06 `docs_blank_8` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d3c_c09` | şəkil yoxdur: Y09 `bg_airport_board` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d3c_c12` | şəkil yoxdur: Y06 `docs_blank_8`, Y09 `bg_airport_board` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d4_c05` | şəkil yoxdur: Y13 `sign_board_blank` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d4_c07` | W1.sesli `audio` tələb edir, köhnə kartda yoxdur (səs “🎤” sətridir), SAME_CONTENT `audio`-nu dəyişməyə qoymur | K1 qərarı (aşağı) və səs: strangerF “It's Tbilisi.” (tətbiqdə var); təkrar sətri CSV-də yoxdur |
| `u2d4_c09` | səs yoxdur: S1.ozun adlı tərəf (İlora). girl “What's your name? How do you spell it?”; təkrar: girl “Can you spell it, please?” yoxdur | 2 yeni sətir |
| `u2d4_c10` | şəkil yoxdur: Y06 `docs_blank_8`; səs yoxdur: S1.sekil adlı tərəf (İlora). girl “How do you spell it?” yoxdur | §3 sorğusu; gələnə qədər `SCREENS_WAITING`; 1 yeni sətir |
| `u2d4_c12` | S2.qeyd saxlanılıb: təkrar üçün təbii mövcud personaj yoxdur (Noranın soyadı sahib qərarı gözləyir) | sahib qərarı; o vaxta qədər köhnə ekran (`askModes.ts` `s2QeydHeld`) |
| `u2d4_c13` | şəkil yoxdur: Y06 `docs_blank_8` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d4_c14` | şəkil yoxdur: Y07 `key_tags_4` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d4_c15` | W1.sesli `audio` tələb edir, köhnə kartda yoxdur (səs “🎤” sətridir), SAME_CONTENT `audio`-nu dəyişməyə qoymur | K1 qərarı (aşağı) və səs: strangerF “It's Tbilisi.” (tətbiqdə var); təkrar sətri CSV-də yoxdur |
| `u2d4_c16` | şəkil yoxdur: Y13 `sign_board_blank`, Y14 `postcard_blank` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d5_c09` | şəkil yoxdur: Y02 `bg_course_hallway` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d5_c14` | şəkil yoxdur: Y05 `bg_gym_reception`; səs yoxdur: S1.ozun adlı tərəf (İlora). girl “Hi! What's your last name?”; təkrar: “Last name, please?” yoxdur | §3 sorğusu; gələnə qədər `SCREENS_WAITING`; 2 yeni sətir |
| `u2d6_c10` | səs yoxdur: S1.ozun adlı tərəf (İlora). girl “What's your email?”; təkrar: “Email, please.” yoxdur | 2 yeni sətir |
| `u2d7a_c03` | şəkil yoxdur: Y03 `bg_gym_lockers`, Y07 `key_tags_4` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7a_c05` | şəkil yoxdur: Y03 `bg_gym_lockers`, Y04 `locker_lock_blank` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7a_c07` | şəkil yoxdur: Y05 `bg_gym_reception`; səs yoxdur: S1.novbe: təkrar: girl “Fifteen.” yoxdur; “Great!” yalnız yüklənəndə; əsas sətirlər CSV-də yoxdur | §3 sorğusu; gələnə qədər `SCREENS_WAITING`; 1 yeni sətir + “Great!” eyni qayda |
| `u2d7a_c11` | şəkil yoxdur: Y07 `key_tags_4` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7a_c12` | şəkil yoxdur: Y03 `bg_gym_lockers` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7a_c13` | şəkil yoxdur: Y05 `bg_gym_reception`, Y07 `key_tags_4` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7a_c15` | şəkil yoxdur: Y04 `locker_lock_blank` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7a_c17` | şəkil yoxdur: Y05 `bg_gym_reception` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7b_c05` | şəkil yoxdur: Y03 `bg_gym_lockers`, Y04 `locker_lock_blank` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7b_c07` | şəkil yoxdur: Y03 `bg_gym_lockers` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7b_c09` | şəkil yoxdur: Y05 `bg_gym_reception`; səs yoxdur: S1.ozun adlı tərəf (İlora). Təkrar: girl “I'm forty. And you?” yoxdur | §3 sorğusu; gələnə qədər `SCREENS_WAITING`; 1 yeni sətir; “OK, thank you!” əvəzinə “Thank you!” (girl, var) |
| `u2d7b_c11` | şəkil yoxdur: Y06 `docs_blank_8` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7b_c12` | şəkil yoxdur: Y11 `cake_birthday_blank` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d7b_c15` | şəkil yoxdur: Y10 `mats_numbered_blank_4` | §3 sorğusu; gələnə qədər `SCREENS_WAITING` |
| `u2d8_c05` | səs yoxdur: u2d2_c06 ilə eyni iki boy sətri yoxdur | u2d2_c06 ilə ortaq 2 sətir |

### 2.2 Qayda ziddiyyətləri (düzəliş məlum, kənar gözləmə yoxdur)

**T — Tessa kanonu (16 tapşırıq).** CSV Bölmə 2-də Tessanı və `friend` səsini işlədir. `check-screens` (`tessaCanonProblems`) Bölmə 1–3-də `F` / `friend` / `{F}` olan override-ı **rədd edir**. Ümumi düzəliş: Tessa → İlora və ya Lamir (adı olan rol); çatda və kartda 3-cü adam üçün Ali (qıvrımsaç gənc) və ya Nora (topuzlu üz); adsız qadın üçün eynəkli qadın (`strangerF`).

| ID | Harada Tessa var | Düzəliş |
|---|---|---|
| `u2d1a_c08` | R1.kime göndərənlərin biri (səs “friend”) | 3-cü göndərən Ali; mətn yalnız yazıdır, səs yoxdur |
| `u2d1a_c10` | yazılı əkiz: “Tessa liftdədir” | İlora |
| `u2d1b_c03` | təkrar: Tessa, `friend: Seven, six` | İlora; səs sətri §4-də (girl “Seven, six”) |
| `u2d1b_c09` | çat avatarı | İlora / Lamir / Nora |
| `u2d1b_c11` | situasiya mətni | İlora |
| `u2d1b_c12` | situasiya mətni “Tessaya…” | köhnə prompt “Kurs yoldaşına…” qalır (K ilə eyni düzəliş, Tessa heç gəlmir) |
| `u2d2_c10` | give lövhəsində 3-cü adam | Ali və ya Nora |
| `u2d3c_c07` | S1.sekil zəng edən “dost” (`friend: Hello!`) | Lamir (əsas) və İlora (təkrar), `u2d3a_c04` pilotundakı kimi; “Hello!”, “Hi!”, “Oh, OK!” bu səslərdə var |
| `u2d4_c16` | 4 adamdan biri “HELLO lövhəsi yanında” | Ali; `friend: double L` yalnız mətndir |
| `u2d6_c07` | R1.son situasiyası, `friend: Email, please.` | İlora; mətn yalnız yazıdır |
| `u2d7a_c09` | təkrar situasiyası, `friend` sətri | İlora |
| `u2d7a_c11` | give lövhəsi avatarları | 3-cü adam Ali və ya Nora |
| `u2d7a_c15` | S1.sekil əsas: Tessa avatarı; yazılı əkiz | Lamir / İlora (pilot qaydası) |
| `u2d8_c07` | qrup çatı: İlora/Lamir/Tessa | 3-cü üzv Ali və ya Nora |
| `u2d8_c09` | S3.budaq təkrar: `friend` 3 sətir | adsız qadın həmkar (eynəkli üz, `strangerF`); 3 sətir də tətbiqdə var |
| `u2d8_c14` | R1.hara təkrar situasiyası | İlora |

**K — SAME_CONTENT, W1 (15 tapşırıq).** `check-screens`: köhnə kartla **eyni tipdə** olan W1.cavab / W1.sesli override köhnənin `prompt`, `audio`, `rule`, `hint`, `variants`, `speaker`, `heard` sahələrini sözbəsöz saxlamalıdır; yalnız `screen`, `chat`, `parts` yenidir. `NEW_CONTENT` bu halda **icazə verilmir** (tip dəyişmirsə siyahı xəta verir). CSV isə 15 tapşırıqda situasiya mətnini (`prompt`) yenidən yazır. (S1 / S3 rejimlərində `prompt` sərbəst açardır, orada problem yoxdur.)

`u2d1b_c12`, `u2d2_c04`, `u2d2_c12`, `u2d3a_c02`, `u2d5_c07`, `u2d6_c05`, `u2d6_c17`, `u2d7b_c13`, `u2d7b_c16`, `u2d8_c12` (W1.cavab) · `u2d1a_c11`, `u2d4_c07`, `u2d4_c15`, `u2d7a_c10`, `u2d8_c08` (W1.sesli).

**Ən kiçik düzəliş (qərar K1, sahib + Opus):** `check-screens`-də W1.cavab / W1.sesli üçün `prompt` S1 kimi sərbəst açar olur (`S1_NEW_TEXT = ['prompt']` nümunəsi). Cavab qaydası, nümunələr və variantlar sözbəsöz qalır, yoxlama zəifləmir. K1 olmasa: köhnə prompt qalır, CSV-nin situasiyası `chat`-a düşür (15-nin çoxu üçün işləyir, amma `u2d4_c07` / `u2d4_c15` yox: onlarda `audio` yoxdur).
Tip dəyişən W1 tapşırıqları (`u2d1b_c09`, `u2d7a_c09`, `u2d3b_c17`) problemsizdir, yalnız `NEW_CONTENT` girişi lazımdır.

### 2.3 Blok olmayan, amma unudulmamalı addımlar

- **`NEW_CONTENT` girişi:** tipi dəyişən və ya SAME_CONTENT-də olmayan ekrana (L1.*, R1.*, W1.ilk/iki/forma, S2.*) keçən hər override üçün səbəb və təsdiq yazılır. Bölmə 2-də bu təxminən 83 giriş (112 − sözbəsöz saxlanan 29)dir; qrup agenti hər qrupda bir blok əlavə edir.
- **Qadın / kişi dəyişməsi (0 yeni səs).** Adsız danışan (`stranger*`) üçün CSV kişi səsi yazır, tətbiqdə yalnız qadın (və ya diktor) faylı var. Düzəliş: danışan qadın olur (eynəkli üz, `strangerF`), situasiya mətni uyğunlaşır. Tapşırıqlar: `u2d2_c08`, `u2d2_c15` (əsas + təkrar), `u2d2_c16` (təkrar), `u2d7b_c07`, `u2d7b_c15`, `u2d7a_c07` (“Nice!”), `u2d1b_c05` (`Excuse me, six?` kişidə var, `nine?` qadında var: dəyişmə yoxdur).
- **`lipsync-scene.json`:** S1/S3 səhnəsində çəkilən adsız danışanın hər sətri orada olmalıdır (`check-screens` yoxlayır). Bu data əlavəsidir, səs deyil.
- **CSV “Mövcud səs … [fayl var]” yanıldıcıdır:** o, **hər hansı** səsdə faylı sayır (diktor və yüklənən U5–U6 daxil). §4 yalnız tətbiqdəki fayla görə sayır.

## 3. Şəkil sorğusu (sahibə)

Mövcud şəkillərlə qapanan hər şey (fonlar `bg_registration_desk`, `lift_interior`, `bg_party_room`, `bg_course_lounge`, `bg_office`, `bg_cafe_counter`; `buses_3`, `train_3cars`, `code_card_blank`, `name_tag_blank`, `phone_frame_*`, `coat_hanger_2`, masa üzləri) **yenidən istənmir**. `SEKIL_EHTIYACI.md` P3-ün 9 faylı (#13–#21) buradadır, 3-ü dəqiqləşdirilib: Y06 (taksi vərəqi əvəzinə ID kartı), Y09 (qapılar + bilet aparatı əlavə), Y01 yenidir. Y11–Y14 də yenidir.

**Necə:** hər ChatGPT söhbətinin 1-ci mesajı `SEKIL_SORGUSU_FAZA0.md`-dəki “Ümumi başlanğıc”dır (3 kanon vərəqi ilə). Sonra aşağıdakı promptu və istinadları əlavə et. Hazır PNG `docs/ekran-v2/vizual/chatgpt/yeni/` qovluğuna cədvəldəki adla düşür; Claude WebP-ə çevirib hədəf qovluğa qoyur. Şəffaf fon gəlməsə: “plain flat light-grey background #E6E6E6” istə.
**Hədəf (qayda 16):** Bölmə 2 şəkilləri `images-remote/shared/`, yalnız kiçik əşyalar (≈25 KB-dək) tətbiqdə. Həcm təxmini (mövcud 1024×1536 fonlar 56–105 KB ölçülüb); real rəqəm çevirmədən sonra `check-remote-images` ilə yoxlanır.

| # | Fayl | Ölçü | Fon | Hədəf | KB (təxmini) | İşlədən tapşırıqlar |
|---|---|---|---|---|---|---|
| Y01 | `bg_bus_stop.png` | 1024×1536 | fon | **tətbiqin içində** `assets/art/places/bg_bus_stop.webp` (sahib, 19 Dek 2026; gəlib) | 60–100 | 6: `u2d1b_c05`, `u2d1b_c03`, `u2d1b_c07`, `u2d1b_c08`, `u2d1b_c10`, `u2d1b_c11` |
| Y02 | `bg_course_hallway.png` | 1024×1536 | fon | **tətbiqin içində** `assets/art/places/bg_course_hallway.webp` (sahib təsdiqi, 19 Dek 2026) | 60–100 | 1: `u2d5_c09` |
| Y03 | `bg_gym_lockers.png` | 1024×1536 | fon | **tətbiqin içində** `assets/art/places/bg_gym_lockers.webp` (sahib, 19 Dek 2026; gəlib) | 60–100 | 6: `u2d1a_c09`, `u2d7a_c03`, `u2d7a_c05`, `u2d7a_c12`, `u2d7b_c05`, `u2d7b_c07` |
| Y04 | `locker_lock_blank.png` | 512×512 | şəffaf | **tətbiqin içində** `assets/art/props/locker_lock_blank.webp` (gəlib) | ≈15–25 | 3: `u2d7a_c05`, `u2d7a_c15`, `u2d7b_c05` |
| Y05 | `bg_gym_reception.png` | 1024×1536 | fon | **tətbiqin içində** `assets/art/places/bg_gym_reception.webp` (sahib təsdiqi, 19 Dek 2026) | 60–100 | 5: `u2d5_c14`, `u2d7a_c07`, `u2d7a_c17`, `u2d7a_c13`, `u2d7b_c09` |
| Y06 | `docs_blank_8.png` | 2048×1024 | şəffaf (4×2 şəbəkə, hər əşya ayrı, aralarında boş sahə) | **tətbiqin içində** `assets/art/props/docs_blank_8.webp` (sahib təsdiqi, 19 Dek 2026) | ≈80–120 | 6: `u2d3a_c08`, `u2d3c_c07`, `u2d3c_c12`, `u2d4_c10`, `u2d4_c13`, `u2d7b_c11` |
| Y07 | `key_tags_4.png` | 1024×512 | şəffaf | **tətbiqin içində** `assets/art/props/key_tags_4.webp` (sahib təsdiqi, 19 Dek 2026) | ≈30–45 | 4: `u2d4_c14`, `u2d7a_c03`, `u2d7a_c11`, `u2d7a_c13` |
| Y08 | `bg_hotel_room.png` | 1024×1536 | fon | **tətbiqin içində** `assets/art/places/bg_hotel_room.webp` (sahib təsdiqi, 19 Dek 2026) | 60–100 | 2: `u2d3a_c06`, `u2d3b_c15` |
| Y09 | `bg_airport_board.png` | 1024×1536 | fon | **tətbiqin içində** `assets/art/places/bg_airport_board.webp` (sahib, 19 Dek 2026; gəlib) | 60–100 | 4: `u2d3b_c07`, `u2d3c_c05`, `u2d3c_c09`, `u2d3c_c12` |
| Y10 | `mats_numbered_blank_4.png` | 1024×768 | fon | **tətbiqin içində** `assets/art/places/mats_numbered_blank_4.webp` (sahib, 19 Dek 2026; gəlib) | ≈50–80 | 1: `u2d7b_c15` |
| Y11 | `cake_birthday_blank.png` | 512×512 | şəffaf | **tətbiqin içində** `assets/art/props/cake_birthday_blank.webp` (gəlib) | ≈15–25 | 1: `u2d7b_c12` |
| Y12 | `tv_blank.png` | 512×384 | şəffaf | **tətbiqin içində** `assets/art/props/tv_blank.webp` (gəlib) | ≈15–25 | 2: `u2d3a_c13`, `u2d3b_c15` |
| Y13 | `sign_board_blank.png` | 768×768 | şəffaf | **tətbiqin içində** `assets/art/props/sign_board_blank.webp` (gəlib) | ≈15–25 | 2: `u2d4_c05`, `u2d4_c16` |
| Y14 | `postcard_blank.png` | 768×512 | şəffaf | **tətbiqin içində** `assets/art/props/postcard_blank.webp` (gəlib) | ≈15–25 | 1: `u2d4_c16` |

Cəmi: **9 yüklənən** (≈ 0,5–0,8 MB) + **5 tətbiqdəki** (≈ 0,1 MB). Qərar lazımdır: `remoteImageFiles.ts`-in indiki büdcəsi (sahib planı ≈185 KB, salat/sendviç üçün 300 KB) U5–U6 üçündür; Bölmə 2 üçün yeni büdcə təyin olunmalıdır.
**Yeniləmə (19 Dek 2026, sahib):** Y01, Y03, Y09, Y10 (L1 hotspot fonları) və Y04, Y11–Y14 gəlib, WebP-ə çevrilib və **tətbiqin içindədir**: 4 fon cəmi 317 270 bayt, 5 əşya cəmi 87 012 bayt. Y02, Y05–Y08 də sonra tətbiqin içinə alındı (sahib təsdiqi, 19 Dek 2026). L1 hotspot: dolablar, hava limanı qapıları və döşəklər SpotBoard-a qoşulub (Faza 4 G3, koordinatlar fayllarda ölçülüb).

### Promptlar

Hər prompt eyni üslub cümləsini daşıyır. İstinadlar yalnız üslub və işıq üçündür, məzmun üçün deyil.

**Y01 → `bg_bus_stop.png`** — 1024×1536, fon
İstinad: assets/art/places/bg_registration_desk.webp (işıq və üslub), assets/art/places/lift_interior.webp (fon dərinliyi), assets/art/props/buses_3.webp (avtobuslar ayrıca qoyulur, fonda olmasın).
```
Prompt Y01. Background scene, portrait, no vehicles and no people. A city bus stop in Baku in soft daylight: a kerb across the lower third, an empty road, a bus-stop pole on the left with a completely blank flat sign plate, a small shelter with a bench, and on the right a small ticket kiosk with an empty service window (nobody inside, a plain empty counter). Calm and tidy. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Y02 → `bg_course_hallway.png`** — 1024×1536, fon
İstinad: assets/art/places/bg_registration_desk.webp (işıq və üslub), assets/art/places/lift_interior.webp (fon dərinliyi).
```
Prompt Y02. Background scene, portrait, no people. A bright hallway of a language-course building seen straight on: four identical closed doors (two on each side wall) and beside each door an EMPTY rectangular plate, plain floor, soft ceiling lights, a window at the far end. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Y03 → `bg_gym_lockers.png`** — 1024×1536, fon
İstinad: assets/art/places/bg_registration_desk.webp (işıq və üslub), assets/art/places/lift_interior.webp (fon dərinliyi).
```
Prompt Y03. Background scene, portrait, no people. A gym changing room: a wall of tall lockers with, in the front row, four clearly separated lockers, each door with an EMPTY small rectangular number-plate area (no digits), a wooden bench, soft light. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Y04 → `locker_lock_blank.png`** — 512×512, şəffaf
İstinad: assets/art/props/name_tag_blank.webp, assets/art/props/code_card_blank.webp (əşya üslubu).
```
Prompt Y04. Prop, transparent background. A round digital locker combination lock seen straight from the front: dark navy body, three EMPTY round display windows in a row, a ring of blank round keys (no digits, no symbols). Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 512x512 px, transparent.
```
**Y05 → `bg_gym_reception.png`** — 1024×1536, fon
İstinad: assets/art/places/bg_registration_desk.webp (işıq və üslub), assets/art/places/lift_interior.webp (fon dərinliyi).
```
Prompt Y05. Background scene, portrait, no people. A gym reception: a counter with an empty staff spot, a wall rack with a row of dumbbells (no weight numbers), a blank notice board, key hooks, soft light. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Y06 → `docs_blank_8.png`** — 2048×1024, şəffaf (4×2 şəbəkə, hər əşya ayrı, aralarında boş sahə)
İstinad: assets/art/props/name_tag_blank.webp, assets/art/props/code_card_blank.webp (əşya üslubu), docs/ekran-v2/vizual/cut/business_card.webp.
```
Prompt Y06. Props sheet, transparent background, 8 separate items in a 4×2 grid with clear empty space between them: a closed passport booklet with an empty round emblem, an ID card with a blank photo box and empty lines, a boarding ticket with empty boxes, a luggage tag with a strap, a membership card with a blank photo box, a contact card, a guest-list sheet on a small clipboard, a metro card. Every field is EMPTY (plain lines and boxes only). Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 2048x1024 px, transparent.
```
**Y07 → `key_tags_4.png`** — 1024×512, şəffaf
İstinad: assets/art/props/name_tag_blank.webp, assets/art/props/code_card_blank.webp (əşya üslubu), docs/ekran-v2/vizual/cut/keys.webp.
```
Prompt Y07. Prop, transparent background. Four identical keys on four rings in a row, each with a plain rectangular tag that is completely EMPTY (blank). Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x512 px, transparent.
```
**Y08 → `bg_hotel_room.png`** — 1024×1536, fon
İstinad: assets/art/places/bg_registration_desk.webp (işıq və üslub), assets/art/places/lift_interior.webp (fon dərinliyi).
```
Prompt Y08. Background scene, portrait, no people. A tidy hotel room: a bed, a bedside table with a lamp, a window with a curtain, a wall-mounted flat-screen TV whose screen is completely dark and blank. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Y09 → `bg_airport_board.png`** — 1024×1536, fon
İstinad: assets/art/places/bg_registration_desk.webp (işıq və üslub), assets/art/places/lift_interior.webp (fon dərinliyi).
```
Prompt Y09. Background scene, portrait, no people. An airport departure hall: a large flight board with an EMPTY grid (rows and columns of blank cells, no text), a row of four boarding gates each with an EMPTY plate, a ticket machine at the left with a blank screen. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Y10 → `mats_numbered_blank_4.png`** — 1024×768, fon
İstinad: assets/art/places/bg_registration_desk.webp (işıq və üslub), assets/art/places/lift_interior.webp (fon dərinliyi).
```
Prompt Y10. Background scene, seen from above, no people. Four yoga mats side by side on a wooden floor, each with a small EMPTY label spot at one corner. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x768 px, full background scene (not transparent).
```
**Y11 → `cake_birthday_blank.png`** — 512×512, şəffaf
İstinad: assets/art/props/name_tag_blank.webp, assets/art/props/code_card_blank.webp (əşya üslubu).
```
Prompt Y11. Prop, transparent background. A simple birthday cake with plain icing and, on top, one empty round candle holder in the middle (no candle, no digit). Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 512x512 px, transparent.
```
**Y12 → `tv_blank.png`** — 512×384, şəffaf
İstinad: assets/art/props/name_tag_blank.webp, assets/art/props/code_card_blank.webp (əşya üslubu).
```
Prompt Y12. Prop, transparent background. A flat-screen TV on a small stand, seen from the front, the screen completely dark and blank. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 512x384 px, transparent.
```
**Y13 → `sign_board_blank.png`** — 768×768, şəffaf
İstinad: assets/art/props/name_tag_blank.webp, assets/art/props/code_card_blank.webp (əşya üslubu).
```
Prompt Y13. Prop, transparent background. A free-standing welcome board with a wooden frame and a completely EMPTY white writing surface. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 768x768 px, transparent.
```
**Y14 → `postcard_blank.png`** — 768×512, şəffaf
İstinad: assets/art/props/name_tag_blank.webp, assets/art/props/code_card_blank.webp (əşya üslubu).
```
Prompt Y14. Prop, transparent background. A landscape postcard lying flat, its picture a simple illustrated seaside skyline with three tall curved flame-shaped towers (Baku); nothing written on it. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 768x512 px, transparent.
```

## 4. Səs ehtiyacı

Heç nə yazılmır. Aşağıdakı siyahı CSV-nin “Mövcud səs” və “Review variantı → Səs” sətirlərinin **tətbiqdəki** `audioFiles.ts` ilə tutuşdurulmasından çıxıb. CSV-nin “Lazım olan yeni səs” sütunu Bölmə 2 üçün **boşdur**; bu doğru deyil, çünki rejim qaydaları adsız danışanı qəbul etmir: S1.ozun, S1.sekil, S1.basla, S1.novbe (ilk danışan) və S3.temir-də danışan **İlora və ya Lamir** olmalıdır (`check-screens`), onların səsində isə bu sətirlər yoxdur. S1.cavab, S3.budaq, L1.*, W1.sesli, S2-də adsız səs qalır.

KB: mövcud faylların ölçüsündən (1918 fayl) sətir uzunluğuna görə orta: 0–4 simvol 10 KB · 5–11 13 KB · 12–19 19 KB · 20–29 27 KB · 30–44 36 KB · 45+ 61 KB. Rəqəmlər təxminidir, real ölçü yazıdan sonra.

### 4.1 Yeni sətirlər (18, ≈ 397 KB: İlora 14 ≈ 288 KB, Lamir 4 ≈ 109 KB)

| # | Səs | Mətn | KB | Tapşırıqlar | Mövcud səslə alternativ |
|---|---|---|---|---|---|
| 1 | girl | “Tea, please.” | 19 | u2d1a_c03 | yoxdur (strangerF-də var, amma S1.novbe-də ilk danışan adlı olmalıdır) |
| 2 | girl | “Excuse me, four, please.” | 27 | u2d1a_c12 | yoxdur (S3.temir adlı tərəf tələb edir; strangerF-də var) |
| 3 | girl | “Seven, six” | 13 | u2d1b_c03 (təkrar) | yoxdur (yalnız strangerM2-də) |
| 4 | girl | “What's your name? How do you spell it?” | 36 | u2d4_c09 | girl “What's your name?” (var) + sual ayrıca; bir sətirlik tapşırıq bölünür, dərsin məqsədi zəifləyir |
| 5 | girl | “Can you spell it, please?” | 27 | u2d4_c09 (təkrar) | yoxdur (strangerF/M-də var) |
| 6 | girl | “How do you spell it?” | 27 | u2d4_c10 (əsas + təkrar) | yoxdur (strangerF/M-də var) |
| 7 | girl | “Hi! What's your last name?” | 27 | u2d5_c14 | yoxdur (strangerF-də var) |
| 8 | girl | “Last name, please?” | 19 | u2d5_c14 (təkrar) | yoxdur (strangerF-də var) |
| 9 | girl | “What's your email?” | 19 | u2d6_c10 | yoxdur (strangerF/M-də var) |
| 10 | girl | “Email, please.” | 19 | u2d6_c10 (təkrar) | yoxdur (strangerF-də var) |
| 11 | girl | “I'm forty. And you?” | 19 | u2d7b_c09 (təkrar) | girl “I'm thirty.” (var) + “How old are you?” (var) iki ayrı sətir; bir sətirlik audio bölünür |
| 12 | girl | “TV.” | 10 | u2d3a_c13 (təkrar), u2d3b_c03 (təkrar) | yoxdur (strangerF-də var; ilk danışan adlı olmalıdır) |
| 13 | girl | “D, J.” | 13 | u2d3c_c03 (təkrar) | yoxdur (strangerF-də var) |
| 14 | girl | “Fifteen.” | 13 | u2d7a_c07 (təkrar) | yoxdur (strangerF-də var) |
| 15 | boy | “Three, please.” | 19 | u2d1a_c03 (təkrar), u2d1a_c11 | yoxdur (strangerF-də var) |
| 16 | boy | “Excuse me, five, please.” | 27 | u2d1a_c12 (təkrar) | yoxdur (strangerM-də var) |
| 17 | boy | “What's your phone number?” | 27 | u2d2_c06, u2d8_c05 | yoxdur (strangerF/M-də var) |
| 18 | boy | “Excuse me, what's your phone number?” | 36 | u2d2_c06 (təkrar), u2d8_c05 (təkrar) | boy “What's your phone number?” (üstündəki sətir) — təkrarda “Excuse me” düşür, bir yazı az olur |

**Cəmi:** 18 sətir ≈ 397 KB. Alternativlərdən istifadə etsək minimum 15 sətir (sətir 4, 11, 18 üçün alternativ var, amma tapşırığı zəiflədir; qalanı üçün yoxdur).
Bu səslər Bölmə 2-nin tətbiqdəki səsinə girir: **hər fayl üçün sahib razılığı** (AGENTS 16: tətbiq böyüməməlidir; ≈ 0,4 MB artım). Yazıdan sonra `process-audio.py` ⚠ göstərməməli, `check-voice-identity` yaşıl olmalı, `fix` siyahısı böyüməməlidir (AGENTS 22).

### 4.2 İxtiyari sətirlər (10, ≈ 204 KB): hamısının mövcud alternativi var

| Səs | Mətn | KB | Tapşırıq | Mövcud alternativ |
|---|---|---|---|---|
| girl | “Two. OK!” | 13 | u2d1a_c10 | girl “Thank you!” (var) |
| girl | “Five. OK!” | 13 | u2d1a_c10 (təkrar) | girl “Thank you!” (var) |
| girl | “Hello! Nice to meet you.” | 27 | u2d5_c17 | girl “Hello!” (var) |
| girl | “I'm thirty. How old are you?” | 27 | u2d7b_c09 (yazılı əkiz, səsli mesaj) | yoxdur; əkizi mətn mesajı et |
| boy | “Eighteen. Thank you!” | 27 | u2d7a_c13 | boy “Thank you!” (var, rəqəm əks-sədasız) |
| boy | “Thirteen. Thank you!” | 27 | u2d7a_c13 (təkrar) | boy “Thank you!” (var) |
| boy | “Nice to meet you!” | 19 | u2d5_c17 (təkrar) | boy “Nice to meet you.” (var, nöqtə ilə) |
| strangerM | “Thank you!” | 13 | u2d1a_c03 (kassir) | strangerM “OK, thanks!” (var) |
| strangerF | “It's Hasanova.” | 19 | u2d5_c10 (təkrar) | strangerF “It's M-A-double M-A-D-L-I.” (var) |
| strangerF | “Hello, Ms. Aliyeva!” | 19 | u2d5_c15 (təkrar) | strangerF “Hello, Ms. Hasanova!” (var; soyad dəyişir) |

### 4.3 Mövcud, amma tətbiqdə olmayan yazılar (yeni səs deyil)

`Great!` (girl, strangerF), `OK!` (girl, boy), `Oh, thanks!` (girl, boy), `OK! Thanks!` (boy) yalnız `remoteAudioFiles.ts`-dədir (U5–U6 açılanda yüklənir). Bölmə 2-də oxunmaz. S1.novbe reaksiyaları (`u2d3a_c13`, `u2d3b_c03`, `u2d3c_c03`, `u2d7a_c07`) üçün iki yol: mövcud girl “Thanks!” / “Thank you!” (tətbiqdə var) ya da mövcud `Great!` faylını tətbiqə köçürmək (≈ 13 KB, yeni yazı yox, sahib razılığı).

### 4.4 Müəyyən edilməyən
S1.novbe-nin 6 tapşırığında əsas variantın sətirləri CSV-də yoxdur (köhnə kartlar təkrar drill idi). Hər tapşırıqda ilk danışan üçün 1–2 sətir, ikinci üçün 1 sətir lazım olacaq. Təxmin: **6–10 əlavə sətir, ≈ 80–130 KB**; dəqiq siyahı override yazılanda `build-audio-manifest.cjs` “kim nə deyir” çıxışından alınır və Sonnet agenti yoxlayır (AGENTS 22.3).

## 5. İş sırası

Qayda 28: eyni tipli tapşırıqlar qrup, ara yoxlama seçmə, qrupun sonunda bir tam yoxlama, bir yekun rəyçi. Aşağıdakı sessiya = bir agent sessiyası (Faza 1-in faktiki 15–36 dəq/rejim ölçüsünə görə kobud təxmin, bu bölmə üçün ölçülməyib).

| Qrup | Tapşırıq | Nə | Əvvəl lazımdır | Sessiya |
|---|---|---|---|---|
| **G0 — Hazırlıq** | — | `NEW_CONTENT` siyahısı və K1 (Opus), Tessa düzəlişləri, şəkil (§3) və səs (§4) sorğusunun sahibə göndərilməsi, `lipsync-scene.json` əlavələri | Faza 4 təsdiqi | 0,5 |
| **G1 — W1** | 26: cavab 12, sesli 6, forma 4, ilk 3, iki 1 | yalnız UI, şəkil yox, səs yalnız W1.sesli-də (mövcud) | K1 (15 tapşırıq); 21 tapşırıq blok olmadan başlayır | 1–1,5 |
| **G2 — R1** | 22: kime 8, hara 8, son 5, cavabsiz 1 | R1.kime / cavabsiz təsdiqli, hara / son gözləyir | Y02, Y03, Y05, Y06, Y07, Y11, Y13, Y14 (13 tapşırıq şəkilsiz dərhal başlayır) | 1,5 |
| **G3 — L1** | 33: qeyd 17, tap 11, ferq 2, kime 2, qerar 1 | ən böyük qrup; fon + hotspot | Y01, Y03–Y05, Y06, Y07–Y10, Y12, Y13 (17 tapşırıq şəkilsiz dərhal başlayır) | 2–2,5 |
| **G4 — S1/S2/S3** | 31: S1 25, S3 4, S2 2 | səs asılı; S1.sekil bölməsində pilot hazırdır | §4.1 səsləri və sahib razılığı | 1,5–2 |
| **G5 — Bağlama** | 112 + review + pool | pool 32 + əkiz 7, review əkizləri 31 (planda); `build-task-words`, `build-audio-manifest`, `build-lipsync`; `SCREENS_ON[2] = true`; `screens-switch-test`; fit 5 ölçü; `measure-production`; yekun rəy | G1–G4 | 1 |

**Cəmi 7–9 sessiya** (planın 6–9 aralığında). Paralel: G1, G2, G3 üç agentlə eyni anda (ortaq fayl `DesignLesson.tsx`-ə yalnız qoşma sətirləri, Faza 2 qaydası). G4-ün blok olmayan 12 tapşırığı (S1 8, S3 3, S2 1) G1–G3 ilə paralel gedə bilər. **Kritik yol kod deyil, şəkil və səsdir**: sorğular təsdiqlə eyni gün çıxmalıdır.
Ara yoxlama: yalnız toxunulan ekranlar və vəziyyətlər (`check-screens`, `check-taught`, `check-pools`); ortaq komponent dəyişirsə (K1, `NEW_CONTENT`) geniş yoxlama. Agentlər: ortaq kod / K1 → Opus; məzmun `git diff` (“kim nə deyir”, təbii Azərbaycanca) → Sonnet; siyahılar → Haiku. Düzəlişdən sonra eyni agentə qısa təkrar yoxlama.

## 6. Risklər

1. **Monotonluq.** Heç bir dərsdə eyni rejim ardıcıl iki dəfə gəlmir (yoxlanıb). Eyni **ailə** 9 yerdə yan-yana gəlir: `u2d1a_c05→c07` (L1), `u2d1a_c08→c09` (R1), `u2d1b_c11→c12` (W1), `u2d3a_c06→c08` (L1), `u2d3b_c05→c07` (L1), `u2d7a_c11→c17` (R1), `u2d7b_c05→c07` (L1), `u2d8_c03→c04` (L1), `u2d8_c10→c11` (W1). 6 dərsdə eyni rejim iki dəfə var (L1.qeyd: d3b, d7a, d8; W1.cavab: d1b; R1.son: d6_2; R1.kime: d7a_2). L1.qeyd 17 tapşırıqla bölmənin ən təkrar rejimidir (“Hərfləri tut” / “Nömrəni yığ” hissi); fərq yalnız yerlə gəlir (otel, lift, avtobus, zal, hava limanı), bu da §3 şəkillərindən asılıdır. `check-variety` Faza 10-da məcburi olur, indi əl ilə baxılır.
2. **Gözləyən rejimlər.** 66 tapşırıq (59%) hələ qəbul edilməmiş Faza 2 rejimindədir. Bir pilot rədd edilsə, onun tapşırıqları köhnə ekranda qalır, açar bölmə üzrədir (`SCREENS_ON[2]`), id üzrə `SCREENS_WAITING` ilə ayrılır.
3. **Uzaqdan şəkil və mexanika.** Qayda 25: yüklənməyən şəkil öyrənəni bloklamamalı və XP aparmamalıdır. L1.tap / L1.ferq / R1.hara-da şəkil **mexanikanın özüdür** (hotspot: Y01, Y03, Y09, Y10, lift/qatar). Şəkilsiz düzülüş yoxdur. Seçim: bu 4 fonu tətbiqə qoymaq (≈ 0,3 MB) və ya yüklənməyəndə tapşırığı XP-siz keçmək. Sahib qərarı (tapşırıq “uzaqda” deyirdi).
4. **Sığma 360×640.** Dərs ekranı sürüşmür (AGENTS 9). Ən riskli: 4 hotspotlu 1024×1536 fonlar (L1.tap), S1.novbe-də iki üz + situasiya + mikrofon, W1.forma-da 4 sahə (`u2d8_c10`, 12 tapşırıqlı dərs), uzun sətirlər (`It's zero five five, two eight one, four oh, nine six.` 54 simvol). Bu sənəd üçün heç nə ölçülməyib; hər qrup 5 ölçüdə çəkilir.
5. **Adsız kişi üzü yoxdur.** Masa üzləri: İlora, Lamir, Nora (bun), eynəkli qadın, Kafe işçisi (apronlu kişi). Bölmə 2-də adsız kişi danışan çoxdur (qeydiyyatçı, mühafizəçi, sürücü, direktor). Kafe işçisini kurs/hava limanı kimi başqa rolda göstərmək “bir ad = bir adam” qaydasını bulandırır. Hazırda düzəliş: həmin yerlərdə danışan qadın olur (§2.3) və ya üz göstərilmir (L1/W1-də səs + UI). `u2d8_c11` direktor avatarı da bundandır.
6. **Mövcud şəkil kompozisiyası.** `l1/table_*` üzləri kafe masası arxasındadır; lift, qeydiyyat masası və ziyafət fonları üstündə oturuşu (əl, kölgə, “üzmə”) ölçülməyib. AGENTS 25: hər ekranda yoxlanır. Uyğun gəlməsə, ona uyğun yeni fon və ya poza sorğusu əlavə olunur.
7. **Rəqəm və hərf mətnləri şəkildə yoxdur.** Qayda: şəkildə yazı/rəqəm olmur, kod örtür. Y03/Y05/Y09/Y10 boş yerləri kod nömrələri ilə doldurur; yerləşmə hotspotun ölçülmüş koordinatına bağlıdır (`l1Faza2.ts` `lift()` nümunəsi), yəni hər şəkil gələndən sonra bir ölçmə addımı var.
8. **Səs ölçüsü.** ≈ 0,4–0,5 MB tətbiqə (§4). Sahib razılığı olmasa alternativlər tapşırığı zəiflədir (sətir 4, 11, 18).
9. **CSV köhnədir.** Tessa, “Mövcud səs … [fayl var]”, `bus-stop` / `airport-gates` kimi `SCENE_IMAGES`-də olmayan səhnələr. Hər tapşırıq override yazılanda koda görə yenidən oxunur; bu sənədin vizual və səs sətirləri başlanğıc təxmindir.

## 7. Müəyyən edilməyənlər

- S1.novbe əsas variantlarının sətirləri (§4.4).
- R1 / W1 çat sətirlərinin cavabdan **sonra** səslənib-səslənmədiyi ekran koduna baxılmayıb; CSV “cavabdan əvvəl səs yoxdur” deyir. Səslənirsə, adlı göndərənlərin (İlora/Lamir) sətirləri də lazım olacaq.
- Şəkillərin KB və həqiqi uyğunluğu (şəkillərə baxılmayıb).
- Fit 360×640, telefonda səsin təbii çalınması (yoxlanmayıb).
- Bu sənəd üçün sessiya vaxtı ölçülməyib; Faza 1 ölçüsündən kobud təxmindir.
