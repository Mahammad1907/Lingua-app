# L1 — Dinlə və et · v3 maket planı (pilot `d4_c05`)

**Qərar 8/9, 16 Dek:** (8) “TƏLƏFFÜZÜ DİNLƏ” qutusuzdur (L1_07, L1_13, interaktiv; ortaq `base.css .phone .mint`). (9) Tapşırıq sətirlərinin üslubu dəyişdi, sözlər yox: 1-ci sətir “Kim özünü yaxşı hiss etmir?” adi (17/23, #475569), son sətir “Dinlə və çayı ona ver.” qalın (17/23, ink) — əvvəl qalın sətir birinci idi. KindChip “DİNLƏ VƏ ET” olduğu kimi qaldı: “DƏRS 4 · DİNLƏ VƏ ET” Kömək ilə bir sıraya sığmır (331/320 px).

Fayllar: `L1.html` (23 çərçivə, 360×640), PNG-lər: `png/L1/*.png`. Yoxlama: `node check-maket.cjs v3/L1.html v3/png/L1`: hər çərçivə OK, animasiya keçidi də OK.
Bu mərhələdə tətbiq kodu dəyişməyib. Yalnız maket var.

---

## a) Köhnə maketə görə nə dəyişdi və niyə

| Köhnə (`maketler_v2.html`, L1) | Yeni (v3) | Niyə |
|---|---|---|
| Başlıq 32 px + ağ situasiya kartı + ~110 px səhnə | Başlıq yoxdur. Çip + Kömək, altında 2 qısa sətir. Səhnə **~314 px** (ekranın təxminən yarısı) | Brif §5: səhnəyə çox yer. Üzlər indi ~50 px-dir (köhnədə ~20 px). |
| 3 ▶ düyməsi səhnənin **altında**, adamlardan ayrı | Hər adamın **başının üstündə öz səs balonu** var. Balonun quyruğu adama baxır | Səs düyməsi adamla aydın bağlıdır. “Hansı ▶ kimindir?” sualı yox olur. |
| Danışan heç nə ilə seçilmirdi | Danışanın balonu bənövşəyi olur, balondakı səs xətti qabarır (tətbiqin `GlowLine`-ı; çubuqlu dalğa yoxdur), arxasında yumşaq işıq yanır, ağzı tərpənir | Brif §5, §10. İşarə **hamıda eynidir**, cavabı demir. |
| Fincan “Fincanı sürüşdür” yazılı ağ zolaqda idi | Fincan öyrənənin **sinisində** durur, buxar çıxır. Sürüşdürmək də, toxunmaq da olur | Əşya real görünür. Yazıya ehtiyac yoxdur. |
| Yerləşdirmə reaksiyası yox idi | Fincan əllərin önünə “oturur” (sıçrayış + halqa), adam başını yüngül tərpədir | Təbii reaksiya. Hər adamda **eyni** reaksiya var, düz/səhv bilinmir. |
| Seçimi dəyişmək görünmürdü | Verilmiş fincana toxun: yenidən qalxır, başqa adama və ya “geri qoy” yerinə apar | Brif §5: “Seçim dəyişdirilə bilsin”. |
| Bütün L1 eyni şəkil idi | 8 mühit: insanlar, telefon klaviaturası, altyazı videosu, xəritə, otaq, sini, dolab divarı, lift | Brif §5, §12. |

**S2-dən fərq** (brif §1, başlıqsız tanınma): S2-də bir adam masanın arxasındadır və mikrofon var. L1-də üç yoldaş dairəvi masa arxasında üç dərinlikdə oturur, başlarının üstündə səs balonları, aşağıda öyrənənin sinisi var. R1-dən fərqi: R1-də qonaqlar ayaq üstə bir sırada durur, aşağıda kağız qeydlər var. Mikrofon yoxdur. Kompozisiya da, iş də fərqlidir.

**Cavabı bildirməmək** (brif §5, “Çox vacib”):
- Üçü də **neytral pozadadır** (`*_neutral`). Danışanda poza dəyişmir, yalnız ağız tərpənir (çəkilmiş ağız qatı). `bun_talk` pozasında əl sinədədir. Bu, “pis hiss edirəm” kimi oxuna bilər, ona görə cavabdan **əvvəl** istifadə olunmur.
- İşıq, balon rəngi və “dinlədin ✓” işarəsi üçündə eynidir.
- Fincan verilən adam düz olsa da, səhv olsa da eyni cür başını tərpədir.
- Adamların sırası tapşırıqdan tapşırığa dəyişməlidir. Hədəf həmişə ortada olmamalıdır (data qaydası, aşağıda §e).

## b) Pilot situasiya mətni (`d4_c05`)

Real data: `src/data/unit1/lesson4.ts:64`, `BUTUN_640_TAPSIRIQ_XERITESI.csv` sətir 31.
- Hədəf: **I'm not great** cavabını “yaxşıyam” cavablarından ayırmaq.
- Eşidilən: strangerM “I'm fine, thanks.” · strangerF “I'm not great.” · girl “I'm fine, thanks!” · reaksiya strangerF “Thanks!”.
- Fiqurlar (B_vizual_teq): cafeman (kişi səsi), bun (gənc qadın), İlora (qız). Səs-fiqur cinsi uyğundur.

| | Mətn |
|---|---|
| Köhnə | “Kursda fasilədir. Üç yoldaşından halını soruşdun. / İsti çay ən çox birinə lazımdır. Dinlə və ona ver.” |
| Brif nümunəsi | “Kim özünü pis hiss edir? / Dinlə və ona çay ver.” |
| **Seçilən** | **“Kim özünü yaxşı hiss etmir?” / “Dinlə və çayı ona ver.”** |

Niyə belə: “not great” = “çox yaxşı deyil”, “pis” deyil. “Pis hiss edir” mənanı şişirdir. “Yaxşı hiss etmir” hədəfə uyğundur və ingiliscə cavabı vermir. “Kursda fasilədir” çıxarıldı, çünki fon onsuz da kurs dəhlizidir (brif §8: şəkildə görünəni təkrarlama).

## c) Vəziyyətlər addım-addım (çərçivələr)

| # | Çərçivə | Nə olur |
|---|---|---|
| 1 | `L1_01_avto_dinleme` | Səs bir dəfə özü çalınır, üç nəfər növbə ilə danışır (kodda olduğu kimi: avtomatik bir dəfə). |
| 2 | `L1_02_secim_gozleyir` | Hamı dinlənildi, balonlarda ✓. Fincan gözləyir, Yoxla sönükdür. |
| 3 | `L1_03_yavas_tekrar` | **Səs çalınır**: sürət düyməsi “0.75x” göstərir (tətbiqin yeganə sürət düyməsi: 1x → 0.75x → 0.5x → 1.25x, hər toxunuşda səs yenidən başlayır; `parts.tsx:187-189`, `DesignLesson.tsx:1134`). Tısbağa / “Yavaş” tətbiqdə yoxdur. İlora danışır. Təkrar pulsuzdur. |
| 4 | `L1_04_fincan_goturuldu` | Fincan barmaqla sürüşdürülür. 3 adamın sahəsi qırıq xətlə görünür, barmağın altındakı sahə dolu çərçivə alır. |
| 5 | `L1_05_yerlesdi` | Fincan oturdu, adam başını tərpətdi, Yoxla aktivdir. |
| 6 | `L1_06_secimi_deyis` | Fincana yenidən toxunuldu, o qalxdı. İndi başqa adama və ya “geri qoy”a aparmaq olar. |
| 7 | `L1_07_duz` | **Düz** (ilk cəhd, köməksiz): “Əla!”, `why`, yaşıl “TƏLƏFFÜZÜ DİNLƏ” başlığı və ağ ▶ “I'm not great.” birbaşa paneldə (qərar 8, 16 Dek: nanə qutusu çıxdı) (`LessonSheets.tsx:111-114`). Qadın “Thanks!” deyir. Üç balonda mətn açılır. |
| 8 | `L1_08_bir_daha_baxaq` | **İlk səhv qiymətləndirilir**: “Bir daha baxaq” (kind `hearing`). İzah yalnız seçilən adam haqqındadır. Düz adam deyilmir, mətn açılmır. |
| 9 | `L1_09_mesq_cehdi` | “Yenidən cəhd et” → məşq. Nəticə yazılıb, boz “Məşq cəhdi” nişanı var. |
| 10 | `L1_10_dogru_yer_buradir` | Məşqdə yenə səhv: **boz panel** “Doğru yer buradır” + “Bu, məşqdir. Nəticən dəyişmir.” Qırmızı və səhv səsi yoxdur. Fincan düz adama uçur, mətnlər açılır. |
| 11 | `L1_11_komek_ipucu` | Kömək 1: zəif İpucu “Hər cavabı sonuna qədər dinlə.” (T10: 1-ci pillə müstəqil sayılır, ona görə cavaba işarə etmir). `lesson4.ts:66` hint mətni sonra dəyişməlidir. |
| 12 | `L1_12_komek_azalt` | Kömək 2: İlora sönür, 2 nəfər qalır + konkret ipucu “Səsdə ‘not’ sözü varmı?” (köməklə sayılır). |
| 13 | `L1_13_komekle_duz` | **Köməklə**: “Düzgündür” + “Köməklə qeyd olundu.” (LessonSheets.tsx:77). |
| 14 | `L1_14_metni_goster` | Kömək 3: Mətni göstər. Balonlarda mətn, boz qeyd: “dinləmə yoxlanmayacaq”. |
| 15 | `L1_15_yoxlanmadi` | **Yoxlanmadı** (mətn göstərilib): başlıq “Yoxlanmadı” (kodda “Cavab uyğundur” idi, boz paneldə düz kimi oxunurdu), mətn kodun özü “Audio mətnini gördün. Dinləmə yoxlanmadı.” (DesignLesson.tsx:1290), düymə bütün ekranlarda eyni: **“Yoxlanmadı ilə davam et”** (DesignLesson.tsx:1279). |

Qeydlər:
- **“Özünü dinlə”** L1-ə aid deyil: L1-də öyrənən danışmır, yazılmış səsi yoxdur. **Mikrofon basılı** vəziyyəti də L1-də yoxdur.
- **Klaviatura açıq**: pilotda klaviatura yoxdur. Klaviatura “Qeyd et · altyazı” rejimində göstərilib (`L1_21`).
- “İndi dinləyə bilmirəm” indiki kimi qalır (`cannotListen`, DesignLesson.tsx:902): panel yoxdur, Yoxlanmadı yazılır, növbəti tapşırığa keçir.
- Nəticə paneli açılanda iki sətirlik situasiya gizlənir, səhnə böyük qalır. Kodda canlı söhbət üçün eyni qayda var (DesignLesson.tsx:1109). Panel aşağı çəkiləndə tapşırıq yenə görünür (mövcud collapse).
- Məşqdə **düz** cavab üçün qərar yoxdur. İnteraktivdə boz panel “Bu dəfə düzdür” + “Bu, məşqdir. Nəticən dəyişmir.” göstərdim. Bu, mənim təklifimdir (sual 2).

**İnteraktiv** (`L1_30_interaktiv`): balona toxun (dinlə), sürət (1x → 0.75x → 0.5x → 1.25x, səs yenidən başlayır), “Hamısı”; fincanı sürüşdür və ya toxun → adama toxun; seçimi dəyiş; Yoxla; ilk səhv → “Yenidən cəhd et” → məşq → boz panel; Kömək 1→2→3; Sıfırla. **Simulyasiya**: səs yoxdur (yalnız ağız və səs xətti), haptika yoxdur, “İndi dinləyə bilmirəm” yalnız qeyd göstərir.

## d) Bütün L1 rejimləri üçün vizual şablonlar

**Rəqəmlər** (`BUTUN_640_TAPSIRIQ_XERITESI.csv`, `POOL_VE_REVIEW_XERITESI.csv`, `is/agilli/B_vizual_teq.csv`):

| Rejim | Dərs | Review | Pool | Vizual teq (dərs) |
|---|---|---|---|---|
| Tap / yerləşdir | 75 | 65 | 19 | səhnə 60, yüngül 13, şəkilsiz 2 |
| Qeyd et | 40 | 34 | 7 | şəkilsiz 29, yüngül 11 |
| Kimə? | 23 | 21 | 7 | səhnə 22, yüngül 1 |
| Hazırla | 9 | 7 | 2 | səhnə 9 |
| Fərqi eşit | 5 | 5 | 7 | səhnə 5 |
| Son qərar | 1 | 1 | — | səhnə 1 |
| **Cəmi** | **153** | **133** | **42** | |

**Şablonlar (mühitlər)** — 153 dərs tapşırığı “görəcəyi iş” sütunu üzrə açar sözlə bölündü (təxminidir, ±3):

| Şablon | Təxmini say | Hansı rejimlər | Maket | Kod əsası |
|---|---|---|---|---|
| A. İnsanlar + səs balonları + sini | ~18 (+ Kimə? əksəri) | Kimə?, Tap (adama toxun) | pilot 01–15 | `PersonDot` var, **give lövhəsi yenidir** |
| B. Telefon klaviaturası / kilid | ~14 | Qeyd et | `L1_20` | `PhoneKeypad` (TaskScreens.tsx:1278) |
| C. Hərf lövhəsi | ~14 | Qeyd et | (maket yoxdur: `LetterBoard` olduğu kimi qalır, üstündə B-dəki “danışan kartı”) | `LetterBoard` |
| D. Forma / kart / altyazı | ~17 | Qeyd et, Tap | `L1_21` (klaviatura açıq) | `FormSheet`, `ProfileCard` |
| E. Xəritə | ~13 | Tap | `L1_22` | `CountryMap` (:818); şəhər xəritəsi yenidir (kodla SVG) |
| F. Otaq / rəf | ~15 | Tap | `L1_23` | `DrawnScene` room/shelf (:582) |
| G. Piştaxta / sini / torba | ~20 | Hazırla, Tap, Kimə? | `L1_24` | `TableArt`, `SortBoard`; sini yenidir |
| H. Nömrəli obyektlər: dolab, qapı, tablo, lift, avtobus, bayraq | ~30 | Tap, Fərqi eşit, Son qərar | `L1_25`, `L1_26` | yenidir, hamısı kodla (CSS/SVG) |
| I. Albom / şəkillər / video ekranı | ~7 | Tap, Fərqi eşit | — | şəkil kartları (yeni art lazımdır: `family_photos`) |
| J. Səsli mesaj / çat | ~2 (+ E, F-də səs mənbəyi kimi) | Tap | `L1_20`, `L1_22`, `L1_23`, `L1_25` üst hissə | `AudioPanel` (kodun ölçüləri ilə: avatar 48, ad, “kanal · 0:0N”, 1x, ▶ 52, altında `GlowLine`) |

Bir qayda bütün şablonlarda eynidir: **səs mənbəyi həmişə danışan adama bağlıdır** (baş üstündə balon, ya avatarlı səsli mesaj, ya da videonun içində). Tək “boş ▶ düyməsi” yoxdur.

**Təkrar riski (rəqəmlər)**:
- Dərsdə L1 sayı: 1 → 7 dərs, 2 → 18, 3 → 20, 4 → 3, 5 → 2, 6 → 2, 7 → 1, 9 → 1 (U2 D3).
- Eyni dərsdə ardıcıl iki L1 eyni şablondadır: **32 hal**. Ən çox: U2 D3 (hərf, lövhə ×3), U3 D3 (forma ×3), U5 D4–D5 (otaq ×2), U6 imtahanı (piştaxta ×2).
- L1 fiqurları: glasses 45, bun 38, İlora 36, Tessa 29, cafeman 28, Lamir 26, curly 5. “Adsız qadın” rolu glasses və bun arasında çox təkrarlanır.

**Yorğunluğu azaltmaq**:
1. Bir dərsdə eyni şablon ardıcıl gəlməsin. Gəlirsə, ikincisi başqa “dəri” alsın: otaq → rəf, forma → kart → altyazı, lövhə → tablo → dolab.
2. Şablon A daxilində fon və sıra dəyişsin: kurs, kafe, ziyafət, qatar. Hədəf adamın yeri təsadüfi olsun (data yoxlaması: hədəf 3 dəfədən çox eyni sütunda olmasın).
3. U2 D3 (9 L1) və U3 D3 kimi sıx dərslərdə B/C/D/H növbələşsin. Bunu data bölgüsü həll edir, ekran tipi dəyişmir (T8 qorunur).
4. Rejimin ilk görünüşündə bir sətirlik izah (Son qərar — mövcud qərar). Başqa rejimlərdə izah lazım deyil, mühit özü danışır.

## e) Kod, art, performans, offline

**Art tətbiqdə hələ yoxdur.** Bütün poza, fon və əşya şəkilləri yalnız `docs/ekran-v2/vizual/cut/`-dadır (56 fayl, ~1.4 MB). Tətbiqdə yalnız `assets/characters/{girl,boy,friend}.webp` (256×256) var (TaskScreens.tsx:26). Pilot üçün `assets/`-ə əlavə olunmalı fayllar: bg_course_morning 56 KB, cafeman_neutral 24, bun_neutral 20, ilora_neutral 24, bun_talk 20, tea_cup 24 = **~168 KB** (sahibin razılığı ilə, AGENTS 16). Digər rejim maketləri bunları da istəyir: bg_party_room, bg_kitchen_table, glasses_neutral, coffee_black, water_glass, milk_jug, backpack, tessa/lamir/curly neutral (avatar kimi). Bütün cut dəstini paketləmək ~1.4 MB-dır (HD-dən əvvəl). Kodla çəkilən mühitlər (lift, dolab, xəritə, otaq, sini, klaviatura) 0 KB-dır.

**Ağız**: neytral pozanın üstündə çəkilmiş ağız qatı (gen-maket.py `MOUTH`). İlora və bun cədvəldən, **cafeman üçün koordinatı mən ölçdüm**: (0.50, 0.343, eni 0.11, dəri #f7b07b). Cavabdan sonra reaksiya üçün neutral ↔ talk poza dəyişməsi istifadə olunur (`bun_talk` “Thanks!”).

**NEW ART NEEDED** (əvvəlcə yalnız bunlar lazımdır):
| Nə | Say | Təxmini ölçü (webp) | Harada |
|---|---|---|---|
| `bun_smile` / `bun_thanks` (əşyanı alıb gülümsəyir) | 2 | ~40 KB | d4_c05 və bun olan ~38 L1 (CSV: “Thanks! deyib gülümsəyir”) |
| `cafeman_smile`, `glasses_smile` | 2 | ~45 KB | ~70 L1 tapşırığında reaksiya |
| `bg_cafe_counter`, `bg_train`, `bg_market` | 3 | ~135 KB | u6d5_c08, u6d8_c03/05, u6x_*, u6d4_c05, u5x_c11, u6d3_* |
| `family_photos` (4–6 kiçik şəkil kartı) | 1 dəst | ~60 KB | U4 albom tapşırıqları (~15) |
| **Cəmi** | | **~280 KB** | APK-ya təsir kiçikdir (<0.3 MB) |

Lazım deyil (kodla çəkilir, 0 KB): lift, dolab divarı, xəritə, otaq, telefon klaviaturası, sini, şirə stəkanı. B_vizual_teq-də `new:bg_gym`, `new:bg_hotel` var. Mənim təklifim: onları şəkil kimi yox, kodla çəkilmiş mühit kimi etmək.

**Yeni kod** (sonrakı mərhələ, paket əlavə etmədən):
- `GiveBoard`: adam sahələri, sini, sürüşdür + toxun-toxun, dəyiş, “geri qoy”. Mövcud `DragBoard` (NewTaskScreens.tsx:97) eyni məntiqə malikdir (“tap a chip then a slot, or drag”). Ondan törəmək olar. `react-native-gesture-handler` və `reanimated` artıq package.json-dadır.
- Baş üstündə səs balonu (SoundButton + qısa `GlowLine` + ✓; ▶ çalınanda da dəyişmir, ⏸ yoxdur), danışan işığı, ağız qatı (S1/S2 ilə ortaq komponent).
- Hədəf azaltma (adamı söndürmək), məşq cəhdi və boz panel (10a), şablon H üçün kiçik kodla çəkilmiş lövhələr (dolab, lift, tablo).

**Mövcud davranışla ziddiyyətlər və seçimim**:
1. Səhv paneldən sonra kodda “Davam et” birbaşa növbəti tapşırığa keçir. V2 qərarı (10a) məşq cəhdini nəzərdə tutur. Əsas düymə “Yenidən cəhd et” (kodda bu mətn artıq var, DesignLesson.tsx:1323), yanında “Davam et” qalır.
2. Panel açılanda situasiya sətirləri gizlənir. Kodda bu yalnız canlı söhbətdə var. Mən L1-ə də genişləndirməyi təklif edirəm. Panel aşağı çəkiləndə hər şey görünür.
3. Klaviatura (`L1_21`), **ortaq qayda** (bütün ekranlar üçün eyni): səhnə kiçilir və ya kəsilir (mətn heç vaxt kiçilmir), çip, Kömək və hər iki sual sətri qalır, sahə klaviaturanın düz üstündədir, böyük Yoxla klaviatura açıq olanda sahənin içində ↑ olur. Bu gün kod `KeyboardAvoidingView` (Android-də behavior=undefined, adjustResize) + scroll işlədir (DesignLesson.tsx:1405, :278). Qaydanı bir dəfə, ortaq yerdə qurmaq lazımdır: `Keyboard` dinləyiciləri və ya Reanimated `useAnimatedKeyboard` (yeni paket yoxdur). **Telefonda yoxlanmalıdır.** Altyazı kadrında yer boş qırıq zolaqdır, öyrənənin yazdığı yalnız yazı sahəsindədir (sahənin üstündə yazı yoxdur: kodda `Field`-in görünən etiketi yoxdur): cavab kadrda “çap olunmuş” kimi görünmür.
4. “Mətni göstər” = Yoxlanmadı (brif §14). Sual 15-in “Köməklə” təklifi açılmadı.

**Zəif Android (DAN-13)**: animasiyalar yalnız `transform` və `opacity` ilə, reanimated UI thread-də işləyir. Ağız səs çalınanda saniyədə ~8 dəfə dəyişir, səs bitəndə dayanır. Daimi animasiya yalnız yüngül “nəfəs”dir. Kölgə yoxdur, yalnız bir neçə statik `drop-shadow` var. DAN-13 açarı (və ya “azaldılmış hərəkət”) sönük olanda: nəfəs, ağız, sıçrayış, dalğa sönür, işıq statik qalır. Şəkillər: səhnədə 1 fon (~50 KB) + 3 fiqur (~20 KB). Köhnə ilə eynidir.

**Offline**: art əvvəlcə `assets/`-ə əlavə olunmalıdır (yuxarıda). Ondan sonra şəkillər və səslər tətbiqin içində olur, internet lazım deyil. Kodla çəkilən mühitlər internet istəmir. Səs açılmasa → mövcud #8 “Texniki”: mətn açılır, nəticə Yoxlanmadı olur, kredit və cərimə yoxdur.

## f) Özünüqiymətləndirmə və suallar

**Güclü tərəflər**: səhnə ~3 dəfə böyüdü. Səs adama bağlıdır. Əşya real kimi tutulur və yerinə oturur. Cavaba heç bir işarə yoxdur. Rejimlər ayrı mühitlərdə olduğu üçün başlıqsız da tanınır.
**Zəif tərəflər**:
- Bun-un “gülümsəyən” pozası yoxdur. Reaksiya indilik yalnız `bun_talk` ilə verilir.
- Fiqurlar mənbədən (~420 px hündürlük) böyük çəkilir: 3x ekranda yumşaq görünə bilər. Pilot çərçivələrində “HD poz lazımdır” yazılıb. HD dəst: cafeman_neutral, bun_neutral, bun_talk, ilora_neutral (4 fayl, ~1000 px hündürlük, ~45 KB hərəsi, cəmi ~180 KB).
- Şablon sayları açar söz ilə hesablanıb, ±3 xəta ola bilər.
- `base.js`-in ortaq demo dövrələri bu səhifədə olmayan elementləri axtarır və konsolda zərərsiz xəta verir (S1/S2/R1 id-ləri). Ortaq fayla toxunmadım.
- Telefonda yoxlanmayıb. Yalnız brauzerdə yoxlanılıb: checker və öz baxışım.

| Meyar (10 üzərindən) | Köhnə L1 | Yeni L1 |
|---|---|---|
| Vizual keyfiyyət | 5 | 7.5 |
| Orijinallıq | 5 | 7 |
| İstifadə rahatlığı | 5 | 8 |
| Digər ekranlardan fərq | 4 | 7.5 |
| Real həyat hissi | 5 | 7.5 |
| Öyrənməyə fayda | 6 | 7.5 |
| Koqnitiv yük (yüksək = yaxşı) | 6 | 7.5 |
| Oxunaqlılıq | 6 | 8 |
| Kiçik ekrana uyğunluq | 6 | 8 |
| Texniki reallıq | 8 | 7 |
| Monotonluq riski (yüksək = az risk) | 3 | 7 |

**Suallar sahibə**:
1. Panel açılanda situasiya sətirlərini gizlətmək (kodda yalnız canlı söhbət üçündür) L1-də də olsunmu?
2. Məşq cəhdində **düz** cavab üçün boz “Bu dəfə düzdür” + “Bu, məşqdir. Nəticən dəyişmir.” uyğundurmu?
3. Səhv izahı seçilən adamı adlandırır (“İlora ‘yaxşıyam’ deyir”). Bu, məşq cəhdində seçimi 3-dən 2-yə endirir (PILOT planındakı kimi). Qalsınmı?
4. `bun_smile`, `cafeman_smile`, `glasses_smile` reaksiya pozaları (~85 KB) sifariş edilsinmi?
5. Lift, dolab, xəritə kimi mühitlər şəkil (`bg_gym`, `bg_hotel`) yerinə kodla çəkilsinmi? Bu, ölçüyə qənaət edir və offline-dır.


---

## Düzəliş raundu (3 qiymətləndiricinin rəyi, 15 dekabr 2026)

| Bənd | Nə etdim |
|---|---|
| Ortaq 1 · Yoxlanmadı düyməsi | `L1_15` və interaktiv: başlıq “Yoxlanmadı”, düymə “Yoxlanmadı ilə davam et”, mətn kodun öz mətni. |
| Ortaq 2 · Klaviatura | `L1_21` yeni qaydaya görə yenidən çəkildi: video kiçilir (16 Dek: çip + Kömək və iki sual sətri qaldığı üçün ≈120 px), sual sətirləri qalır, sahə klaviaturanın üstündədir, Yoxla sahənin içində ↑ olur. Qayda yuxarıda §e-də var, telefonda yoxlanmalıdır. |
| Ortaq 3 · Art dürüstlüyü | §e yenidən yazıldı: pilot faylları və KB, bütün dəst ~1.4 MB, HD fiqurlar, offline yalnız paketlədikdən sonra. “Yeni art yoxdur” iddiası silindi. |
| Ortaq 4 · Gürcüstan bayrağı | L1-də istifadə olunmur. |
| Ortaq 5 · Səs tanıma | L1-də danışıq yoxdur, aid deyil. |
| Ortaq 6 · İlk səhv | `L1_08` düz adamı göstərmir, mətn açılmır. Nəticə paneli yalnız Yoxla-dan sonra çıxır. |
| Ortaq 7 · Ortaq dil | Çip solda, Kömək sağda (bütün ekranlarla eyni). Böyük tünd-bənövşəyi səth yoxdur: yalnız kiçik danışan balonu. |
| “Doğru yer buradır” iki sətir | 16 Dek düzəlişi: bayraq kodda olduğu kimi başlıq sətrinin sonundadır (40×40, ara 10; `LessonSheets.tsx:230/258`), başlıq iki sətrə keçir. Şrift kiçilmədi. |
| `L1_21` cavab kadrda görünürdü | Kadrdakı altyazı yeri boş “___” zolaqdır; mətn yalnız yazı sahəsində, kursorla (“SƏNİN ALTYAZIN” etiketi 16 Dek çıxarıldı). Sual “Qadın nə deyir? Eşitdiyini yaz.” klaviatura açıq da görünür. Başlıq kadra (qaraldılmış qonaq otağı) uyğunlaşdırıldı. |
| Səhv panelində düymələr | L1-də artıq qayda budur: əsas “Yenidən cəhd et”, ikinci “Davam et”. Dəyişmədi. |
| L1/R1 pilotları oxşardır | L1 kompozisiyası dəyişdi: üç yoldaş **dairəvi masa arxasında oturur, üç dərinlikdə** (yaxın-sol, uzaq-orta, orta-sağ), alt bədənləri masa ilə örtülür, fincan masada adamın önünə qoyulur. R1-də qonaqlar ayaq üstə bir sırada durur və aşağıda kağız sırası var. Hədəfin dərinlik yeri tapşırıqdan tapşırığa dəyişməlidir (uzaqdakı balaca adam həmişə hədəf olmasın). |
| Kömək 1 çox güclü idi | 1-ci pillə: “Hər cavabı sonuna qədər dinlə.” “not” ipucu 2-ci pilləyə (hədəfi azalt ilə birlikdə) keçdi. Data (`lesson4.ts:66`) kod mərhələsində dəyişməlidir. |
| Lift xəbərdarlığı tələni açırdı | İlk görünüşdə yalnız “Sonuna qədər dinlə.” “Fikrini dəyişə bilər” izahı yalnız səhvdən sonra və ya Kömək-də. |
| Şablon toqquşması (S2_14 otaq ↔ L1_23) | Otaq şablonu L1-də qalır (~15 L1 tapşırığı). S2 otağı başqa bucaqdan (qapıdan baxış) verməlidir. Bunu S2 həll edir. |
| Veb-CSS → RN | `mask-image` fade silindi (masa onu əvəz edir). `drop-shadow` → RN `shadow*`/`elevation` və ya şəkildə hazır kölgə. Radial işıq və masa → `react-native-svg` RadialGradient. Fon qaraltma (`L1_21`) → `expo-linear-gradient` qara overlay (paket var). Pulsasiya edən halqa yoxdur. |
| DAN-13 zəif cihaz profili | Zəif cihazda: yalnız danışanın ağız hərəkəti və onun balonunda səs xətti qalır. Nəfəs, işıq, fincanın “oturma” sıçrayışı və başqa balonların səs xətti sönür. Hamısı Reanimated shared value-larla idarə olunur, setState dövrü yoxdur. |
| Grey “Cavab uyğundur” başlığı | “Yoxlanmadı” ilə əvəz olundu (yuxarıda). |

Rədd edilən: yoxdur.


---

## Kodla tutuşdurma düzəlişləri (16 dekabr 2026, audit 75–88)

| # | Nə dəyişdi (maket = kod) |
|---|---|
| 75 | Bütün tısbağa düymələri çıxdı. Yerində tətbiqin yeganə sürət düyməsi: “1x” (40×58, 18 px, `parts.tsx:187-189`), 1x → 0.75x → 0.5x → 1.25x, hər toxunuşda səs yenidən başlayır. Açıq/bağlı görünüşü yoxdur. `L1_24` və `L1_26`-ya da əlavə olundu (səhnənin küncündə). |
| 76 | Səs kartları (`L1_20/22/23/25`) `AudioPanel` kimi: radius 24, 1 px #EEF0F5, 14/16/8, avatar 48, ad 18, alt sətir 15, 1x, ▶ 52 (ikon 24), altında `GlowLine` 22. `L1_20` sıx ölçülərdədir (DenseFit: üst 10, ara 4, xətt 16). Alt sətir koddan: `listenChannel` → `L1_20`, `L1_25` “Üz-üzə”, `L1_22`, `L1_23` “Səsli mesaj”; uzunluq kodun düsturu ilə (0:09, 0:03). |
| 77 | Çubuqlu dalğa yoxdur. Balonda və kartda `GlowLine` (`base.css` `.gl`). |
| 78 | Balondakı ▶ `SoundButton`-dur: çalınanda da bənövşəyi dairə + ağ ▶ qalır, ⏸ olmur. ⏸ yalnız `AudioPanel`-in 52 px düyməsində var (kod). |
| 80 | Düz paneldə (`L1_07`, `L1_13`, interaktiv) “TƏLƏFFÜZÜ DİNLƏ” kartı. Boz məşq panelində (`L1_10`, interaktiv) ▶ çipi çıxdı: kodda neytral panel onu göstərmir. |
| 82 | Bayraq başlıq sətrindədir (yuxarıda). **Boz fon** yeni V2 təklifi kimi qalır, sahibin təsdiqini gözləyir (kodda `ResultPanel` həmişə ağdır); S2 və R1 ilə eyni resept olmalıdır. |
| 83 | `L1_20` klaviaturası `PhoneKeypad` ölçüləri ilə (sıx: düymə 80×40, 264 px tor, sətir arası 6; ekran radius 20, 2 px #E2E4EC, etiket 14 #6B45C8 “Telefon nömrəsi” = `placeholder`, rəqəmlər 32/34). Silmə düyməsi “⌫” işarəsidir. Kursor yoxdur (kodda yoxdur). |
| 84 | “Hamısı” `Capsule small` görünüşündədir. **Yeni V2 elementidir** (tətbiqdə “hamısını çal” düyməsi yoxdur: bir ▶ bütün yazını çalır) — sahibin təsdiqini gözləyir. |
| 85 | “Kömək” və “Mənə başa sal” `Capsule small`: hündürlük 38, 14 px, ikon 17. Lampa ikonuna şüalar əlavə olundu (`Icons.tsx:13`). Çip sətri 38 px, altında 4 px (`DesignLesson.tsx:1099-1101`). |
| 87 | `L1_21`: klaviatura açıq olanda çip, Kömək və iki sual sətri qalır, yalnız video kiçilir; sahənin üstündəki etiket çıxdı; sahə `Field` ölçülərində (20 / sağ 64, ↑ 44). |
| 88 | Avatarlar `Avatar` kimi: İlora, Lamir, Tessa — tətbiqin öz portreti (`assets/characters`), 2 px halqa (#5B21B6 / #F27A12 / #14B8A6), fon #FFF1DA; “Məşqçi” — bənövşəyi-açıq dairə və adam işarəsi. |

Toxunulmadı (sahibin qərarını gözləyir): 79 (çipin mətni və ikonu), 81 (Kömək səhifəsi / sətirdaxili ipucu, “işlənmiş” Kömək), 86 (başlıq və situasiya kartı).

**Təxmini (koddan götürülə bilmədi):**
- 360 px enində kodun öz ölçüləri ilə (kart 320, aralar 12) “Səsli mesaj · 0:03” sətrinə 92 px qalır, mətn isə ~117 px-dir: tətbiqdə `numberOfLines={1}` onu “…” ilə kəsir. Maketdə (`L1_22/23/25`) kart səhnənin tam enini (336) tutur və sətirdəki ara 9 px-dir ki, sətir tam görünsün. Kodda ayrıca düzəliş lazımdır.
- Danışan balonu bənövşəyi olduğu üçün `SoundButton` dairəsi fonla birləşir (yalnız ağ ▶ görünür), `GlowLine`-ın bənövşəyi hissəsi zəif seçilir.
- `L1_24`, `L1_26` və video küncündə sürət düyməsinin yeri yenidir (kodda belə səhnə yoxdur).
- `L1_21`-də video 150 px-dən alçaqdır (≈113 px), ona görə onun `data-clip` yoxlaması söndürülüb.
