# Məntiq auditi — 18 Dek 2026 (sahib: “bütün məntiqsizləri yoxla”)

4 agent oxudu: V2 ekranları (Opus), Bölmə 1–2, 3–4, 5–6 (Sonnet). Fayllar dəyişdirilməyib. ✔ = Claude kodda özü təsdiqlədi; qalanları düzəliş zamanı bir-bir yoxlanılacaq (agent tapıntısı, hələ təsdiqlənməyib). 🔊 = düzəliş yeni səs yazısı tələb edir (səslənən sətir dəyişir); qalanları yalnız mətndir.

## A. Ciddi (öyrənən aydın görür və ya səhv cavab/izah)

| # | Yer | Problem | Təklif |
|---|---|---|---|
| A1 ✔ | L1 d4_c05 (V2), əsas + təkrar | Ofisiant müştəri masasında oturur, ona çay/su verilir; c12-dəki tanışlıqdan əvvəl görünür | Masada Lamir, Nora, İlora (ofisiant çıxır) 🔊 2 qısa sətir |
| A2 ✔ | Dərs 3 d3_c10 ↔ Dərs 4 R1 | Nora Dərs 3-də “I'm Nora. Nice to meet you!” deyir, Dərs 4 məclisində yenə özünü təqdim edir | R1-də Nora artıq tanış kimi (mətn, səslənmir) və ya d3_c10-da başqa ad 🔊 |
| A3 ✔ | U6 u6d2_c07 təkrar (köhnə kart) | “{G} çay sevmir” — İlora başqa yerlərdə çay sevir (u6d2_c03 “Oh, I like tea”, imtahan) | Başqa içki (şirə/süd) — prompt + dialoq 🔊 |
| A4 ✔ | U6 S2 (gözləyən) təkrar | İlora şəkər istəyir — u6d8: “İlora şəkəri sevmir” | İlora “No, I don't.” → şəkərsiz (səs var) |
| A5 ✔ | U6 pool b6_d3_p4 | Tessa bananı “sevir” (səsdə), u6d3_c08-də sevmir | Səsdə banan ↔ başqa meyvə 🔊 |
| A6 ✔ | U5 u5d8_c09 | Tessanın şarj cihazı yoxdur — u5d6_c11-də Tessa şarj cihazını verib | Başqa əşya (qələm) 🔊 (dialoq) |
| A7 | U5 u5d8_c08R | Şarj cihazı “Lamirdə var” — d6-da şarjı bitən Lamir idi | Tessa ilə əvəz (mətn) |
| A8 ✔ | U3 QUESTION_MISTAKES (u3d4_c11, c11R, c12R) | Səhvdə düz cavab həmişə “Are you from Georgia?” — tapşırıq Turkey/Russia/Germany | Hər tapşırığın öz ölkəsi (mətn) |
| A9 ✔ | U3 imtahan u3x_c14 | “I'm from Azerbaijan” deyən sonra gürcüyə “Me too!” deyir | “Really? I live here too!” (söhbəti sırala — səslənir 🔊) |
| A10 ✔ | U2 u2d2_c14 təkrar | İpucu/izah “nömrə çox sürətli **deyildi**”, cavab “More slowly” | “sürətli idi” (mətn) |
| A11 ✔ | U4 Dərs 5 c12, c16 | Tessanın oğlu (Leo) artıq tanınır, sonra “oğlun var?” soruşulur, Tessa “I have a son” deyir yeni kimi | c12: başqa sual; c16: başqa cümlə (c16 yazı) |
| A12 | U6 pool b6_d5_p5 / p5R | Lamir salatı sevmir (özü salat sifariş edir); İlora qəhvəni sevmir (qəhvə sevir) | Başqa yemək/içki 🔊 ola bilər |

## B. Orta

V2: S3 təkrarında ofisiant yenə “yeni” (eyni tapşırığın təkrarı kimi saxlanıb — qərar sizindir); ofisiant S1/S3-də masa arxasında oturur (kod: piştaxta arxasında göstərmək); Nora bir dərsdə 4 rol (məclis, kafe, kurs çatı, idman klubu çatı — c07 təkrarında başqa ad); L1-də heç kim “How are you?” soruşmur (prompt); R1-də qarşındakı qonaqlara “qeyd yazmaq” (MENTIQ L2 — “Kimə nə deyərsən?”); R1 təkrarında məclis bitəndə Nora “How are you?” soruşur.

Bölmə 1–2: d6_c09 köməkçi qıza resepsiya çatında “Excuse me”; d6_c13 “kafedəki ofisiant adını bilmirsən” (Dərs 4-də tanış oldun — başqa kafe); d1_c10 görüşdən əvvəl “Goodbye!” mesajı; u2d6_c05R gedən adamdan e-poçt soruşmaq; d6_c02R/d8_c05 “Dəyməz” iki cavaba uyğun; u2d4_c14 resepsiyaçı soyadı hərf-hərf oxuyur (səbəb yoxdur).

Bölmə 3–4: u3d4_c15R iş yoldaşı millətini soruşur; u3d6_c09 kafedə qarşındakına mesaj yazmaq; u3d2a_c12 “dostun çatda soruşur” — çat və sual yoxdur; Tessa ABŞ-dandır, ailəsi Londonda (qəsdəndirsə qalır); Tessanın anası 50, qardaşı 34.

Bölmə 5–6: u6d1_c08 “qəhvən var” (öyrənən çay seçmiş ola bilər); u6d6_c07 “nənənin plovu” (süfrədə şorba və tort); u6d2_c10 “şirə alıb” sonra “sevirsən?”; u6d3_c10R/c11R banan sevmir → banan istəyir; u6d8_c07R “Are you hungry? → No, thanks.”; u6d8_c11R sabit “Me too!”; u6d4_c08 dərs İloranın evindədir, kart birdən kafe; u6d5_c02 ofisiant “Are you hungry?”; “Kafe işçisi” şəkilsiz kartlarda (ofisiantla qarışa bilər — qərar); u5d2_c03 Tessa kafedə masaları yığışdırır; u5d5_c27 işçi müştəridən öz telefonunu soruşur; b5_d5_p1 satıcı çantanın rəngini soruşur; b5_d8_p3 Tessa öz ağ telefonunu “sənindir?” soruşur; u5d6_c11R ağ çanta Tessanındır, İlora “mənimdir” deyir; u5d4_c08 Tessa “sənin evində” idi (İloranın idi); u5x_c13 pul kisəsi (imtahan — ayrı hekayə ola bilər).

## C. Kiçik

V2: c10 təkrarı “Axşam”, şəkildə gündüz; c10–c11 ardıcıl iki “How are you?”; çat başlığında üzv sayı; U6 “İşçi / Ofisiant / Kafe işçisi” adları; unit1.ts köhnə şərh. Bölmə 1–2: “Mammadova/Hasanova” soyadı; avtobusda “D, seven” yer; mühafizəçi BMW hərf-hərf; nömrə səhv nümunə (u2d2_c13R); məclisdə mesaj (d8_c09); “Qonşun” + sinif şəkli (d2_c03R); 🎤 səsli mesaj “yazdı” (u2d4_c07); “yeni müəllimin sinfə gəlir” (dil səhvi); ipucunda cins (u2d6_c16); prompt rəqəmi verir (u2d7a…). Bölmə 3–4: öyrənənin qohumlarının adları dəyişir; Tessanın qohumlarına Azərbaycan adları; İlora/Lamirin “oğlum/qızım”; yad adam pasport/qonşu haqqında; “adam” → “qız”; “Say that slowly” də düzdür; c13/c17 ikisi də “ilk dəfə”; səbəbsiz hərf/rəqəm tapşırıqları (L16). Bölmə 5–6: “No, thanks. I like milk.” nümunəsi; “It's my table” (kafe); Lamir şənbə səhəri kafedə; “No, thanks. I'm full.” + “Cake, please.” birlikdə; dost “Anything else?” yazır; qırmızı çətir kimindir; fincan şəkli “What's this?”.

## Avtomatik yoxlama təklifi

Personaj faktları cədvəli (kim nəyi sevir/sevmir, kimdə nə var, kim kiminlə tanışdır — hansı dərsdən) və bir yoxlama: dərs sırası ilə gedib zidd fakta qırmızı verir. A3–A7, A11–A12 kimi səhvlər belə tutulur.
