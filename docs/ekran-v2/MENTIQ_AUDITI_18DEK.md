# Məntiq auditi — 18 Dek 2026 (sahib: “bütün məntiqsizləri yoxla”)

4 agent oxudu: V2 ekranları (Opus), Bölmə 1–2, 3–4, 5–6 (Sonnet). Fayllar dəyişdirilməyib. ✔ = Claude kodda özü təsdiqlədi; qalanları düzəliş zamanı bir-bir yoxlanılacaq (agent tapıntısı, hələ təsdiqlənməyib). 🔊 = düzəliş yeni səs yazısı tələb edir (səslənən sətir dəyişir); qalanları yalnız mətndir.

## A. Ciddi (öyrənən aydın görür və ya səhv cavab/izah)

| # | Yer | Problem | Təklif |
|---|---|---|---|
| A1 ✔ | L1 d4_c05 (V2), əsas + təkrar | Ofisiant müştəri masasında oturur, ona çay/su verilir; c12-dəki tanışlıqdan əvvəl görünür | Masada Lamir, Nora, İlora (ofisiant çıxır) 🔊 2 qısa sətir |
| A2 ✔ | Dərs 3 d3_c10 ↔ Dərs 4 R1 | Nora Dərs 3-də “I'm Nora. Nice to meet you!” deyir, Dərs 4 məclisində yenə özünü təqdim edir | R1-də Nora artıq tanış kimi (mətn, səslənmir) və ya d3_c10-da başqa ad 🔊 |
| A3 ✔ | U6 u6d2_c07 təkrar (köhnə kart) | “{G} çay sevmir” — İlora başqa yerlərdə çay sevir (u6d2_c03 “Oh, I like tea”, imtahan) | Başqa içki (şirə/süd) — prompt + dialoq 🔊 |
| A4 ✔ | U6 S2 (gözləyən) təkrar | İlora şəkər istəyir — u6d8: “İlora şəkəri sevmir” | İlora “No, I don't.” → şəkərsiz (səs var) |
| A5 ✔ | U6 pool b6_d3_p4 | Tessa bananı “sevir” (səsdə), u6d3_c08-də sevmir | Səsdə banan ↔ başqa meyvə 🔊 |
| A6 ✔ | U5 u5d8_c09 | Tessanın şarj cihazı yoxdur — u5d6_c11-də Tessa şarj cihazını verib | Başqa əşya (qələm) 🔊 (dialoq) |
| A7 | U5 u5d8_c08R | Şarj cihazı “Lamirdə var” — d6-da şarjı bitən Lamir idi | Tessa ilə əvəz (mətn) |
| A8 ✔ | U3 QUESTION_MISTAKES (u3d4_c11, c11R, c12R) | Səhvdə düz cavab həmişə “Are you from Georgia?” — tapşırıq Turkey/Russia/Germany | Hər tapşırığın öz ölkəsi (mətn) |
| A9 ✔ | U3 imtahan u3x_c14 | “I'm from Azerbaijan” deyən sonra gürcüyə “Me too!” deyir | “Really? I live here too!” (söhbəti sırala — səslənir 🔊) |
| A10 ✔ | U2 u2d2_c14 təkrar | İpucu/izah “nömrə çox sürətli **deyildi**”, cavab “More slowly” | “sürətli idi” (mətn) |
| A11 ✔ | U4 Dərs 5 c12, c16 | Tessanın oğlu (Leo) artıq tanınır, sonra “oğlun var?” soruşulur, Tessa “I have a son” deyir yeni kimi | c12: başqa sual; c16: başqa cümlə (c16 yazı) |
| A12 | U6 pool b6_d5_p5 / p5R | Lamir salatı sevmir (özü salat sifariş edir); İlora qəhvəni sevmir (qəhvə sevir) | Başqa yemək/içki 🔊 ola bilər |

## B. Orta

V2: S3 təkrarında ofisiant yenə “yeni” (eyni tapşırığın təkrarı kimi saxlanıb — qərar sizindir); ofisiant S1/S3-də masa arxasında oturur (kod: piştaxta arxasında göstərmək); Nora bir dərsdə 4 rol (məclis, kafe, kurs çatı, idman klubu çatı — c07 təkrarında başqa ad); L1-də heç kim “How are you?” soruşmur (prompt); R1-də qarşındakı qonaqlara “qeyd yazmaq” (MENTIQ L2 — “Kimə nə deyərsən?”); R1 təkrarında məclis bitəndə Nora “How are you?” soruşur.

Bölmə 1–2: d6_c09 köməkçi qıza resepsiya çatında “Excuse me”; d6_c13 “kafedəki ofisiant adını bilmirsən” (Dərs 4-də tanış oldun — başqa kafe); d1_c10 görüşdən əvvəl “Goodbye!” mesajı; u2d6_c05R gedən adamdan e-poçt soruşmaq; d6_c02R/d8_c05 “Dəyməz” iki cavaba uyğun; u2d4_c14 resepsiyaçı soyadı hərf-hərf oxuyur (səbəb yoxdur).

Bölmə 3–4: u3d4_c15R iş yoldaşı millətini soruşur; u3d6_c09 kafedə qarşındakına mesaj yazmaq; u3d2a_c12 “dostun çatda soruşur” — çat və sual yoxdur; Tessa ABŞ-dandır, ailəsi Londonda (qəsdəndirsə qalır); Tessanın anası 50, qardaşı 34.

Bölmə 5–6: u6d1_c08 “qəhvən var” (öyrənən çay seçmiş ola bilər); u6d6_c07 “nənənin plovu” (süfrədə şorba və tort); u6d2_c10 “şirə alıb” sonra “sevirsən?”; u6d3_c10R/c11R banan sevmir → banan istəyir; u6d8_c07R “Are you hungry? → No, thanks.”; u6d8_c11R sabit “Me too!”; u6d4_c08 dərs İloranın evindədir, kart birdən kafe; u6d5_c02 ofisiant “Are you hungry?”; “Kafe işçisi” şəkilsiz kartlarda (ofisiantla qarışa bilər — qərar); u5d2_c03 Tessa kafedə masaları yığışdırır; u5d5_c27 işçi müştəridən öz telefonunu soruşur; b5_d5_p1 satıcı çantanın rəngini soruşur; b5_d8_p3 Tessa öz ağ telefonunu “sənindir?” soruşur; u5d6_c11R ağ çanta Tessanındır, İlora “mənimdir” deyir; u5d4_c08 Tessa “sənin evində” idi (İloranın idi); u5x_c13 pul kisəsi (imtahan — ayrı hekayə ola bilər).

## C. Kiçik

V2: c10 təkrarı “Axşam”, şəkildə gündüz; c10–c11 ardıcıl iki “How are you?”; çat başlığında üzv sayı; U6 “İşçi / Ofisiant / Kafe işçisi” adları; unit1.ts köhnə şərh. Bölmə 1–2: “Mammadova/Hasanova” soyadı; avtobusda “D, seven” yer; mühafizəçi BMW hərf-hərf; nömrə səhv nümunə (u2d2_c13R); məclisdə mesaj (d8_c09); “Qonşun” + sinif şəkli (d2_c03R); 🎤 səsli mesaj “yazdı” (u2d4_c07); “yeni müəllimin sinfə gəlir” (dil səhvi); ipucunda cins (u2d6_c16); prompt rəqəmi verir (u2d7a…). Bölmə 3–4: öyrənənin qohumlarının adları dəyişir; Tessanın qohumlarına Azərbaycan adları; İlora/Lamirin “oğlum/qızım”; yad adam pasport/qonşu haqqında; “adam” → “qız”; “Say that slowly” də düzdür; c13/c17 ikisi də “ilk dəfə”; səbəbsiz hərf/rəqəm tapşırıqları (L16). Bölmə 5–6: “No, thanks. I like milk.” nümunəsi; “It's my table” (kafe); Lamir şənbə səhəri kafedə; “No, thanks. I'm full.” + “Cake, please.” birlikdə; dost “Anything else?” yazır; qırmızı çətir kimindir; fincan şəkli “What's this?”.

## Avtomatik yoxlama təklifi

Personaj faktları cədvəli (kim nəyi sevir/sevmir, kimdə nə var, kim kiminlə tanışdır — hansı dərsdən) və bir yoxlama: dərs sırası ilə gedib zidd fakta qırmızı verir. A3–A7, A11–A12 kimi səhvlər belə tutulur.

---

# 2-ci yoxlama — 18 Dek 2026 (sahib: “Başla, əvvəl ikinci yoxlamanı et”)

**Necə:** bütün kartlar (V2 ekranları, təkrar versiyaları və pool tapşırıqları ilə birlikdə) `scripts/dump-cards.cjs` ilə mətnə çıxarıldı. Hər bölməyə bir müstəqil agent (Sonnet) baxdı və birinci siyahını görmədi. Agentlər dərsləri öyrənənin gözü ilə ardıcıl keçdi, tapıntıları və personaj faktlarını yazdı. Sonra iki agent işlədi:
- Opus: faktları bölmələr arasında müqayisə etdi və hər ziddiyyəti kodda sitatla təsdiqlədi;
- Sonnet: 104 tapıntının hər birini kodda təkzib etməyə çalışdı.

Ciddi tapıntıları Claude özü də kodda yoxladı. Bütün fayllar: `docs/ekran-v2/mentiq2/` (`find1–6.md`, `facts1–6.md`, `verified.md`, `cross.md`).

**Rəqəmlər:**
- Bölmə üzrə 104 tapıntı:
  - 9-u təkzib olundu (1-8, 1-9, 2-11, 2-15, 3-3, 3-9, 5-12, 6-22, 6-24);
  - təxminən 30-u birinci siyahıda artıq var idi;
  - **65-i yenidir: A 1, B 25, C 39.**
- Bölmələr arası müqayisə: **30 ziddiyyət (A 4, B 13, C 13)**, `cross.md`. Bir hissəsi bölmə tapıntıları ilə üst-üstə düşür.

## 2A. Yeni ciddi tapıntılar
- **X-1 (sistem xətası, ən böyüyü).** Bölmə 1–3-də İloranın (`G`) və Lamirin (`B`) üzü və səsi adsız yad adamlar üçün işlənir. Söhbətlərdə `from: 'G'/'B'` olan sətirlərdə avatar (`ChatTimeline`/`TaskScreens` `Avatar who={from}`) və səs həmin personajındır. Bu sətirlərdə təxminən 450 yer var, hamısı səhv deyil. Nəticədə:
  - İlora dost kimi salam verir (d1_c05), sonra “Hi! I'm Ilora” deyib özünü yenidən tanıdır (d3_c02, d3_c09);
  - öyrənənin adını yenə soruşur (d8_c08);
  - Bölmə 2-də kurs müəllimidir (u2d3a_c02, u2d5_c14);
  - Bölmə 3-də bir yerdə “Bakıdanam”, başqa yerdə “Gürcüstandanam / Türkiyədənəm” deyir (X-2);
  - Lamir rus, türk, amerikalı olur (X-3);
  - Bölmə 2-də ikisi bir-biri ilə yeni tanış olur.

  Bu, BIRTALK §15-ə ziddir: “Dostun adını bilirsən — ad soruşan ‘yeni tanış’dır”. **Düzəlişin miqyası sahibin qərarını tələb edir**, çünki yeni səs və proqramın həcmi məsələsi var (aşağıda).
- **X-6.** Lamir qardaşını göstərir (u4d2a_c09), amma imtahanda “I don't have a brother.” deyir (u4x_c14, b4_d5_p3 REVIEW).
- **4-1.** “Bacın yoxdur.” (`unit4/lesson5.ts:161`), halbuki öyrənən Dərs 3-dən bacısı Nigarı göstərir (`lesson3.ts:116`). Claude yoxladı.
- **1-2 (Claude-un öz S3 dəyişikliyindən).** Dərs 4-də ofisiantla “adlarınızı dediniz” (`screens/unit1.ts:225`), Dərs 6-da isə “ofisiant… adını bilmirsən” (`unit1/lesson6.ts:155`).

## 2B. Orta (seçmə; tam siyahı `verified.md` və `cross.md`-dədir)
- **Ailə və yaş rəqəmləri dəyişir:**
  - Tessanın atası 55 ↔ 60;
  - qardaşı 20 ↔ 34, həkim;
  - bacın Lina tələbədir ↔ həkimdir;
  - Tessanın qardaşı haqqında yenidən soruşulur (4-13).
- **Əşyaların rəngi dəyişir:**
  - İloranın fincanı göy ↔ qırmızı;
  - çantan qırmızı / göy / qara;
  - telefon qırmızı ↔ göy.
- **Bölmə 3:**
  - eyni video zəngdə kişi Türkiyədən ↔ Gürcüstandan;
  - “Millətini yaz”, amma cavab eşidilən millətdir;
  - “Sən Tbilisidənsən / Parisdənsən” rol oyunu kimi işarələnməyib.
- **Bölmə 2:**
  - bir dərsdə iki “yeni müəllim” var (Hasanova, Abbasova);
  - dolabın nömrəsi qonşu kartlarda dəyişir;
  - REVIEW-dəki telefon nömrəsi öyrənənin nömrəsi deyil.
- **Bölmə 6:**
  - nənə şorba və tort bişirib, amma İlora plov dadır;
  - pool-da İlora “qəhvəni sevmirəm” deyir, halbuki Dərs 2-də “Me too!” ilə qəhvə sevdiyini bildirib;
  - Lamir şirəni həm sevir, həm sevmir;
  - pool REVIEW-də pizza sevilmir.
- **R21 qrupu (Bölmə 6, 5 tapıntı).** “Sən şirə / alma / su / sendviç istəyirsən” kimi tapşırıqlarda cavab şərtdə verilir, öyrənən sadəcə tərcümə edir. Qırmızı qayda 21-ə görə öyrənən özü seçməlidir.
- **Bölmə 1:**
  - qonşu gah qızdır (Nora / İloranın üzü), gah oğlandır;
  - “Ali” beş fərqli roldadır (sinif yoldaşı, qonşu, qonaq, idman zalı üzvü, ofisiant).

## 2C. Kanon (avtomatik yoxlama üçün təklif — `cross.md` “Canon”)
- **İlora:** Bakıdandır; kurs yoldaşıdır; ofisdə işləyir; çay, qəhvə və banan sevir; şəkəri sevmir (u6d8); ən sevdiyi yemək tortdur. Öyrənənin adını bilir.
- **Lamir:** Bakıdandır; qardaşı və qızı var; 25 yaşındadır; şirə sevir.
- **Tessa:** ABŞ-dandır, Bölmə 4-dən görünür; valideynləri Londondadır; anası 50 yaşında və müəllimdir; atası 55 yaşındadır; qardaşı 20 yaşındadır; oğlu Leo 10 yaşındadır; qəhvə, alma, portağal və pizza sevir; süd və banan sevmir.
- **Öyrənən:** Bakıdandır; qardaşı Elvin, bacısı Nigar/Lina (adlar yoxlanmalıdır, X-12).

Qayda: `G/B/F` sətri kanona zidd ola bilməz. Adsız rol (“Qız”, “Yeni tanış”, “Kurs müəllimi”) `other` olmalıdır.

## Növbəti addım (sahibin qərarı ilə)
1. **Səhvlərin düzəldilməsi:** A, B və C tapıntıları bir dəfəyə. Mətn düzəlişləri yeni səs tələb etmir. Səs lazım olan sətirlər mövcud səslərlə yazılır.
2. **X-1 üçün iki yol var:**
   - (a) yalnız ziddiyyət yaradan sətirlərdə `G/B` → `other`, bu sətirlər yenidən səsləndirilir (strangerF/M). Dəqiq sayı düzəliş planında sətir-sətir çıxarılacaq, hələ sayılmayıb;
   - (b) Bölmə 1–3-də bütün yad adam sətirləri təmizlənir.

   Hər iki yolda səs faylları proqramın içindədir (Bölmə 1–4), ona görə həcm artır və bunun üçün sahibin icazəsi lazımdır (qayda 16).
3. **Avtomatik kanon yoxlaması:** `check-character-facts`.
4. **Düzəlişdən sonra 3-cü yoxlama.** Bu yoxlama iki raund ardıcıl yeni səhv tapmayana qədər təkrarlanır. 2-ci raund 95 yeni tapıntı verdiyi üçün yoxlama hələ “quru” deyil.

---

# Düzəlişlər — 18 Dek 2026 (sahib: “yol düzgündürsə başla”, X-1 üçün b yolu)

- **X-1 həll olundu.** Bölmə 1–3-də İlora və Lamir yalnız dostdur. Yad adamlar `from: 'other'` ilə yazılır və hər sətirdə səs açıq göstərilir: `voice: 'strangerF' | 'strangerM'` (`StrangerVoice`, `voiceRole.ts`). Bir tapşırıqda iki yad adam varsa, fərqli səslə danışır. Köçürülən sətirlər: Bölmə 1 — 34, Bölmə 2 — 89, Bölmə 3 — 152. Tam cədvəl: `mentiq2/fixed1–3.md`.
- **Bölmə 1–6 tapıntıları:** 1-ci və 2-ci yoxlamanın təsdiqlənən bütün tapıntıları düzəldildi. Hər birinin necə düzəldiyi `mentiq2/fixed1–6.md`-dədir. Məzmun yoxlayıcısı (Sonnet) iki dəfə baxdı, nəticə `mentiq2/review.md`-dədir.
- **Yeni yoxlama `scripts/check-character-facts.cjs`.** Bu sətirləri qırmızı göstərir:
  - Bölmə 1–3-də İlora/Lamir adını deyir, adını soruşur, “Nice to meet you” deyir, yaxud Bakıdan olmadığını söyləyir;
  - Tessa Bölmə 1–3-də danışır;
  - sevdiklərində və ailəsində kanona zidd nəsə deyilir.

  Bilinənlər siyahısı yoxdur.
- **Səs:** 275 yeni səs faylı yazıldı: 236-sı tətbiqdə, 39-u yüklənən hissədə. Tətbiqdəki səslər 45.5 MB-dan 44.6 MB-a düşdü, çünki köhnə İlora/Lamir yazıları artıq işlənmir. Fayllar diskdə qalır.
- **Yüklənən səslər:** `REMOTE_AUDIO_BASE` 311fa30d commit-inə çevrildi.
- **Qulaqla yoxlanmalı:** 6 yeni fayl pik səviyyəsinə görə -17.1…-17.9 LUFS-də qaldı: `boy_7ba77c9238`, `strangerF_a000f791a1`, `strangerM_2039153410`, `strangerM_4b243ea96e`, `strangerM_4bded7c1ce`, `strangerM_b14ef303ab`.
- **Qəbul edilmiş qərarlar:**
  - Bölmə 2-də öyrənənin nümunə şəxsi “Nadia Mammadova”dır. Bu yalnız nümunədir, cavab qaydaları öyrənənin öz adını qəbul edir.
  - Tessanın qardaşı 34 yaşındadır və həkimdir. İmtahan testi də bunu tələb edir.
  - Bacın Nigar 30 yaşındadır və həkimdir, qardaşın Elvin 20 yaşındadır.
  - A2 həll olundu (sahib, 18 Dek: “Noranı dəyişərik”): Dərs 3 d3_c10-da yeni tanış artıq “I'm Mina. Nice to meet you!” deyir (strangerF, yeni səs). Nora ilk dəfə Dərs 4 məclisində görünür; şəkil dəyişmədi.
- **Hələ edilməyib:** düzəlişlərdən sonra 3-cü yoxlama.

---

# 3-cü yoxlama — 18 Dek 2026

- **Necə aparıldı:** 6 yeni, müstəqil yoxlayıcı (Sonnet) hər bölmənin bütün kartlarını sıfırdan keçdi (`mentiq3/find1–6.md`). Cəmi 63 tapıntı oldu, heç biri A (ciddi) deyil.
- **Nəticə:** düzəldicilər hər tapıntını kodda yoxladı. Təxminən 52-si təsdiqləndi və düzəldi, qalanları rədd edildi. Səbəblər `mentiq3/fixed1–6.md`-dədir. 4-3 səhv rədd edilmişdi, onu özüm düzəltdim. Məzmun yoxlayıcısı iki dəfə baxdı (`mentiq2/review.md` “Round 3”, “Round 3 Final”), son nəticə: 0 must-fix, 0 should-fix.
- **Əsas düzəlişlər:**
  - Bölmə 5: əşyaların rəngi hər kartda eynidir.
  - Bölmə 4: qardaşın 20 yaşındadır və mühəndisdir; u4d8_c07-də yad adam öz bacısını (Sabina) və qardaşını (Kamil) göstərir, öyrənənin cümləsi yad səsdə çalınmır.
  - Bölmə 1: imtahandakı yeni həmkarın adı Dilaradır (Aynur başqa yerdə kurs yoldaşıdır).
  - Tessa Bölmə 5-də artıq ofisdə deyil.
  - Bölmə 1–3 və 6: vəziyyət mətnləri düzəldi.
- **Səs:** 20 yeni sətir yazıldı (8-i tətbiqdə, 12-si yüklənən hissədə). `REMOTE_AUDIO_BASE` yeniləndi.
- **Yoxlamalar:** check-all 0 səhv; 360×640-da 1447 ekran, 0 problem.
- **Hələ edilməyib:** 4-cü yoxlama. Qayda belədir: iki dövr ardıcıl yeni heç nə tapılmayana qədər davam edilir.

---

# 4-cü yoxlama — 18 Dek 2026

- **Necə aparıldı:** 6 yeni, müstəqil yoxlayıcı (Sonnet) hər bölməni sıfırdan keçdi (`mentiq4/find1–6.md`). Cəmi 29 tapıntı oldu (3-cüdə 63 idi), heç biri A deyil.
- **Nəticə:** düzəldicilər hər tapıntını kodda yoxladı. Təxminən 25-i təsdiqləndi və mətndə düzəldi, 3-ü rədd edildi (`mentiq4/fixed1–6.md`). Məzmun yoxlayıcısı iki dəfə baxdı: 1 köhnə hərf səhvi tapdı (Leyladur), o da düzəldi; son nəticə 0/0.
- **Əsas düzəlişlər:**
  - Bölmə 2: kurs ardıcıllığı (“yeni mərhələyə yazılırsan”), ofis Dərs 6-dan əvvəl yoxdur, Tbilisi kartı.
  - Bölmə 3: pool-da başqa ölkədən olmaq “Rol oyunu” kimi işarələndi; otaq yoldaşının və rəfiqənin ölkəsi artıq bir-birinə zidd deyil.
  - Bölmə 4: Tessa ailəni ikinci dəfə “yeni” kimi soruşmur; bacın həkimdir (Nigar).
  - Bölmə 5: vaxt və yer ardıcıllığı.
  - Bölmə 6: sifarişlər “sevmirəm” cümlələrinə zidd deyil.
- **Səs:** 4 yeni yüklənən səs (Bölmə 6). `REMOTE_AUDIO_BASE` yeniləndi.
- **Sahibin qərarı lazımdır (2-6):** Bölmə 2-nin köhnə 9 tapşırığında (6 dərs) vəziyyət cavabı əvvəlcədən deyir, məsələn “2-ci mərtəbəyə gedirsən” → “Two, please”. Ən kiçik həll: vəziyyəti cavabsız yazmaq (“Düymələrə çatmırsan…”). Qayda 21 yeni dərslər üçündür, ona görə bu tapşırıqlara toxunulmayıb.
- **Yoxlamalar:** check-all 0 səhv; 360×640-da ekran sığması 0 problem.
- **Növbəti addım:** 5-ci yoxlama. Qayda: iki dövr ardıcıl yeni heç nə tapılmayana qədər.
