# A. Ekran ritmi və monotonluq (V2)

Bu sənəd hər dərsin ekran sırasını ölçür: hansı ekran, hansı rejim, öyrənən nə edir (danışır, yazır, toxunur, sürüşdürür), kimlə və harada.
Bütün rəqəmləri skript hesablayıb. Yenidən işlətmək üçün:

```
python3 -B docs/ekran-v2/is/agilli/tools/a_ritm.py    # ölçür, A_metrics.json yazır
python3 -B docs/ekran-v2/is/agilli/tools/a_moves.py   # təklif olunan sıra dəyişikliklərini sınayır, nəticəni A_metrics.json-a əlavə edir
```

Mənbə: `BUTUN_640_TAPSIRIQ_XERITESI.csv` (sıra) və `is/map/out/*.json` (adam, hərəkət, vizual). Heç bir fayl dəyişməyib.
Heç nə telefonda yoxlanmayıb. Bal, XP, bonus, bacarıq əmsalı, təkrar intervalları və irəliləmə dəyişmir. Təkliflər yalnız tapşırıqların sırasını dəyişir. T1–T11 qərarlarına toxunulmur.

---

## 0. Qısa nəticə

- **Hissə içində qaydalar təmizdir.** Yan-yana eyni rejim 0, ardıcıl 3 eyni ekran 0, 3 mikrofon 0, 3 klaviatura 0. Bu, MONOTONLUQ auditini təsdiqləyir.
- **Amma 5 yeni problem var.** Köhnə audit bunları ölçməyib:
  1. **Açılış hər gün eynidir.** 48 dərs gününün 26-sı `L1.tap` ilə başlayır. U3-də 8 günün 8-i, U5-də 6-sı. Ardıcıl iki gün eyni rejimlə açılan cüt: 17.
  2. **Eyni toxunuş və ya sürüşdürmə 3 dəfə ardıcıl.** Qaydalar yalnız mikrofon və klaviaturanı sayır. Hissə içində 2 yer, gün səviyyəsində 7 yer var.
  3. **Danışmadan və yazmadan 3+ tapşırıq.** 13 hissədə 3 anlama tapşırığı ardıcıl gəlir, 2-sində 4.
  4. **Hissə sərhədində qayda pozulur** (hissələr ardıcıl oynanarsa). 6 yer: 3 dəfə eyni ekran (3 yer), 3 mikrofon (2 yer), 3 klaviatura (1 yer).
  5. **Eyni ekran + eyni hərəkət yan-yana.** 42 cüt. Köhnə audit 23 deyirdi, çünki dinlə və oxu ekranlarındakı toxunuşu saymırdı.
- **17 sıra dəyişikliyi təklif olunur** (§5, §6). Hamısında tapşırıq sonraya gedir, məzmun dəyişmir. Skript yoxladı: 3+ eyni hərəkət 7 → 0, sərhəd pozuntusu 6 → 0, 4 anlama ardıcıl 2 → 0, eyni ekran + eyni hərəkət 42 → 29, U3-də `L1.tap` açılışı 8 → 5. Yeni qayda pozuntusu yaranmır.

---

## 1. Necə ölçüldü

- **Sıra.** "Hissə" + "Aktiv sıra". **Gün** = bir dərs gününün bütün hissələri ardıcıl (48 gün). **Hissə** = 85 (79 dərs hissəsi + 6 imtahan). Pool 6 dənədir.
- **Pool** üçün sıra mənalı deyil: pool tapşırığı sessiyada tək-tək seçilir (sessiyada ≤2). Ona görə pool yalnız `A_metrics.json`-da saylarla verilir, burada qiymət verilmir.
- **Hərəkət** (640 tapşırıq):
  - danış = S1, S2, S3 (202);
  - yaz = W1 və sistem klaviaturası ilə yazılan `L1.qeyd` (166);
  - sürüşdür = L1/R1, `learner_action`-da "sürüşdür, ver, qoy, yerləşdir, bərkit, payla" (113);
  - toxun = qalan L1/R1. Rəqəm və hərf lövhəsi də toxunuşdur (159).
- **Adam.** Situasiyada ilk adı çəkilən İlora, Lamir və ya Tessa. Ad yoxdursa, tərəf-müqabilin səsi: girl = İlora, boy = Lamir, friend = Tessa (U4-dən), strangerF = "adsız qadın", strangerM = "adsız kişi". 799 sətrin 175-də adam yoxdur.
- **Yer.** Situasiyada ilk açar söz: kafe, kurs, ziyafət, ev, hostel/otel, klub, telefon/çat və s. 799 sətrin 69-da yer tanınmadı (köhnə auditdə 259 idi).
- **Bilmədiklərimiz.** İzah və söz kartları datada yoxdur, sayılmır. Hissələr arasında nəticə ekranı var ("Növbəti hissə — …"). Ona görə sərhəd problemləri hissə içindəkindən yüngüldür.

---

## 2. Bölmələr üzrə cədvəl

"Gün" sütunları hissələri birləşdirir, "hissə" sütunları yalnız hissə içini sayır.

| Bölmə | Gün / tapşırıq / hissə | Gündə orta ekran / rejim | Gündə ən uzun: eyni ekran / rejim / hərəkət | 3+ eyni hərəkət: hissədə / gündə | Eyni ekran + eyni hərəkət yan-yana (hissədə) | 3+ anlama ardıcıl (hissədə) | `L1.tap` ilə açılan gün | Danış/yaz ilə bitən gün | Eyni adam + eyni yer yan-yana (gündə) |
|---|---|---|---|---|---|---|---|---|---|
| U1 | 8 / 75 / 8 | 4.8 / 8.8 | 2 / 1 / 3 | 1 / 1 | 11 | 2 | 3 | 8 | 4.5% |
| U2 | 8 / 112 / 17 | 4.6 / 10.2 | 3 / 1 / 4 | 0 / 1 | 7 | 3 | 3 | 5 | 6.7% |
| U3 | 8 / 114 / 18 | 5.2 / 10.6 | 3 / 2 / 4 | 0 / 3 | 8 | 3 | **8** | 3 | **12.3%** |
| U4 | 8 / 96 / 16 | 4.8 / 9.2 | 2 / 2 / 2 | 0 / 0 | 3 | 2 | 4 | 4 | 6.8% |
| U5 | 8 / 94 / 12 | 4.9 / 9.0 | 2 / 1 / 3 | 1 / 2 | 4 | 2 | **6** | 8 | 7.0% |
| U6 | 8 / 64 / 8 | 4.4 / **6.9** | 2 / 1 / 2 | 0 / 0 | 4 | 1 | 2 | 8 | 7.1% |

İmtahanlar (bir hissə):

| İmtahan | Tapşırıq | Ekran / rejim | Ən uzun: ekran / rejim / hərəkət | Açılış → bağlanış | Ən çox təkrarlanan rejim |
|---|---|---|---|---|---|
| U1X | 14 | 6 / 11 | 1 / 1 / 1 | L1.tap → S1.cavab | L1.kime 2, R1.kime 2 |
| U2X | 15 | 5 / 11 | 2 / 1 / 2 | L1.qeyd → R1.son | L1.qeyd 3 |
| U3X | 13 | 5 / 10 | 2 / 1 / 2 | S1.ozun → R1.hara | S1.ozun 2, L1.tap 2 |
| U4X | 14 | 5 / 11 | 2 / 1 / 2 | S1.basla → R1.kime | L1.qeyd 2, W1.cavab 2 |
| U5X | 14 | 5 / **7** | 2 / 1 / 2 | S1.cavab → R1.hara | **S1.cavab 4**, L1.tap 3 |
| U6X | 15 | 5 / **8** | 1 / 1 / 2 | S1.cavab → R1.cavabsiz | **S1.cavab 4, W1.cavab 4** |

Qısa:
- Ən monoton bölmə **U3**-dür: gündə rejim çox olsa da, hər gün eyni cür açılır, eyni adam + eyni yer yan-yana ən çoxdur (12.3%), gün səviyyəsində 3 uzun zolaq var.
- **U6** rejim baxımından ən kasıbdır (gündə 6.9). U5 və U6 imtahanlarında rejim 7–8-dir, başqalarında 10–11. U6X-də 15 tapşırığın 8-i iki rejimdir (S1.cavab, W1.cavab).
- 6 imtahanın 5-i oxu ekranı (R1) ilə bitir.

---

## 3. MONOTONLUQ auditi ilə müqayisə

### 3.1 Təsdiq olunan rəqəmlər

| Göstərici | MONOTONLUQ | Bu skript |
|---|---|---|
| Hissədə yan-yana eyni ekran + rejim | 0 | 0 |
| Hissədə ardıcıl 3 eyni ekran / 3 mikrofon / 3 klaviatura | 0 / 0 / 0 | 0 / 0 / 0 |
| Hissədə orta rejim / ekran | 6.5 / 4.3 | 6.51 / 4.34 |
| Gündə orta rejim | 9.1 | 9.12 |
| 5 rejimli gün | U6D1, U6D2 | U6D1, U6D2 |
| Bir rejimi 2+ dəfə olan hissə | 31 / 79 | 31 / 79 |
| Eyni günün hissə sərhədi: cəmi / eyni ekran / eyni rejim | 31 / 8 / 2 | 31 / 8 / 2 |
| İmtahanda orta rejim | 9.7 | (11+11+10+11+7+8)/6 = 9.7 |

### 3.2 Düzəlməli rəqəmlər

- **Yan-yana eyni ekran 50 deyil, 51.** S1 10 deyil, 11. Yeni cüt: `u5d7_c07 → u5d7_c09` (S1.ozun → S1.cavab). Səbəb: EKR-4c (`u5d7_c07` W1.sesli → S1.ozun) auditdən sonra tətbiq olunub və bu cütü yaradıb.
- **"Eyni ekran + eyni idarəetmə" 23 deyil.** Mexanika sənədinin "Giriş" sütununa görə W1.forma da klaviaturadır. Onda W1 13 deyil, 15 olur (`u2d8_c10→c11`, `u4d6_c12→c13` əlavə olunur). S1 11-dir. Cəmi 26.
- **"Ardıcıl 3 eyni ekran 0" yalnız hissə içində doğrudur.** Gün səviyyəsində 3 gündə 3 eyni ekran var (U2D7 L1, U3D2 L1, U3D7 S1). 3 mikrofon 2 gündə (U3D7, U5D4), 3 klaviatura 1 gündə (U3D2).
- **"Eyni səs ardıcıl ≥4" hissə-hissə sayılıb.** Gün səviyyəsində U2D3-də adsız qadın 8 tapşırıq ardıcıldır (`u2d3a_c06` … `u2d3b_c17`), çünki iki zolaq hissə sərhədində birləşir.

### 3.3 Auditin görmədikləri

1. **Toxun və sürüşdür təkrarı.** Qaydalar (A3, A4) yalnız mikrofon və klaviaturanı sayır. Amma öyrənən üçün "3 dəfə sürüşdür" də təkrardır.
   - Hissə içində: `d5_c06→c07→c08` (3 sürüşdür), `u5d3_c04→c06→c08` (3 toxun).
   - Dinlə və Oxu ekranlarında eyni hərəkətli yan-yana cüt 16-dır (L1 11, R1 5). Məs. `u2d3a_c06→c08`, `u2d3b_c05→c07`, `u2d8_c03→c04`, `u6d5_c09→c10`, `u6d8_c09→c10`.
2. **Anlama zolağı.** A6 qaydası yalnız eyni bacarığı sayır. Dinlə və Oxu növbələşəndə (L1, R1, L1) qayda susur, amma öyrənən 3–4 tapşırıq heç nə demir və yazmır. 13 hissədə var: `d5_c06–c08`, `d6_c02–c06`, `u2d1a_c05–c09` (4), `u2d6_c07–c13`, `u2d7a_c11–c12`, `u3d2a_c17–c11`, `u3d2b_c14–c17`, `u3d5a_c03–c07`, `u4d1_c03–c16`, `u4d2a_c13–u4d2b_c05`, `u5d3_c02–c08` (4), `u5d6_c06–c09`, `u6d5_c08–c10`.
3. **Açılış və bağlanış** heç ölçülməyib (§4).
4. **Hissə sərhədindən keçən zolaqlar** (6 yer, yuxarıda).
5. **Eyni adam ardıcıl.** U2D3 adsız qadın 8, U4D8 Tessa 7 (`u4d8_c08–c14`), U1D7 Lamir 6 (`d7_c11–c13`), U6D1 İlora 5 (`u6d1_c02–c09`). U1D7 və U4D8 süjetdir ("Başa düşmürəm", video zəng), saxlamaq olar. U2D3 səs problemidir (MONOTONLUQ §4).

### 3.4 Hələ də qalan köhnə problemlər

- U6D1 və U6D2-də 5 rejim (dəyişməyib).
- Hissə sərhədində eyni rejim: `u3d5a_c12 → u3d5b_c03` (L1.kime), `u4d4_c15 → u4d4_c09` (S1.cavab). Köhnə audit rejim dəyişikliyi təklif etmişdi. Sıra dəyişikliyi də kifayətdir (§6, sonuncu 2 sətir).
- U5D3-də otaq səhnəsi (`DrawnScene room`) hissə içində 4 dəfə ardıcıldır (`u5d3_c04, c06, c08, c09`). U5 imtahanında da 4 (`u5x_c04–c07`).
- Yer zolaqları (U3D1 klub 11, U2D2 kurs 10, U1D8 ziyafət 9) süjetdir. Köhnə audit kimi, pozuntu saymıram.

---

## 4. Açılış və bağlanış

| | Dinlə (L1) | Oxu (R1) | Danış (S1/S2/S3) | Yaz (W1) |
|---|---|---|---|---|
| Gün açılır (48) | **29** (26-sı `L1.tap`) | 8 | 7 | 4 |
| Gün bitir (48) | 2 | 10 | 18 | 18 |
| Dərs hissəsi açılır (79) | 39 | 13 | 20 | 7 |
| Dərs hissəsi bitir (79) | 10 | 14 | 30 | 25 |

- **Yaxşı tərəf.** 79 hissənin 52-si anlama ilə açılır, 55-i danış/yaz ilə bitir. "Əvvəl anla, sonra de" qaydası işləyir. Bunu saxlamaq lazımdır.
- **Problem: eyni rejim.** `L1.tap` 48 günün 26-sını açır. U3-də 8/8, U5-də 6/8, U4-də 4/8. Ardıcıl iki gün eyni rejimlə açılan cüt 17-dir (U3D1→D8 yeddi cüt ardıcıl).
- U3 açılışlarının 6-sında həm də eyni adsız qadın səsi var. Öyrənən hər səhər eyni səhnəni görür: "qadın danışır, karta toxun".
- **Açılış = bağlanış** eyni rejim: U4D3 (L1.kime), U6D1 (S1.cavab), U6D6 (S1.cavab), U6D7 (W1.cavab).
- Ardıcıl günlərdə eyni bağlanış: 7 cüt. U5D3, D4, D5 üçü də S1.cavab ilə bitir.
- **Təklif (yoxlayıcıya xəbərdarlıq, qayda deyil):** "ardıcıl 2 gün eyni rejimlə açılmasın" və "bölmədə bir rejim ≤4 günü açsın". Bal, XP, interval dəyişmir.

---

## 5. Ən pis 15 yer

Sıralama skriptdədir (`a_ritm.py`, xal: hissə içi > sərhəd, uzun zolaq > cüt). Təkliflər `a_moves.py`-dadır, nəticə də oradan.
Hamısında tapşırıq **sonraya** köçür, heç biri söz öyrədən tapşırıq (teachCard) deyil. Hər köçürülən tapşırığın və qonşularının situasiyasını oxudum ki, hekayə sırası pozulmasın.

| # | Harada | Tapşırıqlar (indiki sıra) | Nə təkrarlanır | Təklif | Nəticə (skript) |
|---|---|---|---|---|---|
| 1 | U3, 8 gün | `u3d1_c03`, `u3d2a_c03`, `u3d3a_c03`, `u3d4_c03`, `u3d5a_c03`, `u3d6_c03`, `u3d7_c03`, `u3d8_c03` | Hər gün `L1.tap` ilə açılır, 6-sında adsız qadın | `u3d2a_c03` → `u3d2a_c05`-dən sonra (S2.qeyd açır, U2 hərf-hərf spiralı). `u3d5a_c03` → `u3d5a_c05`-dən sonra (R1.kime açır, yenə "əvvəl anla"). `u3d8_c03` → `u3d8_c04`-dən sonra (D8 təkrar günüdür: əvvəl tanış ol, sonra dinlə) | `L1.tap` açılışı 8 → 5 gün |
| 2 | U1D5 | `d5_c06 → d5_c07 → d5_c08` | 3 dəfə sürüşdür, 3-ü də kafedə, danışıq yoxdur | `d5_c11` (S1.cavab) → `d5_c07`-dən sonra | sürüşdür 3 → 2, anlama 3 → 2 |
| 3 | U2D1a | `u2d1a_c05 → c07 → c08 → c09` | 4 anlama ardıcıl, ilk üçü oteldə | `u2d1a_c07` → `u2d1a_c10`-dan sonra | anlama 4 → 3 |
| 4 | U5D3 | `u5d3_c04 → c06 → c08` (öncə `c02`) | 3 toxun, 4 anlama, 4 otaq səhnəsi | `u5d3_c08` → `u5d3_c10`-dan sonra. `c04` ("İloragilə çatdın") əvvəldə qalmalıdır | toxun 3 → 2, anlama 4 → 3, hissədə otaq səhnəsi 4 → 3 |
| 5 | U3D7, sərhəd | `u3d7_c14` ǀ `u3d7_c15 → c09` | 3 dəfə S1 (danış), eyni adsız qadın, eyni dil masası | `u3d7_c09` → `u3d7_c16`-dan sonra | S1 3 → 2, mikrofon 3 → 2 (sərhəddə 1 cüt qalır) |
| 6 | U5, 6 gün | `u5d1_c03`, `u5d2_c03`, `u5d4_c03`, `u5d5_c03`, `u5d7_c03`, `u5d8_c03` | Hər gün `L1.tap` ilə açılır | **Sıra ilə təhlükəsiz həll yoxdur.** İkinci tapşırıq hər gün yeni ifadəni ilk dəfə dedirdir (`u5d2_c04` What's that?, `u5d5_c05` What color is it?). `u5d8_c03→c04` bir hekayədir. Variant: 2 gündə L1 rejimini dəyiş (məs. `u5d7_c03` → L1.kime, `u5d4_c03` → L1.hazirla). Bu lövhəni dəyişir: pedaqoq və sahib qərar versin | dəyişmir (6/8) |
| 7 | U2D7, sərhəd | `u2d7b_c05 → c07` ǀ `u2d7b_c15 → c14` | 3 dəfə L1, 4 dəfə toxun | `u2d7b_c13` (W1.cavab) → `u2d7b_c07`-dən sonra (hissənin sonu) | L1 3 → 2, toxun 4 → 2 |
| 8 | U3D2, sərhəd 1 | `u3d2a_c16 → c09` ǀ `u3d2a_c17 → c14` | 3 dəfə L1, 4 toxun, eyni adsız qadın, hostel | `u3d2a_c15` → `u3d2a_c09`-dan sonra; `u3d2a_c14` → `u3d2b_c03`-dən sonra | L1 3 → 1, toxun 4 → 2 |
| 9 | U3D2, sərhəd 2 | `u3d2b_c03 → c05` ǀ `u3d2b_c07` | 3 klaviatura (W1.ilk, W1.qaralama, L1.qeyd yazı) | #8-dəki `u3d2a_c14` köçürməsi W1-lərin arasına düşür | klaviatura 3 → 2 |
| 10 | U5D4, sərhəd | `u5d4_c09 → c10` ǀ `u5d4_c22` | 3 mikrofon (S1.basla, S3.baslat, S1.novbe) | `u5d4_c08` (W1.cavab) → `u5d4_c09`-dan sonra | mikrofon 3 → 2 |
| 11 | U1D7 | `d7_c08 → d7_c10` | 2 dəfə W1, ikisi də Lamirə, çatda | `d7_c07` (S1.novbe) → `d7_c08`-dən sonra. S3.temir sonda qalır | cüt yoxdur |
| 12 | U2D1b | `u2d1b_c11 → c12` | 2 dəfə W1, ikisi də Tessaya, dayanacaqda | **Köçürmə yox.** `c12` `c11`-in davamıdır ("Tessaya nömrəni yazdın. O cavab yazır"). İkisini bir `group` kimi işarələ (`d1_c11a/b` kimi). Tessa U4-dən əvvəl (MONOTONLUQ §3.5) ayrıca həll olunur | — |
| 13 | U2D8 | `u2d8_c03 → c04` | 2 dəfə L1 toxun, ziyafətdə iki adsız qadın | `u2d8_c04` → `u2d8_c14`-dən sonra (ziyafət bloku sonda) | cüt yoxdur |
| 14 | U3D2b | `u3d2b_c14 → c11 → c17` | 2 dəfə L1 toxun + R1, hava limanında eyni adsız qadın | `u3d2b_c15` (S1.sekil) → `u3d2b_c14`-dən sonra | cüt yoxdur, anlama 3 → 2 |
| 15 | U5D1 | `u5d1_c07 → c08` | 2 dəfə W1, ikisi də Lamirə, çatda | `u5d1_c06` (S1.novbe) → `u5d1_c07`-dən sonra | cüt yoxdur |

Əlavə (15-dən kənar, köhnə auditin 2 sərhəd cütü):
- `u3d5a_c08` (S1.sekil) → `u3d5a_c12`-dən sonra. Sərhəd L1.kime ǀ L1.kime → S1.sekil ǀ L1.kime. Hissə də danışıqla bitir.
- `u4d4_c09` → `u4d4_c12`-dən sonra. Sərhəd S1.cavab ǀ S1.cavab → S1.cavab ǀ W1.cavab. Birinci hissə danışıqla bitməyə davam edir.

---

## 6. Bütün təkliflər birlikdə: əvvəl → sonra

17 köçürmə, 15 hissə dəyişir. Hamısı "sonraya", 0 teachCard tapşırığı (xəritədə 35 belə tapşırıq var, onlara toxunulmayıb).

| Göstərici | İndi | Təkliflərdən sonra |
|---|---|---|
| Hissə içində qayda pozuntusu (A1–A4) | 0 | 0 |
| 3+ eyni hərəkət: hissədə / gündə | 2 / 7 | **0 / 0** |
| 3+ anlama ardıcıl (hissədə) / 4+ | 13 / 2 | 12 / **0** |
| Eyni ekran + eyni hərəkət yan-yana (hissədə) | 42 | **29** |
| Eyni adam + eyni yer yan-yana (gündə) | 39 | 31 |
| Sərhəddən keçən A2/A3/A4 zolağı | 6 | **0** |
| Sərhəddə eyni rejim | 2 | **0** |
| `L1.tap` ilə açılan gün | 26 | 23 |
| Ardıcıl 2 gün eyni açılış | 17 | 12 |
| U3-də `L1.tap` açılışı | 8 | 5 |
| Anlama ilə açılan / danış-yaz ilə bitən dərs hissəsi (79) | 52 / 55 | 50 / 58 |

- Bacarıq sayları, ekran və rejim payları dəyişmir (yalnız sıra dəyişir). T5 və T8 rəqəmləri eyni qalır.
- U1D1-ə toxunulmayıb (T9).
- Mexanika §5.5 "sıranı dəyişmə" deyir, çünki öyrətmə sırası pozula bilər. Burada tapşırıq yalnız sonraya gedir və söz öyrətmir. Ona görə öyrədilən söz yenə tapşırıqdan əvvəl qalır. Yenə də tətbiqdən sonra `check-taught` və `node map/check.cjs all` işlədilməlidir.

---

## 7. Qalan kiçik yerlər

- 12 hissədə 3 anlama ardıcıl qalır (§3.3, siyahı). Hər birini köçürmə ilə düzəltmək olar, amma çoxu L1/R1 növbəsidir və hərəkət də dəyişir. Prioritet aşağıdır.
- 29 "eyni ekran + eyni hərəkət" cütü qalır. Çoxu S1→S1 (fərqli rejim) və W1→W1-dir. Siyahı `A_metrics.json` → `parts[].sameScreenSameActionPairs`.
- U5 açılışları (#6) və U3-də qalan 5 `L1.tap` açılışı: rejim dəyişikliyi pedaqoji qərardır.
- U5 imtahanında otaq səhnəsi 4 dəfə ardıcıldır (`u5x_c04–c07`). Həll vizualdadır: otaq variantları (MONOTONLUQ §3.4).
- U5X və U6X-də az rejim (7 və 8). Ən azı 2 tapşırıq qonşu rejimə keçə bilər (məs. U6X-də 4 S1.cavab-dan biri S1.ozun). Bu ekran payını dəyişmir, amma situasiyanı dəyişir: sahib qərar versin.

---

## 8. Sahibə suallar

1. Bir günün hissələri adətən bir oturuşda ardıcıl oynanırmı? Bəli olarsa, sərhəd problemləri (§5 #5, #7–#10) vacibdir. Xeyr olarsa, onları sonraya saxlamaq olar.
2. "Hər gün əvvəl dinlə" ritualı saxlanılsın, amma eyni rejim ardıcıl 2 gündən çox olmasın? Bu `check-variety`-də xəbərdarlıq olsun?
3. `u2d1b_c11–c12` kimi davam edən söhbət cütləri `group` kimi işarələnsin? Onda onlar "yan-yana eyni ekran" sayılmır.
4. U5 açılışlarında `L1.tap` başqa L1 rejiminə keçsin? Bu tapşırığın lövhəsini dəyişir.

---

## 9. Fayllar

- `docs/ekran-v2/is/agilli/A_metrics.json` — hər gün, imtahan, pool (`lessons`) və hər hissə (`parts`) üçün: `id, n, screens[], modes[], actions[], partners[], places[], maxRunScreen, maxRunMode, maxRunAction, distinctScreens, distinctModes`, açılış, bağlanış, zolaqlar. Həmçinin `summary`, `worst15` və `moves` (əvvəl/sonra).
- `docs/ekran-v2/is/agilli/tools/a_common.py` — oxuyucu və təsnifatçılar (hərəkət, adam, yer).
- `docs/ekran-v2/is/agilli/tools/a_ritm.py` — ölçmə və ən pis yerlərin sıralanması.
- `docs/ekran-v2/is/agilli/tools/a_moves.py` — təklif olunan 17 köçürmə və yoxlaması.
