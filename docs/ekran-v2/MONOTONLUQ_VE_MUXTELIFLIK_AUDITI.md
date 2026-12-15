# Monotonluq və müxtəliflik auditi (köhnə ↔ V2)

Bütün rəqəmlər bu skriptlə hesablanıb: `/tmp/claude-0/s/003599019786/scratchpad/v2/tools_docs/monotonluq.cjs`.
Çıxışlar eyni qovluqdadır: `monotonluq.json`, `monotonluq_extra.json`, `monotonluq_summary.json` və `monotonluq_*.json` (pool, roles, swap, voice70, far, sameen, whos, ctrl, revprod, oldplace).
Mənbələr: köhnə kartlar `audit/tasks.json` (640) və `audit/pools.json` (159), repodan çıxarılıb. V2 xəritəsi `v2/map/out/*.json` (799 sətir) ilə götürülüb. Repo dəyişməyib.
Heç nə telefonda yoxlanmayıb. Bal, XP, bonus, halqa, təkrar intervalları və irəliləmə dəyişmir, burada yalnız təsvir olunur.
`node map/check.cjs all` nəticəsi: 0 xəta, 47 xəbərdarlıq. Kataloqun §7 sərt qaydaları ödənir, bu audit isə daha incə təkrarları axtarır.

---

## 0. Qısa nəticə

| Göstərici | Köhnə | V2 |
|---|---|---|
| Hissədə yan-yana eyni növ (köhnə: kart tipi + bacarıq, V2: ekran + rejim) | 46 cüt | **0** |
| Hissədə ardıcıl 3 eyni növ | 3 | **0** |
| Hissədə orta fərqli növ | 4.8 | **6.5** rejim (4.3 ekran) |
| Gündə orta fərqli növ (48 dərs günü) | 5.5 | **9.1** |
| Review-da istehsal cavabı eyni qalır | 120 / 295 (40.7%) | **37 / 309 (12%)** |
| Pool dərs kartının səsini və ya cavabını təkrarlayır | 33 / 159 | 12 / 159 (ingiliscə üst-üstə düşür) |
| Bir səsin bölmədə payı, ən pis hal (U3, strangerF) | 83.3% | **92.8%**, pisləşib |
| Tərəf-müqabil səsi olmayan tapşırıq | 62 | 245 |

- Ardıcıllıq qaydası tam təmizdir. Qalan risk yan-yana gələn eyni ekranlardır: rejim fərqlidir, amma idarəetmə eynidir (23 cüt, §1).
- Əsas yeni problemlər: U3-də səs demək olar ki bir qadın səsidir (§4). Üç rejim heç işlənmir, üç rejim isə kursun 10%-dən çoxunu tutur (§2). U6-da rejim azdır (§2). 51 review-da situasiya mətni demək olar dəyişmir (§5).
- Hamısı aşağıda ID ilə yazılıb və hər birinə düzəliş təklif olunub (§7).

---

## 1. Ardıcıllıq: köhnə vs yeni

Ölçü vahidi hissədir (85 hissə: 79 dərs hissəsi, 6 imtahan). Sıra `pos` ilə götürülür, `check.cjs` ilə eynidir. "Birbaşa" o deməkdir ki, iki tapşırıq arasında izah kartı yoxdur.

| Ölçü | Köhnə | V2 |
|---|---|---|
| Yan-yana eyni kart tipi (choice, write…) | 73 (44-ü birbaşa) | — |
| Yan-yana eyni tip + bacarıq | 46 (32-si birbaşa) | — |
| Yan-yana eyni ekran + rejim | — | **0** |
| Yan-yana eyni ekran, rejim fərqli (qaydaya uyğundur) | — | 50 (L1 16, W1 15, S1 10, R1 9) |
| …və idarəetmə də eynidir (öyrənən fərqi az hiss edir) | — | **23** (W1 13, S1 10) |
| Ardıcıl 3 eyni növ / ekran | 3 | 0 |
| Ardıcıl 3 mikrofon / 3 klaviatura | — | 0 / 0 |
| Eyni günün hissə sərhədi (31 sərhəd): eyni növ | 9 | 2 eyni rejim, 8 eyni ekran |

Köhnədə ardıcıl 3 eyni növ: `u2d3b_c07–c17–c11` (dinləmə seçimi), `u5d4_c05–c06–c07` və `u5d5_c05–c06–c07` (oxu seçimi). V2-də üçü də pozulub.

**Hissə sərhədində eyni rejim** (hissələr ardıcıl oynanarsa, öyrənən bunu təkrar kimi görəcək):
- `u3d5a_c12 → u3d5b_c03`: hər ikisi L1.kime.
- `u4d4_c15 → u4d4_c09`: hər ikisi S1.cavab.

**Eyni ekran və eyni idarəetmə yan-yana (23 cüt, xəbərdarlıq):**
- W1, klaviatura (13): d1_c03→d1_c04, d1_c09→d1_c10, d6_c09→d6_c10, d7_c08→d7_c10, d8_c07→d8_c09, u2d1b_c11→c12, u3d2b_c03→c05, u3d4_c10→c11, u3d5b_c12→c13, u5d1_c07→c08, u5d4_c07→c08, u5d6_c12→c13, u6d8_c12→c13.
- S1, mikrofon (10): d1_c05→d1_c07a, d2_c06→d2_c09, d4_c08→d4_c11, d5_c04→d5_c11, d6_c11→d6_c07, u3d2b_c15→c09, u3d7_c15→c09, u4d2a_c14→c07, u4d8_c07→c08, u6d6_c02→c04.
- Brif deyir ki, "yalnız personajın və ya şəklin dəyişməsi yeni rejim deyil". S1.cavab→S1.novbe kimi cütlər bu sərhəddədir. Sərt qayda deyil, amma `check-variety.cjs`-ə "eyni idarəetmə yan-yana" xəbərdarlığı əlavə etmək olar.

---

## 2. Müxtəliflik: hissə, gün, bölmə, kurs

| Səviyyə | Köhnə: fərqli növ (tip+bacarıq) | V2: ekran / rejim |
|---|---|---|
| Dərs hissəsi, orta (79) | 4.8 | 4.3 / 6.5 |
| İmtahan hissəsi, orta (6) | 6.2 | — / 9.7 |
| Dərs günü, orta (48) | 5.5 | — / 9.1 |
| Gündə ən az rejim | — | 5 (U6D1, U6D2) |

Brifin hədləri (8–10 tapşırıq: ≥4 ekran, ≥5 rejim; 5–7: ≥3, ≥4) bütün hissələrdə ödənir. Bir rejimin hissədə 2+ dəfə gəldiyi hissə 31/79-dur.

**Bölmələr üzrə**

| Bölmə | Tapşırıq | Köhnə tip / tip+bacarıq / başlıq | V2 ekran / rejim | V2-də ən çox rejim | Köhnədə ən çox növ |
|---|---|---|---|---|---|
| U1 | 89 | 5 / 6 / 55 | 6 / 20 | S1.cavab 10 (11.2%) | voice/speaking 31 (34.8%) |
| U2 | 127 | 5 / 7 / 43 | 6 / 23 | L1.qeyd 20 (15.7%) | voice/speaking 25 (19.7%) |
| U3 | 127 | 5 / 7 / 33 | 6 / 22 | L1.tap 18 (14.2%) | voice/speaking 29 (22.8%) |
| U4 | 110 | 7 / 9 / 33 | 6 / 24 | S1.cavab 16 (14.5%) | voice/speaking 27 (24.5%) |
| U5 | 108 | 6 / 7 / 24 | 6 / 22 | L1.tap 20 (18.5%) | choice/reading 33 (30.6%) |
| U6 | 79 | 5 / 6 / 14 | 6 / **16** | **S1.cavab 19 (24.1%)** | voice/speaking 26 (32.9%) |

**Kurs səviyyəsi (640)**
- 33 rejimdən 30-u işlənir. **Heç işlənməyənlər** (dərsdə də, pool-da da 0): `S1.duzelt`, `S3.duzelis`, `R1.detektiv`. Kataloqda "Detektiv əsasən D8-də" yazılıb, amma heç bir D8-də yoxdur.
- Nadir rejimlər: S1.otur ×1, S2.hazirla ×1, L1.qerar ×1, W1.xeber ×1, S3.temir ×3.
- Kataloqun "bir rejim ≤8–10%" hədəfini 3 rejim keçir: S1.cavab 76 (11.9%), W1.cavab 75 (11.7%), L1.tap 75 (11.7%).
- Ekran payı: heç bir ekran 25%-i keçmir (W1 154, S1 154, L1 153, R1 131, S2 25, S3 23; 15 Dek, EKR-4c-dən sonra).
- Köhnədə ən çox: voice/speaking 169 (26.4%), write/writing 123 (19.2%), choice/reading 113 (17.7%), match/reading 101 (15.8%).

**Gün səviyyəsində bir ekran > ceil(30%)**
- U1D1: W1 4/10 və S1 4/10. Kataloq §7-nin U1 D1 istisnasıdır (≤5), pozuntu deyil.
- U2D3: L1 9/18 (50%). Hər hissədə 3/6 L1 var, bu hərf istisnasına (≤50%) uyğundur, amma gün boyu dinləmənin yarısı bir ekrandır. Brif istisnada 40% deyir.

**Pozuntular / zəif yerlər**
- **U6 rejim azlığı.** U6-da 16 rejim var, S1.cavab bölmənin 24.1%-ni tutur. U6D1-də 7 tapşırıqdan 3-ü S1.cavabdır (`u6d1_c02`, `c06`, `c11`), gün cəmi 5 rejimdir. U6D2 də 5 rejimdir (`u6d2_c05`, `c09` S1.cavab).
  - Düzəliş: `u6d1_c11` → S1.ozun və ya S3.budaq (nəzakətli imtina üçün kiçik söhbət). `u6d2_c09` → S2.sec (zövqü soruş və seç). U6 D8-ə R1.detektiv əlavə etmək olar.
- **İşlənməyən rejimlər.** `R1.detektiv` üçün namizəd D8-lərin R1.kime / R1.hara tapşırıqlarıdır. Ən az biri, məsələn U4 və ya U5-in D8-ində. `S1.duzelt` və `S3.duzelis` ya 1–2 tapşırığa verilməli, ya da kataloqdan çıxarılmalıdır (`ACIQ_SUALLAR_VE_QERARLAR.md` EKR-1).
- **10%-dən çox rejimlər.** S1.cavab, W1.cavab, L1.tap. Hər birindən ~10–15 tapşırığı (təxmin) qonşu rejimə köçürmək olar: S1.cavab→S1.ozun/S1.sekil, W1.cavab→W1.sesli/W1.sekil, L1.tap→L1.hazirla/L1.qerar. Köçürmədə bacarıq dəyişmir.
- **U2D3.** `a1_en_b2_d3b` üçün kataloqda artıq düzəliş yazılıb (2 dinləmə → Yaz və ya Oxu). Onu tətbiq etmək günü 9/18-dən aşağı salar.

---

## 3. Təkrarlanan situasiya, yer və səhnə

Üsul: `situation_az` mətni sözlərə bölünür, ümumi sözlər atılır, hər söz 5 hərfə qədər kəsilir. Sonra Jaccard oxşarlığı hesablanır. Eşik **0.5**-dir, bunu mən seçmişəm. Eyni gün və qonşu gün müqayisə olunur. Köhnə üçün eyni üsul köhnə `prompt` mətninə tətbiq olunur. Diqqət: bu üsul eyni süjetin başqa sözlərlə yazıldığı halı tutmur, bunun üçün §3.3 ayrıca yoxlamadır.

| Ölçü | Köhnə | V2 |
|---|---|---|
| Oxşar situasiya cütü (≥0.5, eyni/qonşu gün) | 112 (54-ü eyni gündə) | 36 (25-i eyni gündə, 21-i eyni rejim) |
| Yer tanınmayan situasiya | 391 | 259 |
| Eyni yer ≥3 ardıcıl gündə (hər gündə ≥25%) | 1 (hostel U3D2–D5) | 3 |

### 3.1 Oxşar situasiya cütləri (V2)

**A — mətn tam eynidir, rejim eynidir (pozuntu)**
- `u2d3b_c03` ~ `u2d3c_c03` (1.0, S1.novbe): "Kursda hərf oyunu… Əvvəl yoldaşını dinlə, sonra öz kartını de." Eyni günün iki hissəsindədir, review-ları da eyni mətnlə gəlir. Düzəliş: `u2d3c_c03` başqa yerə keçsin, məsələn, "Avtobusda dost oyunu: telefon nömrəsindəki hərfləri deyirsiniz". Səs dəyişmir.

**B — ≥0.6 və eyni rejim (pozuntu)**

| Cüt | Oxşarlıq | Rejim | Düzəliş |
|---|---|---|---|
| u2d7b_c11 ~ u2d8_c10 | 0.6 | W1.forma | u2d8_c10-u D8 ssenarisinə bağla (məs. "dil klubuna yazılış"). |
| u2d8_c08 ~ u2x_c15 | 0.69 | imtahan | İmtahanda qəbul olunur. Yer və ya adam dəyişərsə daha yaxşıdır. |
| u3d2a_c09 ~ u3d3b_c17 | 0.64 | L1 | u3d3b_c17-ni "tur avtobusunda bələdçi" kimi yaz. |
| u3d3a_c13 ~ u3d3b_c15 | 0.67 | R1 | Hər ikisi "kartda 2 boş sahə" şablonudur. Birinə başqa obyekt ver (vizit kartı → qonaq siyahısı). |
| u3d3a_c07 ~ u3d3b_c13 | 0.71 | R1.kime | Eyni gündə "qonaqlar özləri haqqında qeyd yazıb" iki dəfə gəlir. Birini R1.son-a keçir və ya obyekti dəyiş. |
| u3d7_c03 ~ u3d7_c16 | 0.7 | eyni | "Dil mübadiləsi masası, hansı kart lazımdır" iki dəfə gəlir. u3d7_c16-nı başqa yerə keçir (məs. onlayn dərs). |
| u4d2a_c15 ~ u4d2b_c05 | 0.67 | L1.qeyd | "Albomuna yazı yazır, kömək edirsən" təkrarlanır. u4d2b_c05 → "ad günü üçün qonaq kartları". |

**C — 0.5–0.6, eyni rejim (zəif, düzəltmək tövsiyə olunur):** u2d3a_c06~u2d3b_c15 (otel televizoru, iki dəfə), u2d7a_c05~u2d7b_c05 (dolab kodu), u3d2a_c07~u3d2b_c09 (bayraq oyunu), u3d3a_c14~u3d3a_c11, u3d4_c15~u3d4_c10, u4d2a_c05~u4d3_c13, u4d2b_c16~u4d3_c16, u5d1_c06~u5d1_c25, u5d3_c04~u5d4_c03, u5d5_c09~u5d5_c23. İmtahan cütləri qəbul oluna bilər: u2d8_c12~u2x_c11, u5d8_c07~u5x_c12, u5d8_c12~u5x_c06.
- Düzəliş qaydası: ikinci tapşırıqda yer və ya adam dəyişir. Yalnız Azərbaycanca mətn dəyişir, səs xərci yoxdur.

**D — oxşar mətn, amma fərqli rejim (pozuntu deyil):** 15 cüt (`monotonluq_extra.json` → `simTier`).

**2–3 gün aralı demək olar eyni situasiya (≥0.7):** `u4d2a_c14` ~ `u4d4_c15` (0.75, S1.cavab): "…sənin telefonundakı şəklə baxır. Şəkildəki qadın sənin anandır." Düzəliş: u4d4_c15 (D4 "Bu sənin anandır?") sual polyarlığına keçsin, məsələn şəkildə xala olsun və cavab "No, …" olsun. Mövcud "Is this your mother?" sətri işlənə bilər. Bunun öyrədildiyi checker ilə yoxlanmalıdır.

### 3.2 Yer təkrarı

Eyni yer ≥3 ardıcıl gündə, hər gündə ≥25% pay ilə:

| Yer | Günlər | Gündəki pay |
|---|---|---|
| hostel | U3D2–D5 (köhnədə də var) | 28.6 / 52.4 / 72.7 / 35.3% |
| kurs | U1D2–D4 | 85.7 / 30 / 55.6% |
| kafe | U1D5–D7 | 30 / 30 / 25% |

- Bir gündə bir yerin ≥50% olması 20 gündə var (məs. U3D1 klub 11/11, U2D2 kurs 10/10, U1D8 ziyafət 10/11). Bu, "dərsdə əlaqəli hadisə xətti" (brif) üçün yaxşıdır, ona görə pozuntu sayılmır.
- Pozuntu kimi qeyd olunan ən ağır hal U3 hostel zolağıdır: 4 gün ardıcıl. Düzəliş: U3D4-də (72.7%) 3–4 tapşırığı hava limanı / tur avtobusu / dil klubuna keçir. Bu artıq U3 mövzusundadır (sual 4).
- U1D2–D4 kurs zolağı U1 üçün təbiidir ("kursa gəldin"), amma D3-ün ziyafəti onu qırır. Saxlamaq olar.

### 3.3 Eyni ingiliscə süjet (mətn fərqli, səs və ya ekran mətni eyni)

Qonşu günlərdə eyni rejim və eyni tərəf-müqabil sətirləri / ekran mətni olan cütlər 10-dur. Ciddi olanı U4-dəki "Who's this?" klasteridir: U4-də 11 tapşırıqda tərəf-müqabil sətri və ya ekran mətni "Who's this?"-dır:
u4d1_c10 (R1.cavabsiz), u4d1_c12 (W1.cavab), u4d2a_c05 (W1.cavab), u4d2a_c14, u4d2a_c12, u4d2b_c17 (S1.cavab), u4d3_c09, u4d3_c15 (S1.cavab), u4d5_c11 (R1.kime), u4d8_c04, u4d8_c14 (S1.cavab).
- "Who's this?" U4-ün hədəf ifadəsidir, təkrar pedaqojidir. Amma `u4d2a_c14`, `u4d2b_c17`, `u4d3_c15`-də həm səs ("Who's this?" + "Oh, nice!"), həm rejim (S1.cavab) eynidir.
- Düzəliş: u4d2b_c17 → S1.novbe (əvvəl Lamir öz şəklini təqdim edir). u4d3_c15 → S1.sekil (öyrənən özü başlayır: "This is my…"). Yeni səs lazım deyil.
- Qalan cütlər tək söz etiketləridir ("hello", "hi", "email", "country"), pozuntu deyil.
- Doğrulayıcılar (`map/verify/u1, u2, u3, u6.md`, "Qonşu günlərdə eyni situasiya" bölmələri) bir neçə belə təkrarı əvvəlcədən düzəldib (məs. u6d1_c10 / u6d2_c10 "Lamir içki alacaq"). Yuxarıdakılar düzəlişdən sonra qalanlardır.

### 3.4 Səhnə və vizual şablon

- `visual` sahəsindən skriptin çıxardığı səhnə adı 25-dir (bəziləri yalnız bir dəfə işlənən U2 söz fonlarıdır). `DrawnScene room` 22 tapşırıqda işlənir, hamısı U5-dədir.
- Yan-yana eyni səhnə 13 cütdə var: U2 bus-stop 2 (u2d1b_c03→c07, c10→c11). U5 room 10: u5d3_c04→c06→c08→c09, u5d3_c21→c23, u5d4_c03→c04, u5d4_c23→c24, u5d8_c11→c12, u5x_c04→c05→c06→c07. U5 shelf 1: u5d5_c08→c09.
  - Rejimlər fərqlidir (L1.tap, R1.hara, S1.sekil), amma öyrənən 4 tapşırıq ardıcıl eyni otağı görür. Brif: "eyni vizual şablonun həddindən artıq təkrarı olmasın".
  - Düzəliş: `DrawnScene`-ə 2–3 otaq variantı əlavə et (mətbəx, dəhliz, ofis masası). Əşyalar da hər tapşırıqda başqa yerdə olsun. U5 exam 4 tapşırığı ardıcıldır, ən azı biri başqa variantda olsun. Kodla çəkilir, yeni şəkil lazım deyil (təxmin).
- İlk komponentə görə vizual şablon ardıcıl ≥3 dəfə: köhnədə 5, V2-də 1 (`u4d2a_c14`, `c07`, `c16`, PhotoCard). Düzəliş: u4d2a_c16 (W1.sekil) çat görünüşündə başlasın, şəkil kiçik.

### 3.5 Personaj qaydası: Tessa U4-dən əvvəl

`characters.ts:33-34`-ə görə Tessa "Bölmə 4-dən" görünür, `PERSONAJ_YADDASI` də ilk çıxışını `u4d1_c03` kimi yazır. Köhnə U1–U3-də Tessa adı 0 dəfə çəkilir (friend səsi adsız 21 dəfə işlənir). V2-də isə 6 situasiyada adla gəlir:
`d8_c04`, `u2d1b_c11`, `u2d1b_c12`, `u2d6_c07`, `u2d7a_c09`, `u2d7a_c15`.
- Düzəliş: adı "dostun" və ya "yeni tanış" ilə əvəz et. Səs (friend) adsız qala bilər, köhnədə də belə idi.

---

## 4. Tərəf-müqabil və səslər

Hər bölmədə ən çox işlənən səs, tərəf-müqabil səsi olan tapşırıqlar arasında (narrator xaric):

| Bölmə | Köhnə | V2 |
|---|---|---|
| U1 | girl 31/73 (42.5%) | girl 25/55 (45.5%) |
| U2 | strangerF 55/115 (47.8%) | strangerF 58/83 (69.9%) |
| U3 | strangerF 95/114 (83.3%) | **strangerF 64/69 (92.8%)** |
| U4 | strangerF 70/96 (72.9%) | strangerF 45/66 (68.2%) |
| U5 | strangerF 67/105 (63.8%) | girl 35/62 (56.5%) |
| U6 | strangerF 41/75 (54.7%) | girl 20/60 (33.3%) |

- Kursda səsi olan tapşırıqlar: köhnə strangerF 344, girl 146, boy 114, friend 74, strangerM 42. V2-də strangerF 221, girl 94, friend 60, boy 54, strangerM 52.
- Səssiz tapşırıq 62-dən 245-ə qalxıb. Səbəb budur ki, R1 və W1 mesaj ekranlarıdır. Dinləmə tapşırıqları artdığı üçün ümumi dinləmə azalmır (bacarıq sayları üçün bax BACARIQ_BALANSI_V2.md).
- Eyni əsas səs ardıcıl ≥4 tapşırıqda: köhnədə 17 yer, V2-də 4 yer. Dördü də strangerF-dir: u2d3a_c06–c08–c13–c12, u2d3b_c03–c05–c07–c17, u2x_c06–c09, u4d6_c09–c10–profile–c11.

**Pozuntu — U3-də bir səs.** U3-də (və U2-də 69.9%) "yeni tanış", "qonaq", "işçi" demək olar həmişə strangerF-dir. Öyrənən U3 boyu eyni qadın səsini eşidir.
- Pulsuz dəyişmə yoxdur: U2–U3-də strangerF sətirlərinin strangerM-də hazır səsi yoxdur (`monotonluq_swap.json`: U2 0, U3 0).
- U3-də payı ≤70%-ə endirmək üçün 16 tapşırıq strangerM-ə keçməli, bu da **20 yeni strangerM sətri** deməkdir. Ən az sətirli tapşırıqlar seçilib: u3d1_c03, u3d1_c07, u3d1_c12, u3d1_c14, u3d2a_c03, u3d2a_c14, u3d2b_c07, u3d2b_c14, u3d4_c03, u3d5a_c12, u3d8_c03, u3d8_c05, u3d8_c10, u3x_c03, u3x_c04, u3x_c11.
- Situasiyada adsız qadın → adsız kişi olur. 70% hədəfi mənim təklifimdir (təxmin, sual 2).

**Adlı personaj bir günü doldurur** (gündəki situasiyaların >60%-də eyni ad var):

| Gün | Tapşırıq | İlora | Lamir | Tessa |
|---|---|---|---|---|
| U1D7 | 8 | 0 | 6 | 0 |
| U4D1 | 11 | 1 | 2 | 7 |
| U4D8 | 12 | 0 | 1 | 11 |
| U5D1 | 15 | 10 | 4 | 7 |
| U5D3 | 14 | 12 | 5 | 3 |
| U6D1 | 7 | 5 | 2 | 4 |
| U6D6 | 8 | 6 | 2 | 1 |
| U6D8 | 11 | 1 | 1 | 7 |

- U4D8 (Tessa 11/12) ən ağır haldır. Gün "Tessanın rəfiqəsi" ilə video zəngdir, amma ad hər situasiyadadır. Düzəliş: 3–4 tapşırıqda Tessanı situasiyadan çıxar ("rəfiqə", "qonşu", "kurs yoldaşı"). Səs dəyişmir, çünki çoxu strangerF/friend səsidir.
- U5D3 (İlora 12/14): gün "İloranın evində" keçir, bu süjetdir. Saxlamaq olar, amma Lamir və Tessa ilə bölüşmək daha canlı olar (sual 3).

---

## 5. Review variantları

555 dərs tapşırığının hamısında review variantı var (imtahanlarda yoxdur). Müqayisə ingiliscə məzmunla (qəbul olunan cavablar, tərəf-müqabil sətirləri, ekrandakı ingiliscə) və situasiya mətninin oxşarlığı ilə aparılır. `change` sahəsi açar sözlərlə oxunur, ona görə ölçülərin sayı təxminidir.

| Ölçü | Köhnə review | V2 review |
|---|---|---|
| İstehsal (yazı/danışıq) cavabı tam eyni | 120 / 295 (40.7%) | 37 / 309 (12%) |
| Bütün tapşırıqlarda cavab eyni | 178 / 555 | 41 / 555 |
| Səs mətni eyni | 37 | — |
| Bütün ingiliscə tam eyni (səs + ekran + cavab) | — | **17** |
| Situasiya mətni oxşar (≥0.5) | 212 | 229 |
| `change`: adam / yer / fakt / polyarlıq / kanal | — | 426 / 409 / 414 / 47 / 47 |
| Yalnız 1 ölçü dəyişir | — | 35 |

Nəticə: ingiliscə məzmun xeyli dəyişir, amma Azərbaycanca situasiya mətni köhnədə olduğu qədər oxşar qalır. Polyarlıq (bəli ↔ xeyr) və kanal yalnız 47 review-da dəyişir. Brif isə "müsbət cavab mənfi ilə dəyişsin" deyir.

**A — ingiliscə tam eynidir, əzbər cavab işləyir (17, pozuntu: brif "hazır cavabın əzbərlənməsinin qarşısı alınsın")**

| ID | Rejim | Nə dəyişib |
|---|---|---|
| d1_c04 | W1.ilk | yer: yeni tanışın çatı → kursun qrup çatı |
| d3_c11 | S1.cavab | adam və yer |
| d4_c05 | L1.kime | yer; hədəf adam (səslər eyni) |
| d4_c08 | S1.novbe | adam |
| d4_c09 | W1.sesli | adam |
| d7_c08 | W1.cavab | adam; emojilər |
| d8_c05 | L1.kime | yer, əşya |
| u2d6_c12 | W1.forma | yer, sahə sırası |
| u4d2a_c14 | S1.cavab | adam və yer |
| u4d2a_c16 | W1.sekil | yer və adamlar |
| u4d2a_c09 | R1.kime | adam, sıra |
| u4d2a_c12 | S1.cavab | adam və kanal |
| u4d2b_c05 | L1.qeyd | adam və kanal |
| u5d1_c03 | L1.tap | adam, yer, düzülüş |
| u5d1_c26 | L1.qeyd | adam, yer |
| u5d8_c09 | L1.kime | yer, adam |
| u6d2_c05 | S1.cavab | adam, yer, içki (səs və cavab eyni) |

- U1-də söz azdır (d1_c04, d3_c11, d4_c08, d4_c09). Orada eyni cavab qəbul oluna bilər, bu kataloq §9-un "1 gün: eyni funksiya, başqa adam" pilləsidir.
- U2–U6 sətirlərində düzəliş belədir: bir fakt dəyişsin (əşya, rəqəm, polyarlıq), mümkün olduqca mövcud səslə. Məs. u4d2a_c14: ana → bacı. u6d2_c05: "çay"a uyğun cavab. u5d8_c09: şarj → açar.

**B — ingiliscə dəyişir, amma situasiya mətni demək olar eynidir (oxşarlıq ≥0.75; 51, zəif)**
d3_c04, d3_c08, d5_c06, d7_c10, d8_c03, u2d1a_c11, u2d2_c10, u2d3a_c04, u2d3a_c06, u2d3a_c13, u2d3b_c03, u2d3c_c03, u2d3c_c05, u2d3c_c09, u2d5_c11, u2d7a_c14, u2d7a_c11, u2d7a_c13, u2d7b_c05, u3d2b_c16, u3d4_c11, u3d5a_c12, u3d5b_c04, u3d8_c03, u3d8_c07, u4d1_c16, u4d2b_c16, u4d3_c03, u4d3_c13, u4d3_c16, u4d4_c07, u4d6_c17, u4d6_c07, u4d7_c07, u4d7_c14, u4d8_c06, u4d8_c08, u4d8_c11, u4d8_c13, u5d1_c07, u5d3_c02, u5d4_c27, u5d5_c09, u5d5_c27, u5d6_c06, u5d7_c06, u5d7_c10, u5d7_c11, u5d8_c12, u6d3_c09, u6d7_c09.
- Ən çox R1.kime / R1.cavabsiz / L1.qeyd rejimlərindədir. Mətn 100% eyni olanlar: u2d3a_c13, u2d3b_c03, u2d3c_c03, u4d8_c11.
- Düzəliş: review-un `situation_az`-ında yer və ya adam dəyişsin (məs. "Axşam" → "Səhər" kifayət deyil, "dost qrupu" → "iş çatı" olsun). Bu yalnız Azərbaycanca mətndir, səs xərci yoxdur.

**C — yalnız 1 ölçü dəyişir (18, məlumat üçün):** d8_c04, u2d4_c16, u2d5_c12, u2d7b_c11, u2d7b_c13, u2d7b_c16, u3d1_c03, u3d8_c12, u4d3_c05, u4d5_c10, u4d6_c12, u4d6_c13, u4d6_c14, u4d8_c04, u4d8_c09, u5d7_c03, u5d7_c05, u5d8_c03. Kataloq "ən az biri dəyişir" deyir, ona görə qaydaya uyğundur.

Qeyd: xəritədə hər tapşırığın bir review variantı var. Kataloq §9-un 1/3/7/14/30 pilləkəni bir neçə versiya istəyir. Pilləkən olmasa, öyrənən hər dəfə eyni review-u görəcək (sual 5).

---

## 6. Pool dərsi təkrarlayırmı?

Hər pool sətri öz dərsinin (`lesson`) əsas və review versiyaları ilə müqayisə olunub.

| Ölçü | Köhnə | V2 |
|---|---|---|
| Pool dərs kartının səsini və ya cavabını təkrarlayır | 33 / 159 | — |
| Pool eyni rejimdə eyni tərəf-müqabil sətrini / ekran mətnini / cavabları işlədir | — | 11 |
| ≥2 güclü üst-üstə düşmə (cavab, səs, ekran mətni, situasiya ≥0.5) | — | 4 |
| Pool-da işlənən rejim | — | 24 (ən çox W1.cavab 28, 17.6%) |

**Güclü təkrar (eyni sual və eyni gözlənilən cavab), pozuntu:**

| Pool | Dərs tapşırığı | Nə eynidir | Düzəliş |
|---|---|---|---|
| d3_p1 | d3_c10 review | S2.sec, eyni 3 sətir (Ali/Murad) | Başqa adlar və mövcud başqa tanışlıq səsi. |
| d3_p2 | d3_c11 | "Nice to meet you." → "You too." (pool W1.sesli) | Yazılı əkizə bənzəyir. Pool-da "Nice to meet you" əvəzinə "Hi, I'm …" + ad sualı. |
| d4_p1 | d4_c06 | Lamir, "Hi! How are you?", əhval 😊 | Əhval 😐 / 🙁 olsun (polyarlıq), adam dəyişsin. |
| b2_d2_p2 | u2d2_c12 | eyni nömrə "050 321 45 67? Is that right?" | Nömrədə bir rəqəm səhv olsun → "No, …" (polyarlıq). |
| b4_d4_p2 | u4d4_c09 | "Is this your sister?" → "No, … friend" | Cavab "Yes" olsun və ya başqa qohum. |
| b5_d1_p1 | u5d1_c27 review | "What's this?" → umbrella | Başqa öyrədilmiş əşya. |
| b5_d2_p1 | u5d2_c10 | "Is this your wallet?" → "No, it's Lamir's." | Sahib Tessa olsun və ya "Yes, it is". |
| b6_d6_p2 | u6d6_c11 review | Tessa, "More tea?" → "No, thanks. I'm full." | "Yes, please" variantı və ya başqa yemək. |

**Zəif üst-üstə düşmə (eyni sual, fərqli fakt), qəbul oluna bilər:** b2_d7_p2 (yaş fərqlidir), b3_d7_p1 (cavab tonu fərqlidir), b4_d8_p1 (fakt fərqlidir), u2d3a_c15 (L1.ferq, "E." səsi: fərq məşqinin məqsədi budur).

Eyni dərsin pool-unda eyni rejim ≥3 dəfə: 0.

---

## 7. Bütün pozuntular: ID → düzəliş

| # | Növ | ID | Düzəliş (bal/XP/interval dəyişmir) |
|---|---|---|---|
| 1 | Eyni situasiya, eyni rejim | u2d3c_c03 (u2d3b_c03 ilə) | Situasiyanı başqa yerə keçir. |
| 2 | Oxşar situasiya ≥0.6 | u2d8_c10, u3d3b_c17, u3d3b_c15, u3d3b_c13, u3d7_c16, u4d2b_c05 | §3.1 B cədvəli. |
| 3 | 2 gün aralı eyni situasiya | u4d4_c15 | Polyarlıq ("No, …") və ya başqa qohum. |
| 4 | Eyni süjet + səs + rejim | u4d2b_c17, u4d3_c15 | S1.novbe / S1.sekil. |
| 5 | Hissə sərhədində eyni rejim | u3d5b_c03, u4d4_c09 | u3d5b_c03 → L1.tap. u4d4_c09 → S1.novbe və ya S2.sec. |
| 6 | U6 rejim azlığı | u6d1_c11, u6d2_c09 | S1.ozun / S3.budaq; S2.sec. |
| 7 | İşlənməyən rejimlər | S1.duzelt, S3.duzelis, R1.detektiv | D8-lərə 1–2 tapşırıq ver və ya kataloqdan çıxar (`ACIQ_SUALLAR_VE_QERARLAR.md` EKR-1). |
| 8 | Rejim >10% | S1.cavab, W1.cavab, L1.tap | Hər birindən ~10–15 tapşırıq (təxmin) eyni ekranın başqa rejiminə keçsin. |
| 9 | Gün > 40% bir ekran (hərf istisnası) | U2D3 (L1 9/18) | Kataloqun b2_d3b düzəlişi: 2 dinləmə → Yaz / Oxu. |
| 10 | Yer zolağı | U3D2–D5 hostel (ən çox U3D4) | U3D4-də 3–4 situasiya başqa yerə keçsin. |
| 11 | Vizual şablon | U5 DrawnScene room (u5d3_c04–c09, u5x_c04–c07 və b.) | Otaq variantları, əşya yerləri dəyişsin. |
| 12 | Vizual şablon ≥3 | u4d2a_c16 | Çat görünüşü ilə başlasın. |
| 13 | Tessa U4-dən əvvəl | d8_c04, u2d1b_c11, u2d1b_c12, u2d6_c07, u2d7a_c09, u2d7a_c15 | "dostun" / "yeni tanış". |
| 14 | Bir səs bölməni doldurur | U3: 16 tapşırıq (§4) | 20 yeni strangerM sətri. |
| 15 | Bir ad günü doldurur | U4D8 (Tessa 11/12) | 3–4 situasiyada ad çıxsın. |
| 16 | Review: ingiliscə eyni | §5 A, 17 ID | Fakt / polyarlıq dəyişsin. U1 sətirləri istisna ola bilər. |
| 17 | Review: situasiya eyni | §5 B, 51 ID | Yer və ya adam dəyişsin (yalnız mətn). |
| 18 | Pool dərsi təkrarlayır | d3_p1, d3_p2, d4_p1, b2_d2_p2, b4_d4_p2, b5_d1_p1, b5_d2_p1, b6_d6_p2 | §6 cədvəli. |

Xəbərdarlıq (pozuntu deyil): eyni ekran və eyni idarəetmə yan-yana gələn 23 cüt (§1). Bir dəyişiklikdən sonra `node map/check.cjs all` yenidən 0 xəta verməlidir. Yeni səs və öyrədilməmiş söz yoxlamaları da oradadır.

---

## 8. Metodun sərhədləri

- Situasiya oxşarlığı söz əsaslıdır, mənanı tam tutmur. 0.5 və 0.75 eşiklərini mən seçmişəm.
- Yer siyahısı açar söz lüğətidir (kafe, hostel, kurs…). 259 situasiyada yer tanınmayıb.
- `change` sahəsi sərbəst mətndir, ölçü sayı təxminidir.
- Köhnə "növ" = kart tipi + bacarıq (`choice/listening` ≠ `choice/reading`). Köhnə V1 sənədlərindəki "53 cüt" başqa üsulla (V1 təklif ekranları) sayılıb, birbaşa müqayisə olunmur.
- Hissələrin bir oturuşda ardıcıl oynanıb-oynanmadığı (sərhəd təkrarı üçün) telefonda yoxlanmayıb.
- Öyrənənin monotonluğu necə hiss etdiyi yalnız pilot testdə ölçülə bilər.

## 9. Sahibə suallar

1. İşlənməyən 3 rejim (`S1.duzelt`, `S3.duzelis`, `R1.detektiv`) xəritəyə əlavə olunsun, yoxsa kataloqdan çıxsın? Onda 30 rejim qalır, bu da brifin "30–40" aralığının alt həddidir.
2. U3 üçün 20 yeni strangerM səsi yazılsın, yoxsa qadın səsinin 92.8% payı qəbul olunsun?
3. Bir günün adlı personajla dolması (U4D8 Tessa, U5D3 İlora) süjet kimi saxlanılsın, yoxsa adlar bölüşdürülsün?
4. U3D2–D5 hostel zolağı U3 mövzusu kimi saxlanılsın, yoxsa U3D4 başqa yerlərə açılsın?
5. Bir tapşırığın bir review variantı kifayətdirmi, yoxsa 1/3/7/14/30 pilləkəni üçün ən azı 2 variant (məs. 3-cü gün polyarlıq dəyişən) yazılsın? Bu, 555 review üçün iş həcmini artırır.
6. U1-də ingiliscə eyni qalan review-lar (d1_c04, d3_c11, d4_c08, d4_c09) söz azlığına görə qəbul olunsunmu?
7. "Eyni ekran + eyni idarəetmə yan-yana" (23 cüt) `check-variety.cjs`-də xəbərdarlıq olsun, yoxsa qayda?
8. Kataloqun "rejim ≤8–10%" hədəfi məcburidirmi? Hazırda S1.cavab, W1.cavab və L1.tap bunu keçir.
