# B — Personajların mərhələli təqdimatı və imtahan çətinliyi (Tapşırıq 2, analitik B)

15 dekabr 2026. Sahibin qərarları 2 və 3: `../TAPSIRIQ_2_SAHIB_QERARLARI.md`.
**Bu sənəd yalnız analiz və təklifdir.** Heç bir dərs, imtahan, səs və ya kod faylı dəyişməyib. Telefonda heç nə yoxlanmayıb.
Hər rəqəm aşağıdakı skriptlərdən gəlir (repo kökündən işə sal):

| Skript | Nə verir |
|---|---|
| `tools/b2_personaj.py` | personajların ilk görünüşü, bölmə üzrə say, yerlər, U1–U3-də Tessa, U1–U3-də işlənən Tessa səs faylları, pool |
| `tools/b2_tessa_fix.py` | U1–U3-də Tessa olan 41 tapşırıq və hər Tessa sətri üçün səs alternativi (tətbiqdəki fayllara görə) |
| `tools/b2_imtahan.py [--tasks]` | dərs və imtahan müqayisəsi (D, kömək, təkrar, xatırlama, birləşmə, dinləmə), R31, hər imtahan tapşırığı |
| `tools/b2_teklif_yoxla.py` | imtahan təkliflərindəki 41 ingiliscə sətrin hər sözü həmin bölməyə qədər öyrədilibmi; eşidilən sətrin səs faylı varmı |

Mənbələr: `BUTUN_640_TAPSIRIQ_XERITESI.csv` (640 sətir, sıra = kurs sırası), `is/map/out/*.json`, `agilli/C_metrics.json`, `agilli/B_vizual_teq.csv`, `src/data/audioFiles.ts` + `remoteAudioFiles.ts` (tətbiqdəki səslər), `audio/audio_manifest.json` (səs faylı harada işlənir).

---

## 0. Qısa nəticə

1. Kanon aydındır: Tessa **Bölmə 4-dən** gəlir (5 mənbə, §1.1). Amma xəritədə Tessa U1–U3-də **41 tapşırıqda** var (32 əsas tapşırıq + 9 yalnız review). Əvvəlki "17" rəqəmi yalnız fiqur və səs sayırdı; mən adı, səsi, fiquru və review-u ayrıca saydım.
2. Canlı tətbiqdə də belədir: U1–U3 fayllarında `'F'` (Tessa) və ya "Tessa" 46 yerdə var (U1 18, U2 17, U3 11). Tessanın səsi ilə yazılmış **41 səs faylı** U1–U3 tapşırıqlarında işlənir.
3. 41 tapşırığın hamısı **yeni səssiz** düzələ bilər, 12-si istisna. 12 tapşırıqda 10 qısa sətir yalnız Tessa səsində var ("You too.", "Please.", "double L" və s.). Onlar üçün sahib seçməlidir: 10 yeni adsız qadın səsi, ya da Tessa səsi "adsız dost" kimi qalsın (KAN-7).
4. Təklif olunan xəritə: U1 İlora + Lamir; U2–U3 yeni adam yoxdur, yalnız adsız rollar və yeni yerlər (otel, zal, hava limanı, dil klubu); U4 Tessa (onu İlora tanış edir) və ailələr; U5-də Tessa Lamirlə tanış olur (serial kanonu); U6-da İloranın nənəsi, bazar, kafe.
5. **İmtahanlar dərsdən yüngüldür — R31 düzdür:** U3 −0.62, U4 −0.63, U6 −0.72 bal (orta D). U5 −0.34 (hədd daxilində). U1 və U2 dərsdən çətindir.
6. Amma D köməyi saymır. İmtahanda Kömək **0**, dərsdə orta **2.83** pillə var. Yeni söz xalı çıxılanda fərq kiçilir: U3 −0.38, U4 −0.45, U6 −0.27, U5 +0.01.
7. İmtahanın əsl yüngüllüyü başqa yerdədir. Cavab cümləsinin **55%-i** dərsdə hərfi görünüb (dərsdə 29%). İstehsal tapşırıqlarının **32%-ində** nə deyiləcəyini kart və ya şəkil verir (dərsdə 15%; U6-da 78%). Uzun müstəqil cavab: U4 14%, U6 7%.
8. İmtahan D-si bölmədən bölməyə **düşür**: 4.57 → 3.87 → 3.77 → 3.57 → 3.86 → 3.53. Sahibin istədiyi isə əksidir: U1 ən asan, U6 ən çətin olsun.
9. Həqiqi dinləmə: imtahanlardakı 20 dinləmə tapşırığından yalnız **7-si** mənanı anlamağı tələb edir (əl ilə baxdım). 7-si rəqəm və ya hərf köçürməsidir, 6-sı bir açar sözü tanımaqdır.
10. Plan: 24 imtahan tapşırığına konkret dəyişiklik təklif edirəm (§2.7): 23-ü çətinləşdirmə, 1-i Tessa düzəlişidir. Təkliflərdəki 41 ingiliscə sətrin hamısı yoxlanıb: **öyrədilməmiş söz 0**. Yeni səs yalnız 1 sətrə lazımdır, o da istəyə bağlıdır.

---

# HİSSƏ 1 — Personajlar

## 1.1 Kanon faktları (mənbə ilə)

| Fakt | Mənbə |
|---|---|
| Tessa ABŞ-dan qadındır, **Bölmə 4-dən** işlənir. Birdəfəlik xarici danışanlar adsızdır ("Yeni tanış") | `src/config/characters.ts:33-35` |
| `'F'` Tessa yalnız Bölmə 4-dən. Bili tapşırıqlarda danışmır, yalnız müəllimdir | `docs/BIRTALK.md:292` |
| Xarici dost `{F}` Bölmə 4-dən gəlir. Dördüncü adlı personaj yoxdur | `docs/BIRTALK.md:102` |
| Serial: "Tessa Bölmə 4-dən gəlir" | `docs/SERIAL_HEKAYE.md:16` |
| Serial 4: İlora ABŞ-dan gələn rəfiqəsi Tessanı kafeyə gətirir. Tessa ilk dəfə danışır | `docs/serial/hisse-04.md:3`, `:6`; `SERIAL_HEKAYE.md:55` |
| Serial 5: **Tessa ilə Lamir tanış olur** | `SERIAL_HEKAYE.md:56` |
| Serial 6: İlora, Tessa və nənə; yemək mövzusu | `SERIAL_HEKAYE.md:57` |
| Rollar: İlora menyu ilə və adamlarla danışır; Lamir təmir edir, həmişə gecikir; Tessa cəsarətlidir, xarici müştərilərlə o danışır | `SERIAL_HEKAYE.md:45` |
| İlk görünüş: İlora `d1_c03`, Lamir `d1_c09`, Tessa `u4d1_c03` | `PERSONAJ_YADDASI_VE_SENARILER.md:40-42` |
| Adlı personajın sabit faktı dinləmə hədəfi olmur | `PERSONAJ…:29` |
| Tessa səsi Bölmə 4-dən əvvəl adsız sətirdə də işlənməsin (təklif) | `PERSONAJ…:160` |
| KAN-2: U1-dəki Tessa "adsız dosta keçsin" (tövsiyə). KAN-7: "səs = kimlik" yalnız adı çəkilən sətirlərə aiddir (tövsiyə) | `ACIQ_SUALLAR_VE_QERARLAR.md:191`, `:196` |
| Tessanın, İloranın və Lamirin ailə, əşya və yemək faktları | `PERSONAJ…:52-89` (§2.1) |
| Öyrənənin bacısının adı **Lina**dır (sahibin qərarı). Lala Elvinin həyat yoldaşıdır | `ACIQ…` KAN-12; `PERSONAJ…:106` |

Qeyd: `characters.ts:34` deyir: "Used from Bölmə 4 on, **where the learner already knows her**". U1–U3-dən Tessa çıxanda bu şərh köhnələcək. Təklif: şərh "Bölmə 4-də İlora onu tanış edir" kimi yazılsın. Bu kod şərhidir, ona görə sahibin təsdiqi lazımdır.

## 1.2 İndiki vəziyyət: bölmə üzrə say (`b2_personaj.py` §2, §3)

"Əsas" sayına tapşırığın özü daxildir: situasiyada ad, xəritədə rol səsi və ya fiqur. Review variantı ayrıca sayılır.

| Personaj / rol | İlk görünüş | U1 | U2 | U3 | U4 | U5 | U6 | yalnız review (U1…U6) |
|---|---|---|---|---|---|---|---|---|
| İlora | U1 D1 `d1_c03` (səsli mesaj) | 44 | 33 | 31 | 19 | 69 | 37 | 13/5/4/4/11/10 |
| Lamir | U1 D1 `d1_c09` (qrup çatı) | 43 | 31 | 29 | 18 | 43 | 21 | 13/4/4/6/30/33 |
| Tessa | **U1 D2 `d2_c05`** (kanon: U4) | **16** | **15** | **1** | 52 | 56 | 33 | 5/4/0/5/21/13 |
| adsız qadın səsi (strangerF) | U1 | 16 | 55 | 95 | 70 | 67 | 41 | — |
| adsız kişi səsi (strangerM) | U1 | 7 | 14 | 6 | 13 | 2 | 1 | — |
| "yeni tanış" (mətndə) | U1 D1 `d1_c04` | 16 | 8 | 64 | 12 | 1 | 0 | — |
| qonşu | U1 D4 `d4_c09` | 3 | 0 | 4 | 17 | 5 | 7 | — |
| kurs yoldaşı | U1 D3 `d3_c04` | 5 | 20 | 3 | 11 | 1 | 0 | — |
| kassir / işçi | U1 D6 `d6_c07` | 3 | 12 | 2 | 0 | 3 | 10 | — |
| resepsiyaçı / qeydiyyatçı | U1 D6 `d6_c07` | 3 | 12 | 9 | 0 | 0 | 0 | — |
| məşqçi | U2 D7 `u2d7a_c07` | 0 | 7 | 0 | 0 | 0 | 0 | — |
| sərnişin / yolçu | U3 D2 `u3d2b_c17` | 0 | 0 | 6 | 0 | 1 | 0 | — |
| nənə / baba | U4 D2 `u4d2b_c07` | 0 | 0 | 0 | 10 | 0 | 8 | — |
| satıcı / bazar | U6 D3 `u6d3_c03` | 0 | 0 | 0 | 0 | 0 | 8 | — |

İkinci dərəcəli adlar (situasiya mətnində): Nora U1 D3 `d3_c02`; Ali U1 D2 `d2_c04`; Murad U1 D3 (U4-də öyrənənin qardaşı, K2); Nigar U2X `u2x_c14`; Aysel U3 D1 `u3d1_c13`; Elvin və Lala U4 D3 `u4d3_drag`; Lina U4X `u4x_c11`. Leo (Tessanın oğlu) yalnız ingiliscə sətirdədir: `u4d5_c03` (`PERSONAJ…:56`).

**Yerlər** (`b2_personaj.py` §4, fon ilk dəfə harada görünür): U1 — ziyafət zalı, kafe masası, kurs səhəri. U2 — idman zalı, avtobus dayanacağı, hava limanı, otel. U3 — dil klubu, klub xəritəsi, hostel, ölkə xəritəsi. U4 — evin qapısı, ailə albomu. U5 — otaq, rəf, şəhər xəritəsi. U6 — kafe piştaxtası, bazar, mətbəx. **Yer prinsipi artıq işləyir:** hər bölmə yeni yerlər açır. Personajlarda isə Tessa bu prinsipi pozur.

**Kanal** (`b2_personaj.py` §8, situasiyada ad və yer sözü birlikdə): U2–U4-də İlora və Lamir əsasən çatdadır (U2-də İlora 4, U3-də 3 çat; kafe və kurs 0–2). U5-də hər üç personaj yenidən üz-üzə görünür: İlora kafedə 11, albomda 9, çatda 21.

## 1.3 Təklif: mərhələli təqdimat xəritəsi

| Bölmə | Yeni adlı adam | Necə tanış olur | Yeni yerlər və rollar | Köhnələr necə qayıdır |
|---|---|---|---|---|
| U1 Salamlaşma | **İlora** (D1), **Lamir** (D1 çat, D2 üz-üzə `d2_c08`) | İlora səsli mesajla salam verir (`d1_c03`). Lamir kursda yaxınlaşır və adını bilmir (`d2_c08`) | ziyafət, kafe, kurs; adsız qonaqlar, kassir | — |
| U2 Rəqəm və hərf | yoxdur | — | otel, zal, dayanacaq, hava limanı; qeydiyyatçı, məşqçi, sürücü, müəllim (Ms. Aliyeva) | İlora və Lamir çatda və oyunda: nömrə, e-poçt, sayma |
| U3 Ölkə və dil | yoxdur (Aysel bir dəfə) | — | dil klubu, hostel, qatar; xaricdən gələn adsız tanışlar | İlora video zəngdə dostlarını göstərir (`u3x_c08`). Lamir klub çatında (`u3x_c14`) |
| U4 Ailə | **Tessa** və ailələr: Tessanın oğlu Leo, qızı, bacısı, qardaşı (Elvin, K1 açıqdır); öyrənənin bacısı Lina, qardaşı Murad; İloranın bacısı və babası Kamal | **İlora ABŞ-dan gələn rəfiqəsi Tessanı tanış edir** (serial 4). Sonra Tessanın qonaqlığı (`u4d1_c03`). Tessa Lamiri hələ tanımır (`u4d1_c12`) | ev qapısı, ailə albomu; qonşu (17) | İlora Tessanı gətirir. Lamir yalnız şəkildə və çatda |
| U5 Əşyalar | yoxdur (yeni rollar: ofisiant qız, yanındakı oğlan) | **Tessa ilə Lamir tanış olur** (serial 5). Xəritədə ikisi U5-də 12 tapşırıqda birlikdədir | otaq, rəf, itmiş əşyalar, şəhər | Üçü birlikdə: kimin əşyası haradadır (İlora 69, Lamir 43, Tessa 56) |
| U6 Yemək | **İloranın nənəsi** (şam yeməyi onun evində, `u6x_c13`) | İloranın evində süfrə | kafe piştaxtası, bazar, mətbəx; satıcı, kassir | Tessa qəhvə sevir, İlora çay sevir (kanon). Lamir ofisdə (`u6x_c03`) |

**Münasibətin inkişafı (təklif, kanona uyğun):**
- **İlora:** U1 kurs yoldaşı və yeni dost → U2–U3 çat dostu (oyun, video zəng) → U4 Tessanı səninlə tanış edən körpü → U5 yaxın dost (çətir, çanta, otaq) → U6 evinə dəvət edən dost (nənə, süfrə).
- **Lamir:** U1 yeni tanış (`d2_c08`) → U2–U3 çatda zarafatcıl yoldaş ("həmişə gecikir", `SERIAL_HEKAYE.md:45`) → U4 öz ailəsini göstərir (qardaşı, nənəsi) → U5 "Kömək et" tapşırıqlarında səhv edən odur (`PERSONAJ…:88`), Tessa ilə tanış olur → U6 iş yoldaşı (ofis mətbəxi).
- **Tessa:** U4 İloranın rəfiqəsi, qonaq. Səninlə ailə şəkillərini paylaşır → U5 dostluq yaranır (əşyalar, "haradasan?") → U6 kafe və yemək dostu (qəhvə, pizza).
- **Bili:** heç bir tapşırıqda danışmır (`BIRTALK.md:292`). Yalnız izah və kömək verir. Dəyişiklik yoxdur.

**Mövzu bağlantıları:** İlora — salam, hal-əhval, çat, kafe, ailə (bacı), rəng (qırmızı çətir), çay. Lamir — tanışlıq, nömrə və sayma, iş və idman, "Kömək et", şorba. Tessa — ailə (Leo), ağ çanta, ağ telefon, qəhvə, meyvə, pizza. Nənə — süfrə, "I'm full". Faktlar: `PERSONAJ…:52-89`.

**Qaydalar (xəritə üçün):**
1. U4-dən əvvəl `friend` səsi, Tessa adı və Tessa fiquru olmur (`characters.ts:34`, `PERSONAJ…:160`). Bu, review variantlarına və pool-a da aiddir.
2. U4-də Tessanın ilk tapşırığı onu **tanış etməlidir**. İndi `u4d1_c03` "Tessanın qapısında qonaq qadın…" ilə başlayır, sanki öyrənən Tessanı artıq tanıyır. Təklif: situasiya mətninə "İloranın ABŞ-dan gələn rəfiqəsi Tessa qonaqlıq verir" yazılsın. Yalnız mətn dəyişir, yeni səs 0.
3. U4-də Tessa çox sıxdır: 52 tapşırıq, U4 D8-də 11/12 (KAN-6). Təklif: U4 D1–D2-də 3–5 tapşırıq, sonra artsın. Bu sayı A və C agentlərinin sıra planı ilə birlikdə yoxlanmalıdır.

## 1.4 U1–U3-də Tessa olan 41 tapşırıq və düzəliş (`b2_tessa_fix.py`)

Harada: **ad** — situasiya, iş və ya nəticə mətnində "Tessa"; **səs** — xəritədə `friend` sətri; **fiqur** — `B_vizual_teq.csv`-də tessa; **rv** — review və ya yazılı əkiz.
Səs sütunu tətbiqdəki faylları göstərir: `audioFiles.ts` + `remoteAudioFiles.ts`. "0" = yeni səs lazım deyil.

| # | ID | Harada | Tessanın sətri / rolu | Təklif | Səs | Sahib? |
|---|---|---|---|---|---|---|
| 1 | d2_c05 | ad, səs, fiqur | gedən qonaq "Bye!" | adsız qonaq qadın | strangerF var, 0 | — |
| 2 | d3_c13 | səs | "You too." (çat) | adsız qonaq | strangerF yoxdur | **bəli** |
| 3 | d3_c08 | fiqur; rv ad+səs | rv: "dostun Tessa", "You too." | fiqur adsız qadın olur; rv-də İlora | rv: girl/strangerF yoxdur | **bəli** (rv) |
| 4 | d4_c02 | səs | "Nice to meet you." | adsız qonaq | strangerF var, 0 | — |
| 5 | d4_c05 | rv səs | "I'm not great." | adsız oyunçu | strangerF var, 0 | — |
| 6 | d4_c08 | rv səs | "yeni yoldaş" (friend səsi) | adsız yoldaş | strangerF var, 0 | — |
| 7 | d5_c06 | səs | "Please." | adsız müştəri | strangerF yoxdur | **bəli** |
| 8 | d5_c07 | ad, fiqur; rv səs | kafedəki fiqur; rv "Thanks!" | adsız qadın | rv strangerF var, 0 | — |
| 9 | d5_c08 | ad, fiqur; rv səs | fiqur; rv "Please." | adsız qadın | rv: strangerF yoxdur | **bəli** (rv) |
| 10 | d5_c13 | səs | "Nice to meet you." | adsız tanış | strangerF var, 0 | — |
| 11 | d6_c02 | ad, səs, fiqur; rv | "How are you?"; rv "No problem." | adsız yoldaş; rv-də İlora | strangerF var; rv girl var, 0 | — |
| 12 | d6_c11 | rv ad (yazılı əkiz) | "Tessa səhvən…" | İlora | mətn, 0 | — |
| 13 | d7_c02 | rv ad+səs | rv "Bye!", yayındırıcı | adsız qadın | strangerF var, 0 | — |
| 14 | d7_c08 | rv ad | rv: "Lamir → Tessa" (emoji mesajı) | rv-də İlora | mətn, 0 | — |
| 15 | d8_c03 | ad, fiqur | ziyafətdə üç nəfərdən biri | adsız qadın | 0 | — |
| 16 | d8_c04 | ad, fiqur, rv | "Tessa səsli mesaj göndərib". Səs **girl**-dür | **İlora** (səs onsuz da İloranındır) | 0 | — |
| 17 | d8_c05 | səs, fiqur | "No problem." | adsız **kişi** (strangerM var) və ya qadın + yeni səs | strangerM var, 0 | seçim |
| 18 | d8_c13 | səs | "Nice to meet you!" | adsız qonaq | strangerF var, 0 | — |
| 19 | u1x_c06 | səs | "Sorry?" | adsız qadın | strangerF var, 0 | — |
| 20 | **u1x_c11** | ad, səs, fiqur | "Goodbye!" (üç yoldaşdan biri) | adsız kurs yoldaşı qadın. Tətbiqdə `unit1/exam.ts:106` `from: 'F'` → `'other'` | strangerF var, 0 | — |
| 21 | u1x_c14 | səs | oxu balonu "3" (səs faylı yoxdur) | rol dəyişir | 0 | — |
| 22 | u2d1a_c08 | ad, səs | "Zero, please." | adsız qonşu qadın | strangerF yoxdur | **bəli** |
| 23 | u2d1a_c10 | rv ad | rv mətni | rv-də adsız zal yoldaşı | 0 | — |
| 24 | u2d1b_c03 | rv ad+səs | rv "Seven, six" | rv-də Lamir qalsın, istiqamət dəyişməsin | yalnız friend faylı var | **bəli** (rv) |
| 25 | u2d1b_c09 | ad, səs | "Zero, one…" (çat oyunu) | adsız qrup üzvü | yalnız friend faylı var | **bəli** |
| 26 | u2d1b_c11 | ad, fiqur, rv | "Tessa yolu bilmir" | yeni qonşu qadın (və ya İlora) | mətn, 0 | — |
| 27 | u2d1b_c12 | ad, fiqur, rv | cavab "Seven? Thank you!" **boy** səsindədir | **Lamir** (səs onsuz da Lamirindir) | 0 | — |
| 28 | u2d2_c10 | ad, səs | "Thanks! — You're welcome." | adsız kurs yoldaşı | yalnız friend faylı var | **bəli** |
| 29 | u2d3a_c04 | ad, fiqur, rv | zəng edən dost (sətri yoxdur) | İlora | 0 | — |
| 30 | u2d3a_c13 | səs | "S, M…" | adsız yoldaş | yalnız friend faylı var | **bəli** |
| 31 | u2d3c_c07 | ad, fiqur, rv | zəng edən dost | İlora | 0 | — |
| 32 | u2d4_c16 | səs, fiqur, rv | "double L" | adsız qadın | yalnız friend faylı var | **bəli** |
| 33 | u2d6_c07 | ad, səs, fiqur, rv | "Email, please." | adsız iş yoldaşı qadın | strangerF var, 0 | — |
| 34 | u2d7a_c09 | ad, səs, fiqur, rv | "Fifteen, sixteen…" | adsız zal yoldaşı | yalnız friend faylı var | **bəli** |
| 35 | u2d7a_c15 | ad, fiqur, rv | səs artıq **strangerF**-dir ("Fourteen, twenty.") | adsız zal yoldaşı qadın | 0 | — |
| 36 | u2d7a_c11 | ad | "İlora, Lamir və Tessa" (səs girl) | "İlora, Lamir və zal yoldaşı" | 0 | — |
| 37 | u2d8_c07 | səs | "Is that right?" | adsız yoldaş | strangerF var, 0 | — |
| 38 | u2d8_c09 | rv ad+səs | rv "qeydiyyatçı → Tessa" | rv-də qeydiyyatçı qalsın | strangerF var, 0 | — |
| 39 | u2d8_c14 | rv ad | rv mətni | rv-də kurs yoldaşı | 0 | — |
| 40 | u2x_c14 | səs | "What's your last name?" | adsız yoldaş | strangerF var, 0 | — |
| 41 | u3d5a_c05 | səs | "I'm not great." | adsız dost | strangerF var, 0 | — |

**Cəm** (`b2_tessa_fix.py`):
- 35 friend sətrinin 19-u strangerF səsində, 2-si girl səsində tətbiqdə var. 1 sətir oxu balonudur, faylı yoxdur.
- **13 sətir** yalnız Tessa səsindədir. Bunlar 10 fərqli mətndir və 12 tapşırıqdadır (cədvəldə "bəli").
- 29 tapşırıq yeni səssiz düzəlir.

**12 "bəli" tapşırığı üçün iki yol (sahib seçsin):**
- **(a) 10 yeni qısa strangerF səsi.** Kanon tam təmiz qalır. Öyrənən U4-dən əvvəl Tessanın səsini eşitmir.
- **(b) Tessa səsi qalır, yalnız ad və avatar dəyişir** (KAN-7 tövsiyəsi). Yeni səs 0. Amma iki problemi var. 1) `src/utils/voiceRole.ts:55-58`: `'other'` həmişə strangerF/strangerM səsinə gedir, `friend` faylını çalmaq üçün kodda yeni istisna lazımdır. 2) Öyrənən U4-də Tessanın səsini "tanış səs" kimi eşidə bilər. `PERSONAJ…:160` bunu qadağan etməyi təklif edir.
- **Tövsiyəm: (a).** Sətirlər 1–3 sözdür, ucuzdur. AGENTS 22 ("düz səs") və "kanonu pozma" qərarı ilə uyğundur.

**Səs, ad və "o" sözü (he/she) təsiri:**
- 39 tapşırıqda Tessa qadın personajla əvəzlənir: adsız qadın və ya İlora. Ona görə cins dəyişmir. "Qadın / qız" sözləri və `she` olduğu kimi qalır.
- Yalnız iki yerdə Tessa kişi ilə əvəzlənir:
  - `d8_c05`, variant "adsız kişi": situasiya mətnində qadın sözü varsa düzəlməlidir.
  - `u2d1b_c12`, Lamir: burada səs onsuz da kişi səsidir, düzəliş əksinə xətanı aradan qaldırır.
- Tətbiqdə `'other'` olan sətrin səsi mətndəki kişi/qadın sözünə görə seçilir (`voiceRole.ts:34, 55`). Ona görə yeni mətnə kişi sözü (oğlan, kişi, qardaş…) yazılmamalıdır. Yoxsa strangerM faylı axtarılır və tapılmaya bilər.
- **Mövcud səs faylları silinmir.** 41 friend faylından biri ("No, I don't.") U6-da da işlənir (`u6d3_c08`). Qalanları yalnız U1–U3-də işlənir və istifadəsiz qalacaq. Silmək ayrıca qərardır.

**Pool və canlı tətbiq:**
- Xəritənin pool-unda Tessa: U1 `d3_p3`, `d7_p3`, `d8_p2`; U2 `b2_d1_p3`, `u2d3b_c16`, `b2_d8_p1`; U3 0.
- Canlı tətbiqdə U3 pool-u hələ friend səsi ilə çalır: `b3_d2_p2`, `b3_d3_p2`, `b3_d5_p3`, `b3_d6_p2`, `b3_d7_p3` (manifest sources). Bu 9 pool tapşırığına eyni qayda tətbiq olunmalıdır.
- `scripts/check-canon.cjs` hələ yoxdur (`PERSONAJ…:20`). Onun 6-cı yoxlaması ("Tessa U4-dən əvvəl yoxdur", `PERSONAJ…:229`) bu düzəlişdən sonra işə salına bilər.

---

# HİSSƏ 2 — İmtahanlar

## 2.1 Necə ölçdüm (`b2_imtahan.py`)

| Ölçü | Tərif |
|---|---|
| D, Dnn | C agentinin çətinlik balı (`C_bacariq_ve_cetinlik.md` §1.1). Dnn = D − Y − M: yeni söz və yeni rejim xalı çıxılır. İmtahanda yeni söz olmur, ona görə müqayisə Dnn ilə daha ədalətlidir |
| Kömək | tətbiqin həqiqətən göstərəcəyi Kömək pillələrinin orta sayı (`C_metrics` `komek.usable`) |
| Hərfi təkrar | İstehsalda: 1-ci qəbul cavabı dərsdə hərfi görünüb. Tanımada: bütün hədəf sətirləri dərsdə hərfi görünüb. Dərs tapşırığı yalnız **özündən əvvəlki** dərslərlə, imtahan isə bölməyə qədərki bütün dərslərlə müqayisə olunur |
| Uzun müstəqil | istehsal tapşırığıdır, cavab ≥4 sözdür və nə deyiləcəyi kartda verilmir |
| Kart-ipucu | istehsal tapşırığında situasiya cavabın məzmununu kart, balon və ya şəkillə verir ("düşüncə balonundadır", "Kartda…") |
| Xatırlama | tapşırıqda əvvəlki **bölmədə** öyrədilmiş məzmun sözü var. Kursun ən çox işlənən 40 sözü və adlar sayılmır |
| Birləşmə | məzmun sözləri ən azı 2 fərqli dərs günündə öyrədilib |
| Dinləmə növü | skriptlə: köçürmə (L1.qeyd), söz uyğunlaşdırma (≤2 söz eşidilir), anlama. İmtahanlar üçün 20 tapşırığa əl ilə də baxdım (§2.5) |
| Təsadüfi tapma | tanıma tapşırığında 1/seçim sayı (orta, %) |

Hədd: hamısı mətn qaydasıdır, AI yoxdur. Söz "öyrədilib" sayılanda yalnız xəritədəki ingiliscə sətirlər oxunur (qəbul cavabı, tərəf-müqabil, göstərilən mətn). Qrammatik quruluş ayrıca yoxlanmır.

## 2.2 Dərs və imtahan (bölmə üzrə)

| Bölmə | növ | n | D | Dnn | Kömək | istehsal | uzun müstəqil | hərfi təkrar | xatırlama | birləşmə | kart-ipucu | dinləmə n / anlama* | şans % | cavab (söz) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| U1 | dərs | 75 | 4.09 | 3.48 | 2.92 | 64% | 27% | 49% | — | 16% | 0% | 14 / 93% | 34 | 3.23 |
| U1 | imtahan | 14 | 4.57 | 4.50 | 0 | 57% | 29% | 79% | — | 21% | 0% | 3 / 67% | 28 | 4.12 |
| U2 | dərs | 112 | 3.60 | 3.19 | 2.95 | 51% | 21% | 17% | 19% | 37% | 0% | 33 / 27% | 31 | 3.72 |
| U2 | imtahan | 15 | 3.87 | 3.73 | 0 | 47% | 20% | 47% | 20% | 33% | 14% | 5 / 20% | 27 | 4.29 |
| U3 | dərs | 114 | 4.39 | 4.07 | 2.82 | 54% | 20% | 29% | 27% | 60% | 5% | 28 / 64% | 30 | 3.56 |
| U3 | imtahan | 13 | 3.77 | 3.69 | 0 | 54% | 23% | 85% | 38% | 62% | 0% | 3 / 67% | 25 | 4.00 |
| U4 | dərs | 96 | 4.20 | 3.95 | 2.85 | 55% | 27% | 19% | 48% | 49% | 30% | 23 / 61% | 28 | 4.30 |
| U4 | imtahan | 14 | 3.57 | 3.50 | 0 | 57% | 14% | 36% | 57% | 57% | 50% | 3 / 33% | 27 | 3.38 |
| U5 | dərs | 94 | 4.20 | 3.85 | 2.83 | 55% | 17% | 32% | 56% | 74% | 35% | 22 / 91% | 29 | 3.56 |
| U5 | imtahan | 14 | 3.86 | 3.86 | 0 | 57% | 21% | 43% | 64% | 79% | 38% | 3 / 100% | 28 | 3.75 |
| U6 | dərs | 64 | 4.25 | 3.80 | 2.55 | 59% | 31% | 34% | 56% | 70% | 26% | 13 / 85% | 28 | 3.87 |
| U6 | imtahan | 15 | 3.53 | 3.53 | 0 | 60% | 7% | 47% | 47% | 53% | 78% | 3 / 100% | 26 | 4.00 |
| **Hamısı** | dərs | 555 | 4.11 | 3.72 | 2.83 | 56% | 23% | **29%** | 34% | 51% | **15%** | 133 / 64% | 30 | 3.70 |
| **Hamısı** | imtahan | 85 | 3.86 | 3.80 | **0** | 55% | 19% | **55%** | 38% | 51% | **32%** | 20 / 60% | 27 | 3.91 |

\* Skriptin anlama qaydası yumşaqdır. İmtahanda əl ilə saydım: 7/20 = 35% (§2.5).

**Nə görünür:**
- Bacarıq bölgüsü düzdür. Hər imtahanda 4 bacarığın hamısı var: danışıq 4–5, yazı 3–4, dinləmə 3–5, oxu 3 (`C_metrics` `examSkills`).
- Kömək imtahanda yoxdur (`src/data/unit1/exam.ts:1`: "no Kömək, no hints, no retry round, pass mark 70 %"). Bu, artıq "az kömək" deməkdir.
- İmtahanda yenə də iki dəstək qalır. 1) Dinləmədə "təkrar və Yavaş": 85-dən 7 tapşırıqda açıq yazılıb. 2) Danışıqda "Yazaraq cavab ver". Hər ikisi süni çətinlik deyil, saxlanmalıdır.
- İmtahanın yüngüllüyü üç yerdən gəlir:
  - **hərfi təkrar** dərsin təxminən 2 qatıdır (55% / 29%);
  - **kart-ipucu** 2 qatıdır (32% / 15%);
  - U4 və U6-da **uzun müstəqil cavab** azdır (14%, 7%).
- **Xatırlama və birləşmə** imtahanda dərs səviyyəsindədir (38/34%, 51/51%). Artım yoxdur, amma imtahan bölməni yekunlaşdırmalı və daha çox birləşdirməlidir.

## 2.3 R31 yoxlaması (`b2_imtahan.py`, "R31 yoxlaması")

| Bölmə | Dərs D | İmtahan D | Fərq | R31 (≥ −0.5) | Dnn fərqi (yeni söz xaric) |
|---|---|---|---|---|---|
| U1 | 4.09 | 4.57 | +0.48 | keçir | +1.02 |
| U2 | 3.60 | 3.87 | +0.27 | keçir | +0.54 |
| U3 | 4.39 | 3.77 | **−0.62** | **pozur** | −0.38 |
| U4 | 4.20 | 3.57 | **−0.63** | **pozur** | −0.45 |
| U5 | 4.20 | 3.86 | −0.34 | keçir | +0.01 |
| U6 | 4.25 | 3.53 | **−0.72** | **pozur** | −0.27 |

**Nəticə:** R31 iddiası düzdür. Rəqəmlər `AGILLI_DERS_SISTEMI.md:184, 190, 205` ilə eynidir. Amma iki düzəliş var:
1. Fərqin bir hissəsi D-nin qurulmasından gəlir. Dərs yeni söz və yeni rejim üçün xal alır, imtahan almır. Dnn ilə U5 bərabərdir, U3/U4/U6-da fərq 0.27–0.45-dir.
2. D köməyi saymır. İmtahanda 0 pillə, dərsdə 2.83 pillə var. Bu tərəfdən imtahan **daha çətindir**. Ona görə "imtahan asandır" cümləsi dəqiq belə olmalıdır: imtahan tapşırıqlarının **forması** asandır — qısa, tanış cümlə, kartda verilmiş məzmun. **Dəstək** isə azdır.
3. Əsas problem başqadır: imtahan D-si U1-dən U6-ya **düşür** (4.57 → 3.53). Sahibin istədiyi əksidir.

## 2.4 Hər imtahanda bacarıq necə ölçülür (`b2_imtahan.py --tasks`)

Qısaltmalar:
- **İ/T** — istehsal və ya tanıma. İstehsalın yanındakı rəqəm cavabdakı söz sayıdır.
- **Təkrar** — T: dərs cümləsi hərfi təkrarlanır; Y: yeni cümlə və ya yeni situasiya.
- **X** — əvvəlki bölmədən xatırlama. **B** — birləşmə.
- **Dəstək** — K: kart-ipucu; şans: təsadüfi tapma %; Yavaş: təkrar və yavaş dinləmə; yazılı: "Yazaraq cavab ver".

Hər imtahan tapşırığında Kömək 0-dır.

**U1X (14)** — tanışlıq, hal-əhval, nəzakət, başa düşməmək

| ID | Bacarıq · rejim | Öyrənən nə edir | İ/T | Təkrar | X/B | Dəstək |
|---|---|---|---|---|---|---|
| u1x_c02 | dinləmə L1.tap | 3 nəfərdən "Bye!" deyənə toxunur | T | T | – | şans 33, açar söz |
| u1x_c03 | yazı W1.ilk | qrupa özünü təqdim edir | İ 6 | Y | – | — |
| u1x_c04 | dinləmə L1.kime | halı pis olana ("I'm not great") çay verir | T | Y | – | şans 33 |
| u1x_c05 | danışıq S2.sec | adını soruşur, cavabı dinləyib stəkan seçir | İ 3 | T | – | yazılı |
| u1x_c06 | oxu R1.kime | 4 ifadəni 3 adama verir | T | T | – | şans 25 |
| u1x_c07 | yazı W1.sesli | səsli mesaja hal + "And you?" yazır | İ 5 | T | – | gizli mətn |
| u1x_c08 | oxu R1.kime | ofis şəklində balonları paylayır | T | T | B | şans 25 |
| u1x_c09 | yazı W1.cavab | "Nice to meet you." yazır | İ 4 | T | – | — |
| u1x_c10 | danışıq S3.temir | başa düşmədiyini deyir, sonra cavab verir | İ 8 | T | B | Yavaş |
| u1x_c11 | dinləmə L1.kime | 3 sözə uyğun cavab balonu verir (**Tessa**) | T | T | B | şans 25 |
| u1x_c12 | danışıq S1.cavab | "More slowly, please." | İ 3 | T | – | yazılı |
| u1x_c13 | yazı W1.iki | iki sahə: "Thank you!" + "Bye!" | İ 2 | T | – | quruluş sahədə verilir |
| u1x_c14 | oxu R1.hara | 4 balonu 4 kadra qoyur | T | Y | – | şans 25 |
| u1x_c15 | danışıq S1.cavab | "No problem." | İ 2 | T | – | gizli mətn |

**U2X (15)** — rəqəm, hərf, nömrə, e-poçt, yaş

| ID | Bacarıq · rejim | Öyrənən nə edir | İ/T | Təkrar | X/B | Dəstək |
|---|---|---|---|---|---|---|
| u2x_c02 | dinləmə L1.qeyd | 4 rəqəmi yığır | T | Y | – | Yavaş, köçürmə |
| u2x_c03 | danışıq S1.ozun | öz telefon nömrəsini deyir | İ 11 | T | B | gizli mətn |
| u2x_c04 | yazı W1.forma | pasportdan ad və soyadı köçürür | İ 1 | Y | – | köçürmə |
| u2x_c05 | danışıq S1.cavab | kartdakı nömrəni yoxlayır: "Yes, that's right." | İ 3 | T | X B | K |
| u2x_c06 | dinləmə L1.qeyd | J-F-K hərflərini yığır | T | T | – | köçürmə |
| u2x_c07 | dinləmə L1.tap | "double L" eşidib tablodan TALLINN seçir | T | Y | – | şans 25 |
| u2x_c08 | danışıq S2.qeyd | "Can you spell it?", sonra şəhəri yazır | İ 5 | T | – | — |
| u2x_c09 | dinləmə L1.qeyd | 10 rəqəmi yığır | T | Y | X B | Yavaş |
| u2x_c10 | oxu R1.hara | qapıda "Ms. Aliyeva" seçir | T | Y | – | şans 25 |
| u2x_c11 | yazı W1.cavab | öz e-poçtunu yazır | İ 4 | T | – | — |
| u2x_c12 | dinləmə L1.tap | "Fourteen" → 4/14/40/44 | T | T | – | şans 25, açar söz |
| u2x_c13 | danışıq S1.ozun | yaşını deyir | İ 3 | T | – | — |
| u2x_c14 | oxu R1.kime | 3 suala 4 kartdan uyğununu verir | T | Y | B | şans 25 |
| u2x_c15 | yazı W1.sesli | hərf-hərf deyilən e-poçtu yazır | İ 3 | Y | – | təkrar |
| u2x_c16 | oxu R1.son | düzəldilmiş son nömrəni seçir | T | Y | X B | şans 33 |

**U3X (13)** — ölkə, millət, dil, yaşayış yeri

| ID | Bacarıq · rejim | Öyrənən nə edir | İ/T | Təkrar | X/B | Dəstək |
|---|---|---|---|---|---|---|
| u3x_c02 | danışıq S1.ozun | "I'm from Azerbaijan." | İ 3 | T | – | — |
| u3x_c03 | dinləmə L1.tap | "I'm from the USA" → xəritə | T | T | X | Yavaş, açar söz |
| u3x_c04 | dinləmə L1.qeyd | F-R-A-N-C-E yığır | T | T | – | köçürmə |
| u3x_c05 | yazı W1.forma | ad + millət | İ 1 | T | X B | — |
| u3x_c06 | oxu R1.kime | "I'm Turkish" nişanını bayraqlı adama verir | T | T | – | şans 25 |
| u3x_c07 | danışıq S1.cavab | "No, I'm not." | İ 3 | T | X B | rol kartı |
| u3x_c08 | oxu R1.hara | "He's from Georgia" → video pəncərə | T | Y | B | şans 25 |
| u3x_c09 | danışıq S2.sec | "Where's she from?" + bayraq seçir | İ 3 | T | B | — |
| u3x_c10 | yazı W1.cavab | "I live in Baku." | İ 4 | T | – | — |
| u3x_c11 | dinləmə L1.tap | "from Istanbul, but I live in Baku" → yaşadığı şəhər | T | T | X B | şans 25, **anlama** |
| u3x_c12 | danışıq S1.ozun | dillərini deyir | İ 10 | T | B | — |
| u3x_c13 | yazı W1.ilk | "Do you speak Turkish?" | İ 4 | T | B | — |
| u3x_c14 | oxu R1.hara | 4 mesajdan "haradan" və "harada" nişanlarını qoyur | T | Y | X B | şans 25 |

**U4X (14)** — ailə, yaş, peşə

| ID | Bacarıq · rejim | Öyrənən nə edir | İ/T | Təkrar | X/B | Dəstək |
|---|---|---|---|---|---|---|
| u4x_c02 | danışıq S1.basla | "Who's this?" | İ 2 | T | – | — |
| u4x_c04 | dinləmə L1.tap | "her husband" → albom | T | Y | – | şans 25, anlama |
| u4x_c05 | dinləmə L1.qeyd | yaş "17" yığır | T | Y | X B | Yavaş, köçürmə |
| u4x_c06 | yazı W1.cavab | "Is this your daughter?" | İ 4 | Y | – | şəkil |
| u4x_c07 | danışıq S1.cavab | "No, it isn't." | İ 3 | T | X B | K |
| u4x_c08 | oxu R1.cavabsiz | cavabsız sualı tapır | T | Y | X B | şans 33 |
| u4x_c09 | yazı W1.cavab | "Yes, I do. / No, I don't." | İ 3 | T | – | — |
| u4x_c10 | danışıq S1.cavab | "She's an engineer." | İ 3 | Y | X B | K (şəkil) |
| u4x_c11 | yazı W1.iki | Lina + tələbə: 2 cümlə | İ 4 | Y | – | K |
| u4x_c12 | danışıq S2.sec | "How old is he?" + kart seçir | İ 4 | T | X B | — |
| u4x_profile | dinləmə L1.qeyd | kim, yaş, peşə | T | Y | X B | köçürmə (3 fakt) |
| u4x_c13 | yazı W1.sekil | "This is my mother." | İ 4 | T | – | K |
| u4x_c14 | oxu R1.hara | 3 qeydi 4 şəklə qoyur | T | Y | X B | şans 25 |
| u4x_c15 | oxu R1.kime | komiks balonları | T | Y | X B | şans 25 |

**U5X (14)** — əşyalar, yer, rəng, xahiş

| ID | Bacarıq · rejim | Öyrənən nə edir | İ/T | Təkrar | X/B | Dəstək |
|---|---|---|---|---|---|---|
| u5x_c02 | danışıq S1.cavab | "It's a book." | İ 3 | T | – | şəkil |
| u5x_c03 | yazı W1.cavab | "No, it isn't. It's Ilora's." | İ 5 | Y | X B | şəkil (ad) |
| u5x_c04 | dinləmə L1.tap | "on the table" → 4 yer | T | T | – | Yavaş, anlama (2 işarə) |
| u5x_c05 | danışıq S1.cavab | "It's under the chair." | İ 4 | T | B | şəkil |
| u5x_c06 | oxu R1.hara | iki əşyanı yerinə qoyur | T | Y | X B | şans 25 |
| u5x_c07 | danışıq S1.cavab | "Here they are!" | İ 3 | T | X B | şəkil |
| u5x_c08 | dinləmə L1.tap | "My bag is brown." | T | Y | B | şans 25, açar söz |
| u5x_c09 | yazı W1.sesli | "It's blue." | İ 2 | T | X B | K |
| u5x_c10 | danışıq S3.baslat | dəftər istəyir, təşəkkür edir | İ 6 | Y | X B | — |
| u5x_c11 | dinləmə L1.tap | kim kitab verir (2 cavab) | T | Y | X B | şans 33, **anlama** |
| u5x_c12 | yazı W1.cavab | "I'm at home." | İ 3 | T | X B | K |
| u5x_c13 | danışıq S1.cavab | "I have your wallet!" | İ 4 | Y | – | K |
| u5x_c14 | oxu R1.cavabsiz | cavabsız mesaj | T | Y | X B | şans 33 |
| u5x_c15 | oxu R1.hara | kimdə qələm var | T | Y | X B | şans 25 |

**U6X (15)** — içki, yemək, sevmək, sifariş

| ID | Bacarıq · rejim | Öyrənən nə edir | İ/T | Təkrar | X/B | Dəstək |
|---|---|---|---|---|---|---|
| u6x_c02 | danışıq S1.cavab | "Coffee, please." | İ 2 | Y | X B | K (balon) |
| u6x_c03 | yazı W1.cavab | "No, thanks." | İ 2 | T | – | — |
| u6x_c04 | danışıq S1.cavab | "No, thanks. I don't like milk." | İ 6 | T | – | K |
| u6x_c05 | oxu R1.kime | içkiləri 3 dosta verir | T | Y | – | şans 25 |
| u6x_c06 | dinləmə L1.hazirla | "I like oranges." → meyvə | T | Y | – | şans 25, açar söz |
| u6x_c07 | danışıq S1.cavab | "Yes, I am." | İ 3 | T | X B | K |
| u6x_c08 | yazı W1.cavab | "No, I don't. I like apples." | İ 6 | Y | – | K |
| u6x_c09 | danışıq S3.budaq | içki + "That's all" | İ 2 | T | X B | K |
| u6x_c10 | dinləmə L1.tap | "Water, please." → su | T | Y | B | şans 25, açar söz |
| u6x_c11 | yazı W1.cavab | "Can I have a salad, please?" | İ 6 | T | X B | K |
| u6x_c12 | oxu R1.hara | qonşu hansı yeməyi bəyəndi | T | Y | – | şans 25 |
| u6x_c13 | danışıq S1.cavab | "No, thanks. I'm full." | İ 4 | T | X B | K |
| u6x_c14 | yazı W1.cavab | "My favorite food is …" | İ 5 | T | – | — |
| u6x_c15 | dinləmə L1.hazirla | 2 şeyli sifariş + "That's all" | T | Y | X B | şans 20, **anlama** |
| u6x_c16 | oxu R1.cavabsiz | cavabsız sual | T | Y | X B | şans 33 |

**Öyrədilməmiş söz şübhəsi** (skript tapdı, əl ilə baxdım):
- `u3x_c05` "Hostel" — formanın başlığıdır, yoxlanmalıdır.
- `u4x_c08`, `u4x_c15` "ten" — xəritədə qəbul cavabında yoxdur, amma canlı tətbiqdə U2-də öyrədilir (`src/data/taskWords.ts:279`, `u2d3a_c10`). Problem deyil.
- `u1x_c12` "Hellohowareyou" — qəsdən bitişik deyilən səsdir. Problem deyil.

## 2.5 Dinləmə: həqiqi anlama, yoxsa söz tanıma? (20 imtahan tapşırığı, əl ilə)

| Növ | Say | ID-lər |
|---|---|---|
| Anlama: inkar, sahiblik, iki cavabdan doğrusu, "from/live", 2 əşyalı sifariş | **7** | u1x_c04, u1x_c11, u3x_c11, u4x_c04, u5x_c04, u5x_c11, u6x_c15 |
| Bir açar sözü tanımaq | 6 | u1x_c02, u2x_c12, u3x_c03, u5x_c08, u6x_c06, u6x_c10 |
| Rəqəm və hərf köçürməsi | 7 | u2x_c02, u2x_c06, u2x_c07, u2x_c09, u3x_c04, u4x_c05, u4x_profile |

U2-də köçürmə bölmənin özüdür, normaldır. Problemli olan U3–U6-dakı açar söz tapşırıqlarıdır: u3x_c03, u5x_c08, u6x_c06, u6x_c10.

## 2.6 Hədəflər (U1 ən asan → U6 ən çətin)

| Bölmə | Dnn hədəfi | hərfi təkrar ≤ | uzun müstəqil ≥ | xatırlama ≥ | birləşmə ≥ | anlama dinləməsi ≥ | kart-ipucu ≤ (istehsalda) |
|---|---|---|---|---|---|---|---|
| U1 | indiki kimi qalır (4.50) | 65% | 30% | — | 30% | 2 | — |
| U2 | ≥ dərs (3.19), indi 3.73 | 40% | 25% | 25% | 40% | 1 (bölmə köçürmədir) | 15% |
| U3 | ≥ 4.1 (dərs 4.07) | 50% | 35% | 40% | 65% | 2 | 10% |
| U4 | ≥ 4.1 | 30% | 35% | 60% | 65% | 2 | 35% |
| U5 | ≥ 4.2 | 30% | 40% | 65% | 80% | 3 | 30% |
| U6 | ≥ 4.3 | 25% | 45% | 65% | 75% | 3 | 40% |

Qayda: **imtahan Dnn ≥ həmin bölmənin dərs Dnn-i** (U3–U6), və imtahan Dnn U2-dən U6-ya artır. R31-in indiki həddi (−0.5) "yumşaq" qalır. Təklif: U3-dən sonra R31 "imtahan Dnn ≥ dərs Dnn" olsun. Bu TÖVSİYƏ qaydasıdır, CI-ı qırmızı etmir.
U1 imtahanı onsuz da dərsdən çətindir. Onu çətinləşdirmirəm, yalnız Tessa düzəlişi (§1.4 #20) və 2 birləşmə təklifi var. Bu təkliflər uzunluğu artırmır, sahə ipucunu götürür.

## 2.7 Konkret təkliflər (task → dəyişiklik)

Hamısı yalnız öyrədilmiş materialdandır. `b2_teklif_yoxla.py`: 41 sətir, **öyrədilməmiş söz 0**. Səs sütunu eşidilən sətir üçün tətbiqdə hansı rolun faylı olduğunu göstərir.
Uzun cavabların qiymətləndirməsi: qəbul siyahısı genişlənməlidir (`check-free-answers`). Bir hissə çatmayanda mövcud "Bir hissə qaldı" nəticəsi verilir (`ADAPTIV_OYRENME_PLANI.md:88`). "Yazaraq cavab ver" qalır.

| ID | İndi | Təklif | Çətinlik mənbəyi | Səs |
|---|---|---|---|---|
| u1x_c09 | "Nice to meet you." (təkrar) | Mesaj: "Hello! I'm Nora. Nice to meet you!" → cavab: "Hi, Nora! I'm [ad]. You too!" | birləşmə (salam + ad + cavab) | çat, səs 0 |
| u1x_c13 | iki sahə hazırdır: təşəkkür, sonra sağollaş | Bir sahə: "Ona bir mesaj yaz" → "Thank you! Bye!" | az kömək (quruluş verilmir) | 0 |
| u1x_c11 | Tessa | adsız kurs yoldaşı qadın (§1.4 #20) | kanon | strangerF "Goodbye!" var |
| u2x_c13 | "I'm twenty-five." | + geri soruş: "I'm twenty-five. And you?" | U1-dən xatırlama, birləşmə | "How old are you?" var |
| u2x_c11 | yalnız e-poçt | "What's your email? What's your phone number?" → ikisini yazır | birləşmə (U2 D5 + D6) | çat, 0 |
| u2x_c04 | pasportdan köçürmə | özünün vərəqi: First name, Last name, Phone number, Email (istəsən, uydurma) | müstəqil, xatırlama | 0 |
| u3x_c03 | "I'm from the USA." (açar söz) | "Hi! I'm from Georgia, but I live in Baku." → **haradan** olduğuna toxun (Bakı da xəritədədir) | həqiqi dinləmə (from / live) | strangerF var |
| u3x_c02 | "I'm from Azerbaijan." | "I'm from Azerbaijan. I live in Baku. And you?" | birləşmə + U1 xatırlama | "Hi! Where are you from?" var |
| u3x_c10 | "I live in Baku." | Mesaj: "Hi! I'm Aysel. Where are you from? Where do you live?" → iki cavab | birləşmə, uzun müstəqil | çat, 0 |
| u3x_c13 | "Do you speak Turkish?" | "Hi! Do you speak Turkish? I don't speak Turkish." | uzun müstəqil | 0 |
| u4x_c02 | "Who's this?" (2 söz) | 2 növbə: "Who's this?" → (qonşu: "This is my friend.") → "Hi! Nice to meet you!" | U1 xatırlama, yeni situasiya | mövcud sətir qalır |
| u4x_c07 | "No, it isn't." (kart) | "No, it isn't. He's my grandfather." | birləşmə (inkar + kim) | "Is this your father?" var |
| u4x_c09 | "Yes, I do." | "Yes, I do. Her name is Lina. She's a student." (öz ailən, istəsən, uydurma) | birləşmə (U4 D2/D3/D6/D7), uzun | çat, 0 |
| u4x_c13 | "This is my mother." (kart) | 3–4 cümlə: kim, ad, yaş, peşə (öz və ya uydurma) | U2 rəqəmlərinin xatırlanması, birləşmə | 0 |
| u5x_c02 | "It's a book." | 2 sual: "What's this?" + "What color is it?" → "It's a book. It's blue." | birləşmə (U5 D1 + D5) | friend səsində ikisi də var (Tessa U5-də kanondur) |
| u5x_c09 | "It's blue." (kart) | "It's blue. It's in my bag." | birləşmə (rəng + yer) | girl "What color is your phone?" var |
| u5x_c12 | "I'm at home." (şəkil) | Lamir: "…Where are you? Where's my phone?" → "I'm at home. Your phone is on the table." | birləşmə (D7 + D3) | çat, 0 |
| u5x_c08 | "My bag is brown." (açar söz) | rəfdə 2 qəhvəyi əşya (çanta və çətir) və başqa rəngli çanta: həm "bag", həm "brown" lazımdır | həqiqi dinləmə (2 işarə) | şəkil dəyişir. **Diqqət:** tətbiqdə bu sətir boy/friend/narrator səsindədir, situasiya isə qadındır — əvvəlcə səs = kimlik düzəlməlidir |
| u6x_c02 | balonda qəhvə (kart) | balon yoxdur: "Öz istədiyini de" (istənilən öyrədilmiş içki + please) | az kömək, müstəqil | "Coffee or tea?" var |
| u6x_c11 | balonda salat | açıq seçim + səbəb: "Can I have a sandwich, please? I'm hungry." | birləşmə (D1 + D5), uzun | çat, 0 |
| u6x_c14 | "My favorite food is …" | + içki: "My favorite food is pizza. My favorite drink is tea." | birləşmə, uzun müstəqil | çat, 0 |
| u6x_c10 | "I'm thirsty. Water, please." (açar söz) | yalnız "I'm thirsty." → vitrində suya toxun. Danışan Tessadır (səhnə faktı, kanon faktı deyil) | həqiqi anlama (söz yox, məna) | friend "I'm thirsty." var |
| u6x_c08 | "No, I don't. I like apples." (kart) | kart yoxdur: öz zövqünlə cavab ver (istənilən öyrədilmiş meyvə) + geri soruş: "No, I don't. I like apples. Do you like oranges?" | az kömək, U6 D2/D3 birləşmə | çat, 0 |
| u6x_c06 | "I like oranges." (açar söz) | "I don't like oranges. I like apples." (adsız qadın) | həqiqi anlama (inkar) | **yeni səs 1** (strangerF), sahib |
| u4x_c05 | yaş köçürmə | olduğu kimi qalır (U4-də yeganə rəqəm dinləməsidir) | — | — |
| u6x_c04, u6x_c13 | kartda səbəb | olduğu kimi qalır (imtina + səbəb artıq birləşmədir) | — | — |

**Toxunulmayanlar:** U2-nin köçürmə dinləmələri. Bölmənin mövzusu odur.

**Təxmini təsir** (say ilə, D yenidən hesablanmayıb):
- U4-də uzun müstəqil 2 → 4 tapşırıq (+u4x_c09, +u4x_c13). Kart-ipucu 5 → 4 (u4x_c13 kartsız olur; u4x_c07-də şəkil qalır).
- U6-da uzun müstəqil 1 → 3 tapşırıq (+u6x_c11, +u6x_c08). Kart-ipucu 7 → 4 (u6x_c02, u6x_c08, u6x_c11). Açar söz dinləməsi 2 → 0 (u6x_c06 yalnız Mərhələ 3-də).
- U3-də hərfi təkrar 11 → 8 tapşırıq (u3x_c02, u3x_c10, u3x_c13). u3x_c03-də eşidilən cümlə dərsdədir (`u3d8_c03`), amma sual yenidir. U2-də 7 → 5.
- Dəqiq rəqəm üçün: xəritə dəyişəndən sonra `b2_imtahan.py` yenidən işə salınır.

## 2.8 Mərhələli plan (imtahan faylları indi dəyişmir)

| Mərhələ | Nə | Tapşırıqlar | Yeni səs | Yoxlama |
|---|---|---|---|---|
| 0 | Sahib bu sənədi təsdiq edir. A və C ilə sıra və yük üzrə uzlaşma | — | — | — |
| 1 | Yalnız situasiya mətni və qəbul cavabı (çat və yazı) | u1x_c09, u1x_c13, u2x_c11, u2x_c13, u2x_c04, u3x_c02, u3x_c10, u3x_c13, u4x_c09, u4x_c13, u5x_c12, u6x_c08, u6x_c11, u6x_c14 | 0 | `b2_teklif_yoxla.py`, `check-free-answers`, `check-exam`, `b2_imtahan.py` |
| 2 | Mövcud səslə yeni situasiya, şəkil və ya seçim dəyişikliyi | u3x_c03, u4x_c02, u4x_c07, u5x_c02, u5x_c09, u5x_c08, u6x_c02, u6x_c10, u1x_c11 | 0 | + `check-voice-identity`, `B_vizual` fiqur yoxlaması |
| 3 | Yeni səs (sahib təsdiqi ilə) | u6x_c06 | 1 | + `check-recorded-audio` |
| 4 | Ölçmək | — | — | Pilotda real səhv və vaxt. D fərziyyədir (`C_bacariq…` §1.4). Keçid həddi 70% qalır (`check-exam.cjs`) |

**Qadağalar yoxlaması:**
- Təkliflərdə yeni söz 0 (skriptlə yoxlanıb). Yeni qrammatika: hamısı dərsdə olan quruluşlardır ("Her name is", "It's in my bag", "Do you like", "I'm hungry").
- Vaxt limiti yoxdur. "Təkrar və Yavaş" qalır.
- Tələ sual yoxdur. Yayındırıcılar eşidilən sözlərdən gəlir ("from / live", "bag / brown"), aldadıcı şəkil yoxdur.
- Adlı personajın kanon faktı dinləmə hədəfi deyil (`PERSONAJ…:29`). u6x_c10-da Tessanın susuzluğu səhnə faktıdır. u6x_c06 adsız qadındır.

---

## 3. Sahibə suallar

1. **12 tapşırıqdakı 10 Tessa sətri:** (a) 10 yeni adsız qadın səsi, yoxsa (b) Tessa səsi "adsız dost" kimi qalsın və kodda istisna olsun? Tövsiyəm: (a).
2. `d8_c05`-də "No problem." deyən adam kişi olsunmu (strangerM səsi var, yeni səs 0)?
3. `d8_c04`-də Tessa yerinə **İlora** olsunmu (səs onsuz da İloranındır)? `u2d1b_c12`-də Lamir olsunmu (səs onsuz da Lamirindir)?
4. U4 D1-də Tessanı İlora tanış etsinmi (yalnız mətn)? `characters.ts:34` şərhi yenilənsinmi?
5. U1–U3-də istifadəsiz qalacaq 40 Tessa səs faylı silinsin, yoxsa saxlanılsın?
6. İmtahan hədəfləri (§2.6) və R31-in U3-dən sonra "imtahan Dnn ≥ dərs Dnn" olması qəbuldurmu?
7. Hansı mərhələdən başlayaq? Tövsiyəm: Mərhələ 1, yeni səs 0.

## 4. Fayllar

- Bu sənəd: `docs/ekran-v2/is/agilli/tapsiriq2/B_personaj_ve_imtahan.md`
- Skriptlər: `tapsiriq2/tools/b2_personaj.py`, `b2_tessa_fix.py`, `b2_imtahan.py`, `b2_teklif_yoxla.py` (yalnız oxuyur, heç nə yazmır)
- Dəyişən mövcud fayl: **yoxdur**.
