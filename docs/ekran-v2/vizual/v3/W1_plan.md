# W1 · Yaz — V3 maket planı (15 dekabr 2026)

Maket: `W1.html` (21 kadr, 360×640). PNG-lər: `png/W1/*.png`. Yoxlama: `node check-maket.cjs v3/W1.html v3/png/W1` → 21 kadrın hamısı OK, animasiya yoxlaması (6 an) OK.
Pilot: **d4_c09** “Dinlə və yaz” (U1 D4, rejim `W1.sesli`). Mənbə: `src/data/unit1/lesson4.ts:117-131`, `BUTUN_640_TAPSIRIQ_XERITESI.csv` sətir 36, `is/agilli/B_vizual_teq.csv` (d4_c09 → `bun_talk`, yungul).
Kod dəyişməyib. Commit edilməyib. Telefonda heç nə yoxlanmayıb — bunlar yalnız brauzer maketidir.
**16 dekabr 2026 — kodla tutuşdurma:** maket koddakı ortaq elementlərə uyğunlaşdırıldı (aşağıda “Kodla tutuşdurma” bölməsi). Bu faylda audit-in səhv çıxardığı sətirlər düzəldilib.
**Qərar 9/10, 16 Dek:** (9) tapşırıq lentin içində sadə mətndir — lavanda kart çıxdı: KindChip “DƏRS 4 · YAZI” sırası, altında dərsin öz sətri qalın: “Dinlə, mesajla cavab ver və sualı geri qaytar.” (`lesson4.ts:119`; əvvəlki “Cavab yaz və eyni sualı ona qaytar.” maketin öz qısaltması idi; situasiya sətri yoxdur — kod dinləmə tapşırığında yalnız təlimatı göstərir); Kömək söhbət başlığında qalır; klaviatura açıq olanda KindChip yuxarı sürüşür, sətir eyni ölçüdə qalır. Variant A (yuxarıda, lentdən kənarda) sığmadı: klaviatura kadrlarında lent 150 px-dən aşağı düşürdü. Rejim kadrlarında (13–19) mətn sözləri dəyişmədən 1-ci (vəziyyət) və son (nə etməli) sətrə bölündü. (10) Səsli mesaj tətbiqin AudioPanel kartıdır: avatar (yalnız şəkil, düymə deyil) · ad + uzunluq · “1x” · ▶ 52 px (çalınanda ⏸), altında GlowLine — L1-dəki səs kartı ilə eyni. Aşağıdakı “üz = ▶” sətirləri bununla əvəz olunub. **Təxmini:** uzunluq sətrində yalnız “0:03” + saat (kodda “Səsli mesaj · 0:03”, 360 px-də “…” ilə kəsilir — kodda `sub` lazımdır), üzün lavanda halqası, balonun 6 px küncü, narıncı “dinlənməyib” nöqtəsi.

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
| Situasiya | Ağ kart, 2 sətir | Lentin içində sadə mətn (qərar 9, 16 Dek): KindChip `DƏRS 4 · YAZI` + dərsin öz qalın sətri | Ayrıca kart yoxdur; KindChip məlumatı itmir |
| Səsli mesaj | Audio kartı, “Səsli mesaj · 0:03” bir sətirdə (kəsilir) | Səsli mesaj = tətbiqin AudioPanel kartı (qərar 10, 16 Dek): avatar (yalnız şəkil) · ad + uzunluq və vaxt · sürət düyməsi (AudioBar: 40 px, ən azı 58 px en, 18 px yazı) · ▶ 52 px; altında GlowLine (sakitdə nazik xətt, çalınanda ortası qabarır — sütun yoxdur, soldan sağa dolmur); dinlənməyibsə narıncı nöqtə (təxmini) | Üz düymə deyil; ▶ hər ekranda eyni ▶-dir (AGENTS 7) |
| Yazı sahəsi | Tək sətir | Aşağıda yapışıq composer — tətbiqin ortaq yazı sahəsi (`Field` + `onSend`: 60 px, künc 18, ağ, 1 px #E2E4EC, 44 px ↑ sahənin İÇİNDƏ, fokusda 2 px bənövşəyi); 4 sətrə qədər böyüyür, sonra içində sürüşür; ↑ boz → bənövşəyi | Brifin tələbi; ortaq element (AGENTS 8) |
| Yoxla düyməsi | Ayrıca boz Yoxla | Yoxdur: **↑ Göndər = cavab** (kodda chat tapşırıqlarında artıq belədir: `DesignLesson.tsx:1217` onSend → check) | Real mesajlaşmada “yoxla” yoxdur |
| Göndərilən mesaj | “Sənin cavabın” gözləmə balonu | Balon lentə düşür, qonşu “yazır”, yoxlamadan sonra balon yaşıl/qırmızı olur (ChatTimeline-dakı kimi) | Nəticə söhbətin içində görünür |
| Nəticə paneli | Standart | Eyni ResultPanel, amma düzdə **yığcam** (mint “Tələffüzü dinlə” kartı yox — ▶ balonun altındakı sətirdədir, ChatTimeline artıq belə edir; **sahibin qərarını gözləyir, sual 4**: kod bu gün mint kartı göstərir); səhvdə öz yazdığın panelə təkrar yazılmır (lentdə qırmızı balonda görünür) | “Nəticə təcrübəni az pozsun”: düzdə lentin 287 px-i görünür qalır |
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

Yazı sahəsinin placeholder-i: maketdə **“Sözü bura yaz...”** — kod bu gün dinləmə-yazı tapşırığında dərs datasındakı “Cavabını yaz”ı (`lesson4.ts:119`) bununla əvəz edir (`DesignLesson.tsx:1217`). Cavab cümlə olduğu üçün “Sözü” uyğun deyil: kodlaşdırmada W1.sesli üçün bu əvəzləmə götürülməlidir (kod dəyişikliyi, sahibin razılığı ilə) — o vaxt maketdə də “Cavabını yaz” olacaq.

---

## (c) Vəziyyətlər addım-addım (d4_c09)

| Kadr | Vəziyyət | Öyrənən | Sistem |
|---|---|---|---|
| 01 | Səsli mesaj gəlib | Lentə baxır | Başlıq: Qonşu · onlayn. Dünənki “Hi! 👋 / Hello! 😊” (keçmiş, öyrədilmiş sözlər). Situasiya sətri. Səsli mesaj, narıncı “dinlənməyib” nöqtəsi. ↑ boz |
| 02 | Səs çalınır | ▶-ə toxunur (üz düymə deyil, qərar 10); sürət düyməsi: 1x → 0.75x → 0.5x → 1.25x (AudioBar sırası), hər toxunuşda səs yeni sürətlə yenidən başlayır (`DesignLesson.tsx:1134`) | Dalğa xəttinin ortası qabarır (GlowLine; dolma və halqa yoxdur), ▶ ⏸ olur (Icons.tsx:15), başlıqda “səsli mesaj”. Yalnız uzunluq göstərilir: “0:04” (0.75x-də 4 s — kodda `round(seconds/rate)`; keçən vaxt kodda göstərilmir) |
| 03 | Klaviatura açılır | Sahəyə toxunur | Lent kiçilir, başlıq 47 px, keçmiş yuxarı çıxır. Görünən: situasiya sətri (qısa), səsli mesaj (yenə dinləmək olar), sahə |
| 04 | Yazır | “I'm fine, thanks. How are you?” | Sahə 2 sətrə böyüyür (maks. 4), lent yuxarı itələnir, son mesaj görünür qalır, ↑ bənövşəyi |
| 05 | Göndərdi | ↑ və ya klaviaturada “Göndər” | Klaviatura bağlanır, balon lentə sürüşür (0.3 s), status “yazır”, yoxlama telefonda (internet lazım deyil) |
| 06 | Düz | — | Balon yaşıl; altındakı sətirdə kiçik ▶ (öz cümləni dinlə, 28 px), vaxt, ✓ (`ChatTimeline.tsx:44-55`); qonşu 😊, səsli mesajın mətni açılır. Panel: “Əla!” + `why` + yaşıl “Davam et” |
| 07 | Bir hissə qaldı | Yalnız “I'm fine, thanks.” | Narıncı panel: ✓ Halını dedin, ○ Sualı ona qaytar. “Qalanını yaz” (sahib, 16 Dek) → sahə açılır, **ikinci mesaj** göndərilir (“And you?”), iki mesaj birlikdə qiymətlənir (kodda voice üçün `held` məntiqi var). “Davam et” = natamam cavab nəticə kimi |
| 08 | Bir daha baxaq (ilk qiymətli səhv) | “I fine. And you?” | Nəticə yazılır. Balon qırmızı (altında ▶, vaxt, ✓ — “!” yoxdur). **Düz cavab göstərilmir** (mexanika §3 b.6): yalnız tapşırığın öz qısa sətri “Halını de və “And you?” soruş.” (`lesson4.ts:123`), “Qaydaya bax” və “Mənə başa sal”. “Qaydaya bax” görünür: Dərs 4-ün izah kartı `d4_c04t` (“And you?”) lesson4.ts-də yoxdur, amma `withExplains` onu d4_c04-dən sonra əlavə edir (`explainCards.ts:52, :335-347`); `rules.ts` onu sonrakı tapşırıqlara (d4_c05 … d4_c12) bağlayır, `DesignLesson.tsx:1325` `onRule`-u verir. Əvvəlki “Dərs 4-də qayda kartı yoxdur” iddiası səhv idi — yalnız lesson4.ts-ə baxılmışdı (kod tutuşdurması, 16 Dek). d4_c09-da `kind: 'be'` variantı yoxdur — “I fine” üçün ayrıca sətir istənilirsə, bu yeni məzmundur (AGENTS 13, 21). Əsas qırmızı düymə “Yenidən cəhd et” (qərar 6, QERARLAR.md: hər ekranda səhv panelinin əsas düyməsi; məşq cəhdi; kodda situasiya təkrarı ilə eyni naxış — `situRetry` + kiçik “Davam et”; yazanda kod bu gün `continueLabel 'Yenidən yaz'` verir, “Yenidən cəhd et” olmalıdır). Qonşu reaksiya vermir |
| 08b | Məşq cəhdi | İkinci mesaj “I'm fine. And you?” | (Kadrda qonşunun 😊 cavabı yoxdur — balonların altındakı sətir yer tutur; interaktivdə görünür.) Neytral BOZ panel “Düz yazdın” + “Bu, məşqdir. Nəticən dəyişmir.” + NÜMUNƏ ▶. Nümunə yalnız məşqdən sonra və ya “Davam et” basılanda açılır. Nəticə ilk cəhddir (dəyişmir) |
| 09–10 | Kömək (V2 təklifi, sahibin qərarını gözləyir) | Kömək düyməsi (basılanda rəngi dəyişmir — `Capsule`-un “seçilmiş” vəziyyəti yoxdur) | **Kodda bu tapşırıqda bu gün yalnız İpucu var** (dinləmə-yazı: `designLesson.ts:426`); İlk söz, Söz bankı və Nümunə yeni koddur. Kömək kodda aşağıdan açılan paneldir (`DesignLesson.tsx:1368-1390`), maketdəki kart görünüşü təklifdir. Kart lentin içinə, sahənin üstünə çıxır: 1 İpucu (nəticəni dəyişmir, `hintAssists:false`) → 2 İlk söz “I'm” → 3 Söz bankı (yalnız U1–U2, Q20) → 4 Nümunə + səs (narrator “I'm OK. And you?”) |
| 11 | Köməklə düz | — | “Düzgündür” + “Köməklə qeyd olundu.” (kodun mətni) |
| 12 | Dinləyə bilmirəm | “İndi dinləyə bilmirəm” | Səsli mesajın mətni balonda açılır, boz qeyd “Mətn göstərildi · dinləmə sayılmır”. Yazı adi qaydada qiymətlənir (mexanika §3.6) |

**W1-də olmayanlar (qəsdən):** “Yoxlanmadı” və “Özünü dinlə” — yazı həmişə telefonda yoxlanır, səs tanıma lazım deyil; ona görə ümumi “Yoxlanmadı ilə davam et” mətni (DesignLesson.tsx ~1279) W1-də görünmür. Neytral boz panel yalnız məşq cəhdindədir (08b). **Kod dəyişikliyi:** bugün yazı tapşırığında səhv paneli cavabı dərhal verir (`DesignLesson.tsx:1324` `answers`) və məşq cəhdi (`situRetry`) yalnız danışıq situasiyasındadır; əsas düymənin mətni qərar 6-ya görə “Yenidən cəhd et”dir. W1 üçün məşq cəhdi yeni davranışdır — sahibin təsdiqi lazımdır (mexanika §3 b.6 artıq V2 üçün bunu tələb edir).

**İnteraktiv kadr (20):** ▶-ə toxun (qərar 10) → animasiya (**simulyasiya: səs faylı çalınmır**), sürət dəyişir və səs yeni sürətlə yenidən başlayır, dinləməmiş ↑ boz qalır və “Əvvəlcə səsi dinlə.” yazılır (`DesignLesson.tsx:1336, 1346`), “İndi dinləyə bilmirəm” mətni açır, Kömək 4 pilləni göstərir (söz bankı və ilk söz sahəyə yazır), sahə böyüyür, Enter/↑ göndərir, sadə yoxlayıcı (**simulyasiya: answerBack-in kiçik oxşarı**) Əla / Bir hissə qaldı → ikinci mesaj / Bir daha baxaq (cavabsız) → Yenidən cəhd et = məşq → boz panel + nümunə verir. Sahəyə fokusda boz klaviatura bloku görünür (**simulyasiya**).

---

## (d) Bütün W1 rejimləri üçün vizual şablon sistemi

**Real saylar** (`BUTUN_640_TAPSIRIQ_XERITESI.csv`, `Yeni ekran` = W1): **154** dərs tapşırığı (brifdə 155 yazılıb; CSV-də 154-dür — S1 isə 154, brifdəki 153 deyil; ehtimal ki, bir sətir köçüb). Əlavə: POOL_VE_REVIEW-də W1 — review 133, review yazılı əkiz 176, pool 67, pool yazılı əkiz 31.

| Rejim | Say | Bölmələr | Vizual şablon (maket kadrı) |
|---|---:|---|---|
| W1.cavab Cavab yaz | 75 | U1 9, U2 13, U3 13, U4 12, U5 15, U6 13 | **A. Söhbət** — mətn balonu; şəkil varsa **C. Media balonu** (kadr 13) |
| W1.sesli Səsli mesaja yaz | 18 | U1 6, U2 7, U4 3, U5 2 | **B. Səsli mesaj** — AudioPanel kartı lentdə (qərar 10; kadr 01–12) |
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
- Balonlar, vaxt pill-i, göndərilən balonun yaşıl/qırmızı olması, balonun altındakı sətir (yoxlamadan sonra ▶ 28 px, vaxt 12 px, ✓; yoxlamadan əvvəl ✎ ilə düzəltmə), “yazır” nöqtələri, reaksiya yalnız düzdən sonra — `ChatTimeline.tsx`, `TypingDots`, `Avatar`.
- ↑ ilə göndərmək = yoxlamaq — `Field onSend` + `DesignLesson.tsx:1217`. **Diqqət:** “Yoxla” düyməsi dinləmədən əvvəl bağlıdır (`needsAudio`, `:1336`), amma `onSend` yolunda bu yoxlama yoxdur — W1 kodlaşdırılanda `Field`-ə `sendDisabled={needsAudio}` verilməlidir (maket belə çəkilib).
- ResultPanel (Əla / Düzgündür + “Köməklə qeyd olundu.” / Bir daha baxaq / Bir hissə qaldı!) — `LessonSheets.tsx`, `DesignLesson.tsx:1270-1330`.
- Sürət sırası, müddət hesabı, GlowLine — `parts.tsx` AudioBar/AudioPanel.
- “İndi dinləyə bilmirəm” — listening Capsule (`DesignLesson.tsx` cannotListen).
- Forma — `FormSheet`; şəkil — `PhotoCard`. Kömək: kodda dinləmə-yazı tapşırığında yalnız İpucu pilləsi var (`designLesson.ts:426`); İlk söz, söz bankı və Nümunə pillələri (mexanika §3.6, Q20) W1.sesli üçün yeni koddur.

### Yeni kod (təxmini iş)
1. **MessengerShell** (W1 üçün): söhbət başlığı + divar kağızı + aşağıya yapışıq composer. Lent `justify-content:flex-end` + `overflow:hidden` (inverted list kimi, scroll yox). Divar kağızı: 1 kiçik təkrarlanan şəkil (`resizeMode="repeat"`, ~3 KB) və ya bir dəfə çəkilən SVG.
2. **Çox sətirli sahə:** bugünkü `Field` tək sətirdir (`parts.tsx:297`). W1 üçün `multiline` prop (maks. 4 sətir, `onContentSizeChange`), ↑ eyni. `Field` paylaşılan elementdir (AGENTS 8) → digər ekranlarda dəyişmir, yalnız yeni prop.
3. **VoiceNote balonu:** avatar (▶) + mövcud ortaq hissələr: sürət düyməsi (`AudioBar`-dakı `slowPill`), `GlowLine` (hündürlük 28) + uzunluq/vaxt sətri. İrəliləmə göstəricisi (halqa, dolan sütunlar) yoxdur — GlowLine qaydası: “Never fills left to right” (`GlowLine.tsx:1`).
4. **Klaviatura — bütün 6 ekran üçün BİR ortaq qayda:** səhnə (W1-də: lent) kiçilir/kəsilir, mətn kiçilmir; sahə klaviaturanın üstündə oturur; qarşı tərəfin son sətri görünür qalır; klaviatura açıqkən böyük Yoxla sahənin içindəki ↑ olur (W1-də onsuz da ↑ var). Bu gün kod `KeyboardAvoidingView` + scroll işlədir (`DesignLesson.tsx:1405`, Android-də `behavior=undefined` → adjustResize-a güvənir; `:275-290` scrollToEnd). Qayda **bir dəfə**, ortaq kodda (Keyboard listener-ləri və ya Reanimated `useAnimatedKeyboard`, yeni paket yox) yazılmalıdır, hər ekran ayrıca yox (AGENTS 8). Maketdəki boz blok simulyasiyadır — **telefonda yoxlanmalıdır**.
5. **W1 üçün `isMissingPart`** (artıq “çatışmayan kod” siyahısındadır) + ikinci mesajın birinci ilə birlikdə qiymətlənməsi.
6. ResultPanel-də W1 üçün `listen=[]` (▶ balonda) və `mine` verilmir (balonda görünür) — yeni komponent yox, yalnız parametr.
7. Kömək kartı lentin içində — **yalnız yerləşmə deyil**: kodda bu tapşırıqda tək İpucu pilləsi var, qalan pillələr yeni koddur; kartın görünüşü (krem kart, narıncı nöqtələr) koddakı Kömək panelindən (bənövşəyi lampa, bənövşəyi zolaqlar, “İLK SÖZ” qutusu, “Mətnlə davam et”) fərqlidir — sahibin qərarı.

### Web CSS → RN qarşılığı (maketdəki hər web effekti)
| Maketdə (web) | RN / Expo Go qarşılığı |
|---|---|
| Üzün ətrafındakı açıq lavanda halqa (SVG `circle`, hərəkətsiz — irəliləmə deyil) | `View` `borderWidth` + `borderRadius` |
| Dalğa xətti (`base.css` `.gl`: gradient + mask) | Mövcud `GlowLine` komponenti (`react-native-svg`, kodda var) |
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
- Animasiyalar: balonun girişi (FadeInDown 320 ms — kodda var), “yazır” nöqtələri, GlowLine (kodda var), poza dəyişməsi, panelin açılması (SlideInDown — kodda var).
- “Zəif cihaz” rejimində: GlowLine öz “animasiyanı azalt” halını işlədir (kodda var), poza dəyişməsi söndürülür, balon girişi yalnız opacity. `prefers-reduced-motion` / sistem “animasiyanı azalt” eyni.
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
| Vizual keyfiyyət | 5 | 8 | Divar kağızı, səsli mesaj kartı, balonlar; avatar kəsikləri real tətbiqdə yenidən ölçülməlidir |
| Orijinallıq | 4 | 7 | Üz = ▶ və ulduz naxışı BilTalk-ındır; ümumi quruluş (balon + composer) bütün messencerlərə oxşayır — bu qəsdəndir |
| İstifadə rahatlığı | 6 | 8 | Göndər = cavab, bir əllə: sahə və ↑ aşağıdadır. Kömək yuxarıdadır (bir əllə çatmaq çətin) |
| Digər ekranlardan fərq | 3 | 8 | Mikrofon yox, söhbət başlığı və composer var; S3 ilə balon dili ortaqdır — S3-də tərəf-müqabil zolağı və mikrofon dok-u var, W1-də yox |
| Real həyat hissi | 4 | 8 | Status, “yazır”, keçmiş mesajlar, reaksiya |
| Öyrənməyə fayda | 6 | 7 | Nəticə söhbətdə görünür; mətn cavabdan sonra açılır |
| Koqnitiv yük | 6 | 7 | 1 sətir situasiya; amma lentdə daha çox element var |
| Oxunaqlılıq | 7 | 8 | İngiliscə ≥17 px, sahə 20 px |
| Kiçik ekran | 6 | 7 | 360×640-da hamısı sığır, klaviatura ilə 2 sətirdə lent 155 px — sərhəddədir; 3–4 sətirdə lentdə yalnız son mesaj qalır |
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
5. Səs çalınanda avatarın danışması (poza dəyişməsi) qalsın, yoxsa yalnız dalğa xətti?
6. Brifdə W1 = 155, CSV-də 154 (S1: 153 → 154). Hansı sətir köçüb — xəritə yoxlansın?

---

## Kodla tutuşdurma (16 dekabr 2026)

Audit maketi tətbiqin kodu ilə tutuşdurdu. Düzəldilənlər (statik kadrlar və interaktiv kadr eynidir):

| # | Nə | İndi maketdə | Koddakı mənbə |
|---|---|---|---|
| 100 | Sürət düyməsi | 40 px, ən azı 58 px en, 18 px qalın yazı, #EDE9FE üstündə #5B21B6; ▶-nin yanında, eyni sətirdə (qərar 10: üz artıq ▶ deyil) | `parts.tsx:187-189, 389-392` |
| 101 | Dalğa | GlowLine: nazik xətt, çalınanda ortası qabarır; sütun, soldan sağa dolma, irəliləmə halqası yoxdur | `GlowLine.tsx:1-3` |
| 105 | Yazı sahəsi | Ortaq `Field`: 60 px, künc 18, ağ, 1 px #E2E4EC, 44 px ↑ sahənin içində, fokusda 2 px #5B21B6 | `parts.tsx:294-306, 398, 407-408` |
| 106 | Placeholder (d4_c09) | “Sözü bura yaz...” | `DesignLesson.tsx:1217` |
| 109 | Kömək düyməsi | Basılanda dolu bənövşəyi olmur | `parts.tsx:90-95` |
| 110, 117 | Səhv paneli | “Qaydaya bax” (neytral) + “Mənə başa sal” (soft), hərəsi sətrin yarısı; kiçik düymə 38 px, ikon 17 px. Əvvəl “Qaydaya bax” səhvən çıxarılmışdı (“Dərs 4-də qayda kartı yoxdur”) — Dərs 4-ün izah kartı `d4_c04t` (“And you?”) lesson4.ts-də yoxdur, amma `withExplains` onu d4_c04-dən sonra əlavə edir (`explainCards.ts:52, :335-347`); `rules.ts` onu sonrakı tapşırıqlara (d4_c05 … d4_c12) bağlayır, `DesignLesson.tsx:1325` `onRule`-u verir; pill geri qaytarıldı (kod tutuşdurması, 16 Dek) | `explainCards.ts:52, :335-347`, `rules.ts:77-91`, `DesignLesson.tsx:1325`, `LessonSheets.tsx:63, 118`, `parts.tsx:93-94, 345, 348` |
| 111 | Səhv panelinin qısa sətri | “Halını de və “And you?” soruş.” | `lesson4.ts:123` |
| 113 | Göndərilən balon | Balonda yalnız mətn; altında sətir: ▶ 28 px (yalnız yoxlamadan sonra), vaxt 12 px #6B6F82, ✎ (əvvəl) / ✓ (sonra) #5B21B6; “!” yoxdur | `ChatTimeline.tsx:44-55, 78-79` |
| 115 | Dinləmədən göndərmə | ↑ boz qalır, “Əvvəlcə səsi dinlə.” yazılır | `DesignLesson.tsx:1216, 1336, 1346` |
| 116 | Sürətə toxunma | Səs yeni sürətlə yenidən başlayır | `DesignLesson.tsx:1134` |
| 118 | NÜMUNƏ çipi | Yazı #5B21B6, ▶ 14 px | `LessonSheets.tsx:24-30, 251` |
| 119 | “Yazır” nöqtələri | 7 px, #6B6F82 | `TaskScreens.tsx:244-259, 1152` |

**Sahibin qərarını gözləyənlər (maketdə dəyişdirilməyib):** ~~üzün ▶ düyməsi olması (102)~~ — qərar 10 ilə bağlandı (üz düymə deyil), “DƏRS 4 · YAZI” yoxsa “DİNLƏMƏ” (103), ~~bir sətirə yığılmış yuxarı hissə (104)~~ — qərar 9 ilə bağlandı (sadə mətn), “İndi dinləyə bilmirəm”in görünüşü və davranışı (107), Kömək kartının görünüşü və pillələri (108), düz paneldə mint “TƏLƏFFÜZÜ DİNLƏ” kartı (112), avatarlar (114).

**Koddan götürülə bilməyən (təxmini):**
- Sürət düyməsinin yeri (qərar 10, 16 Dek): üz-düymə çıxdı, kart tətbiqin AudioPanel-i kimidir — sətirdə avatar · ad/uzunluq · sürət · ▶, GlowLine sətrin altında (AudioPanel `GlowLine`-ı belə çəkir; AudioBar-ın “dalğa · sürət · ▶” sırası `waveHeight` verilən CallPanel-dədir).
- Üzün ətrafındakı açıq lavanda halqa hərəkətsiz bəzəkdir (irəliləmə deyil), kodda yoxdur — qərar 102 ilə birlikdə həll olunur.
- “Bir hissə qaldı!” kadrında (07) göndərilmiş birinci balonun altında ✎ çəkilib (hələ tam yoxlanmayıb); kodda yazı tapşırığı üçün bu hal yoxdur (yeni kod, §e b.5).
- Göndərilən balonun daxili boşluğu maketdə 8/16 px-dir (gələn balonlarla bir), kodda 10/18 (`ChatTimeline.tsx:75`).
- Çox sətirli sahədə ↑ aşağı sətirdə qalır — `multiline` yeni prop-dur, kodda yoxdur.

