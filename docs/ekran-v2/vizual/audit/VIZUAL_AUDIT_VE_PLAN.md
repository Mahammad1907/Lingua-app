# BilTalk — vizual keyfiyyət və səhnə müxtəlifliyi: audit və plan (birinci mərhələ)

Tarix: 17 dekabr 2026. Sahibin tapşırığı: “Ümumi vizual keyfiyyət və səhnə müxtəlifliyi qaydaları” (12 bölmə) + əlavələr: üslub **A**, L1 üçün ən azı 2 həll, 1.20 həddi sabit deyil, modul sistem ciddi araşdırılsın, qonşu dərs müqayisəsi, agentlər müstəqil işləsin, faktiki yoxlanan ilə plan əsaslı ayrılsın, kod dəyişməsin.

**Bu mərhələdə tətbiq kodu dəyişməyib.** L1 maketləri brauzerdə müvəqqəti prototiplə çəkildi: kod lokal dəyişdirildi, kadrlar çəkildi, sonra `git checkout` ilə geri qaytarıldı. Commit yoxdur, telefonda heç nə yoxlanmayıb.

Fayllar:
- Bu sənəd. Nəticələr, qərar tələb edən suallar və kod planı burada toplanıb.
- `VIZUAL_XERITE_640.csv`, `POOL_REVIEW_VIZUAL.csv`, `DERS_KONSEPSIYALARI.md`, `MONOTONLUQ_VIZUAL.md`, `tools/`. Bunları agent (Sonnet) hazırlayıb, mən yoxlamışam (§4).
- `sekil/`: sahibə göndərilən maket və ekran görüntüləri.
- ChatGPT tapşırığı: `docs/previews/ekranlar/CHATGPT_SEHNELER.md` (təsdiq gözləyir).

---

## 0. Qısa nəticə

1. **Düz kəsiyin səbəbi:** bütün personaj şəkilləri (HD olanlar da) **belindən kəsilmiş yarım bədəndir**. L1-də masa personajların arxasında çəkilir, ona görə kəsik xətti görünür. Həll qat sırasıdır: **fon → personaj → ön plan mebeli**. Ön plan mebeli kəsik xəttini həmişə örtür.
2. **Ən böyük vizual problem başqa yerdədir.** Səhnə teqli 220 tapşırığın demək olar heç biri hazırda şəkil göstərmir. 15 dekabrda 3D şəkillər silinib (`SCENE_IMAGES = {}`), yeni 2D şəkillər yalnız R1, L1 və S1 pilotlarına gəlib. Öyrənən hər ekranda eyni bənövşəyi kartı görür. Bu, eyni səhnənin təkrarından da böyük monotonluqdur.
3. **Mövcud şəkil kitabxanası da monotondur.** 8 fonun hamısı eyni şaftalı rəngdə və eyni düz bucaqda çəkilib, əksəriyyətində tağlı pəncərə və bitki var. Eyni üslubda yeni fon əlavə etmək kifayət etmir: rəng, işıq və bucaq da dəyişməlidir.
4. **Modul sistem** yüzlərlə şəklin yerinə ~20 məkan lövhəsi, ~10 personajın HD pozaları və ~40 əşya ilə 85 dərsə fərqli kimlik verə bilər. ChatGPT-dən yeni şəkillər ~1,8 MB, mövcud HD şəkillərdən hazırlananlar və deaktiv nüsxələr ~1,1 MB; cəmi ~2,9 MB, mövcud 4 fonun yenidən ixracı ilə ~3,0 MB (fayl ölçüləri nümunələrlə ölçülüb, §6).
5. **L1 üçün tövsiyə:** B (dairəvi masa ön planda). Personajlar HD gələndə böyüyür, deaktiv adam solğun nüsxə ilə göstərilir, səhnə böyük ekranda ~1.6-ya qədər böyüyür.

---

## 1. Yoxlama dərəcəsi: nə faktiki görüldü, nə plan əsasındadır

| Növ | Nə | Necə |
|---|---|---|
| **Faktiki (ekran görüntüsü, brauzer)** | L1 d4_c05: indiki, A, B, B+HD × 5 ölçü × başlanğıc/verilib/düz cavab/deaktiv | Playwright, Expo web, 2x |
| **Faktiki (ekran görüntüsü, brauzer)** | 26 nümunə ekran × 360×640 və 390×844: ana səhifə, Lüğətim, yeni söz, öyrət, seçim, “Düzünü seç”, yaz, səslə cavab, iki mesaj, izah, “Profil kartı”, sürüklə, “Kim nə dedi?” (uyğunlaşdır), imtahan seçimi, boş təkrar, R1 ×2, W1, S1, L1, U5 “Dinlə və anla”, U5 “Söhbəti tamamla”, U5 “Səslə soruş”, U5 “Söhbəti sırala”, U3 “Dinlə və təkrarla”, U4 “Səslə cavab” | eyni; sürüşmə, kəsilən mətn, ekrandan çıxan düymə ölçülüb |
| **Faktiki (piksel ölçüsü)** | personaj px/pt, fon və personaj WebP həcmi, HD İloranın çərçivəsi (0,576 = indiki 0,575) | PIL + DOM |
| **Faktiki: AÇILMADI** | dərsin girişi “intro” (`only=` süzgəci onu atır), U2 “uyğunlaşdır” u2d7a_c16 (pool-a keçib) | yoxlanmayıb |
| **Plan / xəritə əsasında** | 640 tapşırığın yeri, fonu, kamera planı, monotonluq riski; 921 pool/review sətri; 85 dərs konsepsiyası | agent skriptləri; xəritə mətni + B-teq |
| **Telefonda** | heç nə | — |

Vəziyyətlər: başlanğıc, dinləmə, deaktiv, verilib, düz cavab yalnız L1-də çəkildi. Klaviatura, səhv, köməklə, qismən, məşq, “Yoxlanmadı” və nəticə paneli bu mərhələdə yenidən çəkilmədi. Onların 4 ölçülük kadrları 16–17 dekabr işlərindən qalıb (`YOXLAMA_VE_ISLER.md`). Vizual dəyişiklik tətbiq olunanda (ikinci mərhələ) hamısı yenidən çəkiləcək.

---

## 2. L1 — tapıntılar və həllər

### 2.1 İndiki vəziyyətdə tapılanlar (kod + ekran)

| # | Problem | Səbəb (kod/şəkil) |
|---|---|---|
| L1 | Üç personaj belindən düz xəttlə kəsilir | Şəkillər yarım bədəndir. `L1Boards.tsx`-də masa (`b.table`) personajlardan **əvvəl** çəkilir |
| L2 | “Yapışdırılmış” görünüş | Kəsik xətti görünür, kölgə yoxdur, ayaq və stul yoxdur |
| L3 | Çay qadının qarşısında havada asılı görünür, altında ağ halqa | `b.held` şəkli personajın içinə qoyur, `b.ring` ağ çərçivədir. Masada kölgə yoxdur |
| L4 | Çay veriləndən sonra qırıq xətli boş sahə qalır | `b.plateEmpty` |
| L5 | Deaktiv İlora xəyal kimi görünür | Şəklin üstünə divar rəngi (açıq) 0,62 sıxlıqla çəkilir (`scene.offOpacity`) |
| L6 | Böyük ekranda yuxarıda və aşağıda boşluq qalır | Böyütmə həddi 1.20-dir (`ART_GROW_MAX`). 390×844-də boşluq yuxarıda 69, aşağıda 107 pt, 430×932-də 113 / 151 pt |
| L7 | Personajlar böyüyə bilmir | Kafe işçisi və topuzlu qadın ~420 px-dir. Böyüdüləndə 1,84–2,07 px/pt-yə düşürlər (ölçülüb). İloranın HD şəkli var, amma tətbiqdə işlənmir |
| L8 | Məntiq uyğunsuzluğu | `place: 'course'` (kurs dəhlizi fonu), amma ortada önlüklü **kafe işçisi** durur. Dərs “Necəsən?” mövzusundadır: “kursun istirahət otağı” daha uyğundur (sahibin nümunəsi) |
| L9 | Kişinin əlləri masanın kənarında itir | Masada oturan poza yoxdur |

### 2.2 Həllər (maket: `sekil/10_L1_variantlar_390.webp`, `11_L1_5olcu_*.webp`, `12_L1_deaktiv.webp`)

- **A — düz piştaxta, ön planda:** kəsiyi örtür, perspektiv xətləri var. Masa böyük düz taxta kimi ağır görünür. Tövsiyə etmirəm.
- **B — dairəvi masanın yaxın yarısı, ön planda (tövsiyə):** masanın uzaq kənarı belləri örtür, personajlar masanın arxasında oturmuş kimi görünür. Çay seçilən adamın qarşısında masanın üstündə durur, altında yumşaq kölgə var, ağ halqa yoxdur. Çay veriləndən sonra qırıq xətli boşqabın yerinə solğun boş nəlbəki qalır. Masanın arxasında incə kölgə var.
- **B + HD (hədəf):** personajlar boş yeri doldurur. İlora HD ilə 430 pt ekranda 3,93 px/pt-dir, təmizdir. Kafe işçisi və qadın HD gələnə qədər böyüdülmür (Paket 1).

**Ölçülər (ölçülüb; pt; yuxarı = sual ilə səhnə arası, aşağı = səhnə ilə “İndi dinləyə bilmirəm” arası):**

| Ölçü | İndi: səhnə / yuxarı / aşağı | B+HD: səhnə / yuxarı / aşağı | Sürüşmə |
|---|---|---|---|
| 360×640 | 194–461 / 22 / 60 | 194–461 / 22 / 60 (dəyişmir) | başlanğıcda 0. Düz cavab panelində 1 var, bu köhnədir (C variantı) |
| 360×740 | 194–561 / 22 / 60 | 194–561 / 22 / 60 | 0 |
| 375×667 | dəyişmir | 195–487 / 23 / 61 | 0 |
| 390×844 | 241–618 / 69 / 107 | 194–665 / 22 / 60 | 0 |
| 430×932 | 285–662 / 113 / 151 | 223–725 / 51 / 88 | 0 |

**1.20 həddi:** faktiki ölçüyə görə, kiçik və orta ekranlarda (≤ 360×740) 1.20 artıq yeri doldurur. 390 və 430 ekranlarda doldurmaq üçün ~1.4–1.6 lazımdır. Təklif: həddi sabit rəqəm kimi deyil, “boş yer qədər, amma personajın şəkli ≥ 3 px/pt qalana qədər” qaydası ilə hesablamaq. Personaj sərhədə çatanda artan yeri masa və divar götürür. Beləliklə HD şəkil gələn kimi personajlar özü böyüyür, kodda yeni hədd yazmaq lazım gəlmir.

**Personaj keyfiyyəti (px/pt, ölçülüb):**

| | indi 390×844 | indi 430×932 | B+HD 390×844 | B+HD 430×932 |
|---|---|---|---|---|
| kafe işçisi (HD yoxdur) | 2,52 | 2,52 | 2,06 ✗ | 1,84 ✗ |
| topuzlu qadın (HD yoxdur) | 3,01 | 3,01 | 2,32 ✗ | 2,07 ✗ |
| İlora (HD var) | 2,72 | 2,72 | 4,41 ✓ | 3,93 ✓ |

### 2.3 Deaktiv personaj (`sekil/12_L1_deaktiv.webp`)

| Variant | Görünüş | Xərc |
|---|---|---|
| İndi: divar rəngi 0,62 | xəyal kimi ağarır | 0 |
| Boz örtük (#8F877F, 0,5) | dəri qəhvəyiləşir, “günəşdən yanıb” kimi görünür | 0 |
| Tünd kölgə (#5E5A57, 0,38) | dəri tündləşir | 0 |
| **Solğun nüsxə (təklif)** | rəng 25%, kontrast 80%. Təbii “söndürülüb” kimi oxunur, şəffaflıq yoxdur | Hər personaj üçün skriptlə hazırlanan bir fayl: 16 KB (indiki ölçü), 39 KB (HD). Yeni rəsm və paket lazım deyil |

RN `filter: grayscale` sınanmadı: rəsmi sənədlər bu mühitdən açılmadı, iOS dəstəyi təsdiqlənmədi. Ona görə fayl yolunu təklif edirəm.

### 2.4 Hələ həll olunmayan
- Əllər masada: Paket 2 (7 poza).
- L8: məkan seçimi sahibin qərarıdır. Ya fon “kursun istirahət otağı” olur (Paket 3, Prompt 1), ya da kafe işçisinin yerinə kurs işçisi gəlir (məsələn, eynəkli qadın).
- Sonrakı mərhələ (iş siyahısında var): çayın yumşaq hərəkəti, S1-dən sonra ağız hərəkəti, DAN-13 (zəif cihazda animasiya azalır).

---

## 3. Bütün tətbiq — faktiki tapıntılar (ekran görüntüsü: `sekil/13_canli_ekran_problemleri.webp`, `14_sehnesiz_tapsiriq.webp`)

| # | Ekran | Problem | Sübut | Prioritet |
|---|---|---|---|---|
| T1 | Səhnə tapşırıqları (220) | Şəkil yoxdur. Situasiya səhnəni mətnlə təsvir edir | `src/config/sceneImages.ts`: `SCENE_IMAGES = {}`. u5d3_c06, u2d7a_c12 kadrları | **yüksək** |
| T2 | u5d3_c06 və oxşarları | Situasiya mətni cavabı verir (“telefon masanın üstündə” → `on`). AGENTS 21 ilə ziddiyyət | kadr | yüksək. Məzmun dəyişikliyidir, şəkil gələndə mətn düzəlir. **Təsdiq lazımdır** |
| T3 | 360×640, 9 dərs ekranı: seçim, imtahan, “Profil kartı” tapşırığı (u4d6_profile — dərs kartıdır, Profil tabı deyil), sürüklə, izah, U3 “Dinlə və təkrarla” (u3d2a_c07), U5 “Dinlə və anla” (u5d3_c04), U4 “Səslə cavab” (u4d2a_c14), “Düzünü seç” (u2d7a_c12) | Ekran sürüşür, son variant kəsilir. AGENTS 9 pozulur | `scrollers=1`, kadr | yüksək |
| T4 | İzah kartı (u3d5a_c09t) | “Necə qurulur?” düsturu hərf-hərf şaquli düzülür | kadr 360 və 390 | orta. Brauzerdə görünür, telefonda yoxlanmalıdır |
| T5 | Təkrar (boş) | “Bu gün təkrar yoxdur” tamamilə qara fondadır, tətbiqin dizaynına uymur | kadr | orta |
| T6 | L1 | L1–L9 (§2) | kadr | yüksək |
| T7 | Şəkil kitabxanası | 8 fonun hamısı eyni palitra və eyni bucaqda, əksəriyyətində eyni motivlər (tağlı pəncərə, bitki) | `sekil/15_movcud_fonlar.webp` | yüksək (müxtəliflik) |
| T8 | B-teq faylı | U1–U3-də 17 tapşırığa `tessa_*` fiquru yazılıb (d2_c05, d8_c03, u2d4_c16 …). Kanon: Tessa Bölmə 4-dən | `B_vizual_teq.csv` | orta (planda düzəlir, kod hələ işlətmir) |
| T9 | R1 pilotu (lövhə) | Kəsik problemi yoxdur: üzlər çərçivəli portretdədir (bilərəkdən yaxın plan, qorunur) | kadr | — |
| T10 | S1 pilotu | Danışan üz yaxın plandır, problem yoxdur | kadr | — |
| T11 | Ana səhifə, Lüğətim | Problem yoxdur (Lüğətim tab-dır, sürüşməsi normaldır) | kadr | — |

Problemi olmayan ekranlara (T9–T11) toxunulmayacaq.

---

## 4. 640 tapşırığın xəritəsi (agent işi, mənim yoxlamam)

Agent (Sonnet) ayrıca işləyib: `VIZUAL_XERITE_640.csv` (640 × 20 sütun, hər sahənin mənbəyi yazılıb), `POOL_REVIEW_VIZUAL.csv` (pool 159 + 31 əkiz, review 555 + 176 əkiz), `DERS_KONSEPSIYALARI.md` (85 dərs; əvvəlki və növbəti dərslə müqayisə), `MONOTONLUQ_VIZUAL.md` (ölçülən tapıntılar və hədd təklifləri).

**Özüm yenidən saydım (B-teq faylından, öz skriptimlə):**
- Bölgü **220 / 366 / 54**-dür. 224 / 362 / 54 köhnə xülasədir. C qərarının qalan 3 teqi (`u2d1a_c10`, `u4d1_c13`, `u6d1_c02`) də keçsə, 217 / 369 / 54 olar ✓.
- Fonu olmayan səhnə tapşırığı 57-dir, 28-i U4-dədir ✓.
- U5-də d3 (9/10) və d4 (5/7) `DrawnScene_room`-dur, imtahanda da var ✓.
- U1–U3-də Tessa fiquru 17 tapşırıqdadır ✓ (T8).
- Fonların sayı: kafe masası 21, otaq (kod) 19, ziyafət 15, kurs 15, mətbəx 12 ✓.

**Agentin zəif və ya ziddiyyətli təklifləri (düzəlişim):**
1. *“Bir fonu 4 kəsiyə bölmək” (tam / sol / sağ / yuxarı).* 720×1080 fonun yarısı ekrana böyüdüləndə keyfiyyət düşür, eyni otaq yenə tanınır. **Rədd**: fondan kəsik götürülmür (1024 px fonun yarısı 430 pt-də ~1,2 px/pt verir, §8.3 pozulur). Yaxın plan lazımdırsa, ayrıca fon kimi çəkilir.
2. *“İşıq tonu = rəng örtüyü”.* Sahib açıq deyib: “sadəcə fonun rəngini dəyişmək kifayət deyil”. **Rədd**: gün vaxtı yalnız yeni fonda çəkilir (Paket 3), örtük ancaq zəif bir əlavə ola bilər.
3. *Bəzi dərslərdə təklif olunan yer tapşırığın öz mətninə ziddir.* Məsələn: U3.d4 mətndə hosteldir (4/5), təklif “qatar”dır; U2.d3b mətndə kursdur, təklif “hava limanı”dır; U1.d6 mətndə oteldir, təklif “küçə”dir. Məzmun dəyişmədən bu mümkün deyil. **Qayda**: vizual kimlik mətndəki yerə tabedir. Yer yalnız sahibin təsdiqi ilə dəyişir.
4. *85 fərqli “kimlik adı”.* Bu, 85 ayrı fon demək deyil. §5.2-də ~20 məkan lövhəsində qruplaşdırdım.
5. Agent “ardıcıl dərs” üçün xəritənin sırasını götürüb. Tətbiqin həqiqi sırası `lessonOrderMap.json`-dadır. Yoxlama (§7) həqiqi sıranı götürməlidir.

---

## 5. Modul səhnə sistemi

### 5.1 Qatlar

| Qat | Nə | Mənbə | Qayda |
|---|---|---|---|
| 1 Fon | Personajsız məkan lövhəsi, 2:3 | ChatGPT (HD, 1024×1536), tətbiqə də 1024×1536 | Aşağı 40% boş döşəmədir. Kamera həmişə göz səviyyəsindədir, üfüq eyni hündürlükdə (personajlar göz səviyyəsində çəkilib). Hər məkanın öz palitrası və işığı var |
| 2 Personaj | Bel üstü kəsik, eyni çərçivə və miqyas. Pozalar: sakit, danışır, dinləyir, gülür, masada | ChatGPT HD | Kəsik xətti **həmişə** 3-cü qatın arxasında qalır |
| 3 Ön plan | Masa, piştaxta, resepsiya, dayanacaq məhəccəri | kod (SVG, 0 KB) və ya Paket 4 | Personajın aşağı 15–20%-ni örtür. Altında personaja kölgə düşür |
| 4 Əşya | Çay, telefon, açar, çətir … | mövcud `cut/` + `20-Props` | Masanın səthində dayanır, altında yumşaq kölgə olur |
| 5 Kompozisiya | “3 nəfər masada”, “2 nəfər piştaxtada”, “1 nəfər yaxın plan”, “növbə/dayanacaq”, “əşyalar masada (öyrənənin gözü ilə)”, “çiyin üstündən” | kodda hazır şablonlar (data) | Dərs şablon + məkan + əşya + personaj sayı seçir |

Fərq yalnız fonla yaranmır. Bir məkan lövhəsi 2–6 dərsdə başqa kompozisiya, kamera (yaxın / orta / geniş), personaj sayı, əşya və hərəkətlə işlənir. Ardıcıl iki dərs eyni lövhəni yalnız hekayə davamı olanda paylaşır.

### 5.2 Məkan lövhələri (≈20). Hansı dərslər işlədir (mətndəki yerə görə, `DERS_KONSEPSIYALARI.md`)

| Lövhə | Vəziyyət | Dərslər (nümunə) |
|---|---|---|
| Kafe masası | var | U1.d5, U1.d7, U5.d2, U6.d5 |
| Kafe piştaxtası / kassa | YENİ (P3-4) | U6.d8, U6.exam, U1.d5 (sifariş) |
| Kurs dəhlizi (səhər) | var | U1.d2, U2.d2 |
| Kursun istirahət otağı | YENİ (P3-1) | U1.d4 (L1 pilotu), U1.d7 |
| Qeydiyyat foyesi | YENİ (P3-2) | U1.d2, U2.d5, U2.d8 |
| Sinif | YENİ (P3-3) | U2.d3a, U2.d5_2, U1.d4 |
| Ziyafət otağı | var | U1.d3, U1.d8, U4.d6 |
| Bakı küçəsi (səhər) | YENİ (P3-5) | U1.d1, U1.d6 |
| Avtobus dayanacağı | var (HD) | U2.d1b, U3.d6_2 |
| Otel lobisi | var (HD) | U2.d1a, U2.d4, U2.d4_2, U1.d6 |
| Hava limanı | var (HD) | U2.d3c, U2.exam |
| Ofis | YENİ (P3-6) | U2.d6, U2.d6_2 |
| İdman zalı | YENİ (P3-7) | U2.d7a, U2.d7a_2, U2.d7b |
| Dil klubu (axşam) | YENİ (P3-8) | U3.d1, U3.d1_2, U3.d2b |
| Hostel ümumi otağı (gecə) | YENİ (P3-9) | U3.d2a, U3.d3a–U3.d5b |
| Qatar | var (HD) | U3.d4 (mətndə varsa), U6.d4 |
| Mənzil girişi | var (HD) | U4.d1, U5.d4 |
| Qonaq otağı | YENİ (P3-10) | U4 ailə dərsləri |
| Mətbəx | var | U4.d3, U5.d3, U6.d1, U6.d2, U6.d6 |
| İtmiş əşyalar | YENİ (P3-11) | U5.d5 |
| Bazar | YENİ (P3-12) | U6.d3 |

U3-ün hostel zolağı (5 ardıcıl dərs) mətnin özündədir. Burada müxtəlifliyi lövhə dəyişməklə deyil, kompozisiya, işıq və alt məkanla vermək olar: qəbul → yataq otağı (gecə) → mətbəx → həyət. Lövhə dəyişsə, bu məzmun dəyişikliyi olar və sahibin qərarını tələb edir (§9).

### 5.3 Təkrar (review, pool) üçün
- Eyni bacarıq başqa kompozisiyada verilir: cavabın yeri dəyişir (məsələn, telefon masada → stulda → çantada), personajların sırası qarışdırılır, kamera başqa olur.
- POOL_REVIEW xəritəsində “yüksək əzbər riski” 26 review və 17 pool sətrindədir. Onlar kompozisiya qaydası ilə avtomatik fərqlənəcək (kod, yeni şəkil lazım deyil).

---

## 6. Yeni şəkil ehtiyacı və həcm (ölçülüb)

| Paket | Say | Tətbiqə ölçü | Bir faylın həcmi (ölçülüb) | Cəmi |
|---|---|---|---|---|
| 1 HD köməkçilər (4 × 4 vəziyyət) | 16 | 700 px hündürlük | 33–38 KB | ~560 KB |
| 2 Masada pozalar | 7 | 700 px | ~38 KB | ~270 KB |
| 3 Yeni məkan lövhələri | 12 | 1024×1536 (fon ≥ 2 px/pt üçün) | 57–104 KB (ölçülmüş 6 fonun ortası ~73) | ~880 KB |
| 4 Ön plan mebeli (istəyə bağlı) | 5 | 1080×360 | ~25 KB (təxmin, şəkil gələndə ölçülür) | ~125 KB |
| Mövcud HD-dən hazırlanacaq: İlora, Lamir, Tessa × 4 vəziyyət (~35 KB) + 5 HD fon (ölçülüb: 57+70+104+67+61 KB) | 17 | eyni | ölçülüb | ~780 KB |
| Deaktiv nüsxələr (skript) | ~10 | eyni | 16–39 KB | ~300 KB |
| **Cəmi** | | | | **~2,9 MB** (ChatGPT-dən yeni ~1,8 MB); 4 fonun yenidən ixracı ilə ~3,0 MB |

İndi tətbiqdə olan 4 fon (kafe masası, kurs, ziyafət, mətbəx) 720×1080-dir və 430 pt-də ~1,8 px/pt verir, yəni §8.3-ün 2 px/pt həddindən aşağıdır. Onların 1024×1536 mənbəyi `docs/ekran-v2/vizual/chatgpt/`-də var: ikinci mərhələdə yenidən ixrac olunur (+~4 × 30 KB, yuxarıdakı cəmə daxil deyil). O vaxta qədər “Müvəqqəti həllər” siyahısındadır. Paket 4-ün həcmi təxminidir (“Müvəqqəti həllər” siyahısına düşür), şəkil gələndə ölçüləcək.

**AGENTS 16 (tətbiq böyüməməlidir):** təklif belədir: tətbiqin içində yalnız Bölmə 1–4-ün işlətdiyi şəkillər qalsın. Bölmə 5–6-nın lövhələri və əşyaları (itmiş əşyalar, bazar və onların əşyaları) bölmə açılanda yüklənsin, audio ilə eyni sistemlə. Bölmələr arasında bölgünün dəqiq KB-ı hər faylın hansı bölmədə işləndiyi kodda yazılanda hesablanacaq. İndilik bu, “Müvəqqəti həllər” siyahısına düşür. Yeni şəkillərin çoxu (köməkçilər, kurs, kafe, otel, klub, hostel) Bölmə 1–4-ə gedir. **Təsdiq lazımdır.** Səs və paket əlavəsi yoxdur.

Zəif Android cihazları: 1024×1536 fon açılanda yaddaşda ~6,3 MB tutur, indiki 720×1080 isə ~3,1 MB (4 bayt/piksel). Bir ekranda yalnız bir fon olur. Zəif cihazda 720×1080 nüsxəyə keçmək imkanı ikinci mərhələdə ölçülüb qərarlaşacaq. Əlavə animasiya yoxdur (DAN-13 dəyişmir). Bir ekranda ən çox 1 fon + 3 personaj + 2 əşya olur, indiki kimi.

---

## 7. Avtomatik yoxlama planı (`check-visual-variety`, yalnız hesabat)

- **Mənbə:** `VIZUAL_XERITE_640.csv` + `POOL_REVIEW_VIZUAL.csv` + həqiqi dərs sırası (`lessonOrderMap.json`). Səhnələr koda keçəndə mənbə data olacaq (`scene: { place, composition, camera, props }`).
- **Yalnız hesabat verir:** `check-all` siyahısında görünür, amma səhv saymır, GitHub qırmızı olmur. Hədlər sahib təsdiqləyəndən sonra səhvə çevrilə bilər.
- **Hədlər** (faktiki paylanmaya görə, `MONOTONLUQ_VIZUAL.md` §11; bugünkü saylar):

| Yoxlama | Hədd | Bu gün |
|---|---|---|
| Eyni məkan lövhəsi ardıcıl dərslərdə (hekayə davamı istisnadır) | ≥3 | 3 |
| Bir dərsdə eyni lövhə + eyni kompozisiya | ≥3 | yeni sahədir |
| Yan-yana iki səhnə tapşırığında eyni fiqur dəsti | ≥1 | 7 |
| Eyni kamera planı ardıcıl | ≥5 | 2 |
| Qonşu dərslərin ilk səhnəsi eyni lövhə (hekayə davamı istisnadır) | ≥1 | 16 (hekayə davamı cütləri hələ çıxarılmayıb) |
| Dərs daxilində yan-yana eyni lövhə | ≥2 ardıcıl cüt | 17 dərs (52 cüt) |
| Eyni avatar ≥3 ardıcıl tapşırıqda | ≥3 | 8 |
| Səhnə teqli, amma lövhəsi yoxdur | 0 | 57 |
| Review/pool ana tapşırıqla eyni kompozisiya və cavab yeri | 0 | 26 + 17 |
| Tessa fiquru U1–U3-də | 0 | 17 |
| Situasiya mətni cavabın sözünü deyir (yer ön sözləri) | hesabat | yeni |

- **Avtomatik yoxlamanın tuta bilmədikləri** ekran görüntüsü ilə yoxlanır: kəsik xətti, üzün balonla örtülməsi, havada asılı əşya, perspektiv. Hər yeni səhnə 5 ölçüdə çəkilir (`docs/YOXLAMA_SIYAHISI.md`-yə bənd əlavə olunacaq).

---

## 8. Daimi dizayn qaydaları (təklif; təsdiqdən sonra `docs/BIRTALK.md`-yə)

1. **Qat qaydası:** fon → personaj → ön plan. Yarım bədən personajın kəsik xətti heç vaxt görünmür: həmişə masa, piştaxta və ya başqa ön plan əşyası onu örtür. Bilərəkdən yaxın plan (portret, danışan üz) istisnadır.
2. **Əşya təması:** masadakı əşyanın altında yumşaq kölgə olur. Əşya havada qalmır, personajın “içində” çəkilmir.
3. **Keyfiyyət:** fon ≥ 2 px/pt (ona görə fon 1024×1536 ixrac olunur: 430 pt enində 2,38 px/pt). Personaj şəkli yalnız ≥ 3 px/pt qalana qədər böyüdülür (böyütmə sərhədi; indiki art 1 ölçüsü — 2,5–3 px/pt — saxlanır, kiçildilmir). Səhnə boş yer qədər böyüyür. Dartılma yoxdur.
4. **Balon:** heç vaxt üzü və saçı örtmür.
5. **Deaktiv:** solğun nüsxə. Şəffaflıq yoxdur, arxadakı əşya bədəndən görünmür.
6. **Dərsin kimliyi:** hər dərsin məkan lövhəsi, kompozisiyası, işığı və əsas əşyası var. Ardıcıl dərslər eyni lövhəni yalnız hekayə davamı olanda paylaşır. Kimlik tapşırığın mətnindəki yerə tabedir.
7. **Müxtəliflik rəngdən başlamır:** məkan, kamera, personaj sayı, kompozisiya, hərəkət və əşya. Yeni fonun öz palitrası olur. Mövcud şaftalı palitra yalnız kafe və kursa aiddir.
8. **Sabit qalanlar:** personaj üzləri, üslub, şrift, rənglər, ikonlar, mikrofon, ▶, Kömək, nəticə paneli, naviqasiya, toxunma davranışı. Öyrənən idarəetməni yenidən öyrənmir.
9. **Təkrar:** review və pool eyni bacarığı başqa kompozisiyada verir. Cavabın yeri dəyişir.
10. **Situasiya mətni** şəkildə görünən cavabı söyləmir.

---

## 9. Sahibin qərarını gözləyən suallar

1. L1: **B** (dairəvi masa) təsdiqlənirmi? Deaktiv görünüş “solğun nüsxə” olsunmu?
2. L1 məkanı: “kursun istirahət otağı” (yeni fon) olsun, yoxsa kurs dəhlizində qalıb kafe işçisi başqa personajla əvəz olunsun?
3. Böyütmə: sabit 1.20 yerinə “boş yer + ≥ 3 px/pt” qaydası olsunmu?
4. ChatGPT paketləri: 1 (HD köməkçilər) və 3 (12 məkan) ən vacibdir. 2 (masada pozalar, 7 şəkil) tövsiyə olunur, 4 istəyə bağlıdır. Hansıları göndərək?
5. Həcm: Bölmə 1–4-ün şəkilləri tətbiqin içində qalsın, 5–6-nınkılar yüklənsin? (cəmi ~3,0 MB, 4 fonun yenidən ixracı daxil; indi `assets/screens` faylları 388 410 bayt)
6. T2: şəkil gələn tapşırıqlarda situasiya mətnindən cavabı verən hissə çıxarılsınmı? Bu məzmun dəyişikliyidir.
7. Mətnə zidd məkan təklifləri (§4, 3-cü bənd): yer olduğu kimi qalsın, yoxsa bəzi dərslərin mətni dəyişsin?
8. T8: B-teq faylındakı 17 Tessa fiquru yad qadına (`bun` / `glasses`) çevrilsinmi?

---

## 10. Kod dəyişikliyi planı (ikinci mərhələ, təsdiqdən sonra)

1. **Ortaq hissələr:**
   - `SceneStage` komponenti: qat sırası, ön plan (SVG masa, piştaxta), əşya kölgəsi, solğun nüsxə, böyütmə qaydası (px/pt sərhədi).
   - `scene` tokenləri.
   - T3 (360×640 sürüşmə), T4 (izah düsturu) və T5 (boş təkrar ekranı) düzəlişləri.
2. **L1:** `L1Boards`-ı `SceneStage`-ə keçirmək (B), HD İlora, çayı masaya qoymaq, boş nəlbəki. L8 məkan qərarı.
3. **Şəkillər gələndə:** kəsmə və ölçmə skripti (`measure-*`), HD köməkçilər, məkan lövhələri.
4. **Səhnə tapşırıqları (T1):**
   - əvvəl U1–U4-ün səhnə teqli tapşırıqları;
   - sonra U5–U6 (yükləmə sistemi ilə, AGENTS 16);
   - hər tapşırığa `scene: { place, composition, camera, props }` sahəsi.
5. **`check-visual-variety`** (yalnız hesabat) və yeni `check-screens` sərhədləri (kəsik xətti ön planın arxasında, ≥ 3 px/pt).
6. **Qaydalar** `BIRTALK.md`-yə, “Müvəqqəti həllər” `YOXLAMA_VE_ISLER.md`-yə.
7. **Yoxlama:**
   - hər addım 5 ölçüdə və 13 vəziyyətdə çəkilir;
   - `check-all` tam yaşıl olmalıdır;
   - sonda bir Opus yoxlaması;
   - telefonda yoxlanmayanlar ayrıca qeyd olunur.

Bu işdə dəyişməyənlər: 6 ekran kataloqu, T1–T11 qərarları, dərs məzmunu (sahibin ayrıca təsdiqi olmadan), kanon, qiymətləndirmə, XP, xal, təkrar intervalları, səs kimliyi.
