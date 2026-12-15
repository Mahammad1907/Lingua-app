# C — Bacarıq balansı və çətinlik əyrisi (V2, 640 tapşırıq)

Agent C-nin işi. Mənbə: `BUTUN_640_TAPSIRIQ_XERITESI.csv` (sıra, "Yeni bacarıq") və `is/map/out/*.json` (tapşırıq sahələri). Bütün rəqəmləri skript sayıb (§11). Heç nə telefonda yoxlanmayıb. D çətinliyin təxminidir, öyrənənin nəticəsi deyil.

Bu sənəd bal, XP, bonus, bacarıq əmsalı, təkrar aralığı və irəliləmə məntiqinə toxunmur. T1–T11 qərarları bağlıdır, yenidən açılmır.

---

## 0. Qısa nəticə

1. **Bacarıq balansı rəqəmləri düzdür.** Dərs + imtahan: danışıq 202, yazı 154, dinləmə 153, oxu 131. Hər bölmənin sayı `BACARIQ_BALANSI_V2.md` §2 ilə eynidir. Yalnız §3-də U5 D7 sətri köhnədir (§3).
2. **Çətinlik bölmədən-bölməyə artmır.** Dərsin orta D-si: U1 4.09, U2 3.60, U3 4.39, U4 4.20, U5 4.20, U6 4.25. Dinləmədə eşidilən mətn də uzanmır (§4).
3. **Dinləmə kursun ən yüngül bacarığıdır.** Orta D 3.32. 133 dinləmə tapşırığının 52-si D ≤ 2-dir. Hissənin ən çətin üçdə birində dinləmə yalnız 26 dəfə var, danışıq 103 dəfə (§4).
4. **Hissə daxilində əyri tez-tez pozulur.** 79 dərs hissəsinin yalnız 23-ü "ideal"dır (yüngül başla, ortada zirvə, sonda düş). 39 hissədə 51 bayraq var, 39-u sabitdir (§5).
5. **A-nın 17 köçürməsi əyrini nə yaxşılaşdırır, nə pisləşdirir** (sabit bayraq 39 → 40). 4 bayrağı götürür, 5 yeni bayraq yaradır. Yenilərin 3-ü U3-də "çətin başlanğıc"dır (§7).
6. **C 25 sıra köçürməsi təklif edir** (22 dərs, 3 imtahan). Məzmun dəyişmir. A-nın üstünə qoyulanda: sabit bayraq 40 → 20, "ideal" hissə 23 → 39, imtahanlarda 4 → 0. Qayda pozuntusu 0 qalır, A-nın ritm göstəriciləri pisləşmir (§6).
7. **4 köçürmə A-nın məqsədi ilə toqquşur** (U3 açılışları, danışıqla bitən hissə). Onları ayrıca verirəm, sahib seçsin (§7). 16 yer sıra ilə düzəlmir, məzmun təklifi var (§8).
8. **Kömək pillələri sayca tamdır, amma işdə qısadır.** 714 tapşırığın 701-ində lazım olan pillələr yazılıb (13 U2 yazı tapşırığında Söz bankı yoxdur). Amma 407 istehsal tapşırığının 157-sində tətbiq "İlk söz"ü göstərməyəcək, pillə faktiki 2 olur. 9 İpucu cavabın başını verir (§9).

---

## 1. Necə ölçdüm

### 1.1 Çətinlik balı D
Hər tapşırıq üçün `D = P + U + A + G + T + S + Y + M`. Hissələr açıqdır və hər tapşırıqda `C_metrics.json` → `tasks[].parts`-da yazılıb.

| Hissə | Nə ölçür | Bal |
|---|---|---|
| P | iş növü | tanıma 0, eşitdiyini yazma (L1.qeyd) 1, özü demə/yazma 2 |
| U | cavab uzunluğu (qəbul siyahısında 1-ci cavab, söz) | 1–2 → 0, 3–4 → 1, 5–6 → 2, 7+ → 3 |
| A | əlavə addım (növbə, sahə, çoxlu uyğunlaşdırma) | 1 → 0, 2 → 1, 3+ → 2 |
| G | cavabdan əvvəl eşidilən və oxunan ingiliscə söz | 0–4 → 0, 5–12 → 1, 13–24 → 2, 25+ → 3 |
| T | cavabdan əvvəl tərəf-müqabil sətri | 0–1 → 0, 2–3 → 1, 4+ → 2 |
| S | seçim sayı (yalnız tanıma) | 1–2 → 0, 3 → 1, 4 → 2, 5+ → 3 |
| Y | kursda ilk dəfə görünən söz | 0 → 0, 1–2 → 1, 3+ → 2 |
| M | kursda ilk dəfə görünən rejim | 1 |

- Yeni söz sıraya görə sayılır. Ona görə sıra dəyişəndə D yenidən hesablanır.
- Adlar (Ali, Lamir, şəhər adları) yeni söz sayılmır. Ölkə və millət sözləri sayılır.
- Cavabdan sonra gələn reaksiya sətri ("Lamir 'Great!' deyir") girişə sayılmır.
- 640 tapşırıqda D: 1 → 20, 2 → 92, 3 → 130, 4 → 151, 5 → 128, 6 → 76, 7 → 31, 8 → 10, 9 → 2. Orta 4.08.
- Ekran üzrə orta D: Mini dialoq 6.35, Soruş və et 6.20, Danış 4.27, Oxu 4.15, Yaz 3.96, Dinlə 3.25. Kataloqun vaxt təxmini ilə uyğunluq zəifdir (Spearman 0.38, cəmi 6 ekran).

### 1.2 Əyri bayraqları (hər hissə ayrıca, çünki hissələr arasında nəticə ekranı var)
| Bayraq | Mənası |
|---|---|
| çətin başlanğıc | 1-ci tapşırıq hissənin ən çətin iki tapşırığındandır və mediandan ≥ 2 yuxarıdır |
| iki çətin yan-yana | ən çətin iki səviyyədən iki tapşırıq ardıcıldır, ikisi də mediandan ≥ 2 yuxarı |
| ən çətini sonda | son tapşırıq ən çətindir və mediandan ≥ 2 yuxarıdır |
| zirvə tez | ən çətin tapşırıq ilk üçdə birdədir (1-ci deyil) və mediandan ≥ 2 yuxarıdır |

"İdeal" hissə: 1-ci tapşırıq ≤ median, zirvə ilk üçdə birdən sonra, son tapşırıq zirvədən aşağı.

### 1.3 Sabit bayraq
Çəkilər mənim seçimimdir. Ona görə hər bayrağı 5 başqa çəki ilə də yoxladım: istehsal = 3 (prod3), giriş sayılmır (noInput), yeni söz sayılmır (noNew), klaviatura +1 (write1), ən qısa qəbul cavabı (minAnswer). Bayraq 5-dən ən azı 3-ündə də çıxırsa, **sabit** sayılır. Təkliflər yalnız sabit bayraqlara görədir.

Əsas çəki ilə tapılan 50 hissə-bayraqdan (düzəliş: düzgün say 51-dir, iki çətin yan-yana 5; bax AGILLI_DERS_SISTEMI.md §6.2) qalanı: prod3 36, noInput 19, noNew 35, write1 33, minAnswer 42. Yəni bayraqların çoxu "çox dinlə/oxu, sonra et" hissəsindən gəlir. Giriş sayılmasa, yarıdan çoxu itir.

### 1.4 Hədlər (dürüst)
- **Mətn oxuyucusu səhv edə bilər.** Seçim və hədəf sayı Azərbaycanca mətndən oxunur. Yoxlama: 30 təsadüfi tanıma tapşırığı (seed 2027, qaydalar düzəldiləndən sonra, bir dəfə oxundu). 26 düz, 4 səhv (seçim 2, hədəf 2). Səhv D-ni 1–2 bal dəyişə bilər. Əvvəlki nümunədə (seed 2026) 30-dan 11 səhv var idi. Qaydalar o nümunəyə görə düzəldildi, ona görə o nümunə ölçü deyil.
- Öyrətmə kartları (teachCard) datada yoxdur. Onların yükü D-yə daxil deyil.
- Reaksiya sətrinin ayrılması mətn qaydasıdır, hər yerdə dəqiq deyil.
- D öyrənən məlumatı deyil. Pilotdan sonra real səhv və vaxtla yoxlanmalıdır.

---

## 2. Bölmə cədvəli

Bacarıq payı: dərs + imtahan, danışıq / yazı / dinləmə / oxu (%). Sabit bayraq və ideal hissə yalnız dərs hissələri üçündür. "İşləyən pillə" = tətbiqin həqiqətən göstərəcəyi Kömək pilləsi (orta).

| Bölmə | Bacarıq payı % | Orta D: dərs / imtahan | Dinləmə orta D | Öz cavab (söz) | Sabit bayraq: indi → A → A+C | İdeal hissə: indi → A+C / hamısı | Kömək tam | İşləyən pillə |
|---|---|---|---|---|---|---|---|---|
| U1 | 36.0 / 27.0 / 19.1 / 18.0 | 4.09 / 4.57 | 4.07 | 3.23 | 6 → 7 → 2 | 0 → 3 / 8 | 99/99 | 2.97 |
| U2 | 27.6 / 22.8 / 29.9 / 19.7 | 3.60 / 3.87 | 2.64 | 3.72 | 5 → 4 → 1 | 4 → 8 / 17 | 131/144 | 2.91 |
| U3 | 29.9 / 23.6 / 24.4 / 22.0 | 4.39 / 3.77 | 3.54 | 3.56 | 12 → 13 → 7 | 5 → 9 / 18 | 139/139 | 2.79 |
| U4 | 30.9 / 24.5 / 23.6 / 20.9 | 4.20 / 3.57 | 2.65 | 4.30 | 11 → 11 → 7 | 5 → 9 / 16 | 121/121 | 2.82 |
| U5 | 32.4 / 23.1 / 23.1 / 21.3 | 4.20 / 3.86 | 4.09 | 3.56 | 3 → 3 → 2 | 4 → 5 / 12 | 121/121 | 2.81 |
| U6 | 35.4 / 24.1 / 20.3 / 20.3 | 4.25 / 3.53 | 3.62 | 3.87 | 2 → 2 → 1 | 5 → 5 / 8 | 90/90 | 2.53 |

Hər dərs günü və hər hissə üçün bacarıq payı, D sırası və bayraqlar `C_metrics.json` → `lessons[]` və `parts[]`-dadır.

---

## 3. Bacarıq balansı: nə düzdür, nə hələ səhvdir

**Düzdür.**
- 6 bölmənin hamısında say `BACARIQ_BALANSI_V2.md` §2 ilə tam eynidir. Cəmi 202 / 154 / 153 / 131.
- 79 dərs hissəsinin 69-unda 4 bacarığın hamısı var.

**Hələ səhvdir və ya köhnədir.**
1. `BACARIQ_BALANSI_V2.md` §3, U5 D7 sətri: sənəddə 1 / 3 / 2 / 2, datada 2 / 2 / 2 / 2. EKR-4c tətbiq olunub, sətir yenilənməyib.
2. `DERS_YUKU_AUDITI.md` §0 və §6 U5 D7-ni "müstəqil danışıq 1" kimi göstərir. İndi 2-dir. Yalnız U6 D7-də 1 qalır (EKR-4a: "saxla" tövsiyəsi).
3. Oxusuz dərs günləri: U1 D1 (T9), U2 D3 (hərf istisnası), U6 D2 (EKR-4b: "saxla" tövsiyəsi). Üçü də adlı istisnadır, yeni problem deyil.
4. Bir bacarığı olmayan hissələr: 10. Doqquzunda bir bacarıq yoxdur, `a1_en_b2_d3c`-də iki (yazı və oxu). Çoxu U2-nin hərf və rəqəm günləridir.
5. Bir bacarığın 50%-dən çox olduğu hissə: `a1_en_b6_d4` (U6 D4), 7-dən 4-ü danışıqdır (57%). T5-ə görə danışıq sayı qalır, ona görə dəyişiklik təklif etmirəm. Sadəcə bilinsin.

**Bacarıq və çətinlik birlikdə.** Dərs tapşırıqlarında orta D: danışıq 4.82, oxu 4.07, yazı 4.00, dinləmə 3.32. Hissənin ən çətin üçdə birinə düşən tapşırıq: danışıq 103/176, oxu 41/113, yazı 40/133, dinləmə 26/133. Yəni dinləmə demək olar həmişə "isinmə" rolundadır.

---

## 4. Çətinlik bölmədən-bölməyə böyümür

| Bölmə | Dərs orta D | Dərs D (yeni söz sayılmadan) | İmtahan D (yeni söz sayılmadan) | Öz cavab (söz) | Dinləmədə giriş (söz) | Oxuda giriş (söz) |
|---|---|---|---|---|---|---|
| U1 | 4.09 | 3.48 | 4.50 | 3.23 | 7.57 | 12.31 |
| U2 | 3.60 | 3.19 | 3.73 | 3.72 | 6.85 | 15.18 |
| U3 | 4.39 | 4.07 | 3.69 | 3.56 | 6.89 | 12.24 |
| U4 | 4.20 | 3.95 | 3.50 | 4.30 | 6.04 | 14.50 |
| U5 | 4.20 | 3.85 | 3.86 | 3.56 | 8.86 | 12.60 |
| U6 | 4.25 | 3.80 | 3.53 | 3.87 | 6.92 | 15.08 |

- U3-dən sonra dərs çətinliyi artmır, bir az düşür (yeni söz sayılmadan 4.07 → 3.80).
- Öz cavabın uzunluğu 3–4 söz arasında qalır. U4-də ən uzundur, sonra qısalır.
- Dinləmədə eşidilən mətn U5-dən başqa uzanmır (6–9 söz).
- U3, U4, U6 imtahanları dərsdən yüngüldür, yeni söz sayılmasa da (0.27–0.45 bal). U5-də eynidir. U1 və U2 imtahanları dərsdən çətindir.
- Dinləmənin orta D-si U2-də 2.64, U4-də 2.65-dir. 34 L1.qeyd (eşitdiyini yaz) tapşırığının orta D-si 2.0-dır.

Bu sıra ilə düzəlmir. Məzmun qərarıdır (§10, sual 3).

---

## 5. Hissə daxilində əyri: problemlər

**İndiki vəziyyət (79 dərs hissəsi).**
- Forma: ideal 23, pozulmuş 55, düz 1.
- 1-ci tapşırıq ≤ median: 58. Son tapşırıq zirvədən aşağı: 55. Son tapşırıqda yeni söz var: 9.
- Bayraq olan hissə 39, bayraq 51, sabit 39 (zirvə tez 17, ən çətini sonda 14, çətin başlanğıc 7, iki çətin yan-yana 1).
- Gün səviyyəsində (hissələr ardıcıl): zirvə tez 14, ən çətini sonda 5, iki çətin yan-yana 5, çətin başlanğıc 4, hissə sərhədində iki çətin 1.
- İmtahanlar (6): ideal 3. Sabit bayraq 4: U1, U4 (2), U6.

**Bütün sabit bayraqlar (indi, A-dan sonra, C-dən sonra).** Sütun "D" — tapşırığın indiki sıradakı balı.

| Yer | Bayraq | Tapşırıq | Rejim | D | Vəziyyət |
|---|---|---|---|---|---|
| U1 D2 | zirvə tez | `d2_c04` | R1.kime | 8 | qalır |
| U1 D3 | zirvə tez | `d3_c07` | S1.novbe | 7 | C düzəldir |
| U1 D4 | ən çətini sonda | `d4_c12` | S3.budaq | 7 | C düzəldir |
| U1 D5 | zirvə tez | `d5_c06` | R1.kime | 6 | A yaradır, qalır |
| U1 D6 | ən çətini sonda | `d6_c13` | S2.sec | 6 | C düzəldir |
| U1 D7 | ən çətini sonda | `d7_c13` | S3.temir | 7 | C düzəldir |
| U1 D8 | zirvə tez | `d8_c10` | S3.budaq | 7 | C düzəldir |
| U1 imtahan | zirvə tez | `u1x_c05` | S2.sec | 7 | C düzəldir |
| U2 D1 (b) | zirvə tez | `u2d1b_c03` | S1.novbe | 4 | qalır |
| U2 D2 (2) | çətin başlanğıc | `u2d2_c16` | L1.tap | 8 | C düzəldir |
| U2 D3 (a) | zirvə tez | `u2d3a_c04` | S1.sekil | 4 | C düzəldir |
| U2 D4 (2) | zirvə tez | `u2d4_c12` | S2.qeyd | 8 | C düzəldir |
| U2 D7 (a-2) | ən çətini sonda | `u2d7b_c07` | L1.ferq | 6 | A düzəldir |
| U3 D1 | ən çətini sonda | `u3d1_c16` | S2.sec | 8 | C düzəldir |
| U3 D2 (a) | zirvə tez | `u3d2a_c05` | S2.qeyd | 8 | A düzəldir |
| U3 D2 (a) | çətin başlanğıc | `u3d2a_c05` | S2.qeyd | 8 | A yaradır, qalır (§7) |
| U3 D2 (a-2) | zirvə tez | `u3d2a_c11` | R1.hara | 6 | C düzəldir |
| U3 D2 (b) | ən çətini sonda | `u3d2b_c13` | S3.budaq | 7 | C düzəldir |
| U3 D3 (a) | zirvə tez | `u3d3a_c05` | W1.qaralama | 6 | C düzəldir |
| U3 D3 (a) | ən çətini sonda | `u3d3a_c07` | R1.kime | 6 | qalır |
| U3 D3 (b) | zirvə tez | `u3d3b_c09` | S1.novbe | 7 | qalır |
| U3 D4 | zirvə tez | `u3d4_c05` | S1.cavab | 5 | qalır |
| U3 D4 | ən çətini sonda | `u3d4_c16` | S1.cavab | 5 | qalır |
| U3 D5 (a) | zirvə tez | `u3d5a_c05` | R1.kime | 6 | A düzəldir |
| U3 D5 (a) | çətin başlanğıc | `u3d5a_c05` | R1.kime | 6 | A yaradır, qalır (§7) |
| U3 D5 (b) | zirvə tez | `u3d5b_c04` | S2.sec | 6 | C düzəldir |
| U3 D5 (b-2) | çətin başlanğıc | `u3d5b_c08` | S3.budaq | 7 | C düzəldir |
| U3 D8 | çətin başlanğıc | `u3d8_c04` | S1.ozun | 6 | A yaradır, qalır (§7) |
| U4 D1 | ən çətini sonda | `u4d1_c15` | S1.novbe | 5 | C düzəldir |
| U4 D1 (2) | çətin başlanğıc | `u4d1_c09` | S2.sec | 6 | C düzəldir |
| U4 D1 (2) | ən çətini sonda | `u4d1_c14` | R1.kime | 6 | qalır |
| U4 D2 (a-2) | ən çətini sonda | `u4d2b_c07` | W1.sesli | 6 | C düzəldir |
| U4 D4 | ən çətini sonda | `u4d4_c15` | S1.cavab | 5 | qalır (§7) |
| U4 D4 (2) | çətin başlanğıc | `u4d4_c09` | S1.cavab | 5 | A düzəldir |
| U4 D4 (2) | zirvə tez | `u4d4_c11` | S2.sec | 5 | A yaradır, C düzəldir |
| U4 D5 | çətin başlanğıc | `u4d5_c03` | R1.kime | 8 | qalır |
| U4 D6 | çətin başlanğıc | `u4d6_c03` | R1.kime | 6 | qalır |
| U4 D6 | ən çətini sonda | `u4d6_c15` | S2.qeyd | 6 | qalır |
| U4 D6 (2) | zirvə tez | `u4d6_c09` | S2.sec | 5 | qalır |
| U4 D6 (2) | ən çətini sonda | `u4d6_c13` | W1.cavab | 5 | qalır |
| U4 imtahan | iki çətin yan-yana | `u4x_c14`, `u4x_c15` | R1.hara | 6 | C düzəldir |
| U4 imtahan | ən çətini sonda | `u4x_c15` | R1.kime | 6 | C düzəldir |
| U5 D1 | zirvə tez | `u5d1_c05` | R1.hara | 6 | qalır |
| U5 D5 | iki çətin yan-yana | `u5d5_c08`, `u5d5_c09` | S2.sec | 7 | qalır |
| U5 D8 | zirvə tez | `u5d8_c06` | S3.budaq | 7 | C düzəldir |
| U6 D1 | çətin başlanğıc | `u6d1_c02` | S1.cavab | 6 | qalır |
| U6 D6 | zirvə tez | `u6d6_c06` | W1.qaralama | 6 | C düzəldir |
| U6 imtahan | zirvə tez | `u6x_c05` | R1.kime | 6 | C düzəldir |

---

## 6. Sıra təklifləri (əsas siyahı)

**Qayda (A ilə eyni təhlükəsizlik).** Dərsdə tapşırıq yalnız öz hissəsinin içində **sonraya** gedir. Ona görə ondan əvvəl öyrədilən sözlər azalmır. teachCard mənbəyi köçmür. Köçürmədən sonra A1–A4 = 0 qalır, yeni A6 (3 eyni bacarıq) yaranmır, A-nın yumşaq xərci artmır. İmtahan heç nə öyrətmir, orada tapşırıq əvvələ də gedə bilər. Hər sıra üçün D yenidən hesablanıb. Hər hissədə vəziyyəti oxudum: hekayə ardıcıllığı ("sonra", "yenə") pozulmur.

D sırası köçürmədən əvvəl (A-nın sırası) və sonra:

| Tapşırıq | Hara | Yer | Mövqe | Əvvəl (D) | Sonra (D) | Niyə |
|---|---|---|---|---|---|---|
| `u2d2_c16` | `u2d2_c13`-dən sonra | U2 D2 (2) | 1 → 5 | 8 2 4 6 4 4 | 3 4 6 4 7 4 | çətin dinləmə (uzun telefon nömrələri) hissəni açmasın |
| `u2d4_c16` | `u2d4_c15`-dən sonra | U2 D4 (2) | 1 → 4 | 6 8 5 4 4 3 4 | 5 5 5 4 8 3 4 | zirvə çox tezdir; "can" dinləməsi istehsaldan əvvəl qalır |
| `u2d4_c12` | `u2d4_c13`-dən sonra | U2 D4 (2) | 1 → 5 | (yuxarıdakı ilə birlikdə) | | istehsal ortaya keçir |
| `u3d5b_c08` | `u3d5b_c12`-dən sonra | U3 D5 (b-2) | 1 → 4 | 7 4 3 3 5 | 4 3 3 7 5 | mini dialoq hissəni açmasın |
| `d4_c11` | `d4_c12`-dən sonra | U1 D4 | 7 → 9 | 4 5 4 5 2 5 3 4 7 | 4 5 4 5 2 5 4 7 3 | pilot dərs ən çətin tapşırıqla bitməsin |
| `d6_c09` | `d6_c13`-dən sonra | U1 D6 | 8 → 10 | 3 5 5 3 3 2 2 4 2 6 | 3 5 5 3 3 2 2 2 6 4 | dərs ən çətin tapşırıqla bitməsin |
| `d7_c10` | `d7_c13`-dən sonra | U1 D7 | 7 → 8 | 3 7 4 5 4 3 3 7 | 3 7 4 5 4 3 7 3 | dərs ən çətin tapşırıqla bitməsin |
| `u3d1_c05` | `u3d1_c16`-dən sonra | U3 D1 | 2 → 5 | 4 4 4 4 8 | 4 4 4 8 4 | dərs ən çətin tapşırıqla bitməsin |
| `u3d2b_c16` | `u3d2b_c13`-dən sonra | U3 D2 (b) | 3 → 8 | 4 6 3 2 5 3 6 7 | 4 6 2 5 3 6 7 3 | hissə ən çətin tapşırıqla bitməsin |
| `u4d2a_c12` | `u4d2b_c07`-dən sonra | U4 D2 (a-2) | 3 → 7 | 3 5 4 5 4 2 6 | 3 5 5 4 2 6 4 | hissə ən çətin tapşırıqla bitməsin |
| `u4d5_c12` | `u4d5_c13`-dən sonra | U4 D5 (2) | 5 → 6 | 5 7 5 7 5 8 | 5 7 5 7 8 5 | hissə ən çətin tapşırıqla bitməsin (zəif bayraq) |
| `d8_c10` | `d8_c11`-dən sonra | U1 D8 | 3 → 6 | 3 4 7 3 2 5 4 4 6 2 3 | 3 4 3 2 5 7 4 4 6 2 3 | zirvə çox tezdir |
| `u3d5b_c04` | `u3d5b_c14`-dən sonra | U3 D5 (b) | 2 → 3 | 2 6 4 3 1 | 2 4 6 3 1 | zirvə çox tezdir; c06-dakı hekayədən əvvəl qalır |
| `u5d8_c06` | `u5d8_c10`-dən sonra | U5 D8 | 4 → 8 | 3 5 2 7 4 6 4 5 4 6 4 | 3 5 2 4 6 4 5 7 4 6 4 | zirvə çox tezdir |
| `u6d6_c06` | `u6d6_c09`-dən sonra | U6 D6 | 3 → 6 | 4 3 6 2 5 4 3 3 | 4 3 2 5 4 5 3 3 | zirvə çox tezdir |
| `d3_c07` | `d3_c13`-dən sonra | U1 D3 | 4 → 5 | 5 4 4 7 5 7 4 4 2 2 | 5 4 4 6 5 7 4 4 2 2 | zirvə çox tezdir |
| `u2d3a_c04` | `u2d3a_c06`-dən sonra | U2 D3 (a) | 2 → 3 | 2 4 1 3 2 2 | 2 1 4 3 2 2 | zirvə çox tezdir |
| `u3d2a_c11` | `u3d2a_c13`-dən sonra | U3 D2 (a-2) | 2 → 4 | 3 6 2 5 4 2 5 | 3 2 5 6 4 2 5 | zirvə çox tezdir |
| `u4d1_c07` | `u4d1_c15`-dən sonra | U4 D1 | 4 → 5 | 2 2 5 3 5 | 2 2 5 5 3 | hissə ən çətin tapşırıqla bitməsin; yazı ilə bitir |
| `u4d4_c11` | `u4d4_c13`-dən sonra | U4 D4 (2) | 2 → 5 | 2 5 2 5 3 3 | 2 2 5 3 5 3 | A-nın `u4d4_c09` köçürməsindən sonra zirvə çox tezdir |
| `u4d1_c09` | `u4d1_c17`-dən sonra | U4 D1 (2) | 1 → 3 | 6 2 1 3 2 6 | 3 1 5 3 2 6 | çətin S2 hissəni açmasın |
| `u3d3a_c05` | `u3d3a_c13`-dən sonra | U3 D3 (a) | 2 → 3 | 3 6 2 1 4 6 | 3 3 5 1 4 6 | zirvə çox tezdir |
| `u4x_c15` | `u4x_c07`-dən sonra | U4 imtahan | 14 → 6 | 2 3 1 3 3 4 4 3 4 6 2 3 6 6 | 2 3 1 3 3 7 3 4 3 4 6 2 3 6 | imtahan ən çətin iki tapşırıqla bitməsin |
| `u1x_c05` | `u1x_c07`-dən sonra | U1 imtahan | 4 → 6 | 2 4 3 7 5 4 5 3 7 7 6 3 6 2 | 2 4 3 5 4 7 5 3 7 7 6 3 6 2 | imtahanda zirvə çox tezdir |
| `u6x_c05` | `u6x_c09`-dən sonra | U6 imtahan | 4 → 8 | 2 2 4 6 2 3 4 5 2 5 4 3 4 4 3 | 2 2 4 2 3 4 5 6 2 5 4 3 4 4 3 | imtahanda zirvə çox tezdir |

Qeyd: köçən tapşırığın öz D-si də dəyişə bilər (məs. `u4x_c15` 6 → 7), çünki onun yeni sözü artıq başqa yerdə yeni olur və ya olmur.

**Nəticə (79 dərs hissəsi).**

| Göstərici | İndi | A-dan sonra | A + C |
|---|---|---|---|
| Bayraq olan hissə | 39 | 39 | 23 |
| Bayraq (hamısı) | 51 | 52 | 30 |
| Sabit bayraq | 39 | 40 | 20 |
| "İdeal" hissə | 23 | 23 | 39 |
| A1–A4 pozuntusu | 0 | 0 | 0 |
| A6 (3 eyni bacarıq) | 0 | 0 | 0 |
| A-nın yumşaq xərci | 225 | 148 | 134 |

- İmtahanlar: sabit bayraq 4 → 0, ideal 3 → 6, pozuntu 0.
- Gün səviyyəsində bayraq: indi 29, A-dan sonra 32, A + C 26. İki yeni gün bayrağı var (U3 D1 zirvə tez `u3d1_c16`, U4 D1 iki çətin yan-yana `u4d1_c16` + `u4d1_c15`), ikisi də zəifdir.
- A-nın öz ritm göstəriciləri (`a_moves.measure`) pisləşmir: eyni ekran + eyni hərəkət yan-yana 29 → 24, eyni adam + eyni yer yan-yana 31 → 29, anlama ilə açılan hissə 50 → 51, danış/yaz ilə bitən hissə 58 → 58, ardıcıl iki gün eyni açılış 12 → 12, U3-də L1.tap açılışı 5 → 5.
- Bir istisna: `u3d1_c05` U3 D1-də yumşaq xərci 0 → 1 edir (eyni adam + eyni yer yan-yana). Cəmi xərc yenə azalır.
- A ilə eyni tapşırığı köçürən təklif yoxdur.
- **Pilot (T7):** `d4_c11` köçürməsi U1 D4-ün sırasını dəyişir. Pilotdan əvvəl qəbul olunsa, pilot yeni sıranı ölçəcək.

---

## 7. A ilə ziddiyyət (sahib seçsin)

A-nın 17 köçürməsindən 6-sı C-nin sabit bayraqlarına təsir edir:
- `u3d2a_c03`, `u3d5a_c03`, `u3d8_c03` U3-ün "hər gün L1.tap ilə açılır" problemini düzəldir (8 → 5). Amma hissəni ən çətin tapşırıqla açır: U3 D2 `u3d2a_c05` (S2.qeyd, D 8), U3 D5 `u3d5a_c05` (R1.kime, D 6), U3 D8 `u3d8_c04` (S1.ozun, D 6).
- `d5_c11` U1 D5-də `d5_c06`-nı (R1.kime) zirvə edir, ilk üçdə birdə. Sonraya köçürmə ilə düzəlmir.
- `u4d4_c09` "çətin başlanğıc"ı götürür, "zirvə tez" yaradır. C-nin `u4d4_c11` köçürməsi bunu düzəldir.
- `u2d7b_c13` U2 D7-də "ən çətini sonda"nı götürür. Bu, C üçün də yaxşıdır.

Aşağıdakı 4 köçürmə əyrini düzəldir, amma A-nın bir məqsədini geri qaytarır. Əsas siyahıya salmadım:

| Tapşırıq | Hara | Yer | Əvvəl (D) | Sonra (D) | Açılış / bağlanış | Nə itir |
|---|---|---|---|---|---|---|
| `u3d2a_c05` | `u3d2a_c07`-dən sonra | U3 D2 (a) | 8 5 6 2 5 4 | 5 6 7 2 5 4 | S2.qeyd → L1.tap | A-nın U3 açılış müxtəlifliyi |
| `u3d5a_c05` | `u3d5a_c12`-dən sonra | U3 D5 (a) | 6 1 2 5 6 2 3 | 2 2 5 6 2 6 3 | R1.kime → L1.tap | A-nın U3 açılış müxtəlifliyi |
| `u3d8_c04` | `u3d8_c05`-dən sonra | U3 D8 | 6 1 2 5 4 6 5 2 3 4 7 4 | 1 2 6 5 4 6 5 2 3 4 7 4 | S1.ozun → L1.tap | A-nın "əvvəl tanış ol, sonra dinlə" fikri |
| `u4d4_c07` | `u4d4_c15`-dən sonra | U4 D4 | 5 2 3 3 5 | 5 2 3 5 3 | bağlanış S1.cavab → R1.cavabsiz | danışıqla bitən hissə |

Dördü də qəbul olunsa: sabit bayraq 20 → 16, ideal 39 → 42. Amma U3-də L1.tap açılışı 5 → 8 olur, ardıcıl iki gün eyni açılış 12 → 17, danış/yaz ilə bitən hissə 58 → 57.

Hər biri tək-tək (A + C sırasının üstünə):
- `u3d2a_c05`: U3-də L1.tap açılışı 5 → 6, ardıcıl iki gün eyni açılış +2.
- `u3d5a_c05`: L1.tap açılışı 5 → 6, ardıcıl eyni açılış +2.
- `u3d8_c04`: L1.tap açılışı 5 → 6, ardıcıl eyni açılış +1.
- `u4d4_c07`: danış/yaz ilə bitən hissə −1.

**Mənim tövsiyəm.**
- **U3 D2:** C-nin köçürməsi (`u3d2a_c05`). Dərsi kursun ən çətin tapşırıqlarından biri (D 8) açır. Bütün qəbul cavabları 5+ sözdür, mətnlə yüngülləşdirmək çətindir. Bunun qiyməti: U3-də L1.tap açılışı 5 yox, 6 olur.
- **U3 D5:** A-nın sırası qalsın, `u3d5a_c05`-də mesaj 3-dən 2-yə ensin (§8).
- **U3 D8:** A-nın sırası qalsın. Bayraq sərhəddədir (5 yoxlamadan 3-ü).
- **U4 D4 (`u4d4_c07`):** sahib seçsin.

---

## 8. Sıra ilə düzəlməyən yerlər (məzmun təklifi)

Bu yerlərdə təhlükəsiz köçürmə yoxdur: ya qayda pozulur, ya yeni sabit bayraq yaranır, ya da hekayə sırası pozulur. Təkliflər yalnız tapşırığın mətninə aiddir.

| Yer | Tapşırıq | Niyə çətindir (D hissələri) | Təklif |
|---|---|---|---|
| U1 D2 | `d2_c04` R1.kime, D 8 | ilk oxu rejimi, 17 söz giriş, Ali adından başqa 5 yeni söz (my, name, is, am, I) | Mesaj 3-dən 2-yə ensin, ya bu sözlər əvvəlki tapşırıqda eşidilsin |
| U1 D5 | `d5_c06` R1.kime, D 6 | 3 balon, 4 seçim | A-nın `d5_c11` köçürməsi saxlanırsa, balon 3-dən 2-yə ensin |
| U2 D1 (b) | `u2d1b_c03` S1.novbe, D 4 | 3 yeni rəqəm | Zəif bayraqdır, toxunmayın |
| U3 D2 (a) | `u3d2a_c05` S2.qeyd, D 8 | uzun sual (5 söz), 2 addım, yeni "Turkey" | §7-dəki köçürmə. Qəbul cavablarının hamısı 5+ sözdür |
| U3 D3 (a) | `u3d3a_c07` R1.kime, D 6 | son tapşırıqdır, 3 qeyd, 4 seçim | Daha sonraya köçmək olmur; qeyd 3-dən 2-yə ensin |
| U3 D3 (b) | `u3d3b_c09` S1.novbe, D 7 | nümunə cavab 2 cümlədir, yeni "French" | "I'm French." artıq qəbul olunur; "French" əvvəlki tapşırıqda eşidilsin |
| U3 D4 | `u3d4_c05`, `u3d4_c16` S1.cavab, D 5 | hamısı 2–5 arası, fərq kiçikdir | Toxunmayın, hissə qısadır (5 tapşırıq) |
| U3 D5 (a) | `u3d5a_c05` R1.kime, D 6 | 3 mesaj, 4 şəkil, yeni "she" | Açılışda qalırsa, mesaj 3-dən 2-yə ensin |
| U3 D8 | `u3d8_c04` S1.ozun, D 6 | tapşırıq iki iş istəyir: cavab ver və sualı qaytar | Toxunmayın, bayraq sərhəddədir (5 yoxlamadan 3-ü) |
| U4 D1 (2) | `u4d1_c14` R1.kime, D 6 | 4 balon, 18 söz giriş | Balon 4-dən 3-ə ensin |
| U4 D5 | `u4d5_c03` R1.kime, D 8 | dərsi açır, 3 mesaj (20 söz), yeni "have" | Mesaj 3-dən 2-yə ensin. Sıra ilə: 3-cü yerə köçəndə iki çətin yan-yana olur, sona köçəndə ən çətini sonda olur |
| U4 D6 | `u4d6_c03` R1.kime, D 6 və `u4d6_c15` S2.qeyd, D 6 | dərs ən çətinlə açılır və bitir | Sona köçürmə yeni "yan-yana" yaradır. `u4d6_c03`-də balon 3-dən 2-yə ensin |
| U4 D6 (2) | `u4d6_c09` S2.sec, `u4d6_c13` W1.cavab, D 5 | fərq kiçikdir | Toxunmayın |
| U5 D1 | `u5d1_c05` R1.hara, D 6 | 3 kağız, 4 əşya, yeni "bag", "pen" | "bag", "pen" əvvəlki dinləmədə gəlsin |
| U5 D5 | `u5d5_c08` S2.sec + `u5d5_c09` L1.tap, D 7 + 7 | iki çətin yan-yana; `u5d5_c09`-da 4 sətirlik söhbət | `u5d5_c09`-da söhbət 4 sətirdən 2-yə ensin |
| U6 D1 | `u6d1_c02` S1.cavab, D 6 | dərsi açır, nümunə cavab 5 sözdür ("Yes, I do. Here you go.") | Toxunmayın: "Here you go." də qəbul olunur. Ən qısa cavabla hesablananda (minAnswer) bayraq yox olur |

---

## 9. Kömək pillələri

Yoxlanan: 714 tapşırıq (555 dərs + 159 təkrar pool). İmtahanda Kömək yoxdur, düzdür (§2.5): 0.

| Göstərici | Say |
|---|---|
| Lazım olan pillələrin hamısı yazılıb | 701 / 714 |
| Pillə sayı (yazılan) | 3 pillə: 660, 4 pillə: 54 |
| Tətbiqin həqiqətən göstərəcəyi pillə | 2: 157, 3: 532, 4: 25 |

**Problemlər.**
1. **Söz bankı yoxdur: 13 tapşırıq**, hamısı U2 yazı (T10, Q20: U1–U2 yazıda 3-cü pillə). `u2d1b_c11`, `u2d5_c05`, `u2d7b_c11`, `u2d3a_c10`, `u2d3b_c09`, `b2_d2_p2`, `b2_d4_p3`, `b2_d5_p2`, `b2_d5_p3`, `b2_d6_p1`, `b2_d6_p2`, `b2_d7_p2`, `b2_d8_p2`.
2. **"İlk söz" göstərilməyəcək: 186 istehsal tapşırığı** (407-dən). 170-ində xəritə "İlk söz" yazır, amma `designLesson.ts` `firstWordOf` qaydası onu buraxır: cavab 3 sözdən qısadır 87, ilk söz yes/no/ok 66, cavabda `[ad]` yeri var 11, ilk söz addır 5, rəqəm/e-poçt 1. Daha 16-da xəritə özü "verilmir" yazır. Nəticədə 157 tapşırıqda pillə faktiki 2-dir (İpucu → Nümunə və səs). Qısa cavabda ilk sözü verməmək düzgündür. Amma xəritə bunu düzgün göstərməlidir.
3. **İpucu cavabı verir: 33 tapılıb, hamısını oxudum.** 9-u cavabın başını və ya çoxunu verir: `u3d1_c05` ("I'm" ilə başla), `u4d5_c16` ("I have ilə başla, sonra a və ailə sözü"), `u5d7_c05`, `u5d7_c07` ("at home, at work"), `u6d6_c04` ("It's"), `u6d7_c08` ("What's your"), `b5_d6_p1`, `b5_d8_p1` ("Can I ilə başla"), `b6_d7_p4` ("My favorite ... food"). 6-sı son sözü verir: `u5d6_c04`, `u5d6_c13`, `u6d5_c03`, `u6d5_c11`, `u6d5_c12` ("please"), `u5d8_c07` ("at və the"). 17-si qrammatika işarəsidir (cavabı vermir), 1-i yanlış tapıntıdır (`b3_d5_p1`, ad). T10-a görə İpucu müstəqil sayılır. Ona görə bu 9 tapşırıqda öyrənən cavabı alıb yenə "müstəqil" nəticə qazanır. AGENTS 21 bunu qadağan edir. Təklif: 9 İpucu mətni yenidən yazılsın (bal qaydası dəyişmir).
4. **Nümunənin səsi yoxdur: 14 tapşırıq.** `u2d1b_c09`, `u2d3c_c07`, `u2d3c_c11`, `u2d5_c05`, `u2d5_c14`, `u2d6_c12`, `u2d6_c17`, `u2d8_c12`, `u4d2b_c07`, `u4d2b_c15`, `u5d5_c07`, `b5_d3_p1`, `b5_d4_p1`, `b5_d6_p2`. Mexanika §2.1 "Nümunə və səs" istəyir. T6 bağlıdır (cəmi 7 yeni səs), yeni səs istəmirəm. Təklif: mövcud səsdən uyğun sətir tapılsın, ya da pillə adı "Nümunə" olsun və §2.1-də "səs yoxdursa mətn" istisnası yazılsın.
5. **"Hədəfləri azalt" heç nə azaltmır: 12 tapşırıq.** Bir hədəfli tapşırıqda seçim 1–2-dir: `d4_c07`, `d6_c08`, `d8_c08`, `u3d2a_c16`, `u3d3a_c12`, `u3d5b_c15`, `u4d1_c10` (cavabsız sual, 2 sual), `u3d8_c03`, `u5d6_c08`, `b2_d1_p1`, `u2d3a_c11`. `u2d5_c03` oxuyucu səhvidir (orada 2 hədəf var), real say 11. `fewerOptions` ən azı 3 seçim istəyir. Təklif: bu tapşırıqlarda 2-ci pillə "Açar sözün mənası" və ya "Mətni göstər" olsun.
6. Pillə sırası düzdür: istehsalda İpucu → İlk söz → (Söz bankı) → Nümunə və səs, anlamada İpucu → Hədəfləri azalt → Mətni göstər / Açar sözün mənası. Bölmə üzrə işləyən pillə: U1 2.97, U2 2.91, U3 2.79, U4 2.82, U5 2.81, U6 2.53.

---

## 10. Sahibə suallar

Heç biri bal, XP, bonus, əmsal, təkrar aralığı və ya irəliləməyə toxunmur.

1. **Əsas siyahı (§6, 25 köçürmə) qəbul olunsunmu?** Məzmun dəyişmir, yalnız sıra. Tövsiyə: bəli. `d4_c11` pilot dərsinə (U1 D4) toxunur, pilotdan əvvəl qərar lazımdır.
2. **A ilə ziddiyyət (§7):** U3-də A-nın açılış müxtəlifliyi, yoxsa yüngül başlanğıc? Tövsiyə: U3 D2-də C-nin köçürməsi (`u3d2a_c05`), U3 D5 və U3 D8-də A-nın sırası. `u4d4_c07`: danışıqla bitmə, yoxsa ən çətini sonda olmasın?
3. **Çətinlik bölmədən-bölməyə artmır (§4).** U4–U6-da dinləmə mətni və öz cavab bir az uzansınmı (məsələn, dinləmə 2 sətirdən 3–4 sətrə)? Bu məzmun işidir, ayrıca agent lazımdır.
4. **İmtahanlar (U3, U4, U6) dərsdən yüngüldür.** Bu istənilibmi? Bal qaydası dəyişmir, söhbət tapşırıqların seçimindən gedir.
5. **Kömək (§9):** 13 Söz bankı əlavə olunsun (T10 ilə uyğundur). 9 İpucu yenidən yazılsın. 14 səssiz nümunə üçün: mövcud səs, yoxsa "Nümunə" adı? 186 "İlk söz" yazısı xəritədə düzəlsinmi?
6. **Sənəd düzəlişi:** `BACARIQ_BALANSI_V2.md` §3 U5 D7 sətri və `DERS_YUKU_AUDITI.md` §0/§6-dakı U5 D7 qeydi yenilənsin. Mən onlara toxunmadım.

---

## 11. Yenidən işə salmaq və fayllar

```
cd docs/ekran-v2/is/agilli/tools
python3 -B c_cetinlik.py      # D, bacarıq payı, əyri, Kömək  -> ../C_metrics.json
python3 -B c_moves.py         # A + C köçürmələri, yoxlama    -> C_metrics.json "moves"
python3 -B c_moves.py --search  # hələ bayrağı qalan hissələr üçün namizəd köçürmələr
python3 -B c_audit.py --show  # mətn oxuyucusunun əl yoxlaması (2 nümunə, 30+30)
```
Hər skript 1–3 saniyə işləyir. Əvvəl `c_cetinlik.py`, sonra `c_moves.py`.

| Fayl | Nə var |
|---|---|
| `docs/ekran-v2/is/agilli/C_bacariq_ve_cetinlik.md` | bu sənəd |
| `docs/ekran-v2/is/agilli/C_metrics.json` | `meta` (formula, bayraqlar), `summary`, `units`, `lessons` (gün: bacarıq payı, D sırası, bayraqlar), `parts` (hissə: eyni + 5 alternativ), `tasks` (hər tapşırıq: id, bacarıq, D, D hissələri, xam ölçülər, Kömək), `moves` (A və C köçürmələri, ziddiyyət siyahısı, hər bayrağın izi, A-nın ritm göstəriciləri əvvəl/sonra) |
| `tools/c_common.py` | yükləyici, mətn oxuyucusu, D formulu |
| `tools/c_cetinlik.py` | əyri, bacarıq, Kömək yoxlaması, İpucu əl yoxlamasının nəticəsi |
| `tools/c_moves.py` | C köçürmələri (`MOVES_C`, `MOVES_C_CONFLICT`), A ilə müqayisə |
| `tools/c_audit.py` | mətn oxuyucusunun əl yoxlaması |

Tətbiq koduna, `package.json`-a və mövcud sənədlərə toxunulmayıb. Commit edilməyib.
