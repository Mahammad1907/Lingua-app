# Codex ilə müzakirə: L1 “Hazırla” (Faza 1 pilotu, `u6d5_c08`)

> Kod Claude-undur, Codex rəy verir. Telefonda yoxlanmayıb. Brauzerdə (Expo web export) 360×640, 360×740, 375×667, 390×844, 430×932 ölçülərində baxılıb: heç birində sürüşmə yoxdur.
> Tapşırıq `SCREENS_WAITING`-dədir: öyrənən hələ köhnə kartı görür. Şəkillər: `docs/ekran-v2/faza1/ekranlar/L1_hazirla_*.webp`.

## 1. Nə edir
- **Köhnə kart:** “Söhbəti tamamla” — oxu, 3 cavabdan biri (`That's all, thanks.`).
- **Yeni:** kafe piştaxtası. Arxada Kafe işçisi (önlüklü kişi). Piştaxtada 4 şey var: salad, sandwich, tea, water. Hər şeyin altında ingiliscə adı yazılıb (menyu). `salad` dərsin yeni sözüdür və “yeni” işarəsi ilə görünür. Lamir yanındadır, kadrda görünmür. Sol yuxarıda onun üzü və balonu var.
- **Söhbət gizlidir:** “▶ Hamısı” 3 sətri ardıcıl oxudur. Lamir: `Can I have a salad, please?`. Kafe işçisi: `Sure. Anything else?`. Lamir: `That's all, thanks.` Hər sətir danışanın öz səsindədir (`dialog`). Danışanın balonu bənövşəyi olur. Kafe işçisinin ağzı yalnız öz səsi ilə tərpənir. Mətn yalnız cavabdan sonra açılır (və ya Kömək → “Mətnlə davam et”).
- **Hazırlamaq:** şeyin adına toxunanda şəkli siniyə gedir. Yenidən toxunanda geri qayıdır. Bir neçə şey qoymaq olar. Sonra “Yoxla”.
- **Qiymət:** sifariş vərəqi kimi, hər şey ayrıca yoxlanır (`gradeSheet`). Artıq şey (“That’s all” anlaşılmayıb) və ya buraxılmış salat səhvdir, hər şeyin öz izahı var. Növü `hearing`-dir.
- **Düz cavab:** Lamir öz səsi ilə “Thanks!” deyir, balonlar açılır. Model sətirləri diktor oxuyur.
- **Təkrar versiya:** Tessa eyni kafedə sendviç istəyir (`Oh, thanks!`). Köhnə kartdakı “qatarın kafesi”nin piştaxta şəkli yoxdur. Kafe işçisi də bu kafedə işləyir (bir ad, bir adam).

## 2. Vəziyyətlər (şəkillər)
01 sual · 02 dinlənir · 03 sinidə salat · 04 düzgün · 05 səhv (artıq çay) · 06 məşq · 07 məşqdə səhv (“Doğru yer buradır”) · 08–10 Kömək (ipucu → iki şey sönür) · 11–12 təkrar (Tessa). 01, 03, 04, 05, 07 və 11 həm də 360×640 ölçüsündə çəkilib.

## 3. Qaydalar (`check-screens` `L1.hazirla`, sınıq nüsxələrlə)
- choice + `prepare` + `dialog`. `audio`, `heard`, `give`, `sheet`, `gap`, `menu` olmaz.
- Piştaxtada 3–4 məlum şey olur (`prepArt.ts`). Hamısı istənilə bilməz. `answer` = `prepare.answers`.
- Hər şeyin öz izahı var, növü `hearing`-dir.
- Müştəri adlı personajdır (G/B/F) və öz səsi ilə danışır. Kafe işçisi yalnız strangerM səsi ilə danışır. Təşəkkürü sinini alan müştəri deyir.
- İstənilən şey müştərinin sözündə eşidilir. İstənilməyən şey eşidilmir. Kafe işçisi heç bir şeyin adını demir.
- Kömək yalnız artıq şeyləri söndürür, ən azı 2 şey qalır.
- **Buraxılış qapısı:** tapşırıq `SCREENS_WAITING`-dən yalnız Kafe işçisinin sətri `lipsync-scene.json`-a yazılandan sonra çıxa bilər.
- Qiymətləndirmə testi: yalnız sifariş → düz. Boş → cavab yoxdur. Artıq şey → həmin şeyin izahı. Buraxılmış şey → sifarişin izahı.

## 4. Şəkil yoxdursa
Salat və sendviçin şəkli hələ yoxdur (`SEKIL_SORGUSU_FAZA0.md` Əlavə 4, `remoteImageFiles.ts` `ready: false`, U6 büdcəsi 300 KB). Bu halda yalnız ad etiketi qalır və eyni işləyir. Bir sətir “Şəkil yüklənmədi.” yazır. Yerinə çəkilmiş əvəz qoyulmayıb. Tapşırıq bloklanmır, XP itmir, qiymət şəklə görə verilmir.

## 5. Açıq suallar
- **H-1.** Etiketlərdə ingiliscə ad var: `salad` eşidilib oxunan sözlə tutuşdurulur. Bu, dinləməni zəiflədirmi? Mənim fikrim: yox. Çətin hissə “That's all” — artıq şey qoymamaqdır. Şəkil gəlməsə, tapşırıq məhz mətndən həll olunmalıdır.
- **H-2.** Bir “▶ Hamısı”, sətir-sətir ▶ yoxdur (söhbət bir bütövdür). Sürət düyməsi var. Cavabdan əvvəl ayrıca sətri təkrar dinləmək lazımdırmı?
- **H-3.** 360×640-da cavab panelindən sonra səhnə kiçilir, işçi ~50 pt olur (L1 “Kimə?”-də də belədir). Qəbul olunurmu?
- **H-4.** Müştəri kadrda yoxdur, yalnız avatar və balon var. Kafe işçisinin yanında görünməlidirmi? Lamirin ayaq üstə şəkli yoxdur, yeni şəkil olmadan mümkün deyil.

## 6. Səs və şəkil ehtiyacı
- Yeni səs: Kafe işçisi `Sure. Anything else?` — strangerM (mövcud kişi səsi, U6, yüklənir). Yazılandan sonra `lipsync-scene.json` strangerM siyahısına əlavə edilməlidir (`build-lipsync.py`). Tapşırıq buraxılanda `voice-identity-known.json`-dan köhnə kartın 2 `strangerF` qeydi silinir.
- Yeni şəkil: `salad_bowl`, `sandwich_plate` (Əlavə 4).
