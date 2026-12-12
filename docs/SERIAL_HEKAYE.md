# BilTalk Audio-Serial — hekayə planı (64 hissə)

Qərar: 6 dekabr 2026, istifadəçi. Bu plan “Radio BilTalk”u (2 və 4 Dek: studiya, aparıcı, efir) tam əvəz edir. Səbəb: radio formatı Duolingo Radio-ya bənzəyirdi və süni hiss olunurdu.

**Məqsəd:** bölmə bitəndə öyrənən yeni tapşırıq yox, **mükafat** alır — arxaya söykənib heç nəyə basmadan dinləyir və “mən artıq ingiliscə real söhbəti başa düşürəm” hissini yaşayır.

## Qaydalar

1. **Hər bölmədən sonra bir hissə**, bölmə bitəndə açılır. A1 10, A2 14, B1 18, B2 20 = 62 + **2 xüsusi hissə** (A1 və A2 mövsümlərinin finalı, səviyyə imtahanından sonra açılır; istifadəçi, 7 Dek) — cəmi **64**.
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

10. **Canlı mühit:** hər hissənin arxasında çox zəif fon səsi (kafe uğultusu, yağış, küçə …), nitqdən ~25 dB aşağı; danışıq gedəndə fon və effektlər avtomatik daha da enir (ducking: fon −6 dB, effektlər −3 dB), başda 3.5 s fade-in, sonda fade-out. Səs effektləri ayrıca trekdir. Hamısını `scripts/serial_mix.py` edir; hissə yığılanda nitq ilə fon arasındakı fərqi ölçüb çap edir və **20 dB-dən azdırsa yığmağı dayandırır** (8 Dek, Gemini rəyindən sonra: əvvəl ~13 dB idi). Fon və effekt faylları yalnız lisenziyası təmiz (CC0 və ya Public domain; CC BY / CC BY-SA yox) mənbələrdən, siyahı `audio/serial/README.md`-də.
    - **Hər hissənin səs mənzərəsi fərqlidir** (istifadəçi, 8 Dek: “hər dəfə arxa plan eyni olanda pis olur”). Eyni yağış/uğultu ard-arda iki hissədə təkrarlanmır: yağışın növü (pəncərə, çiskin, veranda), küçə səsi, saat, izdiham hissədən-hissəyə dəyişir. Sabit qalan yalnız kafenin **qapı zəngidir** (serialın imzası). Hər ssenaridə “Səs mənzərəsi” cədvəli olur: fon, nə vaxt güclənir/zəifləyir, əvvəlki hissədən fərqi. Agent yoxlamasında sual: “ard-arda dinləyəndə nə təkrar gəlir?”
    - **Şəhərlər:** Bakıdan başqa Azərbaycan şəhəri işlənmir — həm serialda, həm dərslərdə (istifadəçi, 8 Dek). Başqa şəhər lazımdırsa xarici şəhər (London, İstanbul, Tbilisi, Berlin, Paris …) və ya adsız yer (“dağ kəndi”). `scripts/check-cities.cjs` yoxlayır.
11. **Susqun alt yazı:** oynayarkən mətn və tərcümə standart olaraq gizlidir. Bir toxunuşla açılır (karaoke, sözə toxunanda söz vərəqi). Pleyerin üstündə 1 sətirlik azərbaycanca səhnə kartı (“Bakı. Yağışlı axşam. Kafe.”) — səslənmir, hekayəni başa düşmək üçün vacib deyil.
12. **Pleylist və arxa fon:** açılmış hissələr ard-arda çalır, ekran bağlı da, kilid ekranında idarə olunur (Spotify kimi). Bu, development build tələb edir (Expo Go-da yoxdur); kod yazılanda layihənin Expo SDK sənədlərindən yoxlanır.
13. **Fayllar tətbiqin içində deyil:** server/CDN-dən yüklənir və telefonda keşlənir (bölmə səsləri ilə eyni sistem, `docs/BIRTALK.md` §3.7). İstisna təklifi: ilk 4 hissə (~2–3 MB) içəridə qalsın ki, ilk mükafat internetsiz də dərhal açılsın — istifadəçi qərarı gözləyir.
14. **Səs modeli:** sınaq — Google Gemini TTS (6 Dek, istifadəçi seçdi). Pilotdan sonra qərar; seçilsə dərslər də eyni səslərlə yenidən yazılır (`docs/SESLENDIRME.md`).

## Hekayə xətti: “Bilinin kafesi”

> ⚠ **Təklifdir — istifadəçinin təsdiqini gözləyir** (7 Dek, 3-cü variant; istifadəçi: “kafe olsun”). Əvvəlki iki variant (Bakı→London səyahəti; itkin qardaş sirri) **imtina edildi**: istifadəçi normal, gündəlik həyatdan hekayə istədi — övladlıq, itkin qohum kimi dramlar yox, yeni personaj yox, sevgi xətti yox. Hissələrin mövzusu bölmənin mövzusuna uyğun seçilib ki, öyrədilmiş sözlər hekayəyə sığsın. B1/B2 bölmələri yazıldıqca hissələr dəyişə bilər, xətt qalır.

**Əsas fikir:** 1-ci hissədəki yağışlı kafe Bilinin nənəsinindir və bağlanmaq üzrədir — müştəri yoxdur, pul çatmır. Dörd dost (Bili, İlora, Lamir, Tessa) kafeni xilas etməyə çalışır. Mövzu dostluq hekayələrinin və “kiçik biznesi xilas etmək” hekayələrinin ümumi motivlərindən ilhamlanır; süjet, personajlar və səhnələr bizimdir (heç bir əsərin köçürməsi deyil).

### Hekayə qaydaları

1. **Hər hissə səslə eşidilən qarmaqla bitir** (qapı, telefon, açar səsi, sükut), növbəti hissə həmin andan başlayır.
2. **Hər hissədə bir problem həll olunur, yenisi çıxır** — normal həyatdan: pul, müştəri, rəqib, təmir, yoxlama, müsabiqə, dostlar arasında fikir ayrılığı.
3. **Sevgi xətti yoxdur, yeni əsas personaj yoxdur** (istifadəçi, 7 Dek). Epizodik səslər (müştəri, satıcı, qonşu, rəqib kafenin sahibi) 1–2 sətirlik olur.
4. **Hər dostun rolu var:** Bili — kafe onun nənəsinindir, hamını birləşdirir, “Slowly, please!” (təkrarlanan zarafat); İlora — fikir verən, menyu və adamlarla danışan; Lamir — əlindən hər iş gəlir (təmir, maşın), həmişə gecikir (təkrarlanan zarafat); Tessa — Bölmə 4-dən, ABŞ-dan gələn dost, cəsarətli, xarici müştərilər onun işidir.
5. **İlk hissələrdə az söz:** A1·1–3-də hekayəni səslər və vəziyyət danışır (boş kafe, yağış, sükut, açar səsi, pul sayılır); ekrandakı 1 sətirlik səhnə kartı kömək edir, amma onsuz da başa düşülür.

### Mövsüm 1 — A1: “Kafe bağlanır”

| № | Bölmə | Səslər | Hissə | Qarmaq (son səs) |
|---|---|---|---|---|
| 1 | A1·1 salamlaşma | Bili, İlora, kişi | Boş kafe, yağış. Bili tək, ah çəkir. Yeganə müştəri İlora girir: tanışlıq, fincan düşür, qəhvə maşını səsi altında “Again, please”. | Açar cingiltisi; kişi səsi: “Excuse me. Bili? … Sorry.” Bili: “Oh… OK.” |
| 2 | A1·2 adlar, rəqəmlər | Bili, İlora, Lamir | İlora dostu Lamiri gətirir. Bili kassada pulu sayır: “Twenty… thirty… forty…” — susur. Lamir gecikir, adını hərf-hərf deyir, kranı düzəldir; nömrəsini çox sürətlə deyir → “More slowly, please”. ✅ Ssenari və səs: `docs/serial/hisse-02.md` (7 Dek; “Call me” Bölmə 2-də yoxdur, çıxarıldı). | Bili: “Fifty. … No.” Sükut, yağış. |
| 3 | A1·3 ölkələr | Bili, İlora, turist | Yağışdan qaçan turistlər girir: “I'm from France.” “She's from Turkey.” Kafe bir anlıq dolur; pul altmış olur. ✅ Ssenari və səs: `docs/serial/hisse-03.md` (8 Dek; danışan bir turistdir — qayda 8, 3 səs). | İlora: “Bili! … Hello, France! Hello, Turkey!” — fikir doğulur (gülüş). |
| 4 | A1·4 ailə | İlora, Tessa, Bili | ABŞ-dan İloranın dostu Tessa gəlir. Divarda köhnə şəkil: “This is my grandmother.” ✅ Ssenari və səs: `docs/serial/hisse-04.md` (12 Dek; “café/photo” Bölmə 4-də yoxdur — “Here? She's twenty.”). | Telefon; Bili: “Grandmother? … Yes. … OK.” — nənə gəlir. |
| 5 | A1·5 əşyalar | Lamir, Bili, Tessa | Təmir: Lamir gecikir, açarlarını tapmır (“Where are my keys?” — “Under the chair!”); Tessa ilə Lamir tanış olur; piştaxtanın altında fransız turistin qırmızı çətiri. ✅ Ssenari və səs: `docs/serial/hisse-05.md` (12 Dek; “lamp/box” Bölmə 5-də yoxdur). | Dril — qığılcım, işıq sönür; Lamir: “Oh… Sorry.” |
| 6 | A1·6 yemək | İlora, Tessa, nənə | Yeni menyu: nənənin reseptləri; kim nəyi sevir, sevmir. Tessa çay sevmir — gülüş. ✍️ Ssenari hazırdır: `docs/serial/hisse-06.md` (12 Dek; Bili bazardadır, danışmır); səs nənənin səsi seçiləndən sonra (`docs/serial/nene-ses-numuneleri.md`). | Qapı: rəqib kafenin sahibi içəri baxır, heç nə demir. |
| 7 | A1·7 qiymət | Bili, İlora, satıcı | Bazarda alış-veriş, qiymət danışığı; menyuya qiymət yazılır. | Pul yenə çatmır — Lamir öz pulunu qoyur (sükut, “Thank you”). |
| 8 | A1·8 vaxt | Lamir, Bili | Açılış günü, səhər saat yeddi. Lamir gecikir (zarafat); hər şey tələsik. | Qapı zəngi: ilk müştəri — “Hello! … What time is it?” |
| 9 | A1·9 şəhər | Tessa, Lamir, müştəri | Müştəri: “There's a new café. It's next to the park.” Tessa gedib baxır — rəqib eyni menyunu yazıb. | Tessa telefonda: “Lamir… it's our menu.” |
| 10 | A1·10 bacarıqlar | hamı | Kim nə bacarır: “I can cook.” “I can play music.” Gecə kafedə kiçik konsert — kafe dolur. | Qapıda kişi səsi (1-ci hissədəki): “Bili? … One month.” |
| 11 | ⭐ Xüsusi: A1 imtahanından sonra | hamı, nənə (köhnə yazıda) | **“Köhnə kaset”.** Bir ay başlamazdan əvvəlki gecə: işıq sönür, şam yanır. Lamir anbarda köhnə kaset tapır — 40 il əvvəl, kafenin açılış günü: gənc nənənin səsi “Hello! Welcome! This is my café.”, gülüşlər, fincanlar, musiqi. Dostlar susub dinləyir. | Kaset bitir; Bili: “One month. … OK. We can do it.” Yağış ilk dəfə dayanır — quş səsi. |

### Mövsüm 2 — A2: “Bir ay”

Ev sahibi bir ay vaxt verib: kafe pul qazanmasa, bağlanır. Dostlar yeni dad və müştəri axtarır.

| № | Bölmə | Hissə | Qarmaq |
|---|---|---|---|
| 12 | A2·1 | Plan: “Xüsusi menyu lazımdır.” Lamirin köhnə maşını ilə reseptlərin dalınca. | Maşın çətinliklə işə düşür. |
| 13 | A2·2 | Dağ kəndi (adsız): mehmanxanada qarışıq otaqlar, köhnə şirniyyat ustası. | Usta: “Come back tomorrow.” |
| 14 | A2·3 | Tbilisi: küçə yeməkləri, Tessa adamlarla danışır. | Bakıdan zəng: kafedə su axır. |
| 15 | A2·4 | Kənddə maşın xarab olur; bir ailədə qalırlar, nənəyə bənzər ev sahibəsi. | Ev sahibəsi reseptini verir — bir şərtlə. |
| 16 | A2·5 | Şərt: bazar günü onun bazarda satışına kömək. Lamir bazarda azır. | Lamirin telefonu sönür. |
| 17 | A2·6 | Lamir tapılır; qayıdış yolu, hamı yorğun, ilk mübahisə. | Tessa: “I'm going home.” Qapı çırpılır. |
| 18 | A2·7 | Bakıda: nənə xəstələnir, Bili tək qalır. | Bili ah çəkir; qapı zəngi — Tessa qayıdıb. |
| 19 | A2·8 | Barışıq; gecə hər kəs kafedə bir xatirə danışır. | İlora: “I have an idea.” |
| 20 | A2·9 | Fikir: ingiliscə danışıq gecələri (“English evening”) — xarici tələbələr gəlir. | Rəqib eyni gecəni elan edir. |
| 21 | A2·10 | İloranın ad günü kafedə; sürpriz, amma tort yanır. | Gülüş; sonra telefon: yerli qəzetdən jurnalist. |
| 22 | A2·11 | Müsahibə; Bili həyəcandan hər şeyi qarışdırır. | Məqalə çıxır — başlıq səhvdir (rəqibin adı). |
| 23 | A2·12 | Düzəliş, müştərilər qayıdır; yoxlama gəlir. | Müfəttiş: “Next week. Again.” |
| 24 | A2·13 | Hər şeyi hazırlayırlar; dostlar arasında yorğunluq və barışıq. | Ayın son günü; ev sahibi qapıda. |
| 25 | A2·14 | Hesab: kafe qalır! Amma ev sahibi bir məktub verir: Londonda kafe müsabiqəsi. | “Do you want to go?” — sükut, sonra dörd səs: “Yes!” |
| 26 | ⭐ Xüsusi: A2 imtahanından sonra | **“Yola salma”.** London ərəfəsi: kafedə vida gecəsi; nənə hər birinə kiçik hədiyyə və bir cümləlik məsləhət verir; Tessa telefonuna səsli gündəlik yazır. Sonra hava limanı. | Pasport yoxlaması: “Where's your passport, Lamir?” — Lamir: “…Oh no.” (təkrarlanan zarafat) |

### Mövsüm 3 — B1: “London” (müsabiqə)

| № | Bölmə | Hissə | Qarmaq |
|---|---|---|---|
| 27 | B1·1 | Londona gəliş, kiçik mənzil, səs-küylü qonşu. Kafeyə nənə baxır. | Müsabiqə qaydaları: hər komanda 3 nəfər — biri kənarda qalmalıdır. |
| 28 | B1·2 | Kim kənarda qalacaq? Lamir könüllü olur. | Lamir tək çıxır. |
| 29 | B1·3 | Lamir London kafesində müvəqqəti işə düzəlir. | Lamirin müdiri: müsabiqənin münsifidir. |
| 30 | B1·4 | Metroda resept dəftəri itir. | İtmiş əşyalar ofisi: “Sorry. Nothing.” |
| 31 | B1·5 | Yaddaşdan reseptləri yenidən yazırlar; hər kəs bir parçanı xatırlayır. | Nənənin zəngi: bir inqrediyent səhvdir. |
| 32 | B1·6 | İlk tur: Bili səhnədə həyəcanlanır. | Nəticə: ikinci tura keçdilər — sonuncu yerdən. |
| 33 | B1·7 | Mənzildə kirayə problemi, ev sahibi ilə danışıq. | Elektrik kəsilir — sınaq gecəsi. |
| 34 | B1·8 | Dostlar arasında mübahisə: kimin fikri vacibdir? | İlora tək gecə gəzintisinə çıxır. |
| 35 | B1·9 | Lamir Bakıya qayıtmaq istəyir. | Lamirin çamadanı bağlanır. |
| 36 | B1·10 | Açıq söhbət; Lamir qalır, gizli kömək edir. | Resept dəftəri tapılır — kimsə qapıya qoyub. |
| 37 | B1·11 | Tessanın ailəsi Londona gəlir, kömək edir. | Rəqib komanda: Bakıdakı rəqib kafe! |
| 38 | B1·12 | Bili nənəsinin kafeni necə açdığını danışır. | Bilinin yeni fikri. |
| 39 | B1·13 | Hazırlıq; Bili xəstələnir, həkim. | Həkim: “Rest. Two days.” Final sabahdır. |
| 40 | B1·14 | Finalda Bilinin yerinə Lamir çıxır. | Münsif: “Your story, please.” |
| 41 | B1·15 | Komanda kafenin hekayəsini danışır. | Nəticə elan edilir — kəsilir. |
| 42 | B1·16 | İkinci yer; amma bir London kafesi onlara iş təklif edir. | Təklif hamıya deyil — yalnız İloraya. |
| 43 | B1·17 | Yeni il gecəsi Londonda: hər kəs öz arzusunu deyir. | İlora: “I'm staying.” |
| 44 | B1·18 | Ayrılıq: İlora qalır, digərləri Bakıya qayıdır. | Hava limanı; qatar və təyyarə səsləri, sükut. |

### Mövsüm 4 — B2: “Hər kəsin yolu”

| № | Bölmə | Hissə |
|---|---|---|
| 45 | B2·1 | İlora London kafesində; Bakıda kafe onsuz. |
| 46 | B2·2 | Video zənglər, saat fərqi qarışır. |
| 47 | B2·3 | Lamirin öz təmir emalatxanası üçün ideyası. |
| 48 | B2·4 | Bankla danışıq, kredit. |
| 49 | B2·5 | Kafe haqqında yalan şərh yayılır; dostlar faktları yoxlayır. |
| 50 | B2·6 | Tessa kafenin hekayəsi haqqında kitab yazmağa başlayır. |
| 51 | B2·7 | Məhəllədə yaşıl həyət layihəsi; rəqib kafe ilə birlikdə. |
| 52 | B2·8 | Nənə kafeni Biliyə vermək istəyir — Bili qorxur. |
| 53 | B2·9 | İloranın seçimi: London, yoxsa Bakı? |
| 54 | B2·10 | Lamirin işi uğursuz olur. |
| 55 | B2·11 | Dostlar ona kömək edir; kafedə emalatxana küncü. |
| 56 | B2·12 | Tessanın kitabı rədd edilir. |
| 57 | B2·13 | Yenidən cəhd; kafedə oxu gecəsi. |
| 58 | B2·14 | Bili qərar verir: kafe onundur. |
| 59 | B2·15 | Böyük yenidən açılış planı. |
| 60 | B2·16 | Hazırlıq; hər şey səhv gedir. |
| 61 | B2·17 | Açılış günü: İlora gəlmir… |
| 62 | B2·18 | …qapı zəngi — İlora Londondan gəlib. |
| 63 | B2·19 | Böyük qərarlar: kim harada qalır. |
| 64 | B2·20 | Son: eyni yağışlı kafe, indi dolu. Qapı zəngi, yeni bir səs: “Hello! What's your name?” — dairə bağlanır. |

## Növbəti addımlar

- Pilot: 1-ci hissə Gemini TTS ilə, fon və effektlərlə; istifadəçi qulaqcıqla dinləyir (`docs/YOXLAMA_VE_ISLER.md`).
- Hekayə xəttinin təsdiqi (7 Dek, 3-cü variant: “Bilinin kafesi”).
- Ssenarilər bölmə-bölmə yazılır, `docs/serial/hisse-NN.md`.
- Ekranlar: pleyer, pleylist, susqun alt yazı — əvvəl maket (köhnə “Radio” maketi keçərsizdir).
- Kod: yükləmə və keş sistemi (§3.7), arxa fonda oxutma.
- ✅ Söz yoxlaması: `scripts/check-serial.cjs` (7 Dek) — hər `docs/serial/hisse-NN.md`-nin ingiliscə sətirləri o hissənin bölməsinə qədər öyrədilmiş sözlərlə (check-taught-un saydığı kartlar), adlar və nidalar (oh, ah, hm, hmm, mm, ha); `check-all`-da işləyir.
