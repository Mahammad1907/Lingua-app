# Tapşırıq 2 — Ağıllı dərs sistemi: sahibin qərarları və növbəti analiz (15 dekabr 2026)

**Yeni söhbətdə bu faylı oxu və aşağıdakı planla işlə.** Sahib planı təsdiqləyib ("Hə"). Bu mərhələdə **heç bir kod və dərs faylı dəyişmir** — yalnız analiz, plan və sənəd. Kod dəyişikliyi yalnız sahibin növbəti təsdiqindən sonra.

## Kontekst (oxu)
- `docs/ekran-v2/AGILLI_DERS_SISTEMI.md` — 31 qayda (R1–R31), adaptiv qaydalar (Q1, Q2, Q4–Q6; Q3 → SQ3), §5 suallar.
- `docs/ekran-v2/is/agilli/` — A_ekran_ritmi.md, B_vizual_teq.csv + B_vizual_xulase.md, C_bacariq_ve_cetinlik.md, D_adaptivlik.md, rules.json, rhythm_known.json, tools/ (e_rules.cjs --moves A/AC/ACE).
- `scripts/check-lesson-rhythm.cjs` — CI qapısı: yalnız MƏCBURİ qaydalar CI-ı qırmızı edir; TÖVSİYƏ yalnız xəbərdarlıqdır. 8 məlum pozuntu baseline-dadır.
- Mənbə: `docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv`, `POOL_VE_REVIEW_XERITESI.csv`, `docs/ekran-v2/is/map/out/*.json`, `PERSONAJ_YADDASI_VE_SENARILER.md`, `UZUNMUDDETLI_YADDAS.md`, `ADAPTIV_OYRENME_PLANI.md`, AGENTS.md.

## Sahibin qərarları (qısa)
1. **Dərs günü** bir oturuş üçün layihələnir, amma yarımçıq saxlayıb davam etmək nəzərə alınır. Ritm: başlanğıc → inkişaf → çətinləşmə → mənalı yekun; dərslər eyni şablonda olmasın.
2. **Tessa U4-dən** (kanona uyğun). Personajların mərhələli təqdimat xəritəsi hazırlansın. Mövcud səs faylları və kanon pozulmasın.
3. **İmtahanlar** dərslərdən asandırsa — analiz və mərhələli çətinləşdirmə planı (az kömək, müstəqil cümlə, xatırlama, yeni situasiya, birləşmə, həqiqi dinləmə; öyrədilməmiş söz/qrammatika, vaxt limiti, tələ sual YOX). İmtahan faylları hələ dəyişmir.
4. **8 məcburi pozuntu** düzəlsin — əvvəlcə ətraflı plan (bölmə/dərs, ID-lər, indiki və təklif olunan sıra, səbəb, pedaqoji fayda, söz öyrədilmə ardıcıllığına təsir, dialoq/personaj/səs/situasiya təsiri). Tapşırıq yalnız lazım olan bilik təqdim olunandan sonra gəlir. "Dərs faylları dəyişməsin" qərarı ilə ziddiyyəti yoxla: ayrıca sıra xəritəsi vs birbaşa dəyişiklik — hər ikisinin üstünlükləri.

## Plan (sahib təsdiqləyib)
- 3 analiz agenti (paralel):
  - **A — sıra:** 8 pozuntunun ətraflı planı; 48 dərsin başlanğıc və son ekranları (statistika əvvəl/sonra); alternativ başlanğıclar; sıra xəritəsi vs dərs faylı müqayisəsi.
  - **B — personaj və imtahan:** mərhələli personaj təqdimat xəritəsi (ilk görünüş, tanışlıq, münasibətin inkişafı, mövzular, geri qayıdış); imtahan çətinlik analizi (hər bacarıq necə ölçülür, dərslərlə fərq) və plan.
  - **C — yük və öyrənmə:** 640 tapşırıq üzrə hərəkət/zehni yük (ardıcıl yazmaq/danışmaq/dinləmək/sürükləmək/uzun oxu/böyük səhnə/çətin yan-yana); şəkillərin pedaqoji funksiyası; adaptiv ssenarilər (ardıcıl səhv, köməksiz rahat, danışıq yaxşı-dinləmə zəif, yazı yaxşı-danışıqdan çəkinir, unutma, səs texniki tanınmır = bilik zəifliyi deyil, uzun fasilə; çətin bacarıq tam götürülmür); uzunmüddətli yaddaş (1/3/7/14/30 gün müstəqil xatırlama, fərqli situasiyada tətbiq) — interval/XP/bal/irəliləmə DƏYİŞMİR.
- Sonra birləşdirmə: bir sadə Azərbaycanca sənəd (sahibin "YEKUN" 10 bəndi ilə), + check-lesson-rhythm-ə "istisna + səbəb" siyahısı təklifi.
- Sonda 1 Opus yoxlayıcı (AGENTS 17/19/20), düzəlişdən sonra eyni agent.
- Limitə qənaət: agentlərə yalnız lazımi faylları göstər.

---

## Sahibin tam mətni (ChatGPT ilə hazırlanıb)

6 agentin işini və ümumi istiqaməti bəyəndim.

4 suala qərarım:

1. Dərs günü

Dərs günü əsasən bir oturuşda oynanacaq şəkildə layihələndirilsin. Amma istifadəçinin dərsi yarımçıq saxlayıb sonra davam etdirə biləcəyi də nəzərə alınsın.

Dərsin daxilində təbii ritm yarat:

• Başlanğıc — öyrənəni rahat şəkildə dərsə daxil edən tapşırıq.
• İnkişaf — yeni bilik və bacarıqların tətbiqi.
• Çətinləşmə — daha sərbəst və düşündürücü tapşırıqlar.
• Yekun — öyrənənin öyrəndiklərini müstəqil istifadə etdiyi mənalı situasiya.

Hər dərsi eyni ardıcıllıqla qurma. Ritm prinsipi qorunsun, amma dərslər proqnozlaşdırılan olmasın.

2. Tessa

Mövcud kanon və dərs məzmunu ilə uyğundursa, Tessa U4-dən etibarən təqdim edilsin.

Bütün personajları ilk bölmələrdə göstərmək istəmirəm. Yeni bölmələr açıldıqca yeni insanlar, mühitlər və situasiyalar da açılsın.

Personajların mərhələli təqdimat xəritəsini hazırla:

• Hansı personaj ilk dəfə harada görünür?
• Öyrənən onunla necə tanış olur?
• Sonrakı dərslərdə münasibət necə inkişaf edir?
• Hansı personaj hansı mövzularla əlaqəlidir?
• Köhnə personajlar nə vaxt geri qayıdır?

Mövcud səs fayllarını və kanon faktlarını pozma.

3. İmtahanlar

İmtahanlar hazırkı vəziyyətdə dərslərdən asandırsa, bunu araşdır və mərhələli şəkildə çətinləşdirmək üçün plan hazırla.

Çətinlik aşağıdakılardan gəlsin:

• Daha az kömək.
• Müstəqil cümlə qurmaq.
• Əvvəlki dərslərdən məlumatı xatırlamaq.
• Öyrənilmiş sözləri yeni situasiyada istifadə etmək.
• Bir neçə öyrənilmiş anlayışı birlikdə tətbiq etmək.
• Dinlədiyini həqiqətən başa düşmək.

Öyrədilməmiş sözlər, qrammatika, süni vaxt məhdudiyyəti və çaşdırıcı suallarla çətinlik yaratma.

İmtahan əzbərləməni yox, real bacarığı ölçməlidir.

İmtahanlarda hər bacarığın necə ölçüldüyünü və dərslərlə müqayisədə çətinlik fərqini göstər.

Hələ imtahan fayllarını dəyişmə.

4. Səkkiz məcburi pozuntu

Düzəldilməsinə razıyam. Əvvəlcə dəyişiklik planını göstər.

Hər pozuntu üçün:

• Bölmə və dərs.
• Tapşırıq ID-ləri.
• Hazırkı sıra.
• Təklif olunan sıra.
• Problemin səbəbi.
• Dəyişikliyin pedaqoji faydası.
• Sözlərin öyrədilmə ardıcıllığına təsiri.
• Dialoq, personaj, səs və situasiya ardıcıllığına təsiri.

Tapşırıq yalnız öyrədilməli olduğu məlumat təqdim edildikdən sonra gəlməlidir.

Mövcud dərs fayllarının dəyişməməsi qərarı ilə bu sıra dəyişikliklərinin ziddiyyətini də yoxla. Mümkündürsə, ayrıca sıra xəritəsi ilə həll et və hər iki yanaşmanın üstünlüklərini göstər.

Planı təsdiqlədikdən sonra tətbiq edərsən.

ƏLAVƏ ARAŞDIRMA

Yalnız 8 məcburi pozuntunu düzəltməklə kifayətlənməyək.

Aşağıdakı məsələləri də bütün 640 tapşırıq üzrə qiymətləndir:

1. Dərslərin başlanğıcı

48 günün 26-sının eyni “Tap” ekranı ilə başlaması çox yüksək təkrardır.

Alternativ başlanğıclar hazırla:

• Personajın öyrənənə sual verməsi.
• Qısa səsli mesaj.
• Əvvəlki dərsdən bir situasiya.
• Tanış personajla söhbət.
• Kiçik real həyat problemi.
• Qısa yaddaş yoxlaması.

Dərslərin başlanğıc bölgüsünün əvvəlki və təklif olunan statistikasını göstər.

2. Dərslərin sonu

48 dərsin necə bitdiyini də ayrıca yoxla.

Dərsin sonunda öyrənən mümkün qədər “Bu gün bunu artıq özüm edə bilirəm” hissini yaşasın.

3. Vizual və zehni yorğunluq

Ekran kodları fərqli olsa belə, eyni fiziki hərəkətin və eyni düşünmə formasının ardıcıl təkrarlanmasını araşdır.

Məsələn:

• Ardıcıl çox yazmaq.
• Ardıcıl çox danışmaq.
• Ardıcıl çox dinləmək.
• Ardıcıl çox sürükləmək.
• Ardıcıl uzun mətn oxumaq.
• Ardıcıl böyük səhnələr görmək.
• İki və ya daha çox çətin tapşırığın yanaşı gəlməsi.

Ekran müxtəlifliyi ilə yanaşı öyrənənin etdiyi hərəkətlərin müxtəlifliyini də qiymətləndir.

4. Şəkil balansı

224 səhnə, 362 yüngül vizual və 54 şəkilsiz tapşırıq bölgüsünü ilkin olaraq qəbul edirəm.

Amma hər şəklin pedaqoji funksiyasını yoxla.

• Situasiyanı anlamağa kömək edir?
• Real hərəkət üçün lazımdır?
• Yadda saxlamağı asanlaşdırır?
• Düzgün cavabı əvvəlcədən bildirir?
• Sadəcə dekorasiyadır?
• Diqqəti yayındırır?

Şəkil həqiqətən lazım olmayan yerdə əlavə edilməsin.

5. Ağıllı uyğunlaşma

D agentinin hazırladığı 5 qaydanı mənə tam göstər.

Xüsusilə aşağıdakı halları nəzərə al:

• Öyrənən ardıcıl səhv edir.
• Öyrənən köməksiz rahat cavab verir.
• Danışığı yaxşıdır, amma dinləməsi zəifdir.
• Yazısı yaxşıdır, amma danışmaqdan çəkinir.
• Eyni sözü bir neçə gün sonra unudur.
• Səs texniki səbəbdən tanınmır.
• Öyrənən dərsə uzun fasilədən sonra qayıdır.

Texniki problem bilik zəifliyi kimi qəbul edilməməlidir.

Uyğunlaşma sistemi öyrənənin qarşısından çətin bacarıqları tam götürməməlidir.

6. Uzunmüddətli yaddaş

İstəyirəm ki, BilTalk yalnız həmin gün düzgün cavab verib-vermədiyini yox, öyrənənin günlər sonra nə qədər xatırladığını da ölçsün.

Mövcud təkrar sistemini araşdır.

1, 3, 7, 14 və 30 gün sonra müstəqil xatırlamanın necə ölçülə biləcəyini qiymətləndir.

Eyni cümləni təkrarlamaqla yanaşı, eyni biliyin fərqli situasiyada tətbiqini də nəzərə al.

Hazırkı təkrar intervallarını, XP-ni, balı və irəliləmə sistemini dəyişmə. Əvvəlcə analiz və təklif ver.

7. Yoxlama skripti

check-lesson-rhythm skriptində qaydaları iki kateqoriyaya ayır:

• Məcburi qaydalar — həqiqi pedaqoji və texniki pozuntular.
• Tövsiyələr — monotonluq, vizual müxtəliflik və ritm xəbərdarlıqları.

Hər dizayn tövsiyəsi GitHub yoxlamasını qırmızı etməməlidir. Əsaslandırılmış pedaqoji istisnalar mümkün olsun.

31 qaydanın hamısını mənə göstər. Hansının məcburi, hansının tövsiyə olduğunu və niyə belə seçildiyini izah et.

YEKUN

Mənə əvvəlcə bunları təqdim et:

1. 31 qaydanın tam siyahısı.
2. 5 ağıllı uyğunlaşma qaydası.
3. 8 pozuntunun düzəliş planı.
4. 48 dərsin başlanğıc və son ekranlarının statistikası.
5. Personajların mərhələli təqdimat xəritəsi.
6. İmtahanların çətinlik analizi.
7. 640 tapşırığın vizual və zehni yük analizi.
8. Uzunmüddətli yaddaş sisteminin qiymətləndirilməsi.
9. Dəyişiklikdən əvvəl və sonra gözlənilən statistika.
10. Sənin əlavə peşəkar tövsiyələrin.

Heç bir mövcud təsdiqlənmiş qərarı özbaşına dəyişmə.

Əvvəlcə planı və nəticələri göstər, sonra mənim təsdiqimlə kod dəyişikliklərinə keç.
