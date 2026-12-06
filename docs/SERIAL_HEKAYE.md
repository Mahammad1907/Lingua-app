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

> ⚠ **Təklifdir — istifadəçinin təsdiqini gözləyir** (6 Dek). Hissələrin mövzusu bölmənin mövzusuna təxminən uyğun seçilib ki, öyrədilmiş sözlər hekayəyə sığsın; ingiliscə sətirlər hər halda yalnız öyrədilmiş sözlərdəndir. B1/B2 bölmələri yazıldıqca hissələr dəyişə bilər, xətt qalır.

### Mövsüm 1 — A1: “Bakı” (dörd dost tanış olur)

| № | Bölmə | Məkan | Səslər | Hissə |
|---|---|---|---|---|
| 1 | A1·1 | kafe, yağış | Bili, İlora (+ sonda Lamir) | Yağışlı kafe: Bili ilə İlora tanış olur. Sonda qapıda Lamirin səsi. |
| 2 | A1·2 | kafe | Bili, Lamir, İlora | Lamir İloranın dostudur; Bili onların adını və nömrəsini hərf-hərf, rəqəm-rəqəm yazır. |
| 3 | A1·3 | küçə | Bili, İlora, turist | Küçədə azmış turist; hansı ölkədən olduğunu tapmağa çalışırlar. |
| 4 | A1·4 | hava limanı | İlora, Tessa | ABŞ-dan Tessa gəlir — İloranın dostu; ailə şəkilləri. |
| 5 | A1·5 | Lamirin evi | Lamir, Bili | Evdə əşyalar qarışıb: “What's this?” |
| 6 | A1·6 | İloranın evi | İlora, Tessa | Çay süfrəsi: kim nəyi sevir, kim sevmir. |
| 7 | A1·7 | bazar | Bili, satıcı | Bazarda qiymət danışığı. |
| 8 | A1·8 | ev, avtobus | Lamir, Bili | Tələsik səhər: avtobusa gecikmək. |
| 9 | A1·9 | küçə, telefon | Tessa, Lamir | Tessa şəhərdə azır; Lamir telefonda yolu izah edir. |
| 10 | A1·10 | dam üstü, axşam | hamı (ən çox 3 səs) | Kim nə bacarır; Tessa təklif edir: birlikdə səyahətə çıxaq! |

### Mövsüm 2 — A2: “Yol” (birlikdə səyahət)

| № | Bölmə | Məkan | Hissə |
|---|---|---|---|
| 11 | A2·1 | Lamirin köhnə maşını | Yola çıxırlar; ilk dayanacaq Şəki. |
| 12 | A2·2 | Şəki, mehmanxana | Qeydiyyat; otaqlarda qarışıqlıq. |
| 13 | A2·3 | Tbilisi, küçə | Yoldan keçənlə söhbət, şəhəri gəzmək. |
| 14 | A2·4 | kənd | Maşın xarab olur; bir ailənin evində qalırlar. |
| 15 | A2·5 | İstanbul, bazar | Lamir yolu azır. |
| 16 | A2·6 | bərə | Dənizdə Lamirin başı gicəllənir, hamı gülür. |
| 17 | A2·7 | aptek | Bili xəstələnir. |
| 18 | A2·8 | yağışlı gecə, maşın | Gecə hekayələri: hər kəs bir xatirə danışır. |
| 19 | A2·9 | ada | Tessanın köhnə dostu ilə mətbəx. |
| 20 | A2·10 | kafe | İloranın ad günü sürprizi. |
| 21 | A2·11 | dağ yolu | Yol bağlanır; plan dəyişir. |
| 22 | A2·12 | telefon | Tessaya Londondan iş təklifi gəlir. |
| 23 | A2·13 | qatar | Getmək, yoxsa qayıtmaq? İlk ciddi mübahisə. |
| 24 | A2·14 | London, stansiya | Hamı birlikdə Londona çatır. |

### Mövsüm 3 — B1: “London” (yeni şəhərdə həyat)

| № | Bölmə | Hissə |
|---|---|---|
| 25 | B1·1 | Tessanın mənzili; səs-küylü qonşu. |
| 26 | B1·2 | Lamirin iş müsahibəsi. |
| 27 | B1·3 | İlora dil kursuna yazılır. |
| 28 | B1·4 | Metroda itmiş çanta. |
| 29 | B1·5 | Lamirin ilk iş günü. |
| 30 | B1·6 | Bili kafedə işləməyə başlayır. |
| 31 | B1·7 | Kirayə problemi, ev sahibi ilə danışıq. |
| 32 | B1·8 | Dostlar arasında mübahisə. |
| 33 | B1·9 | Lamir Bakıya qayıtmaq istəyir. |
| 34 | B1·10 | Açıq söhbət; Lamir qalır. |
| 35 | B1·11 | Tessanın ailəsi qonaq gəlir. |
| 36 | B1·12 | Bili nənəsini və onun köhnə məktublarını danışır. |
| 37 | B1·13 | Həkimə gediş. |
| 38 | B1·14 | İloranın imtahanı. |
| 39 | B1·15 | Şəhər festivalında könüllülük. |
| 40 | B1·16 | Lamirə işdə böyük şans, amma problemlə. |
| 41 | B1·17 | Yeni il gecəsi. |
| 42 | B1·18 | Hər kəsə ayrı yol təklifi — dostlar ayrılmalıdır? |

### Mövsüm 4 — B2: “Qayıdış” (hər kəsin öz yolu, sonra yenidən birlikdə)

| № | Bölmə | Hissə |
|---|---|---|
| 43 | B2·1 | İlora Parisdə təcrübəyə başlayır. |
| 44 | B2·2 | Video zənglər, saat qurşaqları qarışır. |
| 45 | B2·3 | Lamirin öz işi üçün ideyası. |
| 46 | B2·4 | İnvestorla görüş. |
| 47 | B2·5 | Yalan xəbər yayılır; faktları yoxlayırlar. |
| 48 | B2·6 | Tessa kitab yazmağa başlayır. |
| 49 | B2·7 | Şəhərdə təbiəti qorumaq layihəsi. |
| 50 | B2·8 | Bili nənəsinin son məktubunu tapır (36-ya bağlıdır). |
| 51 | B2·9 | İloranın seçimi: Paris, yoxsa dostlar? |
| 52 | B2·10 | Lamirin işi uğursuz olur. |
| 53 | B2·11 | Dostlar ona kömək edir. |
| 54 | B2·12 | Tessanın kitabı rədd edilir. |
| 55 | B2·13 | Yenidən cəhd. |
| 56 | B2·14 | Məktub onları Bakıdakı köhnə evə aparır. |
| 57 | B2·15 | Hamı Bakıya qayıtmağı planlayır. |
| 58 | B2·16 | Hazırlıq; hər şey səhv gedir. |
| 59 | B2·17 | Bakıda yenidən görüş. |
| 60 | B2·18 | Nənənin evi və məktubun sirri. |
| 61 | B2·19 | Böyük qərarlar: kim harada qalır. |
| 62 | B2·20 | Son: eyni yağışlı kafe; qapı zəngi, yeni bir səs: “Hello! What's your name?” — dairə bağlanır. |

## Növbəti addımlar

- Pilot: 1-ci hissə Gemini TTS ilə, fon və effektlərlə; istifadəçi qulaqcıqla dinləyir (`docs/YOXLAMA_VE_ISLER.md`).
- Hekayə xəttinin təsdiqi.
- Ssenarilər bölmə-bölmə yazılır, `docs/serial/hisse-NN.md`.
- Ekranlar: pleyer, pleylist, susqun alt yazı — əvvəl maket (köhnə “Radio” maketi keçərsizdir).
- Kod: yükləmə və keş sistemi (§3.7), arxa fonda oxutma, `check-taught` serial ssenarilərinə də.
