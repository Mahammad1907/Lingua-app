# Faza 2 — şəkil ehtiyacı və ChatGPT promptları (19 Dek 2026)

Mənbə: `BUTUN_640_TAPSIRIQ_XERITESI.csv`-də “Yeni rejim”i 18 Faza 2 rejimindən biri olan **296 sətir**. “Lazım olan vizual” sütununun `yeni:` hissəsi skriptlə ailələrə bölündü (açar sözlə; say təxminidir, **nümunə ID-lər dəqiqdir**). “Kodla” sətirləri (**102**) “mövcud HD şəkil lazımdır” kimi oxundu (AGENTS 24). Kod yalnız UI, hərəkət, işıq/kölgə, mətn və rəqəm örtüyü çəkir.

## 1. Xülasə

| Paket | Tapşırıq | Şəkilsiz / yalnız UI | Mövcud kitabxanadan | **Yeni fayl** (ilk istifadəçi) |
|---|---|---|---|---|
| A — L1 | 121 | 22 | böyük hissə (fon + masa personajları) | **29** giriş |
| B — R1 | 55 | 5 | lövhə, qeyd kağızı, masa, qapı, çanta | **5** giriş (+ A-nın ortaq faylları) |
| C — S1/S3 | 44 | 17 | kafe/kurs fonu, personaj poza | **2** giriş (+ ortaq) |
| D — W1 | 52 | 23 | telefon çərçivəsi, çat (UI) | **1** giriş (+ ortaq) |
| E — S2 | 24 | 8 | `table_*`, qəhvə/süd/şəkər, fonlar | **1** giriş (+ ortaq) |
| **Cəmi** | **296** | **75** | | **38 giriş = 40 fayl** (#37 üç fon) + #30 (D1 bloklu). 8 pilot, 3 Bölmə 1, 27 qalan |

Şəkilsiz/UI: 49 sətir `yoxdur`, 26 sətir yalnız UI (növbə göstəricisi, “Özünü dinlə” paneli, gizli kart skeleti, çat/post) — **şəkil istəmir**. Yeni faylların hamısı **ortaq** (EN/DE/RU eyni), mətnsiz; ad, rəqəm, hərf, ünvan kod örtüyüdür.

**Ailə üzrə sətir sayı (təxmini):** bayraq 27 (hamısı U3) · sənəd/kart 33 · albom/foto 39 (U4-də 26) · U5 əşya 29 (U5-də 24) · yemək 15 · qeydiyyat/kurs yeri 14 · dolab/idman zalı 12 · hava limanı 11 · şəhər xəritəsi 10 · tort 9 · hostel 5 · otel 4 · qatar 2 · avtobus 2 · lift 1 · peşə 3.

**Bölmə 1 (27 sətir):** 24 sətir (12 `yoxdur` + 12 UI) şəkil istəmir. **Faktiki yeni şəkil cəmi 5** (§3 P1–P2).

**Vacib tapıntı:** `SCENE_IMAGES` boşdur (15 Dek: 3D şəkillər silindi). CSV-dəki `d1/cafe-door-scene`, `d8/party`, `d2/new-classmates`, `u2/bus-stop`, `u3/*`, `u5 DrawnScene room` kimi “mövcud” səhnələr **şəkil kimi yoxdur**. Aşağıda onlar mövcud HD fonlarla əvəzlənir və ya yeni fon kimi sayılır. Kodla çəkilən `DrawnScene` U5 otağı (AGENTS 24) şəkillə əvəz olunmalıdır.

## 2. Mövcud kitabxanadan (ölçü KB, fayl adına görə)

**Tətbiqdə** (`assets/`):
- Fon: `screens/l1/bg_cafe_counter` 60 (kafe piştaxtası), `bg_course_lounge` 73 (kurs istirahət yeri), `bg_office` 58 (ofis), `screens/r1/bg_party_room` 41 (ziyafət otağı).
- Personaj masa arxasında (L1): `table_ilora` 39, `table_lamir` 38, `table_cafeman` 62, `table_bun` 33, `table_glasses` 42 (+ `_blink/_listen/_listen_eyes/_talk` yarım qatları 0–6). R1: `bun_neutral/bun_talk` 23, `curly_neutral` 24, `glasses_neutral` 27.
- Danışan baş/üz qatları: `characters/talk/{ilora,lamir,tessa}/base` 44/50/30 + A,B,E,F,O,smile,blink; `characters/{boy,girl,friend}` 7.
- Əşya/ərazi: `art/places/corkboard` 61, `desk_top_wood` 36, `doorway_night` 10; `art/props/table_front_wood` 7, `tray_plate` 9, `name_tag_blank` ≈0, `phone_frame_{top,mid,bot}` 7/0/6; `l1/tea_cup` 20, `water_glass` 16; `r1/backpack` 16, `note_torn` 13, `sticky_note(_pink)` 8/7, `pushpin` 2.
- Maskot `mascot/bili_{happy,head,normal,sad}` 7–19.

**Yüklənən** (`images-remote/shared/`, `remoteImageFiles.ts`): `table_tessa` 33 (+ talk/blink/listen/listen_eyes 1–3), `sugar_cube` 4, `coffee_black`, `coffee_milk`, `milk_jug`, `sugar_bowl` 16–17, `salad_bowl` 16, `sandwich_plate` 15. Hazır deyil (`ready:false`): `plate_cheese`, `plate_empty`, `bg_cafe_table`.

**Kəsilmiş, hələ tətbiqə girməyən HD mənbələr** (`docs/ekran-v2/vizual/cut/`): `backpack, business_card, cheese, croissant, envelope, keys, notebook, note_folded, phone, teapot, umbrella, water_glass, tea_cup, bg_kitchen_table, bg_cafe_table, bg_course_morning`; İlora/Lamir/Tessa pozaları `*_{bye,listen,neutral,puzzled,smile,talk,thanks,think}`; 4 köməkçi `cafeman/bun/curly/glasses_{neutral,talk}`. **Yeni şəkil istəməzdən əvvəl bunlar işlədilir** (qutu içinə qoymaq üçün sahib təsdiqi: “Faza 0”dakı kimi `images-remote/shared/`-ə).
- Səhnə sənədləri (`chatgpt/hd2/`): `15-Apartment`, `16-Hotel`, `17-Bus-stop`, `18-Train`, `19-Airport`, `20-Props`; hərəkət (`hereket/`): `15-Cafe-apology, 16-Denim-back, 17-Grandmother, 18-Grandfather-boy, 11-Tessa-pointing, 13-Ilora-wave, 14-Ilora-pockets` və s.

**Paket üzrə xəritə (yeni şəkil lazım olmayanlar):**
- **A:** U1 `d3_c08, d5_c02, d6_c05(fon yeni), d7_c02, d8_c03, u1x_c02` → `bg_party_room`/`bg_course_lounge`/`bg_cafe_counter` + `table_*`/`talk/*`; `u5 itmiş əşya` çanta/çətir → `backpack`, `umbrella` (rəng variantı yeni, §3); `d3_c05` səsli mesaj → UI.
- **B:** lövhə/qeyd (`corkboard, sticky_note*, note_torn, pushpin`), masa (`desk_top_wood`), qapı (`doorway_night`), ad kartı (`name_tag_blank`), telefon (`phone_frame_*`), U5 çanta (`backpack`).
- **C:** S1 “Özünü dinlə”, S3 növbə = UI; fonlar `bg_course_lounge`, `bg_cafe_counter`, `bg_party_room`; `d2_c08` kurs = `bg_course_lounge` + `lamir_*`; `u3d5a_c11` qatar = `18-Train` mənbəyi (kəsilib tətbiq fonuna çevrilməlidir).
- **D:** `d1_c04, d1_c09, d1_c10, d5_c09, d6_c09, u1x_c03, u1x_c13` = çat UI; `d2_c03` profil şəkli = `ilora_smile` / `lamir_smile` dairəsi (silüet **yox**); `u4 foto` bax §3 (qərar D1).
- **E:** `d3_c10, d6_c13, u1x_c05` = `bg_party_room`/`bg_cafe_counter`, `name_tag_blank`, `tea_cup`, `water_glass`; skelet/hərəkət kartı = UI.

## 3. Yeni şəkil siyahısı (prioritet sırası ilə)

Hamısı **PNG, şəffaf** (fon yazılıbsa “fon”), mətnsiz, ortaq kitabxana. Ad `snake_case`, mənbə PNG `docs/ekran-v2/vizual/chatgpt/yeni/` qovluğuna düşür (Faza 0 qaydası). Həcm təxmini: webp çevrilmədən sonra hər fayl 7–60 KB, **cəmi ≈1,0–1,4 MB** (ölçülməyib; çevirmədən sonra `check-remote-images` ilə yoxlanır).

### P1 — hər rejimin pilot tapşırığı (8 fayl)
| # | Fayl | Ölçü | Paket / rejim (pilot ID) | Nə göstərir |
|---|---|---|---|---|
| 1 | `bg_cafe_door` | 1024×1536 fon | C S3.baslat (`d1_c11b`) | kafe qapısı bayırdan, qapı yarıaçıq, işıq |
| 2 | `video_still_cafe` | 1536×1024 fon | A L1.qeyd (`d1_c07b`) | dostun videosundan kadr: kafedə eynəkli yaşlı qadın (köməkçi, strangerF — “Bye!”) kameraya danışır; topuzlu qadın Noradır, Kafe işçisi kişidir |
| 3 | `lift_interior` | 1024×1536 fon | A L1.qerar (`u2d1a_c05`) | otel lifti içi, divarda yazısız 4 dairəvi düymə |
| 4 | `train_3cars` | 1536×512 şəffaf | A L1.ferq (`u2d3a_c12`) | yanlardan 3 eyni vaqon, yazısız qapı lövhələri |
| 5 | `buses_3` | 1536×512 şəffaf | B R1.son (`u2d1b_c08`) | 3 avtobus yanlardan, boş marşrut lövhəsi |
| 6 | `code_card_blank` | 768×512 şəffaf | C S1.sekil (`u2d3a_c04`) | boş kod kartı (yazısız, xanalı) |
| 7 | `form_sheet_blank` | 768×1024 şəffaf | D W1.forma (`u2d5_c05`) | boş qeydiyyat forması (yazısız xətlər, xanalar) |
| 8 | `party_photo` | 1024×683 fon | B R1.hara (`d8_c13`) | çatda paylaşılan ziyafət şəkli: İlora, Lamir və qıvrımsaç gənc (köməkçi) — Tessa Bölmə 4-dən (kanon) |

Pilotu şəkil istəməyənlər: L1.tap `d3_c05` (UI), S1.ozun `d2_c08` (`bg_course_lounge`), S1.otur `u3d5a_c11` (`18-Train` mənbəyi), W1.ilk `d1_c04`, W1.iki `d1_c10`, W1.sekil `d2_c03` (`ilora_smile`), W1.xeber `u3d5a_c10` (UI), S2.sec `d3_c10`, S2.qeyd `u2d4_c12` (`16-Hotel` mənbəyi).

### P2 — Bölmə 1-in qalan ehtiyacları (3 fayl)
| # | Fayl | Ölçü | Paket | Nə göstərir |
|---|---|---|---|---|
| 9 | `bg_street_ask` | 1024×1536 fon | A L1.tap (`d6_c05`) | Bakıda küçə, piyada keçidi |
| 10 | `comic_cafe_4` | 1536×1536 (4 kvadrat) fon | B R1.hara (`u1x_c14`, imtahan — Faza 9) | 4 kadr: səs-küylü kafedə qıvrımsaç gənc və eynəkli qadın tanış olur (ad soruşur, “Sorry?”, yavaş təkrar, əl sıxır) |
| 11 | `cups_takeaway_3` | 1024×512 şəffaf | E S2.sec (`u1x_c05`) | 3 eyni, yazısız götürmə stəkanı |

### P3 — Bölmə 2 (U2): 10 fayl
| # | Fayl | Ölçü | Paket (ID) | Nə göstərir |
|---|---|---|---|---|
| 12 | `bg_registration_desk` | 1024×1536 fon | A, C, B (`u2d6_c03, u2d8_c05, u2d4_c05`) | kurs qeydiyyat masası, işçi yeri boş |
| 13 | `bg_course_hallway` | 1024×1536 fon | B (`u2d5_c09, u2x_c10`) | dəhliz, 4 qapı, yazısız lövhələr |
| 14 | `bg_gym_lockers` | 1024×1536 fon | A, B, C (`u2d7a_c05, u2x_c12`) | idman zalı dolabları, 4 yazısız nömrə yeri |
| 15 | `locker_lock_blank` | 512×512 şəffaf | A (`u2d7a_c05, u2d7b_c05`) | rəqəmli dolab kilidi, 3 boş pəncərə |
| 16 | `bg_gym_reception` | 1024×1536 fon | A, C (`u2x_c03, u2d7a_c17`) | zal qəbulu + hantel rəfi |
| 17 | `docs_blank_8` | 2048×1024 şəffaf (8 hissə kəsiləcək) | A, B, C, D (`u2x_c04, u2d3c_c07, u2x_c06, u2d4_c14`) | boş pasport, bilet, baqaj etiketi, üzvlük kartı, metro kartı, taksi vərəqi, kontakt kartı, qonaq siyahısı |
| 18 | `key_tags_4` | 1024×512 şəffaf | A, S1.sekil (`u2d4_c14, u2d7a_c13`) | 4 açar, yazısız etiket |
| 19 | `bg_hotel_room` | 1024×1536 fon | A (`u2d3a_c06, u2x_c02`) | otel otağı: televizor, otaq telefonu |
| 20 | `bg_airport_board` | 1024×1536 fon | A (`u2x_c07, u2d3c_c05`) | yazısız uçuş tablosu (xanalı) + bilet aparatı |
| 21 | `mats_numbered_blank_4` | 1024×768 fon | A (`u2d7b_c15`) | yoga matları üstdən, 4 boş etiket yeri |

### P4 — Bölmə 3 (U3): 5 fayl
| 22 | `flags_8` | 2048×512 şəffaf (8 dairə) | A, B, D, E (`u3d1_c10, u3d2a_c09, u3d3a_c13, u3d5b_c13`) | 8 bayraq nişanı: Azərbaycan, Türkiyə, Gürcüstan, Rusiya, Böyük Britaniya, Almaniya, Fransa, İran |
| 23 | `city_badges_5` | 2560×512 şəffaf | A, B, E (`u3x_c11, u3d1_c16`) | Bakı Alov qüllələri, İstanbul körpü, London saat qülləsi, Berlin darvaza, Paris qülləsi (dairəvi nişan) |
| 24 | `bg_club_wall_map` | 1024×1536 fon | A, B, E (`u3d4_c03, u3d8_c03, u3d6_c15`) | klub divarında yazısız dünya xəritəsi |
| 25 | `bg_hostel_reception` | 1024×1536 fon | A, D, E (`u3d2a_c09, u3x_c03, u3d3b_c03`) | hostel qəbulu |
| 26 | `bg_bus_interior` | 1024×1536 fon | A, C (`u3d6_c11, u3d6_c12`) | avtobusda pəncərə |

### P5 — Bölmə 4 (U4): 5 fayl (D1 qərarı gözləyir)
| 27 | `album_page_4frames` | 1024×1536 fon | A, B, E (`u4d2a_c03, u4d4_c14, u4d5_c05`) | yazısız albom səhifəsi, 4 boş çərçivə |
| 28 | `cakes_4_blank` | 1536×512 şəffaf | A, B, E (`u4d6_c05, u4d6_c16, u4d6_c07`) | 4 tort, yazısız lövhə yeri; ad günü şamı ayrıca |
| 29 | `jobs_icons_6` | 1536×1024 şəffaf | A, B, D (`u4d7_profile, u4d7_c09, u4x_c11`) | stetoskop, lövhə/təbaşir, dəbilqə, iş çantası, məktəb çantası+kitab, noutbuk |
| 30 | `family_photos_set` | 6 foto, 768×768 | A, B, D (U4 26 sətir) | **blok: D1** (aşağı) |

### P6 — Bölmə 5 (U5): 6 fayl
| 32 | `bg_room_u5` | 1024×1536 fon | A, B, E (`u5d3_c04, u5d3_c08, u5d4_c03`) | otaq: çarpayı, stul, masa, divan, qutu; 4 aydın yer (üstü/altı/içi) |
| 33 | `bags_4` | 1536×512 şəffaf | A, B, E (`u5d5_c03, u5x_c08`) | 4 çanta: qara, yaşıl, qəhvəyi, ağ |
| 34 | `umbrellas_4` | 1536×512 şəffaf | A, B (`u5d5_c09, u5d5_c22`) | 4 çətir: qırmızı, mavi, yaşıl, qara |
| 35 | `bg_lost_found_shelf` | 1024×1536 fon | A, B, E (`u5d5_c03, u5d5_c08`) | itmiş əşya rəfi, 4 boş yer |
| 36 | `small_items_8` | 2048×1024 şəffaf | A, B, E (`u5d3_c04, u5d8_c12, u5d6_c09`) | tək açar, açar dəstəsi, qələm, fincan, eynək, şarj cihazı, gödəkcə, ayaqqabı |
| 37 | `scenes_u5_cast` | 3 fon, hər biri 1024×1536 | A (`u5d2_c03, u5x_c11, u5d6_c09`) | kafe 3 zona; qatar (İlora, kişi, qadın); 3 nəfər (Tessa, bun, Lamir). **Yalnız mövcud kast + köməkçilər.** |

### P7 — Bölmə 6 (U6): 3 fayl
| 38 | `bg_market_counter` | 1024×1536 fon | A (`u6d3_c03, u6d3_c05`) | bazar piştaxtası |
| 39 | `food_set_8` | 2048×1024 şəffaf | A, B, E (`u6d4_c06, u6d8_c10, u6x_c12`) | çörək, su, şirə, şorba, tort dilimi, nimçə, çay stəkanı, qəhvə qabı |
| 40 | `bg_cafe_tables_3` | 1024×1536 fon | A, B (`u6d5_c05, u6d5_c09, u6x_c10`) | 3 masa + vitrin (4 yer) |

**Say:** P1 8 + P2 3 + P3 10 + P4 5 + P5 3 (+#30 bloklu) + P6 6 + P7 3 = **38 giriş**; #37 üç fon → **40 fayl**. Giriş sahibi: A 29 (bayraq, sənəd, əşya kimi ortaqlar daxil), B 5 (#5, 8, 10, 13, 27), C 2 (#1,6), D 1 (#7), E 1 (#11).

### Hazırdır (19 Dek 2026, sahibin PNG-ləri yoxlandı və qoşuldu)
Yoxlandı: ölçü, şəffaflıq (8, 10 həqiqi alfa), kanon (İlora, Lamir, köməkçilər; Tessa yoxdur), əllər və oturuş, mətn yoxdur. WebP ortaq kitabxanada (dildən asılı deyil, EN/DE/RU); Bölmə 1–4 olduğu üçün tətbiqin içindədir (Faza 0: U1–U4 tətbiqdə, U5–U6 yüklənir). Kod istifadə edəndə tətbiqə düşür; 10-u birlikdə ≈ 727 KB.
| Fayl | WebP | Ölçü, KB |
|---|---|---|
| #1 `bg_cafe_door` | `assets/art/places/bg_cafe_door.webp` | 1024×1536, 77 |
| #12 `bg_registration_desk` | `assets/art/places/bg_registration_desk.webp` | 1024×1536, 77 |
| #26 `bg_bus_interior` | `assets/art/places/bg_bus_interior.webp` | 1024×1536, 82 |
| G4 `bg_cafe_4tables` | `assets/art/places/bg_cafe_4tables.webp` | 1024×1536, 76 |
| G2 `scene_party_door` | `assets/art/scenes/scene_party_door.webp` | 1024×1536, 77 |
| G3a `scene_cafe_three_phone` | `assets/art/scenes/scene_cafe_three_phone.webp` | 1024×1536, 77 |
| G3b `scene_cafe_spill` | `assets/art/scenes/scene_cafe_spill.webp` | 1024×1536, 94 |
| G6 `comic_course_4` | `assets/art/scenes/comic_course_4.webp` | 1080×1080, 79 |
| G5 `tourist_card_foreign` | `assets/art/props/tourist_card_foreign.webp` | 640×531 şəffaf, 46 |
| G7 `coat_hanger_2` | `assets/art/props/coat_hanger_2.webp` | 496×503 şəffaf, 42 |

### Paket 2 — hazırdır (19 Dek 2026, sahibin PNG-ləri yoxlandı və WebP-yə çevrildi)
Yoxlandı: ölçü, şəffaflıq (4 prop həqiqi alfa, kənarı kəsildi), kanon (İlora, Lamir və qıvrımsaç gənc `docs/2d` vərəqləri ilə; eynəkli qadın `glasses_neutral.webp` ilə eynidir; Tessa yoxdur), əllər beş barmaqlı, yazı və rəqəm yoxdur. 8-i birlikdə ≈ 470 KB.
| Fayl | WebP | Ölçü, KB | Harada |
|---|---|---|---|
| #2 `video_still_cafe` | `assets/art/scenes/video_still_cafe.webp` | 1536×1024, 70 | A L1.qeyd `d1_c07b` |
| #9 `bg_street_ask` | `assets/art/places/bg_street_ask.webp` | 1024×1536, 105 (q65, gözlə fərqsiz) | A L1.tap `d6_c05` |
| #8 `party_photo` | `assets/art/scenes/party_photo.webp` | 1024×683, 60 | B R1.hara `d8_c13` |
| #5 `buses_3` | `assets/art/props/buses_3.webp` | 1486×261 şəffaf, 62 | B R1.son `u2d1b_c08` (pilot indi `u6d8_c10`-dadır) |
| #3 `lift_interior` | `assets/art/places/lift_interior.webp` | 1024×1536, 56 | A L1.qerar `u2d1a_c05` |
| #4 `train_3cars` | `assets/art/props/train_3cars.webp` | 1518×299 şəffaf, 63 | A L1.ferq `u2d3a_c12` |
| #6 `code_card_blank` | `assets/art/props/code_card_blank.webp` | 699×350 şəffaf, 20 | C S1.sekil `u2d3a_c04` |
| #7 `form_sheet_blank` | `assets/art/props/form_sheet_blank.webp` | 693×993 şəffaf, 28 | D W1.forma `u2d5_c05` |
**Qoşulma qərarı (19 Dek 2026, kod oxunaraq; məcburi qoşulmadı):**
- `party_photo` → **qoşuldu**, `d8_c13` (R1.hara). Əvvəl şəkildə yalnız qıvrımsaç gənc vardı (ziyafət otağı + bir fiqur), bu da cavab şərhinin müəllifinə işarə edirdi. İndi şəkildə üçü birlikdədir (İlora, Lamir, qıvrımsaç gənc), heç bir şərhi önə çəkmir; hazır fotodur, fon üstünə fiqur qoyulmur. `R1Post.tsx`-ə `party_group` yeri əlavə edildi (yeni funksiya deyil, mövcud foto qutusu). `check-screens`: qrup şəklinin üstünə fiqur qoyulmur, yer şəklində 1–2 fiqur qalır (yoxlama zəiflədilmədi, yeni hal ayrıca tutulur). Təkrar (`review`) İloranın kafe şəklidir, olduğu kimi qaldı.
- `form_sheet_blank` → **istifadə edilmir (hələlik)**. W1.forma-da forma interfeys elementidir (`FormSheet`: başlıq, “First name / Last name” yazılmış sahələr, yazı qutuları; qayda 24-də UI kodda qalır). Boş vərəq şəkli ya formanı təkrarlayardı, ya da yazı qutularını şəklin xətlərinə uyğunlaşdırmaq lazım gələrdi. Bu, yeni vizual mexanizm olardı, həm də 5 ölçüdə (xüsusən 360×640) sığma riski yaradardı. Pedaqoji fayda da yoxdur: şəkil heç bir məlumat vermir. Kitabxanada qalır (DE/RU və gələcək səhnələr üçün).
- `buses_3` → **istifadə edilmir (indi)**. Sifariş `u2d1b_c08` üçün idi (Bölmə 2, “düz avtobusa toxun”). Bu tapşırıq Bölmə 2-nin köçürülməsinə (Faza 4) aiddir. R1.son pilotu `u6d8_c10`-da piştaxta + sini səhnəsidir. Avtobus səhnəsi R1.son-un ayrıca düzülüşünü tələb edir: dayanacaq fonu, 3 avtobus, lövhələrdə rəqəm UI etiketi kimi (şəkildə yazı yoxdur). Faza 4-də `u2d1b_c08` köçürüləndə qoşulacaq; yeni rejim və ya funksiya deyil.

Kod istifadə edəndə tətbiqə düşür. Növbəti: Paket 3 (Bölmə 2, Faza 4) — aşağıda.

**Paket 3 (Faza 4 — Bölmə 2 üçün, sonra):** #13 `bg_course_hallway`, #14 `bg_gym_lockers`, #15 `locker_lock_blank`, #16 `bg_gym_reception`, #17 `docs_blank_8`, #18 `key_tags_4`, #19 `bg_hotel_room`, #20 `bg_airport_board`, #21 `mats_numbered_blank_4`.
**İmtahanlar (Faza 9):** #10 `comic_cafe_4` (prompt tapşırığa uyğunlaşdırıldı: səs-küydə tanışlıq, Nora yox), #11 `cups_takeaway_3`.

### Sahibdən gözlənən qərarlar
- **D1 (U4 ailə foto):** albom 26 sətir ata, ana, nənə, baba, bacı, qardaş, qonşu şəkli istəyir. Qayda 26 (yeni personaj yoxdur) ilə ziddir. Seçim: (a) mövcud kast + 4 köməkçi “ailə üzvü” rolunda (bir ad = bir adam pozulmur, çünki adsız qalırlar); (b) sahib yalnız foto üçün adsız qohumlara icazə verir. Cavab gələnə qədər #30 yazılmır, U4 L1/R1 tapşırıqları `SCREENS_WAITING`-də qalır.
- **D2 (həcm):** U1–U4 faylları tətbiqə (W1 qaydası kimi), yoxsa yüklənən sistemə? Təklif: U2–U4 yüklənən, ≈0,5 MB.
- **D3 (bayraq):** `flags_8` ChatGPT ümumi qaydasında “bayraq yoxdur”u pozur. Bayraq dəqiqliyi Claude tərəfindən rəngə görə yoxlanır. Razısınızmı?

## Kanon: Tessa yalnız Bölmə 4-dən (BIRTALK §1.15; Codex yoxlaması, 19 Dek)
- Bölmə 1–3 şəkillərində Tessa yoxdur. Onun yerinə dərsə uyğun mövcud personaj: İlora, Lamir və ya adsız köməkçilər — Kafe işçisi (strangerM), eynəkli yaşlı qadın (strangerF), qıvrımsaç gənc (strangerM). Topuzlu qadın Noradır (bir ad — bir adam): yalnız Nora kimi.
- Bir ad — bir adam: `video_still_cafe` (d1_c07b) adsız qadını topuzlu Nora deyil, eynəkli qadındır.
- Düzəldildi: `party_photo` (d8_c13), `d1_c07a` (tessa_bye çıxarıldı), G2 `scene_party_door`, G3a `scene_cafe_three_phone`, G3b `scene_cafe_spill`. Səhnədəki adam danışanın səsinə uyğundur (G3a: “Please.” — strangerF qadın; G3b: kişi strangerM).
- Siyahıda Bölmə 1–3 üçün başqa Tessa yoxdur (yoxlandı). #37 `scenes_u5_cast` Bölmə 5-dir — Tessa qalır.
- **CSV-də də (təklif sütunları):** Bölmə 1–3-ün 42 tapşırıq və 32 pool/review sətrində Tessa və ya `friend:` səsi (Tessanın səsi) təklif olunub. Tətbiqdə bu gün Bölmə 1–3-də Tessa səsi yoxdur (manifest yoxlandı). Köçürmə agentləri bu sətirləri kanona görə dəyişir, `friend` səsi işlətmir.

## 4. Promptlar

**Ümumi başlanğıc** (hər ChatGPT söhbətinin 1-ci mesajı): `docs/ekran-v2/vizual/SEKIL_SORGUSU_FAZA0.md` “Ümumi başlanğıc” blokunu eynilə yapışdır, kanon vərəqlərini əlavə et: Bölmə 1–3 şəkilləri üçün yalnız `docs/2d/ilora.png`, `lamir.png` (+ köməkçilər `hd2/13-Helpers.png`); `tessa.png` yalnız Bölmə 4+ şəkillərində. Yalnız **#22 (bayraq)** üçün blokdakı “flags” sözünü silib əvəzinə “Flags are allowed in this prompt only” yaz. Mətn: “no text, no numbers, no flags” hər prompta daxildir. **İstinad üslubu:** fon üçün `assets/screens/l1/bg_cafe_counter.webp` və `bg_course_lounge.webp`; şəffaf əşya üçün `docs/ekran-v2/vizual/chatgpt/props_coffee.webp`, `props_paper.webp`, `hd2/20-Props.png`; köməkçilər üçün `hd2/13-Helpers.png`. Hazır PNG `docs/ekran-v2/vizual/chatgpt/yeni/<ad>.png`. Hər şəkilin **sonuna** yapışdır: `Same flat 2D vector storybook style, thin warm outline, soft cel shading, light from upper left, palette navy / orange / lavender / cream. No text, letters, numbers, logos or watermark. Calm, adult, friendly. Draw as large and sharp as you can.` (aşağıda “STYLE” kimi göstərilir.) Fon üçün: “background scene, no people, lower-middle left calm for a character”.

**1 `bg_cafe_door`** (1024×1536 fon; istinad `bg_cafe_counter.webp`, `15-Apartment.png`)
```
Background scene: the glass front door of a small cosy cafe seen from the street at eye level, door slightly open with warm light inside, a doormat, one small potted plant, a blank hanging sign with no writing, a blurred street behind. No people. Keep the lower-middle area calm. STYLE
```
**2 `video_still_cafe`** (1536×1024 fon; istinad `hd2/13-Helpers.png`, `assets/screens/r1/glasses_neutral.webp`)
```
A still frame from a friend's phone video: the older woman with glasses (grey bob with a light streak, round dark glasses, mustard cardigan, cream top, small gold necklace; exact 13-Helpers look) speaks to the camera, medium close-up, chest up, slightly off-centre, soft cafe background with blur, mouth gently open as in conversation. No subtitle bar, no icons, no text. STYLE
```
**3 `lift_interior`** (1024×1536 fon; istinad `16-Hotel.png`)
```
Background scene: the inside of a small hotel lift, brushed metal walls, warm ceiling light; on the right wall a vertical panel with 4 round blank buttons (no numbers, no symbols) at a clear, evenly spaced position; a mirror edge on the left. No people. STYLE
```
**4 `train_3cars`** (1536×512 şəffaf; istinad `18-Train.png`)
```
Side view of a short train of exactly 3 identical passenger carriages in a row, same size and colour, each with a door, 3 windows and a blank rectangular plate above the door (no writing). Transparent background, no tracks, soft contact shadow only. STYLE
```
**5 `buses_3`** (1536×512 şəffaf; istinad `17-Bus-stop.png`)
```
Side view of 3 city buses in a row, same body, three different calm colours (orange, purple, teal), each with a blank destination board and no numbers or text. Transparent background, no road. STYLE
```
**6 `code_card_blank`** (768×512 şəffaf; istinad `props_paper.webp`)
```
A blank white code card, slightly tilted 3°, with a thin navy border and an empty 4-box grid in the middle (boxes empty), a small orange star in one corner. No text or digits. Transparent background, soft shadow. STYLE
```
**7 `form_sheet_blank`** (768×1024 şəffaf; istinad `props_paper.webp`)
```
A blank registration form on a clipboard seen from above: a coloured header bar, 5 empty fill-in lines and 2 empty checkbox squares, no text, no letters. Transparent background. STYLE
```
**8 `party_photo`** (1024×683 fon; istinad `bg_party_room.webp`, kanon vərəqləri `ilora.png`, `lamir.png` + `hd2/13-Helpers.png`, `assets/screens/r1/curly_neutral.webp`)
```
A candid photo-like illustration of a party room: Ilora and Lamir (exact canon) and the young man with curly hair (red-brown curly hair, dark denim jacket, cream T-shirt; exact 13-Helpers look) standing close, smiling, the young man holding a small cup, party lights behind. Natural hands with five fingers, feet not cut, same scale as the references. STYLE
```
**9 `bg_street_ask`** (1024×1536 fon; istinad `bg_cafe_counter.webp`)
```
Background scene: a calm sunny city street in Baku, a pedestrian crossing in the lower middle, a bench, blank shop signs, no people, soft depth. STYLE
```
**10 `comic_cafe_4`** (1536×1536, 4 ayrı kvadrat kadr; istinad `hd2/13-Helpers.png`, `assets/screens/r1/curly_neutral.webp`, `assets/screens/r1/glasses_neutral.webp`, `assets/screens/l1/bg_cafe_counter.webp`)
```
4 square comic panels in a 2x2 grid with a thin white gutter, no speech bubbles: a busy, noisy cafe with blurred people behind. (1) the young man with curly hair (red-brown curly hair, dark denim jacket, cream T-shirt; exact 13-Helpers look) greets the older woman with glasses (grey bob with a light streak, round dark glasses, mustard cardigan; exact 13-Helpers look) at a cafe table and asks her something; (2) she leans in with a hand cupped behind her ear, puzzled; (3) he repeats slowly with a calm open hand; (4) both smile and shake hands. Different camera angle in each panel, same faces and clothes in all four. STYLE
```
**11 `cups_takeaway_3`** (1024×512 şəffaf; istinad `props_coffee.webp`)
```
3 identical takeaway coffee cups with lids, side by side, each with a blank cardboard sleeve, no text or logo. Transparent background. STYLE
```
**12 `bg_registration_desk`** · **13 `bg_course_hallway`** · **14 `bg_gym_lockers`** · **16 `bg_gym_reception`** · **19 `bg_hotel_room`** · **20 `bg_airport_board`** · **24 `bg_club_wall_map`** · **25 `bg_hostel_reception`** · **26 `bg_bus_interior`** · **32 `bg_room_u5`** · **35 `bg_lost_found_shelf`** · **38 `bg_market_counter`** · **40 `bg_cafe_tables_3`** — hamısı fon (1024×1536, istinad `bg_course_lounge.webp` + uyğun `hd2/*`). Şablon: 
```
Background scene: <MƏZMUN>, no people, soft depth, warm light, lower-middle calm. No writing anywhere (plates, boards and signs are blank). STYLE
```
`<MƏZMUN>`: 12 “a course registration desk with a monitor, a pen holder and a blank name plate, chair empty”; 13 “a bright course corridor with 4 closed doors, each with a blank rectangular plate”; 14 “a gym changing area, a wall of lockers with 4 clearly visible blank number plates at eye level”; 16 “a gym reception desk and a dumbbell rack behind, blank wall sign”; 19 “a hotel room with a wall TV, a bedside phone on a small table, a bed edge”; 20 “an airport hall: a large departures board with empty split-flap cells in 5 rows (no characters), a ticket machine at the side”; 24 “a club wall with a blank world map and 4 empty pin spots at distinct positions, tables below”; 25 “a hostel reception counter with a rack of 4 blank key hooks and a notice board without writing”; 26 “inside a bus, a window with a calm city view, seats, a handrail”; 32 “a small living room with a bed, a chair, a table, a sofa and a cardboard box, each clearly separate with space around for items on, under and in them”; 35 “a lost-and-found shelf with 4 clear empty slots at two heights, a counter below”; 38 “a bazaar stall counter with a striped awning, 3 empty display trays, a scale”; 40 “a cafe interior viewed from above-front: 3 separate tables and a glass display case with 4 empty shelves”.

**15 `locker_lock_blank`** (512×512 şəffaf): `A close view of a 3-wheel combination padlock, wheels show no digits, brass and navy. Transparent background. STYLE`
**17 `docs_blank_8`** (2048×1024 şəffaf, 4×2, eyni miqyas): `8 blank objects in a 4x2 grid, no text or digits: a passport (closed, plain navy cover), a boarding ticket, a luggage tag, a membership card, a metro card, a taxi slip, a contact card, a guest-list clipboard. Transparent background, each with a soft contact shadow. STYLE`
**18 `key_tags_4`** (1024×512 şəffaf): `4 keys with round blank tags in different colours (orange, purple, teal, cream), laid in a row. Transparent. STYLE`
**21 `mats_numbered_blank_4`** (1024×768 fon): `Top-down view of 4 yoga mats in a row in a bright gym, each with a blank white label at the head, no digits. STYLE`
**22 `flags_8`** (2048×512 şəffaf, 8 dairə; istinad: heç biri): `8 round flag badges in a row, exact official flags: Azerbaijan, Turkey, Georgia, Russia, United Kingdom, Germany, France, Iran. Round glossy badge, thin navy rim, no text. Flags ARE allowed here.`
**23 `city_badges_5`** (2560×512 şəffaf): `5 round landmark badges in a row, no text: Flame Towers of Baku, a bridge in Istanbul, the clock tower in London, the gate in Berlin, the tower in Paris. Navy rim, simple flat shapes. STYLE`
**27 `album_page_4frames`** (1024×1536 fon): `A photo album page from above, cream paper, 4 empty photo frames in a loose 2x2 layout with small corner mounts, no photos. STYLE`
**28 `cakes_4_blank`** (1536×512 şəffaf): `4 birthday cakes in a row, each with an empty round plaque in front for a number and a blank candle holder, no digits. Transparent. STYLE`
**29 `jobs_icons_6`** (1536×1024 şəffaf): `6 profession objects in a 3x2 grid: stethoscope, chalk and small blackboard, hard hat, briefcase, school bag with a book, laptop. Transparent. STYLE`
**30 `family_photos_set`** — D1 cavabı gələnə qədər yazılmır (Ümumi başlanğıc + 6 foto, kast + köməkçilər, “photo-style framed”).
**33 `bags_4`** (1536×512 şəffaf): `4 bags in a row, same style and size: black, green, brown, white. Transparent. STYLE` — **34 `umbrellas_4`**: `4 closed umbrellas standing: red, blue, green, black. Transparent. STYLE`
**36 `small_items_8`** (2048×1024 şəffaf, 4×2): `8 small objects: a single key, a bunch of keys, a pen, a cup, glasses, a broken phone charger with bent plug, a jacket, a pair of shoes. Transparent. STYLE`
**37 `scenes_u5_cast`** (3 ayrı fon 1024×1536; istinad 3 kanon + `hd2/13-Helpers.png`): `(a) a cafe interior: Tessa holding a cup near the far table, the young man with the denim jacket next to her, the woman with a low bun at the door; (b) a train carriage: Ilora, the denim man, the woman with glasses reading a book; (c) a room: Tessa, the woman with a bun in a waitress outfit, Lamir. Different camera angle in each, natural seated/standing anatomy, hands and feet fully drawn. STYLE`
**39 `food_set_8`** (2048×1024 şəffaf): `8 items: a bread loaf, a water bottle, a juice glass, a soup bowl, a cake slice on a plate, a serving tray, a tea glass, a coffee pot. Transparent. STYLE`

**Həcm və növbə:** P1+P2 (11 fayl, #1–11) əvvəlcə göndərilir ki, A–E paketləri pilot tapşırıqlarda gözləməsin. P3-dən sonra bölmə sırası ilə.

**Vaxt:** ölçülüb, aşağıda hesabatda.

---

# Faza 3 — Bölmə 1 (mövcud rejimlər)

**Əhatə (CSV-dən skriptlə):** Bölmə=1, imtahan deyil, “Yeni rejim” ∈ {S1.cavab, R1.kime, W1.cavab, L1.kime, W1.sesli, S1.novbe, S1.basla, R1.cavabsiz, S3.budaq, L1.hazirla}, hazır olan `d4_c02, d4_c05–c12` çıxarılıb: **45 dərs tapşırığı**. Pool (`POOL_VE_REVIEW_XERITESI.csv`, Növ=pool, Bölmə 1, eyni rejimlər, `d4_*` yox): **11 pool tapşırığı**. Cəmi 56 (sahibin “62” sayı bu skriptlə 56 çıxır; fərq `d4_*`/imtahan/`yazılı əkiz` sətirlərindən ola bilər, ayrıca yoxlanmalıdır).

**Nəticə:** 45 tapşırıqdan **22-si** yalnız UI/çatdır, **16-sı** mövcud fon və pozalarla örtülür, **7-si** (`d8_c06, d5_c06, d6_c06, d5_c08, d7_c07, d7_c09, d2_c05`) yeni fayl istəyir: **7 fayl** (G2–G7, G3 iki fayl). Pool tapşırıqlarının hamısı eyni tapşırıqların vizuallarını işlədir: **yeni fayl yoxdur**.

**Vacib:** CSV-nin “mövcud” göstərdiyi `d1/cafe-door-scene`, `d8/party-door`, `d6/cafe-spill`, `d5/word-*` kimi səhnələr şəkil kimi **yoxdur** (`SCENE_IMAGES` boşdur). Aşağıdakı xəritə onları mövcud HD fonlarla/pozalarla əvəzləyir. `bg_party_room` (R1 fonu), `bg_course_lounge`, `bg_cafe_counter`, `doorway_night`, `cut/*_{bye,thanks,puzzled,think,smile,talk}` mövcuddur.

## Mövcud kitabxanadan / Faza 2 şəkilləri ilə

| Qrup | Tapşırıq | Vizual |
|---|---|---|
| d1–d3 | `d1_c03, d1_c05, d1_c08, d1_c11a, d2_c04, d2_c10, d3_c02, d3_c04, d3_c09, d3_c12, d3_c13` | UI (çat, səsli mesaj, “Özünü dinlə”, rəngli dairə avatar); şəkil yoxdur |
| d1–d3 | `d1_c07a` S1.basla | `bg_cafe_door` (Faza 2 #1) + `ilora_bye`, `lamir_bye` pozaları (cut/); masada əl yelləyən İlora və Lamir (qapıdan çıxan öyrənənin özüdür). Tessa yoxdur (Bölmə 4-dən) |
| d1–d3 | `d2_c06, d3_c07, d3_c11` | `bg_course_lounge` / `bg_party_room` + `lamir_*`, `ilora_*` pozaları |
| d1–d3 | `d2_c09` (+ pool `d2_p2`) | `bg_course_lounge` (qeydiyyat üçün sonradan Faza 2 #12 `bg_registration_desk`); ad kartı `name_tag_blank` |
| d1–d3 | `d2_c05` L1.kime | `doorway_night` + `bg_party_room`, ad kartı `name_tag_blank`; palto → **G7** |
| d5–d6 | `d5_c04, d5_c11` | `hd2/15-Apartment.png` qapı mənbəyi + `ilora_thanks`, `lamir_thanks` pozaları (qapı fon kimi kəsilməlidir) |
| d5–d6 | `d5_c10, d5_c13, d5_c07 (⭐ kart = UI ikon), d6_c02 (`bg_course_lounge`), d6_c08, d6_c10, d6_c11` | UI / mövcud fon |
| d5–d6 | `d5_c12` S3.budaq | qapı: `hd2/15-Apartment.png`, çətir: `cut/umbrella.webp`, yağış və uzatma = kod animasiyası |
| d5–d6 | `d6_c07` S1.novbe | `bg_cafe_counter` + `ilora_*` |
| d5–d6 | `d6_c12` S1.basla | Faza 2 #26 `bg_bus_interior` + `ilora_puzzled` (ayağa basma ayrıca yeni şəkil deyil) |
| d7–d8 | `d7_c08, d7_c10, d8_c04, d8_c08, d8_c09` | UI (çat, səsli mesaj, tezləşmə) |
| d7–d8 | `d7_c05, d8_c05` L1.kime | `bg_party_room` + `table_*`/pozalar, çay → `tea_cup` |
| d7–d8 | `d7_c11` | `bg_course_lounge` + `lamir_*`; səs-küy dalğası = kod effekti |
| d7–d8 | `d8_c10, d8_c12` | `bg_party_room`, `doorway_night`, `ilora_*` |
| **Pool** | `d1_p2, d2_p2, d3_p2, d3_p3, d5_p1, d5_p2, d6_p1, d6_p3, d7_p1, d7_p3, d8_p1` | əsas tapşırığın vizualı ilə eynidir; yeni fayl yoxdur |

## Yeni şəkillər (Faza 3, prioritet: dərs sırası)

| # | Fayl | Ölçü | Tapşırıq | Nə göstərir |
|---|---|---|---|---|
| G2 | `scene_party_door` | 1024×1536 fon | d8_c06 R1.kime (d2_c05, d8_c12 də) | ziyafətin qapısı: Lamir paltosunu geyinir, masada qıvrımsaç gənc (köməkçi) oturub, İlora yenicə içəri girir |
| G3a | `scene_cafe_three_phone` | 1024×1536 fon | d5_c06 R1.kime | kafe masası: İlora, Lamir və eynəkli yaşlı qadın (köməkçi, strangerF — “Please.”); Lamir telefonu İloraya qaytarır, qadının qarşısında boş fincan |
| G3b | `scene_cafe_spill` | 1024×1536 fon | d6_c06 R1.kime (d6_c07 mövcud fon) | kafe: Lamirin qaldırılmış əli, qıvrımsaç gəncin (köməkçi, strangerM) fincanı, İlora yaxında |
| G4 | `bg_cafe_4tables` | 1024×1536 fon | d5_c08 L1.hazirla | kafe yuxarıdan-önə, 4 ayrı boş masa, piştaxta tərəfdə (sini yeri) |
| G5 | `tourist_card_foreign` | 768×768 şəffaf | d7_c07 S1.novbe | turist kartı və telefon ekranı; ingilis əlifbası olmayan uydurma naxış |
| G6 | `comic_course_4` | 1536×1536 (4 kvadrat) | d7_c09 R1.kime | 4 kadr: Lamir sürətlə danışır, İlora çaşır, yavaş təkrar, anlayır (balonsuz) |
| G7 | `coat_hanger_2` | 1024×512 şəffaf | d2_c05 L1.kime | iki palto (tünd göy və çəhrayı) asılqanda |

Asılılıqlar: G-lərdən əvvəl Faza 2 P1–P2-dəki #1 `bg_cafe_door` və P3-dəki #12/#26 lazımdır. Bölmə 1-in hər hansı bir Faza 3 tapşırığı üçün yeni səs yoxdur (mövcud səs fayllarından istifadə).

## Prompt (Faza 3)

Ümumi başlanğıc və STYLE yuxarıdakı kimi.

**G2 `scene_party_door`** (istinad `bg_party_room.webp`, `doorway_night.webp`, kanon `ilora.png`, `lamir.png` + `hd2/13-Helpers.png`, `assets/screens/r1/curly_neutral.webp`)
```
Background scene with characters: the entrance area of a party room seen from inside, a coat rack and a door on the left. Lamir (canon) puts on his coat near the door, the young man with curly hair (red-brown curly hair, dark denim jacket, cream T-shirt; exact 13-Helpers look) sits at a small table in the middle, Ilora (canon) is just stepping in through the door. Three clearly separate people, natural anatomy, hands and feet fully drawn, no text. STYLE
```
**G3a `scene_cafe_three_phone`** (istinad `bg_cafe_counter.webp`, kanon `ilora.png`, `lamir.png` + `hd2/13-Helpers.png`, `assets/screens/r1/glasses_neutral.webp`)
```
A cafe table seen at a slight 3/4 angle: Ilora and Lamir (canon) and the older woman with glasses (grey bob with a light streak, round dark glasses, mustard cardigan, cream top, small gold necklace; exact 13-Helpers look) sitting around it, Lamir hands a phone back to Ilora, an empty cup in front of the woman with glasses. Natural seated anatomy, hands with five fingers, legs under the table consistent. No text. STYLE
```
**G3b `scene_cafe_spill`** (istinad `bg_cafe_counter.webp`, kanon `ilora.png`, `lamir.png` + `hd2/13-Helpers.png`, `assets/screens/r1/curly_neutral.webp`)
```
A cafe from a low side angle: Lamir with a raised hand in an apologetic gesture, the young man with curly hair (red-brown curly hair, dark denim jacket, cream T-shirt; exact 13-Helpers look) holding a cup, Ilora a step away watching. A small coffee splash on the floor only, nobody soaked. No text. STYLE
```
**G4 `bg_cafe_4tables`** (istinad `bg_cafe_counter.webp`)
```
Background scene: a cafe interior viewed from above-front with 4 separate empty tables with chairs, a counter on the right edge, no people, nothing on the tables, no writing. STYLE
```
**G5 `tourist_card_foreign`**
```
A tourist information card and a phone screen side by side, both showing decorative abstract pseudo-script that is NOT any real alphabet (no Latin letters, no digits). Transparent background. STYLE
```
**G6 `comic_course_4`**
```
4 square comic panels, 2x2 with a thin white gutter, no speech bubbles: (1) Lamir talks very fast with big hand gestures, Ilora listens; (2) Ilora looks puzzled; (3) Lamir repeats slowly, calm face; (4) Ilora smiles, understood. Vary the camera angle (medium, close, over-the-shoulder, medium). Canon faces and clothes. STYLE
```
**G7 `coat_hanger_2`**
```
Two coats on a wooden hanger rack, side by side: a deep navy coat and a dusty pink coat. Transparent background. STYLE
```
