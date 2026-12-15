# Tapşırıq 2 — YEKUN: ağıllı dərs sistemi, sahibin 10 bəndi

Tarix: 15 dekabr 2026. Status: **analiz və plan**. Heç bir kod, dərs, imtahan, xəritə, CSV, `rules.json` və ya səs faylı dəyişməyib. Yalnız yeni qovluq var: `docs/ekran-v2/is/agilli/tapsiriq2/`. Telefonda heç nə yoxlanmayıb.

Bu sənəd 3 analizin birləşməsidir. Ətraflı hissələr ayrıca fayllardadır:
- **A** — sıra, 8 pozuntu, açılış və yekunlar: `A_sira_plani.md`
- **B** — personajlar və imtahanlar: `B_personaj_ve_imtahan.md`
- **C** — yük, şəkil, uyğunlaşma, yaddaş: `C_yuk_ve_yaddas.md`

Bütün rəqəmləri skriptlər sayıb. Skriptlər `tools/` qovluğundadır. `a_*` və `b2_*` skriptləri heç nə yazmır. `c2_*` skriptləri yalnız bu qovluqdakı `C2_*` fayllarını yenidən yazır. Python skriptlərini `python3 -B` ilə işlədin, onda `__pycache__` qovluğu yaranmır. Hər rəqəmin yanında mənbə göstərilib. Agentlər: A, B, C analizini Opus modeli edib. Sonda bu sənədi bir Opus yoxlayıcı yoxlayıb (§14).

**Adlar.** "A, C köçürmələri" sözləri ilk tapşırığın sıra təkliflərinə aiddir (`AGILLI_DERS_SISTEMI.md`). "AGILLI §3.0" o sənədin öz təklifləridir. Başqa yerlərdə A, B, C bu tapşırığın agentləridir. Pool — dərsin əlavə məşq tapşırıqları. Review versiyası — tapşırığın təkrarda göstərilən başqa variantı. Teq — tapşırığın şəkil növü (sahne / yungul / sekilsiz). CI — GitHub-da hər push-da işləyən avtomatik yoxlama. Store — telefonda saxlanan yaddaş faylı.

**Dəyişməyənlər:** bal, XP, bonus, bacarıq halqasının əmsalı, təkrar intervalları (1/3/7/14/30) və irəliləmə. Bunlara toxunan hər fikir yalnız **SAHİBİN QƏRARI** siyahısındadır (§11.3).

---

## 0. Qısa nəticə

1. **8 məcburi pozuntunun hamısı düzəlir.** 4 sıra dəyişikliyi və 4 teq dəyişikliyi (`sahne` → `yungul`) var. Yeni məcburi pozuntu yaranmır. Söz öyrədilmə sırası pozulmur: tətbiqin öz `check-taught` yoxlaması ilə sınandı. Yeni səs lazım deyil.
2. **Hamısı birlikdə:** MƏCBURİ 8 → 0, TÖVSİYƏ 136 → 79. `L1.tap` ilə açılan gün 26 → 5. Passiv anlama ilə bitən gün 12 → 1. Bu rəqəmlər A, C, AGILLI §3.0, 8 düzəliş, açılış və yekunların hamısı tətbiq olunanda çıxır. Pool tapşırığı ilə açılışlar və 4 yeni tapşırıq olmasa, `L1.tap` 26 → 15 olur.
3. **Vacib xəbərdarlıq.** Əvvəl təklif olunmuş A, C və AGILLI §3.0 köçürmələri tətbiqin `check-taught` yoxlamasını 8 yerdə qırır: 7-si A və C-dən, 1-i AGILLI §3.0-dan gəlir. A-nın U4 D4 yekun təklifi bunlardan 1-ni düzəldir. Səbəb söz deyil: eyni ekran növü dalbadal gəlir və ya iki dərs eyni 3 ekranla bitir. Onlar tətbiq olunmazdan əvvəl düzəlməlidir (§3.3).
4. **Tessa:** kanonda U4-dən gəlir, amma U1–U3-də 41 tapşırıqda var. Əvvəlki "17" rəqəmi azdır, çünki yalnız fiqur və səs sayılmışdı. 29-u yeni səs yazmadan düzəlir. Qalan 12 tapşırıqda 10 qısa sətir yalnız Tessanın səsindədir; onlar üçün qərar sizindir.
5. **İmtahanlar:** U3, U4 və U6 imtahanları dərslərdən yüngüldür. İmtahan çətinliyi U1-dən U6-ya **düşür** (4.57 → 3.53), halbuki artmalıdır. Əsas səbəb: imtahan cavablarının 55%-i dərsdə hərfi görünüb (dərsdə 29%). İmtahanda istehsalın 32%-ində nə deyiləcəyini kart verir (dərsdə 15%). 24 imtahan tapşırığına plan var, hamısı yalnız öyrədilmiş sözlərlə.
6. **Yük:** hərəkət müxtəlifliyi ümumən yaxşıdır. 48 günün 43-ündə 4 hərəkətin hamısı var. Gün səviyyəsində ən çox təkrarlanan yük: iki çətin tapşırıq yan-yana (15 yer), 4+ böyük səhnə ardıcıl (8), eyni düşünmə forması ardıcıl (8).
7. **Şəkillər:** 586 şəklin 10-u cavabı əvvəlcədən verir. Əsas səbəb "thanks" və "bye" pozalarıdır. 5 şəkil diqqəti yayındırır, 15-i sadəcə dekorasiyadır.
8. **Yaddaş:** bu gün "N gün sonra xatırladı" ölçülmür. İndiki pilləkən tapşırığı öyrəndikdən dəqiq 7, 14 və ya 30 gün sonra yoxlamır. Amma təkrar vaxtında edilirsə, son yoxlamadan keçən ara həmişə 1, 3, 7, 14 və ya 30 gündür. Ona görə ölçü bu ara ilə qurulmalıdır, ayrıca və yalnız ölçü üçün olan jurnalda.

---

## 1. 31 qaydanın tam siyahısı (YEKUN 1)

**Səviyyə necə seçildi** (`AGILLI_DERS_SISTEMI.md` §2):
- **MƏCBURİ** — həqiqi pedaqoji və ya texniki pozuntudur. İndi 10%-dən az yerdə pozulur və düzəlişi ucuzdur (sıra və ya teq). Yeni pozuntu GitHub yoxlamasını **qırmızı** edir.
- **TÖVSİYƏ** — monotonluq, vizual müxtəliflik, ritm və çətinlik hədəfidir. Ya çox yerdə pozulur, ya ölçüsü təxminidir (çətinlik D), ya da düzəlişi məzmun işidir. Yalnız xəbərdarlıq verir, **qırmızı etmir**.

"İndi" sıranın bugünkü vəziyyətidir. "Sonra" bütün təkliflər tətbiq olunandan sonrakı vəziyyətdir. Hər ikisini `a_rules.cjs` sayıb, "sonra" üçün `--moves ACEFO`, `A_FIX=plan_ace` ilə.

| # | Qayda | Səviyyə | Niyə bu səviyyə | İndi | Sonra |
|---|---|---|---|---|---|
| R1 | Eyni rejim yan-yana gəlmir | MƏCBURİ | Eyni iş iki dəfə ardıcıl gəlir. Pozuntu 0-dır, qorumaq ucuzdur | 0 | 0 |
| R2 | Eyni ekran 3 dəfə ardıcıl gəlmir (hissədə) | MƏCBURİ | Mexanika qaydası A2 | 0 | 0 |
| R3 | Mikrofon 3 dəfə ardıcıl gəlmir | MƏCBURİ | Yorur. Səs-küylü yerdə dərs dayanır (texniki) | 0 | 0 |
| R4 | 4 anlama tapşırığı ardıcıl gəlmir | MƏCBURİ | Öyrənən 4 tapşırıq heç nə demir və yazmır: passiv öyrənmə | 2 | 0 |
| R5 | 3 anlama ardıcıl gəlməsin | TÖVSİYƏ | Eyni səbəb, amma yumşaq həddir. 79 hissədən 13-ü pozur | 13 | 13 |
| R6 | Gün boyu eyni ekran 3 dəfə ardıcıl olmasın | TÖVSİYƏ | Gün səviyyəsindədir. Gün yarımçıq saxlanıb sonra davam etdirilə bilər | 3 | 0 |
| R7 | Gün boyu 3 mikrofon və ya 3 yazı ardıcıl olmasın | TÖVSİYƏ | Eyni səbəb. **Kor nöqtə:** `L1.qeyd` yazısını saymır (C §1.3) | 2 | 0 |
| R8 | İki ardıcıl gün eyni rejimlə açılmasın | TÖVSİYƏ | Hədəfdir: 42 qonşu gün cütündən 17-si pozur | 17 | 1 |
| R9 | Bir rejim bölmənin ≤4 gününü açsın | TÖVSİYƏ | Hədəfdir | 2 | 0 |
| R10 | Dərs günündə ən az 6 fərqli rejim | TÖVSİYƏ | Müxtəlifliyi artırmaq məzmun işidir | 2 | 2 |
| R11 | İmtahanda ən az 9 fərqli rejim | TÖVSİYƏ | Məzmun işidir (§6) | 2 | 2 |
| R12 | Gün danışıq və ya yazı ilə bitsin | TÖVSİYƏ | Ritm hədəfidir: "Bu gün bunu özüm edirəm" | 12 | 1 |
| R13 | Gün və imtahan şəkilsiz kartla açılmasın | TÖVSİYƏ | Vizual ritmdir | 2 | 1 |
| R14 | 3 şəkilsiz kart ardıcıl gəlmir | MƏCBURİ | "Test kağızı" hissi yaradır. Ucuz düzəlir | 1 | 0 |
| R15 | 5 səhnə ardıcıl gəlmir | MƏCBURİ | Ekran ağırlaşır, şəkil əhəmiyyətini itirir. Ucuz düzəlir | 5 | 0 |
| R16 | 4 səhnə ardıcıl gəlməsin | TÖVSİYƏ | Yumşaq həddir | 8 | 5 |
| R17 | Gündə səhnə payı ≤70% | TÖVSİYƏ | Sizin qaydanız: hər ekranda şəkil olmasın | 4 | 2 |
| R18 | Gündə 8 tapşırıq ardıcıl səhnəsiz olmasın | TÖVSİYƏ | Vizual monotonluqdur. Çat günləri istisnadır | 5 | 5 |
| R19 | Bölmədə səhnə payı 20–60% | TÖVSİYƏ | Payın hədəfidir | 0 | 0 |
| R20 | Kursda səhnə payı 30–40% | TÖVSİYƏ | Sizin hədəfiniz (~⅓). İndi 35.0%-dir | 0 | 0 |
| R21 | Hər hissədə ən az 1 istehsal və 1 anlama | MƏCBURİ | Həqiqi pedaqoji qaydadır: hər hissədə həm anla, həm de | 0 | 0 |
| R22 | Hissədə ən az 3 bacarıq | TÖVSİYƏ | Balansdır. Hərf günü adlı istisnadır | 1 | 1 |
| R23 | Gündə 4 bacarığın hamısı | TÖVSİYƏ | Balansdır. 3 adlı istisna var | 0 | 0 |
| R24 | Hissədə bir bacarıq ≤50% | TÖVSİYƏ | Balansdır. Yeganə pozuntu T5 qərarından gəlir, qərar bağlıdır | 1 | 1 |
| R25 | Eyni bacarıq 3 dəfə ardıcıl olmasın | TÖVSİYƏ | Balansdır | 0 | 0 |
| R26 | Hissə ən çətin tapşırıqla açılmasın | TÖVSİYƏ | Çətinlik D təxminidir (C: 30 tapşırıqdan 26-da düz) | 9 | 4 |
| R27 | Hissə ən çətin tapşırıqla bitməsin | TÖVSİYƏ | D təxminidir. "Mənalı yekun" ilə toqquşa bilər (§4.3) | 16 | 13 |
| R28 | Zirvə ilk üçdə birdə olmasın | TÖVSİYƏ | D təxminidir | 24 | 15 |
| R29 | İki ən çətin tapşırıq yan-yana olmasın | TÖVSİYƏ | D təxminidir | 7 | 7 |
| R30 | D ≥7 olan iki tapşırıq yan-yana olmasın | TÖVSİYƏ | D təxminidir. Pilotdan sonra MƏCBURİ-yə keçə bilər | 3 | 3 |
| R31 | İmtahan dərsdən çox yüngül olmasın | TÖVSİYƏ | D köməyi saymır (§6.2) | 3 | 3 |

Qeydlər:
- "Sonra"dakı çətinlik rəqəmləri (R26–R31) təxminidir: `a_rules.cjs` köçürmədən sonra D-ni yenidən hesablamır (`AGILLI` §6.5).
- "Sonra"da R30-un 3 pozuntusundan biri (`u4d5_c11 + u4d5_c13`) C-nin `u4d5_c12` köçürməsindən gəlir. AGILLI §3.4 bu köçürmənin götürülməməsini tövsiyə edib. O götürülsə, R30 3 → 2 olar.
- **Gələcək qaydalar R32–R39** dərs zamanı işləyən adaptiv qaydalardır (Q1–Q7). Onlar sıranı yoxlamır, ona görə `rules.json`-da yoxdur. Siyahısı: `AGILLI` §2(e). Q-qaydalar §2-dədir.
- **Yeni təklif R40–R46** "hərəkət yükü" qaydalarıdır (C §1.6), hamısı TÖVSİYƏ. §7.3-ə baxın.

---

## 2. 5 ağıllı uyğunlaşma qaydası (YEKUN 2)

**Ümumi çərçivə (hər qaydaya aiddir).** Qaydalar yalnız adi dərs hissəsində işləyir. Gündəlik təkrar, imtahan, Bacarıq yoxlaması və "Bir az da məşq" xaricdir. Qaydalar yalnız dərsin öz yaddaşını istifadə edir və telefona heç nə yazmır. Məcburi tapşırıqlar və onların sırası hamı üçün eynidir. Əlavə tapşırıq yalnız **məşqdir**: bal, halqa, səhv növü, cədvəl yazmır. **Heç bir qayda çətin bacarığı öyrənənin qarşısından götürmür.**

| Qayda | Nə vaxt | Nə olur | Nə dəyişmir |
|---|---|---|---|
| **Q1. Səhvdən sonra yerində məşq cəhdi** | Dərsdə ilk cəhd səhvdir (canlı söhbət xaric) | 1) Düz cavab **dərhal göstərilmir**. Panel istiqamət verir, əsas düymə "Bir də cəhd et"-dir. 2) Məşq cəhdi düzdürsə: "Düzdür. Bu, məşq idi: tapşırıq sonda bir də gələcək." 3) Yenə səhvdirsə: boz panel, Köməyin son pilləsi açıq, düz cavab görünür, "Bu, məşqdir. Nəticən dəyişmir." | İlk verdikt artıq yazılıb. Məşq cəhdi heç nə yazmır. Tapşırıq yenə "Təkrar" raunduna düşür |
| **Q2. Eyni növdə 2 səhv → başqa nümunə** | Bir hissədə eyni səhv növü ilə 2 müstəqil səhv (`apostrophe` xaric) | "Təkrar" raundunun **əvvəlinə** həmin növdən 1 pool tapşırığı gəlir. Əvvəl dinlə/oxu tapşırığı seçilir. Mənbə bu hissə və bölmənin əvvəlki hissələridir. Hər növə 1, hissəyə ən çox 2 tapşırıq | Bu, məşqdir. Öyrənənin öz tapşırığının Təkrarı eyni qalır |
| **Q4. Kömək asılılığı → İpucu özü görünür** | Ardıcıl 3 istehsal tapşırığında Kömək pilləsi ≥2 açılıb | Növbəti istehsal tapşırığında İpucu (pillə 1) özü görünür. 2 ardıcıl müstəqil düz cavabdan sonra söndürülür | Pillə 1 nəticəni "Köməklə" etmir (T10). 6 `hintAssists` tapşırığında işləmir |
| **Q5. Danışığı keçənə yazılı yol öndə** | Bir hissədə 2 dəfə "İndi danışa bilmirəm" | Növbəti danışıq tapşırığında "Yazaraq cavab ver" ilk baxışda görünür. Xəbərdarlıq və "Səslə cəhd et" çağırışı yoxdur (T1) | Yazılı cavab yazı sayılır (DAN-10) |
| **Q6. "Təkrar"da Kömək qaldığı yerdən** | "Təkrar" raundunda gələn tapşırıqda ilk cəhd zamanı Kömək ≥2 açılmışdı | Kömək vərəqi ilk cəhddə açılan pilləyə qədər açıq gəlir | Təkrar cavabı onsuz da "Köməklə" sayılır |

Q3 sizin qərarınızdır (SQ3), çünki "Məşq et" cavabları bu gün təkrar cədvəlinə yazılır. Q7 "uğur seriyası dayağı gizlətmir" qaydasıdır, yəni bilərəkdən heç nə etmir.

### 2.1 Sizin 7 ssenari (C §3.2)

| Ssenari | Bu gün kod nə edir | Q-qaydalar | Boşluq və təklif (heç nə yazmır) |
|---|---|---|---|
| Ardıcıl səhv | Düz cavab dərhal göstərilir, enerji −1, tapşırıq "Təkrar"a düşür | Q1, Q2, Q4, Q6 | **Növləri fərqli 3 ardıcıl səhvdə** heç nə olmur. Təklif **Q8**: 3 ardıcıl müstəqil səhvdən sonra İpucu özü görünür, 2 düz cavabdan sonra söndürülür. Tapşırıq keçilmir və asanlaşmır |
| Köməksiz rahat cavab | Seriya yalnız zolağın rəngini dəyişir | Q7: dayaq tez gizlədilmir | Dərs sonunda **könüllü** "Bir az da çətin" kartı: 1 pool tapşırığı, məşq kimi |
| Danışıq yaxşı, dinləmə zəif | Dinləmə səhvi `hearing` növü ilə yazılır, təkrarda həmin növ gəlir | Q2 | "Mətnlə davam et" açılanda dinləmə **heç yoxlanmamış** qalır. Təklif: hissədə 2 dəfə mətn açılsa, növbəti dinləmədə "Yavaş" düyməsi öndə olsun |
| Yazı yaxşı, danışmaqdan çəkinir | "İndi danışa bilmirəm" seçiləndə tapşırıq keçilir. Danışıq gündəlik təkrara heç düşmür | Q5 | Q5 danışığı daha da azalda bilər. **Qoruyucu:** mikrofon əsas düymə qalır, sayğac hər hissədə sıfırlanır, hissənin son danışıq tapşırığında yazılı yol önə çıxmır |
| Sözü günlər sonra unudur | Söz yaddaşı: səhvdə söz −2 pillə düşür. Vaxtı çatan söz təkrarda gəlir | — | Təkrar hər dəfə **eyni** review versiyasını göstərir. Təklif: söz üçün son dəfə göstərilən tapşırıq seçilməsin |
| **Səs texniki səbəbdən tanınmır** | Boş və ya tanınmayan mətndə nəticə "Yoxlanmadı" olur və bilik zəifliyi **sayılmır** (`DesignLesson.tsx:921–924`, `:756–761`) | Q5 bunu "çəkinmə" kimi sayar | 3 boşluq var. **(1)** Tanıyıcı səhv sözləri tipik səhvə uyğun çıxarırsa, cavab dil səhvi kimi yazılır (`designLesson.ts:258`). **(2)** Dinləmədə texniki problemdən sonra "Mətnlə davam et" seçiləndə tapşırıq təkrar cədvəlinə "çətin" (`lapses: 1`) kimi düşür (`DesignLesson.tsx:639`). **(3)** Q5 texniki problemi ayırmır. Təklif: Q5 sayğacı ikiyə bölünsün, `voiceSkips` və `voiceTech`. (1) və (2) verdiktə və cədvələ toxunur, ona görə SQ-C1 və SQ-C3-dür |
| Uzun fasilədən qayıdır | 2+ gün yeni hissə keçilməyibsə, yeni hissə **məcburi** gəlir (`personalPlan.ts:41, 102–108`) | — | Təklif: son dərsdən ≥7 gün keçibsə, ilk 2 tapşırıqda İpucu özü görünsün. "Əvvəl təkrar, sonra yeni hissə" irəliləməyə toxunur: SQ-C2 |

**Çətin bacarıq qoruyucusu (yoxlama təklifi).** Eyni cavab ardıcıllığını, o cümlədən "hər danışığı keç" ardıcıllığını, qaydalar açıq və bağlı halda işlədirik. Hissədəki danışıq, yazı, dinləmə və oxu tapşırıqlarının sayı hər iki halda eyni olmalıdır.

---

## 3. 8 məcburi pozuntunun düzəliş planı (YEKUN 3)

Ətraflı plan hər pozuntu üçün ayrıca yazılıb: ID-lər, indiki və yeni sıra, səbəb, fayda, sözlərə və dialoqa təsir (A §2.1–§2.8).

| # | Qayda | Bölmə / dərs | Problem | Düzəliş | Pedaqoji fayda | Sözlərə təsir | Dialoq, personaj, səs |
|---|---|---|---|---|---|---|---|
| 1 | R4 | U2 D1, 1-ci hissə | `u2d1a_c05, c07, c08, c09` — 4 anlama ardıcıl | `u2d1a_c07` → `u2d1a_c10`-dan sonra | Arada danışıq və ya yazı gəlir, passiv zolaq bölünür | `check-taught` keçir | "Həmin nömrə" istinadı tapşırığın öz içindədir. Səs dəyişmir |
| 2 | R4 | U5 D3, 1-ci hissə | `u5d3_c02 → c08` — 4 anlama | `u5d3_c08` → `u5d3_c10`-dan sonra | Eyni | keçir | Dəyişmir |
| 3 | R15 | U1 D5 | `d5_c02 → c08` — 6 səhnə ardıcıl | teq: `d5_c11` sahne → yungul (Lamir kitaba görə təşəkkür edir) | Səhnə seli bölünür | — | Avatar qalır, yalnız fon gedir. Yeni şəkil lazım deyil. **B təsdiqləməlidir** |
| 4 | R14 | U3 D3, 1-ci hissə | `u3d3a_c05, c13, c14` — 3 şəkilsiz ardıcıl | **Sıra:** `u3d3a_c05` → `c15`-dən sonra, sonra `u3d3a_c14` → `c05`-dən sonra | Situasiyalar səliqəli qruplaşır: əvvəl pasport, sonra hostel | keçir | Yeni qonaq avatarı **lazım deyil**. Əvvəlki teq təklifinə (AGILLI §3.0) yeni şəkil lazım idi |
| 5 | R15 | U5 D3, 2-ci hissə | `u5d3_c21–c26` — 5 səhnə | teq: `u5d3_c24` → yungul (İloraya açar uzadırsan) | Səhnə seli bölünür | — | A: açar ikonu kifayətdir, yeni poza ehtiyacı **azalır**. **C razı deyil:** C bu teq dəyişikliyini rədd edir ("səhnədə əşyanı uzatmaq lazımdır") və buradakı "thanks" pozasını diqqəti yayındıran şəkil sayır (C §2.4, §2.6). B və siz qərar verməlisiniz. Teqsiz ehtiyat variant var (aşağıda) |
| 6 | R15 | U5 D6 | `u5d6_c04–c11` — 6 səhnə | teq: `u5d6_c10` → yungul ("iki qələmin var") | Eyni | — | Qələm ikonu kifayətdir |
| 7 | R15 | U6 D2 | `u6d2_c03–c09` — 5 səhnə | teq: `u6d2_c05` → yungul | Səhnə payı 83% → 67% | — | B-nin cədvəlində orada fon artıq yoxdur |
| 8 | R15 | U5 imtahanı | `u5x_c04–c08` — 5 səhnə | `u5x_c09` → `u5x_c06`-dan sonra | Eyni otaq səhnəsi 4 dəfə ardıcıl gəlmir | imtahan söz öyrətmir | Dəyişmir |

**Yoxlama.** `a_diff.cjs none F plan`: MƏCBURİ 8 → 0, TÖVSİYƏ 136 → 128. "Yeni" görünən 4 sətir yeni pozuntu deyil: köhnə zolaq qısalıb, ona görə açarı dəyişib. `a_taught_moves.cjs` tətbiqin dərs fayllarını yaddaşda köçürüb `check-taught`-u işlədir: **keçir**. Teqsiz ehtiyat variant da var (B teqləri rədd etsə): MƏCBURİ 0, TÖVSİYƏ 127.

**Qayda yoxlandı:** hər tapşırıq ondan əvvəl öyrədilməli olan məlumat təqdim olunandan sonra gəlir. Səs faylları tapşırığın yerinə yox, mətnə və səs roluna bağlıdır (`src/data/audioFiles.ts`). Ona görə sıra dəyişəndə heç bir səs faylı etibarsız olmur.

**C-nin alternativi (F9) seçilmədi.** C eyni U5 imtahanı üçün `u5x_c08` → `c14`-dən sonra köçürməsini təklif edir. O variantda R15 düzəlir, amma R16 (4 səhnə) qalır. Seçilən variant AGILLI §3.0-ın öz təklifidir, A onu təkrar sınayıb.

### 3.1 "Dərs faylları dəyişməsin" qərarı ilə ziddiyyət

**Sıra harada yaşayır** (A §3.1, yoxlanıb):
- Tətbiq sıranı `src/data/unitN/lessonN.ts`-dən oxuyur. Bölünmüş dərslərin hissə sırası `regrouped.ts`-dədir, izah kartlarının yeri `explainCards.ts`-dədir.
- V2 xəritəsi (`map/out/*.json` və CSV-dəki "Aktiv sıra") yalnız `check-lesson-rhythm` tərəfindən oxunur.
- Tətbiqdəki sıra xəritə ilə 85 hissənin 85-də eynidir. Amma bunu **heç bir yoxlama** müqayisə etmir.

Deməli, 4 sıra düzəlişi tətbiqdə görünsün deyə ya dərs faylları dəyişməlidir, ya da ayrıca bir qat lazımdır.

| | (a) Ayrıca sıra xəritəsi | (b) Dərs fayllarını birbaşa dəyişmək |
|---|---|---|
| Sizin qərarınız | Hərfi mənada qorunur | Qərarı dəyişmək lazımdır |
| Risk | Faylda yazılan sıra oynanan sıradan fərqlidir, müəllif çaşa bilər | Böyük diff olur. Məzmun işi ilə toqquşa bilər |
| CI | Yeni kiçik yoxlama lazımdır: id mövcuddur və eyni hissədədir. `check-taught` və `check-lesson-rhythm` eyni sıranı görməlidir | Mövcud yoxlamalar işləyir. Amma 3 yer (TS, JSON, CSV) birlikdə dəyişməlidir |
| Geri qaytarma | Bir sətri silmək kifayətdir. Pilotda bayraqla söndürmək olar | `git revert` lazımdır |
| Tək mənbə | Yoxdur (müvəqqəti) | Var |
| Presedent | `regroup()` və `withExplains` artıq belə işləyir | — |

**Tövsiyə:** indi (a) seçilsin, pilotdan və sizin təsdiqinizdən sonra sıra dərs fayllarına köçürülsün, xəritə boşalsın. **Teq dəyişiklikləri** hər iki yolda yalnız `B_vizual_teq.csv`-ə yazılır, dərs fayllarına toxunmur.

### 3.2 Tətbiq olunanda eyni commit-də nələr dəyişməlidir

1. Xəritə JSON-u və CSV-dəki "Aktiv sıra" birlikdə dəyişir. Fərqli olsalar, CI ciddi xəta verir.
2. `rhythm_known.json`-dan 8 sətir silinir. Köhnəlmiş sətir də CI-ı qırır.
3. Teqlər `B_vizual_teq.csv`-də dəyişir.
4. Tətbiqdəki sıra ya (a) yolu, ya da (b) yolu ilə dəyişir.
5. `check-all`, `check-taught` və `check-lesson-rhythm` yaşıl olmalıdır.

### 3.3 Diqqət: əvvəlki A və C köçürmələri tətbiqin yoxlamasını qırır

A, C və AGILLI §3.0 köçürmələri bu planın hissəsi deyil. Onlar `AGILLI_DERS_SISTEMI.md` §5-in 3, 4 və 6-cı suallarının mövzusudur (AGILLI §3.0 təklifləri, U3 açılışları, pilot dərsində `d4_c11`). Birlikdə `check-taught`-da 8 problem yaradırlar: 7-si cədvəldədir, 8-ci aşağıda yazılıb. Söz problemi yoxdur: eyni ekran növü dalbadal gəlir, ya da iki dərs eyni 3 ekranla bitir.

| Köçürmə | Problem |
|---|---|
| A `u3d2a_c03` | iki Yeni söz kartı dalbadal (Dərs 40) |
| A `u3d5a_c03` | iki Yeni söz kartı dalbadal (Dərs 50) |
| C `u3d5b_c08` | iki Yeni söz kartı dalbadal (Dərs 52) |
| C `d4_c11` (pilot dərsi) | iki "voice" dalbadal (Dərs 4) |
| C `d8_c10` | iki "voice" dalbadal (Dərs 8) |
| C | Dərs 7 və Dərs 2 eyni 3 ekranla bitir |
| A/C | Dərs 68 və Dərs 60 eyni 3 ekranla bitir. A-nın U4 D4 yekun təklifi bunu düzəldir |

8-ci problem: AGILLI §3.0-ın `u1x_c11` köçürməsi U1 imtahanında "iki voice dalbadal" yaradır. Bunu A tapıb. C-nin eyni yerə təklifi (F2) də eyni problemi yaradır (§7.4). Ona görə U1 imtahanındakı ağır yer (D7 + D7 + D6, §7.2) hələ həllsiz qalır. Ən yaxşı yol: onu `u1x_c11`-in Tessa düzəlişi ilə birlikdə həll etmək (§5.1, §6.3).

Səbəb: `e_rules.cjs` yalnız tapşırıqları görür, tətbiqdə isə tapşırıqlar arasında Yeni söz və izah kartları da var. **Tövsiyə:** A, C və AGILLI §3.0 tətbiq olunmazdan əvvəl bu yerlər üçün başqa köçürmə tapılsın (məsələn, tapşırığın özü yox, qonşusu köçsün). Sonra `check-taught` və `check-lesson-rhythm` birlikdə işlədilsin.

---

## 4. 48 dərsin başlanğıcı və sonu (YEKUN 4)

### 4.1 Başlanğıclar

Sizin "26 gün `L1.tap` ilə açılır" rəqəminiz **təsdiqləndi** (`a_strip.cjs --edges`).

| Açılış | İndi | Sonra |
|---|---|---|
| `L1.tap` | **26** | **5** |
| Ekran: dinlə / oxu / danış / yaz | 29 / 8 / 7 / 4 | 7 / 10 / 13 / 18 |
| İki ardıcıl gün eyni rejimlə (R8) | 17 | 1 |

Açılış **növü** üzrə (sizin siyahı; açar sözlərlə təxmini təsnif edilib, `a_edges_stats.py`):

| Növ | İndi | Sonra |
|---|---|---|
| Dinlə və toxun (`L1.tap`; 3 `L1.tap` açılışı başqa növlərə düşüb) | 23 | 4 |
| Qısa yaddaş yoxlaması (əvvəlki günün pool tapşırığı) | 0 | 12 |
| Çat / oxu (yeni tanış) | 4 | 9 |
| Tanış personaj sual verir | 4 | 5 |
| Tanış personajla çat | 5 | 5 |
| Kiçik real həyat problemi | 3 | 4 |
| Qısa səsli mesaj | 3 | 3 |
| Yad adamla danışıq | 2 | 3 |
| Dinlə və yerləşdir (başqa L1) | 3 | 2 |
| Əvvəlki dərsdən situasiya | 1 | 1 |

- Gün-gün cədvəl: A §4.2.
- **Yaddaş yoxlaması üçün 12 açılış** əvvəlki günün pool tapşırığını gətirir. Bunun üçün 3 şey lazımdır: sizin razılığınız, B-nin teqi və "yalnız məşq, bal yoxdur" şərti.
- **4 gün yeni qısa tapşırıq istəyir:** U1 D5, U2 D2, U3 D3, U6 D2. Bu yeni məzmundur, sizin təsdiqiniz lazımdır. Yalnız öyrədilmiş sözlər və mövcud səslər istifadə olunar.
- Yalnız gün daxilindəki sıra ilə (pool və yeni tapşırıq olmadan): `L1.tap` 26 → 15.
- **Bir oturuş:** açılış təklifləri yalnız günün 1-ci hissəsini dəyişir. Öyrənən dərsi yarımçıq saxlayıb sonra davam etsə, heç nə pozulmur.

### 4.2 Sonlar

| Yekun növü | İndi | Sonra |
|---|---|---|
| Müstəqil istehsal (danış / yaz, D ≥3) | 32 | **43** |
| Qısa istehsal (D ≤2: təşəkkür, sağollaşma) | 4 | 4 |
| Passiv anlama (dinlə / oxu) | **12** | **1** |

Qayda belədir: günün son hissəsindəki istehsal tapşırığı hissənin sonuna köçür. 11 gün dəyişir: U2 D2, D3, D5; U3 D1, D3, D4, D7, D8; U4 D2, D3, D4. Hər gün üçün "Bunu özüm edə bilirəm" cümləsi A §5.2-də var. Məsələn, U3 D8 belə bitir: "Haradan olduğunu və harada yaşadığını bir cümlədə deyirsən".

### 4.3 Açıq qalanlar

- **U4 D1** passiv anlama ilə bitir. Yeganə namizəd `u4d1_c09`-dur, amma U4 D4 ilə birlikdə "eyni 3 ekranla bitmə" problemi yaradır. Hansı gün dəyişsin, siz seçin.
- **5 yeni yekun çətindir (D6–D7)**, ona görə R27 xəbərdarlıq verir ("hissə ən çətin tapşırıqla bitməsin"). Sizin ritminiz "çətinləşmə → mənalı yekun" deyir. A mənalı yekunu üstün tutdu. Daha yüngül alternativlər A §5.2-dədir. Pilotda real səhv faizi ilə yoxlanmalıdır.

---

## 5. Personajların mərhələli təqdimat xəritəsi (YEKUN 5)

**Kanon:** Tessa **U4-dən** gəlir. Bunu 5 mənbə təsdiqləyir: `characters.ts:33-35`, `BIRTALK.md:102, :292`, `SERIAL_HEKAYE.md:16, :55`. Lamir ilə Tessa U5-də tanış olur (`SERIAL_HEKAYE.md:56`).

| Bölmə | Yeni adlı adam | Necə tanış olur | Yeni yerlər və rollar | Köhnələr necə qayıdır |
|---|---|---|---|---|
| U1 Salamlaşma | **İlora**, **Lamir** | İlora səsli mesajla salam verir (`d1_c03`). Lamir kursda yaxınlaşır (`d2_c08`) | ziyafət, kafe, kurs | — |
| U2 Rəqəm və hərf | yoxdur | — | otel, idman zalı, dayanacaq, hava limanı. Qeydiyyatçı, məşqçi | İlora və Lamir çatda: nömrə, e-poçt |
| U3 Ölkə və dil | yoxdur | — | dil klubu, hostel, qatar. Xaricdən gələn adsız tanışlar | İlora video zəngdə, Lamir klub çatında |
| U4 Ailə | **Tessa** və ailələr | **İlora ABŞ-dan gələn rəfiqəsi Tessanı tanış edir.** Sonra Tessanın qonaqlığı olur | evin qapısı, ailə albomu, qonşu | İlora Tessanı gətirir. Lamir şəkildə və çatda görünür |
| U5 Əşyalar | yoxdur (yeni rollar) | **Tessa ilə Lamir tanış olur** | otaq, rəf, itmiş əşyalar, şəhər | Üçü birlikdə: kimin əşyası haradadır |
| U6 Yemək | **İloranın nənəsi** | İloranın evində süfrə | kafe, bazar, mətbəx. Satıcı | Tessa qəhvə, İlora çay sevir. Lamir ofisdə |

**Münasibət necə inkişaf edir:**
- **İlora:** yeni dost → çat dostu → Tessanı tanış edən körpü → yaxın dost → evinə dəvət edən dost.
- **Lamir:** yeni tanış → zarafatcıl, həmişə gecikən yoldaş → öz ailəsini göstərir → "Kömək et" tapşırıqlarında səhv edən odur, Tessa ilə tanış olur → iş yoldaşı.
- **Tessa:** U4-də qonaq, ailə şəkillərini paylaşır → U5-də dostluq yaranır → U6-da kafe və yemək dostu.
- **Bili** heç bir tapşırıqda danışmır (`BIRTALK.md:292`).

**Personaj və mövzu** (faktlar: `PERSONAJ_YADDASI_VE_SENARILER.md:52-89`):
- **İlora:** salam, hal-əhval, çat, kafe, ailə (bacısı), rəng (qırmızı çətir), çay.
- **Lamir:** tanışlıq, nömrə və sayma, iş və idman, "Kömək et", şorba.
- **Tessa:** ailə (oğlu Leo), ağ çanta, ağ telefon, qəhvə, meyvə, pizza.
- **Nənə:** süfrə, "I'm full".

### 5.1 U1–U3-də Tessa: 41 tapşırıq

`b2_personaj.py` və `b2_tessa_fix.py` saydı:
- 41 tapşırıq: 32 əsas və 9 yalnız review. U1-də 21, U2-də 19, U3-də 1.
- Canlı tətbiqdə Tessanın səsi ilə yazılmış 41 səs faylı U1–U3-də çalınır.

| Düzəliş | Tapşırıq | Yeni səs |
|---|---|---|
| Tessa yerinə adsız qadın, İlora və ya Lamir gəlir; uyğun səs artıq var | 29 | 0 |
| Qısa sətir yalnız Tessanın səsindədir ("You too.", "Please.", "double L" və s.) | 12 (10 sətir) | (a) 10 yeni adsız qadın səsi, **ya da** (b) Tessanın səsi qalır, amma ad və şəkil dəyişir; bunun üçün kodda istisna lazımdır (`voiceRole.ts:55-58`) |

- 39 tapşırıqda Tessa yenə qadınla əvəz olunur, ona görə "o" sözləri dəyişmir. Yalnız 2 tapşırıqda kişi gəlir: `d8_c05` (adsız kişi) və `u2d1b_c12` (Lamir).
- `d8_c04`-də səs onsuz da İloranındır, `u2d1b_c12`-də Lamirindir.
- U4-də Tessanın ilk tapşırığı (`u4d1_c03`) onu tanış etmir. Təklif: situasiya mətninə bir cümlə əlavə olunsun, yeni səs 0.
- U4-də Tessa çox sıxdır: 52 tapşırıq, U4 D8-də 12-dən 11-i (KAN-6). Təklif: U4 D1–D2-də 3–5 tapşırıq olsun, sonra artsın.

**Sahibin qərarı (15 dekabr 2026): yol (a).** Tessanın səsində olan 10 sətir adsız qadın səsi ilə yenidən yazılacaq. Tətbiq qayda 22-yə görə aparılır: əvvəl "kim nə deyir" siyahısı yoxlanır, sonra səs yazılır, sonra `check-voice-identity` keçməlidir. Siyahı: B §1.4, cədvəldə "bəli" olan sətirlər.

**C ilə əlaqə.** C-nin "cavabı verən poza" siyahısında 3 tapşırıq var: `d2_c05`, `d3_c08`, `d8_c03`. Orada həm Tessa, həm "bye" pozası var. Tessa düzəlişi ilə poza düzəlişi eyni anda edilsin, şəkil iki dəfə dəyişməsin.

---

## 6. İmtahanların çətinlik analizi (YEKUN 6)

### 6.1 Rəqəmlər (`b2_imtahan.py`)

| Bölmə | Dərs D | İmtahan D | Fərq | R31 |
|---|---|---|---|---|
| U1 | 4.09 | 4.57 | +0.48 | keçir |
| U2 | 3.60 | 3.87 | +0.27 | keçir |
| U3 | 4.39 | 3.77 | **−0.62** | pozur |
| U4 | 4.20 | 3.57 | **−0.63** | pozur |
| U5 | 4.20 | 3.86 | −0.34 | keçir |
| U6 | 4.25 | 3.53 | **−0.72** | pozur |

| Göstərici (bütün kurs) | Dərs | İmtahan |
|---|---|---|
| Kömək pillələri | 2.83 | **0** |
| Cavab dərsdə hərfi görünüb | 29% | **55%** |
| İstehsalda kart və ya şəkil cavabın məzmununu verir | 15% | **32%** (U6-da 78%) |
| Xatırlama (əvvəlki dərsdən) | 34% | 38% |
| Birləşmə (bir neçə anlayış) | 51% | 51% |
| Həqiqi dinləmə anlaması (əl ilə sayılıb) | — | 20 tapşırıqdan **7** |

**Hər imtahanda bacarıq necə ölçülür.** Hər imtahanda 4 bacarığın hamısı var: danışıq 4–5, yazı 3–4, dinləmə 3–5, oxu 3 tapşırıq (`C_metrics.json`, `examSkills`). Hər tapşırıqda öyrənən nə edir, nə qədər kömək var, cavab təxmin oluna bilərmi, cümlə dərsin təkrarıdır, yoxsa yeni situasiyadır — bunlar B §2.4-də tapşırıq-tapşırıq yazılıb.

### 6.2 Nəticə

- İmtahanda **dəstək artıq azdır**: Kömək yoxdur, ipucu yoxdur, Təkrar raundu yoxdur (`src/data/unit1/exam.ts:1`). Bu baxımdan imtahan dərsdən çətindir. D bunu saymır.
- İmtahanın **forması** isə asandır: qısa, tanış cümlələr, cavabın məzmunu kartda verilir.
- İmtahan çətinliyi U1-dən U6-ya **düşür** (4.57 → 3.53). Siz isə əksini istəyirsiniz.
- Dinləmə: imtahanlardakı 20 dinləmə tapşırığından 6-sı yalnız bir açar sözü tanımaqdır, 7-si rəqəm və ya hərf köçürməsidir. U2-də köçürmə normaldır, çünki bölmənin mövzusu odur. U3–U6-da 4 açar söz tapşırığı var: `u3x_c03`, `u5x_c08`, `u6x_c06`, `u6x_c10`. Bunlar həqiqi anlamaya çevrilməlidir.

### 6.3 Plan (imtahan faylları indi dəyişmir)

Çətinlik yalnız sizin icazə verdiyiniz yollarla gəlir: daha az kömək, müstəqil cümlə, xatırlama, yeni situasiya, birləşmə, həqiqi dinləmə. Öyrədilməmiş söz, öyrədilməmiş qrammatika, vaxt limiti və tələ sual **yoxdur**. 41 təklif sətri skriptlə yoxlanıb: öyrədilməmiş söz 0. "Təkrar" və "Yavaş" düymələri qalır.

**Hədəf:** U3–U6-da imtahanın çətinlik dərəcəsi (D, yeni söz hissəsi çıxılmaqla) bölmənin dərslərininkindən az olmasın. İmtahanın çətinlik dərəcəsi U2-dən U6-ya artsın. Bu, bala aid deyil: keçid həddi 70% qalır. Bütün hədəflər B §2.6-dadır.

| Mərhələ | Nə dəyişir | Tapşırıqlar | Yeni səs |
|---|---|---|---|
| 1 | Yalnız situasiya mətni və qəbul olunan cavablar | 14 tapşırıq (məs. `u4x_c13`: kartsız 3–4 cümlə ilə ailəni təqdim et; `u6x_c08`: kartsız, öz zövqünlə cavab ver və geri soruş) | 0 |
| 2 | Mövcud səslə yeni situasiya, yeni seçim və ya şəkil | 9 tapşırıq (məs. `u3x_c03`: "I'm from Georgia, but I live in Baku" — "haradan" sualı; `u1x_c11` Tessa düzəlişi) | 0 |
| 3 | Yeni səs (sizin təsdiqinizlə) | `u6x_c06` (inkar: "I don't like oranges") | 1 |
| 4 | Ölçmə | pilotda real səhv və vaxt. Keçid həddi 70% qalır | — |

Tam siyahı (task → dəyişiklik → çətinlik mənbəyi → səs): B §2.7.
**Diqqət:** `u5x_c08`-də tətbiqdə səs = kimlik uyğunsuzluğu var. Situasiyada qadın danışır, amma "My bag is brown." qadın səsində yoxdur. Əvvəlcə bu düzəlməlidir.

---

## 7. 640 tapşırığın vizual və zehni yük analizi (YEKUN 7)

### 7.1 Hərəkət müxtəlifliyi (`c2_tables.py`, `c2_labels.py`)

Hər tapşırığa bir hərəkət və bir düşünmə forması verildi. 40 tapşırığı əl ilə yoxladıq: hərəkət 40-dan 40-da düzdür, düşünmə forması 40-dan 38-də.

| Hərəkət | Say | Düşünmə forması | Say |
|---|---|---|---|
| danış | 202 | cümlə qurmaq | 197 |
| yaz | 166 | tanımaq | 166 |
| toxun | 159 | xatırlamaq | 150 |
| sürüklə | 113 | anlamaq | 127 |

Bundan əlavə: dinləmə 171, uzun oxu (≥15 söz) 66, çətin (D ≥6) 119. 48 günün 43-ündə 4 hərəkətin hamısı var. U1 D1-də yalnız 2 hərəkət var: bu T9 qərarıdır və bağlıdır.

### 7.2 Ardıcıl yük (`c2_load.py`)

"AC" A və C köçürmələrindən sonrakı vəziyyətdir. Son sütun C-nin 9 köçürməsinin hamısı ilə sayılıb (`c2_load.py`). Amma §7.4-də yalnız 4-ü təhlükəsizdir (F1, F4, F6, F7), F5 isə şərtlidir. Ona görə son sütun **təxminidir (≈)** və yenidən sayılmalıdır.

| Yük | Hədd | Gün: indi | Gün: AC | Gün: AC + C-nin 9 köçürməsi (≈) |
|---|---|---|---|---|
| ardıcıl yazı | 3 | 1 | 0 | 0 |
| ardıcıl danışıq | 3 | 2 | 0 | 0 |
| ardıcıl dinləmə | 3 | 4 | 3 | 1 |
| ardıcıl sürükləmə | 3 | 1 | 0 | 0 |
| ardıcıl toxunma | 4 | 2 | 0 | 0 |
| ardıcıl uzun oxu | 2 | 4 | **7** | 4 |
| ardıcıl böyük səhnə | 4 | 8 | 7 | 7 |
| iki çətin yan-yana (D ≥6) | 2 | **15** | 11 | 8 |
| D ≥7 yan-yana | 2 | 3 | 3 | 2 |
| eyni düşünmə forması 4 dəfə | 4 | 8 | 7 | 7 |
| **Cəmi** | | **48** | **38** | **29** |

- **A və C-nin köçürmələri 6 yeni yük yeri yaradır:** 3 uzun oxu cütü, 1 dinləmə üçlüyü, 1 çətin cüt və 1 "D ≥7 yan-yana" (`u4d5_c11` + `c13`). C-nin köçürmələrinin bir hissəsi bunları düzəldir.
- **R7-nin kor nöqtəsi var:** U3 D2-də 3 ardıcıl yazı `L1.qeyd` (diktə) ilə gəlir, R7 isə yalnız W1 ekranını sayır.
- Ən pis 15 yer C §1.4-dədir. Ən ağırları: U5 D4 (3 ardıcıl danışıq, sonra çətin cüt), U1 D5 (6 səhnə, §3-də düzəlir), U1 imtahanı (D7 + D7 + D6).
- **27 yer sıra ilə düzəlmir, məzmun işi lazımdır** (C §1.5). Məsələn, iki çətin tapşırıqdan birinin cavabını qısaltmaq, ya da iki uzun mesajdan birini ≤14 sözə endirmək.

### 7.3 Yeni TÖVSİYƏ qaydaları (təklif, C §1.6)

`rules.json`-a `action`, `think`, `listen`, `longread` sahələri əlavə olunur (`C2_hereket.csv`-dən).
- **R40:** 3 yazı ardıcıl gəlməsin (`L1.qeyd` də sayılır).
- **R41:** 3 sürükləmə ardıcıl gəlməsin.
- **R42:** 4 toxunma ardıcıl gəlməsin.
- **R43:** 3 dinləmə ardıcıl gəlməsin.
- **R44:** 2 uzun oxu ardıcıl gəlməsin.
- **R45:** D ≥6 olan iki tapşırıq yan-yana gəlməsin.
- **R46:** eyni düşünmə forması 4 dəfə ardıcıl gəlməsin.

Hamısı TÖVSİYƏ-dir, CI-ı qırmızı etmir. Hədlər (15 söz, D ≥6) təxminidir və pilotda yoxlanmalıdır.

### 7.4 C-nin 9 köçürməsini tətbiqin yoxlaması ilə sınadım

C öz köçürmələrini yalnız V2 xəritəsində sınamışdı. Mən onları A-nın aləti ilə tətbiqin dərs fayllarında da sınadım (`a_taught_moves.cjs --moves ACF`, C-nin 9 köçürməsi müvəqqəti siyahı ilə):

| Köçürmə | `check-taught` |
|---|---|
| F1 `d8_c05`, F4 `u2d4_c13`, F5 `u3d4_c09`, F6 `u3d6_c15`, F7 `u4x_c08`, F9 `u5x_c08` | keçir. Yeni problem yoxdur |
| **F2** `u1x_c11` → `c12`-dən sonra | **qırır:** U1 imtahanında `u1x_c10` ilə `u1x_c12` dalbadal "voice" olur |
| **F3** `u2d3b_c17` → `c11`-dən sonra | **qırır:** U2 D3-də 2 problem (iki "word", iki "choice" dalbadal) |
| **F8** `u5d4_c04` → `c06`-dan sonra | **qırır:** U5 D4-də iki "choice" dalbadal |

**Nəticə:** F2, F3 və F8 bu halda götürülməməlidir. F9 da seçilmir, çünki U5 imtahanında AGILLI §3.0-ın köçürməsi seçilib (§3). F5 üçün əvvəlcə hekayə yoxlanmalıdır: `c10`-dakı "yeni tanış" `c09`-dakı qonaqdırmı? Yəni təhlükəsiz köçürmələr F1, F4, F6, F7-dir, F5 isə hekayə yoxlamasından sonra.

### 7.5 Şəkillərin pedaqoji funksiyası (`c2_visual.py`, hər namizədə əl ilə baxılıb)

| Funksiya | Say |
|---|---|
| Real hərəkət üçün lazımdır (hədəf, xəritə, albom) | 260 |
| Situasiyanı anlamağa kömək edir | 128 |
| Yalnız çat çərçivəsidir (messencer özü) | 144 |
| Yadda saxlamağa kömək edir | 24 |
| **Cavabı əvvəlcədən verir** | **10** (5-i tam, 2-si imtahanda) |
| **Diqqəti yayındırır** | **5** (hamısı U5–U6-da) |
| **Dekorasiyadır** | **15** |

- **Cavabı verən şəkillər:** `d8_c03`, `u1x_c11`, `d2_c05`, `d6_c02`, `u4d2b_c05` tam verir; `u1x_c02`, `d5_c02`, `d3_c08`, `d6_c05`, `u4d2a_c15` qismən. Səbəb dinləmə səhnəsində "thanks" və "bye" pozalarıdır. Diktədə isə şəkil sözü göstərir. Düzəliş ucuzdur: poza neytral olsun, jest yalnız cavabdan sonra görünsün. Diktədə şəkil "Yoxla"dan sonra açılsın.
- **Yeni qayda təklifi** (B-nin teq qaydasına əlavə): dinləmə tapşırığında adamın pozası eşidilən sözü göstərməməlidir.
- 15 dekorasiyada yalnız əşya silinsin, avatar qalsın. C-yə görə 4 səhnə yüngülə keçə bilər: 224 / 362 / 54 → 220 / 366 / 54. §3-dəki 4 teq dəyişikliyi də əlavə olunsa (`d5_c11` hər iki siyahıdadır), bölgü **217 / 369 / 54** olur.
- **Agentlər bir yerdə razılaşmır:** `u5d3_c24`. A onu yüngülə keçirir (§3, #5), C isə bunu rədd edir və pozanı diqqəti yayındıran sayır. B və siz qərar verməlisiniz.
- Siz bu bölgünü ilkin olaraq qəbul etmisiniz. Dəyişiklik çox kiçikdir və yalnız lazımsız şəkilləri götürür.

---

## 8. Uzunmüddətli yaddaş (YEKUN 8)

### 8.1 Bu gün necə işləyir (`spacedReview.ts`, `reviewStore.ts`, `smartReview.ts`)

- Hər tapşırıq ayrıca maddədir. Pillələr: 0 → 1 gün, 1 → 3 gün, 2 → 7 gün, 3 → 14 gün, 4 → hər 30 gün.
- Düz cavab pilləni 1 qaldırır, səhv cavab 2 endirir.
- **Köməklə verilmiş düz cavab da düz sayılır.**
- Öyrənilmə günü ayrıca saxlanmır, amma dərsin bitmə vaxtından (`completedAt`, `todayPlan.ts:59`) hesablana bilər; yeni sahə lazım deyil. Cavab tarixçəsi **saxlanmır**.
- Danışıq və imtahan tapşırıqları cədvələ **düşmür**.
- Təkrar həmişə **eyni** review versiyasını göstərir (`reviewSession.ts:43`).

### 8.2 1/3/7/14/30 gün ölçüsü

Simulyasiya (`c2_memory.py`) göstərir ki, tapşırıq öyrənildikdən sonra 3, 10, 24 və 54-cü gündə yoxlanır. Dəqiq 7, 14 və ya 30 gün sonra heç vaxt yoxlanmır. Amma təkrar vaxtında edilirsə, son yoxlamadan keçən ara **həmişə** 1, 3, 7, 14 və ya 30 gündür. Gecikmə olanda ara uzanır, ona görə jurnal gecikməni ayrıca yazır.

**Təklif:**
- Ölçü "son yoxlamadan keçən ara" ilə qurulsun. Ayrıca, yalnız ölçü üçün olan jurnal yazılsın (`@birtalk_retention_v1`, `UZUNMUDDETLI_YADDAS.md` §8).
- Hər qiymətləndirilmiş təkrarda yazılır: ara, gecikmə, öyrənilmədən keçən gün, müstəqil cavab olub-olmadığı (düz, köməksiz, tam), versiya ilk dəfədir, yoxsa təkrardır.
- Hesabdan çıxanlar: "Yoxlanmadı", texniki problem, keçilmiş tapşırıq, "Bir az da məşq".
- 10-dan az cavab olanda "hələ az məlumat" göstərilir.
- **İntervallara, XP-yə, bala, halqaya və irəliləməyə heç nə yazılmır.** Yoxlama skripti bunu təsdiqləyir: jurnal açıq və bağlı halda bütün digər store-lar eyni olmalıdır.

**Dürüst məhdudiyyətlər:**
- 1 günlük qrupa yalnız çətin tapşırıqlar düşür, ona görə qrupları bir-biri ilə birbaşa müqayisə etmək olmaz.
- Danışıq ölçülmür.
- Köməklə düz cavab pilləni qaldırır. Bunu dəyişmək SQ-C4-dür.

### 8.3 Eyni biliyi fərqli situasiyada tətbiq etmək

- 555 dərs tapşırığının 415-inin review versiyası yeri, kanalı və ya məqsədi dəyişir. 122-sində yalnız adam dəyişir, 16-sında yalnız fakt.
- Amma eyni review versiyası hər dəfə göstərilir. Tapşırıq 54 gündə 4 dəfə yoxlanır, situasiya isə yalnız birinci dəfə yenidir.

**Təklif:** əvvəlcə ölçü yığılsın: ilk dəfə görülən versiyada müstəqil düz faizi ilə təkrar görülən versiyada müstəqil düz faizi müqayisə olunsun. Sonra "versiya pilləkəni" tətbiq olunsun: pillə yalnız **hansı versiyanın** göstəriləcəyini seçir (review → başqa adamla əsas versiya → pool-dan eyni növlü tapşırıq). Bu, intervala toxunmur. Söz üçün isə son dəfə göstərilən tapşırıq seçilməsin.

---

## 9. Dəyişiklikdən əvvəl və sonra gözlənilən statistika (YEKUN 9)

"Sonra" A, C, AGILLI §3.0, 8 düzəliş, açılış və yekunların hamısının tətbiq olunduğu vəziyyətdir (`a_diff.cjs none ACEFO plan_ace`). İstisnalar: "Ardıcıl yük yerləri" sətri C-nin 9 köçürməsi ilə sayılıb və təxminidir (§7.2). `L1.tap` 26 → 5 üçün 12 pool açılışı və 4 yeni tapşırıq lazımdır, onlarsız 26 → 15 olur.

| Göstərici | İndi | Sonra | Mənbə |
|---|---|---|---|
| MƏCBURİ pozuntu | 8 | **0** | `a_diff.cjs` |
| TÖVSİYƏ xəbərdarlığı | 136 | **79** | `a_diff.cjs` |
| `L1.tap` ilə açılan gün | 26 | 5 | `a_strip.cjs --edges` |
| İki ardıcıl gün eyni açılış | 17 | 1 | `a_diff.cjs` |
| Müstəqil istehsalla bitən gün | 32 | 43 | `a_edges_stats.py` |
| Passiv anlama ilə bitən gün | 12 | 1 | `a_edges_stats.py` |
| Ardıcıl yük yerləri (gün) | 48 | ≈29 | `c2_load.py` |
| Səhnə / yüngül / şəkilsiz | 224 / 362 / 54 | 217 / 369 / 54 (C-nin 4 və §3-ün 4 teqi; `u5d3_c24` mübahisəlidir) | `c2_visual.py` + §3 |
| Cavabı verən şəkil | 10 | 0 (pozalar neytral olanda) | `c2_visual.py` |
| U1–U3-də Tessa | 41 tapşırıq | 0 | `b2_tessa_fix.py` |
| İmtahan çətinliyi U1 → U6 | düşür | artır (hədəf) | `b2_imtahan.py` (hədəf; D yenidən hesablanmayıb) |
| `check-taught` (tətbiq) | keçir | 8 düzəlişdən sonra keçir. A, C və AGILLI §3.0 ilə **qırılır**: 8 problem, U4 D4 yekunu ilə 7 qalır. Onlar əvvəl düzəlməlidir | `a_taught_moves.cjs` |

Çətinlik rəqəmləri (R26–R31) köçürmədən sonra yenidən hesablanmayıb, ona görə təxminidir. Dəqiq rəqəm üçün C-nin `c_moves.py` skripti yenidən işlədilməlidir.

---

## 10. CI üçün "istisna + səbəb" təklifi (sahibin 7-ci bəndi)

**Bu gün necədir.** `check-lesson-rhythm`-də iki səviyyə artıq var. MƏCBURİ pozuntu CI-ı qırmızı edir, TÖVSİYƏ isə yalnız xəbərdarlıq göstərir. Dizayn tövsiyələri artıq qırmızı etmir. `rules.json`-da `except` siyahısı da var, amma orada **səbəb yazılmır**. Məsələn, `R18: ["U2D6", "U2D8", "U6D7"]`. `rhythm_known.json` isə ayrı şeydir: köhnə pozuntuların siyahısıdır, yalnız kiçilir və istisna deyil.

**Təklif** (kod hələ yazılmayıb):
1. `except` əvəzinə `exceptions` olsun. Hər sətir belə olur: `{ "scope": "U2D6", "reason": "çat günü: bütün dərs messencerdə keçir", "approved": "sahib, 2026-12-15" }`.
2. Skript səbəbi boş olan istisnanı ciddi xəta sayır. Yəni səbəbsiz istisna mümkün deyil.
3. MƏCBURİ qayda üçün istisna yalnız `approved` sahəsi doluysa qəbul olunur. Tətbiqdən əvvəl hər MƏCBURİ istisnanı sizdən ayrıca soruşacağam.
4. Köhnə `except` sahəsi oxunmağa davam edir, amma xəbərdarlıq verir: "səbəb yoxdur".
5. Skriptin çıxışında hər istisna səbəbi ilə bir sətirdə göstərilir. Belə olanda istisnalar gizli qalmır.

**Bu günkü istisnalar və təklif olunan səbəblər:**

| Qayda | Yer | Səbəb (təklif) |
|---|---|---|
| R18 (TÖVSİYƏ) | U2 D6, U2 D8, U6 D7 | Çat günləridir: situasiya messencerdə keçir, böyük səhnə lazım deyil |
| R21 (MƏCBURİ) | `a1_en_b1_v2_d1` | T9 qərarı: ilk dərs yalnız danışıq və yazı ilə qurulub (bağlıdır) |
| R23 (TÖVSİYƏ) | U1 D1, U2 D3, U6 D2 | Üç gündə oxu tapşırığı yoxdur. U1 D1: T9 qərarı. U2 D3: hərf günü. U6 D2: EKR-4b qərarı "saxla" — `u6d2_c08` R1 olsaydı, U6-da dinləmə 16-dan 15-ə düşərdi (`ACIQ_SUALLAR_VE_QERARLAR.md:224`) |
| R22 (TÖVSİYƏ) | `a1_en_b2_d3c` | Hərf günüdür. AGILLI-də adlı istisnadır, amma `rules.json`-da **yoxdur** — əlavə olunmalıdır |

**Qeyd:** 8 düzəliş tətbiq olunandan sonra `rhythm_known.json` boşalır. Bundan sonra yeni MƏCBURİ pozuntu ya düzəlir, ya da səbəbli istisna kimi yazılır.

---

## 11. Əlavə peşəkar tövsiyələr (YEKUN 10)

### 11.1 İş ardıcıllığı (təklif)

1. **İndi, risk azdır:** 8 düzəliş, `rhythm_known.json` boşalır, "istisna + səbəb" formatı, R22 istisnası. Sıra (a) yolu ilə dəyişir.
2. **Sonra:** A, C və AGILLI §3.0 köçürmələrinin `check-taught` problemləri düzəlir. Sonra açılış və yekunlar tətbiq olunur (yalnız gün daxilindəki sıra ilə; pool açılışları sizin razılığınızla).
3. **Tessa düzəlişi və pozalar bir paketdə:** eyni şəkillər iki dəfə dəyişməsin.
4. **İmtahan Mərhələ 1:** yalnız mətn dəyişir, yeni səs yoxdur.
5. **Pilot:** D, yük hədləri və dərs vaxtı real məlumatla yoxlanır. Bundan sonra R30 və R5 MƏCBURİ-yə keçə bilər.

### 11.2 Əlavə tövsiyələr

- **Tətbiqdəki sıra ilə xəritəni müqayisə edən yoxlama yazılsın.** Bu gün 85 hissənin 85-i eynidir, amma bunu heç kim yoxlamır. Gələcəkdə fərq yaranarsa, qayda yoxlamaları yanlış sıra üzərində işləyəcək.
- **Ritm qaydaları tapşırıqlarla yanaşı söz və izah kartlarını da görsün.** Bu gün `e_rules.cjs` yalnız tapşırıqları görür. A, C və AGILLI §3.0 köçürmələrinin problemləri buradan çıxıb.
- **Çətinlik dərəcəsinə (D) kömək pillələri də əlavə olunsun.** Bu, yalnız ölçüdür, bala toxunmur. İndi D imtahanı "asan" göstərir, halbuki imtahanda kömək yoxdur.
- **Texniki səs problemi bilik zəifliyindən tam ayrılsın.** Dinləmədə "Mətnlə davam et" tapşırığı "çətin" kimi cədvələ yazmamalıdır (SQ-C3). Səhv tanınma üçün çıxış yolu olsun (SQ-C1).
- **Danışıq heç vaxt təkrar cədvəlinə düşmür.** Uzunmüddətli yaddaş ölçüsündə bu, ən böyük boşluqdur. Danışığın yazılı əkizi var (176-nın hamısında), onu ölçü üçün istifadə etməyi düşünün. Bu, intervala toxunmur.
- **`UZUNMUDDETLI_YADDAS.md`-də köhnəlmiş sətir nömrələri yenilənsin:** 629→634, 748→756, 694→702, 656→661.

### 11.3 SAHİBİN QƏRARI (bal, XP, halqa, interval və ya irəliləməyə toxunur)

Bunlar tövsiyə deyil, yalnız siz qərar verə bilərsiniz.
- **D-nin SQ1–SQ7-si:** `AGILLI_DERS_SISTEMI.md` §4.3.
- **Yenilər (C §3.6):**

| # | Fikir | Nəyə toxunur |
|---|---|---|
| SQ-C1 | "Səsim düz tanınmadı" düyməsi: danışıq nəticəsi "Yoxlanmadı" olur | ilk verdikt, səhv növü, halqa |
| SQ-C2 | 7+ gün fasilədən sonra ilk gün yeni hissə məcburi olmasın, əvvəl təkrar gəlsin | irəliləmə tempi |
| SQ-C3 | Texniki dinləmə problemi cədvələ `lapses: 0` ilə düşsün (D-nin SQ6-sı ilə eynidir) | təkrar sırası |
| SQ-C4 | Gündəlik təkrarda köməklə verilmiş düz cavab pilləni qaldırmasın | intervallar |
| SQ-C5 | Çox gecikmiş düz cavab +2 pillə versin | intervallar |
| SQ-C6 | Yaddaş faizi irəliləməyə təsir etsin | irəliləmə (tövsiyəm: **etməsin**) |

---

## 12. Sizə suallar (hamısı bir yerdə)

**Sıra və CI**
1. Sıra əvvəlcə ayrıca xəritə ilə — yəni (a) yolu ilə — dəyişsin, pilotdan sonra dərs fayllarına köçürülsün? (§3.1)
2. U3 D3 teq və yeni avatar əvəzinə sıra ilə düzəlsin? (§3, #4)
3. 4 teq dəyişikliyi (`d5_c11`, `u5d3_c24`, `u5d6_c10`, `u6d2_c05` → yungul) qəbuldurmu? (`u5d3_c24` mübahisəlidir: A və C razılaşmır, §3 #5)
4. "İstisna + səbəb" formatı qəbuldurmu? (§10)
5. `check-taught` problemləri düzəlməmiş A, C və AGILLI §3.0 köçürmələri tətbiq olunmasın — razısınız? (§3.3)

**Açılış və yekun**
6. 12 gündə əvvəlki günün pool tapşırığı yaddaş yoxlaması kimi açılışa gəlsin? "Yalnız məşq, bal yoxdur" şərti ilə. (§4.1)
7. 4 gün üçün yeni qısa tapşırıq yazılsın: U1 D5, U2 D2, U3 D3, U6 D2? (§4.1)
8. Yekunlar mənalı, amma çətin olsun (D6–D7), yoxsa daha yüngül alternativlər seçilsin? U4 D1 yoxsa U4 D4? (§4.3)

**Personaj**
9. ~~Tessanın səsində olan 10 sətir üçün hansı yol?~~ **QƏRAR (sahib, 15 dekabr 2026): (a)** — 10 sətir adsız qadın səsi (strangerF) ilə yenidən yazılır. Öyrənən U4-ə qədər Tessanın səsini eşitmir. (§5.1)
10. `d8_c04`-də İlora, `u2d1b_c12`-də Lamir, `d8_c05`-də kişi olsunmu?
11. U4 D1-də Tessanı İlora tanış etsinmi? U4-də Tessanın sayı azaldılsınmı?
12. İstifadəsiz qalacaq 40 Tessa səs faylı silinsin, yoxsa saxlansın? (Tətbiqin ölçüsü qaydası)

**İmtahan**
13. İmtahan hədəfləri və yeni R31 ("U3–U6-da imtahanın çətinlik dərəcəsi ≥ dərslərinki") qəbuldurmu? Mərhələ 1-dən başlayaq? (§6.3)
14. `u6x_c06`: "I don't like oranges. I like apples." Eşidilən ilk meyvə səhv cavabdır. Bu, sizin "çaşdırıcı sual yox" həddinizə yaxındır. Qalsın, yoxsa çıxarılsın?

**Yük və şəkil**
15. R40–R46 (TÖVSİYƏ) `rules.json`-a əlavə olunsunmu? (§7.3)
16. "Dinləmədə poza eşidilən sözü göstərməsin" qaydası qəbuldurmu? 15 dekorasiya şəkli sadələşsinmi? (§7.5)
17. C-nin təhlükəsiz köçürmələri (F1, F4, F6, F7, hekayə yoxlamasından sonra F5) qəbul olunsunmu? (§7.4)

**Uyğunlaşma və yaddaş**
18. Q8 və 7 ssenari üçün təkliflər kod planına salınsınmı? (§2.1)
19. Yaddaş jurnalı əvvəl yalnız ölçü kimi yazılsın, ekranda göstərilməsin? (§8.2)
20. SQ-C1 … SQ-C6: hər birinə ayrıca "bəli" və ya "xeyr". (§11.3)

---

## 13. Fayllar

| Fayl | Nə var |
|---|---|
| `YEKUN_TAPSIRIQ_2.md` | bu sənəd |
| `A_sira_plani.md`, `A_sira_xeritesi.json` | sıra planı, 48 günün açılış və yekunları |
| `B_personaj_ve_imtahan.md` | personaj xəritəsi, Tessa düzəlişi, imtahan planı |
| `C_yuk_ve_yaddas.md`, `C2_metrics.json`, `C2_hereket.csv` | yük, şəkil, uyğunlaşma, yaddaş; 640 tapşırığın hərəkət və düşünmə forması |
| `tools/a_*.cjs/.py/.json` | sıra yoxlaması (`a_diff`, `a_rules`, `a_taught_moves`, `a_strip`, `a_edges_*`) |
| `tools/b2_*.py` | personaj və imtahan sayları, təklif sözlərinin yoxlanması |
| `tools/c2_*.py` | yük, şəkil və yaddaş sayları |

Skriptlər repo kökündən işləyir və `src/`, `docs/ekran-v2/` fayllarını oxuyur. `a_taught_moves.cjs`-ə `typescript` paketi lazımdır (`NODE_PATH`).

---

## 14. Yekun yoxlama

**Kim yoxladı:** bir Opus agenti. Bu, sənədlər üçün çətin yoxlamadır (AGENTS 17). Yoxlama `YOXLAMA_SIYAHISI.md` C bölməsi ilə aparıldı.

**Nə yoxlandı:**
- Skriptlər yenidən işlədildi və 70-ə yaxın rəqəm müqayisə olundu.
- 14 kod və sənəd istinadı (fayl:sətir) yoxlandı, hamısı düzdür.
- Sahibin 10 bəndi və bütün məhdudiyyətləri yoxlandı.

**Nə tapıldı:** 13 səhv və 13 təklif. Birləşdirən agent (Claude) hamısını mənbə ilə yoxladı və düzəltdi. Ən vacibləri:
- `check-taught` problemlərinin sayı 7 yox, 8-dir.
- "Sonra" vəziyyətində `check-taught` keçmir.
- `u5d3_c24` üzrə A və C razılaşmır.
- Şəkil bölgüsü 220 / 366 / 54 yox, 217 / 369 / 54-dür.
- C-nin təhlükəsiz köçürmələri 6 yox, 4-dür (F5 şərtlidir).
- Yaddaş aralığı yalnız təkrar vaxtında edilirsə 1/3/7/14/30 gündür.
- "Bal" sözü yalnız xala aid işlədilir; çətinlik üçün "çətinlik dərəcəsi (D)" yazılır.

Düzəlişlərdən sonra eyni agent bütün sənədi yenidən yoxladı (AGENTS 19). Yenidən yoxlamanın nəticəsi: 3 kiçik uyğunsuzluq tapıldı və düzəldildi (2 yerdə "AGILLI §3.0" adı, bu sətir). Rəqəmlər mənbələrlə üst-üstə düşür, sahibin məhdudiyyətləri qorunur.

