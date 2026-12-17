# Sürüşmə 360×640 — səbəb, düzəliş, nəticə (17 Dek 2026)

Sahibin tapşırığı (17 Dek): 128 dinləmə tapşırığının 75-i 360×640-da sürüşürdü. Kök səbəbi tapmaq, ortaq sistemdə düzəltmək, başqa ekran növlərini də yoxlamaq, avtomatik qoruyucu qurmaq.

## 1. Kök səbəb

Sığdırma sistemi (`DesignLesson.tsx`, ekran effekti) yer çatmayanda yalnız **kartın içini** kiçildirdi və bu ardıcıllıqla:
1. şəkillər 0.6-ya qədər;
2. yığcam sətirlər;
3. şəkillər 0.4-ə qədər;
4. sonra sürüşmə.

Kartdan kənardakı ortaq hissələr **heç vaxt kiçilmirdi**. 360×640-da bunlar ekranın təxminən 60%-ni tuturdu:

| Hissə | Hündürlük |
|---|---|
| Başlıq (geri düyməsi 52 pt) | 68 pt |
| Alt panel (“İndi dinləyə bilmirəm” 44 + Yoxla 60 + boşluqlar) | 138 pt |
| Səhifə boşluğu + ehtiyat | 22 + 16 pt |
| Səs kartı (yığcamda belə) | 92 pt |
| Tapşırıq başlığı | 80 pt |

Dinləmə tapşırıqlarının çoxunda şəkil yoxdur, ona görə 1-ci və 3-cü addım heç nə vermirdi. Kart dərhal “yığcam”a, oradan da sürüşməyə düşürdü.

Problem yalnız dinləmədə deyildi. Mövcud “Ekran yoxlaması” brauzerdə bütün dərslərə (1447 ekran) işlədiləndə 360×640-da **734 ekran** sığmırdı.

## 2. Düzəliş (ortaq sistem, sahibin ardıcıllığı ilə)

Yeni **“sıx” (snug) addımı** (`SnugFit` konteksti, `parts.tsx`) — yer çatmayanda **ilk addım**, şəkildən əvvəl:

**Boşluqlar:**
- başlıq 68 → 50 pt (geri düyməsi 44 pt, hələ tam toxunma sahəsi);
- səhifə boşluğu 6/16 → 2/4;
- ehtiyat 16 → 4 pt;
- kart boşluqları 14 → 10 (yığcamla 8 → 6);
- başlıq və nişan arası 4 → 2;
- alt panel: üst 8 → 4, aralıq 12 → 6.

**Düymələr:**
- Yoxla / Davam et 60 → 52 pt (≥ 48);
- “İndi dinləyə / danışa bilmirəm” kapsulu 44 → 38 pt + 6 pt toxunma payı (nəticə panelindəki kiçik kapsul kimi).

**Dekorativ hissələr:**
- situasiya kartının sənəd ikonu gizlənir (mətn tam enə yayılır, çox vaxt bir sətir az olur; yazanın üzü qalır);
- səs kartında dalğa xətti 16 → 10, ▶ 52 → 46;
- Yeni söz kartının sətir ikonları gizlənir (yalnız sıx + yığcamda);
- tapşırıq başlığı 32 → 28 pt (yeganə mətn kiçilməsi; başlıq yenə ən iri yazıdır, əsas mətn və cavab variantları eyni ölçüdə qalır).

**Sonra əvvəlki addımlar:**
1. şəkillər 0.6-ya qədər;
2. yığcam (kart içi boşluqlar);
3. şəkillər 0.4-ə qədər.

Komponentlərin öz sıx forması:
- telefon klaviaturasında ekranın boşluqları kiçilir (etiket nömrənin üstündə qalır, nömrə tam ölçüdə — yoxlayıcının qeydi);
- söz sürükləmədə nişan 32 pt;
- mikrofon dairəsi 0.68 (mikrofon 76 pt, üst-üstə düşməz);
- ifadə kartı;
- mesajdakı foto yeri indi digər şəkillər kimi kiçilir.

**Sürüşmə yalnız kart ekranın özünə sığmayanda** açılır (ehtiyat boşluq sürüşmə səbəbi deyil). Sonradan qısalan kartda sürüşmə bağlanır.

**Böyük ekranlar dəyişmir:** sıx addım yalnız kart tam ölçüdə sığmayanda işləyir. 390×844 və 430×932-də 128 dinləmə tapşırığının ekran görüntüləri piksel-piksel eynidir (fərq yalnız variantların təsadüfi sırasıdır).

**Kart dəyişəndə:** başlıq və alt panel yeni kart sığdırılana qədər əvvəlki kartın sıx halını saxlayır — kiçik telefonda hər “Davam et”də başlıq və düymə bir anlıq böyüyüb yenidən kiçilmir (yoxlayıcının qeydi).

**Klaviatura:** açıq olanda sıx addım işləmir (əvvəlki kimi); bağlananda kart tam ölçüdən yenidən sığdırılır (sıx kart da).

**Nəticə paneli:** eyni kartda sıx rejim saxlanır (əvvəl panel çıxanda başlıq 44 → 52 pt sıçrayırdı). Panel və düymələri tam görünür. Panelin altında səhifə sürüşə bilir — bu əvvəldən belədir, cavaba geri baxmaq üçündür.

**Yalnız veb-də olan xəta da düzəldi:** “Müəllim izahı” düsturunun hissələri (`flex: 0`) brauzerdə hərf-hərf şaquli düzülürdü. Telefonda düz idi, amma veb auditi bu kartları ~190 pt artıq ölçürdü.

## 3. Nəticə (brauzer, Chromium; telefonda yoxlanmayıb)

**128 dinləmə tapşırığı, başlanğıc vəziyyəti:**

| Ölçü | Əvvəl | Sonra |
|---|---|---|
| 360×640 | 75 | **0** |
| 360×740 | 0 | 0 |
| 375×667 | — | 0 |
| 390×844 | 0 | 0 |
| 430×932 | — | 0 |

**Bütün tətbiq** (“Ekran yoxlaması”, 1447 ekran: əsas + 2-ci variant), sığmayan ekranlar:

| Ölçü | Əvvəl | Sonra | Bunlardan “Müəllim izahı” |
|---|---|---|---|
| 360×640 | 734 | **61** | 28 |
| 375×667 | 586 | **33** | 23 |
| 360×740 | 135 | **15** | 14 |
| 390×844 | 20 | **5** | 5 |
| 430×932 | 13 | **1** | 1 |

**Vəziyyətlər** (4 tapşırıq × 5 ölçü: başlanğıc, Kömək açıb-bağlamaq, dinləmə, seçim, yoxlama paneli):
- sürüşmə 0;
- əsas düymə ekrandan çıxmır;
- panel tam görünür.

Şəkillər: `sekil/21_surusme_evvel_sonra_360x640.webp`.

## 4. Qalan istisnalar (səbəbi ilə; `scripts/lib/fit-known.json`)

**1. “Müəllim izahı” kartları** — 360×640-da 28, 430×932-də belə 1.
- Uzun qayda mətnidir; oxu kartıdır.
- Mətni gizlətmədən bir ekrana sığmır.
- **Sahibin qərarı lazımdır:** iki səhifəyə bölmək, yoxsa yalnız bu oxu kartında sürüşməyə icazə vermək.

**2. Başqa 33 ekran (360×640)** — öz sıx forması hələ olmayan növlər:
- uzun Yeni söz kartları (nümunə + qeyd + söz-söz zolağı);
- “Mesaj yaz” / “Sualı qur” / “Cümləni qur” (söz daşları 2–3 sıra);
- “Söhbəti sırala / tamamla” (3–4 balon, hər biri 2–3 sətir);
- “Profil kartı”.

Növbəti addım: hər növün öz sıx forması (söz daşları, söhbət balonu, Yeni söz kartı). Siyahı yalnız kiçilir.

**3. Foto yeri** (“Şəkil burada olacaq”): 360/375-də 60%-ə qədər kiçilir. Auditin “kiçik şəkil” xəbərdarlığı (13 ekran). Real şəkil gələndə yenidən baxılmalıdır.

**4. Klaviatura açıq:**
- qaydaya görə (25 Noy) heç nə kiçilmir, səhifə sahəyə sürüşür;
- sıx rejim klaviatura açıq olanda işləmir;
- dəyişməyib.

**5. Böyük şrift (əlçatanlıq):**
- brauzerdə yoxlanmadı;
- sistem eyni ardıcıllığı keçir, sığmayanda sürüşmə açılır — məzmun kəsilmir;
- telefonda baxılmalıdır.

## 5. Avtomatik qoruyucu

- `scripts/audit-fit.cjs`: “Ekran yoxlaması”nı (`src/app/audit.tsx`) brauzerdə 5 ölçüdə işlədir (veb-də `?from=&to=` hissələri, nəticə `window.__fitAudit`-də).
- Məlum siyahı ilə müqayisə edir: `scripts/lib/fit-known.json`, səbəbli; yalnız kiçilir.
- **Yeni** sığmayan, kəsilən və ya çox kiçik şəkilli ekranda **qırmızı** olur.
- GitHub: `.github/workflows/fit.yml` (“Ekran sığması”) `src/`, `assets/` dəyişəndə 5 ölçünü paralel işlədir.
- `--compare fayl.json` saxlanmış nəticəni brauzersiz yoxlayır.
- Kartdakı düymələr kartın içindədir. Alt düymələr ayrıca paneldədir, kart sığanda örtülmür. “Kəsilir” = sürüşmə bağlı olduğu halda kart ekrandan uzundur; audit bunu ayrıca yazır.

## 6. Qalan ekranlar (360×640, “Müəllim izahı”ndan başqa)

| Dərs | Kart | Başlıq | Artıq (pt) |
|---|---|---|---|
| `a1_en_b6_d7` | `u6d7_c03` | What's your favorite food? | 125 |
| `a1_en_b2_d2_2` | `u2d2_c14` | Söhbəti tamamla | 93 |
| `a1_en_b6_d5` | `u6d5_c06` | That's all, thanks. | 71 |
| `a1_en_b2_exam` | `u2x_c16` | Söhbəti sırala | 55 |
| `a1_en_b3_d6` | `u3d6_c04` | I live in [şəhər] | 54 |
| `a1_en_b5_d3` | `u5d3_c03` | Where's my phone? | 50 |
| `a1_en_b5_d4_2` | `u5d4_c21` | They're in your bag. | 50 |
| `a1_en_b4_d7_2` | `u4d7_profile` | Profil kartı | 39 |
| `a1_en_b4_d5_2` | `u4d5_c08` | Do you have a brother? | 34 |
| `a1_en_b2_d2_2` | `u2d2_c14` (2-ci variant) | Söhbəti tamamla | 32 |
| `a1_en_b2_d6_2` | `u2d6_c13` (2-ci variant) | Söhbəti sırala | 28 |
| `a1_en_b2_d7a_2` | `u2d7b_c04` | thirty · forty · fifty · sixty | 26 |
| `a1_en_b3_d3a_2` | `u3d3a_c12` | Söhbəti sırala | 26 |
| `a1_en_b3_d3a_2` | `u3d3a_c12` (2-ci variant) | Söhbəti sırala | 26 |
| `a1_en_b3_d8` | `u3d8_c14` | Söhbəti sırala | 26 |
| `a1_en_b5_d6` | `u5d6_c12` | İki mesaj yaz | 21 |
| `a1_en_b4_d6` | `u4d6_c04` | How old is he? | 15 |
| `a1_en_b4_d6_2` | `u4d6_c08` | How old is she? | 15 |
| `a1_en_b2_d4` | `u2d4_c04` | It's B-A-K-U. | 13 |
| `a1_en_b5_d3` | `u5d3_c05` | It's on the table. | 13 |
| `a1_en_b5_d4` | `u5d4_c02` | Where are my keys? | 13 |
| `a1_en_b2_d2` | `u2d2_c05` | It's zero five zero… | 11 |
| `a1_en_b5_d6` | `u5d6_c02` | Can I have a pen, please? | 11 |
| `a1_en_b6_d6` | `u6d6_c03` | It's delicious! | 10 |
| `a1_en_b5_d2` | `u5d2_c10` | Mesaj yaz | 9 |
| `a1_en_b6_d4` | `u6d4_c09` (2-ci variant) | Mesaj yaz | 9 |
| `a1_en_b6_d6` | `u6d6_c08` (2-ci variant) | Mesaj yaz | 9 |
| `a1_en_b3_d1_2` | `u3d1_c13` (2-ci variant) | Söhbəti tamamla | 8 |
| `a1_en_b5_d6` | `u5d6_c13` | Mesaj yaz | 7 |
| `a1_en_b5_d6` | `u5d6_c13` (2-ci variant) | Mesaj yaz | 7 |
| `a1_en_b2_d4_2` | `u2d4_c08` | Can you spell it, please? | 1 |
| `a1_en_b2_d6_2` | `u2d6_c13` | Söhbəti sırala | 1 |
| `a1_en_b3_d2a_2` | `u3d2b_c02` | the UK | 1 |

## 7. Mərhələ 2 (17 Dek 2026, sahibin qərarları: izah bölünür, qalan ekranlar, foto, kəsik mətn)

Məqsəd (sahib): standart şrift, klaviatura bağlı, 360×640 daxil 5 ölçüdə **0 məcburi sürüşmə, 0 kəsilmiş mətn, oxunaqlı şəkil**. Hamısı ortaq komponentlərdə; heç nə konkret cümləyə və ya tapşırıq ID-sinə bağlı deyil — hər qərar cihazda ölçülür (alman və rus dilləri üçün də işləyir).

### 7.1. Səbəblərə görə qruplar və həll

| Qrup | Səbəb | Ortaq həll |
|---|---|---|
| **Müəllim izahı** (sahib: A variantı) | uzun qayda bir ekrana sığmır | `DesignLesson.tsx` `splitExplain`: sıx + yığcam da sığmayanda (hissələr yığcamdan əvvəl yadda saxlanan tam ölçülərdən seçilir — hər hissə tam ölçüdə açılır) bölmə sərhədlərində hissələrə bölünür; son bölmə ilə “Diqqət” birlikdə sığmasa “Diqqət” öz hissəsinə keçir; “1/2 · 2/2” göstəricisi (`PartPill`, geri ox), “Davam et” → növbəti hissə, “Başa düşdüm” yalnız sonuncuda; mətn itmir, XP/irəliləmə dəyişmir. Bölünəndə kart tam ölçüyə qayıdır (sıx/kiçik şəkil yox). Hissələr ölçülmüş blok hündürlüklərindən seçilir. |
| **Yeni söz / Öyrən** (izahın davamı) | eyni səbəb | eyni bölmə, 2 hissə: məna + forma / nümunə. Öyrən kartı yalnız nümunəsi olanda bölünür (boş 2-ci hissə olmasın). *Təsdiqlənmiş izah bölməsinin genişlənməsidir — sahib istəsə geri alınır.* |
| **Söhbət / mesaj / profil / sırala / boşluq** | sıx addım bu növlərin öz boşluqlarına çatmırdı | sıx forma: `ChatThread`, `ChatTimeline` (başlıq 2 pt, “Onlayn” gizli, boşluq 4), `GapBoard`, `OrderBoard`, `GapSentence`, `SayBubble`, `ProfileCard` (başlıq gizli), `PhotoCard`. Şrift eyni, toxunma ≥ 44 pt. |
| **Foto kiçik** (13 ekran) | şəkil 0.4-ə qədər kiçilirdi, sonra kart sığırdı | şəkil yalnız oxunaqlı həddə qədər kiçilir: `PIC_READABLE = 120` pt (`fit.ts`), sonra yığcam addım; şəkil başa düşmək üçün lazımdırsa daha kiçilmir. |
| **Kəsik mətn** (yeni ölçü) | `numberOfLines` + “…”, ya da `adjustsFontSizeToFit` (vebdə “…”, telefonda xırdalanır) | aşağıdakı 7.2 |

### 7.2. Kəsik mətn — yeni yoxlama və düzəlişlər

- **Yoxlama:** `src/app/audit.tsx` `cutTexts()` dərs ekranındakı hər mətni yoxlayır (“…” ilə kəsilən və ya sətir limiti ilə gizlənən); `scripts/audit-fit.cjs` “kəsik mətn: …” yazır. İlk ölçmə: 171 ekran (360×640).
- **Forma kartları (Müəllim izahı, `FormPairs`):** sıranın eni və hər formanın bir sətirlik eni ölçülür; əvvəl hamısı bir sırada, sığmasa 2 sütun, o da sığmasa 1 sütun. Tək sütunda ▶ mətnin yanında durur (kart ~40 pt alçaq). Mətn tam ölçüdədir, kiçilmir, kəsilmir.
- **Söz-söz (Segments):** hər seqment ən azı öz sözünün enində (ölçülür); sıra max(söz, məna ÷ 2) payı ilə bölünür (uzun məna çox yer alır); sığmayanda ikinci sıraya keçir; məna sətri limitsizdir. Ağ “pill” seqmentin ölçülmüş yerinə gedir.
- **Səs kartı:** “ad · 0:07” bir sətrə sığırsa uzunluq adın yanında (boz), növ ikinci sətirdə; sığmırsa uzunluq növün yanına keçir. Heç bir sətir “…” olmur, iki sətrə keçə bilər; “· 0:07” bir yerdə qalır.
- **“Nümunə:”** sətri və **“Kim nə dedi?”** yerindəki söz iki sətrə keçə bilər.

### 7.3. Nəticə (brauzer, Chromium, 5 ölçü; telefonda yoxlanmayıb)

1447 ekran hər ölçüdə (hər dərs, 4 vəziyyət; bölünən izahın hər hissəsi ayrıca), `scripts/audit-fit.cjs`, export build:

| Ölçü | Mərhələ 1-dən sonra (sürüşən / kiçik şəkil, `fit-known`) | Kəsik mətn (ilk ölçmə) | Mərhələ 2-dən sonra |
|---|---|---|---|
| 360×640 | 74 | 171 | **0** |
| 375×667 | 45 | — | **0** |
| 360×740 | 15 | — | **0** |
| 390×844 | 5 | — | **0** |
| 430×932 | 1 | — | **0** |

`scripts/lib/fit-known.json` boşdur (`{}`): istisna qalmadı; GitHub “Ekran sığması” hər yeni sürüşmə, kəsik mətn və kiçik şəkli qırmızı göstərir.
Ölçü ilə alınan qərarlar: izah yığcam halda da sığmayanda bölünür; 390×844-də də bir neçə izah kartı (məs. `u5d2_c07t`, `u6d3_c04t`) hissələrə bölünür — orada da yığcam forma sığmır (brauzerdə yoxlandı).

### 7.4. Yoxlanmayanlar

- Telefon (iPhone, Android), açıq klaviatura, böyük şrift.
- `adjustsFontSizeToFit` qalan iki yer: rəqəm ekranı (Nömrəni yığ) və daşlar — bir sətirlik rəqəm/söz, telefonda kiçilir; vebdə audit onları kəsik göstərməyib.
- Audit tapşırıq ekranını (4 vəziyyət) yoxlayır; nəticə vərəqləri (`LessonSheets`), canlı söhbət (`LiveChat`), şəxs etiketləri, profil sətir dəyəri, foto “kimdən”, ekran növü çipi (`KindChip`) hələ bir sətir limitlidir — orada kəsik audit tərəfindən görülmədi, amma bütün vəziyyətlər yoxlanmayıb (növbəti addım: bu yerləri də ölçü ilə düzülüşə keçirmək).
- Söhbətdə tərəfdaşın adı 2 sətir limitlidir (ad üçün kifayətdir).
