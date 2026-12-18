# Müvəqqəti vizualların siyahısı — 6 V2 ekranı (18 Dek 2026)

**Sahibin yeni daimi qaydası (18 Dek 2026):** dərs ekranında kodla çəkilmiş (müvəqqəti) əşya, personaj, mebel və məkan olmaz. Hamısı peşəkar illüstrasiya şəklidir: mövcud HD şəkil, yoxdursa sahibdən istənən yeni şəkil. Kod yalnız animasiya, işıq/təmas kölgəsi, yerləşdirmə, dinamik effekt (süd tökülməsi) və interfeys elementlərini (ikon, düymə) idarə edir. Əşya və ya personaj üçün sadə fiqurla müvəqqəti həll yoxdur; şəkil ehtiyacı gizlədilmir. Şəkil gözlənilən ekran “tamam” sayılmır.

Baxılan kod (HEAD `4978248c`, filial `claude/gifted-thompson-fr83ar`): `src/components/design/screens/{S2Act,S3Talk,TableScene,L1Boards,R1Boards}.tsx`, `TalkingFace.tsx`, `PhotoCard.tsx`, `ChatTimeline.tsx`, `TaskScreens.tsx` (Avatar), `parts.tsx` (CallPanel), `DesignLesson.tsx` (yerləşdirmə, :1420, :1514–1520, :1619). Şəkillərin ölçüsü `PIL` ilə ölçülüb (təxmin yoxdur). Telefonda baxılmayıb; piksel sıxlığı = şəklin eni ÷ ekrandakı pt (hədəf `PX_TARGET` = 3, `fit.ts:19`).

**Qeyd:** S2-nin fincan/süd qabı/şəkər qabı hazırda başqa agent tərəfindən `props_coffee.webp` kəsiklərinə çevrilir. Bu sənəd onları “əvəzlənir” kimi göstərir; HEAD-dəki köhnə kod sətirləri istinad üçündür.

---

## 1. Xülasə

| Say | Nə |
|---|---|
| **41** | yoxlanan ekran elementi (§2-də nömrələnib; +1 işıq/kölgə sətri) |
| **17** | sətir kodla çəkilmişdir (KÇ), qaydanı pozur — 13 ayrı əşya/məkan: masa, silueta, fincan, süd qabı, şəkər qabı, şəkər kubları, boşqab, lövhə, qapı+qar, ad kartı, çəhrayı kağız, pin, masa üstü+telefon gövdəsi (S2 fincan/süd/şəkər “əvəzlənir”) |
| **2** | şəkil heç yoxdur (açıq yer tutucu): Tessa masa pozası (S2), W1 foto kartı (15 tapşırıq) |
| **5** | aşağı həll (low-res, <3 px/pt): yaxın üz, S3 ofisiant, R1 qonaqlar, R1 fon, W1 başlıq üzü |
| **9** | mövcud HD şəkildən köçürülə bilən iş (§3 C1–C6 + pin, çəhrayı kağız): yeni şəkil lazım deyil |
| **7 + 3 + 15** | sahibdən yeni şəkil: 7 qəti (N1–N7), 3 şərti (N8–N10), W1 üçün 15 foto |
| **3** | sahibin qərarı gözlənir (§6): telefon çərçivəsi, şəkər kubları, foto yükü |

### Ən vacib çatışmayan şəkillər
1. **Masa** (`TableFront`): L1, S1, S2-də eyni kodla çəkilmiş taxta masa. Mebel qaydasına birbaşa ziddir. Yeni şəkil: `table_front_wood`.
2. **Tessa masa pozası** (yetkin qadın, barmaqlar tam): S2 üçün; indi onun yaxın üzü masanın arxasında dayanır. Prompt hazırdır (kəsik barmaq düzəlişi ilə).
3. **W1 foto kartı** (15 tapşırıq): `PhotoCard` boş, “Şəkil burada olacaq” yazılı qırıq xətli çərçivədir. Dərsin mənası şəkildən asılıdır (qardaş Elvin, həkim, nənə...).
4. **R1 lövhəsi və qapı**: lövhə (kod: qəhvəyi `View`), qapı + qar (`View`), pin (qırmızı dairə), ad kartı (ağ düzbucaqlı), çəhrayı yapışqan kağız, stol + telefon çərçivəsi (R1 “Cavabsız qalan”).
5. **L1 boşqabı**: öyrənənin boşqabı radial gradientli oval (`Svg`).
6. **Kafe/ofis kolleqası**: `u6d4_c08` təkrarında şəkil yoxdur, bir “neytral silueta” (kodla çəkilmiş) göstərilir. Şəkillər artıq var (`p2_glasses_table.png`, `p3_office.png`) — yeni şəkil lazım deyil, səs/ağız qatı lazımdır.

---

## 2. Tam siyahı

Qısaltma: **KÇ** = kodla çəkilmiş (qaydanı pozur), **AH** = aşağı həlli, **OK** = qayda uyğundur, **İ** = interfeys elementi (kod ola bilər).
Fayl yolları `src/components/design/…` (başqa yazılmayıbsa). “HD” sütununda yol və ölçü piksellə.

### 2.1 Ortaq (bir neçə ekranda)

| # | Ekran | Element | Fayl:sətir | İndi | Hazır HD? | Hərəkət |
|---|---|---|---|---|---|---|
| 1 | L1, S1, S2 | **Masa** (taxta üst, tökmə kölgə, kənar xətti, taxta liflər) | `screens/TableScene.tsx:25-48` (`TableFront`); istifadə: `L1Boards.tsx:184`, `TalkingFace.tsx:171` (S1), `S2Act.tsx:336` | **KÇ** (Svg gradient + qövslər; mebel) | yoxdur | **yeni şəkil** `table_front_wood` (§4, N1). Kod yalnız yerləşdirir + üst kölgəsi (işıq) qalır |
| 2 | S1, W1, S3 | **Adsız şəxsin silueti** (dairə + çiyin yolu) | `TaskScreens.tsx:57-62` (`Avatar`, “başqası”); S1 `u6d4_c08@review` (`speakScene.ts:11-12`: kafe işçisi yalnız `d4_c12@review`/`u6d4_c08` üçün, ofis təkrarında şəkil yoxdur) | **KÇ** (personaj) | `chatgpt/sehne/p2_glasses_table.png` 1024×1536, `chatgpt/sehne/p3_office.png` 1024×1536 | **mövcud şəkli işlət** (§3 C1). Yeni şəkil yox |
| 3 | S1 | **Yaxın üz** (Tessa, ya da yer şəkli olmayan S1) | `TalkingFace.tsx:103,123` (`TalkingFace`, `base.webp` 600×600 → 1,4×220 = 308 pt = **1,95 px/pt**) + `s.panel` stili (fon düz `d.purpleSoft`) | **AH**; fon yoxdur (düz rəng) | HD mənbə: `chatgpt/hd2/01-Ilora-neutral.png`, `05-Lamir-…`, `09-Tessa-…` 1024×1536; ağız qatları `chatgpt/agiz/*.png` 1024×1536 | **mövcud mənbədən yenidən ixrac** `base` 800×800 (≈46 KB, ölçüldü) və ağız yamaqlarını yenidən qur (`scripts/build-talking-faces.py`). Fon: S1 yer şəkli (SPEAK_PLACE-ə daxil etmək) |
| 4 | S1 | Video zəngdə “Sən” pəncərəsi | `TalkingFace.tsx:128` (`s.pip`) | **İ** (yazılı çip; şəkil iddiası yoxdur) | — | saxla; heç bir əşya çəkmir |
| 5 | S1 | Telefon zəngi kartı | `parts.tsx:263-290` (`CallPanel`), kod ikonu `phone` | **İ** | — | saxla |
| 6 | W1, S1, S3, R1 | Dairəvi portretlər `boy/girl/friend.webp` 256×256 (RGB, sol əl kəsik) | `TaskScreens.tsx:28,50-55` | **OK** (≤76 pt → ≤3 px/pt; bir qədər aşağı) | `hd2/*` baş şəkilləri | toxunma; istəyə görə HD baş kəsiyindən yenilə (S2 sonrası) |

### 2.2 S1 “Danış” (d4_c10, u6d4_c08)

| # | Element | Fayl:sətir | İndi | Hazır HD? | Hərəkət |
|---|---|---|---|---|---|
| 7 | İlora masa pozası | `TalkingFace.tsx:144-173` (`TableFace`) | **OK** 467×700, 215 pt → 3,3 px/pt | `assets/screens/l1/table_ilora.webp` | mövcud |
| 8 | Lamir masa pozası | eyni | **OK** | `assets/screens/l1/table_lamir.webp` 467×700 (barmaq ucu kənara yaxın: aşağı problem, `SEKIL_ANATOMIYA_AUDITI.md`) | mövcud; marginal düzəliş istəyə görə (§4 N2b) |
| 9 | Kafe işçisi (u6d4_c08) | `TableFace` stranger | **OK** | `table_cafeman.webp` 467×700 | mövcud |
| 10 | Fon `bg_course_lounge`, `bg_cafe_counter` | `tableArt.ts:19-22` | **OK** 1024×1536 (~3 px/pt) | `assets/screens/l1/bg_*.webp` | mövcud |
| 11 | Ofis kolleqası (`u6d4_c08@review`): şəkil yoxdur → silueta (#2) | `speakScene.ts:11-13`, `DesignLesson.tsx:1417-1420` | **KÇ** (silueta) | `p2_glasses_table.png` (tessa tərzli xanım, sarı kardiqan) + `p3_office.png` | §3 C1: tətbiqə yerləşdir; ona səs (`GIVE_ART_VOICE`) və ağız qatı lazımdır (`check-voice-identity`, `lipsync-scene.json`) |

### 2.3 S2 “Soruş və hazırla” (u6d2_c07; SCREENS_WAITING)

| # | Element | Fayl:sətir (HEAD) | İndi | Hazır HD? | Hərəkət |
|---|---|---|---|---|---|
| 12 | Fincan (qəhvə/çay, nəlbəki) | `screens/S2Act.tsx:235-252` (`Cup`) | **KÇ** — **`props_coffee.webp`-dən əvəzlənir** | `cut/coffee_black.webp` 320×279, `cut/coffee_milk.webp` 320×277 (qəhvə); `assets/screens/l1/tea_cup.webp` 276×320 (çay); 76 pt-də ≥3,6 px/pt | başqa agent əvəz edir. İki fincan eyni qutuya (320×279) gətirilməlidir (opaklıq keçidi) |
| 13 | Süd qabı | `S2Act.tsx:254-269` (`Adder`, süd) | **KÇ** — **əvəzlənir** | `cut/milk_jug.webp` 320×302 | əvəzlənir |
| 14 | Şəkər qabı | `S2Act.tsx:254-269` (`Adder`, şəkər) | **KÇ** — **əvəzlənir** | `cut/sugar_bowl.webp` 318×320 (ağ çini; `tea_cup` bənövşəyi yarpaqlı üslubdan fərqlidir, `SEKIL_ANATOMIYA_AUDITI.md`) | əvəzlənir; çay səhnəsində üslub uyğunsuzluğu görünsə → §4 N9 (şərti) |
| 15 | Şəkər kubları | `S2Act.tsx:260` (3 `Rect`) | **KÇ** (kiçik əşya) | `props_coffee.webp`-də yoxdur | **sahibin qərarı** (§6.2): ya dinamik effekt sayılır (kiçik hissəciklər), ya da `sugar_cube` şəkli (§4 N10) |
| 16 | Süd axını | `S2Act.tsx:341,446` (4 pt-lik `View`, ağ) | dinamik effekt | — | **OK** (qayda: süd tökülməsi koda aiddir). Çay rənginin tündləşməsi (`PROP.teaDark`, :321) sahibin qərarı ilə ləğv ediləcək |
| 17 | Rənglər `PROP` (`coffee`, `latte`, `tea`) | `S2Act.tsx:52` | KÇ rəngləri (şəkillər gələndə yalnız süd/şəkər effektinə qalır) | — | şəkil gələndə `PROP` silinir; opaklıq keçidi şəkillərlədir |
| 18 | Tessa masa pozası | `S2Act.tsx:271-282` (`PartnerFigure`, `pose=null` → `talk/tessa/base` 600×600) | **şəkil yoxdur** (yaxın üz masa arxasında) | `p2_tessa_table.png` 1024×1536 — **barmaqlar kəsik**, qollar borudur; `cut/tessa_*` gənc qız kimidir | **yeni şəkil** `table_tessa` (§4 N3). Sahibin son Tessa şəkli gələndə yerləşdirilir |
| 19 | Fon (qəhvə: `bg_cafe_counter`, çay: `bg_course_lounge`) | `S2Act.tsx:332` | **OK** | `chatgpt/bg_cafe_table.webp` 1024×1536 (masa səhnəsi üçün daha uyğun, S2_plan) | mövcud; seçim sahibə (S2_HESABAT §7) |
| 20 | Masa | #1 | **KÇ** | — | #1 ilə birlikdə |

### 2.4 S3 “Mini dialoq” (d4_c12)

| # | Element | Fayl:sətir | İndi | Hazır HD? | Hərəkət |
|---|---|---|---|---|---|
| 21 | Ofisiant pozası belə kəsik, 1,2× ekran hündürlüyü | `TalkingFace.tsx:178-188` (`StrangerPose`), `S3Talk.tsx:37` (`FIG_SCALE`=372/310 → 372 pt) | **AH**: 700 px / 372 pt = **1,88 px/pt** (hədəf 3) | `chatgpt/sehne/p2_cafeman_table.png` 1024×1536 | **mövcud mənbədən yenidən ixrac** 700×1050 (≈68 KB, ölçüldü; indiki 467×700 ≈39 KB → +29 KB). `table_cafeman_talk.webp` yamağı da yenidən qurulmalıdır (`build-table-art.py`) |
| 22 | Fon `bg_cafe_counter` | `S3Talk.tsx:217,268` | **OK** | mövcud | — |
| 23 | Balon/kart sütunu, ▶ | `S3Talk.tsx:349+` | **İ** | — | saxla |

### 2.5 L1 “Dinlə və et” (d4_c05)

| # | Element | Fayl:sətir | İndi | Hazır HD? | Hərəkət |
|---|---|---|---|---|---|
| 24 | Adamlar (İlora, Lamir, Nora, Ofisiant masa pozaları) | `L1Boards.tsx:19,30` (`TABLE_ART`) | **OK** | `assets/screens/l1/table_*.webp` 467×700 | mövcud (Lamir barmaq marginı kiçik qeyd) |
| 25 | Çay fincanı, su stəkanı | `L1Boards.tsx:31-34` | **OK** (tea 276 px / 31 pt ≈ 8,9 px/pt) | `tea_cup.webp`, `water_glass.webp` (sağ kənar qövsü 18 Dek təmizləndi) | mövcud |
| 26 | **Öyrənənin boşqabı** (oval, radial gradient) | `L1Boards.tsx:190-196` (`b.plate`, `Svg`) | **KÇ** (əşya) | yoxdur | **yeni şəkil** `tray_plate` (§4 N4) |
| 27 | Masa | #1 | **KÇ** | — | #1 ilə |
| — | Danışanın arxasındakı işıq (`b.glow`), əşyanın təmas kölgəsi (`b.contact`) | `L1Boards.tsx:169,244` | **OK** (işıq/kölgə) | — | saxla |

### 2.6 R1 “Oxu və et” (d4_c02, d4_c07)

| # | Element | Fayl:sətir | İndi | Hazır HD? | Hərəkət |
|---|---|---|---|---|---|
| 28 | Qonaq portretləri (`bun_talk`, `curly_neutral`, `glasses_neutral`) | `R1Boards.tsx:17-19,52-61`; `figH`=1,85×98 pt=181 pt | **AH**: 232–258 px / 181 pt = **~2,3 px/pt**; barmaqsız yumruq əllər (audit) | `chatgpt/sehne/p1_bun_*.png`, `p1_curly_*.png`, `p1_glasses_*.png` 1024×1536 (bel kəsiyi, əllər kadrdan çıxır — yumruq yoxdur) | **mövcud HD mənbədən yenidən ixrac** (neutral, `bun_talk` əvəzinə `p1_bun_talk.png`); `FIG_RATIO` yenilənir. ≈46 KB hər biri (bun 600×900, ölçüldü) |
| 29 | **Lövhə** (qəhvəyi `View`, haşiyə 6 pt) | `R1Boards.tsx:101`, `:132` (`n.board`) | **KÇ** (mebel/divar lövhəsi) | yoxdur | **yeni şəkil** `corkboard` (§4 N5) |
| 30 | **Qapı + qar** (göy `View` + ağ 25% qat) | `R1Boards.tsx:55`, `:122-124` (`n.door`, `n.snow`) | **KÇ** (məkan/qapı) | yoxdur | **yeni şəkil** `doorway_night` (§4 N6) |
| 31 | **Ad kartı** (ağ düzbucaqlı + qırmızı zolaq) | `R1Boards.tsx:58`, `:126-127` (`n.badge`) | **KÇ** (əşya) | `cut/business_card.webp` 320×196 (vizit kartı: başqa əşya) | **yeni şəkil** `name_tag_blank` (§4 N7); sahib `business_card` ilə razılaşsa lazım deyil |
| 32 | **Çəhrayı yapışqan kağız** | `R1Boards.tsx:36`, `:141-142` (`n.pink`, `n.pinkFold`) | **KÇ** (kağız) | `sticky_note.webp` (sarı) 320×306 | **mövcud şəkli rəngləndir** (Pillow ilə hue-shift → `sticky_note_pink.webp`, ~8 KB). Yeni şəkil lazım deyil |
| 33 | **Pin** (qırmızı dairə) | `R1Boards.tsx:129`, `:137` (`n.pin`) | **KÇ** (əşya) | `cut/pushpin.webp` 221×320 | **mövcud şəkli işlət** |
| 34 | Fon `bg_party_room` | `R1Boards.tsx:16,100` | **AH**: 720 px / ~340 pt ≈ **2,1 px/pt** | `chatgpt/bg_party_room.webp` 1024×1536 (mövcud, 68 KB) | **mövcud daha böyük versiyanı işlət** (≈44 KB, ölçüldü) |
| 35 | Çanta `backpack.webp` | `R1Boards.tsx:20,60` | **OK** (30 pt-də 277 px) | mövcud | — |
| 36 | **Yazı masası + telefon çərçivəsi** (“Cavabsız qalan”) | `R1Boards.tsx:145-146` (`n.desk` `#B98251`, `n.device` `#1E1B2E`, `:147-152`) | **KÇ** (mebel + telefon gövdəsi) | `cut/phone.webp` 280×320 (telefon, ayrıca əşya; çərçivə kimi uyğun deyil) | **yeni şəkil**: `desk_top_wood` (§4 N8) + telefon çərçivəsi (§4 N8b, **sahib qərarı** §6.1) |
| 37 | Qeyd kağızları (sarı/yırtıq) | `R1Boards.tsx:39` | **OK** | `sticky_note.webp`, `note_torn.webp` | — |

### 2.7 W1 “Cavab yaz”

| # | Element | Fayl:sətir | İndi | Hazır HD? | Hərəkət |
|---|---|---|---|---|---|
| 38 | **Şəkil kartı** (`PhotoCard`): boş çərçivə, yazı “Şəkil burada olacaq” | `PhotoCard.tsx:12-29` (kommentdə “code-drawn people were rejected”), `DesignLesson.tsx:1619` | **şəkil yoxdur** (açıq yer tutucu) — 15 `photo:` (u4d3_c05, u4d4_c05, u4d4_c17, u4d6_c11, u4d6_c14, u4d7_c07, u4x_c06, u5d1_c08, hər biri əsas + təkrar) | `chatgpt/hereket/17-Grandmother.png` 1254×1254 (nənə), `18-Grandfather-boy.png` 1774×887 (baba+oğlan) — yalnız 2 uyğun ola bilər; qalanı yoxdur | **yeni şəkil**, 15 foto (§5). Promptlar hazırdır |
| 39 | Söhbət lenti, balonlar, ✎, ▶ | `ChatTimeline.tsx` | **İ** | — | saxla |
| 40 | Başlıqda üz (`face: 'bun'`, d4_c09) | `TaskScreens.tsx:34,40-45` (`faceCrop`) | **OK/AH**: baş ~100 px ~48 pt-də → ~2,1 px/pt | `p1_bun_neutral.png` | #28 ilə birlikdə yenilə (`measure-faces.py`) |
| 41 | Səsli mesajın müddəti “0:03” | `DesignLesson.tsx` (`seconds`) | mətn hesabı (şəkil deyil) | — | məlum, ayrıca (YOXLAMA_VE_ISLER) |

### 2.8 Bu ekranlardan kənar, amma eyni qaydaya düşən (xəbərdarlıq)
`TaskScreens.tsx:594,605,619` — `RoomArt`, `TableArt`, `ShelfArt`: köhnə “nömrəyə toxun” səhnələri **kodla çəkilmişdir** (Svg 300×194). 13 tapşırıq (`drawn:` Bölmə 5 və 6 `pools.ts`). V2 S2 köçürməsinə (u5d3_c11, u5d4_c04 “otaq/rəf”) daxil olacaq; V2-yə keçəndə onlar şəkilsiz qala bilməz. Hazırda bu 6 ekrana aid deyil, amma 640-tapşırıq planında şəkil işi kimi gözlənməlidir.

---

## 3. Mövcud şəkillərdən köçürmə (yeni şəkil lazım deyil)

| # | İş | Mənbə (mövcud) | Hədəf | Ölçü | Qeyd |
|---|---|---|---|---|---|
| C1 | Ofis kolleqası (S1 `u6d4_c08@review`) | `chatgpt/sehne/p2_glasses_table.png`, `chatgpt/sehne/p3_office.png` | `assets/art/poses/table_glasses.webp` (467×700, ~35 KB), `assets/art/places/bg_office.webp` (720×1080 ≈ 37 KB, ölçüldü) | — | Səs/ağız: `p1_glasses_talk.png` (HD, mövcud) ağız yamağı üçün; yeni səs xəritəsi `GIVE_ART_VOICE` və yoxlama tələb edir |
| C2 | R1 qonaq HD | `sehne/p1_{bun,curly,glasses}_{neutral,talk}.png` | `assets/art/poses/guest_{bun,curly,glasses}.webp` 600×900 | ≈46 KB × 3 | Əllər kadrdan çıxdığı üçün yumruq problemi həll olur |
| C3 | S3 ofisiant HD | `sehne/p2_cafeman_table.png` | `table_cafeman.webp` 700×1050 | 67,8 KB | indiki 39 KB |
| C4 | Yaxın üz HD | `hd2/01,05,09-*-neutral.png` + `agiz/*.png` | `talk/<ad>/base.webp` 800×800 | 46 KB × 3 | yamaqlar yenidən qurulur |
| C5 | R1 fon | `chatgpt/bg_party_room.webp` 1024×1536 | `bg_party_room.webp` 1024×1536 | ≈44 KB | indiki 720×1080 |
| C6 | Pin, çəhrayı kağız | `cut/pushpin.webp`; `sticky_note.webp` rəngli | — | ≈8 KB | |

Tətbiq ölçüsü (AGENTS 16): C2 +≈0 (əvəz), C3 +29 KB, C4 +≈45 KB, C5 +≈19 KB, C1 +≈72 KB. Cəmi ≈ +165 KB (ölçülmüş yeni ixrac; əvəzlənənlər çıxıldıqdan sonra təxmini). Sahibin razılığı olmadan tətbiqə girmir.

### 3.1 Görülən iş (18 Dek 2026, axşam) — C1–C6 hamısı edildi
Hamısı bir boru xəttindən: `scripts/build-table-art.py` (masa pozaları, ağız yamaqları, yerlər, R1 qonaqları, R1 fonu, çəhrayı kağız, pin) və `scripts/build-talking-faces.py` (yaxın üz). Ölçülər `stat` ilə baytla ölçülüb (HEAD ↔ indi). Webp keyfiyyəti mövcud fayllarla eynidir (poza/fon 80, yamaq 90, üz 82, kiçik əşya 85).

| # | Nə edildi | Fayllar (HEAD → indi, bayt) |
|---|---|---|
| C1 | S1 `u6d4_c08@review`: ofis (`p3_office`) + kolleqa masa pozası (`p2_glasses_table`), ağız yamağı `p1_glasses_talk`-dan (baş piksel-piksel eyni, skript yoxlayır). `SPEAK_PLACE`/`SPEAK_STRANGER` = `office`/`glasses`; səs `strangerF` (`GIVE_ART_VOICE.glasses`; “Milk?” artıq `strangerF` ilə yazılıb), ağız xətti `lipsync-scene.json` → `lipSync.ts` (“Milk?” strangerF). Başlıqdakı dairəvi üz də onun şəklidir (`FACES.glasses`, baş qutusu `measure-faces.py` ilə ölçülüb). Silueta kodu (`Avatar` “başqası”) silinmədi: R1 “Cavabsız qalan” (Nora), W1 və başqa yerlər hələ işlədir | `l1/bg_office.webp` 0 → 60 204; `l1/table_glasses.webp` 0 → 43 440; `l1/table_glasses_talk.webp` 0 → 576 |
| C2 | R1 qonaqları Paket 1 HD pozalarından (`p1_bun_talk`, `p1_bun_neutral`, `p1_curly_neutral`, `p1_glasses_neutral`), hamısı bir kəsik və bir miqyas (`R1_GUEST_CROP`; Noranın başı şəklin 0,4066-sı — köhnə ilə eyni, ekranda baş ölçüsü dəyişmir). 388×545 = 3,0 px/pt (qonaq 181 pt). `FIG_RATIO` hamısı üçün 388/545. Yalnız tətbiqin göstərdiyi 4 fayl (`curly_talk`, `glasses_talk` istifadə olunmur → yaradılmadı). W1 başlıq üzü (Nora) eyni `bun_neutral`-dır → `faceBoxes.json` yenidən ölçüldü | `r1/bun_talk` 18 496 → 23 914; `r1/bun_neutral` 17 610 → 23 934; `r1/curly_neutral` 22 048 → 24 904; `r1/glasses_neutral` 22 544 → 27 670 |
| C3 | S3 ofisiant 700×1050 (372 pt-də 2,8 px/pt); ağız yamağı yenidən hesablandı (koordinatlar `tableArt.ts`), birləşdirmə ilə yoxlandı. `TABLE_RATIO` 0,6671 qalır (700×1050 = 0,6667: fərq <1 px) | `l1/table_cafeman` 37 298 → 64 196; `l1/table_cafeman_talk` 1 346 → 1 958 |
| C4 | Yaxın üz İlora və Lamir: `base` 800×800 + bütün 7 qat (B, A, E, O, F, blink, smile) eyni mənbə qatlarından (`agiz/qatlar`) yenidən; hər qat bazaya qoyulub baxıldı (ikiqat ağız, sürüşmə yoxdur). **Tessa toxunulmadı** (600, yetkin yenidən çəkiləcək). `build-table-art` üz yoxlaması 800-ə keçdi (keçir) | İlora 8 fayl: 58 630 → 84 892; Lamir: 61 584 → 90 974 (cəmi +55 652) |
| C5 | R1 fonu `chatgpt/bg_party_room.webp` 1024×1536 (q80) | `r1/bg_party_room` 26 264 → 42 532 |
| C6 | R1 pin = `cut/pushpin.webp` (72×104, 18 pt; iynənin ucu kağızın ortasına 5 pt girir); çəhrayı kağız = sarı `sticky_note` şəklinin rəngi `#F9C9D4`-ə köçürülüb (kölgə, qıvrım, xətt şəklin özününkü). Kodla çəkilən dairə və çəhrayı `View` silindi | `r1/pushpin.webp` 0 → 3 436; `r1/sticky_note_pink.webp` 0 → 7 246 |

**Cəmi ölçü dəyişikliyi:** 28 fayl, 265 820 → 499 876 bayt = **+234 056 bayt (+228,6 KB)**. Ən böyükləri: yeni ofis fonu (+60 KB), kolleqanın pozası (+43 KB), yaxın üzlər (+56 KB), ofisiant (+27 KB).
Qeyd: Lamir `blink` qatında gözlərin yerində zəif açıq dairə izləri var — köhnə 600 px versiyada da eynidir (`agiz/qatlar` mənbəsindən), yeni deyil; göz qırpımı 1 kadrdır.
Ekran şəkilləri (veb, 390×844, ×2): `docs/ekran-v2/hesabat-18dek-2/ekranlar/S1_u6d4_c08_tekrar_sual.png`, `S3_d4_c12_sual.png`, `R1_d4_c02_sual.png`, `R1_d4_c07_sual.png`. Telefonda baxılmayıb.

---

## 4. Sahibdən istənən yeni şəkillər (ChatGPT promptları)

### Ümumi başlanğıc (hər söhbətin 1-ci mesajı)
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

| # | Fayl | Harada | Ölçü / nisbət | Şəffaf? | Təxmini webp |
|---|---|---|---|---|---|
| N1 | `table_front_wood` | L1, S1, S2 | 1536×384 (4:1) | hə (kənar xəttindən yuxarı şəffaf) | ≈20 KB |
| N2 | `table_tessa` (+ N2b `table_lamir` fix) | S2, S1 (Tessa) | 1024×1536 (2:3) | hə | ≈40 KB |
| N3 | `tray_plate` | L1 | 1024×240 (≈4,3:1) | hə | ≈8 KB |
| N4 | `corkboard` | R1 | 1024×768 (4:3) | yox | ≈40 KB |
| N5 | `doorway_night` | R1 | 768×768 (1:1) | yox | ≈30 KB |
| N6 | `name_tag_blank` | R1 | 512×352 | hə | ≈6 KB |
| N7 | `desk_top_wood` | R1 | 1024×1024 | yox | ≈35 KB |
| N8 | `phone_frame` (şərti) | R1 | 1024×2048 | hə (ekran şəffaf) | ≈25 KB |
| N9 | `sugar_bowl_tea` (şərti, üslub uyğunsuzluğu) | S2 | 640×640 | hə | ≈17 KB |
| N10 | `sugar_cube` (şərti, §6.2) | S2 | 256×256 | hə | ≈3 KB |

(N1 = 3 variant istəyə görə: `table_front_wood_warm` kafe, `table_front_wood_light` kurs. KB: mövcud faylların nisbətinə görə təxmin, ölçülməyib.)

### N1 → `table_front_wood.png`
Referanslar (əlavə et): `docs/ekran-v2/vizual/chatgpt/sehne/p2_ilora_table.png` (əllərin masa kənarında dayandığı yer), `docs/ekran-v2/vizual/chatgpt/bg_cafe_table.webp` (kafe masası), `assets/screens/l1/tea_cup.webp` (xətt qalınlığı).
```
Prompt N1. Prop, transparent background. The NEAR EDGE of a wide round wooden table seen from the sitting person's side, slightly from above: a very gently curved top edge (like the front edge of a large round table), the warm wood surface with soft grain filling the canvas from that edge down to the bottom, a thin darker rim line along the edge. Same flat 2D storybook style, outline weight and soft cel shading as the references; warm medium-brown wood that matches the cafe and the course lounge backgrounds. Nothing on the table. Fully transparent above the edge. Canvas 1536x384 px, landscape 4:1, no text, no people, no cups, no shadow outside the table.
```
Qəbul: kənarın yuxarı qövsü simmetrikdir və sol-sağ kənara çatır (kod kəsir); əllərin dayanacağı xətt aydındır.

### N2 → `table_tessa.png` (Tessa masa pozası, yetkin)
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

### N3 → `tray_plate.png` (L1 öyrənənin boşqabı)
Referanslar: `assets/screens/l1/tea_cup.webp` (nəlbəki üslubu, bənövşəyi haşiyə), `docs/ekran-v2/vizual/chatgpt/props_coffee.webp` (çini, rəng).
```
Prompt N3. Prop, transparent background. One empty round serving plate seen from a low front angle so that it is a flat wide oval (about 4.3 times wider than tall): cream porcelain with a thin lavender rim, soft cel shading, same flat 2D storybook style and outline weight as the references. EMPTY, nothing on it, no shadow on the ground, no text. Canvas 1024x240 px, transparent background.
```
Qəbul: oval nisbət 4:1 – 4,5:1; boş; çay fincanı üstünə oturur (kod yerləşdirir, təmas kölgəsini çəkir).

### N4 → `corkboard.png` (R1 lövhə)
Referanslar: `assets/screens/r1/bg_party_room.webp` (rəng), `docs/ekran-v2/vizual/chatgpt/props_paper.webp` (kağız qeydləri üslubu).
```
Prompt N4. Background scene. A clean cork notice board seen straight on, filling the whole canvas, with a thin warm-brown wooden frame visible along the top edge only; fine light-brown cork texture, soft cel shading, same flat 2D storybook style as the references. COMPLETELY EMPTY: no papers, no pins, no notes, no text. Canvas 1024x768 px, landscape 4:3.
```
### N5 → `doorway_night.png` (R1 qapı: Ali gəlir / gedir)
```
Prompt N5. Background scene, square. The inside of a small house seen from the hallway: an open front door in the centre, beyond it a dark-blue winter night with light snow falling and a faint warm porch light; wooden door frame, a bit of warm hallway wall on both sides, floor at the bottom. The centre of the doorway is open and empty so that a character can be placed in front of it later. Same flat 2D storybook style as the references, palette: deep midnight navy, soft white snow, warm orange light. No people, no text. Canvas 768x768 px, 1:1.
```
Qeyd: “gəlir” və “gedir” eyni şəkildir; kod işıq səviyyəsini dəyişir (indi `doorOut`).
### N6 → `name_tag_blank.png`
```
Prompt N6. Prop, transparent background. One blank adhesive name tag: a white rounded-rectangle sticker with a solid red band across its top and a completely empty white area below, a very soft shadow, same flat 2D storybook style and outline weight as the references. NO text, no letters, no logo. Canvas 512x352 px, transparent.
```
### N7 → `desk_top_wood.png` (R1 “Cavabsız qalan”: masa üstü)
```
Prompt N7. Background scene, square. A wooden desk surface seen from straight above: warm medium-brown wood, fine grain, soft cel shading, a gentle light from the upper left, same flat 2D storybook style as the references. COMPLETELY EMPTY desk: no objects, no phone, no text. Canvas 1024x1024 px.
```
### N8 → `phone_frame.png` (şərti, §6.1)
Referans: `docs/ekran-v2/vizual/cut/phone.webp` (telefonun üslubu).
```
Prompt N8. Prop, transparent background. A modern smartphone seen straight from the front, dark navy body with a slim bezel and rounded corners, the whole screen area FULLY TRANSPARENT (empty, so that an interface can be shown through it), no buttons visible, same flat 2D storybook style and outline weight as the references. NO text, no logo, no reflections. Canvas 1024x2048 px, portrait 1:2, transparent background.
```
### N9 → `sugar_bowl_tea.png` (şərti: yalnız çay səhnəsində ağ çini qab `tea_cup` ilə uyğunsuz görünsə)
Referanslar: `assets/screens/l1/tea_cup.webp`, `docs/ekran-v2/vizual/cut/sugar_bowl.webp`.
```
Prompt N9. Prop, transparent background. ONE small sugar bowl with a lid slightly open and a few white sugar cubes visible, seen from a slightly elevated front angle, drawn in exactly the same style as the first reference (cream porcelain with a lavender-leaf pattern and thin lavender outline). Canvas 640x640 px, transparent, no shadow on the ground, no text.
```
### N10 → `sugar_cube.png` (şərti, §6.2)
```
Prompt N10. Prop, transparent background. ONE white sugar cube, slightly rounded edges, soft cel shading, flat 2D storybook style like the references, seen from a 3/4 angle. Canvas 256x256 px, transparent, no shadow, no text.
```

---

## 5. W1 foto kartı — 15 şəkil (§2.7 #38)

Şəkil dərsin mənasını daşıyır, buna görə hər biri ayrıdır. Ölçü: `PhotoCard` 78 % × ≤320 pt (≈260 × 150 pt, nisbət 1,73:1) → 3 px/pt üçün 780×450; sorğu **1280×720 (16:9)**, mərkəzə yaxın kompozisiya (kənardan 8 % kəsilə bilər), tətbiqə **960×540 webp** (≈25–40 KB, **ölçülməyib**; cəmi ≈0,4–0,6 MB: AGENTS 16 sahib razılığı və ya Bölmə 4/5 üçün yükləmə sistemi).
Fayl adı: `photo_<tapşırıq-id>[_review].png`. Foto qaydaları: şəkildə yazı yoxdur; ailə faktları kanona uyğun olmalıdır (`check-character-facts`, məs. qardaş Elvin, Tural, nənə) — promptlar yazılmazdan əvvəl bu yoxlamadan keçirilməlidir; **cavabı üzdən verməsin** (məs. yaş, ad, “atası”); hər foto tək səhnədir; canon personajlar eyni üz/geyimlə.

Hər prompt “ümumi başlanğıc”dan sonra yapışdırılır; “FOTO üslubu” sətri hamısında eynidir:
```
Photo style (use in every photo prompt): a friendly photo-like scene drawn in the same flat 2D storybook style as the references, soft warm light from the upper left, shown as a clean scene filling the whole canvas (no frame, no border), the subject centred, no text anywhere. Canvas 1280x720 px, landscape 16:9. Opaque background scene.
```

| # | Fayl | Tapşırıq (kod) | Mənzərə |
|---|---|---|---|
| 1 | `photo_u5d1_c08` | `unit5/lesson1.ts:136` | Lamir stolunun üstü: bir neçə tanış əşya və **ortada bir kiçik tanınmaz əşya** (məs. kiçik metal alət), kağızlar, bir fincan |
| 2 | `photo_u5d1_c08_review` | `:142` | Kafedə masa (Tessa masa arxasında); masanın üstündə bir kiçik tanınmaz əşya, yanında fincan |
| 3 | `photo_u4d3_c05` | `unit4/lesson3.ts:64` | **Elvin** (qardaş): gülümsəyən gənc kişi, ~25 yaş, otaqda tək |
| 4 | `photo_u4d3_c05_review` | `:74` | **Lamir** və yanında dostu **Tural** (qısa tünd saçlı, mavi köynək), ikisi də gülümsəyir |
| 5 | `photo_u4x_c06` | `unit4/exam.ts:79` | **Tessa** və yanında **kiçik qız** (~5 yaş), parkda |
| 6 | `photo_u4d7_c07` | `lesson7.ts:88` | **Ağ xalatlı kişi həkim** (~40 yaş), klinika koridoru, stetoskop |
| 7 | `photo_u4d7_c07_review` | `:98` | **Sinifdə qadın müəllim** (~35 yaş), lövhə önündə (lövhə boş) |
| 8 | `photo_u4d6_c14` | `lesson6.ts:85` | **dostun (F) kiçik oğlu** (~6 yaş), həyətdə top ilə |
| 9 | `photo_u4d6_c14_review` | `:91` | **Qonşunun babası** (~70 yaş, ağ saç, bığ), skamyada gülümsəyir |
| 10 | `photo_u4d6_c11` | `:254` | **dostun (F) nənəsi** (~70 yaş, ağ saç topuz, eynək); mövcud `hereket/17-Grandmother.png` istinad kimi |
| 11 | `photo_u4d6_c11_review` | `:260` | **Qonşunun oğlu** (~10 yaş), məktəb çantası ilə |
| 12 | `photo_u4d4_c05` | `lesson4.ts:95` | **Tessa** və yanında **yaşlı kişi** (~60 yaş) — “atası” nişanı yoxdur |
| 13 | `photo_u4d4_c05_review` | `:101` | **İlora** və yanında **kiçik qız** (~6 yaş) |
| 14 | `photo_u4d4_c17` | `:201` | **Tessa** və yanında **tanımadığı qadın** (~35 yaş, saçı topuz) |
| 15 | `photo_u4d4_c17_review` | `:210` | **İlora** və yanında **tanımadığı kişi** (~35 yaş, saqqal) |

Hər şəkil üçün prompt nümunəsi (qalanı cədvəldəki mənzərə ilə eyni quruluşda, yalnız “Scene” sətri dəyişir):
```
Prompt 15-W1-4. [Photo style line above]. Scene: LAMIR (canon, orange hoodie) standing next to his friend TURAL (a new character: short dark hair, blue shirt, friendly, same style), both smiling at the camera, shoulder to shoulder, in a bright street; waist-up. No text.
```
(Claude cədvəlin hər sətri üçün tam prompt faylını sahib “başla” dedikdən sonra hazırlayıb ayrıca sənəd kimi verə bilər; hazırda yalnız quruluş və mənzərələr təsdiqlənməlidir.)

---

## 6. Sahibdən qərar gözləyənlər
1. **Telefon çərçivəsi** (§2.6 #36): R1 “Cavabsız qalan”dakı telefon gövdəsi (qara yuvarlaq çərçivə + canlı söhbət interfeysi) əşya sayılır, yoxsa interfeys? Əşya sayılsa → N8 (`phone_frame`) + masa üstü N7. İnterfeys sayılsa → çərçivə kodda qalır, yalnız masa üstü şəkil olur.
2. **Şəkər kubları** (§2.3 #15): kiçik kublar dinamik effekt (hissəciklər) sayılır, yoxsa N10 şəkli?
3. **Foto ölçüsü/yük**: 15 foto ≈0,4–0,6 MB (ölçülməyib); tətbiqə daxil olsun, yoxsa Bölmə 4/5 şəkilləri yükləmə sistemi ilə (AGENTS 16)?

---

## 7. Ortaq şəkil kitabxanası (ingilis, alman, rus və gələcək kurslar)

**İndiki quruluş (ölçülüb/oxunub):** `assets/screens/l1/*` (10 fayl) və `assets/screens/r1/*` (8) — şəkil ekrana görə qovluqlanır; `assets/characters/{boy,girl,friend}.webp`, `assets/characters/talk/{ilora,lamir,tessa}/*` (dilsiz, personaj üzrə); `assets/mascot/*`; səs dilə görə: `audio-remote/en/...` (`REMOTE_AUDIO_LANG='en'`, `src/config/remoteAudio.ts:13`), tətbiq daxili `assets/audio/*`. Mənbə şəkillər (PNG 1–3 MB, bundle-a girmir) `docs/ekran-v2/vizual/{chatgpt,cut}`. `src/data/screens/tableArt.ts` `scripts/build-table-art.py` ilə yazılır (OUT=`assets/screens/l1`). Şəkillərin içində **mətn yoxdur** (hər promptda “NO text”): bütün yazılar kodda, odur ki, şəkillər dildən asılı deyil və olduğu kimi alman/rus/gələcək kurslarda işləyir. Dilə bağlı yalnız səs (`audio-remote/<dil>/`) və mətnlərdir.

**Təklif:** dilsiz şəkil kitabxanası `assets/art/` (yeni, `assets/screens/`-in yanında). Yeni şəkillər birbaşa buraya düşür; mövcud fayllar yalnız lazım olanda köçürülür.
```
assets/art/
  places/      bg_cafe_counter, bg_course_lounge, bg_party_room, bg_cafe_table, bg_office  (+ gələcək: bg_*)
  furniture/   table_front_wood, corkboard, desk_top_wood, doorway_night, tray_plate, phone_frame
  props/       tea_cup, water_glass, coffee_black, coffee_milk, milk_jug, sugar_bowl, sugar_cube,
               backpack, sticky_note, sticky_note_pink, note_torn, pushpin, name_tag_blank
  poses/       table_<ad>(.webp + _talk.webp), guest_<ad>
  photos/      photo_<id>.webp      (W1; kurs-ortaq)
characters/ (mövcud assets/characters/* qalır: talk/<ad>/*, boy|girl|friend)
mascot/     (mövcud assets/mascot/* qalır)
```
**Nə köçməlidir (minimal):**
1. **Heç nə indi köçmür.** Yeni şəkillər (N1–N10, 15 foto, C1, C5) `assets/art/...`-ə yazılır.
2. Köhnə qovluqlar **yalnız ayrı bir addımda** (sahib təsdiqi) köçür: `assets/screens/l1/{bg_*,table_*,tea_cup,water_glass}` və `assets/screens/r1/*` → `assets/art/{places,poses,props}/`. Dəyişdiriləcək yerlər (grep ilə tapıldı): `src/data/screens/tableArt.ts` (generasiya olunur → `scripts/build-table-art.py:22` `OUT`), `scripts/measure-faces.py:24,26`, `src/data/faceBoxes.json:3,14`, `L1Boards.tsx:31-34`, `R1Boards.tsx:15-22`, `TaskScreens.tsx:33-36`, `designLessonTypes.ts:138` (şərh). `assets/characters`, `assets/mascot`, `src/data/talkingFaces.ts` dəyişmir.
3. Mənbə PNG-lər `docs/ekran-v2/vizual/chatgpt/` içində qalır, yenilər `docs/ekran-v2/vizual/chatgpt/yeni/`-yə.
4. Ölçü (AGENTS 16): Metro yalnız `require` olunan faylı daxil edir, ona görə `assets/art/` boş qala bilər; yeni şəkil tətbiqə yalnız sahib razılığı ilə qoşulur. Tətbiq ölçüsü artımı üçün gələcəkdə şəkillər də səs kimi yüklənə bilər (`audio-remote/<dil>/` kimi dilsiz `art-remote/` — sahibdən soruş, indi qurulmur).
5. Üç yeni kurs (de/ru) üçün: şəkillər olduğu kimi qalır; yalnız `audio-remote/de/`, `audio-remote/ru/` və mətn faylları yeni olur. Yeni dil üçün şəkil adlarında dil kodu yoxdur.

---

## 8. Hansı ekran “tam” deyil (şəkil gözləyənlər)

| Ekran | Müvəqqəti qalan hissələr | Gözlədiyi şəkillər |
|---|---|---|
| S1 | Tessanın yaxın üzü 600 px (yetkin yenidən çəkiliş gözlənir). Masa = N1 şəkli (18 Dek, ortaq `TableFront`); kafe işçisi və ofis kolleqası göz qırpır (sahibin blink şəkillərindən yalnız göz qatı) | Tessa (C1, C4 İlora/Lamir edildi 18 Dek) |
| S2 | fincan/süd/şəkər (əvəzlənir), Tessa pozası yoxdur, şəkər kubları. Masa = N1 şəkli (18 Dek: ortaq `TableFront` dəyişdi, `S2Act.tsx`-ə toxunulmadı — S2 ekranında ayrıca baxılmalıdır) | props kəsikləri (gedir); N2; N10 (şərti) |
| S3 | — (ofisiant HD, C3; masa = N1, ofisiant göz qırpır — 18 Dek) | — |
| L1 | — (masa = N1, boşqab = N3, 18 Dek) | — |
| R1 | — (18 Dek: lövhə = N4 `corkboard`, masa üstü = N7 `desk_top_wood`, qapı = N5 `doorway_night` — kod yalnız “gəlir” üçün işığı azaldır, `scene.doorInDim`; ad kartı = N6 `name_tag_blank`, telefon gövdəsi = N8 `phone_frame` üç hissədə, çat dinamik interfeysdir; `d4_c07@review` artıq İlora/Lamir/Nora ilə, silueta yoxdur) | — |
| W1 | şəkil kartı boş (15 tapşırıq) | 15 foto (§5) |

**N1, N3–N8 və göz qırpma qatları (18 Dek 2026, axşam):** hamısı `scripts/build-table-art.py`-dan (numpy-siz), ortaq kitabxanaya `assets/art/{props,places}/` (göz qatları `assets/screens/l1/table_<ad>_blink.webp`, pozanın yanında). Ölçülər (`stat`, bayt; hamısı yeni fayl): `props/table_front_wood` 7 880 (768×329 — şəklin orta yarısı, səhnənin eni; 1,9–2,3 px/pt, mənbədən böyük deyil), `props/tray_plate` 9 392 (384×89, 3 px/pt), `places/corkboard` 62 806 (1024×676), `places/desk_top_wood` 37 628 (1024²), `places/doorway_night` 10 944 (372×276, 3 px/pt), `props/name_tag_blank` 956 (72×47), `props/phone_frame_{top,mid,bot}` 7 342 + 284 + 6 330 (949 px en, 3,0 px/pt), göz qatları `cafeman` 4 094, `bun` 3 694, `glasses` 3 186. **Cəmi +154 536 bayt (+150,9 KB).** Ən böyüyü lövhədir (q80; q70 = 42 338, 768 px = 37 336 — sahib istəsə). Silinən kod: `TableFront`-un Svg taxtası (qradiyent, liflər, kənar xətti), L1 boşqabının Svg ovalı, R1 `n.board`/`n.door`/`n.snow`/`n.badge`/`n.desk`/`n.device` rəngləri və `scene.table*`/`plate*` tokenləri. Masa kənarının forması şəklin özündən ölçülür (`TABLE_FRONT.dip`); S1 və S3-də masa barmaq uclarından keçir (`tableUnder`), L1 onsuz da `dip` ilə yerləşdirir. Göz qatı: blink şəklinin öz dərisi işlədilmir (bun-da açıq dairələr var idi) — dəri pozanın öz dərisindən doldurulur, kirpik xətti blink şəklindən; 3× böyüdülüb baxıldı.
