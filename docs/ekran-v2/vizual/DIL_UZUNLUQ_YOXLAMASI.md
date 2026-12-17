# Dil uzunluğu yoxlaması (nümunə, DE/RU)

Tarix: 17 Dek 2026. Bu yalnız **nümunə yoxlamadır**, tam test deyil.

## Metod və hədləri
- Veb ixrac (localhost:8796), Playwright/Chromium. Ekran tək açılır (`only=`), 2,5 s gözlənir.
- `[dir="auto"]` altındakı mətn düyünlərindən yalnız Azərbaycan hərfli (əğıöüşç) və ya qısa UI sözü olanlar dəyişdirilir; ingilis dərs mətni toxunulmazdır.
- DE: ~35% uzun, alman tipli mürəkkəb sözlər (Antwortmöglichkeiten, Spracheingabe...). RU: ~25% uzun, kiril. Sonra 800 ms gözlənir, ölçülür.
- Ölçü: səhifə sürüşməsi, kəsik mətn (ellipsis/line-clamp), enin xaricinə çıxan element, `scrollWidth > clientWidth` olan düymə/element.
- Ölçülər 360x640 və 390x844; rejimlər orijinal, DE, RU. 10 ekran: 7 pilot + d4_c03, d4_c04 (d4_c01 boş açıldı, ölçüyə daxil deyil, nəzarət kimi sayılmır).

Hədlər (vacib):
- Tətbiqin öz sığdırması `onLayout` ilə işləyir. Bu brauzer yaxınlaşmasıdır, **telefon testi deyil**. RN-Web-in ResizeObserver ilə yenidən ölçməsi telefondakı `TalkFit`/`fit.ts` addımları ilə eyni olmaya bilər.
- Mətn əvəzləmə təbii tərcümə deyil: sözlər bəzən qarışıq çıxır (məs. "Kafedəsən.про"). "4 · OXU" kimi Azərbaycan hərfsiz başlıqlar dəyişmədi (başlıq hissəsi yalnız qismən uzandı).
- Yalnız ilk vəziyyət ölçüldü. Cavabdan sonrakı vəziyyət (nəticə paneli) ucuz olmadığı üçün **ötürüldü**; ResultPanel düyməsi yoxlanmayıb.
- Heç bir ekranda səhifə sürüşməsi yoxdur (bütün hallarda 0 px) — "dərs ekranları sürüşmür" qaydası bu nümunədə pozulmadı; amma çatışmalar sürüşmə əvəzinə **kəsilmə, üst-üstə düşmə və yan çıxma** kimi görünür.

## Cədvəl
Yalnız problem olan sətirlər; qalan bütün ekran/ölçü/rejimlərdə sürüşmə 0, kəsik 0, çıxan 0 (R1 d4_c02, d4_c07, L1 d4_c05, S1 u6d4_c08 hamısı təmiz, orijinal da təmiz).

| ekran | ölçü | rejim | sürüşmə px | kəsik mətnlər | ekrandan çıxan |
|---|---|---|---|---|---|
| d4_c09 (W1) | 360x640 | DE | 0 | "Überprüfung" göndərən adı, 36 px enli, 2 yerinə 4 sətir kəsik/qırılır (ChatTimeline `s.name`) | - |
| d4_c10 (S1) | 360x640 | DE | 0 | - | "Zuordnungsaufgabe göstər" çipi (sağ kənar 469 px) |
| d4_c10 (S1) | 360x640 | RU | 0 | - | "пожалуйста göstər" çipi (sağ kənar 381 px) |
| d4_c10 (S1) | 390x844 | DE | 0 | - | eyni çip, 469 px |
| d4_c12 (S3) | 360x640 | DE | 0 | KindChip "Antwortmöglichkeiten 4 · Spracheingabe" (275/295, "…" ilə kəsilir) | - |
| d4_c03 | 360x640 | DE | 0 | - | KindChip və "How…" düyməsi (85/82) |
| d4_c04 | 390x844 | DE | 0 | - | söz düymələri "fine/thanks/And": alt yazı enə sığmır (59/87, 75/86, 73/79), üst-üstə düşür |
| d4_c04 | 390x844 | RU | 0 | - | "And" düyməsi 67/72 |
| d4_c04 | 360x640 | DE/RU | 0 | - | ölçmə çıxmadı, amma görünüş yoxlanmalıdır |

Görünüşdən (ölçmənin tutmadığı): S1 mikrofon sırasında "Antwortmöglichkeiten" / "Spracheingabe" yan düymə etiketləri bir-birinə və mikrofona yaxınlaşır (d4_c10 360); S3 alt çubuğunda "Nachrichtenverlauf 1/2" kimi ikinci sətir tutulub; W1 başlıq kartında cavab verən adı bir neçə hərf/sətirə qırılır.

## Əsas problemlər (sıra ilə)
1. **W1 göndərən adı / ChatTimeline başlıq** (`ChatTimeline.tsx` s.name, `numberOfLines={2}`): yanındakı "Kömək" kapsulu yer alır, ad 36 px-ə sıxılır, "Ube / rp…" kimi hərf-hərf qırılır. Ən pis nəticə.
2. **Söz düymələrinin alt yazısı (d4_c04 tipli "Yeni söz" tapşırığı, TaskScreens söz lövhəsi)**: alt yazı düymə enindən uzundur, qonşu düymənin alt yazısı ilə üst-üstə düşür. Sətir qaydası yoxdur.
3. **KindChip** (`parts.tsx` ~85-92, `numberOfLines={1}`): uzun başlıq "…" ilə kəsilir (S3), S1/R1-də isə sığır. DE/RU-da "DƏRS N · NÖV" kəsilə bilər; `inRow` yolu kəsir, `tight` yalnız hərf aralığını sıfırlayır.
4. **S1 çip sırası** ("Nachrichtenverlauf cavabın", "Zuordnungsaufgabe göstər"): üfüqi sıra sağa çıxır, ikinci çip yarım görünür. Düymənin mətnini qısaltmaq və ya sətirləməyə icazə yoxdur.
5. **SideButton etiketləri** (`parts.tsx` SideButton, Yaz / Kömək): düymənin altındakı söz enə nəzarətsizdir, mikrofonun altına keçir.
6. **Capsule** (`parts.tsx` ~97-103): `flexShrink`/`numberOfLines` yoxdur; "İndi danışa bilmirəm" (DesignLesson ~1712) və "İndi dinləyə bilmirəm" (~1838) uzun dildə iki sətir və ya yan çıxma riski daşıyır. 360x640-da bu dərəcədə sığdı, amma ehtiyat az.
7. **Əsas forward düyməsi (orange)** d4_c04-də "Antwortmöglichkeiten et" sığdı (390 enli, tam enlidir); 360-da ölçülmədi/yoxlanmalıdır.
8. **Nümunə / Kömək** (S3 Capsule, DesignLesson ~1451): yer qıt, uzun etiketdə KindChip-dən yer alır (`inRow` kəsilməsinə səbəb olur).
9. **Alt yazı / kanal sətri** (S3 "Ergebnisanzeige sonda açılır", W1 "Zuordnungsaufgabe mesaj · 0:03"): sözü ortadan qırır ("Zuordnungsaufgab/e") — heç bir hyphenation yoxdur.

## Düzəliş ideyaları (icra olunmayıb)
- Qayda: **mətn heç vaxt sözü ortadan qırmasın**. Uzun söz üçün `adjustsFontSizeToFit` + `minimumFontScale ~0.8` (artıq StonesReview və rəqəm ekranında var) və ya yumşaq defis (\u00AD) uzun sözlərdə DE/RU üçün.
- Max-lines siyasəti: KindChip 1 sətir (yalnız qısaltma/"…" tolere olunsun, amma tam mətn `accessibilityLabel`-də qalsın); düymə etiketləri 2 sətrə qədər, alt yazılar 2 sətir; ad sahələri 1 sətir + font azaltma.
- ChatTimeline başlığı: adı `flex: 1, minWidth: 96` ilə qoru, "Kömək" düyməsini dar ekranda yalnız ikonaya keçir (Capsule `iconOnly` artıq var).
- Söz düymələri: alt yazı sətirləməsin, düymə `flex` paylaşımı ilə enini mətnə görə versin, ya da alt yazını ayrı sətirə çıxar.
- Çip sırası: sətirlənən (`flexWrap`) və ya hər çipə `maxWidth: 100%`.
- SideButton etiketi: `numberOfLines={1}`, `maxWidth` = düymə eni + boşluq, fontu azaldan.
- Bütün bunları əvvəl pseudo-lokal rejimlə daimi yoxlamaya (`check-all`-a sonradan) qoşmaq mümkündür; hələlik təklifdir.
- Telefonda DE/RU ilə real yoxlama zəruridir (`onLayout` fit).

## Şəkillər (12)
Hamısı `/tmp/claude-0/s/316845319468/scratchpad/dil/`:
1. d4_c09_360x640_DE.png (W1 ad qırılması)
2. d4_c09_360x640_orig.png (müqayisə)
3. d4_c10_360x640_DE.png (S1 çip çıxır, etiketlər)
4. d4_c10_360x640_orig.png
5. d4_c10_360x640_RU.png
6. d4_c12_360x640_DE.png (S3 KindChip kəsilir)
7. d4_c12_360x640_orig.png
8. d4_c04_390x844_DE.png (söz düymələri üst-üstə)
9. d4_c04_390x844_orig.png
10. d4_c03_360x640_DE.png
11. d4_c02_360x640_DE.png (R1 təmiz)
12. u6d4_c08_360x640_DE.png (S1 digər dərs, təmiz)

Hamısı: /tmp/claude-0/s/316845319468/scratchpad/dil/ (60 şəkil, skript run.js, nəticə res.json).
