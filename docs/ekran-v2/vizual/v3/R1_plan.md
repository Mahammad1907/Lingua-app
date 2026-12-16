# R1 — Oxu və et · v3 maket planı (pilot `d4_c02`)

**Qərar 8/9, 16 Dek:** (8) “TƏLƏFFÜZÜ DİNLƏ” qutusuzdur (ortaq `base.css .phone .mint`); R1-in təxmini sıxlaşdırmaları (`.rp.lst` — kart 10/8 px, aralıqlar 6, panel 10/8) silindi — onlar səhvən yalnız “reduced motion” blokunda işləyirdi. Kodun aralıqları qayıtdı: panel 12, “Köməklə qeyd olundu.” qonşularından 12 px. Üç cümlə kartı 193 → **113 px** (360 və 390 px-də 2 sətir); səhnə R1_06/R1_07 192 px, R1_14 160 px (≥ 150). Aşağıdakı “193 px / səhnə 150” sətirləri köhnəlib. (9) Tapşırıq sətirlərinin üslubu dəyişdi, sözlər yox: “İlora qonaqlara qeyd yazıb.” adi, “Hər qeydi uyğun qonağa ver.” qalın.

Fayllar: `R1.html` (21 çərçivə, hər biri 360×640), PNG-lər: `png/R1/*.png`.
Yoxlama: `node check-maket.cjs v3/R1.html v3/png/R1` — 21 çərçivənin hamısı OK, animasiya keçidi də OK.
İnteraktiv çərçivə Playwright ilə klikləndi: toxunma, sürüşdürmə, seçimi dəyişmək, Kömək 1–3, səhv → məşq → boz panel, köməklə düz. R1-in öz JS-ində xəta yoxdur. Konsoldakı 4 xəta `base.js`-in köhnə demo döngələrindən gəlir (`#s2 .orb` və s. bu səhifədə yoxdur). `base.js` ortaq faylıdır, ona toxunmadım.
Telefonda baxılmayıb. Tətbiq kodu dəyişməyib.

**Düzəliş raundu (3 qiymətləndirici):** sondakı “Düzəliş raundu” bölməsinə bax.

---

## a) Köhnə maketə görə nə dəyişdi və niyə

| Köhnə (`maketler_v2.html`, R1) | Yeni (v3) | Niyə |
|---|---|---|
| Başlıq 32 px + ağ situasiya kartı + ~110 px səhnə + aşağıda ayrıca 3 rəngli kağız | Başlıq yoxdur. Çip + Kömək, altında 2 qısa sətir. **Bir böyük səhnə (~350 px)**: qonaqlar masanın arxasında, qeydlər **masanın üstündə** | Qeyd ilə qonaq bir mühitdədir. Ağ kart yoxdur (brif §8, §11). Üzlər ~40 px-dir (köhnədə ~20 px). |
| Qonaqların vəziyyəti adların üstündəki yazılarla verilirdi | Vəziyyət **şəkildədir**: Ali açıq qapıda, kürəyində çanta, arxada qar. Ortadakı qonağın yaxasında **boş ad kartı**. Nora əli sinəsində “Hi! I'm Nora.” deyir (`bun_talk` pozası, mətn balonu) | Situasiya mətni şəkildə görünəni təkrarlamır (brif §8). Öyrənən oxuyub vəziyyəti özü tutuşdurur. |
| Qeyd ancaq “boş qutuya” düşürdü | Qeyd **qonağın əlinə** keçir, yerinə “oturur” (sıçrayış), qonaq başını yüngülcə tərpədir. Masada qeydin yeri qırıq xətlə boş qalır | “Qeydi personaja vermək” (brif §10). |
| Seçimi dəyişmək görünmürdü | Verilmiş qeydə toxun → yenidən qalxır (bənövşəyi halqa), başqa qonağa və ya masadakı boş yerinə toxun | Seçim geri alınır. |
| Hər qeyddə eyni şrift ölçüsü, kiçik | Qeyd mətni 17 px ExtraBold (əldə 15 px), tünd-göy “mürəkkəb” rəngi, kağız bir az əyri. **Dekorativ / əlyazma şrifti yoxdur** | Real kağız hissi + A1 üçün oxunaqlılıq (brif §6). |
| Nəticədən sonra heç nə | Düz cavabdan sonra səssiz reaksiya (Ali əl edir — `curly_talk`; ortadakı qonaq kartına yazır — çəkilmiş cızma; Nora sevinir — sıçrayış; kiçik emoji nişanları) və **“Qeydləri dinlə”**: səs yalnız indi, diktor səsi ilə | R1-də cavabdan əvvəl səs olmur. Cavabdan sonra səs oxunanı eşitməyə kömək edir. |
| Bütün R1 eyni görünürdü | 6 material şablonu: masa üstündə kağız, masada telefon, kontakt siyahısı, divar xəritəsi, küçə + bildiriş, dəhliz qapıları, kafe menyusu | Brif §6, §12. |

**Başqa ekranlardan fərq (başlıqsız tanınma, brif §1).**
- R1-də **heç bir səs düyməsi, mikrofon, dalğa yoxdur**. Ekranın aşağı yarısı **oxunan materialdır**: kağız, telefon, lövhə.
- L1-də adamların başı üstündə səs balonları var, əlində bir əşya (fincan) var. R1-də isə masada **2–4 mətnli kağız** var. Hər kağız böyük və oxunur.
- W1 isə tam ekran mesajlaşmadır, aşağıda yazı sahəsi var. R1-də çat **masanın üstündəki telefonun içindədir** və yazı sahəsi yoxdur. Bu, “başqasının yazışmasını oxuyuram” hissini verir.

**Cavabı əvvəlcədən bildirməmək.** Qeyd verilən hər qonaqda eyni reaksiya olur. Düz və ya səhv yalnız “Yoxla”-dan sonra bilinir. Əvvəlcə bütün qonaqlar neytral pozadadır. Yeganə istisna Noradır: o, `bun_talk` pozasındadır. Bu poza onun yazılı sözüdür (“I'm Nora”), cavab deyil.

## b) Pilot situasiya mətni (`d4_c02`)

Real data:
- `BUTUN_640_TAPSIRIQ_XERITESI.csv` sətir 29.
- Köhnə match: `src/data/unit1/lesson4.ts:27`.
- Situasiya (data): “Ziyafətdə musiqi ucadır, İlora qonaqlara qeyd yazdı. / Hər qeydi oxu və onu uyğun qonağa ver.”
- Ekranda: `Hello!` · `What's your name?` · `Nice to meet you.` · `Ali` · `Hi! I'm Nora.`
- Düz paylama: Hello! → qapıdan girən Ali; What's your name? → ad kartı boş olan qonaq; Nice to meet you. → Nora.

Yeni qısa mətn (2 sətir):
> **İlora qonaqlara qeyd yazıb.**
> Hər qeydi uyğun qonağa ver.

Yoxlama:
- “Musiqi ucadır” sözlə yazılmır. Bunu şəkil göstərir: səhnədə dinamik və ♪ işarəsi var. Səbəb budur: mətn 2 sətirə sığmalıdır və şəkildə görünəni təkrarlamamalıdır.
- “Qonağın vəziyyətinə bax” deyilmir. Bu, ipucudur (Kömək 1), situasiya deyil.
- İngiliscə cavab mətndə yoxdur.
- Qonaqların vəziyyəti (gəlir / adı bilinmir / tanış olub) şəkillə verilir. Data riski yazırdı: “şəkil aydın olmasa Hello! ilə Nice to meet you. qarışa bilər.” Ona görə maketdə Ali **açıq qapının içində, çantası ilə** durur, Nora isə **adını deyir**. Telefonda 5 nəfərlik testdə yoxlanmalıdır.
- Ad etiketi: “Ali” sadə ağ nişandır (data ekranda Ali-ni tələb edir). Ortadakı qonağın adı yoxdur. Cavabdan sonra kartında yalnız cızma görünür. Ad yazılmır, çünki öyrədilməmiş ad olardı (check-taught).

## c) Vəziyyətlər və addımlar

| # | Çərçivə | Nə olur |
|---|---|---|
| 1 | `R1_01_baslangic` | Səhnə açılır. Qeydlər masadadır, “Yoxla” sönükdür. Səs yoxdur. |
| 2 | `R1_02_qeyd_qaldirildi` | Qeyd barmaqla qaldırılır: böyüyür, kölgəsi uzanır. Boş qonaqlar qırıq xətlə “bura olar” göstərir. Toxunma yolu: qeydə toxun, sonra qonağa toxun. |
| 3 | `R1_03_ilk_qeyd_verildi` | Qeyd əldədir, oturma animasiyası oynayır. Masada boş yer qalır. |
| 4 | `R1_04_hamisi_verildi` | Üçü də verilib, “Yoxla” narıncı olur. |
| 5 | `R1_05_secimi_deyis` | Verilmiş qeydə toxunulur: qeyd qalxır, “Yoxla” yenə sönür. O biri qonaqlar və boş yer hədəfdir. Dolu qonağa qoyulsa, oradakı qeyd masaya qayıdır. |
| 6 | `R1_06_duz` | “Əla!” Səssiz reaksiya. Kodun yaşıl “TƏLƏFFÜZÜ DİNLƏ” kartı görünür: hər ifadə üçün bir ağ ▶ çip (`LessonSheets.tsx:111-114`). (16 Dek audit: əvvəlki “Qeydləri dinlə” kapsulu kodda yoxdur, çıxarıldı.) |
| 7 | `R1_07_cavabdan_sonra_dinle` | Çipə toxunanda diktor həmin ifadəni oxuyur; çip dəyişmir, ikon həmişə ▶ (SayChip-in “çalır” halı yoxdur — ⏸ və səs zolaqları çıxarıldı, 16 Dek audit). Oxunan qeyd səhnədə işıqlanır (maket təklifi). Personajların ağzı tərpənmir: səs onların deyil (AGENTS 22). Diktor faylları var: `audioFiles.ts` “Hello!” :258, “Nice to meet you.” :802, “What's your name?” :1096. |
| 8 | `R1_08_bir_daha_baxaq` | İlk səhv yazılır (`recordTask(false)`). Qırmızı “Bir daha baxaq” çıxır. İzah ilk səhv qonaq haqqındadır, ingiliscə cavab yoxdur. Əsas düymə “Yenidən cəhd et” (məşq), ikinci kapsul “Davam et” (məşqsiz növbəti tapşırığa). Düz yer göstərilmir (§3.6). |
| 9 | `R1_09_mesq_cehdi` | Qeydlər masaya **qarışıq sırada** qayıdır, boz “Məşq” nişanı görünür. Kömək bağlıdır. Hamısı qayıdır ki, hansı qeydin düz olduğu bilinməsin. |
| 10 | `R1_10_dogru_yer_buradir` | Məşqdə yenə səhv olsa: boz panel “Doğru yer buradır” + “Bu, məşqdir. Nəticən dəyişmir.” Qeydlər özü düz qonaqlara uçur, düz yerlər narıncı qırıq xətlə görünür. Məşqdə düz olsa: “Düzgündür” + “Bir səhvin var idi.” (`DesignLesson.tsx:1314`). |
| 11 | `R1_11_komek_ipucu` | Pillə 1: ipucu. “Köməklə” etmir. |
| 12 | `R1_12_komek_azalt` | Pillə 2: Hello! özü Aliyə keçir (✓ nişanı, Alinin sütunu solğun olur). 2 qeyd və 2 qonaq qalır. Köməklə sayılır. |
| 13 | `R1_13_komek_soz_menasi` | Pillə 3: açar ifadənin altından bənövşəyi xətt çəkilir, mənası yuxarıda açılır (lookUp → peeked). Köməklə sayılır. |
| 14 | `R1_14_komekle_duz` | “Düzgündür” + “Köməklə qeyd olundu.” |

Bu ekrana aid olmayan vəziyyətlər:
- **Mikrofon, Yoxlanmadı / Özünü dinlə, “Keç”** yoxdur. R1-in nəticələri yalnız 1, 2 və 5-dir (`EKRAN_MEXANIKALARI §3.5`).
- **Klaviatura yoxdur**: R1-in idarəsi `give`, `tap`, `map`, `place`-dir. Ona görə klaviatura açıq vəziyyəti çəkilməyib. Mövcud klaviatura davranışı ilə ziddiyyət də yoxdur.
- **Cavabdan əvvəl səs** yoxdur. Ekranda ▶ ancaq nəticə panelində görünür.

**Səhv izahları** (kind `situation`; hər biri ilk səhv qonaq haqqındadır, cavabı demir):
- Ali: “Ali qapıdan indicə girir. Ona ilk deyilən söz lazımdır.”
- Ortadakı qonaq: “Bu qonağın adı hələ bilinmir: kartı boşdur.”
- Nora: “Nora adını indicə deyib. İndi tanışlıq sözü lazımdır.”

Mətnlər datadakı izahdan qısaldılıb: “qonaq yenicə gəlib / adı bilinmir / adlar artıq deyilib”.

**İpucu:** “Qonağa bax: yenicə gəlib, adı bilinmir, yoxsa artıq tanışdır?” Datadakı ipucundan qısadır, mənası eynidir. 360 px-də 2 sətirə sığsın deyə qısaldılıb.

**Düz panel mətni:** “Gələnə salam, adı bilinməyənə ad sualı, tanış olana xoş söz.” Bu, `task.why`-ın yerinə təklifdir. Köhnə `why` match üçündür (“Keçən dərslərin ifadələrini xatırladın.”).

## d) 640 tapşırıq üzrə R1 vizual şablon sistemi

**Real saylar** (`BUTUN_640_TAPSIRIQ_XERITESI.csv`, `is/agilli/B_vizual_teq.csv`):
- R1 = **131** tapşırıq. Rejimlər: `Kimə?` 50, `Hara / hansı` 42, `Cavabsız qalan` 26, `Son vəziyyət` 13, `Detektiv` 0 (kataloqda ehtiyatdadır).
- Bölmələr üzrə: U1 16, U2 25, U3 28, U4 23, U5 23, U6 16.
- Vizual teq: səhnə 67, yüngül 59, şəkilsiz 5. `R1.cavabsiz` 26/26 yüngüldür (messenjer).
- 77 dərs/hissədə R1 var. Ondan 13 dərsdə eyni R1 rejimi iki dəfə gəlir.

**Material ailəsi** (situasiya mətnindəki açar sözlərlə kobud bölgü, əl ilə yoxlanmayıb):

| Material | Say | Hansı rejimlər | Risk |
|---|---:|---|---|
| Çat / mesaj | **62** (47%) | cavabsız, kimə, hara, son | **Ən böyük monotonluq riski.** Üstəlik W1 ilə qarışa bilər |
| Ailə albomu / şəkil altı | 16 | kimə, hara | `new:family_photos` 19 tapşırıqda lazımdır |
| Lövhə / qapı / dolab / avtobus / rəf | 13 | hara, son | Hər biri ayrı mühitdir, risk azdır |
| Şəkildə balon | 11 | kimə, cavabsız | Səhnə səhnəsi ilə eyni görünə bilər |
| Forma / vərəq / siyahı | 10 | hara, son | — |
| Qeyd / kağız | 8 | kimə, hara | Pilot şablon |
| Xəritə | 5 | hara | — |
| Menyu | 1 | hara | — |
| Digər | 5 | — | — |

Eyni ailə bir dərsdə iki dəfə: **19 dərs**. Çat 2–3 dəfə: d3, d8, U2 D8, U3 D5b, U5 D3, U5 D4, U6 D7, U6 D8, U5/U6 imtahanı və s.

**Şablonlar** (yeni ekran tipi deyil, R1-in içində kompozisiyalardır):

| Şablon | Kompozisiya | Rejim | Maketdə |
|---|---|---|---|
| A. **Lövhə + qapı zolağı** | Yuxarıda kiçik qonaq kartları, aşağıda böyük mantar lövhədə qeydlər. Qeyd karta verilir | kimə (qeyd, balon, ad kartı) | pilot 01–14 |
| B. **Masada telefon** | Telefon cihazı taxta masada, içində çat. Yazı sahəsi yoxdur. Mesaja toxunulur | cavabsız (26), kimə (çatda) | `R1_20` |
| C. **Kontakt / siyahı** | Ağ siyahı kartı + masada ad kartları. Kart sətrə qoyulur | kimə (nömrə, ad), forma | `R1_21` |
| D. **Divar** (xəritə, elan lövhəsi) | Mantar divar, üstündə xəritə və ya elan. Qeyd sancaqla bərkidilir | hara (xəritə, elan, itmiş əşya) | `R1_22` |
| E. **Bildiriş + dünya** | Mesaj yuxarıda kilid ekranı bildirişi kimi, vaxtı ilə. Aşağıda real yer (dayanacaq, rəf, otaq) | son (13), hara-nın çatdan gələnləri | `R1_23` |
| F. **Lövhə / qapı** | Dəhliz, qapı, dolab, lift paneli. Ad və ya rəqəm lövhəsinə toxunulur | hara (U2 rəqəm və ad) | `R1_24` |
| G. **Menyu / sifariş vərəqi** | Kafe lövhəsi və ya kağız sifariş, yanında qısa çat | hara, son (U6 yemək) | `R1_25` |
| H. **Albom** (çəkilməyib) | Açıq albom, 3–4 polaroid, qeyd şəklin altına qoyulur | kimə / hara (U4 ailə, 16) | — |

**Yorğunluğu azaltmaq qaydaları** (data qaydası, kodda yoxlanmalıdır):
1. **Çat = 3 fərqli görünüş.** Əsas iş çatın içindədirsə (cavabsız, kimin yazdığı) — B şablonu. Çat ancaq mənbədirsə və iş dünyadadırsa (avtobus, menyu, rəf, otaq) — çat **E şablonunda bildiriş kartına** kiçilir, ekranın çoxunu dünya tutur. 62 çat tapşırığından təxminən 20-si E-yə keçir, B-də ~40 qalır.
2. **Bir dərsdə eyni şablon ardıcıl iki dəfə gəlmir.** 19 dərsdə ikinci tapşırıq başqa şablona keçir: məsələn çat + çat → B + E, forma + forma → C + G.
3. **B şablonunun içində də fərq var:** qrup çatı / iki nəfərlik çat / bildiriş siyahısı. Hər bölmədə masa rəngi və telefon qabı dəyişir. Bunlar kodla edilir, şəkil lazım deyil.
4. **Adamlar və fon:** A şablonunda eyni personaj üçlüyü bir bölmədə 2 dəfədən çox ardıcıl gəlməməlidir. Hədəf adam həmişə eyni yerdə (məs. solda) durmamalıdır.
5. **Material rəngi rejimi göstərmir.** Qeyd rəngi (sarı, ağ, çəhrayı) təsadüfidir, cavaba bağlı deyil.

## e) Mövcud resurslar, yeni art, kod, ziddiyyətlər, performans, oflayn

**Mövcud resurslarla işləyənlər** (DİQQƏT: bu fayllar yalnız `docs/ekran-v2/vizual/cut`-dadır, tətbiqdə deyil — sondakı “Düzəliş raundu”na bax):
- `bg_party_room`, `curly_neutral` / `curly_talk`, `glasses_neutral` / `glasses_talk`, `bun_neutral` / `bun_talk`.
- Kağızlar: `sticky_note`, `note_torn` (çəhrayı qeyd maketdə CSS `hue-rotate`-dir; RN-də yoxdur, tətbiqdə əvvəlcədən rənglənmiş `sticky_note_pink.webp` ~8 KB lazımdır). Həmçinin `backpack`, `tea_cup`, `business_card`, `pushpin`.
- Personaj avatarları: `ilora_neutral`, `lamir_neutral`, `tessa_neutral`, `bun_neutral` (çatda dairəvi kəsik). 16 Dek audit: halqa və fon koddandır (`Avatar`, `TaskScreens.tsx:24-45`: 2 px halqa — İlora #5B21B6, Lamir #F27A12, Tessa #14B8A6, fon #FFF1DA); içindəki kəsik art yenidir (təxmini). Personajı olmayan adam (çatdakı Nora) kodun neytral dairəsi ilə çəkilir.

**Kodla çəkilənlər (bunlar üçün şəkil lazım deyil):**
- Qapı və qar, boş ad kartı və cızma, taxta masa, telefon cihazı, sxematik xəritə və bayraq nişanları, avtobuslar.
- Dəhliz qapıları, kafe lövhəsi menyusu, bildiriş kartları.
- Emoji reaksiyaları: 👋 ✍️ 🤝. Əl sıxma şəkli yoxdur, ona görə 🤝 ilə əvəz olunub.

**Ağız hərəkəti:** R1-də yoxdur. Cavabdan əvvəl səs olmur, cavabdan sonrakı səs isə diktorundur. Poza dəyişməsi var: neutral → talk (Ali, ortadakı qonaq).

**NEW ART NEEDED (vacib deyil, sonrakı mərhələ):**

| Nə | Say | Təxmini ölçü (webp) | Tapşırıqlar |
|---|---:|---:|---|
| Ailə albomu fiqurları (baba, nənə, qız, oğul, körpə, ata/ana) | 6 | ~22 KB × 6 ≈ 130 KB | H şablonu, 16–19 tapşırıq (U4) |
| Yemək propları: tort, şorba, çörək, sendviç | 4 | ~15 KB × 4 ≈ 60 KB | U6 menyu / sini (~10). Menyuda emoji kifayətdir, sinidə şəkil lazımdır |
| Əşyalar: palto, ayaqqabı, kitab, qələm | 4 | ~15 KB × 4 ≈ 60 KB | U5 hara / son (~11) |
| Fonlar: idman zalı, dil klubu, kafe piştaxtası, ofis | 4 | ~45 KB × 4 ≈ 180 KB | ~10 tapşırıq. Küçə və dəhliz kodla çəkilə bilər |
| **Cəmi** | **18** | **≈ 430 KB** | Tətbiq ~44 MB-dır (səs). Artım ~1%-dir |

**Yeni kod lazımdır** (bu mərhələdə yazılmır):
- ActEngine-in `give` lövhəsi: sürüşdürmə + toxunma, əldə saxlanan qeyd, seçimi dəyişmək. Kataloqda “çatışmayan kod” kimi yazılıb.
- Material komponentləri: `PaperNote`, `PhoneOnDesk` (`ChatThread`-i telefon qabığına salır, `TaskScreens.tsx:161`; 16 Dek audit: balon, 17 px mətn və hər mesajın vaxtı `ChatThread`-dəndir, qrup başlığı “Kurs · 3 nəfər” və balondakı ad isə `ChatThread`-də yoxdur — təklifdir, sahib qərarı), `ContactList`, `WallMap` (bayraq nişanları), `NotificationStack`, `DoorRow`.
- Mövcud `MenuBoard`, `OrderSheet`, `FormSheet` (EKRAN_MEXANIKALARI §3.5) yeni üslubda istifadə olunur.
- `ResultPanel` dəyişmir. Düz paneldə mövcud `listen` / `onSay` (diktor) işlədilir: kod onu yaşıl “TƏLƏFFÜZÜ DİNLƏ” kartı və hər ifadə üçün bir `SayChip` kimi çəkir (`LessonSheets.tsx:111-114`), tək “Qeydləri dinlə” düyməsi kimi yox (16 Dek audit — əvvəlki cümlə səhv idi). `listen` hər düz panelə gedir, köməklə düz də daxil (`DesignLesson.tsx:1314`).

**Ziddiyyətlər və seçilən yol:**
- Təsdiqlənmiş qərarlarla ziddiyyət yoxdur: cavabdan əvvəl səs yoxdur, nəticə 1/2/5-dir, ilk səhv yazılır, məşq boz paneldədir, xal və irəliləmə dəyişmir.
- **“Doğru yer buradır”** başlığı 360 px-də flag düyməsi ilə birlikdə 2 sətirə keçir. Bu, kodun real davranışıdır (`title flexShrink`). Mətni dəyişmədim, çünki təsdiqlənib.
- **Hədəfləri azalt:** data “bir qeyd öz qonağına qoyulur” deyir. Maketdə Hello! seçilib. Kodda bu, data sırasındakı ilk düz cüt olmalıdır.
- **Köhnə səslər** (girl Hello!, boy What's your name?) cavabdan əvvəl işlənmir. Cavabdan sonra diktor səsi çalınır, personaj səsi yox. Qeydi İlora yazıb, amma oxunan mətndir. Bu, qayda 22-yə uyğundur.

**Performans (DAN-13, zəif Android):**
- Bir fon (25 KB) + 3 fiqur (~20 KB) + 2 kağız şəkli. Hamısı webp-dir.
- Animasiyalar yalnız `transform` / `opacity` ilə: nəfəs, qaldırma, oturma, sıçrayış.
- Sürüşdürmə zamanı ancaq bir element hərəkət edir. `filter: drop-shadow` sürüşdürmə zamanı ağır ola bilər. Tətbiqdə kölgə statik şəkil və ya `elevation` olmalıdır.
- `prefers-reduced-motion` və ya zəif cihazda animasiyalar söndürülür. Bütün dekor animasiyaları (♪, nəfəs) birlikdə dayandırılır.

**Oflayn:** Şəkillər hələ tətbiqdə deyil; `assets/`-ə əlavə olunandan sonra hamısı tətbiqin içində olacaq. Cavabdan əvvəl səs olmadığı üçün tapşırıq **internetsiz tam işləyir**. “TƏLƏFFÜZÜ DİNLƏ” çipləri üçün diktor faylı lazımdır. U1–U4-də fayllar tətbiqin içindədir. U5+ səsləri endirilməyibsə, düymə gizlənir. Nəticə buna görə dəyişmir.

## f) Özümü qiymətləndirmə (10 üzərindən, dürüst) və suallar

| Meyar | Köhnə R1 | Yeni R1 | Qeyd |
|---|---:|---:|---|
| Vizual keyfiyyət | 5 | 7.5 | Masa və kağızlar canlıdır. Kodla çəkilmiş xəritə, avtobus və qapı sadədir, “illüstrasiya” səviyyəsində deyil |
| Orijinallıq | 5 | 7.5 | “Masada telefon” və “kağızı əlinə ver” fərqləndirir |
| İstifadə rahatlığı | 6 | 8 | İki yol var: sürüşdür və ya toxun. Seçim dəyişir. Hədəflər ≥44 px-dir |
| Digər ekranlardan fərq | 4 | 7.5 | Səs düyməsi yoxdur, material böyükdür. A şablonunun quruluşu (adamlar + aşağıda əşya) L1-ə yenə bir az bənzəyir |
| Real həyat hissi | 6 | 8 | Qapı, boş ad kartı, bildiriş vaxtı, menyu lövhəsi |
| Öyrənməyə faydası | 6 | 7.5 | Oxu + vəziyyət məntiqi. Cavabdan sonra səs bağı var |
| Koqnitiv yük | 6 | 7 | 3 qeyd + 3 vəziyyət A1 üçün ağırdır. Kömək 2 bunu azaldır |
| Oxunaqlılıq | 6 | 8.5 | İngiliscə mətn 15–17 px ExtraBold, dekorativ şrift yoxdur |
| Kiçik ekrana uyğunluq | 6 | 8 | Scroll yoxdur. İpucu açılanda səhnə kiçilir, fiqurlar ~140 px-ə düşür |
| Texniki reallaşdırılma | 7 | 7 | `give` lövhəsi və material komponentləri yeni koddur |
| Monotonluq riski (uzun müddət) | 3 | 6.5 | Şablonlar var, amma 62 çat tapşırığı ən çətin hissədir. Plan qaydası tətbiq olunmasa, risk qalır |

**Zəif tərəflər:**
- Əldə tutulan qeyd fiqurun gövdəsini örtür.
- Emoji reaksiyaları uşaq oyununa yaxınlaşa bilər. Lazım olsa, ancaq poza və sıçrayış qalsın.
- Xəritə sxematikdir, coğrafi cəhətdən dəqiq deyil.
- Material ailəsi sayları açar sözlərlə tapılıb, əl ilə yoxlanmayıb.

**Sahib üçün suallar:**
1. Qeyd əldə **mətni görünən** halda qalsın (indiki maket, gövdəni örtür), yoxsa kiçilib ancaq rəngli kağız görünsün, mətn isə toxunanda açılsın?
2. Düz cavabdan sonra emoji nişanları (👋 ✍️ 🤝) qalsın, yoxsa yalnız poza və sıçrayış olsun?
3. Cavabdan sonra diktor səsi (kodun “TƏLƏFFÜZÜ DİNLƏ” kartı; əvvəl “Qeydləri dinlə” adlanırdı) R1-in hamısında olsun? Bu, oxu bacarığını dəyişmir, ancaq vaxt aparır.
4. Çat tapşırıqlarının ~20-si “bildiriş + dünya” (E) şablonuna keçsin? Bu, data işidir: situasiya mətni dəyişmir, ancaq `board` tipi dəyişir.
5. Albom (H) üçün 6 ailə fiquru (~130 KB) indi çəkilsin, yoxsa U4-ə qədər gözləsin?

---

## Düzəliş raundu (15 dekabr 2026, 3 qiymətləndiricidən sonra)

**MUST — qeydlərin başlanğıc sırası cavabı verirdi.** İndi masada sıra qarışıqdır:
- Alinin altında `Nice to meet you.`
- Boş kartlı qonağın altında `Hello!`
- Noranın altında `What's your name?`

Heç bir qeyd öz qonağının altında deyil. Eyni qayda məşq cəhdində (R1_09) və interaktiv çərçivədə də işləyir.

Kod üçün data qaydası: R1 və L1 uyğunlaşdırma lövhələrində başlanğıc sıra elə qarışdırılır ki, heç bir element öz hədəfinin qarşısında durmasın. Sıra təsadüfi deyil, sabitdir, ona görə yoxlama skripti onu tuta bilər.

**MUST — Gürcüstan bayrağı.** R1_22-də indi əsl beş xaçlı bayraq var: böyük qırmızı xaç və 4 kiçik xaç (SVG). Nişan 44 px-dir. Kodda bayraq bir ortaq komponentdə (`FlagBadge`) olsun ki, S2 ilə R1 eyni şəkli işlətsin.

**MUST — art haqqında düzlük.** Əvvəl yazmışdım ki, pilot üçün yeni art lazım deyil. Bu, səhv idi.
- `cut/*.webp` faylları **tətbiqdə yoxdur**. Onlar yalnız `docs/ekran-v2/vizual/cut`-dadır: 56 fayl, cəmi ~1.4 MB.
- Tətbiq bu gün yalnız `assets/characters/{girl,boy,friend}.webp` (256×256) daşıyır (`TaskScreens.tsx:26`).

Pilot `d4_c02` üçün `assets/`-ə bu fayllar əlavə olunmalıdır:

| Fayl | KB |
|---|---:|
| bg_party_room.webp | 25 |
| curly_neutral.webp + curly_talk.webp | 21 + 23 |
| glasses_neutral.webp + glasses_talk.webp | 22 + 24 |
| bun_neutral.webp + bun_talk.webp | 17 + 18 |
| sticky_note.webp + note_torn.webp | 8 + 13 |
| backpack.webp | 16 |
| sticky_note_pink.webp (yeni, əvvəlcədən rənglənmiş) | ~8 |
| **Cəmi** | **~195 KB** |

Digər rejim çərçivələri üçün əlavə fayllar: `tea_cup` 20 KB, `business_card` 6 KB, `pushpin` 10 KB, avatarlar üçün `ilora_neutral` 21 KB, `lamir_neutral` 23 KB, `tessa_neutral` 21 KB.

Bütün cut dəsti ~1.4 MB-dır. Onu tətbiqə qoymaq üçün sahibin razılığı lazımdır (AGENTS 16).

**HD pozlar.** Pilotda fiqurlar ekranda belə hündürlükdə çəkilir:
- tapşırıq vaxtı ~170 px;
- nəticə vaxtı ~250 px.

Mənbə şəkil ~420 px-dir. 3x telefonda iti görünmək üçün ~510–750 px lazımdır. Ona görə pilot bölməsinin başında “HD poz lazımdır” qeydi var.

Lazım olan HD fayllar: curly ×2, glasses ×2, bun ×2. Cəmi **6 fayl, hər biri ~45 KB, ≈ 270 KB**. Bunlar yuxarıdakı 6 pozanın yerinə gəlir, fərq ~+145 KB-dır.

Alternativ: nəticə vaxtı səhnəni böyütməmək. Onda fiqurlar ~170 px qalır və 2.5x keyfiyyət qəbul edilir.

**SHOULD — “Bir daha baxaq” düymələri.** R1_08-də indi iki düymə var:
- əsas qırmızı düymə “Yenidən cəhd et”;
- kapsul “Davam et”.

Öyrənən məcburi məşqdə qalmır. Bu, L1_08 ilə eyni qaydadır.

**SHOULD — “Doğru yer buradır” iki sətirə keçirdi.** Yalnız boz paneldə dəyişiklik etdim: flag düyməsinin eni 40 px-dən 30 px-ə, aralıq 10 px-dən 8 px-ə endi. Şrift 26 px qalır, başlıq indi bir sətirə sığır. Flag-ın toxunma sahəsi kodda `hitSlop={10}` ilə yenə 44 px-dən böyükdür. **16 Dek audit: bu dəyişiklik geri alındı** — kodda flag 40×40, aralıq 10-dur (`LessonSheets.tsx:225, 258`); başlıq yenə 2 sətirə keçir (kodun real davranışı).

**SHOULD — L1 ilə eyni kompozisiya.** Qismən etdim:
- Kağız qatı böyüdü: masa 136 px-dən 150 px-ə, qeyd mətni 17 px-dən 18 px-ə.
- Fiqurlar bir az kiçildi.
- Ekranın aşağı ~45%-i indi oxunan kağızdır. Səs balonu və ▶ yoxdur.

Etmədiyim: qonaqları bir-bir qapıdan gətirmək. Səbəb: üç vəziyyət (gəlir / adı bilinmir / tanışdır) eyni anda görünməlidir ki, öyrənən onları müqayisə etsin. Silueti L1 tərəfində dəyişmək daha ucuzdur (məsələn, L1-də əşya öyrənənin əlində olsun). Bu barədə koordinator qərar verir.

**SHOULD — şablon toqquşması.** R1_22-nin bayraqları S2_16-ya bənzəyir. Təklifim:
- Bayraq nişanı ortaq komponent olsun.
- “Divar xəritəsi” kompozisiyası yalnız R1-də olsun. S2 bayraqları xəritəsiz qalsın.

**SHOULD — veb CSS-in RN-də əvəzi.**
- `hue-rotate` → əvvəlcədən rənglənmiş webp (~8 KB).
- `filter: drop-shadow` → `elevation` və ya şəklin içinə bişmiş kölgə.
- Taxta və mantar naxışı (`repeating-linear-gradient`) → `expo-linear-gradient` və kiçik təkrarlanan tekstura (~5 KB), ya da düz rəng.
- Xəritə, bayraq, avtobus, qapı → `react-native-svg`.

**Ortaq qərarlar.**
- 1, 2, 5 (Yoxlanmadı düyməsi, klaviatura, səs tanıma) R1-ə aid deyil: R1-də mikrofon, klaviatura və Yoxlanmadı nəticəsi yoxdur.
- 6 qorunur: ilk səhvdə düz yer göstərilmir, tapşırığın ortasında tam nəticə paneli yoxdur.
- 7: çip solda, Kömək sağdadır, L1 ilə eyni. Böyük tünd-bənövşəyi səth yoxdur.

---

## Cilalama raundu: R1-in öz kompozisiyası (oxu birinci)

**Problem.** İki qiymətləndirici yazdı ki, L1 və R1 pilotları eyni şablondur: üç nəfər bir sırada durur, əşya aşağıdadır, onu bir nəfərə verirsən. L1 artıq dəyirmi masa ətrafında, üç dərinlikdə oturan insanlara keçib.

**Yeni R1 kompozisiyası:**
- **Yuxarıda dar “qapı zolağı”.** Üç kiçik foto-kart, hər biri ~98 px. Hər kartda qonağın vəziyyəti var:
  - Alinin kartında açıq qapı, qar və çanta;
  - ortadakı qonağın yaxasında boş ad kartı;
  - Noranın kartında “Hi! I'm Nora.” balonu.
- **Aşağıda mantar lövhə.** Səhnənin ~65%-ni tutur. Üç böyük qeyd (18–19 px mətn) qırmızı sancaqla vurulub və pilləli düzülüb: yuxarı – aşağı – yuxarı. Göz əvvəl mətnə gedir, sonra adamlara.
- **Qeydi vermək.** Qeyd karta keçəndə kartın aşağı yarısından asılır. Qonağın üzü açıq qalır.
- **Nəticə vaxtı.** Lövhə gizlənir, kartlar hündürləşir. Fiqurlar sabit hündürlükdədir (270 px), ona görə üzlər kəsilmir. Reaksiyalar (poza, ✍️, 👋, 🤝) kartın içindədir.

**Başlanğıc sırası qarışıq qalır.** Lövhədə: `Nice to meet you.` (sol, yuxarı) · `Hello!` (orta, aşağı) · `What's your name?` (sağ, yuxarı). Heç bir qeyd öz qonağının sütununda deyil. Məşq cəhdi və interaktiv çərçivə eyni sıranı işlədir.

**Qorunanlar:** cavabdan əvvəl səs yoxdur, ingiliscə mətn ≥15 px, toxunma hədəfləri ≥44 px, bütün qərarlar.

**Silüet fərqi:**
- **L1:** oturan qrup, səs balonları, əşya öyrənənin əlində.
- **R1:** yuxarıda kiçik portret zolağı, aşağıda böyük kağız lövhə. Səs elementi yoxdur.

**Art:** yeni art yoxdur.
- Mantar lövhə, sancaq, qapı və qar kodla çəkilir.
- HD poz ehtiyacı azalıb: tapşırıq vaxtı fiqurlar ~180 px-dir, yalnız nəticə vaxtı 270 px olur. HD hesabı əvvəlki bölmədəki kimi qalır.

**Yeni veb effektləri üçün RN əvəzləri:**

| Veb (maket) | RN / Expo Go |
|---|---|
| Mantar nöqtələri: `radial-gradient` fon naxışı | Kiçik təkrarlanan webp tekstura (~4 KB) `ImageBackground resizeMode="repeat"` ilə, ya da düz rəng `#C99A66` |
| Sancaq (`::before` + `radial-gradient`) | `react-native-svg` `Circle` + `RadialGradient`, ya da 1 kiçik PNG |
| Qeyd ölçüsü `min(116px, 50cqh)` (container query) | Lövhənin hündürlüyü `onLayout` ilə ölçülür. Qeydin eni = `Math.min(116, h*0.5)` |
| Kartın içində kəsilmiş fiqur (`overflow:hidden` + 185% hündürlük) | `View overflow:'hidden'` + `Image` mütləq ölçü ilə (RN-də işləyir) |
| `filter: drop-shadow` | Android `elevation`, ya da şəklə bişmiş kölgə |
| `hue-rotate` (çəhrayı qeyd) | Əvvəlcədən rənglənmiş `sticky_note_pink.webp` (~8 KB) |
| `filter: saturate` (Kömək 2-də sönük kart) | Kartın üstünə yarımşəffaf ağ `View` (opacity .45) |

**Yoxlama:** `check-maket` 21 çərçivənin hamısında OK verir, animasiya keçidi də OK-dir. İnteraktiv çərçivə Playwright ilə yoxlandı: sürüşdürmə, toxunma və “Əla!” işləyir, R1 JS-ində xəta yoxdur.

---

## Sahib, 16 Dek: qeyd personajın aşağı hissəsinə düşür, üz örtülmür; nəticədə üz kəsilmir

- **Tapşırıq vaxtı.** Verilən qeyd kartın aşağı kənarından asılır: yaxadan aşağı (`.held` `top:82px`), çənədən aşağıda. Seçilən qeyd artıq yuxarı qalxmır: bənövşəyi halqa və böyük kölgə alır (`.held.sel`). “Oturma” animasiyası da yuxarıdan düşmür. Bu, R1_03, R1_04, R1_05, R1_12, R1_13 və interaktiv çərçivəyə aiddir (JS eyni CSS siniflərini işlədir).
- **Lövhə.** Kartların altındakı zolaq asılan qeydlər üçün boş qalır: yuxarı sıradakı qeydlər 32 px aşağı düşdü. Lövhənin yan boşluğu götürüldü, qeydlər kartların altına düzləndi. Sütunlar indi şaquli üst-üstə düşür, ona görə qeydin eni 100 → 98 px oldu, yırtıq kağız 108 → 100 px. Mətn ölçüsü (18–19 px) dəyişmədi. Kömək mətni açıq olan çərçivələrdə ölçü əvvəlki kimidir (83–90 px).
- **Nəticə.** Fiqur 270 px-dən 172 px-ə endi (orta plan, qərar 5a). Başın hamısı 95 px enində kartın içinə sığır, üz mərkəzdədir. Fiqur kartın aşağısında dayanır, qeyd onun aşağı hissəsindədir. Bu bənd yuxarıdakı “270 px” və “kartın aşağı yarısından asılır” sətirlərini əvəz edir.
- **Səhv paneli** (qərar 6): əsas düymə “Yenidən cəhd et”, “Davam et” kapsuldur. Statik R1_08-də və interaktiv çərçivədə yoxlandı.
- **Yoxlama:** `check-maket` — 21 çərçivənin hamısı OK, animasiya keçidi OK. İnteraktiv çərçivə Playwright ilə klikləndi (sürüşdürmə, toxunma, seçimi dəyişmək, səhv → məşq → boz panel, Kömək 1–3, köməklə düz), JS xətası yoxdur. Telefonda baxılmayıb.

## Audit düzəlişləri (16 dekabr 2026, maket ↔ kod)

- **89 / 95 — düz paneldə dinləmə.** “Qeydləri dinlə” kapsulu çıxdı. R1_06, R1_07, R1_14 və interaktiv çərçivədə kodun yaşıl “TƏLƏFFÜZÜ DİNLƏ” kartı var (#ECFDF5, 1 px #A7F3D0, radius 18, padding 14, başlıq 13 px), üç ağ `SayChip`: Hello! / What's your name? / Nice to meet you. Sinif və markup S1.html ilə eynidir (`.mint`, `.lbl.g`, `.chips`, `.sc`).
- **90 — “çalır” halı.** ⏸ və səs zolaqları çıxdı. Çip dəyişmir; oxunan qeyd yalnız səhnədə işıqlanır (`.held.playing`, maket təklifi).
- **93 / 94 — Kömək kapsulu.** Hər çərçivədə lavanda (`tone soft`), 38 px (`capsuleSmall`); boz “istifadə olunub” halı və 44 px çıxdı.
- **96 — boz panel.** Flag 40 px, aralıq 10 px, başlıq 2 sətir. Boz fon (#F3F2F8) kodda yoxdur (panel həmişə ağdır): yeni V2 `ResultPanel` variantıdır, sahibin təsdiqini gözləyir (L1, S2 ilə bir resept olmalıdır).
- **97 / 98 — çat və avatarlar.** Yuxarıdakı e) bəndlərinə bax.
- **Yer məsələsi (təxmini, kod dəyişikliyi lazımdır).** Üç çipli kart 193 px-dir; 360×640-da kodun paneli ~428 px (köməklə ~454 px) olur və səhnəyə 112 / 86 px qalır. Kodda panelin orta hissəsi (253 / 279 px) `ScrollView` limitinə (pəncərənin 45 %-i, 288 px, `LessonSheets.tsx:73-75`) çatmır, sürüşmə olmur — kartın hamısı düymənin üstündə görünür, səhnə kiçilir. **Yekun yoxlama (16 Dek):** maketdə də üç çip R1_06, R1_07, R1_14 və interaktivdə düymənin üstündə tam görünür (əvvəl 3-cü çip düymənin altında qalırdı). Səhnə 150 px qalır (qayda 9; 130 px-də qeydlər üzləri örtür), yer paneldən alınıb: alt boşluq 18 px (kodun minimumu), səhnə–panel boşluğu 0; **təxmini**: yaşıl kartın daxili boşluğu 10 px (kodda 14), aralıqlar 6 px (kodda 10/8), panel aralıqları 10 px (kodda 12); R1_14-də (köməklə) daha sıx: panel aralıqları 8 px, tutacaq 13 px, kartın boşluğu 8 px. 150 px səhnədə fiqur kiçilir ki, baş bütöv qalsın və qeyd çənədən aşağıda olsun (sahib, detal 5); reaksiya emojisi kartın yuxarı sağ küncünə keçdi.
- **Toxunulmayanlar (sahib qərarı gözləyir):** 91 (Kömək vərəqi / inline), 92 (nişan mətni), 99 (başlıq + situasiya kartı).
- **Yoxlama:** `check-maket` — 21 çərçivə OK, animasiya keçidi OK. İnteraktiv Playwright ilə: düz → çiplər → sıfırla, səhv → məşq → boz panel, Kömək 1–3 → köməklə düz; konsol xətası 0. Telefonda baxılmayıb.
