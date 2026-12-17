# Şəkil anatomiya və çəkiliş auditi (17 Dek 2026)

Baxılan (hər biri Read ilə açıldı, qaranlıq/yaşıl fonda kompozit, aşağı kənarlar böyüdülərək): `assets/characters/*` (3 avatar), `characters/talk/{ilora,lamir,tessa}` (hər birində base + 7 yamaq, yamaqlar `talkingFaces.ts` koordinatları ilə bazaya qoyulub), `assets/screens/l1` (10), `assets/screens/r1` (8), `docs/ekran-v2/vizual/cut/*.webp` (56: 24 xarakter poza, 8 köməkçi, 15 əşya, 4 fon/qalan), `sehne/p2_*_table.png` (tessa, ilora, curly, glasses, hamısı baxıldı; bun/cafeman/lamir yalnız tətbiq webp-ləri ilə). Baxılmayan: `sehne/p1_*`, `p3_*` (fonlar), `hd2/`, `chatgpt/*_states.webp`, `bg_*` (docs) və `assets/home`, `assets/mascot`: vaxt/həcm üçün açılmadı. Cihazda yoxlanmayıb.

Əvvəlki sənədlərlə təkrar yoxdur: Tessa masa pozasının kəsik barmaqları və qəhvə dəsti `SEKIL_EHTIYACLARI.md`-də, Tessanın gənc qız görünüşü `S2_plan.md` (e)-də. Burada yalnız yeni tapıntılar; köhnələri istinadla.

## Cədvəl

| fayl | tətbiqdə? | harada işlənir | problem | ciddilik |
|---|---|---|---|---|
| `assets/screens/l1/water_glass.webp` (= `cut/water_glass.webp`) | hə | `L1Boards.tsx` | **Sağ kənarda (sütun 309-319, sətir 135-213) yad fraqment**: kəsilmiş fincan sapı/nəlbəki qövsü (krem rəngli, qəhvəyi haşiyəli), şəkil sərhədində şaquli xətlə kəsilib. Stəkanın yanında "yapışmış ağ qövs" kimi görünür, həm də şəklin hüdudunu 40 px genişləndirir. `SEKIL_EHTIYACLARI.md` bu qövsü səhvən `backpack.webp`-də göstərib; backpack təmizdir, ağ qövs yoxdur | orta |
| `cut/tessa_*` (8 poza) | yox | S2 planı | Hamısı gənc qız kimi: yuvarlaq balaca üz, iri saç, kiçik bədən (adult qadın kanonuna uyğun deyil, `S2_plan.md` (e)). Anatomiya (barmaq, qol) təmizdir: talk/listen/think/puzzled/thanks/bye əlləri 5 barmaqlıdır | orta (kanon) |
| `sehne/p2_tessa_table.png` | yox | S2 | Barmaqlar alt kənarda kəsilir (təsdiq etdim: hər iki ovucun barmaq ucları yoxdur). Həm də qollar qalındır, bilək/ovuc keçidi yoxdur ("qalın borular") | yüksək (məlum) |
| `assets/screens/l1/table_lamir.webp` | hə | `tableArt.ts` | Barmaq ucları alt kənarda kəsilir (son sətirdə 148 qeyri-şəffaf piksel, dırnaqlar yarıdır); barmaqlar 4, baş barmaq yoxdur | aşağı-orta |
| `table_ilora.webp`, `table_cafeman.webp`, `sehne/p2_curly_table.png`, `p2_glasses_table.png` | hə / yox / yox | `tableArt.ts` | Barmaq ucları kadr kənarına toxunur (son sətirdə 57-83 piksel); kəsilmə yoxdur, amma boşluq (margin) yoxdur. 4 barmaq görünür | aşağı |
| `table_bun.webp` | hə | `tableArt.ts` | Barmaqlar kənardan ~5 px içəridə, tam | yoxdur |
| `assets/screens/r1/bun_neutral/bun_talk/curly_neutral/glasses_neutral.webp` (+`cut/cafeman_*`) | hə (cafeman yox) | `R1Boards.tsx`, `TaskScreens.tsx` | Qollar aşağı sallanır, əllər **barmaqsız yumruq/əlcək** kimidir (baş barmaq yoxdur) və bel kəsiyində ovuc yarım kəsilir. Masa pozalarındakı əllərlə üslub uyğunsuzluğu (eyni ekranda bir yerdə əl detallı, başqa yerdə yumruq). Boydan portretdir, kiçik göstərilir, ona görə aşağı | aşağı |
| `r1/bun_talk.webp` | hə | `R1Boards.tsx` | Ağız ayrıca yamaq deyil, bütöv poza (əl sinədə, baş sola əyik); neutral ilə eyni çərçivədə deyil (256 vs 232 px en), keçiddə bədən "tullanır". Əl ovucu və barmaqlar qalın, barmaq aralığı yoxdur | aşağı-orta |
| `assets/characters/{boy,girl,friend}.webp` 256x256 | hə | `TaskScreens.tsx` portraits | Sol kənarda salam verən əl kadrla kəsilib (əlin yarısı çölə çıxır); RGB (şəffaf deyil, krem fon). Digər şəkillərlə (`talk/*` HD) üslub eyni, amma bunlar köhnə, kiçik | aşağı |
| `talk/{ilora,lamir,tessa}` base + yamaqlar | hə | `talkingFaces.ts` | B/A/E/O/F ağız yamaqları, `blink`, `smile` bazaya düzgün oturur (7 yamaq x 3 xarakter kompozit edildi, sürüşmə, haşiyə və kənar xətti yoxdur). Kiçik qeyd: Tessanın `smile` yamağı yalnız ağızdır (3 KB), İlora/Lamirinki yanaq və gözü də dəyişir (gözlər qapanır); Tessada gülüşdə gözlər dəyişmir, daha az emosiyalı | aşağı |
| `cut/coffee_black/coffee_milk/milk_jug/sugar_bowl` | yox | S2 | Ağ porselen, yarı-realist kölgə; `tea_cup.webp` (bənövşəyi yarpaq, düz) ilə üslub fərqi (məlum). `teapot.webp` isə tea_cup üslubundadır, yəni qəhvə dəsti ilə teapot bir səhnədə olsa uyğunsuz | aşağı-orta |
| `cut/cheese.webp` | yox | u6d4_c08 | Boşqab + pendir **artıq var** (bənövşəyi haşiyəli boşqab, 320x237, 16 KB, anatomiya və üslub tea_cup ilə uyğundur). `SEKIL_EHTIYACLARI.md` §3a bunu "çatışmayan" sayır; yenidən çəkməyə ehtiyac yoxdur | yoxdur (köhnə qeyd düzəlir) |
| `cut/ilora_*`, `lamir_*` (hər biri 8 poza) | yox | S1 | Barmaqlar 5, qollar təbii, bel kəsiyi düzdür. Lamir `neutral`/`listen` yalnız çiyin-bel, əl yoxdur | yoxdur |

## Problem görünmür (kompakt)
- Atlas: `l1/bg_cafe_counter`, `bg_course_lounge`, `r1/bg_party_room` (fon, insan yoxdur), `tea_cup`, `sticky_note`, `note_torn`, `backpack` (qoşqu, fermuar, qövs yoxdur), `l1/table_*_talk.webp` (kiçik ağız yamaqları).
- `cut/`: hamısı hallandı: `ilora_*`, `lamir_*`, `tessa_*` (barmaq/qol), `cafeman_*`, `curly_*`, `glasses_*`, `bun_*` (yuxarıdakı yumruq qeydindən başqa), `croissant`, `cheese`, `envelope`, `business_card`, `keys`, `phone`, `umbrella`, `notebook`, `pushpin`, `note_folded`, `teapot`, `sugar_bowl`.
- Kənar halo: base və əşyalarda yarımşəffaf kənar piksellərdə açıq (parlaq) haşiyə sayı 0-9, qaranlıq fonda halo görünmür.
- Göz istiqaməti və simmetriya: İlora, Lamir, Tessa, köməkçilər hamısı kameraya baxır, simmetrikdir.

## ChatGPT promptları (yüksək/orta)

Üslub sözləri `SEKIL_EHTIYACLARI.md` §2 ilə eyni: "flat 2D storybook style, same outline weight and colours as references". Çıxış PNG kimi alınır, tətbiqə rembg + webp. KB: mövcud faylların ölçülməsinə görə.

### 1. `water_glass` (orta): ChatGPT-yə ehtiyac yoxdur
Düzəliş piksel təmizləməsidir: sütun 309-319-u şəffaflaşdırmaq (Pillow), sonra tətbiqdə 309 px eni. Ölçü ~16 KB (indiki 17.0 KB, ölçüldü). Yeni şəkil lazım deyil, AGENTS 16 təsirlənmir. Alternativ: `cut/`-dakı eyni fayl və `props_coffee.webp` vərəqindən stəkanı yenidən kəsmək.

### 2. Tessa masa pozası, barmaqlar kəsilməyib (yüksək, məlum, dəqiqləşdirilmiş)
Köhnə prompt (`SEKIL_EHTIYACLARI.md` §2) qalır, bir əlavə ilə (yeni tapıntı: qollar qalın borudur):
```
Redraw the first reference image (Tessa at a table). Keep EXACTLY the same character: dark purple voluminous curly hair with the orange star hair clip, brown skin, simple dot eyes with small lashes, soft smile, purple varsity vest with orange star over white t-shirt. Same flat 2D storybook style, same outline weight and colours as references 1-3.
She must look like a young ADULT woman (about 28), not a girl: slightly longer face, narrower jaw, shoulders a bit wider, head a bit smaller relative to the body.
Both hands rest fully on an invisible table edge, five fingers on each hand clearly separated and visible, thumb included, completely inside the canvas with about 60 px of empty margin below the fingertips. Slim forearms with a visible wrist and the hand drawing from the Ilora reference (reference 2).
Canvas 1024x1536 px, portrait, character centred, same scale and head position as reference 1. Transparent background (PNG with alpha). No table, no props, no text, no shadow.
```
Çıxış: 1024x1536, tətbiqdə 467x700 webp **~40 KB** (table_ilora 40, table_lamir 39 ölçüldü). Qeyd: adult baxışı üçün `talk/tessa/base` və `cut/tessa_*` də yenidən çəkilməlidir, əks halda masa pozası ilə söhbət başı uyğun gəlməz.

### 3. Tessa HD baş və pozalar (adult kanon, orta; S2_plan (e))
Referanslar: `docs/ekran-v2/vizual/chatgpt/hd2/09-Tessa-neutral.png`, `cut/tessa_neutral.webp`, `assets/characters/talk/ilora/base.webp` (yetkin üz nisbəti).
```
Redraw Tessa, same character (dark purple big curly hair with a small orange star clip, brown skin, dot eyes with lashes, purple and white varsity vest), but as a young adult woman in her late twenties: a longer, softer-contoured face, smaller eyes relative to the head, slimmer neck, head about 15 percent smaller relative to the shoulders. Waist-up, facing the viewer, head in the upper third. Same flat 2D storybook style and outline weight as the references. Transparent background, 1024x1536, no text.
```
Hər poza (neutral, talk, smile, listen, think, puzzled, thanks, bye): çıxış 1024x1536 -> webp ~25-30 KB (`cut/tessa_*` 21-26 KB, 313-384 px eni ölçüldü). Baş+yamaq sistemi (`talk/tessa/base.webp` 600x600, 31 KB + yamaqlar ~20 KB) yenidən qurulmalıdır, ~50 KB.

### 4. `r1` köməkçilər: baş barmaqlı əllər (orta, istəyə görə)
Yalnız R1 ekranı əl detallarını masa pozaları səviyyəsinə çatdırmaq istəsə:
```
Redraw this character exactly the same (same face, hair, clothes, colours, scale and position), but with the hands hanging naturally at the sides, relaxed open hands with four fingers and a visible thumb on each hand (no fists). Cut the picture at the waist so that the hands stay fully inside the canvas with a 40 px margin. Same flat 2D storybook style and outline weight. Transparent background, 464x832 px.
```
Hər biri (bun, curly, glasses): 232-258x416-427 webp ~17-22 KB (ölçüldü). `bun_talk` üçün ayrıca bunun ağız yamağı çıxarmaq, tək poza + ağız qatı (kiçik yamaq ~3 KB) daha yaxşıdır.

### 5. `table_lamir` barmaq margin (aşağı-orta)
```
Redraw the first reference exactly (Lamir at the table) but move both hands up by about 50 px so all fingertips and nails are fully inside the canvas with 40 px empty margin below them. Keep the hoodie, face and style the same. 1024x1536, transparent, no table.
```
Çıxış ~39 KB (indiki 39.8 KB, ölçüldü). Kiçik problemdir; sahib istəməsə, tətbiqdə masa üstündən örtülür (masa linii barmaq ucundan aşağıdadırsa).

## Sahibin qərarı
1. Tessa adult kanon: masa pozası + baş/poza dəsti yenidən çəkilsin? (~40 KB masa + ~25 KB x 8 poza + ~50 KB talk dəsti; tətbiqə qoyulacaq hissə AGENTS 16 təsdiqi tələb edir. İndi tətbiqdə `talk/tessa` ~51 KB-dır, yəni əvəzləmə halında artım ~0, yalnız masa pozası +40 KB.)
2. `water_glass.webp` piksel təmizləməsi — **gecə edildi** (17 Dek, Claude): sütun 280–319 şəffaf, stəkan dəyişmədi (orta fərq 0.75/255), 17 014 → 16 826 bayt. Bəyənməsən, köhnə fayl git tarixçəsindədir (`0c40fcec`).
3. `cut/cheese.webp` (16 KB) artıq çəkilib: S2/u6d4_c08 üçün tətbiqə +16 KB qoymaq? (köhnə §3a promptu lazım deyil.)
4. R1 köməkçilərində baş barmaqlı əllər (3 şəkil, eyni ölçü, +0 KB) və `bun_talk` yamağa çevrilsin? Yoxsa indiki halda qalsın.
5. `table_lamir` barmaq marginı (+0 KB) və qəhvə dəsti (ağ porselen) üslub qərarı (`SEKIL_EHTIYACLARI.md` §3) yeni şəkil sayılır, +~50 KB.
6. Boy/girl/friend 256 px avatarlarında kəsilmiş əl: köhnə portretlərdir, dəyişdirmək yeni şəkil sayılır; lazım deyilsə toxunmayaq.
