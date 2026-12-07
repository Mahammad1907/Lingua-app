# BilTalk Audio-Serial — hekayə planı (62 hissə)

Qərar: 6 dekabr 2026, istifadəçi. Bu plan “Radio BilTalk”u (2 və 4 Dek: studiya, aparıcı, efir) tam əvəz edir. Səbəb: radio formatı Duolingo Radio-ya bənzəyirdi və süni hiss olunurdu.

**Məqsəd:** bölmə bitəndə öyrənən yeni tapşırıq yox, **mükafat** alır — arxaya söykənib heç nəyə basmadan dinləyir və “mən artıq ingiliscə real söhbəti başa düşürəm” hissini yaşayır.

## Qaydalar

1. **Hər bölmədən sonra bir hissə**, bölmə bitəndə açılır. A1 10, A2 14, B1 18, B2 20 — cəmi 62.
2. **Hər hissə başa düşüləndir.** İngiliscə sətirlərdə yalnız həmin bölməyə qədər öyrədilmiş söz və qrammatika (`check-taught`). Nidalar (Oh, Hm, Ha-ha) ayrıca icazəli siyahıdadır.
3. **Studiya, aparıcı, dinləyici məktubu yoxdur.** Bili, İlora, Lamir, Tessa real məkanlarda (kafe, küçə, ev, hava limanı …) öz aralarında təbii danışırlar. **Bili serialda adi personaj kimi danışır** — 5 Dek qərarına (“Bili tapşırıqlarda danışmır”) istisna, o qərar yalnız dərs tapşırıqlarına aiddir.
4. **Səs yalnız ingiliscə.** Azərbaycanca səs yoxdur.
5. **Səhnə yalnız səslə başa düşülür.** Serial ekran bağlı halda da dinlənir, ona görə kim, harada, nə oldu — dialoqdan, fon səsindən və səs effektlərindən (qapı zəngi, addım, fincan, telefon) bilinir. Ekrandakı yazıya ehtiyac olmamalıdır.
6. **Sıfır fasilə, sıfır test.** Hissə ortada dayanmır, sual vermir. Təkrar hekayənin içində təbii olur (səs-küy → “Sorry? Again, please”, sürətli danışıq → “Slowly, please”). Sonda ayrıca “yavaş təkrar” bloku yoxdur.
7. **Ardıcıllıq.** Hər hissə əvvəlkinin davamıdır və **səslə eşidilən qarmaqla** bitir (qapı açılır, tanış səs, telefon zəngi) — ekran yazısı ilə yox.
8. **Səslər:** bir hissədə 2–3 səs; üçüncüsü qısa, epizodik rol (satıcı, qonşu …). Səslər yalnız `src/config/voices.ts`-dən — dərslərdəki personaj serialda da eyni səslə danışır. Tessa Bölmə 4-dən gəlir. Adlar `characters.ts`-dəndir, ssenaridə yer tutucular: `{M}` Bili, `{G}` İlora, `{B}` Lamir, `{F}` Tessa.
9. **Uzunluq:**

| Hissələr | Uzunluq |
|---|---|
| A1·1–3 | ~1–1.5 dəq (söz bazası azdır, təkrara düşməsin) |
| A1·4–10, A2 | 2–3 dəq |
| B1 | 3–4 dəq |
| B2 | 4–5 dəqiqəyədək |

10. **Canlı mühit:** hər hissənin arxasında çox zəif fon səsi (kafe uğultusu, yağış, küçə …), nitqdən ~25 dB aşağı; danışıq başlayanda bir az da sakitləşir. Səs effektləri ayrıca trekdir. Fon və effekt faylları yalnız lisenziyası təmiz (CC0 və ya ticari icazəli) mənbələrdən. Qarışdırma: ffmpeg (`docs/SESLENDIRME.md`).
11. **Susqun alt yazı:** oynayarkən mətn və tərcümə standart olaraq gizlidir. Bir toxunuşla açılır (karaoke, sözə toxunanda söz vərəqi). Pleyerin üstündə 1 sətirlik azərbaycanca səhnə kartı (“Bakı. Yağışlı axşam. Kafe.”) — səslənmir, hekayəni başa düşmək üçün vacib deyil.
12. **Pleylist və arxa fon:** açılmış hissələr ard-arda çalır, ekran bağlı da, kilid ekranında idarə olunur (Spotify kimi). Bu, development build tələb edir (Expo Go-da yoxdur); kod yazılanda layihənin Expo SDK sənədlərindən yoxlanır.
13. **Fayllar tətbiqin içində deyil:** server/CDN-dən yüklənir və telefonda keşlənir (bölmə səsləri ilə eyni sistem, `docs/BIRTALK.md` §3.7). İstisna təklifi: ilk 4 hissə (~2–3 MB) içəridə qalsın ki, ilk mükafat internetsiz də dərhal açılsın — istifadəçi qərarı gözləyir.
14. **Səs modeli:** sınaq — Google Gemini TTS (6 Dek, istifadəçi seçdi). Pilotdan sonra qərar; seçilsə dərslər də eyni səslərlə yenidən yazılır (`docs/SESLENDIRME.md`).

## Hekayə xətti

> ⚠ **Təklifdir — istifadəçinin təsdiqini gözləyir** (7 Dek, 2-ci variant: istifadəçi “çox maraqlı olsun, ardını maraq etsin”, “sevgiyə yol verməyək”). Hissələrin mövzusu bölmənin mövzusuna uyğun seçilib ki, öyrədilmiş sözlər hekayəyə sığsın; ingiliscə sətirlər hər halda yalnız öyrədilmiş sözlərdəndir. B1/B2 bölmələri yazıldıqca hissələr dəyişə bilər, xətt qalır.

### Bütün serialı bağlayan sirr: “Elvin”

- **İloranın qardaşı Elvin** illər əvvəl evdən gedib və heç vaxt qayıtmayıb. Ailədə onun adı çəkilmir. (Ad dərslərdə var: “He's my brother. His name is Elvin.”)
- 1-ci hissədə İloraya **naməlum kişi zəng edir** — İlora tələsik qaçır. Bu səs hər 2–3 hissədən bir qısa eşidilir (telefon, səsli mesaj, küçədə bir “Ilora?”). Dinləyən əvvəl bilmir ki, bu Elvindir.
- **Mövsüm 1:** ipucları Bakıda toplanır (köhnə şəkil, nömrə, açar, “London” sözü). **Mövsüm 2:** dostlar Elvinin illər əvvəl getdiyi yolla Londona gedir, hər dayanacaqda onu tanıyan biri. **Mövsüm 3:** Londonda axtarış, Elvin tapılır, amma qayıtmaq istəmir. **Mövsüm 4:** niyə getdiyi açılır (Bilinin nənəsinin məktubları), Bakıda ata ilə barışıq.
- **Bilinin kiçik sirri:** ilk ipucunu (şəkli) Bili tapır və onun nənəsinin Elvinlə əlaqəsi olduğu sonra bilinir (M3–M4).

### Hekayə qaydaları

1. **Hər hissə qarmaqla bitir** və növbəti hissə həmin andan başlayır. Qarmaq **səslə** olur: telefon, qapı, tanış səs, addım, sükut.
2. **Hər hissədə bir sual cavablanır, bir yenisi açılır** — dinləyən heç vaxt “boş” qalmır.
3. **Sevgi xətti yoxdur** (istifadəçi, 7 Dek). Personajlar dostdur. Gərginliyi **dostluq** verir: kiçik inciklik və barışıq, biri öz planından keçir ki, dostunu tək qoymasın.
4. **Hər dostun rolu var:** İlora — ürək, axtarış onundur; Lamir — yolu tapır, maşını düzəldir, həmişə gecikir (təkrarlanan zarafat); Tessa — cəsarətli, Londonda “tərcüməçi”, sürücü; Bili — ipucu tapır, hamını birləşdirir, “Slowly, please!” (təkrarlanan zarafat).
5. **Sadə ingiliscə maneə deyil:** gərginliyi sözlər yox, səs və vəziyyət yaradır (“Who's this?”, “Where is he?”, “Sorry…” də gərgin səslənə bilər).
6. **Elvinin səsi** ayrıca səsdir (hələ seçilməyib; namizəd: Charon).

### Mövsüm 1 — A1: “Bakı” (zəng)

| № | Bölmə | Məkan | Səslər | Hissə | Qarmaq (son səs) |
|---|---|---|---|---|---|
| 1 | A1·1 salamlaşma | kafe, yağış | Bili, İlora (+ Lamir) | Bili ilə İlora tanış olur. İloraya zəng gəlir, xəttdə zəif kişi səsi: “Ilora?” — İlora “Sorry! Bye!” deyib qaçır. Bili masada nəsə tapır (kağız xışıltısı): “Oh?” | Qapı zəngi; Lamir: “Excuse me… Ilora?” |
| 2 | A1·2 adlar, hərf, rəqəm | kafe → telefon | Bili, Lamir | Lamir İloranın dostudur. Bilinin tapdığı köhnə şəklin arxasında hərflər və nömrə var — hərf-hərf, rəqəm-rəqəm oxuyurlar. Nömrəyə zəng edirlər. | Səsli mesaj, tanış kişi səsi: “Hello… Sorry.” Xətt kəsilir. |
| 3 | A1·3 ölkə, millət | küçə, poçt | Bili, İlora, poçtçu | Şəkli İloraya qaytarırlar. Şəkildəki markaya poçtçu baxır: “It's from London.” İlora susur, “No… no” deyir, gedir. | İloranın telefonu: “Ilora? I'm in Baku.” |
| 4 | A1·4 ailə | hava limanı | İlora, Tessa | ABŞ-dan dostu Tessa gəlir. İlora ailə şəkillərini göstərir: “This is my mother… my father… and this is my brother.” — “Where is he?” Sükut. | Arxadan kişi səsi: “Ilora?” — o dönür, addımlar uzaqlaşır, heç kim yoxdur. |
| 5 | A1·5 əşyalar | İloranın evi, köhnə qutu | İlora, Tessa, Lamir | Qardaşın köhnə qutusu: “What's this?” — çanta, kitab, açar. Açarın üstündə yazı var. | Açar düşür, cingilti; Lamir: “It's… London!” |
| 6 | A1·6 yemək | çay süfrəsi | İlora, Tessa, Bili | Tessa çox sual verir, İlora inciyir (ilk inciklik). Bili çayla barışdırır: “Tea, please?” | Qapı döyülür: adsız bağlama. |
| 7 | A1·7 alış-veriş | bazar | Bili, Lamir, satıcı | Bağlamadakı şey bazardan alınıb. Satıcı xatırlayır: “A man… tall. He's from Baku.” Qiymət danışığı ilə ondan nömrə alırlar. | Satıcı: “He's here on Monday. At seven.” |
| 8 | A1·8 vaxt | avtobus dayanacağı | Lamir, Bili, İlora | Bazar ertəsi, saat yeddi. Lamir yenə gecikir (zarafat). Avtobus gedir; sonradan bilirlər ki, kişi onun içində idi. | Avtobus mühərriki uzaqlaşır; Bili: “Oh no…” |
| 9 | A1·9 şəhər, yol | küçə, telefon | Tessa, Lamir, qonşu | Tessa köhnə evi axtarır, Lamir telefonda yol deyir. Qonşu: “He's in London. He calls every year.” | Qonşu: “…on Ilora's birthday.” — İlora arxada eşidib. |
| 10 | A1·10 bacarıqlar | dam üstü, axşam | hamı | Hər kəs nə bacardığını deyir: Tessa maşın sürə bilir, Lamir maşını düzəldə bilir, Bili … Qərar: birlikdə Londona gedək! | Telefon: “Ilora… I'm sorry.” Xətt kəsilir. |

### Mövsüm 2 — A2: “Yol” (Elvinin izi ilə)

| № | Bölmə | Məkan | Hissə | Qarmaq |
|---|---|---|---|---|
| 11 | A2·1 | Lamirin köhnə maşını | Yola çıxırlar; qutudakı açıqcalar — Elvin hər şəhərdən bir açıqca alıb. | İlk açıqca: Şəki. |
| 12 | A2·2 | Şəki, mehmanxana | Otaqlarda qarışıqlıq; köhnə sahibə Elvini xatırlayır. | Elvinin illər əvvəlki imzası qeyd kitabında. |
| 13 | A2·3 | Tbilisi, küçə | Elvinin çalışdığı kafe; o, burada bir qız uşağına ingiliscə öyrədib. | Qadın: “He was sad. Very sad.” |
| 14 | A2·4 | kənd | Maşın xarab olur; bir ailənin evində qalırlar, Lamir maşını düzəldir. | Gecə radio: Bakıdan xəbər — İloranın atası xəstələnib. |
| 15 | A2·5 | İstanbul, bazar | Qayıtmaq, yoxsa davam? Ata telefonda: “Go. Find him.” Lamir bazarda azır. | Lamirin telefonu sönür. |
| 16 | A2·6 | bərə | Lamir tapılır; dənizdə başı gicəllənir, hamı gülür; Elvini tanıyan dənizçi. | Dənizçi: “He has a… problem. Money.” |
| 17 | A2·7 | aptek | Bili xəstələnir; Tessa dərman üçün danışır. | Bili qızdırmada: “My grandmother… Elvin…” |
| 18 | A2·8 | yağışlı gecə, maşın | Hər kəs bir xatirə danışır; İlora Elvini danışır — niyə getdi, bilmir. | Bili: “I know something.” |
| 19 | A2·9 | ada | Bili açır: nənəsi Elvinə məktub göndərirmiş — amma niyə? Tessa inciyir: “Why now?” | Tessa tək gedir; qapı çırpılır. |
| 20 | A2·10 | kafe | Barışıq; İloranın ad günü — dostlar sürpriz edir. | Saat 12; telefon zəng çalır (hər il ad günündə…). |
| 21 | A2·11 | dağ yolu | Zəngə İlora özü cavab verir: ilk söhbət, qısa. Yol bağlanır. | Elvin: “Don't come. Please.” |
| 22 | A2·12 | yol kənarı | Davam etmək, yoxsa yox? Lamir öz işindən imtina edir ki, dostunu tək qoymasın. | Lamir: “We go. Together.” |
| 23 | A2·13 | qatar | İlk ciddi mübahisə və barışıq. | Qatarda kişi səsi, İngiltərə ləhcəsi: “Elvin? I know him.” |
| 24 | A2·14 | London, stansiya | Londona çatırlar; ünvan əllərindədir. | Qapı açılır: “Hello? … Ilora?” — amma bu, Elvin deyil. |

### Mövsüm 3 — B1: “London” (axtarış)

| № | Bölmə | Hissə | Qarmaq |
|---|---|---|---|
| 25 | B1·1 | Qapıdakı — Elvinin köhnə ev yoldaşı; Elvin bir il əvvəl köçüb. Tessanın mənzili, səs-küylü qonşu. | Yoldaş: “He works… at night.” |
| 26 | B1·2 | Lamir iş müsahibəsinə gedir (pul bitir). | Müsahibəni aparan: “Azerbaijani? We have one more… Elvin.” |
| 27 | B1·3 | İlora dil kursuna yazılır — müəllim Elvinin köhnə müəllimidir. | Müəllimin köhnə dəftəri, adres. |
| 28 | B1·4 | Metroda Bilinin çantası (nənənin məktubları) itir. | İtmiş əşyalar ofisi: “Sorry. Nothing.” |
| 29 | B1·5 | Lamirin ilk iş günü, gecə növbəsi. | Mətbəxdə tanış səs: “Ilora's friend?” |
| 30 | B1·6 | Bili kafedə işləyir; çantanı bir müştəri gətirir. | Çantada yeni məktub — Elvinin yazısı. |
| 31 | B1·7 | Kirayə problemi; ev sahibi ilə danışıq. | Elvinin məktubu: “Don't look for me.” |
| 32 | B1·8 | Dostlar arasında mübahisə: dayanmaq, yoxsa davam? | İlora tək çıxır; gecə, yağış. |
| 33 | B1·9 | Lamir Bakıya qayıtmaq istəyir. | Lamirin çamadanı bağlanır. |
| 34 | B1·10 | Açıq söhbət; Lamir qalır. | Telefon: Elvinin ev yoldaşı — “He's in hospital.” |
| 35 | B1·11 | Xəstəxana: Elvin artıq çıxıb. Tessanın ailəsi kömək edir. | Həkim: “He asked about his father.” |
| 36 | B1·12 | Bili nənəsinin məktublarını oxuyur: Elvin hər il evə yazıb — məktublar çatmayıb. | Son məktubun tarixi: bu ay. |
| 37 | B1·13 | Məktubdakı ünvan. | Qapı açılır. Sükut. “Ilora.” |
| 38 | B1·14 | **Qardaş və bacı.** Elvin qayıtmaq istəmir — utanır. | Elvin: “Go home, Ilora.” |
| 39 | B1·15 | Şəhər festivalı: dostlar Elvini çağırır, o gəlmir. | Səhnədə İloranın mahnısı; arxada tək alqış. |
| 40 | B1·16 | Elvin dostlarla tanış olur; Lamirlə iş. | Bakıdan zəng: ata pisləşib. |
| 41 | B1·17 | Yeni il gecəsi: hamı birlikdə. | Elvin: “I can't go. Not now.” |
| 42 | B1·18 | Hər kəsə ayrı yol təklifi (Paris, iş, kitab) — dostlar ayrılmalıdır? | Qatar fiti; hər kəs öz yoluna. |

### Mövsüm 4 — B2: “Qayıdış” (niyə getdi?)

| № | Bölmə | Hissə |
|---|---|---|
| 43 | B2·1 | İlora Parisdə təcrübəyə başlayır; Elvindən səsli mesajlar. |
| 44 | B2·2 | Video zənglər, saat qurşaqları qarışır; dörd dost uzaqdan. |
| 45 | B2·3 | Lamirin öz işi üçün ideyası — Elvinlə birlikdə. |
| 46 | B2·4 | İnvestorla görüş. |
| 47 | B2·5 | Elvin haqqında yalan xəbər yayılır; dostlar faktları yoxlayır. |
| 48 | B2·6 | Tessa kitab yazır — bu yolun hekayəsini. |
| 49 | B2·7 | Bili nənəsinin evini satılmaqdan qurtarmağa çalışır. |
| 50 | B2·8 | Bili nənəsinin son məktubunu tapır: Elvinin getməsinin əsl səbəbi. |
| 51 | B2·9 | İloranın seçimi: Paris, yoxsa ailə? |
| 52 | B2·10 | Lamirin işi uğursuz olur. |
| 53 | B2·11 | Dostlar və Elvin ona kömək edir. |
| 54 | B2·12 | Tessanın kitabı rədd edilir. |
| 55 | B2·13 | Yenidən cəhd. |
| 56 | B2·14 | Məktub hamını Bakıdakı köhnə evə aparır. |
| 57 | B2·15 | Hamı Bakıya qayıtmağı planlayır; Elvin hələ qərar verməyib. |
| 58 | B2·16 | Hazırlıq; hər şey səhv gedir. |
| 59 | B2·17 | Bakı hava limanı: Elvin gəlir. |
| 60 | B2·18 | Ata ilə oğul. Məktubun sirri açılır. |
| 61 | B2·19 | Böyük qərarlar: kim harada qalır. |
| 62 | B2·20 | Son: eyni yağışlı kafe, dörd dost və Elvin. Qapı zəngi, yeni bir səs: “Hello! What's your name?” — dairə bağlanır. |

## Növbəti addımlar

- Pilot: 1-ci hissə Gemini TTS ilə, fon və effektlərlə; istifadəçi qulaqcıqla dinləyir (`docs/YOXLAMA_VE_ISLER.md`).
- Hekayə xəttinin təsdiqi (7 Dek, 2-ci variant: Elvin sirri, sevgi xətti yoxdur).
- 1-ci hissənin sonu yeni xəttə uyğunlaşdırılmalı: zəngdə kişi səsi, Bilinin tapdığı şəkil (`docs/serial/hisse-01.md`).
- Elvinin səsi seçilməlidir.
- Ssenarilər bölmə-bölmə yazılır, `docs/serial/hisse-NN.md`.
- Ekranlar: pleyer, pleylist, susqun alt yazı — əvvəl maket (köhnə “Radio” maketi keçərsizdir).
- Kod: yükləmə və keş sistemi (§3.7), arxa fonda oxutma, `check-taught` serial ssenarilərinə də.
