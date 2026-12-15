# BilTalk V2 — ChatGPT şəkil promptları (Mərhələ 1)

16 dek 2026. Sahib seçdi: variant 2 — promptları Claude hazırlayır, sahib ChatGPT Plus-da çəkdirir, şəkilləri **hamısını bir dəfəyə** söhbətə atır. Adlandırma, fonun təmizlənməsi, kiçiltmə (webp), ölçü hesabı və uyğunluq yoxlaması Claude-dadır. Tətbiqə heç nə sahibin təsdiqi olmadan girmir (AGENTS 16).

## Necə çəkdirmək (sadə)
1. ChatGPT-də **yeni söhbət** aç. Birinci mesajda 3 istinad şəklini əlavə et: `docs/2d/ilora.png`, `docs/2d/lamir.png`, `docs/2d/tessa.png` (sənə göndərilib). Sonra aşağıdakı **“0. Üslub”** mətnini yapışdır.
2. Sonra hər promptu **nömrəsi ilə** bir-bir yapışdır (eyni söhbətdə qal ki, personajları yadda saxlasın).
3. Şəkil pis çıxsa (personaj fərqlidir, yazı var, əl qəribədir) — “Again, keep the characters exactly like the reference” yaz.
4. Hər şəkli yüklə. Ad vermək lazım deyil — **sıra ilə** at, Claude nömrəyə görə adlandırır. Hamısını bir dəfəyə bura at.

Cəmi **12 şəkil**. Təxmini vaxt: 25–35 dəq.

---

## 0. Üslub (birinci mesaj, şəkillərlə birlikdə)
```
You will draw assets for BilTalk, an English-learning app for adults. The three attached sheets are the CANON characters: Ilora (silver-lavender bob, purple star hair clip, purple t-shirt with a white star, dark purple trousers), Lamir (brown quiff, orange hoodie with white drawstrings, purple t-shirt under it, dark trousers, blue sneakers) and Tessa (big dark curly hair, small orange star clip, purple-and-white varsity jacket, white top, dark trousers, orange sneakers).
Rules for EVERY image in this chat:
- Exactly the same flat 2D vector style as the reference sheets: clean shapes, soft cel shading, thin warm outline, same faces, hair, clothes and colours. Same proportions (adult young people, NOT babies). Slightly more grown-up and calm than the reference — friendly, tasteful, for adult learners.
- Palette: deep midnight navy, warm orange, lavender/purple, cream, soft white. Light from the upper left.
- NO text, letters, numbers, logos, flags or speech bubbles anywhere in the image. NO watermark.
- Transparent background unless the prompt says "background scene".
- Hands with five fingers, natural. Nothing scary, nothing romantic.
Reply "OK" and wait for prompt 1.
```

---

## A. Personajlar — üz-üzə (S1, S3, W1 üçün). Bel hissəsindən yuxarı, öyrənənə baxır.

### 1 → `ilora_states.png`
```
Prompt 1. Character state sheet of ILORA only. A 4×2 grid of 8 equal cells, same size and same scale in every cell, waist-up, facing the viewer (looking at the camera), transparent background, no grid lines, no labels.
Row 1: (1) neutral friendly, (2) warm smile, (3) talking — mouth open mid-word, one hand gently gesturing, (4) listening — head slightly tilted, attentive, mouth closed.
Row 2: (5) thinking — hand near chin, (6) not understanding — gentle puzzled face, eyebrows up, no frown, (7) thankful — hand on chest, smiling, (8) waving goodbye.
Keep her exactly like the reference: silver-lavender bob, purple star clip, purple t-shirt with white star.
```

### 2 → `lamir_states.png`
```
Prompt 2. The same 4×2 state sheet, same layout, same 8 states and same scale, for LAMIR only (brown quiff, orange hoodie with white drawstrings, purple t-shirt under it). Waist-up, facing the viewer, transparent background, no labels.
```

### 3 → `tessa_states.png`
```
Prompt 3. The same 4×2 state sheet, same layout, same 8 states and same scale, for TESSA only (big dark curly hair, small orange star clip, purple-and-white varsity jacket, white top). Waist-up, facing the viewer, transparent background, no labels.
```

### 4 → `cast_states.png` (adsız adamlar: kafe işçisi, qonaqlar, yeni tanış)
```
Prompt 4. Four NEW supporting characters in the same style, each different from Ilora, Lamir and Tessa, all adults: (a) a cafe worker man in his 30s, short black hair, small beard, dark green apron over a cream shirt; (b) a woman in her 40s, short grey-streaked hair, glasses, mustard cardigan; (c) a young man in his 20s, curly red-brown hair, navy denim jacket; (d) a woman in her 50s, dark hair in a low bun, teal blouse.
Grid 4×2: top row = each of them neutral friendly, bottom row = each of them talking with a small gesture. Waist-up, facing the viewer, same scale, transparent background, no labels.
```

---

## B. Səhnələr (fon) — insansız, öndə boş yer saxla (personaj kodda üstə qoyulur)

### 5 → `bg_course_morning.png` (S1 · d4_c10: səhər kursda İlora soruşur)
```
Prompt 5. Background scene, portrait 2:3. A bright language-course hallway in the morning: window with soft sunlight on the left, a cork board with blank coloured papers (no writing), a small plant, a bench. Calm, slightly blurred depth, lots of empty floor space in the lower-middle where a character will stand. No people, no text.
```

### 6 → `bg_cafe_table.png` (S2 · u6d2_c07 və S1 · u6d4_c08: kafe)
```
Prompt 6. Background scene, portrait 2:3. A cosy small cafe seen from the customer's side: a round wooden table in the lower third, viewed slightly from above, EMPTY tabletop (no cups, no food — they are added separately), a chair on the far side of the table where a person will sit, warm lamps, a counter softly blurred behind. No people, no text, no menu writing.
```

### 7 → `bg_party_room.png` (R1 · d4_c02: ziyafətdə musiqi ucadır)
```
Prompt 7. Background scene, portrait 2:3. A friendly evening house party in a living room: string lights, a speaker with small music notes shapes (no letters), balloons in purple and orange, a sofa. The lower half is fairly open floor. Lively but not crowded. No people, no text.
```

### 8 → `bg_kitchen_table.png` (L1 · d4_c05: üç nəfər, çay fincanı)
```
Prompt 8. Background scene, portrait 2:3. A bright home kitchen with a long table seen from the front; three empty chairs in a row behind the table where three people will sit; a kettle on the counter behind. The tabletop is clear. No people, no text.
```

---

## C. Əşyalar (toxunulan, ayrıca hissə — kod yerini və vəziyyətini dəyişir)

### 9 → `props_coffee.png` (S2 · qəhvə + süd)
```
Prompt 9. Prop sheet, transparent background, 3×2 grid, same scale, slight top-down 3/4 view, no labels:
(1) a white cup of BLACK coffee on a saucer, (2) the same cup with LIGHT milky coffee, (3) a small white milk jug, (4) a sugar bowl, (5) a glass of water, (6) a small plate with a croissant.
```

### 10 → `props_table.png` (L1 · çay, hazırla, yerləşdir)
```
Prompt 10. Prop sheet, transparent background, 4×2 grid, same scale, slight top-down 3/4 view, no labels:
(1) a cup of tea with a little steam, (2) a teapot, (3) a red umbrella, (4) a black backpack, (5) a set of keys, (6) a smartphone (blank dark screen), (7) a notebook, (8) a slice of cheese on a small plate.
```

### 11 → `props_paper.png` (R1 · kağız qeydlər, vizit kartı, yapışqan kağız)
```
Prompt 11. Prop sheet, transparent background, 3×2 grid, no labels, all BLANK (no writing at all — text is added later by the app): (1) a folded paper note, (2) a square yellow sticky note, (3) a torn notebook page, (4) a business card, (5) a small envelope, (6) a pin / pushpin.
```

### 12 → `bili_states.png` (maskot — yalnız lazım olsa)
```
Prompt 12. Using the attached Bili mascot (orange hooded cloak, dark indigo face, white round eyes, purple star badge) in exactly the same style: a 4×1 row of 4 states — (1) cheering softly, (2) thinking, (3) gentle "hmm, try again" (kind, not sad), (4) waving. Transparent background, same scale, no labels.
```
(12 üçün `docs/2d/bili.jpg`-ni də əlavə et.)

---

## Sonra Claude nə edir
- Hər cədvəli hücrələrə kəsir (`ilora_listen.webp` …), fonu yoxlayır, 256–512 px webp edir.
- **Ölçü hesabı:** 3 personaj × 8 vəziyyət × ~14 KB ≈ 0.34 MB; 4 adsız × 2 ≈ 0.11 MB; 4 fon × ~70 KB ≈ 0.28 MB; ~20 əşya × ~8 KB ≈ 0.16 MB → **cəmi ≈ 0.9 MB** (tətbiqə yalnız sahibin icazəsi ilə).
- Uyğunluq yoxlaması: üz, saç, geyim rəngi istinadla eynidir; şəkildə yazı yoxdur; cavabı əvvəlcədən göstərən detal yoxdur (məs. L1-də kimin çay istədiyi üzdən bilinmir).
