# T2 — Situasiya cavabı verir? (A) və ekran oxuyucusu (B)

> **Claude yoxlaması (17 Dek):** siyahı təklifdir, heç bir mətn dəyişməyib. Hər dəyişiklik tətbiqdən əvvəl sahibə göstərilir və AGENTS 13 rəyindən keçir. Zəif təkliflər: u4d2b_c16 — “şəkildəki uşaq” oğul ilə qardaşı ayırmır (şəkil fərqi göstərməlidir, məs. Tessa uşağı qucağında); u2d6_c16 — ekrandakı xanada ingiliscə yazı olsa cavabı verər, yalnız işarə (✉ / @) ola bilər. u5d3_c06 sahibin mətni ilə yazılıb.

Tarix: 17 Dek 2026. Kod və dərs məlumatı dəyişdirilməyib. Mən yalnız oxudum: `scripts/audit-tasks.cjs` ilə bütün 640 tapşırıq + 159 hovuz tapşırığı (əsas mətn və `review` variantı) çıxarıldı, hər prompt, boşluq (`gap`), variantlar, `hint` və `why` oxundu. Cihazda heç nə yoxlanmayıb.

## Hesab

- **Əsas siyahı (real problem): 32 tapşırıq nömrəsi** (əsas mətn + təkrar variantı ilə təxminən 58 mətn). Altı bölmədən 5-ci bölmədə 21, 6-cı bölmədə 3, hovuzda 5, 2–4-cü bölmələrdə 3.
- **Şübhəli siyahı: 10 sətir (qrup)** (aşağıda, hər biri bir sətir).
- Siyahıya salınmayanlar: dizaynca tərcümə olan “Sözlərdən qur” tapşırıqları (87 ədəd, bax “Qeyd”), və variantların hamısında eyni söz olan tapşırıqlar.

## Ölçü (nəyi real saydım)

Real problem = sualın Azərbaycanca mətni **variantları bir-birindən ayıran** konkret sözün mənasını deyir (yer, rəng, əşya, ölkə, yemək seçimi) və bu məlumat şəkildən/səhnədən gələ bilər. Variantların hamısında eyni söz olursa (məs. `It's black / a black / black color`), mətn cavabı vermir, ona toxunmadım. Rəqəm işarəsi (“4-cü mərtəbə” → four) tapşırığın özüdür, siyahıya salmadım. Cümlədə boşluq sözü “o”, “in”, “from” kimi qrammatik sözdürsə və mətn yalnız vəziyyəti deyirsə, şübhəliyə qoydum.

Hər real problemdə `hint` də yoxlandı: hamısında `hint` eyni məlumatı təkrar edir (məs. “Telefon masanın üstündədir… ‘üstündə’ hansı sözdür?”). Prompt düzəldiləndə `hint` də dəyişməlidir, yoxsa Kömək açanda məlumat yenə verilir. `why` cavabdan sonra göstərilir, yerində qalır.

## Əsas siyahı (cədvəl, bölmə üzrə)

“Şəkil?” sütunu: düzəldilmiş variant üçün şəkil/səhnə lazımdır? Xəritədə (`VIZUAL_XERITE_640.csv`) planlanan səhnə varsa qeyd etdim.

### Bölmə 2

| id | fayl:sətir | Cari prompt | Cavabı verən hissə | Şəkil? | Təklif olunan prompt |
|---|---|---|---|---|---|
| u2d6_c16 (+R) | src/data/unit2/lesson6.ts:58 | “Ofisdə yeni iş yoldaşı sənin e-poçtunu öyrənmək istəyir. Hansı söz çatmır?” (What's your ___ ? name/email/phone) | “e-poçtunu” = email | Hə (qeyd vərəqi/ekran: ad, e-poçt, telefon sətirləri; xəritədə `name_badge` təklifi var) | “Ofisdə yeni iş yoldaşı ekrandakı boş xanaya baxıb səndən nəsə soruşur. Hansı söz çatmır?” Hint: “Xanada nə yazılacaq — ad, ünvan, yoxsa nömrə?” (indiki hint “ünvanı yazmaq istəyir” cavabı verir) |

### Bölmə 3

| id | fayl:sətir | Cari prompt | Cavabı verən hissə | Şəkil? | Təklif |
|---|---|---|---|---|---|
| u3d2a_c15 (+R) | src/data/unit3/lesson2a.ts:90 | “Hava limanında yeni tanış hansı ölkədən olduğunu soruşur. Hansı söz çatmır?” (What ___ are you from? country/name/where) | “ölkədən” = country | Hə (bayraq/xəritə kartı) | “Hava limanında yeni tanış xəritədəki bayrağı göstərib səndən nəsə soruşur. Hansı söz çatmır?” Hint: “Bayraq nəyi bildirir?” (indi: “Sual ölkəni soruşur”) |

### Bölmə 4

| id | fayl:sətir | Cari prompt | Cavabı verən hissə | Şəkil? | Təklif |
|---|---|---|---|---|---|
| u4d2b_c16 (+R) | src/data/unit4/lesson2b.ts:164 | “Video zəngdə Tessa kiçik oğlunun şəklini göstərir. Hansı söz çatmır?” (This is my ___ : son/brother/father) | “oğlunun” = son | Hə (şəkildə kiçik oğlan; xəritədə `family_photos`) | “Video zəngdə Tessa şəkildəki uşağı göstərib deyir: Hi! This is my ___ .” Hint: “Uşaq Tessanın ailəsindəndir. Kimdir — oğul, qardaş, ata?” (indi hint “övladıdır” deyir) |

### Bölmə 5

| id | fayl:sətir | Cari prompt | Cavabı verən hissə | Şəkil? | Təklif |
|---|---|---|---|---|---|
| u5d3_c06 (+R) | src/data/unit5/lesson3.ts:114 | “{F} {G:gen} telefonunu masanın üstündə görür. Hansı söz çatmır?” (It's ___ the table: on/in/at) | “masanın üstündə” = on | Hə (otaq səhnəsi `DrawnScene_room`, telefon masanın üstündə) | **Sahibin təsdiqlədiyi:** “{G} telefonunu axtarır. {F} cavab verir. Şəklə bax.” (R: “Kafedə {G} {B:gen} fincanını axtarır. {G} cavab verir.” — R-də danışan {G} cavab verir, `gap.speaker` dəyişmir). Hint: “Şəkildə telefon masaya nəzərən haradadır? Yeri göstərən sözü seç.” |
| u5d3_c23 (+R) | lesson3.ts:259 | “{G} soruşur: ‘Where's my notebook?’ Sən dəftəri qutunun içində görürsən. Nə deyirsən?” (It's in/on/under the box) | “içində” = in (R: “üstündə” = on) | Hə (qutu və dəftər) | “{G} soruşur: ‘Where's my notebook?’ Şəklə bax. Nə deyirsən?” Hint: “Dəftər qutuya nəzərən haradadır?” |
| u5d3_c09 (+R) | lesson3.ts:169 | “…Sən açarı görürsən — masanın üstündədir. Cavab ver.” (səsli) | “masanın üstündədir” (R: “stulun altındadır”) | Hə (S1 səhnəsi; xəritədə `DrawnScene_room` var) | “{G} indi açarını axtarır və səndən soruşur. Sən açarı şəkildə görürsən. Cavab ver.” Hint: “Əvvəl yeri göstərən söz, sonra the və əşyanın adı.” (“üstündə sözü” çıxar) |
| u5d3_c21 (+R) | lesson3.ts:240 | “…Sən qələmi görürsən — stulun üstündədir. Cavab ver.” | yer sözü (R: masanın üstündədir) | Hə | Eyni qayda: “…Sən qələmi şəkildə görürsən. Cavab ver.” |
| u5d4_c28 (+R) | src/data/unit5/lesson4.ts:335 | “Onun kitabları səhər burada qalıb — sən onları masanın üstündə görürsən. Sözlərdən cavab qur.” | “masanın üstündə” (R: “stulun altında”) | Hə (W1 çat + kiçik foto kartı; xəritədə yalnız `shoes` var, kitab/masa yoxdur) | “Onun kitabları səhər burada qalıb. {F} sənə şəkil göndərib. Sözlərdən cavab qur.” (foto: kitablar masanın üstündə). Hint-də də yer sözü çıxarılsın. |
| u5d4_c29 (+R) | lesson4.ts:349 | “Sən görmüşdün: kitablarını öz çantasına qoymuşdu. Cavab ver.” (R: “eynəyini masanın üstündə görürsən”) | “çantasına” = in; “masanın üstündə” = on | Hə | “Sən görmüşdün: kitablar şəkildəki kimi idi. Cavab ver.” (foto/səhnə) |
| u5d5_c07 (+R) | src/data/unit5/lesson5.ts:157 | “…qara çətiri göstərib soruşur… İloranın çətiri qırmızıdır. İlora nə deyir?” | “qırmızıdır” (variantlar rənglə fərqlənir) | Hə (rəfdə qara çətir + İloranın qırmızı çətiri) | “…qara çətiri göstərib soruşur: ‘Is this your umbrella?’ Şəklə bax. İlora nə deyir?” (İloranın çətiri şəkildə qırmızı). Hint-də rəng adlarını çıxar (indi “Rəfdəki çətir qaradır, İloranın çətiri qırmızı” deyir). R eyni (fincan). |
| u5d5_c22 (+R) | lesson5.ts:259 | “Tessa rəfdən mavi çətir götürür. … ‘Is it red?’ Tessa nə cavab verir?” | “mavi” (R: “mavi çanta”) | Hə (xəritədə `umbrella` və kafe var) | “Tessa rəfdən çətir götürür. İlora uzaqdan soruşur: ‘Is it red?’ Şəklə bax. Tessa nə cavab verir?” |
| u5d5_c23 (yalnız R) | lesson5.ts:277 | R: “Ofisdə {G} masada yaşıl çanta görür. Lamirin çantası qaradır.” (My bag is ___ : black) | “qaradır” | Hə | “…yaşıl çanta görür. Lamirin çantası şəkildədir.” (şəkil: qara çanta). Əsas mətn düzdür (yaşıl rəng cavab deyil). |
| u5d5_c24 (+R) | lesson5.ts:299 | “…Fincan mavidir. Cavab ver.” (R: “Çətir yaşıldır.”) | rəng | Hə (xəritədə `tea_cup`) | “…fincanı göstərib səndən soruşur: ‘What color is it?’ Şəklə bax. Cavab ver.” Hint: “Fincan mavidir: It's və rəngin adı” → “Şəkildəki rəngə bax: It's və rəngin adı.” |
| u5d5_c26 (+R) | lesson5.ts:329 | “…İloranın çətiri haqqında soruşur. Sən bilirsən: o qırmızıdır. Sözlərdən cavab qur.” (R: “mavidir”) | rəng | Hə (foto kartı) | “Lamir İloranın çətirinin şəklini göndərir və soruşur. Şəklə bax. Sözlərdən cavab qur.” |
| u5d5_c28 (+R) | lesson5.ts:363 | “…Sən yaxındasan: telefon ağdır. Cavab ver.” (R: “çanta qəhvəyidir”) | rəng | Hə (rəf səhnəsi `DrawnScene_shelf`) | “…Sən yaxındasan və aydın görürsən. Cavab ver.” |
| u5d5_c10 (+R) | lesson5.ts:201 | “Sən dünən kafedə fincanını unutmusan, o ağdır. … Sözlərdən cavab qur.” (R: “çantanı… o qırmızıdır”) | rəng | Hə (öz əşyanın şəkli) | “Sən dünən kafedə fincanını unutmusan. Lamir sənə yazır və fincanın şəklini istəyir… (şəkil: ağ fincan). Şəklə bax.” |
| u5d7_c10 (+R) | src/data/unit5/lesson7.ts:183 | “{G} hələ kafedədir. {F} ona yazır. Hansı cavab uyğundur?” (I'm at the cafe / at home …) | “kafedədir” (R: “işdədir”) | Hə (kiçik yer kartı: kafe/iş; xəritədə `map_city`) | “{G} şəkil göndərib: o hələ orada. {F} ona yazır. …” (şəkil: kafe). R: işyeri şəkli. |
| u5d7_c05 / c07 (+R) | lesson7.ts:112, :144 | “Cavab ver: evdəsən.” / “Cavab ver: işdəsən.” | tapşırığın özü tərcümə əmridir | Hə (ev/iş kartı) və ya sərbəst variant | “Axşamdır. {G} soruşur: ‘Where are you?’ Evinin şəklinə bax və cavab ver.” Daha yaxşısı: yeri öz seçsin (sərbəst, qapalı söz siyahısı: home / work / the cafe). |
| u5d8_c07 (+R) | src/data/unit5/lesson8.ts:184 | “Cavab ver: kafedəsən.” / “Cavab ver: işdəsən.” | eyni | Hə | Eyni qayda (yer kartı və ya sərbəst seçim). |
| u5d8_c10 (+R) | lesson8.ts:235 | “Sənin çantan qaradır. Cavab yaz: bu sənin deyil, səninki qaradır.” (R: “qəhvəyidir”) | rəng + cavabın tam məzmunu | Hə | “…Lamir ağ çantanın şəklini göndərir. Sənin çantanın şəklinə bax və cavab yaz.” |
| u5x_c05 | src/data/unit5/exam.ts:69 | “Sən çantanı görürsən — stulun altındadır. Cavab ver.” | yer | Hə | “…Sən çantanı şəkildə görürsən. Cavab ver.” |
| u5x_c07 | exam.ts:91 | “Sən onları çarpayının altında görürsən və barmağınla göstərirsən. Nə deyirsən?” | “çarpayının altında” | Hə | “Tessa ayaqqabılarını axtarır. Sən onları şəkildə görürsən və barmağınla göstərirsən. Nə deyirsən?” |
| u5x_c09 | exam.ts:110 | “Sənin telefonun göydür. Cavab ver: telefonun göydür.” | rəng, əmr tərcümədir | Hə | “…İlora kafedə telefon tapıb. Sənin telefonunun şəklinə bax və cavab ver.” |

### Bölmə 6

| id | fayl:sətir | Cari prompt | Cavabı verən hissə | Şəkil? | Təklif |
|---|---|---|---|---|---|
| u6d3_c11 (+R) | src/data/unit6/lesson3.ts:168 | “…Sən alma istəyirsən. Cavab ver.” (R: “banan”) | seçilən meyvə = cavab | Hə (meyvə vitrini; seçim sərbəst) | “İlora meyvə almaq istəyir və səndən soruşur. Vitrinə bax, birini seç və cavab ver.” (qapalı siyahı: taught meyvələr) |
| u6d8_c04 (+R) | src/data/unit6/lesson8.ts:82 | “Kassada işçi səndən soruşur. Sən çay istəyirsən. Cavab ver.” (R: “şirə”) | “çay” (variantı = “Tea, please.”) | Hə (menyu şəkli; xəritədə `coffee_black\|tea_cup` var) | “Kassada işçi səndən soruşur. Menyuya bax, istədiyini seç və cavab ver.” |
| u6x_c02 | src/data/unit6/exam.ts:45 | “…Tessa içki hazırlayır… Sən qəhvə istəyirsən. Cavab ver.” | “qəhvə” | Hə (içki seçimi) | “…Tessa içki hazırlayır və səndən soruşur. Masadakı içkilərdən birini seç və cavab ver.” |

### Hovuz (təkrar)

| id | fayl:sətir | Cari prompt | Cavabı verən hissə | Şəkil? | Təklif |
|---|---|---|---|---|---|
| b5_d3_p1 (+R) | src/data/unit5/pools.ts:53 | “Maşındasınız. {F} açarını axtarır… Sən açarı onun çantasının içində görürsən.” (in your bag / on your bag) | “içində” = in | Hə | “…{F} açarını axtarır: ‘Where's my key?’ Şəklə bax. Nə deyirsən?” |
| b5_d3_p2 (+R) | pools.ts:58 | “Telefon masanın üstündədir. Nə deyirsən?” (R: “masanın altındadır”) | yer | Hə | “…Lamir telefonunu axtarır: ‘Where's my phone?’ Şəklə bax. Nə deyirsən?” |
| b5_d4_p1 (+R) | pools.ts:83 | “Qələmlər onun çantasının içindədir. Nə deyirsən?” (R: kitablar) | “içində” + cəm | Hə | “…Qələmlər şəkildədir. Nə deyirsən?” (hint “Qələm bir dənədir, yoxsa çox?” qalır, yer sözü yoxdur) |
| b6_d1_p1 (+R) | src/data/unit6/pools.ts:37 | “‘Tea or coffee?’ Sən qəhvə istəyirsən. Nə deyirsən?” (R: su) | “qəhvə” = Coffee, please (sahibin nümunəsi) | Hə (iki fincan şəkli) | “…‘Tea or coffee?’ Şəklə bax: sən hansını seçirsən? Nə deyirsən?” (sərbəst seçim; hər iki seçim düz qəbul olunsun) — variantlardakı “Please, coffee” səhvi qalır |
| b6_d4_p2 (yalnız R) | pools.ts:126 | R: “‘Bread or cheese?’ Sən pendir istəyirsən.” | “pendir” | Hə | “…‘Bread or cheese?’ Süfrəyə bax və birini seç.” Əsas mətn (acsan → Me too!) düzdür. |

Not: “Şəkil? Hə” yazdığım yerdə şəkil olmasa, mətnin məlumatını çıxarmaq olmaz (şagirdin baxacağı heç nə qalmır). Yəni bu düzəlişlər şəkil/səhnə hazır olandan sonra tətbiq edilməlidir; şəkil yoxdursa, mətn qalır və tapşırıq “Müvəqqəti həllər” siyahısında qeyd olunmalıdır.

## Şübhəli siyahı (bir sətir səbəblə)

1. u3d5a_c07/R, u3d5b_c14/R, u3d8_c08/R, b3_d5_p1/R (He/She) — mətn “kişi/qadın” deyir, cavab he/she; şəkil göstərə bilər, amma qrammatik söz və mənasız mətn deyil.
2. b2_d5_p2/R və u2d5_c09/R, u2d8_c11/R, u2d5_c17/R (Mr./Ms.) — mətn cinsi və ya soyadı deyir; ad cinsi göstərir, ehtimal tapşırığın məqsədidir.
3. u4d3_c07/R, u4d8_c07/R, b4_d3_p1/R (his/her) — “bacısı/qardaşı” cinsi verir; yenə qrammatika.
4. b4_d3_p2/R (husband/wife) — “ərini/həyat yoldaşını” sözün mənasıdır, amma qohumluq şəklə sığmır; mətn olmadan sual cavabsız qalır.
5. b4_d8_p1/R — “Bu sənin bacındır” = sister; eyni qohumluq problemi.
6. u3d1_c08/R (from), u3d6_c14/R (in), u3d6_c11/R (here) — mətn “haradan/harada” deyir; funksiya sözüdür.
7. b6_d6_p2R — “Sən acsan” → “Yes, please. I'm hungry.”; şəkil “ac” göstərə bilməz, cavab təbii nəticədir.
8. u5d3_c27/R, u5d6_c12/R — “çantasının içindədir”, “masanın üstündə qalıb” yalnız mesajda; foto mesajı ilə əvəz oluna bilər, qərar sahibindir.
9. u4d2b_c07/R, u4d2b_c12/R — “Baban İstanbuldadır” / “ata-anan Bakıdadır” (in); şəhər adı + in; ölkə yox, fakt tapşırığın verilənidir.
10. u6d1_c10/R, u6d2_c10/R, u6d7_c07/R (Sözlərdən qur: “Sən şirə istəyirsən”) — qur tapşırıqları (bax Qeyd).

## Qeyd

- “Sözlərdən … qur” (87 tapşırıq, bunun 20-si 5-ci bölmədə) mənanı Azərbaycanca verir və şagird onu ingilis sözlərindən yığır. Bunu dizaynca tərcümə kimi saydım və siyahıya salmadım. Qərar sahibindədir: bu tapşırıqların bir hissəsi sərbəst variantlara keçirilsin?
- Sərbəst cavablı (“istəsən, uydurma”) tapşırıqlar problem deyil.
- Düzəlişlər sahibin göstərişinə görə `{G}/{B}/{F}` şablonlarından və `gap.speaker`/dialoqdakı danışanlardan istifadə edir; heç bir danışan dəyişdirilməyib (səs kimliyi qalır). Düzəliş yazılanda `check-taught` və `check-cities` ilə yoxlamaq lazımdır (yeni ingilis sözü yoxdur).

---

# B — Ekran oxuyucusu (VoiceOver / TalkBack)

## Hazırda kodda nə var (oxuduğum)

- Düymələrdə `accessibilityLabel` geniş istifadə olunur (src-də `accessibilityLabel/Hint/Role` ~330 yer). L1Boards.tsx: danışan balonları `${ad}: ${sətir}. Yenidən dinlə`, qaytarma düymələri “çay ondadır. Geri götür”, şəkil `Image` üçün “Çay fincanı / Su stəkanı” (sətir 154). R1Boards.tsx: qeyd və söz düymələri `${ad}: ${mətn}`, seçilmə vəziyyəti `accessibilityState`.
- “Səhnədə tap” (TaskScreens.tsx: `SceneSpots`, `DrawnScene`): nöqtələr `accessibilityRole="radio"`, etiket `${nömrə}: ${seçim}` (seçim Azərbaycanca yer adıdır, məs. “2: stulun altı”). Bu hissə oxuyucu üçün işləyir.
- Şəkil özü: `PictureBand` və `SceneSpots` içindəki `Image`-də yalnız `accessibilityIgnoresInvertColors` var, təsvir yoxdur. `ImageSlot` yer tutucusunun etiketi “Burada şəkil olacaq”. Yəni cavabı yalnız şəkildə olan tapşırıqda (məs. telefon masanın üstündə) oxuyucu istifadəçi məlumatı almır.
- Mən `isScreenReaderEnabled` və ya oxuyucuya aid ayrıca rejim tapmadım (`src`-də axtarış nəticəsiz).

## Kömək necə sayılır (oxuduğum)

DesignLesson.tsx: `evidence()` (sətir ~822) `assisted`-i belə hesablayır: `reviewing || meaningHint || sampleShown || firstShown || narrowed || placeShown || meaningShown || peeked || (voice + sample + early)`. `peeked` = sözün mənasına baxmaq (sətir ~1213). `Kömək` açanda `hint` göstərilir; yalnız `hintAssists` olan hint cavabı “Köməklə” edir (sətir ~924–926, `useHelp`). `helpLevel` (0–4) tapşırıq qeydində saxlanır. Eyni faylda “Mətnlə davam et” (W1.sesli, sətir ~1063) Kömək sayılmır — yəni “alternativ, Kömək deyil” qaydası artıq var.

Əsas nəticə: ekran oxuyucunun `accessibilityLabel` oxuması tətbiqin JS kodunda **görünmür** (heç bir hadisə atılmır). Yəni təsvir etiketi qoysaq, o, quruluş etibarilə Kömək sayıla bilməz. Kömək yalnız ayrıca düymə/vəziyyət açılanda sayılır.

## Variantlar

**1. Şəklin etiketi Azərbaycanca səhnəni təsvir edir** (“Telefon masanın üstündədir”).
- Üstünlük: ən sadə; görən istifadəçinin şəkildən aldığı məlumatın eynisini verir; tədris məqsədi (yeri başa düş → ingilis sözünü seç) qalır; Kömək hesablanmır; görən istifadəçi bunu görmür, çünki etiket yalnız oxuyucuya oxunur.
- Mənfi: hər şəkil/səhnə üçün mətn yazılmalıdır (təxminən yuxarıdakı 32 tapşırıq və gələcəklər); mətn görən istifadəçinin görmədiyi Azərbaycan cümləsidir, yəni oxuyucu istifadəçi üçün tapşırıq tərcüməyə yaxınlaşır (“üstündə” → on). Bu, görən istifadəçinin “şəkli oxuyub sözü tapmasının” eyni addımıdır; fərq yoxdur, amma bunu açıq qeyd etmək lazımdır.

**2. Etiket ingiliscə (öyrədilmiş sözlərlə).**
- Üstünlük: dil məruz qalması artır.
- Mənfi: “The phone is on the table” cavabı birbaşa deyir (seçim sözü `on` mətndədir), tapşırıq məna qalmır. Seçim sözünü qoymasaq (“Phone. Table.”) məlumat çatmır. Məsləhət görmürəm.

**3. Yer sözsüz neytral təsvir** (“Telefon masanın üzərində, səthə toxunur” kimi), yəni seçim sözü ilə eyni olmayan təsvir.
- Üstünlük: Azərbaycan “üstündə” cavab sözünə birbaşa uyğun gəlmir.
- Mənfi: yenə də cavabın mənasını verir; yazılması çətindir, təbii deyil. Vizual istifadəçinin gördüyündən az fərqlənir. Variant 1-dən üstün deyil.

**4. Oxuyucu rejimində ayrıca “Təsvir” düyməsi** (`AccessibilityInfo`).
- Mənfi: yeni vəziyyət, Kömək ilə qarışa bilər, düymə basılması hesablanmalıdır; “avtomatik Kömək sayılmasın” qaydasına əlavə iş. Lazım deyil, çünki etiket özü kifayətdir.

## Tövsiyə

**Variant 1**, belə: tapşırıq məlumatına isteğe bağlı mətn sahəsi (məs. `alt`, şəkil təsviri, Azərbaycanca, cavabdakı sözü deyil, vəziyyəti deyən) əlavə olunur; şəkil/səhnə konteyneri onu `accessibilityLabel` kimi oxuyur. Cavabı verən yeganə yer şəkil olduğu tapşırıqlarda (yuxarıdakı 32-nin hamısı) bu sahə məcburi olsun. Etiket yalnız oxuyucuya görünür, `helpOpen/hintUsed/peeked` kimi heç bir vəziyyətə toxunmur, buna görə Kömək sayılmır. Qrammatika/qaydaya zidd deyil: mətn `check-taught`-dan keçməlidir (yalnız Azərbaycanca).

Nəyi dəyişmək lazımdır (yalnız fayl adları):
- `src/data/designLessonTypes.ts` (yeni sahə).
- `src/components/design/TaskScreens.tsx` (`PictureBand`, `SceneSpots`, `DrawnScene`, `ImageSlot`: konteynerə etiket; foto kartı `PhotoCard.tsx`).
- `src/components/design/screens/L1Boards.tsx`, `R1Boards.tsx` (V2 lövhələrdəki şəkillərin etiketi).
- `src/components/design/DesignLesson.tsx` (sahəni ötürmək; Kömək məntiqinə toxunmaq lazım deyil).
- Hər tapşırığın fayl və `scripts/check-*.cjs` (yeni check: cavabı yalnız şəkil verən tapşırıqda `alt` var və cavab sözünü ehtiva etmir).
- Test: yalnız cihazda VoiceOver/TalkBack ilə yoxlanmalıdır; mən bunu yoxlamadım.

Qeyd: sahibin göstərişi var idi ki, ekran oxuyucusu üçün alternativ eyni tədris məqsədini saxlasın. Variant 1 bunu edir, amma məlumatı görənlərin şəkildən oxuduğu qədər verir; bundan çox deyil.

## 5 sətir

1. Əsas siyahı: 32 tapşırıq (≈58 mətn) — 5-ci bölmə 21, 6-cı bölmə 3, hovuz 5, 2–4-cü bölmə 3; hamısında `hint` də cavabı təkrar edir.
2. Şübhəli: 10 sətir (qohumluq/he-she/Mr.-Ms., from/in/here, mesaj faktları); “Sözlərdən qur” 87 tapşırıq dizaynca tərcümə sayıldı, siyahıdan kənar.
3. Real nümunələr: yer (on/in/under), rəng, “Cavab ver: evdəsən”, “Sən qəhvə istəyirsən”, e-poçt/ölkə/oğul sözləri; hamısı şəkil tələb edir.
4. Ekran oxuyucusu: şəkillərdə təsvir etiketi yoxdur; Kömək yalnız düymə/vəziyyətlə sayılır, etiket oxumaq sayılmır.
5. Tövsiyə: tapşırığa `alt` təsvir sahəsi + şəkil konteynerində `accessibilityLabel` (Variant 1); ingiliscə etiket cavabı verir, “Təsvir” düyməsi lazımsızdır.
