# Yeni ekranlar kataloqu

## 1. Giriş

**Məqsəd.** Duolingo tipli məşq ekranlarının hamısı dəyişir. Sonda belə ekran 0% qalır.

**Həcm. Üç hissəni dəyişməsək, 0% alınmır.**
- Dərs kartları: 640 tapşırıq.
- Pool: 159 tapşırıq (pools.ts-də 145, regroup ilə köçən 14). Pool gündəlik təkrarda və Bacarıq yoxlamasında çıxır.
- Təkrar (review) versiyaları: kartlarda 555, pool-da 159.
- `report-old-screens.cjs` indi yalnız kartları sayır. Pool və review də sayılmalıdır (kod işi 4).

**Nə qalır.**
- `word` və `teach` köhnə formatda qalır.
- `intro` və `explain` hələlik qalır.

**Necə dəyişirik.**
- Bölmə-bölmə gedirik, əvvəl Bölmə 1.
- Dərs fayllarına toxunmuruq. Override xəritəsi tapşırığı ID ilə əvəz edir. ID eyni qalır, ona görə irəliləmə və təkrar işləyir.
- Hər override iki versiya verir: əsas və təkrar. Köhnə `review` üstə birləşdirilmir, çünki `reviewTask` (src/utils/designLesson.ts:102) köhnə tipi saxlayır.
- Xal, XP, bonus, bacarıq halqası və təkrar intervalları dəyişmir.
- Hər ekran tipi əvvəl mockup olur (CHATGPT_*.md). Kodu sonra kod tapşırığı faylı ilə yazırıq (CODEX_*.md).
- Heç nə telefonda yoxlanmayıb. Bütün ölçülər təxminidir.

**Yeddi ekran.**
- Danışma: S1, S2, S3.
- Dinləmə: L1.
- Oxu: R1.
- Yazı: W1, W2.

**Birləşənlər və çıxanlar.**
- Pilotlar bu ekranlara keçir:
  - Situasiya → S1.
  - G1 → S2.
  - C2 → W2.
  - G3 → L1 ("Son qərar" rejimi).
- Digər birləşmələr: C1 → S3, C3 → R1, DW3 (sənəd) → W1.
- **"Canlı söhbət"** (LiveChat.tsx, match `mode:'reply'`):
  - Hər növbədə variant seçilir, ona görə Duolingo tipli sayılır.
  - Tapşırıq kimi çıxır.
  - Onun balon görünüşü S3, W1 və R1-də yenidən istifadə olunur.
- **"Zəng"** (`callKind`): L1-in bir görünüşü kimi qalır. Variantlar L1 qaydasına tabedir, cümlə olmur.
- **"Dinlə və təkrarla"** tapşırıq kimi çıxır. Tələffüz "TƏLƏFFÜZÜ DİNLƏ" blokunda və teach kartında qalır.
- Sonraya qalır: G2 "Mənim sifarişim".

**Bütün ekranlar üçün qaydalar.**
1. Yalnız Expo Go. Yeni native modul yoxdur.
2. **Ekran ölçüsü (360x640).**
   - Scroll yoxdur.
   - Status zolağı (24) və naviqasiya zolağı (48) çıxandan sonra ≈568 pt qalır.
   - Hər sxem ≤540 pt hədəfləyir. Buraya cavabdan sonrakı hal da daxildir.
3. **Situasiya mətni.**
   - Ən çox 2–3 qısa sətirdir.
   - Cavabın məzmununu vermir (qayda 21).
   - Məqsəd funksiyanı deyir, məzmunu demir.
4. **Bacarıq qeydi.**
   - Bir tapşırıq = bir nəticə = bir bacarıq.
   - Override ekranın bacarığını verir. `skillOf` onu oxuyur (kod işi 2).
5. **Kanal qaydası.**
   - Üz-üzə danışırsan (S). Mesajda yazırsan (W). Başqalarının söhbətini dinləyirsən (L) və ya oxuyursan (R).
   - Kanal dəyişirsə, situasiya yenidən yazılır. Bu, xəritədə ayrıca deyilir.
6. Narıncı rəng irəli və ya qismən deməkdir. Yaşıl və qırmızı yalnız cavabdan sonra çıxır.
7. **İngiliscə və səslər.**
   - Öyrədilməmiş ingiliscə yoxdur: distraktorda, qaralamada və reaksiyada da.
   - Hər yeni ingilis sətri səslənir.
   - Səslər: narrator, girl ({G}, İlora), boy ({B}, Lamir), friend ({F}, Tessa, Bölmə 4-dən), strangerF, strangerM, mascot.
8. **Personajlar.**
   - Birdəfəlik tanış "Yeni tanış"dır (yerli və ya əcnəbi; məsələn, Aysel).
   - Azərbaycanca mətndə yad ad olmur. Səsin içində ad ola bilər.
   - Dost sənin adını bilir. Adını yalnız Yeni tanış soruşur.
9. Bakıdan başqa Azərbaycan şəhəri yoxdur.
10. **Qadağandır.**
    - Tərcümə seçimi.
    - 3 variantdan bir boşluq.
    - Söz kafelləri.
    - Cüt uyğunlaşdırma. Gizli forması da olmaz: hər elementə başqa ikon qoymaq.
    - Ayrıca təkrar.
    - L1 və R1-də variant heç vaxt cümlə və ya tərcümə deyil.
11. **Sərbəst tapşırıq (qayda 21).**
    - Fakt üç yolla gəlir: öyrənən qapalı siyahıdan özü seçir, fakt şəkildən və ya əşyadan gəlir, ya da tərəf-müqabil deyir.
    - Hər dərsdə ən azı 2 sərbəst tapşırıq var (S1, S2, S3, W1).
    - Zidd variantlar yazılır. `kind:'be'` saxlanır.
    - İpucu cavabı vermir. "İlk söz" yalnız cavab 3+ sözdürsə verilir.
12. **Təzə söz (qayda 14, Bölmə 5–6).**
    - `teachCard` tapşırığında söz eşidilməzdən və deyilməzdən əvvəl ekranda ingiliscə görünür: balonda, menyuda, etiketdə və ya kartda. Söz işıqlanır və mənası verilir.
    - W2 heç vaxt teachCard daşımır.
    - L1-də söz görünən kartda olur, transkript isə gizli qalır.
    - Kod işi: FreshWord işıqlandırması yeni ekranların mətnlərində işləməlidir.
13. **Növ müxtəlifliyi.**
    - Eyni ekran ardıcıl gəlmir. İstisna bir söhbətin növbələridir (BIRTALK qayda 8).
    - "≥5 növ" və "bir ekran ≤30%" plan qaydasıdır. Bunu yoxlayan skript hələ yoxdur (sual 7).

**Nitq faktı (kodda yoxlanıb).**
- `src/utils/cloudSpeech.ts` səsi proxy-yə yalnız üç şərtlə göndərir:
  - `EXPO_PUBLIC_SPEECH_PROXY_URL` var;
  - Supabase sessiyası var;
  - yazı 0,3–20,5 saniyədir.
- Başqa halda nəticə "Yoxlanmadı" olur. Bu, səhv deyil: düz forma göstərilir və səslənir.
- Ona görə hər danışma ekranında "Yazaraq cavab ver" tam yoldur.
- Yazılı cavab Yazı kimi yazılır (`TaskRecord.written`, DesignLesson.tsx:1580).
- Proxy telefonda hələ yoxlanmayıb.

## 2. Kataloq

| id | ad | bacarıq | öyrənən nə edir | qiymətləndirmə | Duolingo-dan fərq |
|---|---|---|---|---|---|
| S1 | Situasiya cavabı | Danışma (yazsa — Yazı) | Üz-üzə səhnəyə səslə cavab verir və ya ilk özü danışır. Faktı özü seçir və ya şəkildən götürür. | Funksiya və dil hissələrlə. Hissə çatmırsa — "Bir hissə qaldı!". | Seçim yoxdur, cavab sərbəstdir. Tərəf-müqabil reaksiya verir. |
| S2 | Söhbəti sən başlat | Danışma (sual) | Sual verir, cavabı mətnsiz dinləyir, cavaba görə ≥3 kartdan birini seçir. | Sual qiymətləndirilir. Kart addımı məşqdir. | İnformasiya boşluğu: cavabı eşitməsən, işi görə bilmirsən. |
| S3 | Mini dialoq | Danışma (yazsa — Yazı) | 2 növbə (ən çox 3) danışır. Aralarda tərəf-müqabil cavab verir. | Hər növbə hissələrlə. Düz — iki növbə də ilk cəhddə düz olanda. | Canlı ardıcıl söhbətdir, balonları sıraya düzmək yox. |
| L1 | Dinlə və et | Dinləmə | Mətnsiz dinləyir və real iş görür: alt çoxluq seçir, yer tapır, son qərarı tutur, qeyd edir. | Deterministik. Mətn cavabdan sonra açılır. | Variant adam, əşya, yer, rəqəmdir, cümlə və tərcümə yox. Hər elementə ayrı kart yoxdur. |
| R1 | Oxu və et | Oxu | Real əşyanı oxuyur (qrup çatı, kontaktlar, lövhə, menyu) və bir hərəkəti uyğun gələnlərə edir. | Deterministik. Təxmin ≤1/6. | Tərcümə və boşluq yoxdur. Oxuyub iş görürsən. |
| W1 | Mesaja cavab | Yazı | Mesaja, səsli mesaja, şəklə və ya formaya özü yazır. | Funksiya və dil hissələrlə. `autoCorrect` bağlıdır. | Söz kafelləri və söz zolağı yoxdur, yazı sərbəstdir. |
| W2 | Səhvi tap | Yazı | Personajın qaralamasındakı bir səhvi özü düzəldir və göndərir. | Bütün mətn yoxlanır. Qaralamanın özü heç vaxt qəbul olunmur. | Toxunub seçmək yoxdur. Səhvi özün tapıb yazırsan. |

## 3. Ekran kartları

### S1 — Situasiya cavabı

**Bacarıq:** Danışma. Yazaraq cavab Yazı kimi qeyd olunur.
**Əsas:** Situasiya pilotu (u6d4_c08). İndi bütün üz-üzə cavablara açılır.

**İki giriş.**
- **Tərəf-müqabil başlayır:** səs və balon gəlir, sən cavab verirsən.
- **Sən başlayırsan (`lead:'me'`):** hadisə görünür (biri gəlir, gedir, zəng başlayır), heç kim danışmır. İlk sözü sən deyirsən.

**Fakt mənbəyi (qayda 21). Hər S1-də bunlardan biri olur.**
- **(a) Sərbəst seçim qapalı siyahıdan:** fine / OK / not great; öz adın; şəkillərdən peşə.
- **(b) Görünən şəkil və ya əşya:** bayraq, menyu lövhəsi, bilet, dolab açarı.
- **(c) Tərəf-müqabilin sualı və ya sözü.**
- **Situasiya mətni:**
  - Azərbaycanca mətn məzmunu demir. "Kafedə çay istəyirsən" olmaz. "Kafedəsən. Ofisiant gəlir." olar, şəkildə menyu görünür.
  - Zidd variant yazılır: şəkildə çay var, öyrənən "Coffee…" deyir → "Başqa şey istədin".

**Addımlar.**
1. Situasiya (1–2 sətir) və məqsəd (1–2 hissə nöqtəsi).
2. Tərəf-müqabil danışır və ya hadisə görünür.
3. Mikrofonu basıb deyirsən. Və ya "Yazaraq cavab ver".
4. Nəticə gəlir.
5. Cavab düz və ya qismən olanda tərəf-müqabil 350 ms sonra reaksiya verir.

**Qiymətləndirmə.**
- **Düz:** bütün hissələr var, dil düzdür.
- **Qismən:** nümunədən sonra düz (Köməklə, HELP_LEVEL 4).
- **Natamam:**
  - Bir hissə yoxdursa, narıncı "Bir hissə qaldı!" çıxır.
  - Növbəti cavab birinciyə birləşir (`joinSituation`).
  - "Davam et" basılsa — səhv.
- **Səhv:**
  - Dil səhvi və ya zidd fakt. Qırmızı "Bir daha baxaq" çıxır.
  - Bir məşq cəhdi var, amma nəticəni dəyişmir.
- **Yoxlanmadı:** nitq yoxlanmayıb. Səhv sayılmır. Nümunə göstərilir və səslənir.

**Kömək pillələri.**
1. İpucu. Funksiyanı xatırladır, ingiliscə vermir.
2. "İlk söz". Yalnız cavab 3+ sözdürsə və ilk söz öyrənənin öz seçimi deyilsə.
3. Nümunələr: "Bunlar nümunədir. Birini de və ya öz cavabını ver." → Köməklə.
- Yazıya keçmək Kömək sayılmır.

**360x640 sxemi (təxmini pt).**
1. Başlıq: irəliləmə və bağla — 44
2. Situasiya və məqsəd — 60
3. Səhnə şəkli — 150
4. Tərəf-müqabil balonu və ▶ — 56
5. Nəticə və ya "Bir hissə qaldı!" yeri — 48
6. Mikrofon — 88
7. "Yazaraq cavab ver" · "Kömək" — 40
- Cəmi ≈486.
- Cavabdan sonra nəticə paneli (≤128) mikrofonun yerinə gəlir.
- Yazı rejimində şəkil gizlənir: 44 + 60 + 56 + 48 + klaviatura ~290 = 498.

**Yeni səs və şəkil.**
- Reaksiya və nümunələr mövcud səslərdən götürülür. Yoxdursa, yeni sətir yazılır.
- Hadisə şəkli yalnız mövcud şəkillərdən götürülür (d1: video-start, video-end, boy-leaving, cafe-door-scene; d8: party-door, party-meet, …; scenes/). Kodla çəkilmiş adam olmaz.

**Bölmə 1 nümunələri (hamısında 0 yeni səs).**
- **d4_c10:**
  - Situasiya: "Kursda {G} səni görür." Məqsəd: "Halını de, onu da soruş."
  - {G}: "Hi! How are you?" (girl, var).
  - Öyrənən halını özü seçir: fine, OK və ya not great. Hamısı düzdür.
  - Yalnız "I'm fine, thanks." desə → "Bir hissə qaldı!". Sonra "And you?" birləşir → düz.
  - Reaksiya: {G} "I'm fine, thanks!" (girl, var).
  - Nümunələr: "I'm fine, thanks. And you?" (narrator) və "I'm OK. And you?" (narrator, strangerF).
- **d1_c11a / d1_c11b (`lead:'me'`), bir görüşün başı və sonu:**
  - c11a: "Videozəng başlayır. {G} ekrandadır." Şəkil video-start. Öyrənən "Hi!" və ya "Hello!" deyir. Reaksiya: {G} "Hello!" (girl, var).
  - c11b: "Zəng bitir." Şəkil video-end. Öyrənən "Bye!" və ya "Goodbye!" deyir. Reaksiya: {G} "Bye!" (girl, var).
  - Hər iki şəkil mövcuddur.
- **d5_c08 (qayda 21 düzəlişi):**
  - Situasiya: "Kafedəsən. Ofisiant gəlir." Şəkildə menyu lövhəsində çay var. `lead:'me'`.
  - Düz cavab: "Tea, please."
  - Yalnız "Tea." desə → "Bir hissə qaldı!" (nəzakət hissəsi).
  - Nümunə: strangerF "Tea, please." (var). Reaksiya: çay gəlir, səs yoxdur.
  - **Yeni iş (şəkil):** menyu lövhəsi və "çay gəlir" animasiyası hazır deyil. Lövhə kodla `afternoon-3d.webp` üstündə çəkilir, animasiya kodla edilir. Bu, yuxarıdakı "yalnız mövcud şəkillər" qaydasına istisnadır.

**Bölmə 3–6 fakt mənbəyi.**
- u3d5a_c08: videozəngdə bayraq görünür.
- u4d8_c14: adamı və peşəni şəkillərdən özün seçirsən.
- u6d5_c03: menyuda "sandwich" işıqlanır (təzə söz), yeməyi özün seçirsən.

**Risklər.**
- Nitq tez-tez "Yoxlanmadı" olsa, danışma payı yalnız kağız üzərində qalır.
- Açıq cavab üçün yoxlayıcı geniş olmalıdır (fine / OK / not great).
- Pilot veb yoxlamada 39 pt artıq ölçülüb. Telefonda ölçülməyib.

### S2 — Söhbəti sən başlat

**Bacarıq:** Danışma (sual). Kart addımı məşqdir, nəticəyə yazılmır (sual 2).
**Əsas:** G1 pilotu (u6d2_c07). Kart ən azı 3-dür, heç vaxt 2 deyil.
**Nə vaxt:** yalnız tərəf-müqabilin cavabı informasiya daşıyanda (ad, hal, nömrə, yer, əşya).

**Addımlar.**
1. Situasiya: kimə və nə üçün soruşursan. Qayda lazımdırsa, burada deyilir.
2. Sualı deyirsən və ya yazırsan.
3. Tərəf-müqabil cavab verir. Mətn gizlidir, yalnız ▶ var.
4. Cavaba görə iş görürsən: ≥3 kart, klaviatura və ya xəritə.
5. Kart düz olanda reaksiya gəlir.

**Təzə söz.**
- Kartlar əvvəldən görünür, ingiliscə etiketlə və işıqla.
- Siyahı: u5d1_c07 key, u5d1_c23 cup, u5d1_c24 book, u5d3_c02 table, u5d3_c25 bed, u5d4_c05 shoes, u5d5_c25 brown.

**Qiymətləndirmə (sual).**
- **Düz:** sual düzdür.
- **Qismən:** nümunədən sonra düz (Köməklə).
- **Natamam:** məqsədin bir hissəsi yoxdur (məsələn, salam + sual) → "Bir hissə qaldı!".
- **Səhv:**
  - Dil səhvi → "Bir daha baxaq".
  - Başqa şey soruşulub → "Başqa şeyi soruşdun". Tərəf-müqabil o suala cavab verir.
- **Yoxlanmadı:** səhv deyil. Tərəf-müqabil yenə cavab verir, kart addımı davam edir.
- **Kart addımı:** səhv kart seçilsə, bir dəfə "Yenidən dinlə" çıxır.

**Kömək pillələri.**
- **Sual:** ipucu → "İlk söz" → nümunə (Köməklə).
- **Kart:**
  - Yenidən dinləmək pulsuzdur.
  - Səssiz telefon üçün "Mətni göstər" düyməsi var. Köməklə sayılırmı — sual 2.

**360x640 sxemi.**
1. Başlıq — 44
2. Situasiya və məqsəd — 56
3. Səhnə və tərəf-müqabil — 120
4. Cavab balonu (mətn gizli) və ▶ — 48
5. Mikrofon bloku; sualdan sonra onun yerinə 3 kart gəlir — 176
6. "Yazaraq cavab ver" · "Kömək" — 40
- Cəmi ≈484.

**Yeni səs və şəkil.**
- Cavab, reaksiya və nümunə mövcud səslərdən götürülür.
- Kartlar ikon və ya stikerdir. Şəkil cavabı verməməlidir.

**Bölmə 1 nümunələri (0 yeni səs).**
- **d3_c10:**
  - Situasiya: "Kurs ziyafəti. Yeni tanış gəlir. Ona ad stikeri lazımdır." Məqsəd: "Adını soruş."
  - Yeni tanış: "Hi!" (strangerF, var).
  - Öyrənən: "What's your name?" Nümunə: narrator (var).
  - Yeni tanış, mətn gizli: "My name is Aysel." (strangerF, var).
  - Stikerlər: ANNA / AYSEL / NORA. Düz: AYSEL.
  - Reaksiya: "Nice to meet you!" (strangerF, var).
  - Nora D3-də əvvəlcə görünür (c13), amma burada düz cavab deyil. Cavab dinləmədən bilinmir.
- **d4_c11:**
  - Situasiya: "{B} gəlir. Halı yaxşıdırsa — futbola çağır. Yaxşı deyilsə — çay ver."
  - Öyrənən: "Hi! How are you?" Nümunə: narrator (var).
  - Əsas versiyada {B} gizli mətnlə deyir: "I'm fine, thanks." (boy, var). Kartlar: çay / top / əl yelləmək. Düz: top.
  - Təkrar versiyasında {B}: "I'm not great." (boy, var). Düz: çay.
  - Reaksiya: {B} "Thanks!" (boy, var).

**Risklər.**
- Kart addımı yazılmırsa, dinləmə işi heç yerdə sayılmır (sual 2).
- 3 kartda təxmin 1/3-dir. Kart şəkildən tapılmamalıdır.
- Mövcud G1 mockup-unda 2 kart var. 3-ə yenilənməlidir.

### S3 — Mini dialoq

**Bacarıq:** Danışma. Bir növbə yazılsa, bütün tapşırıq Yazı kimi qeyd olunur (sual 3).
**Əsas:**
- "Söhbəti sırala" tapşırıqları. Şərt: söhbət üz-üzədir və öyrənənin 2 replikası var.
- Üz-üzə "Söhbət" tapşırıqları.
- C1 buraya qoşulur.
**Həcm:** 2 növbə, ən çox 3. Dərsdə ən çox 1.

**Addımlar.**
1. Situasiya (1–2 sətir).
2. Tərəf-müqabil danışır.
3. Növbə 1: deyirsən və ya yazırsan.
4. Tərəf-müqabil cavab verir.
5. Növbə 2: deyirsən.
6. Son reaksiya gəlir.
- Köhnə balonlar yığılır. Ekranda son 2 balon görünür.
- Təmir variantı da var: tərəf-müqabil çox sürətli danışır, sən yavaş danışmasını və ya təkrarını istəyirsən.

**Qiymətləndirmə.**
- **Hissələr:** hər növbənin öz hissələri var. Tərəf-müqabil iki şey deyibsə, ikisinə də cavab lazımdır. Məsələn, "Nice to meet you!" → "You too!" hissədir.
- **Düz:** hər iki növbə ilk cəhddə düzdür.
- **Qismən:** bir növbədə Kömək və ya ikinci cəhd olub.
- **Natamam:** növbədə hissə yoxdur → o növbə üçün "Bir hissə qaldı!".
- **Səhv:** növbə səhvdir → "Bir daha baxaq". Bir məşq cəhdi var, dialoq davam edir.
- **Yoxlanmadı:**
  - Növbə səhv sayılmır. Düz forma göstərilir, dialoq davam edir.
  - Hər iki növbə yoxlanmayıbsa, nəticə "Yoxlanmadı" olur.

**Kömək pillələri.** Hər növbədə: ipucu → "İlk söz" → nümunə. İstənilən Kömək nəticəni "Köməklə" edir.

**360x640 sxemi.**
1. Başlıq — 44
2. Situasiya — 48
3. Dialoq sahəsi (son 2 balon) — 200
4. "Növbə 1/2" — 24
5. Nəticə yeri — 48
6. Mikrofon — 88
7. "Yazaraq cavab ver" · "Kömək" — 40
- Cəmi ≈492.

**Yeni səs və şəkil.** Bölmə 1: 0 yeni səs. Şəkil lazım deyil.

**Bölmə 1 nümunələri.**
- **d7_c09 (təmir):**
  - Situasiya: "Fasilədə {B} çox sürətli danışır."
  - {B}: "Hellohowareyou?" (boy, var).
  - Növbə 1: "Sorry? More slowly, please." Nümunə: boy, girl, narrator (var). "Sorry?" istəyə bağlıdır.
  - {B}: "How are you?" (boy, var).
  - Növbə 2: halını deyirsən. Nümunə: "I'm fine, thanks. And you?" (narrator, var).
  - Son reaksiya: {B} "I'm fine, thanks." (boy, var).
- **d8_c08 (ziyafət):**
  - Köhnə variantda {G} sənin adını soruşurdu. Bu düzəlir: soruşan Yeni tanışdır.
  - Yeni tanış: "Hi! What's your name?" (strangerM, var).
  - Növbə 1: adını deyirsən.
  - Yeni tanış: "Nice to meet you!" və "How are you?" (strangerM, iki mövcud klip ardıcıl).
  - Növbə 2 iki hissədir: "You too!" və halın. "And you?" istəyə bağlıdır. "You too" yoxdursa → "Bir hissə qaldı!".
  - Son reaksiya: "I'm fine, thanks." (strangerM, var).
  - Yeni səs: 0.

**Risklər.**
- Balonların yığılması mockup-da yoxlanmalıdır.
- İki "Yoxlanmadı" ardıcıl gələ bilər.
- Nitqlə 2 növbə uzun çəkir.

### L1 — Dinlə və et

**Bacarıq:** Dinləmə.
**Əsas:** dinləyib real iş görürsən. Mətn yalnız cavabdan sonra açılır.

**Rejimlər.** Hər elementə ayrı kart vermək ("Paylama") çıxır, çünki bu, gizli cüt uyğunlaşdırmadır.
- **Alt çoxluq ("Kimə?"):**
  - Bir hərəkət var. Onu yalnız uyğun gələnlərə edirsən: çay, palto, "+ kontakt".
  - ≥3 element olur. Təxmin ≤1/8.
- **Tək hədəf:** ≥4 yer, əşya və ya rəqəmdən birini tapırsan (səhnə, xəritə, lövhə, otaq).
- **Son qərar (G3):**
  - Danışan özünü düzəldir, sən sonuncunu tutursan.
  - Bölmə 2-də yalnız "Sorry, …" ilə: "Four, five… Sorry! Four, zero."
  - "No, …" Bölmə 2 D7b-dən olar ("No, thirty. Three, zero." u2d7b-də var).
- **Qeyd et (diktə):**
  - Eşitdiyini real əşyaya yazırsan: kontakt, qapı kodu, taksi nömrəsi.
  - Nəticə görünür: qapı açılır, kontakt yadda qalır.
  - Əlavə qərar (özünü düzəltmə və ya "iki əşyadan hansı sənindir") təkrar versiyasında həmişə olur. Əsas versiyada yeni səs tələb edirsə, olmaya bilər (sual 7).
- **Hərəkət kartı:**
  - Eşitdiyinə cavab olaraq hərəkət seçirsən. ≥3 kart, söz yoxdur.
  - Ən zəif rejimdir ("düz şəkli seç"ə yaxındır). **Yalnız d1_c03-də** adı ilə istisnadır. Başqa yerdə işlənmir.
- **"Zəng" görünüşü** istənilən rejimlə birləşə bilər.

**Addımlar.**
1. Situasiya (1–2 sətir).
2. ▶ dinlə. Təkrar dinləmə pulsuzdur.
3. Qərar verirsən.
4. "Yoxla" basırsan.
5. Nəticə gəlir. Mətn açılır, hər sətrin ▶-i var.

**Qaydalar.**
- Variantlar adam, əşya, yer, ikon və ya rəqəmdir.
- Dərsdə ən çox 1 "etiket sürüklə".
- Təzə söz görünən kartda və ya menyuda durur, transkript gizli qalır (u6d5_c08: salad menyudadır).

**Qiymətləndirmə.** Deterministik (`gradeDrag`, `gradeSheet`, `gradeProfile`).
- **Düz:** bütün qərarlar düzdür, Köməksiz.
- **Qismən:** düzdür, amma Köməklə.
- **Natamam:** olmur. Bütün qərarlar verilməyincə "Yoxla" bağlıdır.
- **Səhv:** ən azı bir qərar səhvdir. Düz cavab və mətn göstərilir.
- **Yoxlanmadı:** olmur.

**Kömək pillələri.**
1. Təkrar dinləmə. Pulsuzdur, Kömək sayılmır.
2. İpucu.
3. Bir səhv variant çıxır → Köməklə.
4. "Mətni göstər" → Köməklə.

**360x640 sxemi.**
1. Başlıq — 44
2. Situasiya — 48
3. Böyük ▶ və "yavaş" — 64
4. Səhnə: adamlar və ya yerlər, hədəflər — 210
5. Kart və ya hərəkət sırası — 72
6. "Yoxla" — 52
- Cəmi ≈490.
- Cavabdan sonra alt panel (≤200) səhnənin üstünə çıxır: ən çox 3 sətir ▶ ilə və nəticə.

**Yeni səs və şəkil.**
- Portretlər var: assets/characters/girl.webp, boy.webp və friend.webp (Avatar, TaskScreens.tsx:25-38).
- Yalnız Yeni tanışın portreti yoxdur, hələ neytral SVG dairədir (sual 13).
- Kartlar ikondur.
- "Son qərar"da özünü düzəltmə sətri yeni səsdir.

**Bölmə 1 nümunələri (0 yeni səs).**
- **d4_c05 (alt çoxluq):**
  - Situasiya: "Fasilədə çay paylayırsan. Çay yalnız halı yaxşı olmayana."
  - Səslər:
    - {B}: "I'm fine, thanks." (boy, var).
    - {G}: "I'm fine, thanks!" (girl, var).
    - Yeni tanış: "I'm not great." (strangerF, var).
  - Düz: yalnız Yeni tanış. Təxmin 1/8.
  - Yalnız c05-dən əvvəl öyrədilən cümlələr işlənir. "I'm OK" d4_c04b-də öyrədilib; burada işlənmir, çünki 3 cümlə kifayətdir.
- **d8_c06 (alt çoxluq):**
  - Situasiya: "Ziyafətin qapısındasan. Gedənə paltosunu ver."
  - Səslər:
    - Yeni tanış: "Hi!" (strangerF, var).
    - {B}: "Bye!" (boy, var).
    - {G}: "Goodbye!" (girl, var).
  - Düz: {B} və {G}. Təxmin 1/8.
  - Köhnə d1_c03 variantı buraya köçür, çünki D1-in 3-cü kartında "Bye" hələ öyrədilməyib.
- **d1_c03 (hərəkət kartı, ən zəif yer):**
  - Situasiya: "Kafedəsən. {G} sənə nəsə deyir." (Hadisə cavabı vermir: gəlir, ya gedir, deyilmir.)
  - {G}: "Hi!" (girl, var).
  - Kartlar: əl yellə / paltosunu ver / hesabı ver. Düz: əl yellə. Təxmin 1/3.
  - Yalnız Hello və Hi öyrədilib. Ona görə distraktorlar dil deyil, hərəkətdir.
- **Qeyd et (Bölmə 2):**
  - u2d1a_c07: qapı kodu "Four, zero, one." (strangerF, var). Kodu yazırsan, qapı açılır.
  - Təkrar versiyasında özünü düzəltmə əlavə olunur. Bu, yeni sətirdir.
  - u2d3a_c06: "M, T, V." (strangerF, var). Taksi nömrələri MTV / NTV / MTB / MDV-dir, düz taksini seçirsən.

**Risklər.**
- Mətn gizlidir, səssiz telefonda çətindir.
- "Qeyd et" yenə də "eşitdiyini yaz"a yaxındır. Nəticə məcburidir; əlavə qərar təkrar versiyasında məcburidir (sual 7).
- Bölmə 2 əlifba hissələrində L1 çoxdur (sual 7).

### R1 — Oxu və et

**Bacarıq:** Oxu.
**Əsas:** real əşya: qrup çatı, kontaktlar, kilid ekranı, qeyd, nişan, menyu, çek, lövhə. C3 buraya qoşulur.

**Rejimlər.** Hər elementə ayrı ikon qoymaq olmaz.
- **Kimə? (alt çoxluq):** bir hərəkəti ("+ kontakt", "✓", "çay") yalnız uyğun gələnlərə edirsən.
- **Hara / hansı?:** ≥6 hədəfdən birini tapırsan (lövhə, xəritə, menyu). Və ya ≥4 hədəfdən 2 qərar verirsən.
- **Son vəziyyət:** fikir dəyişən yazışmanı oxuyursan və son vəziyyəti qurursan (saat, yer, sifariş).
- **Cavabsız qalan:** qrup çatında cavabsız qalan sualları tapıb "✎" ilə işarələyirsən (alt çoxluq).

**Çevirmə reseptləri.**
- "Kim nə dedi?" → Kimə?
- "Söhbəti sırala" (öyrənənin replikası yoxdur) → Son vəziyyət və ya Cavabsız qalan.
- "Cavab cütü", "Mesajlara cavab" → Cavabsız qalan.
- "Sözü tamamla":
  - Boşluq yoxdur. Cümlə əşyanın içində bütöv oxunur.
  - Hərəkət mənanı dəyişən sözə bağlıdır: rəqəm, Mr/Ms, he/she, his/her, my/your, not/don't, ölkə/millət, here, double, at.
  - Mənasız hədəflər (am, is, a, an, in, from, the) W1 və ya W2-yə gedir.
  - Bölmə 1-də cümlənin bütövü oxunur (d2_c04: kontaktlar).
- "Söhbəti tamamla" (üçüncü şəxs) → başqalarının çatı və hərəkət. Məsələn, şarj cihazı: {G} kimə gedir?

**Addımlar.**
1. Situasiya (1–2 sətir).
2. Əşyanı oxuyursan. Cavabdan əvvəl səs yoxdur.
3. Hərəkət edirsən.
4. "Yoxla" basırsan.
5. Nəticə gəlir. Sonra hər sətrin ▶-i açılır.

**Qiymətləndirmə.** Deterministik.
- **Düz:** bütün qərarlar düzdür, Köməksiz.
- **Qismən:** Köməklə düz.
- **Natamam:** olmur. "Yoxla" ən azı bir seçimdən sonra açılır.
- **Səhv:** ən azı bir qərar səhvdir. Düz cavab göstərilir.
- **Yoxlanmadı:** olmur.

**Kömək pillələri.**
1. İpucu.
2. Əsas sətir işıqlanır → Köməklə.

**360x640 sxemi.**
1. Başlıq — 44
2. Situasiya — 48
3. Əşya (çat, 3–4 mesaj) — 290
4. Hərəkət düymələri və hədəflər — 52
5. "Yoxla" — 52
- Cəmi ≈486.
- Cavabdan sonra nəticə paneli (≤104) düymələrin yerinə gəlir. ▶ əşyanın sətirlərindədir.

**Yeni səs və şəkil.**
- Cavabdan sonrakı səslər mövcud sətirlərdən götürülür.
- Əşya çərçivələri (çat, kontaktlar, lövhə) kodla çəkilir. Adam şəkli lazım deyil.

**Bölmə 1 nümunələri (0 yeni səs).**
- **d3_c13 (Kimə?):**
  - Situasiya: "Kursun qrup çatı. Yeni nömrələr yazıb."
  - Tapşırıq: "+ kontakt" yalnız adını deyənlərə.
  - Mesajlar:
    - "I'm Nora. Nice to meet you!" (strangerF)
    - "Hi! What's your name?" (strangerM)
    - "My name is Ali." (strangerM)
    - "Hello!" (strangerF)
  - Düz: Nora və Ali. Təxmin 1/16.
- **d2_c04 (Kimə?, cümlə bütöv oxunur):**
  - Kontakt siyahısı:
    - "Hi! I'm Anna." (strangerF)
    - "My name is Ali." (strangerM)
    - "Hello!" (strangerF)
  - Adını deyənlərin adı kontakta yazılır. Təxmin 1/8.
- **Pool d1_p2:** "Dərs bitdi. Qrup çatında gedənlərə əl yellə." Mesajlar "Bye!", "Hello!", "Goodbye!", "Hi!". Bu, D1-də Oxu payını 2-yə çatdırır.

**Risklər.**
- Uzun çat 290 pt-ə sığmaya bilər.
- Əşya zəif qurulsa, yenə seçim oyununa çevrilir.

### W1 — Mesaja cavab

**Bacarıq:** Yazı.
**Əsas:** sərbəst yazı. Söz kafelləri və söz zolağı yoxdur. `autoCorrect` bağlıdır.

**Rejimlər.**
- **Çat:** mesaja cavab yazırsan.
- **Mövzu:** iki mesaj, 2 vaxt nişanı ilə (`two`).
- **Səsli mesaja cavab:** dinləyirsən, cavab yazırsan. Köhnə "Dinlə və yaz" buraya keçir.
- **Şəkil altı yazı:** yalnız foto olanda (PhotoCard hələ yer tutucudur).
- **Sənəd:** forma və vərəq. Hər sahə `gradeTwo` ilə yoxlanır.

**Addımlar.**
1. Situasiya və məqsəd (1–2 hissə).
2. Mesaj gəlir: mətn və ya səsli.
3. Yazırsan və "Göndər" basırsan.
4. Nəticə gəlir. Tərəf-müqabil cavab verir: mövcud səsli sətir və ya emoji.

**Qiymətləndirmə.**
- **Düz:** bütün hissələr var, dil düzdür.
- **Qismən:** Köməklə düz.
- **Natamam:**
  - Hissə yoxdursa, "Bir hissə qaldı!" çıxır. Növbəti mesaj birinciyə birləşir.
  - Kod lazımdır: hissələr və birləşmə hələ yalnız `voice` üçündür (designLesson.ts:437–468, `SituationSpec` yalnız VoiceTask-dadır).
- **Səhv:** dil səhvi → "Bir daha baxaq". Bir məşq cəhdi var.
- **Yoxlanmadı:** olmur.
- Apostrof və böyük hərf qaydası mövcud yazı yoxlayıcısından götürülür.

**Kömək pillələri.**
1. İpucu.
2. "İlk söz" (cavab 3+ sözdürsə).
3. Nümunə → Köməklə.

**360x640 sxemi (klaviatura açıq).**
1. Başlıq və "Kömək" — 40
2. Situasiya və məqsəd — 52
3. Çat: son 2 balon — 104
4. Yazı sahəsi və "Göndər" — 48
5. Klaviatura (təklif zolağı ilə) — ~290
- Cəmi ≈534.

**Yeni səs və şəkil.** Bölmə 1: 0 yeni səs. Şəkil lazım deyil.

**Bölmə 1 nümunələri.**
- **d3_c09:**
  - Situasiya: "Tanımadığın nömrə yazır." Məqsəd: "Adını yaz, onun da adını soruş."
  - Mesaj: "Hi! What's your name?" (strangerF, var).
  - Düz: "I'm … . What's your name?" və ya "My name is … . What's your name?".
  - Yalnız ad yazılsa → "Bir hissə qaldı!".
  - Cavab: "I'm Nora. Nice to meet you!" (strangerF, var). Kontakt yadda qalır.
- **d5_c07 (kanal dəyişir, mesaja çevrilir):**
  - Situasiya: "Kurs yoldaşına dəftərini göndərdin. O yazır: Thank you!"
  - Düz: "You're welcome." Reaksiya emojidir.
- **d4_c06 (mənasız hədəf "am" → W1):**
  - {B} qrupda soruşur: "How are you?" Halını yazırsan.
  - Düz: "I'm fine, thanks." (`kind:'be'`).
- Yeni səs: 0.

**Risklər.**
- Yazıda hissə və birləşmə yoxdur, kod dəyişikliyi lazımdır.
- Klaviatura 290 pt-dən hündür olsa, 568-ə sığmır.

### W2 — Səhvi tap

**Bacarıq:** Yazı.
**Əsas:** C2 pilotu (u6d6_c06), yalnız "düzəlt" rejimi.

**Addımlar.**
1. Situasiya: daimi personaj ({G}, {B}; Bölmə 4-dən {F}) göndərməzdən əvvəl qaralamasını sənə göstərir.
2. Qaralamada dəqiq 1 səhv var.
3. Sahə qaralama ilə doludur. Redaktə edirsən.
4. "Göndər". Bütün mətn yoxlanır.
5. Düz sətir axırda səslənir.

**Səhv növləri.**
- **Bölmə 1 — yalnız praqmatik səhv:** düz fraza yanlış yerdədir. Məsələn, ayrılanda "Hello!", üzr yerinə "No problem!", qarışıq mesaja "Thank you!".
- **Bölmə 2-dən qrammatika:** am/is yoxdur; his/her; he/she; my/your; cəm; a/an; Mr/Ms; "I live Baku"; "I not speak".
- **"I have …" səhvi:** yalnız Bölmə 4 D5-dən, çünki "have" orada öyrədilir.
- **Bölmə 2 D7 forması:** "I twenty-five years old." → "I'm twenty-five years old."

**Qaydalar.**
- Qaralamanın özü heç vaxt qəbul olunmur.
- Səhvli ingiliscə səslənmir və səs manifestinə düşmür.
- Dərsdə ən çox 1 W2 olur.
- Qaralamada öyrədilməmiş söz olmur.
- W2 heç vaxt təzə söz (teachCard) daşımır.
- **Qaralama necə saxlanır (təklif):**
  - Qaralama ayrıca `draft` sahəsində durur və öz sərt yoxlayıcısı var.
  - Düz sətir adi `check-taught` və `check-parts`-dan keçir.
  - Qaralama düz sətir + dəqiq bir icazəli səhvə bərabər olmalıdır.
  - Bu yolla yoxlamalar zəifləmir. İstifadəçinin təsdiqi lazımdır (sual 5).

**Qiymətləndirmə.**
- **Düz:** səhv düzəlib, başqa şey pozulmayıb.
- **Qismən:** Köməklə düz.
- **Natamam:** mətn dəyişməyib. Göndərmək olmur, narıncı göstəriş çıxır.
- **Səhv:** səhv qalıb və ya yeni səhv yaranıb → "Bir daha baxaq". Bir məşq cəhdi var.
- **Yoxlanmadı:** olmur.

**Kömək pillələri.**
1. İpucu: səhvin növü ("Bu, ayrılanda deyilir?").
2. Düz nümunə → Köməklə.
- Səhvli sözü işıqlandırmaq yoxdur. Bu, tapşırığı bir boşluğu yazmağa çevirərdi.

**360x640 sxemi (klaviatura açıq).**
1. Başlıq — 40
2. Situasiya — 44
3. Personajın balonu ("Bax, düzdür?") — 48
4. Redaktə sahəsi və "Göndər" — 72
5. Klaviatura — ~290
- Cəmi ≈494.

**Yeni səs və şəkil.** Düz sətir səslənir. Bölmə 1: 0 yeni səs. Şəkil lazım deyil.

**Bölmə 1 nümunələri.**
- **d1_c09:** {B} görüşdən çıxır, qrupa "Hello!" yazıb. Düz: "Bye!" və ya "Goodbye!". Səs: boy "Bye!" (var).
- **d6_c09:** {G} yeni tanışa yazır: "No problem, what's your name?" Düz: "Excuse me, what's your name?". Səs: girl (var).
- **d8_c09:** {B} qarışıq mesaja cavab yazıb: "Thank you! Say that again, please." Düz: "Sorry? I don't understand. Say that again, please." "Sorry? Say that again, please." də qəbul olunur. Səs: narrator "Sorry? Say that again, please." (var).

**Risklər.**
- Bölmə 1–2-də W2 köhnə qərara ziddir: "Mesajı düzəlt — yalnız təkrarda" (sual 4).
- Səhvli ingiliscə ekranda görünür. Həcm az olmalıdır: Bölmə 1-də 3 tapşırıq.

## 4. Xəritə: köhnə alt tiplər → yeni ekran

**Qısaltmalar.**
- Bacarıqlar: Da = Danışma, Ya = Yazı, Di = Dinləmə, Ox = Oxu.
- "Əkiz" sütunu köhnə bacarığı saxlayan ekrandır. Bu variant 7-ci hissədə, sual 1-dədir.

| # | Köhnə alt tiplər | Say | Bacarıq | Yeni | Əkiz |
|---|---|---|---|---|---|
| 1 | Səslə cavab | 54 | Da→Da | S1 | S1 |
| 2 | Bir faktı de: Yaşını de (4), Qısa cavab ver (4), Nömrəni de (3), Adını hərf-hərf de (2), Millətini de (2), Dillərini de (2), Haradan olduğunu de (2), Telefonda cavab (2), Soyadını de, E-poçtunu de, Soyadını hərf-hərf de, Peşəsini de, Kim olduğunu de, Kafedə cavab, Situasiya cavabı (pilot), Tapanda de | 29 | Da→Da | S1 | S1 |
| 3 | İki hissəli cavab: Yaşını de və soruş, Cavab ver və soruş, Özün haqqında de, Dostunu təqdim et, Bacını təqdim et | 5 | Da→Da | S1 | S1 |
| 4 | Bölmə 1 cavabları: Salama səslə cavab ver, Sağollaşmaya səslə cavab ver, Özünü səslə təqdim et, Tanışlığa cavab ver, Səslə cavab ver, Tanışlıq və hal, Təşəkkürə cavab ver, Üzrü qəbul et, Təkrar istə, İndi başa düşdün, Danış: yavaş xahiş et, Danış: üzrə cavab, Söhbət: salam və hal, Söhbət: tanışlıq, Söhbət: sağollaşma | 15 | Da→Da | S1 | S1 |
| 5 | Sən başlayırsan: Salamı sən başlat, Sağollaşmanı sən başlat, Nümunəsiz de, Nümunəsiz təşəkkür et, Üzr istə, Danış: kömək istə, Salam ver, Səslə de, Səslə xahiş et, Nəzakətlə istə (2), Mərtəbəni de, Bilet al, Kodu de, Dolabını de | 15 | Da→Da | S1 | S1 |
| 6 | Dinlə və təkrarla — fraza öz situasiyasında deyilir (u2d1a_c03, u2d1b_c03) | 2 | Da→Da | S1 | S1 |
| 7 | Sözü tamamla — üz-üzə istək (d5_c08; Bölmə 3: 6) | 7 | Ox→Da | S1 | R1 |
| 8 | Cavabı seç — üz-üzə (u5d1_c05, u5d2_c05, u5d3_c23, u5d4_c23) | 4 | Ox→Da | S1 | R1 |
| 9 | Seç (u3x_c08, u4x_c10), Oxu və seç (u1x_c08), Hansı "bağışlayın"? (d6_c05), Düz cümləni seç (u6d5_c03) | 5 | Ox→Da | S1 | R1 |
| 10 | Söhbəti sırala — öyrənənin 1 replikası (u5d8_c11) | 1 | Ox→Da | S1 | R1 |
| 11 | Soruşan səs tapşırıqları: Səslə soruş (10), Hərf-hərf soruş (2), Adını soruş, Danış: adını soruş, Nəzakətlə soruş, Söhbəti sən başlat, Soyadı soruş, E-poçtu soruş, Haradan olduğunu soruş, Soruş, Haqqında soruş, Kim olduğunu soruş, Yaşını soruş, Nömrəni yoxla | 24 | Da→Da | S2 | S2 |
| 12 | Seçim (4), Sual nə idi? (4), Düz sualı seç (3), Sualı seç (u5d4_c05) | 12 | Ox→Da | S2 | R1 |
| 13 | Söhbəti tamamla (u5d1_c07, u5d1_c23, G1 pilotu u6d2_c07) | 3 | Ox→Da | S2 | R1 |
| 14 | Söhbəti sırala — öyrənənin 2 replikası, üz-üzə (d7_c09, d8_c08, u2d1a_c12, u4d8_c12, u4x_c15, u5x_c15, u6x_c15) | 7 | Ox→Da | S3 | R1 |
| 15 | Söhbət — üz-üzə (u5d8_c06, u6d1_c08, u6d3_c09, u6d5_c10) | 4 | Ox→Da | S3 | R1 |
| 16 | Dinlə və anla (43), Dinlə və seç (21), Dinlə və cavab seç (2), Səsli mesaj (u5d7_c03), Səs mesajını dinlə (u6d7_c04) | 68 | Di→Di | L1 | L1 |
| 17 | Hərfləri tut (14), Nömrəni yığ (7), Yaşı yığ (4), Kodu yığ (3) → "Qeyd et" | 28 | Di→Di | L1 | L1 |
| 18 | Səhnədə tap (11), Xəritədə tap (2), Cütü ayır (u2d3a_c12, u2d7b_c07) | 15 | Ox 7, Di 8 →Di | L1 | R1 (Ox olanlar) |
| 19 | Profil kartı (3), Söz sürüklə (2), Kimə nə verir? (u5d6_c08) | 6 | Di→Di | L1 | L1 |
| 20 | Dinlə və təkrarla (Bölmə 1: 6, 2: 2, 3: 6, 4: 5, 5: 4, 6: 2) → yalnız alt çoxluq | 25 | Da→Di | L1 | S1 |
| 21 | Söhbəti tamamla (Bölmə 3: 2, 5: 5, 6: 2; G3 pilotu u6d5_c08 daxil) | 9 | Ox→Di | L1 | R1 |
| 22 | Hərfi oxunuşuna qoş (u2d3a_c04, u2d3b_c03), Qısaltmanı tamamla (u2d3a_c13) → "Qeyd et" və ya lövhədə kod | 3 | Ox→Di | L1 | R1 |
| 23 | Söhbəti sırala (u1x_c14) | 1 | Ox→Di | L1 | R1 |
| 24 | Kim nə dedi? → Kimə? | 31 | Ox→Ox | R1 | R1 |
| 25 | Söhbəti sırala — öyrənənin replikası yoxdur → Son vəziyyət / Cavabsız qalan | 24 | Ox→Ox | R1 | R1 |
| 26 | Cavab cütü (23), Mesajlara cavab (3) → Cavabsız qalan | 26 | Ox→Ox | R1 | R1 |
| 27 | Söhbət — çata çevrilir (u6d6_c09, u6d7_c09, u6d8_c07) | 3 | Ox→Ox | R1 | R1 |
| 28 | Sözü tamamla — cümlə bütöv oxunur, hədəf mənanı dəyişir (Bölmə 1: 6, 2: 7, 3: 5, 4: 5) | 23 | Ox→Ox | R1 | R1 |
| 29 | Söhbəti tamamla — üçüncü şəxs (Bölmə 1: 1, 2: 1, 5: 6, 6: 5) | 13 | Ox→Ox | R1 | R1 |
| 30 | Cavabı seç — üçüncü şəxs (u5d5_c07, u5d5_c22, u5d6_c09) | 3 | Ox→Ox | R1 | R1 |
| 31 | Oxu və seç (d1_c07a, u2d5_c03), Oxu və anla (d3_c02), Mesajı oxu (u5d7_c06), Düz cümləni seç (u6x_c12) | 5 | Ox→Ox | R1 | R1 |
| 32 | Mesaj yaz (52), Dialoqu tamamla (10), Cavab yaz (6) | 68 | Ya→Ya | W1 | W1 |
| 33 | Sualı qur (10), Mesajı qur (d3_c04, d5_c09), Cümlə qur (2), Cümləni qur (2) | 16 | Ya→Ya | W1 | W1 |
| 34 | Dinlə və yaz (21), Eşitdiyini yaz (d1_c07b) → səsli mesaja cavab | 22 | Ya→Ya | W1 | W1 |
| 35 | Tək mesaj: Adını yaz (3), Cavabını yaz (2), Salamı özün yaz, Düzgün cümləni seç (d2_c03), Söhbəti bitir, Təşəkkür et, Özünü təqdim et, Rəqəmi yaz, Mesajla xahiş et, Mesajda salam yaz, Yaz, Şəklin altına yaz | 15 | Ya→Ya (d2_c03: Ox→Ya) | W1 | W1 (d2_c03: R1) |
| 36 | İki mesaj yaz (15), İki mesajı özün yaz (d1_c10) | 16 | Ya→Ya | W1 | W1 |
| 37 | Formanı doldur (7), Vərəqi doldur (u4d6_c12) | 8 | Ya→Ya | W1 | W1 |
| 38 | Cavabı seç — mesaja çevrilir (d5_c07, u6d8_c09, u6x_c03) | 3 | Ox→Ya | W1 | R1 |
| 39 | Sözü tamamla (d4_c06), Söhbəti sırala (u6d7_c10), Düz cümləni seç (u6d3_c07 "bananas" — teachCard, W2 olmaz; u6x_c08) | 4 | Ox→Ya | W1 | R1 |
| 40 | Sözü tamamla — qrammatik hədəf (Bölmə 2: 3, 3: 4, 4: 4) | 11 | Ox→Ya | W2 | R1 |
| 41 | {B:dat} kömək et (d1_c09), Mesajı qur (d6_c09), Kömək istə (d8_c09) | 3 | Ya→Ya | W2 | W2 |
| 42 | Düz yazını seç (u3d3b_c03), Düzünü seç (u5d4_c09, yazılı qaralamaya çevrilir) | 2 | Ox→Ya | W2 | R1 |
| 43 | Söhbəti tamamla (u5d8_c12 yazılı qaralamaya çevrilir, C2 pilotu u6d6_c06) | 2 | Ox→Ya | W2 | R1 |
| | **Cəmi** | **640** | | | |

**Ekran üzrə cəm:** S1 137 · S2 39 · S3 11 · L1 155 · R1 128 · W1 152 · W2 18.

**Bölmə üzrə ekranlar (kartlar).**

| Bölmə | Tapşırıq | S1 | S2 | S3 | L1 | R1 | W1 | W2 |
|---|---|---|---|---|---|---|---|---|
| 1 | 89 | 24 | 4 | 2 | 17 | 19 | 20 | 3 |
| 2 | 127 | 18 | 5 | 1 | 46 | 23 | 31 | 3 |
| 3 | 127 | 26 | 8 | 0 | 28 | 31 | 29 | 5 |
| 4 | 110 | 18 | 8 | 2 | 27 | 20 | 31 | 4 |
| 5 | 108 | 26 | 13 | 2 | 23 | 20 | 22 | 2 |
| 6 | 79 | 25 | 1 | 4 | 14 | 15 | 19 | 1 |

**Hər dərs hissəsində ən çox 1 W2 və ən çox 1 S3 var.**

**Bölgü qaydası.** "Cavabı seç" tipli tapşırıqlar danışana və kanala görə bölünür:
- Öyrənən üz-üzə cavab verir → S1.
- Öyrənən mesajla cavab verir → W1.
- Danışan üçüncü şəxsdir → R1 və ya L1.
- Öyrənən soruşur → S2.

**Pool xəritəsi (159).**

| # | Köhnə pool alt tipləri | Say | Yeni |
|---|---|---|---|
| P1 | Dinlə və anla (21), Dinlə və seç (2), Hərfləri tut, Səhnədə tap (Bölmə 2), Cütü ayır: G yoxsa J?, Qutuya qoy, Vərəqdə işarələ | 28 | L1 |
| P2 | Hərfi oxunuşuna qoş (2), Qısaltmanı tamamla | 3 | L1 |
| P3 | Kim nə dedi? (13), Mesajlar (4), Sözü tamamla (Bölmə 1: 3), Harada? (2), Əşyalar haradadır? (2), Səhnədə tap (Bölmə 6: 2), Mənasını tap, Rəqəmləri qoş, Formanı oxu, Rəqəmi tap, Kimin nəyidir?, Hansı rəng?, Cavab cütü, Mesajlara cavab, Səhər söhbəti, Söhbət, Kafedə, Menyudan seç, Süfrə arxasında, Nə deyirsən? (d1_p2) | 40 | R1 |
| P4 | Cavabı seç (17), Cavab ver (15), Nə soruşursan? (9), Nə deyirsən? (8), Düz cümləni seç (5), Tanış et (3), Xahiş et (2), Dinlə və yaz (2), Son söz, Sən də soruş, Rəqəmi de, Təsdiq et, Necə müraciət edir?, Hansı sual?, Mən də, Ölkənin adı, Özünü təqdim et, Təəccüblən, Kim haradandır?, Bəli, xeyr, Bir az, Onun haqqında de, Qarşıla, Hansı sözdür?, His, yoxsa her?, Ailəni say, Yaşı soruş, Yaşı de, Peşəni de, Mühəndis, Sualı seç, Mesaj yaz | 85 | W1 |
| P5 | Sözü tamamla (Bölmə 2) | 3 | W2 |
| | **Cəmi** | **159** | |

**Pool qeydləri.**
- P4-də üz-üzə cavablar mesaja çevrilir (kanal qaydası).
- S1 seçilmir, çünki `lessonSkills` pool-dakı `voice` tapşırıqlarını saymır və onlar Bacarıq yoxlamasına düşmür (sual 8).

## 5. Bacarıq balansı

"Əvvəl" sütunu köhnə `skillOf` ilə hesablanıb. "Sonra" sütunu yeni ekranın yazdığı bacarıqdır. Rəqəmlərin sırası: Danışma / Yazı / Dinləmə / Oxu.

**5.1 Dərs kartları (640).**

| Bölmə | Əvvəl | Sonra |
|---|---|---|
| 1 (89) | 31 / 20 / 8 / 30 (35 / 22 / 9 / 34%) | 30 / 23 / 17 / 19 (34 / 26 / 19 / 21%) |
| 2 (127) | 25 / 31 / 41 / 30 (20 / 24 / 32 / 24%) | 24 / 34 / 46 / 23 (19 / 27 / 36 / 18%) |
| 3 (127) | 29 / 29 / 20 / 49 (23 / 23 / 16 / 39%) | 34 / 34 / 28 / 31 (27 / 27 / 22 / 24%) |
| 4 (110) | 27 / 31 / 22 / 30 (25 / 28 / 20 / 27%) | 28 / 35 / 27 / 20 (25 / 32 / 25 / 18%) |
| 5 (108) | 31 / 22 / 9 / 46 (29 / 20 / 8 / 43%) | 41 / 24 / 23 / 20 (38 / 22 / 21 / 19%) |
| 6 (79) | 26 / 14 / 10 / 29 (33 / 18 / 13 / 37%) | 30 / 20 / 14 / 15 (38 / 25 / 18 / 19%) |
| Hamısı (640) | 169 / 147 / 110 / 214 (26 / 23 / 17 / 33%) | 187 / 170 / 155 / 128 (29 / 27 / 24 / 20%) |

**5.2 Bacarıq halqasının gördüyü: kartlar + pool (799).**

| Bölmə | Əvvəl | Sonra |
|---|---|---|
| 1 (113) | 31 / 20 / 14 / 48 (27 / 18 / 12 / 42%) | 30 / 36 / 23 / 24 (27 / 32 / 20 / 21%) |
| 2 (159) | 25 / 33 / 52 / 49 (16 / 21 / 33 / 31%) | 24 / 48 / 60 / 27 (15 / 30 / 38 / 17%) |
| 3 (152) | 29 / 29 / 25 / 69 (19 / 19 / 16 / 45%) | 34 / 48 / 33 / 37 (22 / 32 / 22 / 24%) |
| 4 (135) | 27 / 31 / 26 / 51 (20 / 23 / 19 / 38%) | 28 / 51 / 31 / 25 (21 / 38 / 23 / 19%) |
| 5 (135) | 31 / 22 / 9 / 73 (23 / 16 / 7 / 54%) | 41 / 41 / 23 / 30 (30 / 30 / 17 / 22%) |
| 6 (105) | 26 / 15 / 12 / 52 (25 / 14 / 11 / 50%) | 30 / 34 / 16 / 25 (29 / 32 / 15 / 24%) |
| Hamısı (799) | 169 / 150 / 138 / 342 (21 / 19 / 17 / 43%) | 187 / 258 / 186 / 168 (23 / 32 / 23 / 21%) |

**Nə dəyişir.**
- **Ən zəif bacarıq (kartlar, bölmə üzrə):** əvvəl 9 / 20 / 16 / 20 / 8 / 13%, sonra 19 / 18 / 22 / 18 / 19 / 18%.
- **Oxu və dinləmə:** oxu payı 33%-dən 20%-ə düşür, dinləmə 17%-dən 24%-ə qalxır.
- **Bacarığı dəyişən kartlar:** 111 (17%).
  - Oxu → danışma: 43.
  - Danışma → dinləmə: 25.
  - Oxu → yazı: 23.
  - Oxu → dinləmə: 20.
- **Plana zidd nöqtə:** bu, "yeni ekran köhnə bacarığı eyni cür yazır" qaydasına ziddir (sual 1).
- **Pool və dərs səviyyəsi:**
  - Pool ilə birlikdə yazı payı 32%-ə qalxır, çünki pool cavabları W1 olur (sual 8).
  - Hər dərsdə hər bacarıqdan ən azı 2 tapşırıq olmalıdır (`CHECK_PER_SKILL = 2`).
  - Bu şərtə uymayan dərs hissələrinin sayı 73-dən 58-ə düşür. Yeni çatışmayan hissə yoxdur: D1 pool d1_p2 → R1 ilə düzəlir.
- **Real danışma payı:** danışma tapşırığına yazılı cavab Yazı kimi qeyd olunur. Ona görə real danışma payı cədvəldəkindən az ola bilər.

**Əkiz variant (bacarığı saxlayan).**
- 111 kart köhnə bacarığının ekranına gedir.
- Nəticə: S1 145 · S2 24 · S3 0 · L1 110 · R1 214 · W1 144 · W2 3.
- Balans köhnə ilə eyni qalır (169 / 147 / 110 / 214).
- Amma S3 tam yox olur və oxu yenə 33% olur.

## 6. İş sırası

### 6.1 Əvvəl mockup
1. **L1 və R1** — bir ortaq "et" komponenti: alt çoxluq, tək hədəf, "+", "✎", son vəziyyət. Cavabdan sonrakı panel də mockup-a daxildir.
2. **W1** — hissələr və "Bir hissə qaldı!".
3. **W2** — redaktə sahəsi.
4. **S3** — balonların yığılması.
5. **S1** — pilot var. `lead:'me'` görünüşü və şəkildən fakt əlavə olunur.
6. **S2** — G1 mockup-u 3 kartla yenilənir.
- Hamısı telefonda 360x640-da ölçülməlidir. Status və naviqasiya zolağı çıxılır. Klaviatura real ölçülür.

### 6.2 Kod işləri (kod tapşırığı faylı, CODEX_*.md)
1. **Override xəritəsi:** tapşırıq ID → yeni ekran.
   - Əsas və təkrar versiyası məcburidir.
   - Pool tapşırıqları da ID ilə əvəz olunur.
   - `reviewTask`, lessonReview.ts və mixedPractice.ts override-ı oxuyur.
2. **Bacarıq:** `skillOf` və `lessonSkills` override ekranının bacarığını oxuyur.
3. **Danışma:** `SituationSpec` və `lead:'me'` bütün səs tapşırıqlarında işləyir. Şəkildən fakt sahəsi əlavə olunur.
4. **Hesabat:** `report-old-screens.cjs` kartları, pool-u və review versiyalarını sayır. Yeni ingilis sətirlərini səsə görə sayan hesabat da olur.
5. **Yazı:** hissələr və birləşmə (`situationParts`, `joinSituation`) `write` tapşırığında da işləyir.
6. **Təzə söz:** işıqlandırma (src/data/freshWords.ts) yeni ekranların mətnlərində işləyir.
7. **W2 qaralaması:** ayrıca `draft` sahəsində saxlanır və öz sərt yoxlayıcısı olur. `check-taught` və `check-parts` zəifləmir (sual 5).
8. **Növ yoxlaması:** mövcud `check-lesson-screens.cjs` genişlənir: ardıcıllıq, ≥5 növ, ≤30% (sual 7).
   - Belə adda ayrıca skript yoxdur.
   - Mövcud skriptlər: check-lesson-screens.cjs, check-new-screens.cjs, check-live-screens.cjs, check-unit6-screens.cjs.
9. **Pilot qoruyucusu** (`scripts/check-situation-pilot.cjs`) götürülür. Yerinə ümumi yoxlama gəlir.

### 6.3 Bölmə 1 üçün lazım olan ekranlar
- Yeddisi də lazımdır.
- **İlk görünüş:**
  - D1 — S1, W1, L1, R1, W2.
  - D3 — S2.
  - D7 — S3.
- D1 ilk dərsdir və 5 yeni ekran gətirir. Köhnə D1-də də 4 növ var idi. Bu, "≤2 yeni mexanika" qaydasına istisnadır (sual 7).
- D3 və D7 1 yeni ekran gətirir, qalan dərslər 0.

### 6.4 Bölmə 1 — override xəritəsi (89 kart)

| Dərs | S1 | S2 | S3 | L1 | R1 | W1 | W2 |
|---|---|---|---|---|---|---|---|
| D1 (10) | c05, c08, c11a, c11b | — | — | c03 | c07a | c04, c07b, c10 | c09 |
| D2 (7) | c08, c09 | — | — | c06 | c04, c05 | c03, c10 | — |
| D3 (10) | c11 | c10 | — | c07, c08 | c02, c05, c13 | c04, c09, c12 | — |
| D4 (9) | c10, c12 | c11 | — | c05, c08 | c02, c07 | c06, c09 | — |
| D5 (10) | c08, c11, c12 | — | — | c02, c04 | c06, c13 | c07, c09, c10 | — |
| D6 (10) | c05, c11, c12 | c13 | — | c06, c07 | c02, c08 | c10 | c09 |
| D7 (8) | c11, c13 | — | c09 | c02, c05, c07 | c08 | c10 | — |
| D8 (11) | c10, c11, c12 | — | c08 | c03, c06 | c04, c05, c13 | c07 | c09 |
| İmtahan (14) | c08, c10, c12, c15 | c05 | — | c02, c14 | c04, c06, c11 | c03, c07, c09, c13 | — |
| **Cəmi** | 24 | 4 | 2 | 17 | 19 | 20 | 3 |

(D1–D8 ID-ləri `dN_`, imtahan ID-ləri `u1x_` ilə başlayır.)

**Qeydlər.**
- **Ardıcıllıq:** dərs sırası saxlananda eyni ekran 11 yerdə ardıcıl gəlir:
  - d1_c11a–c11b S1 (bir görüşün başı və sonu, qayda 8-ə görə icazəlidir);
  - d2_c04–c05 R1, d2_c08–c09 S1, d3_c07–c08 L1, d5_c09–c10 W1, d6_c06–c07 L1, d6_c11–c12 S1, d7_c05–c07 L1, d7_c11–c13 S1, d8_c04–c05 R1, d8_c10–c11 S1.
  - D4 və imtahanda yoxdur. Qalan 10 cüt hər dərsin override-ı yazılanda rejimlə və ya başqa ekranla ayrılır (sual 7).
- **Bölmə 2–6:** hələ ≈43 ardıcıl cüt var. Hər bölmənin override-ı yazılanda rejimlə və ya əkiz ekranla həll olunur.
- **Növ sayı:** D2 və D5-də 4 növ var (köhnə D2-də də 4 idi). Qalan dərslərdə 5–6 növ var.
- **Pay:** D1-də S1 40%, D7-də L1 38% təşkil edir. Qalan dərslərdə bir ekranın payı ≤30%-dir.
- **Sərbəst tapşırıq:** hər dərsdə ≥2 var.
- **Yeni səslər:** Bölmə 1-in əsas nümunələrində 0 yeni səs var. Təkrar versiyaları üçün tam say hesabatla çıxacaq (kod işi 4).

### 6.5 Pilot sırası
1. Mockup-lar (6.1) və kod işləri (6.2).
2. **Bölmə 6 pilotları:**
   - G1 → S2: u6d2_c07.
   - C2 → W2: u6d6_c06.
   - G3 → L1 "Son qərar": u6d5_c08. "Salad" menyuda görünür.
   - Situasiya pilotu u6d4_c08 hazırdır, telefonda yoxlanmayıb.
3. **Bölmə 1 test dərsi — D4.** 5 növ var, ən böyük pay 2/9-dur (22,2%).
4. **Sonra D1 → D8 → İmtahan, dərs-dərs.** Hər dərsdən sonra:
   - telefonda Expo Go ilə yoxlama;
   - `report-old-screens`: kartlarda, pool-da və review-da 0%.
5. Sonra Bölmə 2.

## 7. Açıq suallar (istifadəçi və ChatGPT üçün)

1. **Bacarıq dəyişikliyi.** 111 kartın bacarığı dəyişir (17%). Plan "eyni cür" deyir.
   - Əsas variant balansı düzəldir: ən zəif bacarıq 8–9%-dən 18–19%-ə qalxır.
   - Əkiz variant köhnə balansı saxlayır, amma S3 yox olur, oxu isə 33% qalır.
   - Hansını seçirik?
2. **Kart addımı və "Mətni göstər".**
   - S2-nin kart addımı nəticəyə yazılsın?
   - L1 və S2-də "Mətni göstər" Köməklə sayılsın?
3. **S3 qiyməti.**
   - Düz yalnız hər iki növbə ilk cəhddə düz olanda sayılsın?
   - Bir növbə yazılsa, bütün tapşırıq Yazı olsun?
4. **W2 Bölmə 1–2-də.**
   - EKRAN_STRATEGIYASI §11 deyir: "Mesajı düzəlt — yalnız təkrarda".
   - Təklif: Bölmə 1-də 3 praqmatik W2, qrammatika Bölmə 2-dən.
   - Qərar dəyişir?
5. **W2 qaralamasının yoxlanması.**
   - Təklif: "qəsdən səhv" işarəsi yox. Ayrıca `draft` sahəsi və sərt yoxlayıcı.
   - `check-taught` və `check-parts` zəifləmir (AGENTS qayda 10, EKRAN_STRATEGIYASI §9).
   - Təsdiq?
6. **Söz zolağı.**
   - §11-ə görə Bölmə 1–2-də söz zolağı açıqdır.
   - Təklif: W1-də söz zolağı olmasın, çünki bu, söz kafelləridir. Yerinə "İlk söz" və nümunə gəlir.
   - Razıyıq?
7. **Növ qaydaları.**
   - Növü "ekran + rejim" kimi sayaq? Məsələn, L1 alt çoxluq və L1 "Qeyd et" ayrı növdür.
   - D1-də 5 yeni ekran istisna olsun?
   - D2 və D5-də 4 növ qəbul olunur?
   - Bölmə 2 əlifba hissələri əsasən L1-dir. Orada pay ≤40% olsun?
   - Bölmə 1-də 10 ardıcıl cüt var (6.4). Onları dərs-dərs ayıraq, yoxsa eyni ekranın fərqli rejimi (məsələn, L1 alt çoxluq → L1 Son qərar) ardıcıl gələ bilər?
   - "Qeyd et" əsas versiyasında da əlavə qərar olsun? Onda bəzi tapşırıqlara yeni səs lazımdır.
8. **Pool cavabları.**
   - 85 pool tapşırığı W1 olur (mesaja çevrilir), ona görə pool ilə yazı payı 32%-dir.
   - Alternativ — R1 "Cavabsız qalan". S1 olmaz, çünki pool səs tapşırıqları yoxlamaya düşmür.
   - Hansı?
9. **Tələffüz.** Teach kartında qiymətsiz mikrofon olsun?
10. **Yeni səslər.**
    - Bölmə 1–4 səsi tətbiqə daxildir (~44 MB) və tətbiq böyüməməlidir (qayda 16).
    - Yeni sətirlər əsasən "Son qərar" düzəlişlərində və review versiyalarında olacaq.
    - Tam say hesabatla çıxacaq.
    - İstifadəsiz köhnə səsləri çıxaraq?
11. **İmtahan.**
    - Kömək yoxdur?
    - S2 kart addımı necə olur?
    - S3-ün ikinci növbəsi necə yoxlanır?
    - "Bir hissə qaldı!" birləşməsi imtahanda işləyir?
12. **G2 "Mənim sifarişim"** yemək şəkillərini gözləyir. Razıyıq?
13. **Yeni tanış portreti.**
    - İlora, Lamir və Tessa portretləri var.
    - Yeni tanış üçün 1–2 neytral portret lazımdır? Yoxsa SVG dairə qalır?
14. **Nitq proxy-si** telefonda Expo Go ilə yoxlanmalıdır (`EXPO_PUBLIC_SPEECH_PROXY_URL` və Supabase sessiyası).
15. **Ölçülər.** Bütün 360x640 sxemləri təxminidir, telefonda ölçülməyib.

**Tənqid qeydləri: nəyi qəbul etmədim və ya dəyişdim.**
- **"Bölgülər balans üçündür, məzmun səbəbi yoxdur" — qismən rədd.**
  - İndi hər bölgü bir qaydaya bağlıdır: danışan və kanal, hədəf sözün mənası, təzə söz. Hamısı ID ilə yazılıb.
  - "Dinlə və təkrarla" S1-ə yalnız öyrənən frazanı öz situasiyasında deyəndə gedir (2 kart), qalanı L1-ə.
  - "Səhnədə tap"ın hamısı L1-dir.
- **"Plan cədvəlinə görə Söhbət → Mini dialoq olmalıdır" — qismən rədd.**
  - Üz-üzə olan 4 "Söhbət" S3-ə gedir.
  - 3-ü çata çevrilib R1-də qalır (u6d6_c09, u6d7_c09, u6d8_c07). Səbəb: Bölmə 6-da oxu payı 19%-dən aşağı düşməsin. u6d7 bütöv mesajlaşma dərsidir.
  - Kanal dəyişikliyi xəritədə açıq yazılıb.
- **"Klaviatura diktəsi Duolingo tipli qalır" — qismən rədd.**
  - Diktə tam çıxmır, çünki rəqəm, hərf və hərf-hərf ad Bölmə 2-nin A1 hədəfidir. Başqa ekran bunu yoxlamır.
  - Əvəzində "Qeyd et" rejimi gəlir: real əşya, görünən nəticə; əlavə qərar təkrar versiyasında məcburidir (sual 7).
- **Pool və review sayı.**
  - Tənqiddə 145 pool və 569 review deyilir. Mənim sayım: pool 159 (regroup ilə köçən 14 daxil), kartlarda 555 review.
  - Fərq sayma üsulundandır. Hesabat (kod işi 4) dəqiq sayacaq.
- **Qəbul etdiklərim:**
  - d1_c03-də "Bye" yoxdur.
  - D3 və D4-də cavab artıq əvvəlcədən bilinmir.
  - R1 və L1-də hər elementə ayrı ikon çıxdı.
  - Qayda 14 (təzə söz), qayda 21 (fakt mənbəyi) və qayda 6 (kanal) tətbiq olundu.
  - W2-də "I have" səhvi Bölmə 4 D5-ə keçdi.
  - "Son qərar"da "No" Bölmə 2 D7b-dən işlənir (u2d7b-də artıq var).
  - Portret faktı düzəldi.
  - d1_c11b şəkli mövcud video-end oldu.
  - d8_c08-də "You too!" hissə oldu.
  - Skript adı düzəldi.
  - D4 payı 2/9 = 22,2% kimi yazıldı.
  - W2-dən "səhvli sözü işıqlandır" pilləsi və W1-dən söz zolağı çıxdı.
