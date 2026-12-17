# ChatGPT üçün: vizual auditin 8 sualı (17 Dek 2026)

Bu faylı olduğu kimi ChatGPT-yə yapışdır. Bu şəkilləri də əlavə et (`docs/ekran-v2/vizual/audit/sekil/`):
- `10_L1_variantlar_390.webp`: L1, indiki görünüş və A, B variantları (390×844);
- `11_L1_5olcu_start.webp`: B+HD 5 ekran ölçüsündə;
- `12_L1_deaktiv.webp`: söhbətdə olmayan personajın görünüş variantları;
- `14_sehnesiz_tapsiriq.webp`: şəkli olmayan səhnə tapşırığı.

Cavab gələndə Claude hər bəndi koda və ölçülərə qarşı yoxlayacaq. ChatGPT-nin cavabı qərar deyil, qərarı sahib verir.

---

## Mətn (ChatGPT-yə)

Salam. BilTalk azərbaycanlılar üçün ingilis dili öyrədən mobil tətbiqdir (Expo / React Native). Dərs ekranları sürüşmür, şəkillər illüstrasiya üslubundadır. Bu üslub saxlanır, foto-real üsluba keçilmir. Vizual audit apardıq: personajlar belindən düz xəttlə kəsilir, “yapışdırılmış” görünür və dərslər bir-birinə çox oxşayır. Aşağıda 8 sual var. Hər sual üçün bunları yaz: seçimin, bir-iki cümlə səbəb və gördüyün risk. Bizim təklifimizlə razı deyilsənsə, açıq yaz. Cavabı **1–8 nömrələri ilə** ver.

Dəyişməyənlər: 6 ekran növü, tapşırıq növləri, dərs məzmunu, qiymətləndirmə, XP, xal, təkrar intervalları, səs kimliyi. Rive və ya yeni animasiya paketi olmayacaq.

### Ölçülmüş faktlar
- Bütün personaj şəkilləri yarım bədəndir (beldən kəsik). Kodda masa personajlardan **əvvəl** çəkilir, ona görə kəsik xətti görünür. Həll qat sırasındadır: fon → personaj → ön plandakı masa. Masa kəsik xəttini örtür.
- Kəskinlik ekranın hər nöqtəsinə düşən şəkil pikseli ilə ölçülür (px/pt). İndi: kafe işçisi 2,52, topuzlu qadın 3,01, İlora 2,72. Kafe işçisi və qadının yaxşı keyfiyyətli (HD) şəkli yoxdur. Onları ekranı dolduracaq qədər böyütsək 1,84–2,32-yə düşürlər və bulanıqlaşırlar. İloranın HD şəkli var: böyüyəndə 3,93–4,41 olur.
- Səhnəni böyütmə həddi indi sabit 1.20-dir. 360×640 və 360×740 ekranlarda bu yeri doldurur. 390×844 və 430×932 ekranlarda səhnənin yuxarısında 69–113 pt, aşağısında 107–151 pt boş yer qalır; doldurmaq üçün ~1.4–1.6 lazımdır.
- Fayl ölçüləri (WebP): fon 1024×1536 57–104 KB, HD personaj 33–38 KB. Bütün yeni şəkillərin cəmi ~3,0 MB-dır, bunun ~1,8 MB-ı ChatGPT-dən gələcək yeni şəkillərdir. İndi tətbiqdə olan səhnə şəkilləri ~0,39 MB-dır. Tətbiqdə artıq ~44 MB səs var, sahib tətbiqin böyüməsini istəmir. Bölmə 5-dən etibarən səslər bölmə açılanda yüklənəcək.

### Suallar

**1. L1 ekranında masa.** Dərs: İlora və iki köməkçi personaj masa arxasındadır, öyrənən çayı düzgün adama verir.
- A: ön planda düz, perspektivli piştaxta (ağır görünür).
- B: dairəvi masanın yaxın yarısı (personajlar masanın arxasında oturmuş kimi görünür; çay masanın üstündə durur, altında kölgə var; verilən çayın yerində solğun nəlbəki qalır).
Bizim təklifimiz B-dir. Söhbətdə olmayan personaj indi divar rəngi ilə örtülür və xəyal kimi görünür. Bunun yerinə solğun nüsxə təklif edirik: rəng 25%, kontrast 80%, hər personaj üçün skriptlə hazırlanan ayrıca fayl. Hər ikisi ilə razısanmı?

**2. L1 məkanı.** Dərs “Necəsən?” mövzusundadır, fon kurs dəhlizidir, amma ortada önlüklü kafe işçisi durur. Bu məntiqə uyğun deyil.
- a) Fon “kursun istirahət otağı” olur (yeni fon).
- b) Kurs dəhlizi qalır, kafe işçisinin yerinə kurs işçisi gəlir (məsələn, eynəkli qadın).
Hansını seçərsən?

**3. Böyütmə.** Sabit 1.20 həddinin yerinə bu qaydanı təklif edirik: səhnə boş yer qədər böyüyür, amma personaj ≥ 3 px/pt qalana qədər. Personaj həddə çatanda artan yeri masa və divar götürür. HD şəkil gələn kimi personaj özü böyüyür. Bu qayda doğrudurmu? 3 px/pt həddi düzgündürmü?

**4. ChatGPT-dən şəkil paketləri.**
- Paket 1: 4 köməkçi personaj × 4 vəziyyət (neytral, danışır, dinləyir, gülümsəyir), HD, 16 şəkil.
- Paket 2: masa arxasında oturan və əlləri masada olan 7 poza.
- Paket 3: 12 yeni məkan fonu. Hamısı göz səviyyəsindəndir, aşağı 40% boşdur, insan və yazı yoxdur, şəhər olaraq yalnız Bakı.
- Paket 4: ön plan mebeli, 5 şəkil, istəyə bağlı.
Bizim sıramız: 1 və 3 vacibdir, 2 tövsiyə olunur, 4 sonra. Razısanmı? Monotonluğu aradan qaldırmaq üçün çatışmayan nəsə varmı?

**5. Tətbiqin ölçüsü.** Təklif: Bölmə 1–4-ün işlətdiyi şəkillər tətbiqin içində qalsın, Bölmə 5–6-nınkılar bölmə açılanda yüklənsin (səslərlə eyni sistemlə). Zəif Android-də bir 1024×1536 fon yaddaşda ~6,3 MB tutur, 720×1080 fon ~3,1 MB. Bir ekranda bir fon olur. Bu bölgü düzgündürmü?

**6. Situasiya mətni cavabı verir.** Nümunə (u5d3_c06): “Tessa İloranın telefonunu masanın üstündə görür. Hansı söz çatmır? — It's ___ the table.” Seçimlər: on / in / at. Mətndəki “üstündə” sözü cavabı (`on`) verir. Qaydamız var: situasiya cavabı verməməlidir. Şəkil gələn tapşırıqlarda cavabı verən hissəni mətndən çıxarıb şəklə buraxmaq olar: “Tessa İloranın telefonunu görür.” Bu düzgündürmü? Yoxsa öyrənən üçün çox çətin olar? Bu, məzmun dəyişikliyidir.

**7. Mətnlə məkan.** Bəzi dərslərin mətni bir yerdə keçir (hostel, kurs, otel). Vizual müxtəliflik üçün başqa yer (qatar, hava limanı, küçə) təklif olunmuşdu. Bizim qaydamız: şəkil mətndəki yerə tabedir, yer dəyişmir. Müxtəliflik eyni yerin içində yaranır: başqa künc, başqa gün vaxtı, başqa personaj, başqa əşya. Bununla razısanmı? Yoxsa bəzi dərslərin mətnini dəyişməyə dəyərmi?

**8. Tessa.** Hekayədə Tessa Bölmə 4-də ilk dəfə görünür. Planlaşdırma cədvəlində isə Bölmə 1–3-də 17 tapşırığa Tessanın şəkli yazılıb (kodda hələ işlənmir). Təklif: bu 17 yerdə adı olmayan yad qadın şəkli olsun (topuzlu və ya eynəkli). Razısanmı?
