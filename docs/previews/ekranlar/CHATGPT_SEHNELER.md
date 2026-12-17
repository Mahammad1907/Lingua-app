# ChatGPT üçün şəkil tapşırığı — səhnələr, HD köməkçilər, ön plan (17 dekabr 2026)

**Status: TƏKLİFDİR. Sahib təsdiq etməyincə ChatGPT-yə göndərilmir.** Plan və səbəblər: `docs/ekran-v2/vizual/audit/VIZUAL_AUDIT_VE_PLAN.md` §5–§6.
Üslub A (sahib, 17 Dek): indiki 2D illüstrasiya üslubu qalır, foto realizm yoxdur. Səhnələr təbii görünməlidir: işıq, kölgə, perspektiv, personajlar mühitin içində.

Necə istifadə olunur: aşağıdakı **ingiliscə** mətn bloklarını sıra ilə ChatGPT-yə yapışdır. Hər paketin öz “Attach” sətri var: orada adı çəkilən istinad şəkillərini əlavə et (hamısı `docs/ekran-v2/vizual/chatgpt/`-dadır). Gələn şəkilləri `docs/ekran-v2/vizual/chatgpt/sehne/` qovluğuna qoy. Claude hər şəkli ölçür, çərçivəni əvvəlkilərlə müqayisə edir (`YOXLAMA_HD2_HEREKET.md`-dəki kimi) və yalnız bundan sonra kəsib kiçildir.

Həcm hesabı (ölçülüb, WebP q80): fon 1024×1536 → 57–104 KB (ölçülmüş 6 fonun ortası ~73 KB), personaj 700 px hündürlük → 33–38 KB. Bu 4 paketin cəmi ~1,8 MB-dır, mövcud HD şəkillərdən hazırlananlar və deaktiv nüsxələrlə birlikdə ~2,9 MB (bax §6). Tətbiqə nə düşəcəyi ayrıca təsdiqlə qərarlaşır (AGENTS 16).

---

## Paket 1 — HD köməkçilər (16 şəkil). Ən vacibi: L1, R1 və W1-də böyük ekranda personajlar bulanıq olmasın

Səbəb: kafe işçisi, topuzlu qadın, eynəkli qadın və buruq saçlı oğlan yalnız 4×2 vərəqdə var (hər biri ~420 px). Böyük telefonda böyüdüləndə 1,84–2,07 px/pt-yə düşürlər (ölçülüb). İlora, Lamir, Tessa artıq HD-dir.

```
IMPORTANT: Generate ALL 16 images below, one after another, each as a SEPARATE image (Prompt 1 … Prompt 16). Do not ask questions and do not stop after the first image. If you must stop, tell me the number of the last finished image.

Attach: 13-Helpers.png (the 4 helper characters sheet — match every face, hair, clothes and colour on it EXACTLY) and 01-Ilora-neutral.png (framing reference only).

These are HIGH-RESOLUTION single-character assets for BilTalk, an English-learning app for adults.
Rules for EVERY image:
- Exactly the same flat 2D vector style, faces, hair, clothes and colours as the helper sheet. Adults, calm and friendly.
- ONE character per image, tall portrait canvas 2:3, the biggest size you can make (1024×1536 or larger).
- Framing EXACTLY like 01-Ilora-neutral.png: from the waist up, centered, facing the viewer at eye level, head in the upper third, the same empty space above the head, the bottom edge of the body at the bottom edge of the canvas. Same scale in all 16 images, so states can be swapped without the body jumping.
- Transparent background. NO text, letters, numbers, logos, flags, speech bubbles or watermark. Five fingers. Light from the upper left.

The four people are exactly the four on 13-Helpers.png: the CAFE WORKER (man with a short beard and a dark green apron), the WOMAN WITH A BUN (dark hair in a low bun, teal shirt), the WOMAN WITH GLASSES (round glasses, mustard cardigan — hair exactly as on the sheet) and the YOUNG MAN WITH CURLY HAIR (denim jacket). Do not change anyone's age, hair or clothes.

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

## Paket 2 — Masada oturan pozalar (7 şəkil): əllər masaya təbii toxunsun

Səbəb: L1 maketində masa belləri örtür, amma əllər masanın kənarında “gizlənir” (sahibin 3-cü bəndi: “kişinin əllərinin masaya təbii oturması”). Bu pozalarda qollar irəli uzanır, ovuclar masanın səthindədir. Masanı biz çəkirik, ona görə şəkildə masa olmamalıdır.

```
Generate ALL 7 images below, each as a SEPARATE image, in order. Do not stop after the first image.

Attach: 13-Helpers.png, the Ilora, Lamir and Tessa sheets, and the neutral image of each character (01-Ilora-neutral.png, 05-Lamir-neutral.png, 09-Tessa-neutral.png and the 4 helper neutral images from the previous batch).

Same rules, style, framing and scale as the previous 16 images (waist up, 2:3, transparent background, eye level).
The character sits at a table that is NOT drawn: both forearms rest forward and slightly down, as if on a tabletop at the level of the bottom edge of the canvas; the hands are relaxed, palms down, the lower part of the hands cut by the bottom edge of the canvas. Shoulders relaxed, slightly leaning forward. The head, face, hair and clothes stay EXACTLY as in the character's neutral image (same head position), so the head does not jump when we switch images. Neutral friendly face, mouth closed — no emotion (the app must not give away who says what).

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

## Paket 3 — Yeni məkan lövhələri (12 fon). Hər məkanın öz rəngi, işığı və baxış bucağı olsun

Səbəb: mövcud 8 fonun hamısı eyni şaftalı rəngdə və eyni düz bucaqda çəkilib, əksəriyyətində eyni tağlı pəncərə və bitki var. Yeni fonlar eyni üslubda olmalı, amma **eyni otaq kimi görünməməlidir**. Hər fon 2–6 dərsdə işlənəcək (siyahı: `VIZUAL_AUDIT_VE_PLAN.md` §5.2), müxtəlifliyin bir hissəsini kamera kəsiyi və kompozisiya verir.

```
Generate ALL 12 images below, each as a SEPARATE image, in order. Do not stop after the first image.

Attach: 16-Hotel.png and 17-Bus-stop.png as STYLE references only (line weight, flat shading, level of detail, eye-level camera). Do NOT copy their colours, arched windows, potted plants or composition: every place below must look like a DIFFERENT place with its OWN colour palette and light.

Rules for EVERY image:
- Background scene for a mobile app, tall portrait 2:3, the biggest size you can make. Flat 2D vector style like the references.
- CAMERA: always at the eye level of a standing adult, looking straight into the place, with the horizon at the SAME height as in 16-Hotel.png. Characters drawn at eye level will be placed in front, so never use a high, low or tilted camera. Variety comes only from the place, the palette, the light and the objects (a view slightly from the left or right is allowed, still at eye level).
- NO people, NO animals, NO human figures in pictures, posters or screens. NO text, letters, numbers, logos, flags, maps, signs with writing, or watermark. Screens and papers are blank.
- The lower 40% of the image is an EMPTY open floor or ground (the app places characters and a foreground table there). All furniture and objects named below stand ONLY at the back or at the left and right edges, never in the lower middle.
- Light direction and time of day exactly as written. Use the palette written for each place.
- Only Baku may appear as a city (the Flame Towers may be seen through a window or far away when the prompt says so). No other city or country symbols.

Prompt 1. LANGUAGE COURSE LOUNGE (break room): a soft sofa against the back wall, a small kitchen corner with a kettle and mugs at the right edge, a window with afternoon sun. Palette: sage green and cream, warm afternoon light from the left.
Prompt 2. LANGUAGE COURSE REGISTRATION FOYER: a long registration desk against the back wall with blank cards and a blank laptop, a glass entrance door at the right edge, morning. Palette: cool light blue and white, crisp morning light from the right.
Prompt 3. CLASSROOM: a blank whiteboard on the back wall, a few small desks along the left and right walls only, a big window with bright midday light. Palette: pale yellow and light grey.
Prompt 4. CAFE COUNTER AND TILL: a counter along the back wall with a coffee machine and a pastry display (no labels), blank menu boards above it. Palette: dark teal and warm wood, cosy evening lamps.
Prompt 5. BAKU STREET IN THE MORNING: a wide empty pavement in front, old stone buildings with balconies at the back, small trees at the edges, the Flame Towers far away, long soft shadows. Palette: honey stone and sky blue, low morning sun from the left.
Prompt 6. SMALL OFFICE: two desks with blank monitors against the back wall, a printer and a big plant at the edges, a glass wall to a corridor. Palette: cool grey-blue with one warm accent, even daylight.
Prompt 7. SPORTS CLUB: lockers along the right wall (blank, no numbers), exercise mats and dumbbells rolled up against the back wall, big windows. Palette: fresh green, white and light wood, bright daylight.
Prompt 8. LANGUAGE CLUB EVENING: shelves with books and blank posters on the back wall, small round tables at the left and right edges, string lights. Palette: deep indigo with warm yellow lights, evening.
Prompt 9. HOSTEL COMMON ROOM AT NIGHT: a bunk bed visible through an open door at the back, backpacks and a lamp along the walls. Palette: dark blue night with warm orange lamp light.
Prompt 10. FAMILY LIVING ROOM: a sofa against the back wall, abstract paintings (no people), a lamp and a plant at the edges, evening. Palette: terracotta and cream, warm lamp light.
Prompt 11. LOST-AND-FOUND DESK: a desk with a bell against the back wall, shelves behind it with umbrellas, bags, phones and keys (no labels), neutral indoor light. Palette: light grey and mustard.
Prompt 12. MARKET STALL OUTDOORS, NO VENDOR: fruit and vegetables in crates under an awning at the back, nobody at the stall, sunny midday. Palette: bright orange, red and leaf green.
```

---

## Paket 4 — Ön plan mebeli (5 şəkil, şəffaf fon): personaj arxada durur, mebel belini təbii örtür

Səbəb: bütün personaj şəkilləri belindən kəsilmiş yarım bədəndir. Kəsik xətti həmişə ön plandakı bir mebelin arxasında qalmalıdır. L1 maketində dairəvi masanı kodla (SVG) çəkdik; bu şəkillər lazım olarsa, eyni rolu daha zəngin görünüşlə oynayacaq. **İstəyə bağlıdır**: sahib SVG masanı kifayət hesab etsə, bu paket lazım deyil.

```
Generate ALL 5 images, each SEPARATE, in order. Attach 16-Hotel.png as a style reference. Same flat 2D style, eye-level camera. Transparent background. NO people, NO text.
Each image is ONLY the front part of a piece of furniture, seen from the viewer's side at eye level, as wide as the canvas (landscape 3:1), so the app can place people behind it.
Prompt 1. The near half of a round wooden cafe table, warm wood, soft highlight on the top surface.
Prompt 2. A straight cafe counter front (dark teal panel with a wooden top).
Prompt 3. A reception desk front (light blue panel, white top).
Prompt 4. A long kitchen table edge (light wood) with a little of its top surface visible.
Prompt 5. A waist-high metal railing with a wooden top rail at a bus stop, seen from the front (people stand behind it facing us).
```

---

## Nə soruşulmur və niyə

- Hər dərsə ayrıca fon **soruşulmur**. 85 dərs ~20 məkan lövhəsini paylaşır, fərqi kamera kəsiyi, kompozisiya, personaj sayı, əşya və işıq verir (`VIZUAL_AUDIT_VE_PLAN.md` §5).
- Deaktiv personajın solğun nüsxəsi **soruşulmur**: skript mövcud şəkildən hazırlayır (maketdə sınandı).
- Ağız hərəkəti, çay animasiyası: sonrakı mərhələ (iş siyahısında var).
