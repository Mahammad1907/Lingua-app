# Dərs vizual konsepsiyaları (85 dərs günü)

Tarix: 17 dekabr 2026. Kod dəyişməyib. Skript: `tools/gen_ders_md.py` (ölçü) + `tools/lesson_concepts.py` (mənim təklifim).

**Oxu qaydası.** Hər dərsdə iki blok var: **ÖLÇÜLƏN** (xəritə + B-teq faylları + diskdəki şəkil adları) və **TƏKLİF** (mənim vizual kimlik təklifim, təsdiq gözləyir). Şəkil statusu: *mövcud* = diskdə fayl var; *HD qaralama* = `chatgpt/hd2` və ya `chatgpt/hereket`-də var, tətbiqə kəsilməyib; *kodla* = `DrawnScene`/`CountryMap`; *YENİ* = hələ yoxdur.

Təklifin əsasları: (1) dərsin əsas yeri xəritədəki real situasiya mətnlərindən (ölçülən dominant yer) götürülüb, uydurulmayıb; (2) yalnız Bakı şəhəri adı çəkilir, başqa ölkələrin şəhər adı yalnız U3 xəritəsində; (3) Tessa yalnız U4-dən; (4) fon dəyişikliyi tək deyil: yer, kamera, işıq, fiqur sayı, əşya və həyat situasiyası birlikdə dəyişir; (5) `cont` = hekayə davamı, yer təkrarı məntiqidir.

**Öz təklifimin zəif yeri:** hekayə davamı olan 4 cütdə (U2.d4/d4_2 otel, U2.d6/d6_2 ofis, U2.d7a/d7a_2 idman zalı, U3.d1/d1_2 klub) yer eyni qalır; fərq yalnız işıq/kamera/alt-səhnədədir. Əgər sahib bunu yetərli saymasa, ikinci dərs başqa yerə köçürülməlidir (xəritə mətni dəyişməli olacaq).

**Qonşu dərs riskinin qaydası (ölçülən, mənim qaydam):** iki dərsin ölçülən əsas yeri eyni olub hər ikisində payı ≥30% və ortaq fon və ya payı ≥30% olarsa: hər iki pay ≥50% = yüksək, əks halda orta. Əsas yer eyni, amma pay aşağıdırsa və ya yalnız fon ortaqdırsa = aşağı. Heç biri = yox.

---

## Xülasə cədvəli

| Dərs | ad | tapş. | ölçülən əsas yer (pay) | təklif əsas yer | işıq | növbəti ilə risk (ölçülən) |
|---|---|---:|---|---|---|---|
| U1.d1 | Salamlaşma və sağollaşma | 10 | kafe (3/10) | Kursun qapısı, Bakı küçəsi, səhər | səhər | yox |
| U1.d2 | Adını de | 7 | kurs/sinif (6/7) | Qeydiyyat masası və ad kartları (kursun foyesi) | gün | aşağı |
| U1.d3 | Adını soruş | 10 | ziyafət/ad günü (5/10) | Tanışlıq gecəsi, ad soruşma | axşam | aşağı |
| U1.d4 | Necəsən? | 9 | kurs/sinif (5/9) | Sinifdə cütlük işi: Necəsən? | gün | aşağı |
| U1.d5 | Təşəkkür və xahiş | 10 | kafe (3/10) | Kafe masası, günorta, təşəkkür/xahiş | günorta | aşağı |
| U1.d6 | Bağışlayın, üzr | 10 | otel/resepsiya (3/10) | Küçə kəsişməsi, buludlu, üzr istəmək | buludlu | aşağı |
| U1.d7 | Başa düşmürəm | 8 | kafe (2/8) | Səs-küylü kafe, axşam, başa düşmürəm | axşam | aşağı |
| U1.d8 | Bölmə söhbəti | 11 | ziyafət/ad günü (10/11) | Bölmənin qapanış ziyafəti | axşam→gecə | yox |
| U1.exam | Bölmə 1 imtahanı | 14 | kafe (5/14) | İmtahan günü: səhər kurs | səhərdən axşama | aşağı |
| U2.d1a | Rəqəmlər 0–5 | 8 | otel/resepsiya (3/8) | Otel lobisi və lift (mərtəbə, otaq nömrəsi) | gün | yox |
| U2.d1b | Rəqəmlər 6–10 | 8 | avtobus/dayanacaq (8/8) | Bakı avtobus dayanacağı, səhər | səhər | yox |
| U2.d2 | Telefon nömrəsi | 4 | kurs/sinif (4/4) | Kurs masası, nömrə mübadiləsi (vizit kartı) | gün | yüksək (təklif: hekayə davamı) |
| U2.d2_2 | Nömrəni yoxla | 6 | kurs/sinif (6/6) | Telefon: nömrəni yoxla, axşam evdə | axşam | orta |
| U2.d3a | Hərflər 1: adın və ilk hərflər | 6 | kurs/sinif (2/6) | Lövhə və əlifba kartları, səhər | səhər | orta |
| U2.d3b | Hərflər 2: USA, GPS, CD, BMW | 6 | kurs/sinif (1/6) | Hava limanı: qapılar və tablo (USA, GPS) | parlaq gün | yox |
| U2.d3c | Hərflər 3: OK, HD, QR | 6 | hava limanı (3/6) | Bilet kassası və növbə (OK, HD, QR) | günorta | yox |
| U2.d4 | Hərf-hərf de | 4 | otel/resepsiya (2/4) | Gecə resepsiya, şəhər adını hərf-hərf | gecə | yüksək (təklif: hekayə davamı) |
| U2.d4_2 | Hərf-hərf xahiş et | 7 | otel/resepsiya (4/7) | Səhər lobi, hərf-hərf xahiş | səhər | yox |
| U2.d5 | Ad və soyad | 6 | kurs/sinif (4/6) | Qeydiyyat masası: ad və soyad | gün | yüksək |
| U2.d5_2 | Mr. və Ms. | 6 | kurs/sinif (3/6) | Müəllim masası: Mr./Ms. | günorta | yox |
| U2.d6 | E-poçt | 5 | ofis (4/5) | Ofis masası: e-poçt | parlaq ofis işığı | yüksək (təklif: hekayə davamı) |
| U2.d6_2 | E-poçt ünvanı | 7 | ofis (5/7) | Gec işləmək: e-poçt ünvanı | axşam | yox |
| U2.d7a | Rəqəmlər 11–20 | 6 | otaq/rəf/dolab (3/6) | Soyunma otağı, dolab nömrələri 11–20 | daxili | aşağı (təklif: hekayə davamı) |
| U2.d7a_2 | Zalda rəqəmlər və yaş | 9 | idman zalı (4/9) | Məşq zalı: matlar, çəkilər, yaş sualı | parlaq | orta |
| U2.d7b | Yaşını de | 6 | idman zalı (3/6) | Ad günü kafe masası: şamlar (yaş) | axşam | yox |
| U2.d8 | Bölmə söhbəti: qeydiyyat | 12 | ziyafət/ad günü (6/12) | Dil kursuna qeydiyyat, səhər | səhər | yox |
| U2.exam | Bölmə 2 imtahanı | 15 | kurs/sinif (5/15) | İmtahan günü: hava limanı → otel → zal | gün→axşam | yox |
| U3.d1 | Haradansan? | 5 | dil klubu (5/5) | Dil klubu, divar xəritəsi və bayraqlar, səhər | səhər | yüksək (təklif: hekayə davamı) |
| U3.d1_2 | Haradansan? | 6 | dil klubu (6/6) | Klub masası: açıqca və ad kartları, axşam | axşam | yox |
| U3.d2a | Ölkələr | 6 | hostel (3/6) | Hostel ümumi otağı, axşam, bayraq oyunu | axşam | yox |
| U3.d2a_2 | Ölkələr | 7 | kurs/sinif (2/7) | Hava limanı gəliş zalı, gün | parlaq | aşağı |
| U3.d2b | Ölkələr | 8 | dil klubu (3/8) | Ölkələr xəritəsi stendi (CountryMap) | günorta | yox |
| U3.d3a | Millət | 6 | hostel (3/6) | Hostel qəbulu, pasport | gün | yüksək |
| U3.d3a_2 | Millət | 8 | hostel (5/8) | Millət kartları masası, axşam | axşam | orta |
| U3.d3b | Millət | 7 | hostel (3/7) | Hostel yataq otağı və koridor, gecə | gecə | orta |
| U3.d4 | Sən [ölkə]-dansan? | 5 | hostel (4/5) | Qatar vaqonu: Sən ... -dansan? | gün | yüksək |
| U3.d4_2 | Sən [ölkə]-dansan? | 6 | hostel (4/6) | Hostel ümumi mətbəx, gecə söhbəti | gecə | aşağı |
| U3.d5a | O haradandır? | 7 | dil klubu (1/7) | Videozəng: o haradandır? gec axşam | axşam | yox |
| U3.d5b | O haradandır? | 5 | hostel (3/5) | Hostel mətbəxi, bayraq maqnitləri | səhər | yox |
| U3.d5b_2 | O haradandır? | 5 | dil klubu (2/5) | Klub: pasport və ad kartı, gün | gün | yox |
| U3.d6 | Harada yaşayırsan? | 5 | kafe (3/5) | Klub yanı kafe: Harada yaşayırsan? | günorta | aşağı |
| U3.d6_2 | Harada yaşayırsan? | 5 | avtobus/dayanacaq (2/5) | Tur avtobusu, Bakı | gün | yox |
| U3.d7 | Dillər | 4 | dil klubu (4/4) | Dil mübadiləsi masası: Dillər | axşam | orta |
| U3.d7_2 | Dillər | 7 | dil klubu (3/7) | Onlayn dil dərsi, zəng | axşam | yox |
| U3.d8 | Dil klubu | 12 | ziyafət/ad günü (6/12) | Dil klubu gecəsi: bütün ölkələr | axşam | aşağı |
| U3.exam | Bölmə 3 imtahanı | 13 | dil klubu (5/13) | İmtahan: hostel qəbulu | gün→axşam | yox |
| U4.d1 | Bu kimdir? | 5 | ziyafət/ad günü (2/5) | Tessa evə gəlir, qapı və giriş | gün | aşağı |
| U4.d1_2 | Bu kimdir? | 6 | ev/mətbəx (2/6) | Ev mətbəxində şəkil tanışlığı | səhər | yox |
| U4.d2a | Ailə | 6 | kurs/sinif (1/6) | Telefon qalereyası: ailə şəkilləri, axşam | axşam | aşağı |
| U4.d2a_2 | Ailə | 7 | kurs/sinif (4/7) | Sinif divarında ailə şəkilləri | gün | yox |
| U4.d2b | Ailə | 7 | ev/mətbəx (3/7) | Qonaq otağı: albom vərəqləmək | axşam | yox |
| U4.d3 | his və her | 4 | masa/qapı (1/4) | his/her: soyuducuda şəkil, ev masası | səhər | aşağı |
| U4.d3_2 | his və her | 5 | ev/mətbəx (3/5) | Divan və foto çərçivələri | axşam | yox |
| U4.d4 | Bu sənin anandır? | 5 | kurs/sinif (2/5) | Bu sənin anandır? Kursda dost telefon şəkli | gün | yox |
| U4.d4_2 | Bu sənin anandır? | 6 | otaq/rəf/dolab (1/6) | Albom səhifələri: ana, ata, baba | axşam | yox |
| U4.d5 | Qardaşın var? | 5 | küçə/metro/park (1/5) | Park yolu: qardaş, bacı, uşaq arabası | gün | yox |
| U4.d5_2 | Qardaşın var? | 6 | kurs/sinif (2/6) | Kafe: qardaş/bacı sualı, günorta | günorta | yox |
| U4.d6 | Neçə yaşındadır? | 6 | ziyafət/ad günü (4/6) | Ad günü: Neçə yaşındadır? tort və şamlar | axşam | yüksək (təklif: hekayə davamı) |
| U4.d6_2 | Neçə yaşındadır? | 7 | ziyafət/ad günü (6/7) | Babanın ad günü evdə: tort mətbəx masasında | axşam→gecə | yox |
| U4.d7 | Peşə | 4 | ev/mətbəx (1/4) | Peşə: iş yeri (ofis, iş əşyaları) | parlaq gün | yox |
| U4.d7_2 | Peşə | 5 | kurs/sinif (2/5) | Peşə söhbəti: kafe, ofisiant və müəllim | günorta | yox |
| U4.d8 | Ailə söhbəti | 12 | otaq/rəf/dolab (5/12) | Ailə söhbəti: video zəng və qonaq otağı | axşam | yox |
| U4.exam | Bölmə 4 imtahanı | 14 | ev/mətbəx (2/14) | İmtahan: qonaqlıq, qapıdan otağa | gün→axşam | aşağı |
| U5.d1 | Bu nədir? | 7 | ev/mətbəx (2/7) | Masanın üstü: açar, çanta, qələm (Bu nədir?), yaxın | gün | aşağı |
| U5.d1_2 | Bu nədir? | 8 | masa/qapı (2/8) | Kitab və əşya rəfi | gün | aşağı |
| U5.d2 | Bu sənindir? | 8 | masa/qapı (4/8) | Kafe masasında itmiş əşya: çətir, stəkan, noutbuk | günorta | yox |
| U5.d3 | Telefonum haradadır? | 7 | otaq/rəf/dolab (3/7) | İloranın otağı: Telefonum haradadır? | axşam | aşağı (təklif: hekayə davamı) |
| U5.d3_2 | Telefonum haradadır? | 7 | kafe (1/7) | Mətbəx variantı: yerləşdirmə, çanta | səhər | aşağı |
| U5.d4 | Açarlarım haradadır? | 8 | ev/mətbəx (5/8) | Giriş dəhlizi: Açarlarım haradadır? ayaqqabı, çanta | səhər tələsik | aşağı |
| U5.d4_2 | Açarlarım haradadır? | 7 | masa/qapı (1/7) | Yataq otağı variantı: açar axtarışı | axşam | yox |
| U5.d5 | Hansı rəngdədir? | 7 | kafe (6/7) | Mağaza/ev rəfi: Hansı rəngdədir? | gün | yüksək |
| U5.d5_2 | Hansı rəngdədir? | 8 | kafe (4/8) | Kafe: rəng sualı, günorta | günorta | aşağı |
| U5.d6 | Bir qələm olar? | 8 | ev/mətbəx (2/8) | Kurs masası: Bir qələm olar? qələm, kitab, şarj | səhər | yox |
| U5.d7 | Çətirin məndədir! | 8 | xəritə (2/8) | Şəhər xəritəsi, yağış: Çətirin məndədir! | yağışlı | yox |
| U5.d8 | Bölmə söhbəti | 11 | kafe (2/11) | Bölmə sonu: kafe və qayıdış | günorta→axşam | aşağı |
| U5.exam | Bölmə 5 imtahanı | 14 | kafe (5/14) | İtmiş əşyalar masası | gün | yox |
| U6.d1 | Çay, yoxsa qəhvə? | 7 | masa/qapı (1/7) | Ev mətbəxi səhər: Çay, yoxsa qəhvə? | səhər | aşağı |
| U6.d2 | Qəhvə sevirəm | 6 | ev/mətbəx (2/6) | Qonaq otağı divanı: qəhvə sevirəm, axşam | axşam | yox |
| U6.d3 | Bazarda | 8 | mağaza/bazar/kassa (5/8) | Bazar: meyvə və sifariş, günorta | gün | yox |
| U6.d4 | Acmışam | 7 | ev/mətbəx (3/7) | Soyuducu işığı, gec axşam: Acmışam | gecə | aşağı |
| U6.d5 | Kafedə | 9 | kafe (5/9) | Kafedə sifariş: kassa və masa | günorta | yox |
| U6.d6 | Çox dadlıdır! | 8 | ev/mətbəx (2/8) | Nənənin mətbəxi: Çox dadlıdır! nahar masası | günorta | aşağı |
| U6.d7 | Ən sevdiyin yemək | 8 | ev/mətbəx (1/8) | Ən sevdiyin yemək: çat və yemək şəkilləri | axşam | yox |
| U6.d8 | Bölmə söhbəti | 11 | kafe (5/11) | Bölmə sonu: kafe və kassa | axşam | orta |
| U6.exam | Bölmə 6 imtahanı | 15 | kafe (5/15) | Nahar fasiləsi: ofis mətbəxi, kofe, tort | gün | — |


## Bölmə 1

### U1.d1: Salamlaşma və sağollaşma (10 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 9 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kafe 3, kurs/sinif 2; rəqəmsal/yeri tanınmayan 5
- B fonları: bg_cafe_table ×1. Üzlər: ilora 5, glasses 1, lamir 1.
- Açılış: `d1_c03` (yungul, W1.sesli, ilora_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kursun qapısı, Bakı küçəsi, səhər** (`kurs`). Alt-səhnələr: Kafenin çıxışı, vidalaşma (`kafe`); Axşam evdə telefon çatı (`çat`).
- İşıq / gün vaxtı: səhər, soyuq-mavi. Kamera qarışığı: açılış orta; qapıda yaxın; çat. Əsas əşyalar: çanta, telefon.
- Şəkil örtüyü: mövcud: bg_course_morning, bg_cafe_table, ilora_bye, ilora_talk, phone; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs:** yoxdur (kursun ilk dərsi).

**Növbəti dərs (U1.d2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ kurs/sinif); üz oxşarlığı 14%. Təklif: əsas yer fərqlidir (kurs ↔ foye); işıq səhər ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U1.d2: Adını de (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 6 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 6, ziyafət/ad günü 1; rəqəmsal/yeri tanınmayan 0
- B fonları: bg_party_room ×1. Üzlər: lamir 2, tessa 1, cafeman 1, curly 1.
- Açılış: `d2_c08` (yungul, S1.ozun, lamir_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Qeydiyyat masası və ad kartları (kursun foyesi)** (`foye`). Alt-səhnələr: Sinif dairəsi, oturaq (`kurs`); Tanışlıq gecəsinin qapısı (axşam, qısa) (`party`).
- İşıq / gün vaxtı: gün, parlaq. Kamera qarışığı: açılış yaxın (ad kartı); orta; geniş sinif. Əsas əşyalar: ad kartı, palto.
- Şəkil örtüyü: mövcud: bg_course_morning, lamir_talk; HD qaralama: —; kodla: —; **YENİ**: name_badge, coat.

**Əvvəlki dərs (U1.d1) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ kurs/sinif); üz oxşarlığı 14%. Təklif: əsas yer fərqlidir (kurs ↔ foye); işıq səhər ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U1.d3) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ ziyafət/ad günü); ortaq fon: bg_party_room; üz oxşarlığı 43%. Təklif: əsas yer fərqlidir (foye ↔ party); işıq gün ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U1.d3: Adını soruş (10 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 8 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ziyafət/ad günü 5, kurs/sinif 3; rəqəmsal/yeri tanınmayan 2
- B fonları: bg_party_room ×2. Üzlər: glasses 4, cafeman 3, ilora 3, lamir 2.
- Açılış: `d3_c02` (yungul, R1.kime, fiqur yox). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Tanışlıq gecəsi, ad soruşma** (`party`). Alt-səhnələr: Büfe/çay masasında yaxın plan (`mətbəx`); Gecə çatı (`çat`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış geniş; orta cütlük; yaxın büfe. Əsas əşyalar: ad kartı, çay.
- Şəkil örtüyü: mövcud: bg_party_room, bg_kitchen_table, glasses_talk, cafeman_talk, tea_cup; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U1.d2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ ziyafət/ad günü); ortaq fon: bg_party_room; üz oxşarlığı 43%. Təklif: əsas yer fərqlidir (foye ↔ party); işıq gün ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U1.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ kurs/sinif); ortaq fon: bg_party_room; üz oxşarlığı 57%. Təklif: əsas yer fərqlidir (party ↔ kurs); işıq axşam ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U1.d4: Necəsən? (9 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 7 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 5, ziyafət/ad günü 1, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 2
- B fonları: bg_party_room ×1, bg_course_morning ×1. Üzlər: ilora 4, bun 3, cafeman 2, lamir 2.
- Açılış: `d4_c02` (sahne, R1.kime, glasses_talk|curly_neutral|cafeman_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Sinifdə cütlük işi: Necəsən?** (`kurs`). Alt-səhnələr: Ev səhəri, qəhvə-çay (`mətbəx`); Qısa mesaj (`çat`).
- İşıq / gün vaxtı: gün, neytral. Kamera qarışığı: açılış orta; yaxın; orta. Əsas əşyalar: qeyd vərəqi, fincan.
- Şəkil örtüyü: mövcud: bg_course_morning, ilora_talk, bun_talk, note_folded, tea_cup; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U1.d3) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ kurs/sinif); ortaq fon: bg_party_room; üz oxşarlığı 57%. Təklif: əsas yer fərqlidir (party ↔ kurs); işıq axşam ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U1.d5) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ kafe); ortaq fon: bg_course_morning; üz oxşarlığı 62%. Təklif: əsas yer fərqlidir (kurs ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U1.d5: Təşəkkür və xahiş (10 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 5 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kafe 3, kurs/sinif 2, ev/mətbəx 1, masa/qapı 1; rəqəmsal/yeri tanınmayan 2
- B fonları: bg_cafe_table ×3, bg_course_morning ×2. Üzlər: lamir 6, glasses 4, cafeman 4, ilora 2.
- Açılış: `d5_c02` (sahne, L1.tap, lamir_bye|glasses_talk|cafeman_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kafe masası, günorta, təşəkkür/xahiş** (`kafe`). Alt-səhnələr: Kassada çay sifarişi (`kassa`); Kurs masasında kitab uzatma (`kurs`).
- İşıq / gün vaxtı: günorta, isti-sarı. Kamera qarışığı: açılış orta; yaxın əşya; orta. Əsas əşyalar: çay, kitab, telefon.
- Şəkil örtüyü: mövcud: bg_cafe_table, bg_course_morning, cafeman_talk, tea_cup, phone; HD qaralama: —; kodla: —; **YENİ**: book.

**Əvvəlki dərs (U1.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ kafe); ortaq fon: bg_course_morning; üz oxşarlığı 62%. Təklif: əsas yer fərqlidir (kurs ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U1.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ otel/resepsiya); ortaq fon: bg_cafe_table, bg_course_morning; üz oxşarlığı 88%. Təklif: əsas yer fərqlidir (kafe ↔ küçə); işıq günorta ↔ buludlu. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U1.d6: Bağışlayın, üzr (10 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 5 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: otel/resepsiya 3, kafe 2, kurs/sinif 1, küçə/metro/park 1; rəqəmsal/yeri tanınmayan 3
- B fonları: bg_course_morning ×1, new:bg_street ×1, bg_cafe_table ×1, new:bg_hotel ×1. Üzlər: ilora 4, cafeman 4, pose 3, lamir 2.
- Açılış: `d6_c02` (sahne, L1.kime, ilora_thanks|lamir_talk|tessa_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Küçə kəsişməsi, buludlu, üzr istəmək** (`küçə`). Alt-səhnələr: Otel qəbulu (`otel`); Yıxılan stəkan (`kafe`).
- İşıq / gün vaxtı: buludlu, boz-mavi. Kamera qarışığı: açılış geniş; orta; yaxın. Əsas əşyalar: qələm, kitab, stəkan.
- Şəkil örtüyü: mövcud: bg_cafe_table, curly_neutral; HD qaralama: 16-Hotel.png; kodla: —; **YENİ**: bg_street, pen.

**Əvvəlki dərs (U1.d5) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ otel/resepsiya); ortaq fon: bg_cafe_table, bg_course_morning; üz oxşarlığı 88%. Təklif: əsas yer fərqlidir (kafe ↔ küçə); işıq günorta ↔ buludlu. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U1.d7) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otel/resepsiya ↔ kafe); ortaq fon: bg_cafe_table; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (küçə ↔ kafe); işıq buludlu ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U1.d7: Başa düşmürəm (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 5 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: kafe 2, ziyafət/ad günü 1, kurs/sinif 1; rəqəmsal/yeri tanınmayan 4
- B fonları: bg_cafe_table ×1, bg_party_room ×1. Üzlər: lamir 8, glasses 2, cafeman 2, ilora 1.
- Açılış: `d7_c02` (sahne, L1.tap, ilora_talk|glasses_talk|cafeman_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Səs-küylü kafe, axşam, başa düşmürəm** (`kafe`). Alt-səhnələr: Telefonda zəif səs (`çat`); Qonaq sualı (`party`).
- İşıq / gün vaxtı: axşam, narıncı. Kamera qarışığı: açılış yaxın (qulaq); orta; çat. Əsas əşyalar: telefon, menyu.
- Şəkil örtüyü: mövcud: bg_cafe_table, lamir_puzzled, phone; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U1.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otel/resepsiya ↔ kafe); ortaq fon: bg_cafe_table; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (küçə ↔ kafe); işıq buludlu ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U1.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ ziyafət/ad günü); ortaq fon: bg_party_room; üz oxşarlığı 57%. Təklif: əsas yer fərqlidir (kafe ↔ party); işıq axşam ↔ axşam→gecə. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U1.d8: Bölmə söhbəti (11 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 8 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ziyafət/ad günü 10; rəqəmsal/yeri tanınmayan 1
- B fonları: bg_party_room ×3. Üzlər: ilora 4, tessa 3, lamir 3, cafeman 2.
- Açılış: `d8_c03` (sahne, L1.tap, lamir_thanks|tessa_bye|cafeman_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Bölmənin qapanış ziyafəti** (`party`). Alt-səhnələr: Çay masası (`mətbəx`); Qapıda vidalaşma (`foye`).
- İşıq / gün vaxtı: axşam→gecə. Kamera qarışığı: açılış geniş; orta; yaxın vidalaşma. Əsas əşyalar: çay, palto, ad kartı.
- Şəkil örtüyü: mövcud: bg_party_room, tessa_bye, ilora_talk, tea_cup; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U1.d7) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ ziyafət/ad günü); ortaq fon: bg_party_room; üz oxşarlığı 57%. Təklif: əsas yer fərqlidir (kafe ↔ party); işıq axşam ↔ axşam→gecə. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U1.exam) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ kafe); üz oxşarlığı 88%. Təklif: əsas yer fərqlidir (party ↔ kurs); işıq axşam→gecə ↔ səhərdən axşama. Risk (ölçülən): yox. Düzəliş: —

### U1.exam: Bölmə 1 imtahanı (14 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 7 / yüngül 7 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: kafe 5, kurs/sinif 4, küçə/metro/park 2; rəqəmsal/yeri tanınmayan 3
- B fonları: bg_course_morning ×2, bg_cafe_table ×2, new:bg_street ×1, new:bg_office ×1. Üzlər: glasses 7, cafeman 4, ilora 4, lamir 3.
- Açılış: `u1x_c02` (sahne, L1.tap, lamir_thanks|glasses_talk|cafeman_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **İmtahan günü: səhər kurs** (`kurs`). Alt-səhnələr: Günorta kafe (`kafe`); Axşam küçə (`küçə`); İş müsahibəsi (`ofis`).
- İşıq / gün vaxtı: səhərdən axşama. Kamera qarışığı: hər sətir başqa plan. Əsas əşyalar: iş əşyaları, çay.
- Şəkil örtüyü: mövcud: bg_course_morning, bg_cafe_table; HD qaralama: —; kodla: —; **YENİ**: bg_street, bg_office.

**Əvvəlki dərs (U1.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ kafe); üz oxşarlığı 88%. Təklif: əsas yer fərqlidir (party ↔ kurs); işıq axşam→gecə ↔ səhərdən axşama. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.d1a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ otel/resepsiya); ortaq fon: bg_cafe_table; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (kurs ↔ otel); işıq səhərdən axşama ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.


## Bölmə 2

### U2.d1a: Rəqəmlər 0–5 (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 3 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: otel/resepsiya 3, kafe 2, otaq/rəf/dolab 1, kurs/sinif 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_hotel ×2, bg_cafe_table ×1, new:bg_gym ×1. Üzlər: glasses 3, ilora 2, cafeman 1, lamir 1.
- Açılış: `u2d1a_c03` (sahne, S1.novbe, glasses_talk|cafeman_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Otel lobisi və lift (mərtəbə, otaq nömrəsi)** (`otel`). Alt-səhnələr: Sifariş sayı: 2 fincan (`kafe`); Dolab nömrəsi (`gym`).
- İşıq / gün vaxtı: gün, daxili. Kamera qarışığı: açılış orta; lift paneli yaxın. Əsas əşyalar: açar, lift paneli.
- Şəkil örtüyü: mövcud: bg_cafe_table, keys; HD qaralama: 16-Hotel.png; kodla: —; **YENİ**: lift_panel.

**Əvvəlki dərs (U1.exam) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ otel/resepsiya); ortaq fon: bg_cafe_table; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (kurs ↔ otel); işıq səhərdən axşama ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U2.d1b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otel/resepsiya ↔ avtobus/dayanacaq); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (otel ↔ dayanacaq); işıq gün ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

### U2.d1b: Rəqəmlər 6–10 (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 4 / şəkilsiz 1. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: avtobus/dayanacaq 8; rəqəmsal/yeri tanınmayan 0
- B fonları: new:bg_bus_stop ×2. Üzlər: lamir 2, tessa 2, ilora 1, glasses 1.
- Açılış: `u2d1b_c05` (sahne, L1.tap, lamir_talk). Orta/yüksək risk tapşırığı: 2.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Bakı avtobus dayanacağı, səhər** (`dayanacaq`). Alt-səhnələr: Bilet kassası (`kassa`); Avtobusda yer nömrəsi (`küçə`).
- İşıq / gün vaxtı: səhər, soyuq. Kamera qarışığı: açılış geniş; orta; bilet yaxın. Əsas əşyalar: bilet, avtobus.
- Şəkil örtüyü: mövcud: —; HD qaralama: 17-Bus-stop.png; kodla: —; **YENİ**: ticket, bus.

**Əvvəlki dərs (U2.d1a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otel/resepsiya ↔ avtobus/dayanacaq); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (otel ↔ dayanacaq); işıq gün ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.d2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (avtobus/dayanacaq ↔ kurs/sinif); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (dayanacaq ↔ kurs); işıq səhər ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U2.d2: Telefon nömrəsi (4 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 2 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 4; rəqəmsal/yeri tanınmayan 0
- B fonları: bg_course_morning ×1. Üzlər: curly 1, cafeman 1.
- Açılış: `u2d2_c03` (sahne, L1.tap, curly_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kurs masası, nömrə mübadiləsi (vizit kartı)** (`kurs`). Alt-səhnələr: Yan masada telefon (`kafe`); Nömrə çatı (`çat`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: açılış yaxın (kart+telefon); orta. Əsas əşyalar: vizit kartı, telefon.
- Şəkil örtüyü: mövcud: bg_course_morning, business_card, phone, curly_talk; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U2.d1b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (avtobus/dayanacaq ↔ kurs/sinif); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (dayanacaq ↔ kurs); işıq səhər ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.d2_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 4/4 tapşırıq, qonşuda 6/6); ortaq fon: bg_course_morning; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (kurs ↔ çat); işıq gün ↔ axşam. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

### U2.d2_2: Nömrəni yoxla (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 5 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 6; rəqəmsal/yeri tanınmayan 0
- B fonları: bg_course_morning ×1. Üzlər: lamir 2, ilora 1, curly 1, cafeman 1.
- Açılış: `u2d2_c16` (sahne, L1.tap, ilora_talk|lamir_talk|curly_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Telefon: nömrəni yoxla, axşam evdə** (`çat`). Alt-səhnələr: Lövhədə nömrə (`kurs`); Küçədə zəng (`küçə`).
- İşıq / gün vaxtı: axşam, mavi ekran işığı. Kamera qarışığı: çat və yaxın. Əsas əşyalar: telefon.
- Şəkil örtüyü: mövcud: phone, ilora_talk; HD qaralama: —; kodla: —; **YENİ**: —.
- Hekayə davamı (`cont`): əvvəlki dərslə eyni yer məntiqlidir.

**Əvvəlki dərs (U2.d2) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 4/4 tapşırıq, qonşuda 6/6); ortaq fon: bg_course_morning; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (kurs ↔ çat); işıq gün ↔ axşam. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U2.d3a) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 6/6 tapşırıq, qonşuda 2/6); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (çat ↔ kurs); işıq axşam ↔ səhər. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

### U2.d3a: Hərflər 1: adın və ilk hərflər (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 3 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 2, otel/resepsiya 1, hava limanı 1, qatar 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_airport ×1, new:bg_train ×1. Üzlər: glasses 3, tessa 1.
- Açılış: `u2d3a_c02` (yungul, W1.cavab, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Lövhə və əlifba kartları, səhər** (`kurs`). Alt-səhnələr: Qatar bileti hərfləri (`qatar`); Tablo (`hava`).
- İşıq / gün vaxtı: səhər. Kamera qarışığı: açılış orta; yaxın kart; geniş lövhə. Əsas əşyalar: əlifba kartı, bilet.
- Şəkil örtüyü: mövcud: bg_course_morning; HD qaralama: 18-Train.png; kodla: —; **YENİ**: alphabet_cards.

**Əvvəlki dərs (U2.d2_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 6/6 tapşırıq, qonşuda 2/6); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (çat ↔ kurs); işıq axşam ↔ səhər. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U2.d3b) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 2/6 tapşırıq, qonşuda 1/6); ortaq fon: new:bg_airport; üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (kurs ↔ hava); işıq səhər ↔ parlaq gün. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

### U2.d3b: Hərflər 2: USA, GPS, CD, BMW (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 3 / şəkilsiz 2. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 1, hava limanı 1, avtobus/dayanacaq 1, ofis 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_airport ×1. Üzlər: glasses 3, cafeman 1.
- Açılış: `u2d3b_c03` (yungul, S1.novbe, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Hava limanı: qapılar və tablo (USA, GPS)** (`hava`). Alt-səhnələr: Parkinq və mühafizə (BMW) (`ofis`); Avtobus nişanı (`dayanacaq`).
- İşıq / gün vaxtı: parlaq gün. Kamera qarışığı: açılış geniş; orta; yaxın tablo. Əsas əşyalar: tablo, bilet.
- Şəkil örtüyü: mövcud: glasses_talk; HD qaralama: 19-Airport.png; kodla: —; **YENİ**: door.

**Əvvəlki dərs (U2.d3a) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 2/6 tapşırıq, qonşuda 1/6); ortaq fon: new:bg_airport; üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (kurs ↔ hava); işıq səhər ↔ parlaq gün. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U2.d3c) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ hava limanı); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (hava ↔ kassa); işıq parlaq gün ↔ günorta. Risk (ölçülən): yox. Düzəliş: —

### U2.d3c: Hərflər 3: OK, HD, QR (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 3 / şəkilsiz 2. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: hava limanı 3, kurs/sinif 2, mağaza/bazar/kassa 1; rəqəmsal/yeri tanınmayan 0
- B fonları: new:bg_cafe_counter ×1. Üzlər: glasses 3, tessa 1, bun 1, cafeman 1.
- Açılış: `u2d3c_c03` (yungul, S1.novbe, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Bilet kassası və növbə (OK, HD, QR)** (`kassa`). Alt-səhnələr: Qeydiyyat (`hava`); Qısa hərf oyunu (`kurs`).
- İşıq / gün vaxtı: günorta. Kamera qarışığı: açılış yaxın (şüşə arxası); orta növbə. Əsas əşyalar: QR kart, bilet.
- Şəkil örtüyü: mövcud: bun_neutral, cafeman_neutral; HD qaralama: —; kodla: —; **YENİ**: bg_cafe_counter, ticket.

**Əvvəlki dərs (U2.d3b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ hava limanı); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (hava ↔ kassa); işıq parlaq gün ↔ günorta. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (hava limanı ↔ otel/resepsiya); üz oxşarlığı 20%. Təklif: əsas yer fərqlidir (kassa ↔ otel); işıq günorta ↔ gecə. Risk (ölçülən): yox. Düzəliş: —

### U2.d4: Hərf-hərf de (4 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 3 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: otel/resepsiya 2, hava limanı 1, ziyafət/ad günü 1; rəqəmsal/yeri tanınmayan 0
- B fonları: yoxdur. Üzlər: bun 2, ilora 1.
- Açılış: `u2d4_c07` (yungul, W1.sesli, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Gecə resepsiya, şəhər adını hərf-hərf** (`otel`). Alt-səhnələr: Gec gələn qonaq (`hava`); Kart masası (`party`).
- İşıq / gün vaxtı: gecə, isti lampa. Kamera qarışığı: açılış yaxın; orta. Əsas əşyalar: pasport, açar.
- Şəkil örtüyü: mövcud: bun_talk, keys; HD qaralama: 16-Hotel.png; kodla: —; **YENİ**: passport.

**Əvvəlki dərs (U2.d3c) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (hava limanı ↔ otel/resepsiya); üz oxşarlığı 20%. Təklif: əsas yer fərqlidir (kassa ↔ otel); işıq günorta ↔ gecə. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.d4_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (otel/resepsiya: 2/4 tapşırıq, qonşuda 4/7); üz oxşarlığı 50%. Təklif: əsas yer eynidir, amma hekayə davamıdır (otel): işıq/kamera fərqləndirilir (gecə → səhər); işıq gecə ↔ səhər. Risk (ölçülən): yüksək. Düzəliş: Hekayə davamı kimi saxla; kəsik, işıq və açılış planını dəyiş.

### U2.d4_2: Hərf-hərf xahiş et (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 5 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: otel/resepsiya 4, kurs/sinif 1, ziyafət/ad günü 1, qeydiyyat masası 1; rəqəmsal/yeri tanınmayan 0
- B fonları: bg_course_morning ×1. Üzlər: bun 5, ilora 1, tessa 1, lamir 1.
- Açılış: `u2d4_c16` (sahne, R1.kime, lamir_talk|ilora_talk|tessa_talk|bun_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Səhər lobi, hərf-hərf xahiş** (`otel`). Alt-səhnələr: Qeydiyyat masası (`foye`); Qısa mini söhbət (`kurs`).
- İşıq / gün vaxtı: səhər, parlaq. Kamera qarışığı: açılış geniş; orta; yaxın. Əsas əşyalar: açar, çay.
- Şəkil örtüyü: mövcud: bun_talk, lamir_talk, tea_cup; HD qaralama: 16-Hotel.png; kodla: —; **YENİ**: —.
- Hekayə davamı (`cont`): əvvəlki dərslə eyni yer məntiqlidir.

**Əvvəlki dərs (U2.d4) ilə müqayisə.** Ölçülən: əsas yer eynidir (otel/resepsiya: 2/4 tapşırıq, qonşuda 4/7); üz oxşarlığı 50%. Təklif: əsas yer eynidir, amma hekayə davamıdır (otel): işıq/kamera fərqləndirilir (gecə → səhər); işıq gecə ↔ səhər. Risk (ölçülən): yüksək. Düzəliş: Hekayə davamı kimi saxla; kəsik, işıq və açılış planını dəyiş.

**Növbəti dərs (U2.d5) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otel/resepsiya ↔ kurs/sinif); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (otel ↔ foye); işıq səhər ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U2.d5: Ad və soyad (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 3 / şəkilsiz 3. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 4, qeydiyyat masası 2; rəqəmsal/yeri tanınmayan 0
- B fonları: yoxdur. Üzlər: glasses 2.
- Açılış: `u2d5_c03` (sekilsiz, R1.hara, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Qeydiyyat masası: ad və soyad** (`foye`). Alt-səhnələr: Forma doldurma (`kurs`); Ad yazma (`çat`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: açılış yaxın (forma); orta. Əsas əşyalar: forma, ad kartı.
- Şəkil örtüyü: mövcud: bg_course_morning, glasses_talk; HD qaralama: —; kodla: —; **YENİ**: name_badge.

**Əvvəlki dərs (U2.d4_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otel/resepsiya ↔ kurs/sinif); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (otel ↔ foye); işıq səhər ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.d5_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 4/6 tapşırıq, qonşuda 3/6); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (foye ↔ kurs); işıq gün ↔ günorta. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

### U2.d5_2: Mr. və Ms. (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 2.
- Xəritə mətnindən yerlər: kurs/sinif 3, ofis 1, qeydiyyat masası 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_office ×1. Üzlər: glasses 4, cafeman 2, bun 1.
- Açılış: `u2d5_c15` (sahne, L1.kime, bun_talk|cafeman_talk|glasses_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Müəllim masası: Mr./Ms.** (`kurs`). Alt-səhnələr: Ofis qapısındakı lövhə (`ofis`); Qonaq adı (`foye`).
- İşıq / gün vaxtı: günorta, rəsmi. Kamera qarışığı: açılış orta; yaxın lövhə. Əsas əşyalar: ad lövhəsi, qapı.
- Şəkil örtüyü: mövcud: bg_course_morning, glasses_neutral; HD qaralama: —; kodla: —; **YENİ**: door, name_badge.

**Əvvəlki dərs (U2.d5) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 4/6 tapşırıq, qonşuda 3/6); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (foye ↔ kurs); işıq gün ↔ günorta. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U2.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ ofis); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (kurs ↔ ofis); işıq günorta ↔ parlaq ofis işığı. Risk (ölçülən): yox. Düzəliş: —

### U2.d6: E-poçt (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 4 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ofis 4; rəqəmsal/yeri tanınmayan 1
- B fonları: yoxdur. Üzlər: bun 2.
- Açılış: `u2d6_c03` (yungul, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Ofis masası: e-poçt** (`ofis`). Alt-səhnələr: Qonaq e-poçtu (`otel`); Təsdiq məktubu (`çat`).
- İşıq / gün vaxtı: parlaq ofis işığı. Kamera qarışığı: açılış orta; yaxın ekran. Əsas əşyalar: laptop, zərf.
- Şəkil örtüyü: mövcud: bun_talk, envelope, phone; HD qaralama: —; kodla: —; **YENİ**: bg_office.

**Əvvəlki dərs (U2.d5_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ ofis); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (kurs ↔ ofis); işıq günorta ↔ parlaq ofis işığı. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.d6_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (ofis: 4/5 tapşırıq, qonşuda 5/7); üz oxşarlığı 50%. Təklif: əsas yer eynidir, amma hekayə davamıdır (ofis): işıq/kamera fərqləndirilir (parlaq ofis işığı → axşam); işıq parlaq ofis işığı ↔ axşam. Risk (ölçülən): yüksək. Düzəliş: Hekayə davamı kimi saxla; kəsik, işıq və açılış planını dəyiş.

### U2.d6_2: E-poçt ünvanı (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 4 / şəkilsiz 3. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ofis 5, kurs/sinif 1, otel/resepsiya 1; rəqəmsal/yeri tanınmayan 0
- B fonları: yoxdur. Üzlər: tessa 1, bun 1.
- Açılış: `u2d6_c07` (yungul, R1.son, tessa_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Gec işləmək: e-poçt ünvanı** (`ofis`). Alt-səhnələr: Biznes guşəsi (`otel`); Mesaj (`çat`).
- İşıq / gün vaxtı: axşam, lampa. Kamera qarışığı: açılış yaxın; orta. Əsas əşyalar: zərf, telefon.
- Şəkil örtüyü: mövcud: tessa_neutral, envelope; HD qaralama: —; kodla: —; **YENİ**: bg_office.
- Hekayə davamı (`cont`): əvvəlki dərslə eyni yer məntiqlidir.

**Əvvəlki dərs (U2.d6) ilə müqayisə.** Ölçülən: əsas yer eynidir (ofis: 4/5 tapşırıq, qonşuda 5/7); üz oxşarlığı 50%. Təklif: əsas yer eynidir, amma hekayə davamıdır (ofis): işıq/kamera fərqləndirilir (parlaq ofis işığı → axşam); işıq parlaq ofis işığı ↔ axşam. Risk (ölçülən): yüksək. Düzəliş: Hekayə davamı kimi saxla; kəsik, işıq və açılış planını dəyiş.

**Növbəti dərs (U2.d7a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ofis ↔ otaq/rəf/dolab); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (ofis ↔ gym); işıq axşam ↔ daxili. Risk (ölçülən): yox. Düzəliş: —

### U2.d7a: Rəqəmlər 11–20 (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 3 / şəkilsiz 2. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: otaq/rəf/dolab 3, idman zalı 3; rəqəmsal/yeri tanınmayan 0
- B fonları: new:bg_gym ×1. Üzlər: tessa 2, cafeman 1.
- Açılış: `u2d7a_c03` (sahne, R1.hara, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Soyunma otağı, dolab nömrələri 11–20** (`gym`). Alt-səhnələr: Qəbul masası açarı (`gym`); Zal qrupu (`çat`).
- İşıq / gün vaxtı: daxili, kölgəli. Kamera qarışığı: açılış yaxın (dolab); orta. Əsas əşyalar: açar, su.
- Şəkil örtüyü: mövcud: keys, water_glass; HD qaralama: —; kodla: —; **YENİ**: bg_gym, locker_wall.

**Əvvəlki dərs (U2.d6_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ofis ↔ otaq/rəf/dolab); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (ofis ↔ gym); işıq axşam ↔ daxili. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.d7a_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otaq/rəf/dolab ↔ idman zalı); ortaq fon: new:bg_gym; üz oxşarlığı 33%. Təklif: əsas yer eynidir, amma hekayə davamıdır (gym): işıq/kamera fərqləndirilir (daxili → parlaq); işıq daxili ↔ parlaq. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U2.d7a_2: Zalda rəqəmlər və yaş (9 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 5 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: idman zalı 4, otaq/rəf/dolab 3; rəqəmsal/yeri tanınmayan 2
- B fonları: new:bg_gym ×3. Üzlər: glasses 3, cafeman 2.
- Açılış: `u2d7a_c10` (yungul, W1.sesli, glasses_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Məşq zalı: matlar, çəkilər, yaş sualı** (`gym`). Alt-səhnələr: Dolab sırası (`otaq`); Nömrə (`çat`).
- İşıq / gün vaxtı: parlaq. Kamera qarışığı: açılış geniş; orta. Əsas əşyalar: mat, çəki.
- Şəkil örtüyü: mövcud: cafeman_talk; HD qaralama: —; kodla: —; **YENİ**: bg_gym, dumbbell_rack.
- Hekayə davamı (`cont`): əvvəlki dərslə eyni yer məntiqlidir.

**Əvvəlki dərs (U2.d7a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otaq/rəf/dolab ↔ idman zalı); ortaq fon: new:bg_gym; üz oxşarlığı 33%. Təklif: əsas yer eynidir, amma hekayə davamıdır (gym): işıq/kamera fərqləndirilir (daxili → parlaq); işıq daxili ↔ parlaq. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U2.d7b) ilə müqayisə.** Ölçülən: əsas yer eynidir (idman zalı: 4/9 tapşırıq, qonşuda 3/6); ortaq fon: new:bg_gym; üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (gym ↔ kafe); işıq parlaq ↔ axşam. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (idman zalı → idman zalı); indiki xəritədə fon/yer dəyişməlidir.

### U2.d7b: Yaşını de (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 3 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: idman zalı 3, qeydiyyat masası 2; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_gym ×2. Üzlər: glasses 3, cafeman 2, bun 1.
- Açılış: `u2d7b_c15` (sahne, L1.tap, cafeman_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Ad günü kafe masası: şamlar (yaş)** (`kafe`). Alt-səhnələr: Qəbul masası (`gym`); Təbrik (`çat`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış orta; yaxın tort. Əsas əşyalar: tort, şam.
- Şəkil örtüyü: mövcud: bg_cafe_table, glasses_neutral; HD qaralama: —; kodla: —; **YENİ**: cake.

**Əvvəlki dərs (U2.d7a_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (idman zalı: 4/9 tapşırıq, qonşuda 3/6); ortaq fon: new:bg_gym; üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (gym ↔ kafe); işıq parlaq ↔ axşam. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (idman zalı → idman zalı); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U2.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (idman zalı ↔ ziyafət/ad günü); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (kafe ↔ kurs); işıq axşam ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

### U2.d8: Bölmə söhbəti: qeydiyyat (12 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 9 / şəkilsiz 3. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ziyafət/ad günü 6, kurs/sinif 4, qeydiyyat masası 2; rəqəmsal/yeri tanınmayan 0
- B fonları: yoxdur. Üzlər: bun 4, cafeman 2, ilora 1.
- Açılış: `u2d8_c03` (yungul, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Dil kursuna qeydiyyat, səhər** (`kurs`). Alt-səhnələr: Forma masası (`foye`); Tanışlıq (`party`).
- İşıq / gün vaxtı: səhər. Kamera qarışığı: açılış geniş; orta; yaxın. Əsas əşyalar: telefon, zərf.
- Şəkil örtüyü: mövcud: bg_course_morning, bun_talk, phone, envelope; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U2.d7b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (idman zalı ↔ ziyafət/ad günü); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (kafe ↔ kurs); işıq axşam ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U2.exam) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ kurs/sinif); üz oxşarlığı 20%. Təklif: əsas yer fərqlidir (kurs ↔ hava); işıq səhər ↔ gün→axşam. Risk (ölçülən): yox. Düzəliş: —

### U2.exam: Bölmə 2 imtahanı (15 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 8 / şəkilsiz 5. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: kurs/sinif 5, otel/resepsiya 3, idman zalı 2, hava limanı 1; rəqəmsal/yeri tanınmayan 2
- B fonları: new:bg_gym ×1. Üzlər: cafeman 3, glasses 3, lamir 1.
- Açılış: `u2x_c02` (sekilsiz, L1.qeyd, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **İmtahan günü: hava limanı → otel → zal** (`hava`). Alt-səhnələr: Resepsiya (`otel`); Qəbul (`gym`).
- İşıq / gün vaxtı: gün→axşam. Kamera qarışığı: hər sətir başqa plan. Əsas əşyalar: bilet, açar.
- Şəkil örtüyü: mövcud: —; HD qaralama: 19-Airport.png, 16-Hotel.png; kodla: —; **YENİ**: bg_gym.

**Əvvəlki dərs (U2.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ kurs/sinif); üz oxşarlığı 20%. Təklif: əsas yer fərqlidir (kurs ↔ hava); işıq səhər ↔ gün→axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d1) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ dil klubu); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (hava ↔ klub); işıq gün→axşam ↔ səhər. Risk (ölçülən): yox. Düzəliş: —


## Bölmə 3

### U3.d1: Haradansan? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: dil klubu 5; rəqəmsal/yeri tanınmayan 0
- B fonları: new:map_club_wall ×1, new:bg_language_club ×1. Üzlər: glasses 3.
- Açılış: `u3d1_c03` (yungul, L1.tap, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Dil klubu, divar xəritəsi və bayraqlar, səhər** (`klub`). Alt-səhnələr: Klub kafesi (`kafe`); Yeni üzv (`çat`).
- İşıq / gün vaxtı: səhər, soyuq-mavi. Kamera qarışığı: açılış geniş xəritə; orta; yaxın kart. Əsas əşyalar: açıqca, ad kartı.
- Şəkil örtüyü: mövcud: glasses_talk; HD qaralama: —; kodla: —; **YENİ**: bg_language_club, map_club_wall, postcard.

**Əvvəlki dərs (U2.exam) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ dil klubu); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (hava ↔ klub); işıq gün→axşam ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d1_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (dil klubu: 5/5 tapşırıq, qonşuda 6/6); ortaq fon: new:map_club_wall; üz oxşarlığı 50%. Təklif: əsas yer eynidir, amma hekayə davamıdır (klub): işıq/kamera fərqləndirilir (səhər → axşam); işıq səhər ↔ axşam. Risk (ölçülən): yüksək. Düzəliş: Hekayə davamı kimi saxla; kəsik, işıq və açılış planını dəyiş.

### U3.d1_2: Haradansan? (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 4 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: dil klubu 6; rəqəmsal/yeri tanınmayan 0
- B fonları: new:map_club_wall ×1. Üzlər: glasses 3, ilora 1.
- Açılış: `u3d1_c07` (yungul, S1.ozun, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Klub masası: açıqca və ad kartları, axşam** (`klub`). Alt-səhnələr: Xəritə önündə iki nəfər (`xəritə`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış yaxın; orta. Əsas əşyalar: açıqca, telefon.
- Şəkil örtüyü: mövcud: glasses_talk, ilora_talk; HD qaralama: —; kodla: —; **YENİ**: bg_language_club, postcard.
- Hekayə davamı (`cont`): əvvəlki dərslə eyni yer məntiqlidir.

**Əvvəlki dərs (U3.d1) ilə müqayisə.** Ölçülən: əsas yer eynidir (dil klubu: 5/5 tapşırıq, qonşuda 6/6); ortaq fon: new:map_club_wall; üz oxşarlığı 50%. Təklif: əsas yer eynidir, amma hekayə davamıdır (klub): işıq/kamera fərqləndirilir (səhər → axşam); işıq səhər ↔ axşam. Risk (ölçülən): yüksək. Düzəliş: Hekayə davamı kimi saxla; kəsik, işıq və açılış planını dəyiş.

**Növbəti dərs (U3.d2a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ hostel); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (klub ↔ hostel); işıq eynidir (axşam). Risk (ölçülən): yox. Düzəliş: —

### U3.d2a: Ölkələr (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 6 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: hostel 3, dil klubu 2, hava limanı 1; rəqəmsal/yeri tanınmayan 0
- B fonları: yoxdur. Üzlər: bun 4.
- Açılış: `u3d2a_c03` (yungul, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Hostel ümumi otağı, axşam, bayraq oyunu** (`hostel`). Alt-səhnələr: Divar xəritəsi (`klub`); Gəliş tablosu (`hava`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış orta; yaxın bayraq; geniş. Əsas əşyalar: bayraq nişanı, kürək çantası.
- Şəkil örtüyü: mövcud: bun_talk, backpack; HD qaralama: 16-Hotel.png; kodla: flag_badges; **YENİ**: —.

**Əvvəlki dərs (U3.d1_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ hostel); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (klub ↔ hostel); işıq eynidir (axşam). Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d2a_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (hostel ↔ kurs/sinif); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (hostel ↔ hava); işıq axşam ↔ parlaq. Risk (ölçülən): yox. Düzəliş: —

### U3.d2a_2: Ölkələr (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 3 / şəkilsiz 2. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 2, hava limanı 2, hostel 1, qatar 1; rəqəmsal/yeri tanınmayan 0
- B fonları: kod:CountryMap ×2. Üzlər: bun 2, lamir 1.
- Açılış: `u3d2a_c17` (sekilsiz, L1.qeyd, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Hava limanı gəliş zalı, gün** (`hava`). Alt-səhnələr: Qatar vağzalı (`qatar`); Ölkələr xəritəsi (`xəritə`).
- İşıq / gün vaxtı: parlaq. Kamera qarışığı: açılış geniş; orta. Əsas əşyalar: çamadan, bilet.
- Şəkil örtüyü: mövcud: bun_talk; HD qaralama: 19-Airport.png; kodla: CountryMap; **YENİ**: suitcase.

**Əvvəlki dərs (U3.d2a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (hostel ↔ kurs/sinif); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (hostel ↔ hava); işıq axşam ↔ parlaq. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d2b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ dil klubu); ortaq fon: kod:CountryMap; üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (hava ↔ xəritə); işıq parlaq ↔ günorta. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U3.d2b: Ölkələr (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 5 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: dil klubu 3, hava limanı 3, hostel 2; rəqəmsal/yeri tanınmayan 0
- B fonları: kod:CountryMap ×1, new:bg_airport ×1. Üzlər: bun 6, glasses 1, cafeman 1.
- Açılış: `u3d2b_c07` (yungul, L1.qeyd, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Ölkələr xəritəsi stendi (CountryMap)** (`xəritə`). Alt-səhnələr: Çıxış qapısı (`hava`); Yoldaş (`hostel`).
- İşıq / gün vaxtı: günorta. Kamera qarışığı: açılış geniş xəritə; orta. Əsas əşyalar: bayraq, pin.
- Şəkil örtüyü: mövcud: pushpin, bun_talk; HD qaralama: —; kodla: CountryMap, flag_badges; **YENİ**: —.

**Əvvəlki dərs (U3.d2a_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ dil klubu); ortaq fon: kod:CountryMap; üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (hava ↔ xəritə); işıq parlaq ↔ günorta. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U3.d3a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ hostel); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (xəritə ↔ hostel); işıq günorta ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U3.d3a: Millət (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 2 / şəkilsiz 3. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: hostel 3, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 2
- B fonları: new:bg_hostel_reception ×1. Üzlər: curly 2, glasses 2, cafeman 1.
- Açılış: `u3d3a_c03` (yungul, L1.tap, curly_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Hostel qəbulu, pasport** (`hostel`). Alt-səhnələr: Ev masası (`mətbəx`); Qısa mesaj (`çat`).
- İşıq / gün vaxtı: gün, daxili. Kamera qarışığı: açılış yaxın pasport; orta. Əsas əşyalar: pasport, qeyd.
- Şəkil örtüyü: mövcud: curly_talk; HD qaralama: 16-Hotel.png; kodla: —; **YENİ**: bg_hostel_reception, passport.

**Əvvəlki dərs (U3.d2b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ hostel); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (xəritə ↔ hostel); işıq günorta ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d3a_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (hostel: 3/6 tapşırıq, qonşuda 5/8); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (hostel ↔ klub); işıq gün ↔ axşam. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (hostel → hostel); indiki xəritədə fon/yer dəyişməlidir.

### U3.d3a_2: Millət (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 4 / şəkilsiz 2. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: hostel 5, dil klubu 2, avtobus/dayanacaq 1; rəqəmsal/yeri tanınmayan 0
- B fonları: new:bg_language_club ×2. Üzlər: glasses 3.
- Açılış: `u3d3a_c10` (yungul, W1.cavab, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Millət kartları masası, axşam** (`klub`). Alt-səhnələr: Hostel qapısı (`hostel`); Qısa yol (`avtobus`).
- İşıq / gün vaxtı: axşam. Kamera qarışığı: açılış orta; yaxın kart. Əsas əşyalar: kart, bayraq.
- Şəkil örtüyü: mövcud: glasses_talk; HD qaralama: —; kodla: flag_badges; **YENİ**: bg_language_club.

**Əvvəlki dərs (U3.d3a) ilə müqayisə.** Ölçülən: əsas yer eynidir (hostel: 3/6 tapşırıq, qonşuda 5/8); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (hostel ↔ klub); işıq gün ↔ axşam. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (hostel → hostel); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U3.d3b) ilə müqayisə.** Ölçülən: əsas yer eynidir (hostel: 5/8 tapşırıq, qonşuda 3/7); ortaq fon: new:bg_language_club; üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (klub ↔ hostel); işıq axşam ↔ gecə. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (hostel → hostel); indiki xəritədə fon/yer dəyişməlidir.

### U3.d3b: Millət (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 3 / şəkilsiz 3. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: hostel 3, dil klubu 2, kurs/sinif 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_language_club ×1. Üzlər: glasses 4, curly 1, bun 1.
- Açılış: `u3d3b_c15` (sekilsiz, R1.hara, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Hostel yataq otağı və koridor, gecə** (`hostel`). Alt-səhnələr: Qrup şəkli (`klub`); Qeyd (`kurs`).
- İşıq / gün vaxtı: gecə, zəif lampa. Kamera qarışığı: açılış yaxın; orta. Əsas əşyalar: pasport, qeyd.
- Şəkil örtüyü: mövcud: glasses_neutral, note_folded; HD qaralama: 15-Apartment.png; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U3.d3a_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (hostel: 5/8 tapşırıq, qonşuda 3/7); ortaq fon: new:bg_language_club; üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (klub ↔ hostel); işıq axşam ↔ gecə. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (hostel → hostel); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U3.d4) ilə müqayisə.** Ölçülən: əsas yer eynidir (hostel: 3/7 tapşırıq, qonşuda 4/5); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (hostel ↔ qatar); işıq gecə ↔ gün. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (hostel → hostel); indiki xəritədə fon/yer dəyişməlidir.

### U3.d4: Sən [ölkə]-dansan? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: hostel 4, qatar 1; rəqəmsal/yeri tanınmayan 0
- B fonları: kod:CountryMap ×1. Üzlər: bun 3.
- Açılış: `u3d4_c03` (sahne, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Qatar vaqonu: Sən ... -dansan?** (`qatar`). Alt-səhnələr: Hostel resepsiyası (`hostel`); Marşrut xəritəsi (`xəritə`).
- İşıq / gün vaxtı: gün, pəncərə işığı. Kamera qarışığı: açılış geniş vaqon; orta. Əsas əşyalar: bilet, pasport.
- Şəkil örtüyü: mövcud: bun_talk; HD qaralama: 18-Train.png; kodla: CountryMap; **YENİ**: —.

**Əvvəlki dərs (U3.d3b) ilə müqayisə.** Ölçülən: əsas yer eynidir (hostel: 3/7 tapşırıq, qonşuda 4/5); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (hostel ↔ qatar); işıq gecə ↔ gün. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (hostel → hostel); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U3.d4_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (hostel: 4/5 tapşırıq, qonşuda 4/6); ortaq fon: kod:CountryMap; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (qatar ↔ hostel); işıq gün ↔ gecə. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (hostel → hostel); indiki xəritədə fon/yer dəyişməlidir.

### U3.d4_2: Sən [ölkə]-dansan? (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: hostel 4, qatar 1; rəqəmsal/yeri tanınmayan 1
- B fonları: kod:CountryMap ×1, new:bg_train ×1. Üzlər: bun 3, lamir 2.
- Açılış: `u3d4_c07` (yungul, S3.budaq, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Hostel ümumi mətbəx, gecə söhbəti** (`hostel`). Alt-səhnələr: Vağzal (`qatar`); Mesaj (`çat`).
- İşıq / gün vaxtı: gecə, isti. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: çay, bayraq.
- Şəkil örtüyü: mövcud: bg_kitchen_table, bun_talk, lamir_talk, tea_cup; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U3.d4) ilə müqayisə.** Ölçülən: əsas yer eynidir (hostel: 4/5 tapşırıq, qonşuda 4/6); ortaq fon: kod:CountryMap; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (qatar ↔ hostel); işıq gün ↔ gecə. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (hostel → hostel); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U3.d5a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (hostel ↔ dil klubu); ortaq fon: new:bg_train; üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (hostel ↔ çat); işıq gecə ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U3.d5a: O haradandır? (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 2.
- Xəritə mətnindən yerlər: dil klubu 1, qatar 1, hostel 1; rəqəmsal/yeri tanınmayan 4
- B fonları: new:bg_train ×1, new:bg_hostel_reception ×1. Üzlər: glasses 3, cafeman 2, ilora 2, lamir 2.
- Açılış: `u3d5a_c03` (sahne, L1.tap, cafeman_talk|curly_neutral|glasses_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Videozəng: o haradandır? gec axşam** (`çat`). Alt-səhnələr: Vağzal (`qatar`); Resepsiya (`hostel`).
- İşıq / gün vaxtı: axşam, mavi ekran. Kamera qarışığı: açılış çat; yaxın; orta. Əsas əşyalar: telefon, pasport.
- Şəkil örtüyü: mövcud: ilora_smile, glasses_neutral, phone; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U3.d4_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (hostel ↔ dil klubu); ortaq fon: new:bg_train; üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (hostel ↔ çat); işıq gecə ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U3.d5b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ hostel); üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (çat ↔ mətbəx); işıq axşam ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

### U3.d5b: O haradandır? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: hostel 3; rəqəmsal/yeri tanınmayan 2
- B fonları: bg_kitchen_table ×1. Üzlər: cafeman 1, lamir 1, ilora 1, glasses 1.
- Açılış: `u3d5b_c03` (sahne, L1.kime, ilora_listen|lamir_listen|cafeman_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Hostel mətbəxi, bayraq maqnitləri** (`mətbəx`). Alt-səhnələr: Video (`çat`); Kart (`klub`).
- İşıq / gün vaxtı: səhər. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: bayraq maqniti, telefon.
- Şəkil örtüyü: mövcud: bg_kitchen_table, ilora_listen, lamir_listen; HD qaralama: —; kodla: flag_badges; **YENİ**: —.

**Əvvəlki dərs (U3.d5a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ hostel); üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (çat ↔ mətbəx); işıq axşam ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d5b_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (hostel ↔ dil klubu); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (mətbəx ↔ klub); işıq səhər ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U3.d5b_2: O haradandır? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 5 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: dil klubu 2, hostel 2, otaq/rəf/dolab 1; rəqəmsal/yeri tanınmayan 0
- B fonları: yoxdur. Üzlər: glasses 2, ilora 1.
- Açılış: `u3d5b_c08` (yungul, S3.budaq, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Klub: pasport və ad kartı, gün** (`klub`). Alt-səhnələr: Otaq yoldaşı (`hostel`); Rəf (`otaq`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: açılış yaxın; orta. Əsas əşyalar: pasport, ad kartı.
- Şəkil örtüyü: mövcud: glasses_talk; HD qaralama: —; kodla: —; **YENİ**: bg_language_club, passport.

**Əvvəlki dərs (U3.d5b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (hostel ↔ dil klubu); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (mətbəx ↔ klub); işıq səhər ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ kafe); üz oxşarlığı 20%. Təklif: əsas yer fərqlidir (klub ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): yox. Düzəliş: —

### U3.d6: Harada yaşayırsan? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kafe 3, dil klubu 1, kurs/sinif 1; rəqəmsal/yeri tanınmayan 0
- B fonları: new:map_club_wall ×1, bg_cafe_table ×1. Üzlər: bun 4, glasses 1, curly 1, cafeman 1.
- Açılış: `u3d6_c03` (yungul, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Klub yanı kafe: Harada yaşayırsan?** (`kafe`). Alt-səhnələr: Divar xəritəsi (`xəritə`); Sinif (`kurs`).
- İşıq / gün vaxtı: günorta. Kamera qarışığı: açılış orta; yaxın xəritə. Əsas əşyalar: xəritə, pin.
- Şəkil örtüyü: mövcud: bg_cafe_table, bun_talk, pushpin; HD qaralama: —; kodla: —; **YENİ**: map_club_wall.

**Əvvəlki dərs (U3.d5b_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ kafe); üz oxşarlığı 20%. Təklif: əsas yer fərqlidir (klub ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d6_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ avtobus/dayanacaq); ortaq fon: new:map_club_wall; üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (kafe ↔ dayanacaq); işıq günorta ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U3.d6_2: Harada yaşayırsan? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: avtobus/dayanacaq 2, dil klubu 1, kafe 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:map_club_wall ×1, kod:CountryMap ×1. Üzlər: bun 2.
- Açılış: `u3d6_c07` (sahne, R1.hara, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Tur avtobusu, Bakı** (`dayanacaq`). Alt-səhnələr: Şəhər xəritəsi (`xəritə`); Qısa dayanma (`kafe`).
- İşıq / gün vaxtı: gün, açıq hava. Kamera qarışığı: açılış geniş; orta. Əsas əşyalar: bilet, xəritə.
- Şəkil örtüyü: mövcud: bun_talk; HD qaralama: 17-Bus-stop.png; kodla: CountryMap; **YENİ**: bus.

**Əvvəlki dərs (U3.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ avtobus/dayanacaq); ortaq fon: new:map_club_wall; üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (kafe ↔ dayanacaq); işıq günorta ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U3.d7) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (avtobus/dayanacaq ↔ dil klubu); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (dayanacaq ↔ klub); işıq gün ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

### U3.d7: Dillər (4 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: dil klubu 4; rəqəmsal/yeri tanınmayan 0
- B fonları: yoxdur. Üzlər: glasses 2.
- Açılış: `u3d7_c03` (yungul, L1.tap, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Dil mübadiləsi masası: Dillər** (`klub`). Alt-səhnələr: Mesaj (`çat`).
- İşıq / gün vaxtı: axşam. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: kart, kitab.
- Şəkil örtüyü: mövcud: glasses_talk; HD qaralama: —; kodla: flag_badges; **YENİ**: bg_language_club.

**Əvvəlki dərs (U3.d6_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (avtobus/dayanacaq ↔ dil klubu); üz oxşarlığı 0%. Təklif: əsas yer fərqlidir (dayanacaq ↔ klub); işıq gün ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.d7_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (dil klubu: 4/4 tapşırıq, qonşuda 3/7); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (klub ↔ çat); işıq eynidir (axşam). Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (dil klubu → dil klubu); indiki xəritədə fon/yer dəyişməlidir.

### U3.d7_2: Dillər (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 1 / yüngül 5 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: dil klubu 3, masa/qapı 2; rəqəmsal/yeri tanınmayan 2
- B fonları: new:bg_language_club ×1. Üzlər: glasses 4, lamir 2, ilora 1.
- Açılış: `u3d7_c15` (yungul, S1.novbe, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Onlayn dil dərsi, zəng** (`çat`). Alt-səhnələr: Masa (`klub`); Qısa fasilə (`kafe`).
- İşıq / gün vaxtı: axşam, mavi ekran. Kamera qarışığı: açılış çat; yaxın. Əsas əşyalar: laptop, qulaqlıq.
- Şəkil örtüyü: mövcud: ilora_talk, lamir_talk; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U3.d7) ilə müqayisə.** Ölçülən: əsas yer eynidir (dil klubu: 4/4 tapşırıq, qonşuda 3/7); üz oxşarlığı 33%. Təklif: əsas yer fərqlidir (klub ↔ çat); işıq eynidir (axşam). Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (dil klubu → dil klubu); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U3.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ ziyafət/ad günü); üz oxşarlığı 20%. Təklif: əsas yer fərqlidir (çat ↔ party); işıq eynidir (axşam). Risk (ölçülən): yox. Düzəliş: —

### U3.d8: Dil klubu (12 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 7 / şəkilsiz 3. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ziyafət/ad günü 6, dil klubu 4, otaq/rəf/dolab 1; rəqəmsal/yeri tanınmayan 1
- B fonları: kod:CountryMap ×1, bg_party_room ×1. Üzlər: bun 4, glasses 1, cafeman 1.
- Açılış: `u3d8_c03` (sahne, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Dil klubu gecəsi: bütün ölkələr** (`party`). Alt-səhnələr: Bayraq divarı (`xəritə`); Qrup şəkli (`klub`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış geniş; orta; yaxın. Əsas əşyalar: bayraq, şirniyyat.
- Şəkil örtüyü: mövcud: bg_party_room, bun_talk; HD qaralama: —; kodla: CountryMap, flag_badges; **YENİ**: —.

**Əvvəlki dərs (U3.d7_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ ziyafət/ad günü); üz oxşarlığı 20%. Təklif: əsas yer fərqlidir (çat ↔ party); işıq eynidir (axşam). Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U3.exam) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ dil klubu); ortaq fon: bg_party_room, kod:CountryMap; üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (party ↔ hostel); işıq axşam ↔ gün→axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U3.exam: Bölmə 3 imtahanı (13 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 6 / yüngül 5 / şəkilsiz 2. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: dil klubu 5, hostel 4, hava limanı 1, ziyafət/ad günü 1; rəqəmsal/yeri tanınmayan 1
- B fonları: kod:CountryMap ×2, new:bg_language_club ×1, bg_party_room ×1, new:map_club_wall ×1. Üzlər: glasses 8, bun 3, curly 2, cafeman 2.
- Açılış: `u3x_c02` (yungul, S1.ozun, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **İmtahan: hostel qəbulu** (`hostel`). Alt-səhnələr: Klub (`klub`); Çıxış (`hava`).
- İşıq / gün vaxtı: gün→axşam. Kamera qarışığı: hər sətir başqa plan. Əsas əşyalar: pasport, bayraq.
- Şəkil örtüyü: mövcud: —; HD qaralama: 16-Hotel.png; kodla: CountryMap; **YENİ**: bg_language_club.

**Əvvəlki dərs (U3.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ dil klubu); ortaq fon: bg_party_room, kod:CountryMap; üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (party ↔ hostel); işıq axşam ↔ gün→axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U4.d1) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ ziyafət/ad günü); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (hostel ↔ evqapı); işıq gün→axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —


## Bölmə 4

### U4.d1: Bu kimdir? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 2.
- Xəritə mətnindən yerlər: ziyafət/ad günü 2, masa/qapı 1, küçə/metro/park 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_home_door ×1. Üzlər: glasses 3, cafeman 1, tessa 1, curly 1.
- Açılış: `u4d1_c03` (sahne, L1.tap, glasses_talk|cafeman_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Tessa evə gəlir, qapı və giriş** (`evqapı`). Alt-səhnələr: Qonaqlar (`party`); Qonşu qadın qapıda (`küçə`).
- İşıq / gün vaxtı: gün, isti. Kamera qarışığı: açılış orta qapı; yaxın şəkil. Əsas əşyalar: açar, şəkil çərçivəsi.
- Şəkil örtüyü: mövcud: tessa_neutral; HD qaralama: 15-Apartment.png, 17-Grandmother.png; kodla: —; **YENİ**: family_photos.

**Əvvəlki dərs (U3.exam) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (dil klubu ↔ ziyafət/ad günü); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (hostel ↔ evqapı); işıq gün→axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d1_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ ev/mətbəx); ortaq fon: new:bg_home_door; üz oxşarlığı 57%. Təklif: əsas yer fərqlidir (evqapı ↔ mətbəx); işıq gün ↔ səhər. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U4.d1_2: Bu kimdir? (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ev/mətbəx 2, kurs/sinif 1, masa/qapı 1; rəqəmsal/yeri tanınmayan 2
- B fonları: new:bg_home_door ×3, bg_course_morning ×1. Üzlər: bun 2, glasses 2, lamir 2, tessa 2.
- Açılış: `u4d1_c09` (sahne, S2.sec, glasses_talk|bun_neutral). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Ev mətbəxində şəkil tanışlığı** (`mətbəx`). Alt-səhnələr: Şəkil kartı (`kurs`); Mesaj (`çat`).
- İşıq / gün vaxtı: səhər, parlaq. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: albom səhifəsi, çay.
- Şəkil örtüyü: mövcud: bg_kitchen_table, tea_cup; HD qaralama: —; kodla: —; **YENİ**: family_photos.

**Əvvəlki dərs (U4.d1) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ ev/mətbəx); ortaq fon: new:bg_home_door; üz oxşarlığı 57%. Təklif: əsas yer fərqlidir (evqapı ↔ mətbəx); işıq gün ↔ səhər. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U4.d2a) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kurs/sinif); üz oxşarlığı 57%. Təklif: əsas yer fərqlidir (mətbəx ↔ albom); işıq səhər ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

### U4.d2a: Ailə (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 2.
- Xəritə mətnindən yerlər: kurs/sinif 1; rəqəmsal/yeri tanınmayan 5
- B fonları: yoxdur. Üzlər: bun 1, tessa 1, lamir 1, ilora 1.
- Açılış: `u4d2a_c03` (sahne, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Telefon qalereyası: ailə şəkilləri, axşam** (`albom`). Alt-səhnələr: Qrup çatı (`çat`); Sinif (`kurs`).
- İşıq / gün vaxtı: axşam, ekran işığı. Kamera qarışığı: açılış yaxın; çat. Əsas əşyalar: telefon.
- Şəkil örtüyü: mövcud: phone, lamir_talk; HD qaralama: —; kodla: —; **YENİ**: family_photos.

**Əvvəlki dərs (U4.d1_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kurs/sinif); üz oxşarlığı 57%. Təklif: əsas yer fərqlidir (mətbəx ↔ albom); işıq səhər ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d2a_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 1/6 tapşırıq, qonşuda 4/7); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (albom ↔ kurs); işıq axşam ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

### U4.d2a_2: Ailə (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 4 / şəkilsiz 1. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: kurs/sinif 4, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 2
- B fonları: kod:CountryMap ×1. Üzlər: bun 4, cafeman 1, tessa 1, ilora 1.
- Açılış: `u4d2a_c15` (yungul, L1.qeyd, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Sinif divarında ailə şəkilləri** (`kurs`). Alt-səhnələr: Ailə ağacı (`xəritə`); Şəkil asmaq (`foye`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: açılış geniş divar; orta. Əsas əşyalar: şəkil, pin.
- Şəkil örtüyü: mövcud: bg_course_morning, bun_talk, pushpin; HD qaralama: —; kodla: —; **YENİ**: family_photos.

**Əvvəlki dərs (U4.d2a) ilə müqayisə.** Ölçülən: əsas yer eynidir (kurs/sinif: 1/6 tapşırıq, qonşuda 4/7); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (albom ↔ kurs); işıq axşam ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kurs/sinif → kurs/sinif); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U4.d2b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ ev/mətbəx); üz oxşarlığı 40%. Təklif: əsas yer fərqlidir (kurs ↔ otaq); işıq gün ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

### U4.d2b: Ailə (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 3.
- Xəritə mətnindən yerlər: ev/mətbəx 3, kurs/sinif 1; rəqəmsal/yeri tanınmayan 3
- B fonları: yoxdur. Üzlər: tessa 4, bun 2, curly 1.
- Açılış: `u4d2b_c12` (yungul, S1.ozun, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Qonaq otağı: albom vərəqləmək** (`otaq`). Alt-səhnələr: Rəf şəkilləri (`albom`); Çay (`mətbəx`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: albom, çay.
- Şəkil örtüyü: mövcud: tessa_listen; HD qaralama: —; kodla: DrawnScene_room; **YENİ**: family_photos.

**Əvvəlki dərs (U4.d2a_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ ev/mətbəx); üz oxşarlığı 40%. Təklif: əsas yer fərqlidir (kurs ↔ otaq); işıq gün ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d3) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ masa/qapı); üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (otaq ↔ mətbəx); işıq axşam ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

### U4.d3: his və her (4 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: masa/qapı 1, kurs/sinif 1, ziyafət/ad günü 1, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 0
- B fonları: bg_kitchen_table ×1. Üzlər: glasses 1, bun 1.
- Açılış: `u4d3_c03` (sahne, L1.kime, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **his/her: soyuducuda şəkil, ev masası** (`mətbəx`). Alt-səhnələr: Şəkil çərçivəsi (`otaq`); Mesaj (`çat`).
- İşıq / gün vaxtı: səhər. Kamera qarışığı: açılış yaxın; orta. Əsas əşyalar: şəkil, maqnit.
- Şəkil örtüyü: mövcud: bg_kitchen_table, cafeman_talk; HD qaralama: —; kodla: —; **YENİ**: family_photos.

**Əvvəlki dərs (U4.d2b) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ masa/qapı); üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (otaq ↔ mətbəx); işıq axşam ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d3_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (masa/qapı ↔ ev/mətbəx); ortaq fon: bg_kitchen_table; üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (mətbəx ↔ otaq); işıq səhər ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U4.d3_2: his və her (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 2.
- Xəritə mətnindən yerlər: ev/mətbəx 3; rəqəmsal/yeri tanınmayan 2
- B fonları: bg_kitchen_table ×1. Üzlər: tessa 2, cafeman 1, bun 1.
- Açılış: `u4d3_c14` (sahne, L1.tap, cafeman_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Divan və foto çərçivələri** (`otaq`). Alt-səhnələr: Qapı yanı (`mətbəx`); Mesaj (`çat`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış yaxın çərçivə; orta. Əsas əşyalar: çərçivə.
- Şəkil örtüyü: mövcud: tessa_talk; HD qaralama: —; kodla: DrawnScene_room; **YENİ**: family_photos.

**Əvvəlki dərs (U4.d3) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (masa/qapı ↔ ev/mətbəx); ortaq fon: bg_kitchen_table; üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (mətbəx ↔ otaq); işıq səhər ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U4.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kurs/sinif); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (otaq ↔ kurs); işıq axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U4.d4: Bu sənin anandır? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 2.
- Xəritə mətnindən yerlər: kurs/sinif 2; rəqəmsal/yeri tanınmayan 3
- B fonları: yoxdur. Üzlər: bun 1, tessa 1, ilora 1.
- Açılış: `u4d4_c03` (sahne, R1.hara, fiqur yox). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Bu sənin anandır? Kursda dost telefon şəkli** (`kurs`). Alt-səhnələr: Mesaj (`çat`); Qısa görüş (`kafe`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: açılış orta; yaxın şəkil. Əsas əşyalar: telefon.
- Şəkil örtüyü: mövcud: bg_course_morning, bun_talk, tessa_neutral, phone; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U4.d3_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kurs/sinif); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (otaq ↔ kurs); işıq axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d4_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ otaq/rəf/dolab); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (kurs ↔ albom); işıq gün ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

### U4.d4_2: Bu sənin anandır? (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 3.
- Xəritə mətnindən yerlər: otaq/rəf/dolab 1, kurs/sinif 1; rəqəmsal/yeri tanınmayan 4
- B fonları: yoxdur. Üzlər: tessa 2, lamir 2, glasses 1, ilora 1.
- Açılış: `u4d4_c09` (yungul, S1.cavab, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Albom səhifələri: ana, ata, baba** (`albom`). Alt-səhnələr: Mesaj (`çat`); Divan (`otaq`).
- İşıq / gün vaxtı: axşam, lampa. Kamera qarışığı: açılış yaxın albom; orta. Əsas əşyalar: albom.
- Şəkil örtüyü: mövcud: glasses_talk, tessa_neutral; HD qaralama: —; kodla: —; **YENİ**: family_photos.

**Əvvəlki dərs (U4.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ otaq/rəf/dolab); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (kurs ↔ albom); işıq gün ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d5) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otaq/rəf/dolab ↔ küçə/metro/park); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (albom ↔ küçə); işıq axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U4.d5: Qardaşın var? (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 2.
- Xəritə mətnindən yerlər: küçə/metro/park 1, kurs/sinif 1; rəqəmsal/yeri tanınmayan 3
- B fonları: yoxdur. Üzlər: glasses 3, ilora 2, tessa 2, cafeman 1.
- Açılış: `u4d5_c03` (sahne, R1.kime, ilora_talk|glasses_talk|cafeman_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Park yolu: qardaş, bacı, uşaq arabası** (`küçə`). Alt-səhnələr: Video (`çat`); Qısa (`kurs`).
- İşıq / gün vaxtı: gün, açıq hava. Kamera qarışığı: açılış geniş; orta. Əsas əşyalar: arabası, top.
- Şəkil örtüyü: mövcud: glasses_talk, ilora_talk; HD qaralama: 18-Grandfather-boy.png; kodla: —; **YENİ**: bg_street.

**Əvvəlki dərs (U4.d4_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otaq/rəf/dolab ↔ küçə/metro/park); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (albom ↔ küçə); işıq axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d5_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (küçə/metro/park ↔ kurs/sinif); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (küçə ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): yox. Düzəliş: —

### U4.d5_2: Qardaşın var? (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 6 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 2, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 3
- B fonları: yoxdur. Üzlər: glasses 4, tessa 2, ilora 1, lamir 1.
- Açılış: `u4d5_c07` (yungul, W1.cavab, tessa_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kafe: qardaş/bacı sualı, günorta** (`kafe`). Alt-səhnələr: Mesaj (`çat`); Sinif (`kurs`).
- İşıq / gün vaxtı: günorta. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: telefon, fincan.
- Şəkil örtüyü: mövcud: bg_cafe_table, glasses_talk, tessa_neutral; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U4.d5) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (küçə/metro/park ↔ kurs/sinif); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (küçə ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ ziyafət/ad günü); üz oxşarlığı 38%. Təklif: əsas yer fərqlidir (kafe ↔ party); işıq günorta ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

### U4.d6: Neçə yaşındadır? (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: ziyafət/ad günü 4, kurs/sinif 2; rəqəmsal/yeri tanınmayan 0
- B fonları: bg_party_room ×3. Üzlər: glasses 1, ilora 1, grandpa 1, lamir 1.
- Açılış: `u4d6_c03` (sahne, R1.kime, ilora_talk|lamir_talk|glasses_talk|new:grandpa). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Ad günü: Neçə yaşındadır? tort və şamlar** (`party`). Alt-səhnələr: Qonaq masası (`kafe`); Dərs (`kurs`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış geniş; yaxın tort. Əsas əşyalar: tort, şam.
- Şəkil örtüyü: mövcud: bg_party_room; HD qaralama: —; kodla: —; **YENİ**: cake, grandpa, family_photos.

**Əvvəlki dərs (U4.d5_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ ziyafət/ad günü); üz oxşarlığı 38%. Təklif: əsas yer fərqlidir (kafe ↔ party); işıq günorta ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d6_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (ziyafət/ad günü: 4/6 tapşırıq, qonşuda 6/7); ortaq fon: bg_party_room; üz oxşarlığı 38%. Təklif: əsas yer fərqlidir (party ↔ mətbəx); işıq axşam ↔ axşam→gecə. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (ziyafət/ad günü → ziyafət/ad günü); indiki xəritədə fon/yer dəyişməlidir.

### U4.d6_2: Neçə yaşındadır? (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 4 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ziyafət/ad günü 6; rəqəmsal/yeri tanınmayan 1
- B fonları: bg_party_room ×2. Üzlər: bun 3, cafeman 1, glasses 1, tessa 1.
- Açılış: `u4d6_c07` (yungul, L1.qeyd, cafeman_talk). Orta/yüksək risk tapşırığı: 2.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Babanın ad günü evdə: tort mətbəx masasında** (`mətbəx`). Alt-səhnələr: Qonaqlar (`party`); Təbrik (`çat`).
- İşıq / gün vaxtı: axşam→gecə. Kamera qarışığı: açılış yaxın tort; orta. Əsas əşyalar: tort, şam.
- Şəkil örtüyü: mövcud: bg_kitchen_table, bun_talk; HD qaralama: —; kodla: —; **YENİ**: cake.
- Hekayə davamı (`cont`): əvvəlki dərslə eyni yer məntiqlidir.

**Əvvəlki dərs (U4.d6) ilə müqayisə.** Ölçülən: əsas yer eynidir (ziyafət/ad günü: 4/6 tapşırıq, qonşuda 6/7); ortaq fon: bg_party_room; üz oxşarlığı 38%. Təklif: əsas yer fərqlidir (party ↔ mətbəx); işıq axşam ↔ axşam→gecə. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (ziyafət/ad günü → ziyafət/ad günü); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U4.d7) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ ev/mətbəx); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (mətbəx ↔ ofis); işıq axşam→gecə ↔ parlaq gün. Risk (ölçülən): yox. Düzəliş: —

### U4.d7: Peşə (4 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 1 / şəkilsiz 0. Fonsuz səhnə: 3.
- Xəritə mətnindən yerlər: ev/mətbəx 1, kurs/sinif 1; rəqəmsal/yeri tanınmayan 2
- B fonları: yoxdur. Üzlər: bun 2, tessa 1.
- Açılış: `u4d7_c03` (sahne, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Peşə: iş yeri (ofis, iş əşyaları)** (`ofis`). Alt-səhnələr: Şəkil (`albom`); Ev (`mətbəx`).
- İşıq / gün vaxtı: parlaq gün. Kamera qarışığı: açılış orta; yaxın əşya. Əsas əşyalar: iş əşyaları.
- Şəkil örtüyü: mövcud: bun_talk, tessa_listen; HD qaralama: —; kodla: —; **YENİ**: bg_office, job_items.

**Əvvəlki dərs (U4.d6_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ziyafət/ad günü ↔ ev/mətbəx); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (mətbəx ↔ ofis); işıq axşam→gecə ↔ parlaq gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d7_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kurs/sinif); üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (ofis ↔ kafe); işıq parlaq gün ↔ günorta. Risk (ölçülən): yox. Düzəliş: —

### U4.d7_2: Peşə (5 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 5 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kurs/sinif 2, kafe 2, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 0
- B fonları: yoxdur. Üzlər: tessa 2, glasses 2, cafeman 1.
- Açılış: `u4d7_c09` (yungul, R1.son, tessa_neutral). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Peşə söhbəti: kafe, ofisiant və müəllim** (`kafe`). Alt-səhnələr: Qısa (`kurs`); Mesaj (`çat`).
- İşıq / gün vaxtı: günorta. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: iş əşyası.
- Şəkil örtüyü: mövcud: bg_cafe_table, tessa_neutral, cafeman_talk; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U4.d7) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kurs/sinif); üz oxşarlığı 25%. Təklif: əsas yer fərqlidir (ofis ↔ kafe); işıq parlaq gün ↔ günorta. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ otaq/rəf/dolab); üz oxşarlığı 17%. Təklif: əsas yer fərqlidir (kafe ↔ otaq); işıq günorta ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

### U4.d8: Ailə söhbəti (12 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 9 / şəkilsiz 0. Fonsuz səhnə: 3.
- Xəritə mətnindən yerlər: otaq/rəf/dolab 5, ziyafət/ad günü 1; rəqəmsal/yeri tanınmayan 6
- B fonları: yoxdur. Üzlər: bun 6, tessa 3, curly 1, lamir 1.
- Açılış: `u4d8_c03` (sahne, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Ailə söhbəti: video zəng və qonaq otağı** (`otaq`). Alt-səhnələr: Şəkil (`albom`); Qonaq (`party`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış orta; çat; yaxın. Əsas əşyalar: telefon, albom.
- Şəkil örtüyü: mövcud: bun_talk, tessa_neutral; HD qaralama: —; kodla: DrawnScene_room; **YENİ**: family_photos.

**Əvvəlki dərs (U4.d7_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kurs/sinif ↔ otaq/rəf/dolab); üz oxşarlığı 17%. Təklif: əsas yer fərqlidir (kafe ↔ otaq); işıq günorta ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U4.exam) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otaq/rəf/dolab ↔ ev/mətbəx); üz oxşarlığı 29%. Təklif: əsas yer fərqlidir (otaq ↔ evqapı); işıq axşam ↔ gün→axşam. Risk (ölçülən): yox. Düzəliş: —

### U4.exam: Bölmə 4 imtahanı (14 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 10 / şəkilsiz 0. Fonsuz səhnə: 3.
- Xəritə mətnindən yerlər: ev/mətbəx 2, küçə/metro/park 1, kafe 1; rəqəmsal/yeri tanınmayan 10
- B fonları: new:bg_street ×1. Üzlər: tessa 6, glasses 4, cafeman 3, bun 1.
- Açılış: `u4x_c02` (sahne, S1.basla, glasses_talk|bun_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **İmtahan: qonaqlıq, qapıdan otağa** (`evqapı`). Alt-səhnələr: Albom (`albom`); Görüş (`küçə`).
- İşıq / gün vaxtı: gün→axşam. Kamera qarışığı: hər sətir başqa plan. Əsas əşyalar: şəkil, açar.
- Şəkil örtüyü: mövcud: —; HD qaralama: 15-Apartment.png; kodla: —; **YENİ**: family_photos, bg_street.

**Əvvəlki dərs (U4.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otaq/rəf/dolab ↔ ev/mətbəx); üz oxşarlığı 29%. Təklif: əsas yer fərqlidir (otaq ↔ evqapı); işıq axşam ↔ gün→axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U5.d1) ilə müqayisə.** Ölçülən: əsas yer eynidir (ev/mətbəx: 2/14 tapşırıq, qonşuda 2/7); üz oxşarlığı 38%. Təklif: əsas yer fərqlidir (evqapı ↔ masa); işıq gün→axşam ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (ev/mətbəx → ev/mətbəx); indiki xəritədə fon/yer dəyişməlidir.


## Bölmə 5

### U5.d1: Bu nədir? (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 3.
- Xəritə mətnindən yerlər: ev/mətbəx 2; rəqəmsal/yeri tanınmayan 5
- B fonları: kod:DrawnScene_table ×1. Üzlər: tessa 4, ilora 3, pose 2, lamir 2.
- Açılış: `u5d1_c03` (sahne, L1.tap, tessa_talk|ilora_listen|glasses_talk|cafeman_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Masanın üstü: açar, çanta, qələm (Bu nədir?), yaxın** (`masa`). Alt-səhnələr: Ev masası (`mətbəx`); Mesaj (`çat`).
- İşıq / gün vaxtı: gün, yaxın işıq. Kamera qarışığı: açılış yaxın; orta. Əsas əşyalar: açar, çanta, qələm.
- Şəkil örtüyü: mövcud: keys, backpack, tessa_talk; HD qaralama: —; kodla: DrawnScene_table; **YENİ**: pen.

**Əvvəlki dərs (U4.exam) ilə müqayisə.** Ölçülən: əsas yer eynidir (ev/mətbəx: 2/14 tapşırıq, qonşuda 2/7); üz oxşarlığı 38%. Təklif: əsas yer fərqlidir (evqapı ↔ masa); işıq gün→axşam ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (ev/mətbəx → ev/mətbəx); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U5.d1_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ masa/qapı); ortaq fon: kod:DrawnScene_table; üz oxşarlığı 83%. Təklif: əsas yer fərqlidir (masa ↔ rəf); işıq eynidir (gün). Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U5.d1_2: Bu nədir? (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 1 / şəkilsiz 2. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: masa/qapı 2, ev/mətbəx 1, otaq/rəf/dolab 1; rəqəmsal/yeri tanınmayan 4
- B fonları: kod:DrawnScene_shelf ×2, kod:DrawnScene_table ×1, kod:DrawnScene_room ×1. Üzlər: ilora 4, tessa 3, glasses 1, cafeman 1.
- Açılış: `u5d1_c21` (sahne, S2.sec, ilora_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kitab və əşya rəfi** (`rəf`). Alt-səhnələr: Masa (`masa`); Otaq (`otaq`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: açılış yaxın rəf; orta. Əsas əşyalar: kitab, qələm.
- Şəkil örtüyü: mövcud: ilora_talk; HD qaralama: —; kodla: DrawnScene_shelf; **YENİ**: book.

**Əvvəlki dərs (U5.d1) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ masa/qapı); ortaq fon: kod:DrawnScene_table; üz oxşarlığı 83%. Təklif: əsas yer fərqlidir (masa ↔ rəf); işıq eynidir (gün). Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U5.d2) ilə müqayisə.** Ölçülən: əsas yer eynidir (masa/qapı: 2/8 tapşırıq, qonşuda 4/8); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (rəf ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (masa/qapı → masa/qapı); indiki xəritədə fon/yer dəyişməlidir.

### U5.d2: Bu sənindir? (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: masa/qapı 4, kafe 3; rəqəmsal/yeri tanınmayan 1
- B fonları: bg_cafe_table ×4. Üzlər: ilora 5, tessa 3, lamir 1.
- Açılış: `u5d2_c03` (sahne, L1.tap, tessa_talk|ilora_talk). Orta/yüksək risk tapşırığı: 2.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kafe masasında itmiş əşya: çətir, stəkan, noutbuk** (`kafe`). Alt-səhnələr: Yaxın əşya (`masa`); Mesaj (`çat`).
- İşıq / gün vaxtı: günorta. Kamera qarışığı: açılış orta; yaxın əşya. Əsas əşyalar: çətir, stəkan, noutbuk.
- Şəkil örtüyü: mövcud: bg_cafe_table, umbrella, tea_cup; HD qaralama: —; kodla: —; **YENİ**: laptop.

**Əvvəlki dərs (U5.d1_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (masa/qapı: 2/8 tapşırıq, qonşuda 4/8); üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (rəf ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (masa/qapı → masa/qapı); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U5.d3) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (masa/qapı ↔ otaq/rəf/dolab); üz oxşarlığı 100%. Təklif: əsas yer fərqlidir (kafe ↔ otaq); işıq günorta ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

### U5.d3: Telefonum haradadır? (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: otaq/rəf/dolab 3, ev/mətbəx 1, kafe 1; rəqəmsal/yeri tanınmayan 2
- B fonları: kod:DrawnScene_room ×5. Üzlər: ilora 4, lamir 3, tessa 1.
- Açılış: `u5d3_c02` (yungul, R1.kime, ilora_neutral). Orta/yüksək risk tapşırığı: 3.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **İloranın otağı: Telefonum haradadır?** (`otaq`). Alt-səhnələr: Qısa (`kafe`); Mesaj (`çat`).
- İşıq / gün vaxtı: axşam, lampa. Kamera qarışığı: açılış orta; yaxın stul altı. Əsas əşyalar: telefon, stul.
- Şəkil örtüyü: mövcud: ilora_think, phone; HD qaralama: —; kodla: DrawnScene_room; **YENİ**: —.

**Əvvəlki dərs (U5.d2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (masa/qapı ↔ otaq/rəf/dolab); üz oxşarlığı 100%. Təklif: əsas yer fərqlidir (kafe ↔ otaq); işıq günorta ↔ axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U5.d3_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otaq/rəf/dolab ↔ kafe); ortaq fon: kod:DrawnScene_room; üz oxşarlığı 100%. Təklif: əsas yer fərqlidir (otaq ↔ mətbəx); işıq axşam ↔ səhər. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U5.d3_2: Telefonum haradadır? (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: kafe 1, masa/qapı 1; rəqəmsal/yeri tanınmayan 5
- B fonları: kod:DrawnScene_room ×4. Üzlər: ilora 6, tessa 2, lamir 2.
- Açılış: `u5d3_c21` (sahne, S1.cavab, ilora_think). Orta/yüksək risk tapşırığı: 2.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Mətbəx variantı: yerləşdirmə, çanta** (`mətbəx`). Alt-səhnələr: Otaq (`otaq`); Mesaj (`çat`).
- İşıq / gün vaxtı: səhər. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: çanta, qutu.
- Şəkil örtüyü: mövcud: bg_kitchen_table, ilora_think, backpack; HD qaralama: —; kodla: —; **YENİ**: box.
- Hekayə davamı (`cont`): əvvəlki dərslə eyni yer məntiqlidir.

**Əvvəlki dərs (U5.d3) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (otaq/rəf/dolab ↔ kafe); ortaq fon: kod:DrawnScene_room; üz oxşarlığı 100%. Təklif: əsas yer fərqlidir (otaq ↔ mətbəx); işıq axşam ↔ səhər. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U5.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ ev/mətbəx); ortaq fon: kod:DrawnScene_room; üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (mətbəx ↔ evqapı); işıq səhər ↔ səhər tələsik. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U5.d4: Açarlarım haradadır? (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 3 / şəkilsiz 1. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ev/mətbəx 5, masa/qapı 2; rəqəmsal/yeri tanınmayan 1
- B fonları: kod:DrawnScene_room ×3, new:bg_home_door ×1. Üzlər: bun 3, ilora 2, lamir 1, tessa 1.
- Açılış: `u5d4_c03` (sahne, L1.tap, ilora_think). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Giriş dəhlizi: Açarlarım haradadır? ayaqqabı, çanta** (`evqapı`). Alt-səhnələr: Otaq (`otaq`); Mesaj (`çat`).
- İşıq / gün vaxtı: səhər tələsik. Kamera qarışığı: açılış orta; yaxın açar. Əsas əşyalar: açar, ayaqqabı.
- Şəkil örtüyü: mövcud: keys, backpack; HD qaralama: 15-Apartment.png; kodla: —; **YENİ**: shoes.

**Əvvəlki dərs (U5.d3_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ ev/mətbəx); ortaq fon: kod:DrawnScene_room; üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (mətbəx ↔ evqapı); işıq səhər ↔ səhər tələsik. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U5.d4_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ masa/qapı); ortaq fon: kod:DrawnScene_room; üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (evqapı ↔ otaq); işıq səhər tələsik ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U5.d4_2: Açarlarım haradadır? (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: masa/qapı 1; rəqəmsal/yeri tanınmayan 6
- B fonları: kod:DrawnScene_room ×2. Üzlər: ilora 4, lamir 4, tessa 1.
- Açılış: `u5d4_c22` (yungul, S1.novbe, lamir_talk|ilora_think). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Yataq otağı variantı: açar axtarışı** (`otaq`). Alt-səhnələr: Mesaj (`çat`); Qapı (`evqapı`).
- İşıq / gün vaxtı: axşam. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: açar, çanta.
- Şəkil örtüyü: mövcud: ilora_think, lamir_talk, backpack; HD qaralama: —; kodla: DrawnScene_room; **YENİ**: —.

**Əvvəlki dərs (U5.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ masa/qapı); ortaq fon: kod:DrawnScene_room; üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (evqapı ↔ otaq); işıq səhər tələsik ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U5.d5) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (masa/qapı ↔ kafe); üz oxşarlığı 75%. Təklif: əsas yer fərqlidir (otaq ↔ rəf); işıq axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U5.d5: Hansı rəngdədir? (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kafe 6, otaq/rəf/dolab 1; rəqəmsal/yeri tanınmayan 0
- B fonları: kod:DrawnScene_shelf ×4, bg_cafe_table ×1. Üzlər: glasses 3, ilora 2, tessa 2, lamir 1.
- Açılış: `u5d5_c03` (sahne, L1.tap, glasses_talk). Orta/yüksək risk tapşırığı: 2.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Mağaza/ev rəfi: Hansı rəngdədir?** (`rəf`). Alt-səhnələr: Kafe (`kafe`); Şəkil (`çat`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: açılış yaxın rəf; orta. Əsas əşyalar: çanta, çətir, fincan.
- Şəkil örtüyü: mövcud: backpack, umbrella, glasses_talk; HD qaralama: —; kodla: DrawnScene_shelf; **YENİ**: —.

**Əvvəlki dərs (U5.d4_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (masa/qapı ↔ kafe); üz oxşarlığı 75%. Təklif: əsas yer fərqlidir (otaq ↔ rəf); işıq axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U5.d5_2) ilə müqayisə.** Ölçülən: əsas yer eynidir (kafe: 6/7 tapşırıq, qonşuda 4/8); ortaq fon: bg_cafe_table, kod:DrawnScene_shelf; üz oxşarlığı 100%. Təklif: əsas yer fərqlidir (rəf ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kafe → kafe); indiki xəritədə fon/yer dəyişməlidir.

### U5.d5_2: Hansı rəngdədir? (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kafe 4, otaq/rəf/dolab 1; rəqəmsal/yeri tanınmayan 3
- B fonları: kod:DrawnScene_shelf ×3, bg_cafe_table ×1. Üzlər: tessa 4, ilora 3, lamir 1, glasses 1.
- Açılış: `u5d5_c21` (yungul, S1.ozun, ilora_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kafe: rəng sualı, günorta** (`kafe`). Alt-səhnələr: Rəf (`rəf`); Şəkil (`çat`).
- İşıq / gün vaxtı: günorta. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: çətir, çanta.
- Şəkil örtüyü: mövcud: bg_cafe_table, umbrella, tessa_talk; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U5.d5) ilə müqayisə.** Ölçülən: əsas yer eynidir (kafe: 6/7 tapşırıq, qonşuda 4/8); ortaq fon: bg_cafe_table, kod:DrawnScene_shelf; üz oxşarlığı 100%. Təklif: əsas yer fərqlidir (rəf ↔ kafe); işıq gün ↔ günorta. Risk (ölçülən): yüksək. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kafe → kafe); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U5.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ ev/mətbəx); ortaq fon: bg_cafe_table; üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (kafe ↔ kurs); işıq günorta ↔ səhər. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U5.d6: Bir qələm olar? (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ev/mətbəx 2, kafe 2; rəqəmsal/yeri tanınmayan 4
- B fonları: bg_course_morning ×4, bg_cafe_table ×1. Üzlər: tessa 5, ilora 5, lamir 4, bun 2.
- Açılış: `u5d6_c04` (sahne, S1.basla, tessa_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kurs masası: Bir qələm olar? qələm, kitab, şarj** (`kurs`). Alt-səhnələr: Kafe (`kafe`); Mesaj (`çat`).
- İşıq / gün vaxtı: səhər. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: qələm, kitab, şarj.
- Şəkil örtüyü: mövcud: bg_course_morning, tessa_listen; HD qaralama: —; kodla: —; **YENİ**: pen, book, charger.

**Əvvəlki dərs (U5.d5_2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ ev/mətbəx); ortaq fon: bg_cafe_table; üz oxşarlığı 60%. Təklif: əsas yer fərqlidir (kafe ↔ kurs); işıq günorta ↔ səhər. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U5.d7) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ xəritə); üz oxşarlığı 75%. Təklif: əsas yer fərqlidir (kurs ↔ xəritə); işıq səhər ↔ yağışlı. Risk (ölçülən): yox. Düzəliş: —

### U5.d7: Çətirin məndədir! (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 2 / yüngül 6 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: xəritə 2, kafe 1, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 4
- B fonları: new:map_city ×2. Üzlər: tessa 4, ilora 4, lamir 1.
- Açılış: `u5d7_c03` (yungul, L1.tap, tessa_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Şəhər xəritəsi, yağış: Çətirin məndədir!** (`xəritə`). Alt-səhnələr: Yağışlı küçə (`küçə`); Zəng (`çat`).
- İşıq / gün vaxtı: yağışlı, boz. Kamera qarışığı: açılış geniş xəritə; orta. Əsas əşyalar: çətir, xəritə.
- Şəkil örtüyü: mövcud: umbrella, tessa_talk; HD qaralama: —; kodla: —; **YENİ**: map_city.

**Əvvəlki dərs (U5.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ xəritə); üz oxşarlığı 75%. Təklif: əsas yer fərqlidir (kurs ↔ xəritə); işıq səhər ↔ yağışlı. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U5.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (xəritə ↔ kafe); üz oxşarlığı 43%. Təklif: əsas yer fərqlidir (xəritə ↔ kafe); işıq yağışlı ↔ günorta→axşam. Risk (ölçülən): yox. Düzəliş: —

### U5.d8: Bölmə söhbəti (11 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 7 / yüngül 4 / şəkilsiz 0. Fonsuz səhnə: 3.
- Xəritə mətnindən yerlər: kafe 2, ofis 1, masa/qapı 1, idman zalı 1; rəqəmsal/yeri tanınmayan 5
- B fonları: bg_cafe_table ×1, kod:DrawnScene_shelf ×1, bg_course_morning ×1, kod:DrawnScene_room ×1. Üzlər: tessa 4, lamir 4, ilora 3, glasses 2.
- Açılış: `u5d8_c03` (sahne, L1.tap, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Bölmə sonu: kafe və qayıdış** (`kafe`). Alt-səhnələr: Kurs (`kurs`); Rəf (`rəf`); Otaq (`otaq`).
- İşıq / gün vaxtı: günorta→axşam. Kamera qarışığı: hər sətir başqa plan. Əsas əşyalar: çanta, çətir.
- Şəkil örtüyü: mövcud: bg_cafe_table, bg_course_morning; HD qaralama: —; kodla: DrawnScene_shelf, DrawnScene_room; **YENİ**: —.

**Əvvəlki dərs (U5.d7) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (xəritə ↔ kafe); üz oxşarlığı 43%. Təklif: əsas yer fərqlidir (xəritə ↔ kafe); işıq yağışlı ↔ günorta→axşam. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U5.exam) ilə müqayisə.** Ölçülən: əsas yer eynidir (kafe: 2/11 tapşırıq, qonşuda 5/14); ortaq fon: kod:DrawnScene_room, kod:DrawnScene_shelf; üz oxşarlığı 86%. Təklif: əsas yer fərqlidir (kafe ↔ ofis); işıq günorta→axşam ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kafe → kafe); indiki xəritədə fon/yer dəyişməlidir.

### U5.exam: Bölmə 5 imtahanı (14 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 7 / yüngül 7 / şəkilsiz 0. Fonsuz səhnə: 2.
- Xəritə mətnindən yerlər: kafe 5, masa/qapı 1, ofis 1, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 5
- B fonları: kod:DrawnScene_room ×3, kod:DrawnScene_shelf ×1, new:bg_train ×1. Üzlər: ilora 6, tessa 5, lamir 3, glasses 2.
- Açılış: `u5x_c02` (sahne, S1.cavab, tessa_talk|new:pose_pointing). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **İtmiş əşyalar masası** (`ofis`). Alt-səhnələr: Otaq (`otaq`); Rəf (`rəf`); Masa (`masa`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: hər sətir başqa plan. Əsas əşyalar: telefon, kitab.
- Şəkil örtüyü: mövcud: phone, notebook; HD qaralama: —; kodla: DrawnScene_room; **YENİ**: bg_office.

**Əvvəlki dərs (U5.d8) ilə müqayisə.** Ölçülən: əsas yer eynidir (kafe: 2/11 tapşırıq, qonşuda 5/14); ortaq fon: kod:DrawnScene_room, kod:DrawnScene_shelf; üz oxşarlığı 86%. Təklif: əsas yer fərqlidir (kafe ↔ ofis); işıq günorta→axşam ↔ gün. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kafe → kafe); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U6.d1) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ masa/qapı); üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (ofis ↔ mətbəx); işıq gün ↔ səhər. Risk (ölçülən): yox. Düzəliş: —


## Bölmə 6

### U6.d1: Çay, yoxsa qəhvə? (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: masa/qapı 1, ev/mətbəx 1; rəqəmsal/yeri tanınmayan 5
- B fonları: bg_kitchen_table ×3, new:bg_home_door ×1. Üzlər: tessa 4, ilora 4, lamir 2, pose 1.
- Açılış: `u6d1_c02` (sahne, S1.cavab, tessa_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Ev mətbəxi səhər: Çay, yoxsa qəhvə?** (`mətbəx`). Alt-səhnələr: Qapıda qonaq (`evqapı`); Mesaj (`çat`).
- İşıq / gün vaxtı: səhər, isti. Kamera qarışığı: açılış orta; yaxın qəhvə. Əsas əşyalar: çay, qəhvə.
- Şəkil örtüyü: mövcud: bg_kitchen_table, tea_cup, coffee_black, tessa_talk; HD qaralama: —; kodla: —; **YENİ**: —.

**Əvvəlki dərs (U5.exam) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ masa/qapı); üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (ofis ↔ mətbəx); işıq gün ↔ səhər. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U6.d2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (masa/qapı ↔ ev/mətbəx); ortaq fon: bg_kitchen_table; üz oxşarlığı 80%. Təklif: əsas yer fərqlidir (mətbəx ↔ otaq); işıq səhər ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U6.d2: Qəhvə sevirəm (6 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 2 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: ev/mətbəx 2, mağaza/bazar/kassa 1; rəqəmsal/yeri tanınmayan 3
- B fonları: bg_kitchen_table ×3. Üzlər: bun 2, pose 2, ilora 2, tessa 2.
- Açılış: `u6d2_c03` (sahne, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Qonaq otağı divanı: qəhvə sevirəm, axşam** (`otaq`). Alt-səhnələr: Qəhvə qabı (`mətbəx`); Qəhvə alma (`kassa`).
- İşıq / gün vaxtı: axşam, isti. Kamera qarışığı: açılış orta; yaxın. Əsas əşyalar: qəhvə qabı.
- Şəkil örtüyü: mövcud: coffee_black, bun_talk; HD qaralama: —; kodla: DrawnScene_room; **YENİ**: coffee_pot.

**Əvvəlki dərs (U6.d1) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (masa/qapı ↔ ev/mətbəx); ortaq fon: bg_kitchen_table; üz oxşarlığı 80%. Təklif: əsas yer fərqlidir (mətbəx ↔ otaq); işıq səhər ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U6.d3) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ mağaza/bazar/kassa); üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (otaq ↔ bazar); işıq axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

### U6.d3: Bazarda (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 4 / şəkilsiz 1. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: mağaza/bazar/kassa 5, ev/mətbəx 1, kafe 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_market ×2. Üzlər: ilora 3, tessa 3, lamir 2, bun 1.
- Açılış: `u6d3_c03` (sahne, L1.tap, bun_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Bazar: meyvə və sifariş, günorta** (`bazar`). Alt-səhnələr: Kafe (`kafe`); Mesaj (`çat`).
- İşıq / gün vaxtı: gün, açıq hava. Kamera qarışığı: açılış geniş; orta; yaxın meyvə. Əsas əşyalar: meyvə, qutu.
- Şəkil örtüyü: mövcud: tessa_talk; HD qaralama: —; kodla: —; **YENİ**: bg_market, fruit_set.

**Əvvəlki dərs (U6.d2) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ mağaza/bazar/kassa); üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (otaq ↔ bazar); işıq axşam ↔ gün. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U6.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (mağaza/bazar/kassa ↔ ev/mətbəx); üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (bazar ↔ mətbəx); işıq gün ↔ gecə. Risk (ölçülən): yox. Düzəliş: —

### U6.d4: Acmışam (7 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 3 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: ev/mətbəx 3, mağaza/bazar/kassa 1, qatar 1, kafe 1; rəqəmsal/yeri tanınmayan 1
- B fonları: new:bg_train ×1, bg_kitchen_table ×1, bg_cafe_table ×1. Üzlər: tessa 3, bun 2, pose 2, ilora 1.
- Açılış: `u6d4_c03` (yungul, S1.basla, ilora_smile). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Soyuducu işığı, gec axşam: Acmışam** (`mətbəx`). Alt-səhnələr: Səfər (`qatar`); Qısa (`kafe`).
- İşıq / gün vaxtı: gecə, soyuducu işığı. Kamera qarışığı: açılış yaxın; orta. Əsas əşyalar: su, pendir, boşqab.
- Şəkil örtüyü: mövcud: bg_kitchen_table, water_glass, cheese; HD qaralama: —; kodla: —; **YENİ**: plate.

**Əvvəlki dərs (U6.d3) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (mağaza/bazar/kassa ↔ ev/mətbəx); üz oxşarlığı 67%. Təklif: əsas yer fərqlidir (bazar ↔ mətbəx); işıq gün ↔ gecə. Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U6.d5) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kafe); ortaq fon: bg_cafe_table; üz oxşarlığı 71%. Təklif: əsas yer fərqlidir (mətbəx ↔ kafe); işıq gecə ↔ günorta. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

### U6.d5: Kafedə (9 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 5 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kafe 5, masa/qapı 2, mağaza/bazar/kassa 2; rəqəmsal/yeri tanınmayan 0
- B fonları: bg_cafe_table ×2, new:bg_cafe_counter ×2. Üzlər: glasses 5, lamir 2, pose 1, bun 1.
- Açılış: `u6d5_c02` (yungul, S1.cavab, glasses_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Kafedə sifariş: kassa və masa** (`kafe`). Alt-səhnələr: Qısa (`mətbəx`); Mesaj (`çat`).
- İşıq / gün vaxtı: günorta. Kamera qarışığı: açılış orta; yaxın menyu. Əsas əşyalar: sendviç, salat.
- Şəkil örtüyü: mövcud: bg_cafe_table, glasses_talk; HD qaralama: —; kodla: —; **YENİ**: bg_cafe_counter, sandwich.

**Əvvəlki dərs (U6.d4) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kafe); ortaq fon: bg_cafe_table; üz oxşarlığı 71%. Təklif: əsas yer fərqlidir (mətbəx ↔ kafe); işıq gecə ↔ günorta. Risk (ölçülən): aşağı. Düzəliş: Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.

**Növbəti dərs (U6.d6) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ ev/mətbəx); üz oxşarlığı 62%. Təklif: əsas yer fərqlidir (kafe ↔ mətbəx); işıq eynidir (günorta). Risk (ölçülən): yox. Düzəliş: —

### U6.d6: Çox dadlıdır! (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 5 / yüngül 2 / şəkilsiz 1. Fonsuz səhnə: 3.
- Xəritə mətnindən yerlər: ev/mətbəx 2, ziyafət/ad günü 1; rəqəmsal/yeri tanınmayan 5
- B fonları: bg_kitchen_table ×2. Üzlər: ilora 5, grandma 5, bun 2, tessa 2.
- Açılış: `u6d6_c02` (sahne, S1.cavab, ilora_talk|new:grandma|new:pose_hold_item). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Nənənin mətbəxi: Çox dadlıdır! nahar masası** (`mətbəx`). Alt-səhnələr: Ailə masası (`party`); Foto (`çat`).
- İşıq / gün vaxtı: günorta, isti-sarı. Kamera qarışığı: açılış orta; yaxın şorba. Əsas əşyalar: şorba, tort.
- Şəkil örtüyü: mövcud: bg_kitchen_table, tessa_thanks; HD qaralama: —; kodla: —; **YENİ**: grandma, soup_bowl.

**Əvvəlki dərs (U6.d5) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (kafe ↔ ev/mətbəx); üz oxşarlığı 62%. Təklif: əsas yer fərqlidir (kafe ↔ mətbəx); işıq eynidir (günorta). Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U6.d7) ilə müqayisə.** Ölçülən: əsas yer eynidir (ev/mətbəx: 2/8 tapşırıq, qonşuda 1/8); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (mətbəx ↔ çat); işıq günorta ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (ev/mətbəx → ev/mətbəx); indiki xəritədə fon/yer dəyişməlidir.

### U6.d7: Ən sevdiyin yemək (8 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 0 / yüngül 8 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: ev/mətbəx 1, ziyafət/ad günü 1, kafe 1; rəqəmsal/yeri tanınmayan 5
- B fonları: yoxdur. Üzlər: ilora 4, lamir 4, tessa 2.
- Açılış: `u6d7_c02` (yungul, W1.cavab, tessa_neutral). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Ən sevdiyin yemək: çat və yemək şəkilləri** (`çat`). Alt-səhnələr: Kafe (`kafe`); Mətbəx (`mətbəx`).
- İşıq / gün vaxtı: axşam. Kamera qarışığı: açılış çat; yaxın şəkil. Əsas əşyalar: telefon, yemək foto.
- Şəkil örtüyü: mövcud: ilora_talk, lamir_talk, phone; HD qaralama: —; kodla: —; **YENİ**: food_photos.

**Əvvəlki dərs (U6.d6) ilə müqayisə.** Ölçülən: əsas yer eynidir (ev/mətbəx: 2/8 tapşırıq, qonşuda 1/8); üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (mətbəx ↔ çat); işıq günorta ↔ axşam. Risk (ölçülən): aşağı. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (ev/mətbəx → ev/mətbəx); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs (U6.d8) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kafe); üz oxşarlığı 75%. Təklif: əsas yer fərqlidir (çat ↔ kafe); işıq eynidir (axşam). Risk (ölçülən): yox. Düzəliş: —

### U6.d8: Bölmə söhbəti (11 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 3 / yüngül 8 / şəkilsiz 0. Fonsuz səhnə: 0.
- Xəritə mətnindən yerlər: kafe 5, mağaza/bazar/kassa 3, masa/qapı 1; rəqəmsal/yeri tanınmayan 2
- B fonları: new:bg_cafe_counter ×3. Üzlər: tessa 7, bun 3, lamir 1, ilora 1.
- Açılış: `u6d8_c03` (sahne, L1.hazirla, tessa_talk). Orta/yüksək risk tapşırığı: 1.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Bölmə sonu: kafe və kassa** (`kafe`). Alt-səhnələr: Bazar (`bazar`); Ev (`mətbəx`).
- İşıq / gün vaxtı: axşam. Kamera qarışığı: hər sətir başqa plan. Əsas əşyalar: qəhvə, çay, sendviç.
- Şəkil örtüyü: mövcud: tessa_talk, bun_talk, coffee_black; HD qaralama: —; kodla: —; **YENİ**: bg_cafe_counter.

**Əvvəlki dərs (U6.d7) ilə müqayisə.** Ölçülən: əsas yer fərqlidir (ev/mətbəx ↔ kafe); üz oxşarlığı 75%. Təklif: əsas yer fərqlidir (çat ↔ kafe); işıq eynidir (axşam). Risk (ölçülən): yox. Düzəliş: —

**Növbəti dərs (U6.exam) ilə müqayisə.** Ölçülən: əsas yer eynidir (kafe: 5/11 tapşırıq, qonşuda 5/15); ortaq fon: new:bg_cafe_counter; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (kafe ↔ ofis); işıq axşam ↔ gün. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kafe → kafe); indiki xəritədə fon/yer dəyişməlidir.

### U6.exam: Bölmə 6 imtahanı (15 tapşırıq)

**ÖLÇÜLƏN**
- Bölgü: səhnə 4 / yüngül 11 / şəkilsiz 0. Fonsuz səhnə: 1.
- Xəritə mətnindən yerlər: kafe 5, ofis 3, ev/mətbəx 3, mağaza/bazar/kassa 2; rəqəmsal/yeri tanınmayan 2
- B fonları: new:bg_cafe_counter ×2, new:bg_market ×1. Üzlər: glasses 5, ilora 5, lamir 2, tessa 2.
- Açılış: `u6x_c02` (yungul, S1.cavab, glasses_talk). Orta/yüksək risk tapşırığı: 0.

**TƏKLİF (vizual kimlik)**
- Əsas yer: **Nahar fasiləsi: ofis mətbəxi, kofe, tort** (`ofis`). Alt-səhnələr: Kafe (`kafe`); Bazar (`bazar`); Ev (`mətbəx`).
- İşıq / gün vaxtı: gün. Kamera qarışığı: hər sətir başqa plan. Əsas əşyalar: qəhvə, tort.
- Şəkil örtüyü: mövcud: coffee_black; HD qaralama: —; kodla: —; **YENİ**: bg_office, bg_cafe_counter, cake.

**Əvvəlki dərs (U6.d8) ilə müqayisə.** Ölçülən: əsas yer eynidir (kafe: 5/11 tapşırıq, qonşuda 5/15); ortaq fon: new:bg_cafe_counter; üz oxşarlığı 50%. Təklif: əsas yer fərqlidir (kafe ↔ ofis); işıq axşam ↔ gün. Risk (ölçülən): orta. Düzəliş: Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (kafe → kafe); indiki xəritədə fon/yer dəyişməlidir.

**Növbəti dərs:** yoxdur (kursun son dərsi).

