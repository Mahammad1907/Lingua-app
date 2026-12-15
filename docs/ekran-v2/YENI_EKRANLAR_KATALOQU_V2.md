# Yeni ekranlar kataloqu V2

Bu sənəd yalnız plandır. Kodda heç nə dəyişməyib. Telefonda heç nə yoxlanmayıb.
"Təxmin" yazılan rəqəmlər dizayn hədəfidir. Dəqiq saylar Mərhələ 3-də 640 ID-nin xəritəsi ilə çıxacaq.

---

## 0. Qısa xülasə

- **6 ekran**: Danış, Soruş və et, Mini dialoq, Dinlə və et, Oxu və et, Yaz.
- **33 rejim**. Hər rejim bir bacarıq yazır.
- **~13 idarəetmə**: mikrofon, klaviatura, rəqəm klaviaturası, hərf lövhəsi, səhnədə toxun, yerləşdir, sini, kartı ver, forma, hərəkət kartı, söhbət növbəsi, qaralama, xəritə.
- **3 ssenari qatı**: Bölmə missiyası (M1), davam edən hekayə, bölmə mövzu ekranı. Üstəlik P1 — balsız tələffüz məşqi.
- V1-də 7 ekran var idi. V2-də W2 ayrıca ekran deyil, Yaz ekranının rejimidir.
- V1-dən fərqlər: rejim sistemi, hissə ölçüsünə görə müxtəliflik, dürüst "Yoxlanmadı" paneli, danışığın yazılı yolla təkrara girməsi, pool-un çevrilməsi, versiya pilləkəni.
- Seçim **B** variantıdır. Şərt: dərs ekranı bulud tanımasına qoşulmalı, proxy işə düşməlidir.

---

## 1. V1-in zəif yerləri (rəqəmlər yalnız 01_AUDIT.md-dən)

1. **Müxtəliflik səhv ölçülmüşdü.** V1 Bölmə 1-də "11 ardıcıl cüt" deyirdi. Real kart sırası ilə cəmi 3 cüt var (d1_c11a–c11b S1, d5_c02–c04 L1, d7_c02–c05 L1). Bilavasitə qonşu olan yalnız 1-dir. Say ID nömrəsinə görə aparılmışdı.
2. **Danışıq yoxlanmır.** `DesignLesson.tsx` `recognizeRecording`-i çağırmır. Bulud tanıması yalnız köhnə `PacketLesson.tsx:285`-dədir. Proxy pilotdur və F0 tarifində 1 eyni vaxtlı sorğu qəbul edir. URL repoda yoxdur. Nəticədə hər danışıq cavabı "Yoxlanmadı" olur. V1 isə 3 danışıq ekranı üzərində qurulmuşdu.
3. **Danışıq təkrara düşmür.** `reviewSession.ts:28` `voice` kartlarını çıxarır. V1 danışığı artırırdı, amma bu artım aralıqlı təkrarda itirdi.
4. **Pool toxunulmamışdı.** 159 pool tapşırığının 128-i oxu, 28-i dinləmə, 3-ü yazıdır, danışıq 0-dır. Oxu payı 80%-dir. Pool dəyişməsə, "0% Duolingo" mümkün deyil.
5. **57 qeyri-müəyyən təyinat** (34 B2–B4 "Sözü tamamla" + 23 B5–B6 "Söhbəti tamamla"). ChatGPT 51 demişdi (34+17). V1 onları ID ilə yox, sayla bölmüşdü.
6. **"111 bacarıq dəyişikliyi" yoxlanmayıb.** Bu V1-in öz hesabıdır. Mərhələ 3-də yenidən sayılacaq.
7. **Bölmə 2-də 9 sətir öyrənənə "…" göstərir** (review-da 10). Sətirlər: u2d1b_c09, u2d3a_c13, u2d7a_c09 və u2d2_c10 review. V1 bunları düzəltməmişdi.
8. **Sərt müxtəliflik qaydası işləmir.** 85 hissə 4–15 tapşırıqlıdır, median 7-dir. 35 hissədə ≤6 tapşırıq var. "Hər hissədə ≥5 növ" qaydası kiçik hissələrdə riyazi olaraq çətindir. V1-də ölçüyə görə qayda yox idi.
9. **Köhnə balansda dinləmə zəifdir.** 640 tapşırıqda dinləmə 110, oxu 214-dür. V1 oxunu azaltdı, amma pool-dakı oxu payını saxladı.

Hakimlərin rəqəmsiz tapıntıları:
- V1-də B3-də Mini dialoq yox idi.
- Kömək pillələri və nəticə vəziyyətləri ekran-ekran yazılmamışdı.
- W2 qaralamaları check-taught-u zəiflədə bilərdi.

---

## 2. 17 namizəd üzrə qərar

| Kod | Ad | Qərar | Harada | Bir sətirlik səbəb |
|---|---|---|---|---|
| S1 | Danış | ayrıca ekran | Danış | Üz-üzə danışığın əsas ekranı. Kanallar (üz-üzə, telefon, video, səsli mesaj) rejim deyil, görünüşdür. |
| S2 | Soruş və et | ayrıca ekran | Soruş və et | Real məlumat boşluğu var. Sual soruşulan anda qiymətlənir, hərəkət addımı yazılmır. |
| S3 | Mini dialoq | ayrıca ekran | Mini dialoq | 2 qiymətli növbə (EKR-3, sahib 15 Dek), ən çox 2 şaxə, bir nəticə. B3 daxil hər bölmədə var. Hissədə ən çox 1. |
| S4 | Vasitəçi / ötür | rejim | Danış → Ötür, Yaz → Xəbər çatdır | Ayrıca idarəetmə istəmir. Azərbaycanca cümlə tərcüməsi yoxdur, yalnız ehtiyac verilir. U3 D5-dən başlayır, çünki he/she və "Where's he from?" U3 D5-də öyrədilir. |
| S5 | Şəkli danışdır | rejim | Danış → Şəkildən de | Tərs boşluq Danış qabığına sığır. Danış payı 20%-i keçsə ayrıca ekran olar (açıq sual). |
| S6 | Düzəlt | rejim | Danış → Düzəlt, Mini dialoq → Düzəliş növbəsi | Səhv vizual kartda, neytral rənglə görünür. Real "Yoxlanmadı"dan dərhal sonra gəlmir. |
| L1 | Dinlə və et | ayrıca ekran | Dinlə və et | Dinləmə hərəkətlə yoxlanır, transkript yalnız sonra açılır. |
| L2 | Hazırla | rejim | Dinlə və et → Hazırla | Sini, çanta, otel, paylama. Yalnız yemək deyil. |
| L3 | Son qərar | rejim | Dinlə və et → Son qərar | Fikrini dəyişən danışan. İlk deyilən variant seçimlərdə olur. Hissədə ≤1, U2-dən. |
| R1 | Oxu və et | ayrıca ekran | Oxu və et | Qısa mətn (2–4 sətir), tam yazılır, "…" yoxdur. Cavabdan əvvəl səs olmur. |
| R2 | Detektiv | rejim | Oxu və et → Detektiv | Ən çox 3 mənbə, hər biri ≤6 söz, ≤1 inkar, bir addımlı məntiq. Əsasən D8. |
| R3 | Plan / vaxt | yer hissəsi birləşdi, vaxt hissəsi təxirə salındı | Oxu və et → Son vəziyyət / Hara | R3-ün yer hissəsi R1 "Son vəziyyət / Hara"-ya birləşir. Vaxt hissəsi vaxt sözləri öyrədiləndən sonraya saxlanır. |
| W1 | Yaz | ayrıca ekran | Yaz | Kafel yoxdur. Söz bankı yalnız U1–U2-də Köməyin 3-cü pilləsidir (brif söz kafellərini istəmir, sual 20). autoCorrect bağlıdır. |
| W2 | Qaralamanı düzəlt | rejim | Yaz → Qaralamanı düzəlt | B1–B2-də yalnız təkrarda (brifin ilkin qərarı). V1-in B1 dərs W2-ləri (d1_c09, d6_c09, d8_c09) dərsdə Yaz olur (§5 W1, sual 19). U2 qrammatikası yalnız review və pool-da. U3+ dərsdə ≤1 (sual 9). İmtahanda yoxdur. Səslənmir. |
| W3 | Xəbər çatdır | rejim | Yaz → Xəbər çatdır | Mənbə mesaj ekranda qalır. U3 D5-dən. |
| M1 | Bölmə missiyası | ssenari qatı | Adətən D8, 4–6 mövcud ID | Yeni mühərrik yoxdur. Yalnız incə irəliləmə xətti var. XP, ulduz və ikinci nəticə yoxdur. |
| P1 | Tələffüz | könüllü məşq | Nəticə panelindən və Planımdan | Bal yazılmır. "Expo Go-da ölçülmür" açıq deyilir. Ölçmə yalnız C-də olur. |

---

## 3. Əlavə yeni ideyalar

### Qəbul olundu

| İdeya | Harada | Niyə |
|---|---|---|
| Özünü dinlə | Hər danışıq ekranında "Yoxlanmadı" paneli | Öyrənən öz səsini nümunə ilə müqayisə edir. Əsas düymə "Davam et", ikincisi "Yazaraq yoxlat". Səhv yazılmır. |
| Danış və ya yaz (təkrarda) | Danışıq tapşırıqlarının review-u | Danışıq unudulmasın. Yazılı əkiz yazı bacarığı kimi qeyd olunur, intervallar dəyişmir. Yazılı əkizdə situasiya mesaja çevrilir (kanal dəyişir), ona görə "üz-üzə → danış, mesaj → yaz" qaydası pozulmur. İstifadəçi qərarı lazımdır. |
| Versiya pilləkəni | Təkrar sessiyası | Pillə yalnız versiyanı seçir. İntervallar və pillə keçidi dəyişmir. Məqsəd sətri heç vaxt tam gizlənmir, ≥14 gündə Köməyə köçür. |
| Sirr variantları | Soruş və et, Dinlə və et | Gizli cavab mövcud səslərdən seçilir. Yalnız adsız tanışda (strangerF / strangerM) təkrarda başqası gəlir, əzbərləmək kömək etmir. Adlı personajda (İlora, Lamir, Tessa, ailə) sirr sabitdir (kanon). |
| Fakt hovuzu | Təkrar və pool | Mövcud səslərdən dəyişən faktlar. Yalnız adsız tanışlara (strangerF / strangerM) verilir. Adlı personajın cavabı sabit kanon faktıdır, dəyişmir. Kanon təsdiqləndikdən sonra. |
| Başa düşmədim (təmir) | Mini dialoq | Mövcud bitişik səslər ("Hellohowareyou?", "Hiwhat'syourname?"). "Sorry?" səhv sayılmır. |
| Növbə sənindir | Danış (27 "Dinlə və təkrarla" əvəzinə) | Başqa adamın başqa cümləsini eşidirsən, sonra öz cümləni deyirsən. Təkrar yox, transfer. |
| Kanon və "səs = kimlik" yoxlayıcısı | `scripts/check-canon.cjs` (tərtibatçı üçün) | Ad, yaş, rəng ziddiyyətlərini və səhv səsi tutur. |
| Praqmatik tələ | Dərsdə ≤1 | Azərbaycanca köçürmə səhvini tutur. Təbii ingiliscəni cəzalandırmır. Məsələn, qonaq "Thank you! Bye!" deyəndə "Thank you! Bye!" cavabı qəbuldur. |
| Fərqi eşit (fokus etiketləri) | Dinlə və et rejimi, pool | -teen/-ty, he/she, on/under qarışığı üçün "Bir az da məşq". İki variantdan seçim deyil, hərəkətdir: eşitdiyinə görə əşyanı yerinə qoyursan (on → masanın üstünə, under → altına) və ya kartı adama verirsən (he → kişiyə, she → qadına). |
| Spiral növbə | Mini dialoq | Əvvəlki dərsin ifadəsi bir növbədə qayıdır. |
| Klaviatura ilə diktə ipucu | Yaz | Yalnız i18n mətnidir. Nəticə yazı bacarığıdır. |
| Öz səhvini düzəlt | Dərs sonu, könüllü | Bal yazılmır. |
| Səhnəyə qayıt | Sıralama qaydası | Bölmə səhnəsi dərslərdə qayıdır, yaddaşa dayaq olur. |
| Bakıda bələdçi | Ssenari mövzusu | Qonaqlar başqa ölkələrdən gəlir. Bakıdan başqa Azərbaycan şəhəri yoxdur. |
| `isSpoken()`, ScreenHost, override boru xətti | Arxitektura | Bir yerdən idarə, köhnə kart bayraqla geri qayıdır. |
| Öyrənənin fakt kartı | Sonra, könüllü | Yalnız telefonda, kateqoriyalı, razılıqla, silinə bilən. |

### Rədd edildi və ya təxirə salındı

| İdeya | Niyə |
|---|---|
| 10 ekran (QEYD və SƏNƏD ayrıca) | Çox idarəetmə. Hər ikisi rejim oldu (Dinlə və et → Qeyd et, Yaz → Forma). |
| Telefonum / Tanışlar, ikinci store | İkinci yaddaş mənbəyi kanonla toqquşur. |
| Gün xətti çipi, böyük Nəticə anı (~10 san dərsdə) | Vaxt aparır. Yalnız kiçik Nəticə anı qalır: ≤1 san, keçilə bilən, zəif cihazda bağlı. |
| Dinləmədə "Söhbətə qoşul" (balon seçmək) | Duolingo-ya bənzəyir. Oxuda "Cavab seç" də eyni səbəbdən rədd edildi. |
| ~31 köhnə tapşırığı olduğu kimi saxlamaq | Köhnə seçim formatı qalır. |
| İki eyni vaxtlı səsli küy döngəsi | Telefonda yoxlanmayıb. Yalnız sürət dəyişir (playback rate). |
| 40 rejim | İdarəetmə və səs yükü artır. 33 kifayətdir. |
| R3-ün vaxt hissəsi | Vaxt sözləri hələ öyrədilmir. Yer hissəsi R1-ə birləşdi. |
| Jest testləri | jest konfiqi var (`jest.lesson.config.cjs`, `screen-tests/`), amma paket qurulmayıb. Yoxlama `scripts/check-*.cjs` ilədir. |
| AZ→EN cümlə tərcüməsi (nənə balonu) | Tərcümə riski və yeni art. "She wants tea" öyrədilməmiş -s tələb edir. |
| "Köməklə düz pilləni qaldırmasın" | Dondurulmuş təkrar məntiqinə toxunur. |
| Səhv formalı səs fayllarını silmək | Geri dönməzdir. Əvvəlcə deny-list. Silmək istifadəçi qərarıdır. |
| AI zəng | Təxirə salınıb (istifadəçi qərarı). |

---

## 4. Son ekran dəsti

| ID | Ad | Bacarıq | Rejimlər | Əvəz etdiyi köhnə qruplar (inventory.md) |
|---|---|---|---|---|
| S1 | Danış | danışıq | Cavab ver · Sən başla · Özün haqqında · Şəkildən de · Ötür · Düzəlt · Növbə sənindir (7) | voice: Səslə cavab, Dinlə və təkrarla (27), Qısa cavab ver, Yaşını de, Nömrəni de, Millətini de, Dillərini de, Haradan olduğunu de, Telefonda cavab, Nəzakətlə istə, Salamı sən başlat, Dostunu təqdim et, Özün haqqında de. Üz-üzə kanaldakı "Söhbəti tamamla" və "Cavabı seç" tapşırıqlarının bir hissəsi. |
| S2 | Soruş və et | danışıq | Soruş və seç · Soruş və qeyd et · Soruş və hazırla (3) | voice: Səslə soruş (10), Adını soruş, Soyadı soruş, E-poçtu soruş, Haradan olduğunu soruş, Hərf-hərf soruş. choice: Sual nə idi?, Düz sualı seç (bir hissəsi). |
| S3 | Mini dialoq | danışıq | Budaqlanan söhbət · Sən başlat · Başa düşmədim · Düzəliş növbəsi (4) | voice: Söhbət: salam və hal / tanışlıq / sağollaşma, Cavab ver və soruş, Yaşını de və soruş, Tanışlıq və hal, Təkrar istə, Danış: yavaş xahiş et. match: Söhbəti sırala (danışıq kanalında olanlar). |
| L1 | Dinlə və et | dinləmə | Tap / yerləşdir · Kimə? · Qeyd et · Hazırla · Son qərar · Fərqi eşit (6) | choice: Dinlə və anla (43), Dinlə və seç (21), Səhnədə tap (səslilər), Xəritədə tap, Cütü ayır. write: Dinlə və yaz (21), Hərfləri tut (14), Nömrəni yığ, Yaşı yığ, Kodu yığ, Eşitdiyini yaz. match: Hərfi oxunuşuna qoş. drag: Kimə nə verir? (səsli), Söz sürüklə (u4d2b_drag, u4d3_drag; səsli, dinləmə qalır). profile: Profil kartı (3, səsli, indi dinləmə). |
| R1 | Oxu və et | oxu | Kimə? · Hara / hansı · Son vəziyyət · Cavabsız qalan · Detektiv (5) | match: Kim nə dedi? (31), Söhbət, Cavab cütü (bir hissəsi), Qısaltmanı tamamla. choice: Oxu və seç, Oxu və anla, Səhnədə tap (mətnli; istisna: dinləmə balansı üçün seçilənlər L1-ə keçir, məs. u5d3_c08), Seçim. |
| W1 | Yaz | yazı | Cavab yaz · İlk mesaj · Səsli mesaja yaz · İki mesaj · Forma · Şəkil altı · Xəbər çatdır · Qaralamanı düzəlt (8) | write: Mesaj yaz (~52), Cavab yaz, Sualı qur, Mesajı qur, Dialoqu tamamla, Adını yaz, Cümlə qur. two: İki mesaj yaz (15), Formanı doldur (7). choice: Sözü tamamla (42), Söhbəti tamamla (mesaj kanalı), Düz cümləni seç. match: Mesajlara cavab. |
| M1 | Bölmə missiyası | (yoxdur, ssenari qatı) | — | Yeni tapşırıq deyil. Mövcud ID-ləri bir hekayəyə bağlayır. |
| P1 | Tələffüz məşqi | (balsız) | — | Yeni. Nəticə yazılmır. |

Qeyd: "Söhbəti sırala" (34) və "Sözü tamamla" (42) qruplarının hər ID-si Mərhələ 3-də ayrıca təyin olunacaq. Kanal danışıqdırsa Danış və ya Mini dialoq, mesajdırsa Yaz, anlamadırsa Oxu və et olacaq.

**Qalanlar üçün ümumi qayda (köhnə tip və kanal üzrə).** Cədvəldə adı çəkilməyən hər qrup buna görə gedir. Əvvəl soruşulur: öyrənən cavab verir, yoxsa anlayır? Cavab verirsə kanal həll edir. Anlayırsa giriş (səs və ya mətn) həll edir.

| Köhnə tip | Kanal / öyrənən nə edir | V2 ekranı |
|---|---|---|
| voice | bir replika (üz-üzə, telefon, video) | Danış |
| voice | sual verir, cavabla iş görür | Soruş və et |
| voice | 2 növbə | Mini dialoq |
| write, two | mesaj, forma, şəkil altı | Yaz |
| write | səsli hərf, rəqəm, kod yığır | Dinlə və et → Qeyd et |
| choice, match | üz-üzə (telefon, video) cavab verir | Danış; söhbət 2 növbədirsə Mini dialoq |
| choice, match | mesajla cavab verir | Yaz |
| choice, match | anlayır, səs var | Dinlə və et |
| choice, match | anlayır, yalnız mətn (üçüncü şəxs) | Oxu və et |
| drag, profile | səsli (köhnə drag və profile-ların hamısı səslidir) | Dinlə və et |

Bu qayda ilə yuxarıda adı çəkilməyən qruplar:
- Dinlə və et: Səsli mesaj (u5d7_c03), Səs mesajını dinlə (u6d7_c04).
- Oxu və et: Mesajı oxu (u5d7_c06), Səhnədə tap (əlamətsiz: d6_c06, d8_c06), Seç (u3x_c08), Sualı seç (u5d4_c05).
- Danış: Hansı "bağışlayın"? (d6_c05), Seç (u4x_c10), Dinlə və cavab seç (d8_c03, u1x_c02). Bunlarda bacarıq dəyişir, balansa Mərhələ 3-də daxil edilir.
- Yaz: Cavabını yaz (d6_c10, d7_c10), Düzgün cümləni seç (d2_c03), Düz yazını seç (u3d3b_c03 → Forma), Düzünü seç (u5d4_c09; Qaralamanı düzəlt ola bilər, sual 9; səsi deny-list-dədir).
- Kanala görə bölünən qalıqlar: Cavab cütü (23), Cavabı seç (10), Söhbəti tamamla (27), Düz sualı seç (3).

Mərhələ 3 hər ID-ni ayrıca təyin edir. Bu cədvəl yalnız ilkin qaydadır.

---

## 5. Ekran kartları

### Ortaq qabıq (bütün ekranlar)

360×640 ekranda istifadə olunan sahə ~568 dp-dir. Sürüşdürmə yoxdur.

Bütün hündürlüklər dizayn hədəfidir (təxmin), koddan ölçülməyib. Kodda yalnız dəyirmi düymə 52 və Yavaş ikonu 56 var (`parts.tsx`).

- Başlıq (Header): 52
- Bacarıq çipi və Kömək düyməsi: 26
- Situasiya, 2 sətir: 44
- Səhnə: 140–260
- Aşağı panel (dock): mikrofon 120, rəqəm klaviaturası 202 və ya Yoxla düyməsi 56
- Linklər ("Yazaraq cavab ver", "Keç"): 40
- Boşluq: 14

Gözləmə vaxtı bulanıqlıq yox, boz skelet zolaqları göstərilir. Narıncı rəng "irəli" və "qismən" deməkdir. Yaşıl və qırmızı yalnız cavabdan sonra görünür.

### Ortaq nəticə vəziyyətləri

Mövcud TaskRecord sahələri istifadə olunur. Bal, XP, bonus, halqa və intervallar dəyişmir. Bunlara təsir edən hər V2 təklifi istifadəçi qərarıdır (sual 15–18). Məsələn, tapşırıq danışığa və ya danışıqdan başqa ekrana keçəndə məcburiliyi dəyişir (`designLesson.ts:111-112`). Bu, "Mükəmməl" bonusuna təsir edir (`userStore.ts:185`). Bax sual 18.

1. **Düz (müstəqil)**: ilk cəhddə köməksiz düz.
2. **Köməklə düz**: İlk söz, Nümunə, söz bankı və ya hədəfi azaltmaq işlədilib. Dinləmədə "Mətni göstər" istifadəçi qərarıdır: indi Yoxlanmadı yazılır (`DesignLesson.tsx:866-869`). V2 təklifi Köməklədir (halqa +0.5, təkrar verdikti). Bax sual 15.
3. **Kiçik düzəliş (qismən)**: apostrof sürüşməsi və ya be sürüşməsi. be yalnız hədəf deyilsə qismən sayılır: tapşırıqda kind 'be' variantı yoxdur, dərs be öyrətmir, cavab be ilə başlamır (`designLesson.ts:215-218`). Mövcud partial "Fikrin aydındır".
4. **Bir hissə qaldı**: iki hissəli cavabın biri çatmır. Nəticə yazılmır, tamamlananda bir nəticə olur (joinSituation).
5. **Səhv (dil)**: first:'wrong' və səhv növü (kind).
6. **Situasiyaya uyğun deyil**: balda səhvlə eynidir, yalnız izah fərqlidir.
7. **Yoxlanmadı**: səs tanınmadı. Heç bir nəticə yazılmır. "Özünü dinlə" paneli açılır.
8. **Texniki**: səs yüklənmədi. Kredit və cərimə yoxdur. Dinləmədə transkript açılır.
9. **Keçildi**: heç nə yazılmır.
10. **Hərəkət addımında məşq səhvi** (Soruş və et): yazılmır, neytral boz panel çıxır.
10a. **Məşq təkrarı yenə səhv** (Dinlə və et): ilk cəhd yazılandan sonrakı təkrar. Yazılmır, neytral boz panel çıxır.

İlk cəhd həmişə yazılır, indiki kod kimi (answerSituation, `DesignLesson.tsx:930ff`; 4 və 7 yuxarıdakı kimi yazılmır). Dil səhvində ilk cəhd Səhv, intentdən kənar cavabda "Situasiyaya uyğun deyil" yazılır. Sonrakı neytral "Bir də de" yalnız məşqdir, nəticəni dəyişmir.

Yazılı alternativ (TaskRecord.written) yazı bacarığı kimi qeyd olunur. Bacarıq yoxlamasında isə indi danışıq kimi yazılır (`DesignLesson.tsx:609-610`). Bax sual 17.

#### Başlıq qaydası (ümumi UX, sahib qərarı 15 dekabr 2026)

1. **Qiymətləndirilən səhvdə** başlıq hər ekranda eynidir: **"Bir daha baxaq"** (qırmızı panel, kodda `tone="wrong"`, `DesignLesson.tsx:1257`).
2. **Cəzasız məşqdə** (nəticə 10, 10a) başlıq vəziyyətə uyğundur və istiqamət verir.
3. **Boz paneldə** qırmızı səhv işarəsi, mənfi səs effekti və xal itkisi olmur. Səhv səsi (`playWrongSound`, `src/utils/sound.ts:32`) boz paneldə çağırılmır.
4. Başlıq öyrənənə **növbəti addımı** anlamağa kömək edir.

| Vəziyyət | Panel | Başlıq | Əlavə mətn |
|---|---|---|---|
| Qiymətləndirilən səhv (5, 6) | qırmızı | Bir daha baxaq | səhv növünə görə izah |
| Soruş və et: səhv hərəkət (10) | boz | Bir də dinlə | ▶ → Yavaş → "Mətni göstər" |
| Dinlə və et: təkrar cəhd yenə səhv (10a) | boz | Doğru yer buradır | "Bu, məşqdir. Nəticən dəyişmir." |

### Ortaq Kömək pillələri

- **İstehsal ekranları** (Danış, Soruş və et, Mini dialoq, Yaz):
  1. İpucu (Azərbaycanca istiqamət, cavab yox)
  2. İlk söz (firstWordOf)
  3. Nümunə və səs

  Yaz ekranında U1–U2-də 2-ci ilə 3-cü pillə arasında söz bankı da var (sual 20). İlk pillə V2 ekranlarında nəticəni dəyişmir. 6 mövcud hintAssists:true tapşırığı (5-i anlama, 1-i istehsal) üçün istifadəçi qərarı lazımdır: d1_c03, d1_c07a (`lesson1Design.ts:48/57/122/131`), d4_c05 (`unit1/lesson4.ts:66/73`), d6_c05 (`unit1/lesson6.ts:61/69`), d7_c05 (`unit1/lesson7.ts:60/64`), u6d4_c08 (`unit6/lesson4.ts:181/186`). Bax sual 16. Qalan pillələr nəticəni "Köməklə" edir.
- **Anlama ekranları** (Dinlə və et, Oxu və et):
  1. İpucu
  2. Hədəfləri azalt (4-dən 2-yə)
  3. Mətni göstər (dinləmə) və ya açar sözün mənası (oxu)

  2-ci pillə və oxuda 3-cü pillə nəticəni "Köməklə" edir. Dinləmədə "Mətni göstər" indi Yoxlanmadı yazılır (`DesignLesson.tsx:866-869`). Köməklə olması istifadəçi qərarıdır (sual 15).
- **Pulsuz yardımlar**: təkrar dinləmək, Yavaş (0.75 sürət), Mini dialoqda təmir ifadəsi, P1.
- İlk səhv yazılır. Sonra istiqamət və "Bir də cəhd et" gəlir (məşq, nəticəni dəyişmir). Nümunə yalnız ikinci səhvdən sonra çıxır.

---

### S1 — Danış

**Məqsəd:** situasiyaya uyğun qısa cümləni (və ya iki hissəni) səslə demək. Ekranda hazır cümlə olmur.

**Addımlar:**
1. Situasiya və tərəf-müqabil kartı görünür. Onun sətri səslənir.
2. Öyrənən mikrofonu basıb danışır.
3. Proxy varsa cavab qiymətlənir. Yoxdursa "Özünü dinlə" açılır.
4. Tərəf-müqabil mövcud səslə reaksiya verir.

**Rejimlər** (hamısı danışıq):

| Rejim | Nə üçün |
|---|---|
| Cavab ver | Eşidilən sətrə cavab. |
| Sən başla | Salam, xahiş, təşəkkür. Söhbəti öyrənən açır. |
| Özün haqqında | Həqiqi və ya uydurma dəyər qəbul olunur (ad, ölkə, yaş). |
| Şəkildən de | Şəkil səndədir, tərəf-müqabil görmür. |
| Ötür | Eşitdiyini başqasına ingiliscə çatdırırsan. U3 D5-dən. |
| Düzəlt | Tərəf-müqabilin kartdakı səhv faktını düzəldirsən. Dərsdə ≤1. |
| Növbə sənindir | Başqa adamın başqa cümləsini eşidirsən, sonra öz cümləni deyirsən. |

**Nəticələr:** 1–7, 9 və yazılı alternativ. Bir hissə qaldı (4) yalnız iki hissəli cavabda olur. Texniki (8) yoxdur: tərəf-müqabilin səsi açılmasa mətni görünür, danışıq adi qaydada qiymətlənir.

**Kömək:** İpucu → İlk söz → Nümunə və səs.

**360×640 düzülüşü** (təxmin, cəmi 496):
- Başlıq 52
- Çip və Kömək 26
- Situasiya 44
- Tərəf-müqabil kartı, balon, Dinlə/Yavaş 200
- Mikrofon 120
- "Yazaraq cavab ver" və "Keç" 40
- Boşluq 14

**Nümunə: u6d6_c11** (B6 D6, "Çox dadlıdır!")
- Situasiya:
  - "Axşam bitir. İlora sənə yenə tort təklif edir."
  - "Daha istəmirsən. Nəzakətlə cavab ver və səbəbini de."
- Doyduğun şəkildə görünür: boş boşqab və qarnına qoyulmuş əl ikonu. Mətndə "doymaq" sözü yoxdur.
- İlora (girl): "More cake?"
- Qəbul olunan cavablar: "No, thanks. I'm full." və "It's delicious! No, thanks. I'm full."
- Yalnız "No, thanks." deyilsə: Bir hissə qaldı (səbəbini de).
- "I full." → Səhv (kind be). Bu tapşırıqda am hədəfdir, ona görə qismən sayılmır.
- Reaksiya (girl): "OK!"
- Harada öyrədilib: "No, thanks." B6 D1-də, "It's delicious!" və "I'm full." B6 D6-da.

**Mövcud kod və səs:**
- Kod: mikrofon (HoldToTalk, VoiceOrb), PhotoCard, ResultPanel, leaveMissingPart, partial.
- VoicePractice köhnə ekrandan köçürülür (indi yalnız `src/app/lesson/activities.tsx`-də).
- "Yazaraq cavab ver" indi yalnız situasiyalı voice tapşırığında var (`DesignLesson.tsx:1265`). Onu bütün danışıq ekranlarına yaymaq yeni ümumiləşdirmədir.
- Səs: girl "More cake?" və "OK!" var. İndiki tapşırıq strangerF səsini işlədir. Bu düzəliş pulsuzdur.

**Yeni səs və art:** bu nümunə üçün 0 yeni səs. Yeni kod: "Özünü dinlə" paneli (öz yazın və nümunə) və kanal görünüşləri.

**Duolingo-dan fərq:** Duolingo ekrandakı cümləni oxutdurur. Burada cümlə yoxdur: nə deyəcəyini situasiyadan özün seçirsən, personaj sənə cavab verir.

**Risklər:**
- Danış payı 20%-dən çox ola bilər.
- Proxy olmadan bütün cavablar "Yoxlanmadı" olur.
- "Növbə sənindir" təkrara çevrilməməlidir: eşidilən cümlə deyiləcək cümlə ilə eyni olmamalıdır.

---

### S2 — Soruş və et

**Məqsəd:** lazım olan faktı sualla almaq, sonra onunla iş görmək. Fakt suala qədər ekranda olmur.

**Addımlar:**
1. Situasiya, gizli kart (boz skelet) və bağlı hərəkət kartları görünür.
2. Öyrənən səslə soruşur. Danışıq nəticəsi bu anda yazılır.
3. Tərəf-müqabil sirr variantından cavab verir. Transkript görünmür.
4. Öyrənən hərəkət edir (toxunur, qeyd edir, hazırlayır). Bu addım yazılmır.
5. Transkript açılır, reaksiya gəlir.

**Rejimlər** (hamısı danışıq):

| Rejim | Nə üçün |
|---|---|
| Soruş və seç | Adamı, yeri və ya kartı tapmaq. |
| Soruş və qeyd et | Nömrəni, hərfləri və ya formanı yazmaq. Hərəkət addımı yazılmır. |
| Soruş və hazırla | Sinini və ya çantanı istənən kimi yığmaq. |

**Qaydalar:**
- Kart sayı ≥3. Yalnız bəli/xeyr qərarında 2 kart olur.
- Sirr variantı epizod üçün seed ilə seçilir. Yalnız adsız tanışda (strangerF / strangerM) təkrarda başqası gəlir. Adlı personajda sirr sabitdir (kanon).
- "Mətni göstər" danışıq nəticəsini dəyişmir.
- Yazılı yol yazı bacarığı kimi qeyd olunur.
- Səs "Yoxlanmadı" olsa da tərəf-müqabil cavab verir (kanonik şaxə). Hərəkət davam edir.

**Nəticələr:** danışıq addımında 1–3, 5–7, 9. Bir hissə qaldı (4) yoxdur, sual bir hissədir. Texniki (8) yoxdur: danışıq tapşırığı dinləmə nəticəsi yazmır. Hərəkət addımında 10 (boz panel: "Bir də dinlə").

**Kömək:**
- Sual üçün: İpucu → İlk söz → Nümunə və səs.
- Hərəkət üçün: təkrar dinləmək və Yavaş pulsuzdur.

**360×640 düzülüşü** (təxmin, cəmi 542):
- Başlıq 52
- Çip və Kömək 26
- Situasiya 44
- Tərəf-müqabil və gizli kart 150
- Hərəkət kartları 96
- Panel: 1-ci fazada mikrofon 120, 2-ci fazada Yoxla 56
- Linklər 40
- Boşluq 14

**Nümunə: d3_c10** (B1 D3, "Adını soruş")
- Situasiya:
  - "Ziyafətdə ad kartları masada qarışıb."
  - "Yeni tanışın adını soruş və kartını ona ver."
- Tərəf-müqabil (strangerF): "Hi!"
- Öyrənən: "What's your name?" ("Hi! What's your name?" də qəbuldur).
- Sirr variantları (strangerF):
  - "I'm Nora. Nice to meet you!" (var)
  - "Hi! I'm Anna." (var)
- Kartlar: Nora, Anna, Sara. Səs qadındır, ona görə hamısı qadın adıdır.
- Harada öyrədilib: "Hi!" B1 D1-də, "I'm" B1 D2-də, "What's your name?" və "Nice to meet you" B1 D3-də.

**Mövcud kod və səs:** mikrofon, ProfileCard və PhotoCard (ad kartı), ResultPanel. Səslər var.

**Yeni:**
- Gizli kart skeleti və hərəkət addımı (ActEngine).
- Yeni səs: 0.
- Ayrıca düzəliş: d3_c10 review-dakı "I'm Murad. Nice to meet you!" qadın səsindədir. strangerM ilə yenidən yazılmalıdır (1 yeni sətir) və ya işlədilməməlidir.

**Duolingo-dan fərq:** Duolingo cavabı əvvəlcədən mətnlə göstərir. Burada məlumat soruşana qədər yoxdur. Adsız tanışda təkrarda cavab dəyişir, əzbərləmək kömək etmir.

**Risklər:**
- Pilot u6d2_c07 indi oxu tapşırığıdır (choice). Çevrilsə, oxudan danışığa keçir. Orada sirr Tessanın seçimidir (adlı personaj), ona görə sabitdir və təkrarda dəyişmir.
- 2 kartda təxmin şansı yüksəkdir.
- "Yoxlanmadı" olsa da hərəkət davam edir, amma bu yalnız məşqdir.

---

### S3 — Mini dialoq

**Məqsəd:** 2 qiymətli növbəlik söhbət aparmaq (EKR-3, sahib 15 Dek: proxy limiti və vaxt). Şaxədə öyrənənin əlavə replikası ayrıca qiymət deyil. Əvvəlki cavab növbəti sətri seçir. Təmir icazəlidir.

**Addımlar:**
1. 1 sətirlik situasiya və rol kartı görünür (faktlar ikonla, məsələn bayraq).
2. Tərəf-müqabilin sətri səslənir. Balonda dalğa görünür, mətn növbədən sonra açılır.
3. Öyrənən danışır.
4. İntent cavabı tanıyır (razılıq, imtina, seçim, geri sual, təmir). Növbəti sətri seçir.
5. Söhbət sabit bağlanış sətri ilə bitir. Bir nəticə yazılır.

**Rejimlər** (hamısı danışıq):

| Rejim | Nə üçün |
|---|---|
| Budaqlanan söhbət | Tərəf-müqabil başlayır. Hər növbədə ≤2 şaxə var. |
| Sən başlat | Söhbəti öyrənən açır. |
| Başa düşmədim | Sətir bitişik və ya tez gəlir. "Sorry?", "Say that again, please.", "More slowly, please." deyilir (öyrədilmiş formalar). "Again, please." və "Slowly, please." də qəbul olunur (`unit1/lesson7.ts:6-7`). Sətir 0.75 sürətlə təkrarlanır. U1 D7-dən. |
| Düzəliş növbəsi | Bir növbədə tərəf-müqabil səhv fakt deyir, sən düzəldirsən. |

**Qiymət:**
- Bütün növbələr köməksiz düzdürsə: Düz.
- Hər hansı növbədə kömək işlədilibsə: Köməklə.
- Dil səhvi: ilk cəhd Səhv kimi yazılır. Sonra neytral "Bir də de" çıxır (məşq, nəticəni dəyişmir).
- İntentdən kənar cavab: ilk cəhd "Situasiyaya uyğun deyil" kimi yazılır. Sonrakı "Bir də de" də yalnız məşqdir.
- Təmir növbəsi heç vaxt səhv deyil.
- Yoxlanmadı yalnız heç bir növbədə yoxlanmış səhv yoxdursa nəticəni boş qoyur. Söhbət kanonik şaxə ilə davam edir. Artıq yazılmış ilk səhvi sonrakı Yoxlanmadı və ya Keç silmir.
- Birləşdirmə sırası: yoxlanmış ilk cəhd səhvi → Səhv (5/6); yoxsa hər hansı Yoxlanmadı → yazılmır; yoxsa Keç → keçildi; yoxsa kömək → Köməklə; yoxsa qismən → Qismən; yoxsa Düz.
- Nəticələr: 1, 2, 3, 5, 6, 7, 9. Bir hissə qaldı (4) yalnız növbədə iki hissə olanda.

**Kömək:** hər növbədə İpucu → İlk söz → Nümunə və səs.

**360×640 düzülüşü** (təxmin, cəmi 514):
- Başlıq 52
- Çip, növbə göstəricisi və Kömək 26
- Situasiya, 1 sətir 22
- Söhbət lenti (son 3 balon) 240
- Mikrofon 120
- Linklər 40
- Boşluq 14

**Nümunə: u3d4_c07** (B3 D4, 2-ci hissə)
- Situasiya: "Hostelin mətbəxində yeni tanış." Rol kartında Azərbaycan bayrağı var.
- 1-ci növbə:
  - strangerF: "Are you from Turkey?"
  - Öyrənən: "No, I'm not."
  - "Yes, I am." deyilsə: Situasiyaya uyğun deyil (kartda Azərbaycandır).
- 2-ci növbə:
  - strangerF: "OK! Where are you from?"
  - Öyrənən: "I'm from Azerbaijan."
- Bağlanış (strangerF): "Nice to meet you!"
- "Sorry?" deyilsə, həmin fayl yenidən çalınır.
- Harada öyrədilib: "Where are you from? I'm from" B3 D1-də, "Are you from? No, I'm not." B3 D4-də, "Nice to meet you" B1 D3-də, "Sorry?" B1 D6–D7-də.

**Mövcud kod və səs:** ChatTimeline, LiveChat, mikrofon, callKind, setPlaybackRate. 3 sətrin hamısı strangerF-də var.

**Yeni:** DialogueRunner (intent cədvəli) və növbə göstəricisi. Bu nümunə üçün 0 yeni səs. Bütün kataloqda yeni şaxə sətirləri təxminən ~60-dır (təxmin).

**Duolingo-dan fərq:** Duolingo-da söhbət balon seçməkdir. Burada hər növbəni özün deyirsən, cavabın personajın sözünü dəyişir. "Sorry? Say that again, please." oyunun bir hissəsidir.

**Risklər:**
- Proxy limiti: 2 növbə 2 sorğudur, şaxədə +1 (saatda 20 sorğu). Ona görə hissədə ≤1.
- Tanıma olmadan şaxə yalnız yazılı yolda real olur.
- Hər şaxə yeni səs istəyə bilər.

---

### L1 — Dinlə və et

**Məqsəd:** eşitdiyini anlayıb hərəkətlə göstərmək. Cavabdan əvvəl transkript olmur.

**Addımlar:**
1. Situasiya görünür, səs bir dəfə avtomatik çalınır.
2. Təkrar dinləmək və Yavaş pulsuzdur.
3. Öyrənən hərəkət edir.
4. Yoxla.
5. Nəticə çıxır, transkript açılır, reaksiya gəlir.

**Rejimlər** (hamısı dinləmə):

| Rejim | Nə üçün |
|---|---|
| Tap / yerləşdir | Səhnə, xəritə, lift, dolab. |
| Kimə? | Əşyanı eşidilən adama vermək. |
| Qeyd et | Rəqəm klaviaturası, hərf lövhəsi, forma sahəsi. |
| Hazırla | Sini, çanta, otel otağı, paylama. |
| Son qərar | Danışan fikrini dəyişir. İlk variant seçimlərdə olur. Hissədə ≤1, U2-dən. "Sorry" U1 D6-da öyrədilib, 1 sətirlik izah kartı olur. |
| Fərqi eşit | -teen/-ty, he/she, on/under. Seçim deyil, hərəkətdir: eşitdiyinə görə əşyanı yerinə qoyursan (on → masanın üstünə, under → altına), kartı adama verirsən (he → kişiyə, she → qadına) və ya lift düyməsini basırsan (13 və ya 30). Pool və "Bir az da məşq" üçün. |

**Nəticələr:** 1, 2, 5, 7, 8. 7 = "Dinləyə bilmirəm" (`DesignLesson.tsx:894`) və bu gün "Mətni göstər". Keç (9) yoxdur: bu gün yalnız danışıqdadır (`DesignLesson.tsx:1263`).
- Səs yüklənməsə: Texniki. Transkript açılır, kredit və cərimə yoxdur.
- "Mətni göstər": indi Yoxlanmadı yazılır (`DesignLesson.tsx:866-869`). V2 təklifi Köməklədir (halqa +0.5, təkrar verdikti). İstifadəçi qərarı: sual 15.

**Kömək:** İpucu → Hədəfləri azalt → Mətni göstər.

**360×640 düzülüşü** (təxmin):
- Toxunma rejimləri (cəmi 548): Başlıq 52, çip 26, situasiya 44, Dinlə/Yavaş 56, səhnə 260, Yoxla 56, linklər 40, boşluq 14.
- Qeyd et rejimi (cəmi 542): Başlıq 52, çip 26, situasiya 44, Dinlə/Yavaş 56, sahə 52, klaviatura 202, Yoxla 56, linklər 40, boşluq 14.

**Nümunə: u5d3_c08** (B5 D3, 1-ci hissə)
- Bu tapşırıq indi oxudur: ingiliscə sətir situasiyada yazılıb. V2-də dinləməyə keçir.
- Situasiya:
  - "İlora çantasını axtarır. Lamir onu görüb."
  - "Dinlə və çantanın yerinə toxun."
- Lamir (boy): "It's under the chair."
- Səhnədə 4 yer var: masanın üstü, masanın altı, stulun üstü, stulun altı.
- Reaksiya (girl): "Oh, thanks!"
- Təkrar variantı (əl ilə yazılır, fakt hovuzu deyil): kafedə Lamir açarını axtarır, ofisiant qadın (strangerF) deyir: "It's on the table." Bu səs var (indiki review faylı). Tessa adlı personajdır, fakt hovuzuna düşmür.
- Harada öyrədilib: "It's on the table." və "It's under the chair." B5 D3a kartlarında.

**Mövcud kod və səs:**
- Kod: DrawnScene (otaq səhnəsi), ResultPanel, Dinlə/Yavaş düymələri.
- Səs: boy "It's under the chair." və girl "Oh, thanks!" var. Tessanın (friend) səsində bu sətir yoxdur, ona görə danışan Lamirdir.

**Yeni:** səhnədə 4-cü yer (stulun üstü). Yeni səs: 0.

**Duolingo-dan fərq:** Duolingo səs və variant siyahısı verir. Burada siyahı yoxdur: otaqda hərəkət edirsən, mətni yalnız sonra görürsən.

**Risklər:**
- Az hədəf olsa, təxmin şansı artır (≥3, ideal 4).
- U5 səsi uzaqdan yüklənir, texniki vəziyyət mümkündür.
- Eyni fakt əzbərlənə bilər. Həll: təkrarda başqa səhnə və adsız danışan. Fakt hovuzu yalnız adsız tanışda işləyir.

---

### R1 — Oxu və et

**Məqsəd:** qısa yazılı mətni (mesaj, qeyd, anket, lövhə) oxuyub hərəkət etmək.

**Addımlar:**
1. Situasiya görünür.
2. 2–4 qısa sətir tam göstərilir.
3. Öyrənən hərəkət edir.
4. Yoxla.
5. Nəticə çıxır.

Qayda: cavabdan əvvəl səs olmur. Əks halda kod tapşırığı dinləmə sayar.

**Rejimlər** (hamısı oxu):

| Rejim | Nə üçün |
|---|---|
| Kimə? | Kartları adamlara paylamaq. |
| Hara / hansı | Mətndəki yeri və ya əşyanı tapmaq. |
| Son vəziyyət | Mesajlarda plan dəyişir, sonuncunu tapmaq. |
| Cavabsız qalan | Hansı mesaja cavab verilməyib. |
| Detektiv | 2–3 mənbədən nəticə çıxarmaq. Əsasən D8-də, bölmədə ≤2. |

R3-ün yer hissəsi "Hara / hansı" və "Son vəziyyət"-dədir. Vaxt ("Plan") hissəsi vaxt sözləri öyrədiləndən sonraya saxlanır.

**Nəticələr:** 1, 2, 5. Keç (9) yoxdur: bu gün yalnız danışıqdadır.

**Kömək:** İpucu → Hədəfləri azalt → Açar sözün mənası.

**360×640 düzülüşü** (təxmin, cəmi 552):
- Başlıq 52
- Çip və Kömək 26
- Situasiya 44
- Mətn kartları 150
- Hədəflər (adamlar, yerlər) 170
- Yoxla 56
- Linklər 40
- Boşluq 14

**Nümunə: u3d6_c07** (B3 D6, 2-ci hissə)
- İndi bu tapşırıq 3 ingiliscə cümləni azərbaycanca mənası ilə cütləşdirir ("Kim nə dedi?"). Məqsədi from və live fərqidir. V2-də "Hara / hansı" rejiminə keçir.
- Situasiya:
  - "Dil klubunun kafesində divarda xəritə var."
  - "Hər qeydi oxu və onu yazanın yaşadığı yerə bərkit."
- Qeydlər (3 adsız tanış, avatarla):
  - "I'm from Turkey. I live in Baku."
  - "I live in Georgia."
  - "I'm from Baku. I live in Russia."
- Xəritədə 4 yer var. Ad yazılmır, yalnız bayraq: Azərbaycan (Bakı), Gürcüstan, Rusiya, Türkiyə.
- Hər qeyd başqa yerə gedir. Türkiyə yayındırıcıdır və səbəbi var: birinci qeyddə Turkey "from" ilə gəlir, "live" ilə yox.
- Birinci qeyd Türkiyəyə qoyulsa: Səhv (kind meaning). İzah: "from — haradan, live — harada yaşayır."
- Təsadüfi düz yerləşdirmə şansı 1/24-dür (hər yerə bir qeyd).
- Harada öyrədilib: "I'm from" B3 D1-də, Turkey və Georgia B3 D2 1-ci hissədə, Russia 2-ci hissədə (`unit3/lesson2a.ts:1`), Baku B2 D4-də, "I live in" B3 D6 1-ci hissədə (u3d6_c04). "but" hələ öyrədilməyib (u3d6_c08 bu tapşırıqdan sonradır), ona görə qeydlərdə iki ayrı cümlə var.

**Mövcud kod:** ScenePlaceBoard (yerləşdirmə), ResultPanel. Səs lazım deyil.

**Yeni art:** U3 mövzu səhnəsi (dil klubunun xəritəsi, §6) və kodla çəkilən bayraq nişanları.

**Duolingo-dan fərq:** tərcümə cütləşdirmə yoxdur. Mətni oxuyub real iş görürsən: qeydi adamın yaşadığı yerə bərkidirsən. Ölkə sözünü tanımaq kifayət etmir, from ilə live-ı ayırmalısan.

**Risklər:**
- Detektiv rejimi çətin ola bilər. Həddi: 3 mənbə, ≤6 söz, ≤1 inkar.
- Oxu ekranında səs qalsa, bacarıq dinləmə sayılır.

---

### W1 — Yaz

**Məqsəd:** mesaj və ya forma kanalında 1–2 qısa cümlə yazmaq.

**Addımlar:**
1. Situasiya görünür.
2. Söhbət lentində tərəf-müqabilin mesajı var (mətn və ya səsli mesaj).
3. Öyrənən sahəyə yazır. autoCorrect bağlıdır.
4. Göndər.
5. Nəticə çıxır, cavab balonu gəlir.

**Rejimlər** (hamısı yazı):

| Rejim | Nə üçün |
|---|---|
| Cavab yaz | Mesaja cavab. |
| İlk mesaj | Söhbəti öyrənən açır. |
| Səsli mesaja yaz | Səsli mesajı dinləyib yazılı cavab vermək. Nəticə yazıdır. |
| İki mesaj | Cavab və geri sual. |
| Forma | Otel və klub anketi: ad, soyad, millət. |
| Şəkil altı | Göndəriləcək şəklə yazı. |
| Xəbər çatdır | Başqasına yazılı xəbər. Mənbə mesaj ekranda qalır. U3 D5-dən. |
| Qaralamanı düzəlt | Ayrıca `draft` sahəsi, öz sərt yoxlayıcısı və deny-list ilə. B1–B2 dərslərində yoxdur, yalnız təkrarda (brif; sual 19). U3+ dərsdə ≤1 (sual 9). Qaralamada emoji olmur. |

**Nəticələr:** 1–6. Keç (9) yoxdur: bu gün yalnız danışıqdadır.

**Kömək:** İpucu → İlk söz → söz bankı (yalnız U1–U2, sual 20) → Nümunə və səs.

**360×640 düzülüşü** (təxmin):
- Klaviatura bağlı (cəmi 504): Başlıq 52, çip 26, situasiya 44, söhbət 220, sahə 52, Göndər 56, linklər 40, boşluq 14.
- Klaviatura açıq (cəmi 536): Başlıq 44, çip 24, 1 sətirlik situasiya 22, son balon 104, sahə 52, klaviatura ~290. Göndər sahə sətrinin içindədir. Linklər klaviatura bağlananda görünür.

**V1-in B1 W2 tapşırıqları** (brif bunları ayrıca qiymətləndirməyi istəyir):

| ID | İndi | V2 dərsdə | Niyə |
|---|---|---|---|
| d1_c09 "Lamirə kömək et" | Lamir gedir, amma "Hello!" deyir. Öyrənən onun yerinə "Bye!" / "Goodbye!" yazır. | Yaz → İlk mesaj: "Görüş bitdi, sən gedirsən. Qrup çatına mesaj yaz." "Hello!" → Situasiyaya uyğun deyil (mövcud variant). | Qaralama tək söz və praqmatikdir. Brif B1-də W2-ni yalnız təkrarda istəyir. Məqsəd (salam ≠ sağollaşma) Yaz-da qalır. Sual 19 "bəli" olarsa, praqmatik qaralama ola bilər. |
| d6_c09 "Mesajı qur" | Kafellə sual qurulur: "Excuse me, what's your name?" (otel resepsiyası çatı). Qaralama yoxdur. | Yaz → İlk mesaj, kafelsiz: "Resepsiyadakı qız sənə kömək etdi. Adını bilmirsən. Nəzakətlə soruş." | W2 üçün səhv qaralama icad etmək lazımdır (V1: "No problem, what's your name?"). Brif B1-də buna dərsdə yer vermir. Sual 19 "bəli" olarsa, V1-in qaralaması ola bilər. |
| d8_c09 "Kömək istə" | Qız qarışıq yazır: "Hiwhat'syourname?". Öyrənən "Sorry? I don't understand. Say that again, please." yazır. | Yaz → Cavab yaz (təmir), olduğu kimi. | Bu, qaralama düzəltmək deyil, təmirdir: öyrənən başqasının mətnini düzəltmir, təkrar istəyir. Heç vaxt W2 deyil. |

Nəticə: üçü də V2 dərsində Yaz-dır (d1_c09 U1 D1-dədir, orada Sual 12-dən asılıdır, bax §7). Hamısı yazı bacarığı olaraq qalır.

**Nümunə: d3_c04** (B1 D3)
- İndi bu tapşırıq söz kafelləri ilə qurulur. V2-də Cavab yaz rejiminə keçir.
- Situasiya:
  - "Kursda yeni yoldaş sənə yazır."
  - "Onun adını bilmirsən. Cavab yaz və adını soruş."
- Mesaj (boy): "Hello!"
- Qəbul olunan cavablar: "What's your name?", "Hi! What's your name?", "Hello! What's your name?"
- "Whats your name?" yazılsa: Kiçik düzəliş (apostrof).
- Harada öyrədilib: "Hello/Hi" B1 D1-də, "What's your name?" B1 D3-də (bu dərsin kartı).

**Mövcud kod və səs:** ChatTimeline, Field, ResultPanel. VoiceMessageComposer köhnə ekrandan köçürülür (indi yalnız köhnə ekranlarda, məs. VoiceChatLesson). Köhnə kafellər U1–U2-də söz bankı kimi Kömək 3-də qala bilər. Brif söz kafellərini istəmir, ona görə bu istifadəçi qərarıdır (sual 20).

**Yeni:**
- Cavab balonu yalnız mətndir. Yeni səs 0.
- W2 üçün yeni `draft` yoxlayıcısı.

**Duolingo-dan fərq:** Duolingo söz bankı verir. Burada özün yazırsan. Bank yalnız köməkdir və nəticəni "Köməklə" edir.

**Risklər:**
- Yeni ifadədən dərhal sonra ilk istehsal çətin ola bilər. Həll ("Ortaq Kömək pillələri"ndəki ikinci səhv qaydasına istisna): ilk istehsalda nümunə ekrandadırsa, nəticə ən çox Köməklə olur. Bu, mövcud `early` qaydasının ümumiləşdirilməsidir (modelOnScreen; `DesignLesson.tsx:298, 681`, indi yalnız U1 D1–D2 danışıq nümunəsində).
- Kiçik ekranda klaviatura yer tutur.
- Yazı səhvi ilə dil səhvinin sərhədi yoxlanmalıdır.

---

### M1 — Bölmə missiyası (ssenari qatı)

- Bölmədə bir səhnə 4–6 mövcud ID-ni birləşdirir (adətən D8).
- Yuxarıda incə irəliləmə xətti var. XP, ulduz, bonus və ikinci nəticə yoxdur.
- Səhv olsa da hekayə kanonik vəziyyətlə davam edir. Amma bal verilmir və düz forma göstərilir.
- Kiçik "Nəticə anı" ola bilər: ≤1 san, keçilə bilən, zəif cihazda bağlı.

### P1 — Tələffüz məşqi (balsız)

- Öz səsini nümunə ilə müqayisə edirsən, Yavaş sürətdə dinləyirsən, vurğu işarələrini görürsən.
- Azərbaycanlılar üçün çətin cütlər: th, w/v, -teen/-ty, son samitin karlaşması, i/iː.
- "Expo Go-da ölçülmür" açıq yazılır. Ölçmə (Azure Pronunciation Assessment) yalnız C variantında.

---

## 6. Sistemlər (qısa)

**Gizli məlumat**
- Lazım olan fakt suala və ya səsə qədər ekranda olmur.
- Transkript yalnız hərəkətdən sonra açılır.
- Təkrarda fakt yalnız adsız tanışda (strangerF / strangerM) sirr variantlarından və ya fakt hovuzundan dəyişir.
- Adlı personajın (İlora, Lamir, Tessa, ailə) cavabı sabit kanon faktıdır, heç vaxt dəyişmir.
- Adlı personajın sabit faktı (Tessa ABŞ-dandır) dinləmə hədəfi olmur.

**Dialoq və intentlər**
- AI yoxdur. Hər şey əvvəlcədən yazılmış ağacdır.
- İntentlər: razılıq, imtina, seçim, geri sual ("And you?"), təmir, salam, bağlanış.
- Hər intent bir regex-dir. Yanlış variantlarda kind var (check-error-kinds).
- Növbədə ≤2 şaxə və təmir olur.
- İntentdən kənar cavab: ilk cəhd "Situasiyaya uyğun deyil" kimi yazılır. Sonra neytral "Bir də de" çıxır (məşq, nəticəni dəyişmir).

**Davam edən hekayə** (ssenari qatı)
- Dərsdə 3–6 tapşırıqlıq hadisə xətti olur.
- Səhv, keçmə və "Yoxlanmadı" hekayəni bağlamır.
- Lazım olan fakt növbəti situasiyada yenidən verilir.
- Review versiyası müstəqildir, əvvəlki tapşırığa istinad etmir.

**Personaj yaddaşı, kanon və səs**
- Sabit faktların `since` sahəsi olur. Ziddiyyəti `check-canon.cjs` tutur.
- Qayda "səs = kimlik": hər personaj öz səsi ilə danışır. Narrator personaj sətri demir.
- Pulsuz düzəlişlər (lazım olan səs artıq var):
  - u6d6_c11-də "More cake?" girl səsi ilə.
- Səsi personaja uyğun olmayan sətirlər:
  - Kişi adı, qadın səsi: "I'm Murad. Nice to meet you!" (d3_c10 review) və "Hello! I'm Ali." (d2_p3), hər ikisi strangerF-dədir.
  - Personaj sətri strangerF səsində: u4d2a_c14 (Tessa), u4d4_c09 (Tessa), u5d3_c09 (İlora), u5d3_c11 (İlora), u5d7_c09 (İlora), u5x_c08 (Lamir), u6d8_c03 (Tessa, "Hi! I'm hungry. Are you hungry?").
  - u3d5b_c04: səhnədə qızdır, səs strangerM-dir.
- Kanon ziddiyyətləri (istifadəçi qərarı lazımdır):
  - Tessanın qardaşı Elvindir (u4d3_drag). Mark — ehtimal, mənbə dəqiq deyil: u4d8_c05-də strangerF "This is my brother. His name is M-A-R-K." deyir, amma danışanın kim olduğu yazılmayıb.
  - Qardaşın yaşı: 20 (u4d6_c15) və ya 34 (u4x_profile).
  - Atanın yaşı: 55 (u4d6_profile) və ya 60 (u4x_c12).
  - Tessanın çantası: ağ (u5d5_c06) və ya qəhvəyi (b5_d5_p3).
  - Lamirin çantası: qəhvəyi (u5x_c08) və ya qara (u5d5_c23 review).
  - Tessa çay sevir, yoxsa qəhvə?
- Səhv formalı səs faylları heç vaxt çalınmır (deny-list):
  - strangerF: "Where is your keys?"
  - Digər: "She from Iran.", "I full.", "I have full.", "It delicious!", "It's a delicious!"
  - narrator: "No, I not.", "No, it's a blue.", "No, it isn't. My phone red.", "Can I a coffee, please?"
- Mətn düzəlişləri:
  - u5d3_c11 1-ci hissədədir. "bed" isə 2-ci hissədə öyrədilir. Ona görə cavab "It's on the table." və ya "It's under the chair." olmalıdır.
  - "glasses" yalnız u5d4_c07-dən sonra işlənir.
  - BOLME_3 xəritəsindəki "Ganja" ölkə adı ilə əvəz olunmalıdır.
  - "Can I have a tea, please?" nümunə kimi işlədilmir.
- Bilinən yeni səslər (yeni yazılmalıdır). Hər sətir `audio/audio_manifest.json`-da həmin rolda yoxlanıb: bu rolda yoxdur. Cəmi 16 sətir: 15-i tapşırığa bağlıdır, 1-i hələ bağlanmayıb.

| Səs | Sətir | Tapşırıq | Qeyd |
|---|---|---|---|
| girl | "Where's my key?" | u5d3_c09 | İlora soruşur. İndi strangerF səsidir. |
| girl | "Where's my umbrella?" | u5d7_c09 | İlora zəng edir. İndi strangerF səsidir. |
| strangerF | "Sorry? Thirteen?" | u2d7b_c14 | Düzəlt (30 → 13). |
| strangerF | "Thirteen? OK!" | u2d7b_c14 | İstəyə görə, təbii bağlanış. |
| strangerF | "Excuse me, two, please. No, three. Three, please." | u2d1a_c05 | Son qərar (lift). İndiki tapşırıq strangerF-dir. |
| boy | "Six? Sorry! Seven, please." | u2d1b_c05 | Son qərar (avtobus). |
| boy | "My umbrella is red. It's in my bag." | u5d7_c11 | Lamirin mesajı. Oxu və et-də yalnız cavabdan sonra səsləndirmə istənərsə lazımdır. |
| friend | "Here you go!" | u6d8_c07 | Mini dialoq (Tessa). |
| friend | "Who's this?" | u4d2a_c14 | İndi strangerF səsidir. |
| friend | "Is this your sister?" | u4d4_c09 | İndi strangerF səsidir. |
| friend | "I'm hungry. Are you hungry?" | u6d4_c03 | İndi yalnız narrator-da var. |
| friend | "Hi! I'm hungry. Are you hungry?" | u6d8_c03 | Tessa. İndi strangerF səsidir. |
| friend | "Tea, please." | u6d8_c10 | Son qərar (Tessa). İndi narrator və strangerF-də var. |
| friend | "Oh, sorry! Coffee, please." | u6d8_c10 | Son qərarın ikinci sətri. Heç bir rolda yoxdur. Son seçim qəhvədir, indiki tapşırıq kimi ("Tessa kassada özünə qəhvə alır"); yeni fakt yaratmır (sual 5). |
| strangerM | "I'm Murad. Nice to meet you!" | d3_c10 review | İndi strangerF səsidir (kişi adı). |
| strangerF (təklif) | "Thirty?" | hələ bağlanmayıb | Düzəlt 13/30 üçün. Mərhələ 3-də ID-yə bağlanır və ya siyahıdan çıxır. |

"Great!" yeni səs deyil: girl "Great! 😄" var (u6d7_c08).

**Sərbəst danışıq**
- Danışıq öyrədilən dərsdə ≥2 müstəqil danışıq tapşırığı olur. Dərsdə ≥2 sərbəst tapşırıq olur (AGENTS).
- Özün haqqında rejimi istənilən həqiqi və ya uydurma dəyəri qəbul edir.
- Hədəfdən kənar, amma düz cavab Düz sayılır. Neytral qeyd çıxır: "Dərsin ifadəsi: X".
- Apostrof sürüşməsi Kiçik düzəlişdir. be sürüşməsi yalnız be hədəf deyilsə Kiçik düzəlişdir: tapşırıqda kind 'be' variantı yoxdur, dərs be öyrətmir, cavab be ilə başlamır (`designLesson.ts:215-218`). Əks halda Səhvdir (kind be).

**P1 tələffüz**
- Balsız və könüllüdür. "Özünü dinlə" panelindən və Planımdan açılır.
- Sürət dəyişir (setPlaybackRate). Bunun Expo Go-da işlədiyi telefonda yoxlanmalıdır.
- Ölçmə yalnız C variantında.

**Bölmə mövzu səhnəsi** (ssenari qatı; hər biri əvvəl maketlə təsdiqlənir)
- U1: ziyafət zalı və qapı.
- U2: qeydiyyat masası, otel lifti, idman zalının dolabları.
- U3: dil klubunun xəritəsi, hava limanı tablosu.
- U4: ailə albomu.
- U5: itmiş əşyalar rəfi və otaq (otaq artıq var).
- U6: səhər süfrəsi və kafe piştaxtası.

Eyni səhnə dərslərdə və təkrarda qayıdır. Bu səhnə yeni tapşırıq növü deyil, rejimlərin fonudur.

---

## 7. Hissə ölçüsünə görə müxtəliflik qaydaları

Məlumat üçün, hissə ölçüləri (tapşırıq sayı: hissə sayı): 4:5, 5:12, 6:18, 7:17, 8:14, 9:3, 10:4, 11:3, 12:3, 13:1, 14:3, 15:2 (cəmi 85).

| Hissə ölçüsü | Ən az ekran | Ən az ekran+rejim | Bir ekran ən çox |
|---|---|---|---|
| 4 | 3 | 3 | 2 |
| 5–6 | 3 | 4 | 2 |
| 7–9 | 4 | 5 | 3 |
| 10–15 | 5 | 6 | tapşırıq sayının 30%-i, yuxarı yuvarlaqlaşdırılır |

Hamısı üçün qaydalar:
- Eyni ekran və eyni rejim yan-yana gəlmir. Bir dialoqun növbələri istisnadır.
- Eyni ekran ardıcıl ən çox 2 dəfə gəlir, o da fərqli rejimlə.
- Ardıcıl ən çox 2 mikrofon tapşırığı və 2 klaviatura tapşırığı olur.
- Hər hissədə ≥1 istehsal (danışıq və ya yazı) və ≥1 anlama tapşırığı olur (U1 D1 istisnası aşağıda).
- Dərsdə ≥2 müstəqil danışıq tapşırığı olur.
- Hədlər:
  - Mini dialoq hissədə ≤1.
  - Son qərar hissədə ≤1.
  - Qaralamanı düzəlt dərsdə ≤1.
  - Düzəlt dərsdə ≤1.
  - Detektiv əsasən D8-də, bölmədə ≤2.
- Hərf və rəqəm hissələrində Dinlə və et 6 tapşırığa qədər hissədə ≤50%, böyük hissədə ≤40% ola bilər.
- Dərsdə ən çox 2 yeni idarəetmə olur. Sual 12 "bəli" olarsa, U1 D1-də yalnız mikrofon və klaviatura olur.
- İstisnalar:
  - U1 D1 (a1_en_b1_v2_d1, bir hissə, 10 tapşırıq): ≥3 ekran, ≥4 ekran+rejim.
    - Sual 12 "bəli" olarsa (U1 D1-də yalnız mikrofon və klaviatura), U1 D1-də anlama tələbi yoxdur. Onda yalnız Danış, Mini dialoq və Yaz qalır. Soruş və et olmur, çünki D1-də sual öyrədilmir. 10 tapşırıq üçün bir ekran ən çox 5 ola bilər (məs. Danış 4, Mini dialoq 1, Yaz 5), yoxsa hesab tutmur.
    - "Xeyr" olarsa, adi qaydalar işləyir (≥1 anlama). F3 ilə 2 idarəetmə qalır (mikrofon + toxunma), ona görə d1_c09 Yaz-da qala bilməz: ya F3 U1 D1-də 3 idarəetməyə (mikrofon, klaviatura, toxunma) icazə verir, ya d1_c09 başqa ekrana keçir.
  - a1_en_b2_d3b 2-ci hissə: 6 tapşırığın 5-i dinləmədir. 2-si Yaz və ya Oxu və et-ə keçir.
  - a1_en_b2_d3c 3-cü hissə yoxlanacaq.
- Yoxlayıcı `scripts/check-variety.cjs` əvvəlcə yalnız hesabat verir. V2 aktiv bölmələrdə sonra məcburi olur.

Ekran payı: 6 ekranla kursda ≤20% mümkün deyil: 4 bacarıq 23–29% tutur (danışıq 185/640 = 29%). Dinləmə, oxu və yazının hər biri bir ekrandadır. Təklif:
- Bir ekran kursda ≤~25%.
- Bir rejim ≤8–10%.
- Bir ekran dərsdə ≤30%.
- Hərf və rəqəm hissələrində 40–50%.

---

## 8. Bacarıq balansı hədəfi (təxmin)

Dəqiq saylar Mərhələ 3-də 640 ID-nin xəritəsi ilə çıxacaq.

Format: danışıq / yazı / dinləmə / oxu.

| Bölmə | Köhnə | V2 hədəfi (təxmin) |
|---|---|---|
| U1 (89) | 31 / 20 / 8 / 30 | 27 / 21 / 20 / 21 |
| U2 (127) | 25 / 31 / 41 / 30 | 32 / 30 / 38 / 27 |
| U3 (127) | 29 / 29 / 20 / 49 | 37 / 30 / 29 / 31 |
| U4 (110) | 27 / 31 / 22 / 30 | 32 / 27 / 26 / 25 |
| U5 (108) | 31 / 22 / 9 / 46 | 32 / 25 / 26 / 25 |
| U6 (79) | 26 / 14 / 10 / 29 | 25 / 17 / 18 / 19 |
| **Cəmi (640)** | **169 / 147 / 110 / 214** | **185 / 150 / 157 / 148** |

Ekranlar üzrə (təxmin):

| Ekran | Say | Kursda pay |
|---|---|---|
| Danış | ~121 | ~19% |
| Soruş və et | ~32 | ~5% |
| Mini dialoq | ~32 | ~5% |
| Dinlə və et | ~157 | ~25% |
| Oxu və et | ~148 | ~23% |
| Yaz | ~150 | ~23% |

Mini dialoq: brif 24–32 deyir (V1-də 11). V2 yuxarı həddi götürür: ~32. Daha çoxu proxy sorğularını (bir dialoq 2–3 sorğu) və yeni şaxə səslərini artırır.

Danışıq üçün hər dəfə 3 rəqəm göstərilir:
1. Planlaşdırılan: ~185 (təxmin).
2. Cəhd edilən: telefonda ölçülür.
3. Yoxlanmış: proxy olmadan ≈0.

### Digər balanslar (brif §16, təxmin)

Dəqiq saylar Mərhələ 3-də xəritə və `check-variety.cjs` hesabatı ilə çıxacaq.

| Balans | Hədəf (təxmin) | Qeyd |
|---|---|---|
| Dərs | hər dərsdə 4 bacarığın hamısı, ≥2 müstəqil danışıq | U1 D1 istisnası §7-də (sual 12): U1 D1-də 2 idarəetmə qalırsa ən çox 3 bacarıq olur. |
| Hissə | ≥1 istehsal və ≥1 anlama | 4 tapşırıqlı hissədə bir bacarıq olmaya bilər. |
| Pool (159) | yazı ~65, dinləmə ~40, oxu ~35, danışıq ~19 | §9. Danışıq hissəsi yalnız sual 1 "bəli" olarsa. |
| Review (555) | dərs balansı ilə eyni | Review əsas tapşırığın ekranını saxlayır. Danışıq review-u yazılı əkizlə olarsa (sual 1), o review-lar yazı sayılır. |
| İmtahan (85) | hər bacarıq ~18–24 | İndi oxu 28, danışıq 23, yazı 21, dinləmə 13. Dinləmə artır, oxu azalır. |
| Yazılı alternativdən sonra | danışıq 185-dən az olacaq | "Yazaraq cavab ver" yazı sayılır (TaskRecord.written). Proxy olmasa danışığın çoxu yazıya keçə bilər. Faktiki say telefonda ölçülür. |
| Məşq vaxtına görə | danışıq ~29%, yazı ~32%, dinləmə ~20%, oxu ~19% | Kobud hesab, telefonda ölçülməyib: Danış ~25 san, Soruş və et ~40, Mini dialoq ~75, Dinlə və et ~30, Oxu və et ~30, Yaz ~50. |
| Danışılan replika | ~220–250 | Danış və Soruş və et 1 replika, Mini dialoq 2–3. Bir Mini dialoq bir sadə cavaba bərabər deyil, ona görə replika sayı tapşırıq sayından (185) çoxdur. |

**Mexanika sayı (brif §15).** Brif "12–16 mənalı ekran mexanikası" və "30–40 rejim" istəyir. Brif ekran növünü idarəetmədən ayırmağı da istəyir. V2-də mexanika ekranla yox, idarəetmə ilə sayılır: 6 ekranda ~13 idarəetmə (12–16 daxilində) və 33 rejim (30–40 daxilində) var.

**Dərs yükü (brif §14).** Tapşırıq sayı yükü tam göstərmir. Mini dialoq 2–3 sadə cavab qədər yük verir. İki mesaj və Forma da adi tapşırıqdan ağırdır. Təklif: `check-variety.cjs` hər hissə üçün çəkili yük göstərsin (kobud çəki, təxmin: sadə cavab 1, iki hissəli cavab 1.5, İki mesaj və Forma 1.5, Mini dialoq 2.5). Bu yalnız xəbərdarlıqdır, bal və XP-yə toxunmur. Ən ağır yer Mini dialoqu olan böyük hissələrdir (10–15 tapşırıq). Brifin 5–8 dəqiqəlik dərs hədəfi telefonda ölçülməlidir.

**Dəyişməsi təklif olunan əvvəlki qərarlar** (hamısı istifadəçi qərarıdır):
1. V1-in 7 ekranı → 6 ekran və 33 rejim. W2 ayrıca ekran deyil.
2. V1-in B1 dərs W2-ləri (d1_c09, d6_c09, d8_c09) → dərsdə Yaz (sual 19).
3. Brif §15 "ekran kursda 15–20%" → ≤~25% (sual 3).
4. Brif §16 7 ekranlı balans (187 / 170 / 155 / 128) → 185 / 150 / 157 / 148 (təxmin).
5. Danışıq gündəlik təkrardan çıxarılıb (`reviewSession.ts:28`) → yazılı əkizlə qayıtsın (sual 1).
6. Dinləmədə "Mətni göstər" indi Yoxlanmadıdır → Köməklə (sual 15).
7. 6 tapşırıqda İpucu nəticəni Köməklə edir (hintAssists:true) → müstəqil (sual 16).
8. Bacarıq yoxlamasında yazılı cavab danışıq kimi yazılır → yazı (sual 17).
9. Danışıq tapşırığı optional, qalanları required-dır (`designLesson.ts:111-112`). Ekran dəyişəndə bu sürüşür (sual 18).
10. Brif "söz kafelləri olmasın" → U1–U2-də Kömək 3-də söz bankı (sual 20).

**Yeni vizual sayı (təxmin):**
- Bölmə mövzu səhnəsi: ~11 (§6 siyahısı, otaq artıq var). Kodla çəkilir, hər biri əvvəl maketlə.
- Bayraq nişanı: 10 (öyrədilən ölkələr və Azərbaycan), kodla.
- Yeni UI hissəsi: ~8 (gizli kart skeleti, "Özünü dinlə" paneli, 3 kanal görünüşü, növbə göstəricisi, M1 xətti, P1 paneli).
- Hazırla rejiminin əşya ikonları Mərhələ 3-də sayılacaq.
- Cəmi ~29, əşya ikonları xaric.

---

## 9. Pool (159), review (555) və imtahan (85)

### Pool (159)

İndiki tərkib: oxu 128, dinləmə 28, yazı 3, danışıq 0.

Təxmini yeni bölgü (Mərhələ 3-də dəqiqləşəcək):
- Yaz ~65: "Nə deyirsən", "Cavab ver", sual seçimləri, "Sözü tamamla". Qrammatik qaralamalar U1–U2 üçün yalnız burada olur.
- Dinlə və et ~40: dinləmə seçimləri, hərf və rəqəm, Fərqi eşit.
- Oxu və et ~35: "Kim nə dedi?", yer, rəng, sahib.
- Danış / Soruş və et ~19: yalnız "danış və ya yaz" təsdiqlənsə. Əks halda bunlar Yaz-a keçir.

Qaydalar:
- Hər pool ID-si override xəritəsindədir.
- Hər yanlış variantda kind var.
- Pool zəif səhv növü, "Bir az da məşq" və Bacarıq yoxlaması üçün işlədilir.
- Oxu payı pool-da ~25%-dən çox olmur.

### Review (555)

- Ekran, rejim və bacarıq əsas tapşırıqla eynidir. Pilləkən ekranı dəyişə bilər (S1 → S3), bacarığı yox. Yazılı əkiz (sual 1) istisnadır.
- Ən az biri dəyişir: adam, yer, fakt və ya polyarlıq (bəli/xeyr).
- Əvvəlki tapşırığa istinad yoxdur.
- Versiya pilləkəni versiyanı seçir. İntervallar (1/3/7/14/30) dəyişmir:
  - 1 gün: eyni funksiya, başqa adam və ya yer.
  - 3 gün: başqa situasiya (fakt hovuzu yalnız adsız tanışda; adlı personajın faktı sabitdir).
  - 7 gün: kanal bacarıq daxilində dəyişir (üz-üzə ↔ telefon/video; çat ↔ səsli mesaj). Danışıq tapşırığı üçün qısa Mini dialoq da ola bilər (bacarıq eyni).
  - 14 gün: yeni personaj gəlir. Məqsəd sətri Köməyin 1-ci pilləsinə köçür, tam gizlənmir.
  - 30 gün: gecikmiş yoxlama, əsas versiya dayaqsız.
- V2 versiyası yoxdursa köhnə review göstərilir.
- Danışıq review-u yazılı əkizlə olur (yazı bacarığı), əgər istifadəçi təsdiqləsə. Yazılı əkizdə situasiya mesaja çevrilir (kanal dəyişir), ona görə "üz-üzə → danış, mesaj → yaz" qaydası pozulmur. Bunun üçün `reviewSession.ts:28` `isSpoken()` ilə dəyişir.

### İmtahan (85)

İndiki tərkib: oxu 28, danışıq 23, yazı 21, dinləmə 13.

- Eyni ekranlar işlənir.
- Kömək, "Mətni göstər", təkrar cəhd və "Bir hissə qaldı" yoxdur.
- Qaralamanı düzəlt və Düzəlt rejimləri yoxdur.
- Mini dialoq ≤2 növbədir.
- Yazılı yol açıqdır. Təkrar dinləmək olar.
- Fakt hovuzu hər cəhddə faktı dəyişir (yalnız adsız tanışda).
- İmtahanlar ən sonda çevrilir.

---

## 10. A / B / C variantları

| | A: minimum dəyişiklik | B: optimal balans | C: uzunmüddətli ən güclü |
|---|---|---|---|
| Nə | V1 qabığı qalır. Cavab sızmaları düzəlir. "Özünü dinlə", danışığın yazılı təkrarı və kanon düzəlişləri əlavə olunur. | 6 ekran və 33 rejim. 2 mühərrik: TurnEngine (Danış, Soruş və et, Mini dialoq, Yaz) və ActEngine (Dinlə və et, Oxu və et). ScreenHost qabığı. Bölmə-bölmə override xəritəsi. Versiya pilləkəni, sirr variantları, pool çevrilməsi, M1 qatı, P1. | B və əlavə olaraq: Azure tələffüz ölçməsi, dərin dialoq ağacları, missiya mərkəzi, personajın öyrənəni xatırlaması, ssenarili zəng ağacı, audio serial ilə bağ. |
| Üstünlük | Kod azdır, risk aşağıdır. | Duolingo tipli seçim formatı demək olar yox olur. Bal, XP və intervallar dəyişmir. Əsasən mövcud səslər işlənir. | Ən fərqləndirici variantdır, real tələffüz sübutu verir. |
| Çatışmazlıq | "0% Duolingo" alınmır. Pool oxu olaraq qalır. | Orta həcmli kod işidir. Proxy olmadan danışıq yenə yoxlanmır. Yeni səs: bütün kurs üçün 7 sətir (9 tapşırıq, 640 xəritəsindən; əvvəlki təxmin ~150–250 idi). | Yüzlərlə yeni səs, server xərci (F0 kifayət etmir), "pulsuz, qaydalarla" şərti ilə toqquşma. |
| İcra imkanı | Yüksək | Orta-yüksək. Pilot bölmə-bölmə gedir, köhnə kart bayraqla qayıdır. | Aşağı |

**Seçim: B.** Məlumat formatı C üçün hazır olacaq.

Səbəb:
- B tələb olunan dəyişiklikləri verir: seçim formatı əvəzinə hərəkət, danışığın təkrarda saxlanması, dinləmənin artması.
- Sabit qərarlara toxunmur.
- C-nin hissələri pilotdan sonra yalnız ölçülən ehtiyaca görə əlavə olunur.

Şərt: `DesignLesson` `cloudSpeech`-ə qoşulmalı, proxy qurulmalıdır.

Pilot sırası (brifdən): B1 D4, sonra u6d2_c07 (Soruş və et; Tessanın cavabı sabit kanon faktıdır), u6d4_c08 (Danış), u6d5_c08 (Dinlə və et), u6d6_c06 (Qaralamanı düzəlt). Hər biri əvvəlcə maketlə göstərilir.

---

## 11. Hakim balları və hər dizayner istiqamətindən götürülənlər

Hakim 1 pedaqogikanı, Hakim 2 UX-i, Hakim 3 texniki tərəfi qiymətləndirib.

| Dizayner istiqaməti | Hakim 1 | Hakim 2 | Hakim 3 | Cəmi |
|---|---|---|---|---|
| Dialoq | 126 | 116 | 120 | **362** |
| Pedaqoji | 127 | 115 | 112 | **354** |
| Yaddaş | 121 | 116 | 114 | **351** |
| UX | 120 | 121 | 109 | **350** |
| Oyun | 116 | 112 | 111 | **339** |
| Arxitektura | 107 | 108 | 117 | **332** |

Tövsiyə olunan ekran sayı:
- Hakim 1: 6 ekran.
- Hakim 2: 7 ekran (Şəkli danışdır ayrıca).
- Hakim 3: 5 ekran.

Ortaq nəticə: 6 əsas ekran. Şəkli danışdır Danış ekranının rejimidir, ayrılması açıq sualdır.

Hər istiqamətdən götürülənlər:

| İstiqamət | Götürülən |
|---|---|
| Dialoq | Mini dialoq və intent sistemi, təmir rejimi, sirr variantları, danışıq review-u üçün ucuz yazılı əkiz, kanon və "səs = kimlik" yoxlayıcısı, praqmatik tələlər, "Bakıda bələdçi" mövzusu. |
| Pedaqoji | Danış rejimlərinin dəsti, "Növbə sənindir", balans hədəfinin əsası, Hazırla rejiminin genişlənməsi (çanta, otel), Son qərarda "Sorry" izah kartı, öyrənənin fakt kartı (sonra). |
| Yaddaş | Versiya pilləkəni, fakt hovuzu, Fərqi eşit fokus etiketləri, spiral növbə, "Öz səhvini düzəlt", hissə ölçüsünə görə qaydalar, ayrıca yaddaş hesabatı ideyası. |
| UX | 5 zonalı qabıq və ölçü hədəfləri (təxmin, klaviatura açıq 536), "Özünü dinlə" paneli, skelet zolaqlar, QEYD və SƏNƏD-in rejim kimi qatlanması, diktə ipucu, "Səhnəyə qayıt". |
| Oyun | M1 qatı (incə xətt, uğursuzluqla da irəli), Vasitəçi çərçivəsi, hissə ölçüsü paylanması, kiçik Nəticə anı. |
| Arxitektura | `isSpoken()`, ScreenHost, override boru xətti, 2 mühərrik, bayraqla bölmə-bölmə açılış, `scripts/check-*.cjs` yoxlayıcıları. |

---

## 12. İstifadəçi üçün açıq suallar

1. Danışıq tapşırıqları yazılı yolla gündəlik təkrara girsinmi? İntervallar dəyişmir, vaxtı çatan say artır.
2. Speech proxy nə vaxt qurulacaq? Dərs ekranı bulud tanımasına qoşulsunmu? Bu olmadan yoxlanmış danışıq ≈0 olacaq. Proxy daxil olmuş Supabase sessiyası istəyir, əks halda nəticə Yoxlanmadı olur (`cloudSpeech.ts:23`). Öyrənən transkripti qiymətdən əvvəl görüb təsdiqləməlidir (`server/speech-proxy/README.md:3`).
3. Ekran payı qaydası qəbuldurmu: kursda ≤25%, rejim ≤10%, dərsdə ≤30%? 6 ekranla ≤20% mümkün deyil.
4. Danış payı 20%-i keçərsə, Şəkli danışdır ayrıca 7-ci ekran olsunmu?
5. Kanon: u4d8_c05-dəki "This is my brother. His name is M-A-R-K." kimin sətridir (danışan dəqiq deyil; Tessanındırsa, Elvin ilə ziddiyyətdir)? Qardaşın yaşı 20, yoxsa 34? Atanın yaşı 55, yoxsa 60? Tessanın çantası ağ, yoxsa qəhvəyi? Lamirin çantası qəhvəyi, yoxsa qara? Tessa çay sevir, yoxsa qəhvə?
6. Səhv formalı səs faylları yalnız deny-list-ə düşsün, yoxsa silinsin?
7. "Növbə sənindir": başqa cümləni eşitdikdən sonra deyilən cavab "müstəqil" sayılsınmı?
8. Fakt hovuzu: sistem təkrarda faktı mövcud səslərdən özü seçsin, yoxsa yalnız əl ilə yazılmış versiyalar qalsın?
9. Qaralamanı düzəlt U3-dən dərsdə (≤1) olsunmu, yoxsa yalnız təkrarda?
10. Soruş və et-də bəli/xeyr qərarı üçün 2 kart qəbuldurmu?
11. İmtahanda danışığın yazılı cavabı imtahan faizinə sayılsınmı?
12. U1 D1-də yalnız mikrofon və klaviatura olsunmu, Dinlə və et ilə Oxu və et D2–D3-ə keçsinmi? (Bax §7, U1 D1 istisnası.) "Xeyr" olarsa: U1 D1-də 3 idarəetməyə (mikrofon, klaviatura, toxunma) icazə verilsin, yoxsa d1_c09 Yaz-dan başqa ekrana keçsin?
13. Ayrıca "Yaddaş" hesabatı (1/7/30 gün, bal və XP-yə toxunmur) Planımda olsunmu?
14. Personajın səhv səsdə olan sətirləri üçün yeni səs yazılsınmı (xəritədən sonra: bütün kursda 7 sətir; ACIQ T6)?
15. Dinləmədə "Mətni göstər" indi Yoxlanmadı yazılır (DesignLesson.tsx:866-869). V2-də Köməklə olsunmu? Onda halqa +0.5 alır və təkrar verdikti yaranır.
16. 6 mövcud tapşırıqda İpucu nəticəni "Köməklə" edir (hintAssists:true: lesson1Design.ts:48/57/122/131, unit1/lesson4.ts:66/73, unit1/lesson6.ts:61/69, unit1/lesson7.ts:60/64, unit6/lesson4.ts:181/186). V2-də İpucu müstəqil saysınmı?
17. Bacarıq yoxlamasında danışıq tapşırığına yazılı cavab indi danışıq kimi yazılır (DesignLesson.tsx:609-610). Yazı kimi yazılsınmı?
18. Tapşırıq danışıq ekranına keçəndə məcburi deyil (optional) olur, danışıqdan Dinlə/Oxu/Yaz-a keçəndə məcburi olur (designLesson.ts:111-112). Bu, dərsin tamamlanmasına və "Mükəmməl" bonusuna (userStore.ts:185) təsir edir. Qəbuldurmu, yoxsa köhnə məcburilik saxlanılsın?
19. Bölmə 1 dərslərində "Qaralamanı düzəlt" olsunmu? (Brif: B1–B2-də yalnız təkrarda.)
20. Bölmə 1–2-də Köməyin 3-cü pilləsində söz bankı (köhnə kafellər) qalsınmı? (Brif: söz kafelləri olmasın.)
