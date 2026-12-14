# 3D → 2D keçidi (7 dekabr 2026)

**Qərar (istifadəçi, 7 Dek):** tətbiqin bütün şəkilləri 2D olur — dərs səhnələri, personajlar, ana səhifə, onboarding, bölmə xəritəsi, tətbiq ikonu və **maskot Bili**. Audio-Serialın şəkilləri də elə əvvəldən 2D olur. Səbəb: 2D-də personajı hər şəkildə eyni saxlamaq asandır, kiçik ekranda aydındır, fayllar yüngüldür (“tətbiq böyüməsin”, `AGENTS.md` qayda 16).

## Qaydalar

1. **Fayl adı, ölçü (piksel) və nisbət eyni qalır** — kod dəyişmir, yalnız fayl əvəzlənir (aşağıdakı siyahı).
2. **Toxunulan şəkillərdə yerləşmə eyni qalır:** soldan sağa sıra, rəqəmlər, lövhələr, yazılar (məs. `u2/bus-stop`: avtobuslar **7, 6, 5**). Məzmun köhnə sənədlərdən götürülür: `docs/SEKIL_SIYAHISI.md`, `docs/BOLME2_SEKIL_PROMPTLARI.md`, `docs/BOLME3_SEKIL_PROMPTLARI.md`, `assets/lessons/scenes/generation-prompts.json`; yalnız üslub sətri dəyişir.
3. **Üslub bizimkidir:** başqa tətbiqin (Duolingo və s.) və ya tanınmış cizgi filminin görünüşünə bənzəməməlidir.
4. **Personaj kartı:** üslub seçiləndən sonra hər personaj üçün bir istinad şəkli (öndən, yandan, 3 emosiya) təsdiqlənir; sonrakı hər promptda o şəkil əlavə edilir.
5. **Format:** WebP, şəffaflıq lazım olanda PNG; köhnə fayldan ağır olmamalıdır.
6. Köhnə tülkü (`assets/mascot/fox_*`, `assets/home/fox.webp`) köhnə maskot “BirFox”-dur — 2D **Bili** ilə əvəzlənir.

## Vizualı təqdim etməzdən əvvəl

Hər şəkli [vizual yoxlama siyahısı](YOXLAMA_SIYAHISI.md) üzrə yoxla. Lamir sağollaşanda ayaqları çıxışa yönəlir, gövdəsi və çiyinləri dostlarına tərəf qismən dönür, başı həmin dönüşü təbii şəkildə tamamlayır. Təkcə başı güzgü kimi çevirmə.

## Dərs səhnələrinin arxa fonu (13 dekabr 2026)

**Mövcud səhnələrdə fonu saxlayırıq.** Yalnız 3D personajları `docs/2d/` qovluğundakı təsdiqlənmiş 2D görünüşləri ilə əvəz edirik. Ekranda görünən personajlara da bu qayda aiddir.

- Kadrın ilkin ölçüsünü, en-boy nisbətini, baxış bucağını, əşyaların və toxunulan sahələrin yerini qoru.
- Yeni səhnələrdə də əllə çəkilmiş təsiri bağışlayan detallı 2D məkanlar, incə konturlar, isti pastel rənglər və yumşaq kölgələr istifadə et. İşığı günün vaxtına uyğun seç.
- Personajların üzərinə düşən işığı və ayaqlarının altındakı kölgələri məkanın işıq istiqamətinə uyğunlaşdır. Geyim rənglərini və üz cizgilərini qoru.
- Ağ fon personajların istinad şəkilləri üçündür. Məkanlı dərs səhnələrində fonu ağ, tək rəngli və ya şəffaf etmə. Əvvəldən şəffaf hazırlanmış ayrıca illüstrasiyalar öz formatında qalır.

### Fon üçün iki istinad səhnəsi

- **Videozəng.** İlora taxta masa arxasındadır, Lamir noutbukun ekranında görünür. Pəncərədən günbatımında Bakı və Alov qüllələri görünür. Kitab şkafını, bitkiləri və döşəməyə düşən axşam işığını saxla.
- **Ad günündən sonra sağollaşma.** Lamir açıq qapıdan çıxarkən geriyə baxıb əl edir. Otaqdakı işıq zənciri, şarlar, tort, armudu çay stəkanları, xalça və qapıdan görünən axşam mənzərəsi fonun bir hissəsidir.

## Personajlar (koddan: `src/config/characters.ts`, indiki şəkillər)

**Bilinin 2D görünüşü necə seçildi (7 Dek):** 1) köhnə görünüş (qəhvəyi üz, parlayan sarı gözlər) Ulduz Döyüşlərindəki “Jawa”-lara bənzəyirdi → gözlər ağ-yuvarlaq, sinəyə ulduz nişanı; 2) tünd qəhvəyi üz + iri ağ gözlər + qırmızı dodaq irqçi karikaturaya (“blackface”) bənzəyə bilərdi → üz tünd indiqo “sehrli kölgə”, ağız sadə açıq-bənövşəyi; 3) üzdəki 3D parıltı silindi; 4) 5-ci pozada əllərin konturu proqramla silindi (Gemini hər düzəlişdə başqa yeri pozurdu). Bu qaydalar Bilinin bütün şəkillərinə aiddir.

| Rol | Ad | İndiki görünüş (saxlanır) |
|---|---|---|
| mascot | **Bili** — ✅ **2D təsdiqləndi (7 Dek): `docs/2d/bili.jpg`** | Kiçik, yumru maskot; narıncı başlıqlı plaş `#EA580C` (kölgə `#C2410C`), başlığın uzun ucu yana əyilib; **üz tünd indiqo kölgədir** `#2B2350` (dəri rəngi deyil), iri yuvarlaq ağ gözlər, tünd bəbək və kiçik parıltı; açıq-bənövşəyi qaşlar və ağız `#C4B5FD` (dodaq, qırmızı yoxdur); əllər və ayaqlar da `#2B2350`, əlcək formasında; sinədə **bənövşəyi ulduz nişanı** `#8E63E8` (ağ haşiyə). Konturu yoxdur. |
| girl | **İlora** — ✅ **2D: `docs/2d/ilora.png`** (7 Dek) | Lavanda rəngli qısa saç (küt kəsim, yan kəkil), bənövşəyi ulduz sancaq; isti açıq-qəhvəyi dəri; bənövşəyi köynək, ağ ulduz; tünd indiqo şalvar, kəmər; bənövşəyi-ağ kedlər. Köhnə 3D: gümüşü saç. |
| boy | **Lamir** — ✅ **2D: `docs/2d/lamir.png`** (7 Dek) | Tünd qəhvəyi, yuxarı daranmış saç; isti açıq-qəhvəyi dəri; narıncı kapüşonlu (ağ bağlar, sinədə bənövşəyi ulduz), içində bənövşəyi köynək; bənövşəyi çanta; tünd indiqo şalvar; göy kedlər. |
| friend | **Tessa** (Bölmə 4-dən) — ✅ **2D: `docs/2d/tessa.png`** (7 Dek) | Tünd dəri, böyük qara qıvrım saç, narıncı ulduz sancaq; ağ köynək üstündə bənövşəyi jilet, jiletdə narıncı ulduz; tünd indiqo şalvar; narıncı kedlər. Digər ikisindən bir az gənc görünür — istifadəçi belə qəbul etdi. |

Ton palitrası (`src/components/design/theme.ts`): narıncı `#EA580C`, bənövşəyi `#5B21B6` / `#8E63E8`, açıq fon `#F6F7FB`, tünd mətn `#1C1A2E`.

> **Yaş:** personajlar **gənc yetkindir (25–28)**, uşaq deyil (istifadəçi təsdiq etdi, 7 Dek). İndiki 3D şəkillər oyuncaq-uşaq kimi görünürdü; səsləri də gəncdir (5 Dek: “uşaq səsi olmasın”).

## Necə alındı (7 Dek) — sonrakı şəkillər üçün qaydalar

- **Üslub: “yumşaq düz” (A).** B və C sınanmadı — Bili A ilə alındı və bəyənildi.
- **Bili Gemini ilə**, **insan personajları ChatGPT ilə** çəkildi (pulsuz versiya): Gemini insanları ya uşaq, ya da başqa üslubda (nazik, korporativ) çəkirdi; ChatGPT eyni üzü 6 pozada saxladı.
- İnsan personajı promptunda: **İloranın kartını üslub üçün əlavə et**, “about 5 heads tall, young adult, not a teenager”, şalvar **tünd indiqo `#2B2350`**, **“no burst marks”** (ChatGPT özü ətrafa bənövşəyi “partlayış” işarələri çəkir).
- Eyni söhbətdə düzəliş istəmək yaxşı işləyir: “keep everything exactly, change only …”.
- Personajlar sevimli üslubda 18–20 yaşlı görünür (istifadəçi qəbul etdi); Bili onların belinə çatır.

## Üslub sınağı — 3 variant (tarixçə)

Hər üslubda **eyni 3 şəkil** yaradılır, sonra birini seçirsən:

1. **Bili** — personaj kartı: öndən, əl yelləyir; sevincli və kədərli üz.
2. **Dörd dost birlikdə** — Bili, İlora, Lamir, Tessa yan-yana, ağ fon.
3. **Dərs səhnəsi `u2/bus-stop`** — yerləşmə köhnə şəkildəki kimi: soldan sağa 3 avtobus, üstlərində böyük **7**, **6**, **5**; ortadakı avtobusda sürücü; önündə sağda Lamir, çantası ilə; arxada Bakı binaları, ağaclar. 3:2 (1200×805).

İndiki şəkilləri (`assets/mascot/hood_full.png`, `assets/characters/*.webp`, `assets/lessons/u2/bus-stop.webp`) istinad kimi əlavə et, amma promptda yazılıb ki, **yalnız görünüşü (saç, paltar, rəng)** götürsün, 3D üslubu yox.

### Hər promptun sonuna (ümumi)

> Keep each character's look from the attached reference (hair, clothes, colours), but redraw them fully in the 2D style described — no 3D, no toy-plastic look, no render lighting. Characters are young adults (about 25–28), not children. Palette: warm orange #EA580C, purple #5B21B6 and #8E63E8, light background #F6F7FB, dark ink #1C1A2E. No text except the numbers listed. Must not resemble any existing app mascot or famous cartoon style.

### Üslub A — “Yumşaq düz” (flat)

> Clean flat 2D illustration: simple rounded shapes, no outlines, flat colour fills with one soft shade per shape, very subtle paper-grain texture, friendly proportions, calm and modern, lots of breathing space.

### Üslub B — “Nağıl kitabı” (əl ilə çəkilmiş)

> Hand-drawn storybook illustration: thin warm-brown pencil-like lines, soft watercolour-style fills with gentle texture, slightly imperfect hand-made shapes, cosy and warm, light paper background.

### Üslub C — “Kağız kəsmə” (paper cut-out)

> Layered paper cut-out illustration: every shape looks cut from coloured paper, flat colours, soft small drop shadows between layers that give gentle depth, clean edges, playful but tidy.

### Şəkil mətnləri (üslub sətrindən sonra)

1. **Bili:** `Character sheet of “Bili”, a small round mascot wearing an orange hooded cloak whose hood tip curls to one side; dark brown face, glowing yellow oval eyes, small smile, brown mitten hands and small brown feet. Three poses side by side on a white background: front view waving, happy laughing, sad. Square 1:1.`
2. **Dörd dost:** `Four friends standing side by side on a white background, full body, friendly poses: Bili (the small orange-hooded mascot, at knee-to-waist height), Ilora (young woman, short silver bob, purple star hair clip, purple T-shirt with a white star), Lamir (young man, dark brown swept-up hair, orange hoodie over a purple shirt, purple backpack, blue sneakers), Tessa (young American woman, dark skin, big black curly hair with an orange star clip, white shirt with a purple vest with an orange star). Horizontal 3:2.`
3. **Avtobus dayanacağı:** `Bus stop in Baku. Three buses side by side, left to right, each with a big, sharp, clearly readable route number on top: 7, 6, 5 (exactly in this order, nothing covering them). A driver sits in the middle bus. In front, on the right, Lamir (young man, dark brown swept-up hair, orange hoodie, purple backpack) stands looking at the buses. Background: warm sandstone Baku buildings and green trees. Horizontal 3:2, nothing important near the edges.`

## Personaj kartlarının promptları (7 Dek)

Hər prompta iki şəkil əlavə et: `docs/2d/bili.jpg` (üslub üçün) və personajın indiki şəkli (`assets/characters/…`).

### İlora (istinad: `assets/characters/girl.webp`)

```
Design the 2D version of "Ilora", a young woman: short silver-grey bob haircut with a small purple star hair clip, warm light-brown skin, a purple T-shirt with a small white star on the chest, dark-indigo trousers, white sneakers with purple details.

Style: exactly the same clean flat 2D style as the attached "Bili" character sheet — simple rounded shapes, no outlines, flat colour fills with one soft shade per shape, very subtle paper-grain texture; no 3D, no plastic toy look, no render lighting, no glossy highlights. The other attached picture shows only the character's look (hair, clothes, colours) — redraw fully in the 2D style. Proportions: a stylized young adult (about 25–28 years old), not a child, about 5 heads tall, friendly and natural facial features (no exaggerated lips or eyes), simple dot-like eyes with a small shine, small nose, gentle smile. Character sheet on a plain white background, square 1:1, six poses in two rows, same size, same face, same clothes in every pose: 1) front view, standing, waving; 2) true side view (profile, facing right), walking; 3) laughing; 4) sad, looking down; 5) surprised, hands on cheeks; 6) thinking, hand under the chin. Hands always clearly visible, no outlines anywhere. Palette must fit the app: orange #EA580C, purple #5B21B6 and #8E63E8, dark ink #1C1A2E. No text. Must not resemble any existing film, game or app character.
```

### Lamir (istinad: `assets/characters/boy.webp`)

```
Design the 2D version of "Lamir", a young man: dark brown swept-up hair, warm light-brown skin, an orange hoodie with white drawstrings over a purple T-shirt, a purple backpack, orange cargo trousers, blue sneakers.

Style: exactly the same clean flat 2D style as the attached "Bili" character sheet — simple rounded shapes, no outlines, flat colour fills with one soft shade per shape, very subtle paper-grain texture; no 3D, no plastic toy look, no render lighting, no glossy highlights. The other attached picture shows only the character's look (hair, clothes, colours) — redraw fully in the 2D style. Proportions: a stylized young adult (about 25–28 years old), not a child, about 5 heads tall, friendly and natural facial features (no exaggerated lips or eyes), simple dot-like eyes with a small shine, small nose, gentle smile. Character sheet on a plain white background, square 1:1, six poses in two rows, same size, same face, same clothes in every pose: 1) front view, standing, waving; 2) true side view (profile, facing right), walking; 3) laughing; 4) sad, looking down; 5) surprised, hands on cheeks; 6) thinking, hand under the chin. Hands always clearly visible, no outlines anywhere. Palette must fit the app: orange #EA580C, purple #5B21B6 and #8E63E8, dark ink #1C1A2E. No text. Must not resemble any existing film, game or app character.
```

### Tessa (istinad: `assets/characters/friend.webp`)

```
Design the 2D version of "Tessa", a young American woman: dark brown skin, big black curly hair with a small orange star hair clip, a white shirt under a purple vest with a small orange star on it, dark-indigo trousers, orange sneakers.

Style: exactly the same clean flat 2D style as the attached "Bili" character sheet — simple rounded shapes, no outlines, flat colour fills with one soft shade per shape, very subtle paper-grain texture; no 3D, no plastic toy look, no render lighting, no glossy highlights. The other attached picture shows only the character's look (hair, clothes, colours) — redraw fully in the 2D style. Proportions: a stylized young adult (about 25–28 years old), not a child, about 5 heads tall, friendly and natural facial features (no exaggerated lips or eyes), simple dot-like eyes with a small shine, small nose, gentle smile. Character sheet on a plain white background, square 1:1, six poses in two rows, same size, same face, same clothes in every pose: 1) front view, standing, waving; 2) true side view (profile, facing right), walking; 3) laughing; 4) sad, looking down; 5) surprised, hands on cheeks; 6) thinking, hand under the chin. Hands always clearly visible, no outlines anywhere. Palette must fit the app: orange #EA580C, purple #5B21B6 and #8E63E8, dark ink #1C1A2E. No text. Must not resemble any existing film, game or app character.
```

## Ardıcıllıq

1. Üslub sınağı (3 × 3 şəkil) → istifadəçi seçir.
2. Personaj kartları (4 personaj) təsdiqlənir.
3. Promptlar bölmə-bölmə (köhnə prompt sənədlərindən, üslub sətri dəyişir): əvvəl Bili və personajlar, sonra Bölmə 1, 2, 3, ana səhifə, onboarding, xəritə, ikon.
4. Fayllar əvəzlənir, ölçü yoxlanır, `check-all`; telefonda sınaq.

## Siyahı: əvəzlənəcək şəkillər (koddan, 7 Dek)

`require(...)` ilə işlənən və `app.json`-da olan şəkillər. Expo şablonundan qalan, heç yerdə işlənməyən fayllar (`assets/images/react-logo*`, `expo-*`, `tabIcons/`, `assets/home/approved_*`, `assets/vocab/nice_to_meet_you.png`) siyahıda yoxdur — silinməsi ayrıca soruşulacaq.

### Maskot (Bili) (6)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/mascot/fox_happy.png` | 1280×698 | 332 | MascotBubble.tsx, complete.tsx |
| `assets/mascot/fox_normal.png` | 1280×698 | 351 | MascotBubble.tsx, complete.tsx, practice.tsx |
| `assets/mascot/fox_review_frames.png` | 2172×724 | 1458 | LessonReviewIntro.tsx |
| `assets/mascot/fox_sad.png` | 1280×698 | 320 | complete.tsx, practice.tsx |
| `assets/mascot/hood_full.png` | 517×640 | 292 | Mascot.tsx |
| `assets/mascot/hood_head.png` | 260×179 | 48 | Mascot.tsx |

### Personajlar (3)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/characters/boy.webp` | 256×256 | 6 | TaskScreens.tsx |
| `assets/characters/friend.webp` | 256×256 | 7 | TaskScreens.tsx |
| `assets/characters/girl.webp` | 256×256 | 6 | TaskScreens.tsx |

### Tətbiq ikonu, açılış (3)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/images/android-icon-foreground.png` | 512×512 | 76 | app.json |
| `assets/images/icon.png` | 1024×1024 | 780 | app.json |
| `assets/images/splash-icon.png` | 228×213 | 3 | app.json |

### Ana səhifə (8)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/home/backpack.webp` | 300×225 | 16 | HomeArtwork.tsx |
| `assets/home/clock.webp` | 300×225 | 15 | HomeArtwork.tsx |
| `assets/home/family.webp` | 300×225 | 19 | HomeArtwork.tsx |
| `assets/home/fox.webp` | 420×315 | 28 | HomeArtwork.tsx |
| `assets/home/guitar.webp` | 300×225 | 11 | HomeArtwork.tsx |
| `assets/home/headphones.webp` | 300×225 | 15 | HomeArtwork.tsx |
| `assets/home/house.webp` | 300×225 | 15 | HomeArtwork.tsx |
| `assets/home/identity.webp` | 300×225 | 12 | HomeArtwork.tsx |

### Onboarding (3)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/onboarding/goal.png` | 1536×1024 | 1745 | OnboardingUI.tsx |
| `assets/onboarding/plan.png` | 1312×1199 | 1574 | OnboardingUI.tsx |
| `assets/onboarding/welcome.png` | 1218×1291 | 1360 | OnboardingUI.tsx |

### Bölmə xəritəsi (2)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/chapter/lesson-atlas.webp` | 1024×1024 | 136 | ChapterArtwork.tsx |
| `assets/chapter/reference-atlas.webp` | 1024×512 | 89 | ChapterArtwork.tsx |

### Bölmə 1 dərs səhnələri (31)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/lessons/afternoon-3d.webp` | 480×480 | 61 | LessonArtwork3D.tsx |
| `assets/lessons/conversation-3d.webp` | 900×600 | 90 | LessonArtwork3D.tsx, lessonAssets.ts |
| `assets/lessons/d1/boy-leaving.webp` | 1200×670 | 35 | sceneImages.ts |
| `assets/lessons/d1/boy-party-leaving.webp` | 1200×670 | 73 | sceneImages.ts |
| `assets/lessons/d1/cafe-door-scene.webp` | 1200×670 | 45 | sceneImages.ts |
| `assets/lessons/d1/meet-street.webp` | — | 0 | sceneImages.ts |
| `assets/lessons/d1/video-end.webp` | 1200×670 | 51 | sceneImages.ts |
| `assets/lessons/d1/video-start.webp` | 1200×670 | 55 | sceneImages.ts |
| `assets/lessons/d2/game-profile.webp` | 1200×670 | 56 | sceneImages.ts |
| `assets/lessons/d2/new-classmates.webp` | 1200×670 | 41 | sceneImages.ts |
| `assets/lessons/d2/new-friend.webp` | 1200×670 | 60 | sceneImages.ts |
| `assets/lessons/d2/registration.webp` | 1200×670 | 46 | sceneImages.ts |
| `assets/lessons/d6/bus-stop.webp` | 1200×670 | 55 | sceneImages.ts |
| `assets/lessons/d6/cafe-spill.webp` | 1200×670 | 40 | sceneImages.ts |
| `assets/lessons/d6/foot-step.webp` | 1200×670 | 85 | sceneImages.ts |
| `assets/lessons/d6/street-ask.webp` | 1200×670 | 91 | sceneImages.ts |
| `assets/lessons/d8/online-class.webp` | 1200×670 | 80 | sceneImages.ts |
| `assets/lessons/d8/party-door.webp` | 1200×670 | 66 | sceneImages.ts |
| `assets/lessons/d8/party-meet.webp` | 1200×670 | 54 | sceneImages.ts |
| `assets/lessons/d8/party-talk.webp` | 1200×670 | 60 | sceneImages.ts |
| `assets/lessons/d8/party.webp` | 1200×670 | 65 | sceneImages.ts |
| `assets/lessons/evening-3d.webp` | 480×480 | 70 | LessonArtwork3D.tsx |
| `assets/lessons/morning-3d.webp` | 480×480 | 46 | LessonArtwork3D.tsx |
| `assets/lessons/scenes/apology-3d.webp` | 900×600 | 71 | lessonAssets.ts |
| `assets/lessons/scenes/clarify-3d.webp` | 900×600 | 96 | lessonAssets.ts |
| `assets/lessons/scenes/farewell-3d.webp` | 900×600 | 74 | lessonAssets.ts |
| `assets/lessons/scenes/feelings-3d.webp` | 900×600 | 104 | lessonAssets.ts |
| `assets/lessons/scenes/gratitude-3d.webp` | 900×600 | 86 | lessonAssets.ts |
| `assets/lessons/scenes/name-card-3d.webp` | 900×600 | 46 | lessonAssets.ts |
| `assets/lessons/teacher-board-3d.webp` | 1008×672 | 76 | LessonArtwork3D.tsx |
| `assets/lessons/written-classroom.webp` | 1200×800 | 70 | lessonAssets.ts |

### Bölmə 2 (34)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/lessons/u2/airport-board-2.webp` | 1200×805 | 57 | sceneImages.ts |
| `assets/lessons/u2/airport-board.webp` | 1200×805 | 49 | sceneImages.ts |
| `assets/lessons/u2/airport-gates-2.webp` | 1200×805 | 57 | sceneImages.ts |
| `assets/lessons/u2/airport-gates.webp` | 1200×805 | 59 | sceneImages.ts |
| `assets/lessons/u2/bus-stop-2.webp` | 1200×805 | 63 | sceneImages.ts |
| `assets/lessons/u2/bus-stop.webp` | 1200×805 | 60 | sceneImages.ts |
| `assets/lessons/u2/form-course.webp` | 1200×805 | 60 | sceneImages.ts |
| `assets/lessons/u2/form-gym.webp` | 1200×805 | 68 | sceneImages.ts |
| `assets/lessons/u2/form-library.webp` | 1200×805 | 71 | sceneImages.ts |
| `assets/lessons/u2/form-office.webp` | 1200×805 | 42 | sceneImages.ts |
| `assets/lessons/u2/form-pool.webp` | 1200×805 | 89 | sceneImages.ts |
| `assets/lessons/u2/gym-lockers-2.webp` | 1200×805 | 29 | sceneImages.ts |
| `assets/lessons/u2/gym-lockers.webp` | 1200×805 | 29 | sceneImages.ts |
| `assets/lessons/u2/parking-zones-2.webp` | 1200×805 | 43 | sceneImages.ts |
| `assets/lessons/u2/parking-zones.webp` | 1200×805 | 39 | sceneImages.ts |
| `assets/lessons/u2/registration-desk.webp` | 1200×805 | 54 | sceneImages.ts |
| `assets/lessons/u2/word-at.webp` | 320×320 | 3 | sceneImages.ts |
| `assets/lessons/u2/word-birthday.webp` | 320×320 | 6 | sceneImages.ts |
| `assets/lessons/u2/word-double.webp` | 320×320 | 5 | sceneImages.ts |
| `assets/lessons/u2/word-email.webp` | 320×320 | 5 | sceneImages.ts |
| `assets/lessons/u2/word-first-name.webp` | 320×320 | 4 | sceneImages.ts |
| `assets/lessons/u2/word-last-name.webp` | 320×320 | 4 | sceneImages.ts |
| `assets/lessons/u2/word-letters-bmw.webp` | 320×320 | 5 | sceneImages.ts |
| `assets/lessons/u2/word-letters-cd.webp` | 320×320 | 6 | sceneImages.ts |
| `assets/lessons/u2/word-letters-dj.webp` | 320×320 | 7 | sceneImages.ts |
| `assets/lessons/u2/word-letters-gps.webp` | 320×320 | 3 | sceneImages.ts |
| `assets/lessons/u2/word-letters-hd.webp` | 320×320 | 3 | sceneImages.ts |
| `assets/lessons/u2/word-letters-id.webp` | 320×320 | 6 | sceneImages.ts |
| `assets/lessons/u2/word-letters-ok.webp` | 320×320 | 3 | sceneImages.ts |
| `assets/lessons/u2/word-letters-qr.webp` | 320×320 | 7 | sceneImages.ts |
| `assets/lessons/u2/word-letters-tv.webp` | 320×320 | 6 | sceneImages.ts |
| `assets/lessons/u2/word-letters-usa.webp` | 320×320 | 4 | sceneImages.ts |
| `assets/lessons/u2/word-mr-ms.webp` | 320×320 | 3 | sceneImages.ts |
| `assets/lessons/u2/word-phone-number.webp` | 320×320 | 5 | sceneImages.ts |

### Bölmə 3 (24)

| Fayl | Ölçü | KB | Harada |
|---|---|---:|---|
| `assets/lessons/u3/airport.webp` | 1200×805 | 58 | sceneImages.ts |
| `assets/lessons/u3/cafe.webp` | 1200×767 | 72 | sceneImages.ts |
| `assets/lessons/u3/hostel-kitchen.webp` | 1200×805 | 68 | sceneImages.ts |
| `assets/lessons/u3/hostel.webp` | 1200×805 | 60 | sceneImages.ts |
| `assets/lessons/u3/party.webp` | 1200×805 | 81 | sceneImages.ts |
| `assets/lessons/u3/train.webp` | 1200×805 | 50 | sceneImages.ts |
| `assets/lessons/u3/videocall.webp` | 1200×805 | 70 | sceneImages.ts |
| `assets/lessons/u3/word-azerbaijan.webp` | 320×320 | 2 | sceneImages.ts |
| `assets/lessons/u3/word-city.webp` | 320×320 | 6 | sceneImages.ts |
| `assets/lessons/u3/word-country.webp` | 320×320 | 10 | sceneImages.ts |
| `assets/lessons/u3/word-england.webp` | 320×320 | 1 | sceneImages.ts |
| `assets/lessons/u3/word-france.webp` | 320×320 | 1 | sceneImages.ts |
| `assets/lessons/u3/word-georgia.webp` | 320×320 | 2 | sceneImages.ts |
| `assets/lessons/u3/word-germany.webp` | 320×320 | 1 | sceneImages.ts |
| `assets/lessons/u3/word-he.webp` | 320×320 | 7 | sceneImages.ts |
| `assets/lessons/u3/word-here.webp` | 320×320 | 6 | sceneImages.ts |
| `assets/lessons/u3/word-iran.webp` | 320×320 | 2 | sceneImages.ts |
| `assets/lessons/u3/word-language.webp` | 320×320 | 2 | sceneImages.ts |
| `assets/lessons/u3/word-nationality.webp` | 320×320 | 3 | sceneImages.ts |
| `assets/lessons/u3/word-russia.webp` | 320×320 | 1 | sceneImages.ts |
| `assets/lessons/u3/word-she.webp` | 320×320 | 7 | sceneImages.ts |
| `assets/lessons/u3/word-turkey.webp` | 320×320 | 2 | sceneImages.ts |
| `assets/lessons/u3/word-uk.webp` | 320×320 | 6 | sceneImages.ts |
| `assets/lessons/u3/word-usa.webp` | 320×320 | 4 | sceneImages.ts |

**Cəmi: 114 şəkil, ~11.9 MB.**

## Serial örtüyü: “Bilinin kafesi” (7 Dek)

Pleyerin örtüyü (maket: “Serial pleyeri — maket”). Personajsız çəkilir — avatarlar kodla üstünə qoyulur, işıq (qapı açılanda soyuq, sonda qaranlıq) da kodla dəyişir, ona görə bir şəkil bütün mövsümə yarayır. Prompta `docs/2d/bili.jpg` üslub üçün əlavə edilir.

> Illustration for an audio-drama player cover, landscape 3:2. Style: exactly the same clean flat 2D style as the attached "Bili" character sheet — simple rounded shapes, no outlines, flat colour fills with one soft shade per shape, very subtle paper-grain texture; no 3D, no render lighting, no glossy highlights. Scene: the inside of a small, old, cosy family café in Baku on a rainy evening, completely empty — no people, no characters, no animals. Left third: a big wooden window with rain streaks and dark blue-purple evening outside, a few blurred warm city lights. Centre-right: a wooden counter with an old coffee machine, a few cups, a small plant; one warm hanging lamp above the counter giving a soft golden glow. Right edge: part of the entrance door with a small brass bell above it. On the wall: an old round clock and one small framed photo (no readable content). Two empty small tables with chairs in the front. Keep the lower-left quarter calm and plain (simple floor and table shapes) and the top band calm — the app puts avatars and a caption there. Mood: warm but a little lonely and quiet. Palette: deep purple-blue evening #2B2546 / #3D3463, warm wood browns, golden lamp light, small accents of orange #EA580C and purple #8E63E8, dark ink #1C1A2E. No text, no letters, no logos anywhere. Must not resemble any existing film, game or app.

Sonra: 1200×800 webp, `audio/serial/` yanında saxlanır (tətbiqə qoşulmur, serial kimi yüklənir).
