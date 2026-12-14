# Ölçmə — istehsal və köməksiz cavab (avtomatik, `node scripts/measure-production.cjs --write`)

Hər tapşırıq (dərs + təkrar hovuzu; təkrar versiyası eyni növdür) 6 kateqoriyadan birinə düşür. **Əsas ölçü: son 3-ün payı** (Yaddaşdan + Sərbəst + Spontan).

- **Tanıma** — variant seçir, uyğunlaşdırır, yerləşdirir.
- **Təkrarlama** — eşitdiyini təkrar deyir və ya yazır (diktə).
- **Dəstəkli** — verilmiş söz daşlarından, hərf və ya rəqəm lövhəsindən qurur.
- **Yaddaşdan** — gözlənilən bir cümləni köməksiz deyir/yazır.
- **Sərbəst** — vəziyyətə uyğun öz cavabını verir (öz məlumatı, bir neçə düz ifadə, açıq yer).
- **Spontan** — gözlənilməz suala cavab verir (hələ yoxdur — ilk dəfə Missiya ilə).

| Bölmə | Tanıma | Təkrarlama | Dəstəkli | Yaddaşdan | Sərbəst | Spontan | Cəmi | **Köməksiz (son 3)** |
|---|---|---|---|---|---|---|---|---|
| 1 | 62 (55%) | 9 (8%) | 4 (4%) | 0 (0%) | 38 (34%) | 0 (0%) | 113 | **34%** |
| 2 | 83 (52%) | 17 (11%) | 14 (9%) | 15 (9%) | 30 (19%) | 0 (0%) | 159 | **28%** |
| 3 | 88 (58%) | 17 (11%) | 10 (7%) | 14 (9%) | 23 (15%) | 0 (0%) | 152 | **24%** |
| 4 | 72 (53%) | 10 (7%) | 17 (13%) | 22 (16%) | 14 (10%) | 0 (0%) | 135 | **27%** |
| 5 | 82 (61%) | 5 (4%) | 10 (7%) | 36 (27%) | 2 (1%) | 0 (0%) | 135 | **28%** |
| 6 | 65 (62%) | 2 (2%) | 8 (8%) | 21 (20%) | 9 (9%) | 0 (0%) | 105 | **29%** |
| **Cəmi** | 452 (57%) | 60 (8%) | 63 (8%) | 108 (14%) | 116 (15%) | 0 (0%) | 799 | **28%** |

**Sərbəst-in bölgüsü** (7-ci kateqoriya deyil): *Məhdud seçimli* — öyrədilmiş sözlərdən seçir (`choices`: çay/qəhvə, rəng, sevir/sevmir); *Geniş sərbəst* — öz məlumatı, açıq yer, bir neçə niyyət.

| Bölmə | Sərbəst | Məhdud seçimli | Geniş sərbəst |
|---|---|---|---|
| 1 | 38 | 0 | 38 |
| 2 | 30 | 0 | 30 |
| 3 | 23 | 0 | 23 |
| 4 | 14 | 0 | 14 |
| 5 | 2 | 2 | 0 |
| 6 | 9 | 4 | 5 |

## Əl ilə yoxlama (Claude, 14 Dek 2026)

**Əsas nəticə:** köməksiz cavab (son 3 kateqoriya) bütün kursda **28%**-dir, Bölmə 3-də ən aşağı — **24%**. **Spontan 0%**-dir: gözlənilməz sual heç bir tapşırıqda yoxdur. Tanıma hər bölmədə 52–62%-dir və Bölmə 5–6-da artır, azalmır. Deməli, çətinlik bölmədən-bölməyə istehsal tərəfə keçmir.

**Dinləmə (39 namizəddən 2-si əsl problemdir):**
- `u4d5_c10` və təkrarı: situasiya səsdəki sualı açır (“qardaşın var, yoxsa yox?”) — dinləmədən cavab vermək olur. Düzəliş: “{F} soruşur. Sualı dinlə və düzünü de.”
- (Əvvəl düzəldilib: `u3d7_c14`.)
- Qalanları kontekst verir (“O hansı ölkədəndir?”), səsin mənasını açmır.

**Zəif variantlar (87 namizəddən 5-i əsl problemdir):**
- `b2_d2_p1` və təkrarı: yalnız düz cavabda rəqəm var — sualı anlamadan seçilir.
- `b3_d1_p1R`, `b3_d8_p1` və təkrarı: situasiyada “Bakı / Azərbaycan” yazılıb, variantlardan yalnız biri Baku / Azerbaijan deyir — söz uyğunluğu ilə tapılır.
- Qalanları qəbul ediləndir: hərf və ad diktəsi (variantlar bir hərflə fərqlənir — skript bunu söz kimi görmür), Bölmə 1-in ifadə seçimi (situasiyaya uyğun ifadəni tanımaq məhz yoxlanan bacarıqdır).
- Skript yalnız “söz bölüşməyən” variantları tapır; söz bölüşən, amma yenə asan olan variantları tapmır.

**Təsnifat qaydası (skriptdə):** diktə (cavab = səs) Təkrarlama sayılır; açıq yer (`own()`, niyyət məqsədləri, `\p{L}+` kimi boş yer) Sərbəst; tək gözlənilən cümlə Yaddaşdan.

## Namizədlər — məna yoxlaması lazımdır (skript yalnız şübhəni tapır)

### Dinləmə: situasiya mətni səsin mənasını aça bilər (39)
| Bölmə | Tapşırıq | Səs | Situasiya | Niyə |
|---|---|---|---|---|
| 1 | d1_c03 | Hi! | Səsi dinlə. {G} nə edir? | situasiyada sual/cümlə var |
| 1 | d1_c03R | Hello! | Dinlə. Danışan nə edir? | situasiyada sual/cümlə var |
| 1 | d4_c05 | I'm not great. | Qızın cavabını dinlə. O necədir? | situasiyada sual/cümlə var |
| 1 | d4_c05R | I'm fine, thanks. | Oğlanın cavabını dinlə. O necədir? | situasiyada sual/cümlə var |
| 2 | u2d1a_c05 | Excuse me, three, please. | Otel liftindəsən, düymələrin yanında durursan. Yanındakı adam nəsə deyir. Hansı düyməni basırsan? | situasiyada sual/cümlə var |
| 2 | u2d1a_c05R | Excuse me, two, please. | Ofis binasının liftindəsən. İş yoldaşı nəsə deyir. Hansı düyməni basırsan? | situasiyada sual/cümlə var |
| 2 | u2d1b_c05 | Excuse me, six? | Dayanacağa üç avtobus gəlir. Oğlan sürücüdən soruşur. O hansı avtobusa minir? | situasiyada sual/cümlə var |
| 2 | u2d1b_c05R | Excuse me, nine? | Başqa dayanacaqda qız sürücüdən soruşur. O hansı avtobusu gözləyir? | situasiyada sual/cümlə var |
| 2 | u2d3a_c08R | TV. | Otelin resepsiyasında soruşursan: otaqda nə var? İşçi deyir. Hansı qısaltmanı eşitdin? | situasiyada sual/cümlə var |
| 2 | u2d3a_c12 | E. | Qatar biletində vaqonun hərfi var. Elan deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d3a_c12R | I. | Konsertdə qapıdakı işçi sıranın hərfini deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d3b_c13R | A. | Konsertdə qapıdakı işçi sıranın hərfini deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d4_c14 | It's M-A-double M-A-D-L-I. | Resepsiyaçı qonağın soyadını hərf-hərf oxuyur. Soyad necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d4_c14R | It's G-U-double L-U. | Kursda müəllim yeni tələbənin adını hərf-hərf oxuyur. Ad necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d4_c03 | Baku? How do you spell it? | Otel resepsiyasındasan. Şəhərinin adını dedin. Resepsiyaçı nə istəyir? | situasiyada sual/cümlə var |
| 2 | u2d4_c03R | Sorry? Can you spell it, please? | İdman zalında qeydiyyatdasan. Soyadını dedin. Qeydiyyatçı nə istəyir? | situasiyada sual/cümlə var |
| 2 | b2_d4_p2 | It's A-double N-A. | Qız adını hərf-hərf deyir. Adı necə yazılır? | situasiyada sual/cümlə var |
| 2 | b2_d4_p2R | It's S-A-double T-A-R. | Oğlan adını hərf-hərf deyir. Adı necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d5_c15 | Hello, Mr. Guliyev! | Ofisdə katib yeni gələn qonağa salam verir. O kimə müraciət edir? | situasiyada sual/cümlə var |
| 2 | u2d5_c15R | Hello, Ms. Aliyeva! | Kursda tələbə yeni müəllimə salam verir. O kimə müraciət edir? | situasiyada sual/cümlə var |
| 3 | u3d2a_c09 | Hello! I'm from Russia. | Hostelin resepsiyasında yeni gələn qonaq danışır. O hansı ölkədəndir? | situasiyada sual/cümlə var |
| 3 | u3d2a_c09R | Hi! I'm from Georgia. | Kafedə yeni tanış haradan olduğunu deyir. O hansı ölkədəndir? | situasiyada sual/cümlə var |
| 3 | u3d2b_c14 | Germany. | Hava limanında elan: təyyarə hansı ölkəyə uçur? Dinlə və xəritədə ölkəyə toxun. | situasiyada sual/cümlə var |
| 3 | u3d3b_c17 | Hello! I'm French. | Hostelin resepsiyasında qonaq özünü təqdim edir. O hansı millətdəndir? | situasiyada sual/cümlə var |
| 3 | u3d3b_c17R | Hi! I'm English. | Dil klubunda qonaq özünü təqdim edir. O hansı millətdəndir? | situasiyada sual/cümlə var |
| 3 | u3d5a_c03 | He is OK. | Qız video zəngdədir, ekranda bir kişi və bir qadın görünür. Qız kim haqqında danışır? | situasiyada sual/cümlə var |
| 3 | u3d5a_c03R | She is not great. | Qatarda oğlan telefonla danışır, yanında yaşlı bir qadın oturub. Oğlan kim haqqında danışır? | situasiyada sual/cümlə var |
| 3 | u3d8_c03 | Hi! I'm from Georgia, but I live in Baku. | Ziyafətdə yeni tanış özü haqqında danışır. Onun haqqında nə düzdür? | situasiyada sual/cümlə var |
| 3 | u3d8_c03R | I'm from Germany, but I live here, in Baku. | Kafedə yeni tanış özü haqqında danışır. Onun haqqında nə düzdür? | situasiyada sual/cümlə var |
| 4 | u4d3_c03 | This is his family. | Ailə yeməyinin şəklində {f} masadakı bir kişini göstərir. Bu, kimin ailəsidir? | situasiyada sual/cümlə var |
| 4 | u4d4_c12 | Who's she? | Video zəngdə {f} sənin ailə şəklinə baxır. Şəkildə atan və anan var. {F} kimi soruşur? | situasiyada sual/cümlə var |
| 4 | u4d4_c12R | Who's he? | Ailə yeməyində yeni tanış divardakı şəklə baxır. Şəkildə nənən və baban var. O kimi soruşur? | situasiyada sual/cümlə var |
| 4 | u4d5_c10 | Do you have a brother? | {F} soruşur. Düzünü de: qardaşın var, yoxsa yox? | situasiyada sual/cümlə var |
| 4 | u4d5_c10R | I have a sister. Do you have a sister? | Kurs yoldaşın bacısından danışıb səndən soruşur. Düzünü de: bacın var, yoxsa yox? | situasiyada sual/cümlə var |
| 4 | u4d6_c05 | Is this your son? How old is he? | {F} şəkildəki oğlanı göstərir. {G} soruşur. {G} nəyi soruşur? | situasiyada sual/cümlə var |
| 4 | b4_d6_p3 | He's thirty. | Dostun fotodakı adamın yaşını deyir. O neçə yaşındadır? | situasiyada sual/cümlə var |
| 4 | b4_d6_p3R | She's twenty. | Dostun fotodakı qadının yaşını deyir. O neçə yaşındadır? | situasiyada sual/cümlə var |
| 6 | b6_d5_p4 | Can I have a sandwich, please? Water, please. That's all, thanks. | Kafedə {B} sifariş verir. {B} nə istədi? Vərəqdə işarələ. | situasiyada sual/cümlə var |
| 6 | b6_d5_p4R | Can I have a salad, please? Tea, please. That's all, thanks. | Hava limanının kafesində {F} sifariş verir. {F} nə istədi? Vərəqdə işarələ. | situasiyada sual/cümlə var |

### Zəif variantlar: səhv variantların heç biri düz cavabla söz bölüşmür (87)
| Bölmə | Tapşırıq | Situasiya | Variantlar | Düz |
|---|---|---|---|---|
| 1 | d1_c07a | Görüş bitdi. İndi gedirsən. Hansı ifadə uyğundur? | Hello! / Goodbye! / Hi! | Goodbye! |
| 1 | d1_c07aR | Yazışmanız bitir. Hansı mesaj uyğundur? | Hi! / Bye! / Hello! | Bye! |
| 1 | d1_p2 | Dərs bitdi, sinifdən çıxırsan. Nə deyirsən? | Goodbye! / Hello! / Hi! | Goodbye! |
| 1 | d1_p2R | Səhər qonşunu həyətdə görürsən. Nə deyirsən? | Hi! / Bye! / Goodbye! | Hi! |
| 1 | d1_p3 | Telefonda dostunla danışırsan, söhbət bitir. Son sözün hansıdır? | Bye! / Hi! / Hello! | Bye! |
| 1 | d1_p3R | Dostun zəng edir, telefonu açırsan. İlk sözün hansıdır? | Hello! / Goodbye! / Bye! | Hello! |
| 1 | d3_c08 | Oğlanı dinlə. Necə cavab verərsən? | Goodbye! / You too! / What's your name? | You too! |
| 1 | d3_p1 | Kursda yeni yoldaşın adını bilmirsən. Nə soruşursan? | What's your name? / Nice to meet you. / You too. | What's your name? |
| 1 | d3_p1R | Qonaqlıqda bir qızla danışırsan, adını bilmirsən. Nə soruşursan? | What's your name? / You too. / Nice to meet you. | What's your name? |
| 1 | d3_p2 | Yeni tanışın deyir: “Nice to meet you.” Nə cavab verirsən? | You too. / What's your name? / Bye! | You too. |
| 1 | d3_p2R | Müəllim deyir: “Nice to meet you!” Nə cavab verirsən? | You too! / Goodbye! / What's your name? | You too! |
| 1 | d4_p1R | Qonşu soruşur: “Hi! How are you?” Nə cavab verirsən? | I'm OK, thanks. / What's your name? / You too. | I'm OK, thanks. |
| 1 | d5_c07 | Qıza kömək etdin. O deyir: “Thank you!” Necə cavab verərsən? | Please. / You're welcome. / Thank you! | You're welcome. |
| 1 | d5_c07R | Oğlana yol göstərdin. O deyir: “Thanks!” Necə cavab verərsən? | You're welcome. / Please. / Bye! | You're welcome. |
| 1 | d5_p1 | Yoldaşın yerə düşən dəftərini qaldırıb sənə verir. Nə deyirsən? | Thank you! / Hello! / You're welcome! | Thank you! |
| 1 | d5_p1R | Satıcı unutduğun telefonu sənə qaytarır. Nə deyirsən? | Thanks! / Goodbye! / You're welcome! | Thanks! |
| 1 | d5_p2 | Yoldaşına kömək etdin, o deyir: “Thank you!” Nə cavab verirsən? | You're welcome! / Thank you! / Nice to meet you. | You're welcome! |
| 1 | d5_p2R | Qonşu qız üçün qapını tutdun, o deyir: “Thanks!” Nə cavab verirsən? | You're welcome! / Thanks! / You too. | You're welcome! |
| 1 | d6_c05 | Küçədə birindən sual soruşmaq istəyirsən. Nə ilə başlayarsan? | Sorry! / Excuse me. / Thank you! | Excuse me. |
| 1 | d6_c05R | Təsadüfən birinin ayağına basdın. Nə deyərsən? | Excuse me. / Sorry! / Thank you! | Sorry! |
| 1 | d6_p1 | Avtobusda yanındakı adamdan nəsə soruşmaq istəyirsən. Necə başlayırsan? | Excuse me / No problem. / You too. | Excuse me |
| 1 | d6_p1R | Müəllim başqası ilə danışır, sən sual vermək istəyirsən. Necə başlayırsan? | Excuse me / Thanks! / No problem. | Excuse me |
| 1 | d6_p2 | Təsadüfən yoldaşının çantasını yerə saldın. Nə deyirsən? | Sorry! / Thank you! / You too. | Sorry! |
| 1 | d6_p2R | Avtobusda təsadüfən kiminsə ayağına basdın. Nə deyirsən? | Sorry! / Thanks! / No problem. | Sorry! |
| 1 | d6_p3 | Yoldaşın səhvən sənin stulunu itələdi və deyir: “Sorry!” Nə cavab verirsən? | No problem. / Thank you! / Excuse me | No problem. |
| 1 | d6_p3R | Dostun görüşə 5 dəqiqə gecikdi və deyir: “Sorry!” Nə cavab verirsən? | No problem. / You too. / Hello! | No problem. |
| 1 | d7_p1 | Müəllim çox tez danışır. Nə xahiş edirsən? | More slowly, please. / Thank you! / Nice to meet you. | More slowly, please. |
| 1 | d7_p1R | Telefonda dostun çox tez danışır. Nə xahiş edirsən? | More slowly, please. / No problem. / Goodbye! | More slowly, please. |
| 1 | d7_p2 | Qonşu nəsə dedi, amma eşitmədin. Nə deyirsən? | Say that again, please. / No problem. / You too. | Say that again, please. |
| 1 | d7_p2R | Otaq səs-küylüdür, müəllimin sözünü eşitmədin. Nə deyirsən? | Say that again, please. / Thanks! / Bye! | Say that again, please. |
| 1 | d8_c03 | Ziyafətdə oğlan sənə nəsə deyir. Necə cavab verərsən? | Please. / You too! / Sorry! | You too! |
| 1 | d8_c03R | Qıza su verdin. O sənə təşəkkür edir. Necə cavab verərsən? | You're welcome. / You too! / Say that again, please. | You're welcome. |
| 1 | d8_p1 | Dostun halını soruşdu, sən cavab verdin. İndi sən də onun halını soruşursan: | And you? / What's your name? / Say that again, please. | And you? |
| 1 | d8_p1R | Müəllim sənin halını soruşdu, sən “I’m fine, thanks.” dedin. İndi sən də müəllimdən soruşursan: | And you? / Nice to meet you. / No problem. | And you? |
| 1 | d8_p3 | Küçədə bir adam sənə yolu göstərdi. Nə deyirsən? | Thank you! / Sorry! / You're welcome! | Thank you! |
| 1 | d8_p3R | Yoldaşının adını səhv dedin. Nə deyirsən? | Sorry! / Thanks! / You too. | Sorry! |
| 1 | u1x_c02 | Kursda dərs bitdi. Qrup yoldaşın gedir və sənə nəsə deyir. Necə cavab verərsən? | Hello! / Goodbye! / Thank you! | Goodbye! |
| 1 | u1x_c08 | İşdə həmkarın sənə qəhvə gətirdi. Ona nə deyərsən? | You're welcome. / Thank you! / Please. | Thank you! |
| 2 | b2_d1_p2 | Futbolçunun formasında “8” yazılıb. İngiliscə necə deyilir? | eight / three / six | eight |
| 2 | b2_d1_p2R | Otağın qapısında “3” yazılıb. İngiliscə necə deyilir? | three / ten / two | three |
| 2 | b2_d2_p1 | Qeydiyyatda soruşurlar: “What’s your phone number?” Nə cavab verirsən? | It's zero five zero, one two three. / My name is Ali. / I'm fine, thanks. | It's zero five zero, one two three. |
| 2 | b2_d2_p1R | Yeni yoldaşın soruşur: “What’s your phone number?” Nə cavab verirsən? | It's zero five five, two four six. / I'm OK. And you? / Nice to meet you. | It's zero five five, two four six. |
| 2 | b2_d2_p2 | Qeydiyyatçı nömrəni təkrarlayır və soruşur: “Is that right?” Hər şey düzdür. Nə deyirsən? | Yes, that's right. / No problem. / You too. | Yes, that's right. |
| 2 | b2_d2_p2R | Dostun nömrəni yazıb soruşur: “Zero five zero. Is that right?” Nömrə düzdür. Nə deyirsən? | Yes, that's right. / Thank you! / Excuse me. | Yes, that's right. |
| 2 | u2d3a_c08 | Hava limanında işçi sənə nəsə deyir. Hansı qısaltmanı eşitdin? | IT / ID / DI | ID |
| 2 | u2d3a_c08R | Otelin resepsiyasında soruşursan: otaqda nə var? İşçi deyir. Hansı qısaltmanı eşitdin? | TV / DV / TF | TV |
| 2 | u2d3a_c12 | Qatar biletində vaqonun hərfi var. Elan deyir. Hansı hərfdir? | I / E / T | E |
| 2 | u2d3a_c16 | Konfransda işçi sənin zalını deyir. Hansı zaldır? | I5 / E5 / T5 | E5 |
| 2 | u2d3b_c17 | Avtobusda sürücü sənin yerini deyir. Hansı yerdir? | D7 / C7 / G7 | D7 |
| 2 | u2d3b_c17R | Qatarda konduktor sənin vaqonunu deyir. Hansı vaqondur? | B3 / P3 / D3 | B3 |
| 2 | u2d3b_c11 | Ofisin parkinqində mühafizəçi maşının markasını hərf-hərf deyir. Hansıdır? | BMV / BMW / PMW | BMW |
| 2 | u2d3b_c11R | Taksidə sürücü telefonunda nəyi açdığını deyir. Hansıdır? | JPS / GPS / GBS | GPS |
| 2 | u2d3b_c14 | Hava limanında elan uçuşun ölkəsini hərf-hərf deyir. Hansıdır? | USI / USA / ASU | USA |
| 2 | u2d3b_c14R | Toyda aparıcı musiqini verən adamı çağırır. Hansı qısaltmanı eşitdin? | DG / TJ / DJ | DJ |
| 2 | u2d3b_c13 | Qatarda vaqonun hərfi elan olunur. Hansı hərfdir? | J / G / E | G |
| 2 | u2d3c_c12 | Kassada növbə kodu elan olunur. Hansı koddur? | QZ / KZ / QS | QZ |
| 2 | u2d3c_c12R | Hava limanında qapının hərfi elan olunur. Hansı hərfdir? | G / J / Z | J |
| 2 | u2d4_c14 | Resepsiyaçı qonağın soyadını hərf-hərf oxuyur. Soyad necə yazılır? | Mamadli / Mammadli / Mammadly | Mammadli |
| 2 | u2d4_c14R | Kursda müəllim yeni tələbənin adını hərf-hərf oxuyur. Ad necə yazılır? | Gulu / Gullo / Gullu | Gullu |
| 2 | b2_d4_p1R | Müəllim sənin soyadını eşitdi, amma necə yazıldığını bilmir. O nə soruşur? | Can you spell it, please? / Is that right? / How are you? | Can you spell it, please? |
| 2 | b2_d4_p2 | Qız adını hərf-hərf deyir. Adı necə yazılır? | ANNA / ANA / AMNA | ANNA |
| 2 | b2_d4_p2R | Oğlan adını hərf-hərf deyir. Adı necə yazılır? | SATTAR / SATAR / SADDAR | SATTAR |
| 2 | b2_d7_p2 | Həkim soruşur: “How old are you?” Sən 20 yaşındasan. Nə deyirsən? | I'm twenty. / I'm fine, thanks. / It's two zero. | I'm twenty. |
| 2 | b2_d8_p2R | Qeydiyyat formasında e-poçt xanası boş qalıb. Tələbədən nə soruşursan? | What's your email? / How old are you? / Can you spell it, please? | What's your email? |
| 2 | b2_d8_p3 | Tələbə soyadını hərf-hərf deyir. Necə yazılır? | ALIYEV / ALIEV / ALLIYEV | ALIYEV |
| 3 | b3_d1_p1R | Dil kursunda yanındakı tələbə soruşur: “Where are you from?” Sən Azərbaycandansan. Nə cavab verirsən? | I'm from Azerbaijan. / Nice to meet you. / Excuse me. | I'm from Azerbaijan. |
| 3 | b3_d1_p2 | Qonşu masada oturan qız deyir: “I’m from Azerbaijan.” Sən də Azərbaycandansan. Nə deyirsən? | Me too. / Nice to meet you. / I'm fine, thanks. | Me too. |
| 3 | b3_d2_p3 | Hosteldə xəritəyə baxırsan və ABŞ-ı göstərirsən. İngiliscə necə deyilir? | the USA / Germany / France | the USA |
| 3 | b3_d2_p3R | Dil klubunda xəritədə Böyük Britaniyanı göstərirsən. İngiliscə necə deyilir? | the UK / Iran / Georgia | the UK |
| 3 | b3_d4_p2 | Müəllim soruşur: “Are you from Russia?” Sən Rusiyadan deyilsən. Nə deyirsən? | No, I'm not. / Yes, I am. / Me too. | No, I'm not. |
| 3 | b3_d4_p2R | Hosteldə soruşurlar: “Are you from Germany?” Sən Almaniyadan deyilsən. Nə deyirsən? | No, I'm not. / Yes, I am. / Nice to meet you. | No, I'm not. |
| 3 | b3_d4_p3 | Yeni tanış deyir: “I’m from Iran.” Sən təəccübləndin. Nə deyirsən? | Really? / Excuse me. / Yes, I am. | Really? |
| 3 | b3_d4_p3R | Qonşun deyir: “I’m from France.” Sən təəccübləndin. Nə deyirsən? | Really? / Thank you! / No, I'm not. | Really? |
| 3 | b3_d8_p1 | Dil klubunda yeni tanış deyir: “Hello! Where are you from?” Sən Bakıdansan. Nə cavab verirsən? | I'm from Baku. And you? / I'm fine, thanks. / Yes, I do. | I'm from Baku. And you? |
| 3 | b3_d8_p1R | Klubda yanındakı qız deyir: “Hello! Where are you from?” Sən Azərbaycandansan. Nə cavab verirsən? | I'm from Azerbaijan. And you? / Nice to meet you. / No, I don't. | I'm from Azerbaijan. And you? |
| 4 | b4_d1_p2 | Telefonda şəkildə tanımadığın bir adam var. Dostundan nə soruşursan? | Who's this? / Where are you from? / How are you? | Who's this? |
| 4 | b4_d1_p2R | Dostunun ad günündə onun yanında tanımadığın biri dayanıb. Dostundan nə soruşursan? | Who's this? / Do you speak English? / Nice to meet you. | Who's this? |
| 4 | b4_d1_p3 | Dostun ilk dəfə sənin evinə gəlir. Onu necə qarşılayırsan? | Welcome! / Excuse me. / Me too. | Welcome! |
| 4 | b4_d1_p3R | Yeni tələbə ilk dəfə dil klubuna girir. Onu necə qarşılayırsan? | Welcome! / Thank you! / Really? | Welcome! |
| 4 | b4_d2_p3 | Şəkildə ata-anan var. İngiliscə onlara bir sözlə nə deyilir? | parents / family / friend | parents |
| 4 | b4_d2_p3R | Şəkildə atanın atası var. İngiliscə ona nə deyilir? | grandfather / grandmother / father | grandfather |
| 5 | u5d5_c25 | {F} rəfdəki qəhvəyi çantanı göstərib deyir: “It's brown.” {G} bundan əvvəl nə soruşmuşdu? | What's this? / What color is it? / Where is it? | What color is it? |
| 5 | u5d5_c25R | Ofisdə {G} masadakı qəhvəyi fincanı göstərib deyir: “It's brown.” {B} bundan əvvəl nə soruşmuşdu? | Where is it? / What's this? / What color is it? | What color is it? |
| 5 | u5d6_c09 | {B:gen} telefonunun şarjı bitir. O, {G:dat} deyir: “Can I have a charger, please?” {G:gen} şarj cihazı yoxdur. {G} nə deyir? | No, it isn't. / Sure. Here you go. / Sorry, I don't have a charger. | Sorry, I don't have a charger. |
| 5 | u5d6_c09R | Ofisdə {F} {B:dat} deyir: “Can I have a pen, please?” {B:gen} qələmi yoxdur. {B} nə deyir? | Sure. Here you go. / Sorry, I don't have a pen. / No, it isn't. | Sorry, I don't have a pen. |
| 5 | b5_d6_p2R | Məktəbdə sinif yoldaşın deyir: “Can I have a pen, please?” Sənin iki qələmin var. Nə deyirsən? | Sorry, I don't have a pen. / Yes, it is. / Sure. Here you go. | Sure. Here you go. |
| 5 | b5_d8_p1R | Kafedə {B} {G:abl} dəftər istəyir: “Can I have a notebook, please?” {G:gen} dəftəri yoxdur. {G} nə deyir? | Yes, it is. / Sure. Here you go. / Sorry, I don't have a notebook. | Sorry, I don't have a notebook. |

## Namizədlər — məna yoxlaması lazımdır (skript yalnız şübhəni tapır)

### Dinləmə: situasiya mətni səsin mənasını aça bilər (39)
| Bölmə | Tapşırıq | Səs | Situasiya | Niyə |
|---|---|---|---|---|
| 1 | d1_c03 | Hi! | Səsi dinlə. {G} nə edir? | situasiyada sual/cümlə var |
| 1 | d1_c03R | Hello! | Dinlə. Danışan nə edir? | situasiyada sual/cümlə var |
| 1 | d4_c05 | I'm not great. | Qızın cavabını dinlə. O necədir? | situasiyada sual/cümlə var |
| 1 | d4_c05R | I'm fine, thanks. | Oğlanın cavabını dinlə. O necədir? | situasiyada sual/cümlə var |
| 2 | u2d1a_c05 | Excuse me, three, please. | Otel liftindəsən, düymələrin yanında durursan. Yanındakı adam nəsə deyir. Hansı düyməni basırsan? | situasiyada sual/cümlə var |
| 2 | u2d1a_c05R | Excuse me, two, please. | Ofis binasının liftindəsən. İş yoldaşı nəsə deyir. Hansı düyməni basırsan? | situasiyada sual/cümlə var |
| 2 | u2d1b_c05 | Excuse me, six? | Dayanacağa üç avtobus gəlir. Oğlan sürücüdən soruşur. O hansı avtobusa minir? | situasiyada sual/cümlə var |
| 2 | u2d1b_c05R | Excuse me, nine? | Başqa dayanacaqda qız sürücüdən soruşur. O hansı avtobusu gözləyir? | situasiyada sual/cümlə var |
| 2 | u2d3a_c08R | TV. | Otelin resepsiyasında soruşursan: otaqda nə var? İşçi deyir. Hansı qısaltmanı eşitdin? | situasiyada sual/cümlə var |
| 2 | u2d3a_c12 | E. | Qatar biletində vaqonun hərfi var. Elan deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d3a_c12R | I. | Konsertdə qapıdakı işçi sıranın hərfini deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d3b_c13R | A. | Konsertdə qapıdakı işçi sıranın hərfini deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d4_c14 | It's M-A-double M-A-D-L-I. | Resepsiyaçı qonağın soyadını hərf-hərf oxuyur. Soyad necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d4_c14R | It's G-U-double L-U. | Kursda müəllim yeni tələbənin adını hərf-hərf oxuyur. Ad necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d4_c03 | Baku? How do you spell it? | Otel resepsiyasındasan. Şəhərinin adını dedin. Resepsiyaçı nə istəyir? | situasiyada sual/cümlə var |
| 2 | u2d4_c03R | Sorry? Can you spell it, please? | İdman zalında qeydiyyatdasan. Soyadını dedin. Qeydiyyatçı nə istəyir? | situasiyada sual/cümlə var |
| 2 | b2_d4_p2 | It's A-double N-A. | Qız adını hərf-hərf deyir. Adı necə yazılır? | situasiyada sual/cümlə var |
| 2 | b2_d4_p2R | It's S-A-double T-A-R. | Oğlan adını hərf-hərf deyir. Adı necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d5_c15 | Hello, Mr. Guliyev! | Ofisdə katib yeni gələn qonağa salam verir. O kimə müraciət edir? | situasiyada sual/cümlə var |
| 2 | u2d5_c15R | Hello, Ms. Aliyeva! | Kursda tələbə yeni müəllimə salam verir. O kimə müraciət edir? | situasiyada sual/cümlə var |
| 3 | u3d2a_c09 | Hello! I'm from Russia. | Hostelin resepsiyasında yeni gələn qonaq danışır. O hansı ölkədəndir? | situasiyada sual/cümlə var |
| 3 | u3d2a_c09R | Hi! I'm from Georgia. | Kafedə yeni tanış haradan olduğunu deyir. O hansı ölkədəndir? | situasiyada sual/cümlə var |
| 3 | u3d2b_c14 | Germany. | Hava limanında elan: təyyarə hansı ölkəyə uçur? Dinlə və xəritədə ölkəyə toxun. | situasiyada sual/cümlə var |
| 3 | u3d3b_c17 | Hello! I'm French. | Hostelin resepsiyasında qonaq özünü təqdim edir. O hansı millətdəndir? | situasiyada sual/cümlə var |
| 3 | u3d3b_c17R | Hi! I'm English. | Dil klubunda qonaq özünü təqdim edir. O hansı millətdəndir? | situasiyada sual/cümlə var |
| 3 | u3d5a_c03 | He is OK. | Qız video zəngdədir, ekranda bir kişi və bir qadın görünür. Qız kim haqqında danışır? | situasiyada sual/cümlə var |
| 3 | u3d5a_c03R | She is not great. | Qatarda oğlan telefonla danışır, yanında yaşlı bir qadın oturub. Oğlan kim haqqında danışır? | situasiyada sual/cümlə var |
| 3 | u3d8_c03 | Hi! I'm from Georgia, but I live in Baku. | Ziyafətdə yeni tanış özü haqqında danışır. Onun haqqında nə düzdür? | situasiyada sual/cümlə var |
| 3 | u3d8_c03R | I'm from Germany, but I live here, in Baku. | Kafedə yeni tanış özü haqqında danışır. Onun haqqında nə düzdür? | situasiyada sual/cümlə var |
| 4 | u4d3_c03 | This is his family. | Ailə yeməyinin şəklində {f} masadakı bir kişini göstərir. Bu, kimin ailəsidir? | situasiyada sual/cümlə var |
| 4 | u4d4_c12 | Who's she? | Video zəngdə {f} sənin ailə şəklinə baxır. Şəkildə atan və anan var. {F} kimi soruşur? | situasiyada sual/cümlə var |
| 4 | u4d4_c12R | Who's he? | Ailə yeməyində yeni tanış divardakı şəklə baxır. Şəkildə nənən və baban var. O kimi soruşur? | situasiyada sual/cümlə var |
| 4 | u4d5_c10 | Do you have a brother? | {F} soruşur. Düzünü de: qardaşın var, yoxsa yox? | situasiyada sual/cümlə var |
| 4 | u4d5_c10R | I have a sister. Do you have a sister? | Kurs yoldaşın bacısından danışıb səndən soruşur. Düzünü de: bacın var, yoxsa yox? | situasiyada sual/cümlə var |
| 4 | u4d6_c05 | Is this your son? How old is he? | {F} şəkildəki oğlanı göstərir. {G} soruşur. {G} nəyi soruşur? | situasiyada sual/cümlə var |
| 4 | b4_d6_p3 | He's thirty. | Dostun fotodakı adamın yaşını deyir. O neçə yaşındadır? | situasiyada sual/cümlə var |
| 4 | b4_d6_p3R | She's twenty. | Dostun fotodakı qadının yaşını deyir. O neçə yaşındadır? | situasiyada sual/cümlə var |
| 6 | b6_d5_p4 | Can I have a sandwich, please? Water, please. That's all, thanks. | Kafedə {B} sifariş verir. {B} nə istədi? Vərəqdə işarələ. | situasiyada sual/cümlə var |
| 6 | b6_d5_p4R | Can I have a salad, please? Tea, please. That's all, thanks. | Hava limanının kafesində {F} sifariş verir. {F} nə istədi? Vərəqdə işarələ. | situasiyada sual/cümlə var |

### Zəif variantlar: səhv variantların heç biri düz cavabla söz bölüşmür (87)
| Bölmə | Tapşırıq | Situasiya | Variantlar | Düz |
|---|---|---|---|---|
| 1 | d1_c07a | Görüş bitdi. İndi gedirsən. Hansı ifadə uyğundur? | Hello! / Goodbye! / Hi! | Goodbye! |
| 1 | d1_c07aR | Yazışmanız bitir. Hansı mesaj uyğundur? | Hi! / Bye! / Hello! | Bye! |
| 1 | d1_p2 | Dərs bitdi, sinifdən çıxırsan. Nə deyirsən? | Goodbye! / Hello! / Hi! | Goodbye! |
| 1 | d1_p2R | Səhər qonşunu həyətdə görürsən. Nə deyirsən? | Hi! / Bye! / Goodbye! | Hi! |
| 1 | d1_p3 | Telefonda dostunla danışırsan, söhbət bitir. Son sözün hansıdır? | Bye! / Hi! / Hello! | Bye! |
| 1 | d1_p3R | Dostun zəng edir, telefonu açırsan. İlk sözün hansıdır? | Hello! / Goodbye! / Bye! | Hello! |
| 1 | d3_c08 | Oğlanı dinlə. Necə cavab verərsən? | Goodbye! / You too! / What's your name? | You too! |
| 1 | d3_p1 | Kursda yeni yoldaşın adını bilmirsən. Nə soruşursan? | What's your name? / Nice to meet you. / You too. | What's your name? |
| 1 | d3_p1R | Qonaqlıqda bir qızla danışırsan, adını bilmirsən. Nə soruşursan? | What's your name? / You too. / Nice to meet you. | What's your name? |
| 1 | d3_p2 | Yeni tanışın deyir: “Nice to meet you.” Nə cavab verirsən? | You too. / What's your name? / Bye! | You too. |
| 1 | d3_p2R | Müəllim deyir: “Nice to meet you!” Nə cavab verirsən? | You too! / Goodbye! / What's your name? | You too! |
| 1 | d4_p1R | Qonşu soruşur: “Hi! How are you?” Nə cavab verirsən? | I'm OK, thanks. / What's your name? / You too. | I'm OK, thanks. |
| 1 | d5_c07 | Qıza kömək etdin. O deyir: “Thank you!” Necə cavab verərsən? | Please. / You're welcome. / Thank you! | You're welcome. |
| 1 | d5_c07R | Oğlana yol göstərdin. O deyir: “Thanks!” Necə cavab verərsən? | You're welcome. / Please. / Bye! | You're welcome. |
| 1 | d5_p1 | Yoldaşın yerə düşən dəftərini qaldırıb sənə verir. Nə deyirsən? | Thank you! / Hello! / You're welcome! | Thank you! |
| 1 | d5_p1R | Satıcı unutduğun telefonu sənə qaytarır. Nə deyirsən? | Thanks! / Goodbye! / You're welcome! | Thanks! |
| 1 | d5_p2 | Yoldaşına kömək etdin, o deyir: “Thank you!” Nə cavab verirsən? | You're welcome! / Thank you! / Nice to meet you. | You're welcome! |
| 1 | d5_p2R | Qonşu qız üçün qapını tutdun, o deyir: “Thanks!” Nə cavab verirsən? | You're welcome! / Thanks! / You too. | You're welcome! |
| 1 | d6_c05 | Küçədə birindən sual soruşmaq istəyirsən. Nə ilə başlayarsan? | Sorry! / Excuse me. / Thank you! | Excuse me. |
| 1 | d6_c05R | Təsadüfən birinin ayağına basdın. Nə deyərsən? | Excuse me. / Sorry! / Thank you! | Sorry! |
| 1 | d6_p1 | Avtobusda yanındakı adamdan nəsə soruşmaq istəyirsən. Necə başlayırsan? | Excuse me / No problem. / You too. | Excuse me |
| 1 | d6_p1R | Müəllim başqası ilə danışır, sən sual vermək istəyirsən. Necə başlayırsan? | Excuse me / Thanks! / No problem. | Excuse me |
| 1 | d6_p2 | Təsadüfən yoldaşının çantasını yerə saldın. Nə deyirsən? | Sorry! / Thank you! / You too. | Sorry! |
| 1 | d6_p2R | Avtobusda təsadüfən kiminsə ayağına basdın. Nə deyirsən? | Sorry! / Thanks! / No problem. | Sorry! |
| 1 | d6_p3 | Yoldaşın səhvən sənin stulunu itələdi və deyir: “Sorry!” Nə cavab verirsən? | No problem. / Thank you! / Excuse me | No problem. |
| 1 | d6_p3R | Dostun görüşə 5 dəqiqə gecikdi və deyir: “Sorry!” Nə cavab verirsən? | No problem. / You too. / Hello! | No problem. |
| 1 | d7_p1 | Müəllim çox tez danışır. Nə xahiş edirsən? | More slowly, please. / Thank you! / Nice to meet you. | More slowly, please. |
| 1 | d7_p1R | Telefonda dostun çox tez danışır. Nə xahiş edirsən? | More slowly, please. / No problem. / Goodbye! | More slowly, please. |
| 1 | d7_p2 | Qonşu nəsə dedi, amma eşitmədin. Nə deyirsən? | Say that again, please. / No problem. / You too. | Say that again, please. |
| 1 | d7_p2R | Otaq səs-küylüdür, müəllimin sözünü eşitmədin. Nə deyirsən? | Say that again, please. / Thanks! / Bye! | Say that again, please. |
| 1 | d8_c03 | Ziyafətdə oğlan sənə nəsə deyir. Necə cavab verərsən? | Please. / You too! / Sorry! | You too! |
| 1 | d8_c03R | Qıza su verdin. O sənə təşəkkür edir. Necə cavab verərsən? | You're welcome. / You too! / Say that again, please. | You're welcome. |
| 1 | d8_p1 | Dostun halını soruşdu, sən cavab verdin. İndi sən də onun halını soruşursan: | And you? / What's your name? / Say that again, please. | And you? |
| 1 | d8_p1R | Müəllim sənin halını soruşdu, sən “I’m fine, thanks.” dedin. İndi sən də müəllimdən soruşursan: | And you? / Nice to meet you. / No problem. | And you? |
| 1 | d8_p3 | Küçədə bir adam sənə yolu göstərdi. Nə deyirsən? | Thank you! / Sorry! / You're welcome! | Thank you! |
| 1 | d8_p3R | Yoldaşının adını səhv dedin. Nə deyirsən? | Sorry! / Thanks! / You too. | Sorry! |
| 1 | u1x_c02 | Kursda dərs bitdi. Qrup yoldaşın gedir və sənə nəsə deyir. Necə cavab verərsən? | Hello! / Goodbye! / Thank you! | Goodbye! |
| 1 | u1x_c08 | İşdə həmkarın sənə qəhvə gətirdi. Ona nə deyərsən? | You're welcome. / Thank you! / Please. | Thank you! |
| 2 | b2_d1_p2 | Futbolçunun formasında “8” yazılıb. İngiliscə necə deyilir? | eight / three / six | eight |
| 2 | b2_d1_p2R | Otağın qapısında “3” yazılıb. İngiliscə necə deyilir? | three / ten / two | three |
| 2 | b2_d2_p1 | Qeydiyyatda soruşurlar: “What’s your phone number?” Nə cavab verirsən? | It's zero five zero, one two three. / My name is Ali. / I'm fine, thanks. | It's zero five zero, one two three. |
| 2 | b2_d2_p1R | Yeni yoldaşın soruşur: “What’s your phone number?” Nə cavab verirsən? | It's zero five five, two four six. / I'm OK. And you? / Nice to meet you. | It's zero five five, two four six. |
| 2 | b2_d2_p2 | Qeydiyyatçı nömrəni təkrarlayır və soruşur: “Is that right?” Hər şey düzdür. Nə deyirsən? | Yes, that's right. / No problem. / You too. | Yes, that's right. |
| 2 | b2_d2_p2R | Dostun nömrəni yazıb soruşur: “Zero five zero. Is that right?” Nömrə düzdür. Nə deyirsən? | Yes, that's right. / Thank you! / Excuse me. | Yes, that's right. |
| 2 | u2d3a_c08 | Hava limanında işçi sənə nəsə deyir. Hansı qısaltmanı eşitdin? | IT / ID / DI | ID |
| 2 | u2d3a_c08R | Otelin resepsiyasında soruşursan: otaqda nə var? İşçi deyir. Hansı qısaltmanı eşitdin? | TV / DV / TF | TV |
| 2 | u2d3a_c12 | Qatar biletində vaqonun hərfi var. Elan deyir. Hansı hərfdir? | I / E / T | E |
| 2 | u2d3a_c16 | Konfransda işçi sənin zalını deyir. Hansı zaldır? | I5 / E5 / T5 | E5 |
| 2 | u2d3b_c17 | Avtobusda sürücü sənin yerini deyir. Hansı yerdir? | D7 / C7 / G7 | D7 |
| 2 | u2d3b_c17R | Qatarda konduktor sənin vaqonunu deyir. Hansı vaqondur? | B3 / P3 / D3 | B3 |
| 2 | u2d3b_c11 | Ofisin parkinqində mühafizəçi maşının markasını hərf-hərf deyir. Hansıdır? | BMV / BMW / PMW | BMW |
| 2 | u2d3b_c11R | Taksidə sürücü telefonunda nəyi açdığını deyir. Hansıdır? | JPS / GPS / GBS | GPS |
| 2 | u2d3b_c14 | Hava limanında elan uçuşun ölkəsini hərf-hərf deyir. Hansıdır? | USI / USA / ASU | USA |
| 2 | u2d3b_c14R | Toyda aparıcı musiqini verən adamı çağırır. Hansı qısaltmanı eşitdin? | DG / TJ / DJ | DJ |
| 2 | u2d3b_c13 | Qatarda vaqonun hərfi elan olunur. Hansı hərfdir? | J / G / E | G |
| 2 | u2d3c_c12 | Kassada növbə kodu elan olunur. Hansı koddur? | QZ / KZ / QS | QZ |
| 2 | u2d3c_c12R | Hava limanında qapının hərfi elan olunur. Hansı hərfdir? | G / J / Z | J |
| 2 | u2d4_c14 | Resepsiyaçı qonağın soyadını hərf-hərf oxuyur. Soyad necə yazılır? | Mamadli / Mammadli / Mammadly | Mammadli |
| 2 | u2d4_c14R | Kursda müəllim yeni tələbənin adını hərf-hərf oxuyur. Ad necə yazılır? | Gulu / Gullo / Gullu | Gullu |
| 2 | b2_d4_p1R | Müəllim sənin soyadını eşitdi, amma necə yazıldığını bilmir. O nə soruşur? | Can you spell it, please? / Is that right? / How are you? | Can you spell it, please? |
| 2 | b2_d4_p2 | Qız adını hərf-hərf deyir. Adı necə yazılır? | ANNA / ANA / AMNA | ANNA |
| 2 | b2_d4_p2R | Oğlan adını hərf-hərf deyir. Adı necə yazılır? | SATTAR / SATAR / SADDAR | SATTAR |
| 2 | b2_d7_p2 | Həkim soruşur: “How old are you?” Sən 20 yaşındasan. Nə deyirsən? | I'm twenty. / I'm fine, thanks. / It's two zero. | I'm twenty. |
| 2 | b2_d8_p2R | Qeydiyyat formasında e-poçt xanası boş qalıb. Tələbədən nə soruşursan? | What's your email? / How old are you? / Can you spell it, please? | What's your email? |
| 2 | b2_d8_p3 | Tələbə soyadını hərf-hərf deyir. Necə yazılır? | ALIYEV / ALIEV / ALLIYEV | ALIYEV |
| 3 | b3_d1_p1R | Dil kursunda yanındakı tələbə soruşur: “Where are you from?” Sən Azərbaycandansan. Nə cavab verirsən? | I'm from Azerbaijan. / Nice to meet you. / Excuse me. | I'm from Azerbaijan. |
| 3 | b3_d1_p2 | Qonşu masada oturan qız deyir: “I’m from Azerbaijan.” Sən də Azərbaycandansan. Nə deyirsən? | Me too. / Nice to meet you. / I'm fine, thanks. | Me too. |
| 3 | b3_d2_p3 | Hosteldə xəritəyə baxırsan və ABŞ-ı göstərirsən. İngiliscə necə deyilir? | the USA / Germany / France | the USA |
| 3 | b3_d2_p3R | Dil klubunda xəritədə Böyük Britaniyanı göstərirsən. İngiliscə necə deyilir? | the UK / Iran / Georgia | the UK |
| 3 | b3_d4_p2 | Müəllim soruşur: “Are you from Russia?” Sən Rusiyadan deyilsən. Nə deyirsən? | No, I'm not. / Yes, I am. / Me too. | No, I'm not. |
| 3 | b3_d4_p2R | Hosteldə soruşurlar: “Are you from Germany?” Sən Almaniyadan deyilsən. Nə deyirsən? | No, I'm not. / Yes, I am. / Nice to meet you. | No, I'm not. |
| 3 | b3_d4_p3 | Yeni tanış deyir: “I’m from Iran.” Sən təəccübləndin. Nə deyirsən? | Really? / Excuse me. / Yes, I am. | Really? |
| 3 | b3_d4_p3R | Qonşun deyir: “I’m from France.” Sən təəccübləndin. Nə deyirsən? | Really? / Thank you! / No, I'm not. | Really? |
| 3 | b3_d8_p1 | Dil klubunda yeni tanış deyir: “Hello! Where are you from?” Sən Bakıdansan. Nə cavab verirsən? | I'm from Baku. And you? / I'm fine, thanks. / Yes, I do. | I'm from Baku. And you? |
| 3 | b3_d8_p1R | Klubda yanındakı qız deyir: “Hello! Where are you from?” Sən Azərbaycandansan. Nə cavab verirsən? | I'm from Azerbaijan. And you? / Nice to meet you. / No, I don't. | I'm from Azerbaijan. And you? |
| 4 | b4_d1_p2 | Telefonda şəkildə tanımadığın bir adam var. Dostundan nə soruşursan? | Who's this? / Where are you from? / How are you? | Who's this? |
| 4 | b4_d1_p2R | Dostunun ad günündə onun yanında tanımadığın biri dayanıb. Dostundan nə soruşursan? | Who's this? / Do you speak English? / Nice to meet you. | Who's this? |
| 4 | b4_d1_p3 | Dostun ilk dəfə sənin evinə gəlir. Onu necə qarşılayırsan? | Welcome! / Excuse me. / Me too. | Welcome! |
| 4 | b4_d1_p3R | Yeni tələbə ilk dəfə dil klubuna girir. Onu necə qarşılayırsan? | Welcome! / Thank you! / Really? | Welcome! |
| 4 | b4_d2_p3 | Şəkildə ata-anan var. İngiliscə onlara bir sözlə nə deyilir? | parents / family / friend | parents |
| 4 | b4_d2_p3R | Şəkildə atanın atası var. İngiliscə ona nə deyilir? | grandfather / grandmother / father | grandfather |
| 5 | u5d5_c25 | {F} rəfdəki qəhvəyi çantanı göstərib deyir: “It's brown.” {G} bundan əvvəl nə soruşmuşdu? | What's this? / What color is it? / Where is it? | What color is it? |
| 5 | u5d5_c25R | Ofisdə {G} masadakı qəhvəyi fincanı göstərib deyir: “It's brown.” {B} bundan əvvəl nə soruşmuşdu? | Where is it? / What's this? / What color is it? | What color is it? |
| 5 | u5d6_c09 | {B:gen} telefonunun şarjı bitir. O, {G:dat} deyir: “Can I have a charger, please?” {G:gen} şarj cihazı yoxdur. {G} nə deyir? | No, it isn't. / Sure. Here you go. / Sorry, I don't have a charger. | Sorry, I don't have a charger. |
| 5 | u5d6_c09R | Ofisdə {F} {B:dat} deyir: “Can I have a pen, please?” {B:gen} qələmi yoxdur. {B} nə deyir? | Sure. Here you go. / Sorry, I don't have a pen. / No, it isn't. | Sorry, I don't have a pen. |
| 5 | b5_d6_p2R | Məktəbdə sinif yoldaşın deyir: “Can I have a pen, please?” Sənin iki qələmin var. Nə deyirsən? | Sorry, I don't have a pen. / Yes, it is. / Sure. Here you go. | Sure. Here you go. |
| 5 | b5_d8_p1R | Kafedə {B} {G:abl} dəftər istəyir: “Can I have a notebook, please?” {G:gen} dəftəri yoxdur. {G} nə deyir? | Yes, it is. / Sure. Here you go. / Sorry, I don't have a notebook. | Sorry, I don't have a notebook. |

## Namizədlər — məna yoxlaması lazımdır (skript yalnız şübhəni tapır)

### Dinləmə: situasiya mətni səsin mənasını aça bilər (37)
| Bölmə | Tapşırıq | Səs | Situasiya | Niyə |
|---|---|---|---|---|
| 1 | d1_c03 | Hi! | Səsi dinlə. {G} nə edir? | situasiyada sual/cümlə var |
| 1 | d1_c03R | Hello! | Dinlə. Danışan nə edir? | situasiyada sual/cümlə var |
| 1 | d4_c05 | I'm not great. | Qızın cavabını dinlə. O necədir? | situasiyada sual/cümlə var |
| 1 | d4_c05R | I'm fine, thanks. | Oğlanın cavabını dinlə. O necədir? | situasiyada sual/cümlə var |
| 2 | u2d1a_c05 | Excuse me, three, please. | Otel liftindəsən, düymələrin yanında durursan. Yanındakı adam nəsə deyir. Hansı düyməni basırsan? | situasiyada sual/cümlə var |
| 2 | u2d1a_c05R | Excuse me, two, please. | Ofis binasının liftindəsən. İş yoldaşı nəsə deyir. Hansı düyməni basırsan? | situasiyada sual/cümlə var |
| 2 | u2d1b_c05 | Excuse me, six? | Dayanacağa üç avtobus gəlir. Oğlan sürücüdən soruşur. O hansı avtobusa minir? | situasiyada sual/cümlə var |
| 2 | u2d1b_c05R | Excuse me, nine? | Başqa dayanacaqda qız sürücüdən soruşur. O hansı avtobusu gözləyir? | situasiyada sual/cümlə var |
| 2 | u2d3a_c08R | TV. | Otelin resepsiyasında soruşursan: otaqda nə var? İşçi deyir. Hansı qısaltmanı eşitdin? | situasiyada sual/cümlə var |
| 2 | u2d3a_c12 | E. | Qatar biletində vaqonun hərfi var. Elan deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d3a_c12R | I. | Konsertdə qapıdakı işçi sıranın hərfini deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d3b_c13R | A. | Konsertdə qapıdakı işçi sıranın hərfini deyir. Hansı hərfdir? | düz cavab situasiyada yazılıb |
| 2 | u2d4_c14 | It's M-A-double M-A-D-L-I. | Resepsiyaçı qonağın soyadını hərf-hərf oxuyur. Soyad necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d4_c14R | It's G-U-double L-U. | Kursda müəllim yeni tələbənin adını hərf-hərf oxuyur. Ad necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d4_c03 | Baku? How do you spell it? | Otel resepsiyasındasan. Şəhərinin adını dedin. Resepsiyaçı nə istəyir? | situasiyada sual/cümlə var |
| 2 | u2d4_c03R | Sorry? Can you spell it, please? | İdman zalında qeydiyyatdasan. Soyadını dedin. Qeydiyyatçı nə istəyir? | situasiyada sual/cümlə var |
| 2 | b2_d4_p2 | It's A-double N-A. | Qız adını hərf-hərf deyir. Adı necə yazılır? | situasiyada sual/cümlə var |
| 2 | b2_d4_p2R | It's S-A-double T-A-R. | Oğlan adını hərf-hərf deyir. Adı necə yazılır? | situasiyada sual/cümlə var |
| 2 | u2d5_c15 | Hello, Mr. Guliyev! | Ofisdə katib yeni gələn qonağa salam verir. O kimə müraciət edir? | situasiyada sual/cümlə var |
| 2 | u2d5_c15R | Hello, Ms. Aliyeva! | Kursda tələbə yeni müəllimə salam verir. O kimə müraciət edir? | situasiyada sual/cümlə var |
| 3 | u3d2a_c09 | Hello! I'm from Russia. | Hostelin resepsiyasında yeni gələn qonaq danışır. O hansı ölkədəndir? | situasiyada sual/cümlə var |
| 3 | u3d2a_c09R | Hi! I'm from Georgia. | Kafedə yeni tanış haradan olduğunu deyir. O hansı ölkədəndir? | situasiyada sual/cümlə var |
| 3 | u3d2b_c14 | Germany. | Hava limanında elan: təyyarə hansı ölkəyə uçur? Dinlə və xəritədə ölkəyə toxun. | situasiyada sual/cümlə var |
| 3 | u3d3b_c17 | Hello! I'm French. | Hostelin resepsiyasında qonaq özünü təqdim edir. O hansı millətdəndir? | situasiyada sual/cümlə var |
| 3 | u3d3b_c17R | Hi! I'm English. | Dil klubunda qonaq özünü təqdim edir. O hansı millətdəndir? | situasiyada sual/cümlə var |
| 3 | u3d5a_c03 | He is OK. | Qız video zəngdədir, ekranda bir kişi və bir qadın görünür. Qız kim haqqında danışır? | situasiyada sual/cümlə var |
| 3 | u3d5a_c03R | She is not great. | Qatarda oğlan telefonla danışır, yanında yaşlı bir qadın oturub. Oğlan kim haqqında danışır? | situasiyada sual/cümlə var |
| 3 | u3d8_c03 | Hi! I'm from Georgia, but I live in Baku. | Ziyafətdə yeni tanış özü haqqında danışır. Onun haqqında nə düzdür? | situasiyada sual/cümlə var |
| 3 | u3d8_c03R | I'm from Germany, but I live here, in Baku. | Kafedə yeni tanış özü haqqında danışır. Onun haqqında nə düzdür? | situasiyada sual/cümlə var |
| 4 | u4d3_c03 | This is his family. | Ailə yeməyinin şəklində {f} masadakı bir kişini göstərir. Bu, kimin ailəsidir? | situasiyada sual/cümlə var |
| 4 | u4d4_c12 | Who's she? | Video zəngdə {f} sənin ailə şəklinə baxır. Şəkildə atan və anan var. {F} kimi soruşur? | situasiyada sual/cümlə var |
| 4 | u4d4_c12R | Who's he? | Ailə yeməyində yeni tanış divardakı şəklə baxır. Şəkildə nənən və baban var. O kimi soruşur? | situasiyada sual/cümlə var |
| 4 | u4d6_c05 | Is this your son? How old is he? | {F} şəkildəki oğlanı göstərir. {G} soruşur. {G} nəyi soruşur? | situasiyada sual/cümlə var |
| 4 | b4_d6_p3 | He's thirty. | Dostun fotodakı adamın yaşını deyir. O neçə yaşındadır? | situasiyada sual/cümlə var |
| 4 | b4_d6_p3R | She's twenty. | Dostun fotodakı qadının yaşını deyir. O neçə yaşındadır? | situasiyada sual/cümlə var |
| 6 | b6_d5_p4 | Can I have a sandwich, please? Water, please. That's all, thanks. | Kafedə {B} sifariş verir. {B} nə istədi? Vərəqdə işarələ. | situasiyada sual/cümlə var |
| 6 | b6_d5_p4R | Can I have a salad, please? Tea, please. That's all, thanks. | Hava limanının kafesində {F} sifariş verir. {F} nə istədi? Vərəqdə işarələ. | situasiyada sual/cümlə var |

### Zəif variantlar: səhv variantların heç biri düz cavabla söz bölüşmür (84)
| Bölmə | Tapşırıq | Situasiya | Variantlar | Düz |
|---|---|---|---|---|
| 1 | d1_c07a | Görüş bitdi. İndi gedirsən. Hansı ifadə uyğundur? | Hello! / Goodbye! / Hi! | Goodbye! |
| 1 | d1_c07aR | Yazışmanız bitir. Hansı mesaj uyğundur? | Hi! / Bye! / Hello! | Bye! |
| 1 | d1_p2 | Dərs bitdi, sinifdən çıxırsan. Nə deyirsən? | Goodbye! / Hello! / Hi! | Goodbye! |
| 1 | d1_p2R | Səhər qonşunu həyətdə görürsən. Nə deyirsən? | Hi! / Bye! / Goodbye! | Hi! |
| 1 | d1_p3 | Telefonda dostunla danışırsan, söhbət bitir. Son sözün hansıdır? | Bye! / Hi! / Hello! | Bye! |
| 1 | d1_p3R | Dostun zəng edir, telefonu açırsan. İlk sözün hansıdır? | Hello! / Goodbye! / Bye! | Hello! |
| 1 | d3_c08 | Oğlanı dinlə. Necə cavab verərsən? | Goodbye! / You too! / What's your name? | You too! |
| 1 | d3_p1 | Kursda yeni yoldaşın adını bilmirsən. Nə soruşursan? | What's your name? / Nice to meet you. / You too. | What's your name? |
| 1 | d3_p1R | Qonaqlıqda bir qızla danışırsan, adını bilmirsən. Nə soruşursan? | What's your name? / You too. / Nice to meet you. | What's your name? |
| 1 | d3_p2 | Yeni tanışın deyir: “Nice to meet you.” Nə cavab verirsən? | You too. / What's your name? / Bye! | You too. |
| 1 | d3_p2R | Müəllim deyir: “Nice to meet you!” Nə cavab verirsən? | You too! / Goodbye! / What's your name? | You too! |
| 1 | d4_p1R | Qonşu soruşur: “Hi! How are you?” Nə cavab verirsən? | I'm OK, thanks. / What's your name? / You too. | I'm OK, thanks. |
| 1 | d5_c07 | Qıza kömək etdin. O deyir: “Thank you!” Necə cavab verərsən? | Please. / You're welcome. / Thank you! | You're welcome. |
| 1 | d5_c07R | Oğlana yol göstərdin. O deyir: “Thanks!” Necə cavab verərsən? | You're welcome. / Please. / Bye! | You're welcome. |
| 1 | d5_p1 | Yoldaşın yerə düşən dəftərini qaldırıb sənə verir. Nə deyirsən? | Thank you! / Hello! / You're welcome! | Thank you! |
| 1 | d5_p1R | Satıcı unutduğun telefonu sənə qaytarır. Nə deyirsən? | Thanks! / Goodbye! / You're welcome! | Thanks! |
| 1 | d5_p2 | Yoldaşına kömək etdin, o deyir: “Thank you!” Nə cavab verirsən? | You're welcome! / Thank you! / Nice to meet you. | You're welcome! |
| 1 | d5_p2R | Qonşu qız üçün qapını tutdun, o deyir: “Thanks!” Nə cavab verirsən? | You're welcome! / Thanks! / You too. | You're welcome! |
| 1 | d6_c05 | Küçədə birindən sual soruşmaq istəyirsən. Nə ilə başlayarsan? | Sorry! / Excuse me. / Thank you! | Excuse me. |
| 1 | d6_c05R | Təsadüfən birinin ayağına basdın. Nə deyərsən? | Excuse me. / Sorry! / Thank you! | Sorry! |
| 1 | d6_p1 | Avtobusda yanındakı adamdan nəsə soruşmaq istəyirsən. Necə başlayırsan? | Excuse me / No problem. / You too. | Excuse me |
| 1 | d6_p1R | Müəllim başqası ilə danışır, sən sual vermək istəyirsən. Necə başlayırsan? | Excuse me / Thanks! / No problem. | Excuse me |
| 1 | d6_p2 | Təsadüfən yoldaşının çantasını yerə saldın. Nə deyirsən? | Sorry! / Thank you! / You too. | Sorry! |
| 1 | d6_p2R | Avtobusda təsadüfən kiminsə ayağına basdın. Nə deyirsən? | Sorry! / Thanks! / No problem. | Sorry! |
| 1 | d6_p3 | Yoldaşın səhvən sənin stulunu itələdi və deyir: “Sorry!” Nə cavab verirsən? | No problem. / Thank you! / Excuse me | No problem. |
| 1 | d6_p3R | Dostun görüşə 5 dəqiqə gecikdi və deyir: “Sorry!” Nə cavab verirsən? | No problem. / You too. / Hello! | No problem. |
| 1 | d7_p1 | Müəllim çox tez danışır. Nə xahiş edirsən? | More slowly, please. / Thank you! / Nice to meet you. | More slowly, please. |
| 1 | d7_p1R | Telefonda dostun çox tez danışır. Nə xahiş edirsən? | More slowly, please. / No problem. / Goodbye! | More slowly, please. |
| 1 | d7_p2 | Qonşu nəsə dedi, amma eşitmədin. Nə deyirsən? | Say that again, please. / No problem. / You too. | Say that again, please. |
| 1 | d7_p2R | Otaq səs-küylüdür, müəllimin sözünü eşitmədin. Nə deyirsən? | Say that again, please. / Thanks! / Bye! | Say that again, please. |
| 1 | d8_c03 | Ziyafətdə oğlan sənə nəsə deyir. Necə cavab verərsən? | Please. / You too! / Sorry! | You too! |
| 1 | d8_c03R | Qıza su verdin. O sənə təşəkkür edir. Necə cavab verərsən? | You're welcome. / You too! / Say that again, please. | You're welcome. |
| 1 | d8_p1 | Dostun halını soruşdu, sən cavab verdin. İndi sən də onun halını soruşursan: | And you? / What's your name? / Say that again, please. | And you? |
| 1 | d8_p1R | Müəllim sənin halını soruşdu, sən “I’m fine, thanks.” dedin. İndi sən də müəllimdən soruşursan: | And you? / Nice to meet you. / No problem. | And you? |
| 1 | d8_p3 | Küçədə bir adam sənə yolu göstərdi. Nə deyirsən? | Thank you! / Sorry! / You're welcome! | Thank you! |
| 1 | d8_p3R | Yoldaşının adını səhv dedin. Nə deyirsən? | Sorry! / Thanks! / You too. | Sorry! |
| 1 | u1x_c02 | Kursda dərs bitdi. Qrup yoldaşın gedir və sənə nəsə deyir. Necə cavab verərsən? | Hello! / Goodbye! / Thank you! | Goodbye! |
| 1 | u1x_c08 | İşdə həmkarın sənə qəhvə gətirdi. Ona nə deyərsən? | You're welcome. / Thank you! / Please. | Thank you! |
| 2 | b2_d1_p2 | Futbolçunun formasında “8” yazılıb. İngiliscə necə deyilir? | eight / three / six | eight |
| 2 | b2_d1_p2R | Otağın qapısında “3” yazılıb. İngiliscə necə deyilir? | three / ten / two | three |
| 2 | b2_d2_p1 | Qeydiyyatda soruşurlar: “What’s your phone number?” Nə cavab verirsən? | It's zero five zero, one two three. / My name is Ali. / I'm fine, thanks. | It's zero five zero, one two three. |
| 2 | b2_d2_p1R | Yeni yoldaşın soruşur: “What’s your phone number?” Nə cavab verirsən? | It's zero five five, two four six. / I'm OK. And you? / Nice to meet you. | It's zero five five, two four six. |
| 2 | b2_d2_p2 | Qeydiyyatçı nömrəni təkrarlayır və soruşur: “Is that right?” Hər şey düzdür. Nə deyirsən? | Yes, that's right. / No problem. / You too. | Yes, that's right. |
| 2 | b2_d2_p2R | Dostun nömrəni yazıb soruşur: “Zero five zero. Is that right?” Nömrə düzdür. Nə deyirsən? | Yes, that's right. / Thank you! / Excuse me. | Yes, that's right. |
| 2 | u2d3a_c08 | Hava limanında işçi sənə nəsə deyir. Hansı qısaltmanı eşitdin? | IT / ID / DI | ID |
| 2 | u2d3a_c08R | Otelin resepsiyasında soruşursan: otaqda nə var? İşçi deyir. Hansı qısaltmanı eşitdin? | TV / DV / TF | TV |
| 2 | u2d3a_c12 | Qatar biletində vaqonun hərfi var. Elan deyir. Hansı hərfdir? | I / E / T | E |
| 2 | u2d3a_c16 | Konfransda işçi sənin zalını deyir. Hansı zaldır? | I5 / E5 / T5 | E5 |
| 2 | u2d3b_c17 | Avtobusda sürücü sənin yerini deyir. Hansı yerdir? | D7 / C7 / G7 | D7 |
| 2 | u2d3b_c17R | Qatarda konduktor sənin vaqonunu deyir. Hansı vaqondur? | B3 / P3 / D3 | B3 |
| 2 | u2d3b_c11 | Ofisin parkinqində mühafizəçi maşının markasını hərf-hərf deyir. Hansıdır? | BMV / BMW / PMW | BMW |
| 2 | u2d3b_c11R | Taksidə sürücü telefonunda nəyi açdığını deyir. Hansıdır? | JPS / GPS / GBS | GPS |
| 2 | u2d3b_c14 | Hava limanında elan uçuşun ölkəsini hərf-hərf deyir. Hansıdır? | USI / USA / ASU | USA |
| 2 | u2d3b_c14R | Toyda aparıcı musiqini verən adamı çağırır. Hansı qısaltmanı eşitdin? | DG / TJ / DJ | DJ |
| 2 | u2d3b_c13 | Qatarda vaqonun hərfi elan olunur. Hansı hərfdir? | J / G / E | G |
| 2 | u2d3c_c12 | Kassada növbə kodu elan olunur. Hansı koddur? | QZ / KZ / QS | QZ |
| 2 | u2d3c_c12R | Hava limanında qapının hərfi elan olunur. Hansı hərfdir? | G / J / Z | J |
| 2 | u2d4_c14 | Resepsiyaçı qonağın soyadını hərf-hərf oxuyur. Soyad necə yazılır? | Mamadli / Mammadli / Mammadly | Mammadli |
| 2 | u2d4_c14R | Kursda müəllim yeni tələbənin adını hərf-hərf oxuyur. Ad necə yazılır? | Gulu / Gullo / Gullu | Gullu |
| 2 | b2_d4_p1R | Müəllim sənin soyadını eşitdi, amma necə yazıldığını bilmir. O nə soruşur? | Can you spell it, please? / Is that right? / How are you? | Can you spell it, please? |
| 2 | b2_d4_p2 | Qız adını hərf-hərf deyir. Adı necə yazılır? | ANNA / ANA / AMNA | ANNA |
| 2 | b2_d4_p2R | Oğlan adını hərf-hərf deyir. Adı necə yazılır? | SATTAR / SATAR / SADDAR | SATTAR |
| 2 | b2_d7_p2 | Həkim soruşur: “How old are you?” Sən 20 yaşındasan. Nə deyirsən? | I'm twenty. / I'm fine, thanks. / It's two zero. | I'm twenty. |
| 2 | b2_d8_p2R | Qeydiyyat formasında e-poçt xanası boş qalıb. Tələbədən nə soruşursan? | What's your email? / How old are you? / Can you spell it, please? | What's your email? |
| 2 | b2_d8_p3 | Tələbə soyadını hərf-hərf deyir. Necə yazılır? | ALIYEV / ALIEV / ALLIYEV | ALIYEV |
| 3 | b3_d1_p2 | Qonşu masada oturan qız deyir: “I’m from Azerbaijan.” Sən də Azərbaycandansan. Nə deyirsən? | Me too. / Nice to meet you. / I'm fine, thanks. | Me too. |
| 3 | b3_d2_p3 | Hosteldə xəritəyə baxırsan və ABŞ-ı göstərirsən. İngiliscə necə deyilir? | the USA / Germany / France | the USA |
| 3 | b3_d2_p3R | Dil klubunda xəritədə Böyük Britaniyanı göstərirsən. İngiliscə necə deyilir? | the UK / Iran / Georgia | the UK |
| 3 | b3_d4_p2 | Müəllim soruşur: “Are you from Russia?” Sən Rusiyadan deyilsən. Nə deyirsən? | No, I'm not. / Yes, I am. / Me too. | No, I'm not. |
| 3 | b3_d4_p2R | Hosteldə soruşurlar: “Are you from Germany?” Sən Almaniyadan deyilsən. Nə deyirsən? | No, I'm not. / Yes, I am. / Nice to meet you. | No, I'm not. |
| 3 | b3_d4_p3 | Yeni tanış deyir: “I’m from Iran.” Sən təəccübləndin. Nə deyirsən? | Really? / Excuse me. / Yes, I am. | Really? |
| 3 | b3_d4_p3R | Qonşun deyir: “I’m from France.” Sən təəccübləndin. Nə deyirsən? | Really? / Thank you! / No, I'm not. | Really? |
| 4 | b4_d1_p2 | Telefonda şəkildə tanımadığın bir adam var. Dostundan nə soruşursan? | Who's this? / Where are you from? / How are you? | Who's this? |
| 4 | b4_d1_p2R | Dostunun ad günündə onun yanında tanımadığın biri dayanıb. Dostundan nə soruşursan? | Who's this? / Do you speak English? / Nice to meet you. | Who's this? |
| 4 | b4_d1_p3 | Dostun ilk dəfə sənin evinə gəlir. Onu necə qarşılayırsan? | Welcome! / Excuse me. / Me too. | Welcome! |
| 4 | b4_d1_p3R | Yeni tələbə ilk dəfə dil klubuna girir. Onu necə qarşılayırsan? | Welcome! / Thank you! / Really? | Welcome! |
| 4 | b4_d2_p3 | Şəkildə ata-anan var. İngiliscə onlara bir sözlə nə deyilir? | parents / family / friend | parents |
| 4 | b4_d2_p3R | Şəkildə atanın atası var. İngiliscə ona nə deyilir? | grandfather / grandmother / father | grandfather |
| 5 | u5d5_c25 | {F} rəfdəki qəhvəyi çantanı göstərib deyir: “It's brown.” {G} bundan əvvəl nə soruşmuşdu? | What's this? / What color is it? / Where is it? | What color is it? |
| 5 | u5d5_c25R | Ofisdə {G} masadakı qəhvəyi fincanı göstərib deyir: “It's brown.” {B} bundan əvvəl nə soruşmuşdu? | Where is it? / What's this? / What color is it? | What color is it? |
| 5 | u5d6_c09 | {B:gen} telefonunun şarjı bitir. O, {G:dat} deyir: “Can I have a charger, please?” {G:gen} şarj cihazı yoxdur. {G} nə deyir? | No, it isn't. / Sure. Here you go. / Sorry, I don't have a charger. | Sorry, I don't have a charger. |
| 5 | u5d6_c09R | Ofisdə {F} {B:dat} deyir: “Can I have a pen, please?” {B:gen} qələmi yoxdur. {B} nə deyir? | Sure. Here you go. / Sorry, I don't have a pen. / No, it isn't. | Sorry, I don't have a pen. |
| 5 | b5_d6_p2R | Məktəbdə sinif yoldaşın deyir: “Can I have a pen, please?” Sənin iki qələmin var. Nə deyirsən? | Sorry, I don't have a pen. / Yes, it is. / Sure. Here you go. | Sure. Here you go. |
| 5 | b5_d8_p1R | Kafedə {B} {G:abl} dəftər istəyir: “Can I have a notebook, please?” {G:gen} dəftəri yoxdur. {G} nə deyir? | Yes, it is. / Sure. Here you go. / Sorry, I don't have a notebook. | Sorry, I don't have a notebook. |
