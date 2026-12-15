# A. Sıra planı: 8 məcburi pozuntu, açılışlar və yekunlar (Tapşırıq 2)

Tarix: 15 dekabr 2026. Analitik: A. Status: **təklif**. Heç bir dərs faylı, xəritə, CSV, teq faylı dəyişməyib.
Yalnız bu qovluqda yeni fayllar yaranıb (§9). Heç nə telefonda yoxlanmayıb. Bal, XP, təkrar intervalı, irəliləmə dəyişmir.

Bütün rəqəmləri skript sayıb. Hər rəqəmin yanında hansı əmrin saydığı yazılıb (§1).

---

## 0. Qısa nəticə

1. **8 məcburi pozuntu düzəlir: 8 → 0.** Plan: 4 sıra dəyişikliyi + 4 teq dəyişikliyi (`sahne → yungul`). Yeni məcburi pozuntu yoxdur. Tövsiyə 136 → 128.
2. AGILLI §3.0-dan bir fərq: **U3 D3-ü teqlə yox, sıra ilə düzəldirəm.** Səbəb: `u3d3a_c14`-ün teqi üçün yeni şəkil (qonaq avatarı) lazım idi. Sıra ilə yeni şəkil lazım deyil, situasiya da daha düzgün axır (əvvəl pasport, sonra hostel).
3. **Söz sırası yoxlanıb.** Tətbiqin öz `check-taught` qaydaları ilə (yaddaşda, fayl dəyişmədən). 8 düzəlişdən sonra heç bir tapşırıq öyrədilməmiş söz işlətmir. Sınadığım 3 başqa variant bu yoxlamadan **keçmədi** (§2.9). Ona görə rədd edildi.
4. **Vacib tapıntı:** A və C-nin köçürmələri tətbiqin `check-taught` yoxlamasını **7 yerdə qırır** (eyni ekran növü dalbadal, iki dərs eyni 3 ekranla bitir). Bu, söz problemi deyil, amma CI qırmızı olar. A/C tətbiq olunmazdan əvvəl düzəlməlidir (§2.10).
5. **Sıra harada yaşayır:** tətbiqdə `src/data/unitN/lessonN.ts` kartlarının sırası (+ `regrouped.ts`, `explainCards.ts`). V2 xəritəsi (JSON + CSV) eyni sıranın surətidir: 85 hissənin 85-i eynidir. Bu ikisini bir-birinə bağlayan yoxlama yoxdur (§3).
6. Tövsiyəm: **ayrıca sıra xəritəsi** (bir fayl + yoxlama), sahib təsdiqləyib pilotdan keçəndən sonra dərs fayllarına "bişirmək" (§3).
7. **Açılış:** 48 günün 26-sı `L1.tap` ilə açılır — **təsdiqləndi**. Təklifdən sonra: **5**. Yalnız gün içindəki sıra ilə (yeni yerləşmə olmadan): 15.
8. **Yekun:** 12 gün passiv anlama (dinlə/oxu) ilə bitir. Təklifdən sonra: **1** (U4 D1). 43 gün müstəqil danışıq/yazı ilə bitir (indi 32).
9. Bütün təkliflər birlikdə (A + C + §3.0 + mənim 8 düzəlişim + açılış + yekun): **məcburi 8 → 0, tövsiyə 136 → 79.**
10. 12 açılış **əvvəlki günün pool tapşırığını** gətirir (yaddaş yoxlaması). Bu, mövcud məzmundur, amma yeni yerləşmədir: sahib təsdiqi, B-nin teqi və "yalnız məşq, bal yox" qərarı lazımdır (§4.3).

---

## 1. Necə yoxlandı

Bütün alətlər `docs/ekran-v2/is/agilli/tapsiriq2/tools/`-dadır. Heç biri fayl yazmır (yalnız `--json-out` ilə göstərilən yerə).

| Alət | Nə edir |
|---|---|
| `a_rules.cjs` | `e_rules.cjs`-i dəyişmədən yaddaşda işlədir, `--moves`-a 2 hərf əlavə edir: **F** = 8 düzəliş (`a_fix_moves.json`, `A_FIX=plan|plan_ace|alt|alt_ace`), **O** = açılış və yekun (`a_open_end.json`) |
| `a_diff.cjs X Y [variant]` | İki sıranın 31 qayda nəticəsini müqayisə edir: hansı pozuntu getdi, hansı **YENİ** yarandı |
| `a_taught_moves.cjs` | Tətbiqin dərslərini (`designLessons.ts`) yaddaşda yükləyir, köçürmələri yaddaşda edir və **`scripts/check-taught.cjs`-i olduğu kimi** işlədir. `--compare`: tətbiq sırası ilə V2 xəritəsini müqayisə edir |
| `a_edges_search.cjs` | Hər gün üçün hansı tapşırığın təhlükəsiz açılış / yekun ola biləcəyini `check-taught` məntiqi ilə axtarır; `--apply ... --check` təklifi yoxlayır |
| `a_strip.cjs` | Hissənin/günün zolağını (rejim, teq, D, danışan) və 48 günün ilk/son tapşırığını çap edir |
| `a_edges_stats.py` | Açılış və yekun növlərini sayır (indi / ACE / sonra) |

Əsas əmrlər (repo kökündən; `check-taught` üçün `typescript` lazımdır: `NODE_PATH=<typescript olan node_modules>`):

```
node docs/ekran-v2/is/agilli/tapsiriq2/tools/a_diff.cjs none F plan          # 8 düzəliş: MUST 8→0, TÖVSİYƏ 136→128
node docs/ekran-v2/is/agilli/tapsiriq2/tools/a_diff.cjs ACE ACEF plan_ace    # A+C+§3.0 üstündə: 94→94, yeni pozuntu yox
node docs/ekran-v2/is/agilli/tapsiriq2/tools/a_diff.cjs none ACEFO plan_ace  # hamısı: MUST 8→0, TÖVSİYƏ 136→79
A_FIX=plan node docs/ekran-v2/is/agilli/tapsiriq2/tools/a_taught_moves.cjs --moves F
node docs/ekran-v2/is/agilli/tapsiriq2/tools/a_edges_search.cjs --apply docs/ekran-v2/is/agilli/tapsiriq2/tools/a_open_end.json --check
python3 -B docs/ekran-v2/is/agilli/tapsiriq2/tools/a_edges_stats.py --days
```

Adlar: **indi** = bugünkü sıra. **ACE** = A + C + AGILLI §3.0 (`e_rules.cjs --moves ACE`). **F** = bu sənədin 8 düzəlişi. **O** = açılış və yekun təklifləri. **sonra** = ACE + F + O.

Qeyd: tətbiqdə gün tapşırıqla yox, **giriş kartı** (intro) və çox vaxt **Yeni söz** kartı ilə başlayır. "Açılış" burada günün **birinci tapşırığıdır** (sahibin "26 Tap" sayı da belə sayılıb).

---

## 2. Səkkiz məcburi pozuntunun planı

### 2.0 Xülasə

| # | Qayda | Bölmə / dərs (hissə) | Pozuntu | Düzəliş | Yeni şəkil? | B təsdiqi? |
|---|---|---|---|---|---|---|
| 1 | R4 | U2 D1 (`a1_en_b2_d1a`) | 4 anlama ardıcıl | sıra: `u2d1a_c07` → `u2d1a_c10`-dan sonra (A) | yox | yox |
| 2 | R4 | U5 D3 (`a1_en_b5_d3`) | 4 anlama ardıcıl | sıra: `u5d3_c08` → `u5d3_c10`-dan sonra (A) | yox | yox |
| 3 | R15 | U1 D5 (`a1_en_b1_v2_d5`) | 6 səhnə ardıcıl | teq: `d5_c11` sahne → yungul | yox | **bəli** |
| 4 | R14 | U3 D3 (`a1_en_b3_d3a`) | 3 şəkilsiz ardıcıl | sıra: `u3d3a_c05` → `c15`-dən sonra, `u3d3a_c14` → `c05`-dən sonra (**yeni**) | yox | yox |
| 5 | R15 | U5 D3 (`a1_en_b5_d3_2`) | 5 səhnə ardıcıl | teq: `u5d3_c24` sahne → yungul | azalır | **bəli** |
| 6 | R15 | U5 D6 (`a1_en_b5_d6`) | 6 səhnə ardıcıl | teq: `u5d6_c10` sahne → yungul | yox | bəli (adi) |
| 7 | R15 | U6 D2 (`a1_en_b6_d2`) | 5 səhnə ardıcıl | teq: `u6d2_c05` sahne → yungul | yox | bəli (adi) |
| 8 | R15 | U5 imtahan (`a1_en_b5_exam`) | 5 səhnə ardıcıl | sıra: `u5x_c09` → `u5x_c06`-dan sonra (§3.0) | yox | yox |

Yoxlama (`a_diff.cjs`):

| Sıra | MƏCBURİ | TÖVSİYƏ | `check-taught` (tətbiq) |
|---|---|---|---|
| indi | 8 | 136 | keçir |
| indi + F (plan) | **0** | 128 | **keçir** |
| indi + F (alt, teqsiz ehtiyat) | 0 | 127 | keçir |
| ACE (AGILLI §3.0) | 0 | 94 | **8 problem** (§2.10) |
| ACE + F (plan_ace) | 0 | 94 | 8 problem (eyni, yenisi yox) |

"indi → F" fərqində "YENİ" kimi görünən 4 sətir (R5 U2D1, R5 U5D3, R16 U5D6, R17 U5D3) **yeni pozuntu deyil**: köhnə uzun zolaq qısalıb (4→3, 6→4), açarı dəyişib. Həqiqətən yeni pozuntu yoxdur.

**CI qeydi.** Tətbiq olunanda eyni commit-də: (1) xəritə JSON sırası və CSV "Aktiv sıra" birlikdə dəyişməlidir (fərqli olsa `check-lesson-rhythm` ciddi xəta verir); (2) `rhythm_known.json`-dan 8 sətir silinməlidir (köhnəlmiş sətir də CI-ı qırır); (3) teqlər `B_vizual_teq.csv`-də; (4) tətbiq sırası (`src/data/...`) — §3-ə bax.

**Söz yoxlaması necə edildi (hamısı üçün eyni).** `a_taught_moves.cjs` tətbiqin dərs kartlarını (Yeni söz, izah kartları daxil) yaddaşda köçürür və `scripts/check-taught.cjs`-in bütün qaydalarını işlədir: səs, seçim, qəbul olunan cavab, çat sətri, ipucu, izah — hamısında öyrədilməmiş söz yoxdur; vurğulanan yeni söz ilk görünüşündədir; ifadə öz kartından əvvəl görünmür; eyni ekran növü dalbadal gəlmir; iki dərs eyni 3 ekranla bitmir. Nəticə: `plan` və `alt` — **keçir**.

**Səs.** Səs faylları mətn + səs roluna bağlıdır (`src/data/audioFiles.ts`: "Text as the screen shows it → voice → file"), tapşırığın yerinə yox. Sıra dəyişəndə heç bir fayl etibarsız olmur, yeni səs lazım deyil. Köçən tapşırıqların situasiya mətnində "yenə / indi / sonra / həmin / artıq" kimi əvvəlkinə istinad axtardım: yalnız `u2d1a_c07`-də "həmin nömrə" var, o da tapşırığın öz içindədir.

### 2.1 U2 D1, 1-ci hissə — R4 (A-nın köçürməsi)

- **ID-lər:** `u2d1a_c05, c07, c08, c09` (zolaq), köçən: `u2d1a_c07`.
- **İndi:** `c03` S1.novbe (sahne) → **`c05` L1.qerar → `c07` L1.qeyd → `c08` R1.kime → `c09` R1.hara** → `c10` S1.basla → `c12` S3.temir → `c11` W1.sesli.
- **Təklif:** `c03` S1 → `c05` L1 → `c08` R1 → `c09` R1 → `c10` S1 → **`c07` L1.qeyd** → `c12` S3 → `c11` W1.
- **Səbəb:** 4 tapşırıq ardıcıl yalnız dinlə/oxu; öyrənən 4 ekran heç nə demir, yazmır.
- **Fayda:** dinləmə-oxuma bloku 3-ə enir; liftdə xahiş (`c10`) ilə otaq telefonu (`c07`) arasında təbii sıra yaranır: əvvəl liftə minirsən, sonra otaqda resepsiyanın nömrəsini yığırsan.
- **Söz sırası:** `c07` "Four, zero, one." — `four` `u2d1a_c06` Yeni söz kartında öyrədilir; köçəndən sonra da kartdan sonradır. Tapşırıq geriyə yox, irəliyə köçür. `check-taught` keçir.
- **Dialoq / personaj / səs:** resepsiya səsi `strangerF`, köhnə fayl. Personaj dəyişmir. Situasiya: lift → lift → otaq telefonu; ziddiyyət yoxdur.
- **Qeyd (B üçün):** `u2d1a_c08` mesajlarında Tessa var (U2). Sahibin qərarı "Tessa U4-dən". Bu, sıra məsələsi deyil, B-nin personaj xəritəsinə aiddir.

### 2.2 U5 D3, 1-ci hissə — R4 (A-nın köçürməsi)

- **ID-lər:** `u5d3_c02, c04, c06, c08` (zolaq), köçən: `u5d3_c08`.
- **İndi:** **`c02` R1.kime → `c04` L1.tap → `c06` R1.hara → `c08` L1.tap** → `c09` S1.sekil → `c10` W1.cavab → `c11` S2.sec.
- **Təklif:** `c02` R1 → `c04` L1 → `c06` R1 → `c09` S1 → `c10` W1 → **`c08` L1.tap** → `c11` S2.
- **Səbəb:** 4 anlama ardıcıl. Həm də otaq səhnəsi 4 dəfə dalbadal.
- **Fayda:** "əvvəl anla, sonra de" qalır, amma 4-cü passiv ekran yox olur; səhnə zolağı da bölünür.
- **Söz sırası:** `c08` "It's under the chair." — öz Yeni söz kartı `u5d3_c07`-dir. Tətbiqdə sıra: `[c07 kartı] → c09 → c10 → c08`; kart yenə əvvəldədir. **Qiyməti:** yeni ifadənin ilk məşqi kartdan 2 tapşırıq sonra gəlir (indi dərhal sonra). Bunu daha yaxşı edən variantı sınadım (`c09`-u önə çəkmək) — `check-taught` **rədd etdi** (§2.9).
- **Dialoq / səs:** Lamirin səsli mesajı (`boy`) və İloranın "Oh, thanks!" (`girl`) köhnə fayllardır. `c10` (Lamir, çətir) ilə `c08` (Lamir, İloranın çantası) arasında ziddiyyət yoxdur: ikisi də "dünən" haqqındadır.

### 2.3 U1 D5 — R15 (teq, AGILLI §3.0)

- **ID-lər:** `d5_c02, c04, c11, c06, c07, c08` (6 səhnə).
- **İndi (teq):** `c02` sahne → `c04` sahne → **`c11` sahne** → `c06` sahne → `c07` sahne → `c08` sahne → `c09` yungul …
- **Təklif:** `d5_c11` → **yungul**. Zolaq: 2 + 3 səhnə.
- **Səbəb:** 6 böyük şəkil ardıcıl: şəkil əhəmiyyətini itirir, ekran ağırlaşır.
- **Fayda:** Lamir kitaba görə təşəkkür edir, sən "You're welcome" deyirsən. Cavab üçün fon lazım deyil: Lamirin avatarı + kitab ikonu bəsdir.
- **Söz / dialoq / səs:** sıra dəyişmir → heç bir təsir yoxdur.
- **Şəkil:** yeni şəkil lazım deyil (fon `d5/word-welcome` artıq var, yalnız göstərilmir; kitab ikonu B-nin cədvəlində onsuz da "new:book").
- **B təsdiqi lazımdır:** B-nin səbəbi "nə deyəcəyini hərəkət və yer göstərir".
- **Ehtiyat (teqsiz, `alt`):** A-nın `d5_c11 → c07-dən sonra` + `d5_c09 → d5_c06-dan sonra`. R15 keçir, `check-taught` keçir. Amma R16-da 4 səhnə qalır və yazı tapşırığı tezə düşür. Teq yolu daha sadədir.

### 2.4 U3 D3, 1-ci hissə — R14 (YENİ: sıra ilə)

- **ID-lər:** `u3d3a_c05, c13, c14` (3 şəkilsiz).
- **İndi:** `c03` L1.tap (yungul) → **`c05` W1.qaralama → `c13` R1.hara → `c14` L1.qeyd** (hamısı sekilsiz) → `c15` S1.novbe (yungul) → `c07` R1.kime (sahne).
- **Təklif:** `c03` L1.tap (yungul, D3) → `c13` R1.hara (sekilsiz, D2) → **`c15` S1.novbe (yungul, D4)** → `c05` W1.qaralama (sekilsiz, D6) → `c14` L1.qeyd (sekilsiz, D1) → `c07` R1.kime (sahne, D6).
  - Köçürmələr: `u3d3a_c05` → `u3d3a_c15`-dən sonra; `u3d3a_c14` → `u3d3a_c05`-dən sonra. C-nin `u3d3a_c05` köçürməsi ilə birlikdə də eyni sıranı verir.
- **Səbəb:** 3 "yalnız mətn və düymə" ekranı ardıcıl = test kağızı hissi.
- **Fayda:**
  - Şəkilsiz zolaq 1 + 2 olur.
  - Situasiya axını düzəlir: **pasport nəzarəti** (`c03`, `c13`, `c15`) → **hostel** (`c05` çat, `c14` resepsiya, `c07` resepsiya). İndi bu yerlər qarışıqdır.
  - Hissənin zirvəsi (`c05`, D6) ilk üçdə birdən çıxır — C-nin istədiyi də budur (R28 bir az azalır).
- **Niyə §3.0-ın teqi yox:** `u3d3a_c14` → yungul üçün **yeni qonaq avatarı** lazım idi (B-nin cədvəlində yoxdur). Sıra yolu yeni şəkil istəmir.
- **Söz sırası (yoxlanıb):** tətbiqdə sıra: `[c02 "I'm Azerbaijani." kartı] → c03 → [c04 "Turkish" kartı] → c13 → c15 → c05 → c14 → [c06 "Russian" kartı] → c07`. `c13, c15, c05, c14` hamısı `Turkish/Turkey` istəyir və `c04` kartından sonradır. `c07` "Russian" istəyir və `c06` kartından sonra qalır. `check-taught` keçir.
- **Rədd edilən variant:** `c07`-ni önə çəkmək (`c13`-dən sonra). `check-taught`: "“Russian” öz kartından (`u3d3a_c06`) əvvəl `u3d3a_c07`-də görünür" — rədd.
- **Dialoq / səs:** `c15`-də qonşu qadın "I'm Turkish." deyir (`strangerF`), `c14` diktəsi də eyni fayldır. İndi də bu cümlə diktədən əvvəl `c13`-də yazılı görünür və `c05`-in cavabıdır; yeni sırada diktədən əvvəl səs kimi də eşidilir. Diktə bir az asanlaşır (onsuz da D1-dir). Yeni səs lazım deyil.

### 2.5 U5 D3, 2-ci hissə — R15 (teq)

- **İndi:** `c21` sahne → `c23` sahne → **`c24` sahne** → `c25` sahne → `c26` sahne → `c27` yungul → `c28` sahne.
- **Təklif:** `u5d3_c24` → **yungul**. Zolaq 2 + 2 (+1).
- **Səbəb / fayda:** 5 otaq səhnəsi ardıcıl. `c24`-də sən açarı İloraya uzadıb "Here it is!" deyirsən: açar ikonu + İloranın avatarı kifayətdir.
- **Şəkil:** B-nin cədvəli bu tapşırıq üçün **yeni poza** istəyir ("öyrənənin əlində açar, axtaran İlora"). Yungul olanda bu poza lazım olmur → yeni şəkil **azalır**. **B təsdiqləsin.**
- **Söz / dialoq / səs:** sıra dəyişmir, təsir yoxdur ("Here it is!" `u5d3_c22` kartından sonradır, səs "narrator: Here it is!" köhnədir).
- **Ehtiyat (`alt`):** `u5d3_c27` → `u5d3_c24`-dən sonra. `check-taught` keçir. Amma İloranın səhər hazırlaşma axını (`c21–c25`, `c28`) Lamirin çatı ilə ikinci dəfə kəsilir; R17 (U5 D3 səhnə payı) da düzəlmir. Teq yolu daha yaxşıdır.

### 2.6 U5 D6 — R15 (teq)

- **İndi:** `c04` → `c06` → `c08` → `c09` → **`c10`** → `c11` (6 sahne) → `c12` yungul → `c13` yungul.
- **Təklif:** `u5d6_c10` → **yungul**. Zolaq 4 + 1.
- **Səbəb / fayda:** "İki qələmin var, birini İloraya ver": qələm ikonu kifayətdir.
- **Şəkil:** yeni şəkil yoxdur (B-nin cədvəlində "new:pen" onsuz da var; fon gizlənir).
- **Niyə sıra yox:** yeganə yungul tapşırıqlar `c12` və `c13`-dür. İkisi də "dərs bitib, evdəsən / axşam evdəsən" ilə başlayır. Onları önə çəksək, sonra yenə "dərsdə" situasiyası gəlir — **vaxt axını pozulur**. Rədd.
- **Söz / dialoq / səs:** təsir yoxdur.

### 2.7 U6 D2 — R15 (teq)

- **İndi:** `c03` → **`c05`** → `c07` → `c08` → `c09` (5 sahne) → `c10` yungul.
- **Təklif:** `u6d2_c05` → **yungul**. Zolaq 1 + 3. Günün səhnə payı 83% → 67% (R17 də keçir).
- **Səbəb / fayda:** B-nin cədvəlində bu tapşırıqda fon artıq yoxdur (İlora + süd qabı). Teq sadəcə öz təsvirinə uyğunlaşır.
- **Niyə sıra yox:** yeganə yungul tapşırıq günün yekunudur (`c10`, Lamir mağazadan yazır). Onu ortaya çəkmək yekunu zəiflədər.
- **Şəkil / söz / səs:** təsir yoxdur.

### 2.8 U5 imtahanı — R15 (sıra, AGILLI §3.0)

- **İndi:** `c04` L1.tap → `c05` S1 → `c06` R1 → `c07` S1 → `c08` L1.tap (5 sahne) → **`c09` W1.sesli (yungul)** → `c10` …
- **Təklif:** `u5x_c09` → `u5x_c06`-dan sonra: `c04 c05 c06` | **`c09`** | `c07 c08`.
- **Səbəb / fayda:** 5 səhnə və 4 otaq səhnəsi ardıcıl bölünür; ekranlar arasında bir səsli mesaj nəfəs verir.
- **Söz sırası:** imtahan yeni söz öyrətmir; bütün sözlər U5 dərslərindədir. `check-taught` keçir.
- **Dialoq / situasiya:** `c09` (İlora kafedə telefon tapıb, "What color is your phone?") müstəqildir. Kiçik qiymət: indi `c08` (kafedə itmiş əşyalar rəfi) → `c09` (kafedə tapılan telefon) gözəl bağlanırdı; yeni sırada bu bağ itir. İmtahan tapşırıqları bir-birinə istinad etmir, səs faylı dəyişmir.

### 2.9 Sınanıb rədd edilən variantlar (skript tapdı)

| Variant | Nəticə (`a_taught_moves.cjs`) |
|---|---|
| U3 D3: `u3d3a_c07` → `c13`-dən sonra | "Russian" öz kartından (`u3d3a_c06`) əvvəl görünür |
| U1 D5: `d5_c09` → `d5_c04`-dən sonra | `please` öyrədilməyib (kart `d5_c05b` sonradır) |
| U5 D3: `u5d3_c09` → `u5d3_c06`-dan sonra | izahda "under the chair" öz kartından (`u5d3_c07`) əvvəl görünür |

### 2.10 A və C-nin köçürmələri tətbiqin yoxlamasını qırır (vacib)

`a_taught_moves.cjs --moves A / AC / ACE` (söz problemi **yoxdur**, ekran qaydaları pozulur):

| Hansı köçürmədən | `check-taught` problemi |
|---|---|
| A: `u3d2a_c03` | Dərs 40: `u3d2a_c02` və `u3d2a_c04` — iki Yeni söz kartı dalbadal |
| A: `u3d5a_c03` | Dərs 50: `u3d5a_c02` və `u3d5a_c04` — iki Yeni söz kartı dalbadal |
| C: `u3d5b_c08` | Dərs 52: `u3d5b_c07` və `u3d5b_c09` — iki Yeni söz kartı dalbadal |
| C: `d4_c11` (pilot dərsi) | Dərs 4: `d4_c12` və `d4_c11` — iki "voice" dalbadal |
| C: `d8_c10` | Dərs 8: `d8_c11` və `d8_c10` — iki "voice" dalbadal |
| §3.0: `u1x_c11` | Dərs 9 (U1 imtahanı): `u1x_c10` və `u1x_c12` — iki "voice" dalbadal |
| C | Dərs 7 və Dərs 2 eyni 3 ekranla bitir (repeat voice write) |
| A/C | Dərs 68 və Dərs 60 eyni 3 ekranla bitir — **mənim U4 D4 yekun təklifim bunu həll edir** (§5) |

Səbəb: `e_rules.cjs` yalnız tapşırıqları görür; tətbiqdə isə tapşırıqlar arasında Yeni söz və izah kartları var. Bir tapşırığı iki söz kartının arasından çıxaranda kartlar yan-yana qalır. **Tövsiyə:** A/C tətbiq olunmazdan əvvəl bu 7 yer üçün kiçik düzəliş (məs. tapşırığı köçürmək əvəzinə qonşusunu köçürmək) və hər dəfə `check-taught` + `check-lesson-rhythm` birlikdə.

Bir də: R15/R14 tapşırıq zolağını sayır, amma tətbiqdə səhnələr arasında söz kartları da var (məs. U1 D5: `d5_c02 [söz] c04 [söz] c11 [söz, izah] c06 c07 c08`). Yəni öyrənənin gördüyü real "səhnə seli" skriptin saydığından bir az qısadır. Bu, qaydanı ləğv etmir, sadəcə bilinsin.

---

## 3. "Dərs faylları dəyişməsin" qərarı ilə ziddiyyət

### 3.1 Sıra harada yaşayır (yoxlanıb)

| Yer | Nə saxlayır | Kim oxuyur |
|---|---|---|
| `src/data/unitN/lessonN.ts` — `cards: [...]` | Tətbiqin həqiqi sırası (intro, Yeni söz, tapşırıq) | tətbiq, `check-taught`, `check-unitN`, `check-lesson-length` … |
| `src/data/unit2–4/regrouped.ts` — `PartPlan.cards` | Bölünmüş dərslərin hissə sırası (id siyahısı) | tətbiq (`regroup()`) |
| `src/data/explainCards.ts` — `after:` | İzah kartı hansı kartdan sonra gəlir; sonra `number` yenidən verilir | tətbiq (`withExplains`) |
| `docs/ekran-v2/is/map/out/*.json` + CSV "Aktiv sıra" | V2 planının sırası (yalnız tapşırıqlar) | yalnız `check-lesson-rhythm` |

- `a_taught_moves.cjs --compare`: **85 hissənin 85-də** tətbiqin tapşırıq sırası V2 xəritəsi ilə eynidir (U1 D1-də fərq yalnız `c07a/c07b` adlandırmasıdır).
- **Heç bir yoxlama** tətbiq sırasını xəritə sırası ilə müqayisə etmir. `check-lesson-rhythm` yalnız JSON ↔ CSV-ni yoxlayır.
- Sıradan asılı olmayanlar: səs (mətn + rol), `TASK_WORDS` (`dərs:tapşırıq` açarı), pool (dərs id-si), `lastOpenedStore` (yalnız dərs id-si). Dərsin ortasında kart nömrəsini saxlayan store tapmadım (grep), yəni sıra dəyişəndə saxlanmış irəliləmə pozulmur.
- Presedent var: `regroup()` və `withExplains` artıq "faylın üstündən sıra/yer dəyişən" mexanizmdir.

### 3.2 İki yol

| | (a) Ayrıca sıra xəritəsi (məs. `src/data/lessonOrder.ts`, `designLessons.ts`-də `withExplains` kimi tətbiq olunur) | (b) Dərs fayllarını birbaşa dəyişmək (TS + JSON + CSV) |
|---|---|---|
| Sahibin qərarı | Hərfi mənada qorunur: dərs faylları dəyişmir | Qərarı dəyişmək lazımdır (sahib razılığı) |
| Risk | Faylda yazılan sıra ≠ oynanan sıra. Müəllif çaşa bilər. Dərs faylı dəyişəndə xəritədəki id köhnələ bilər | Böyük diff, kart blokları (variantlar, izahlar) köçür; məzmun işi ilə toqquşma (merge) |
| CI | Yeni yoxlama lazımdır: id var və eyni hissədədir; `check-taught` artıq köçürülmüş sıranı görür (çünki `designLessons`-dan oxuyur); `check-lesson-rhythm` də xəritəni oxumalı və ya JSON/CSV ondan yaradılmalı | Mövcud yoxlamalar olduğu kimi işləyir; amma 3 yer birlikdə dəyişməsə CI qırmızı (JSON≠CSV) və ya səssiz uyğunsuzluq (app≠docs) |
| Səs id-ləri | Təsir yoxdur | Təsir yoxdur |
| Pool / review / `TASK_WORDS` | Təsir yoxdur (id-lər eyni) | Təsir yoxdur |
| Geri qaytarma | Bir sətir silmək; hətta bayraqla söndürmək (pilot, A/B) | `git revert`, böyük diff |
| Tək həqiqət mənbəyi | Yox (fayl + xəritə). Müvəqqəti qəbul edilə bilər | Bəli |
| Teq dəyişiklikləri | Hər iki halda yalnız `B_vizual_teq.csv` (dərs faylı deyil) | eyni |
| Pool tapşırığını açılışa gətirmək (§4) | Sadə sıra xəritəsi bunu edə bilmir (yeni kart yeri). Ayrıca "açılış" sahəsi lazımdır | Dərs faylına kart əlavə etmək = məzmun dəyişikliyi |

### 3.3 Tövsiyə

1. **İndi (a):** bir sıra xəritəsi faylı, `designLessons.ts`-də tətbiq olunsun, və bir yoxlama skripti: id-lər mövcuddur, eyni hissədədir, `check-taught` və `check-lesson-rhythm` **eyni** köçürülmüş sıranı görür (xəritə JSON/CSV ya generatorla yenilənir, ya rhythm yoxlaması xəritəni oxuyur).
2. **Pilotdan və sahib təsdiqindən sonra (b):** sıra dərs fayllarına "bişirilsin", xəritə boşalsın — yenidən tək mənbə.
3. Bu sənəd heç birini tətbiq etmir.

---

## 4. Açılışlar (48 gün)

### 4.1 Statistika (`a_edges_stats.py`, `a_strip.cjs --edges`)

**"26 gün `L1.tap` ilə açılır" — təsdiqləndi** (`a_strip.cjs --edges`, köçürməsiz: `L1.tap=26`).

| Açılış rejimi | indi | ACE | sonra |
|---|---|---|---|
| `L1.tap` | **26** | 23 | **5** |
| `W1.cavab` | 2 | 2 | 9 |
| `S1.cavab` | 3 | 3 | 7 |
| `R1.hara` / `R1.kime` | 3 / 5 | 3 / 6 | 5 / 5 |
| `W1.sesli` / `W1.ilk` / `W1.sekil` | 2 / 0 / 0 | 2 / 0 / 0 | 3 / 3 / 3 |
| `S1.basla` / `S1.novbe` / `S1.ozun` | 2 / 1 / 1 | 2 / 1 / 2 | 3 / 2 / 1 |
| digər L1 (`kime`, `hazirla`, `ferq`) | 3 | 3 | 2 |
| Ekran: L1 / R1 / S / W | 29 / 8 / 7 / 4 | 26 / 9 / 9 / 4 | **7 / 10 / 13 / 18** |
| Ardıcıl 2 gün eyni rejimlə (R8) | 17 | 12 | **1** |

Açılış **növü** (sahibin siyahısı; qayda `a_edges_stats.py`-nin başındadır, açar sözlə təxmini təsnifatdır):

| Növ | indi | sonra |
|---|---|---|
| Dinlə və toxun (`L1.tap`, başqa növə düşməyən) | 23 | 4 |
| Yaddaş yoxlaması (əvvəlki günün pool tapşırığı) | 0 | 12 |
| Çat / oxu (yeni tanış, yad adam) | 4 | 9 |
| Tanış personaj sual verir (İlora / Lamir / Tessa) | 4 | 5 |
| Tanış personajla çat | 5 | 5 |
| Kiçik real həyat problemi | 3 | 4 |
| Qısa səsli mesaj | 3 | 3 |
| Yad adamla danışıq | 2 | 3 |
| Dinlə və yerləşdir (digər L1) | 3 | 2 |
| Əvvəlki dərsdən situasiya | 1 | 1 |

Yalnız gün içindəki sıra ilə (12 pool yerləşməsi olmadan): `L1.tap` 26 → **15**; məcburi 0; tövsiyə 94 → 81 (ACE üstündə); `check-taught` keçir (ACE-nin 7 problemi qalır).

### 4.2 Gün-gün cədvəl

"Mənbə": **gün içi** = həmin günün öz tapşırığı birinci yerə keçir (yalnız sıra). **YENİ YER** = əvvəlki günün pool tapşırığı intro-dan sonra (mövcud məzmun və səs, yeni yerləşmə — sahib təsdiqi). "A" = A-nın köçürməsi.

| Gün | İndi: tapşırıq, rejim, teq, D | İndiki növ | Təklif | Təklif növü | Mənbə |
|---|---|---|---|---|---|
| U1D1 | `d1_c03` W1.sesli yungul D4 | Qısa səsli mesaj | `d1_c03` W1.sesli D4 | Qısa səsli mesaj | dəyişmir |
| U1D2 | `d2_c08` S1.ozun yungul D5 | Tanış personaj sual verir | `d2_c08` | eyni | dəyişmir |
| U1D3 | `d3_c02` R1.kime yungul D5 | Kiçik real problem | `d3_c02` | eyni | dəyişmir |
| U1D4 | `d4_c02` R1.kime sahne D4 | Tanış personajla çat | `d4_c02` | eyni | dəyişmir (pilot; pool üçün yer yoxdur, §4.3) |
| U1D5 | `d5_c02` L1.tap sahne D3 | L1.tap | `d5_c02` | eyni | **yeni tapşırıq lazımdır** |
| U1D6 | `d6_c02` L1.kime sahne D3 | Dinlə və yerləşdir | `d6_c07` S1.novbe D3 | Kiçik real problem (ofisiant arxası dönük) | gün içi |
| U1D7 | `d7_c02` L1.tap sahne D3 | L1.tap | `d7_c08` W1.cavab D3 | Lamirin anlaşılmaz emoji mesajı | gün içi |
| U1D8 | `d8_c03` L1.tap sahne D3 | L1.tap | `d8_c13` R1.hara D4 | Tanış personajla çat (Lamirin ziyafət şəkli) | gün içi |
| U2D1 | `u2d1a_c03` S1.novbe sahne D4 | Yad adamla danışıq | eyni | eyni | dəyişmir |
| U2D2 | `u2d2_c03` L1.tap sahne D3 | L1.tap | eyni | eyni | **yeni tapşırıq lazımdır** (`u2d2_c04` R8 yaradır) |
| U2D3 | `u2d3a_c02` W1.cavab yungul D2 | Çat | eyni | eyni | dəyişmir |
| U2D4 | `u2d4_c07` W1.sesli yungul D5 | Qısa səsli mesaj | eyni | eyni | dəyişmir |
| U2D5 | `u2d5_c03` R1.hara sekilsiz D1 | Çat / oxu | eyni | eyni | dəyişmir (R13 qalır; təhlükəsiz namizəd yoxdur) |
| U2D6 | `u2d6_c03` L1.tap yungul D3 | L1.tap | `b2_d5_p3` W1.cavab D3 | Yaddaş: soyad (çat) | YENİ YER |
| U2D7 | `u2d7a_c03` R1.hara sahne D3 | Çat / oxu | eyni | eyni | dəyişmir |
| U2D8 | `u2d8_c03` L1.tap yungul D4 | L1.tap | `u2d8_c11` W1.ilk D3 | Direktora nəzakətli salam | gün içi |
| U3D1 | `u3d1_c03` L1.tap yungul D4 | L1.tap | `u3d1_c14` S1.cavab D4 | Klubda tanış səninlə danışır | gün içi |
| U3D2 | `u3d2a_c03` L1.tap yungul D5 | L1.tap | `u3d2a_c15` W1.cavab D4 | Çat: yeni üzv yazır | gün içi (A/C ziddiyyətini həll edir: nə L1.tap, nə ən çətin S2) |
| U3D3 | `u3d3a_c03` L1.tap yungul D3 | L1.tap | eyni | eyni | **yeni tapşırıq lazımdır** (`c15` önə gəlsə R14 qayıdır) |
| U3D4 | `u3d4_c03` L1.tap sahne D2 | L1.tap | `b3_d3_p1` S1.cavab D3 | Əvvəlki gündən: pasport nəzarəti | YENİ YER |
| U3D5 | `u3d5a_c03` L1.tap sahne D2 | L1.tap | `u3d5a_c05` R1.kime D6 | Çat | A (pool üçün yer yoxdur, §4.3) |
| U3D6 | `u3d6_c03` L1.tap yungul D5 | L1.tap | `b3_d5_p2` W1.sesli D3 | Səsli mesaj (yaddaş) | YENİ YER |
| U3D7 | `u3d7_c03` L1.tap yungul D5 | L1.tap | `b3_d6_p1` W1.cavab D4 | Çat: səyahət qrupu (yaddaş) | YENİ YER |
| U3D8 | `u3d8_c03` L1.tap sahne D1 | L1.tap | `u3d8_c07` W1.sekil D4 | Rəfiqənin şəklini göndər | gün içi |
| U4D1 | `u4d1_c03` L1.tap sahne D2 | L1.tap | `b3_d8_p2` W1.sekil D4 | Dünən: Aysel ilə şəkil (U4D1-də Aysel yenə var) | YENİ YER |
| U4D2 | `u4d2a_c03` L1.tap sahne D4 | L1.tap | `b4_d1_p1` S1.basla D4 | Dünən: Ayseli müəllimə tanış et | YENİ YER |
| U4D3 | `u4d3_c03` L1.kime sahne D3 | Dinlə və yerləşdir | `b4_d2_p3` W1.sekil D2 | Tessaya ailə şəkli (yaddaş) | YENİ YER |
| U4D4 | `u4d4_c03` R1.hara sahne D5 | Çat / oxu | eyni | eyni | dəyişmir |
| U4D5 | `u4d5_c03` R1.kime sahne **D8** | Tanış personajla çat | `b4_d4_p2` S1.cavab D3 | Yoldaş şəkildəki qızı soruşur (yaddaş) | YENİ YER (ən çətin açılış yumşalır) |
| U4D6 | `u4d6_c03` R1.kime sahne D6 | Tanış personajla çat | `u4d6_c16` L1.ferq D2 | Ad günü: yaşı eşit (asan giriş) | gün içi |
| U4D7 | `u4d7_c03` L1.tap sahne D3 | L1.tap | `u4d7_c15` S1.cavab D3 | Qonşu albomdakı ananı soruşur | gün içi |
| U4D8 | `u4d8_c03` L1.tap sahne D3 | L1.tap | `u4d8_c06` R1.kime D5 | Kiçik problem: albomda yazılar düşüb | gün içi |
| U5D1 | `u5d1_c03` L1.tap sahne D3 | L1.tap | `b4_d8_p1` S1.cavab D5 | Video zəngdə bacın (yaddaş) | YENİ YER |
| U5D2 | `u5d2_c03` L1.tap sahne D4 | Kiçik problem | `b5_d1_p3` W1.ilk D2 | Lamirin otaq şəkli (yaddaş) | YENİ YER |
| U5D3 | `u5d3_c02` R1.kime yungul D3 | Tanış personajla çat | eyni | eyni | dəyişmir |
| U5D4 | `u5d4_c03` L1.tap sahne D5 | Kiçik problem | `b5_d3_p1` W1.cavab D3 | Tessa açarını tapmır (yaddaş) | YENİ YER |
| U5D5 | `u5d5_c03` L1.tap sahne D4 | L1.tap | `u5d5_c06` R1.hara D4 | Tessa çantasını unudub | gün içi |
| U5D6 | `u5d6_c04` S1.basla sahne D4 | Tanış personaj | eyni | eyni | dəyişmir |
| U5D7 | `u5d7_c03` L1.tap yungul D1 | Qısa səsli mesaj (Tessa) | eyni | eyni | dəyişmir (artıq səsli mesajdır) |
| U5D8 | `u5d8_c03` L1.tap sahne D3 | L1.tap | `u5d8_c10` W1.cavab D5 | Lamir idman zalından yazır | gün içi |
| U6D1 | `u6d1_c02` S1.cavab sahne D6 | Əvvəlki dərsdən situasiya | eyni | eyni | dəyişmir |
| U6D2 | `u6d2_c03` L1.tap sahne D3 | L1.tap | eyni | eyni | **yeni tapşırıq lazımdır** (`u6d2_c07` D7 — çox çətin) |
| U6D3 | `u6d3_c03` L1.tap sahne D2 | L1.tap | `b6_d2_p1` W1.cavab D4 | Lamir işdən yazır (yaddaş) | YENİ YER |
| U6D4 | `u6d4_c03` S1.basla yungul D3 | Tanış personaj | eyni | eyni | dəyişmir (artıq "əvvəlki dərsdən": bazardan qayıtdınız) |
| U6D5 | `u6d5_c02` S1.cavab yungul D4 | Yad adamla danışıq | `u6d5_c03` W1.ilk D5 | Kafenin çatında sifariş | gün içi (U6D6 ilə R8-i açır) |
| U6D6 | `u6d6_c02` S1.cavab sahne D4 | Tanış personaj | eyni | eyni | dəyişmir |
| U6D7 | `u6d7_c02` W1.cavab yungul D5 | Tanış personajla çat | eyni | eyni | dəyişmir |
| U6D8 | `u6d8_c03` L1.hazirla sahne D3 | Dinlə və yerləşdir | eyni | eyni | dəyişmir |

Cəmi: 13 gün içi, 12 YENİ YER, 23 dəyişmir (onlardan 4-ü "yeni tapşırıq lazımdır").

### 4.3 Necə seçildi və nə yoxlandı

- **Namizəd axtarışı** (`a_edges_search.cjs`): hər günün 1-ci hissəsindəki hər tapşırığı birinci tapşırığın yerinə qoydum və `check-taught`-u işlətdim. Çox günlərdə **heç bir namizəd keçmir**: birinci tapşırıq adətən ilk Yeni söz kartının məşqidir, qalanları sonrakı kartlara ehtiyac duyur. Ona görə "gün içi" seçimi az idi.
- **Seçim qaydası:** (1) `check-taught` keçsin; (2) `L1.tap` olmasın; (3) D aşağı/orta olsun (asan giriş); (4) əvvəlki günlə eyni rejim olmasın (R8); (5) U4-dən əvvəl Tessa (`friend`) ilə açılış seçilmədi (sahibin qərarı 2); (6) heç bir yeni MƏCBURİ pozuntu.
- **Skriptin rədd etdikləri (ilk variantda):** U3D3 `c15` (R14 qayıdır), U5D8 `c07` (R15: 5 səhnə), U1D5 `d4_p1` ("Thanks!" öz kartından əvvəl), U1D5 `d4_p3` (iki "choice" dalbadal), U3D8 `c09` (iki "voice" dalbadal), U2D2 `c04`, U3D1 `c05`, U4D8 `c04` (R8 yaradırdı). Onların yerinə başqası seçildi və ya dəyişmədi.
- **Pool tapşırığı (YENİ YER) üçün şərtlər:**
  - Pool tapşırığı yalnız öz gününün sözlərini işlədir → növbəti günün əvvəlində "dünən öyrəndiyin" yaddaş yoxlaması olur. `check-taught` keçir (`a_edges_search.cjs --apply … --check`: yalnız ACE-nin 7 köhnə problemi qalır).
  - **Uzunluq:** `check-unitN` (≤14 kart) və `check-lesson-length` (hissə 8–12 ekran). U1D4 (14→15) və U3D5 (12→13) həddi keçirdi — ona görə bu ikisi siyahıdan çıxarıldı. Qalan 12-si həddədir (skript sayıb). "Üç hissə ardıcıl eyni uzunluqda olmasın" qaydası ayrıca yoxlanmalıdır.
  - **Bal:** pool kartlarının cavabı bu gün `gradeReview` ilə təkrar cədvəlinə yazılır (AGILLI SQ3). Açılışda bu **yalnız məşq** olmalıdır: bal, XP, interval dəyişmir. Sahib qərarı.
  - **Teq:** pool tapşırıqlarının B teqi yoxdur. Yoxlamada `yungul` qəbul etdim. B təsdiqləsin.
  - Ayrıca mexanizm lazımdır (sadə sıra xəritəsi kart əlavə edə bilmir, §3.2).
- **"Yeni tapşırıq lazımdır" (4 gün: U1D5, U2D2, U3D3, U6D2):** təhlükəsiz mövcud variant yoxdur. Təklif növü: **qısa yaddaş yoxlaması** — yalnız əvvəlki günlərin öyrədilmiş sözləri, mövcud səs faylları ilə. Bu, yeni məzmundur: **sahib təsdiqi** və `check-taught` lazımdır. Mən mətn yazmıram.
- **Bir oturuş fərziyyəsi:** bu təhlil günün **1-ci hissəsinin** açılışını dəyişir. Öyrənən günü yarımçıq saxlayıb 2-ci hissədən davam edərsə, o hissə öz birinci tapşırığı ilə açılır (dəyişmir). Pool yaddaş yoxlaması uzun fasilədən sonra da işləyir (əvvəlki günü xatırladır), ona görə fasilə halına uyğundur.
- **Diqqət:** təklifdən sonra açılışların 18-i yazıdır (W1). Hamısı fərqli rejimdə və heç biri ardıcıl təkrarlanmır (R8 = 1), amma "çat" hissi çoxala bilər. Sahib istəsə, bir neçə W1 pool yerinə S1 pool seçmək olar.

### 4.4 Ritm yoxlaması (açılış + yekun birlikdə, `a_diff.cjs ACEF ACEFO plan_ace`)

MƏCBURİ 0 → 0. TÖVSİYƏ 94 → 79. Azalanlar: R8 12 → 1, R9 2 → 0, R12 12 → 1, R26 7 → 4.
Yeni xəbərdarlıqlar (hamısı TÖVSİYƏ):
- R5 U4D6: `u4d6_c16, c03, c05` — 3 anlama ardıcıl (asan giriş üçün qəbul edilə bilər).
- R16 U1D6: `d6_c07` önə gələndə 4 səhnə ardıcıl.
- R18 U3D2, U3D7, U4D8: uzun səhnəsiz zolaq (U3D2, U3D7-də köhnə zolağın 1 uzanması).
- R26 U5D1: pool `b4_d8_p1` (D5) hissəni açır — C-nin düsturu ilə ən çətinlərdən sayılır.
- R27 (6), R28 (yerdəyişmə), R29 U5D4: D təxminidir və yenidən hesablanmayıb (AGILLI §2d). Pilotdan sonra baxılsın.

---

## 5. Yekunlar (48 gün)

### 5.1 Statistika (`a_edges_stats.py`)

| Yekun növü | indi | ACE | sonra |
|---|---|---|---|
| Müstəqil istehsal (danış / yaz, D ≥ 3) | 32 | 32 | **43** |
| Qısa istehsal (D ≤ 2) | 4 | 4 | 4 |
| Passiv anlama (dinlə / oxu) | **12** | 12 | **1** |
| Ekran: W1 / S1 / S2–S3 / R1 / L1 | 18 / 13 / 5 / 10 / 2 | 22 / 13 / 1 / 10 / 2 | 25 / 18 / 4 / 1 / 0 |

### 5.2 Zəif bitən günlər və düzəliş

Qayda: günün **son hissəsindəki** istehsal tapşırığı hissənin sonuna köçür. Yalnız `check-taught` keçən namizədlər (`a_edges_search.cjs`). Köçən tapşırıq söz öyrətmir və ondan sonra gələn tapşırıq yoxdur, ona görə söz sırası pozulmur.

| Gün | İndi son | Təklif son | "Bunu özüm edə bilirəm" |
|---|---|---|---|
| U2D2 | `u2d2_c14` R1.son D4 | `u2d2_c15` S1.cavab D6 | Oğlanın nömrəsini təkrar edib yoxlayırsan |
| U2D3 | `u2d3c_c12` L1.kime D2 | `u2d3c_c11` S3.budaq D6 | Adını deyib hərf-hərf yazdırırsan |
| U2D5 | `u2d5_c13` R1.kime D4 | `u2d5_c12` S3.budaq D6 | Soyadını deyib hərf-hərf deyirsən |
| U3D1 | `u3d1_c13` R1.kime D4 | `u3d1_c12` S3.baslat D6 | Tanışdan haradan olduğunu soruşursan |
| U3D3 | `u3d3b_c13` R1.kime D5 | `u3d3b_c12` S1.cavab D3 | Əməkdaşa millətini deyirsən |
| U3D4 | `u3d4_c13` R1.kime D5 | `u3d4_c10` W1.cavab D4 | Çatda tanışa cavab yazırsan |
| U3D7 | `u3d7_c13` R1.kime D6 | `u3d7_c12` W1.cavab D4 | Öz dil səviyyəni yazırsan |
| U3D8 | `u3d8_c14` R1.hara D4 | `u3d8_c13` S1.novbe D7 | Haradan olduğunu və harada yaşadığını bir cümlədə deyirsən (bölmə söhbəti) |
| U4D2 | `u4d2b_c14` R1.hara D4 | `u4d2b_c11` S1.novbe D5 | Tessaya şəklindəki qızı təqdim edirsən |
| U4D3 | `u4d3_drag` L1.kime D5 | `u4d3_c13` W1.cavab D5 | Tessaya bacın və onun əri haqqında yazırsan |
| U4D4 | `u4d4_c14` R1.son D3 | `u4d4_c09` S1.cavab D5 | Tanışın sualına qısa cavab verirsən |
| U4D1 | `u4d1_c14` R1.kime D6 | **dəyişmir** | Yeganə namizəd `u4d1_c09` idi; U4D4 ilə birlikdə "Dərs 60 və 68 eyni 3 ekranla bitir" yaradır. U4D4 seçildi, U4D1 sahibə sual (§8) |

- **U4D4 seçimi əlavə fayda verir:** ACE-də olan "Dərs 68 və Dərs 60 eyni 3 ekranla bitir" problemi də yox olur (`a_edges_search.cjs --check`).
- **Qısa istehsal (D ≤ 2) ilə bitən 4 gün saxlanır:** U1D3 (`d3_c12` İloraya cavab və sağollaşma), U1D5 (`d5_c10` qonşuya təşəkkür), U2D1 (`u2d1b_c12` Tessaya cavab), U6D3 (`u6d3_c11` İloraya meyvə seçimi). Hamısı mənalı bağlanışdır (sağollaşma, təşəkkür), sadəcə qısadır. Çətinləşdirmək məzmun işidir.
- **Qiymət (TÖVSİYƏ):** 5 yekun D6–D7-dir (R27 "hissə ən çətinlə bitməsin"). Sahibin ritmi "çətinləşmə → mənalı yekun" deyir; mən mənalı yekunu üstün tutdum. D təxmini olduğu üçün pilotda real səhv faizi ilə yoxlansın. Alternativ (D-ə görə daha yüngül): U2D3 `u2d3c_c07` (amma Tessa U2-də), U2D5 `u2d5_c17`, U3D8 `u3d8_c12`.
- **Bir oturuş fərziyyəsi:** "günün yekunu" son hissənin sonudur. Öyrənən günü iki oturuşda keçsə də, yekun yenə son hissənin sonundadır — fərziyyə lazım deyil. Amma 1-ci hissənin sonu "kiçik yekun"dur; onlara baxmadım (AGILLI R21 hər hissədə istehsalı onsuz da tələb edir).
- **Situasiya:** sona köçən tapşırıqların mətnində əvvəlki/sonrakı tapşırığa istinad yoxdur (§2.0-dakı axtarış). Səs faylları dəyişmir.

---

## 6. Hamısı birlikdə: əvvəl → sonra

| Sıra | MƏCBURİ | TÖVSİYƏ | `L1.tap` açılış | Passiv yekun | `check-taught` (tətbiq) | Əmr |
|---|---|---|---|---|---|---|
| indi | 8 | 136 | 26 | 12 | keçir | `a_rules.cjs` |
| yalnız 8 düzəliş (F) | 0 | 128 | 26 | 12 | keçir | `a_diff.cjs none F plan` |
| ACE (AGILLI) | 0 | 94 | 23 | 12 | 8 problem | `a_diff.cjs none ACE` |
| ACE + F | 0 | 94 | 23 | 12 | 8 problem | `a_diff.cjs ACE ACEF plan_ace` |
| ACE + F + açılış/yekun (gün içi) | 0 | 81 | 15 | 1 | 7 problem (hamısı A/C-dən) | `A_OE=… a_diff.cjs ACEF ACEFO plan_ace` |
| **ACE + F + açılış/yekun (hamısı)** | **0** | **79** | **5** | **1** | 7 problem (hamısı A/C-dən) | `a_diff.cjs none ACEFO plan_ace` |

---

## 7. Sahibin qərarlarına uyğunluq

- **Dərs günü bir oturuş:** açılış təklifləri 1-ci hissəyə, yekunlar son hissəyə aiddir. Fasilə ilə davam halında 2-ci hissənin açılışı dəyişmir (§4.3, §5.2).
- **Ritm:** asan giriş (açılışların çoxu D2–D4), ortada çətinləşmə, sonda müstəqil istehsal. Açılışlar 13 fərqli rejimə yayılır, ardıcıl iki gün eyni rejim yalnız 1 yerdə (U1 D3→D4, pilot dərsi).
- **Tessa U4-dən:** yeni açılış/yekun kimi U1–U3-də Tessa tapşırığı seçilmədi. Amma mövcud dərslərdə U1–U3-də Tessa var (`friend` rolu: məs. `d5_c07`, `d8_c04`, `u2d1a_c08`, `u2d1b_c11/c12`) — B-nin xəritəsinə ötürülür.
- **Səs və kanon:** yeni səs yoxdur; heç bir personaj faktı yazılmayıb.
- **Bal / XP / interval:** dəyişmir. Pool açılışları üçün "yalnız məşq" şərti sahibin qərarıdır.

---

## 8. Sahibə suallar

1. Sıra **xəritəsi (a)** ilə başlayaq, pilotdan sonra dərs fayllarına bişirək? (§3.3)
2. U3 D3: teq + yeni avatar (§3.0) əvəzinə **sıra** ilə düzəliş (§2.4) qəbuldur?
3. B: `d5_c11`, `u5d3_c24`, `u5d6_c10`, `u6d2_c05` → yungul təsdiqi.
4. Əvvəlki günün pool tapşırığını **açılışda yaddaş yoxlaması** kimi göstərmək (12 gün) — "yalnız məşq, bal yox" şərti ilə olarmı?
5. 4 gün üçün (U1D5, U2D2, U3D3, U6D2) **yeni qısa yaddaş tapşırığı** yazılsınmı? (yalnız öyrədilmiş sözlər, mövcud səs)
6. Yekunlarda mənalı, amma çətin (D6–D7) tapşırıq — yoxsa daha yüngül alternativ? (§5.2)
7. U4 D1 passiv bitir; yeganə namizəd U4 D4 ilə ziddiyyət yaradır. Hansı gün dəyişsin?
8. A/C köçürmələrinin tətbiqi qıran 7 yeri (§2.10) kim düzəltsin — A/C-yə qaytarılsın?

---

## 9. Fayllar

Yaradılıb (hamısı yeni; heç bir mövcud fayl dəyişməyib):
- `docs/ekran-v2/is/agilli/tapsiriq2/A_sira_plani.md` — bu sənəd.
- `docs/ekran-v2/is/agilli/tapsiriq2/A_sira_xeritesi.json` — 8 düzəliş (plan, plan_ace, alt, alt_ace), açılış/yekun köçürmələri, 48 günün indi / ACE / sonra cədvəli və statistika.
- `docs/ekran-v2/is/agilli/tapsiriq2/tools/a_fix_moves.json` — 8 düzəlişin köçürmə və teq siyahısı.
- `docs/ekran-v2/is/agilli/tapsiriq2/tools/a_open_end.json` — açılış (open / insert) və yekun (end) təklifləri.
- `docs/ekran-v2/is/agilli/tapsiriq2/tools/a_rules.cjs`, `a_diff.cjs`, `a_taught_moves.cjs`, `a_edges_search.cjs`, `a_strip.cjs`, `a_edges_stats.py` — §1.

Oxunub (dəyişməyib): `TAPSIRIQ_2_SAHIB_QERARLARI.md`, `AGILLI_DERS_SISTEMI.md` §2–§3, `rhythm_known.json`, `rules.json`, `A_ekran_ritmi.md` §4, `tools/e_rules.cjs`, `a_moves.py`, `c_moves.py`, `scripts/check-lesson-rhythm.cjs`, `scripts/check-taught.cjs`, `BUTUN_640_TAPSIRIQ_XERITESI.csv`, `map/out/*.json`, `B_vizual_teq.csv`, `C_metrics.json`, `src/data/designLessons.ts`, `src/data/unit*/lesson*.ts`, `regroup.ts`, `explainCards.ts`, `audioFiles.ts`, `config/voices.ts`, `store/lastOpenedStore.ts`.
