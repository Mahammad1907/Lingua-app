# Açıq suallar və qərarlar (BilTalk V2)

Bu, sahibin verməli olduğu qərarların **yeganə** siyahısıdır. Bütün agentlərin sualları (`out/acig_suallar_xam.md`), kataloq §12 (Q1–Q20), digər `out/*.md` sənədləri və son yoxlamanın yeni sualları burada birləşdirilib.

- **Rəqəmlər:** hamısı `tools_docs/aciq_suallar.py` skripti ilə hesablanıb (nəticə: `tools_docs/aciq_suallar.json`). Skript xəritəni (`map/out/*.json`, 799 sətir = 640 tapşırıq + 159 pool) və köhnə məlumatı (`map/in/*.json`) oxuyur. Dəqiqə və proxy rəqəmlərini `tools_docs/ders_yuku.cjs`-in nəticəsindən götürür, səs rollarını isə `tools_docs/monotonluq.cjs`-in nəticəsindən.
- **Dəqiqələr təxmindir.** Telefonda heç nə yoxlanmayıb.
- **Bal, XP, bonus, halqa, təkrar intervalları və irəliləmə dəyişmir.** Burada yalnız onlara toxunan qərarlar təsvir olunur.
- **"Xəritədə indi"** sütunu göstərir ki, xəritə hansı müvəqqəti cavabla qurulub (`map/assumptions.md`). "N sətir" xəritədə həmin fərziyyənin adı çəkilən sətirlərin sayıdır, yəni qərar dəyişsə yoxlanmalı olan sətirlər.

Hər qərar üçün qısa format: **sual → variantlar → tövsiyə (niyə) → nəyi bloklayır → toxunduğu ID və sənədlər.**

---

## 0. Köhnə və yeni: qərarlara təsir edən əsas fərqlər

| Göstərici | Köhnə | V2 xəritəsi | Hədəf (kataloq §8, təxmin) |
|---|---|---|---|
| Danışıq / yazı / dinləmə / oxu (640) | 169 / 147 / 110 / 214 | **202 / 154 / 153 / 131** (15 Dek, EKR-4c-dən sonra; əvvəl 201 / 155) | 185 / 150 / 157 / 148 |
| Danışığın kursda payı | 26.4% | 31.6% | — |
| Mikrofon tapşırığı | 169 | 202 | — |
| Kursun ümumi vaxtı (təxmin) | 446 dəq | 506.3 dəq | — |
| Review cavabı əsas cavabla eyni (istehsal) | 40.7% | 12% | — |
| İşlənən rejim | — | 30 / 33 | 30–40 (brif) |
| Mini dialoq (S3) | — | 23 | 24–32 (brif) |
| Yeni səs sətri (unikal) | — | 7 | — |
| "Kanon gözləyir" qeydli sətir | — | 32 | 0 |

---

## 1. Əsas qərarlar (T1–T11)

### T1. Danışıq yoxlanacaqmı? Proxy, tarif və büdcə  *(danışıq/proxy, pul)*
- **Sual:** Speech proxy real istifadəyə çıxacaqmı? Kim quraşdırır, harada, hansı tariflə? Dərs ekranı bulud tanımasına qoşulsunmu?
- **Fakt:** İki ayrı hədd var. (1) Proxy-nin öz limiti: 1 aktiv sorğu və hər istifadəçiyə saatda 20 sorğu (`server/speech-proxy/README.md:28`, `server.mjs:29–30`); limit bir prosesdədir, yenidən başlayanda sıfırlanır. (2) Azure tarifi F0-dır (pulsuz); README-yə görə F0-ın paralellik həddi çox istifadəçi üçün uyğun deyil (`README.md:28`). Supabase girişi istəyir, yoxsa nəticə "Yoxlanmadı" olur (`cloudSpeech.ts:23`). Proxy olmasa, yoxlanmış danışıq ≈0 olur (kataloq §8). Sorğu sayı: dərsdə 199 (175 danışıq tapşırığı), imtahanda 29, pool-da 38. Bir hissədə ən çox 6 sorğu olur. Saatda 20-ni keçən dərs günü yoxdur.
- **Variantlar:** A) proxy yoxdur, danışıq yazılı yolla və ya "Yoxlanmadı" qalır. B) F0 yalnız pilot üçün. C) Ödənişli tarif istehsal üçün.
- **Tövsiyə:** Pilot A ilə başlasın (Expo Go-da tanıyıcı yoxdur). B ayrıca dev build-də 2–3 nəfərlə yoxlansın. C haqqında qərar pilotdan sonra verilsin. **Niyə:** "əlavə pul yoxdur" şərti var (`AGILLI_OYRENIM.md:4`). Real sorğu yükünü isə yalnız pilot göstərəcək.
- **Alt sual:** Köhnə 169 danışıq tapşırığı da bulud tanımasını işlətsinmi? Onlar da eyni saatlıq limiti yeyir. Tövsiyə: bəli, amma yalnız C seçiləndən sonra.
- **Bloklayır:** İP-10 (bulud tanıması dərs ekranına), T2-nin "Xeyr" variantı, P1-in C variantı, "Səslə cəhd et" çağırışı (ADAPTIV, sual 4).
- **Xəritədə indi:** Q2 kod işi kimi ayrı saxlanılıb (124 sətir).
- **Sənədlər:** TEXNIKI Açıq sual 1 və 3; kataloq §12 Q2; PILOT sual 2.
- **QƏRAR (sahib, 15 dekabr 2026):** səs tanıma **ən sonda** qoşulur, bütün dərslər yazılandan sonra. O vaxta qədər danışıq indiki kimidir ("Yoxlanmadı" + "Özünü dinlə"). Qoşulanda qayda belədir:
  1. **Pulsuz istifadəçi:** 1-ci və 2-ci cəhdi **telefonun öz səs tanıması** yoxlayır (pulsuz). İki dəfə tanınmasa, **3-cü cəhd pullu serverə** gedir. Server də uyğun saymasa, "Bir daha baxaq" + düzgün nümunə.
  2. **Yumşaq yoxlama (A1):** oxşar sözlər qəbul olunur ("tee"/"tea"), kiçik sözlər (a, the, is) buraxıla bilər. **Əsas sözlər** düz olmalıdır: rəqəm, ad, inkar (can/can't), əsas isim.
  3. **Xərc sığortası:** pulsuz istifadəçiyə gündəlik server limiti (təklif: gündə 5). Limit bitəndə 3-cü cəhd "Özünü dinlə" ilə olur.
  4. **Premium:** server limiti yoxdur və ya yüksəkdir; tələffüz balı yalnız premiumdadır.
  5. Telefonun səs tanıması Expo Go-da işləmir, dev build lazımdır. Telefon tanıyarkən səs eyni anda yazılmalıdır ki, 3-cü cəhddə serverə getsin.
  6. Tətbiq "AI" iddia etmir: bu, səsin yazıya çevrilməsidir.

### T2. Danışıq təkrarı yazılı əkizlə olsunmu? (Q1)  *(yaddaş, danışıq)*
- **Sual:** Danışıq tapşırığı gündəlik təkrara yazılı versiya (mesaj) kimi girsinmi?
- **Fakt:** Əkiz 207 sətirdə var: 176-sı dərsdə, 31-i pool-da (15 Dek, EKR-4c-dən sonra; əvvəl 206 / 175). Əkiz olsa, gündəlik təkrara 555 dərs tapşırığı düşə bilər, olmasa 379. "Xeyr" + proxy olarsa, təkrarlar 196 (15 Dek yenidən hesablandı: 176 + dərsdəki 20 S3-ün 2-ci növbəsi; əvvəl 199 yazılmışdı) əlavə proxy sorğusu deməkdir. Bu da saatda 20 limitinə yaxınlaşır. İntervallar dəyişmir.
- **Variantlar:** A) Bəli, əkiz **Yaz ekranında** (W1.cavab/W1.ilk). Xəritə belə qurulub. B) Bəli, amma eyni Danış ekranında, kanal mesaja çevrilir (mexanika §3.0.7). C) Xeyr, danışıq təkrara girmir.
- **Tövsiyə:** A. **Niyə:** nəticə dürüst şəkildə yazı kimi qeyd olunur (halqada danışıq review-dan gəlmir), proxy limiti yeyilmir və xəritə artıq belədir. Kodda bir ad seçilməlidir (mexanika id-si).
- **Bloklayır:** `reviewable()` və `lessonSkills`-də bir sətirlik dəyişiklik, UZUNMUDDETLI §4, A2–A5 və A11 sualları.
- **Xəritədə indi:** Q1 = bəli, W1 (206 sətir).
- **Sənədlər:** kataloq Q1, UZUNMUDDETLI A1, TEXNIKI sual 4, DIALOQ sualı ("əkizin adı").
- **QƏRAR (sahib, 15 dekabr 2026):** tövsiyə qəbul olundu (A: yazılı əkiz Yaz ekranında). **Sonra yenidən bax:** səs tanıma qoşulanda təkrar əvvəl danışıqla olsun (YAD-3).

### T3. Kanon: personaj faktları (Q5)  *(kanon)*
- **Sual:** Ziddiyyətli faktlarda hansı versiya doğrudur?
- **Fakt:** 32 sətirdə "kanon gözləyir" yazılıb, Q5-in adı isə 65 sətirdə çəkilir. Qərar verilməyincə həmin sətirlərin review sətirləri və əkizləri dəqiqləşmir.

| Fakt | Variantlar | Tövsiyə | ID-lər |
|---|---|---|---|
| Tessanın qardaşı | Elvin / Mark | **Elvin** (xəritə belədir). u4d8_c05-də danışan artıq adsız rəfiqədir | u4d3_drag, u4d8_c05 |
| Qardaşın yaşı | 20 / 34 | Hansı səsdə artıq varsa, o qalsın (yeni səs 0) | u4d6_c15 |
| Atanın yaşı | 55 / 60 | Eyni qayda | u4x_c12, u4x_c15 |
| Çantalar | Tessa: ağ / qəhvəyi; Lamir: qara / qəhvəyi; İlora: ağ | Tessa: ağ, Lamir: qara, İlora: ağ (review-larda belədir) | u5d5_c06, u5d5_c23, u5x_c08, u5d6_c11, b5_d5_p3 |
| Tessa: çay / qəhvə | ən çox qəhvə / çay | Ən çox qəhvə. "Çay sevmir" deməsin | u6d8_c05, u6d8_c10, u6d8_c13 |
| Kamal adı iki adamdadır | Lamirin qardaşı / İloranın babası | Birinin adı dəyişsin (ad yalnız mətndədirsə, yeni səs lazım deyil) | u4d8_c07, u4d4_c14 |
| Telefon nömrələri | köhnə səslərdəki nömrələr | Kanon sayılsın | u2d2_c16, u2d8_c14 |
| Digər faktlar: İlora bir az rusca bilir, nənə ingiliscə bilmir, Lamir 25 yaşındadır, İloranın bacısı var | kanon / adsız adama keçsin | Səsdə varsa, kanon olsun | u3d7_c17, u6 d6, u4d6_c03, u4d5_c03/c05 |
| Tessanın anası (müəllim), valideynlər Londonda | qalsın / dəyişsin | Qalsın | PERSONAJ K6/K7 |

- **Ümumi tövsiyə:** Qayda belə olsun: "**kanon = mövcud səsdə deyilən fakt**". Onda yeni səs minimum olur. Kanon ayrıca `src/data/canon.ts` faylında saxlansın. Serial (onun səsləri artıq yaradılıb) yalnız ziddiyyət olan yerdə dəyişsin.
- **Bloklayır:** 32 sətrin review və əkiz mətni, serialın səsləri, `check-canon` yoxlaması.
- **Sənədlər:** PERSONAJ §3 (K1–K18), verify/u2–u6.md "kanon gözləyir".
- **QƏRAR (sahib, 15 dekabr 2026):** tövsiyə qəbul olundu: səsdə artıq deyilən fakt doğrudur; faktlar bir faylda (`canon.ts`) + yoxlama skripti.

### T4. Tapşırıq danışıq ekranına keçəndə məcburiliyi dəyişsinmi? (Q18)  *(texniki, irəliləmə)*
- **Fakt:** Kod `voice` tipini optional sayır (`designLesson.ts:111–112`). Xəritə ilə dərsdə 31, imtahanda 3 tapşırıq optional olur (bölmələr üzrə dərsdə: U1 1, U2 9, U3 8, U4 6, U5 4, U6 3). 2 tapşırıq isə əksinə məcburi olur: u5d5_c24, u6d8_c08. 79 dərs hissəsinin 27-sində məcburi dəst dəyişir. Bu, dərsin tamamlanmasına (`userStore.ts:128`), "Mükəmməl" bonusuna (`userStore.ts:185`) və gündəlik plandakı saya (`todayPlan.ts:49`) təsir edir.
- **Variantlar:** A) Yeni ekrana görə dəyişsin. B) Köhnə məcburilik ID üzrə saxlanılsın (override-da bayraq). C) Bütün danışıq məcburi olsun (yazılı yolla).
- **Tövsiyə:** **B.** **Niyə:** irəliləmə və bonus qaydası dəyişməməlidir. B bunu tam saxlayır.
- **Bloklayır:** `lessonTaskIds`-in yeni ekranlara qoşulması, İP pilot kodu.
- **Xəritədə indi:** Q18-in adı 7 sətirdə çəkilir. BACARIQ §12-də A fərz olunub.
- **QƏRAR (sahib, 15 dekabr 2026):** tövsiyə qəbul olundu (B): məcburilik və irəliləmə qaydası dəyişmir.

### T5. Bacarıq balansı: faktiki rəqəmlər qəbuldurmu?  *(ekran qaydaları)*
- **Fakt (dərs + imtahan, danışıq/yazı/dinləmə/oxu):**

| Bölmə | Köhnə | V2 | Hədəf | Danışıq payı |
|---|---|---|---|---|
| U1 | 31/20/8/30 | 32/24/17/16 | 27/21/20/21 | 36.0% |
| U2 | 25/31/41/30 | 35/29/38/25 | 32/30/38/27 | 27.6% |
| U3 | 29/29/20/49 | 38/30/31/28 | 37/30/29/31 | 29.9% |
| U4 | 27/31/22/30 | 34/27/26/23 | 32/27/26/25 | 30.9% |
| U5 | 31/22/9/46 | 35/25/25/23 | 32/25/26/25 | 32.4% |
| U6 | 26/14/10/29 | 28/19/16/16 | 25/17/18/19 | 35.4% |
| Cəmi | 169/147/110/214 | 202/154/153/131 | 185/150/157/148 | 31.6% |

- **Sual:** Danışıq hədəfdən 16 çoxdur (201 / 185). Bu qəbuldurmu? Yoxsa daha çox tapşırıq oxuya keçsin?
- **Variantlar:** A) Qəbul olunsun, §8 hədəfi faktiki rəqəmlə yenilənsin. B) Namizədlər oxuya keçsin (u4d8_c07, u4d8_c12, u5d8_c06, u3 d5b_c08/d8_c08/d4_c05).
- **Tövsiyə:** **A.** **Niyə:** yoxlayıcılar göstərib ki, qalan danışıq tapşırıqlarında öyrənən özü danışır. Onları köçürmək məqsədi itirir (verify/u1, u4, u6). u5d8_c06 köçsə, d8-də ekran növü 5-dən 4-ə düşür və 7-ci müxtəliflik qaydası pozulur (verify/u5).
- **Birləşdirilən alt suallar:**
  - "Danışıq 45%-ə qədər, yoxsa ≤40%?" Artıq aktual deyil: ən yüksək pay U1-də 36.0%-dir.
  - U1 hədəfi danışığa doğru dəyişsinmi (məs. 31/23/18/17)? A seçilsə, bəli.
  - Kataloq §4 d8_c03 və u1x_c02-ni Danış-a vermişdi, xəritədə L1-dədir. Tövsiyə: xəritə qalsın.
  - u6d2_c07 oxu→danışıq (S2.hazirla), u6d5_c08 oxu→dinləmə (L1.hazirla), u6d6_c06 oxu→yazı (W1.qaralama). Tövsiyə: qəbul.
  - U6-da 4 tapşırıqda forma (a/an, Me too!, It's delicious!) artıq seçdirilmir, pool-da istehsal olunur. U2-də "No, thirty." / "Yes, that's right." yalnız yazıda və pool-da qalır. Tövsiyə: qəbul.
- **Bloklayır:** BACARIQ_BALANSI_V2-nin yekun variantı, ±3 yoxlaması.
- **QƏRAR (sahib, 15 dekabr 2026):** tövsiyə qəbul olundu (A): danışıq 201 qalır; Mini dialoq hədəfi 23. **Sonra yenidən bax:** pilot məlumatından sonra (öyrənən danışıqdan yorulursa, azalt).

### T6. Yeni səslər: harada saxlanılsın və yazılsınmı? (Q14, AGENTS 16)  *(səs)*
- **Fakt:** Xəritə cəmi **7 unikal yeni sətir** istəyir: U1 2, U3 1, U4 1, U5 2, U6 1, U2 0. Köhnə təxminlər ("50–80 sətir", "~20–60 sətir") artıq köhnəlib: əksər sətirlər mövcud səslərə köçürülüb. Bölmə 1–4 səsləri tətbiqin içindədir, qayda 16-ya görə tətbiq böyüməməlidir.
- **Variantlar:** A) U1–4 üçün 4 sətir tətbiqə qoyulsun (sahibin razılığı ilə). B) Yüklənən səsə getsin (oflaynda TTS oxuyur). C) Yeni səs yazılmasın, sətir adsız adama keçsin.
- **Tövsiyə:** Q14 = bəli (səs = kimlik). U1–4 üçün A, U5–6 üçün B (indiki kimi). **Niyə:** sətir azdır. U1-də başlanğıc öyrənən TTS səsi eşitməməlidir. Ölçü (təxmin, orta fayl 22.3 KiB-ə görə, TEXNIKI §2): 7 sətrin hamısı ≈0.15 MB, U1–4-ün 4 sətri ≈0.09 MB; tətbiqdəki 42.0 MB-a nisbətən çox kiçikdir. Tətbiqə qoymaq qayda 16-dan istisnadır, ona görə sahibin razılığı lazımdır. Ölçü real fayllarla ölçülməyib.
- **Alt sual:** `check-remote-audio.cjs`-in şərhi yenilənsin? B seçilsə, bəli.
- **Bloklayır:** u4d3_drag, u5d7_c09, u6d1_c02 və U1/U3 sətirləri, İP səs addımı.
- **Xəritədə indi:** Q14 = bəli (26 sətir).
- **Sənədlər:** SES_VE_VIZUAL_EHTIYACLAR.csv, TEXNIKI sual 2.
- **QƏRAR (sahib, 15 dekabr 2026):** tövsiyə qəbul olundu: 7 sətir yazılır (Q14 = bəli); U1–4 tətbiqə qoyulur (A), U5–6 indiki kimi (B). Qayda 16 üzrə sahib razılığı verildi.

### T7. Pilot: sıra və proxy-siz başlamaq  *(pilot)*
- **Sual:** Pilot hansı sıra ilə getsin?
- **Variantlar:** A) Əvvəl U1 Dərs 4, sonra U6-nın 4 tapşırığı (PILOT və TEXNIKI planı). B) Əvvəl U6 D2–D5 (maketlər hazırdır), sonra U1. C) Əvvəl B6 pilotları, sonra B1→B5.
- **Tövsiyə:** **A**, proxy-siz (T1). **Niyə:** U1 D4 ən çox öyrənənə çatır. Hissə vaxtı (8.17 dəq, təxmin) telefonda ölçülməlidir. U6 tapşırıqları isə yeni ekranların ən çətin hallarını yoxlayır.
- **Qeyd:** Expo Go-da tanıyıcı yoxdur. Telefon testi yalnız yazılı yolu yoxlayır, danışıq dev build istəyir.
- **Bloklayır:** bütün İP sırası, maket → ChatGPT → "başla" dövrü.
- **QƏRAR (sahib, 15 dekabr 2026):** tövsiyə qəbul olundu (A): əvvəl U1 D4, sonra U6-nın 4 tapşırığı; proxy-siz.

### T8. Ekran payı qaydaları (Q3)  *(ekran qaydaları)*
- **Fakt:** Kursda ekranlar: W1 24.2%, S1 23.9%, L1 23.9%, R1 20.5%, S2 3.9%, S3 3.6%. Hamısı ≤25%-dir. Rejimlərdən 3-ü 10%-i keçir: S1.cavab 11.9%, W1.cavab 11.7%, L1.tap 11.7%. Dərs günündə "ekran ≤30%" qaydası sərt hesabda 17 gündə pozulur. DERS_YUKU (§6, F4) eyni rəqəmlərdən 16 sayır, çünki orada U2 D1–D7 hərf istisnası (50%) tətbiq olunur və U2 imtahanı da sayılır: 15 dərs + U2 imtahanı. Rəqəmlər eynidir, tərif fərqlidir. §7-dəki kimi yuxarı yuvarlaqlaşdırılsa (⌈30%⌉), 2 gün qalır: U1 D1 (W1 4/10) və U2 D3 (L1 9/18).
- **Variantlar:** rejim həddi ≤8% / ≤10% / ≤12%. Gün qaydası sərt / ⌈30%⌉.
- **Tövsiyə:** ekran ≤25%. Rejim ≤12% olsun (bu 3 rejim "əsas rejim"dir). Gün qaydası ⌈30%⌉ ilə. U1 D1 (T9) və U2 D3 (hərf və rəqəm istisnası) adlı istisna olsun. **Niyə:** 6 ekranla ≤20% riyazi olaraq mümkün deyil (kataloq §7). Bu 3 rejimi bölmək üçün 640 tapşırığın bir hissəsini yenidən paylamaq lazım gələrdi.
- **Alt sual (Q4):** Danış 20%-i keçdiyi üçün "Şəkildən de" ayrıca 7-ci ekran olsunmu? Tövsiyə: xeyr, çünki S1.sekil cəmi 11 tapşırıqdır.
- **Bloklayır:** `check-variety.cjs` hədləri.
- **Sənədlər:** kataloq §7, DERS_YUKU §6, MONOTONLUQ §9.
- **QƏRAR (sahib, 15 dekabr 2026):** tövsiyə qəbul olundu: ekran ≤25%, rejim ≤12%, gün qaydası ⌈30%⌉; U1 D1 və U2 D3 adlı istisna. Q4: 7-ci ekran yoxdur.

### T9. U1 D1-də yalnız mikrofon və klaviatura olsunmu? (Q12)  *(ekran qaydaları, pilot)*
- **Fakt:** U1 D1-də 10 tapşırıq var: danışıq 5, yazı 4, dinləmə 1 (d1_c07b, L1.qeyd, klaviatura ilə), oxu 0. Vaxt 8.25 dəq-dir (təxmin, köhnədə gün 6.5 dəq idi). d1_c07b W1.sesli-yə keçsə, U1-də dinləmə 17-dən 16-ya düşür (hədəf 20) və U1 D1-də dinləmə tam itir.
- **Variantlar:** A) Bəli, d1_c07b L1.qeyd-də qalsın. B) Bəli, d1_c07b W1.sesli-yə keçsin. C) Xeyr: 3 idarəetməyə icazə verilsin, ya da d1_c09 başqa ekrana keçsin.
- **Tövsiyə:** **A.** **Niyə:** ilk gün yalnız 2 idarəetmə öyrədilir və dinləmə də qalır.
- **Bloklayır:** U1 D1 maketi və check-variety-dəki istisna.
- **Xəritədə indi:** Q12 = bəli (5 sətir).
- **QƏRAR (sahib, 15 dekabr 2026):** tövsiyə qəbul olundu (A): U1 D1-də yalnız mikrofon və klaviatura.

### T10. Kömək və nəticə: nə "Köməklə" sayılır?  *(danışıq, bal/halqa girişi)*
Bunlar halqa və təkrar verdiktinin girişidir. Bal qaydası dəyişmir, amma hansı halın hansı nəticə sayılacağını sahib seçməlidir.

| Sual | İndi | Tövsiyə | Sətir |
|---|---|---|---|
| Q15: dinləmədə "Mətni göstər" | Yoxlanmadı (`DesignLesson.tsx:866–869`) | İndiki kimi qalsın | 61 |
| Q16: 6 `hintAssists` tapşırığında İpucu | Köməklə | İndiki kimi qalsın, V2-də yeni hintAssists olmasın | 3 |
| Q20: U1–U2-də 3-cü pillədə söz bankı | — | Bəli, amma yalnız Kömək kimi, nəticə Köməklə | 42 |
| Kömək 1-ci pillə (ipucu) | — | Müstəqil sayılsın (köhnə ipucu kimi) | — |
| Mini dialoqda bir növbə təkrar/Kömək istəyib | — | Bütün dialoq Köməklə olsun. Səhv yalnız təkrardan sonra da alınmayanda | — |
| "Özünü dinlə"-dən sonra "Yazaraq yoxlat" | — | Köməklə. Mexanika §2.2 və §3.1 bir-birinə uyğunlaşdırılsın | — |

- **Bloklayır:** nəticə kodu (`recordTask`), check-partial, TELEFFUZ panel.
- **QƏRAR (sahib, 15 dekabr 2026):** cədvəldəki bütün tövsiyələr qəbul olundu (Q15, Q16, Q20, 1-ci pillə, Mini dialoq, "Yazaraq yoxlat").

---

### T11. Maket başlıqları: qırmızı səhv və boz məşq  *(ekran qaydaları, UX)*
- **Sual:** "Düz yer budur" (L1) və "Bir də dinlə" (S2) saxlanılsın, yoxsa "Bir daha baxaq" olsun?
- **Fakt:** kodda "Bir daha baxaq" qırmızı səhv nəticəsidir (`DesignLesson.tsx:1257`, `tone="wrong"`). Bu iki panel isə boz, cəzasız məşqdir.
- **QƏRAR (sahib qərarı 15 dekabr 2026, ChatGPT ilə müzakirədən sonra):** ümumi başlıq qaydası (kataloq §5 "Başlıq qaydası"): qiymətləndirilən səhvdə hər yerdə "Bir daha baxaq"; cəzasız məşqdə vəziyyətə uyğun istiqamətləndirici başlıq; boz paneldə qırmızı işarə, səhv səsi və xal itkisi yoxdur; başlıq növbəti addımı göstərir. S2 "Bir də dinlə" qalır. L1: "Doğru yer buradır" + "Bu, məşqdir. Nəticən dəyişmir."

---

## 2. Qalan qərarlar mövzulara görə

**QƏRAR (sahib, 15 dekabr 2026):** bu bölmədəki bütün tövsiyələr qəbul olundu, aşağıdakı 7 sual ayrıca cavablandı (hamısı 15 dekabrda, §2.0). Qəbul olunan tövsiyələrin bir hissəsi sonradan iş tələb edir: məzmun düzəlişi (EKR-4c xəritə sətri u5d7_c07, KAN-6, KAN-13, EKR-11, P1-4, P1-5), kod (P1-13 "AI" mətni, TEX-2, TEX-3) və yeni yoxlama skriptləri. Bunlar `docs/YOXLAMA_VE_ISLER.md`-də iş kimi yazılıb.

#### 2.0 Sahibə qalan 7 sual (hamısı cavablandı, 15 dek 2026)
| # | Sual | Tövsiyə |
|---|---|---|
| SES-1 | U3-də qadın səsi 92.8%-dir. 20 yeni kişi səsi sətri yazılsın? | İndi yox, V2-dən sonra. Tətbiqin ölçüsü artmamalıdır (AGENTS 16). **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** qəbul — 20 kişi səsi sətri yazılır, amma V2-dən sonra (tətbiqin ölçüsü, AGENTS 16). |
| KAN-12 | Öyrənənin bacısının adı "Lala" olmasın (Elvinin həyat yoldaşı da Laladır). Yeni ad nə olsun? | **QƏRAR (sahib, 15 dekabr 2026): "Lina".** Həm Azərbaycanda, həm xaricdə tanınır; ə/ü/ç kimi hərf yoxdur; datada işlənmir. ("Günel" təklifi ü hərfinə görə götürüldü.) Səs: aşağıdakı KAN-12 sətri |
| DAN-10 | Bacarıq yoxlamasında danışıq tapşırığına yazılı cavab indi danışıq halqasına yazılır (`DesignLesson.tsx:609–610` (indi 611–612)). Yazı halqasına yazılsın? Bal dəyişmir | Bəli, yazı (dürüst). **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** yazı — danışıq tapşırığına yazılı cavab yazı halqasına sayılır, bal dəyişmir. **Kodda edildi (15 dek).** |
| P1-8 + PUL-2 | T1-ə görə premiumda tələffüz balı var. Necə göstərilsin? | 0–100 rəqəm yox, 3 pillə + çətin olan səs. A1 öyrənəni rəqəm ruhdan salır. **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** rəqəm yox; 3 pillə ("Əla", "Yaxşı", "Bir də cəhd et") + çətin olan səs göstərilir. |
| TEX-6 | Öyrənənin adı və seçimləri yalnız telefonda saxlansın, qısa razılıq mətni olsun? | **QƏRAR (sahib, 15 dekabr 2026):** telefonda qeydiyyatsız başlayır; 1–2 dərsdən sonra "İrəliləyişini itirmə — hesab yarat" təklifi. Hesab yaradanda irəliləyiş, xal, təkrar cədvəli, seçimlər və premium hesaba yazılır, başqa telefonda girən davam edir. Giriş: Google, Apple, e-poçt. Hesabı tətbiqdən silmək və məxfilik siyasəti olur. Səs yazıları serverdə saxlanmır. Təfsilat: aşağıdakı TEX-6 sətri |
| PIL-1 | Pilotda məlumat necə yığılsın (tətbiqdə analitika yoxdur)? | Müşahidə vərəqi + tərtibatçı rejimində kiçik hesabat ekranı, serverə heç nə getmir. **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** sınaqda (5–10 nəfər) müşahidə vərəqi + tərtibatçı rejimində kiçik hesabat ekranı, serverə heç nə getmir. Geniş buraxılışda analitika razılıqla qoşulur (ayrıca qərar, yeni xidmət/paket sahibin icazəsi ilə). |
| PIL-5 | Testdə hansı telefonlar olacaq? | Ən az 1 zəif Android + 1 iPhone. Sahibdə hansılar var? **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** ən az 1 zəif Android (2–3 GB RAM), 1 orta Android və 1 iPhone; sınaq iştirakçılarının öz telefonları da olar. Sahibdə iPhone 13 Pro və 1 Android var; Android çox güclü deyil, zəif Android kimi işlədilir (model hələ yazılmayıb). Orta Android sınaq iştirakçısından götürülür. |

### 2.1 Kanon və hekayə
| # | Sual | Variantlar | Tövsiyə və niyə | Bloklayır | ID / sənəd |
|---|---|---|---|---|---|
| KAN-1 | Kafedə qalan çətir kimindir? | İlora (1 yeni səs) / situasiya başqa günə keçsin | Xəritədəki kimi: D7-də (u5d7_c09) kafedə **İloranın** çətirini sən tapmısan, girl səsi ilə 1 yeni sətir ("Where's my umbrella?", T6-dakı 7 sətrin biri). D8-də (u5d8_c03/c04) **ofisiant qız** sənin qırmızı çətirini qaytarır (mövcud strangerF səsi, Tessa yoxdur). Sənin çətirin hər tapşırıqda səhnə faktıdır, kanona yazılmır. PERSONAJ K15 ilə eynidir | 1 sətir | u5d7_c09, u5d8_c03, u5d8_c04, PERSONAJ K15 |
| KAN-2 | U1-də Tessa görünsünmü (kanona görə Bölmə 4-dən gəlir)? | qalsın / adsız dosta keçsin | Adsız dosta keçsin | U1 maketi | d8_c04 (friend), K17 |
| KAN-3 | Kanon faktı dinləmə hədəfi ola bilərmi? | bəli / xeyr | Bəli, əgər fakt T3-də təsdiqlənibsə | — | u6d8_c05, K18 |
| KAN-4 | İlora harada işləyir və ya oxuyur? | təyin olunsun / kafe qalsın | Kafe qalsın (indi belədir) | u5 review-ları | verify/u5 |
| KAN-5 | İloranın zövqləri öyrənənə görə seçilsin, yoxsa kanon olsun? | runtime / kanon | Kanon | fakt hovuzu | DIALOQ |
| KAN-6 | Gün bir adlı personajla dolursa (U4D8-də Tessa 11/12, U5D3-də İlora 12/14) | süjet kimi qalsın / bölünsün | U5D3 qalsın (gün İloranın evindədir). U4D8-də 3–4 situasiyadan Tessa çıxsın, səs dəyişmir | U4D8 mətnləri | MONOTONLUQ §9 |
| KAN-7 | "Səs = kimlik" yalnız adı çəkilən sətirlərə aiddirmi? | bəli / hamısı | Bəli | Q14 sayı | K16 |
| KAN-8 | Öyrənənin fakt kartı (içki, yemək, meyvə) olsunmu? | bəli / sonra | Sonra (Mərhələ B) | — | PERSONAJ |
| KAN-9 | Kafe ssenarisi: brifin 9 addımı, yoxsa 6 addımlı M1? | 9 / 6 | 6 | M1 | PERSONAJ |
| KAN-10 | Hekayə: öyrənən kafenin yeni dostudur, Bili tapşırıqlarda danışmır, adlar səsdə səslənsin? | təsdiq / dəyiş | Təsdiq | ssenari | kataloq mərhələsi (agent sualı 7) |
| KAN-11 | Dərsdə bir seçim hekayədə daşınsınmı (məs. fincan masada qalır)? | v1 / sonra | Sonra | — | kataloq mərhələsi (agent sualı 10; `design_arch.json` sualı 5) |
| KAN-12 | "Lala" iki adamdır: Elvinin həyat yoldaşı (u4d3_drag) və öyrənənin bacısı (u4d8_c07). PERSONAJ K3 | Lala ikiqat qalsın / öyrənənin bacısının adı dəyişsin | Dəyişsin. u4d8_c07-də adı öyrənən özü deyir (S1.novbe). Eşidilən sətirdə Lamirin qardaşı Kamal-dır (mövcud boy səsi). **QƏRAR (sahib, 15 dek 2026): Lina.** V2 xəritəsi yeniləndi (u4d6_c13, u4d8_c07, u4x_c11, b4_d8_p1; İloranın bacısı Lala qalır). Düzəliş: "yeni səs lazım deyil" tam doğru deyil. Personaj səsi lazım deyil, amma Kömək nümunəsi narrator “This is my sister. Her name is Lina.” lazımdır. Tətbiqdə dəyişdi (commit aa75b4b): u4d8_c02, u4d8_c07, b4_d8_p1, u4x_c11-də ad Linadır, 4 yeni səs yazıldı (girl və narrator “This is my sister. Her name is Lina.”, narrator “This is my sister. His name is Lina.” və “This is my friend. Her name is Lina.”, hamısı Bölmə 4, tətbiqin içində). Telefonda yoxlanmayıb | u4d8_c07 mətni | u4d3_drag, u4d8_c07, PERSONAJ K3 |
| KAN-13 | İloranın fincanı qırmızı, yoxsa mavi? PERSONAJ K10 | qırmızı / mavi | Qırmızı (u5d8_c05). Pool sətri (girl "My cup is blue.") sahiblik yox, rəng kimi yazılsın | pool mətni | u5d8_c05, b5_d5_p3, PERSONAJ K10 |
| KAN-14 | Lamirin fincanı qırmızı, yoxsa ağ? PERSONAJ K11 | qırmızı / ağ | Ağ. Xəritədə qırmızı fincan u5d5_c07 review-da artıq öyrənənindir, Lamirin fincanı yalnız u5d8_c05 review-da var ("My cup is white."). Qalır yalnız təsdiq | — | u5d5_c07 review, u5d8_c05 review, PERSONAJ K11 |
| KAN-15 | İlora çay, yoxsa qəhvə sevir? PERSONAJ K13 | çay / qəhvə / ikisi də | Çay da, qəhvə də sevir, ən çox çay (u6d7_c08: "Tea! 🍵"). Xəritədə u6d2_c07 review-u şəkər haqqındadır, u6d2_c03-də çay sevən İloranın qonşusudur: "sevmir" sətri qalmayıb. Qalan sətirlər check-canon ilə yoxlansın | — | u6d2_c03, u6d2_c07 review, u6d7_c08, PERSONAJ K13 |

### 2.2 Səs
| # | Sual | Variantlar | Tövsiyə və niyə | Bloklayır | ID / sənəd |
|---|---|---|---|---|---|
| SES-1 | U3-də qadın səsinin payı 92.8%-dir (strangerF 64/69, köhnədə 83.3%). 20 yeni strangerM sətri yazılsınmı? | 20 sətir / qəbul | Qəbul olunsun, düzəliş V2-dən sonra. 20 sətir T6-dakı 7 sətrin təxminən 3 qatıdır. **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** qəbul — 20 kişi səsi sətri yazılır, amma V2-dən sonra (tətbiqin ölçüsü, AGENTS 16). | U3 səs işi | monotonluq_voice70.json, 16 ID |
| SES-2 | Səhv formalı köhnə səs faylları ("I full.", "She from Iran.") silinsinmi? (Q6) | silinsin / deny-list | Deny-list. Silmək geri dönməzdir | check-quality | Q6 (5 sətir) |
| SES-3 | U1-də yeni ad deyən adam üçün 1 sətir yazılsınmı? Indi d2_c05 və d2_c06 eyni "My name is Ali." sətrini yan-yana işlədir | 1 sətir / qəbul | Qəbul (yeni səs 0) | — | verify/u1 |
| SES-4 | Nümunə tələffüz Amerika ingiliscəsi qalsınmı? | US / UK | US. Britaniya tələffüzü səhv sayılmır | — | TELEFFUZ |
| SES-5 | Yüklənən fayl yoxdursa, sətri `expo-speech` oxuyur. Bu dinləmə "yoxlanmış" sayılsınmı? | bəli / Yoxlanmadı | Bəli. Səsin keyfiyyəti telefonda yoxlanmalıdır | — | TEXNIKI |

### 2.3 Ekran qaydaları və müxtəliflik
| # | Sual | Variantlar | Tövsiyə və niyə | Bloklayır | ID / sənəd |
|---|---|---|---|---|---|
| EKR-1 | 3 rejim heç işlənmir: S1.duzelt, S3.duzelis, R1.detektiv | kataloqda qalsın / çıxsın (30 rejim) | Kataloqda "ehtiyat" kimi qalsın, sayda 30 göstərilsin. 30 brifin 30–40 aralığına düşür | kataloq §4, check-variety | ders_yuku_proxy.json |
| EKR-2 | Mini dialoq 23-dür (U1 6, U2 4, U3 4, U4 2, U5 3, U6 4), brif 24–32 istəyir | qəbul / S1 → S3 | Qəbul. Daha çox S3 hissə yükünü və proxy sorğularını artırır | — | BACARIQ §10 |
| EKR-3 | Mini dialoqda neçə qiymətli növbə? | 2 / 3 | 2 (proxy limiti, vaxt) | S3 maketi | DIALOQ sual 1; u5d8_c06 indi 3-dür |
| EKR-4 | Dərs günü qaydası pozulur: U5 D7 və U6 D7-də müstəqil danışıq 1-dir. U1 D1, U2 D3 və U6 D2-də oxu yoxdur | istisna / düzəliş | Aşağıdakı üç sətrə bax. U1 D1 = T9, U2 D3 = hərf istisnası | check-variety | ders_yuku.json f1 |
| EKR-4c | U5 D7: u5d7_c07 W1.sesli → S1.ozun? | keçir / saxla | Keçir (DERS_YUKU §9, düzəliş 1). Tessa zəng edir, öyrənən öz yerini sərbəst deyir. Şəkil yeri göstərmir, öyrədilmiş istənilən yer qəbul olunur. İndiki situasiya ("şəkildə ofis") cavabı əvvəlcədən verir (AGENTS 21). Danışıq 1 → 2; U5 danışıq 34 → 35 (hədəf 32), yazı 26 → 25. Yazılı əkiz qalır | — | u5d7_c07 |
| EKR-4a | U6 D7: u6d7_c11 → S1.ozun? | qaldır / saxla | Saxla. Köhnədə bu gündə danışıq 0 idi. Qaldırılsa, U6 danışıq 29 olur (hədəf 25) | — | u6d7_c11 |
| EKR-4b | U6 D2: u6d2_c08 → R1? | keçir / saxla | Saxla. Keçsə, 4 bacarıq tamamlanır, amma U6 dinləmə 16-dan 15-ə düşür (hədəf 18) | — | u6d2_c08 |
| EKR-5 | Dərs hissəsi üçün 8 dəq sərt həddirmi? U1 D1 8.25, U1 D4 8.17, U1 D5 8.25, U2 D8 8.42 dəq (təxmin) | sərt / yumşaq | Yumşaq. U1 D4 pilotunda telefonda ölçülsün | pilot | DERS_YUKU |
| EKR-6 | İmtahan üçün hədd ≤10 dəq olsunmu? İndi 7.42–9.25 dəq (təxmin, köhnədə 6.5–7.5) | bəli / xeyr | Bəli | — | DERS_YUKU |
| EKR-7 | "Eyni ekran + eyni idarəetmə yan-yana" (23 cüt: W1 13, S1 10) | xəbərdarlıq / məcburi | Xəbərdarlıq | check-variety | MONOTONLUQ §1 |
| EKR-8 | `check-variety` pilot dövründə yalnız hesabat versin? | hesabat / məcburi | Hesabat, bölmə tam V2 olanda məcburi | İP | TEXNIKI sual 7 |
| EKR-9 | Qaralamanı düzəlt: U3-dən dərsdə ≤1, U1–U2-də yalnız təkrarda, imtahanda yox (Q9, Q19, W2) | təsdiq / dəyiş | Təsdiq (xəritə belədir). U1-də yalnız praqmatik qaralama | W1.qaralama | Q9 (13), Q19 (3) |
| EKR-10 | Soruş və et-də bəli/xeyr üçün 2 kart (Q10) | 2 / ≥3 | 2, çünki təbiidir | S2 | Q10 (4) |
| EKR-11 | U3 D2–D5 hostel zolağı (U3D4-də 72.7%) | qalsın / U3D4 başqa yerə açılsın | U3D4-də 3–4 situasiya başqa yerə keçsin | U3 mətnləri | MONOTONLUQ §9 |
| EKR-12 | U3 D2-də Dinlə və et 7/21-dir (33%) | hərf istisnası / 1-i köçsün | Hərf istisnası (⌈30%⌉ ilə 7 ≤ 7 olur) | — | verify/u3 |
| EKR-13 | Hər tapşırığa 1 review variantı kifayətdirmi, yoxsa 1/3/7/14/30 üçün ≥2? (UZUNMUDDETLI A2) | 1 / 2 | 1 + T2-dəki əkiz. İkinci variant sonra | iş həcmi | — |
| EKR-14 | U1-də ingiliscəsi eyni qalan review-lar (d1_c04, d3_c11, d4_c08, d4_c09) | qəbul / dəyiş | Qəbul, çünki söz azdır | — | MONOTONLUQ |
| EKR-15 | İmtahan yeni şəkil istəməsin, dərs səhnələrini təkrar işlətsin | bəli / xeyr | Bəli | vizual iş | DERS_YUKU |

### 2.4 Danışıq, dialoq və proxy
| # | Sual | Variantlar | Tövsiyə və niyə | Bloklayır | ID / sənəd |
|---|---|---|---|---|---|
| DAN-1 | "Növbə sənindir": fərqli cümlə eşidib cavab vermək müstəqil sayılsınmı? (Q7) | müstəqil / Köməklə | Müstəqil (xəritə belədir) | S1.novbe | Q7 (27 sətir) |
| DAN-2 | Düzgün, amma hədəfdən kənar cavab ("Milk?", "On the chair.") | düz + ipucu / Səhv | Düz + "Başqa yol" kartı (brif §9) | intent | DIALOQ, kataloq mərhələsi (`design_dialogue.json` sualı 2) |
| DAN-3 | Siyahıda olmayan söz düzgün quruluşla yazılıb (məs. başqa şəhər) | Səhv / neytral "Bu sözü hələ tanımıram" | Neytral | intent | DIALOQ |
| DAN-4 | Təmir ("Sorry? Again, please.") Mini dialoqdan kənarda da pulsuz olsunmu? again = normal sürət, slowly = 0.75? | bəli / xeyr | Bəli | intent | DIALOQ |
| DAN-5 | Səs tanınıb, amma qaydaya uyğun deyil. Əvvəl tərəf-müqabil "Sorry?" desin, sonra "Yoxlanmadı" açılsın? (U1 D7-dən sonra) | bəli / xeyr | Bəli | — | DIALOQ |
| DAN-6 | 3-cü təmirdən sonra tərəf-müqabilin mətni açılsın? | bəli / xeyr | Bəli, nəticə dəyişmir | — | DIALOQ |
| DAN-7 | "And you?"-ya yan reaksiya (dialoqda ≤1) + slotlu intent formatı | bəli / xeyr | Bəli | format | DIALOQ |
| DAN-8 | Qısa forma udulur ("I full." eşidilir) | Səhv / Yoxlanmadı | Yoxlanmadı (səs tanıma etibarlı deyil) | spokenSafe siyahısı | TELEFFUZ |
| DAN-9 | İmtahanda danışığa yazılı cavab faizə sayılsın? (Q11) | bəli (indiki kod) / xeyr | Bəli, çünki `examScore` indi belədir | — | Q11 (14 sətir) |
| DAN-10 | Bacarıq yoxlamasında danışığa yazılı cavab yazı kimi qeyd olunsun? (Q17) | danışıq (indi) / yazı | Yazı (dürüst). **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** yazı — danışıq tapşırığına yazılı cavab yazı halqasına sayılır, bal dəyişmir. **Kodda edildi (15 dek).** | `DesignLesson.tsx:609–610` (indi 611–612) | Q17 |
| DAN-11 | Mini dialoqda bir növbə yazılıbsa, tapşırıq yazı kimi qeyd olunsun? | bəli / xeyr | Bəli | — | kataloq mərhələsi (8 ekranlı dizayn agentinin sualı 2) |
| DAN-12 | Soruş və et-də hərəkət səhvi yalnız məşq olsun ("Yenidən dinlə"), bal/XP-yə toxunmayan yerli qeyddə saxlansın? | bəli / xeyr | Bəli | — | PILOT, G1 |
| DAN-13 | "Nəticə anı" üçün "zəif cihaz" meyarı | RAM / FPS / ayar | Ayarlarda keçid + avtomatik söndürmə | — | mexanika §4.1 |

### 2.5 Tələffüz (P1, balsız)
| # | Sual | Tövsiyə |
|---|---|---|
| P1-1 | P1 haradan açılsın: nəticə paneli, Planım, "Özünü dinlə", dərs sonu kartı, söz kartında "Məşq et" linki? | Nəticə paneli + Planım. Qalanları sonra |
| P1-2 | Öz səs yazıları günlər boyu telefonda saxlansın? | Xeyr, yalnız sessiyada |
| P1-3 | "Çətin sözlərim" siyahısı (öyrənən özü ulduz qoyur, yalnız telefonda) olsun? | Bəli, bala təsir etmir |
| P1-4 | Bölmə 1-dəki 12 "niyə" mətni (ölçülməmiş tələffüz iddiası) indi düzəlsin? | Bəli, yalnız mətn |
| P1-5 | Vurğu: 22 element rənglənmir, vurğu heca ilə göstərilsin. u4d7_c13 və `lesson7.ts:47` də düzəlsin? | Bəli |
| P1-6 | Qaydalar ekranında "Tələffüz" qrupu: ad "Oxunuş" olsun, yoxsa güc nişanı gizlənsin? | Güc nişanı gizlənsin |
| P1-7 | B variantında P1 səsi proxy-yə getsin? | Xeyr, P1 oflayn qalsın |
| P1-8 | C variantında 0–100 bal göstərilsin? | Xeyr. Premium (T1) üçün forma 2.0-da sualdır. **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** rəqəm yox; 3 pillə ("Əla", "Yaxşı", "Bir də cəhd et") + çətin olan səs göstərilir. |
| P1-9 | İmtahanda P1 linki və nümunə gizlənsin? | Bəli |
| P1-10 | Cüt məşqi yalnız öyrədilmiş sözlərlə (U1–6-da praktik olaraq -teen/-ty) | Qəbul |
| P1-11 | U5–6 səsi yüklənməyibsə, P1 ifadəni göstərsin? | Göstərməsin |
| P1-12 | U6-da P1 üçün cəmi 2 ifadə var. Söz kartı səsləri ilə artırılsın? | Bəli |
| P1-13 | `VoiceChatLesson.tsx:121`-dəki "AI" mətni dəyişsin? | Bəli |
| P1-14 | "Maşın tanıma payı" hesabatı və dev build-də "Belə eşitdik → təsdiqlə" addımı | T1-dən sonra |

### 2.6 Yaddaş və adaptivlik (bal, XP və intervallar dəyişmir)
| # | Sual | Tövsiyə və niyə | Sənəd |
|---|---|---|---|
| YAD-1 | Bitmiş dərslərin danışıq maddələri cədvələ bir dəfə əlavə olunsun, yoxsa yalnız yeni bitən dərslər? | Yalnız yeni bitənlər (`reviewSession.ts:134` dəyişmir) | UZUN A3 |
| YAD-2 | Əkiz "Keçən dərsdə səhv etmişdin", "Əvvəlki bölmədən" və "Bir az da məşq"ə də girsin? | Bəli | A4 |
| YAD-3 | Proxy olanda təkrarda əvvəl danışıq, "Yazaraq cavab ver" isə əkizi açsın? | T1 C seçiləndən sonra | A5 |
| YAD-4 | Fakt hovuzu avtomatik olsun, yoxsa yalnız əllə yazılmış versiyalar? (Q8) | Əllə (xəritə belədir). Adlı personajın situativ faktı fırlanmasın (A7) | Q8 (36 sətir), A6 |
| YAD-5 | "Yaddaş" hesabatı (1/7/30 gün) Planımda olsun? 10 cavab həddi qəbuldurmu? (Q13) | Bəli, pilotdan sonra | A8, PILOT |
| YAD-6 | Yeni yerli qeyd (mətnsiz, son ~1500 cavab, təxmin) qəbuldurmu? "Hesabdan çıx" onu da silsin? | Bəli, silsin (`profile.tsx:25` yalnız userStore-u silir) | A9 |
| YAD-7 | Kömək asılılığı: son 20 cavabın ≥50%-i köməklədirsə (təxmin), məqsəd sətri qalsın? | Bəli, yalnız görünüş | A10, ADAPTIV 1 |
| YAD-8 | 30 gündə hər dəfə əsas versiya gəlsin, yoxsa əsas və review növbə ilə? | Növbə ilə | A11 |
| YAD-9 | 6 hintAssists tapşırığında məqsəd sətri Q16 həll olunana qədər qalsın? | Bəli | A12 |
| YAD-10 | Fokus cütləri: U5 on/under üçün dinləmə pool-u, his/her, this/that, E/I, G/J | on/under bəli, qalanı sonra | A13, ADAPTIV 7 |
| YAD-11 | Yazılı səhv mətni 14 gün saxlansın ("Öz səhvini düzəlt" üçün)? | Bəli, yalnız telefonda | A14 |
| YAD-12 | Planımda "möhkəm (14+ gün yadda)" ifadəsi qalsın? | "14+ gün pilləsi" yazılsın (ölçü deyil) | A15 |
| YAD-13 | `goalNeeded` bayrağı tip eskizinə əlavə olunsun? | Bəli | A16 |
| YAD-14 | Təkrar sessiyasında eyni ekran və bacarıq yan-yana gəlməsin? | Bəli | A17 |
| YAD-15 | Dayaq köçməsi yalnız V2 ekranlarında olsun? | Bəli | A18 |
| YAD-16 | Dərsdə açılan Kömək pilləsi də telefonda saxlansın? | Xeyr, yalnız təkrar cavabları | ADAPTIV 2 |
| YAD-17 | Zəif bacarıq düz faizinə görə də seçilsin (son 30, ən az 10, təxmin)? | Bəli, danışıqsız | ADAPTIV 3 |
| YAD-18 | Təkrar kartında səbəb çipi ("Səhvlərinə görə seçilib" və s.) | Bəli | ADAPTIV 5 |
| YAD-19 | `check-adaptive.cjs` ayrıca olsun, yoxsa `check-smart-review.cjs`-ə əlavə olunsun? | Ayrıca | ADAPTIV 6 |
| YAD-20 | Təkrar versiyalarında kanal növbələşsin (danış ↔ yaz)? | T2 = A ilə bəli | kataloq mərhələsi (`design_pedagogy.json` sualı 11) |

### 2.7 Pilot
| # | Sual | Tövsiyə | Sənəd |
|---|---|---|---|
| PIL-1 | Test telefonlarından məlumat: tərtibatçı rejimində "pilot hesabatı" ekranı, yoxsa müşahidə vərəqi? (Tətbiqdə analitika yoxdur) | Vərəq + kiçik hesabat ekranı. **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** sınaqda (5–10 nəfər) müşahidə vərəqi + tərtibatçı rejimində kiçik hesabat ekranı, serverə heç nə getmir. Geniş buraxılışda analitika razılıqla qoşulur (ayrıca qərar, yeni xidmət/paket sahibin icazəsi ilə). | PILOT 4 |
| PIL-2 | U6 tapşırıqlarını Bölmə 6-ya çatmış 2–3 nəfərlə yoxlamaq kifayətdirmi? | Bəli | PILOT 5 |
| PIL-3 | Yumşaq siqnalların hədləri (§8.2, təxmin) uyğundurmu? | Pilotda yoxlansın | PILOT 9 |
| PIL-4 | Əvvəl köhnə u6d4_c08 pilotu telefonda yoxlansın ki, müqayisə olsun? | Bəli | PILOT 11 |
| PIL-5 | Hansı telefonlar: Android, iPhone, 360×640? (sürət 0.75/1.25, mikrofon icazəsi, klaviatura) | Ən az 1 zəif Android + 1 iPhone. **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** ən az 1 zəif Android (2–3 GB RAM), 1 orta Android və 1 iPhone; sınaq iştirakçılarının öz telefonları da olar. Sahibdə iPhone 13 Pro və 1 Android var; Android çox güclü deyil, zəif Android kimi işlədilir (model hələ yazılmayıb). Orta Android sınaq iştirakçısından götürülür. | TELEFFUZ, kataloq mərhələsi (`design_dialogue.json`, son qeyd) |

### 2.8 Texniki
| # | Sual | Tövsiyə | Sənəd |
|---|---|---|---|
| TEX-1 | `expo-updates` yoxdur, açar "OTA ilə" gələ bilməz. Paket əlavə olunsun (AGENTS 3)? | Pilot üçün lazım deyil, istehsaldan əvvəl qərar | TEXNIKI 8 |
| TEX-2 | Kodda rejim adı: ingiliscə mexanika id-si (S1.reply), yoxsa xəritədəki slug (S1.cavab)? | Bir ad: mexanika id-si + xəritə üçün çevirmə cədvəli | TEXNIKI 12 |
| TEX-3 | Yeni ekranın V2 review-u yoxdursa, kod köhnəni göstərə bilmir (`designLesson.ts:99–103`) | Hər override öz review-unu gətirsin | TEXNIKI 5 |
| TEX-4 | Override 1:1 olsun, yoxsa 2–3 ID bir Mini dialoqda birləşsin (məs. d8_c10–c12)? | 1:1 (ID-lər və irəliləmə saxlanır) | kataloq mərhələsi (`design_dialogue.json` sualı 8) |
| TEX-5 | Override məzmununu və yeni yoxlama skriptlərini kim yazır? | Məzmun: maket/yoxlama tərəfi. Kod: kod tərəfi | TEXNIKI 10 |
| TEX-6 | Öyrənənin adı və seçimləri yalnız telefonda saxlansın (Supabase yox)? Açıq razılıq ekranı lazımdır? | ~~Yalnız telefonda, qısa razılıq mətni ilə~~ → **QƏRAR (sahib, 15 dekabr 2026):** telefonda qeydiyyatsız başlayır; 1–2 dərsdən sonra "İrəliləyişini itirmə — hesab yarat" təklifi. Hesab yaradanda irəliləyiş, xal, təkrar cədvəli, seçimlər və premium hesaba yazılır, başqa telefonda girən davam edir. Giriş: Google, Apple, e-poçt. Hesabı tətbiqdən silmək və məxfilik siyasəti olur. Səs yazıları serverdə saxlanmır. İndiki vəziyyət: `src/app/login.tsx` və `register.tsx` var (Supabase, e-poçt + şifrə), amma əsas axına bağlı deyil; irəliləyiş yalnız telefonda saxlanır (AsyncStorage). İş (Codex): hesaba sinxronizasiya, Google/Apple girişi, hesab silmə, razılıq və məxfilik mətni. Mağaza qaydaları: iPhone-da Google girişi varsa "Apple ilə giriş" də (Apple 4.8), hesab yaradılırsa tətbiqdən silinə bilməlidir (Apple 5.1.1(v), Google Play); iş başlayanda cari mətnləri yoxlamaq lazımdır. Yeni paket lazım olsa, sahibin icazəsi (AGENTS 3) | kataloq mərhələsi (`design_arch.json` sualı 7; `design_dialogue.json` sualı 10); PERSONAJ §4.2 |

### 2.9 Pul
| # | Sual | Tövsiyə |
|---|---|---|
| PUL-1 | Proxy tarifi və hostinq (T1-in C variantı): kim ödəyir, hansı region? | Pullu server qəbul olunub (T1 QƏRAR): pulsuzda yalnız 3-cü cəhd + gündəlik limit, premiumda geniş. Tarif və region sonda seçilir |
| PUL-2 | Tələffüz C variantı (ödənişli Azure Pronunciation). Ayrıca razılıq və ayrıca sorğu limiti olsun? | İndi xeyr. T1 QƏRAR: sonda yalnız premiumda; göstərilmə forması: **QƏRAR (sahib, 15 dek 2026: "peşəkar tətbiqlərdə olduğu kimi"):** rəqəm yox; 3 pillə ("Əla", "Yaxşı", "Bir də cəhd et") + çətin olan səs göstərilir. |

---

## 3. Çıxarılan suallar (artıq cavablanıb və ya köhnəlib)

| Sual | Harada cavablanıb |
|---|---|
| 8 ekranlı dizayn sualları (DE/OE, SC, MC, MD, ST, FD; "Dinlə və təkrarla"; "Səhvi tap"; U1-də 8 ekran; maket sırası; C2 iki rejim; G2 "Mənim sifarişim") | Kataloq §2–§4: 6 ekran + 33 rejim. Tək "təkrar et" və söz kafelləri brifə görə çıxarılıb |
| Override xəritəsi `skill` daşısın? | Mexanika §3.0.5 (`skillOf` → `MODE[mode].skill`), TEXNIKI cədvəl (`skills.ts:23–25`) |
| Ad: "Bir hissə qaldı" / "Fikrin aydındır" | Mexanika §1.2: partial = "Fikrin aydındır"; DIALOQ: missing = "Bir hissə qaldı" |
| S4 Azərbaycanca → ingiliscə tərcümə çıxsın? | Kataloq §2: tərcümə yoxdur, S4 Ötür / Xəbər çatdır rejiminə çevrilib |
| R3 vaxt sözləri təxirə salınsın? | Kataloq §2, §4: vaxt hissəsi təxirə salınıb |
| u6d5_c08 hansı rejim? U6 xəritəsi yoxdur (PILOT sualı) | Həll olunub. Xəritə: L1.hazirla, `check.cjs u6` 0 xəta (verify/u6.md) |
| u6d2_c07 review-undakı "Do you like sugar?" səsi | Xəritədə review yalnız mövcud səslərlə yazılıb, yeni səs 0 |
| İloranın qırmızı çantası (u5d5_c09) | verify/u5.md: çətirə qaytarılıb |
| Lamirin "I'm Russian." review sətri | verify/u3.md: adsız qadına keçib |
| Lamirin ikinci nömrəsi (u2x_c16, u2d8_c14) | verify/u2.md: adsız tələbə ilə əvəzlənib |
| "Elvin" iki adamdır: öyrənənin qardaşı (PERSONAJ K2) | Xəritə: u4d3_c05-də öyrənənin qardaşı **Murad**-dır (yazı tapşırığı, yeni səs 0) |
| u2d6_c13 üçün yeni səs | verify/u2.md: R1-ə keçib, səs 0 |
| "U1 üçün 50–80 yeni sətir" və "~20–60 sətir" təxminləri | Xəritə: cəmi 7 unikal sətir (T6) |
| Danışıq payı 45%, yoxsa ≤40%? | Ən yüksək pay U1-də 36.0%-dir (T5) |
| Ekran payı ≤20% | Kataloq §7: 6 ekranla mümkün deyil. Qərar T8-dədir |

---

## 4. Tam yoxlanmamış məqamlar
- Telefonda heç nə yoxlanmayıb: vaxtlar, emoji faktları ("Sənin əhvalın: 😊"), sürət 0.75/1.25, mikrofon icazəsi, kodla çəkilən yeni səhnələr.
- Proxy və bulud tanıması dərs ekranında işlədilməyib.
- Yeni səslərin tətbiqin ölçüsünə təsiri ölçülməyib.
- "Yer" yoxlaması açar sözlə aparılıb, 259 situasiyada yer tanınmayıb (MONOTONLUQ).
