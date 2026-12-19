# Faza 7 — Bölmə 5: şəkil və səs ehtiyacları (19 Dek 2026)

**Vəziyyət:** hazırlıq sənədidir. Kod, data, şəkil və səs dəyişməyib. Məqsəd: Faza 7 kodlaşdırmasına başlamazdan əvvəl şəkillər və yazılar hazır olsun (quruluş və yoxlama üsulu `faza6/EHTIYACLAR.md` və `faza5/EHTIYACLAR.md` ilə eynidir; tapşırıq cədvəli yoxdur, yalnız şəkil, səs və bloklayan ziddiyyətlər).
**Əhatə:** Bölmə 5-in **94** dərs tapşırığı (`u5d1_c03` … `u5d8_c13`; dərslər üzrə 15/8/14/15/15/8/8/11), 94 review + 30 yazılı əkiz, 27 pool + 5 əkiz. 14 imtahan tapşırığı (`u5x_*`) Faza 9-dadır, sayılmayıb (ehtiyacları qeyd olunub: §1.1). Rejimlər (94): S1 23, S2 5, S3 2, L1 22, R1 20, W1 22 (`KOCURME_PLANI_640.md` cədvəli ilə uyğundur). Bölmə 5-də **heç bir V2 override yoxdur**; kodda yalnız **5 köhnə kodla çəkilmiş səhnə** var: `drawn:` `u5d3_c08`, `u5d4_c06`, `u5d5_c06`, `u5d8_c05` və imtahan `u5x_c04` (hər biri əsas + review), üstəlik pool-un 4 “Səhnəyə qoy” tapşırığı (`pools.ts:70–104`, `RoomArt`). Bili bu bölmədə yoxdur (Bölmə 7-dən, AGENTS 27).
**Mənbələr:** `BUTUN_640_TAPSIRIQ_XERITESI.csv` (Bölmə 5, 108 sətir: 94 dərs + 14 imtahan), `POOL_VE_REVIEW_XERITESI.csv` (Bölmə 5: 156 sətir), `SES_VE_VIZUAL_EHTIYACLAR.csv`, `src/data/unit5/*.ts`, `src/data/screens/*Art.ts`, `src/config/remoteImages.ts` + `src/data/remoteImageFiles.ts`, `scripts/check-remote-images.cjs`, `vizual/SEKIL_SORGUSU_FAZA0.md`, `vizual/MUVEQQETI_VIZUALLAR_18DEK.md` §5, `previews/ekranlar/CHATGPT_SEHNELER.md` (Paket 5), mövcud şəkil və səs faylları.
**Yoxlama üsulu:** CSV-nin hər səs sətri (“Mövcud səs”, “[eşidir]”, “Lazım olan yeni səs”, review “Səs:”, pool “Qəbul / eşidilən”) çıxarılıb və `src/data/audioFiles.ts` (tətbiq) + `src/data/remoteAudioFiles.ts` (**Bölmə 5 səsi yüklənəndir**, `audio-remote/en/unit5`) ilə `audioKey` mətni + **səs** üzrə tutuşdurulub (skript müvəqqəti, repoya qoyulmayıb). Şəkillərdən baxılanlar: `hd2/20-Props`, `props_table`, `sehne/p3_lost_found`, `p3_living_room`, `p3_language_club`, `p3_hostel_night`, `p3_classroom`, `cut/{backpack,keys,notebook,phone,umbrella,tea_cup,water_glass,envelope}`, `bg_cafe_4tables`, `bg_club_wall_map`, `bg_bus_interior`, `scene_cafe_three_phone`; qalanlarına fayl adı, ölçü və CSV təsviri ilə qərar verilib. KB təxminləri **ölçülmüş** oxşar fayllardandır (§2.5). Telefonda heç nə yoxlanmayıb.

## 0. Xülasə

| | Say |
|---|---|
| Tapşırıq | 94 (+ 94 review + 30 yazılı əkiz + 27 pool + 5 əkiz) |
| Yeni şəkil lazım olan tapşırıq (CSV açar sözləri ilə, təxmini) | **77 / 94** (əşya kartı 71, səhnə fonu 40; kəsişir). Yeni şəkilsiz: 17 (§1.1) |
| **İndi, heç bir yeni şəkil və səs olmadan köçürülə bilən** | **7** tapşırıq (§1.1); şəkilsiz 17-dən 10-u yalnız səs gözləyir |
| **Yeni şəkil sorğusu** | **13** fayl (§2.2): 5 səhnə/fon, 6 əşya vərəqi (**24 əşya**), 2 foto |
| Mövcud PNG/kəsik, kitabxanaya qoşulmalı (yeni sorğu deyil) | 6 əşya kəsiyi (`backpack`, `umbrella`, `keys`, `notebook`, `pen`, `book`) ≈ 0,10 MB; `bg_living_room` (Faza 6 ilə ortaq) (§2.1) |
| **Tətbiqə daxil olan şəkil** (toxunma/cavab üçün məcburi) | **≈ 0,74–0,98 MB** (§2.5, Q1) |
| **Yüklənən şəkil** (Bölmə 5 açılanda) | **≈ 50–80 KB** yeni (2 foto) + `table_tessa` qatları `units: [5, 6]` (artıq büdcədə) |
| **Səs: real sətir 204** | Öz səsində var **114** (yüklənən fayllarda; 111 `unit5`, 3 `unit6`), tətbiqdə **0** · öz səsində yox **86**: tamamilə yeni **10**, adlı danışanda yox **8**, adsız danışanda yox **68** |
| Yeni səs: tam (A) / kiçildilmiş (B) | A: **86** sətir ≈ **1,75 MB** · B: **19** sətir ≈ **0,34 MB** (§3.4) |
| Səs yükü | **Tətbiq dəyişmir** (`assets/audio` 56 091 358 bayt, 2379 fayl, ölçüldü). Bölmə 5 yükləməsi: indi 17 261 134 bayt (772 fayl) → A ilə ≈ 19,0 MB, B ilə ≈ 17,6 MB |
| Real bloklar | şəkil ≈ 77 tapşırıq (§1.1); səs **70** tapşırıq/pool (66 dərs + 4 pool) (§3); 3 sahib qərarı (§4) |

Bölmə 5 səsi **tətbiqin içində deyil** (AGENTS 16); yeni səs yalnız yükləmə faylı artırır. Şəkillər isə sahibin qaydası ilə bölünür: **toxunma və cavab üçün məcburi şəkillər tətbiqdədir**, qalanı yüklənir (`images-remote/shared`). `check-remote-images` hələ **global 300 KB** limit tətbiq edir (indi elan olunmuş 259 KB: 175 KB hazır + 84 KB hazır olmayan `plate_cheese`, `plate_empty`, `bg_cafe_table`); bölmə-bölmə limitlər başqa işdə qurulur (Q3).

## 1. Bloklar və ziddiyyətlər

### 1.1 Şəkil bloku (şəkil gələnə qədər tapşırıq `SCREENS_WAITING`-də)

Təxmini: CSV “Lazım olan vizual” + situasiya mətni açar sözləri; dəqiq say kod mərhələsində. `u5` önü yazılmayıb.

| Şəkil (§2.2) | Tapşırıqlar | Say |
|---|---|---|
| H01 `room_table_chair` | `d1_c03`, `d1_c25`, `d3_c04, c06, c08, c09, c11, c21, c23, c26`, `d4_c03, c04, c06, c10, c23, c24`, `d8_c11, c12` + pool `b5_d3_p4`, `b5_d4_p4` və 4 “Səhnəyə qoy” (köhnə `RoomArt`) + imtahan `x_c04, c05, c06` | 18 (+6 pool, +3 imtahan) |
| H02 `bedroom_bed_chair` | `d3_c25` + pool `b5_d3_p3` + imtahan `x_c07` | 1 (+1, +1) |
| H03 `shelf_empty` | `d1_c24`, `d5_c03, c06, c07, c08, c09, c22, c23, c25, c28`, `d8_c03, c04, c05` + pool `b5_d8_p4` + imtahan `x_c08` | 13 (+1, +1) |
| H04 `cafe_near_far` | `d2_c03, c04, c05, c08, c09` + pool `b5_d2_p3` | 5 (+1) |
| H05 `town_map_4` | `d7_c06`, `d7_c10` | 2 |
| H12, H13 foto | `d1_c08` (əsas + review) | 1 |
| H06–H11 əşya kəsikləri | cup 14, bag 24, umbrella 15, phone 13, key 13, pen 15, book 7, notebook 5, shoes 5, charger 4, laptop 3, glasses 3, wallet 2, box 2, jacket 1 (tapşırıqlar üst-üstə düşür; **71** tapşırıq yeni əşya kəsiyi gözləyir) | 71 |

**Yalnız mövcud şəkillə işləyənlər (17):** `d1_c06, c26, c28, c29`, `d2_c11`, `d3_c02`, `d4_c08, c27`, `d5_c27`, `d6_c06, c10, c12`, `d7_c03, c05, c07`, `d8_c06, c08` — ad kartları, çat, R1.cavabsız, qeyd kağızı (`r1/sticky_note*`, `note_torn`), mövcud əşyalar (qələm, kitab, dəftər) və `bg_living_room`/`bg_classroom` (Faza 6 çevirməsi) ilə; fit 5 ölçüdə sonra çəkilir.

**Hazır materialla indi köçürülə bilən (şəkil və səs yeni lazım deyil), 7 tapşırıq:** `d1_c26` (L1.qeyd), `d1_c29` (L1.tap, nömrəli sıra), `d4_c27` (R1.cavabsız), `d5_c27` (R1.cavabsız), `d6_c06` (R1.kime, 3 adamlı lövhə; şərt: `table_tessa` `units: [5, 6]`), `d7_c05` (W1.cavab; şərt: `bg_living_room.webp` çevirməsi, yeni sorğu deyil), `d8_c06` (S3.budaq, mövcud dəftər kəsiyi + `PersonDot`). **Kodlaşdırma bu 7-dən başlaya bilər** (yeni asset gözləməyən ilk paket).
**Şəkilsiz, amma səs gözləyən (10):** `d1_c06, c28`, `d2_c11`, `d3_c02`, `d4_c08`, `d6_c10, c12`, `d7_c03, c07`, `d8_c08`. Onlar da kodlaşdırıla və `SCREENS_WAITING`-də saxlana bilər (sətrin faylı yoxdursa səs `expo-speech`-ə düşür, buraxılış yazıdan sonra); yeni şəkil lazım deyil.
**Səs bloku:** §3. Şəkillə səs bir-birini gözləmir.
**İmtahan (Faza 9, sayılmayıb):** `x_c11` qatar vaqonu (`train_3cars` var), `x_c03` “Ilora” yazılı dəftər (şəkildə yazı olmaz: ad kodla), `x_c09/c13` pul kisəsi/telefon (H10/H09-dan), `x_c08` rəf (H03).

### 1.2 Qayda ziddiyyətləri (düzəliş məlum, sahibə sual yoxdur)

- **CSV-nin “kodla” sətirləri AGENTS 24 ilə toqquşur.** “Lazım olan vizual”da fincan, çanta, çətir, telefon, açar, kitab, noutbuk, ayaqqabı, rəf, otaq, xəritə, divan/lampa **“kodla”** yazılıb. Bunlar obyekt/yerdir, kodla çəkilmir: peşəkar şəkil olur (§2). Koddan yalnız yerləşdirmə, rəng seçimi, işıq, kölgə, nişan (avatar, nömrə, ✓/✗), ikon (məkan nişanı, gülən üz, kamera) və animasiya qalır.
- **Rəngli əşyalar:** `black, white, red, blue, green, brown` (dərs 5, 8, imtahan): fincan (qara 17, qırmızı 16, ağ 13), çanta (qara 20, ağ 15), çətir (mavi, qara, qırmızı, yaşıl), telefon (ağ). Rəng kodla boyanmır; hər rəng **ayrı rəsmdir** (əşya vərəqləri, §2.2). Koddakı köhnə rəf mavi/yaşıl çəkmir; yeni rəf bunu həll edir.
- **“Öyrənənin əlində …” (`d1_c06`, `d3_c24`, `d3_c28`, `d4_c26`, `d5_c05`, `d7_c09`, `u5x_c13`):** öyrənənin əli/bədəni çəkilmir (boz siluet və kodla əl qadağandır, AGENTS 25). Şəkildə **əşyanın özü** (kəsik, stol üstündə) görünür.
- **Sahiblik nişanı:** “Lamirin avatarı olan dəftər”, “İloranın avatar nişanı ilə çanta”, “Tessanın avatarı olan qələm”, “avatar nişanlı boş stul” (`d2_c08`, `d3_c26`, `d3_c27`, `d8_c06`, `d8_c13`) = mövcud `PersonDot` nişanı əşya şəklinin üstündə; yeni şəkil yoxdur.
- **Yaddaş balonu** (`d2_c09`, `d2_c10`): “Lamir bu fincandan içir / bu pul kisəsi ilə” = mövcud Lamir portreti + H06/H10 əşyası UI balonunda; yeni şəkil yoxdur.
- **Adsız personajlar mövcud üzlərlə:** qonşu qadın, ofisiant qadın, müəllim, işçi, satıcı, taksi sürücüsü = mövcud qadın üzləri (eynəkli qadın, Nora) **yazı ilə** adlanır. **Adsız kişi:** yalnız **kafe işçisi** (`cafeman`, səsi `strangerM`) və yalnız kafe rolunda. **Kafedən kənarda adsız kişi səslənmir və Ali kimi də səslənmir** (`strangerM2` = Ali; bir ad — bir insan, bir səs — bir insan, AGENTS 26). Seçim: **(a)** hekayə imkan verdikdə sətir **Ali-yə adı və üzü ilə** verilir (`strangerM2`, yeni yazı); **(b)** başqa mövcud heyətə (İlora, Lamir, Tessa, Nora, eynəkli qadın) uyğun rolla verilir (səsi artıq var və ya artıq sayılıb); **(c)** sətir `narrator`/yalnız mətn olur. Təsirlənən 4 sətir (kafedən kənar), §3.5.
- **Tessa Bölmə 5-də masa poza kimi** (`d6_c06` give lövhəsi, S2 pozası): `table_tessa` və 4 qatı hazırda `units: [6]`-dır → Bölmə 5 açılanda da yüklənməlidir: `units: [5, 6]` (yeni bayt yoxdur, Bölmə 5 yükləməsinə ≈ 50 KB əlavə olunur). Qardaş/ata kimi ailə üzləri Bölmə 5-də lazım deyil.
- **İlora axtarır** (`d3_c24`, pool `b5_d8_p2`): `hereket/14-Ilora-pockets.png` var (1024×1536, yeni sorğu deyil); S1 üzü ilə kifayətlənmək mümkündür, poza yalnız istəyə görə çevrilir (≈ 60–80 KB, say-a salınmayıb).
- **Bayraq yoxdur:** Bölmə 5 data və CSV-də bayraq tapşırığı yoxdur; ortaq `FlagBadge` Faza 5/6-da qalır.
- **`u5d1_c08` fotoları** (MUVEQQETI §5 #1–#2) Faza 6-da Bölmə 5-ə aid qeyd olunub: burada sayılır (H12, H13).

## 2. Şəkil

### 2.1 Mövcud şəkillər nəyi örtür (yeni sorğu yox)

| Ehtiyac | Mövcud fayl | Vəziyyət | Tapşırıqlar |
|---|---|---|---|
| Telefon çərçivəsi, stol üstü, qeyd kağızı | `assets/art/props/phone_frame_*`, `places/desk_top_wood`, `screens/r1/{sticky_note,sticky_note_pink,note_torn,pushpin}`, `props/form_sheet_blank` | ✅ tətbiqdə | R1.cavabsız (5), kağız qeyd (`d1_c05`, `d1_c26`, pool `b5_d3_p4`, `b5_d4_p4`), W1 çat fonu |
| Portretlər, masa pozaları, danışan üzlər | `assets/screens/l1/table_{ilora,lamir,glasses,bun,cafeman}*`, `assets/screens/r1/*_neutral`, `assets/characters/talk/*` | ✅ tətbiqdə | give lövhələri, S1/S2/S3, çat avatarları |
| Tessa masa pozası + qatlar | `images-remote/shared/table_tessa*.webp` | ✅ yüklənən (`units: [6]` → `[5, 6]`) | `d6_c06`, S2 (`d2_c04`, `d3_c11`, `d4_c04`, `d5_c08`) |
| Qara çanta, qırmızı çətir, açar dəstəsi, dəftər | `docs/ekran-v2/vizual/cut/{backpack,umbrella,keys,notebook}.webp` (RGBA, 277–320 px, 17–24 KB) | kəsik var, kitabxanada yoxdur → `assets/art/items/` | qara çanta, qırmızı çətir, `keys`, `notebook` |
| Qələm, kitab (yaşıl) | `hd2/20-Props.png` (və `props_table.webp`) vərəqindən `rembg` ilə kəsiləcək | mənbə var | qələm 15, kitab 7 tapşırıq |
| Ev, divan, lampa, axşam pəncərəsi | `sehne/p3_living_room.png` | PNG var → `bg_living_room.webp` (Faza 6 ilə ortaq, bir dəfə sayılır) | `d7_c05`, `d7_c12`, `d8_c13` (foto) |
| Sinif | `sehne/p3_classroom.png` | PNG var → `bg_classroom.webp` (Faza 6 ilə ortaq) | `d8_c08` |
| Dil klubu, kafe, kafe üç nəfər, avtobus, idman zalı, otel | `places/bg_language_club`, `bg_cafe_4tables`, `scenes/scene_cafe_three_phone`, `places/bg_bus_interior`, `bg_gym_*`, `bg_hotel_room` | ✅ tətbiqdə | `d6_c04`, `d6_c09`, `d8_c07`, pool `b5_d2_p1`, `b5_d2_p2`, `b5_d4_p2`, `b5_d6_p1` (uyğunluq kod mərhələsində yoxlanır) |
| Axtaran İlora | `hereket/14-Ilora-pockets.png` | PNG var, istəyə görə | `d3_c24`, `b5_d8_p2` |
| İtmiş əşyalar piştaxtası (bəzək) | `sehne/p3_lost_found.png` | PNG var; içindəki əşyalar **sabit** (sarı/boz çanta, lacivərd/narıncı/boz çətir) → rəng tapşırığına yaramır, yalnız `d5_c01` giriş bəzəyi ola bilər (say-a salınmayıb) | — |
| Qatar fonu (imtahan) | `props/train_3cars` | ✅ | `x_c11` |
| UI (şəkil yox) | give lövhəsi, gizli kart skeleti, ✓/✗, nömrə dairələri, məkan/üz/kamera ikonları, qaralama sahəsi, növbə göstəricisi, çatda “cavab gözləyir” nişanı, balonlar | kodda | ≈ 35 tapşırıq |

### 2.2 Yeni şəkil sorğusu (13 fayl)

**Necə:** hər ChatGPT söhbətinin 1-ci mesajı `vizual/SEKIL_SORGUSU_FAZA0.md`-dəki “Ümumi başlanğıc”dır (3 kanon vərəqi ilə), sonra aşağıdakı prompt və istinadlar. Hazır PNG `docs/ekran-v2/vizual/chatgpt/yeni/` qovluğuna cədvəldəki adla düşür; Claude WebP-ə çevirib kəsir (vərəqləri `rembg` ilə, hər əşya ayrı fayl: `assets/art/items/<ad>.webp`) və hotspot koordinatlarını şəkildən **ölçür** (təxmin yox). Şəffaf fon gəlməsə: “plain flat light-grey background #E6E6E6” istə.
**Heyət:** yalnız İlora, Lamir, Tessa və üç adsız üz (eynəkli qadın, Nora, Ali = qıvrım saçlı kişi); yeni personaj yoxdur. Əşya vərəqlərində adam yoxdur.
**KB** (təxmini, §2.5-də ölçülmüş analoqlardan): bg 1024×1536 q80 ≈ 42–62 KB ölçüldü, tətbiqdəki bg-lər 62–96 KB (daha dolu); əşya kəsiyi 320 px ≈ 15–24 KB.

| # | Fayl | Ölçü | Fon | Harada | Tətbiq | KB (təxmini) | Tapşırıq |
|---|---|---|---|---|---|---|---|
| H01 | `room_table_chair.png` | 1024×1536 | fon | otaq: masa + stul, 4 yer | **tətbiqdə** (toxunma) | 45–70 | 18 (+9) |
| H02 | `bedroom_bed_chair.png` | 1024×1536 | fon | yataq otağı | **tətbiqdə** (toxunma) | 55–80 | 1 (+2) |
| H03 | `shelf_empty.png` | 1024×1536 | fon | boş rəf (əşyalar kəsik kimi yerləşir) | **tətbiqdə** (toxunma) | 50–75 | 13 (+2) |
| H04 | `cafe_near_far.png` | 1024×1536 | fon | “this / that”: yaxın və uzaq masa | **tətbiqdə** (toxunma) | 75–100 | 5 (+1) |
| H05 | `town_map_4.png` | 1024×1024 | fon | ev, ofis, kafe, park xəritəsi | **tətbiqdə** (toxunma) | 45–70 | 2 |
| H06 | `cups_5.png` | 1536×1024 (5 kəsik) | şəffaf | fincan: qara, ağ, qırmızı, mavi, qəhvəyi | **tətbiqdə** (rəf/otaq hədəfi) | 75–100 | 14 |
| H07 | `bags_4.png` | 1024×1024 (4 kəsik) | şəffaf | çanta: ağ, qırmızı, qəhvəyi, yaşıl (qara = mövcud) | **tətbiqdə** | 60–80 | 24 |
| H08 | `umbrellas_3.png` | 1536×512 (3 kəsik) | şəffaf | çətir: mavi, yaşıl, qara (qırmızı = mövcud) | **tətbiqdə** | 45–60 | 15 |
| H09 | `phones_4.png` | 2048×512 (4 kəsik) | şəffaf | telefon: qara, ağ, qırmızı, mavi | **tətbiqdə** | 60–80 | 13 |
| H10 | `items_a_4.png` | 1024×1024 (4 kəsik) | şəffaf | tək açar, eynək, pul kisəsi, şarj cihazı | **tətbiqdə** | 60–80 | 17 |
| H11 | `items_b_4.png` | 1024×1024 (4 kəsik) | şəffaf | noutbuk, ayaqqabı cütü, gödəkcə, karton qutu | **tətbiqdə** | 60–80 | 11 |
| H12 | `photo_u5d1_c08.png` | 1280×720 | fon | W1 foto: Lamirin stolu, tanımadığın əşya | **yüklənən** | 25–40 | 1 |
| H13 | `photo_u5d1_c08_review.png` | 1280×720 | fon | W1 foto: kafe masası, Tessa, tanımadığın əşya | **yüklənən** | 25–40 | 1 |

Cəmi yeni ≈ **0,70–0,95 MB** tətbiqdə (5 fon 270–395 KB + 24 əşya 360–480 KB) və ≈ 50–80 KB yüklənən. Rəngli əşya vərəqlərinin hamısında **eyni model, yalnız rəng fərqli** (qara çanta, qırmızı çətir mövcud rəsmlərdir: modeli onlardan götür).

#### Promptlar (fonlar)

**H01 → `room_table_chair.png`** — 1024×1536, fon
İstinad: `vizual/chatgpt/sehne/p3_living_room.png` (işıq, döşəmə), `assets/art/props/table_front_wood.webp` (taxta).
```
Prompt H01. Background scene, portrait, no people. A simple calm room seen straight on with the floor clearly visible: on the left a wooden table with completely free floor under it, on the right a plain wooden chair standing beside the table with a clear seat and completely free floor under the chair. Nothing on the table, nothing on the chair, nothing on the floor. Plain warm wall, one window with soft light, a baseboard. Table and chair well separated and drawn large so that four places can be pointed at: the table top, under the table, the chair seat, under the chair. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```

**H02 → `bedroom_bed_chair.png`** — 1024×1536, fon
İstinad: `sehne/p3_hostel_night.png` (yataq hissi), `assets/art/places/bg_hotel_room.webp`, H01 nəticəsi (eyni üslub).
```
Prompt H02. Background scene, portrait, no people. A tidy bedroom seen straight on with the floor clearly visible: a single bed with a plain blanket and one pillow on the left, its top surface clearly visible and a free dark gap of floor under the bed; a plain wooden chair on the right with a clear seat and free floor under it; a small rug in the middle. Nothing on the bed, the chair or the floor (no boxes, no bags, no shoes). One window with soft evening light. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```

**H03 → `shelf_empty.png`** — 1024×1536, fon
İstinad: `sehne/p3_lost_found.png` (rəf quruluşu və işıq), `assets/art/places/bg_registration_desk.webp`.
```
Prompt H03. Background scene, portrait, no people. A lost-and-found wall shelf seen straight on: a wooden shelf unit with exactly TWO wide empty shelves (an upper and a lower board, each clearly deep enough to stand three or four objects on), the two upright sides, against a cool light-grey wall so that white and pale objects will stand out; a soft contact shadow under each board; the rest of the picture is the wall and a floor strip. COMPLETELY EMPTY shelves: no bags, cups, umbrellas or phones, no signs. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp, no characters. Canvas 1024x1536 px, full background scene (not transparent).
```

**H04 → `cafe_near_far.png`** — 1024×1536, fon
İstinad: `assets/art/places/bg_cafe_4tables.webp` (yer), `assets/screens/r1/curly_neutral.webp` (Ali), `assets/screens/r1/glasses_neutral.webp`, `docs/2d/tessa.png`.
```
Prompt H04. Scene, portrait. The language café of the reference with depth: a NEAR table in the foreground at the bottom-left with a book on it, Tessa (canon) standing at that table holding a plain cup in one hand, and beside her the curly-haired man (reference), both smiling; a clearly FAR table in the background at the top-right with a closed umbrella leaning on it and a notebook on it; the woman with round glasses (reference) small and far away at the café door on the right. Three clearly separate figures, five fingers on every hand, feet on the floor, nothing floating or cut. Cast: ONLY the attached canon sheets / portrait references; draw no other recognisable character. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**H05 → `town_map_4.png`** — 1024×1024, fon
İstinad: `assets/art/places/bg_club_wall_map.webp` (xəritə üslubu), `assets/art/props/postcard_blank.webp`.
```
Prompt H05. Background, square, no people. A simple illustrated top-down map of a small town, NO labels: four clearly different landmarks far apart from each other and connected by roads — a house with a red roof (bottom-left), a tall office building (top-right), a small café with an awning and two tiny tables (centre), a green park with trees and a pond (top-left); a river and a bridge; plain cream land. Each landmark large (at least a fifth of the width) so it can be tapped. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1024 px, full background (not transparent).
```

#### Promptlar (əşya vərəqləri, şəffaf)

**H06 → `cups_5.png`** — 1536×1024, şəffaf
İstinad: `docs/ekran-v2/vizual/cut/tea_cup.webp` (yalnız üslub; nəlbəki və naxış YOX).
```
Prompt H06. Props sheet, transparent background. Five separate plain ceramic mugs with a handle, NO saucer, NO pattern, NO steam, all the same model and the same size, three-quarter front view, in a 3x2 grid with clear gaps (sixth cell empty): (1) solid black, (2) solid white, (3) solid red, (4) solid blue, (5) solid brown. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1536x1024 px, transparent background.
```

**H07 → `bags_4.png`** — 1024×1024, şəffaf
İstinad: `docs/ekran-v2/vizual/cut/backpack.webp` (**eyni model**; qara olan mövcuddur).
```
Prompt H07. Props sheet, transparent background. Four separate bags, EXACTLY the same model, size and viewpoint as the attached black backpack (same shape, zip pocket, straps and handle loop), in a 2x2 grid with clear gaps, only the colour changes: (1) solid white, (2) solid red, (3) solid brown, (4) solid green. Keep the thin outline and the same small orange zip pulls. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1024 px, transparent background.
```

**H08 → `umbrellas_3.png`** — 1536×512, şəffaf
İstinad: `docs/ekran-v2/vizual/cut/umbrella.webp` (**eyni model**; qırmızı olan mövcuddur).
```
Prompt H08. Props sheet, transparent background. Three separate open umbrellas, EXACTLY the same model, size and viewpoint as the attached red umbrella (same canopy, shaft and hooked handle), in a row with clear gaps, only the canopy colour changes: (1) solid blue, (2) solid green, (3) solid black. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1536x512 px, transparent background.
```

**H09 → `phones_4.png`** — 2048×512, şəffaf
İstinad: `docs/ekran-v2/vizual/cut/phone.webp` (forma; bənövşəyi qabıq YOX).
```
Prompt H09. Props sheet, transparent background. Four separate smartphones, same model and size, seen straight from the front, standing upright, the screen dark and switched off, no buttons, no logo, no camera brand mark, with a plain solid-colour body in a row with clear gaps: (1) solid black, (2) solid white, (3) solid red, (4) solid blue. The colour must be the whole phone body, not a separate case. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 2048x512 px, transparent background.
```

**H10 → `items_a_4.png`** — 1024×1024, şəffaf
İstinad: `docs/ekran-v2/vizual/cut/keys.webp` (açar üslubu), `cut/notebook.webp`.
```
Prompt H10. Props sheet, transparent background. Four separate everyday objects with clear gaps in a 2x2 grid: (1) ONE single metal key with a round orange ring head (a single key, not a bunch), (2) a pair of round dark-framed eyeglasses, folded open, seen from the front, (3) a closed brown leather wallet, plain, with a small clasp, (4) a white phone charger: a plug with a short coiled cable. Nothing written on any of them. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1024 px, transparent background.
```

**H11 → `items_b_4.png`** — 1024×1024, şəffaf
İstinad: `cut/notebook.webp`, `cut/backpack.webp` (üslub, kontur).
```
Prompt H11. Props sheet, transparent background. Four separate everyday objects with clear gaps in a 2x2 grid: (1) an open laptop seen at a three-quarter angle, the screen plain dark blue with nothing on it, a plain grey keyboard, (2) a pair of casual sneakers standing side by side seen from the side, plain white with orange laces, (3) a casual jacket seen from the front, laid flat, plain denim blue, closed zip, no pattern, (4) an open cardboard box with its flaps open, empty, plain brown, seen from the front at a slight angle so that the inside is visible. Nothing written on any of them. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1024 px, transparent background.
```

### 2.3 W1 fotoları (Bölmə 5, 2 foto, yüklənən)

`PhotoCard` hazırda boş yer tutucudur (`PhotoCard.tsx`); Bölmə 5-də yalnız `u5d1_c08` (`lesson1.ts:136`, `:142`) `photo:` işlədir. Sahib qərarı (18 Dek): U5–U6 W1 fotoları yüklənir. Foto 960×540 webp, yazı yoxdur, **cavabı üzdən verməsin** (tanımadığın əşya heç bir öyrədilmiş sözün cavabı olmamalıdır). Dərs 1-in digər W1 şəkilləri (`d1_c07`, `c21`, `c23`, `c27`, pool `b5_d1_p1`) əşya kəsiyi + `desk_top_wood` ilə qurulur; yeni foto yoxdur.

**H12 → `photo_u5d1_c08.png`** — 1280×720, fon
İstinad: `assets/art/places/desk_top_wood.webp`, `vizual/cut/{notebook,tea_cup}.webp`.
```
Prompt H12. Photo style: a friendly photo-like scene drawn in the same flat 2D storybook style as the references, soft warm light from the upper left, shown as a clean scene filling the whole canvas (no frame, no border), the subject centred, no text anywhere. Scene: the top of a wooden desk seen from above at a slight angle: a pen, a closed notebook, a cup and two loose blank papers, and exactly in the centre ONE small unfamiliar metal gadget (a small kitchen tool with a hinged handle — not a key, phone, pen, cup, bag, umbrella or book), clearly the odd one out. No people. NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1280x720 px, landscape 16:9, opaque background scene.
```

**H13 → `photo_u5d1_c08_review.png`** — 1280×720, fon
İstinad: `docs/2d/tessa.png`, `assets/art/places/bg_cafe_4tables.webp`.
```
Prompt H13. Photo style: a friendly photo-like scene drawn in the same flat 2D storybook style as the references, soft warm light from the upper left, shown as a clean scene filling the whole canvas (no frame, no border), the subject centred, no text anywhere. Scene: a café table; behind it Tessa (canon), waist-up, smiling, both hands visible beside the table; on the table a plain cup and, in the centre, ONE small unfamiliar object (a small metal gadget with a hinged handle — not a key, phone, pen, cup, bag, umbrella or book). Cast: ONLY the attached canon sheet; no other recognisable character. NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1280x720 px, landscape 16:9, opaque background scene.
```

### 2.4 Bayraqlar
Bölmə 5-də bayraq tapşırığı yoxdur (data və CSV yoxlandı); yeni şəkil və bayraq sorğusu yoxdur.

### 2.5 Həcm

Ölçmələr: bg 1024×1536 q80 — `p3_living_room` 44 060, `p3_classroom` 42 456, `p3_lost_found` 61 816, `p3_office` 60 204 bayt; 960×540 foto kəsiyi 23 576–38 704 bayt; əşya `keys.webp` 320 px 19 796, 256 px 15 004, 200 px 10 424 bayt (mövcud əşya kəsikləri 14,9–24,0 KB).

| | Tətbiqdə (bundle) | Yüklənən |
|---|---|---|
| 5 fon (H01–H05) | 270–395 KB | — |
| 24 yeni əşya (H06–H11) | 360–480 KB | — |
| 6 mövcud əşya kəsiyi (çevrilmə) | ≈ 105 KB | — |
| 2 foto (H12–H13) | — | 50–80 KB |
| `table_tessa*` `units: [5, 6]` | — | 0 (≈ 50 KB yükləmə) |
| **Cəmi** | **≈ 0,74–0,98 MB** | **≈ 50–80 KB** |

Əşyalar 256 px-də saxlansa ≈ −0,09 MB. İndiki `assets/art` + `assets/screens` = 79 fayl, 3 017 710 bayt (ölçüldü); Faza 4 artımı 404 282, Faza 5 artımı 126 074 bayt (ölçüldü); Faza 6 təxmini ≈ 1,4–2,1 MB (təsdiq gözləyir). `bg_living_room`/`bg_classroom` Faza 6-da sayılıb. **Yüklənən şəkil büdcəsi:** elan olunmuş cəmi 259 KB / 300 KB; 2 foto ≈ 50–80 KB limiti keçir (309–339 KB) → bölmə-bölmə limit (Q3).
Toxunma və cavab şəkilləri (H01–H11) tətbiqdədir; internetsiz də işləyir. Yüklənən foto gəlməsə, W1 şəkilsiz işləyir və XP itmir (AGENTS 25).

## 3. Səs

Heç nə yazılmır. 215 fərqli (səs, mətn) var (94 tapşırıq, review, 32 pool); 11-i səs deyil (R1/L1 sıra rəqəmləri 1–4, 👍, 👋) → **204** real sətir (3.5-dən sonra 200). **114** sətir CSV-nin yazdığı səsdə yüklənən fayllarda **var** (0 KB). **86** yoxdur (aşağıdakı üç qrup, **70 tapşırıq/pool** buna bağlıdır). KB: Faza 5-dəki uzunluq cədvəli (0–4 simvol 9,8 · 5–11 13,2 · 12–19 17,3 · 20–29 27,3 · 30–44 35,9 · 45+ 68,4 KB), təxmindir; real ölçü yazıdan sonra. CSV-nin “Lazım olan yeni səs” sütunundakı 2 Bölmə 5 sətri (`girl: Under the chair!`, `girl: Where's my umbrella?`) artıq `unit5`-də var (CSV köhnədir). Bölmə 5 səsi **yüklənəndir**: bu sətirlər tətbiqin ölçüsünü dəyişmir.

**Qayda:** adlı danışanın (İlora = `girl`, Lamir = `boy`, Tessa = `friend`) sətri onun öz səsində olmalıdır; adsız danışanda səs şəkildəki üzünkü olmalıdır (qadın `strangerF`, kafe işçisi `strangerM` yalnız kafedə); Ali (`strangerM2`) adsız deyil, yalnız adı və üzü ilə; `narrator` danışan deyil (AGENTS 22). CSV “[fayl var]” yazanda hər hansı səsdə faylı sayır: bu fərq Faza 5/6-dakı ilə eynidir.

### 3.1 Tamamilə yeni sətirlər (mətn heç bir səsdə yoxdur): 10 sətir, ≈ 187.7 KB

| # | Səs | Mətn | KB | Tap. | Tapşırıq |
|---|---|---|---|---|---|
| 1 | strangerF | “Hi!” | 9.8 | 2 | `d3_c10`, `d4_c08` |
| 2 | strangerF | “Thank you!” | 13.2 | 2 | `d1_c09`, `d3_c09` |
| 3 | strangerF | “Hi! I have your umbrella. It's red!” | 35.9 | 1 | `d8_c03` |
| 4 | strangerF | “Hi! What's your name?” | 27.3 | 1 | `d1_c03@r` |
| 5 | boy | “It's Ilora's wallet.” | 27.3 | 1 | `b5_d2_p3@r` |
| 6 | strangerF | “OK, thanks!” | 13.2 | 1 | `b5_d5_p1@r` |
| 7 | boy | “Thank you!” | 13.2 | 1 | `d3_c24@r` |
| 8 | girl | “Thank you!” | 13.2 | 1 | `d3_c09` |
| 9 | girl | “Thank you! Bye!” | 17.3 | 1 | `d3_c28` |
| 10 | strangerF | “Thank you! Bye!” | 17.3 | 1 | `d3_c28` |

Qeyd: `@r` = review. `strangerM` yalnız kafe işçisidir (§1.2, §3.5); kafedən kənar adsız kişi sətirləri bu cədvəldən çıxarılıb (2 sətir, −37,1 KB).

### 3.2 Adlı danışan, öz səsində yoxdur (mətn başqa səsdə var): 8 sətir, ≈ 136.5 KB

Danışan hekayə ilə sabitdir (İlora/Lamir/Tessa), başqasına keçirmək hekayəni dəyişir → yeni yazı. **`boy: Thanks!` 16 tapşırığa xidmət edir** (bir fayl).

| # | Səs | Mətn | KB | Tap. | Tapşırıq | Mətn bu səslərdə var |
|---|---|---|---|---|---|---|
| 1 | boy | “Thanks!” | 13.2 | 16 | `d1_c09@r`, `d3_c04@r`, `d3_c08@r`, `d3_c09@r` (+12) | friend |
| 2 | friend | “Oh, OK!” | 13.2 | 5 | `d1_c28`, `d2_c05@r`, `d2_c08`, `d2_c09` (+1) | boy,girl |
| 3 | girl | “Thanks!” | 13.2 | 4 | `b5_d8_p2@r`, `d3_c21`, `d6_c09`, `d6_c10` | friend |
| 4 | friend | “Sorry, I don't have a charger.” | 35.9 | 3 | `d6_c09`, `d8_c09`, `d8_c09@r` | boy,girl,narrator |
| 5 | girl | “No, it isn't.” | 17.3 | 2 | `d2_c08`, `d5_c09` | friend |
| 6 | friend | “Oh, nice!” | 13.2 | 2 | `d1_c06`, `d1_c25` | narrator |
| 7 | girl | “Oh, nice!” | 13.2 | 2 | `d5_c05`, `d5_c21` | narrator |
| 8 | girl | “It's a book!” | 17.3 | 1 | `d2_c04` | friend |

### 3.3 Adsız danışan (`strangerF`/`strangerM`), mətn yalnız başqa səslərdə var: 68 sətir, ≈ 1422.0 KB

CSV danışanı adsız yazır (qonşu, ofisiant, müəllim, satıcı), amma `strangerF` səsində Bölmə 5-də cəmi 32 sətir var. Mətn 67 sətirdə İlora/Lamir/Tessa-da var; 1-i yalnız `narrator`-da (`Oh, nice!`). İki yol: **(a)** adsız səsdə yeni yazı (KB aşağıda), **(b)** hekayə imkan verdikdə danışan İlora/Lamir/Tessa olur (0 KB, situasiya mətni dəyişir). 2 sətir `strangerM`-dir (kafe işçisi: `Sure. Here you go.`, `Who's this?`); kafedən kənar 2 `strangerM` sətri çıxarılıb (§3.5).

| # | Səs | Mətn | KB | Tap. | Tapşırıq | Mətn bu səslərdə var |
|---|---|---|---|---|---|---|
| 1 | strangerF | “Oh, thank you!” | 17.3 | 5 | `d3_c21@r`, `d3_c27`, `d3_c28@r`, `d4_c10@r` (+1) | boy,friend,girl |
| 2 | strangerF | “On the table!” | 17.3 | 5 | `d4_c04`, `d4_c04@r`, `d4_c06@r`, `d4_c08` (+1) | boy,friend |
| 3 | strangerF | “Under the chair!” | 17.3 | 5 | `d4_c04`, `d4_c04@r`, `d4_c06`, `d4_c10` (+1) | friend,girl |
| 4 | strangerF | “Oh, thanks!” | 13.2 | 4 | `d5_c08`, `d5_c08@r`, `d7_c09`, `d7_c09@r` | boy,friend,girl |
| 5 | strangerF | “It's under the chair.” | 27.3 | 3 | `d3_c08`, `d3_c11@r`, `d8_c11@r` | boy,friend,narrator |
| 6 | strangerF | “Who's this?” | 13.2 | 3 | `d1_c03`, `d1_c10`, `d2_c11` | girl |
| 7 | strangerF | “Is it black?” | 17.3 | 2 | `d5_c28`, `d5_c28@r` | boy,girl |
| 8 | strangerF | “It's a book!” | 17.3 | 2 | `d2_c03@r`, `d2_c04` | friend |
| 9 | strangerF | “It's a pen.” | 13.2 | 2 | `d1_c21`, `d2_c04@r` | boy,girl,narrator |
| 10 | strangerF | “It's on the table.” | 17.3 | 2 | `d3_c08@r`, `d3_c11@r` | friend,girl,narrator |
| 11 | strangerF | “It's under the chair!” | 27.3 | 2 | `d3_c11`, `d3_c23@r` | girl |
| 12 | strangerF | “My bag is white.” | 17.3 | 2 | `d5_c06`, `d5_c08@r` | friend,narrator |
| 13 | strangerF | “OK! Thanks!” | 13.2 | 2 | `d5_c10`, `d5_c26` | boy,friend |
| 14 | strangerF | “Sure. Here you go.” | 17.3 | 2 | `d6_c09`, `d8_c09@r` | boy,friend,girl,narrator |
| 15 | strangerM | “Sure. Here you go.” | 17.3 | 2 | `d6_c09@r`, `d8_c09` | boy,friend,girl,narrator |
| 16 | strangerF | “Thanks!” | 13.2 | 2 | `d1_c28`, `d6_c10` | friend |
| 17 | strangerF | “What color is it?” | 17.3 | 2 | `d5_c09`, `d5_c24` | boy,friend,girl,narrator |
| 18 | strangerF | “What's that?” | 17.3 | 2 | `d2_c03`, `d2_c05` | friend,girl,narrator |
| 19 | strangerF | “Where are my keys?” | 17.3 | 2 | `d4_c03`, `d4_c10@r` | boy,friend,girl,narrator |
| 20 | strangerF | “Where's my bag?” | 17.3 | 2 | `b5_d3_p2@r`, `d5_c08@r` | boy,girl,narrator |
| 21 | strangerF | “Where's my key?” | 17.3 | 2 | `d3_c09`, `d7_c09@r` | boy,girl,narrator |
| 22 | strangerF | “Where's my notebook?” | 27.3 | 2 | `d3_c21@r`, `d3_c23` | girl |
| 23 | strangerF | “Where's my umbrella?” | 27.3 | 2 | `d3_c28`, `d7_c09` | girl,narrator |
| 24 | strangerF | “Can I have a notebook, please?” | 35.9 | 1 | `d6_c10` | girl,narrator |
| 25 | strangerF | “Here you go. It's a cup. Here you go. It's a key.” | 68.4 | 1 | `d6_c08@r` | girl |
| 26 | strangerF | “Here you go. It's a pen. Here you go. It's a book.” | 68.4 | 1 | `d6_c08` | friend |
| 27 | strangerF | “Hi! I don't have my laptop!” | 27.3 | 1 | `d2_c12` | boy |
| 28 | strangerF | “Hi! I have your cup! What color is it?” | 35.9 | 1 | `d5_c10` | boy |
| 29 | strangerF | “Hi! Is Ilora's umbrella green?” | 35.9 | 1 | `d5_c26` | boy |
| 30 | strangerF | “Hi! Where are my books?” | 27.3 | 1 | `d4_c28` | friend |
| 31 | strangerF | “Hi! Where are you?” | 17.3 | 1 | `d7_c03` | friend,girl,narrator |
| 32 | strangerF | “Hi! Where's my wallet?” | 27.3 | 1 | `d3_c27` | boy |
| 33 | strangerF | “Hi! 👋” | 9.8 | 1 | `d6_c13` | friend |
| 34 | strangerF | “In my bag!” | 13.2 | 1 | `d4_c09` | girl |
| 35 | strangerF | “Is it red?” | 13.2 | 1 | `d5_c22` | girl |
| 36 | strangerF | “Is this your bag? It's white.” | 27.3 | 1 | `d8_c03@r` | girl,narrator |
| 37 | strangerF | “Is this your cup?” | 17.3 | 1 | `d2_c09` | boy,friend,girl,narrator |
| 38 | strangerF | “Is this your key?” | 17.3 | 1 | `d8_c04@r` | boy,friend,girl |
| 39 | strangerF | “Is this your wallet?” | 27.3 | 1 | `d2_c10` | friend,girl,narrator |
| 40 | strangerF | “It's a bag. It's black.” | 27.3 | 1 | `d5_c03` | friend,narrator |
| 41 | strangerF | “It's a book.” | 17.3 | 1 | `d1_c24` | girl,narrator |
| 42 | strangerF | “It's a cup. It's black.” | 27.3 | 1 | `d5_c03@r` | boy,narrator |
| 43 | strangerF | “It's a table!” | 17.3 | 1 | `d3_c02` | girl,narrator |
| 44 | strangerF | “It's an umbrella!” | 17.3 | 1 | `d2_c04@r` | girl |
| 45 | strangerF | “It's black!” | 13.2 | 1 | `d5_c08` | boy |
| 46 | strangerF | “It's brown.” | 13.2 | 1 | `d5_c25` | friend,girl,narrator |
| 47 | strangerF | “It's in my bag!” | 17.3 | 1 | `d3_c10` | boy |
| 48 | strangerF | “It's on the chair!” | 17.3 | 1 | `d3_c23@r` | friend |
| 49 | strangerF | “It's under the bed.” | 17.3 | 1 | `d3_c25` | friend,narrator |
| 50 | strangerF | “It's white!” | 13.2 | 1 | `d5_c08` | friend |
| 51 | strangerF | “My bag is black.” | 17.3 | 1 | `d5_c08@r` | boy,narrator |
| 52 | strangerF | “My cup is red.” | 17.3 | 1 | `d8_c05` | boy,girl,narrator |
| 53 | strangerF | “OK!” | 9.8 | 1 | `d6_c04` | boy,friend,girl |
| 54 | strangerF | “Oh! It's Tessa's phone!” | 27.3 | 1 | `d5_c28` | girl |
| 55 | strangerF | “Oh! Thanks!” | 13.2 | 1 | `d5_c28@r` | boy |
| 56 | strangerF | “Oh, OK!” | 13.2 | 1 | `d5_c24` | boy,girl |
| 57 | strangerF | “Oh, OK! Thanks!” | 17.3 | 1 | `d4_c28` | friend,girl |
| 58 | strangerF | “Oh, OK. Thanks!” | 17.3 | 1 | `d2_c09` | friend |
| 59 | strangerF | “Oh, nice!” | 13.2 | 1 | `d5_c21` | narrator |
| 60 | strangerF | “Oh, yes! Thanks! Bye!” | 27.3 | 1 | `d4_c29` | girl |
| 61 | strangerF | “What color is your phone?” | 27.3 | 1 | `b5_d5_p1@r` | boy,girl,narrator |
| 62 | strangerF | “Where are my glasses?” | 27.3 | 1 | `d4_c26` | friend,girl,narrator |
| 63 | strangerF | “Where are my shoes?” | 17.3 | 1 | `d4_c06` | boy,friend,girl,narrator |
| 64 | strangerF | “Where is your keys?” | 17.3 | 1 | `d4_c09` | boy |
| 65 | strangerF | “Where's my jacket?” | 17.3 | 1 | `d4_c23` | girl,narrator |
| 66 | strangerF | “Where's my wallet?” | 17.3 | 1 | `d3_c28@r` | boy |
| 67 | strangerM | “Who's this?” | 13.2 | 1 | `d1_c03@r` | girl |
| 68 | strangerF | “Yes, it is! Thank you!” | 27.3 | 1 | `d2_c12` | boy |

### 3.4 Cəmi və variantlar

| Variant | Sətir | KB | Bölmə 5 yükləməsi |
|---|---|---|---|
| **A — tam** (3.1 + 3.2 + 3.3 adsız səsdə) | **86** | **≈ 1,75 MB** (1746.2 KB) | 17,26 → ≈ 19,0 MB |
| **B — kiçildilmiş** (3.1 + 3.2 + 3.3-ün `Oh, nice!`; 3.3-ün 67 sətri hekayə imkan verdikdə adlı danışana keçir) | **19** | **≈ 0,34 MB** (337.4 KB) | 17,26 → ≈ 17,6 MB |

Faza 5 və 6-da sahib tam variantı (A) seçib və “təkrar tapşırıqlarda dialoqlar müxtəlif qalsın” deyib; A bu qaydaya uyğundur. Yazıdan sonra: `build-audio-manifest.cjs` “kim nə deyir” siyahısını agent yoxlayır (Sonnet), `process-audio.py` ⚠ göstərməməli, `check-voice-identity` yaşıl olmalı, `fix` siyahısı böyüməməlidir; yeni fayllar `audio-remote/en/unit5/`-ə düşür və `REMOTE_AUDIO_BASE` commit-i yenilənir (`check-remote-audio`). Hər yazı üçün sahib razılığı (AGENTS 16): bu sənəd siyahı təqdim edir, yazı əmri deyil.

### 3.5 Kafedən kənar adsız kişi sətirləri (4 sətir; qayda §1.2)

| Sətir | Tapşırıq | (a) Ali (`strangerM2`, yeni yazı) | (b) mövcud heyət | (c) narrator/mətn |
|---|---|---|---|---|
| “Hi! What's your name?” | `d1_c03` (ev, qonaq) | 27,3 KB | Nora/eynəkli qadın `strangerF`: **0 KB** (mətn §3.1 #5-də sayılıb) | mətn |
| “Hi!” | `d8_c08` + review (sinif) | 9,8 KB | `strangerF` “Hi!”: **0 KB** (§3.1 #1) | mətn |
| “Sure. Here you go.” | `d8_c08` + review | 17,3 KB | `strangerF` (§3.3-də sayılıb): **0 KB** | mətn |
| “Where's my pen?” / “Thanks!” | `d3_c21` | 17,3 + 13,2 KB | İlora (`girl` “Where's my pen?”), Tessa (`friend` “Thanks!”): **0 KB** | mətn |

Kafe işçisi qalır (öz səsində yeni yazı, §3.3): `Sure. Here you go.` (`d6_c09@r`, `d8_c09`), `Who's this?` (`d1_c03@r`). **Hesab (bu sənəddə qəbul olunan: b):** 4 sətir çıxarılıb → A **86 sətir ≈ 1,75 MB**, B **19 sətir ≈ 0,34 MB**. (a) seçilərsə `strangerM2`-də əlavə: `d1_c03` 27,3 KB, `d8_c08` 27,1 KB (+ `d3_c21` hekayəyə Ali daxil olarsa 30,5 KB); Ali-nin hekayə rolu və adı tapşırıqda görünməlidir.

## 4. Sahib qərarı tələb edənlər

1. **Q1 — Tətbiqdə qalan şəkillər (≈ 0,74–0,98 MB).** Sahibin qaydası (toxunma/cavab şəkilləri tətbiqdə) 5 fon + 30 əşya kəsiyini tətbiqə salır; fincan/çanta/çətir/telefon rəf və otaq hədəfidir, yüklənsə internetsiz **işləməz**. Tövsiyə: bu həcmi təsdiqləmək və əşyaları 256 px-də saxlamaq (≈ 0,65–0,89 MB). Alternativ: H05 xəritəsini (2 tapşırıq) və H02 yataq otağını (1 tapşırıq) yükləməyə keçirmək (≈ −0,10–0,15 MB), bu tapşırıqlar internetsiz köhnə ekranda qalar. Təsdiq olmadan H01–H11 sorğusu verilmir. Qeyd: Faza 4–7 yekun artımı (Faza 6 təsdiqi ilə) təxminən 2,7–3,6 MB olacaq.
2. **Q2 — Səs variantı.** A ≈ 1,75 MB (86 sətir) və ya B ≈ 0,34 MB (19 sətir); tətbiq ölçüsü eynidir (yüklənən). Tövsiyə: A (Faza 5–6 seçiminə uyğun). B-də 67 adsız sətir İlora/Lamir/Tessa-ya keçir və bəzi situasiyalar dəyişir.
3. **Q3 — Yüklənən şəkil limiti (sahib sualı deyil).** Yüklənən şəkil büdcəsi bölmə-bölmə (Bölmə 3–6) dəyişdirilir; Bölmə 5 üçün plan ≈ 100 KB (2 foto 50–80 KB sığır). Köhnə global 300 KB limiti (259 KB elan olunub) artıq bu sənədin işi deyil.

Qalanı (CSV “kodla” → şəkil, öyrənənin əli yox, sahiblik nişanı UI, adsız personajlar mövcud üzlərlə, Tessa pozasının `units`-i, bayraq yoxdur) §1.2 qaydaları ilə həll olunur, sual tələb etmir.
