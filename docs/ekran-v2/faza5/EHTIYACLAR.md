# Faza 5 — Bölmə 3: şəkil və səs ehtiyacları (19 Dek 2026)

**Vəziyyət:** hazırlıq sənədidir. Kod, data, şəkil və səs dəyişməyib. Məqsəd: Faza 5 kodlaşdırmasına başlamazdan əvvəl şəkillər və yazılar hazır olsun. Yalnız şəkil, səs və bloklayan ziddiyyətlər var (tapşırıq cədvəli yoxdur; format `faza4/HAZIRLIQ.md` §0, §2, §3, §4-dən götürülüb, qısaldılıb).
**Əhatə:** Bölmə 3-ün **114** dərs tapşırığı (`u3d1_c03` … `u3d8_c14`), onların review variantları və 29 pool. 13 imtahan tapşırığı (`u3x_*`) Faza 9-dadır; onların ehtiyacı qeyd olunub, sayılmayıb.
**Mənbələr:** `BUTUN_640_TAPSIRIQ_XERITESI.csv` (Bölmə 3 sətirləri), `POOL_VE_REVIEW_XERITESI.csv`, `SES_VE_VIZUAL_EHTIYACLAR.csv`, `src/data/unit3/*.ts`, `faza2/SEKIL_EHTIYACI.md` (P4), `faza4/HAZIRLIQ.md` (Y01–Y14), mövcud şəkil və səs faylları.
**Yoxlama üsulu:** CSV-dəki hər səs sətri `audio/audio_manifest.json` + `assets/audio/*.m4a` ilə tutuşdurulub (yalnız **o səsdə** və **tətbiqdə** mövcud fayl sayılıb; U5–U6-nın yüklənən faylları sayılmayıb). Şəkillərdən baxılanlar: `p3_language_club`, `p3_hostel_night`, `p3_classroom`, `p3_course_foyer`, `bg_kitchen_table`, `bg_course_morning`, `bg_registration_desk`, `tourist_card_foreign`, `tea_cup`; qalanlarına fayl adı və ölçüsü ilə qərar verilib. Telefonda heç nə yoxlanmayıb.

## 0. Xülasə

| | Say |
|---|---|
| Tapşırıq | 114 (+ review + 29 pool) |
| **Yeni şəkil sorğusu** | **6** fayl (§2.2), ≈ 335–575 KB (təxmin) |
| Mövcud, kitabxanaya qoşulmalı (yeni sorğu deyil) | 3 fon + 2 əşya (§2.1) |
| Faza 4-lə ortaq (başqa sorğu yox, yalnız `units: [2, 3]`) | 4 fayl: Y06, Y07, Y09, Y11 |
| Yeni şəkil lazım olan tapşırıq (bu sənədin xəritəsi, təxmini) | 30 / 114 |
| Bayraq (“kodla”) olan tapşırıq | 41 — şəkil yox, qərar D3 (§2.4) |
| **Yeni səs sətri** | **30** (28 dəqiq + ≈ 2 təxmin), ≈ **0,70 MB**; kiçildilmiş variantda 17 sətir, ≈ 0,37 MB (§3) |
| Real bloklar | şəkil 30 tapşırıq, səs 17 tapşırıq (15 əsas + 2 yalnız review) + 3 şəkilli danışan tapşırığı (§1) |

**Yerinə yetirildi (19 Dek 2026):** Z01, Z02, Z04–Z06 və `bg_hostel_lounge` çevrildi — tətbiqdə/yüklənən bölgüsü və baytlar `docs/ekran-v2/UZAQ_SEKILLER_BOLME_3_4.md` §3.

**Tətbiq həcmi (AGENTS 16):** Bölmə 3 səsi **tətbiqin içindədir** (Bölmə 1–4). `assets/audio` indi 56,1 MB (2379 fayl, ölçüldü; AGENTS-dəki “≈ 44 MB” köhnədir). Yeni səs birbaşa tətbiqi böyüdür, hər fayl sahib razılığı istəyir. Şəkillər Faza 4 qaydası ilə **yüklənən** (`images-remote/shared`, `remoteImageFiles.ts`-də `units: [3]`) olur: tətbiqə heç nə əlavə etmir; yalnız mexanikanın özü olan fonlar tətbiqdə qala bilər (§4, Q2).

## 1. Bloklar və ziddiyyətlər

### 1.1 Sərt bloklar (şəkil gələnə qədər tapşırıq `SCREENS_WAITING`-də)

| Şəkil | Tapşırıqlar |
|---|---|
| `bg_hostel_reception` | `u3d2a_c05`, `u3d2a_c09`, `u3d2a_c17`, `u3d3a_c11`, `u3d3a_c14`, `u3d3b_c03`, `u3d3b_c11` |
| `bg_passport_control` | `u3d2a_c13`, `u3d3a_c03`, `u3d3a_c15`, `u3d3b_c12` |
| `bg_club_wall_map` | `u3d1_c15`, `u3d2a_c11`, `u3d2a_c15`, `u3d4_c03`, `u3d4_c09`, `u3d6_c07`, `u3d6_c15`, `u3d8_c03` |
| `city_postcards_5` | `u3d1_c03`, `u3d1_c05`, `u3d1_c11`, `u3d1_c13`, `u3d1_c14`, `u3d1_c16`, `u3d2b_c15`, `u3d2b_c16`, `u3d2b_c17`, `u3d8_c07` |
| `suitcases_3` | `u3d2b_c17` |
| `tea_glass_turkish` | `u3d4_c11` |
| Faza 4-ün Y09 (`bg_airport_board`) | `u3d2a_c03`, `u3d2a_c12`, `u3d2b_c14` |
| Faza 4-ün Y06 (`docs_blank_8`) | pasport/bilet/etiket/metro kartı olan 13 tapşırıq (`u3d2a_c03`, `u3d2b_c11`, `u3d3a_c03`, `u3d3a_c13`, `u3d3b_c15`, `u3d3b_c17`, `u3d4_c05`, `u3d4_c12`, `u3d5a_c12`, `u3d5b_c12`, `u3d5b_c13`, `u3d6_c03`, `u3d6_c14`) |

**Şəkil olmadan işləyənlər (UI, mövcud portret və fon):** qalan ≈ 52 tapşırıq. Fit 5 ölçüdə sonra çəkilir.
**Səs bloku:** §3.2-dəki 25 adlı səs sətri 17 tapşırığı bağlayır: S1.ozun 6 (`u3d1_c07`, `u3d2a_c13`, `u3d3a_c09`, `u3d6_c12`, `u3d7_c09`, `u3d8_c04`), S1.sekil 2 (`u3d2b_c15`, `u3d5a_c08` yalnız review), S3.baslat 1 (`u3d1_c12`), S1.novbe 7 (`u3d2a_c07`, `u3d2b_c09`, `u3d3a_c15`, `u3d3b_c07`, `u3d3b_c09`, `u3d7_c15`, `u3d8_c13` yalnız review), pool `b3_d1_p1`. Üstəlik 3 şəkilli danışan sətri `u3d4_c09`, `u3d4_c12`, `u3d5a_c03`-ü bağlayır.

### 1.2 Qayda ziddiyyətləri (düzəliş məlum, sahibə sual yoxdur)

- **Adlı danışan qaydası.** `check-screens`: S1.ozun, S1.sekil, S3.baslat, S3.temir-də tərəf **İlora və ya Lamir** olmalıdır; S1.novbe-də ilk danışan və reaksiya da adlıdır. CSV isə bu 16 tapşırıqda adsız qadın (`strangerF`: işçi, sürücü, pasport zabiti) yazır. Düzəliş: tərəf İlora olur, situasiya mətni uyğunlaşır (məs. `u3d1_c07` klubun qeydiyyatçısı = İlora). Bu səbəbdən CSV-nin “[fayl var]” iddiası yanlışdır: strangerF faylı var, İlora (girl) faylı yoxdur (§3.2).
- **Tessa.** Bölmə 3-də Tessa və ya `friend` səsi **yoxdur** (kanon). Qalıq: `u3d5a_c05` (köhnə `friend: I'm not great.` yalnız mətn olur), pool `b3_d2_p2`, `b3_d3_p2` (adsız avatarlara mətn verilir). Səs lazım deyil.
- **Adsız kişi üzü yoxdur.** Mövcud kişi üzləri: Lamir, Ali (qıvrımsaç, `strangerM2`), Kafe işçisi (`strangerM`, yalnız kafe rolunda). Bölmə 3-də 15 adsız kişi sətri var (L1.tap, S1.cavab, L1.ferq, S1.otur). `strangerM2`-də (19 fayl) bunların heç biri yoxdur. Düzəliş (Faza 4-dəki kimi, yeni səs yox): danışan qadın (eynəkli qadın / Nora, `strangerF`) olur; 13 sətrin `strangerF` əkizi tətbiqdədir. Qalan 3-ü üçün §3.3.
- **`u3d4_c11` bayraqlı stəkan.** W1.ilk-də şagird çay şəkli görüb haradan olduğunu təxmin edir; stəkanda bayraq cavabı verərdi (AGENTS 21). Bayraq çıxarılır: şəkil `tea_glass_turkish` (bayraqsız).
- **`u3d5a_c11` S1.otur** rejimi hələ kodda yoxdur (Faza 2 C-də yazılmayıb). Onun səsi və qaydası rejim yazılanda yoxlanır; Lamirin “Oh, nice!” sətri §3.2-dədir.
- **`u3d1_c08`, `u3d2b_c05` və s. W1.qaralama** yalnız UI-dir, şəkil istəmir.

## 2. Şəkil

### 2.1 Mövcud şəkillər nəyi örtür (yeni sorğu yox)

| Ehtiyac | Mövcud fayl | Vəziyyət | Tapşırıqlar |
|---|---|---|---|
| Dil klubu: masa səhnəsi, divar panelləri, boş masalar | `docs/ekran-v2/vizual/chatgpt/sehne/p3_language_club.png` (1024×1536, adamsız, yazısız) | **PNG var, kitabxanada yoxdur** → `bg_language_club.webp` | `u3d1_c03`, `u3d1_c10`, `u3d1_c14`, `u3d3b_c14`, `u3d7_c03`, `u3d7_c09`, `u3d7_c14` (+ dil masası) |
| Hostelin qonaq otağı | `…/sehne/p3_hostel_night.png` (1024×1536, adamsız) | PNG var, kitabxanada yoxdur → `bg_hostel_lounge.webp` | `u3d1_c16`, pool `b3_d1_p1` |
| Hostel mətbəxi (masa, stullar) | `…/vizual/chatgpt/bg_kitchen_table.webp` (+ `cut/`, 42 KB) | `cut/` = kitabxanada deyil, istifadədən əvvəl sahib təsdiqi | `u3d5b_c03`, `u3d5b_c14` |
| Avtobus | `assets/art/places/bg_bus_interior.webp` | kitabxanada ✅ | `u3d6_c11`, `u3d6_c12` |
| Qatar (sahib qərarı 1: mövcud kartı ekran eninə yay, yeni şəkil yox) | `assets/art/props/train_3cars.webp` (1518×299) | ✅ | `u3d5a_c11`, `u3d4_c16` |
| Kafe | `bg_cafe_4tables`, `bg_cafe_door`, `l1/bg_cafe_counter`, `l1/table_*` | ✅ | `u3d6_c03`, `u3d6_c05` |
| Ziyafət | `assets/screens/r1/bg_party_room.webp`, `scenes/scene_party_door.webp` | ✅ | `u3d8_c04`, `u3d8_c13` |
| Video kadrı | `assets/art/scenes/video_still_cafe.webp` (1536×1024) | ✅ | `u3d2b_c07` |
| Video zəng (3 pəncərə: kişi, qadın, İlora) | mövcud portretlər (`r1/glasses_neutral`, `curly_neutral`, `bun_neutral`, İlora/Lamir üzləri) + `CallPanel` (UI) | ✅ yeni şəkil yox, kodla yalnız yerləşdirmə | `u3d5a_c03`, `u3d5a_c07`, `u3d5a_c08`, `u3d5b_c04`, `u3d5b_c11` |
| Rəfiqə şəkli | `r1/bun_neutral` (Nora) və ya İlora portreti | ✅ (hekayədə rəfiqənin kim olduğu qərarı kod mərhələsində) | `u3d8_c07` |
| Ad nişanı, çay stəkanı, açıqca çərçivəsi | `props/name_tag_blank`, `l1/tea_cup`, `props/tourist_card_foreign` | ✅ | `u3d1_c03`, `u3d4_c14`, `u3d3b_c16` |
| Telefon, zərf (e-poçt) ikonu | `docs/ekran-v2/vizual/cut/phone.webp`, `cut/envelope.webp` | `cut/` → `assets/art/props/` (sahib təsdiqi) | `u3d1_c03` |
| Pasport, bilet, baqaj etiketi, metro kartı, qonaq siyahısı | Y06 `docs_blank_8` | Faza 4 sorğusu | bax §1.1 |
| Açar | Y07 `key_tags_4` | Faza 4 sorğusu | `u3d5a_c12` |
| Uçuş tablosu və qapılar | Y09 `bg_airport_board` | Faza 4 sorğusu | `u3d2a_c03`, `u3d2a_c12`, `u3d2b_c14` |
| Tort | Y11 `cake_birthday_blank` | Faza 4 sorğusu | `u3d6_c03` |
| UI (şəkil yox) | növbə göstəricisi, “Özünü dinlə” paneli, gizli kart skeleti, qaralama sahəsi, danışıq balonu, dil səviyyə zolağı, çat önizləməsi, ev/sancaq nişanı | kodda | ≈ 26 tapşırıq |

Qeyd: Faza 4 `Y14 postcard_blank` (Bakı açıqcası, 1 tapşırıq `u2d4_c16`) yerində qalır. `city_postcards_5`-in Bakı kartı Y14 ilə eyni üslubda olmalıdır (Y14 əvvəl gəlsə istinad olaraq verilir).

### 2.2 Yeni şəkil sorğusu (6 fayl)

**Necə:** hər ChatGPT söhbətinin 1-ci mesajı `vizual/SEKIL_SORGUSU_FAZA0.md`-dəki “Ümumi başlanğıc”dır (3 kanon vərəqi ilə); bu şəkillərdə personaj yoxdur. Sonra aşağıdakı promptu və istinadları əlavə et. Hazır PNG `docs/ekran-v2/vizual/chatgpt/yeni/` qovluğuna cədvəldəki adla düşür; Claude WebP-ə çevirib hədəfə qoyur. Şəffaf fon gəlməsə: “plain flat light-grey background #E6E6E6” istə.
**Hədəf:** `images-remote/shared/` (yüklənən; `remoteImageFiles.ts`-də `units: [3]`). KB **təxmindir**: mövcud 1024×1536 fonlar ölçüldü 43–108 KB (`bg_cafe_counter` 61, `bg_course_lounge` 75, `bg_party_room` 43, `bg_bus_interior` 85); şəffaf əşyalar 9–65 KB (`tourist_card_foreign` 47, `code_card_blank` 21, `train_3cars` 65). Real rəqəm çevirmədən sonra `check-remote-images` ilə.

| # | Fayl | Ölçü | Fon | KB (təxmini) | İşlədən tapşırıqlar |
|---|---|---|---|---|---|
| Z01 | `bg_hostel_reception.png` | 1024×1536 | fon | 60–105 | 7 (§1.1) |
| Z02 | `bg_passport_control.png` | 1024×1536 | fon | 60–105 | 4 + pool `b3_d3_p1` |
| Z03 | `bg_club_wall_map.png` | 1024×1536 | fon | 60–105 | 8 |
| Z04 | `city_postcards_5.png` | 2304×1024 (3×2 şəbəkə, 5 kart + 1 boş yer) | şəffaf | 100–175 (5 kəsilmiş fayl) | 10 |
| Z05 | `suitcases_3.png` | 1024×512 | şəffaf | 40–60 | 1 |
| Z06 | `tea_glass_turkish.png` | 512×512 | şəffaf | 15–25 | 1 |

Cəmi ≈ **335–575 KB** (yüklənən). Üstəlik kitabxanaya qoşulacaq mövcud mənbələr: `bg_language_club` ≈ 60–80, `bg_hostel_lounge` ≈ 60–80, `bg_kitchen_table` ≈ 42–84 KB.

#### Promptlar

Hər prompt eyni üslub cümləsini daşıyır (Faza 4 ilə eyni). İstinad yalnız üslub və işıq üçündür.

**Z01 → `bg_hostel_reception.png`** — 1024×1536, fon
İstinad: assets/art/places/bg_registration_desk.webp (işıq və üslub), assets/art/places/lift_interior.webp (fon dərinliyi), docs/ekran-v2/vizual/chatgpt/sehne/p3_hostel_night.png (hostel hissi).
```
Prompt Z01. Background scene, portrait, no people. A small hostel reception seen straight on: a wooden counter with an empty chair behind it, behind the counter a wall board with a row of four key hooks each holding a plain key (the key tags completely blank), a notice board with blank paper sheets, a backpack leaning on the front of the counter, a window with warm evening light. Calm and tidy. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Z02 → `bg_passport_control.png`** — 1024×1536, fon
İstinad: assets/art/places/bg_registration_desk.webp, assets/art/places/lift_interior.webp.
```
Prompt Z02. Background scene, portrait, no people. An airport passport control area seen straight on: a glass booth with a window and an empty counter shelf (nobody inside, a plain empty chair), a floor queue line leading to the booth marked only with a colour stripe, two small posts joined by a ribbon, a blank rectangular sign plate above the booth, a bright hall with soft ceiling lights. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Z03 → `bg_club_wall_map.png`** — 1024×1536, fon
İstinad: docs/ekran-v2/vizual/chatgpt/sehne/p3_language_club.png (**eyni otaq, eyni üslub**), assets/art/places/lift_interior.webp.
```
Prompt Z03. Redraw the first reference (the language club room) with the same layout, lighting and furniture, but replace the large middle wall panel with a large wall map of the world: plain soft-coloured continents on a pale blue sea, no country borders, no labels, no pins, no flags. Keep the two small side panels blank. The tables and chairs below stay empty. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```
**Z04 → `city_postcards_5.png`** — 2304×1024, şəffaf
İstinad: assets/art/props/tourist_card_foreign.webp, assets/art/props/code_card_blank.webp (kart üslubu). Y14 (`postcard_blank.png`) gəlibsə, Bakı kartı üçün onunla eyni olmalıdır.
```
Prompt Z04. Props sheet, transparent background. Five landscape postcards in a 3x2 grid (the sixth cell stays empty), each the same size with a cream border and nothing written on it, each showing one simple illustrated landmark: 1 the three tall curved flame-shaped towers of Baku on a seaside skyline; 2 a long suspension bridge over water with a domed mosque and two slim minarets behind it (Istanbul); 3 a Gothic clock tower with a plain round clock face with tick marks only, no numerals (London); 4 a stone gate with six columns and a chariot statue on top (Berlin); 5 a tall wrought-iron lattice tower (Paris). Clear empty space between cards. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 2304x1024 px, transparent.
```
**Z05 → `suitcases_3.png`** — 1024×512, şəffaf
İstinad: assets/screens/r1/backpack.webp, assets/art/props/name_tag_blank.webp (əşya üslubu).
```
Prompt Z05. Prop, transparent background. Three suitcases standing side by side with equal size and the same shape, clearly different colours (navy, orange, lavender), each with a plain blank white luggage tag hanging from its handle (nothing written on the tags). Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x512 px, transparent.
```
**Z06 → `tea_glass_turkish.png`** — 512×512, şəffaf
İstinad: assets/screens/l1/tea_cup.webp (üslub və rəng), assets/art/props/name_tag_blank.webp.
```
Prompt Z06. Prop, transparent background. A traditional Turkish tea glass: a small slim tulip-shaped clear glass filled with dark amber tea, standing on a small saucer with two sugar cubes beside it, a thin curl of steam. No flag, no pattern that looks like a flag. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 512x512 px, transparent.
```

### 2.3 Faza 4-lə ortaq fayllar
Y06 `docs_blank_8`, Y07 `key_tags_4`, Y09 `bg_airport_board`, Y11 `cake_birthday_blank` ayrıca sorğu tələb etmir; Faza 4-ün promptları Bölmə 3-ün də ehtiyacını örtür. Yalnız `remoteImageFiles.ts`-də bu dörd fayl üçün `units: [2, 3]` yazılmalıdır (və ya Faza 4 onları tətbiqdə saxlayırsa, heç nə). Bu fayllar gecikərsə, §1.1-dəki 13 + 3 tapşırıq gözləyir.

### 2.4 Bayraqlar (qərar D3, Faza 2-dən açıqdır)
Bölmə 3-də 41 tapşırıq bayraq göstərir (Azərbaycan, Türkiyə, Gürcüstan, Rusiya, Böyük Britaniya, ABŞ, Almaniya, Fransa, İran). **Tövsiyə:** bayraq şəkil olaraq sorğulanmır, kodla çəkilir: `TaskScreens.tsx` `Flag` (SVG) artıq 10 bayrağı dəqiq rənglərlə çəkir (sahib 20 Noy 2026; `BIRTALK.md` §5.5 “Bayraqlar kodla çəkilir (dəqiq)”); bayraq obyekt/personaj/yer deyil, interfeys nişanıdır (AGENTS 24 yalnız obyekt, personaj, mebel və yerləri qadağan edir); ChatGPT bayraq rəngini pozur, `flags_8` üçün “bayraq yoxdur” qaydasının istisnası lazımdır. Kod işi: `Flag` ortaq `FlagBadge` komponentinə çıxarılır (yeni funksiya deyil). Sahib razı deyilsə, `faza2/SEKIL_EHTIYACI.md` #22 `flags_8` promptu hazırdır (2048×512, şəffaf, 8 dairə, 1 fayl ≈ 40–70 KB).

## 3. Səs

Heç nə yazılmır. Siyahı CSV-nin “Mövcud səs”, “[eşidir]” və “Review → Səs” sətirlərinin **tətbiqdəki** fayla görə yoxlanmasından çıxıb: CSV-də 145 fərqli (səs, mətn) var; 124-ü CSV-nin yazdığı səsdə tətbiqdə **var**, 21-i yoxdur (CSV “[fayl var]” yazanda hər hansı səsdə faylı sayır). Bundan əlavə adlı danışan qaydası (§1.2) 25 sətri strangerF-dən İlora/Lamirə keçirir; bu 25 sətir də “yeni”dir. 21-dən 20-si danışanın və ya mətnin mövcud səsə keçirilməsi ilə həll olunur (§3.4), 1-i yeni yazıdır; kişi → qadın keçidi 2 sətri də yeni edir (§3.3). CSV-nin “Lazım olan yeni səs” sütunu yalnız `No, I'm not.` (2 tapşırıq) yazır, qalanı boşdur; bu natamamdır.
KB: mövcud 2379 faylın uzunluğa görə orta ölçüsündən (ölçüldü): 0–4 simvol 9,8 KB · 5–11 13,2 · 12–19 17,3 · 20–29 27,3 · 30–44 35,9 · 45+ 68,4. Təxmindir; real ölçü yazıdan sonra.

### 3.1 Qayda
İlora (`girl`) bütün adlı tərəf sətirlərini deyir (fayl sayını azaltmaq üçün; Lamir yalnız hekayə tələb edəndə: S1.novbe `u3d8_c13` review, S1.otur). S1.novbe-də ikinci danışan (masadakı şəkilli adsız tərəf) mövcud `strangerF` sətridir (yeni yazı yox); yeni yazı yalnız ilk danışanın sualı və reaksiyadır.

### 3.2 Yeni sətirlər: İlora / Lamir (25 sətir, ≈ 602 KB)
“Əsas” = əsas variant və ya pool (12 sətir ≈ 268 KB); “R” = yalnız review variantı (13 sətir ≈ 334 KB).

| # | Səs | Mətn | KB | Tapşırıqlar |
|---|---|---|---|---|
| 1 | girl | “Where are you from?” | 17,3 | əsas: `u3d1_c07` (R), `b3_d1_p1` |
| 2 | girl | “Hello! Where are you from?” | 27,3 | əsas: `u3d1_c07` |
| 3 | girl | “Hi! Where are you from?” | 27,3 | əsas: `u3d8_c04` |
| 4 | girl | “What country are you from?” | 27,3 | əsas: `u3d2a_c13`, `u3d2b_c15` |
| 5 | girl | “Hi! Do you speak Azerbaijani?” | 27,3 | əsas: `u3d7_c09` |
| 6 | girl | “Where are you from? And where do you live?” | 35,9 | əsas: `u3d6_c12` |
| 7 | girl | “I'm Turkish. And you?” | 27,3 | əsas: `u3d3a_c09` |
| 8 | girl | “I'm from Baku.” | 17,3 | əsas: `u3d1_c12` |
| 9 | girl | “I'm from France.” | 17,3 | əsas: `u3d8_c04` |
| 10 | girl | “Nice to meet you!” | 17,3 | əsas: 7 tapşırıq (`u3d1_c12`, `u3d2a_c07`, `u3d2b_c15`, `u3d3a_c09`, …) |
| 11 | girl | “Oh, nice!” | 13,2 | əsas: `u3d2a_c07`, `u3d2b_c09`, `u3d3b_c07`, `u3d3b_c09` |
| 12 | girl | “Nice!” | 13,2 | əsas: `u3d7_c15` |
| 13 | girl | “Excuse me, where are you from?” | 35,9 | R: `b3_d1_p1` |
| 14 | girl | “Hi! What country are you from?” | 35,9 | R: `u3d2a_c13` |
| 15 | girl | “Excuse me, what country are you from?” | 35,9 | R: `u3d2b_c15` |
| 16 | girl | “Excuse me, do you speak Turkish?” | 35,9 | R: `u3d7_c09` |
| 17 | girl | “Nice to meet you! Where are you from?” | 35,9 | R: `u3d8_c04` |
| 18 | girl | “I'm Russian. And you?” | 27,3 | R: `u3d3a_c09` |
| 19 | girl | “I'm from England, but I live here. And you?” | 35,9 | R: `u3d6_c12` |
| 20 | girl | “I'm from Iran.” | 17,3 | R: `u3d2a_c13` |
| 21 | girl | “I'm from the UK.” | 17,3 | R: `u3d8_c04` |
| 22 | girl | “I'm from Istanbul.” | 17,3 | R: `u3d1_c12` |
| 23 | girl | “OK, thanks!” | 13,2 | R: `u3d7_c09` |
| 24 | girl | “Oh, OK!” | 13,2 | R: `u3d5a_c08` (yalnız `strangerF`-də və U5-in yüklənən `girl` faylında var) |
| 25 | boy | “Oh, nice!” | 13,2 | R: `u3d8_c13`; S1.otur `u3d5a_c11` (tətbiqdə yalnız U5-in yüklənən faylı var) |

**Təxmini əlavə (≈ 2 sətir, ≈ 40–60 KB):** S1.novbe-nin ilk danışan sualı (məs. `u3d7_c15` üçün “What language do you speak?” girl; “Where are you from?” #1 ilə ortaqdır). CSV bu sualları saxlamır (köhnə kartın “eşidir”i yalnız cavab idi); dəqiq siyahı override yazılanda `build-audio-manifest.cjs` “kim nə deyir” çıxışından alınır və Sonnet agenti yoxlayır (AGENTS 22.3).

### 3.3 Yeni sətirlər: şəkilli adsız danışan (3 sətir, ≈ 48 KB)

| # | Səs | Mətn | KB | Tapşırıqlar | Niyə |
|---|---|---|---|---|---|
| 26 | strangerF | “No, I'm not.” | 17,3 | `u3d4_c09`, `u3d4_c12` (+ review) | heç bir səsdə yoxdur (yalnız diktorda); CSV də yazır |
| 27 | strangerF | “He is OK.” | 13,2 | `u3d5a_c03` | kişi sətri qadına keçirilir; yalnız `strangerM`-də var |
| 28 | strangerF | “She is not great.” | 17,3 | `u3d5a_c03` (review) | eyni |

### 3.4 Yeni səs olmadan həll olunanlar (0 KB)
- **Danışan qadın olur (`strangerF` əkizi tətbiqdədir):** “I'm Azerbaijani.”, “I'm from Azerbaijan.”, “Is he Turkish?”, “Nice to meet you!”, “Nice!”, “Oh, nice!”, “Oh, sorry!”, “Really? Nice!”, “Thank you!”, “She's from Iran.”, “Where's he from?”, “Where's she from?”.
- **L1.tap / L1.kime-də şəkilli İlora/Lamir yerinə eynəkli qadın / Nora (`strangerF`):** “Are you from Russia?”, “Do you speak Russian?”, “Nice to meet you!”, “No, I don't.”, “Are you from Iran?”, “What language do you speak?”, “Yes, a little.”, “Oh, nice!”; “I'm from Baku. And you?” → “I'm from Baku.” (var).
- **Mətn dəyişir (mövcud alternativ):** `strangerF` “OK! Thanks!” → “OK, thanks!”; “Oh, thanks!” → “Thanks!”; “Great!” (yalnız U5-in yüklənən faylı) → “Nice!”; `strangerM` “I'm from Germany, but I live here.” → qadın “I'm from Germany, but I live here, in Baku.” (var).
- Qalan 92 sətir həmin səsdə tətbiqdə var; S2.sec / S2.qeyd / S1.novbe-də çəkilən adsız danışanın hər sətri `lipsync-scene.json`-da olmalıdır (data əlavəsi, səs deyil).

### 3.5 Cəmi və variantlar

| Variant | Sətir | KB |
|---|---|---|
| **A — tam** (əsas + review) | 25 + 3 + ≈ 2 = **≈ 30** | ≈ 650 + 40–60 = **≈ 0,70 MB** |
| **B — kiçildilmiş** (review variantları əsasın tərəf sətrini istifadə edir) | 12 + 3 + ≈ 2 = **≈ 17** | ≈ 316 + 40–60 = **≈ 0,37 MB** |

B-də review-nun situasiyası yenə dəyişir, yalnız tərəfin səsləndirdiyi sətir əsasla eynidir. Yazıdan sonra `process-audio.py` ⚠ göstərməməli, `check-voice-identity` yaşıl olmalı, `fix` siyahısı böyüməməlidir (AGENTS 22). Hər fayl üçün sahib razılığı (AGENTS 16).

## 4. Sahib qərarı tələb edənlər

1. **Q1 — Səs həcmi (Bölmə 3 tətbiqin içindədir).** A ≈ 0,70 MB, B ≈ 0,37 MB böyümə. **Tövsiyə:** B (əsas sətirlər dərhal, review tərəf sətri əsasdan). Alternativ: Bölmə 3 səsini yüklənənə keçirmək (AGENTS 16-da “əvvəl soruş” deyilir) — bu ayrıca iş və böyük qərardır, indi təklif olunmur.
2. **Q2 — Tətbiqdə qalan fonlar.** Bütün yeni şəkillər yüklənəndir (tətbiqə 0 KB). Mexanikanın özü olan fonlar (L1.tap / R1.hara hotspotları) yüklənməsə tapşırıq şəkilsiz qalır. **Tövsiyə:** Faza 4-dəki kimi yalnız 2 fon tətbiqdə: `bg_club_wall_map` (8 tapşırıq) və `bg_language_club` (7 tapşırıq), ≈ 0,12–0,19 MB. Yoxsa hamısı yüklənən, şəkilsiz düzülüş qalır.
3. **D3 — Bayraqlar** (§2.4): tövsiyə kodla; yeni şəkil yox.

Qalanı (adlı danışan düzəlişi, Tessa, kişi → qadın, şəkil adları) §1.2 qaydaları ilə həll olunur, sual tələb etmir.
