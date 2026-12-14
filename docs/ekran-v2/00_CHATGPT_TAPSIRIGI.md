# ChatGPT-nin tapşırığı (18 Dek 2026, istifadəçi göndərdi)

Bu mətn ChatGPT ilə müzakirənin nəticəsidir. Kataloq V2 işinin giriş sənədidir.

BilTalk üçün yeni ekran kataloqunu daha geniş, ağıllı və pedaqoji cəhətdən güclü formada yenidən hazırlamağını istəyirəm.

Mövcud YENI_EKRANLAR_KATALOQU.md sənədini, EKRAN_YENILEME_PLANI.md, EKRAN_STRATEGIYASI sənədini, AGENTS.md, GitHub-dakı aktual kodu, dərs fayllarını, qiymətləndirmə sistemini, səs sistemini, təkrar mexanizmini və mövcud dizayn komponentlərini ətraflı araşdır.

Aşağıdakılar ChatGPT ilə apardığımız geniş müzakirənin nəticələridir. Bütün təklifləri nəzərə al, müstəqil şəkildə qiymətləndir, zəif tərəflərini tap və daha yaxşı ideyaların varsa əlavə et. Mənim və ChatGPT-nin dediklərini kor-koranə təsdiqləmə.

Hələ tətbiqin kodunu dəyişmə. Əvvəlcə mükəmməl kataloq, pedaqoji sistem, tapşırıq xəritəsi və ekran maketləri hazırlayaq.

══════════════════════════════════════
1. BILTALK-UN ƏSAS MƏQSƏDİ
══════════════════════════════════════

BilTalk-un məqsədi istifadəçiyə real həyatda ingilis dilində ünsiyyət qurmağı öyrətməkdir.

Sonda Duolingo-ya oxşar standart tapşırıq ekranları qalmasın.

Köhnə formatda yalnız yeni söz ekranları (word, teach) saxlanılsın. Intro və müəllim izahı ekranları tədris məzmunu kimi ayrıca qorunsun.

Çıxarılacaq köhnə mexanikalar:

- Hazır cavab variantlarından seçim.
- Boşluq doldurma.
- Söz və cümlə cütləmə.
- Cümlə və dialoq sıralama.
- Söz kafellərindən cümlə qurma.
- Standart test ekranları.
- Dinlə və təkrarla.
- Kontekstsiz şəkil seçimi.
- Mexaniki tərcümə testləri.

Tələffüzü dinləmə imkanı saxlanılsın.

Öyrənən hər tapşırıqda real həyatda qarşılaşa biləcəyi bir problemi həll etsin, məlumat əldə etsin, ünsiyyət qursun və ya məqsədə çatsın.

Əsas prinsip:

Öyrənən ingilis dilini istifadə edərək nəyəsə nail olmalıdır.

BilTalk interaktiv həyat simulyasiyası hissi verməlidir.

══════════════════════════════════════
2. MÖVCUD KATALOQ VƏ AUDİT
══════════════════════════════════════

Mövcud kataloqda 7 ekran var:

S1 — Situasiya cavabı
S2 — Söhbəti sən başlat
S3 — Mini dialoq
L1 — Dinlə və et
R1 — Oxu və et
W1 — Mesaja cavab
W2 — Səhvi tap

Mövcud bölgü:

S1 — 137
S2 — 39
S3 — 11
L1 — 155
R1 — 128
W1 — 152
W2 — 18

Cəmi 640 dərs tapşırığı.

Bölmələr üzrə:

B1 — 89
B2 — 127
B3 — 127
B4 — 110
B5 — 108
B6 — 79

Əlavə olaraq:

- Təxminən 159 pool tapşırığı.
- Təxminən 555 review versiyası.
- İmtahanlar.
- Bacarıq yoxlamaları.
- Mövcud pilotlar.
- Gələcək bölmələr.

İmtahanların və digər kateqoriyaların hansı saya daxil olduğunu dəqiqləşdir, eyni tapşırığı iki dəfə sayma.

ChatGPT GitHub-dakı kodu və kataloqu tutuşduraraq aşağıdakı ilkin audit nəticələrini əldə edib:

- 640 unikal tapşırıq ID-si.
- 589 tapşırığın ekran təyinatı aydındır.
- 51 tapşırığın fərdi ekran təyinatı dəqiqləşdirilməlidir.
- 111 tapşırığın bacarıq təsnifatı dəyişir.
- 53 dəqiq ardıcıl eyni ekran cütü müəyyən edilib.
- İlkin təklif bölgüsündə 85 dərs hissəsi və imtahanın 47-də 5-dən az ekran növü var.
- 58-də bir ekran 30%-dən çox pay tutur.
- Bölmə 1-də kataloqda 11 ardıcıl cüt göstərilsə də, kodun aktiv sırasına görə 3 cüt tapılıb.
- 51 qeyri-müəyyən təyinatın 34-ü B2–B4 "Sözü tamamla", 17-si B5–B6 "Söhbəti tamamla" tapşırıqlarıdır.

Bunlar ilkin audit nəticələridir. Özün müstəqil şəkildə aktual koddan yenidən yoxla.

Ən ciddi problem:

S1, L1 və W1 birlikdə 444 tapşırığı, yəni bütün tapşırıqların təxminən 69,4%-ni təşkil edir.

Bu, uzunmüddətli istifadədə monotonluq yarada bilər.

S3 yalnız 11 tapşırıqdır və Bölmə 3-də ümumiyyətlə yoxdur.

7 ekranın kifayət edib-etmədiyini yenidən qiymətləndir.

══════════════════════════════════════
3. YENİ GENİŞ EKRAN KATALOQU
══════════════════════════════════════

Aşağıdakı 16 mexanikanı araşdır. Bunlar ilkin namizədlərdir. Hər birinin ayrıca ekran, mövcud ekranın rejimi və ya bir neçə ekranı birləşdirən ssenari olması barədə əsaslandırılmış qərar ver.

Məqsəd süni şəkildə ekran sayını artırmaq deyil. Hər mexanikanın fərqli pedaqoji funksiyası və real istifadə səbəbi olmalıdır.

──────────────────────────────────────
S1 — SİTUASİYA CAVABI
──────────────────────────────────────

Öyrənən real situasiyada personaja sərbəst şəkildə cavab verir.

Hazır cavab variantı yoxdur.

Rejimlər:

1. Üz-üzə danışıq.
2. Telefon zəngi.
3. Videozəng.
4. Öyrənən ilk replikanı özü deyir.
5. Əşya və ya səhnə haqqında danışır.
6. Xahiş edir.
7. Təklifə cavab verir.
8. İki əlaqəli məlumat verir.
9. Öz həyatı haqqında danışır.

137 tapşırığın hamısı eyni mikrofon ekranı kimi görünməməlidir.

Personaj, səhnə, kontekst və qarşılıqlı əlaqə dəyişməlidir.

Mikrofonun əsas işləmə prinsipi sabit qalsın.

──────────────────────────────────────
S2 — SÖHBƏTİ SƏN BAŞLAT
──────────────────────────────────────

Öyrənən sual verir, qarşı tərəfin cavabını dinləyir və eşitdiyinə uyğun hərəkət edir.

Pilot:

B6 Dərs 2
ID: u6d2_c07

Situasiya:

Tessaya qəhvə verirsən.
Soruş: süd sevir?

Öyrənən:
Do you like milk?

Tessa:
No, I don't.

Cavabın mətni əvvəlcə gizli olur.

Öyrənən südsüz qəhvə verir.

Tessa:
Oh, thanks!

Review:

İlora
Do you like sugar?
Yes, I do.
Şəkərli çay.

Qaydalar:

- Düzgün sual dinləmə addımını açır.
- Dil səhvi yenidən cəhd tələb edir.
- Başqa məlumatı soruşmaq kontekst uyğunsuzluğudur.
- Natamam sual ayrıca izah edilir.
- Səs tanınmasa "Yoxlanmadı" göstərilir və nəticə yazılmır.
- Yazılı cavab yazı bacarığı kimi qeydə alınır.
- Hərəkət səhvi danışıq qiymətinə təsir etmir.
- Hərəkət səhvi zamanı neytral "Bir də dinlə" vəziyyəti açılır.
- İlk səhvdə düzgün cavab dərhal göstərilmir.
- Təkrar dinləmə sərbəstdir.
- "Mətni göstər" dinləmə köməyi kimi qeydə alınır.
- Müstəqil qurulmuş sualın danışıq nəticəsi sonradan dəyişmir.
- Texniki səs nasazlığına görə cərimə verilmir.
- Hərəkət səhvləri ayrıca analitikada saxlanıla bilər.
- Yeni kataloqdakı minimum 3 hərəkət kartı qaydasını əvvəlki 2 kartlı G1 maketi ilə müqayisə et və ən yaxşı həlli təklif et.

──────────────────────────────────────
S3 — MİNİ DİALOQ
──────────────────────────────────────

Öyrənən 2–3 növbəli canlı söhbət aparır.

Dialoq istifadəçinin cavabına uyğun dəyişir.

Məsələn:

Tessa:
Do you like coffee?

Öyrənən:
Yes, I do.

Tessa:
With milk?

Öyrənən:
No, thanks.

Başqa cavab verilərsə:

Öyrənən:
No, I don't.

Tessa:
Tea?

Dialoq əvvəlcədən hazırlanmış şaxələnən ssenarilərlə işləyə bilər.

Canlı generativ AI məcburi deyil.

Mövcud 11 Mini dialoq tapşırığını təxminən 24–32-yə artırmaq imkanını yoxla. Bütün bölmələrdə uyğun Mini dialoq olsun.

Lazım gəlsə, uyğun S1 tapşırıqlarını S3-ə çevir.

Bir dialoq bir əsas nəticə versin.

Aşağıdakı məsələləri ayrıca həll et:

- Bir növbə səhv olduqda yekun qiymət.
- Bir növbə yazılı olduqda bacarığın təsnifatı.
- Köməkdən istifadə.
- Səs tanınmayan növbə.
- Dialoqu yarımçıq saxlamaq.
- Müxtəlif düzgün cavabların qəbulu.
- Əvvəlki cavabın növbəti replikanı dəyişməsi.

──────────────────────────────────────
S4 — TƏRCÜMƏÇİ OL
──────────────────────────────────────

Öyrənən iki personaj arasında məlumat ötürür.

Məsələn:

Azərbaycanlı personaj:
Ondan soruş, haradandır.

Öyrənən xarici personaja:
Where are you from?

Xarici personaj:
I'm from Italy.

Başqa nümunə:

Azərbaycanlı personaj:
Ona de ki, mən çay istəyirəm.

Öyrənən:
She wants tea.

Yalnız öyrədilmiş söz və qrammatikadan istifadə olunsun.

Bu ekran sözbəsöz tərcümə testinə çevrilməsin.

Kommunikativ məqsədi olsun.

A1-də Azərbaycan dilindən həddindən artıq asılılıq yaratmaması üçün istifadəsinin hansı bölmədən başlamalı olduğunu müəyyən et.

──────────────────────────────────────
S5 — ŞƏKLİ DANIŞDIR / MƏNƏ İZAH ET
──────────────────────────────────────

Öyrənən şəkli, əşyanı, insanı və ya səhnəni öz sözləri ilə təsvir edir.

Məsələn:

Masada telefon, kitab və açar görünür.

Personaj:
Where is my phone?

Öyrənən:
The phone is on the table.

Və ya:

This is my sister.
She's a teacher.

Rejimlər:

- Əşyanın yerini təsvir et.
- İnsanı təqdim et.
- Ailə şəklini izah et.
- Otağı təsvir et.
- Şəkildəki dəyişiklik barədə danış.
- Qarşı tərəfin görə bilmədiyi məlumatı təsvir et.

Bir neçə mənaca düzgün cavab qəbul olunsun.

──────────────────────────────────────
S6 — ANLAŞILMAZLIĞI HƏLL ET
──────────────────────────────────────

Personaj öyrənəni səhv başa düşür və öyrənən məlumatı düzəldir.

Məsələn:

Öyrənən:
I'm thirteen.

Tessa:
Thirty?

Öyrənən:
No, thirteen!

Tessa qeydiyyat formasındakı yaşı dəyişir.

Digər nümunələr:

- Adı səhv yazır.
- Telefon nömrəsini səhv qeyd edir.
- Yanlış ölkə deyir.
- Başqa əşyanı götürür.
- Sifarişi səhv anlayır.
- Başqa şəxsi nəzərdə tutur.

Məqsəd:

Təsdiqləmə, inkar, dəqiqləşdirmə və ünsiyyəti bərpa etmək bacarığı.

Personajın qəsdən səhv anlaması real səs tanınması nasazlığı ilə qarışdırılmasın.

──────────────────────────────────────
L1 — DİNLƏ VƏ ET
──────────────────────────────────────

Öyrənən mətnsiz səs dinləyir və eşitdiyinə uyğun hərəkət edir.

Rejimlər:

- Düz adamları tap.
- Əşyanı yerləşdir.
- Xəritədə yeri tap.
- Nömrəni qeyd et.
- Qapı kodunu daxil et.
- Telefon nömrəsini yığ.
- Məlumatı formaya daxil et.
- Düz taksini tap.
- Kimə nə verilməli olduğunu müəyyən et.
- Ünvanı tap.
- Son qərarı müəyyənləşdir.
- Səhnədə lazımi insanı və ya əşyanı tap.

Sadəcə düzgün şəkli seçmə testinə çevrilməsin.

Hərəkətin real məqsədi və vizual nəticəsi olsun.

──────────────────────────────────────
L2 — MƏNİM SİFARİŞİM
──────────────────────────────────────

Öyrənən personajı dinləyərək sifariş hazırlayır.

Məsələn:

Coffee, please. No milk.

Öyrənən qəhvəni hazırlayır, süd əlavə etmir və personaja verir.

Rejimlər:

- Kafe.
- Restoran.
- Market.
- Məktəb ləvazimatları.
- Otel.
- Çanta hazırlamaq.
- Əşyaları müxtəlif insanlara paylamaq.

Ekran yalnız yemək mövzusu ilə məhdudlaşmasın.

Öyrənilmiş sözlərdən istifadə etməklə digər bölmələrə uyğunlaşdırılsın.

──────────────────────────────────────
L3 — NƏ DƏYİŞDİ?
──────────────────────────────────────

Öyrənən dəyişən məlumatı dinləməli və son qərara uyğun hərəkət etməlidir.

Məsələn:

Tea, please.
Oh, sorry! Coffee, please.

Öyrənən sifarişi dəyişir.

Digər nümunələr:

- Telefon nömrəsinin bir rəqəmi dəyişir.
- Görüş yeri dəyişir.
- Personaj başqa əşyanı istəyir.
- Yaş və ya ad dəqiqləşdirilir.
- Bir nəfər fikrini dəyişir.

İlk eşitdiyi sözə əsasən mexaniki cavab vermək kifayət etməsin.

L1-in "Son qərar" rejimi ilə fərqini araşdır. Ayrıca ekran olmağa kifayət qədər fərqli deyilsə, L1 rejimi kimi saxla.

──────────────────────────────────────
R1 — OXU VƏ ET
──────────────────────────────────────

Öyrənən real həyat materialını oxuyaraq hərəkət edir.

Rejimlər:

- Mesajlaşma.
- Kontakt siyahısı.
- Menyu.
- Lövhə.
- Elan.
- Qiymət etiketi.
- Vizit kartı.
- Profil.
- Qeydiyyat məlumatı.
- Məktub.
- İtmiş əşya elanı.
- Ünvan.
- Sadə təqvim.

Mətnin altında standart cavab variantları olmasın.

Öyrənən oxuduğu məlumatı istifadə etsin.

──────────────────────────────────────
R2 — DETEKTİV OL
──────────────────────────────────────

Öyrənən bir neçə məlumat mənbəyini oxuyur və nəticə çıxarır.

Məsələn:

Üç personaj müxtəlif mesajlar yazıb.

Öyrənən mesajları oxuyaraq itmiş çantanın kimə aid olduğunu müəyyən edir və sahibinə qaytarır.

Rejimlər:

- İtmiş əşyanın sahibini tap.
- Kim haradadır?
- Kimin nəyi var?
- Ailə əlaqəsini müəyyən et.
- Düz kontaktı tap.
- Kim hansı sifarişi verib?
- Məlumatlardakı uyğunsuzluğu tap.

Məntiqi çətinlik dil səviyyəsini üstələməsin.

A1-də mətnlər qısa və aydın olsun.

──────────────────────────────────────
R3 — GÜNÜNÜ PLANLAŞDIR
──────────────────────────────────────

Öyrənən mesajları, vaxtları, yerləri və digər məlumatları oxuyub plan hazırlayır.

Məsələn:

İlora:
I'm at the cafe.

Tessa:
I'm at the hotel.

Öyrənən lazımi görüşü və ya marşrutu təşkil edir.

Gələcək bölmələrdə:

- Görüş vaxtını müəyyənləşdirir.
- Təqvimə qeyd edir.
- Səyahət planı qurur.
- Uyğun nəqliyyatı tapır.
- Açılış saatlarını nəzərə alır.

Hazırkı dərslərdə tələb olunan sözlər öyrədilməyibsə, məcburi şəkildə tətbiq edilməsin. Gələcək bölmələr üçün arxitekturada nəzərə alınsın.

──────────────────────────────────────
W1 — MESAJA CAVAB
──────────────────────────────────────

Öyrənən sərbəst şəkildə yazır.

Rejimlər:

- Mesaja cavab.
- İlk mesajı göndər.
- Səsli mesaja yazılı cavab.
- Şəklə münasibət bildir.
- Formanı doldur.
- İki əlaqəli mesaj göndər.
- Şəklin altına yaz.
- Qısa məlumat paylaş.
- Kontakt əlavə et.

Söz kafelləri və hazır söz zolağı olmasın.

Kömək:

1. İpucu.
2. İlk söz.
3. Nümunə.

Klaviatura açıq vəziyyət üçün ayrıca maket hazırlansın.

──────────────────────────────────────
W2 — SƏHVİ TAP
──────────────────────────────────────

Personajın mesajındakı bir səhvi öyrənən özü düzəldir.

Hazır variantlar göstərilmir.

Məsələn:

I am like coffee.

Öyrənən:
I like coffee.

Qaydalar:

- Bir mesajda yalnız bir aydın səhv.
- Yalnız öyrədilmiş dil materialı.
- Qəsdən yazılmış səhv düzgün nümunə kimi yaddaşa və səs sisteminə düşməsin.
- Ayrı draft sahəsi istifadə edilsin.
- check-taught və check-parts zəiflədilməsin.
- Səhv nümunələr səsli düzgün ingilis nümunəsi kimi səsləndirilməsin.

B1–B2 üçün ilkin qərar:

Yalnız təkrarda istifadə edilsin.

Kataloqda təklif edilən B1-dəki 3 W2 tapşırığını ayrıca qiymətləndir. Əgər əsas dərsdən çıxarılırsa, onların yerinə uyğun alternativ ekranlar təklif et.

──────────────────────────────────────
W3 — XƏBƏR ÇATDIR
──────────────────────────────────────

Öyrənən bir şəxsdən məlumat alır və başqa şəxsə öz sözləri ilə yazır.

Məsələn:

İlora:
I'm at the cafe.

Tessa:
Where is Ilora?

Öyrənən:
She's at the cafe.

Başqa nümunə:

I'm from Italy.
→ He's from Italy.

Məqsəd:

- Məlumatı başa düşmək.
- Şəxs əvəzliyini dəyişmək.
- Məlumatı yadda saxlamaq.
- Yeni kontekstdə cümlə qurmaq.
- Real mesajlaşma bacarığı.

Əsas nəticə yazı bacarığına aid olsun.

──────────────────────────────────────
M1 — MİSSİYA
──────────────────────────────────────

Hər bölmədə bir xüsusi interaktiv həyat səhnəsi olsun.

Missiya bir neçə əlaqəli məqsəddən ibarətdir.

B1 — Yeni insanlarla tanış ol.
B2 — Oteldə qeydiyyatdan keç.
B3 — Xarici tələbələr klubuna qoşul.
B4 — Ailəni yeni dostuna təqdim et.
B5 — İtmiş əşyalarını tap.
B6 — Kafedə dostuna sifariş ver.

Missiya daxilində müxtəlif danışıq, dinləmə, oxu və yazı mexanikaları işləyə bilər.

Hər tapşırıq ayrıca bir nəticə və bir bacarıq üzrə qiymətləndirilsin.

Missiya üçün əlavə XP, bonus və ya ikinci nəticə sistemi yaradılmasın.

M1-in ayrıca tapşırıq mühərriki, yoxsa bir neçə ekranı birləşdirən ssenari sistemi olmasının daha düzgün olduğunu müəyyən et.

══════════════════════════════════════
4. YENİ P1 — TƏLƏFFÜZ MƏŞQİ
══════════════════════════════════════

Tələffüz BilTalk-un ayrıca güclü tərəfi olmalıdır.

Səsin tanınması ilə düzgün tələffüzün qiymətləndirilməsi fərqləndirilməlidir.

Aşağıdakı anlayışlar ayrıdır:

1. Speech recognition — sistem nə deyildiyini tanıyır.
2. Grammar — cümlənin dil baxımından düzgünlüyü.
3. Pronunciation — səslərin və sözlərin düzgün tələffüzü.
4. Fluency — danışığın axıcılığı.
5. Intelligibility — deyilənin anlaşıqlı olması.

Öyrənən düzgün cümlə qurub bir sözü zəif tələffüz edibsə, onun danışıq nəticəsi avtomatik səhv sayılmasın.

Məsələn:

Do you like milk?

Cümlə düzgündür.
"Milk" sözündə tələffüz problemi ola bilər.

P1 imkanları:

- Öz səsini dinlə.
- Personajın səsini dinlə.
- Normal sürətlə dinlə.
- Yavaş sürətlə dinlə.
- Çətinlik olan sözü gör.
- Vurğunu öyrən.
- Yenidən məşq et.
- Əvvəlki və sonrakı səsini müqayisə et.
- Fərdi çətin sözlər siyahısı.

Sadəcə transkript uyğunluğundan saxta tələffüz balı hesablanmasın.

Real tələffüz qiymətləndirməsi üçün hansı texnologiyanın lazım olduğunu araşdır.

Mövcud səs tanıma sisteminin nəyi edə bildiyini, nəyi edə bilmədiyini açıq göstər.

Azərbaycanlıların ingilis dilində qarşılaşdığı tələffüz çətinliklərini nəzərə al.

Aksenti avtomatik səhv hesab etmə.

P1 məcburi əsas dərs ekranı olmaya bilər. "Tələffüzü dinlə" blokunun ağıllı genişlənməsi və ya ayrıca könüllü məşq kimi qiymətləndir.

══════════════════════════════════════
5. DİALOQLARIN AĞILLI OLMASI
══════════════════════════════════════

BilTalk-da personaj həmişə əvvəlcədən sabit cavab verməməlidir.

Öyrənənin cavabına görə növbəti replika dəyişsin.

Məsələn:

Tessa:
Do you like coffee?

Cavab:
Yes, I do.
→ With milk?

Cavab:
No, I don't.
→ Tea?

Cavab:
I like tea.
→ With sugar?

Əlavə imkanlar:

- Öyrənən əks sual verə bilir.
- Fərqli düzgün cümlələr eyni məqsəd kimi qəbul edilir.
- Söhbət əvvəlki cavabı nəzərə alır.
- Personaj məlumatı dəqiqləşdirir.
- Öyrənən "Sorry?", "Again, please.", "More slowly, please." kimi öyrədilmiş ifadələrdən istifadə edə bilir.
- Personaj lazım olduqda təkrar və yavaş danışır.
- Danışıq təbii şəkildə bitir.

Bütün bunları mümkün qədər əvvəlcədən hazırlanmış dialoq ağacları, intent-lər və mövcud səs faylları ilə həll et.

Generativ AI istifadə edilmədən nə qədər ağıllı sistem qurmaq mümkün olduğunu araşdır.

══════════════════════════════════════
6. GİZLİ MƏLUMAT MEXANİKASI
══════════════════════════════════════

Information gap prinsipi BilTalk-da geniş tətbiq olunsun.

Öyrənənə lazım olan məlumat yalnız personajda olur.

Məsələn:

Telefonunu itirmisən.
Tessa onun yerini bilir.

Öyrənən özü soruşmalıdır:

Where is my phone?

Tessa:
It's on the table.

Öyrənən telefonu tapır.

Başqa nümunələr:

- Personajın adı məlum deyil.
- Telefon nömrəsi məlum deyil.
- Yaşı məlum deyil.
- Haradan olduğu məlum deyil.
- Nə yemək istədiyi məlum deyil.
- Hansı əşyanın ona aid olduğu məlum deyil.

Sual verməyin real məqsədi olsun.

Məlumat əvvəldən ekranda görünməsin.

Bu mexanikanın S2, S3, S5, S6, R2 və M1 ilə necə birləşəcəyini göstər.

══════════════════════════════════════
7. DAVAM EDƏN HADİSƏLƏR
══════════════════════════════════════

Dərs bir-birindən tamamilə əlaqəsiz testlərdən ibarət olmasın.

Mümkün olduqca hər dərsdə qısa və məntiqli bir hadisə xətti olsun.

Məsələn:

B6 — Kafedə bir səhər.

1. İlora səni kafeyə çağırır — R1.
2. Ona cavab yazırsan — W1.
3. Kafedə Tessa ilə salamlaşırsan — S1.
4. Nə içmək istədiyini soruşursan — S2.
5. Sifariş hazırlayırsan — L2.
6. Tessa fikrini dəyişir — L3.
7. Ofisiant səni səhv anlayır — S6.
8. İlora sənin harada olduğunu soruşur — W3.
9. Birlikdə söhbət edirsiniz — S3.

Bu yalnız konsept nümunəsidir. Real dərslərdə əvvəlcədən öyrədilmiş sözlər və qrammatika qorunsun.

Hər tapşırıq ayrıca qiymətləndirilsin.

Bir tapşırıqda edilən səhv sonrakı tapşırıqları mümkünsüz etməsin.

Öyrənən tapşırığı keçsə, yazılı cavab versə, səsi işləməsə və ya səhv etsə belə hadisə məntiqli şəkildə davam etsin.

══════════════════════════════════════
8. PERSONAJ YADDAŞI
══════════════════════════════════════

BilTalk-un fərqləndirici xüsusiyyətlərindən biri personajların yaddaşı olsun.

Tessa bir dərsdə süd sevmədiyini deyibsə, uyğun gələcək səhnələrdə bu məlumat qorunsun.

Personajların:

- Adı.
- Yaşı.
- Ölkəsi.
- Şəhəri.
- Ailəsi.
- Peşəsi.
- Dostları.
- Sevdiyi yeməklər.
- Sevmədiyi içkilər.
- Əşyaları.
- Əvvəlki hadisələri.
- Öyrənənlə münasibətləri.

mərkəzləşdirilmiş məlumat sistemində saxlanıla bilər.

Mövcud BirTalk/BilTalk personaj sistemini, Tessa, İlora və digər personajların G, B, F və s. rollarını araşdır.

Mövcud personaj faktlarını pozma.

Əvvəl dediyi məlumatla sonrakı məlumat ziddiyyət təşkil etməsin.

Personajın sabit faktları, müəyyən situasiyaya aid dəyişən faktları və öyrənənə aid məlumatlar ayrı saxlanılsın.

Öyrənən əvvəlki dərsdən məlumatı xatırlaya bilər, lakin dinləmə tapşırığını yalnız personajın köhnə xüsusiyyətini əzbərləməklə keçə bilməsin.

Şəxsi məlumatların saxlanması minimum və təhlükəsiz olsun.

══════════════════════════════════════
9. SƏRBƏST DANIŞIQ
══════════════════════════════════════

Əsas zəifliklərdən biri hazır cavablardan asılılıqdır.

Öyrənən özü cümlə qurmalıdır.

Qaydalar:

- Danışıqda hazır cavab variantı göstərilməsin.
- Bir neçə semantik düzgün cavab qəbul edilsin.
- Qrammatik məqsəd ayrıca nəzərə alınsın.
- Situasiyaya uyğunluq ayrıca yoxlanılsın.
- Yeni söz və qrammatik konstruksiya öyrədilirsə, həmin dərsin hədəfi qorunsun.
- Hər uyğun dərsdə ən azı 2 müstəqil danışıq tapşırığı olsun.
- Əzbərlənmiş cümləni eyni formada təkrar etmək tələb olunmasın.
- Cavabı müxtəlif üsulla deməyə imkan yaradılsın.
- Öyrənən öz həqiqi məlumatı ilə cavab verə bilsin.

Məsələn:

Do you like coffee?

Situasiyadan asılı olaraq:

Yes, I do.
Yes, I like coffee.
Yes, I love coffee.
No, I don't.
No, I don't like coffee.

hamısı qəbul edilə bilər.

Amma dərsin məqsədi konkret "Yes, I do" qısa cavabını öyrətməkdirsə, bu fərq nəzərə alınsın.

Düzgün, lakin hədəfdən kənar cavab dil səhvi kimi təqdim edilməsin.

══════════════════════════════════════
10. QİYMƏTLƏNDİRMƏ SİSTEMİ
══════════════════════════════════════

Əsas prinsip:

Bir tapşırıq = bir əsas nəticə = bir bacarıq.

Mövcud sistemdə aşağıdakılar qorunsun:

- Xal.
- XP.
- Bonus.
- Təkrar.
- Bacarıq halqası.
- İlk cəhd nəticəsi.
- Köməklə cavab.
- Yazılı alternativ.
- Yoxlanmadı vəziyyəti.
- Dərsin tamamlanması.
- İmtahan və bacarıq yoxlaması.

Nəticələri fərqləndir:

1. Müstəqil düzgün cavab.
2. Köməklə düzgün cavab.
3. Dil səhvi.
4. Situasiyaya uyğun gəlməyən cavab.
5. Natamam cavab.
6. Səsin tanınmaması.
7. Texniki nasazlıq.
8. Tapşırığın keçilməsi.
9. Hərəkət mərhələsində məşq səhvi.

Danışıq tapşırıqlarında həmişə "Yazaraq cavab ver" yolu olsun.

Yazılı cavab yazı bacarığı kimi qeydə alınsın.

Səs tanınmadıqda:

"Yoxlanmadı"

Heç bir səhv nəticə yazılmasın.

Texniki nasazlıq öyrənənin bacarıq göstəricisini aşağı salmasın.

Dinləmə tapşırığında "Mətni göstər" istifadəçi özü açırsa, köməklə nəticə kimi nəzərə alınsın. Texniki nasazlıq halında cərimə olmasın və dinləmə bacarığına dair əsassız müstəqil uğur yazılmasın.

S2-də sonrakı dinləmə köməyi əvvəlki müstəqil danışıq nəticəsini dəyişməsin.

══════════════════════════════════════
11. KÖMƏK SİSTEMİ
══════════════════════════════════════

Kömək mərhələli olsun.

1. İpucu.
2. İlk söz.
3. Tam nümunə və səs.

Məsələn:

İpucu:
Sevib-sevmədiyini soruş.

İlk söz:
Do...

Nümunə:
Do you like milk?

Tam cavab əvvəldən göstərilməsin.

İlk səhvdən dərhal sonra mütləq düzgün cümləni göstərmək əvəzinə, əvvəlcə istiqamət verilsin.

Öyrənənin özü düşünmək imkanı qalsın.

Köməkdən müstəqilliyə keçid:

- İlk öyrənmədə daha çox istiqamət.
- Sonrakı məşqlərdə daha az ipucu.
- Təkrarda müstəqil xatırlama.
- Kömək düyməsi həmişə əlçatan qalır.

Hansı kömək pilləsinin nəticəni "Köməklə" etdiyini mövcud kodla müqayisə et.

══════════════════════════════════════
12. UZUNMÜDDƏTLİ YADDAŞ
══════════════════════════════════════

BilTalk yalnız dərsin sonunda düzgün cavabı ölçməməlidir.

Öyrənənin günlər sonra həmin məlumatı xatırlaması ölçülməlidir.

İlkin təklif:

Həmin dərsdə — öyrənmə.
1 gün sonra — müstəqil xatırlama.
3 gün sonra — başqa situasiyada istifadə.
7 gün sonra — sərbəst dialoq.
14 gün sonra — yeni personajla istifadə.
30 gün sonra — gecikdirilmiş yaddaş yoxlaması.

Bunlar ilkin intervallardır. Mövcud spaced repetition sistemini araşdır. Hazırkı sistemi dağıtmadan necə inteqrasiya ediləcəyini göstər.

Təkrar zamanı:

- Eyni mətn həmişə təkrar edilməsin.
- Personaj dəyişə bilsin.
- Situasiya dəyişsin.
- Əşya dəyişsin.
- Müsbət cavab mənfi cavabla dəyişsin.
- Sual verən və cavab verən dəyişsin.
- Eyni söz müxtəlif bacarıqlarda istifadə olunsun.
- Hazır cavabın əzbərlənməsinin qarşısı alınsın.

Yeni göstərici təklifi:

Yadda saxlama faizi.

Məsələn:

Öyrənilmiş sözlər: 120.
7 gün sonra yoxlanılmış sözlər: 100.
Müstəqil düzgün xatırlanan sözlər: 84.
Yadda saxlama: 84%.

Ayrıca göstəricilər:

- 1 günlük yaddaş.
- 7 günlük yaddaş.
- 30 günlük yaddaş.
- Köməksiz danışıq.
- Yeni situasiyaya bilik transferi.
- Təkrar səhvlər.
- Passiv və aktiv söz ehtiyatı.

Hesablamalarda yoxlanılmamış sözlər səhv sayılmasın.

Təkrarın mövcud XP və bonus sisteminə təsirini ayrıca təhlil et.

══════════════════════════════════════
13. ADAPTİV ÖYRƏNMƏ
══════════════════════════════════════

BilTalk öyrənənin zəif tərəflərini müəyyənləşdirə bilsin.

Məsələn:

- Dinləməsi yaxşı, danışığı zəifdir.
- Sözləri tanıyır, amma özü cümlə qura bilmir.
- Yazıda yaxşıdır, tələffüzdə çətinlik çəkir.
- "Do" suallarında səhv edir.
- 13 və 30 rəqəmlərini qarışdırır.
- He və she sözlərini qarışdırır.
- Eyni səhvi bir neçə gün sonra yenidən edir.

Sistem uyğun əlavə məşqlər təklif edə bilsin.

Adaptiv mexanika:

- Zəif bacarıq üzrə əlavə məşq.
- Təkrarlanan səhv növünə uyğun tapşırıq.
- Köməkdən çox istifadə edirsə, mərhələli müstəqilləşdirmə.
- Uğurlu cavablarda daha real və mürəkkəb situasiya.
- Çətinlik həddindən artıq yüksəlirsə, sadələşdirmə.
- Köhnə səhvlərin başqa kontekstdə yenidən yoxlanması.

Əvvəlcə mövcud kodun hansı məlumatları saxladığını yoxla.

Yeni sistemə ehtiyac varsa, minimum əlavə məlumat və minimum texniki mürəkkəbliklə həll təklif et.

══════════════════════════════════════
14. DƏRS YÜKÜ VƏ PEDАQOJİ BALANS
══════════════════════════════════════

A1 üçün ilkin hədəflər:

- Dərs müddəti: 5–8 dəqiqə.
- Yeni söz: 3–5.
- Yeni əsas qrammatik konstruksiya: 1.
- Tapşırıq: 7–10.
- Yeni mexanika: maksimum 2.
- Müstəqil danışıq: minimum 2.
- Əvvəlki mövzuların təkrarı: 20–30%.

Bunlar sərt şəkildə təsdiqlənmiş rəqəmlər deyil. Pilot üçün ilkin hədəflərdir.

Mövcud 640 tapşırığı bu meyarlar üzrə yoxla.

Hər dərsin yükünü sadəcə tapşırıq sayına görə qiymətləndirmə.

Aşağıdakı fərqləri nəzərə al:

- Bir sözlük cavab.
- Bir cümləlik sərbəst cavab.
- İki hissəli cavab.
- 3 növbəli dialoq.
- Dinləmə və hərəkət.
- Sərbəst yazı.
- Yeni söz sayı.
- Yeni qrammatika sayı.
- İlk dəfə görülən mexanika.
- Ekranın oxu yükü.
- Səsin uzunluğu.
- Klaviatura ilə yazma müddəti.

10 sadə tapşırıqla 10 mürəkkəb dialoqu eyni yük hesab etmə.

Dərs, dərs hissəsi, bölmə və imtahan üçün ayrıca uyğun hədlər təklif et.

══════════════════════════════════════
15. EKRAN MÜXTƏLİFLİYİ
══════════════════════════════════════

İlkin hədəf:

- 12–16 mənalı ekran mexanikası.
- 30–40 fərqli rejim.
- Hər bölməyə xüsusi mövzu səhnəsi və ya missiya.
- Hər dərsdə mümkün olduqca əlaqəli hadisə xətti.

Müxtəliflik qaydaları:

- Ekran + mənalı rejim ayrıca növ sayıla bilər.
- Sadəcə personajın, rəngin və ya şəkilin dəyişməsi yeni rejim deyil.
- Eyni ekran və eyni rejim ardıcıl gəlməsin.
- Eyni ekranın fərqli rejimləri maksimum 2 dəfə ardıcıl gəlsin.
- Bir ekran bir dərsin təxminən 30%-dən çoxunu tutmasın.
- Əlifba, rəqəmlər kimi xüsusi mövzularda 40%-ə qədər əsaslandırılmış istisna ola bilər.
- 8–10 tapşırıqlı dərsdə minimum 5 fərqli rejim və 4 əsas ekran.
- 5–7 tapşırıqlı dərsdə minimum 4 fərqli rejim və 3 əsas ekran.
- Eyni vizual şablonun həddindən artıq təkrarına yol verilməsin.
- Bir ekranın bütün kursda payının mümkün qədər 15–20%-dən çox olmaması araşdırılsın.

Hədlərin qısa dərslərdə riyazi cəhətdən mümkün olub-olmadığını yoxla.

Müxtəlifliyi qorumaq üçün pedaqoji məqsədi pozma.

B1 D1-də eyni anda 5 yeni mexanika göstərilməsini yenidən qiymətləndir.

İlk dərsdə istifadəçinin tətbiqi öyrənmə yükü az olsun.

Maksimum 2 yeni qarşılıqlı əlaqə mexanikası hədəfi saxlanılsın.

Ekran növü ilə istifadəçinin öyrənməli olduğu yeni idarəetmə mexanikasını fərqləndir.

══════════════════════════════════════
16. BACARIQ BALANSI
══════════════════════════════════════

Mövcud köhnə balans:

Danışıq — 169 / 640.
Yazı — 147 / 640.
Dinləmə — 110 / 640.
Oxu — 214 / 640.

7 ekranlı kataloqda təklif edilən balans:

Danışıq — 187 / 640.
Yazı — 170 / 640.
Dinləmə — 155 / 640.
Oxu — 128 / 640.

ChatGPT-nin ilkin qərarı yeni balansı saxlamaqdır.

Mini dialoq çıxarılmasın.

Amma 16 yeni mexanika nəzərə alınaraq daha optimal bölgünü yenidən hesabla.

Aşağıdakıları ayrıca göstər:

- Ümumi kurs balansı.
- Bölmə balansı.
- Dərs balansı.
- Dərs hissəsi balansı.
- Pool daxil balans.
- Review balansı.
- İmtahan balansı.
- Yazılı alternativlərdən sonra faktiki balans.
- Tapşırıq sayına görə balans.
- Təxmini məşq müddətinə görə balans.
- Danışıqda real danışılan replika sayı.

Bir Mini dialoqla bir sadə cavabı məşq intensivliyi baxımından eyni hesab etmə.

Bacarıq etiketləri real qiymətləndirilən işə uyğun olsun.

══════════════════════════════════════
17. DİZAYN VƏ MOBİL UX
══════════════════════════════════════

Maketləri mövcud BilTalk kodunun dizayn sisteminə uyğun hazırla.

Xüsusilə araşdır:

- src/components/design/DesignLesson.tsx
- src/components/design/theme.ts
- src/components/design/parts.tsx
- src/components/design/HoldToTalk.tsx
- LessonSheets
- ChatTimeline
- LiveChat
- Mövcud səs komponentləri.
- Mövcud nəticə panelləri.
- Mövcud avatarlar və personajlar.
- Mövcud animasiyalar.
- Mövcud dizayn tokenləri.

Aktual kod fərqlidirsə, ən son versiyanı əsas götür.

Saxlanılacaq dizayn xüsusiyyətləri:

- Nunito şrifti.
- Açıq və təmiz fon.
- Ağ kartlar.
- BilTalk-un mövcud bənövşəyi rəngi.
- Narıncı əsas irəliləmə düymələri.
- Mövcud progress bar.
- Yumşaq kölgələr.
- Yuvarlaq künclər.
- Aydın vizual iyerarxiya.
- Mövcud mikrofon dizaynı.
- Mövcud uğur və səhv panelləri.

Əsas telefon ölçüsü:

360×640.

Qaydalar:

- Scroll olmasın.
- Status bar və navigation bar nəzərə alınsın.
- Klaviatura açıq vəziyyətdə də əsas məlumatlar görünsün.
- Situasiya mətni ideal olaraq 2, maksimum 3 qısa sətir olsun.
- Azərbaycan dilində uzun izahlar əsas ekrana yığılmasın.
- Hazır ingilis cavabı situasiya mətnində verilməsin.
- Əlavə izahlar kömək bölməsinə keçirilsin.
- Əsas hərəkət ilk baxışdan aydın olsun.
- Ekranlar boş və həddindən artıq sadə görünməsin.
- Vizual səhnələr məqsədli istifadə edilsin.
- Personajlar danışdıqda vizual reaksiya versin.
- Animasiya sürətli və funksional olsun.
- İstifadəçi hər dəfə yeni idarəetmə qaydası öyrənməsin.

Qırmızı rəng yalnız həqiqi qiymətləndirilən səhvlər üçün istifadə edilsin.

Məşq səhvləri neytral rənglə göstərilsin.

Texniki nasazlıq istifadəçinin səhvi kimi görünməsin.

══════════════════════════════════════
18. SƏS SİSTEMİ
══════════════════════════════════════

Mövcud audio_manifest, audioFiles və personaj səslərini araşdır.

Hər bir personaj öz səsi ilə danışsın.

Diktor və personajın səsi fərqləndirilsin.

Hər ekran üzrə aşağıdakıları göstər:

- Mövcud səs faylları.
- Yenidən istifadə edilə bilən səslər.
- Çatışmayan personaj səsləri.
- Çatışmayan diktor səsləri.
- Review üçün yeni səslər.
- Şaxələnən dialoqlar üçün əlavə səslər.
- Yavaş səsləndirmə.
- Təkrar dinləmə.
- Audio yüklənmədikdə alternativ.
- Offline vəziyyət.
- Mikrofon icazəsi olmadıqda alternativ.

Səsin mətni dinləmə tapşırığında əvvəlcədən cavabı açıqlamasın.

Yeni səs hazırlamaq lazımdırsa, dəqiq ingilis cümləsi, personaj, istifadə olunduğu ID və təkrar istifadə imkanını cədvəldə göstər.

Mövcud səslərin varlığını koddan yoxlamadan mövcuddur kimi qeyd etmə.

══════════════════════════════════════
19. TEXNİKİ ARXİTEKTURA
══════════════════════════════════════

İlkin mərhələdə mövcud dərs faylları dəyişməsin.

Ayrıca override xəritəsi ilə tapşırıq ID-si yeni ekrana bağlansın.

Mövcud dərs məzmunu, öyrədilən sözlər, qrammatika, cavab qaydaları və pedaqoji məqsəd qorunsun.

Pilot açılıb-söndürülə bilsin.

Yeni mexanikalar üçün imkan daxilində ortaq komponentlər istifadə edilsin.

Araşdır:

- designLessonTypes.
- designLessons.
- skillOf.
- lessonSkills.
- spokenAnswer.
- sessionAnswer.
- reviewSession.
- poolBuild.
- regroup.
- freshWords.
- Audio sistemi.
- Existing scoring.
- Progress storage.
- XP və bonus sistemi.
- Feature flags.
- check-taught.
- check-parts.
- check-lesson-screens.
- check-new-screens.
- check-live-screens.
- check-unit6-screens.
- check-situation-pilot.
- report-old-screens.

Faktiki fayl adları və strukturu koddan dəqiqləşdirilsin.

Heç bir mövcud yoxlayıcını sadəcə yeni ekranların keçməsi üçün zəiflətmə.

Aşağıdakıların qorunması vacibdir:

- Öyrədilməmiş söz istifadə edilməməsi.
- Öyrədilməmiş qrammatika tələb edilməməsi.
- Fresh word qaydaları.
- Mövcud tapşırıq ID-ləri.
- Mövcud istifadəçi irəliləyişi.
- Mövcud nəticə formatları.
- Köhnə və yeni versiya uyğunluğu.
- Təkrar tarixçəsi.
- Dərs sırası.
- Mövcud imtahan qaydaları.

Mövcud arxitektura hansısa mexanikanı dəstəkləmirsə, problemi açıq göstər və minimal dəyişiklik planı təqdim et.

══════════════════════════════════════
20. BÜTÜN 640 TAPŞIRIĞIN YENİDƏN YOXLANMASI
══════════════════════════════════════

Bu hissə xüsusilə vacibdir.

640 tapşırığın hamısını bir-bir yoxla.

Sadəcə başlığa və köhnə tapşırıq tipinə görə avtomatik bölgü etmə.

Hər tapşırığın aşağıdakılarını oxu:

- Faktiki məzmun.
- Situasiya.
- Prompt.
- Düzgün cavab.
- Alternativ cavablar.
- Tədris məqsədi.
- Öyrədilən söz.
- Qrammatik hədəf.
- Personaj.
- Səs.
- Şəkil.
- Review versiyası.
- Əvvəlki və sonrakı tapşırıq.
- Aktiv dərs sırası.
- Qiymətləndirmə qaydası.

Hər ID üçün cədvəl hazırla:

1. Bölmə.
2. Dərs.
3. Hissə.
4. Aktiv sıra.
5. Tapşırıq ID-si.
6. Köhnə ekran.
7. Köhnə bacarıq.
8. Tədris məqsədi.
9. Yeni ekran.
10. Yeni rejim.
11. Yeni bacarıq.
12. Yeni situasiya mətni.
13. Öyrənənin görəcəyi iş.
14. Qəbul edilən cavab nümunəsi.
15. Hərəkət və nəticə.
16. Mövcud səs.
17. Lazım olan yeni səs.
18. Lazım olan vizual.
19. Kömək pillələri.
20. Review variantı.
21. Dəyişiklik səbəbi.
22. Risk və istisna.
23. Təsdiq vəziyyəti.

Heç bir tapşırıq ID-si xəritəsiz qalmasın.

Heç bir tapşırıq iki dəfə sayılmasın.

Uyğun ekran tapılmırsa, süni şəkildə mövcud ekrana yerləşdirmə. Yeni mexanika və ya məzmun düzəlişi təklif et.

Bundan sonra pool və review versiyalarını ayrıca yoxla.

Böyük həcmə görə işi mərhələlərə böl, amma bir neçə nümunəyə baxıb bütün 640 tapşırığı yoxladığını demə.

Faktiki olaraq yoxlanılan sayları göstər.

══════════════════════════════════════
21. MÜSTƏQİL DİZAYN VƏ HAKİM SİSTEMİ
══════════════════════════════════════

İmkan varsa, əvvəlki kataloqda istifadə etdiyimiz müstəqil dizayn və hakim metodunu daha geniş tətbiq et.

6 müstəqil dizayn istiqaməti:

1. Dil pedaqogikası üzrə mütəxəssis.
2. Mobil UX/UI dizayneri.
3. Real ünsiyyət və dialoq dizayneri.
4. Oyunlaşdırma və interaktiv həyat simulyasiyası dizayneri.
5. Yaddaş və adaptiv öyrənmə mütəxəssisi.
6. React Native və mövcud BilTalk arxitekturası üzrə mütəxəssis.

Hər biri müstəqil təklif hazırlasın.

Ən azı 3 hakim:

1. Pedaqoji effektivlik hakimi.
2. UX və istifadə rahatlığı hakimi.
3. Texniki uyğunluq və maliyyət hakimi.

Qiymətləndirmə meyarları:

- Real həyatda istifadə.
- Sərbəst dil istehsalı.
- Uzunmüddətli yaddaş.
- Müxtəliflik.
- Azərbaycanlı A1 öyrənənə uyğunluq.
- Tədris məqsədinin qorunması.
- Ekranın anlaşıqlılığı.
- 360×640 uyğunluğu.
- Mövcud kodla uyğunluq.
- Mövcud səs və vizualların istifadəsi.
- Yeni resurs maliyyəti.
- Qiymətləndirmə etibarlılığı.
- Gələcək bölmələrə genişlənmə.
- Duolingo tipli testlərdən fərqlənmə.
- Monotonluq riski.
- İstifadəçinin düşünmə yükü.

Hər ideyanı eyni meyarlarla qiymətləndir.

Ən yaxşı hissələri birləşdir.

Subagent imkanı yoxdursa, bu perspektivləri ayrı-ayrı analiz et və bunu açıq bildir. İşlədilməmiş agentləri işlədilmiş kimi təqdim etmə.

══════════════════════════════════════
22. EKRAN MAKETLƏRİ
══════════════════════════════════════

Kataloq və mexanikalar müəyyənləşəndən sonra real vizual maketlər hazırla.

Sadəcə mətnlə təsvir və ASCII sxem kifayət deyil.

Mövcud BilTalk dizaynına uyğun, yüksək keyfiyyətli mobil ekran maketləri istəyirəm.

Hər uyğun mexanika üçün aşağıdakı vəziyyətləri hazırla:

A — Başlanğıc.
B — Kömək.
C — Aktiv qarşılıqlı əlaqə.
D — Düzgün nəticə.
E — Məşq səhvi.
F — Dil səhvi.
G — Situasiyaya uyğun olmayan cavab.
H — Səs tanınmadı və ya texniki problem.
I — Yazılı alternativ.
J — Review versiyası.
K — Klaviatura açıq vəziyyət.
L — Şaxələnən cavab və ya alternativ ssenari.

Hər ekran üçün yalnız ona aid vəziyyətləri hazırla.

Maketlər:

- 360×640.
- Scroll-suz.
- Real Azərbaycan mətnləri.
- Real ingilis nümunələri.
- Mövcud Nunito şrifti.
- Mövcud dizayn rəngləri.
- Mövcud komponentlərə uyğun.
- Mobil telefonda rahat baxılan.
- Ayrı-ayrı PNG şəkilləri.
- Bütün ekranların ümumi kataloqu.
- Mümkünsə işlək interaktiv HTML prototipi.

Telefonumdan rahat aça bilməyim vacibdir. Təkcə lokal fayl yolu və ya yalnız kompüterdə açılan link vermə.

İlk növbədə ən fərqli və ən çox istifadə ediləcək mexanikaların maketlərini göstər.

══════════════════════════════════════
23. İŞİN MƏRHƏLƏLƏRİ
══════════════════════════════════════

Mərhələ 1:
Mövcud kodu, sənədləri, kataloqu və bütün tapşırıqları audit et.

Mərhələ 2:
16 ekran namizədini və P1-i müstəqil qiymətləndir. Daha yaxşı ideyalar əlavə et.

Mərhələ 3:
Optimal ekran kataloqunu müəyyənləşdir. Hansı ayrıca ekran, hansı rejim, hansı ümumi mexanizmdir, ayır.

Mərhələ 4:
Bütün 640 tapşırığı yeni kataloqa ID səviyyəsində bağla.

Mərhələ 5:
Pool, review, imtahan və bacarıq yoxlamalarını xəritələ.

Mərhələ 6:
Bacarıq balansını, monotonluğu, dərs yükünü, yaddaş sistemini və səs tələbatını hesabla.

Mərhələ 7:
Vizual ekran maketlərini və interaktiv prototipləri hazırla.

Mərhələ 8:
Pilot dərsləri seç və texniki tətbiq planını hazırla.

İlkin pilot namizədləri:

- B1 Dərs 4 — müxtəlif ekranların birlikdə sınağı.
- B6 Dərs 2, u6d2_c07 — S2.
- B6 Dərs 4, u6d4_c08 — S1.
- B6 Dərs 5, u6d5_c08 — L1.
- B6 Dərs 6, u6d6_c06 — W2.

Yeni mexanikalar üçün də uyğun pilot ID-ləri seç.

Hələ tətbiqin əsas kodunda dəyişiklik etmə.

══════════════════════════════════════
24. HAZIRLANACAQ SƏNƏDLƏR
══════════════════════════════════════

İmkan daxilində aşağıdakı sənədləri hazırla:

1. YENI_EKRANLAR_KATALOQU_V2.md
2. EKRAN_MEXANIKALARI_VE_REJIMLER.md
3. BUTUN_640_TAPSIRIQ_XERITESI.csv
4. POOL_VE_REVIEW_XERITESI.csv
5. BACARIQ_BALANSI_V2.md
6. DERS_YUKU_AUDITI.md
7. MONOTONLUQ_VE_MUXTELIFLIK_AUDITI.md
8. PERSONAJ_YADDASI_VE_SENARILER.md
9. DIALOQ_VE_INTENT_SISTEMI.md
10. TELEFFUZ_QIYMETLENDIRMESI.md
11. UZUNMUDDETLI_YADDAS.md
12. ADAPTIV_OYRENME_PLANI.md
13. SES_VE_VIZUAL_EHTIYACLAR.csv
14. TEXNIKI_TETBIQ_PLANI.md
15. PILOT_VE_TEST_PLANI.md
16. ACIQ_SUALLAR_VE_QERARLAR.md
17. Telefon üçün vizual maket kataloqu.
18. İnteraktiv prototiplər.

Mövcud sənədləri silmə. Yeni versiyanı əvvəlki versiya ilə müqayisə etmək mümkün olsun.

══════════════════════════════════════
25. YEKUN HESABAT
══════════════════════════════════════

İşin sonunda mənə sadə Azərbaycan dilində aşağıdakıları təqdim et:

1. Əvvəlki 7 ekranlı kataloqun zəif tərəfləri.
2. 16 namizəddən hansıları saxladın.
3. Hansıları birləşdirdin.
4. Hansıları çıxardın və niyə.
5. Özünün əlavə etdiyin yeni ağıllı ideyalar.
6. Optimal ekran sayı.
7. Optimal rejim sayı.
8. Bütün 640 tapşırığın yeni bölgüsü.
9. Köhnə və yeni bacarıq balansı.
10. Bölmələr üzrə balans.
11. Dərs yükü problemləri.
12. Monotonluq problemləri.
13. Yeni səs və vizual sayı.
14. Mövcud kodda tələb olunan dəyişikliklər.
15. Texniki risklər.
16. Ən yaxşı pilot dərslər.
17. Mənim qərar verməli olduğum açıq suallar.
18. Əvvəlki qərarlardan hansının dəyişməli olduğu.
19. Tam yoxlanılmamış və qeyri-müəyyən məqamlar.
20. Vizual ekran maketləri.

Əlavə olaraq üç variant müqayisə et:

A — Minimum texniki dəyişikliklə ən yaxşı nəticə.
B — Pedaqogika, müxtəliflik və texniki maliyyət arasında optimal balans.
C — BilTalk-un uzunmüddətli ən güclü və fərqləndirici versiyası.

Hər variantın üstünlüklərini, çatışmazlıqlarını və real tətbiq imkanlarını göstər.

Özünün hansı variantı seçəcəyini əsaslandır.

══════════════════════════════════════
26. ƏN VACİB PRİNSİP
══════════════════════════════════════

BilTalk-un uğuru yalnız neçə dərsin tamamlanması, neçə XP toplanması və neçə düzgün cavab verilməsi ilə ölçülməməlidir.

Əsas suallar bunlardır:

- Öyrənən hazır cavab olmadan özü cümlə qura bilirmi?
- Xarici insanı mətnsiz başa düşə bilirmi?
- Özü söhbət başlada bilirmi?
- Real dialoqu davam etdirə bilirmi?
- Yanlış anlaşılmanı düzəldə bilirmi?
- Eşitdiyi və oxuduğu məlumatdan istifadə edə bilirmi?
- Öyrəndiyi sözləri başqa situasiyada işlədə bilirmi?
- Bir həftə və bir ay sonra həmin məlumatı xatırlayırmı?
- Köməkdən getdikcə daha az istifadə edirmi?
- Tələffüzü daha anlaşıqlı olurmu?
- Real həyatda ingilis dilindən daha rahat istifadə edirmi?

Bütün məhsul qərarlarını bu məqsədlərə uyğun qiymətləndir.

Mən sadəcə gözəl görünən ekranlar istəmirəm. Həqiqətən dil öyrədən, ağıllı, maraqlı, təkrara düşməyən, uzunmüddətli istifadədə effektiv və özünəməxsus bir BilTalk sistemi yaratmaq istəyirəm.

Sən də daha dərindən düşün. Mənim yazdıqlarımla məhdudlaşma. Daha ağıllı, daha effektiv və daha sadə həll tapa bilirsənsə, təklif et.

Tələsmə. Bütün materialları faktiki yoxla. Heç bir rəqəmi uydurma. Heç bir tapşırığı nəzərdən qaçırma. Mövcud işləyən sistemi qoruyaraq ən yaxşı mümkün yeni kataloqu hazırla.

İndi audit və dizayn mərhələsinə başla.
