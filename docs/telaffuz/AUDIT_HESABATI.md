# Tələffüz auditi — Bölmə 1–6 (EN), 18 Dek 2026 — 1-ci mərhələ

Bu mərhələdə kod, dərs faylları və səslər dəyişdirilməyib. Bu sənəd hesabatdır. Standart təklifi `STANDART_EN.md`-dədir, baza və yoxlama planı `BAZA_VE_YOXLAMA_PLANI.md`-dədir, maket `maket/oncesi_sonrasi.png`-dədir.

## 1. Nə yoxlanıb, necə
- **Inventar.** Bütün dərslərdən tələffüz sahələri çıxarılıb. Buraya V2 ekranları, təkrar (review) variantları və pool tapşırıqları da daxildir. Yoxlanan sahələr: Yeni söz kartı `pronunciation`/`reading`, dərs lüğəti `vocabulary`, "Dinlə və təkrarla" `repeat.reading`/`repeat.stress`. Nəticə: **472 qeyd**.
  - Bunlar **282 unikal söz/ifadəyə** çevrilib: 126-sı tək söz, 156-sı ifadə və ya cümlə. İçlərində **253 ayrı söz** var. Hər unikal giriş yalnız bir dəfə yoxlanıb.
  - Tam siyahı: `audit/inventar.csv`.
  - Skriptlər: `audit/extract.cjs`, `audit/inventory.cjs`.
- **Mətnlərdəki tələffüz iddiaları.** İzah, qeyd, ipucu və lüğət mətnlərində tələffüz haqqında 349 sətir tapılıb. Onlardan tələffüz iddiası olanlar ayrıca yoxlanıb (“feyvərit”, bı-NE-nız, “dilin ucu dişlərin arasında” və s.).
- **Mənbə.** Əsas mənbə CMUdict-dir (Carnegie Mellon, US, 135 min söz). Hər giriş onunla tutuşdurulub.
  - Auditorlar işləyəndə lüğət saytları bağlı idi, onlar yalnız CMUdict-ə əsaslanıb. Sonra icazə verildi: Cambridge US və Oxford NAmE IPA-ları avtomatik yığılıb və müqayisə olunub (§8). Merriam-Webster ilə avtomatik müqayisə aparılmayıb.
- **Auditorlar.** Üç Sonnet auditoru paralel işləyib: 1–141, 142–282 və mətnlər. Cədvəlləri: `audit/sozler_1-141.md`, `audit/sozler_142-282.md`, `audit/izah_metnleri.md`.
  - Auditorların "təklif olunan oxunuş" sütunu **qaralamadır**. Onlarda format səhvləri var (məs. "LƏng-qwic", cümlədə artıq böyük heca).
  - Son oxunuşlar 2-ci mərhələdə standarta görə bazada yazılacaq və yenidən yoxlanacaq.
- **Rəqəmlər.** Aşağıdakı sistemli rəqəmləri auditorların sözünə əsaslanmadan, birbaşa məlumatdan saydım. Hər ifadənin sözləri CMUdict-də yoxlanıb, `[ölkə]` kimi yer tutucusu olan girişlər çıxarılıb, oxunuşu olan 264 giriş sayılıb. Yekun yoxlayıcı da bu rəqəmləri yoxlayıb.
- **Lüğət yoxlaması.** Sahib 18 Dek-də Cambridge, Oxford və Merriam-Webster saytlarına icazə verdi. Cambridge US və Oxford NAmE IPA-ları bütün sözlər üçün yığılıb: `audit/lugetler.json` və §8.
- **Səslər dinlənməyib** (§5).

## 2. Ümumi nəticə
Oxunuşlar **dörd fərqli sistemlə** yazılıb. Bunun səbəbi ortaq mənbənin olmamasıdır: hər dərs sözü yenidən yazır. Ən ciddi səhvlər Azərbaycan dilində olmayan səslərdədir: w, ð, æ, ɝ, uzun saitlər. Vurğu demək olar heç yerdə göstərilmir.

| Problem (sistemli) | Unikal giriş | Nümunə | Ciddilik |
|---|---|---|---|
| /w/ → "u" (və ya w-siz) | 29 | twelve "tuelv", water "uotır", what's "uats", one "uan" | A — w səsi "u+sait" kimi iki səsə bölünür |
| /w/ → "v" | 3 | what's your favorite food "vots…", sandwich "sendviç", language "lənqvic" | A — öyrənəni açıq-aşkar v səsinə aparır |
| /ð/ → "th" (θ ilə eyni) | 26 | brother "bra**th**ər", this, they're, mother, the | A — səsli ð səssiz θ kimi öyrədilir |
| /ð/ → "d" | 1 | that's all, thanks "dets ol…" | A |
| /æ/ → "e" | 16 | bag "beq" (bag/beg qarışır), apples "epılz", salad, sandwich | B — standartda ə |
| zəif sait "ı" ilə | 17 | sugar "şuqır", bananas "bıne-nız", chocolate "çoklıt" | B — başqa yerlərdə "ə", sistem qarışıqdır |
| /ɝ/ → "ö" | 12 | her "hör", Germany "cörməni", Turkey "törki", thirsty, work "uörk" | B — ö yumrudur, ɝ yumru deyil |
| uzun sait qısa yazılıb | çox (auditor cədvəlləri) | thirteen "**th**ırtin", fifteen "fiftin", please "pliz", tea "ti" | B (-teen sözlərində A: 15/50 fərqi uzunluq və vurğu ilə eşidilir) |
| "g" hərfi (Az g yumşaqdır) | 2 | again "əgen", great "greyt" | B |
| oxunuş yoxdur | 9 | umbrella, pen, chair, Mr, Ms, and you, thirteen–nineteen | B |
| vurğu göstərilməyib | CMU-ya görə çoxhecalı 72 tək sözdən oxunuşu olan 70-in 70-i (bananas-da yalnız defis var, vurğu yox) | sugar, chocolate, umbrella | B |
| vurğu formatı qarışıqdır | — | BÖYÜK Az hərf (am-BRE-lə), BÖYÜK latın (thir-TEEN, under-STAND), qalın (**fey**vərit, di**li**şəs), heç nə | C |

## 3. Ayrı-ayrı A səhvləri (öyrənəni səhv səsə aparır)
1. **w → v:**
   - what's your favorite food → "vots yor **fey**vərit fud";
   - sandwich → "sendviç";
   - language → "lənqvic". Burada /ŋɡw/ "nqv" yazılıb.
2. **ð → d:** that's all, thanks → "dets ol thenks".
3. **don't → "dont":** "ay dont həv". Düzü /doʊnt/ "dount"-dur. Eyni söz başqa girişlərdə "dount" yazılıb, yəni eyni söz fərqli girişlərdə fərqli yazılıb.
4. **sure → "şuə":** bu, r-siz UK formasıdır. US forması: şur.
5. **"Dinlə və təkrarla" kartında vurğu səhv sözdədir:** She's an engineer → vurğu sözü **an** göstərilib. "an" bilərəkdən seçilib, çünki qeyd birləşməni izah edir ("ənencinir"). Amma əsas vurğu en-cə-NİR-dədir. Təklif: birləşmə ‿ ilə göstərilsin, vurğu isə NİR hecasında: `şiiz ən‿en-cə-NİR`.
6. **-teen rəqəmləri:** thirteen, fourteen, fifteen… "tin" ilə yazılıb, həm qısa, həm vurğusuz. -teen/-ty fərqi (13/30, 15/50) məhz uzun "ii" və vurğu ilə eşidilir.
7. **Kodda görünüş səhvi: 54 vurğudan 22-si ekranda görünmür.** "Dinlə və təkrarla"dakı 54 vurğu işarəsinin **22-si göstərilmir**. `PhraseCard` vurğu sözünü bütöv sözlə və böyük-kiçik hərfə həssas axtarır (`\bstress\b`, `TaskScreens.tsx` ~974). Bu 22 yerdə isə ya hecanın parçası yazılıb, ya da hərfin böyüklüyü uyğun gəlmir:
   - "fa" (father), "li" (delicious), "tea" (teacher), "Tur" (Turkey), "teen", "seven" (cümlədə "Seven") və s.
   - Siyahı: `u2 d1b c5`, `u2 d7a c8`(+rev), `u3 d2a c7`(+rev), `u3 d2b c6`, `u3 d3a c6`(+rev), `u3 d3a_2 c10 rev`, `u3 d7_2 c2`(+rev), `u4 d2a c8`(+rev), `u4 d2b c8`(+rev), `u4 d7 c3`(+rev), `u4 d7_2 c7 rev`, `u6 d4 c2`(+rev), `u6 d6 c3`(+rev).
   - Bu, kod dəyişikliyi tələb edir: hecanın vurğusunu göstərmək. 2-ci mərhələyə aiddir.

## 4. Mətnlərdəki tələffüz izahları (`audit/izah_metnleri.md`)
- **Açıq-aşkar səhv (A) tapılmayıb.**
- **B:**
  - ð üçün yalnız "dilin ucu dişlərin arasında" deyilir. Səsin **səsli** olduğu (z kimi titrəyir) deyilmir, ona görə mother/brother/this θ kimi öyrənilə bilər.
  - "@ — at, 'et' yox" (Bölmə 2 Dərs 6) æ-ni "a" kimi öyrədir.
  - "epılz" æ-ni "e" kimi verir.
  - Really /ˈriəli/ yazılıb, US-də əsası /ˈrɪli/-dir.
  - "-teen-də vurğu həmişə sondadır" mütləq iddiadır. Sayarkən və ya ardınca güclü söz gələndə vurğu irəli keçə bilər.
  - Germany/Turkey "ö" ilə yazılıb.
- **Eyni sözün fərqli yazılışı:**
  - teacher: "Ti-çır" / "tiçər";
  - American: "a-ME-rican" / "ə-ME-rikən";
  - forty: "FOR-ty" / "FORdi";
  - eleven: "e-LE-ven" / "ilevn";
  - again: "a-GAIN" / "əgen";
  - umbrella: "um-BRE-lla" / "am-BRE-lə" / "ambrela".
- **Düzgün olanlar:** eight və nine-da oxunmayan hərflər, Ms. "miz", HAZ-bənd, en-ci-NİR, HAN-qri, ölkə adlarının vurğuları, hərf adları və "where w ilə: uer, ver yox" izahı. Sonuncunun fikri düzdür, amma yazılışı yeni standartda **w**er olacaq.

## 5. Səs ↔ yazılı oxunuş
- Səslər Google Chirp 3 HD ilə **en-US** dilində yazılıb (`scripts/tts-generate.py`). Aksent standartla uyğundur.
- **Heç bir səs faylı dinlənməyib.** Ona görə heç bir cüt "uyğundur" sayılmır.
- Fərq ehtimal olunan, qulaqla yoxlanmalı yerlər:
  - **Flap t:** water, thirty, forty, daughter, twenty və "it is" birləşmələri. Yazıda "t", US səsdə çox vaxt "d"-yə yaxındır.
  - **your-un zəif forması:** yazıda "yor". US nitqində adətən "yər" deyilir. Səsdə necədir, dinlənməyib.
  - **don't:** yazıda "dont". US forması /doʊnt/-dur. Səsdə necədir, dinlənməyib.
  - **-teen vurğusu:** sayma siyahılarında (Thirteen, fourteen, fifteen).
- Səs faylları avtomatik dəyişdirilmir. Fərq eşidilsə, ayrıca qərar verilir.

## 6. Sahibin qərarı lazım olan yerlər
1. **Flap t** "d" ilə yazılsın, ya "t" ilə? Təklif: "d" əsas, "t" alternativ. en-US səsin də belə deməsi ehtimal olunur, amma qulaqla yoxlanmayıb.
2. **/ð/ üçün "dh"** (θ "th"-dan ayrı)? Təklif: bəli.
3. **/w/ üçün "w"**, hazırda "u" yazılır? Təklif: bəli, xüsusi səs kimi.
4. **Zəif sait və /æ/ hər ikisi "ə"** ilə yazılsın? Bu sizin nümunələrinizə uyğundur: bə-NƏ-nə. /ɝ/ "ər" olsun, "ö" yox. Təklif: bəli. Fərqi vurğu (BÖYÜK heca) və Səs bələdçisi göstərir.
5. **/ŋ/:** "nk" və "nq" birləşmələrində adi hərflə, qalan yerlərdə **ng** ilə. Təklif: bəli.
6. **Şübhəli girişlər.** Bunlar ayrıca seçim istəyir:
   - Iran: /ɪˈrɑn/, /ɪˈræn/ və ya /aɪˈræn/;
   - email: İİ-meyl;
   - how are you: vurğu **are**-da, ya **you**-da;
   - Lamir və Azərbaycan adlarının ingiliscə vurğusu;
   - say listələrində bir vurğu, ya hər sözdə vurğu.
7. **Mənbə.** Giriş açıldı (sahib, 18 Dek). Cambridge US və Oxford NAmE nəticələri §8-dədir.

## 7. 2-ci mərhələ (təsdiqdən sonra)
1. Bazanı (`en.json`) 253 sözlə və 156 ifadə ilə doldurmaq. Bu, standarta görə edilir, və **bir Opus yekun yoxlaması** ilə tamamlanır.
2. `Reading`, `PhraseCard` və `GlossBody` görünüşünü dəyişmək. Buraya heca vurğusu və xüsusi səs tokeni daxildir. Sonra 5 ölçüdə `audit-fit` aparmaq.
3. Dərs fayllarındakı oxunuşları bazaya bağlamaq.
4. `check-pronunciation.cjs` yoxlamasını qoşmaq.
5. İzah mətnlərini düzəltmək: ð-nin səsli olması, æ, ö.
6. Bu dəyişikliklərin hamısı dərs və kod fayllarına toxunur. Ona görə fayl bölgüsü digər söhbətlə (S2) razılaşdırılandan sonra başlanacaq.

## 8. Lüğətlərlə tutuşdurma (Cambridge US, Oxford NAmE, CMUdict)
- **Yığım:** 246 ayrı söz yığılıb (`audit/fetchdict.py` → `audit/lugetler.json`).
  - Yalnız əsas sözün (headword) tələffüzü götürülür, törəmə sözlər (little → less, parent → parental) çıxarılıb. Cambridge US 239 sözü tapıb, Oxford NAmE 221 sözü.
  - Heç birində olmayanlar: Guliyev, Hasanova, B-A-K-U (adlar), twenty-five (birləşmə), where's, years (törəmə formalar). Adlar bazada `manual` statusu alacaq. Törəmə və birləşmə formalarının statusu tərkib hissələrindən götürüləcək.
  - Merriam-Webster-də IPA yoxdur, lüğətin öz işarə sistemi var. Ona görə onunla avtomatik tutuşdurma edilməyib.
- **Müqayisə:** dərslərdəki IPA hər sözlə ayrıca müqayisə edilib (`audit/compare.cjs`). İfadələrin IPA-sı da sözə bölünərək yoxlanıb, söz sayı uyğun gələndə.
  - Müqayisədə bunlar fərq sayılmayıb: heca nöqtəsi, ː, ˌ, ɚ/ər/ɝ, e/ɛ, flap (ɾ, t̬, t̮)/t. Bu fərqlər yazılış qaydasıdır və STANDART_EN §2a-da vahidləşir.
  - **215 sözün 199-u Cambridge US və ya Oxford NAmE ilə üst-üstə düşür.**
  - Daha **14-ü yalnız CMUdict ilə** üst-üstə düşür.
    - 8-i cəm və ya törəmə formadır (apples, eggs, glasses, keys, lemons, parents, shoes, years). Lüğətdə yalnız tək forması var.
    - Qalanları: favorite, eleven, the, what's, where's, Ms. Lüğət variantı fərqlidir, məs. favorite /ˈfeɪvərət/ — sonda ə, dərsdə ɪ. Hər ikisi US-də qəbul olunur, amma `dict` statusu üçün əl ilə baxılacaq.
  - **§2a-ya uymayan IPA yazılışı** (ː ilə): box /bɑːks/, laptop /ˈlæptɑːp/, wallet /ˈwɑːlɪt/, It's Lamir's /ˈlɑːmɪrz/. Səs düzdür, yazılış vahidləşəcək.
  - Qalan 2:
    - **number** /ˌnʌmbər/: əsas vurğu ˈ əvəzinə ikinci dərəcəli ˌ ilə yazılıb. Səhvdir, düzü /ˈnʌmbɚ/.
    - **twenty-five**: lüğətlərdə ayrıca giriş yoxdur. Hissələri (twenty, five) düzdür.
- **Nəticə:** IPA demək olar hər yerdə düzdür. Problemlər Azərbaycan hərfli **oxunuşdadır** (§2–§3): w, ð, æ, ɝ, uzunluq, vurğu. Ona görə 2-ci mərhələdə oxunuşlar bazada IPA-dan standart qaydalarla yenidən yazılacaq.
- **"dict" statusu:** girişin IPA-sı Cambridge US və ya Oxford NAmE ilə üst-üstə düşürsə, bazada `dict` statusu alır, mənbə adı da yazılır. İlk vəziyyət: 199 söz `dict`, 14 söz `cmu`.
- **Fonetik ekspert:** heç bir oxunuş fonetik ekspert tərəfindən yoxlanmayıb.
