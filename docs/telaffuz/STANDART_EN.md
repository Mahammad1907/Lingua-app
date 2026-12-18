# BilTalk — ingilis dili tələffüz standartı (EN, Amerika)

Status: **təsdiqlənib** (sahib, 18 Dek 2026) və **qurulub** (2-ci mərhələ): baza `src/data/pronunciation/en.json`, görünüş `src/components/design/Reading.tsx`, yoxlama `scripts/check-pronunciation.cjs`. Yeni söz və dərs üçün qayda: §7.
Yalnız ingilis dili üçündür. Alman (DE) və rus (RU) dillərinin standartı ayrıca yazılacaq; bu qaydalar onlara avtomatik tətbiq edilmir.

## 1. Əsas prinsiplər
1. **Aksent:** General American (Amerika ingiliscəsi).
2. **Əsas nümunə səsdir.** Azərbaycan hərfli oxunuş təxminidir: o, səsi xatırlatmaq üçündür, əvəz etmir. Kartda ▶ həmişə oxunuşun yanında durur.
3. **Bir söz, bir yazılış.** Söz bütün dərslərdə eyni yazılır, oxunuş ortaq bazadan götürülür (`BAZA_VE_YOXLAMA_PLANI.md`). Fərq yalnız əsaslı olanda olur: nitq hissəsi və ya mənaya görə dəyişən tələffüz, ya da cümlədə zəif forma.
4. **Mənbə:** IPA Cambridge (US), Oxford Learner's (NAmE) və CMUdict (Carnegie Mellon, US) ilə tutuşdurulur. Merriam-Webster-də IPA yoxdur (öz işarə sistemi var), onunla yalnız əl ilə yoxlanır. Yoxlanmayan mənbə "yoxlanıb" yazılmır.
5. **Düz alternativ səhv sayılmır** (coffee KO-fi / KA-fi). Alternativ bazada ayrıca saxlanılır.

## 2. Hərf cədvəli (IPA → oxunuş)

### Samitlər
| IPA | Oxunuş | Nümunə | Qeyd |
|---|---|---|---|
| p b t d k f v s z m n l h | eyni hərf | pen → pen | |
| /ɡ/ | q | good → qud, bag → bəq | Azərbaycan **g** hərfi (yumşaq, [ɟ]) işlənmir |
| /tʃ/ | ç | teacher → Tİİ-çər | |
| /dʒ/ | c | juice → cuus | |
| /ʃ/ | ş | sugar → ŞU-qər | |
| /ʒ/ | j | usually → YUU-jə-wə-li (alt.: YUU-jə-li) | |
| /j/ | y | yes → yes | |
| /r/ | r | red → red | Amerika r-i: dilin ucu titrəmir, geri bükülür. İşarəsizdir, izahı Səs bələdçisindədir |
| /ŋk/, /ŋɡ/ | nk, nq | thanks → **th**ənks, language → LƏN-q**w**ic | Bu birləşmələrdə Azərbaycan nitqi /ŋ/-ni özü düzgün verir |
| /ŋ/ (qalan yerlər) | **ng** | morning → MOR-ni**ng** | xüsusi səs |
| /θ/ | **th** | three → **th**rii | xüsusi səs (səssiz) |
| /ð/ | **dh** | brother → BRA-**dh**ər | xüsusi səs (səsli). **Yeni:** indi **th** ilə yazılır |
| /w/ | **w** | what's → **w**ats | xüsusi səs. **Yeni:** indi "u", bir yerdə isə "v" yazılır |

### Saitlər
| IPA | Oxunuş | Nümunə | Qeyd |
|---|---|---|---|
| /i/ (uzun) | ii | meet → miit, teacher → Tİİ-çər | |
| /i/ (sözün sonunda, vurğusuz) | i | coffee → KO-fi | |
| /ɪ/ | i | it → it | qısa; uzun ii ilə fərqi Səs bələdçisində |
| /eɪ/ | ey | name → neym | |
| /ɛ/ | e | bed → bed | |
| /æ/ | ə | bag → bəq, thanks → **th**ənks | Azərbaycan ə-si [æ]-yə yaxındır |
| /ɑ/ | a | hot → hat | |
| /ɔ/ | o | coffee → KO-fi | US-də çox vaxt /ɑ/: KA-fi da düzdür |
| /ʌ/ | a | husband → HAZ-bənd | təxminidir: a-dan bir az qısa və boş |
| /oʊ/ | ou | hello → hə-LOU | |
| /ʊ/ | u | book → buk | qısa |
| /u/ | uu | food → fuud | uzun |
| /ju/ | yuu | computer → kəm-PYUU-tər (flap qərarından sonra -dər) | |
| /aɪ/ /aʊ/ /ɔɪ/ | ay / au / oy | fine → fayn, how → hau | |
| /ə/ (zəif, vurğusuz) | ə | banana → bə-NƏ-nə | vurğusuz hecada qısa və zəif deyilir |
| /ɚ/ | ər | teacher → Tİİ-çər | |
| /ɝ/ (vurğulu) | ər / ƏR | thirteen → **th**ər-TİİN, thirty → **TH**ƏR-ti (flap qərarından sonra -di), her → hər | təxminidir; "ö" yazılmır (ö dodaqları yumrulayır, /ɝ/ yox) |

Qeyd: zəif sait indi bəzi yerlərdə "ı" ilə yazılır (şuqır, bıne-nız, selıd), bəzi yerlərdə "ə" ilə (hazbənd, bra**th**ər). Standart: həmişə **ə**.

## 2a. IPA yazılışı (bazada vahid)
- CMU üslubunda yazılır, slash içində: /ˈfeɪvɚɪt/ (alt. /ˈfeɪvrɪt/).
- ː işarəsi yoxdur: /i/, /u/, /ɑ/.
- r-li saitlər: vurğusuz /ɚ/, vurğulu /ɝ/. /ər/ və /ɜr/ yazılmır.
- /ɛ/ yazılır, /e/ yox (diftonq /eɪ/-dən başqa).
- Əsas vurğu ˈ, ikinci dərəcəli vurğu ˌ.

## 3. Heca, vurğu, uzunluq
- **Çoxhecalı söz:** hecalar defislə ayrılır. Əsas vurğulu heca BÖYÜK hərflə yazılır: FEY-və-rit, bə-NƏ-nə, am-BRE-lə. Azərbaycan qaydası ilə i-nin böyüyü İ-dir: Tİİ-çər.
- **Təkhecalı söz:** kiçik hərflə, defissiz yazılır: buk, fuud, **th**ənks.
- **Heca bölgüsü** tələffüzə görədir, yazılışa görə deyil: FEY-və-rit, ÇOK-lət.
- **Uzun sait** qoşa yazılır (ii, uu), qısa sait tək. Başqa uzunluq işarəsi yoxdur.
- **Oxunmayan hərf** oxunuşda yazılmır (eight → eyt). Lazım olanda qeyd sahəsində deyilir: "gh oxunmur".

## 4. Cümlə oxunuşu (təbii nitq)
- Cümlə sözləri yapışdırmaqla yaranmır. Cümlədə bu qaydalar işləyir:
  - **Zəif formalar:** to → tə, your → yər, and → ənd, a → ə, can → kən, have → həv, of → əv. Tək sözün kartında tam forma yazılır.
  - **Vurğu:** yalnız cümlənin əsas vurğusu böyük hərflə yazılır. Uzun cümlədə ən çoxu 2 vurğu ola bilər. Vurğulu söz hecalara bölünür (am-BRE-lə), qalan sözlər bütöv və kiçik yazılır: `nays tə MİİT yuu`. Təbii birləşmə MİİÇU alternativ kimi verilə bilər.
  - **Qısalma:** favorite cümlədə tez-tez FEYV-rit kimi deyilir. Bu, bazada "alternativ" kimi qeyd olunur.
  - **Vurğusuz söz cümlədə qısa forma ala bilər**, lüğətdə varsa: little vurğusuz olanda “lidl” (Oxford NAmE /ˈlɪt̮l/, heca yaradan l). Tək sözün kartında tam forma (Lİ-dəl) qalır.
  - **Birləşmə** ‿ ilə göstərilir, yalnız A1 üçün vacib olan yerlərdə: `its ən‿am-BRE-lə`.
- **"Dinlə və təkrarla"** kartında vurğulu ingilis sözü narıncı rəngdədir, altından da xətt çəkilir. Belə olanda vurğu təkcə rənglə göstərilmir.
- **Amerika "flap t"** (sahib, 18 Dek 2026): iki sait arasında, vurğulu hecadan sonra gələn t (water, thirty) US-də qısa "d" kimi səslənir. Oxunuşda d yazılır (**W**O-dər, **TH**ƏR-di), t alternativdir (`alts`).

## 5. Görünüş (maket: `maket/oncesi_sonrasi.png`)
- **Oxunuş sətri:**
  - əsas mətn Nunito-SemiBold, 17, `d.purple`;
  - vurğulu heca BÖYÜK hərflə və Nunito-ExtraBold ilə yazılır, yəni rəngsiz də seçilir.
- **Xüsusi səs** (th, dh, w, ng):
  - `d.orangeText` rəngi;
  - açıq fon (ortaq token `d.soundTint`);
  - alt xətt (rəngsiz də seçilir).
  
  İndiki **…** yazılışı saxlanılır, sadəcə görünüşü dəyişir.
- **Alternativ:** kartda kiçik boz sətir olur ("alt.: FEYV-rit"). Yalnız Yeni söz kartında və Lüğətimdə göstərilir.
- **Ölçülər:** HTML maketdə 10 sözün və 5 cümlənin oxunuşu 360×640, 375×667, 390×844, 412×915 və 768×1024 ölçülərində bir sətirə sığır. Hər oxunuş sətri 23 pt hündürlükdədir. Ölçmənin nəticəsi `maket/olcu.txt`-dədir, şəkli `maket/telefon_360.png`-dir. Tətbiqin özündə ölçü yoxlaması (`audit-fit`) 2-ci mərhələdə, kod dəyişəndə ediləcək.
- **İ-nin nöqtəsi:** Nunito ExtraBold 17-də böyük İ-nin nöqtəsi kiçikdir və "TII" kimi görünə bilər. Azərbaycan dilində I ı-nın böyüyüdür. 2-ci mərhələdə telefonda real ölçüdə yoxlanmalıdır. Lazım olsa, vurğulu hecada uzun i kiçik yazılır: Tii. Bu seçilsə, `check-pronunciation`-da vurğulu hecada "ii"/"uu" üçün istisna olacaq.

## 6. Azərbaycan dilində olmayan səslər — Səs bələdçisi (qısa izahlar, təklif)
| Səs | Öyrənən üçün izah |
|---|---|
| **th** (θ) | Dilin ucu dişlərin arasına yüngülcə çıxır (tətbiqdə indi də belə deyilir), səs telləri titrəmir, hava üfürülür. "s" və "t" deyil: **th**ənks. |
| **dh** (ð) | Dil yerini dəyişmir, amma səs titrəyir (z kimi). "d" deyil: **dh**is, BRA-**dh**ər. |
| **w** | Dodaqlar "u" kimi yumrulur və tez açılır. Dişlər dodağa toxunmur, "v" deyil: **w**ats. |
| ə / ə (æ) | bag-dakı səs Azərbaycan ə-sinə yaxındır. Vurğusuz heca isə çox qısa və zəif deyilir (bə-NƏ-nə: birinci və sonuncu ə zəifdir). |
| a (ʌ) | cup, husband: ağız az açılır, qısa "a". |
| i / ii | it (qısa, gərgin deyil) ↔ meet (uzun, dodaqlar gülümsəyir). Mənanı dəyişə bilər. |
| u / uu | book (qısa) ↔ food (uzun, dodaqlar irəli). |
| r | Dil titrəmir, ucu geri bükülür, heç yerə toxunmur. Sözün sonunda da deyilir (car, teacher). |
| **ng** | Dilin arxası yumşaq damağa qalxır, hava burundan çıxır, sonda "q" eşidilmir: MOR-ni**ng**. |
| son samit | Sözün sonunda b, d, q, z, v, c tam səsli deyilir: bag ≠ back, bed ≠ bet. q heç vaxt x olmur (Azərbaycan nitqində sondakı samit karlaşır, ingiliscədə bu mənanı dəyişir). |

## 7. Gələcək dərslər: yeni söz və cümlə necə əlavə olunur (qurulub, 18 Dek 2026)
1. **Dərs faylı oxunuş yazmır.** Yeni söz kartının `reading`/`pronunciation`, lüğətin `reading`/`pronunciation` və "Dinlə və təkrarla"-nın `repeat.reading`/`repeat.stress` sahələrini `withPronunciation` (`src/data/pronunciation/index.ts`) dərs siyahısı qurulanda bazadan qoyur (`designLessons.ts`). Dərs fayllarında qalan köhnə `reading` sahələri ekranda görünmür (müvəqqəti, `docs/YOXLAMA_VE_ISLER.md` “Müvəqqəti həllər”).
2. **Söz bazada yoxdursa** `src/data/pronunciation/en.json`-a əlavə et:
   - açar = `pronKey(mətn)` (kiçik hərf, durğu işarəsiz, `[ad]` kimi boşluqlar qalır);
   - söz: `{"ipa": "/…/", "reading": "…", "alts": [...], "status": "dict", "sources": ["cambridge-us", "oxford-name"]}` — IPA Cambridge US və ya Oxford NAmE-dən, §2a işarələri ilə; yalnız CMUdict-də varsa `"status": "cmu"`; ad və ya xüsusi hal `"manual"`;
   - cümlə: `{"reading": "…", "status": "checked"}` (§4: zəif formalar, ən çoxu 2 vurğu); ekranda narıncı vurğu sözü dərsdəkindən fərqli olmalıdırsa `"stress"`;
   - oxunuş §2–§4-ə görə: hecalar defislə, çoxhecalı sözdə bir BÖYÜK heca, xüsusi səs `**th**`, `**dh**`, `**w**`, `**ng**`.
3. **Yoxlama:** `node scripts/check-all.cjs` (`check-pronunciation`): göstərilən hər söz/cümlənin bazada olması, oxunuş və IPA formatı, vurğunun IPA ilə eyni hecada olması, `pending` statusun olmaması, dərslərin bazanın oxunuşunu alması, "Dinlə və təkrarla" vurğusunun cümlədə tapılması.
4. **İzah mətnlərində** (notes, why, hint, explain) oxunuş düz mətnlə yazılır, `**` işlənmir (mətn onu göstərmir): “MA-dhər”, “wats”. Forma bazadakı ilə eyni olur.
5. 2-ci mərhələdə bazanı yaradan skript (lüğət IPA-sı → oxunuş) arxivdədir: `docs/telaffuz/baza/gen_db.cjs`. Yeni söz üçün onu işlətmək məcburi deyil, giriş əl ilə də yazılır.
6. DE və RU üçün ayrıca standart və ayrıca baza faylı (`de.json`, `ru.json`) yazılacaq; bu qaydalar onlara keçmir.
