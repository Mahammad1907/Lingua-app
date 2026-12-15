# Ağıllı dərs sistemi (V2)

Tarix: 15 dekabr 2026. Status: **təklif**. Tətbiq kodu dəyişməyib. Yalnız yeni yoxlama skripti `scripts/check-lesson-rhythm.cjs` əlavə olunub (§7). Heç nə telefonda yoxlanmayıb.
Bu sənəd 4 analizin (A ritm, B vizual, C bacarıq və çətinlik, D adaptivlik) üstündə qurulub. Onları təkrarlamır, qaydaya çevirir.

**Dəyişməyənlər:** bal, XP, bonuslar, bacarıq halqasının əmsalları, təkrar intervalları, irəliləmə qaydası. Bunlara toxunan hər fikir §4.3-də **SAHİBİN QƏRARI** kimi ayrıca yazılıb. T1–T11 bağlıdır, burada açılmır.

Bütün rəqəmləri skript sayıb. Yenidən işə salmaq üçün:

```
node docs/ekran-v2/is/agilli/tools/e_rules.cjs                # indiki sıra
node docs/ekran-v2/is/agilli/tools/e_rules.cjs --moves A      # A-nın 17 köçürməsindən sonra
node docs/ekran-v2/is/agilli/tools/e_rules.cjs --moves AC     # A + C-nin 25 köçürməsi
node docs/ekran-v2/is/agilli/tools/e_rules.cjs --moves ACE    # A + C + bu sənədin təklifləri (§3)
node docs/ekran-v2/is/agilli/tools/e_rules.cjs --list R15     # bir qaydanın bütün pozuntuları
```

Hədlər `docs/ekran-v2/is/agilli/rules.json`-dadır. `e_rules.cjs` analiz alətidir: `C_metrics.json` (sıra, bacarıq, çətinlik D) və `B_vizual_teq.csv`-ni oxuyur. Bu gün 8 MƏCBURİ pozuntu olduğu üçün 1 ilə çıxır, bu normaldır.

**CI qapısı** isə `scripts/check-lesson-rhythm.cjs`-dir (check-all-un içində). Sıranı xəritə JSON-larından və CSV-dəki "Aktiv sıra"dan götürür, ikisi fərqli olsa xəta verir. İndiki 8 MƏCBURİ pozuntu `rhythm_known.json`-da qəbul olunub. **Bu commit-dən sonra yeni MƏCBURİ pozuntu CI-ı qırmızı edir.** Səviyyələri sahib dəyişmək istəsə (§5 sual 2), yalnız `rules.json`-da `level` dəyişir.

---

## 1. Qısa xülasə

1. Ağıllı dərs = **iki hissə**. Birincisi əvvəlcədən yoxlanan sıra qaydalarıdır (31 qayda): ekran ritmi, şəkil ritmi, bacarıq balansı, çətinlik əyrisi. İkincisi dərs zamanı səhvə cavab verən 5 kiçik qaydadır (Q1, Q2, Q4–Q6; Q3 sahibin qərarına keçib — SQ3).
2. Öyrənən üçün nə dəyişir: dərs eyni cür açılmır, 3–4 tapşırıq ardıcıl "yalnız dinlə" olmur, şəkil yalnız lazım olanda çıxır və uzun "şəkil seli" olmur, ən çətin tapşırıq başda və sonda az olur.
3. Səhvdən sonra: düz cavab dərhal verilmir, əvvəl "Bir də cəhd et" (məşq). Eyni növdə 2 səhv olsa, "Təkrar" raundunda bir əlavə məşq gəlir.
4. Bütün əlavələr yalnız **məşqdir**. Bal, XP, halqa, təkrar intervalı və irəliləmə dəyişmir.
5. İndi 8 MƏCBURİ pozuntu var. A-nın köçürmələri 2-ni, bu sənədin 3 köçürməsi və 5 teq dəyişikliyi qalan 6-nı düzəldir. Sonra: **MƏCBURİ 0**, TÖVSİYƏ 136 → 94. (94 = A + C olduğu kimi + §3.0. §5-dəki seçimlər — `u4d5_c12` götürülməsin, U3 D2-də C-nin köçürməsi — hələ bu rəqəmə daxil deyil.)
6. Məzmun dəyişmir. Hər təklif ya sıra dəyişikliyidir, ya vizual teqin dəyişməsidir.

---

## 2. Qaydalar

**Səviyyə necə seçildi.**
- **MƏCBURİ** (yoxlama dayanır): indi 10%-dən az yer pozur **və** düzəliş ucuzdur (sıra və ya teq).
- **TÖVSİYƏ** (yoxlama xəbərdarlıq edir): çox yer pozur, ya ölçü təxminidir (çətinlik D), ya da düzəliş məzmun işidir. Bunlar **hədəfdir, qapı deyil**.
- Ən çox pozulan yeni qayda R8-dir: 42 qonşu gün cütünün 17-si (40%). Bu, hədəfdir.
- Rədd edilən iki fikir (çox sərtdir): "2 səhnə yan-yana olmasın" 85 hissənin 42-sini (49%) pozur. "Gün səhnə ilə açılsın" 54 gün/imtahanın 21-ini (39%) pozur.

Sütunlar: **İndi** = indiki sıra. **Sonra** = A + C + bu sənədin təklifləri (`--moves ACE`).
"Hissə" = nəticə ekranına qədər olan blok. "Gün" = bir dərs gününün bütün hissələri ardıcıl (bir oturuşda oynanırsa).

### (a) Ekran ritmi

| # | Qayda | Hədd | Niyə | İndi | Sonra | Səviyyə |
|---|---|---|---|---|---|---|
| R1 | Eyni rejim yan-yana gəlmir (bölünmüş söhbət `_c11a/b` istisnadır) | hissədə ≤1 | Eyni iş iki dəfə = darıxdırıcı (mexanika A1) | 0 | 0 | MƏCBURİ |
| R2 | Eyni ekran 3 dəfə ardıcıl gəlmir | hissədə ≤2 | Mexanika A2 | 0 | 0 | MƏCBURİ |
| R3 | Mikrofon 3 dəfə ardıcıl gəlmir | hissədə ≤2 | Yorur, səs-küylü yerdə dayanır (A3) | 0 | 0 | MƏCBURİ |
| R4 | 4 anlama tapşırığı (dinlə/oxu) ardıcıl gəlmir | hissədə ≤3 | 4 tapşırıq heç nə demədən və yazmadan = passiv öyrənmə | 2 | 0 | MƏCBURİ |
| R5 | 3 anlama tapşırığı ardıcıl gəlməsin | hissədə ≤2 | Eyni səbəb, yumşaq hədd | 13 (79 hissədən) | 12 | TÖVSİYƏ |
| R6 | Gün boyu eyni ekran 3 dəfə ardıcıl olmasın (hissə sərhədindən keçəndə də) | gündə ≤2 | Hissələr bir oturuşda oynananda R2 sərhəddə pozulur | 3 | 0 | TÖVSİYƏ |
| R7 | Gün boyu 3 mikrofon və ya 3 yazı (W1) ardıcıl olmasın | gündə ≤2 | Eyni, A3/A4-ün gün variantı | 2 | 0 | TÖVSİYƏ |
| R8 | İki ardıcıl gün eyni rejimlə açılmasın | bölmədə 0 cüt | Hər səhər eyni səhnə = "yenə də bu" hissi | 17 (42 cütdən) | 12 | TÖVSİYƏ (hədəf) |
| R9 | Bir rejim bölmənin ≤4 gününü açsın | bölmədə ≤4 gün | Eyni | 2 bölmə (U3 8 gün, U5 6 gün) | 2 (U3 5, U5 6) | TÖVSİYƏ |
| R10 | Dərs günündə ən az 6 fərqli rejim | gündə ≥6 | Müxtəliflik | 2 (U6 D1, U6 D2: 5) | 2 | TÖVSİYƏ |
| R11 | İmtahanda ən az 9 fərqli rejim | imtahanda ≥9 | İmtahan bölmənin bütün bacarıqlarını yoxlasın | 2 (U5X 7, U6X 8) | 2 | TÖVSİYƏ |
| R12 | Gün danışıq və ya yazı ilə bitsin | son tapşırıq S1–S3 və ya W1 | "Əvvəl anla, sonra de" | 12 (48 gündən) | 12 | TÖVSİYƏ |

Qeyd: A-nın "toxun/sürüşdür 3 dəfə ardıcıl" ölçüsü (indi hissədə 2, gündə 7) bu sahələrdən hesablanmır: hərəkət mətndən oxunur. `rules.json`-a "action" sahəsi əlavə olunsa, bu qayda da yoxlanar (§5, sual 10).

### (b) Vizual ritm (sahne / yungul / sekilsiz)

| # | Qayda | Hədd | Niyə | İndi | Sonra | Səviyyə |
|---|---|---|---|---|---|---|
| R13 | Gün və imtahan şəkilsiz kartla açılmasın | 1-ci tapşırıq ≠ sekilsiz | İlk ekran vəziyyəti göstərməlidir: kim, harada | 2 | 1 | TÖVSİYƏ |
| R14 | 3 şəkilsiz kart ardıcıl gəlmir | hissədə ≤2 | Yalnız mətn və düymə 3 dəfə = "test kağızı" hissi | 1 | 0 | MƏCBURİ |
| R15 | 5 səhnə ardıcıl gəlmir | hissədə ≤4 | Hər ekran böyük şəkil olsa, şəkil əhəmiyyətini itirir, ekran ağırlaşır | 5 | 0 | MƏCBURİ |
| R16 | 4 səhnə ardıcıl gəlməsin | hissədə ≤3 | Eyni, yumşaq hədd | 8 | 4 | TÖVSİYƏ |
| R17 | Gündə səhnə payı ≤70% | gün və imtahan (≥5 tapşırıq) | Sahibin qaydası: hər ekranda şəkil yox | 4 | 2 | TÖVSİYƏ |
| R18 | Gündə 8 tapşırıq ardıcıl səhnəsiz olmasın | gündə ≤7 | Uzun "yalnız çat" zolağı vizual olaraq yeknəsəqdir | 5 (çat günləri U2 D6, U2 D8, U6 D7 istisna) | 5 | TÖVSİYƏ |
| R19 | Bölmədə səhnə payı 20–60% | bölmə dərsləri | Sahibin hədəfi ~⅓; U2 və U5 təbii olaraq kənardadır | 0 | 0 | TÖVSİYƏ |
| R20 | Kursda səhnə payı 30–40% | kurs dərsləri | Sahibin hədəfi | 0 (35.0%) | 0 | TÖVSİYƏ |

Qeyd: B-nin cədvəlində U2 səhnəsi 19.7%-dir, çünki imtahan da sayılır. Yalnız dərslərdə 20.5%-dir, ona görə R19 keçir. U5 dərsləri 58.5%-dir: həddə yaxındır.

### (c) Bacarıq balansı

| # | Qayda | Hədd | Niyə | İndi | Sonra | Səviyyə |
|---|---|---|---|---|---|---|
| R21 | Hər hissədə ən az 1 istehsal (danış/yaz) və 1 anlama (dinlə/oxu) | hər ikisi var | Mexanika C1+C2 | 0 | 0 | MƏCBURİ |
| R22 | Hissədə ən az 3 bacarıq | ≥3 | Balans | 1 (`a1_en_b2_d3c`, hərf günü) | 1 | TÖVSİYƏ |
| R23 | Gündə 4 bacarığın hamısı | 4 | Balans | 0 (3 adlı istisna: U1 D1, U2 D3, U6 D2) | 0 | TÖVSİYƏ |
| R24 | Hissədə bir bacarıq ≤50% (≥5 tapşırıq) | ≤50% | Balans | 1 (`a1_en_b6_d4`, danışıq 4/7) | 1 | TÖVSİYƏ |
| R25 | Eyni bacarıq 3 dəfə ardıcıl olmasın | hissədə ≤2 | Mexanika A6 | 0 | 0 | TÖVSİYƏ |

R24-ün tək pozuntusu T5 ilə bağlıdır (danışıq sayı qalır). Toxunmuruq, sadəcə görünsün.

### (d) Çətinlik əyrisi

Çətinlik D təxmindir (C-nin düsturu, mətn oxuyucusu 30-dan 26-da düzdür). Ona görə **hamısı TÖVSİYƏ**-dir. Pilotdan sonra real səhv və vaxtla yoxlanmalıdır.

| # | Qayda | Hədd | Niyə | İndi | Səviyyə |
|---|---|---|---|---|---|
| R26 | Hissə ən çətin tapşırıqla açılmasın | 1-ci tapşırıq ən çətin iki səviyyədən deyil və ya mediandan <2 yuxarıdır | İsinmə: ilk addım uğurlu olsun | 9 | TÖVSİYƏ |
| R27 | Hissə ən çətin tapşırıqla bitməsin | son = maks və mediandan ≥2 yuxarı → pozuntu | Nəticə ekranından əvvəl uğur hissi | 16 | TÖVSİYƏ |
| R28 | Zirvə ilk üçdə birdə olmasın | eyni | Yüklənmə yavaş artsın | 24 | TÖVSİYƏ |
| R29 | İki ən çətin tapşırıq yan-yana olmasın | eyni | Yorğunluq | 7 | TÖVSİYƏ |
| R30 | D ≥7 olan iki tapşırıq yan-yana olmasın (sərhəddən keçəndə də) | gündə ≤1 ardıcıl | Mütləq hədd: A1 üçün ən ağır tapşırıqlar | 3 | TÖVSİYƏ |
| R31 | İmtahan dərslərdən çox yüngül olmasın | imtahan orta D ≥ dərs orta D − 0.5 | İmtahan bölməni ölçməlidir | 3 (U3, U4, U6) | TÖVSİYƏ |

- R26–R29 C-nin bayraqları ilə eynidir. Mənim skriptim C-nin rəqəmlərini təkrarladı: dərs hissələrində 51 bayraq (zirvə tez 22, ən çətini sonda 15, çətin başlanğıc 9, iki çətin yan-yana 5), imtahanlarda 5.
- Köçürmədən sonra D yenidən hesablanmalıdır (yeni söz başqa yerə düşür). Bunu C-nin `c_moves.py` edir. Mənim skriptim etmir. Ona görə "sonra" rəqəmini C-dən götürürük: **sabit bayraq 40 → 20, "ideal" hissə 23 → 39, imtahanda 4 → 0**.
- R30 yeni qaydadır. C-nin bayrağı nisbidir (hissənin medianına görə). R30 mütləqdir: iki çox ağır tapşırıq heç vaxt yan-yana olmasın.

### (e) Adaptivlik (dərs zamanı)

Bu qaydalar sıradan yox, öyrənənin cavabından asılıdır. Ona görə `rules.json`-da yoxdur. Onları gələcək `check-lesson-adapt.cjs` yoxlayacaq (D §7). Ətraflı: §4.

| # | Qayda | Hədd | Niyə | Bu gün (kod) | Səviyyə |
|---|---|---|---|---|---|
| R32 (Q1) | 1-ci səhvdə düz cavab dərhal göstərilmir, "Bir də cəhd et" (məşq); 2-ci səhvdə nümunə | hər qiymətlənən səhv | Öyrənən özü düzəltsin | 409 səssiz tapşırığın 380-ində yalnız "Davam et" var | TÖVSİYƏ |
| R33 (Q2) | Eyni səhv növündə 2 səhv → "Təkrar" raundunun əvvəlinə 1 pool tapşırığı (əvvəl dinlə/oxu) | hissədə ≤2 əlavə | Zəif yerə dərhal başqa nümunə | yoxdur; V2-də 122 cütün 85-i üçün pool tapılır | TÖVSİYƏ |
| R34 (Q3) | "Bir az da məşq" pool-u bölmənin əvvəlki hissələrindən də götürülsün | — | Kart daha çox hissədə işləsin | 79 hissədən 30-da mümkündür → 45 | **SAHİBİN QƏRARI** (SQ3): bu kartların cavabı bu gün `gradeReview` ilə təkrar cədvəlinə yazılır, yəni R39-u pozur. Ya yalnız məşq olsun (yazmasın), ya sahib razı olsun |
| R35 (Q4) | 3 ardıcıl tapşırıqda Kömək ≥2 → İpucu özü görünür; 2 müstəqil düz cavabda söndürülür | 3 / 2 | Kömək asılılığını azaltmaq, nəticəni dəyişmədən | yoxdur | TÖVSİYƏ |
| R36 (Q5) | 2 dəfə "İndi danışa bilmirəm" → "Yazaraq cavab ver" öndə | 2 | Öyrənən ilişib qalmasın | yazılı yol kodda 1 tapşırıqda; V2 mətnində 176-nın 91-ində | TÖVSİYƏ |
| R37 (Q6) | "Təkrar" raundunda Kömək ilk cəhddə açılan pilləyə qədər açıq | — | Hər dəfə sıfırdan açmasın | yoxdur | TÖVSİYƏ |
| R38 (Q7) | Uğur seriyası heç bir dayağı gizlətmir (yalnız rəng + R35-i söndürür) | — | ADAPTIV §4.3: dayaq tez gizlədilmir | belədir (yalnız zolaq rəngi) | MƏCBURİ (dəyişməsin) |
| R39 | Adaptiv qaydalar heç bir store-a yazmır | qaydalar açıq/bağlı: bütün store-lar eyni | Bal/XP/halqa/interval/irəliləmə dəyişməsin | — (kod yoxdur) | MƏCBURİ (gələcək yoxlama) |

---

## 3. Bölmələr üzrə tapıntılar və düzəlişlər

Pozuntu sayı (skript). "Sonra" = A + C + bu sənədin təklifləri. Çətinlik "sonra"da D yenidən hesablanmayıb (yuxarı bax).

| Bölmə | MƏCBURİ: indi → sonra | TÖVSİYƏ: indi → sonra |
|---|---|---|
| U1 | 1 → 0 | 16 → 9 |
| U2 | 1 → 0 | 19 → 12 |
| U3 | 1 → 0 | 36 → 21 |
| U4 | 0 → 0 | 26 → 22 |
| U5 | 4 → 0 | 24 → 19 |
| U6 | 1 → 0 | 15 → 11 |
| Cəmi | 8 → 0 | 136 → 94 |

### 3.0 Bu sənədin təklifləri (hamısı skriptlə sınanıb)

Bunlar `e_rules.cjs`-də `MOVES_E` və `RETAG_E` kimi yazılıb. Yeni pozuntu yaratmırlar (AC ilə ACE arasında fərq yalnız azalmadır).

**Teq dəyişikliyi (B-nin teqləri, sahne/sekilsiz → yungul).** Şəkil itmir: kiçik avatar və əşya ikonu qalır, yalnız fon gedir.

| Tapşırıq | İndi | Təklif | Niyə bu tapşırıq |
|---|---|---|---|
| `d5_c11` | sahne | yungul (**B təsdiqləsin**: B-nin səbəbi "hərəkət və yer göstərir") | Lamir kitaba görə təşəkkür edir. Cavab üçün fon lazım deyil. 6 səhnəlik zolağı bölür (R15) |
| `u5d3_c24` | sahne | yungul (**B təsdiqləsin**: xəritədə "axtaran İlora + əldə açar" pozası istənir) | İloraya açarı uzadırsan. Açar ikonu kifayətdir. 5 səhnəlik zolağı bölür |
| `u5d6_c10` | sahne | yungul | "İki qələmin var": qələm ikonu kifayətdir. 6 səhnəlik zolağı bölür |
| `u6d2_c05` | sahne | yungul | B-də fon artıq yoxdur (İlora + süd qabı). U6 D2 səhnə payı 83% → 67% |
| `u3d3a_c14` | sekilsiz | yungul (**B təsdiqləsin**; qonaq avatarı üçün yeni şəkil lazımdır, hələ yoxdur) | Resepsiyada qonaq özünü təqdim edir: kiçik avatar. 3 şəkilsiz ardıcıl zolağı bölür (R14) |

**Yenilənmə (15 Dek 2026, sahibin qərarı).** 5 teq dəyişikliyindən 4-ü tətbiq olundu: `d5_c11`, `u5d3_c24`, `u5d6_c10`, `u6d2_c05` → yungul. **`u3d3a_c14` çıxarıldı.** Səbəb: U3 D3-dəki R14 pozuntusu sıra ilə düzəldi (`u3d3a_c05` → `c15`-dən sonra, `u3d3a_c14` → `c05`-dən sonra; `src/data/lessonOrderMap.json`). Bu yolda yeni qonaq avatarı lazım deyil, situasiyalar da səliqəli qruplaşır: əvvəl pasport, sonra hostel (`is/agilli/tapsiriq2/A_sira_plani.md` §2.4). `u3d3a_c14` şəkilsiz qalır. `u5d3_c24` üçün sahibin şərti: otaq fonu gedir, İloranın kiçik təsviri qalır, açar görünür və onun İloraya uzadılması görünür (hərəkətsiz ikon yox).

**Sıra (yalnız imtahan; imtahan söz öyrətmir, ona görə əvvələ də getmək olar).**

| Köçürmə | Nə düzəlir |
|---|---|
| `u5x_c09` → `u5x_c06`-dan sonra | U5X-də 5 səhnə ardıcıl (R15). Həm də A-nın qeyd etdiyi "otaq səhnəsi 4 dəfə ardıcıl" (`u5x_c04–c07`) bölünür |
| `u2x_c02` → `u2x_c03`-dən sonra | U2X diktə ilə (şəkilsiz) açılmır (R13) |
| `u1x_c11` → `u1x_c13`-dən sonra (Tessa U1-də görünür, KAN-2, §5 sual 13) | U1X-də iki D7 tapşırıq yan-yana (`u1x_c10` S3.temir + `u1x_c11` L1.kime) (R29, R30) |

### 3.1 U1
- **R15:** `d5_c02 → d5_c08`, 6 səhnə ardıcıl. Düzəliş: `d5_c11` → yungul (§3.0).
- **R4/R5:** `d5_c06–c08` 3 anlama; A-nın `d5_c11` köçürməsi düzəldir. `d6_c02–c06` qalır (TÖVSİYƏ).
- **R30:** U1X `u1x_c10 + u1x_c11` (D 7+7). Düzəliş: §3.0.
- **R28:** `d2_c04` (R1.kime, D 8) zirvə çox tezdir. Sıra ilə düzəlmir. C-nin məzmun təklifi: mesaj 3-dən 2-yə.
- **Pilot (T7):** C-nin `d4_c11` köçürməsi U1 D4-ün sırasını dəyişir. Pilotdan əvvəl qərar lazımdır (§5).

### 3.2 U2
- **R13:** U2 D5 `u2d5_c03` (qeydiyyat vərəqi, şəkilsiz) ilə açılır, 2-ci tapşırıq da şəkilsiz formadır (`u2d5_c05`). Təhlükəsiz sıra yoxdur: söhbət tapşırığını (`u2d5_c14`) önə çəkmək "sonraya" qaydasını pozur. TÖVSİYƏ kimi qalır.
- **R13:** U2X diktə ilə açılır. Düzəliş: §3.0.
- **R6:** U2 D7 sərhəddə 3 dəfə L1. A-nın `u2d7b_c13` köçürməsi düzəldir.
- **R22:** `a1_en_b2_d3c` yalnız 2 bacarıq (hərf günü). Adlı istisna.
- **R18:** U2 D3-də 8 tapşırıq ardıcıl səhnəsiz (`u2d3b_c17 … u2d3c_c11`, diktə). Hərf günüdür, qəbul edilir.
- **R12:** U2 D2, D3, D5 anlama ilə bitir.

### 3.3 U3 (ən çox xəbərdarlıq)
- **R9/R8:** 8 günün 8-i `L1.tap` ilə açılır. A-nın 3 köçürməsi: 8 → 5.
- **A ilə C-nin ziddiyyəti:** A-nın bu köçürmələri hissəni ən çətin tapşırıqla açır (R26): `u3d2a_c05` (D 8), `u3d5a_c05` (D 6), `u3d8_c04` (D 6). Mənim tövsiyəm C ilə eynidir: U3 D2-də C-nin `u3d2a_c05` köçürməsi (L1.tap açılışı 5 → 6), U3 D5 və U3 D8-də A-nın sırası. Qərar sahibindir (§5).
- **R14:** `u3d3a_c05, c13, c14` 3 şəkilsiz ardıcıl. Düzəliş: `u3d3a_c14` → yungul (§3.0).
- **R6/R7:** U3 D7 sərhəddə 3 S1 (`u3d7_c14 | c15 → c09`), U3 D2 sərhəddə 3 L1. A-nın köçürmələri düzəldir.
- **R30:** `u3d7_c15 + u3d7_c09` (D ≥7). A-nın `u3d7_c09` köçürməsi düzəldir.
- **R18:** U3 D2, D5, D7-də 8–9 tapşırıq səhnəsiz. TÖVSİYƏ: B bu günlərdə dinlə/oxu tapşırıqlarına yenidən baxsın (mən teq təklif etmirəm, situasiya yoxlanmalıdır).
- **R31:** U3 imtahanı (3.77) dərsdən (4.39) yüngüldür.

### 3.4 U4
- Əsas problem çətinlikdir. **R26:** `u4d5_c03` (R1.kime, D 8) və `u4d6_c03` (D 6) dərsi açır. Sıra ilə düzəlmir. C-nin məzmun təklifi: mesaj/balon 3-dən 2-yə.
- **C-yə düzəliş:** C-nin `u4d5_c12` köçürməsi ("zəif bayraq") `u4d5_c11` (D 7) və `u4d5_c13` (D 8)-ü yan-yana qoyur. C-nin öz D sırası da bunu göstərir: `5 7 5 7 5 8 → 5 7 5 7 8 5`. Bu, R30-u pozur. **Tövsiyə: bu köçürmə götürülməsin.**
- **R18:** U4 D5-də 9 tapşırıq səhnəsiz (`u4d5_c14 … u4d5_c13`). TÖVSİYƏ.
- **R31:** U4 imtahanı 3.57, dərslər 4.20.
- `u4d4_c07` (C-nin ziddiyyət siyahısı): sahib seçsin.

### 3.5 U5
- **R15:** `u5d3_c21–c26` (5) və `u5d6_c04–c11` (6) səhnə ardıcıl; U5X `u5x_c04–c08` (5). Düzəliş: `u5d3_c24`, `u5d6_c10` → yungul, `u5x_c09` köçürməsi (§3.0).
- **R17:** U5 D3 səhnə payı 79% → 71% (yenə də həddən bir az yuxarı, TÖVSİYƏ). U5 əşya bölməsidir, şəkil həqiqətən lazımdır.
- **R4:** `u5d3_c02 → c08` 4 anlama. A-nın `u5d3_c08` köçürməsi düzəldir.
- **R9:** 8 günün 6-sı `L1.tap` ilə açılır. Təhlükəsiz sıra yoxdur (A). Rejim dəyişikliyi pedaqoji qərardır (§5).
- **R29/R30:** `u5d5_c08 + u5d5_c09` (D 7+7). Sıra ilə düzəlmir. C-nin məzmun təklifi: `u5d5_c09`-da söhbət 4 sətirdən 2-yə.
- **R11:** U5X yalnız 7 rejim.

### 3.6 U6
- **R15/R17:** `u6d2_c03–c09` 5 səhnə, gündə 83%. Düzəliş: `u6d2_c05` → yungul (§3.0).
- **R10:** U6 D1 və D2-də 5 rejim. **R11:** U6X 8 rejim (S1.cavab 4, W1.cavab 4). A: 4 S1.cavab-dan biri başqa rejimə keçə bilər. Bu situasiyanı dəyişir, sahib qərar versin.
- **R24:** `a1_en_b6_d4` danışıq 57% (T5, toxunmuruq).
- **R31:** U6 imtahanı 3.53, dərslər 4.25.
- U6 D7-də səhnə yoxdur (çat günü). R18-də istisnadır, bu düzdür.

---

## 4. Adaptiv qaydalar (D-dən)

### 4.1 Sabit cümlə

> **Bal, XP, bonus, bacarıq halqasının əmsalı, təkrar intervalı və irəliləmə dəyişmir.** Adaptiv qaydalar yalnız dərsin öz yaddaşında işləyir və telefona heç nə yazmır. Məcburi tapşırıqlar və onların sırası hamı üçün eynidir. Əlavə tapşırıq yalnız məşqdir.

Dolayı təsir ola bilər: öyrənən daha çox düz cavab verə bilər. Düsturlar isə eynidir.

### 4.2 Qaydalar (D-nin Q1–Q7, mənim yoxlamamla)

Rəqəmləri D-nin skriptlərini yenidən işə salaraq yoxladım (`d_live.cjs`, `d_v2.py`). Hamısı düzdür.

| Qayda | Tətik | Nə olur | Harada işləmir |
|---|---|---|---|
| Q1 (R32) | 1-ci qiymətlənən səhv | İstiqamət, düz cavab yox, "Bir də cəhd et". Məşq cəhdi heç nə yazmır. 2-ci səhvdə boz panel, nümunə açıq. Tapşırıq yenə "Təkrar" raunduna düşür | Canlı söhbət (öz "Yenidən seç"i var), imtahan, Bacarıq yoxlaması, gündəlik təkrar |
| Q2 (R33) | Bir hissədə eyni səhv növündə 2 müstəqil səhv (`apostrophe` xaric) | "Təkrar" raundunun əvvəlinə həmin növdən 1 pool tapşırığı. Əvvəl dinlə/oxu. Mənbə: bu hissə və bölmənin əvvəlki hissələri. Hissədə ≤2 | eyni |
| Q3 (R34) | Mövcud: eyni növdə 2+ səhv | "Bir az da məşq" kartı pool-u bölmənin əvvəlki hissələrindən də götürür (30 → 45 hissə). **Diqqət:** "Məşq et" cavabları bu gün `gradeReview` ilə yazılır, ona görə Q3 adaptiv qaydalar sırasında deyil — SQ3-dədir (sahibin qərarı) | Dünən göstərilən tapşırıq seçilmir |
| Q4 (R35) | 3 ardıcıl istehsal tapşırığında Kömək ≥2 | Növbəti tapşırıqda İpucu özü görünür. 2 müstəqil düz cavabda sönür | 6 `hintAssists` tapşırığı (orada İpucu "Köməklə" edir) |
| Q5 (R36) | Hissədə 2 dəfə "İndi danışa bilmirəm" | "Yazaraq cavab ver" öndə görünür. "Səslə cəhd et" çağırışı yoxdur (T1) | Yazılı yolu olmayan tapşırıq |
| Q6 (R37) | "Təkrar" raundu, ilk cəhddə Kömək ≥2 idi | Kömək vərəqi o pilləyə qədər açıq | — |
| Q7 (R38) | Uğur seriyası | Heç nə (yalnız rəng; Q4-ü söndürür) | — |

**Data hazırlığı (V2 xəritəsi, kod yazılmazdan əvvəl):**
- `u3d4_c16` siyahıda olmayan səhv növü işlədir (`nationality`). Düzəlməlidir (§5).
- 102 dərs tapşırığında səhv növü yazılmayıb (555-dən). Q2 onlarda işləmir.
- Kodda Yaz tapşırığının "Nümunə" pilləsi yoxdur. Q1-in 2-ci addımı o gələnə qədər sadəcə düz cavabı göstərir.

**Yoxlama (kod yazılanda):** eyni cavab ardıcıllığı qaydalar açıq və bağlı işlədilir. Bütün store-lar (`userStore`, `skillStore`, `reviewStore`, `mistakeStore`, `rulesStore`, `wordMemoryStore`, `planStore`) **eyni** çıxmalıdır (R39). İmtahan, Bacarıq yoxlaması və gündəlik təkrarda qaydalar heç nə qaytarmamalıdır.

### 4.3 SAHİBİN QƏRARI (ayrıca; tövsiyə deyil)

Bunlar bal, XP, bonus, halqa, interval və ya irəliləməyə toxunur. Yuxarıdakı qaydalara daxil deyil.

| # | Fikir | Nəyə toxunur |
|---|---|---|
| SQ1 | Q1-də məşq cəhdi düz olsa, tapşırıq "Təkrar" raunduna düşməsin | dərsin tamamlanması, nəticə statusu, daşınma |
| SQ2 | Seriyadan sonra U1 D1–D2-də ekrandakı nümunə gizlənsin | halqa 0.5 → 1, "Mükəmməl" bonusu |
| SQ3 | Q2/Q3 əlavələrinin cavabı halqaya, səhv növünə, cədvələ yazılsın | halqa, zəif növ, intervallar |
| SQ4 | Uzun seriya → "Bilirəm" ilə hissəni keçmək | irəliləmə |
| SQ5 | Enerji səhvdə azalmasın, ya da bitəndə dərsi bağlasın | bal sistemi |
| SQ6 | Dinləmədə "Yoxlanmadı" cədvələ `lapses: 0` ilə düşsün | təkrar sırası |
| SQ7 | Q1 məşq cəhdi imtahanda da olsun | imtahan balı |

---

## 5. Sahibin qərarı (suallar)

1. **Gün bir oturuşdurmu?** Bir günün hissələri adətən ardıcıl oynanırsa, gün qaydaları (R6, R7, R30) vacibdir. Xeyrsə, onlar sonraya qalır.
2. **Səviyyələr:** R1–R4, R14, R15, R21 MƏCBURİ olsun, qalanı TÖVSİYƏ? (Bu səviyyələrlə CI qapısı bu commit-dən işləyir; dəyişmək üçün `rules.json`.) V2 tam tətbiq olunandan sonra R5 və R8 MƏCBURİ-yə keçsinmi?
3. **§3.0 təklifləri** (5 teq dəyişikliyi + 3 imtahan köçürməsi) qəbul olunsunmu? Teq dəyişikliyini B yoxlasın.
4. **U3 açılışları (A ilə C):** U3 D2-də C-nin `u3d2a_c05` köçürməsi, U3 D5 və U3 D8-də A-nın sırası? Tövsiyə: bəli.
5. **C-nin `u4d5_c12` köçürməsi** götürülməsin? (R30-u pozur.) Tövsiyə: bəli, götürülməsin.
6. **Pilot dərs U1 D4:** C-nin `d4_c11` köçürməsi pilotdan əvvəl qəbul olunsunmu?
7. **U5 açılışları:** 8 günün 6-sı `L1.tap`. 2 gündə L1 rejimi dəyişsin (məs. `u5d7_c03` → L1.kime), yoxsa R9 üçün U5 istisna olsun?
8. **İmtahanlar dərsdən yüngüldür** (U3, U4, U6; R31). Bu istənilibmi?
9. **Adaptiv qaydalar Q1, Q2, Q4–Q6** (Q3 → SQ3) kod planına salınsınmı? Q1-də dərs uzanır: pilotda vaxt ölçülsün.
10. **"action" sahəsi** (toxun/sürüşdür) `rules.json`-a əlavə olunsun ki, "3 dəfə eyni hərəkət" də yoxlansın?
11. **`u3d4_c16`** səhv növü: `situation`, `meaning`, yoxsa `literal`?
12. **`u2d1b_c11–c12`** bir söhbətdir: `group` kimi işarələnsin (R1 istisnası)?
13. **Tessa U1–U3-də** 17 tapşırıqda görünür (kanonda U4-dən). KAN-2/KAN-7 açıqdır: B bu qərara görə fiqurları dəyişəcək.
14. **SQ1–SQ7** (§4.3): hər birinə ayrıca bəli/xeyr.

---

## 6. Analitiklərin rəqəmləri: yoxlama

Mənim skriptim (`e_rules.cjs`) və analitiklərin oxuyan skriptləri (`b_check.py`, `b_summary.py`, `d_live.cjs`, `d_v2.py`) yenidən işlədildi. `a_ritm.py` və `c_cetinlik.py`-ı işlətmədim, çünki onlar analitiklərin json fayllarını yenidən yazır. Onların rəqəmlərini öz skriptimlə təkrarladım.

**Təsdiq olunanlar.**
- A: 4 anlama ardıcıl 2, 3+ anlama 13 hissə, eyni açılışlı qonşu gün 17 → 12, U3 `L1.tap` açılışı 8 → 5, U5 6, 5 rejimli gün U6 D1/D2, imtahan rejimi U5X 7 / U6X 8, anlama ilə bitən gün 12.
- B: 640/640, 0 xəta; 224 / 362 / 54.
- C: bayraqlar 51 (22 / 15 / 9 / 5), imtahanda 5; R22, R23, R24 nəticələri; imtahan D-ləri.
- D: 409 səssiz tapşırıq, 380-ində yalnız "Davam et", 29 canlı söhbət; "Bir az da məşq" 30 → 45 hissə; V2-də 85/122 cüt, 54-ündə anlama pool-u.

**Düzəlişlər.**
1. **A, sərhəd pozuntuları 6:** bu sahələrdən 5-i görünür (3 ekran, 2 mikrofon). 6-cı (3 klaviatura, U3 D2) `L1.qeyd`-in klaviatura ilə yazılmasından gəlir. Rejimdən bilinmir: 40 `L1.qeyd`-in 12-si klaviatura, 28-i lövhədir. Səhv deyil, ölçü fərqidir.
2. **C, bayraq sayı:** C sənədinin §1.3-ü "50 hissə-bayraq" deyir, `C_metrics.json` → `summary` "iki çətin yan-yana 4" verir. `moves.totals` və mənim skriptim 51 (yan-yana 5) tapır. Düz rəqəm 51-dir.
3. **C, `u4d5_c12` köçürməsi** yeni "D ≥7 yan-yana" yaradır (§3.4). C-nin öz bayraqları bunu tutmur, çünki onlar nisbidir.
4. **B, səhnə ritmi ölçülməyib:** 5 yerdə 5–6 səhnə ardıcıldır (R15), 3 şəkilsiz ardıcıl 1 yer (R14). Payı (35.0%) düzdür, ritmi düzəlməlidir (§3.0).
5. **Mənim skriptimin həddi:** köçürmədən sonra D-ni yenidən hesablamır. `--moves` ilə çətinlik rəqəmləri yalnız təxmindir. Məsələn, `--moves AC` U1 D3-də `d3_c07` üçün R30 göstərir, amma C-nin yenidən hesabında onun D-si azalır və pozuntu yoxdur.

---

## 7. Fayllar

| Fayl | Nə var |
|---|---|
| `docs/ekran-v2/AGILLI_DERS_SISTEMI.md` | bu sənəd |
| `docs/ekran-v2/is/agilli/rules.json` | 31 qaydanın hədləri (maşın oxuyur) |
| `docs/ekran-v2/is/agilli/tools/e_rules.cjs` | `rules.json`-u tapşırıq sırası üzərində yoxlayır; `--moves A/AC/ACE`, `--list`, `--json`. Yalnız oxuyur, analiz alətidir |
| `scripts/check-lesson-rhythm.cjs` | CI qapısı (check-all). Sıra: xəritə JSON + CSV "Aktiv sıra". Yeni MƏCBURİ pozuntu və ya köhnəlmiş baseline sətri → xəta |
| `docs/ekran-v2/is/agilli/rhythm_known.json` | qəbul olunmuş 8 MƏCBURİ pozuntu (açar: qayda \| dərs \| ilk tapşırıq). Yalnız kiçilir |

`src/` və `package.json` dəyişməyib.
