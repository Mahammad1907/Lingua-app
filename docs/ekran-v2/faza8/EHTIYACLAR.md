# Faza 8 — Bölmə 6: şəkil və səs ehtiyacları (19 Dek 2026)

**Vəziyyət:** hazırlıq sənədidir. Kod, data, şəkil və səs dəyişməyib. Quruluş və yoxlama üsulu `faza5/EHTIYACLAR.md` və `faza6/EHTIYACLAR.md` ilə eynidir (CSV iddiası repo ilə tutuşdurulub). Telefonda heç nə yoxlanmayıb.
**Əhatə:** Bölmə 6-nın **79** CSV sətri = **64 dərs tapşırığı** (`u6d1_c02` … `u6d8_c13`, 8 dərs) + **15 imtahan** (`u6x_*`, Faza 9; yalnız §5-də qeyd). 64-dən **5-nin override-ı var** (`SCREEN_OVERRIDES[6]` = `unit6Screens`: `u6d2_c07` S2, `u6d4_c08` S1, `u6d5_c08` L1, `u6d6_c06` W1, `u6d8_c10` R1; ilk dördü pilotdur və açıq, `u6d8_c10` `SCREENS_WAITING`-dədir) → köçürüləcək **59**. Rejimlər (59): S1 18, L1 12, R1 12, W1 14, S3 3. Pool 26 + 5 yazılı əkiz, review 64 + 23 əkiz. Bölmə 6 pilotları **açıqdır** (`SCREENS_ON` = {1, 6}): yeni `u6*` override-ı faza qəbulunadək `SCREENS_WAITING`-ə yazılır.
**Mənbələr:** `BUTUN_640_TAPSIRIQ_XERITESI.csv` (Bölmə 6), `POOL_VE_REVIEW_XERITESI.csv` (Bölmə 6), `SES_VE_VIZUAL_EHTIYACLAR.csv`, `vizual/audit/VIZUAL_XERITE_640.csv` (fon/əşya sütunları), `KOCURME_PLANI_640.md`, `src/data/unit6/*.ts`, `src/data/screens/unit6.ts`, `assets/art`, `assets/screens`, `images-remote/shared` + `remoteImageFiles.ts`, `vizual/chatgpt/` (+ `sehne/`, `hd2/`, `hereket/`, `yeni/`), `vizual/cut/`, `audioFiles.ts`, `remoteAudioFiles.ts`, `audio-remote/en/unit6`, `PERSONAJ_YADDASI_VE_SENARILER.md`, `ACIQ_SUALLAR_VE_QERARLAR.md` (KAN-15).
**Yoxlama:** (a) səs: CSV-nin “Mövcud səs”, “[eşidir]” (varsa əsas variant üçün bu), review “Səs:” və pool “Qəbul / eşidilən” sətirlərindən (səs, mətn) cütləri çıxarılıb və `audioKey` ilə `audioFiles.ts` + `remoteAudioFiles.ts`-ə tam uyğunluqla tutuşdurulub (yalnız **o səsdə**); 5 pilot tapşırıq çıxarılıb (onlar repoda səslidir). (b) şəkil: `vizual/audit/VIZUAL_XERITE_640.csv`-nin `Fon` və `əşya` sütunları mövcud fayllarla tutuşdurulub; `p3_market.png`, `20-Props.png` baxılıb (qalanına ad və ölçüyə görə qərar).

## 0. Xülasə

| | Say |
|---|---|
| Köçürüləcək dərs tapşırığı | **59** (+ 5 hazır pilot, 15 imtahan Faza 9-da) |
| **Mövcud materialla indi başlaya bilən** | **24** (S1 8, W1 9, R1 5, L1 1, S3 1) — §3 |
| Yeni şəkil gözləyən | **35** (B6-1 17, B6-2 13, B6-3 7, B6-4 2, B6-5 3 — bəziləri 2 qrupa bağlıdır) |
| **Yeni şəkil sorğusu (ChatGPT)** | **5 fayl** (B6-1 … B6-5): 3 əşya vərəqi (**16 əşya**) + 2 səhnə ≈ **454 KB** |
| Mövcud mənbədən kəsilən (sorğu yox) | 8 fayl (nənə, qələm, çaydan, pendirli boşqab, dəftər, qeyd kağızı, mətbəx və kafe fonu) ≈ **196 KB** |
| **Şəkil həcmi** | tətbiqdə **≈ 0,62 MB** (455 yeni + 61 kəsik + 101 köçürülən) · yüklənən **≈ 0,13 MB** yeni (Bölmə 6 yüklənən cəmi ≈ 0,19 MB < 300 KB) |
| Kodla çəkilmiş “müvəqqəti” obyekt (CSV) | 28 tapşırıq (15-i “maket”) → hamısı real illüstrasiya ilə əvəzlənir (AGENTS 24) |
| **Səs: unikal səslənən (səs, mətn)** | **148** (59 tapşırıq + review + 26 pool; 5 pilot çıxarılıb) |
| — CSV-nin yazdığı səsdə var | **110** (13 tətbiqdə, 97 yüklənən: 84 Bölmə 6, 13 Bölmə 5) |
| — yoxdur | **38**: 5 yalnız çat rejimində (səslənmir, 0 KB), **26 mövcud səsə keçir (0 KB)**, **7 yeni yazı ≈ 172 KB** |
| Səs ölçüsü | Bölmə 6 yüklənən: 473 istinad olunan fayl, **12 016 665 bayt (12,0 MB)** (ölçüldü) → yeni ilə **≈ 12,2 MB**; tətbiqin içindəki səs **dəyişmir** (`assets/audio` 56 091 358 bayt) |
| Real sahib qərarı | **yoxdur** (§6) |

**CSV ilə fərq:** CSV Bölmə 6 üçün **1** yeni səs yazır (`friend: Hi! Do you have my pen?`) və o sətir `remoteAudioFiles.ts`-də **var** (`unit6/friend_…`). “[fayl var]” iddiası 38 cütdə o səsdə yanlışdır (mətn başqa səsdə var). Real yeni səs: 7 fayl.

## 1. Qaydalar və ziddiyyətlər (düzəliş məlum, sual yoxdur)

- **Kimlik = səs (AGENTS 22).** CSV adsız `strangerF`/`strangerM` yazır, amma situasiyada İlora/Lamir/Tessa danışır. Qayda: danışanı situasiyaya görə **səsi olan adlı personaja** çevir (0 KB); yeni yazı yalnız danışan həqiqətən adsızdırsa (ofisiant, kafe işçisi, qonşu) və mövcud variant yoxdursa. Hamısı mövcud heyətdir (AGENTS 26); kanon: İlora çay da qəhvə də sevir, ən çox çay (KAN-15 qəbul olunub), Tessa ən çox qəhvə.
- **Çat rejimləri səslənmir:** W1 (mesaj) və R1 (cavabdan əvvəl) — CSV-də “Mesaj səslənmir / səs yoxdur”. Bu rejimlərdəki 5 çatışmayan cüt (`d2_c10`, `d3_c10`R, `d8_c08` ×2, `d8_c09`) yazılmır.
- **Emoji düzəlişi (mətn, 0 KB):** `strangerF “Me too! 😄”` → `“Me too!”` (var), `friend “Me too!”` → `“Me too! 😄”` (`friend`-də var), `“Great! 😄”` yalnız W1-dir. `friend “Coffee?”` ilə `“Coffee! ☕”` eyni cümlə deyil (ayrıca sətir).
- **`u6d1_c02`:** CSV-nin fərziyyəsi (Tessa üçün yeni səs) lazım deyil: `friend “Hi! Do you have my pen?”` var. Review “adsız həmkar qadın” → **Lamir** (`boy “Hi! Do you have my charger?”` var).
- **Qapı və qatar səhnələri yeni fon istəmir (özüm həll etdim):** `u6d1_c02` “İloranın qapısı” → **mətbəx masası** (`bg_kitchen_table` + `table_tessa`); Faza 6-nın `door_tessa_arrives` (F04) gələrsə qapı variantı seçimlə qayıdır. `u6d4_c05` “qatarda” → **Tessa İloranın mətbəxində** (`friend “I'm thirsty.”`, `“Oh, thanks!”` var; review Lamir).
- **Pen “ver” hərəkəti** (`pose_hold_item`, 7 tapşırıq: `d1_c11`, `d2_c05`, `d2_c09`, `d4_c08`, `d4_c10`, `d5_c07`, `d6_c02`): yeni poza yox, obyekt şəkli kodla **hərəkət edir** (AGENTS 24: hərəkət koddur). Bölmə 6-da yeni personaj və yeni poza sorğusu yoxdur.
- **Nənə:** İloranın nənəsi (`d6_c02, c04, c07, c09, c10`, `u6x_c12/c13`) kanonda var (`PERSONAJ_YADDASI` §3). Statik illüstrasiya `hereket/17-Grandmother.png`-dən kəsilir (AGENTS 26: mövcud mənbə; ailə üzvü və zəruri epizodik rol, yeni səs yoxdur). Qonşu xanım = eynəkli qadın, qonşu kişi = Ali (mövcud üzlər).
- **Meyvə kanonu (məlum, kodda):** Tessanın banan sevib-sevməməsi `d3_c08` ilə `b6_d3_p4` arasında ziddir (`PERSONAJ_YADDASI` K14 fərziyyəsi) — kodlaşdırmada `d3_c08`-də banan faktı işlənmir.
- **Kod, pilot və açar:** override yazarkən köhnə kartın id, nömrə, `hintAssists` qalır; `SCREENS_WAITING`-ə yeni sətir (açıq bölmə). `check-taught`: yeni sözlər (`sugar`, `soup`, `juice`, `bread` və s.) ilk keçdiyi tapşırıqda vurğulanır (AGENTS 14).

## 2. Şəkil

### 2.1 Mövcud şəkillər nəyi örtür (yeni sorğu yox)

| Ehtiyac | Mövcud fayl | Vəziyyət |
|---|---|---|
| Söhbət tərəfi pozaları: İlora, Lamir, eynəkli qadın, Nora (topuz), kafe işçisi | `assets/screens/l1/table_{ilora,lamir,glasses,bun,cafeman}.webp` (+ göz/ağız qatları) | tətbiqdə ✅ |
| Tessa pozası (+ ağız/göz qatları), şəkər kubu | `images-remote/shared/table_tessa*.webp`, `sugar_cube` | yüklənən ✅ (`ready`) |
| Çay fincanı, su stəkanı, boşqab (sini), masa kənarı | `assets/screens/l1/{tea_cup,water_glass}.webp`, `assets/art/props/{tray_plate,table_front_wood}.webp` | tətbiqdə ✅ |
| Qəhvə, südlü qəhvə, süd qabı, şəkər qabı, salat, sendviç | `images-remote/shared/{coffee_black,coffee_milk,milk_jug,sugar_bowl,salad_bowl,sandwich_plate}.webp` | yüklənən ✅; **cavab/toxunma obyektidir → tətbiqə köçürülür** (§2.4, 100 550 bayt) |
| Kafe piştaxtası, ofis, kafe 4 masa, kafe qapısı, kafe videosu/foto | `assets/screens/l1/bg_cafe_counter`, `bg_office`, `assets/art/places/{bg_cafe_4tables,bg_cafe_door}`, `scenes/{scene_cafe_three_phone,video_still_cafe}` | tətbiqdə ✅ |
| Bel çantası (foto kartı), dəftər, qeyd kağızı | `assets/screens/r1/backpack.webp`; `vizual/cut/{notebook,note_folded}.webp` | çanta ✅; kəsiklər kitabxanada yox → qoşulur |
| Mətbəx masası fonu, kafe masası fonu | `vizual/cut/bg_kitchen_table.webp` (42 464 b), `bg_cafe_table.webp` (50 726 b) | **kəsik var, kitabxanada yox** → `images-remote/shared` (`bg_cafe_table` artıq siyahıdadır, `ready:false`) |
| Çaydan, pendirli boşqab | `vizual/cut/teapot.webp` (17 986 b), `cheese.webp` (16 296 b; `props_table.webp`-dən) | kəsik var → tətbiqə (toxunma) |
| Qələm | `vizual/chatgpt/hd2/20-Props.png` (baxıldı: qələm var) | kəsilir (~6 KB) |
| Nənə | `vizual/chatgpt/hereket/17-Grandmother.png` (1254×1254, RGBA) | kəsilir (~35 KB) |
| Bütöv ad günü tortu (şam, tort şəkli) | `assets/art/props/cake_birthday_blank.webp`, `20-Props.png` | ✅ (tort **dilimi** yeni, B6-1) |
| Bayraq, telefon, ikon | bu bölmədə bayraq yoxdur; UI | — |
| Çat: avatarlar, fincan/çanta/sendviç foto kartı | mövcud avatarlar + yuxarıdakı əşyalar | ✅ |

### 2.2 Yeni şəkil sorğusu (5 fayl)

**Necə:** hər ChatGPT söhbətinin 1-ci mesajı `vizual/SEKIL_SORGUSU_FAZA0.md`-dəki “Ümumi başlanğıc”dır (3 kanon vərəqi ilə). Sonra aşağıdakı prompt və istinadlar. Hazır PNG `docs/ekran-v2/vizual/chatgpt/yeni/`-yə cədvəldəki adla düşür; Claude WebP-ə çevirib kəsir və hədəfə qoyur. Şəffaf fon gəlməsə “plain flat light-grey background #E6E6E6” istə. Şəkillərdə mətn, rəqəm, loqo, bayraq yoxdur; dilsiz ortaq kitabxana (EN/DE/RU).
**KB təxmindir** (ölçülmüş oxşar fayllardan: bir əşya 15,6–17,4 KB — `sandwich_plate` 15 574, `salad_bowl` 17 046, `milk_jug` 17 424; adamlı səhnə 79–97 KB; fon 43–120 KB). Real rəqəm çevirmədən sonra.

| # | Fayl | Ölçü | Fon | İçindəkilər → kəsik adları | KB | Saxlama | Niyə |
|---|---|---|---|---|---|---|---|
| B6-1 | `food_plates_6.png` | 1536×1024 (3×2) | şəffaf | `soup_bowl`, `bread_plate`, `cake_slice`, `pizza_slice`, `chocolate_plate`, `plate_empty` | 6 × 16,5 = **99** | **tətbiqdə** | L1/R1/S3 toxunma-cavab əşyaları (17 tapşırıq) |
| B6-2 | `drinks_menu_5.png` | 2560×512 (5×1) | şəffaf | `juice_glass`, `coffee_pot`, `milk_glass`, `tea_milk_cup`, `menu_closed` | 5 × 16,5 = **83** | **tətbiqdə** | L1.hazırla/tap əşyaları (13 tapşırıq) |
| B6-3 | `market_items_5.png` | 2560×512 (5×1) | şəffaf | `apple`, `orange`, `banana`, `lemon`, `shopping_bag` | 5 × 16,5 = **83** | **tətbiqdə** | R1.hara, L1.hazırla, S1/W1 foto kartları (7 tapşırıq) |
| B6-4 | `bg_market_fruit.png` | 1024×1536 | fon | bazar piştaxtası, 4 meyvə qutusu (alma, portağal, banan, limon) | **90** | **tətbiqdə** | L1.tap hotspotu (`d3_c03`), R1.hara (`d3_c05`) |
| B6-5 | `supper_table_grandma.png` | 1024×1536 | fon | axşam süfrəsi: nənə, İlora, Tessa, eynəkli qadın, Ali | **100** | **tətbiqdə** | R1.kime / R1.son / L1.tap hədəfləri (`d6_c07, c09, c10`) |

**Promptlar** (hər biri “Ümumi başlanğıc”dan sonra eyni söhbətdə):

**B6-1 → `food_plates_6.png`** — istinad: `images-remote/shared/salad_bowl.webp`, `sandwich_plate.webp` (eyni çini, nisbət), `assets/screens/l1/tea_cup.webp` (xətt, işıq).
```
Prompt B6-1. Props sheet, transparent background. Six separate food items in a 3x2 grid, equal cells, clear empty space between them, each ONE object, all seen from the same slight 3/4 front angle and at the same scale as the attached salad bowl and sandwich plate, all on or in the SAME round cream porcelain with a thin lavender rim: 1 a bowl of hot vegetable soup with a thin curl of steam and a spoon resting on the rim (visible carrot cubes, potato, green herbs); 2 a plate with a fanned loaf of four bread slices; 3 one slice of plain layer cake with cream on a small plate (no candle, nothing written); 4 one slice of pizza with cheese, tomato and two basil leaves on a plate; 5 a bar of chocolate, partly unwrapped (plain brown foil, no wrapper print, no logo), on a small plate; 6 an EMPTY plate of the same porcelain, nothing on it. Same flat 2D storybook style, thin warm outline and soft cel shading as the references, light from the upper left. No tables, trays, cutlery except the soup spoon, no shadow on the ground, NO text, letters, numbers or logos. High-resolution, sharp. Canvas 1536x1024 px, transparent.
```
**B6-2 → `drinks_menu_5.png`** — istinad: `vizual/cut/teapot.webp`, `vizual/cut/tea_cup.webp`, `images-remote/shared/milk_jug.webp` (çini, üslub).
```
Prompt B6-2. Props sheet, transparent background. Five separate objects in one row, equal cells, clear space between, each ONE object at the same scale and slight 3/4 front angle as the attached teapot, cup and milk jug: 1 a tall clear glass of orange juice (no straw); 2 a ceramic coffee pot with a spout and a lid, the SAME cream porcelain with thin lavender rim as the attached teapot, but taller and slimmer so it is clearly a coffee pot, not a teapot; 3 a small clear glass of milk; 4 the attached cup and saucer filled with creamy light-brown tea with milk; 5 a closed, folded paper menu card standing slightly open, plain cover with only an empty rounded rectangle on it (nothing written). Same flat 2D storybook style, outline and cel shading, light from the upper left. No table, no shadow on the ground, NO text, letters, numbers or logos. High-resolution. Canvas 2560x512 px, transparent.
```
**B6-3 → `market_items_5.png`** — istinad: `images-remote/shared/sandwich_plate.webp` (xətt və rəng), `docs/ekran-v2/vizual/chatgpt/sehne/p3_market.png`.
```
Prompt B6-3. Props sheet, transparent background. Five separate objects in one row, equal cells, clear space between, each ONE object, same scale and slight 3/4 angle: 1 one whole red apple with a short stem and one green leaf; 2 one whole orange with a small leaf; 3 one banana (two bananas joined at the stem is also fine) in natural yellow; 4 one whole yellow lemon with a leaf; 5 a plain kraft-paper shopping bag with two rope handles, standing, completely blank (no print, no logo), slightly open at the top. Same flat 2D storybook style, thin warm outline and soft cel shading as the references, light from the upper left. No table, no shadow on the ground, NO text, letters, numbers or logos. High-resolution. Canvas 2560x512 px, transparent.
```
**B6-4 → `bg_market_fruit.png`** — 1024×1536, fon. İstinad: `sehne/p3_market.png` (**eyni piştaxta, eyni tağ, eyni işıq — yalnız qutuların içi dəyişir**), `assets/art/places/bg_bus_stop.webp`.
```
Prompt B6-4. Background scene, portrait, no people. Redraw the attached market stall exactly (same striped orange-red awning, wooden stall, red counter front, paving, trees) but change the produce: on the upper shelf and on the lower shelf together exactly FOUR wooden crates in ONE straight row at the same height, evenly spaced, same size, each full of a single fruit that reads clearly at small size: red apples, oranges, yellow bananas, yellow lemons. Remove all vegetables and every other crate. Keep the lower 35% of the image empty (counter front and paving) so figures and buttons can sit there. Same flat 2D storybook style and outline weight as the references (palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags, price tags or signs anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```
**B6-5 → `supper_table_grandma.png`** — 1024×1536, fon. İstinad: `docs/2d/{ilora,tessa}.png` (kanon), `vizual/chatgpt/hereket/17-Grandmother.png` (nənə), `assets/screens/r1/glasses_neutral.webp` (eynəkli qadın), `assets/screens/r1/curly_neutral.webp` (qıvrım saçlı kişi), `vizual/cut/bg_kitchen_table.webp` (otaq, işıq), `assets/art/scenes/scene_party_door.webp` (üslub).
```
Prompt B6-5. Scene, portrait. An evening family supper in a warm kitchen-dining room, lamp light, seen straight on from slightly above. A long wooden table crosses the image; behind it, left to right: the grandmother (exact reference 17-Grandmother: grey bun, cardigan) standing at the left end beside a steaming soup pot with a ladle in her hand; then seated Ilora (canon), Tessa (canon), the woman with round glasses (reference), and the curly-haired man (reference). On the table: five empty plates with a spoon each, a basket with bread, a jug of water and glasses; nothing is written anywhere. Five clearly separate figures, full upper bodies, faces readable at small size, five fingers on every hand, hands on the table or holding a spoon, nothing floating, nothing cut flat, nobody sinking into the table. Keep the lowest 30% of the image as the empty table edge and floor for buttons. Cast: ONLY the attached canon sheets / references; draw no other recognisable character. Same flat 2D storybook style and outline weight as the references (palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```
Beş fiqur kiçik ekranda oxunmursa, nənə sol kənarda ayaqüstə qalır və masa arxasında yalnız 4 nəfər çəkilir (variant, qərar deyil).

### 2.3 Mövcud mənbədən kəsilənlər (Claude, sorğu yox; sahib mövcud materialdan istifadə qərarı: 18 Dek)
`grandmother.webp` ≈ 35 KB (yüklənən), `pen.webp` ≈ 6 KB (yüklənən), `teapot.webp` 17,99 KB (tətbiqdə), `plate_cheese.webp` 16,3 KB (tətbiqdə; `remoteImageFiles.ts`-dəki `plate_cheese`/`plate_empty` sətirləri **silinir**: ikisi də tətbiqdə), `notebook.webp` 17,5 KB (tətbiqdə: `d5_c05` işarəsidir), `bg_kitchen_table.webp` 42,5 KB (yüklənən; **~16 tapşırığın fonu**), `bg_cafe_table.webp` 50,7 KB (yüklənən). `note_folded` (9,7 KB) yalnız `d3_c05` pin kağızıdır → tətbiqdə.

### 2.4 Saxlama və həcm (sahib qərarı: toxunma/cavab → tətbiqdə, qalanı yüklənən)

| | Fayllar | KB |
|---|---|---|
| **Tətbiqdə (yeni sorğu)** | B6-1…B6-5 | 99 + 83 + 83 + 90 + 100 = **455** |
| **Tətbiqdə (kəsik)** | teapot 18,0 + plate_cheese 16,3 + notebook 17,5 + note_folded 9,7 | **≈ 61** |
| **Tətbiqə köçürülən** (indi yüklənən, amma toxunma/cavab) | coffee_black 17 214 + coffee_milk 16 676 + milk_jug 17 424 + sugar_bowl 16 616 + salad_bowl 17 046 + sandwich_plate 15 574 = 100 550 bayt | **≈ 101** |
| **Tətbiqdə cəmi** | | **≈ 0,62 MB** |
| **Yüklənən (yeni)** | bg_kitchen_table 42,5 + bg_cafe_table 50,7 + grandmother 35 + pen 6 | **≈ 134** |
| Yüklənən qalan (mövcud) | table_tessa + 4 qat 46 332 b, sugar_cube 4 898 b | ≈ 51 |
| **Bölmə 6 yüklənən cəmi** | | **≈ 185 KB** (300 KB hədd daxilində) |

Köçürmə səbəbi: Bölmə 6 pilot şəkilləri 18 Dek qərarı ilə yüklənən yazılıb; sonrakı qayda (toxunma/cavab şəkli yüklənməsə tapşırıq həll olunmur) bunları tətbiqə çəkir. Müqayisə: indiki `assets/art` + `assets/screens` 79 fayl, **3 017 710 bayt** (ölçüldü); yüklənən hazır 12 fayl, **151 780 bayt**. Yüklənən şəkil heç vaxt tapşırığı bloklamır, XP bahasına olmur; yoxdursa şəkilsiz düzülüş. `check-remote-images` hədd (indi yalnız `units ≥ 5`, ümumi 300 KB) qaydası başqa agentin işidir; bu sənədin rəqəmi: Bölmə 6 yüklənən ≈ 185 KB.

### 2.5 Dərslərin vizual xarakteri (AGENTS 25)
D1 səhər mətbəxi · D2 mətbəx, qonşu/ofis · D3 bazar (B6-4) · D4 günorta mətbəx/boşqab · D5 kafe (masalar, piştaxta) · D6 axşam süfrəsi (B6-5) · D7 çat və menyu · D8 kafe piştaxtası (`bg_cafe_counter`). Hər dərsdə yer, işıq və obyekt fərqlidir; eyni mətbəx fonu 16 tapşırıqda təkrarlanır → `bg_kitchen_table` üzərində iki kəsik (sol/sağ) və işıq (səhər/günorta) fərqi kod mərhələsində yoxlanır (monotonluq: `vizual/audit/MONOTONLUQ_VIZUAL.md`).

## 3. Tapşırıq xəritəsi (59)

Sütunlar: şəkil qrupu = B6-1 … B6-5; “indi” = yalnız mövcud material (§2.1, §2.3-ün kəsikləri) lazımdır. **Səs bloklamır:** B ilə işarəli variantlarda 7 yeni sətir yazılana qədər TTS ehtiyatı işləyir; ilk 24-ün heç birində B sətri yoxdur. Çat rejimləri səslənmir.

### 3.1 İndi başlaya bilən — 24
| Tapşırıq | Rejim | Şəkil | Səs |
|---|---|---|---|
| `u6d1_c02` | S1.cavab | — |  |
| `u6d1_c08` | R1.cavabsız | — |  |
| `u6d1_c09` | L1.kime | — |  |
| `u6d2_c05` | S1.cavab | — |  |
| `u6d2_c09` | S1.cavab | — |  |
| `u6d3_c07` | W1.qaralama | — |  |
| `u6d3_c09` | R1.cavabsız | — |  |
| `u6d4_c09` | W1.cavab | — |  |
| `u6d5_c03` | W1.ilk | — |  |
| `u6d5_c07` | S1.cavab | — |  |
| `u6d5_c09` | R1.hara | — |  |
| `u6d5_c10` | R1.cavabsız | — |  |
| `u6d5_c12` | S3.budaq | — |  |
| `u6d5_c11` | W1.iki | — |  |
| `u6d7_c02` | W1.cavab | — |  |
| `u6d7_c07` | S1.cavab | — |  |
| `u6d7_c09` | R1.cavabsız | — |  |
| `u6d7_c11` | W1.cavab | — |  |
| `u6d8_c04` | S1.cavab | — |  |
| `u6d8_c06` | S1.cavab | — |  |
| `u6d8_c08` | W1.cavab | — |  |
| `u6d8_c11` | S1.ozun | — |  |
| `u6d8_c12` | W1.cavab | — |  |
| `u6d8_c13` | W1.iki | — |  |
### 3.2 Yeni şəkil gözləyən — 35
Bir qrup gələndə açdığı tapşırıq sayı: **B6-1 tək 12**, **B6-2 tək 11**, **B6-3 tək 5**, **B6-3 + B6-4: 2** (`d3_c03`, `d3_c05`), **B6-1 + B6-2: 2** (`d4_c05`, `d4_c06`), **B6-1 + B6-5: 3** (`d6_c07`, `d6_c09`, `d6_c10`).
| Tapşırıq | Rejim | Şəkil | Səs |
|---|---|---|---|
| `u6d1_c04` | L1.hazırla | B6-2 |  |
| `u6d1_c06` | S1.cavab | B6-2 |  |
| `u6d1_c10` | W1.cavab | B6-2 |  |
| `u6d1_c11` | S1.cavab | B6-2 |  |
| `u6d2_c03` | L1.tap | B6-2 |  |
| `u6d2_c08` | L1.kime | B6-2 |  |
| `u6d2_c10` | W1.cavab | B6-2 |  |
| `u6d3_c03` | L1.tap | B6-3,B6-4 |  |
| `u6d3_c05` | R1.hara | B6-3,B6-4 |  |
| `u6d3_c06` | S1.ozun | B6-3 |  |
| `u6d3_c08` | L1.hazırla | B6-3 | səs B (M) |
| `u6d3_c10` | W1.cavab | B6-3 |  |
| `u6d3_c11` | S1.cavab | B6-3 |  |
| `u6d4_c03` | S1.basla | B6-1 |  |
| `u6d4_c05` | L1.hazırla | B6-1,B6-2 |  |
| `u6d4_c06` | R1.son | B6-1,B6-2 |  |
| `u6d4_c07` | S3.budaq | B6-1 | səs B (R) |
| `u6d4_c10` | S1.cavab | B6-2 | səs B (R) |
| `u6d5_c02` | S1.cavab | B6-1 | səs B (R) |
| `u6d5_c05` | L1.tap | B6-2 |  |
| `u6d6_c02` | S1.cavab | B6-1 |  |
| `u6d6_c04` | S1.basla | B6-1 |  |
| `u6d6_c07` | L1.tap | B6-1,B6-5 | səs B (R) |
| `u6d6_c08` | W1.cavab | B6-1 |  |
| `u6d6_c09` | R1.kime | B6-1,B6-5 |  |
| `u6d6_c10` | R1.son | B6-1,B6-5 |  |
| `u6d6_c11` | S1.cavab | B6-1 |  |
| `u6d7_c04` | L1.kime | B6-1 | səs B (R) |
| `u6d7_c06` | R1.hara | B6-1 |  |
| `u6d7_c08` | W1.iki | B6-1 |  |
| `u6d7_c10` | R1.kime | B6-1 |  |
| `u6d8_c03` | L1.hazırla | B6-2 |  |
| `u6d8_c05` | L1.tap | B6-2 |  |
| `u6d8_c07` | S3.budaq | B6-3 |  |
| `u6d8_c09` | R1.kime | B6-1 |  |
### 3.3 Hazır pilotlar (5, köçürülmür)
`u6d2_c07` S2.hazırla (qəhvə, süd, şəkər — yüklənən ✅), `u6d4_c08` S1.cavab, `u6d5_c08` L1.hazırla (salat, sendviç yüklənən ✅), `u6d6_c06` W1.qaralama, `u6d8_c10` R1.son (`SCREENS_WAITING`-də; tort və sendviç əşyası B6-1 gələndə yoxlanır). Səsləri repoda tamdır.

## 4. Səs

Heç nə yazılmır. 148 unikal (səs, mətn) cütü §0-dakı üsulla yoxlanıb. KB: Bölmə 6-nın **öz** yazılarının ölçülmüş orta qiymətindən (səs olmayan diktor çıxarılıb): 0–4 simvol 8,2 · 5–11 10,1 · 12–19 18,3 · 20–29 23,7 · 30–44 39,7 · 45+ 57,3 KB.

### 4.1 Yeni yazı — 7 sətir, ≈ 172 KB (yalnız danışan həqiqətən adsızdır və mövcud variant yoxdur)
| # | Səs | Mətn | KB | Tapşırıq |
|---|---|---|---|---|
| 1 | strangerF | “Bread?” | 10,1 | `u6d4_c07`R (kafe işçisi), `u6d6_c07`R (ofisiant) |
| 2 | strangerF | “Tea or water?” | 18,3 | `u6d4_c10`R (vağzal kafesi), `b6_d5_p2`R |
| 3 | strangerF | “Are you thirsty?” | 18,3 | `u6d5_c02`R (zal işçisi), `u6d7_c04`R |
| 4 | strangerF | “I like apples.” | 18,3 | `u6d3_c08` (qonşu xanım telefonda) |
| 5 | strangerF | “I'm hungry.” | 10,1 | `b6_d4_p3`R (adsız qadın) |
| 6 | boy | “I don't like juice. Tea, please.” | 39,7 | `b6_d2_p4`R (Lamir) |
| 7 | friend | “I like apples. I like bananas. I don't like lemons.” | 57,3 | `b6_d3_p4` (Tessa) |

### 4.2 Mövcud səsə keçən — 26 (0 KB; 25 tapşırıq-variantı, bəziləri bir neçə sətir)
Yeni yazı olmasın deyə **danışan** situasiyaya uyğun adlı personaja keçir və mətn mövcud faylla eyni qalır (hər cüt yoxlanıb: keçidli səsdə var). Kodda `speaker`/`replyBy`/`from` və situasiya mətni düzəlir.
| Tapşırıq | Dəyişiklik |
|---|---|
| `u6d1_c02`R | həmkar → Lamir (`boy`: “Hi! Do you have my charger?”) |
| `u6d1_c11`, R | əsas: Tessa → **İlora** süzür (`girl`: “Coffee?”, “OK!”); review: həmkar → Lamir (“Juice?”) |
| `u6d2_c03`, R | əsas: qonşu → **İlora** (`girl`: “Oh, I like tea.”, “Oh, thanks!”; KAN-15 uyğun); review: Lamir (“I like juice.”, “Oh, thanks!”) |
| `u6d2_c08`, R | əsas: Tessanın sualı → **Lamir** soruşur (“Do you like coffee?”), İlora “Yes, I do.”, Tessa “Me too! 😄”; review: Lamir + adsız həmkar `strangerF “Me too!”` (emojisiz) |
| `u6d2_c09` | qonşu → **Tessa** (`friend`: “Sugar?”, “Here you go!”) |
| `u6d3_c03`, R | **Tessa** (`friend`: “Oh! I like apples.”, “Oh! I like oranges.”, “Oh, thanks!”) |
| `u6d3_c08`R | adsız həmkar → Tessa (“Oh! I like oranges.”) |
| `u6d4_c03`R | Lamir → **İlora** (`girl`: “Me too!”) |
| `u6d4_c05`, R | əsas: **Tessa** (“I'm thirsty.”, “Oh, thanks!”); review: Lamir (“I'm hungry.”, “Oh, thanks!”) |
| `u6d4_c07` | Tessa → **İlora** (`girl`: “Bread?”, “Me too!”, “Water?”, “Oh, OK!”) |
| `u6d6_c07`, R | əsas: qonşu → **İlora** (“Oh, it's delicious!”, “Oh, thanks!”); review: kişi müştəri → **Lamir** (“No, thanks. I'm full.”) |
| `b6_d2_p4`P, `b6_d3_p4`R | Lamir (`boy`: “I don't like milk. Juice, please.”; “I like oranges. I don't like bananas. I like lemons.”) |
| `b6_d4_p4` P/R | P: **İlora** (“I'm hungry. Can I have the cheese, please?”), R: **Tessa** (“…the eggs, please?”) |
| `b6_d5_p4` P/R | P: Lamir (“…sandwich… Water, please…”), R: **Tessa** (“…sandwich… Tea, please…” — fərq: içki) |
| `b6_d6_p2`R | ofisiant qadın → ofisiant kişi (`strangerM`: “Soup?”, “Sure!”) |
| `b6_d6_p3` | `strangerM` “No, thanks. I'm full.” → `boy`; `girl “Yes, I am.”` → `strangerF` (adsız qonaq; var) |

### 4.3 Qalan 110 sətir — olduğu kimi
13 tətbiqdəki (`assets/audio`), 97 yüklənən (84 `unit6/…`, 13 `unit5/…`). Pozulmuş yazı yoxdur. Qeyd: `audio-remote/en/unit6`-də istinad olunmayan **107 fayl (2 827 641 bayt)** var (köhnə kart sətirləri); yükləməyə düşmür, təmizləmə ayrıca qərardır.

### 4.4 Cəmi
| | Sətir | KB | Harada |
|---|---|---|---|
| Yeni yazı | **7** | **≈ 172** | `audio-remote/en/unit6` (yüklənən) |
| Bölmə 6 yüklənən səs | 473 → 480 fayl | 12 016 665 → **≈ 12,19 MB** | tətbiqdə **0** |
| Tətbiqdəki səs | — | **56 091 358 bayt** (dəyişmir) | `assets/audio` |

Yazıdan sonra: `build-audio-manifest.cjs` → “kim nə deyir” siyahısını **Sonnet** agenti tapşırıq mətnləri ilə yoxlayır (AGENTS 22.3); `process-audio.py` ⚠ göstərməməli; `check-voice-identity` yaşıl, `fix` siyahısı böyüməməli; yeni `REMOTE_AUDIO_BASE` commit-i. Yeni yazı çat rejimi üçün lazım deyil, S1/L1/S3 üçündür.

## 5. İmtahan (Faza 9, sayılmayıb)
`u6x_c02 … c16` (15 tapşırıq) **yeni şəkil sorğusu istəmir**: istifadə etdikləri əşyalar B6-1…B6-5 və mövcud fayllarla örtülür (meyvə/torba `c06, c08` B6-3+B6-4; boşqab/tort `c07, c13` B6-1; çörək/tort/şorba `c10, c12` B6-1 + B6-5; salat/sendviç/tort `c15` B6-1; qəhvə-çay `c02–c05, c09` mövcuddur). Səs (eyni üsulla yoxlanıb): 3 çatışmayan cüt — `strangerF “Oh! I like oranges.”` → Tessa (`friend`, var), `strangerF “I'm thirsty. Water, please.”` → Lamir (`boy`, var), `strangerF “Can I have a salad, please? Tea, please. That's all, thanks.”` heç bir səsdə yoxdur → yeni yazı ≈ 57,3 KB (Faza 9-da; bu sənədin 172 KB-ına daxil deyil).

## 6. Sahib qərarları

**Açıq real qərar yoxdur.** Verilmiş qərarlarla həll olunanlar: yalnız mövcud heyət (AGENTS 26), nənə/qonşular statik illüstrasiya və mövcud üzlərlə, toxunma/cavab şəkli tətbiqdə (Faza 6 Q2), qalanı yüklənən, Bölmə 5+ səs yüklənən (AGENTS 16; tətbiqin içi dəyişmir), mövcud materialdan maksimum istifadə (18 Dek). Koordinasiya qeydləri (qərar deyil):
1. **Tətbiqə +0,62 MB** (şəkil; səs 0). Müqayisə: Faza 6 sənədi Bölmə 4 üçün +1,03 MB yazır. Toxunma/cavab şəkilləri tətbiqdə qalmalıdır (yüklənməsə tapşırıq həll olunmur); yalnız göstərmə şəkilləri yüklənəndir.
2. **100 550 baytlıq köçürmə:** 6 mövcud yüklənən əşya (§2.4) tətbiqə keçir və `remoteImageFiles.ts`-dən çıxır; `d5_c08` pilotunun salat və sendviç yoxlaması buna uyğunlaşdırılır.
3. **Bölmə 6 yüklənən şəkil limiti:** `check-remote-images` indi `units ≥ 5` və ümumi 300 KB-dır; Bölmə 6 ≈ 185 KB bu həddin içindədir. Bölmə 3–4 üçün genişləndirmə başqa agentdədir.
4. **Gəlmə sırası (sürət üçün):** B6-1 (17 tapşırıq, ən böyük) → B6-2 (13) → B6-3 + B6-4 (7 + 2) → B6-5 (3). Bütün 5 sorğunu bir dəfəyə ChatGPT-yə vermək olar; kodlaşdırma §3.1-dəki 24 tapşırıqla dərhal başlayır.
