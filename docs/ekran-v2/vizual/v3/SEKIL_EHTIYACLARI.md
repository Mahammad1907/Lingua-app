# Şəkil ehtiyacları və ChatGPT promptları (17 Dek 2026)

Baxılan: `assets/screens/l1`, `assets/screens/r1`, `assets/characters/talk/tessa`, `docs/ekran-v2/vizual/chatgpt/{sehne,hd2}` (kontakt vərəqi + tək-tək). Cihazda yoxlanmayıb, yalnız şəkillərə baxılıb.

## 1. Masa pozalarının keyfiyyəti

Hamısı: 1024x1536 RGBA PNG (mənbə, ~3 MB), tətbiqdə 467x700 RGBA webp. Bel kəsiyi hamısında düzdür (alt kənarda kəsilir, kəsik yerdə paltar var, masa ilə gizlənəcək). Əllər masada, barmaqlar tam olan fayllar:

| Fayl | KB | Nəticə |
|---|---|---|
| `l1/table_ilora.webp` (+`sehne/p2_ilora_table.png` 3159 KB) | 40 | OK. Əllər masada, 4 barmaq görünür, qollar təbii |
| `l1/table_lamir.webp` (+png 3450 KB) | 39 | OK. Hoodie, əllər tam |
| `l1/table_bun.webp` (+png 2984 KB) | 34 | OK (qara-yaşıl köynək, əllər tam) |
| `l1/table_cafeman.webp` (+png 2975 KB) | 37 | OK. Önlük bağı və əllər tam |
| `sehne/p2_curly_table.png` (3226 KB) | - | OK, tətbiqə hələ qoyulmayıb |
| `sehne/p2_glasses_table.png` (3356 KB) | - | OK, tətbiqə hələ qoyulmayıb |
| `sehne/p2_tessa_table.png` (3147 KB) | - | **PROBLEM**: hər iki əlin barmaqları alt kənarda kəsilib (yalnız ovuc və barmaq ucları yarımçıq). Digər 6 pozada əllər kadrın içindədir. Tətbiqdə webp yoxdur |
| `l1/bg_cafe_counter.webp` | 60 | OK. Piştaxta, vitrin, 3 boş taxta lövhə (mətn üçün). Yer taxta döşəmədir |
| `l1/bg_course_lounge.webp` | 73 | OK |
| `l1/tea_cup.webp` 276x320 | 21 | OK. Nəlbəkili fincan, buxar, əvvəlcədən kəsilmiş |
| `l1/water_glass.webp` 320x298 | 16 | OK |
| `r1/backpack.webp` 277x320 | 16 | **Kiçik problem**: sol kənarda təsadüfi ağ qövs artefaktı (kəsmə qalığı). Təmizlənməlidir |
| `r1/note_torn.webp`, `sticky_note.webp` | 13 / 8 | OK |
| `r1/bun_neutral/curly_neutral/glasses_neutral.webp` | 17-22 | OK (boydan-bələ portret, ayrı pozadır) |
| `characters/talk/tessa/base.webp` 600x600 | 30 | OK (baş-çiyin). `A,B,E,F,O,smile,blink` kiçik ağız/göz yamaqlarıdır (2-4 KB) |

Qeyd: `p2_tessa_table.png` PNG-nin özündə də pozaya baxanda sol əl yarıya kəsilir, ona görə webp-ə kəsmək problemi həll etməz. Yenidən çəkilməlidir.

## 2. Tessa masa pozası, ChatGPT promptu

Ölçü: **1024x1536, RGBA, şəffaf fon** (mövcud `p2_*_table.png` ilə eyni; qeyd: ChatGPT çox vaxt şəffaflığı vermir, onda düz açıq-boz fon istə, sonra rembg ilə kəsilir).

Referanslar (birlikdə yüklə):
1. `docs/ekran-v2/vizual/chatgpt/sehne/p2_tessa_table.png` (xarakter, geyim, kadr)
2. `docs/ekran-v2/vizual/chatgpt/sehne/p2_ilora_table.png` (düzgün əl nümunəsi: əllər masada, tam barmaqlar)
3. `docs/ekran-v2/vizual/chatgpt/hd2/09-Tessa-neutral.png` (üz və saç dəqiqliyi)

Prompt:
```
Redraw the first reference image (Tessa at a table). Keep EXACTLY the same character: dark purple voluminous curly hair with the orange star hair clip, brown skin, simple dot eyes with small lashes, soft smile, purple varsity vest with orange star over white t-shirt. Same flat 2D storybook style, same outline weight and colours as references 1-3.
Fix only this: both hands must rest fully on an invisible table edge, with all five fingers on each hand visible and completely inside the canvas. Leave about 60 px of empty margin below the fingertips. Use the hand drawing and arm pose of the second reference (Ilora), forearms slightly angled in, natural sitting posture, torso cut off naturally at the waist (hidden by the table).
Canvas 1024x1536 px, portrait, character centred, same scale and position of head as in reference 1. Transparent background (PNG with alpha). No table, no props, no text, no shadow.
```
Qəbul: barmaqlar kəsilmir, baş eyni yerdədir. Çıxış tətbiqə: 467x700 webp ≈ 38-42 KB (ilora/lamir kimi).

## 3. Çatışmayan əşyalar

Artıq var (mövcud, tətbiqə kəsilməmiş): `docs/ekran-v2/vizual/chatgpt/props_coffee.webp` (1536x1024 RGBA, 197 KB, vərəq). İçində: qara qəhvə fincanı+nəlbəki, südlü qəhvə fincanı+nəlbəki, süd qabı, qənd qabı, su stəkanı, boşqabda kruasan. Tətbiqdə (`assets/screens/l1`) yalnız `tea_cup` və `water_glass` var.

**Qərar:** S2 pilotu u6d2_c07 üçün yeni şəkil çəkmək lazım deyil, vərəqdən kəsmək (rembg/Pillow) kifayətdir. Hədəf ölçü: `tea_cup` kimi (~276x320, RGBA webp).

| Fayl | Mənbə | Hədəf | KB (ölçüldü, 17 Dek) |
|---|---|---|---|
| `coffee_black.webp` | `props_coffee.webp` sol üst (48,72)–(496,472) | 300x268 RGBA webp q82 | 17.0 |
| `coffee_milk.webp` | `props_coffee.webp` orta üst (552,80)–(1000,472) | 300x262 RGBA webp q82 | 16.6 |
| `milk_jug.webp` | `props_coffee.webp` sağ üst (1088,104)–(1464,464) | 300x287 RGBA webp q82 | 16.9 |

Ölçmə (17 Dek, S2 tapşırığı): vərəq alfa kənarlarına görə kəsildi, ən uzun tərəf 300 px (`tea_cup` 276x320 kimi), webp keyfiyyət 82. Qəhvə dəsti cəmi **50.5 KB**. Kəsiklər tətbiqə hələ qoyulmayıb (sahibin təsdiqi gözlənilir); iki fincanın kəsik qutuları 448x400 və 448x392-dir — opacity keçidi üçün eyni qutuya (448x400) gətirilməlidir.

Qeyd: iki fincan eyni ölçü və eyni mövqedə kəsilsin (opacity keçidi üçün, S2_plan `coffee_black` -> `coffee_milk`). Üslub fərqi: bu vərəq ağ porselen, yarı-realist kölgəli; `tea_cup` isə bənövşəyi yarpaqlı, daha düz. İlk ehtiyatda sahibə göstərib qərar almaq lazımdır, uyğun gəlməsə `tea_cup` üslubunda yenidən çəkdir (prompt aşağıda, 3b).

**Çatışmayan: boşqab (u6d4_c08 "Cheese?", `bg_cafe_counter` üstündə).** Boş boşqab yoxdur (yalnız kruasanlı boşqab vərəqdədir; kruasanı çıxarmaq risklidir).

3a. Boşqab + pendir (1 şəkil, boşqab üstündə pendir dilimləri):
Referanslar: `assets/screens/l1/tea_cup.webp` (nəlbəki üslubu, bənövşəyi haşiyə, xətt qalınlığı), `docs/ekran-v2/vizual/chatgpt/props_coffee.webp` (kruasanlı boşqab, rəng), `assets/screens/l1/water_glass.webp` (ölçü və kəsik kənar).
```
Draw ONE cartoon plate with 3 slices of yellow Swiss-style cheese (with holes) on it, seen from a slightly elevated front-top angle. Same flat 2D storybook style, outline colour and soft shading as the references: cream porcelain plate with a thin lavender rim like the saucer of the tea cup reference. The plate and cheese must be entirely inside the frame with small margin. Canvas 640x600 px, transparent background (PNG alpha), no shadow on the ground, no text, no hands.
```
Hədəf: 276x320-ə yaxın (məs. 320x300) RGBA webp, **~17-20 KB**.
3b. Boş boşqab (ehtiyac olarsa, "Bread?" və s. üçün): eyni prompt, "no cheese, empty plate". ~12 KB.
3c. (Ehtiyat) `tea_cup` üslubunda südlü qəhvə fincanı + süd qabı:
Referanslar: `assets/screens/l1/tea_cup.webp`, `assets/screens/l1/water_glass.webp`, `props_coffee.webp`. Prompt: "Draw 3 separate objects on one sheet 1536x1024, transparent background: (1) cup of black coffee on a saucer, (2) the same cup with milky coffee, same cup position and size, (3) a small milk jug. Same style, lavender-leaf pattern on the cup and outline as the tea cup reference." Kəsiləndən sonra hər biri ~16-20 KB.

## 4. Monotonluq: mövcud fonlar və təklif

Tətbiqdə (`assets/screens`): `bg_cafe_counter` (1024x1536, 60 KB), `bg_course_lounge` (73 KB), `r1/bg_party_room` (720x1080, 25 KB, divan, balon, boş döşəmə).
`docs/ekran-v2/vizual/chatgpt/` (tətbiqə hələ girməyib, hamısı 1024x1536 RGB webp): `bg_cafe_table` 114 KB, `bg_kitchen_table` 82, `bg_course_morning` 118, `bg_party_room` 68. Böyük mənbə PNG-lər (`sehne/p3_*`, 1.5-2.2 MB, RGB): baku_street, cafe_counter, classroom, course_foyer, course_lounge, hostel_night, language_club, living_room, lost_found, market, office, sports_club. `hd2/`: Apartment, Hotel, Bus-stop, Train, Airport (hamısı bir lövhədə).
Köhnə maketlər `S1_plan` bu fonları nəzərdə tutur: `bg_home_door`, `bg_hotel`, `bg_bus_stop`, `bg_train`, `bg_airport_desk` (hələ ayrıca fayl kimi yoxdur).

Təklif (masa yalnız 1-də):
- **S1 (pilot d4_c10, dərs səhəri)**: `bg_course_morning` (məsa yox, dayanaraq söhbət). Rejim kadrı üçün `bg_kitchen_table` yalnız oradadır.
- **S2 (u6d2_c07, Tessaya qəhvə)**: masa burada məntiqlidir, `bg_cafe_table`. Eyni vaxt u5d4_c04 "otaq" üçün `bg_party_room` (S2_plan artıq bunu deyir).
- **S3**: masa olmayan: `sehne/p3_market` (alış), `p3_baku_street` (yol), `p3_lost_found` (itirilmiş əşya) ya da `p3_language_club`. Masa olan bir S3 isə `bg_cafe_table` yox `p3_office`.
- u6d4_c08 "Cheese?": `bg_cafe_counter` (piştaxta, masa yox).
Ardıcıl iki dərs eyni fonda olmasın. Yeni fon ehtiyacı olarsa: hər biri 1024x1536 -> tətbiqə 720x1080 RGB webp (~25-45 KB).

## 5. Ölçü cədvəli (tətbiqə qoymaq təklifi)

Sahibin AGENTS 16 razılığı lazımdır (tətbiq böyüməməlidir).

| Yeni fayl | Təxmini KB |
|---|---|
| `table_tessa.webp` (467x700) | 40 |
| `coffee_black.webp` | 17.0 (ölçüldü) |
| `coffee_milk.webp` | 16.6 (ölçüldü) |
| `milk_jug.webp` | 16.9 (ölçüldü) |
| `plate_cheese.webp` | 18 |
| `plate_empty.webp` (ehtiyat) | 12 |
| Fon (hər biri, 720x1080) | 25-45 |
| **Cəmi (Tessa + qəhvə dəsti + boşqab + 2 fon)** | **~185 KB** |

Mövcud (KB): bg_cafe_counter 60, bg_course_lounge 73, table_* 34-40, tea_cup 21, water_glass 16, r1: backpack 16, bg_party_room 25, bun/curly/glasses 17-22, note 13, sticky 8.
