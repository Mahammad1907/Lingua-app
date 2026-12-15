# Bacarıq balansı V2 (köhnə və yeni)

Bütün rəqəmləri bu skript hesablayır: `tools_docs/bacariq_balansi.py`. Tam yolu `/tmp/claude-0/s/003599019786/scratchpad/v2/tools_docs/bacariq_balansi.py`, işə salmaq üçün: `python3 -I <yol>`.
Mənbələr:
- `map/in/*.json`: köhnə tapşırıqlar (tip, bacarıq, dərs, hissə).
- `map/out/*.json`: V2 xəritəsi (ekran, rejim, bacarıq).
- Skript yekun CSV-lərlə (`BUTUN_640_TAPSIRIQ_XERITESI.csv`, `POOL_VE_REVIEW_XERITESI.csv`) rəqəmləri tutuşdurur, fərq tapsa dayanır. `check.cjs all`: 640/640 tapşırıq, 159/159 pool, 0 xəta.

**Yenilənmə (15 Dek 2026):** EKR-3 (S3 = 2 qiymətli növbə: u5d8_c06, u6d8_c07, u3d2b_c13), EKR-4c (u5d7_c07 W1.sesli → S1.ozun) və u6d2_c07 (“Milk?” qəbul olunmur) xəritəyə tətbiq olundu. Saylar `map/out/*.json`-dan yenidən hesablandı (§1, §2, §7, §9, §11, §12). Yuxarıdakı `/tmp` skripti artıq yoxdur. Xəritə yoxlaması indi repo-dan işləyir: `node docs/ekran-v2/is/map/check.cjs all`. 15 Dek-də nəticə: 640/640, 159/159, **307 xəta**. Bunun 306-sı “mövcud səs” işarəsidir (304 strangerF/M, 2 girl): səs düzəlişi B-dən sonra həmin sətirlərin faylı başqa səsdədir (B-dən əvvəl cəmi 159 xəta idi). Biri u4d6_c13-də öyrədilməmiş “Lina” sözüdür (KAN-12-dən sonra). §10-dakı vaxt təxmini yenidən hesablanmayıb (fərq bir tapşırıqdır).

Format hər yerdə belədir: **danışıq / yazı / dinləmə / oxu**.
"Hədəf" kataloq §8-dəki təxmini hədəfdir. "Təxmin" yazılan hər şey ölçülməyib. Telefonda heç nə yoxlanmayıb.
Bu sənəd bal, XP, bonus, halqa, review intervalı və irəliləməni dəyişmir, yalnız təsvir edir.

---

## 1. Bütün kurs (640 = 555 dərs + 85 imtahan)

| | danışıq | yazı | dinləmə | oxu |
|---|---|---|---|---|
| Köhnə | 169 (26%) | 147 (23%) | 110 (17%) | 214 (33%) |
| Hədəf §8 (təxmin) | 185 (29%) | 150 (23%) | 157 (25%) | 148 (23%) |
| **V2 xəritə** | **202 (32%)** | **154 (24%)** | **153 (24%)** | **131 (20%)** |
| V2 − hədəf | +17 | +4 | −4 | −17 |
| V2 − köhnə | +33 | +7 | +43 | −83 |

Bacarıqlar haradan hara keçdi (dərs + imtahan):

| köhnə ↓ / yeni → | danışıq | yazı | dinləmə | oxu | cəmi |
|---|---|---|---|---|---|
| danışıq | 167 | 2 | 0 | 0 | 169 |
| yazı | 7 | 124 | 16 | 0 | 147 |
| dinləmə | 5 | 2 | 100 | 3 | 110 |
| oxu | 23 | 26 | 37 | 128 | 214 |

- 519 tapşırıqda bacarıq dəyişmir, 121 tapşırıqda dəyişir.
- Əsas axın oxudan gedir: 37-si dinləməyə, 26-sı yazıya, 23-ü danışığa keçir.
- Köhnə danışığın 167/169-u danışıqda qalır.

Köhnə tip → yeni ekran (dərs + imtahan):

| köhnə tip | S1 | S2 | S3 | L1 | R1 | W1 | cəmi |
|---|---|---|---|---|---|---|---|
| voice | 131 | 18 | 18 | 0 | 0 | 2 | 169 |
| choice | 13 | 4 | 0 | 91 | 56 | 25 | 189 |
| write | 6 | 3 | 0 | 42 | 0 | 100 | 151 |
| match | 4 | 0 | 5 | 14 | 75 | 3 | 101 |
| two | 0 | 0 | 0 | 0 | 0 | 24 | 24 |
| drag | 0 | 0 | 0 | 3 | 0 | 0 | 3 |
| profile | 0 | 0 | 0 | 3 | 0 | 0 | 3 |

## 2. Bölmələr (dərs + imtahan)

| Bölmə | Köhnə | Hədəf (təxmin) | **V2** | V2 − hədəf |
|---|---|---|---|---|
| U1 (89) | 31 / 20 / 8 / 30 | 27 / 21 / 20 / 21 | **32 / 24 / 17 / 16** | +5 / +3 / −3 / −5 |
| U2 (127) | 25 / 31 / 41 / 30 | 32 / 30 / 38 / 27 | **35 / 29 / 38 / 25** | +3 / −1 / 0 / −2 |
| U3 (127) | 29 / 29 / 20 / 49 | 37 / 30 / 29 / 31 | **38 / 30 / 31 / 28** | +1 / 0 / +2 / −3 |
| U4 (110) | 27 / 31 / 22 / 30 | 32 / 27 / 26 / 25 | **34 / 27 / 26 / 23** | +2 / 0 / 0 / −2 |
| U5 (108) | 31 / 22 / 9 / 46 | 32 / 25 / 26 / 25 | **35 / 25 / 25 / 23** | +3 / 0 / −1 / −2 |
| U6 (79) | 26 / 14 / 10 / 29 | 25 / 17 / 18 / 19 | **28 / 19 / 16 / 16** | +3 / +2 / −2 / −3 |

- U2–U6 hədəfdən ən çox ±3 fərqlənir.
- U1 ±5 fərqlənir: danışıq +5, oxu −5 (səbəbi §8-də).
- Hər bölmədə danışıq hədəfdən yuxarı, oxu isə aşağıdır.

## 3. Dərs günləri (yalnız dərs tapşırıqları, 48 gün)

| Gün | Tapşırıq | Köhnə | V2 | Köhnədə olmayan | V2-də olmayan |
|---|---|---|---|---|---|
| u1_d1 | 10 | 4 / 4 / 1 / 1 | 5 / 4 / 1 / 0 | — | oxu (Q12, bilərəkdən) |
| u1_d2 | 7 | 3 / 1 / 0 / 3 | 3 / 2 / 1 / 1 | dinləmə | — |
| u1_d3 | 10 | 3 / 3 / 1 / 3 | 3 / 3 / 2 / 2 | — | — |
| u1_d4 | 9 | 4 / 1 / 1 / 3 | 4 / 2 / 1 / 2 | — | — |
| u1_d5 | 10 | 3 / 2 / 1 / 4 | 3 / 2 / 3 / 2 | — | — |
| u1_d6 | 10 | 4 / 2 / 0 / 4 | 4 / 2 / 2 / 2 | dinləmə | — |
| u1_d7 | 8 | 3 / 1 / 2 / 2 | 3 / 2 / 2 / 1 | — | — |
| u1_d8 | 11 | 3 / 2 / 1 / 5 | 3 / 3 / 2 / 3 | — | — |
| u2_d1 | 16 | 4 / 3 / 4 / 5 | 5 / 4 / 4 / 3 | — | — |
| u2_d2 | 10 | 2 / 3 / 3 / 2 | 2 / 3 / 3 / 2 | — | — |
| u2_d3 | 18 | 3 / 1 / 11 / 3 | 7 / 2 / 9 / 0 | — | **oxu** |
| u2_d4 | 11 | 2 / 3 / 3 / 3 | 4 / 2 / 3 / 2 | — | — |
| u2_d5 | 12 | 3 / 5 / 1 / 3 | 4 / 3 / 2 / 3 | — | — |
| u2_d6 | 12 | 2 / 5 / 1 / 4 | 2 / 3 / 3 / 4 | — | — |
| u2_d7 | 21 | 3 / 4 / 10 / 4 | 4 / 5 / 6 / 6 | — | — |
| u2_d8 | 12 | 3 / 3 / 3 / 3 | 3 / 4 / 3 / 2 | — | — |
| u3_d1 | 11 | 3 / 3 / 1 / 4 | 4 / 3 / 2 / 2 | — | — |
| u3_d2 | 21 | 5 / 2 / 7 / 7 | 6 / 5 / 7 / 3 | — | — |
| u3_d3 | 21 | 4 / 5 / 2 / 10 | 5 / 4 / 6 / 6 | — | — |
| u3_d4 | 11 | 3 / 3 / 0 / 5 | 4 / 3 / 2 / 2 | dinləmə | — |
| u3_d5 | 17 | 3 / 4 / 2 / 8 | 5 / 4 / 3 / 5 | — | — |
| u3_d6 | 10 | 2 / 4 / 1 / 3 | 3 / 3 / 2 / 2 | — | — |
| u3_d7 | 11 | 3 / 2 / 2 / 4 | 3 / 3 / 3 / 2 | — | — |
| u3_d8 | 12 | 3 / 2 / 3 / 4 | 4 / 2 / 3 / 3 | — | — |
| u4_d1 | 11 | 3 / 3 / 2 / 3 | 3 / 2 / 3 / 3 | — | — |
| u4_d2 | 20 | 6 / 6 / 3 / 5 | 6 / 5 / 5 / 4 | — | — |
| u4_d3 | 9 | 2 / 2 / 3 / 2 | 2 / 2 / 3 / 2 | — | — |
| u4_d4 | 11 | 3 / 3 / 2 / 3 | 3 / 3 / 2 / 3 | — | — |
| u4_d5 | 11 | 2 / 5 / 1 / 3 | 4 / 4 / 1 / 2 | — | — |
| u4_d6 | 13 | 2 / 4 / 4 / 3 | 4 / 3 / 4 / 2 | — | — |
| u4_d7 | 9 | 3 / 2 / 2 / 2 | 3 / 2 / 2 / 2 | — | — |
| u4_d8 | 12 | 3 / 2 / 3 / 4 | 5 / 2 / 3 / 2 | — | — |
| u5_d1 | 15 | 5 / 3 / 1 / 6 | 5 / 4 / 3 / 3 | — | — |
| u5_d2 | 8 | 2 / 2 / 1 / 3 | 3 / 2 / 2 / 1 | — | — |
| u5_d3 | 14 | 5 / 2 / 1 / 6 | 5 / 2 / 4 / 3 | — | — |
| u5_d4 | 15 | 5 / 2 / 1 / 7 | 6 / 3 / 3 / 3 | — | — |
| u5_d5 | 15 | 4 / 2 / 1 / 8 | 4 / 4 / 3 / 4 | — | — |
| u5_d6 | 8 | 2 / 2 / 1 / 3 | 2 / 2 / 2 / 2 | — | — |
| u5_d7 | 8 | 1 / 3 / 1 / 3 | **1** / 3 / 2 / 2 | — | — |
| u5_d8 | 11 | 2 / 3 / 1 / 5 | 3 / 3 / 3 / 2 | — | — |
| u6_d1 | 7 | 3 / 1 / 1 / 2 | 3 / 1 / 2 / 1 | — | — |
| u6_d2 | 6 | 2 / 1 / 1 / 2 | 3 / 1 / 2 / 0 | — | **oxu** |
| u6_d3 | 8 | 2 / 1 / 1 / 4 | 2 / 2 / 2 / 2 | — | — |
| u6_d4 | 7 | 4 / 1 / 1 / 1 | 4 / 1 / 1 / 1 | — | — |
| u6_d5 | 9 | 3 / 1 / 1 / 4 | 3 / 2 / 2 / 2 | — | — |
| u6_d6 | 8 | 3 / 1 / 1 / 3 | 3 / 2 / 1 / 2 | — | — |
| u6_d7 | 8 | 0 / 4 / 1 / 3 | **1** / 3 / 1 / 3 | danışıq | — |
| u6_d8 | 11 | 4 / 2 / 1 / 4 | 4 / 3 / 2 / 2 | — | — |

- Dörd bacarığın hamısı olan günlər: köhnədə 44/48, V2-də 45/48.
- V2-də bir bacarığı olmayan günlər: u1_d1 (Q12-yə görə bilərəkdən), u2_d3 (oxu yoxdur; hərf və rəqəm günüdür) və u6_d2 (oxu yoxdur, 6 tapşırıq).
- Kataloq "dərsdə ≥2 danışıq" istəyir. u5_d7 və u6_d7-də 1 danışıq var. Köhnədə də bu günlərdə danışıq az idi: 1 və 0.
- Q3-ə görə bir ekran dərs gününün ≤30%-ni tutmalıdır. 48 günün 17-sində bu keçilir. Çoxu kiçik günlərdir, məsələn 7 tapşırıqda 3 = 43%. Ən böyükləri:
  - u2_d3: L1 9/18 (hərf və rəqəm istisnası).
  - u3_d2: L1 7/21.

## 4. Dərs hissələri (79 hissə)

| | Köhnə | V2 |
|---|---|---|
| ≥1 istehsal (danışıq və ya yazı) + ≥1 anlama (dinləmə və ya oxu) | 78 | **79** |
| 4 bacarığın hamısı | 56 | **69** |
| Bir bacarıq hissənin >50%-ni tutur | 8 | **1** |

## 5. İmtahan (85)

| Bölmə | Köhnə | V2 |
|---|---|---|
| U1 (14) | 4 / 4 / 1 / 5 | 4 / 4 / 3 / 3 |
| U2 (15) | 3 / 4 / 5 / 3 | 4 / 3 / 5 / 3 |
| U3 (13) | 3 / 4 / 2 / 4 | 4 / 3 / 3 / 3 |
| U4 (14) | 3 / 4 / 2 / 5 | 4 / 4 / 3 / 3 |
| U5 (14) | 5 / 3 / 1 / 5 | 5 / 3 / 3 / 3 |
| U6 (15) | 5 / 2 / 2 / 6 | 5 / 4 / 3 / 3 |
| **Cəmi** | 23 / 21 / 13 / 28 | **26 / 21 / 20 / 18** |

- Hədəf: hər bacarıq ~18–24 (təxmin). Danışıq 26 ilə yuxarıdadır, qalanları hədəf daxilindədir.
- İmtahanda Mini dialoq 3-dür. Qaralamanı düzəlt və Düzəlt 0-dır, bu qaydaya uyğundur.

## 6. Pool (159)

| Bölmə | Köhnə | V2 | V2-də oxu payı | Yazılı əkiz |
|---|---|---|---|---|
| U1 (24) | 0 / 0 / 6 / 18 | 5 / 10 / 6 / 3 | 12% | 5 |
| U2 (32) | 0 / 2 / 11 / 19 | 7 / 11 / 11 / 3 | 9% | 7 |
| U3 (25) | 0 / 0 / 5 / 20 | 4 / 10 / 7 / 4 | 16% | 4 |
| U4 (25) | 0 / 0 / 4 / 21 | 5 / 11 / 6 / 3 | 12% | 5 |
| U5 (27) | 0 / 0 / 0 / 27 | 5 / 13 / 6 / 3 | 11% | 5 |
| U6 (26) | 0 / 1 / 2 / 23 | 5 / 12 / 6 / 3 | 12% | 5 |
| **Cəmi** | 0 / 3 / 28 / 128 | **31 / 67 / 42 / 19** | **12%** | 31 |

- Kataloq §9-un hədəfi (təxmin): danışıq ~19 / yazı ~65 / dinləmə ~40 / oxu ~35. Yazı və dinləmə hədəfə uyğundur. Danışıq +12, oxu −16 fərqlənir. Oxu payı ≤25% qaydasına uyğundur.
- Pool-dakı 31 danışıq tapşırığının hamısının yazılı əkizi var. Q1 "xeyr" olarsa bunlar Yaz-a keçməlidir (kataloq §9).

Kurs + pool birlikdə (799 tapşırıq):

| | danışıq | yazı | dinləmə | oxu |
|---|---|---|---|---|
| Köhnə | 169 (21%) | 150 (19%) | 138 (17%) | 342 (43%) |
| V2 | 232 (29%) | 222 (28%) | 195 (24%) | 150 (19%) |

## 7. Review (555 dərs tapşırığı, imtahanda review yoxdur)

| | danışıq | yazı | dinləmə | oxu | cəmi |
|---|---|---|---|---|---|
| Köhnə review, bacarığa görə | 146 | 126 | 97 | 186 | 555 |
| **Bu gün** gündəlik təkrara düşənlər (`reviewSession.ts:28` voice-u çıxarır) | 0 | 126 | 97 | 186 | 409 |
| V2 review variantı (ekran əsas tapşırıqla eynidir) | 176 | 133 | 133 | 113 | 555 |
| V2 gündəlik təkrar, Q1 "bəli" (danışıq → yazılı əkiz) | 0 | 309 | 133 | 113 | 555 |
| V2 gündəlik təkrar, Q1 "xeyr" (bu günkü kimi) | 0 | 133 | 133 | 113 | 379 |

- 555 tapşırığın hamısında review_variant var. 176 danışıq tapşırığının hamısında yazılı əkiz var.
- Gündəlik təkrarda danışıq hər iki halda 0 olur. Bu, kodun bu günkü qaydasıdır, dəyişmir.

## 8. Niyə hədəfdən fərqlidir (verifier jurnalları `map/verify/u1..u6.md`)

- **Danışıq +16.** Kataloq hədəfi köhnə voice tapşırıqlarının bir qisminin başqa ekrana keçəcəyini fərz edirdi. Verifier-lər hər danışıq sətrini yoxladı: qalanlarda öyrənən özü danışır. Onları köçürmək tədris məqsədini pozardı (qayda 5). Yalnız 2 köhnə voice tapşırığı yazıya keçdi. Üstəlik 34 köhnə choice/match/write tapşırığı danışığa keçdi (öyrənən üz-üzə cavab verir, kataloq §4). Verifier-lər balans üçün 23 tapşırığın ekranını dəyişdi, hamısını anlama ekranına (L1 və ya R1) keçirdi: U1 4, U2 4, U3 4, U4 4, U5 3, U6 4. Bunlar yalnız öyrənənin özü danışmadığı və ya söhbətdə iştirak etmədiyi tapşırıqlardır.
- **Oxu −17.** Köhnə oxunun 37-si dinləməyə keçdi: səs var idisə, kataloq §4-ə görə Dinlə və et olur. 26-sı yazıya keçdi: forma yoxlanırdı (is, am, don't), oxu bunu yoxlaya bilmir. Verifier-lər daha çox oxu yaratmadı. Səbəblər:
  - eyni gündə oxşar R1 təkrarı yaranırdı (U3 d3, d5);
  - ekran limiti keçilirdi (U4 d5_2, U6 d7);
  - forma istehsalı itirdi (U1, U6).
- **U1 ±5.** D1-də yalnız mikrofon və klaviatura var (Q12). Dinləmə 8-dən 17-yə çıxdı, ona görə dinləmə və oxu birlikdə hədəfə çata bilmədi (u1.md).
- Nəticə: hədəf təxmin idi. Xəritə tapşırıqları bir-bir, tədris məqsədinə görə yerləşdirdi.

## 9. Ekranlar və 33 rejim

Ekranlar (dərs + imtahan):

| Ekran | Hədəf (təxmin) | **V2** | Kursda pay | V2 − hədəf | Pool |
|---|---|---|---|---|---|
| S1 Danış | ~121 | **154** | 24% | +33 | 21 |
| S2 Soruş və et | ~32 | **25** | 4% | −7 | 4 |
| S3 Mini dialoq | ~32 | **23** | 4% | −9 | 6 |
| L1 Dinlə və et | ~157 | **153** | 24% | −4 | 42 |
| R1 Oxu və et | ~148 | **131** | 20% | −17 | 19 |
| W1 Yaz | ~150 | **154** | 24% | +4 | 67 |

Heç bir ekran kursun 25%-ni keçmir (Q3, ≤~25%).

Rejimlər (dərs / imtahan / cəmi 640 / pay / pool / hansı bölmələrdə):

| Rejim | Dərs | İmtahan | Cəmi | Pay | Pool | Bölmələr |
|---|---|---|---|---|---|---|
| S1.cavab | 62 | 14 | **76** | 12% | 10 | 1–6 |
| S1.basla | 14 | 1 | 15 | 2% | 5 | 1,2,4,5,6 |
| S1.ozun | 21 | 4 | 25 | 4% | 3 | 1–6 |
| S1.sekil | 11 | 0 | 11 | 2% | 3 | 2,3,4,5 |
| S1.otur | 1 | 0 | 1 | 0% | 0 | 3 |
| S1.duzelt | 0 | 0 | **0** | 0% | 0 | — |
| S1.novbe | 26 | 0 | 26 | 4% | 0 | 1–5 |
| S2.sec | 17 | 3 | 20 | 3% | 2 | 1–5 |
| S2.qeyd | 3 | 1 | 4 | 1% | 2 | 2,3,4 |
| S2.hazirla | 1 | 0 | 1 | 0% | 0 | 6 |
| S3.budaq | 15 | 1 | 16 | 2% | 4 | 1–6 |
| S3.baslat | 3 | 1 | 4 | 1% | 0 | 1,3,5 |
| S3.temir | 2 | 1 | 3 | 0% | 2 | 1,2 |
| S3.duzelis | 0 | 0 | **0** | 0% | 0 | — |
| L1.tap | 65 | 10 | **75** | 12% | 19 | 1–6 |
| L1.kime | 21 | 2 | 23 | 4% | 7 | 1–6 |
| L1.qeyd | 34 | 6 | 40 | 6% | 7 | 1–5 |
| L1.hazirla | 7 | 2 | 9 | 1% | 2 | 1,4,6 |
| L1.qerar | 1 | 0 | 1 | 0% | 0 | 2 |
| L1.ferq | 5 | 0 | 5 | 1% | 7 | 2,4,5 |
| R1.kime | 44 | 6 | 50 | 8% | 7 | 1–6 |
| R1.hara | 34 | 8 | 42 | 7% | 8 | 1–6 |
| R1.son | 12 | 1 | 13 | 2% | 0 | 2,4,5,6 |
| R1.cavabsiz | 23 | 3 | 26 | 4% | 4 | 1–6 |
| R1.detektiv | 0 | 0 | **0** | 0% | 0 | — |
| W1.cavab | 64 | 11 | **75** | 12% | 28 | 1–6 |
| W1.ilk | 14 | 2 | 16 | 2% | 9 | 1–6 |
| W1.sesli | 15 | 3 | 18 | 3% | 11 | 1,2,4,5 |
| W1.iki | 14 | 2 | 16 | 2% | 3 | 1–6 |
| W1.forma | 7 | 2 | 9 | 1% | 2 | 2,3,4 |
| W1.sekil | 9 | 1 | 10 | 2% | 5 | 1,3,4,5 |
| W1.xeber | 1 | 0 | 1 | 0% | 1 | 3 |
| W1.qaralama | 9 | 0 | 9 | 1% | 8 | 3,4,5,6 |

- 33 rejimin 30-u işlənir. Pool-da da yeni rejim yoxdur.
- **Heç işlənməyən 3 rejim:** S1.duzelt (Düzəlt), S3.duzelis (Düzəliş növbəsi), R1.detektiv (Detektiv). Kataloqda Detektiv "əsasən D8-də" yazılıb, amma xəritədə yoxdur.
- **Nadir (1–5 dəfə):** S1.otur 1, S2.hazirla 1, L1.qerar 1, W1.xeber 1, S3.temir 3, S2.qeyd 4, S3.baslat 4, L1.ferq 5.
- **10%-dən çox (Q3 limiti ≤~10%):** S1.cavab 76, L1.tap 75, W1.cavab 75 (hər biri 12%).

## 10. Mini dialoq (S3) — brif 24–32 istəyir

| Bölmə | Dərs | İmtahan | Pool |
|---|---|---|---|
| U1 | 5 | 1 | 1 |
| U2 | 4 | 0 | 1 |
| U3 | 4 | 0 | 0 |
| U4 | 2 | 0 | 1 |
| U5 | 2 | 1 | 1 |
| U6 | 3 | 1 | 2 |
| **Cəmi** | **20** | **3** | **6** |

- Kursda (dərs + imtahan) **23** Mini dialoq var. Köhnədə 11 idi (brif və kataloq §8). Brif 24–32 istəyir: kurs 1 əskikdir, pool ilə birlikdə 29-dur.
- Mənşəyi: 18-i köhnə voice, 5-i köhnə match ("Söhbəti sırala").
- Rejimlər: budaq 16, baslat 4, temir 3, duzelis 0.
- Hər bölmədə ən azı 2 Mini dialoq var (brif: "bütün bölmələrdə").
- Niyə azdır: verifier-lər U2-də 8-dən 4-ə, U3-də 6-dan 4-ə endirdi. Endirilən dialoqlar öyrənənin iştirak etmədiyi söhbətlər idi (sıralama, boşluq), ona görə R1-ə keçdi (u2.md, u3.md).

## 11. Danışıq: 3 rəqəm (kataloq §8)

| | Say | Qeyd |
|---|---|---|
| 1. Planlaşdırılan | **202** (dərs 176 + imtahan 26); pool-da əlavə 31 | xəritədən hesablanıb |
| 2. Proxy ilə yoxlana bilən | 202-yə qədər | Proxy hələ qoşulmayıb (Q2). Telefonda ölçülməyib. |
| 3. Bu gün Expo Go-da | 202-nin hamısı **Yoxlanmadı** | Expo Go-da nitq tanıyıcı yoxdur (`DesignLesson.tsx:1545` şərhi; nəticə "Yoxlanmadı" kimi göstərilir, `DesignLesson.tsx:1262`). |

- Qiymətli danışıq replikası: **225**. S1 və S2 1 replika sayılır (179), S3 2 qiymətli növbədir (EKR-3, 23 dialoq × 2 = 46). Şaxədə öyrənənin əlavə replikası (məs. u3d2b_c13-də “And you?”) ayrıca qiymət deyil, sayılmır. Kataloq ~220–250 gözləyirdi.
- Yazılı alternativdən sonra faktiki danışıq: 202 ilə 0 arasında olacaq. "Yazaraq cavab ver" yazı sayılır. Real rəqəm yalnız telefonda ölçülə bilər.

## 12. Məcburi / məcburi deyil sürüşməsi (Q18)

Kod: `src/utils/designLesson.ts` `lessonTaskIds` (sətir 109–113; required/optional sətir 111–112). `voice` tipli tapşırıq optional olur, qalanları required. `two` tipində hər sahə ayrıca required sayılır.
- Required tapşırıqlar dərsin tamamlanmasını həll edir (`userStore.ts:128` expected).
- Optional tapşırıqlar yalnız "Mükəmməl" bonusunu həll edir: bonus üçün onlar da ilk cəhddə düz olmalıdır (`userStore.ts:185`).
- Bu gün planda tapşırıq sayı yalnız required-ı sayır (`todayPlan.ts:49`).

Hesablamada fərz olunur ki, V2-də danışıq ekranı (S1, S2, S3) indiki voice kimi optional olacaq.

| | Dərs (555) | İmtahan (85) |
|---|---|---|
| Optional (köhnə → V2) | 146 → 176 | 23 → 26 |
| Required → optional (danışığa keçən) | **32** | **3** |
| Optional → required (danışıqdan Yaz-a keçən) | **2** | 0 |
| `two` tapşırıqları (sahə sayı) | 20 (45 sahə), hamısı W1-də qalır | 4 (8 sahə) |

- Required → optional olanlar bölmələrə görə (dərs): U1 1, U2 9, U3 8, U4 6, U5 5, U6 3.
- Optional → required olanlar: U5 1, U6 1.
- 79 hissənin 28-ində məcburi tapşırıq dəsti dəyişir (15 Dek: +a1_en_b5_d7, EKR-4c).
- Təsir:
  - 32 + 3 tapşırıq artıq tamamlanma üçün lazım olmur.
  - Bu tapşırıqlar Expo Go-da yoxlanmadığı üçün həmin dərslərdə "Mükəmməl" bonusu bu gün də alınmır (`userStore.ts:185`).
- Bu sənəd bu qaydanı dəyişmir, qərar sahibindədir.

## 13. Məşq vaxtına görə (təxmin)

Kataloq §8-in saniyələri: S1 25, S2 40, S3 75, L1 30, R1 30, W1 50. Bu saniyələr telefonda ölçülməyib.

| | danışıq | yazı | dinləmə | oxu | cəmi |
|---|---|---|---|---|---|
| V2, saniyə (dərs + imtahan) | 6550 | 7750 | 4590 | 3930 | ~380 dəq |
| Pay | 29% | 34% | 20% | 17% | |

- Köhnə ekranlar üçün saniyə təxmini yoxdur, ona görə köhnə ilə müqayisə verilmir.
- Tapşırıq sayına görə yazı 24%-dir, vaxta görə isə 34% (təxmin). Səbəb: Yaz ən uzun ekrandır.
