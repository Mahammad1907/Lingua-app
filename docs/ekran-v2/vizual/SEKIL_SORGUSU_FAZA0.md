# Sahibdən istənən 9 şəkil — prioritet sırası ilə (Faza 0, 18 Dek 2026)

Qərar: `docs/ekran-v2/SAHIB_QERARLARI_18DEK_FAZA0.md` §2 (N1–N8 və N10; N9 lazım deyil). Əvvəl S2-ni tamamlayanlar (1–3), sonra L1 (4), sonra R1 (5–9).

**Necə:** hər ChatGPT söhbətinin 1-ci mesajı aşağıdakı “Ümumi başlanğıc”dır (3 kanon vərəqi əlavə olunur). Sonra şəklin istinadlarını əlavə edib promptu olduğu kimi yapışdır. Hazır PNG-ni `docs/ekran-v2/vizual/chatgpt/yeni/` qovluğuna **cədvəldəki adla** at; Claude webp-ə çevirib ortaq kitabxanaya qoyur (`assets/art/...` tətbiqə girənlər, `images-remote/shared/` yüklənənlər). ChatGPT şəffaf fon verməsə: “plain flat light-grey background #E6E6E6” istə — Claude kəsir.

| # | Fayl adı | Harada | Ölçü | Nəyi bağlayır |
|---|---|---|---|---|
| 1 | `table_tessa.png` (N2) | S2 (Tessa masa arxasında); sonra S1 Tessa variantları | 1024×1536, şəffaf | S2-ni bağlayır: Tessa təbii oturur, əllər masada |
| 2 | `sugar_cube.png` (N10) | S2 (şəkər qatılanda düşən kub, hərəkəti animasiya) | 256×256, şəffaf | S2-dəki kodla çəkilmiş dənələri əvəz edir |
| 3 | `table_front_wood.png` (N1) | S2, S1, L1 (ortaq masa kənarı) | 1536×384, şəffaf (kənardan yuxarı) | S2, S1, L1-də kodla çəkilmiş masanı əvəz edir |
| 4 | `tray_plate.png` (N3) | L1 (öyrənənin boşqabı) | 1024×240, şəffaf | L1-də kodla çəkilmiş boşqab |
| 5 | `corkboard.png` (N4) | R1 (elan lövhəsi) | 1024×768, fon | R1 lövhəsi |
| 6 | `desk_top_wood.png` (N7) | R1 (“Cavabsız qalan”: masa üstü) | 1024×1024, fon | R1 masa üstü |
| 7 | `doorway_night.png` (N5) | R1 (qapı: gəlir / gedir) | 768×768, fon | R1 qapısı |
| 8 | `name_tag_blank.png` (N6) | R1 (ad kartı; ad yazısını kod qoyur) | 512×352, şəffaf | R1 ad kartı |
| 9 | `phone_frame.png` (N8) | R1 (telefon gövdəsi; mesajlar dinamik interfeys) | 1024×2048, şəffaf (ekran hissəsi də) | R1 telefon çərçivəsi |

**Vəziyyət (18 Dek 2026, axşam):** 10 PNG gəldi (dd5f38ad) və 4 göz qırpma şəkli (6b3ca190). Qoşulub: **N1** `table_front_wood` (L1, S1, S3, S2 — ortaq `TableFront`), **N3** `tray_plate` (L1), **N4** `corkboard`, **N5** `doorway_night`, **N6** `name_tag_blank`, **N7** `desk_top_wood`, **N8** `phone_frame` (R1), göz qırpma `p2_{cafeman,bun,glasses}_table_blink` (yalnız göz qatı). N2 `table_tessa`, N10 `sugar_cube` — S2 işi (ayrıca). Ölçülər: `MUVEQQETI_VIZUALLAR_18DEK.md` §8.

## Ümumi başlanğıc

Üç kanon vərəqi əlavə et (`docs/2d/ilora.png`, `docs/2d/lamir.png`, `docs/2d/tessa.png`) və aşağıdakı mətni olduğu kimi (SEKIL_PROMPTLARI.md §0 + HD qaydası; yeni mətn uydurulmayıb) yapışdır:
```
You will draw assets for BilTalk, an English-learning app for adults. The three attached sheets are the CANON characters: Ilora (silver-lavender bob, purple star hair clip, purple t-shirt with a white star, dark purple trousers), Lamir (brown quiff, orange hoodie with white drawstrings, purple t-shirt under it, dark trousers, blue sneakers) and Tessa (big dark curly hair, small orange star clip, purple-and-white varsity jacket, white top, dark trousers, orange sneakers).
Rules for EVERY image in this chat:
- Exactly the same flat 2D vector style as the reference sheets: clean shapes, soft cel shading, thin warm outline, same faces, hair, clothes and colours. Same proportions (adult young people, NOT babies). Slightly more grown-up and calm than the reference — friendly, tasteful, for adult learners.
- Palette: deep midnight navy, warm orange, lavender/purple, cream, soft white. Light from the upper left.
- NO text, letters, numbers, logos, flags or speech bubbles anywhere in the image. NO watermark.
- Transparent background unless the prompt says "background scene".
- Hands with five fingers, natural. Nothing scary, nothing romantic.
- These are HIGH-RESOLUTION assets: draw each image as large and sharp as you can; do not make small low-detail drawings.
Reply "OK" and wait for prompt 1.
```
**Şəffaflıq:** ChatGPT çox vaxt şəffaf fon vermir; onda “plain flat light-grey background #E6E6E6” istə və Claude `rembg` ilə kəsir (SEKIL_EHTIYACLARI.md §2-dəki qayda).
**Ad və yer:** fayl adı cədvəldə; mənbə PNG-ni `docs/ekran-v2/vizual/chatgpt/yeni/` qovluğuna at, Claude webp-ə çevirib §7-dəki kitabxanaya qoyur.

## 1. N2 → `table_tessa.png`

Qeyd: əvvəlki sənədlərdə bu şəklin adı `docs/ekran-v2/vizual/chatgpt/sehne/p2_tessa_table_final.png` idi (`build-ask-art.py` onu oxuyur). Hansı adla gəlsə də qəbul olunur.

Mövcud təsdiqlənmiş prompt (SEKIL_ANATOMIYA_AUDITI.md §2), eynilə:
Referanslar: `docs/ekran-v2/vizual/chatgpt/sehne/p2_tessa_table.png`, `docs/ekran-v2/vizual/chatgpt/sehne/p2_ilora_table.png`, `docs/ekran-v2/vizual/chatgpt/hd2/09-Tessa-neutral.png`.
```
Redraw the first reference image (Tessa at a table). Keep EXACTLY the same character: dark purple voluminous curly hair with the orange star hair clip, brown skin, simple dot eyes with small lashes, soft smile, purple varsity vest with orange star over white t-shirt. Same flat 2D storybook style, same outline weight and colours as references 1-3.
She must look like a young ADULT woman (about 28), not a girl: slightly longer face, narrower jaw, shoulders a bit wider, head a bit smaller relative to the body.
Both hands rest fully on an invisible table edge, five fingers on each hand clearly separated and visible, thumb included, completely inside the canvas with about 60 px of empty margin below the fingertips. Slim forearms with a visible wrist and the hand drawing from the Ilora reference (reference 2).
Canvas 1024x1536 px, portrait, character centred, same scale and head position as reference 1. Transparent background (PNG with alpha). No table, no props, no text, no shadow.
```
Eyni vaxtda S2 üçün ağız qatları (`B,A,E,O,F,smile,blink` yamaqları, ≈20 KB) yenidən qurulmalıdır: Tessa masa pozasının “ağız qatı” hazır olandan sonra `scripts/build-table-art.py` ilə (sahibin son Tessa şəkli gələndə). Qeyd: Tessa baş+poza dəstinin adult yenidən çəkilişi (`cut/tessa_*`, `talk/tessa/*`) ayrıca sahib qərarıdır (SEKIL_ANATOMIYA_AUDITI.md §3, prompt orada).
**N2b `table_lamir` (aşağı-orta, istəyə görə):** prompt SEKIL_ANATOMIYA_AUDITI.md §5-dədir (barmaqları 50 px yuxarı qaldır).

**Əlavə (eyni söhbətdə, 2-ci şəkil) → `table_tessa_talk.png`:** dodaq hərəkəti üçün eyni şəklin ağzı açıq variantı lazımdır (kafe işçisi `p1_cafeman_talk` kimi). Prompt:
```
Now the SAME image again, identical in every pixel except the mouth: mouth open in a relaxed speaking "ah" shape. Same canvas 1024x1536, same position, transparent background.
```

## 2. N10 → `sugar_cube.png`

```
Prompt N10. Prop, transparent background. ONE white sugar cube, slightly rounded edges, soft cel shading, flat 2D storybook style like the references, seen from a 3/4 angle. Canvas 256x256 px, transparent, no shadow, no text.
```

Qeyd: kub kodla çəkilmir; şəkil gəlib qabdan fincana düşmə hərəkəti animasiya ilə qurulur. Ölçü kiçikdir (≈3 KB, yüklənən U6 şəkli).

## 3. N1 → `table_front_wood.png`

Referanslar (əlavə et): `docs/ekran-v2/vizual/chatgpt/sehne/p2_ilora_table.png` (əllərin masa kənarında dayandığı yer), `docs/ekran-v2/vizual/chatgpt/bg_cafe_table.webp` (kafe masası), `assets/screens/l1/tea_cup.webp` (xətt qalınlığı).
```
Prompt N1. Prop, transparent background. The NEAR EDGE of a wide round wooden table seen from the sitting person's side, slightly from above: a very gently curved top edge (like the front edge of a large round table), the warm wood surface with soft grain filling the canvas from that edge down to the bottom, a thin darker rim line along the edge. Same flat 2D storybook style, outline weight and soft cel shading as the references; warm medium-brown wood that matches the cafe and the course lounge backgrounds. Nothing on the table. Fully transparent above the edge. Canvas 1536x384 px, landscape 4:1, no text, no people, no cups, no shadow outside the table.
```
Qəbul: kənarın yuxarı qövsü simmetrikdir və sol-sağ kənara çatır (kod kəsir); əllərin dayanacağı xətt aydındır.

## 4. N3 → `tray_plate.png`

Referanslar: `assets/screens/l1/tea_cup.webp` (nəlbəki üslubu, bənövşəyi haşiyə), `docs/ekran-v2/vizual/chatgpt/props_coffee.webp` (çini, rəng).
```
Prompt N3. Prop, transparent background. One empty round serving plate seen from a low front angle so that it is a flat wide oval (about 4.3 times wider than tall): cream porcelain with a thin lavender rim, soft cel shading, same flat 2D storybook style and outline weight as the references. EMPTY, nothing on it, no shadow on the ground, no text. Canvas 1024x240 px, transparent background.
```
Qəbul: oval nisbət 4:1 – 4,5:1; boş; çay fincanı üstünə oturur (kod yerləşdirir, təmas kölgəsini çəkir).

## 5. N4 → `corkboard.png`

Referanslar: `assets/screens/r1/bg_party_room.webp` (rəng), `docs/ekran-v2/vizual/chatgpt/props_paper.webp` (kağız qeydləri üslubu).
```
Prompt N4. Background scene. A clean cork notice board seen straight on, filling the whole canvas, with a thin warm-brown wooden frame visible along the top edge only; fine light-brown cork texture, soft cel shading, same flat 2D storybook style as the references. COMPLETELY EMPTY: no papers, no pins, no notes, no text. Canvas 1024x768 px, landscape 4:3.
```

## 6. N7 → `desk_top_wood.png`

```
Prompt N7. Background scene, square. A wooden desk surface seen from straight above: warm medium-brown wood, fine grain, soft cel shading, a gentle light from the upper left, same flat 2D storybook style as the references. COMPLETELY EMPTY desk: no objects, no phone, no text. Canvas 1024x1024 px.
```

## 7. N5 → `doorway_night.png`

```
Prompt N5. Background scene, square. The inside of a small house seen from the hallway: an open front door in the centre, beyond it a dark-blue winter night with light snow falling and a faint warm porch light; wooden door frame, a bit of warm hallway wall on both sides, floor at the bottom. The centre of the doorway is open and empty so that a character can be placed in front of it later. Same flat 2D storybook style as the references, palette: deep midnight navy, soft white snow, warm orange light. No people, no text. Canvas 768x768 px, 1:1.
```
Qeyd: “gəlir” və “gedir” eyni şəkildir; kod işıq səviyyəsini dəyişir (indi `doorOut`).

## 8. N6 → `name_tag_blank.png`

```
Prompt N6. Prop, transparent background. One blank adhesive name tag: a white rounded-rectangle sticker with a solid red band across its top and a completely empty white area below, a very soft shadow, same flat 2D storybook style and outline weight as the references. NO text, no letters, no logo. Canvas 512x352 px, transparent.
```

## 9. N8 → `phone_frame.png`

Referans: `docs/ekran-v2/vizual/cut/phone.webp` (telefonun üslubu).
```
Prompt N8. Prop, transparent background. A modern smartphone seen straight from the front, dark navy body with a slim bezel and rounded corners, the whole screen area FULLY TRANSPARENT (empty, so that an interface can be shown through it), no buttons visible, same flat 2D storybook style and outline weight as the references. NO text, no logo, no reflections. Canvas 1024x2048 px, portrait 1:2, transparent background.
```

Qeyd (sahib qərarı): telefonun içindəki mesajlar şəkil deyil, dinamik interfeysdir; şəkil yalnız gövdədir, ekran hissəsi tam şəffaf.

## W1 fotoları (sonrakı mərhələ, Faza 6/7)

15 foto: siyahı və promptun quruluşu `MUVEQQETI_VIZUALLAR_18DEK.md` §5. Qərar: U1–U4 tətbiqin içində, U5–U6 yüklənən. Hazırda 13-ü U4 (tətbiqə), 2-si U5 (yüklənən).

**Həcm ölçüsü (18 Dek, ölçüldü):** foto 960×540 webp (q 80, `build-table-art.py` ilə eyni üsul). Hələ foto olmadığı üçün eyni üslublu 6 mövcud səhnə (`sehne/p3_*`) bu ölçüyə salınıb ölçüldü: **25–60 KB**, əksəriyyəti 25–35 KB (kafe 27, otaq 25, sinif 25, ofis 35, bazar 46, küçə 60). Tətbiqə gələcək: 13 × 25–45 KB ≈ **0,33–0,59 MB**; yüklənən U5: 2 × ≈ 50–90 KB. Həqiqi rəqəm fotolar gələndə ölçülüb bildiriləcək.

## Əlavə (18 Dek): göz qırpma şəkilləri — 4 şəkil

**Niyə lazımdır (yoxlanıb):** canlılıq qərarı — personaj təbii göz qırpır, göz kodla çəkilmir. İlora və Lamir masa pozalarında qırpma qatı var (onların danışan üzündən). Tessanın mövcud `chatgpt/agiz/21-Tessa-blink.png` şəkli **yeni masa pozasına uyğun gəlmir**: başqa rəsmdir (ayaq üstə poza, daha gənc üz nisbəti, göz və kirpik forması/miqyası fərqli) — yamaq kimi qoyulsa üz sıçrayar. Kafe işçisi, Nora (`bun`) və eynəkli qadın (`glasses`) üçün mövcud materiallarda (`sehne/p1_*_{neutral,talk,listen,smile}`, `p2_*_table`) gözü yumulu variant **yoxdur**. Hər şəkildən yalnız göz sahəsi kəsilib qat olur (ağız qatı kimi); qalan piksellər eyni olmalıdır, yoxsa üz, saç, geyim sıçrayar.

**Necə:** eyni ChatGPT söhbətində (və ya yeni söhbətdə həmin şəkli əlavə edib) aşağıdakı promptu yapışdır. Hər biri üçün **istinad şəkli = cədvəldəki mənbə şəkil** (əlavə et).

```
Now the SAME image again, identical in every pixel except the eyes: both eyes gently closed in a natural, relaxed blink — the upper eyelid lowered to a soft curved line with the same lashes, no squint, no smile change, eyebrows unchanged. Same canvas size, same position, same transparent background, no other change.
```

| # | Fayl adı (yükləmə: `docs/ekran-v2/vizual/chatgpt/yeni/`) | İstinad (mənbə şəkil) | Ölçü | Harada |
|---|---|---|---|---|
| 11 | `table_tessa_blink.png` | `docs/ekran-v2/vizual/chatgpt/yeni/table_tessa.png` | 1024×1536, şəffaf | S2 (Tessa) |
| 12 | `p2_cafeman_table_blink.png` | `docs/ekran-v2/vizual/chatgpt/sehne/p2_cafeman_table.png` | 1024×1536, şəffaf | S3, L1 (kafe işçisi) |
| 13 | `p2_bun_table_blink.png` | `docs/ekran-v2/vizual/chatgpt/sehne/p2_bun_table.png` | 1024×1536, şəffaf | L1 (Nora) |
| 14 | `p2_glasses_table_blink.png` | `docs/ekran-v2/vizual/chatgpt/sehne/p2_glasses_table.png` | 1024×1536, şəffaf | S1 təkrarı (ofis həmkarı) |

Qəbul: Claude iki şəklin fərqini ölçür — fərq yalnız göz sahəsində olmalıdır (Tessanın danışan şəklində olduğu kimi: yalnız ağız, 109×58 px). Fərq başqa yerdədirsə, şəkil təkrar istənir. Həcm: hər qat ≈ 1–3 KB (ölçüləcək).
Lazım deyil: R1 lövhəsindəki qonaq kartları və W1 dairəvi üzləri (statik kart/avatar, danışmır).

## Əlavə 2 (18 Dek): Tessanın masa pozası yenidən — 3 şəkil

**Niyə lazımdır (ölçülüb):** `table_tessa.png`-də ətək əllərin arasında düz xətlə kəsilib (sətir 634), barmaq ucları 672-də, altı boşdur. S2-də masa kənarı əllərin altından keçəndə əllərin arasında bu düz kəsik görünür (qayda 24/25: heç nə düz kəsilmiş görünməməlidir). İlora pozası (`table_ilora`) şəklin alt kənarına qədər davam edir — Tessa da elə olmalıdır. Müvəqqəti: şəkil barmaq uclarının altından kəsilib (boşluq yoxdur), amma ətəyin kəsiyi əllərin arasında hələ qalır — "Müvəqqəti həllər" siyahısındadır.

**İstinad şəkilləri:** `docs/ekran-v2/vizual/chatgpt/yeni/table_tessa.png` (eyni poza, üz, geyim) və `docs/ekran-v2/vizual/chatgpt/sehne/table_ilora.png` (bədən alt kənara qədər necə davam edir).

```
Redraw the attached Tessa table pose: the SAME character, face, hair, clothes, colours, pose, hand position and drawing style, the same 1024x1536 canvas and the same position on it. Only change: the body is NOT cut off — her torso and skirt continue naturally downward between and behind her hands all the way to the bottom edge of the canvas, exactly like the second reference (the girl at the table), as if she sits behind a table whose edge will be placed just under her fingertips. Hands rest flat and relaxed, fingers fully visible, nothing floating. Transparent background, no table, no shadow on the ground.
```

Sonra eyni söhbətdə daha iki şəkil (eyni kətan, hər piksel eyni):
```
Now the SAME image again, identical in every pixel except the mouth: mouth slightly open as if speaking. Same canvas, same position, transparent background, no other change.
```
```
Now the SAME image again, identical in every pixel except the eyes: both eyes gently closed in a natural, relaxed blink. Same canvas, same position, transparent background, no other change.
```

| # | Fayl adı (yükləmə: `docs/ekran-v2/vizual/chatgpt/yeni/`) | Ölçü |
|---|---|---|
| 15 | `table_tessa.png` (köhnəni əvəz edir) | 1024×1536, şəffaf |
| 16 | `table_tessa_talk.png` | 1024×1536, şəffaf |
| 17 | `table_tessa_blink.png` (köhnəni əvəz edir) | 1024×1536, şəffaf |

Qəbul: Claude danışan və qırpan şəklin fərqini ölçür (yalnız ağız / yalnız göz), və S2-də əllərin masada oturduğunu, ətəyin kəsilmədiyini ekran şəklində yoxlayır. Həcm dəyişmir (uzaqdan yüklənir, ≈ 45 KB).

## Əlavə 3 (18 Dek): dinləmə pozası — mövcud material yararsızdır

**Ölçülüb (512 px-də orta |fərq|, neytral ilə):** mövcud `sehne/p1_{cafeman,bun,glasses,curly}_listen.png` şəkillərində baş bütöv yenidən çəkilib (baş 13.8–23.6, bədən 2.95–7.69; müqayisə üçün talk/smile: baş 0.5–1.9, bədən 0). Qat kimi qoyulsa üz, saç və bədən sıçrayar — ona görə qoşulmayıb. İlora, Lamir, Tessa üçün dinləmə materialı ümumiyyətlə yoxdur. Müqayisə: `docs/ekran-v2/hesabat-18dek-3/ekranlar/dinleme_pozasi_neytral_listen_ferq.webp`.

**Prompt (hər biri üçün istinad = cədvəldəki mənbə şəkil):**
```
Now the SAME image again, identical in every pixel except the face expression: a calm, attentive listening expression — eyes looking slightly toward the speaker, eyebrows a little raised, mouth closed in a soft neutral line. Head, hair, ears, outline, body and clothes must stay exactly the same, same canvas size and position, transparent background, no other change.
```

| # | Fayl adı (yükləmə: `docs/ekran-v2/vizual/chatgpt/yeni/`) | İstinad | Harada |
|---|---|---|---|
| 18 | `table_tessa_listen.png` | `yeni/table_tessa.png` (yeni, f8960b9) | S2 |
| 19 | `p2_ilora_table_listen.png` | `sehne/p2_ilora_table.png` | S1, S2, L1 |
| 20 | `p2_lamir_table_listen.png` | `sehne/p2_lamir_table.png` | S1, L1 |
| 21 | `p2_cafeman_table_listen.png` | `sehne/p2_cafeman_table.png` | S1, S3 |
| 22 | `p2_bun_table_listen.png` | `sehne/p2_bun_table.png` | L1, S3 |
| 23 | `p2_glasses_table_listen.png` | `sehne/p2_glasses_table.png` | S1 |

Qəbul: fərq yalnız üz sahəsində olmalıdır (göz, qaş, ağız). Həcm: hər qat ≈ 2–4 KB. Qeyd: yadların `p1_*_smile` şəkilləri qat kimi yararlıdır (bədən fərqi 0); L1 reaksiyasına qoşulması sahibin qərarıdır.

## Əlavə 4 (Faza 1, 18 Dek): salat və sendviç — 2 şəkil (L1.hazirla, `u6d5_c08`)

**Niyə:** `u6d5_c08`-də öyrənən piştaxtadakı 4 şeydən (salat, sendviç, çay, su) eşitdiyini siniyə qoyur. Çay və su var (`assets/screens/l1/tea_cup.webp`, `water_glass.webp`). Salat və sendviç şəkli heç yerdə yoxdur (`assets`, `images-remote`, `vizual/cut`, `chatgpt` yoxlanıldı). Kodla çəkilmir (qayda 24). Sahib təsdiqi: 18 Dek 2026.

**İstinadlar (əlavə et):** `assets/screens/l1/tea_cup.webp` (nəlbəki, xətt qalınlığı, işıq), `docs/ekran-v2/vizual/chatgpt/props_table.webp` (pendirli boşqab — çini və yemək üslubu), `docs/ekran-v2/vizual/chatgpt/props_coffee.webp` (rəng).

“Ümumi başlanğıc”dan sonra, eyni söhbətdə:
```
Prompt F1. Prop, transparent background. ONE small fresh green salad in a round cream porcelain bowl with a thin lavender rim (the same porcelain as the attached cup and saucer): green leaves, a few cherry tomato halves and cucumber slices, seen from a slight 3/4 front angle like the attached cup, so the bowl's front and a little of the inside show. Same flat 2D storybook style, thin warm outline and soft cel shading as the references, light from the upper left. Sized so it reads at the same scale as the attached tea cup. Nothing else: no fork, no table, no tray, no shadow on the ground, no text. Canvas 1024x1024 px, the bowl centred and filling about 80% of the width, transparent background.
```
```
Prompt F2. Prop, transparent background. ONE sandwich cut in two triangles on a small round cream porcelain plate with a thin lavender rim (the same plate style as the salad bowl): light bread, a lettuce leaf, a slice of cheese and tomato visible at the cut, the two halves leaning on each other, seen from the same slight 3/4 front angle and the same scale as the salad bowl. Same flat 2D storybook style, outline and cel shading, light from the upper left. Nothing else: no table, no tray, no napkin, no shadow on the ground, no text. Canvas 1024x1024 px, the plate centred and filling about 80% of the width, transparent background.
```

| # | Fayl adı (yükləmə: `docs/ekran-v2/vizual/chatgpt/yeni/`) | Ölçü | Hara gedir |
|---|---|---|---|
| 24 | `salad_bowl.png` | 1024×1024, şəffaf | `images-remote/shared/salad_bowl.webp` (U6, yüklənir) |
| 25 | `sandwich_plate.png` | 1024×1024, şəffaf | `images-remote/shared/sandwich_plate.webp` (U6, yüklənir) |

Qəbul: Claude kəsir (kənar boşluq 0), 320 px enə salır, WebP; hər biri ≤ 20 KB (U6 yüklənən büdcəsi 300 KB içində). Piştaxtada çay fincanı və su stəkanı ilə yan-yana eyni miqyasda görünməli, siniyə və piştaxtaya oturmalıdır (təmas kölgəsini kod çəkir). Şəkil gələnə qədər ekran şəkilsiz işləyir: həmin yerdə “Şəkil yüklənmədi” yazısı və sözün adı, tapşırıq bloklanmır, XP itmir.
