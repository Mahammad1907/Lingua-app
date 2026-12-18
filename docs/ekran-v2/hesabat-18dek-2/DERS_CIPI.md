# KindChip — adaptiv dərs çipi (18 Dek 2026)

## Dizayn
- `LessonCaption` artıq mətn **və ya seqmentlər** daşıyır: `['Dərs 3', '1-ci hissə']` (vacib olan birinci). Qısa forma struktur yolla çıxır (ilk seqment + növ), mətn kəsmə yoxdur.
- Çip öz yerini ölçür: görünməz, hündürlüyü 0 olan tam çip nüsxəsi yer istəyir → yer varsa slot = tam çipin eni, yoxdursa slot = real boş yer. Gizli mətnlər hər variantın təbii enini verir (modul səviyyəli keş — eyni etiketlər hər kartda təkrar ölçülmür).
- Addımlar (ilk sığan): 1) `DƏRS 3 · 1-Cİ HİSSƏ · DANIŞIQ` → 2) `DƏRS 3 · DANIŞIQ` → 3) eyni, hərf aralığı 0 → 4) şrift kiçilir, ən azı 0.8 (LONG_WORD_SCALE) → 5) 0.8-də 2 sətir. Heç vaxt “…”. Yer çatmayanda 6 pt ehtiyat (CHIP_SPARE; GitHub şriftləri 1–5 pt enli).
- Əsaslandırma: 2-ci addım ilk düşür, çünki başlıq (Header) hissəni onsuz da göstərir. 3–5 addımlar yalnız DE/RU kimi uzun dillər üçün ehtiyatdır; AZ-da 360-da da 2-ci addım kifayət edir.
- Ekran oxuyucusu həmişə tam: “Dərs 3 · 1-ci hissə, Danışıq”.
- Titrəmə yox: ölçü hazır olana qədər görünən çip opacity 0 (layout dəyişmir, tək sətir); keşə görə sonrakı kartlarda dərhal hazırdır.
- `inRow` (Kömək yanında): slot sıxılır, Kömək yerində qalır. Kömək-in ölçü nüsxəsi `short` alır → sıra: əvvəl çip qısalır, yalnız qısa çip də sığmayanda Kömək dəyirmi lampaya keçir (`helpTight`). `tight` mənası eyni (hərf aralığı 0).
- Bir davranış bütün ekranlarda (qayda 8): bütün `KindChip` çağırışları eyni komponentdir.

## Fayllar
- `src/components/design/parts.tsx` — `LessonCaption` tipi (~71), `CHIP_SIDE/CHIP_SPARE` (91), `KindChip` (100–141), stillər `kindSlot/kindInRow/kindGhost/kindMeasureBox/kindMeasure` (421–425).
- `src/components/design/DesignLesson.tsx` — `lessonCaption()` seqmentləri, `lessonLabel` = onların birləşməsi (başlıq/audit dəyişmir) (2112–2122); provider `lessonCaption(lesson)` (~1965); Kömək ölçü nüsxəsinə `short` (1477). Başqa yerə toxunulmadı.
- `TaskScreens.tsx` dəyişmədi (`part ? '' : caption` hər iki tiplə işləyir).

## Yoxlama (lokal Chromium, web export)
| Ölçü | Əvvəl (HEAD parts+DesignLesson) | Sonra |
|---|---|---|
| 360x640 | 1447 ekran, 0 problem | 1447 ekran, 0 problem |
| 360x740 | 0 | 0 |
| 375x667 | 0 | 0 |
| 390x844 | 0 | 0 |
| 430x932 | 0 | 0 |
Qeyd: “əvvəl” versiyada çip `maxWidth` olmadan kartdan kənara daşırdı, amma audit bunu tutmur (ellipsis yoxdur) — fərq rəqəmdə görünmür, şəkildə görünür. Yeni versiyada daşma əvəzinə qısa forma göstərilir; 0 “kəsik mətn”. JSON: `fit_chip.json`, `fit_chipbase.json`.
- tsc: yeni xəta yoxdur (proj-də 6 köhnə xəta əvvəl də, sonra da eyni).
- check-all (NODE_PATH tsdeps): 65 keçdi, 0 paket yoxdur, 2 səhv — `check-remote-audio` (Bölmə 6 səsləri) və `check-remote-images`: digər agentlərin gedən işi, çipə aid deyil.
- Telefonda (native) yoxlanmayıb. Pseudo-uzun (DE/RU) mətnlə ayrıca sınaq edilməyib — 3–5 addımlar kodda var, ölçülməyib.

## Şəkillər (360x640, deviceScaleFactor 1, audit səhifəsindən)
- Qısa: `scratchpad/shots/chip_short_360x640.png` — “DƏRS 1 · MÜƏLLİM İZAHI” (tam forma sığmır).
- Tam: `scratchpad/shots/chip_full_360x640.png` — “DƏRS 1 · 1-Cİ HİSSƏ · YENİ SÖZ”.
