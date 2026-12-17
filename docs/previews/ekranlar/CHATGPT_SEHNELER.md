# ChatGPT üçün şəkil tapşırığı — HD köməkçilər, masa pozaları, məkanlar, əşyalar (17 dekabr 2026)

**Status:** sahib 17 Dek-də təsdiqlədi. Sıra: **Paket 1 → Paket 3 → Paket 2** (hamısı yüksək prioritet), Paket 4 və Paket 5 ehtiyaca görə. Tətbiqə nə düşəcəyi (əlavə həcm) ayrıca təsdiqlənir (AGENTS 16). Plan və səbəblər: `docs/ekran-v2/vizual/audit/VIZUAL_AUDIT_VE_PLAN.md` §5–§6.
Üslub A: indiki 2D illüstrasiya üslubu qalır, foto realizm yoxdur. Səhnə təbii görünməlidir: işıq, kölgə, perspektiv, personajlar mühitin içində.

**Necə istifadə olunur:**
1. Hər paketin ingiliscə blokunu ChatGPT-yə ayrıca yapışdır. Hər blokda “Attach” sətri var: adı çəkilən istinad şəkillərini əlavə et. Hamısı `docs/ekran-v2/vizual/chatgpt/hd2/`-dədir.
2. Hər blokun əvvəlində **vahid personaj istinadı** (aşağıdakı “CHARACTER BIBLE”) var, onu silmə.
3. Gələn şəkilləri cədvəldəki fayl adı ilə `docs/ekran-v2/vizual/chatgpt/sehne/` qovluğuna qoy.
4. Claude hər şəkli ölçür: çərçivə, baş mövqeyi və miqyas istinadla tutuşdurulur (`YOXLAMA_HD2_HEREKET.md`-dəki kimi). Uyğun gəlməyən şəkil qaytarılır. Kəsib kiçiltmək yalnız bundan sonra olur.

Həcm (ölçülüb, WebP q80): fon 1024×1536 → 57–104 KB, personaj 700 px hündürlük → 33–38 KB. Paket 1–3 ~1,7 MB, Paket 4 ~0,13 MB (təxmini), Paket 5 ~0,2 MB (təxmini, əşya ~15 KB). Tətbiqə hansı faylın düşəcəyi ayrıca təsdiqlənir.

---

## Vahid vizual istinad qaydası (bütün paketlərdə)

Məqsəd: eyni personaj bütün pozalarda eyni adam kimi görünsün (üz, saç, geyim, rəng, bədən nisbəti, xətt üslubu).
- Hər personajın **bir əsas istinad şəkli** var. Hər tapşırıqda o şəkil əlavə olunur və promptda adı çəkilir:
  - İlora → `01-Ilora-neutral.png`;
  - Lamir → `05-Lamir-neutral.png`;
  - Tessa → `09-Tessa-neutral.png`;
  - 4 köməkçi → `13-Helpers.png` (Paket 1 gələndən sonra hər köməkçinin öz Paket 1 neytral şəkli).
- Aşağıdakı “CHARACTER BIBLE” mətni hər blokda eyni qalır. Əlamət dəyişmir, yalnız poza və ifadə dəyişir.
- Çərçivə və miqyas `01-Ilora-neutral.png`-dəki kimidir: beldən yuxarı, 2:3, baş yuxarı üçdə birdə. Poza dəyişəndə baş yerindən sıçramır.
- Qəbul yoxlaması (Claude): baş mövqeyi və boyu istinaddan ±3%-dən çox fərqlənirsə, rəng çalarları və ya geyim detalı dəyişibsə (məsələn, ulduz sancağı, önlük düymələri), şəkil yenidən istənir.

```
CHARACTER BIBLE — keep every feature EXACTLY as on the attached reference image; only the pose and facial expression may change.
- ILORA (01-Ilora-neutral.png): young woman, lilac chin-length bob, a purple star clip in her hair on the viewer's left, purple T-shirt with a white four-point star, dark purple trousers, grey belt.
- LAMIR (05-Lamir-neutral.png): young man, brown tousled hair, orange hoodie with white drawstrings and a purple four-point star, purple T-shirt underneath, purple backpack straps.
- TESSA (09-Tessa-neutral.png): young woman, brown skin, big dark curly hair with an orange star clip, purple-and-white varsity jacket with an orange star, white T-shirt, dark purple trousers.
- CAFE WORKER (13-Helpers.png, 1st): man, short black hair, short beard, cream shirt with rolled sleeves, dark green apron with small gold buttons.
- WOMAN WITH GLASSES (13-Helpers.png, 2nd): older woman, grey bob with a light streak, round dark glasses, mustard cardigan, cream top, small gold necklace.
- YOUNG MAN WITH CURLY HAIR (13-Helpers.png, 3rd): red-brown curly hair, dark denim jacket, cream T-shirt.
- WOMAN WITH A BUN (13-Helpers.png, 4th): dark hair in a low bun, round gold earrings, teal shirt, black trousers with a gold belt buckle.
Same flat 2D illustration style, line weight, shading and proportions as the references. Adults. Five fingers. No text, letters, numbers, logos, flags, speech bubbles or watermark.
```

---

## Hər şəklin cədvəli

Ölçü: ChatGPT-də yaradılan ölçü. Tətbiqdə fon 1024×1536, personaj 700 px hündürlük, əşya 256 px olacaq. “Şəffaf” sütunu fonun şəffaf olub-olmadığını göstərir.

### Paket 1 — HD köməkçilər (16)
| # | Fayl | İstinad | Poza / ifadə | Ölçü | Şəffaf | Harada işlənir |
|---|---|---|---|---|---|---|
| 1–4 | `p1_cafeman_{neutral,talk,listen,smile}.png` | 13-Helpers (1-ci), 01-Ilora-neutral (çərçivə) | neytral / ağız yarıaçıq / dinləyir / gülür | 1024×1536 | bəli | L1 (d4_c05), kafe dərsləri, S1 |
| 5–8 | `p1_bun_{…}.png` | 13-Helpers (4-cü) | eyni 4 vəziyyət | 1024×1536 | bəli | R1 (d4_c02, d4_c07), U1–U3-də Tessanın yeri, S1 |
| 9–12 | `p1_glasses_{…}.png` | 13-Helpers (2-ci) | eyni 4 vəziyyət | 1024×1536 | bəli | R1, U1–U3-də Tessanın yeri, qeydiyyat və itmiş əşyalar |
| 13–16 | `p1_curly_{…}.png` | 13-Helpers (3-cü) | eyni 4 vəziyyət | 1024×1536 | bəli | R1, W1, idman və klub dərsləri |

### Paket 3 — Məkanlar (12)
| # | Fayl | İstinad (yalnız üslub) | Kompozisiya | Ölçü | Şəffaf | Harada işlənir |
|---|---|---|---|---|---|---|
| 1 | `p3_course_lounge.png` | 16-Hotel, 17-Bus-stop | masa səhnəsi: ön zolaq boş | 1024×1536 | xeyr | **L1 pilotu (U1.d4)**, U1.d7 |
| 2 | `p3_course_foyer.png` | eyni | ayaqüstə: aşağı 25% boş | eyni | xeyr | U1.d2, U2.d5, U2.d8 |
| 3 | `p3_classroom.png` | eyni | masa səhnəsi | eyni | xeyr | U2.d3a, U2.d5_2 |
| 4 | `p3_cafe_counter.png` | eyni | piştaxta önündə: aşağı 30% boş | eyni | xeyr | U6.d8, U6.exam, U1.d5 |
| 5 | `p3_baku_street.png` | eyni | ayaqüstə | eyni | xeyr | U1.d1, U1.d6 (mətndə küçədirsə) |
| 6 | `p3_office.png` | eyni | masa səhnəsi | eyni | xeyr | U2.d6, U2.d6_2 |
| 7 | `p3_sports_club.png` | eyni | ayaqüstə | eyni | xeyr | U2.d7a, U2.d7a_2, U2.d7b |
| 8 | `p3_language_club.png` | eyni | masa səhnəsi | eyni | xeyr | U3.d1, U3.d1_2, U3.d2b |
| 9 | `p3_hostel_night.png` | eyni | ayaqüstə | eyni | xeyr | U3 hostel dərsləri |
| 10 | `p3_living_room.png` | eyni | masa və ya divan önü | eyni | xeyr | U4 ailə dərsləri |
| 11 | `p3_lost_found.png` | eyni | piştaxta önündə | eyni | xeyr | U5.d5 |
| 12 | `p3_market.png` | eyni | ayaqüstə | eyni | xeyr | U6.d3 |

### Paket 2 — Masa arxasında, əllər masada (7)
| # | Fayl | İstinad | Poza | Ölçü | Şəffaf | Harada işlənir |
|---|---|---|---|---|---|---|
| 1 | `p2_cafeman_table.png` | Paket 1 #1 + 13-Helpers | oturur, qollar irəli, ovuclar masada, neytral | 1024×1536 | bəli | L1 |
| 2 | `p2_bun_table.png` | Paket 1 #5 | eyni | eyni | bəli | L1, kafe masası |
| 3 | `p2_glasses_table.png` | Paket 1 #9 | eyni | eyni | bəli | masa səhnələri |
| 4 | `p2_curly_table.png` | Paket 1 #13 | eyni | eyni | bəli | masa səhnələri |
| 5 | `p2_ilora_table.png` | 01-Ilora-neutral | eyni | eyni | bəli | L1, masa səhnələri |
| 6 | `p2_lamir_table.png` | 05-Lamir-neutral | eyni | eyni | bəli | masa səhnələri |
| 7 | `p2_tessa_table.png` | 09-Tessa-neutral | eyni | eyni | bəli | masa səhnələri (U4-dən) |

### Paket 4 — Ön plan mebeli (5, ehtiyaca görə)
| # | Fayl | Nə | Ölçü | Şəffaf | Harada |
|---|---|---|---|---|---|
| 1 | `p4_round_table.png` | dairəvi masanın yaxın yarısı | 1536×512 | bəli | L1, əgər SVG masa kifayət etməsə (sahib: SVG yaxşı alınsa, bu lazım deyil) |
| 2 | `p4_cafe_counter.png` | kafe piştaxtasının önü | eyni | bəli | P3-4 ilə |
| 3 | `p4_reception_desk.png` | qeydiyyat masasının önü | eyni | bəli | P3-2, otel |
| 4 | `p4_kitchen_table.png` | mətbəx masasının kənarı | eyni | bəli | mətbəx |
| 5 | `p4_bus_rail.png` | dayanacaq məhəccəri | eyni | bəli | avtobus dayanacağı |

### Paket 5 — Əşya kitabxanası (ehtiyaca görə; mövcud əşyalar inventarlaşdırılıb)
**İndi var** (HD vərəqlərdə: `20-Props.png`, `props_coffee.webp`, `props_paper.webp`, `props_table.webp`): çay fincanı, çaydan, çətir, bel çantası, açarlar, telefon, bloknot, pendir, ad kartı, tort, qələm, kitab (2), yapışqan kağız, bilet, xəritə, masa kartı, cırıq vərəq, boş kart, zərf, sancaq, qəhvə, südlü qəhvə, süd qabı, qənd qabı, su stəkanı, kruassan. Tətbiqdə (`assets/screens`) hazırda 5 əşya var: `tea_cup`, `water_glass`, `backpack`, `note_torn`, `sticky_note`.
**Çatışmır** (640 xəritədə adı keçənlər, `VIZUAL_XERITE_640.csv` “Yeni şəkil ehtiyacı” sütunu): pul kisəsi, əl çantası, pasport, sənəd qovluğu, şarj cihazı, noutbuk, boş boşqab, şorba kasası, sendviç, salat, meyvə dəsti, ayaqqabı, palto (13). “Ailə şəkilləri” ayrıca qərardır: şəklin içində adamlar olur, ailə personajları əvvəl müəyyənləşməlidir. Xəritədə daha az keçən iş əşyaları, avtobus, nənə, şəhərin görməli yerləri və klubun divar xəritəsi həmin dərslərə çatanda mətnə görə dəqiqləşir.

| # | Fayl | Nə | Ölçü | Şəffaf | Harada (xəritə) |
|---|---|---|---|---|---|
| 1 | `p5_wallet.png` | pul kisəsi | 1024×1024 | bəli | U5 (İloranın pul kisəsi) |
| 2 | `p5_handbag.png` | əl çantası | eyni | bəli | U5 əşyalar |
| 3 | `p5_passport.png` | pasport (üzündə yazı yoxdur) | eyni | bəli | U2 hava limanı, U5 |
| 4 | `p5_folder.png` | sənəd qovluğu | eyni | bəli | qeydiyyat, ofis |
| 5 | `p5_charger.png` | şarj cihazı | eyni | bəli | U5 |
| 6 | `p5_laptop.png` | noutbuk (ekran boş) | eyni | bəli | ofis, kurs |
| 7 | `p5_plate.png` | boş boşqab | eyni | bəli | kafe, mətbəx |
| 8 | `p5_soup.png` | şorba kasası | eyni | bəli | U6 yemək |
| 9 | `p5_sandwich.png` | sendviç boşqabda | eyni | bəli | U6 yemək |
| 10 | `p5_salad.png` | salat kasası | eyni | bəli | U6 yemək |
| 11 | `p5_fruit.png` | meyvə dəsti (alma, banan, portağal) | eyni | bəli | U6 bazar |
| 12 | `p5_shoes.png` | bir cüt ayaqqabı | eyni | bəli | U5/U6 |
| 13 | `p5_coat.png` | asılqanda palto | eyni | bəli | U5/U6 |

---

## Paket 1 — HD köməkçilər (16 şəkil)

Səbəb: kafe işçisi, topuzlu qadın, eynəkli qadın və buruq saçlı oğlan yalnız 4×2 vərəqdə var (hər biri ~420 px). Böyük telefonda böyüdüləndə 1,84–2,07 px/pt-yə düşürlər (ölçülüb). İlora, Lamir və Tessa artıq HD-dir.

```
IMPORTANT: Generate ALL 16 images below, one after another, each as a SEPARATE image (Prompt 1 … Prompt 16). Do not ask questions and do not stop after the first image. If you must stop, tell me the number of the last finished image.

Attach: 13-Helpers.png (the 4 helper characters) and 01-Ilora-neutral.png (framing reference only).

[paste the CHARACTER BIBLE here]

These are HIGH-RESOLUTION single-character assets for BilTalk, an English-learning app for adults.
Rules for EVERY image:
- ONE character per image, tall portrait canvas 2:3, the biggest size you can make (1024×1536 or larger).
- Framing EXACTLY like 01-Ilora-neutral.png: from the waist up, centered, facing the viewer at eye level, head in the upper third, the same empty space above the head, the bottom edge of the body at the bottom edge of the canvas. Same scale in all 16 images, so states can be swapped without the body jumping.
- Transparent background. Light from the upper left.

Prompt 1. CAFE WORKER, neutral friendly face, mouth closed, arms relaxed.
Prompt 2. CAFE WORKER, EXACTLY the same pose and framing as Prompt 1 — only the mouth half open mid-word. Nothing else changes.
Prompt 3. CAFE WORKER, listening: head slightly tilted, attentive eyes, mouth closed, same framing.
Prompt 4. CAFE WORKER, warm smile, same framing.
Prompt 5. WOMAN WITH A BUN, neutral friendly face, mouth closed, arms relaxed.
Prompt 6. WOMAN WITH A BUN, EXACTLY the same pose and framing as Prompt 5 — only the mouth half open mid-word.
Prompt 7. WOMAN WITH A BUN, listening: head slightly tilted, mouth closed.
Prompt 8. WOMAN WITH A BUN, warm smile.
Prompt 9. WOMAN WITH GLASSES, neutral friendly face, mouth closed, arms relaxed.
Prompt 10. WOMAN WITH GLASSES, EXACTLY the same pose and framing as Prompt 9 — only the mouth half open mid-word.
Prompt 11. WOMAN WITH GLASSES, listening: head slightly tilted, mouth closed.
Prompt 12. WOMAN WITH GLASSES, warm smile.
Prompt 13. YOUNG MAN WITH CURLY HAIR, neutral friendly face, mouth closed, arms relaxed.
Prompt 14. YOUNG MAN WITH CURLY HAIR, EXACTLY the same pose and framing as Prompt 13 — only the mouth half open mid-word.
Prompt 15. YOUNG MAN WITH CURLY HAIR, listening: head slightly tilted, mouth closed.
Prompt 16. YOUNG MAN WITH CURLY HAIR, warm smile.
```

---

## Paket 3 — Məkanlar (12 fon). Hər məkanın öz rəngi, işığı və baxış bucağı olsun

Səbəb: mövcud 8 fonun hamısı eyni şaftalı rəngdə və eyni düz bucaqda çəkilib, əksəriyyətində eyni tağlı pəncərə və bitki var. Yeni fonlar eyni üslubda olmalıdır, amma **eyni otaq kimi görünməməlidir**. Aşağıdakı boş zolaq hər fonun öz kompozisiyasına görə yazılıb, ümumi qayda deyil (Codex, sahib təsdiqi 17 Dek).

```
Generate ALL 12 images below, each as a SEPARATE image, in order. Do not stop after the first image.

Attach: 16-Hotel.png and 17-Bus-stop.png as STYLE references only (line weight, flat shading, level of detail, eye-level camera). Do NOT copy their colours, arched windows, potted plants or composition: every place below must look like a DIFFERENT place with its OWN colour palette and light.

Rules for EVERY image:
- Background scene for a mobile app, tall portrait 2:3, the biggest size you can make. Flat 2D illustration style like the references.
- CAMERA: at the eye level of an adult, looking straight into the place, with the horizon at the SAME height as in 16-Hotel.png (characters drawn at eye level will be placed in front). A view slightly from the left or right is allowed, still at eye level. Never a high, low or tilted camera.
- NO people, NO animals, NO human figures in pictures, posters or screens. NO text, letters, numbers, logos, flags, maps, signs with writing, or watermark. Screens and papers are blank.
- Each prompt says how much of the bottom must stay open (floor only, no objects in the lower middle) — the app places characters and sometimes a foreground table there. Follow that number for each image.
- Light direction and time of day exactly as written. Use the palette written for each place.
- Only Baku may appear as a city (the Flame Towers may be seen through a window or far away only when the prompt says so). No other city or country symbols.

Prompt 1. LANGUAGE COURSE LOUNGE (break room) with a SMALL CAFE CORNER: a short wooden cafe counter with a coffee machine, cups and a small pastry glass case against the back wall at the right (a cafe worker can believably work there), a soft sofa and a bookshelf at the left, plants and a window with soft afternoon daylight. Palette: sage green, cream and warm wood. Bottom 40% open floor (a round table will be placed in front).
Prompt 2. LANGUAGE COURSE REGISTRATION FOYER: a long registration desk against the back wall with blank cards and a blank laptop, a glass entrance door at the right edge, morning. Palette: cool light blue and white, crisp morning light from the right. Bottom 25% open floor.
Prompt 3. CLASSROOM: a blank whiteboard on the back wall, a few small desks along the left and right walls only, a big window with bright midday light. Palette: pale yellow and light grey. Bottom 40% open floor.
Prompt 4. CAFE COUNTER AND TILL: a counter along the back wall with a coffee machine and a pastry display (no labels), blank menu boards above it. Palette: dark teal and warm wood, cosy evening lamps. Bottom 30% open floor.
Prompt 5. BAKU STREET IN THE MORNING: a wide empty pavement in front, old stone buildings with balconies at the back, small trees at the edges, the Flame Towers far away, long soft shadows. Palette: honey stone and sky blue, low morning sun from the left. Bottom 25% open pavement.
Prompt 6. SMALL OFFICE: two desks with blank monitors against the back wall, a printer and a big plant at the edges, a glass wall to a corridor. Palette: cool grey-blue with one warm accent, even daylight. Bottom 40% open floor.
Prompt 7. SPORTS CLUB: lockers along the right wall (blank, no numbers), exercise mats and dumbbells rolled up against the back wall, big windows. Palette: fresh green, white and light wood, bright daylight. Bottom 25% open floor.
Prompt 8. LANGUAGE CLUB EVENING: shelves with books and blank posters on the back wall, small round tables at the left and right edges, string lights. Palette: deep indigo with warm yellow lights, evening. Bottom 40% open floor.
Prompt 9. HOSTEL COMMON ROOM AT NIGHT: a bunk bed visible through an open door at the back, backpacks and a lamp along the walls. Palette: dark blue night with warm orange lamp light. Bottom 25% open floor.
Prompt 10. FAMILY LIVING ROOM: a sofa against the back wall, abstract paintings (no people), a lamp and a plant at the edges, evening. Palette: terracotta and cream, warm lamp light. Bottom 35% open floor.
Prompt 11. LOST-AND-FOUND DESK: a desk with a bell against the back wall, shelves behind it with umbrellas, bags, phones and keys (no labels), neutral indoor light. Palette: light grey and mustard. Bottom 30% open floor.
Prompt 12. MARKET STALL OUTDOORS, NO VENDOR: fruit and vegetables in crates under an awning at the back, nobody at the stall, sunny midday. Palette: bright orange, red and leaf green. Bottom 25% open ground.
```

---

## Paket 2 — Masa arxasında oturan pozalar (7 şəkil): əllər masaya təbii toxunsun

Səbəb: L1-də masa belləri örtür, amma əllər masanın kənarında görünmür. Bu pozalarda qollar irəli uzanır, ovuclar masanın səthindədir. Masanı biz çəkirik, ona görə şəkildə masa olmamalıdır.

**Gəldi və qəbul olundu (17 Dek).** Yoxlama nəticələri:
- 7 şəklin 6-sında əllər və barmaqlar görünür.
- bun, curly və glasses-də barmaqlar kənardan bir az yuxarıda bitir.
- cafeman və ilora-da barmaq ucları kənara dəyir; lamir-də 1–2 px kəsilir.
- Masanın kənarı bu xətti örtür, ona görə hamısı istifadə olunur.
- Yalnız **tessa**-da barmaqlar kənardan çıxıb. Tessa U4-də lazım olanda yalnız onu yenidən çəkdirmək olar (aşağıda “Tessa təkrarı”).
- Baş P1 neytral pozası ilə piksel-piksel eynidir. Ona görə “Thanks!” ağzı ayrıca poza deyil, eyni şəklin üstünə qoyulan kiçik qatdır (`scripts/build-table-art.py`).

**Gələcək sifarişlər üçün qayda (sahib, 17 Dek):**
- Əllər, biləklər və barmaqlar **tam görünür**, masanın üstünə qoyula bilər.
- Barmaq ucları kətanın alt kənarından ən azı 2% (~30 px) yuxarıda bitir.
- Əlavə pozalar (tam boy ayaqüstə, tam boy oturaq, əşya alan, əşya verən) yalnız real tapşırıq tələb edəndə sifariş olunur.

```
Generate ALL 7 images below, each as a SEPARATE image, in order. Do not stop after the first image.

Attach: 13-Helpers.png, 01-Ilora-neutral.png, 05-Lamir-neutral.png, 09-Tessa-neutral.png and the 4 helper NEUTRAL images from the previous batch (Prompt 1, 5, 9, 13).

[paste the CHARACTER BIBLE here]

Same style, framing and scale as the neutral reference of each character (waist up, 2:3, transparent background, eye level).
The character sits at a table that is NOT drawn: both forearms rest forward and slightly down, as if on a tabletop at the level of the bottom edge of the canvas; the hands are relaxed, palms down, hands, wrists and ALL fingers fully visible, fingertips ending about 30 px above the bottom edge of the canvas (nothing cut). Shoulders relaxed, slightly leaning forward. The head, face, hair and clothes stay EXACTLY as in the character's neutral image (same head position and size), so the head does not jump when we switch images. Neutral friendly face, mouth closed — no emotion (the app must not give away who says what).

Prompt 1. CAFE WORKER, hands on the table.
Prompt 2. WOMAN WITH A BUN, hands on the table.
Prompt 3. WOMAN WITH GLASSES, hands on the table.
Prompt 4. YOUNG MAN WITH CURLY HAIR, hands on the table.
Prompt 5. ILORA, hands on the table.
Prompt 6. LAMIR, hands on the table.
Prompt 7. TESSA, hands on the table.
```

Qeyd: üzlər neytraldır. Kədərli və ya yorğun poza cavabı dinləmədən göstərərdi (AGENTS 21). Belə pozalar yalnız cavabdan sonrakı reaksiya üçün, ayrıca təsdiqlə istənə bilər.

---

## Paket 4 — Ön plan mebeli (5 şəkil, şəffaf fon, ehtiyaca görə)

L1-də dairəvi masa kodla (SVG) çəkilir. Sahib: SVG masa təbii alınsa, şəkil məcburi deyil. Bu paket yalnız SVG kifayət etməyən yerlər üçündür.

```
Generate ALL 5 images, each SEPARATE, in order. Attach 16-Hotel.png as a style reference. Same flat 2D style, eye-level camera. Transparent background. NO people, NO text.
Each image is ONLY the front part of a piece of furniture, seen from the viewer's side at eye level, as wide as the canvas (landscape 3:1), so the app can place people behind it.
Prompt 1. The near half of a round wooden cafe table, warm wood with a fine natural grain, soft highlight on the top surface.
Prompt 2. A straight cafe counter front (dark teal panel with a wooden top).
Prompt 3. A reception desk front (light blue panel, white top).
Prompt 4. A long kitchen table edge (light wood) with a little of its top surface visible.
Prompt 5. A waist-high metal railing with a wooden top rail at a bus stop, seen from the front (people stand behind it facing us).
```

---

## Paket 5 — Əşyalar (13 şəkil, şəffaf fon, ehtiyaca görə)

```
Generate ALL 13 images, each SEPARATE, in order. Attach 20-Props.png and props_table.webp as STYLE references (same outline, flat shading and colours). Square 1:1, transparent background, ONE object per image, centered, seen slightly from above like the references, soft shadow only under the object. NO text, letters, numbers, logos or brand marks.
Prompt 1. A brown leather wallet, closed.
Prompt 2. A woman's handbag, dark red, with a short handle.
Prompt 3. A closed passport with a plain dark cover (no writing, no emblem).
Prompt 4. A light blue document folder with a few blank papers sticking out.
Prompt 5. A white phone charger with its cable loosely coiled.
Prompt 6. An open laptop with a blank light screen.
Prompt 7. An empty white plate.
Prompt 8. A bowl of warm soup with a spoon.
Prompt 9. A sandwich on a small plate.
Prompt 10. A bowl of fresh salad.
Prompt 11. An apple, a banana and an orange together.
Prompt 12. A pair of brown casual shoes.
Prompt 13. A coat on a hanger.
```

---

## Nə soruşulmur və niyə

- Hər dərsə ayrıca fon **soruşulmur**. 85 dərs ~20 məkanı paylaşır, fərqi kamera kəsiyi, kompozisiya, personaj sayı, əşya və işıq verir (`VIZUAL_AUDIT_VE_PLAN.md` §5). Eyni məkanın içində fərq: başqa künc, gün vaxtı, personaj düzülüşü, əşya (məs. hostel: qəbul, otaq, mətbəx, dəhliz). Hostelin alt məkanları ayrıca fon tələb edərsə, həcmi ilə birlikdə ayrıca təklif olunacaq.
- Deaktiv personajın solğun nüsxəsi **soruşulmur**: skript neytral pozadan hazırlayır.
- Ağız hərəkəti, çay animasiyası: sonrakı mərhələ (iş siyahısında var).

---

## Tessa təkrarı — yalnız lazım olanda (U4 masa səhnəsi)

Delivered `p2_tessa_table.png` cuts her fingers at the bottom edge. Re-generate only this one, with the Paket 2 prompt above (same CHARACTER BIBLE, attach 09-Tessa-neutral.png and the delivered p2_tessa_table.png as the pose reference):

```
Re-draw p2_tessa_table.png exactly (same head, face, hair, clothes, pose, size and position — the head must not move by a single pixel), but raise both hands a little: hands, wrists and ALL fingers fully visible, palms down, fingertips ending about 30 px above the bottom edge of the canvas. Transparent background, 1024×1536.
```

