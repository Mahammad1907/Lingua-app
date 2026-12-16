# W1 · Yaz — V3 maket planı (15 dekabr 2026)

Maket: `W1.html` (21 kadr, 360×640). PNG-lər: `png/W1/*.png`. Yoxlama: `node check-maket.cjs v3/W1.html v3/png/W1` → 21 kadrın hamısı OK, animasiya yoxlaması (6 an) OK.
Pilot: **d4_c09** “Dinlə və yaz” (U1 D4, rejim `W1.sesli`). Mənbə: `src/data/unit1/lesson4.ts:117-131`, `BUTUN_640_TAPSIRIQ_XERITESI.csv` sətir 36, `is/agilli/B_vizual_teq.csv` (d4_c09 → `bun_talk`, yungul).
Kod dəyişməyib. Commit edilməyib. Telefonda heç nə yoxlanmayıb — bunlar yalnız brauzer maketidir.

---

## (a) Köhnə maketdən nə dəyişdi və niyə

Köhnə W1 (png_kohne/W1-yeni.png): başlıq “Cavab yaz” + ağ situasiya kartı + ağ audio kartı + “Sənin cavabın” balonu + yazı sahəsi + boz Yoxla. Ortada çoxlu boş yer, mesajlaşma hissi zəif, “Səsli mesaj · 0:03” tətbiqdə kəsilir.

Yeni W1 — **BilTalk-ın öz mesajlaşma pəncərəsi**:

| Nə | Köhnə | Yeni | Niyə |
|---|---|---|---|
| Ekranın əsası | Kartlar sütunu | Ekranın aşağı ⅘-i bir söhbət pəncərəsidir (yuxarısı yuvarlaq, altına qədər) | Öyrənən “telefonda mesajlaşıram” hiss etsin. S1/S3-dən bir baxışda fərqlənir: mikrofon yoxdur, söhbət başlığı və yazı sahəsi var |
| Qarşı tərəf | Audio kartında kiçik avatar | Söhbət başlığı: avatar 40, ad, canlı status (“onlayn”, “yazır” nöqtələri, “səsli mesaj” bərabərləşdirici) | Real mesajlaşma: kim, indi nə edir |
| Fon | Boz | Açıq lavanda divar kağızı, üstündə BilTalk-ın 4 guşəli ulduzları (personajların paltarındakı ulduz) | Öz üslub, WhatsApp/Telegram surəti deyil |
| Böyük başlıq “Cavab yaz” | var (38 px) | yoxdur; ekranın növü kompozisiyadan bilinir | Yer qazanır, iyerarxiya sadələşir |
| Situasiya | Ağ kart, 2 sətir | Lentin içində lavanda “tapşırıq sətri”: kiçik `DƏRS 4 · YAZI` etiketi + 1 sətir | Ayrıca ağ kart yoxdur; KindChip məlumatı itmir |
| Səsli mesaj | Audio kartı, “Səsli mesaj · 0:03” bir sətirdə (kəsilir) | Səsli mesaj balonu: **qonşunun üzü = ▶ düyməsi**, üzün ətrafında irəliləmə halqası, dalğa sütunları, altında ayrıca sətirdə müddət, sürət pill-i, vaxt; dinlənməyibsə narıncı nöqtə | Müddət öz sətrindədir → kəsilmə problemi aradan qalxır. Üz danışır (poza dəyişir) — “canlı insan” hissi |
| Yazı sahəsi | Tək sətir | Aşağıda yapışıq composer, 4 sətrə qədər böyüyür, sonra içində sürüşür; ↑ düyməsi boz → bənövşəyi | Brifin tələbi |
| Yoxla düyməsi | Ayrıca boz Yoxla | Yoxdur: **↑ Göndər = cavab** (kodda chat tapşırıqlarında artıq belədir: `DesignLesson.tsx:1217` onSend → check) | Real mesajlaşmada “yoxla” yoxdur |
| Göndərilən mesaj | “Sənin cavabın” gözləmə balonu | Balon lentə düşür, qonşu “yazır”, yoxlamadan sonra balon yaşıl/qırmızı olur (ChatTimeline-dakı kimi) | Nəticə söhbətin içində görünür |
| Nəticə paneli | Standart | Eyni ResultPanel, amma düzdə **yığcam** (mint “Tələffüzü dinlə” kartı yox — ▶ balonun üstündədir, ChatTimeline artıq belə edir); səhvdə öz yazdığın panelə təkrar yazılmır (lentdə qırmızı balonda görünür) | “Nəticə təcrübəni az pozsun”: düzdə lentin 287 px-i görünür qalır |
| Klaviatura | Səhifə sürüşür | Klaviatura açılanda lent kiçilir, başlıq 47 px-ə enir, keçmiş mesajlar yuxarı çıxır; situasiya sətri, son mesaj və sahə görünür qalır. Scroll yoxdur | Brifin tələbi + AGENTS 9 |

---

## (b) Pilot üçün qısa situasiya (d4_c09)

- Köhnə: “Qonşun sənə səsli mesaj göndərdi. / Yazılı cavab ver və eyni sualı ona qaytar.”
- Brif nümunəsi: “Qonşun səsli mesaj göndərib. / Cavab yaz və sən də soruş.”
- **Seçilən: “Cavab yaz və eyni sualı ona qaytar.”** (1 sətir)

Niyə:
1. “Qonşu səsli mesaj göndərib” ekranda görünür (başlıqda “Qonşu”, lentdə səsli mesaj) — §8: şəkildə görünəni təkrarlama.
2. Məqsəd (`why`: “Halını dedin və sualı qaytardın”) iki hissədir: hal + geri sual. Qəbul olunanların hamısı (`I'm fine, thanks. And you?`, `I'm OK. How are you?`, `I'm not great. And you?` …) “eyni sual”ı qaytarır. “Sən də soruş” qısa olsa da nəyi soruşmağı demir — A1 öyrənən başqa sual yaza bilər.
3. Sualın məzmunu (“halını soruşur”) deyilmir: dinləmə hissəsi qorunur. Səsli mesajın mətni (“Hello! How are you?”) yalnız cavabdan sonra açılır.
4. İngiliscə cavab verilmir. Kömək ipucu koddan: “İki hissə: öz halını de, sonra eyni sualı ona qaytar.”

Yazı sahəsinin placeholder-i koddan: “Cavabını yaz”.

---

## (c) Vəziyyətlər addım-addım (d4_c09)

| Kadr | Vəziyyət | Öyrənən | Sistem |
|---|---|---|---|
| 01 | Səsli mesaj gəlib | Lentə baxır | Başlıq: Qonşu · onlayn. Dünənki “Hi! 👋 / Hello! 😊” (keçmiş, öyrədilmiş sözlər). Situasiya sətri. Səsli mesaj, narıncı “dinlənməyib” nöqtəsi. ↑ boz |
| 02 | Səs çalınır | Üzə (▶) toxunur; sürət pill-i: 1x → 0.75x → 0.5x → 1.25x (AudioBar sırası) | Halqa dolur, dalğa sütunları rənglənir, üz neutral↔talk pozasını dəyişir, başlıqda “səsli mesaj” bərabərləşdiricisi. Müddət: “0:02 / 0:04” (0.75x-də ümumi 4 s — kodda `round(seconds/rate)`) |
| 03 | Klaviatura açılır | Sahəyə toxunur | Lent kiçilir, başlıq 47 px, keçmiş yuxarı çıxır. Görünən: situasiya sətri (qısa), səsli mesaj (yenə dinləmək olar), sahə |
| 04 | Yazır | “I'm fine, thanks. How are you?” | Sahə 2 sətrə böyüyür (maks. 4), lent yuxarı itələnir, son mesaj görünür qalır, ↑ bənövşəyi |
| 05 | Göndərdi | ↑ və ya klaviaturada “Göndər” | Klaviatura bağlanır, balon lentə sürüşür (0.3 s), status “yazır”, yoxlama telefonda (internet lazım deyil) |
| 06 | Düz | — | Balon yaşıl + ▶ (öz cümləni dinlə), qonşu 😊, səsli mesajın mətni açılır. Panel: “Əla!” + `why` + yaşıl “Davam et” |
| 07 | Bir hissə qaldı | Yalnız “I'm fine, thanks.” | Narıncı panel: ✓ Halını dedin, ○ Sualı ona qaytar. “Qalanını yaz” (sahib, 16 Dek) → sahə açılır, **ikinci mesaj** göndərilir (“And you?”), iki mesaj birlikdə qiymətlənir (kodda voice üçün `held` məntiqi var). “Davam et” = natamam cavab nəticə kimi |
| 08 | Bir daha baxaq (ilk qiymətli səhv) | “I fine. And you?” (kind be) | Nəticə yazılır. Balon qırmızı. **Düz cavab göstərilmir** (mexanika §3 b.6): yalnız ipucu sətri, Qaydaya bax / Mənə başa sal. Əsas qırmızı düymə “Yenidən cəhd et” (qərar 6, QERARLAR.md: hər ekranda səhv panelinin əsas düyməsi; məşq cəhdi; kodda situasiya təkrarı ilə eyni naxış — `situRetry` + kiçik “Davam et”; yazanda kod bu gün `continueLabel 'Yenidən yaz'` verir, “Yenidən cəhd et” olmalıdır). Qonşu reaksiya vermir |
| 08b | Məşq cəhdi | İkinci mesaj “I'm fine. And you?” | Neytral BOZ panel “Düz yazdın” + “Bu, məşqdir. Nəticən dəyişmir.” + NÜMUNƏ ▶. Nümunə yalnız məşqdən sonra və ya “Davam et” basılanda açılır. Nəticə ilk cəhddir (dəyişmir) |
| 09–10 | Kömək | Kömək düyməsi | Kart lentin içinə, sahənin üstünə çıxır: 1 İpucu (nəticəni dəyişmir, `hintAssists:false`) → 2 İlk söz “I'm” → 3 Söz bankı (yalnız U1–U2, Q20) → 4 Nümunə + səs (narrator “I'm OK. And you?”) |
| 11 | Köməklə düz | — | “Düzgündür” + “Köməklə qeyd olundu.” (kodun mətni) |
| 12 | Dinləyə bilmirəm | “İndi dinləyə bilmirəm” | Səsli mesajın mətni balonda açılır, boz qeyd “Mətn göstərildi · dinləmə sayılmır”. Yazı adi qaydada qiymətlənir (mexanika §3.6) |

**W1-də olmayanlar (qəsdən):** “Yoxlanmadı” və “Özünü dinlə” — yazı həmişə telefonda yoxlanır, səs tanıma lazım deyil; ona görə ümumi “Yoxlanmadı ilə davam et” mətni (DesignLesson.tsx ~1279) W1-də görünmür. Neytral boz panel yalnız məşq cəhdindədir (08b). **Kod dəyişikliyi:** bugün yazı tapşırığında səhv paneli cavabı dərhal verir (`DesignLesson.tsx:1324` `answers`) və məşq cəhdi (`situRetry`) yalnız danışıq situasiyasındadır; əsas düymənin mətni qərar 6-ya görə “Yenidən cəhd et”dir. W1 üçün məşq cəhdi yeni davranışdır — sahibin təsdiqi lazımdır (mexanika §3 b.6 artıq V2 üçün bunu tələb edir).

**İnteraktiv kadr (20):** üzə toxun → animasiya (**simulyasiya: səs faylı çalınmır**), sürət dəyişir, “İndi dinləyə bilmirəm” mətni açır, Kömək 4 pilləni göstərir (söz bankı və ilk söz sahəyə yazır), sahə böyüyür, Enter/↑ göndərir, sadə yoxlayıcı (**simulyasiya: answerBack-in kiçik oxşarı**) Əla / Bir hissə qaldı → ikinci mesaj / Bir daha baxaq (cavabsız) → Yenidən cəhd et = məşq → boz panel + nümunə verir. Sahəyə fokusda boz klaviatura bloku görünür (**simulyasiya**).

---

## (d) Bütün W1 rejimləri üçün vizual şablon sistemi

**Real saylar** (`BUTUN_640_TAPSIRIQ_XERITESI.csv`, `Yeni ekran` = W1): **154** dərs tapşırığı (brifdə 155 yazılıb; CSV-də 154-dür — S1 isə 154, brifdəki 153 deyil; ehtimal ki, bir sətir köçüb). Əlavə: POOL_VE_REVIEW-də W1 — review 133, review yazılı əkiz 176, pool 67, pool yazılı əkiz 31.

| Rejim | Say | Bölmələr | Vizual şablon (maket kadrı) |
|---|---:|---|---|
| W1.cavab Cavab yaz | 75 | U1 9, U2 13, U3 13, U4 12, U5 15, U6 13 | **A. Söhbət** — mətn balonu; şəkil varsa **C. Media balonu** (kadr 13) |
| W1.sesli Səsli mesaja yaz | 18 | U1 6, U2 7, U4 3, U5 2 | **B. Səsli mesaj** — danışan üz = ▶ (kadr 01–12) |
| W1.ilk İlk mesaj | 16 | U1–U6 | **D. Boş söhbət / yeni kontakt** (kadr 15) |
| W1.iki İki mesaj | 16 | U1–U6 | **E. Zaman zolağı** — hər mesajın öz vaxtı, 1/2 · 2/2 (kadr 14) |
| W1.sekil Şəkil altı | 10 | U1 1, U3 2, U4 6, U5 1 | **F. Şəkil göndərmə** — böyük şəkil önizləməsi, sahə şəklin altında (kadr 16) |
| W1.forma Forma | 9 | U2 5, U3 3, U4 1 | **G. Kağız vərəq** — lövhəcik, xətt üstündə sahələr, möhür yeri; söhbət yoxdur (kadr 17) |
| W1.qaralama Qaralamanı düzəlt | 9 | U3 4, U4 1, U5 2, U6 2 | **H. Başqasının telefonu** — “İloranın telefonu” zolağı, qaralama sahədə, redaktə olunur (kadr 18) |
| W1.xeber Xəbər çatdır | 1 | U3 | **I. Yönləndirilmiş mənbə** — qrupdakı mesaj kart kimi lentdə qalır (kadr 19) |

Teqlər (`B_vizual_teq.csv`, W1): yungul 134, sekilsiz 18 (forma 9 + qaralama 9), sahne 2 (u4d7_c07, u4d8_c13 — şəkil altı). Böyük səhnə W1-də lazım deyil; canlılıq söhbətin özündən gəlir.

**Hansı rejimlər eyni görünürdü:** köhnə dizaynda cavab / ilk / iki / səsli — dördü də “kart + sahə” idi (125 tapşırıq). İndi hər birinin lentdə fərqli “ilk görüntüsü” var: mətn balonu, boş söhbət, zaman zolağı, səsli üz.

**Təkrar riski (saydım):**
- Qarşı tərəf: fiqursuz (adsız, neytral dairə) 68, Tessa 33, Lamir 28, İlora 13, glasses 7, bun 5, curly 2, cafeman 1.
- Eyni dərsdə yan-yana W1→W1: **15 cüt**, onlardan **7-si eyni adamla** (A_ekran_ritmi §12–15 ilə uyğun: d7_c08→c10 Lamir, u2d1b_c11→c12 Tessa, u5d1_c07→c08 Lamir …).
- Dərsdə 4 W1: d1, U1 imtahanı, U2 D8, U4 və U6 imtahanları.
- W1.cavab tək başına 75 (11.7%) — ən böyük monotonluq riski.

**Yorğunluğu azaltmaq (kod ucuz, art az):**
1. **Adama görə söhbət mövzusu:** kodda hər portretin öz halqa rəngi var (`TaskScreens.tsx` `portraitRing`: İlora bənövşəyi, Lamir narıncı, Tessa firuzəyi). Bu rəng divar kağızının tonuna və başlığa keçir → Lamirlə söhbət Tessa ilə söhbətdən fərqli görünür. Yalnız rəng, yeni şəkil yox.
2. **Günün vaxtı:** situasiyada “səhər / axşam / saat ikidir” varsa — vaxt pill-i və divar kağızının istiliyi dəyişir (CSS/RN rəng, 0 KB).
3. **Media balonu:** 31 W1 tapşırığının situasiyasında “şəkil” var; mövcud fon + əşya birləşməsi ilə “foto” düzəlir (kadr 13, 16). Ailə şəkilləri (U4, 17 W1) yeni art istəyir — B planındakı ailə dəsti ilə ortaqdır.
4. **Qrup çatı:** 11 tapşırıqda “qrup” var → başlıqda qrup ikonu, mesajlarda göndərənin adı (kadr 19 kimi).
5. **Keçmiş mesajlar (təklif):** adlı personajla söhbətdə 1–2 köhnə balon (əvvəlki dərsdən, yalnız öyrədilmiş sözlər). Bu, serial hissi verir. Məzmun işidir → sahibin qərarı (sual 3).
6. **Yan-yana eyni adam (7 cüt):** A_ekran_ritmi-dəki köçürmələr + eyni adamla ikinci W1 “davam” kimi göstərilsin (birinci mesaj lentdə qalır, `group` işarəsi) — boş söhbətdən təkrar başlamasın.
7. **Review / pool əkizləri (207):** danışıq tapşırığının yazılı əkizi öz kanalını xatırlatsın: video zəngdən sonra lentdə “Video zəng · 0:42” sistem sətri, üz-üzədən sonra “Bayaq görüşdük” sətri yox (mətn yox, ikon). Beləcə 207 əkiz eyni “boş söhbət” kimi görünmür.

---

## (e) Kod və art reallığı

### Mövcud kodla olanlar
- Balonlar, vaxt pill-i, göndərilən balonun yaşıl/qırmızı olması, yoxlamadan sonra balonda ▶, ✎ ilə düzəltmə, “yazır” nöqtələri, reaksiya yalnız düzdən sonra — `ChatTimeline.tsx`, `TypingDots`, `Avatar`.
- ↑ ilə göndərmək = yoxlamaq — `Field onSend` + `DesignLesson.tsx:1217`.
- ResultPanel (Əla / Düzgündür + “Köməklə qeyd olundu.” / Bir daha baxaq / Bir hissə qaldı!) — `LessonSheets.tsx`, `DesignLesson.tsx:1270-1330`.
- Sürət sırası, müddət hesabı, GlowLine — `parts.tsx` AudioBar/AudioPanel.
- “İndi dinləyə bilmirəm” — listening Capsule (`DesignLesson.tsx` cannotListen).
- Forma — `FormSheet`; şəkil — `PhotoCard`; Kömək pillələri və söz bankı — mexanika §3.6, Q20.

### Yeni kod (təxmini iş)
1. **MessengerShell** (W1 üçün): söhbət başlığı + divar kağızı + aşağıya yapışıq composer. Lent `justify-content:flex-end` + `overflow:hidden` (inverted list kimi, scroll yox). Divar kağızı: 1 kiçik təkrarlanan şəkil (`resizeMode="repeat"`, ~3 KB) və ya bir dəfə çəkilən SVG.
2. **Çox sətirli sahə:** bugünkü `Field` tək sətirdir (`parts.tsx:297`). W1 üçün `multiline` prop (maks. 4 sətir, `onContentSizeChange`), ↑ eyni. `Field` paylaşılan elementdir (AGENTS 8) → digər ekranlarda dəyişmir, yalnız yeni prop.
3. **VoiceNote balonu:** avatar + `react-native-svg` halqa (Expo Go-da var) + 30 sütun dalğa + müddət/sürət sətri. İrəliləmə `expo-audio` statusundan (package.json-da var), saniyədə ~10 yeniləmə.
4. **Klaviatura — bütün 6 ekran üçün BİR ortaq qayda:** səhnə (W1-də: lent) kiçilir/kəsilir, mətn kiçilmir; sahə klaviaturanın üstündə oturur; qarşı tərəfin son sətri görünür qalır; klaviatura açıqkən böyük Yoxla sahənin içindəki ↑ olur (W1-də onsuz da ↑ var). Bu gün kod `KeyboardAvoidingView` + scroll işlədir (`DesignLesson.tsx:1405`, Android-də `behavior=undefined` → adjustResize-a güvənir; `:275-290` scrollToEnd). Qayda **bir dəfə**, ortaq kodda (Keyboard listener-ləri və ya Reanimated `useAnimatedKeyboard`, yeni paket yox) yazılmalıdır, hər ekran ayrıca yox (AGENTS 8). Maketdəki boz blok simulyasiyadır — **telefonda yoxlanmalıdır**.
5. **W1 üçün `isMissingPart`** (artıq “çatışmayan kod” siyahısındadır) + ikinci mesajın birinci ilə birlikdə qiymətlənməsi.
6. ResultPanel-də W1 üçün `listen=[]` (▶ balonda) və `mine` verilmir (balonda görünür) — yeni komponent yox, yalnız parametr.
7. Kömək kartı lentin içində (bugünkü Kömək paneli ilə eyni pillələr, yalnız yerləşmə).

### Web CSS → RN qarşılığı (maketdəki hər web effekti)
| Maketdə (web) | RN / Expo Go qarşılığı |
|---|---|
| Səsli mesajın irəliləmə halqası: SVG `circle` + `stroke-dashoffset` | `react-native-svg` `Circle` + `strokeDashoffset` (Reanimated `useAnimatedProps`) |
| Dalğa sütunları (SVG `rect`, CSS `scaleY` animasiyası, rəngin dolması) | `react-native-svg` `Rect`-lər; zəif cihazda sabit hündürlük, yalnız `fill` dəyişir |
| Divar kağızı: data-URI SVG fon, 132 px təkrar | Bir dəfə çəkilən `react-native-svg` `Pattern` və ya 1 təkrarlanan webp (~3 KB, `resizeMode="repeat"`) |
| `box-shadow` (balon, panel, düymə) | `shadow` (theme.ts: iOS shadow*, Android `elevation`) |
| `linear-gradient` (əsas düymə, forma masası, lövhəcik qısqacı) | `expo-linear-gradient` (Expo Go-da var; MainButton artıq işlədir) |
| `@keyframes`: “yazır” nöqtələri, bərabərləşdirici, kursor, balonun girişi, panelin açılması | Reanimated: `TypingDots` (kodda var), `FadeInDown` / `SlideInDown` (kodda var), `withRepeat` |
| Avatar: `overflow:hidden` dairə içində mütləq yerləşdirilmiş şəkil | `View` `borderRadius` + `overflow:'hidden'` + `expo-image` (mövqe/ölçü stilində) |
| neutral↔talk poza dəyişməsi (opacity) | İki `expo-image` üst-üstə, `opacity` dəyişir (Reanimated) |
| Media/şəkil `object-fit:cover` + `object-position` | `expo-image` `contentFit="cover"` + `contentPosition` |
| Şəkil üstündə yarımşəffaf etiket `rgba` | eyni `rgba` `backgroundColor` (blur yox) |
| Qırıq xətt (gözləmə balonu, qaralama sahəsi) | `borderStyle:'dashed'` (ChatTimeline artıq işlədir) |
| `textarea` avtomatik böyümə, `:focus-within` | `TextInput multiline` + `onContentSizeChange` (maks. 4 sətir), `onFocus/onBlur` state |
| Boz klaviatura bloku | Simulyasiyadır; real klaviatura — ortaq klaviatura qaydası (yuxarıda b.4) |
| Ulduz/yumurta/noutbuk SVG çizimləri | `react-native-svg` və ya webp (yeni art cədvəlində) |
Blur, mask, `conic-gradient`, `hue-rotate`, `backdrop-filter` W1-də işlənmir.

### Personaj və art
| Nə | Vəziyyət |
|---|---|
| Qonşu avatarı (bun_neutral / bun_talk) | Pilotun ehtiyacı dəqiq: `cut/bun_neutral.webp` (17 KB) + `cut/bun_talk.webp` (18 KB) = **35 KB**. Bunlar **yalnız `docs/ekran-v2/vizual/cut/`-dadır** (56 fayl, ~1.4 MB), tətbiqdə yox — tətbiqə qoşulmalıdır, sahibin razılığı ilə (AGENTS 16). Avatar 40–46 px göstərilir; mənbə 232×416, baş ~170 px → 3x telefonda (≈138 px) kəskin qalır, HD poz lazım deyil. Kəsik genişləndirildi: topuz və sırğalar görünür, uşaq/oğlan kimi oxunmur. Tətbiqin `Avatar`-ı yalnız girl/boy/friend 3D portretlərini göstərir, qalanı neytral dairədir. Tətbiqə gətirmək: avatar üçün 128 px dairəvi kəsik, adama 2 poza × ~5 KB. W1 üçün lazım olan adsız fiqurlar: bun, glasses, curly, cafeman → 8 fayl ≈ **40 KB** |
| Ağız hərəkəti | Çəkilmiş ağız overlay-i İŞLƏTMİRƏM (40 px avatarda görünmür). **neutral↔talk pozası** səs çalınanda ~6 dəfə/s dəyişir. Zəif telefonda statik neutral |
| Göz qırpma, baş hərəkəti | W1-də yoxdur (qəsdən: mesajlaşma ekranı, personaj “canlı” deyil, səsli mesajı yazıb). Canlılıq: status, “yazır”, 😊 reaksiyası |
| Yumurta (u6d4_c09 şəkli) | Maketdə CSS ilə çəkilib. **YENİ ART: 1 webp, ~8 KB** (və ya kodla çəkilmiş qalsın) |
| Noutbuk (u5d2_c12) | Maketdə SVG. **YENİ ART: 1 webp, ~12 KB** (B planında `new:laptop`) |
| Ailə şəkilləri (17 W1, U4) | **YENİ ART**, B planındakı ailə dəsti ilə ortaq (orada sayılır) |
| Digər W1 media (B_vizual_teq `new:`): job_items 4, pen 3, fruit_set 3, sandwich 3, bus 2, passport 2, name_badge 2, book 2, wallet 2, city_landmarks 1, shoes 1, charger 1, juice 1, locker_wall 1 | **YENİ ART**, ~14 əşya × ~10–15 KB ≈ **170 KB** (çoxu L1/R1 ilə ortaqdır, ölçü bir dəfə sayılır) |
| Divar kağızı naxışı | 0 KB (SVG) və ya 1 × ~3 KB |

Pilot kadrlarda işlənən digər `cut/` faylları (yalnız rejim kadrları üçün): lamir_neutral 23 KB, lamir_smile 24 KB, ilora_neutral 21 KB, glasses_neutral 22 KB, bg_kitchen_table 41 KB, bg_cafe_table 49 KB, cheese 15 KB — hamısı tətbiqə qoşulmalıdır (“yeni art yoxdur” demirəm).

Tətbiq ölçüsünə W1-in xalis təsiri (ortaq əşyalarsız): **~60 KB** (avatarlar + yumurta + noutbuk + naxış). Səs: yeni səs lazım deyil (strangerF “Hello! How are you?” var, narrator nümunəsi var).

### Zəif Android (DAN-13)
- Animasiyalar: balonun girişi (FadeInDown 320 ms — kodda var), “yazır” nöqtələri, halqa (1 SVG dairə), dalğa sütunları, poza dəyişməsi, panelin açılması (SlideInDown — kodda var).
- “Zəif cihaz” rejimində: dalğa sütunları sabit (yalnız rəng irəliləyir), poza dəyişməsi söndürülür, balon girişi yalnız opacity. `prefers-reduced-motion` / sistem “animasiyanı azalt” eyni.
- Lentdə ən çox ~6 balon var, siyahı virtualizasiyası lazım deyil.

### Oflayn
- Yazının yoxlanması telefonda gedir (`gradeText`) → internetsiz tam işləyir.
- Səsli mesaj: U1–U4 səsləri tətbiqin içindədir; U5+ bölmə ilə yüklənir. Səs yoxdursa “İndi dinləyə bilmirəm” yolu (kadr 12): mətn göstərilir, yazı adi qaydada sayılır.
- Avatarlar tətbiqin içində olmalıdır (yuxarıdakı 40 KB).

### Təsdiqlənmiş qərarlarla yoxlama
- Bir tapşırıq = bir nəticə = bir bacarıq (yazı) — qorunur; “İki mesaj” və “Forma” `gradeTwo` ilə bir tapşırıqdır.
- W1-də hazır cavab kafeli yoxdur — default ekranda yoxdur. **Ziddiyyət:** brif “söz kafelləri olmasın” deyir, Q20 qərarı isə U1–U2-də Kömək 3-cü pillədə söz bankını təsdiqləyib. Qərarı qorudum (kadr 10): yalnız Kömək kimi, yalnız Bölmə 1–2, nəticə “Köməklə”, sözlər sahəyə yazılır — cümləni öyrənən qurur.
- Qaralama: səslənmir, emoji yoxdur, səhv rənglə göstərilmir (§3.6) — kadr 18.
- Səs kimliyi: qonşu = adsız qadın → strangerF səsi → `bun` (B_vizual_teq qaydası: d4 dərsi → bun). Lamir boy, İlora girl.
- Xal/XP/irəliləmə dəyişmir. “AI” sözü yoxdur.
- **Sual:** böyük başlıq çıxır, KindChip məlumatı situasiya sətrinə keçir — paylaşılan elementin yerləşməsi dəyişir (AGENTS 8), sahibin razılığı lazımdır.

---

## (f) Dürüst qiymət və suallar

| Meyar (10 üzərindən) | Köhnə W1 | Yeni W1 | Qeyd |
|---|---:|---:|---|
| Vizual keyfiyyət | 5 | 8 | Divar kağızı, üz-düymə, balonlar; avatar kəsikləri real tətbiqdə yenidən ölçülməlidir |
| Orijinallıq | 4 | 7 | Üz = ▶ və ulduz naxışı BilTalk-ındır; ümumi quruluş (balon + composer) bütün messencerlərə oxşayır — bu qəsdəndir |
| İstifadə rahatlığı | 6 | 8 | Göndər = cavab, bir əllə: sahə və ↑ aşağıdadır. Kömək yuxarıdadır (bir əllə çatmaq çətin) |
| Digər ekranlardan fərq | 3 | 8 | Mikrofon yox, söhbət başlığı və composer var; S3 ilə balon dili ortaqdır — S3-də tərəf-müqabil zolağı və mikrofon dok-u var, W1-də yox |
| Real həyat hissi | 4 | 8 | Status, “yazır”, keçmiş mesajlar, reaksiya |
| Öyrənməyə fayda | 6 | 7 | Nəticə söhbətdə görünür; mətn cavabdan sonra açılır |
| Koqnitiv yük | 6 | 7 | 1 sətir situasiya; amma lentdə daha çox element var |
| Oxunaqlılıq | 7 | 8 | İngiliscə ≥17 px, sahə 20 px |
| Kiçik ekran | 6 | 7 | 360×640-da hamısı sığır, klaviatura ilə 2 sətirdə lent 151 px — sərhəddədir; 3–4 sətirdə lentdə yalnız son mesaj qalır |
| Texniki reallıq | 8 | 6 | MessengerShell, çox sətirli sahə, VoiceNote, W1 klaviatura layout-u yeni koddur |
| Monotonluq riski (640) | 3 | 6 | 9 şablon + rəng mövzuları; W1.cavab (75) yenə ən çox təkrarlanan görüntüdür |

Düzəliş raundu (3 qiymətləndirici, 15 dek):
- MUST ilk səhvdə cavab yoxdur — edildi (08 cavabsız, 08b məşq + boz panel, interaktivdə də).
- MUST Yoxlanmadı mətni — W1-də Yoxlanmadı paneli yoxdur (yazı həmişə yoxlanır); ortaq mətn “Yoxlanmadı ilə davam et” qəbul edilir.
- MUST ortaq klaviatura qaydası — §(e) 4-də yazıldı, “telefonda yoxlanmalıdır”.
- SHOULD boş yer (14/15/18/19) — söhbətin başında profil kartı (avatar 64, ad, kontekst) boş divar kağızını doldurur; məzmun aşağıya bağlıdır. Cilalama: 12-də dünənki “Hi! / Hello!” keçmişi, 15-də tarix çipi + sistem sətri “Kontakt əlavə olundu”, 16-da tarix çipi. Hazır cavab əlavə olunmayıb.
- SHOULD qonşu avatarı — kəsik genişləndi (topuz, sırğa). glasses seçilmədi: B_vizual_teq d4 dərsi üçün bun deyir.
- SHOULD Web CSS → RN — §(e)-də yazıldı.

Zəif tərəflər:
- Maketdə avatarlar `cut/` artından kəsilib; tətbiqdəki girl/boy/friend 3D portretləri ilə üslub fərqlidir — birini seçmək lazımdır.
- “Keçmiş mesajlar” kadr 01-də dekordur; məzmun sistemi olmadan hər tapşırıqda qurmaq iş tələb edir.
- Forma kadrı (17) söhbət pəncərəsi deyil — qəsdəndir, amma digər W1 kadrlarından çox fərqlənir.
- Telefonda heç nə yoxlanmayıb; klaviatura davranışı yalnız boz blokla göstərilib.

Sahibə suallar:
1. Avatarlar üçün hansı art: tətbiqdəki 3D portretlər (girl/boy/friend) yoxsa `cut/` düz üslubu? Adsız qadın/kişi üçün üz (≈40 KB) tətbiqə əlavə olunsunmu?
2. Böyük başlıq W1-də çıxsın, KindChip məlumatı situasiya sətrinə keçsin? (Paylaşılan element.)
3. Adlı personajlarla söhbətdə 1–2 “keçmiş mesaj” göstərək? (Yalnız öyrədilmiş sözlər; məzmun işi.)
4. Düz nəticədə mint “Tələffüzü dinlə” kartı W1-də balondakı ▶ ilə əvəz olunsun?
5. Səs çalınanda avatarın danışması (poza dəyişməsi) qalsın, yoxsa yalnız halqa və dalğa?
6. Brifdə W1 = 155, CSV-də 154 (S1: 153 → 154). Hansı sətir köçüb — xəritə yoxlansın?
