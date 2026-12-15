# Sahibin brifi — V2 maketlərin ikinci dizayn mərhələsi (15 dekabr 2026)
(Sahib ChatGPT ilə hazırlayıb və təsdiqləyib. Tam mətn aşağıdadır.)

BilTalk V2 — Maketlərin ikinci dizayn mərhələsi

Hazırladığın 6 yeni ekran maketinə baxdım. Ümumi dizayn istiqamətini bəyənirəm. Personajlar, rənglər, real həyat səhnələri və interaktiv tapşırıqlar əvvəlkindən xeyli yaxşıdır.

Amma kodlaşdırmaya keçməzdən əvvəl dizaynı daha peşəkar səviyyəyə çatdırmaq istəyirəm.

Əvvəlcə mövcud kodu, dizayn sistemini, təsdiqlənmiş V2 qərarlarını, ekran mexanikalarını və son hazırladığın maketləri yenidən araşdır. Aşağıdakı təklifləri kodun real imkanları ilə tutuşdur.

Bu mərhələdə tətbiqin kodunu dəyişmə. Yalnız maketləri təkmilləşdir.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. ƏSAS PROBLEM — VİZUAL MONOTONLUQ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hazırda xüsusilə S1, S2 və S3 bir-birinə çox oxşayır.

Hamısında təxminən eyni quruluş var:

• Başlıq
• Ağ situasiya kartı
• Kiçik düzbucaqlı səhnə
• Yazaraq cavab ver və Kömək
• Böyük bənövşəyi mikrofon
• Basılı saxla və danış

Mexanikalar fərqli olsa da, öyrənən hər dəfə eyni ekranı gördüyünü düşünə bilər.

Məqsəd hər ekranın öz vizual quruluşuna, atmosferinə və qarşılıqlı əlaqə formasına sahib olmasıdır.

BilTalk-ın ümumi dizayn dili qorunmalıdır. Rənglər, şriftlər, ikonlar, düymələrin davranışı, nəticə panelləri və naviqasiya vahid sistemdə qalmalıdır.

Amma əsas tapşırıq sahəsi hər ekranda fərqli qurulmalıdır.

Əsas qəbul meyarı:

Ekranların başlıqlarını və ekran kodlarını gizlətdikdə belə istifadəçi hansı növ tapşırıqda olduğunu görünüşündən anlaya bilməlidir.

Sadəcə fonu, personajı və rəngi dəyişmək kifayət deyil. Kompozisiya və qarşılıqlı əlaqə də fərqlənməlidir.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. S1 — DANIŞ
Canlı üz-üzə görüş hissi
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hazırkı maketdə İlora kiçik şəklin içində görünür. Daha canlı ünsiyyət hissi yarat.

• Personaj daha böyük və öyrənənə yaxın görünsün.
• Personajın üzü və emosiyası aydın seçilsin.
• Mümkün olduqda beldən yuxarı görünüş istifadə et.
• Personaj öyrənənə tərəf baxsın.
• Arxa fon real situasiyaya uyğun olsun.
• Səs idarələri səhnəyə təbii inteqrasiya edilsin.
• Personajın danışdığı və dinlədiyi vəziyyətlər fərqlənsin.
• Mikrofon səhnə ilə vizual əlaqədə olsun.
• Ekranda lazımsız ağ kartlar və çərçivələr azalsın.

Aşağıdakı vəziyyətləri göstər:

1. İlora danışır.
2. İlora cavab gözləyir.
3. Öyrənən danışır.
4. İlora reaksiyasını bildirir.
5. Öyrənən yazaraq cavab verir.
6. Yoxlanmadı və Özünü dinlə.

S1-in bütün rejimlərini nəzərə al:

• Cavab ver
• Növbə sənindir
• Özün haqqında
• Sən başla
• Şəkildən de
• Ötür

Hər rejimdə eyni personaj və mikrofon şablonunun təkrarlanmasının qarşısını al.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. S2 — SORUŞ VƏ ET
İnteraktiv həyat səhnəsi
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hazırkı qəhvə səhnəsini bəyənirəm. Bunu daha da inkişaf etdir.

Nümunə u6d2_c07:

Öyrənən Tessaya qəhvə hazırlayır.

• Tessa masanın qarşısında görünür.
• Qarşıda qəhvə fincanı, süd qabı və uyğun əşyalar olur.
• Əşyalar dekorasiya ilə yanaşı tapşırığın işlək hissəsidir.
• Öyrənən əvvəlcə sualı özü qurur.
• Tessa cavab verir.
• Cavab əvvəlcə yalnız səslə təqdim olunur.
• Bundan sonra səhnədəki əşyalar aktivləşir.
• Öyrənən cavaba uyğun qəhvəni hazırlayır və verir.
• Tessa uyğun reaksiya göstərir.

Məsələn:

Süd əlavə edilərsə qəhvənin rəngi dəyişir.
Fincan Tessaya veriləndə onun tərəfinə hərəkət edir.

Bunu adi iki cavab kartına çevirmə. Mümkün qədər real əşya ilə hərəkət hissi yarat.

Aşağıdakı vəziyyətləri göstər:

1. Sualdan əvvəl.
2. Sual verilərkən.
3. Tessa cavab verərkən.
4. Əşyalar aktivləşəndə.
5. Qəhvə hazırlanarkən.
6. Düz hərəkət və reaksiya.
7. Səhv hərəkət və boz “Bir də dinlə” paneli.
8. Yazaraq sual vermə.

S2-nin digər rejimləri üçün də vizual yanaşma hazırla:

• Soruş və seç
• Soruş və qeyd et
• Soruş və hazırla

S2 yalnız qəhvə səhnəsi üçün hazırlanmış xüsusi ekran olmasın. Digər tapşırıqlara da uyğun genişlənə bilsin.

Danışıq nəticəsi sual üzrə yazılır. Hərəkət səhvi yalnız məşqdir. Mövcud qərarı dəyişmə.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. S3 — MİNİ DİALOQ
Təbii və qarşılıqlı söhbət
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hazırda S3 vizual olaraq S1-ə həddindən artıq yaxındır.

S3-də söhbətin davam etdiyi hiss olunmalıdır.

• Qarşı tərəfin şəxsiyyəti və avatarı aydın olsun.
• Dialoq irəlilədikcə söhbət tarixçəsi formalaşsın.
• Qarşı tərəfin və öyrənənin növbələri vizual fərqlənsin.
• Səsli balonlar və dalğa formaları istifadə oluna bilər.
• Danışma, dinləmə və cavab gözləmə vəziyyətləri görünsün.
• Növbə 1/2 və 2/2 göstəricisi təbii yerləşdirilsin.
• Mikrofon ümumi söhbət interfeysinin bir hissəsi olsun.
• Əvvəlki növbələr lazım gəldikdə kompaktlaşdırılsın.

S1-də əsas diqqət personajla üz-üzə görüşdədir.
S3-də əsas diqqət qarşılıqlı söhbətin gedişindədir.

Mətnin nə vaxt açılması təsdiqlənmiş mexanika ilə uyğun olsun. Dinləmə cavabını vaxtından əvvəl göstərmə.

Aşağıdakı vəziyyətləri göstər:

1. Söhbətin başlanması.
2. Qarşı tərəf danışır.
3. Öyrənən cavab verir.
4. Cavaba uyğun növbəti dialoq açılır.
5. “Sorry?” və ya “Başa düşmədim” vəziyyəti.
6. İkinci növbə.
7. Söhbətin təbii bağlanması.
8. Yekun nəticə.

S3-də bir tapşırıq üçün yalnız bir nəticə yazılması qaydasını qoru.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. L1 — DİNLƏ VƏ ET
İnteraktiv dinləmə səhnəsi
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hazırkı üç personaj və çay vermə ideyası çox uğurludur. Bu istiqaməti saxla və təkmilləşdir.

• Səhnəyə daha çox ekran sahəsi ver.
• Personajların bir-birindən seçilməsi asan olsun.
• Səs düymələri aid olduqları personajlarla aydın əlaqəli olsun.
• Danışan personaj yüngül vizual işarə ilə göstərilsin.
• Çay fincanı real hərəkət etdirilə bilən əşya kimi görünsün.
• Əşyanı sürükləmək və toxunaraq yerləşdirmək mümkün olsun.
• Əşya yerləşdiriləndə təbii vizual reaksiya olsun.
• Seçim dəyişdirilə bilsin.

Çox vacib:

Personajın üz ifadəsi, rəngi, duruşu və ya səhnədəki başqa detal düzgün cavabı əvvəlcədən bildirməsin. Öyrənən cavabı həqiqətən dinləyərək tapmalıdır.

Bütün L1 rejimlərini düşün:

• Tap/yerləşdir
• Qeyd et
• Kimə?
• Hazırla
• Fərqi eşit
• Son qərar

Məsələn:

• Telefon nömrəsi üçün real telefon klaviaturası.
• Ünvan üçün xəritə.
• Sifariş üçün masa və ərzaqlar.
• İtmiş əşya üçün otaq.
• İnsanlar üçün interaktiv personaj səhnəsi.

Bütün L1 tapşırıqlarını eyni şəkil və üç səs düyməsinə çevirmə.

İlk səhv qiymətləndirilir. Sonrakı məşq səhvində təsdiqlənmiş neytral panel saxlanılır:

“Doğru yer buradır”
“Bu, məşqdir. Nəticən dəyişmir.”

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. R1 — OXU VƏ ET
Real həyat materialları
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hazırkı rəngli kağızlar və qonaqlara qeyd vermək ideyasını çox bəyənirəm.

Bu ekran BilTalk-ın fərqləndirici xüsusiyyətlərindən biri ola bilər.

Mətnlər həyatdakı istifadə formasına uyğun göstərilsin:

• Əlyazma üslublu qeydlər
• Yapışqan kağızlar
• Mesajlaşma
• Kontakt siyahısı
• Restoran menyusu
• Mağaza lövhəsi
• Bilet
• Elan
• Ünvan kartı
• Təqvim
• Sifariş vərəqi
• İtmiş əşya elanı

Hər material öz təbii vizual quruluşunda göstərilsin.

Oxunaqlılıq əsasdır. Dekorativ şriftlər ingilis dilini yeni öyrənən şəxsin oxumasını çətinləşdirməsin.

Öyrənən mətn oxuyub real hərəkət etsin.

• Qeydi uyğun insana versin.
• Ünvanı xəritədə tapsın.
• Mesaja uyğun kontaktı seçsin.
• Cavabsız qalan mesajı müəyyənləşdirsin.
• Son vəziyyəti başa düşüb hərəkət etsin.

R1-də cavabdan əvvəl səs olmamalıdır.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
7. W1 — YAZ
Həqiqi mesajlaşma təcrübəsi
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hazırkı W1 maketində boş sahə çoxdur və mesajlaşma atmosferi zəifdir.

Bu ekranı daha təbii mesajlaşma mühitinə çevir.

• Qarşı tərəfin profil şəkli və adı.
• Təbii mesaj balonları.
• Lazım olduqda mesaj vaxtı.
• Səsli mesaj üçün dalğa forması, müddət və sürət.
• Şəkilli mesajlar üçün təbii media görünüşü.
• Aşağıda mesaj yazma sahəsi və göndərmə düyməsi.
• Yazdıqca böyüyən, amma ekranı pozmayan giriş sahəsi.
• Klaviatura açıldıqda son mesaj və yazı sahəsi görünməlidir.
• Göndərilən mesaj söhbətə əlavə olunmalıdır.
• Nəticə mesajlaşma təcrübəsini mümkün qədər az pozmalıdır.

WhatsApp, Telegram və iMessage kimi tətbiqlərin istifadə rahatlığını araşdır, lakin onların dizaynını birbaşa kopyalama. BilTalk-ın öz mesajlaşma üslubunu yarat.

Bütün W1 rejimlərinə uyğun yanaşma göstər:

• Cavab yaz
• Səsli mesaja yaz
• İki mesaj
• İlk mesaj
• Şəkil altı
• Forma
• Qaralamanı düzəlt
• Xəbər çatdır

Forma tapşırığı həqiqi forma kimi, qaralamanı düzəltmə isə redaktə edilən mesaj kimi görünsün.

Söz kafelləri və hazır cavab seçimi əlavə etmə.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
8. SİTUASİYA MƏTNLƏRİNİ QISALT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hazırkı maketlərdə bəzi situasiya mətnləri çox uzundur.

Qayda:

• Ən çox 2–3 qısa sətir.
• Sadə və təbii Azərbaycan dili.
• Öyrənən bir baxışda vəziyyəti başa düşməlidir.
• Şəkildə görünən məlumatı mətndə təkrarlama.
• İngiliscə cavabı vermə.
• Lazımsız izahları çıxar.
• Hər ekranda məcburi şəkildə böyük ağ situasiya kartı istifadə etmə.
• Tapşırığın dil və məna hədəfini itirmə.

Nümunələr:

S1:
“İlora halını soruşur.
Cavab ver və sən də soruş.”

S2:
“Tessaya qəhvə hazırlayırsan.
Soruş, süd sevir?”

S3:
“Yeni biri ilə tanış olursan.
Söhbət et və sağollaş.”

L1:
“Kim özünü pis hiss edir?
Dinlə və ona çay ver.”

R1:
“Qonaqların qeydlərini oxu.
Hər qeydi sahibinə ver.”

W1:
“Qonşun səsli mesaj göndərib.
Cavab yaz və sən də soruş.”

Bunlar istiqamət nümunələridir. Hər birini real tapşırığın məqsədi və qəbul edilən cavabları ilə yoxla. Məna dəyişirsə, daha düzgün qısa variant hazırla.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
9. PERSONAJLARI CANLANDIR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Personajlar BilTalk-ın əsas üstünlüklərindən biri olmalıdır.

Mümkün reaksiyalar:

• Danışarkən yüngül ağız hərəkəti.
• Göz qırpma.
• Dinləyərkən diqqətli baxış.
• Cavab gözləyərkən sakit hərəkət.
• Düz cavabdan sonra təbəssüm.
• Əşya qəbul edərkən reaksiya.
• Təşəkkür edərkən baş hərəkəti.
• Söhbət bitəndə sağollaşma.

Animasiyalar təbii, qısa və ölçülü olmalıdır.

Personajlar:

• Uşaq oyunu təsiri yaratmamalıdır.
• Həddindən artıq hərəkətli olmamalıdır.
• Səhv cavabda öyrənəni utandırmamalıdır.
• Düzgün cavabı əvvəlcədən mimika ilə bildirməməlidir.
• Bütün dərslərdə xarici görünüşünü və şəxsiyyətini qorumalıdır.
• Təsdiqlənmiş personaj faktlarına və səs kimliyinə uyğun olmalıdır.

Mövcud personaj resurslarını araşdır. Hansı reaksiyaların indiki resurslarla mümkün olduğunu, hansılar üçün yeni təsvir və ya animasiya lazım gəldiyini ayrıca göstər.

Maketdə mümkün olmayan funksiyanı hazır funksiya kimi təqdim etmə.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
10. MİKROANİMASİYALAR VƏ DETALLAR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Peşəkar tətbiq hissi üçün aşağıdakı detalları qiymətləndir:

• Səs çalınarkən dalğanın hərəkəti.
• Mikrofon aktivləşəndə yumşaq pulsasiya.
• Danışan personajın yüngül vurğulanması.
• Mesajların təbii daxil olması.
• Əşya götürülərkən yüngül kölgə.
• Əşya yerləşdirilərkən yerinə oturma effekti.
• Qəhvəyə süd əlavə edilərkən rəng dəyişikliyi.
• Qeydin personaja verilməsi.
• Düymələrin toxunma reaksiyası.
• Söhbət növbələri arasında təbii keçid.
• Nəticə panelinin yumşaq açılması.

Animasiya yalnız öyrənənin hərəkəti və sistemin reaksiyasını başa düşməsinə kömək edəndə istifadə olunsun.

Zəif telefonlarda performansı qoru. DAN-13 qərarını nəzərə al.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
11. PEŞƏKAR VİZUAL DİZAYN SİSTEMİ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Mövcud BilTalk dizayn sistemini və theme fayllarını araşdır.

Aşağıdakıları təkmilləşdir:

• Vizual iyerarxiya.
• Şrift ölçüləri və çəkiləri.
• Başlıqların uzunluğu.
• Boşluqların balansı.
• Düymələrin ölçüləri.
• İkonların vahid üslubu.
• Kontrast və oxunaqlılıq.
• Kartların radiusları.
• Kölgələrin təbiiliyi.
• Fonların keyfiyyəti.
• Personaj və əşyaların ölçü nisbətləri.
• Aktiv və passiv vəziyyətlərin aydınlığı.
• Bir əllə istifadənin rahatlığı.
• Toxunma sahələrinin kifayət qədər böyük olması.

Hər məlumat üçün ayrıca ağ kart yaratma.
Hər elementi çərçivəyə salma.
Lazımsız dekorasiyaları azalt.
Həddindən artıq bənövşəyi rəng istifadəsini qiymətləndir.
Başlıqlarda iki rəng istifadəsinin həqiqətən faydalı olub-olmadığını yoxla.

Məqsəd müasir, isti, keyfiyyətli, uzun müddət istifadə edilə bilən dil öyrənmə tətbiqidir.

BilTalk Duolingo-nun, WhatsApp-ın və ya başqa tətbiqin surəti olmamalıdır. Öz tanınan dizayn dilinə sahib olmalıdır.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
12. 640 TAPŞIRIQ ÜZRƏ VİZUAL MÜXTƏLİFLİK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Yalnız bu 6 nümunəni gözəlləşdirməklə kifayətlənmə.

BUTUN_640_TAPSIRIQ_XERITESI.csv və POOL_VE_REVIEW_XERITESI.csv fayllarını yoxla.

Hazırkı bölgü:

• S1 — 153
• S2 — 25
• S3 — 23
• L1 — 153
• R1 — 131
• W1 — 155

Cəmi 640 dərs tapşırığı.

Bundan əlavə pool, review və yazılı əkizləri nəzərə al.

Xüsusilə S1, L1 və W1 birlikdə 461 tapşırıq, yəni təxminən 72% təşkil edir.

Bu səbəbdən vizual monotonluq riski çox vacibdir.

Aşağıdakıları araşdır:

• Hər ekranın neçə həqiqətən fərqli vizual quruluşu var?
• Hansı rejimlər fərqli ad daşısa da eyni görünür?
• Hansı dərslərdə eyni kompozisiya çox təkrarlanır?
• Hansı tapşırıqlarda səhnə dəyişməlidir?
• Hansı mövzularda xüsusi interaktiv mühit yaratmaq olar?
• Eyni personaj və fon neçə dəfə ardıcıl görünür?
• 640 tapşırıq boyunca vizual yorğunluğu necə azalda bilərik?

Hər ekran üçün təkrar istifadə edilə bilən vizual şablonlar sistemi təklif et.

Məsələn:

S1 — üz-üzə görüş, telefon zəngi, şəkil haqqında danışmaq, özü haqqında danışmaq.

S2 — kafe, mağaza, məlumat masası, qeyd aparmaq.

S3 — tanışlıq, canlı söhbət, telefon danışığı, gündəlik dialoq.

L1 — interaktiv otaq, insanlar, xəritə, telefon, sifariş, əşyalar.

R1 — qeydlər, menyu, kontaktlar, elanlar, mesajlar, sənədlər.

W1 — şəxsi mesaj, səsli mesaj, şəkil, forma, qaralama.

Bunlar yeni ekran tipləri deyil. Mövcud 6 ekranın daxilində vizual müxtəliflik yaradan rejimlərdir.

T8 qərarını və mövcud ekran bölgüsünü dəyişmə.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
13. TEXNİKİ MƏHDUDİYYƏTLƏR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Bütün maketlər real tətbiqdə həyata keçirilə bilən olmalıdır.

• Əsas ölçü 360×640.
• Kiçik Android telefonlarını nəzərə al.
• Normal dərs ekranında scroll olmasın.
• Klaviatura açıq vəziyyətini ayrıca hazırla.
• Mövcud klaviatura davranışı ilə ziddiyyətləri göstər.
• Safe area və aşağı sistem panelini nəzərə al.
• Mətnləri sığdırmaq üçün həddindən artıq kiçiltmə.
• Əsas düymə və idarələr ekrandan kənarda qalmasın.
• Expo Go imkanlarını nəzərə al.
• Yeni paket əlavə etmə.
• package.json dəyişmə.
• Tətbiqin ölçüsünü nəzərə al.
• Mövcud resurslardan maksimum istifadə et.
• Zəif Android telefonlarında performansı düşün.
• Səs və mikrofonun real işləmə qaydalarını nəzərə al.
• İnternet olmadıqda əsas təcrübənin necə qalacağını qiymətləndir.

Yeni vizual resurs tələb olunarsa, sayını, təxmini ölçüsünü və tətbiqə təsirini ayrıca göstər.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
14. TƏSDİQLƏNMİŞ QƏRARLARI QORU
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

AGENTS.md və docs/ekran-v2 daxilindəki aktual qərarları oxu.

T1–T11 və qəbul olunmuş digər qərarları yenidən açma.

Xüsusilə:

• Bir tapşırıq = bir nəticə = bir bacarıq.
• Danışıqda əvvəldən yazaraq cavab vermək mümkündür.
• Yazılı cavab yazı bacarığı kimi sayılır.
• Səs tanıma ən sonda qoşulur.
• O vaxta qədər Yoxlanmadı və Özünü dinlə.
• Səsin tanınması tələffüz qiymətləndirməsi deyil.
• S2 hərəkət səhvi yalnız məşqdir.
• S3-də iki qiymətləndirilən növbə və bir yekun nəticə.
• L1-də mətni göstərmək Yoxlanmadı sayılır.
• R1-də cavabdan əvvəl səs yoxdur.
• W1-də hazır cavab kafelləri yoxdur.
• Kömək pillələri və qiymətləndirmə qaydaları qorunur.
• Qiymətləndirilən səhv paneli “Bir daha baxaq”.
• Neytral məşq panelləri boz qalır.
• Xal, XP, bonus, təkrar və irəliləmə sistemi dəyişmir.
• Köhnə tapşırıqların məcburilik qaydaları dəyişmir.
• Yeni ekran tipi əlavə edilmir.
• Səs kimliyi və personaj kanonu qorunur.

Dizayn təklifi təsdiqlənmiş qərarla ziddiyyət təşkil edərsə, qərarı qoru və uyğun dizayn alternativi tap.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
15. DİZAYNI MÜSTƏQİL QİYMƏTLƏNDİR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

İmkanın varsa, işi 6 müstəqil dizayn istiqaməti ilə apar. Hər biri öz ekranını dərindən araşdırsın.

Sonra 3 müstəqil qiymətləndirmə apar:

1. Professional mobil UI/UX dizayneri baxımından.
2. İngilis dili metodikası və öyrənmə psixologiyası baxımından.
3. React Native, Expo, performans və texniki reallıq baxımından.

Hər ekranı aşağıdakı meyarlarla 10 üzərindən qiymətləndir:

• Vizual keyfiyyət
• Orijinallıq
• İstifadə rahatlığı
• Digər ekranlardan fərqlənməsi
• Real həyat hissi
• Öyrənməyə faydası
• Koqnitiv yük
• Oxunaqlılıq
• Kiçik ekrana uyğunluq
• Texniki reallaşdırılma
• Uzunmüddətli istifadədə monotonluq riski

Zəif tərəfləri gizlətmə. Öz hazırladığın dizaynı avtomatik yüksək qiymətləndirmə.

Mənim təkliflərimi də kor-koranə tətbiq etmə. Daha yaxşı, daha sadə və daha peşəkar həll tapırsansa, səbəbini izah et və maketdə göstər.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
16. MƏNƏ NƏ TƏQDİM ETMƏLİSƏN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Birinci mərhələdə aşağıdakı 6 əsas maketi yenidən hazırla:

S1 — d4_c10 — İlora ilə üz-üzə söhbət.
S2 — u6d2_c07 — Tessaya qəhvə hazırlamaq.
S3 — d4_c12 — Yeni tanışla mini dialoq.
L1 — d4_c05 — Dinlə və çayı ver.
R1 — d4_c02 — Qeydləri qonaqlara ver.
W1 — d4_c09 — Qonşunun səsli mesajına cavab yaz.

Hər birini real tapşırıq məlumatları ilə yoxla.

Mənə təqdim et:

1. Köhnə və yeni maketlərin müqayisəsi.
2. Altı yeni ekranın birlikdə görünüşü.
3. Hər ekranın ayrıca böyük və aydın şəkli.
4. Mikrofona basıldıqda, səs çalındıqda və klaviatura açıldıqda görünüşlər.
5. Əsas qarşılıqlı əlaqələrin mərhələləri.
6. Düz, səhv, Köməklə, Yoxlanmadı və məşq vəziyyətlərindən həmin ekrana aid olanlar.
7. 640 tapşırıq üçün vizual müxtəliflik planı.
8. Mövcud kodla mümkün olan və əlavə resurs tələb edən hissələr.
9. Əvvəlki və yeni dizaynın qiymətləndirmə cədvəli.
10. Sənin yekun peşəkar tövsiyən.

Maketlər telefonda rahat baxıla bilsin.

Əvvəlki dəfə bəzi faylları telefonda aça bilməmişəm. Buna görə yalnız HTML faylı və ya lokal link təqdim etmə. Mütləq birbaşa görünən, yüksək keyfiyyətli PNG şəkillər də hazırla. Altı ekranın ümumi müqayisəsi ilə yanaşı hər ekranın ayrıca şəklini təqdim et.

İnteraktiv HTML maket də hazırla. Mümkün olan düymələr və keçidlər işləsin. Simulyasiya edilən funksiyaları aydın qeyd et.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
YEKUN MƏQSƏD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Mən sadəcə gözəl görünən dil öyrənmə tətbiqi yaratmaq istəmirəm.

İstəyirəm ki, öyrənən BilTalk-a daxil olanda ingilis dilində gündəlik həyatı yaşadığını hiss etsin.

O, bir gün İlora ilə tanış olur, başqa gün Tessaya qəhvə hazırlayır, dostunun səsli mesajına cavab yazır, itmiş əşyanı tapır, restoranda sifariş verir və insanlarla söhbət edir.

Hər tapşırıq kiçik bir real həyat təcrübəsi kimi hiss olunmalıdır.

BilTalk-ın özünəməxsus vizual dünyası, tanınan personajları və peşəkar istifadə təcrübəsi olmalıdır.

Hazırkı dizaynın uğurlu tərəflərini saxla. Xüsusilə S1, S3 və W1-i daha ciddi təkmilləşdir. S2, L1 və R1-in interaktivliyini daha da inkişaf etdir.

Bu mərhələdə yalnız araşdırma, dizayn və maketlər hazırla.

Mən yeni maketləri görüb təsdiqləyəndən sonra tətbiqin kodlaşdırılmasına keçəcəyik.
