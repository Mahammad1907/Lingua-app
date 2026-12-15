# C (Tapşırıq 2). Yük, şəkil, uyğunlaşma və uzunmüddətli yaddaş

> **Status:** yalnız analiz və təklif. Heç bir mövcud fayl dəyişməyib. Heç nə telefonda yoxlanmayıb.
> **Dəyişməyənlər:** bal, XP, bonus, Bacarıq halqasının əmsalları, təkrar intervalları (1/3/7/14/30), irəliləmə. Bunlara toxunan hər fikir §3.6-da **SAHİBİN QƏRARI** siyahısındadır.
> Sahibin "ƏLAVƏ ARAŞDIRMA" bəndləri: 3 (yük) → §1, 4 (şəkil) → §2, 5 (uyğunlaşma) → §3, 6 (yaddaş) → §4.

Bütün rəqəmlər bu skriptlərdəndir (hamısı yalnız oxuyur; yazdıqları yeganə fayllar `tapsiriq2/C2_metrics.json` və `tapsiriq2/C2_hereket.csv`-dir):

```
cd docs/ekran-v2/is/agilli/tapsiriq2/tools
python3 -B c2_labels.py         # hər tapşırığın hərəkəti, düşünmə forması, yükü → ../C2_hereket.csv
python3 -B c2_sample_check.py   # 40 tapşırıqlıq əl yoxlaması (dəqiqlik)
python3 -B c2_load.py --print   # ardıcıl yük, ən pis yerlər, sıra düzəlişləri → C2_metrics.json "load"
python3 -B c2_visual.py --print # şəklin funksiyası → "visual"
python3 -B c2_memory.py --print # təkrar pilləkəni simulyasiyası, review variantları → "memory"
python3 -B c2_tables.py         # sənəddəki xülasə cədvəlləri
```

Mənbə: `BUTUN_640_TAPSIRIQ_XERITESI.csv` (sıra, "Öyrənənin görəcəyi iş"), `is/map/out/*.json`, `B_vizual_teq.csv`, `C_metrics.json` (çətinlik D), A və C-nin `a_moves.py`, `c_moves.py` köçürmələri, canlı kod (`src/`).
"İndi" = bugünkü sıra. "AC" = A-nın 17 + C-nin 25 təklif olunmuş köçürməsindən sonra. "AC+F" = AC + bu sənədin 9 köçürməsi (§1.5).

---

## 0. Qısa xülasə

- **Hərəkət müxtəlifliyi ümumən yaxşıdır.** 640 tapşırıq: danış 202, yaz 166, toxun 159, sürüşdür 113. 48 dərs gününün 43-ündə 4 hərəkətin hamısı var.
- **Ardıcıl yük yerləri az, amma var.** Xəbərdarlıq həddini keçən ardıcıllıq: hissə içində **37**, gün boyu **48** (indi). AC-dən sonra 36 / 38. Bu sənədin 9 köçürməsi ilə **27 / 29**.
- Ən çox problem: **iki çətin tapşırıq yan-yana** (D≥6; gündə 15), **böyük səhnə 4+ ardıcıl** (8), **uzun oxu 2 ardıcıl** (4 → AC-dən sonra 7). Yazı, danışıq, sürüşdürmə hissə içində artıq 0-dır (MƏCBURİ R3 və A-nın köçürmələri).
- **Diqqət:** A və C-nin köçürmələri 6 yeni yük yeri yaradır (3 "uzun oxu" cütü, 1 dinləmə üçlüyü, 1 çətin cüt). Birləşdirmədə bunu nəzərə alın (§1.3).
- **Şəkillər:** 586 şəklin 260-ı real hərəkət üçün lazımdır, 128-i situasiyanı göstərir, 144-ü yalnız çat/avatar çərçivəsidir, 24-ü yaddaşa kömək edir. **10 şəkil cavabı əvvəlcədən verir** (5-i tam; 2-si imtahanda), **5 şəkil yayındırır**, **15 şəkil dekorasiyadır**. 4 səhnə yüngülə endirilə bilər (224 → 220).
- Cavabı verən şəkillərin əsas səbəbi: **dinləmə səhnəsində adamın pozası** ("thanks", "bye") eşidilən sözü göstərir. Düzəliş ucuzdur: pozanı neytral etmək.
- **Uyğunlaşma:** D-nin 5 qaydası (Q1, Q2, Q4, Q5, Q6) 7 ssenarinin 4-nü yaxşı örtür. Boşluqlar: ardıcıl, amma **müxtəlif növlü** səhvlər; **uzun fasilədən** sonra qayıdış; **texniki səs problemi** ilə "danışmaqdan çəkinmə"nin ayrılmaması (Q5 ikisini eyni sayır). Kodda texniki dinləmə problemi təkrar cədvəlinə **"çətin" kimi** düşür (`DesignLesson.tsx:639`).
- **Yaddaş:** bu gün "N gün sonra xatırladı" ölçmək üçün məlumat saxlanmır. Simulyasiya göstərir: indiki pilləkəndə tapşırıq **öyrənildikdən 7, 14, 30 gün sonra heç vaxt yoxlanmır** (3, 10, 24, 54-cü gündə yoxlanır). Ona görə 1/3/7/14/30 ölçüsü **"son yoxlamadan bəri ara"** ilə qurulmalıdır — bu aralar pilləkənlə tam üst-üstə düşür.
- **Fərqli situasiya:** 555 dərs tapşırığının 415-inin review variantı yeri/kanalı dəyişir, 122-si yalnız adamı, 16-sı yalnız faktı. Amma təkrar **hər dəfə eyni** review variantını göstərir: 2-ci təkrardan sonra situasiya artıq "yeni" deyil.

---

## 1. Fiziki və zehni yük (640 tapşırıq)

### 1.1 "Hərəkət" və "düşünmə forması" necə təyin olunur

Bir tapşırığa bir **hərəkət** verilir (öyrənənin barmağı/səsi nə edir). Üstəlik 4 **yük işarəsi** var.

| Sahə | Qayda (`c2_labels.py`) |
|---|---|
| hərəkət = danış | ekran S1, S2, S3 (S2-də sonra toxunuş da var, əsas iş danışıqdır) |
| hərəkət = yaz | ekran W1; L1/R1-də "Öyrənənin görəcəyi iş" mətnində "yazır" (məs. `L1.qeyd`-də sözü yazmaq) |
| hərəkət = sürüşdür | L1/R1-də "sürüklə, sürüşdür, qoyur, verir, aparır, yerləşdir, payla, bərkit" |
| hərəkət = toxun | qalan L1/R1 (hərf lövhəsi və rəqəm klaviaturası da toxunuşdur — A ilə eyni) |
| dinləmə | ekran L1 və ya `W1.sesli`: işin özü eşitdiyini anlamaqdır |
| uzun oxu | cavabdan əvvəl ekranda ≥15 ingiliscə söz oxunur (`shown_english` + R1/W1-də yazılı sətirlər) |
| böyük səhnə | B-nin teqi `sahne` |
| çətin | D ≥ 6 (C-nin düsturu; köçürmədən sonra D yenidən hesablanır) |

| Düşünmə forması | Qayda |
|---|---|
| tanıma | `L1.tap`, `L1.hazirla`, `L1.qeyd`, `R1.hara` (eşitdiyini/oxuduğunu tapmaq) |
| anlama / müqayisə | `L1.ferq`, `L1.kime`, `L1.qerar`, `R1.kime`, `R1.cavabsiz`, `R1.son`, `W1.qaralama` |
| cümlə qurma | S2, S3, `W1.iki` və ya əsas cavab ≥4 söz |
| xatırlama | qalan istehsal (1–3 sözlük cavab) |

**Əl yoxlaması** (`c2_sample_check.py`, 40 təsadüfi tapşırıq, hər biri oxundu): hərəkət **40/40** düz, düşünmə forması **38/40** düz (`u5x_c15` əslində anlamadır, `u3d3b_c03` köçürmədir). Hərəkət A-nın sayları ilə də üst-üstə düşür (sürüşdür 113, toxun 159).

### 1.2 640 tapşırıqda pay

`c2_tables.py`:

| | Tapşırıq | danış | yaz | sürüşdür | toxun | dinləmə | uzun oxu | çətin D≥6 | tanıma | anlama | xatırlama | cümlə |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| U1 | 75 | 28 | 21 | 15 | 11 | 19 | 6 | 11 | 9 | 18 | 25 | 23 |
| U2 | 112 | 31 | 29 | 11 | 41 | 39 | 8 | 12 | 36 | 19 | 33 | 24 |
| U3 | 114 | 34 | 31 | 25 | 24 | 28 | 10 | 32 | 33 | 24 | 28 | 29 |
| U4 | 96 | 30 | 26 | 21 | 19 | 26 | 10 | 19 | 23 | 21 | 13 | 39 |
| U5 | 94 | 30 | 23 | 13 | 28 | 23 | 9 | 20 | 26 | 18 | 21 | 29 |
| U6 | 64 | 23 | 15 | 14 | 12 | 13 | 11 | 11 | 13 | 15 | 10 | 26 |
| İmtahan | 85 | 26 | 21 | 14 | 24 | 23 | 12 | 14 | 26 | 12 | 20 | 27 |
| **Cəmi** | **640** | **202** | **166** | **113** | **159** | **171** | **66** | **119** | **166** | **127** | **150** | **197** |

- U2-də toxunuş çoxdur (41): rəqəm və hərf lövhələri. U3-də çətin tapşırıq çoxdur (32). U4-də cümlə qurma çoxdur (39).
- **Gün müxtəlifliyi:** 48 günün 43-ündə 4 hərəkətin hamısı var, 4-ündə 3, 1-ində 2 (U1 D1: yalnız danış + yaz — T9 qərarı, bağlıdır). Gündə ən uzun eyni hərəkət: 35 gündə 2, 7 gündə 1, 4 gündə 3, 2 gündə 4 (U2 D7 və U3 D2 — hissə sərhədindən keçən toxunuş; AC-dən sonra yox olur).

### 1.3 Ardıcıl yük: həddlər və saylar

Hədd = bu uzunluqdan başlayan ardıcıllıq **xəbərdarlıqdır** (məcburi deyil).

| Yük | Hədd | Hissə: indi | Hissə: AC | Hissə: AC+F | Gün: indi | Gün: AC | Gün: AC+F |
|---|---|---|---|---|---|---|---|
| yazı | 3 | 0 | 0 | 0 | 1 | 0 | 0 |
| danışıq | 3 | 0 | 0 | 0 | 2 | 0 | 0 |
| dinləmə | 3 | 2 | 3 | 1 | 4 | 3 | 1 |
| sürüşdürmə | 3 | 1 | 0 | 0 | 1 | 0 | 0 |
| toxunma | 4 | 0 | 0 | 0 | 2 | 0 | 0 |
| uzun oxu | 2 | 4 | 7 | 4 | 4 | 7 | 4 |
| böyük səhnə | 4 | 8 | 7 | 7 | 8 | 7 | 7 |
| çətin yan-yana (D≥6) | 2 | 14 | 11 | 8 | 15 | 11 | 8 |
| D≥7 yan-yana | 2 | 3 | 3 | 2 | 3 | 3 | 2 |
| eyni düşünmə (tanıma) | 4 | 0 | 0 | 0 | 1 | 0 | 0 |
| eyni düşünmə (xatırlama) | 4 | 3 | 3 | 3 | 3 | 3 | 3 |
| eyni düşünmə (cümlə) | 4 | 2 | 2 | 2 | 4 | 4 | 4 |
| **Cəmi** | | **37** | **36** | **27** | **48** | **38** | **29** |

Bölmə üzrə (gün, indi): U1 3, U2 5, U3 12, U4 5, U5 12, U6 6, imtahan 5 (C2_metrics.json → `load.counts.now.day`; U3 və U5 ən yüklüdür, əsasən "çətin yan-yana" və "böyük səhnə").

**Vacib tapıntılar:**
- **R7 korluğu:** R7 yalnız W1-i "yazı" sayır. Gün səviyyəsindəki yeganə yazı üçlüyü (`u3d2b_c03 → c05 → c07`) `L1.qeyd`-də yazmaqla qurulur; R7 onu görmür.
- **A və C-nin köçürmələri 6 yeni yer yaradır** (AC-də var, indi yoxdur): `d8_c03→c04→c05` (dinləmə 3), `u2d4_c16→c13`, `u4x_c15→c08`, `u6d6_c06→c10` (uzun oxu), `u4d5_c11→c13` (D7+D7). Eyni köçürmələr 7 yeri aradan qaldırır (məs. `d5_c06→c08` sürüşdürmə, `u3d7_c15→c09` D7 cütü). 9 köçürmədən 4-ü bu yeni yerləri də düzəldir (§1.5).
- **5 böyük səhnə ardıcıllığı ≥5-dir** — bunlar MƏCBURİ R15 pozuntularıdır (`check-lesson-rhythm.cjs --list R15`: U1D5, U5D3, U5D6, U6D2, U5X) və A-nın 8 pozuntu planındadır. Burada təkrar edilmir.

### 1.4 Ən pis 15 yer (indiki sıra, gün səviyyəsi)

Bal = (ardıcıllığın həddi keçən hissəsi) + (yerdəki çətin tapşırıq sayı). `c2_load.py` → `worstPlaces`.

| # | Gün | Tapşırıqlar (rejim, D) | Yük | Bal | AC-dən sonra | Təklif |
|---|---|---|---|---|---|---|
| 1 | U5D4 | `u5d4_c09` S1.basla 3 → `c10` S3.baslat 6 ǀ `c22` S1.novbe 6 → `c23` R1.hara 6 | danışıq 3 (sərhəd), çətin 3 | 7 | qismən (çətin `c22→c23` qalır) | A-nın `u5d4_c08` köçürməsi danışığı düzəldir. `c22→c23`: məzmun işi (biri D≤5 olsun) |
| 2 | U1D5 | `d5_c02`…`d5_c08`, 6 səhnə, sonda D6, D5, D6 | böyük səhnə 6 (R15), sürüşdürmə 3 | 6 | səhnə qalır | R15 → A-nın planı; sürüşdürmə AC-də düzəlir |
| 3 | U1X | `u1x_c10` S3.temir 7 → `c11` L1.kime 7 → `c12` S1.cavab 6 | D7 cütü, çətin 3 | 6 | qalır | F2: `u1x_c11` → `c12`-dən sonra (D7 cütü gedir) |
| 4 | U5D2 | `c03`, `c04`, `c05` 6, `c08` 6, `c09` 6 | səhnə 4, çətin 3 | 6 | qalır | köçürmə rədd (§1.5); məzmun: `c08`-i yungul et |
| 5 | U3D7 | `u3d7_c14` 5 → `c15` 7 ǀ `c09` 7 | danışıq 3 (sərhəd), D7 cütü | 5 | **düzəlir** (A `u3d7_c09`) | — |
| 6 | U3D2 | `u3d2a_c16`, `c09`, `c17`, `c14`, `c11` | toxunma 4, dinləmə 3, tanıma 4 (sərhəd) | 4 | **düzəlir** (A) | — |
| 7 | U4D2 | `u4d2b_c03` L1.tap → `c05` L1.qeyd → `c07` W1.sesli 6 → `c12` 6 | dinləmə 3, çətin 2 | 4 | qalır | məzmun: `u4d2b_c05`-i S/R rejiminə və ya `c07`-ni W1.cavab-a |
| 8 | U4D5 | `c14`, `c15` 7, `c16`, `c07`, `c09` 7 | cümlə 5 (sərhəd) | 4 | qalır | məzmun: bir istehsalı 1–3 sözlük xatırlamaya endir |
| 9 | U5D5 | `u5d5_c08` S2.sec 7 → `c09` L1.tap 7 | D7 cütü (R30) | 4 | qalır | məzmun (köçürmə yeri yoxdur) |
| 10 | U5D6 | `c04`…`c11`, 6 səhnə | böyük səhnə 6 (R15) | 4 | qalır | A-nın planı |
| 11 | U2D4 | `u2d4_c16` 6 → `c12` 8 | çətin cüt | 3 | **düzəlir** (C) | amma AC yeni "uzun oxu" cütü yaradır → F4 |
| 12 | U2D7 | `u2d7b_c05`, `c07`, `c15`, `c14` | toxunma 4, dinləmə 3 (sərhəd) | 3 | **düzəlir** (A) | — |
| 13 | U3D2 | `u3d2a_c05` S2.qeyd 8 → `c07` 6 | çətin cüt | 3 | **düzəlir** | — |
| 14 | U3D2 | `u3d2b_c17` 6 → `c13` S3.budaq 7 | çətin cüt | 3 | qalır | məzmun (yer yoxdur) |
| 15 | U3D4 | `u3d4_c07` S3.budaq 7 → `c09` 6 | çətin cüt | 3 | qalır | F5: `u3d4_c09` → `c10`-dan sonra |

Cəmi 35 yer var (gün), ən pis 15-i yuxarıdadır.

### 1.5 Düzəliş: sıra (yalnız hissə içində)

Axtarış qaydası (`c2_load.py find_fix`, AC sırası üzərində):
- tapşırıq yalnız **sonraya** gedir (əvvəlki sözlər azalmır); teachCard mənbəyi köçmür;
- keçdiyi tapşırıqların heç biri onun **kursda ilk dəfə gətirdiyi sözü** işlətmir ("tapşırıq yalnız lazım olan bilikdən sonra gəlir");
- hissənin **son tapşırığı** dəyişmir (mənalı yekun qalır);
- R1, R2, R3, R4, R14, R15 (məcburi) 0 qalır; gün səviyyəsində yük artmır;
- D yenidən hesablanır; C-nin əyri bayraqlarından (R26–R29) yenisi yaranmır.

12 namizəd tapıldı. Hekayəni oxuduqdan sonra 9-u qalır:

| # | Hissə | Problem | Köçürmə | Nəticə | Hekayə |
|---|---|---|---|---|---|
| F1 | U1 D8 | dinləmə 3 `d8_c03→c04→c05` (AC yaradıb) | `d8_c05` → `d8_c06`-dan sonra | 0 | daha təbii: əvvəl ziyafətin girişi, sonra çay |
| F2 | U1 imtahan | D7 cütü `u1x_c10→c11` | `u1x_c11` → `u1x_c12`-dən sonra | C bayrağı `IKI_CETIN_YANASI` gedir | imtahan: sıra sərbəstdir |
| F3 | U2 D3b | dinləmə 3 `u2d3b_c05→c07→c17` | `u2d3b_c17` → `c11`-dən sonra | 0 | müstəqil situasiyalar |
| F4 | U2 D4 (2) | uzun oxu `u2d4_c16→c13` (AC yaradıb) | `u2d4_c13` → `c12`-dən sonra | 0 | müstəqil (otel) |
| F5 | U3 D4 (2) | çətin `u3d4_c07→c09` | `u3d4_c09` → `c10`-dan sonra | 0 | **yoxlanmalı:** `c10`-da "yeni tanış" var |
| F6 | U3 D6 | çətin `u3d6_c05→c15` | `u3d6_c15` → `c14`-dən sonra | 0 | müstəqil |
| F7 | U4 imtahan | uzun oxu `u4x_c15→c08` (AC yaradıb) | `u4x_c08` → `c09`-dan sonra | 0 | imtahan |
| F8 | U5 D4 | çətin `u5d4_c04→c05` | `u5d4_c04` → `c06`-dan sonra | 0 | daha təbii: "hamı axtarır" → Lamir → "sən də çıxırsan" |
| F9 | U5 imtahan | 5 səhnə `u5x_c04…c08` (R15) | `u5x_c08` → `c14`-dən sonra | 5 → 4 (R15 düzəlir, R16 qalır) | imtahan; A-nın R15 planı ilə müqayisə edilsin |

Rədd edilənlər: `u5d2_c04` (`c04`/`c05` "uzaq masa / bu baş" cütüdür, ayrılmamalıdır); `u6d5_c09` (iki yeri düzəldir, amma `u6d5_c12` "Bir az sonra işçi yenə gəlir" əvvəlki səhnəyə bağlıdır).

**Məzmun işi** (köçürmə yeri yoxdur, 27 yer; tam siyahı `C2_metrics.json → load.fixes`):

| Yük | Yerlər | Nə etmək olar |
|---|---|---|
| çətin yan-yana (8) | U1X `c10–c12`, U3D2b `c17/c13`, U3D6(2) `c07/c09`, U4D3(2) `c15/c16`, U4D5(2) `c11/c13`, U5D2 `c05/c08/c09`, U5D4(2) `c22/c23`, U5D5 `c08/c09` | birinin D-sini endir: daha qısa cavab, daha az seçim və ya yeni sözü əvvəlki tapşırığa keçir |
| böyük səhnə (7) | U1D5, U5D3(2), U5D6, U6D2 (R15 — A), U5D2, U6D5 | bir R1/L1 səhnəsini yungul et (məs. çatdan oxunan tapşırıq) |
| uzun oxu (4) | U5X `c14/c15`, U6D3 `c09/c10`, U6D6 `c06/c10`, U6D7 `c09/c10` | iki R1-dən birinin mesajlarını qısalt (≤14 söz) və ya rejimi L1/S-ə dəyiş |
| eyni düşünmə (5) | xatırlama: U1D1 (T9, bağlı), U2D1b, U5D1; cümlə: U4D2a, U6D4 | birini anlama tapşırığına çevir |
| dinləmə (1) | U4D2a(2) `u4d2b_c03→c05→c07` | `u4d2b_c07` səsli mesaj əvəzinə adi mesaj olsun |
| D≥7 cüt (2) | U4D5(2), U5D5 | yuxarıdakı "çətin" ilə eyni |

### 1.6 `rules.json` üçün təklif (yalnız TÖVSİYƏ)

Yeni sahələr `C2_hereket.csv`-dən gəlir (640 sətir: `action`, `think`, `listen`, `longread`). Mətndən çıxarıldığı üçün sahə **saxlanmalıdır** (hər dəfə təxmin edilməməlidir); məzmun dəyişəndə müəllif yeniləyir.

```json
"taskFields": { "...": "...",
  "action":   "speak | type | drag | tap (C2_hereket.csv)",
  "think":    "tanıma | anlama | xatırlama | cümlə (C2_hereket.csv)",
  "listen":   "1 = işin özü eşitdiyini anlamaqdır (L1, W1.sesli)",
  "longread": "1 = cavabdan əvvəl ≥15 ingiliscə söz oxunur" },
"rules": [
  { "id": "R40", "area": "yuk", "level": "warn", "kind": "maxRun", "field": "action", "values": ["type"], "max": 2, "scopes": ["part", "exam", "day"], "note": "R7-nin görmədiyi L1.qeyd yazısı da sayılır" },
  { "id": "R41", "area": "yuk", "level": "warn", "kind": "maxRun", "field": "action", "values": ["drag"], "max": 2, "scopes": ["part", "exam", "day"] },
  { "id": "R42", "area": "yuk", "level": "warn", "kind": "maxRun", "field": "action", "values": ["tap"], "max": 3, "scopes": ["part", "exam", "day"] },
  { "id": "R43", "area": "yuk", "level": "warn", "kind": "maxRun", "field": "listen", "values": ["1"], "max": 2, "scopes": ["part", "exam", "day"] },
  { "id": "R44", "area": "yuk", "level": "warn", "kind": "maxRun", "field": "longread", "values": ["1"], "max": 1, "scopes": ["part", "exam", "day"] },
  { "id": "R45", "area": "yuk", "level": "warn", "kind": "maxRun", "field": "difficulty", "minValue": 6, "max": 1, "scopes": ["part", "exam"], "note": "R30-un yumşaq variantı (D≥6)" },
  { "id": "R46", "area": "yuk", "level": "warn", "kind": "maxRun", "field": "think", "max": 3, "scopes": ["part", "exam"] }
]
```

- Hamısı `warn`-dır: CI-ı qırmızı etmir. AC+F-dən sonra gözlənilən xəbərdarlıq sayı (§1.3, `c2_load.py`): R40–R42 0, R43 1, R44 4 (gün), R45 8, R46 5 (hissə: xatırlama 3 + cümlə 2) (§1.3 cədvəli).
- `maxRun` artıq bu formatı dəstəkləyir (`scripts/check-lesson-rhythm.cjs:82, 248`); yalnız `taskFields`-ə sahə və CSV oxuyucusu əlavə olunmalıdır.

---

## 2. Şəkillərin pedaqoji funksiyası

### 2.1 Necə yoxlandı

1. Hər şəklə B-nin səbəbinə görə **əsas funksiya** verildi (`c2_visual.py`, `BASE`). Məs. "Əşyanı adama vermək" → real hərəkət; "Messencer görünüşü" → çat çərçivəsi; L1-də "Bir neçə adam" → hərəkət (adama toxunmaq işin özüdür).
2. 5 qayda **namizəd** tapdı: (a) dinləmə səhnəsində "thanks/bye" pozası eşidilən sətirlə üst-üstə düşür; (b) diktədə şəkil mənanı göstərir; (c) danışıqda reaksiya pozası öyrənən danışmamış görünür; (d) əşya şəkli işə lazım olmayan çat/oxu tapşırığı; (e) tək adamlı, yalnız situasiya göstərən səhnə.
3. **Hər namizəd əllə oxundu** (situasiya, iş, eşidilən sətirlər, vizual). Qəbul olunanlar skriptin siyahılarındadır.
4. B-nin əşya seçimi yoxlandı: 586 şəkildə əşyaların hamısı tapşırıq mətnində adı çəkilən şeylərdir (`c2_props.py` açar sözləri ilə). Yəni "yad əşya" ilə yayındırma yoxdur.

### 2.2 Saylar

| Funksiya | sahne | yungul | Cəmi |
|---|---|---|---|
| Real hərəkət üçün lazımdır (hədəf, xəritə, sini, albom, rol kartı) | 200 | 60 | **260** |
| Situasiyanı anlamağa kömək edir | 12 | 116 | **128** |
| Yalnız çat/avatar çərçivəsi (şəkil sayılmır, messencer özüdür) | 0 | 144 | **144** |
| Yadda saxlamağa kömək edir (mənanı göstərən kart, ailə şəkli) | 0 | 24 | **24** |
| **Cavabı əvvəlcədən verir** | 8 | 2 | **10** (5 tam, 5 qismən) |
| **Diqqəti yayındırır** | 4 | 1 | **5** |
| **Dekorasiya** | 0 | 15 | **15** |
| Cəmi | 224 | 362 | 586 (+54 şəkilsiz) |

- Əlavə: 31 tapşırıqda şəkildəki əşya tapşırığın **yeni sözüdür** (məs. sendviç, şarj cihazı) — yaddaş dəstəyi kimi ikinci funksiya.
- Cavabı verən 10 şəklin 6-sı U1-də, 2-si imtahanda (U1X), 2-si U4-dədir. Yayındıran 5-in hamısı U5–U6-dadır. Dekorasiya: U1 1, U2 2, U4 1, U5 4, U6 5, imtahan 2.

### 2.3 Cavabı əvvəlcədən verən şəkillər (hamısı)

| ID | Rejim | Tam / qismən | Niyə | Təklif |
|---|---|---|---|---|
| `d8_c03` | L1.tap | tam | "Thank you!" deyən Lamir thanks, "Bye!" deyən Tessa bye pozasındadır; tanış olan (hədəf) yeganə adi pozalı adamdır | pozaları neytral et (`lamir_talk`, `tessa_talk`); jest cavabdan sonra |
| `u1x_c11` | L1.kime (imtahan) | tam | "Thanks!" — İlora thanks, "Goodbye!" — Tessa bye pozasında; 3 balondan 2-si şəkildən tapılır | imtahanda pozalar neytral |
| `d2_c05` | L1.kime | tam | palto "Bye!" deyənə gedir, Tessa bye pozasındadır | `tessa_bye` → `tessa_talk` |
| `d6_c02` | L1.kime | tam | 📕 kitabı alan "Thank you!" deyir, İlora thanks pozasındadır | `ilora_thanks` → `ilora_talk` |
| `u4d2b_c05` | L1.qeyd | tam | diktə: yaşlı qadının şəkli "grandmother" sözünü dinləmədən verir | şəkil Yoxla-dan sonra açılsın və ya boş albom xanası |
| `u1x_c02` | L1.tap (imtahan) | qismən | Lamir thanks pozasında — 3-dən 1-i aradan çıxır | pozaları neytral et |
| `d5_c02` | L1.tap | qismən | "Bye!" deyən Lamir bye pozasında — 3-dən 1-i çıxır | `lamir_bye` → `lamir_talk` |
| `d3_c08` | L1.tap | qismən | gedən qonaq (Tessa) bye pozasında — 4 sətirdən 1-i çıxır | `tessa_bye` → `tessa_talk` |
| `d6_c05` | L1.tap | qismən | "Thank you!" deyən Lamir thanks pozasında — 3-dən 1-i çıxır | `lamir_thanks` → `lamir_talk` |
| `u4d2a_c15` | L1.qeyd | qismən | diktə: gənc qızın şəkli cavabı "sister/daughter"-ə endirir | şəkil Yoxla-dan sonra |

Qayda (təklif, B-nin teq qaydasına əlavə): **dinləmə tapşırığında adamın pozası eşidilən sözü göstərməməlidir.** Poza yalnız cavabdan sonra (nəticə anında) dəyişsin. Bu, teqi (sahne/yungul) dəyişmir, yalnız figur adını.

Rədd edilən namizədlər (11): məs. `d5_c07` (İloranın təşəkkürü köməkçini göstərmir), `u5d6_c08` (Lamirin pozası hansı əşyanı aldığını demir), `u4d6_c07`, `u4d8_c10`, `u4x_c05` (şəkildə rəqəm yoxdur, boş sahədir), profil kartları (ikonlar seçim variantlarıdır).

### 2.4 Diqqəti yayındıran şəkillər

| ID | Rejim | Niyə | Təklif |
|---|---|---|---|
| `u5d3_c24` | S1.basla | İlora "thanks" pozasındadır, öyrənən hələ açarı verməyib | `ilora_think`; "thanks" yalnız reaksiyada |
| `u5d3_c28` | S1.cavab | sual "Where's my bag?", şəkil isə artıq təşəkkür edir | eyni |
| `u5d4_c26` | S1.cavab | "Where are my glasses?" sualı, şəkildə artıq təşəkkür | eyni |
| `u6d6_c04` | S1.basla | öyrənən şorbanı hələ tərifləməyib, İlora artıq thanks pozasındadır | `ilora_smile` |
| `u6d2_c10` | W1.cavab | sual içki haqqındadır, şəkildə meyvə dəsti var | əşya: şirə/su və ya əşyasız |

Səbəb: reaksiya pozası öyrənəni "You're welcome" kimi səhv cavaba yönəldə bilər.

### 2.5 Dekorasiya (15 — hamısı yungul; əşya silinsin, avatar qalsın)

| ID | Niyə |
|---|---|
| `d5_c13`, `u4d4_c07`, `u5d7_c11`, `u6d1_c08`, `u6d3_c09`, `u4x_c08` (imtahan) | R1.cavabsiz: iş yalnız mesajların quruluşudur; telefon/ailə şəkli/çətir/fincan/çanta heç nəyə lazım deyil |
| `u2d1a_c11` | W1.sesli: çay fincanı; say səsdən gəlir |
| `u2d1b_c12`, `u5d3_c10`, `u5d4_c08`, `u5d6_c13`, `u6d6_c08` | W1: avtobus/çətir/qələm/şarj/tort — fakt mətndə artıq deyilir |
| `u6d7_c02`, `u6d7_c08`, `u6x_c03` (imtahan) | W1: çay fincanı; mövzu fikir/şokolad/imtina — fincan heç nə vermir |

Teq dəyişmir (yungul qalır), yalnız `props` boşalır. 42 namizədin 27-si rədd edildi: orada şəkil öyrənənin **göndərdiyi foto** və ya **rol kartıdır** (məs. `u3d5b_c12` pasportdakı bayraq ipucudur).

### 2.6 Səhnə → yungul (4)

| ID | Niyə |
|---|---|
| `u2d1a_c10` | lift: bir qadın; vəziyyət mətndə tamdır, lift paneli ikonu kifayətdir |
| `u4d1_c13` | qapıda Tessa: bir adam |
| `u6d1_c02` | qapıda Tessa + qələm: yungul + qələm ikonu |
| `d5_c11` | Lamir + kitab: bir adam |

Nəticə: **224 / 362 / 54 → 220 / 366 / 54** (`splitAfter`). Kurs payı R20 (30–40%) daxilində qalır. Rədd: `d1_c07a` (U1 D1, T9), `u5d3_c24/c28`, `u5d4_c26` (səhnədə əşyanı uzatmaq lazımdır; yalnız poza dəyişir).

---

## 3. Ağıllı uyğunlaşma: ssenarilər

### 3.1 D-nin 5 qaydası (tam, sadə dildə)

**Ümumi çərçivə (hər qaydaya aiddir).** Yalnız adi dərs hissəsində işləyir: gündəlik təkrar, imtahan, Bacarıq yoxlaması, "Bir az da məşq" və ekran yoxlaması xaricdir. Yalnız dərsin öz yaddaşı istifadə olunur, telefona heç nə yazılmır, yeni store yoxdur. Məcburi tapşırıqlar və sırası dəyişmir; əlavə tapşırıq yalnız əsas axından sonra, "Təkrar" raundunda gəlir və **məşqdir**: bal, halqa, səhv növü, qayda, cədvəl, plan yazmır. Bal, XP, bonus, halqa əmsalı, təkrar intervalı və irəliləmə dəyişmir. Yeni şəkil lazım deyil. Mətndə "AI", "alqoritm" yoxdur, ittiham yoxdur.

**Q1. Səhvdən sonra yerində məşq cəhdi, ikinci səhvdə nümunə**
- **Nə vaxt:** dərsdə ilk cəhd qiymətlənən səhvdir ("Bir daha baxaq"). Canlı söhbət xaricdir (onun öz "Yenidən seç"i var).
- **Nə olur:** 1) Panel istiqamət verir (qısa izah və ya səhv növünün adı), **düz cavabı hələ göstərmir**. Əsas düymə "Bir də cəhd et", ikinci düymə "Davam et". 2) Məşq cəhdi düzdürsə: "Düzdür. Bu, məşq idi: tapşırıq sonda bir də gələcək." 3) Məşq cəhdi də səhvdirsə: boz panel (qırmızı işarə və səhv səsi yox), Köməyin son pilləsi açıq, düz cavab görünür, "Bu, məşqdir. Nəticən dəyişmir."
- **Nə dəyişmir:** ilk verdikt artıq yazılıb; məşq cəhdi heç nə yazmır; tapşırıq yenə "Təkrar" raunduna düşür; enerji, növ, qayda, halqa, cədvəl əlavə yazılmır.
- **Risk:** dərs uzanır (səhv tapşırıq 3 dəfə görünür). Seçimdə ən azı 2 variant qalır.

**Q2. Eyni növdə 2 səhv → "Təkrar" raunduna başqa bir nümunə**
- **Nə vaxt:** bu hissədə eyni səhv növü ilə 2 müstəqil səhv (`apostrophe` xaric).
- **Nə olur:** "Təkrar" raundunun **əvvəlinə** həmin növdən 1 pool tapşırığı gəlir, sonra öyrənənin öz səhv tapşırıqları. Əvvəl anlama (dinlə/oxu), yoxdursa istehsal. Mənbə: bu hissənin və bölmənin əvvəlki hissələrinin pool-u (öyrədilməmiş söz olmasın). Hər növə 1, hissəyə ən çox 2. Çip: "Bir az məşq".
- **Nə dəyişmir:** məşqdir, heç nə yazmır; öyrənənin öz tapşırığının Təkrarı və daşınması eynidir. Sabahkı təkrar bu pool tapşırığının review versiyasını göstərir.
- **Risk:** pool tapşırığının əsas versiyası dərsdə görünmüş olur.

**Q4. Dərsdə Kömək asılılığı: ipucu özü görünsün**
- **Nə vaxt:** ardıcıl 3 istehsal tapşırığında Kömək pilləsi ≥2 açılıb.
- **Nə olur:** növbəti istehsal tapşırığında **İpucu** (pillə 1) Kömək açılmadan kartın altında görünür. Pillə 2–4 əvvəlki kimi düymə ilədir. Söndürmə: 2 ardıcıl müstəqil düz cavab.
- **Nə dəyişmir:** pillə 1 nəticəni "Köməklə" etmir (T10); 6 `hintAssists` tapşırığında işləmir; heç nə yazılmır.
- **Risk:** az; ipucu qısadır və cavabı vermir.

**Q5. Danışığı keçən öyrənənə yazılı yol öndə**
- **Nə vaxt:** bu hissədə 2 dəfə "İndi danışa bilmirəm".
- **Nə olur:** növbəti danışıq tapşırığında "Yazaraq cavab ver" mikrofonun yanında ilk baxışda görünür (yalnız yazılı yolu olan tapşırıqda). Xəbərdarlıq və "Səslə cəhd et" çağırışı yoxdur (T1).
- **Nə dəyişmir:** yazılı cavab mövcud qayda ilə **yazı** sayılır (DAN-10).
- **Risk:** yazı payı artır, danışıq azalır (amma öyrənən onsuz da keçirdi).

**Q6. "Təkrar" raundunda Kömək qaldığı yerdən**
- **Nə vaxt:** "Təkrar" raundunda tapşırıq; ilk cəhddə Kömək pilləsi ≥2 idi.
- **Nə olur:** Kömək vərəqi ilk cəhddə açılan pilləyə qədər açıq gəlir; pillələr review versiyası üçün hesablanır.
- **Nə dəyişmir:** təkrar cavabı onsuz da "Köməklə"dir, növ yazmır, halqa yalnız ilk cavabı sayır.
- **Risk:** az; öyrənən Köməyi bağlaya bilər.

### 3.2 Yeddi ssenari

`DL` = `src/components/design/DesignLesson.tsx`.

| Ssenari | Bu gün kod nə edir | Q-qaydalar nə edir | Boşluq | Təklif (heç nə yazmır) |
|---|---|---|---|---|
| **1. Ardıcıl səhv** | Hər səhv: düz cavab dərhal, enerji −1, növ yazılır, "Təkrar" raunduna düşür (`DL:751–753, 682`); seriya sıfırlanır (`DL:703`); eyni növdə 2+ səhv olsa dərs sonunda "Bir az da məşq" (`smartReview.ts:117`) | Q1 (hər səhvdə özü düzəltmək), Q2 (eyni növ), Q4 (Kömək asılılığı) | **Müxtəlif növlü** 3 ardıcıl səhvdə heç nə olmur (Q2 eyni növ istəyir, Q4 Kömək istifadəsi istəyir) | **Q8 (yeni):** 3 ardıcıl müstəqil səhv → növbəti tapşırıqda İpucu özü görünür (Q4 kimi), 2 düz cavabda sönür. Tapşırıq keçilmir, asanlaşdırılmır |
| **2. Köməksiz rahat cavab** | Seriya yalnız zolağın rəngini dəyişir (`DL:214, 703`) | Q7: bilərəkdən heç nə (dayaq tez gizlədilmir) | Darıxma riski; amma dayağı gizlətmək halqa/bonusa toxunur (SQ2) | Dərs sonunda **könüllü** "Bir az da çətin" kartı: növbəti bölmənin öyrədilmiş sözləri ilə 1 pool tapşırığı, məşq kimi (Q2 yolu ilə, heç nə yazmır) |
| **3. Danışıq yaxşı, dinləmə zəif** | Dinləmə səhvi `hearing` növü ilə yazılır (`errorKinds.ts:7–12`); növ zəifləyir (`errorKinds.ts:83–92`) → gündəlik təkrar həmin növün pool tapşırığını götürür (`smartReview.ts:86`); halqa yalnız vaxtla solur, faizlə yox (`skills.ts:61–80`) | Q2: 2 `hearing` səhvi → anlama pool tapşırığı (dinlə üstündür) | "Mətnlə davam et" açan öyrənənin dinləməsi **yoxlanmadı** sayılır (`DL:875–877`) — zəiflik heç görünmür | Hissədə 2 dəfə mətn açılırsa, növbəti dinləmədə "Yavaş" düyməsi öndə və ilk dinləmə avtomatik yavaş (heç nə yazmır). Ölçü: hissədə "mətnlə dinləmə" sayı (yalnız hesabat, §4.3) |
| **4. Yazı yaxşı, danışmaqdan çəkinir** | "İndi danışa bilmirəm": `recordTask(null)` + `skipped`, təkrar raunduna düşmür, halqaya düşmür (`DL:908–915, 1591`); danışıq gündəlik təkrara heç düşmür (`reviewSession.ts:28`) | Q5: yazılı yol öndə | Q5 danışığı **daha da** azalda bilər — "çətin bacarıq tam götürülməsin" şərti | Q5-ə qoruyucu: (a) mikrofon düyməsi əsas düymə qalır; (b) hər yeni hissədə sayğac sıfırlanır; (c) hissənin **son** danışıq tapşırığında yazılı yol önə çıxmır. Ölçü: həftədə "danışıqdan keçmə" sayı Planımda **məlumat** kimi |
| **5. Eyni sözü günlər sonra unudur** | Söz yaddaşı: `meaning`/`spelling` səhvi sözü −2 pillə endirir (`wordMemory.ts:52–69`), mənaya baxmaq −1 pillə və sabah (`wordMemory.ts:46–50`); vaxtı çatan söz gündəlik təkrarda tapşırığın içində gəlir (WORD_MAX 2, `smartReview.ts:93–102`) | Q-qaydalar sözə baxmır | Söz başqa tapşırıqda gələ bilir (yaxşı), amma tapşırıq təkrarı **həmişə eyni** review versiyasıdır (`reviewSession.ts:43`) | Söz üçün seçilən tapşırıq **son dəfə göstəriləndən fərqli** olsun (smartReview-də seçim qaydası; interval dəyişmir). Ölçü: sözün ikinci "lapse"-i neçə gün sonra (§4.3) |
| **6. Səs texniki səbəbdən tanınmır** | §3.3 | Q5 "danışa bilmirəm" sayır | texniki və könüllü keçmə eyni sayılır | §3.3 |
| **7. Uzun fasilədən qayıdır** | Vaxtı çatanlar yığılır; sessiya planın dəqiqəsi qədərdir, "tutma günü" yoxdur (`personalPlan.ts:86–108`); 2+ gün yeni hissə keçilməyibsə yeni hissə **məcburi** gəlir (`personalPlan.ts:41, 102–108`; `todayPlan.ts:81`); halqa 7 gündən sonra solur (`skills.ts:61–65`); səhv növünün "zəif" işarəsi 28 gündən sonra düşür (`errorKinds.ts:83, 88`) | Heç biri | 30 gün sonra da öyrənənə dərhal **yeni hissə** verilir; köhnə zəif növlər "unudulur" | Dərs açılanda son dərsdən ≥7 gün keçibsə: ilk 2 tapşırıqda İpucu özü görünür (Q4 yolu, heç nə yazmır). Planın dəyişməsi (əvvəl yalnız təkrar) → **SAHİBİN QƏRARI** (SQ-C2) |

### 3.3 Texniki səs problemi bilik zəifliyi sayılırmı? (kod)

| Hal | Kod | Bilik zəifliyi sayılır? |
|---|---|---|
| Danışıq tanınmadı (boş və ya qiymətləndirilə bilməyən mətn) | `DL:921–924` → "Yoxlanmadı"; davam → `settleUnverified` (`DL:756–761`) | **Yox.** Növ, qayda, enerji yazılmır; halqa onu atlayır (`DL:1591`); danışıq cədvələ düşmür (`DL:637`) |
| Tanıyıcı yoxdur (Expo Go), səs yazıldı | `DL:980–985` → "Yoxlanmadı" | **Yox** |
| Mikrofon icazəsi yoxdur | `HoldToTalk.tsx:114–115` yalnız mesaj; öyrənən "İndi danışa bilmirəm" basır → `DL:908–915` | **Yox** (keçilmiş sayılır). Amma Q5 bunu "danışmaqdan çəkinmə" kimi sayar |
| Tanıyıcı **səhv sözlər** çıxardı və onlar tipik səhvə və ya ziddiyyətə uyğundur | `designLesson.ts:258` (tipik səhv variantı danışıqda da "wrong"), `packetAnswer.ts:64, 97` | **Bəli** — dil səhvi kimi yazılır (növ, enerji, Təkrar). Səhv tanınmanı ayırmaq üçün kodda heç nə yoxdur |
| Dinləmədə "Səs açılmır" / "Mətnlə davam et" | `DL:1440, 1149` → `setTechnical`; `DL:875–877` → "Yoxlanmadı" | Növ və halqa üçün **yox** (`DL:1591`). Amma dərs bitəndə tapşırıq cədvələ **"çətin"** düşür: pillə 0, `lapses: 1` (`DL:639`; `spacedReview.ts:32–33`), sabah ən öndə gəlir (`spacedReview.ts:45–48`) |

Təkliflər:
- **Q5-in sayğacı iki yerə bölünsün:** `voiceSkips` (öyrənən özü keçdi) və `voiceTech` (icazə yoxdur, iki dəfə "Yoxlanmadı"). Hər ikisi yazılı yolu öndə göstərə bilər, amma Planımdakı məlumat sətri yalnız `voiceSkips`-i sayır. Heç nə yazılmır.
- Səhv tanınma riski üçün panelə **"Səsim düz tanınmadı"** düyməsi — bu verdikti dəyişir, ona görə **SAHİBİN QƏRARI** (SQ-C1).
- Texniki dinləmə `lapses: 0` ilə düşsün — D-nin SQ6-sı (SQ-C3).

### 3.4 "Çətin bacarıq tam götürülmür" qoruyucusu

Heç bir qayda məcburi tapşırığı silmir, keçmir və ya başqa bacarığa çevirmir. Yoxlama təklifi (D §7-dəki `check-lesson-adapt.cjs`-ə əlavə): eyni cavab ardıcıllığı ilə (o cümlədən "hər danışığı keç") hissədəki **danışıq, yazı, dinləmə, oxu tapşırıqlarının sayı** qaydalar açıq və bağlı olanda eyni olmalıdır; Q5 yalnız düymənin yerini dəyişir.

### 3.5 Qaydaların ssenari örtüyü

| Ssenari | Q1 | Q2 | Q4 | Q5 | Q6 | Yeni (bu sənəd) |
|---|---|---|---|---|---|---|
| ardıcıl səhv | ✓ | ✓ (eyni növ) | ✓ (Kömək) | | ✓ | Q8 |
| köməksiz rahat | | | söndürür | | | "Bir az da çətin" (könüllü) |
| dinləmə zəif | ✓ | ✓ | | | | "Yavaş" öndə |
| danışıqdan çəkinir | | | | ✓ | | Q5 qoruyucusu |
| söz unudulur | | | | | | fərqli tapşırıq seçimi |
| texniki səs | | | | (səhv sayır) | | sayğacı böl |
| uzun fasilə | | | | | | İpucu ilk 2 tapşırıqda |

### 3.6 SAHİBİN QƏRARI (bal, XP, halqa, interval və ya irəliləməyə toxunur)

| # | Fikir | Nəyə toxunur | Kod |
|---|---|---|---|
| SQ-C1 | "Səsim düz tanınmadı" → danışıq verdikti "Yoxlanmadı"ya çevrilsin | ilk verdikt, səhv növü, enerji, Təkrar, halqa | `DL:930`; `userStore.ts:145, 160` |
| SQ-C2 | Uzun fasilədən (≥7 gün) sonra ilk gün yeni hissə məcburi olmasın, əvvəl təkrar | irəliləmə tempi | `personalPlan.ts:41, 102–108` |
| SQ-C3 | Texniki dinləmə cədvələ `lapses: 0` ilə düşsün (D-nin SQ6) | təkrar sırası | `DL:639`; `spacedReview.ts:32–33` |
| SQ-C4 | Gündəlik təkrarda "Köməklə düz" pilləni qaldırmasın | intervallar | `DL:702, 739`; `smartReview.ts:109–112` |
| SQ-C5 | Gecikmiş (vaxtından ≥2 dəfə gec) düz cavab +2 pillə versin | intervallar | `spacedReview.ts:37–40` |
| SQ-C6 | Yaddaş faizi irəliləmə/halqaya təsir etsin | irəliləmə, halqa | — (tövsiyə: **etməsin**) |

Bunlara D-nin SQ1–SQ7-si də aiddir (`D_adaptivlik.md` §6).

---

## 4. Uzunmüddətli yaddaş

### 4.1 Bu gün necə işləyir (kod)

| Nə | Necə | Kod |
|---|---|---|
| Maddə | bir tapşırıq = `lessonId:taskId`; sahələr: `stage`, `dueDay`, `lapses`, `lastDay`. **Öyrənilmə günü və cavab tarixçəsi saxlanmır** | `spacedReview.ts:15–19`; `reviewStore.ts:8` (`@birtalk_review_schedule`) |
| Pillələr | 0 → 1 gün, 1 → 3, 2 → 7, 3 → 14, 4 → hər 30 gün | `spacedReview.ts:9–10, 25` |
| Girmə | dərs bitəndə: səhv / köməklə / yoxlanmadı / kiçik düzəliş → pillə 0 (sabah, `lapses: 1`); müstəqil düz → pillə 1 (3 gün); pool → pillə 0, səhvsiz | `DL:634–643`; `spacedReview.ts:29–34` |
| Girməyənlər | danışıq (`voice`) və imtahan tapşırıqları | `DL:637`; `reviewSession.ts:28, 41` |
| Cavab | düz → +1 pillə; səhv → −2 pillə, `lapses+1`; vaxtı çatmamış əlavə düz cavabla uzaqlaşmır | `spacedReview.ts:37–40`; `smartReview.ts:109–112` |
| "Düz" nədir | `learnOk = correct && !partial`. **Köməklə düz da düzdür**, kiçik düzəliş səhvdir | `DL:702, 737–739` |
| Yazılma anı | kart bitəndə, `next()`-də | `DL:661`; `reviewStore.ts:45–49` |
| Göstərilən versiya | **həmişə eyni** review versiyası | `designLesson.ts:99–103`; `reviewSession.ts:43` |
| Sessiya | ən çox 10 (və ya planın sayı): vaxtı çatanlar (≤6), zəif növ/qayda (≤2), solmuş bacarıq (≤2), vaxtı çatan söz (≤2) | `smartReview.ts:4–12, 19–22, 62–105` |
| Söz yaddaşı | hər Lüğətim sözü ayrıca maddə, eyni pilləkən; girəndə pillə 1 | `wordMemory.ts:1–20, 34`; `wordMemoryStore.ts:9` |
| Yoxlanmadı / keçildi | cədvələ verdikt yazmır (maddə vaxtı çatmış qalır) | `spacedReview.ts:6`; `DL:756–761` |

`UZUNMUDDETLI_YADDAS.md`-də sətir nömrələri köhnəlib (məna eynidir): qeydiyyat `:629–638` → indi `:634–643`; `settleUnverified` `:748–753` → `:756–761`; `learnOk` `:694, :729–731` → `:702, :737–739`; `next()` `:656` → `:661`.

### 4.2 Simulyasiya: tapşırıq neçənci gün yoxlanır

`c2_memory.py` `spacedReview.ts`-in qaydasını təkrarlayır (heç nə dəyişmir). Hər təkrar vaxtında edilir.

| Yol | Yoxlama günü (öyrənildikdən sonra) | Son yoxlamadan bəri ara |
|---|---|---|
| Müstəqil düz öyrənib, sonra hamısı düz | 3, 10, 24, 54, 84, 114 | 3, 7, 14, 30, 30, 30 |
| Çətin öyrənib, sonra hamısı düz | 1, 4, 11, 25, 55, 85 | 1, 3, 7, 14, 30, 30 |
| Müstəqil düz, 3-cü yoxlamada səhv | 3, 10, 24, **27**, 34, 48 | 3, 7, 14, 3, 7, 14 |

Nəticə:
- **"Öyrənildikdən 7, 14, 30 gün sonra"** heç bir yolda dəqiq yoxlanmır (10/11, 24/25, 54/55-ci gün). Bunu ölçmək üçün əlavə yoxlama lazımdır — bu, intervalları dəyişmək olar. **Etmirik.**
- **"Son yoxlamadan 1, 3, 7, 14, 30 gün sonra"** isə pilləkənin özüdür: hər vaxtında təkrar tam bu aralardan birindədir. Ölçü bu ara ilə qurulmalıdır.
- "Öyrənilmədən bəri yaş" ikinci göstərici ola bilər (qruplar: 1–2, 3–5, 9–13, 22–28, 50–60 gün) — dərsin `completedAt`-indən hesablanır (`todayPlan.ts:59`), cədvələ yeni sahə lazım deyil.

### 4.3 1/3/7/14/30 günlük müstəqil xatırlamanı necə ölçmək (intervala toxunmadan)

`UZUNMUDDETLI_YADDAS.md` §8-in `@birtalk_retention_v1` jurnalı ilə razıyam. Dəqiqləşdirmələr:

| Mövzu | Təklif |
|---|---|
| Hadisə | gündəlik təkrarda **qiymətləndirilmiş** hər kart (`DL:661`-də, `recordResult`-dan **əvvəl**: köhnə `stage`, `lastDay` o an oxunur) |
| Ara | `bugün − lastDay`; qruplar: 1, 3, 7, 14, 30 (vaxtında); gecikmə ayrıca sahə: `bugün − dueDay` |
| Yaş | `bugün − dərsin completedAt günü` (ikinci göstərici) |
| Müstəqil | `correct && !assisted && !partial && help === 0` — kodda bu dörd məlumat artıq var (`DL:739–740`: `assisted`, `help`, `partial`) |
| Hesabdan çıxır | Yoxlanmadı, texniki, keçildi; "Bir az da məşq" (ara 0); vaxtı çatmamış əlavələr (ayrıca qeyd olunur, faizə girmir) |
| Versiya | `firstSeen` (bu review versiyası ilk dəfədir) / `repeat` — §4.4 üçün |
| Faiz | hər ara qrupu üçün: müstəqil düz ÷ qiymətləndirilmiş; ≥10 cavab olmayanda "hələ az məlumat (N)" |
| Yazma | yalnız ayrıca açar; heç bir mövcud store-a, XP-yə, bala, halqaya, irəliləməyə yazmır; yoxlama `check-retention.cjs`: jurnal açıq/bağlı → bütün digər store-lar eyni |

**Dürüst məhdudiyyətlər:** (1) qruplar fərqli tapşırıqlardır: 1 günlük qrupa yalnız çətin olanlar düşür (§4.2 cədvəli); qruplar arası müqayisə "yaddaş yaxşılaşdı" demək deyil. (2) Danışıq ölçülmür (cədvələ düşmür). (3) Köməklə düz bu gün pilləni qaldırır — jurnal bunu ayrıca göstərir, amma qaydanı dəyişmək SQ-C4-dür.

### 4.4 Eyni biliyi fərqli situasiyada tətbiq etmək

`c2_memory.py` (`review_variant.change` sahəsi):

| | Yer / kanal / məqsəd dəyişir | Yalnız adam dəyişir | Yalnız fakt dəyişir | Aydın deyil | Cəmi |
|---|---|---|---|---|---|
| Dərs tapşırıqları (hamısı) | 415 | 122 | 16 | 2 | 555 |
| — bu gün təkrara düşə bilənlər (danışıq yox) | 265 | 101 | 11 | 2 | 379 |
| — danışıq (təkrara düşmür) | 150 | 21 | 5 | 0 | 176 |
| Pool | 59 | 69 | 31 | 0 | 159 |

- Dərs tapşırıqlarının 537/555-i (97%) review-da başqa adam və ya başqa yer verir; 405-ində yer dəyişir, 46-sında cavabın polyarlığı (hə ↔ yox). İmtahanın 85 tapşırığının review variantı yoxdur.
- 176 danışıq tapşırığının hamısının yazılı əkizi var (V2 xəritəsi), amma bu gün danışıq təkrara düşmür.
- **Əsas problem:** təkrar hər dəfə **eyni** review versiyasını göstərir (`reviewSession.ts:43`). §4.2-yə görə tapşırıq 54 gündə 4 dəfə yoxlanır; review situasiyası yalnız **birinci** dəfə yenidir, sonra əzbər ola bilər.

Təkliflər (interval dəyişmir):
1. **Ölçü (indi mümkün):** jurnalda `firstSeen`/`repeat` sahəsi. "Yeni situasiyaya köçürmə" = `firstSeen` cavablarının müstəqil faizi; `repeat` ilə müqayisə. Bu, əzbərin nə qədər kömək etdiyini göstərir.
2. **Məzmun (kod, sonra):** `UZUNMUDDETLI_YADDAS.md` §3-ün "versiya pilləkəni" — pillə yalnız **hansı versiyanın** göstəriləcəyini seçir: pillə 1 → review, pillə 2 → əsas versiya başqa adamla, pillə 3+ → pool-un eyni növlü tapşırığı. Bu, intervala toxunmur, amma əvvəlcə ölçü (1) yığılsın ki, fərq görünsün.
3. **Söz səviyyəsində:** vaxtı çatan söz üçün smartReview artıq **başqa tapşırıq** seçə bilir (`smartReview.ts:93–102`); qayda: "son dəfə göstərilən tapşırıq seçilməsin". Bu, sözün fərqli situasiyada işlənməsini artırır.
4. Bacarıq yoxlaması artıq əsas/review versiyalarını növbə ilə göstərir (`skills.ts:131`) — onun cavabları da jurnala "transfer" kimi yazıla bilər (yalnız ölçü).

### 4.5 Nəyi dəyişmirik

İntervallar (1/3/7/14/30), +1/−2 qaydası, maddənin forması (yeni sahə yox), XP, bal, bonus, halqa, irəliləmə, "Köməklə düz pilləni qaldırır" (SQ-C4 sahibindir). Jurnal yalnız oxuyur və ayrıca açarda yazır.

---

## 5. Açıq suallar

1. **Yük həddləri** (uzun oxu ≥15 söz, D≥6 "çətin") təxmindir. Pilotda real vaxt və səhvlə yoxlanmalıdır.
2. **F5** (`u3d4_c09`): `c10`-dakı "yeni tanış" `c09`-dakı qonaqdırmı? Məzmun sahibi baxsın.
3. **F9** və A-nın R15 planı eyni yerə (U5X) toxunur — birləşdirmədə biri seçilsin.
4. Cavabı verən pozalar: bütün L1 səhnələri üçün ümumi qayda ("poza yalnız nəticədə") B-nin teq qaydasına yazılsınmı?
5. Q8 (müxtəlif növlü 3 səhv) D-nin qaydalarına əlavə olunsunmu?
6. Yaddaş jurnalı: ekranda göstərilsin (Planım, "Yaddaş" kartı), yoxsa əvvəl yalnız pilot hesabatında?

## 6. Fayllar

- `docs/ekran-v2/is/agilli/tapsiriq2/C_yuk_ve_yaddas.md` — bu sənəd
- `docs/ekran-v2/is/agilli/tapsiriq2/C2_metrics.json` — `load`, `visual`, `memory` blokları
- `docs/ekran-v2/is/agilli/tapsiriq2/C2_hereket.csv` — 640 tapşırığın hərəkəti, düşünmə forması, yükü
- `docs/ekran-v2/is/agilli/tapsiriq2/tools/c2_common.py`, `c2_labels.py`, `c2_sample_check.py`, `c2_load.py`, `c2_visual.py`, `c2_props.py`, `c2_memory.py`, `c2_tables.py`
