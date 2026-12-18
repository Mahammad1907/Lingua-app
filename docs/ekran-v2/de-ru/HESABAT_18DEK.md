# DE/RU mətn kəsilməsi və sığma düzəlişi (18 Dek 2026)

Nəticə: yalnız brauzer ölçməsi (web export, Chromium, 360x640). Telefonda (iOS/Android) yoxlanmayıb.
`adjustsFontSizeToFit` veb-də işləmir, ona görə onun təsiri ölçülməyib.

## Metod
- Tətbiqdə DE/RU lokalı yoxdur (`src`-də Deutsch/Русский axtarışı boşdur). UI mətnləri Azərbaycan dilindədir.
- Əvvəlki not: `docs/ekran-v2/vizual/DIL_UZUNLUQ_YOXLAMASI.md` (7-10 ekranlıq nümunə). Yoxlama skripti itmişdi, yenidən yazdım.
- Skript: `docs/ekran-v2/de-ru/pseudo.cjs`. Layihədə yoxdur, fayl yaradılmayıb.
- Skript `src/app/audit.tsx`-in 1447 ekranını (bütün dərslər, əsas və təkrar variant) açır. Azərbaycan hərfli UI sözlərini uzun DE/RU sözlərlə əvəz edir.
  - DE: qısa söz +4 hərf, ≤7 hərf ×1.5, qalanı ×1.35.
  - RU: ≤5 hərf +3, qalanı ×1.25.
  - İngilis dərs mətni dəyişmir.
- Əlavə ölçülər (DOM): ekrandan çıxan element, düymədən çıxan mətn, ellipsis/clip, sözün ortadan qırılması (defisdən qırılma sayılmır), gizli (opacity 0) ölçü nüsxələri çıxarılıb.
- Mətnlər sünidir (təbii tərcümə deyil, sözlər birləşir). Real mətndən sərt ola bilər.
- Əvvəl-sonra eyni export üsulu: `web_base` (düzəlişdən əvvəl) və `web_after2` (sonra). Digər agentlərin yarımçıq faylları snapshot-a düşə bilər.

## Tapılan problemlər (əvvəl, 360x640)
| ekran / element | dil | nə olur |
|---|---|---|
| KindChip "DƏRS N · N-Cİ HİSSƏ · NÖV" (bütün dərslər) | DE, RU | `numberOfLines={1}` → "…" ilə kəsilir (271 / 280 kartda kəsik mətn) |
| Capsule (Kömək, Mətni göstər, İndi danışa/dinləyə bilmirəm, Nümunə...) | DE, RU | etiket enə sığmır, ekrandan çıxır (216 / 175 element) |
| W1/ChatTimeline və S3 ChatThread başlığı | DE | göndərən adı Kömək kapsulu ilə sıxılır, hərf-hərf qırılır |
| S1 yan düymə etiketləri (Yaz/Kömək, SideButton) | DE, RU | enə nəzarət yox, mikrofona keçir |
| Söz-söz izah (Segments, "Söz-söz izah" lövhəsi) | DE, RU | mənanın ən uzun sözü seqmentdən geniş, qonşuya keçir |
| MainButton / SheetOption / ChoiceOption / Chip | DE, RU | uzun etiket 1 sətirdə çıxır və ya yer ayrılmır |
| CallPanel adı, PhotoCard göndərən, NewTaskScreens şəxs/sətir dəyəri, StonesReview məqsəd | DE, RU | 1 sətir, kəsilir |

Ölçü (DE əvvəl): 216 ekrandan çıxan element, 90 clip/ellipsis, 26 düymədən çıxan mətn.

## Düzəlişlər (fayl:sətir, dəyişmə sonrası nömrələr)
- `src/components/design/parts.tsx`
  - 85: `LONG_WORD_SCALE = 0.8` (tətbiqdə artıq olan 0.8 mənzili).
  - KindChip ~93: `numberOfLines={1}` → `2`, `lineHeight: 18`, `maxWidth: '100%'` (ellipsis əvəzinə 2 sətir).
  - Capsule ~104: etiket `numberOfLines={2}` + `adjustsFontSizeToFit` (min 0.8) + `flexShrink: 1`, mərkəzləşmə. Stil: `flexShrink: 1`, `maxWidth: '100%'`, `paddingVertical`. İkon `flexShrink: 0`. `minHeight` 44/38 dəyişməyib.
  - SideButton ~114: `numberOfLines={2}`, `adjustsFontSizeToFit` (min 0.8), `maxWidth: 84`.
  - MainButton ~126: etiket 2 sətir + `adjustsFontSizeToFit` (min 0.8), `flexShrink: 1`, `paddingVertical: 6`.
  - Chip: `maxWidth: '100%'`, mətn `flexShrink: 1`.
  - SheetOption: mətn `flex: 1` (sətirləyir). ChoiceOption: `paddingVertical: 8` (3 sətirlik variant üçün).
  - CallPanel adı (273): `adjustsFontSizeToFit` (min 0.8).
- `src/components/design/ChatTimeline.tsx` 39, 73-74: ad `minWidth: 96`; help `helpSlot` (`flexShrink: 1`, `maxWidth: 45%`), kapsul etiketi orada sətirlənir.
- `src/components/design/TaskScreens.tsx`
  - ChatThread başlığı ~206-208, stil ~1309: eyni (`minWidth: 96` + `helpSlot`).
  - Segments ~1147, ~1171-1176, minWidth ~1183: görünməz ölçmə nüsxəsi mənanın ən uzun sözünü də ölçür, seqment enə görə minWidth alır (söz ortadan qırılmır).
- `src/components/design/NewTaskScreens.tsx` ~119, ~394; `PhotoCard.tsx` 20; `StonesReview.tsx` ~146 (+ `goalText` `flexShrink: 1`): 1 sətir yerlərdə `adjustsFontSizeToFit` (min 0.8).
- Heç bir söz/mətn üçün xüsusi qayda yoxdur. Fontlar 0.8 miqyasından aşağı düşmür. 44 pt hədəflər saxlanılıb (`minHeight` dəyişməyib).

## Əvvəl / sonra (360x640, 1447 ekran)
Hər sütun: DE | RU. Az = nəzarət (orijinal dil).
| ölçü | əvvəl | sonra |
|---|---|---|
| kəsik mətnli kart (audit "cut") | 271 \| 280 | 29 \| 29 |
| ekrandan çıxan element | 216 \| 175 | 0 \| 0 |
| clip/ellipsis element | 90 \| 89 | 8 \| 7 |
| düymədən çıxan mətn | 26 \| 28 | 11 \| 10 |
| sözü ortadan qıran mətn | 29 \| 17 | 30 \| 11 |
| Az (orijinal): audit sətri / cut | 0 / 0 | 0 / 0 |
| Az: düymədən çıxan | 2 | 0 |

Qeyd: ilk (daha sərt) pseudo-keçid DE 320, RU 251 kəsik kart göstərmişdi. Sonrakı real-yaxın versiyada rəqəmlər cədvəldədir.

Diqqət: "sürüşən/uyğunlaşmayan" kart sayı artdı (DE 271 → 313, RU 300 → 340). Səbəb: kəsilən mətn indi sətirlənir və kart hündürləşir. Kəsilmə əvəzinə mətn görünür və tətbiqin öz sığdırması (`SnugFit`/`DenseFit`) işə düşür. Bunlar kəsilmə deyil, məzmunun artması. Kartın ekrana tam sığması üçün DE/RU üçün ayrıca dizayn lazımdır.

## Qalan işlər / məlum məhdudiyyətlər
1. `adjustsFontSizeToFit` yalnız telefonda təsir edir (veb sayğacı "sonra"da qalıq düymə-çıxışlarını göstərir). Qalanlar 1-16 px: yalnız 17+ hərfli sünidir tək sözlərdə ("Wiederholungantwor." tipli). Telefonda yoxlamaq lazımdır.
2. 29 kartda hələ kəsik mətn (DE/RU), əsasən `PhotoCard`-ın göndərən adı ("Şəkil: …" kartı, 218/198 px). Pseudo "və" sözünü ada daxil edir. Real adlar tərcümə olunmur, ona görə real problem deyil. Bir ellipsis elementi (94 px, `Wieder…` / `Повто…`, ata aria-label yoxdur) aydınlaşdırılmayıb.
3. Hər söz-söz izah ("Söz-söz izah") hələ 1 halda 4-7 px çıxır: bütün sətir dolu olanda seqmentin minimum eni sətrin enindən böyük ola bilər. Real tərcümədə yoxlamaq lazımdır.
4. RN avtomatik tire (hyphenation) yalnız Android-də (`android_hyphenationFrequency`), iOS-da yoxdur. Yumşaq defis üçün hecalama lüğəti lazımdır; paket əlavə etmədim, edilməyib.
5. Toxunma hədəfi: `small` Capsule 38 pt (hitSlop 6 ilə ~50 pt). Mövcud dizayn dəyişməyib. DOM-da 44-dən kiçik 570 element var (söz çipləri, 1x pilulu, mətn içi sözlər). Hamısı Az-da da eyni, bu işlə bağlı deyil.
6. Toxunulmayan fayllarda qalan (siyahı): 
   - `DesignLesson.tsx` — KindChip/Capsule yenisinə uyğun işləyir, dəyişiklik lazım deyil. S1 `utilRow` (~1558) Capsule ilə 10 px boşluq; Capsule `flexShrink: 1` ilə həll olundu.
   - `LiveChat.tsx`: `miniWho`, `miniQ`, `outOkText`, `doneStripText` 10.5–13 pt və `numberOfLines={1}`; fontlar artıq minimumdan kiçikdir, toxunmadım.
   - S2/TableScene/S3Talk: yoxlanılmadı (qadağa), `S3Talk` Capsule-ları parts.tsx-in yeni davranışını alır.
7. `npx tsc --noEmit` səhvləri mənim fayllarımda yoxdur. Səhvlər başqa agentlərin faylında (DesignLesson.tsx 661, 785, 1835, 1942, 2134) və `TaskScreens.tsx:1117` (`structure` possibly undefined, `LearnView`, mənim dəyişdirdiyim sətir deyil). Siyahı kimi verilir, düzəldilməyib.
8. `npx eslint`: mənim dəyişdirdiyim sətirlərdə xəta yoxdur (əvvəlki React Compiler xətaları toxunulmamış sətirlərdə).
9. `check-all` (NODE_PATH ilə): 64 keçdi, 0 səhv.
10. Yoxlama: yalnız 360x640 (əsas ölçü). 390x844 və başqa ölçülər sonrakı keçidə qalıb.
11. Dəyişikliklər commit edilməyib.

## Əlavə (18 Dek, CI nəticəsi)
- Dərs çipi (KindChip) əvvəlki vəziyyətinə qaytarıldı: GitHub-un 360×640/360×740 ölçüsündə 2 sətrə keçəndə u2d3a_c04 3–5 pt sürüşdü, `maxWidth` ilə bir sətirdə isə 63–75 kartda “kəsik mətn” oldu (yerli Chromium-da hər ikisi sığırdı). Çipin DE/RU sığması qalan işdir: qısa başlıq variantı (məs. “DƏRS 3 · NÖV”) dar ekranda — sahibin dizayn qərarı ilə.
- `choice` daxili boşluğu 8 → 4 (Azərbaycan 3 sətirlik seçimlər hündürləşməsin).
