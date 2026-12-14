# Ağıllı öyrənim sistemi və fərdi plan — BilTalk (9 dekabr 2026)

> Status: **PLAN.** Kod hələ yazılmayıb. Hər hissə ayrıca yazılır və hər hissədən sonra `check-all` işlədilir.
> İstifadəçinin şərti: xarici AI yoxdur (Gemini API yoxdur, əlavə pul yoxdur). Hər şey telefonda, qaydalarla işləyir.
> Dürüstlük: tətbiq “süni intellekt” iddia etmir. Öyrənənə sadə dillə deyilir: “Səhvlərinə görə seçilib”.

## 0. Artıq olanlar (kodda oxunub)

Bunlar silinmir, üstünə qurulur.

| Nə | Harada | Nə edir |
|---|---|---|
| Gündəlik təkrar | `utils/spacedReview.ts`, `store/reviewStore.ts`, `data/reviewSession.ts` | Bitmiş dərsin hər tapşırığı bir təkrar maddəsidir. Aralıqlar 1 → 3 → 7 → 14 → 30 gündür. Düz cavab bir pillə yuxarı, səhv cavab iki pillə aşağı aparır. Bir sessiyada ən çox 10 tapşırıq olur. Təkrarda versiya “eyni bacarıq, başqa situasiya”dır. |
| Qaydalar | `data/rules.ts`, `store/rulesStore.ts` | Hər Müəllim izahı bir qaydadır. Ondan sonrakı tapşırıqlar o qaydaya sayılır. Güc səviyyələri: new / weak / learning / strong. |
| 4 bacarıq | `utils/skills.ts`, `store/skillStore.ts` | Dinləmə, danışıq, oxu, yazı dərs-dərs sayılır. 7 gündən sonra solmağa başlayır. Bacarıq yoxlaması var. |
| Qarışıq təkrar | `utils/mixedPractice.ts` | Köhnə dərslərdən tapşırıqlar gətirir. |
| Lüğət testi | `store/vocabularyStore.ts` | `wrongWords` hər söz üçün səhv və düz sayını saxlayır. |
| Cavab yoxlaması | `utils/answerCheck.ts` | Hərf səhvini (Levenshtein) ayırır. |
| Başlanğıc sorğusu | `utils/onboarding.ts` | Məqsəd (gündəlik, təhsil, karyera, səyahət, digər), səviyyə (A1–B2 və ya test) və gündəlik vaxt (5 / 10 / 15 / 20 dəqiqə) soruşulur. Hazırda planda **işlədilmir**. |
| Tapşırıq nəticəsi | `utils/designLesson.ts` → `TaskRecord` | Saxlananlar: ilk cavab, Köməklə, təkrar nəticəsi, yoxlanmadı, texniki problem. |

Əsas qayda (dəyişmir): “Yoxlanmadı”, texniki problem və buraxılan tapşırıq **heç vaxt** dil səhvi sayılmır.

---

## 1. Səhv növləri

**Məqsəd:** sistem “səhv etdi”dən əlavə “**niyə** səhv etdi” sualına da cavab bilsin.

- **Siyahı (kodda, 9 Dek):** `src/utils/errorKinds.ts` → `ERROR_KINDS`, 18 növ. Bölmə 5-in 234 izahından çıxarılıb, `AZ_OYRENEN_SEHVLERI.md` ilə tutuşdurulub.

  | Növ | Öyrənənə görünən ad | Növ | Öyrənənə görünən ad |
  |---|---|---|---|
  | `article` | a / an / the | `do` | do / does (gələcək bölmələr) |
  | `be` | am / is / are | `verb-s` | Feldə -s (gələcək bölmələr) |
  | `question` | Sual qurmaq | `literal` | Sözbəsöz tərcümə (“color” artıq, “take” əvəzinə have) |
  | `plural` | Tək və cəm | `missing` | Buraxılan söz |
  | `pronoun` | he / she / it, this / that | `meaning` | Sözün mənası |
  | `possessive` | Kimindir: my, your, ’s | `spelling` | Yazılış |
  | `preposition` | Yer sözləri: on, in, under | `hearing` | Dinləyib anlamaq |
  | `order` | Söz sırası | `situation` | Vəziyyətə diqqət (rəng, yer, kimdə nə var) |
  | | | `reply` | Uyğun cavab (suala uyğun cavab növü) |
  | | | `polite` | Nəzakət |

  - Azərbaycanlı üçün ən vacibləri `pronoun` (he/she — ikisi də “o”), `be` (“çantam qaradır” — is yoxdur) və `literal`.
  - Siyahı məlumatla böyüyür: `other` variantlarının səhvləri növsüz qalır. Tez-tez rast gəlinən növsüz səhv yeni növ olur.

- **Növ haradan gəlir:**
  1. Yanlış cavab variantına (`Variant`) yeni sahə əlavə olunur: `kind?: ErrorKind`. Məzmunu yazan bunu qoyur: `pick(…, 'article')`, `other(…, kind)`, pool-da `[qısa izah, növ]`. Mətn əsasında təxmin edilmir.
  2. Ümumi səhvlərin (`COMMON_SLIPS`) öz növü var. Öz e-poçt ünvanının düzəlişi (`at`, `dot`) növ dəyişmir: bu, ingilis yazılışı deyil.
  3. Növ tapılmayan səhv növsüz qalır. Belə səhv qaydaya və bacarığa sayılır, növə sayılmır.
  4. Düz cavab tapşırığın bütün növlərini gücləndirir (tapşırığın variantlarındakı növlər — `taskKinds`). İki mesajlı tapşırıqda hər sahə öz növlərini sayır, ümumi növlər bir dəfə sayılır. Səhv cavab yalnız öz növünü zəiflədir. Yerləşdir, Profil və Uyğunlaşdır kartlarında yalnız birinci səhv yerin növü yazılır (izahda göstərilən).

- **Saxlanma.** Yeni `store/mistakeStore.ts` hər növ üçün düz və səhv sayını saxlayır. Köhnə cavabların çəkisi 14 gündə yarıya düşür. Zəif: son cavab səhvdirsə (son 28 gündə) və ya səhvlər çoxdursa. Möhkəm: düz cavablar səhvlərdən təxminən 3 çoxdursa. Yalnız **müstəqil ilk cavab** sayılır (gündəlik təkrar da daxil). Köməklə cavab və dərs sonundakı təkrar cəhd sayılmır. Bal heç vaxt dəyişmir.
- **Düzələn köhnə xəta (9 Dek):** `rulesStore` dərs ekranında yüklənmirdi. Qaydalar bölməsi açılmamış dərs keçiləndə (cavablar, “Başa düşdüm”) köhnə statistika, “görüldü” və ulduzların üstünə yazılırdı. İndi əvvəl yüklənir, sonra yazır (yeni `mistakeStore` də belədir).

- **Yoxlama skripti** `check-error-kinds.cjs`:
  - **Bütün bölmələrdə** (9 Dek-dən, istifadəçi qərarı) hər yanlış variantın (`other`-dən başqa) `kind`-i olmalıdır: əsas, təkrar və pool versiyaları. Yoxdursa skript səhv verir.
  - **Bölmə 1–4:** növlər cədvəldədir — `src/data/errorKindTags.ts` (1311 sətir, açar `dərs|tapşırıq|main/review|cavab`), dərslər yığılanda tətbiq olunur (`withKindTags`). Səbəb: o bölmələrin variantları köməkçi funksiyalarda və dövrlərdə qurulur; 1311 çağırışı əl ilə dəyişmək riskli idi. Hər izah əl ilə oxunub növ verilib (Bölmə 5 standartı: dinləmədə — `hearing`, an/yer uyğunsuzluğu — `situation`, deyilənə cavab deyil — `reply`, söz/cümlə mənası — `meaning`); Sonnet agenti yoxladı. Bölmə 1–4-də yanlış cavab dəyişəndə cədvəldəki sətir də dəyişir — skript köhnə sətri tutur.
  - Bölmə 5+ növü variantın özündə yazır (`pick(…, 'article')`).
  - Siyahıda olmayan növə icazə verməz.

## 2. Söz yaddaşı

**Məqsəd:** unudulan söz tez qayıtsın, bilinən söz vaxt aparmasın.

- **Maddə.** Lüğətimdəki hər söz ayrıca təkrar maddəsi olur (`w:<sözId>`). Eyni `spacedReview` funksiyaları işlədilir, yeni alqoritm yazılmır.

- **Siqnallar:**

  | Siqnal | Söz nə olur |
  |---|---|
  | Lüğət testində düz / səhv | Pillə yuxarı / aşağı |
  | İşarələnmiş yeni sözə toxunub mənasına baxdı | Söz tez qayıdır. Bu, səhv sayılmır. |
  | Sözün olduğu tapşırıq səhv oldu | Səhv sözlə bağlıdırsa (`meaning` və ya `spelling` növü), söz aşağı düşür |

- **Tapşırıq → söz əlaqəsi (kodda, 9 Dek).** `src/data/taskWords.ts` skriptlə qurulur: `node scripts/build-task-words.cjs` (qayda `scripts/lib/task-words.cjs`). Dərs dəyişəndə yenidən işlədilir, yoxsa `check-word-memory` səhv verir.
  - `check-taught` oxundu: o, hər ingilis sözünü ayrıca tanıyır (bütün mətnlərdə). Söz yaddaşı üçün bu çox genişdir — tapşırıqdakı hər söz səhvə görə düşərdi. Ona görə qayda belədir:
    - Yalnız **Lüğətim sözləri** sayılır (bu dərsin və əvvəlki dərslərin `vocabulary`-si, adlar yerinə qoyulmuş). Boşluqlu yazılar (`[nömrə]`, `{NE:B}`) sayılmır; “a · b” yazısında hər hissə ayrıca.
    - Söz tapşırığın **hədəf cavabında** axtarılır (düz variant, ilk qəbul olunan cavab, sürüklə/profil cavabları, uyğunlaşdırma sətirləri), bütöv sözlərlə, ardıcıl. Hədəfdə Lüğətim sözü yoxdursa (cavab Azərbaycancadır: “bag nə deməkdir?”), tapşırığın göstərdiyi/səsləndirdiyi ingiliscə götürülür (audio, mətndəki “…”).
    - Əsas və təkrar versiyanın ayrı siyahısı var (`dərsId:id` və `dərsId:id@review`): səhv yalnız ekrandakı versiyanın sözlərini endirir (gündəlik təkrar və dəyişdirilmiş tapşırıq təkrar versiyanı göstərir). İki mesajlı tapşırıqda hər sahənin öz sözləri var (id = sahə id).
  - Nəticə: `node scripts/build-task-words.cjs` sayını yazır (`check-word-memory` də).
- **Kod (9 Dek):** `src/utils/wordMemory.ts` (saf funksiyalar), `src/store/wordMemoryStore.ts` (öz açarı `@birtalk_word_memory_v1`), yoxlama `scripts/check-word-memory.cjs`. Maddə açarı `w:<vocabularyKey>` — söz id-si yox, sözün özü (Lüğətim də sözləri belə ayırır; id-lər dərsdə sıra dəyişəndə dəyişə bilər).
- **Dəqiq qaydalar (9 Dek, kodda):**
  - Söz Lüğətimə düşəndə yaddaşa girir: 3 gün sonra (müstəqil düz cavab kimi). Lüğətimdə əvvəldən olan sözlər bir dəfə, yüklənəndə girir.
  - Mənaya baxmaq (vurğulanan yeni söz və ya tapşırıqda toxunulan **tək sözlü** Lüğətim sözü — toxunuş bir söz verir, “nice to meet you” kimi ifadələr toxunuşla tapılmır): ən gec sabah qayıdır, bir pillə aşağı, səhv sayılmır; gündə bir dəfə.
  - Lüğətim testi (səhifə testi və “Səhv sözlər”): səhv — iki pillə aşağı; düz — bir pillə yuxarı, **yalnız vaxtı çatıbsa** (eyni səhifəni bu gün 3 dəfə keçmək sözü 30 günə atmasın).
  - Tapşırıqda səhv: yalnız müstəqil ilk cavab (səhv növləri ilə eyni — `kindRecord`; dərs, gündəlik təkrar və bölmə imtahanı sayılır, bacarıq yoxlaması sayılmır — o yalnız ölçür), növü `meaning` və ya `spelling`, tapşırıqda **ən çox 3** Lüğətim sözü olanda. Çox sözlü tapşırıqda (uyğunlaşdırma, sürüklə) səhvin hansı sözə aid olduğu bilinmir — söz dəyişmir.
  - Düz cavab tapşırıqda sözü yuxarı qaldırmır (3-cü hissə: təkrarda vaxtı çatan söz tapşırıqla gələndə qərar veriləcək).
  - Heç biri dərsin balına təsir etmir.

- **Təkrarda söz necə gəlir.** Söz təkbaşına, situasiyasız gəlmir. Ya sözün olduğu tapşırığın başqa versiyası gəlir, ya da Lüğətim testi. Bu, ekran strategiyasındakı ≤15% situasiyasız tapşırıq hədəfi ilə uyğundur.

## 3. Ağıllı təkrar

**Məqsəd:** Gündəlik təkrar təsadüfi olmasın. Öyrənənin ehtiyacına görə seçilsin.

- **Seçici:** `utils/smartReview.ts`, saf funksiya, testi yazılır. Sessiyada ən çox 10 tapşırıq olur. Sıra belədir:
  1. Vaxtı keçmiş tapşırıqlar. Ən çox gecikən birinci gəlir. Ən çox 6 tapşırıq.
  2. Zəif səhv növü və ya zəif qayda. Həmin növə və qaydaya aid tapşırıqdan pool versiyası seçilir. 2 tapşırıq.
  3. Solan bacarıq. Məsələn, danışıq solubsa, danışıq tapşırığı gəlir. 1–2 tapşırıq.
  4. Vaxtı çatan sözlər (2-ci hissə), tapşırığın içində.

- **Təkrarlanmasın.** Eyni tapşırıq bir sessiyada iki dəfə gəlmir. Dünən göstərilən versiya bu gün göstərilmir.

- **Dərsin sonunda (istifadəçinin qərarı, 9 Dek).** “Bir az da məşq” könüllüdür:
  - yalnız eyni səhv növü dərsdə 2+ dəfə olanda çıxır;
  - 1–2 pool tapşırığıdır, ən çox 1 dəqiqə çəkir;
  - keçilsə, həmin tapşırıqlar avtomatik sabahkı təkrara düşür;
  - dərsin balına təsir etmir.

- **Dəyişməyənlər:** dərsin özü və sırası. Sürətli təkrar (addım daşları) da olduğu kimi qalır.

- **Kodda (9 Dek, telefonda yoxlanmayıb):** `src/utils/smartReview.ts` (saf), `src/data/reviewSession.ts` → `reviewInfo`, `smartReviewItems`; təkrar ekranı (`session.tsx`) seçimi açılanda bir dəfə edir; yoxlama `scripts/check-smart-review.cjs` (paketsiz işləyir, real dərslərlə).
  - **Dəqiq qaydalar:**
    - Vaxtı keçmiş tapşırıqların sırası köhnə qaydadır (26 Noy istifadəçi qərarı: əvvəl ən çox səhv edilən, sonra ən çox gecikən).
    - Zəif yer: **hər zəif növ/qayda üçün bir tapşırıq**, cəmi 2 (əvvəl növlər, sonra qaydalar) — iki fərqli zəiflik bir növün iki tapşırığından yaxşıdır. Pool tapşırığı birinci seçilir.
    - Solan bacarıq: hər solan bacarıq üçün bir tapşırıq, ən çox 2 (ən çox solan birinci).
    - Sözlər: vaxtı çatan sözü olan tapşırıq, ən çox 2 (ən çox söz tutan birinci). Gündəlik təkrarda düz cavab tapşırığın bütün vaxtı çatan sözlərini qaldırır (Lüğətim testi kimi; söz sayı limiti yoxdur — düz uyğunlaşdırma hər cütü bildiyini göstərir; endirmədə isə ≤3 limiti qalır).
    - Boş qalan yerlər yenə vaxtı keçmiş tapşırıqlara gedir. Cəmi ≤10. 6-dan çox vaxtı keçmiş varsa və əlavələr yerləri doldurursa, qalanlar ana səhifədə sayılmağa davam edir — ikinci təkrar onları gətirir.
    - **Vaxtı keçmiş tapşırıq yoxdursa, təkrar yoxdur** — əlavələr təkrarı özü başlatmır (ana səhifədəki say vaxtı keçmişləri sayır).
    - Dünən/bu gün **qiymətlənən** (və ya cədvələ düşən) **vaxtı çatmamış** tapşırıq əlavə kimi seçilmir (vaxtı çatan tapşırıq həmişə gələ bilər); göstərilib buraxılan və ya “yoxlanmadı” olan sayılmır (gün yalnız qiymətdə yazılır). Vaxtı çatmamış əlavə düz cavabla uzağa getmir (`gradeReview`: yalnız gün yazılır); səhv cavab onu tezləşdirir.
    - Səsli tapşırıq, imtahan və silinmiş tapşırıq seçilmir (əvvəl seçilib sonra atılırdı, sessiya qısalırdı).
  - **“Bir az da məşq”** (ekranı 9 Dek, maket v4; telefonda yoxlanmayıb): yeni dərs hissəsi və ya gündəlik təkrar bitəndə, bu sessiyada eyni səhv növü 2+ dəfə müstəqil ilk cavabda səhv olubsa, nəticə ekranında kart çıxır (`src/components/design/ExtraOffer.tsx`). Tapşırıqlar həmin dərs(lər)in pool tapşırıqlarıdır (sessiyada olmayan); öyrənənin öz cavabı və düzü (“Sən / Düz”) yalnız bu sessiyanın yaddaşındadır, heç yerə yazılmır. “Məşq et” — yalnız o tapşırıqlardan ayrıca qısa sessiya (`extra:` id, sonunda yenidən təklif yoxdur; balı dəyişmir, cavablar təkrar cədvəlinə `gradeReview` kimi düşür). “Sabaha saxla” — `bringTomorrow` (pool tapşırıqları hissə bitəndə cədvələ onsuz da sabaha düşür). Bu məşqin vaxtı günün təkrarı sayılmır (planı “bitirmir”). Təklif məqsədə uyğun olmayan etiketli pool tapşırığını götürmür. Bacarıq yoxlaması, imtahan və ekran yoxlamasında təklif yoxdur.

## 4. Fərdi plan

**Məqsəd:** hər öyrənənin öz başlanğıcı, öz gündəlik yükü, öz vurğusu olsun.

### 4.1 Başlanğıc nöqtəsi
- Səviyyə seçimi və ya test nəticəsinə görə hansı bölmədən başlamaq **təklif olunur**.
- Atlanan bölmə üçün qısa “Bilirəm” yoxlaması var (mövcud bacarıq yoxlaması). Keçsə, bölmə açılır. Keçməsə, plan oradan başlayır. Cəza yoxdur.

### 4.2 Gündəlik plan
- Plan seçilən dəqiqəyə görə qurulur: 5 / 10 / 15 / 20 dəqiqə.
- Tapşırığın orta müddəti əvvəlcə **təxmini 30 saniyə** götürülür. Sonra telefonda öyrənənin öz orta müddəti ölçülür və plan ona uyğunlaşır.
- Bölgü:
  1. Vaxtı çatan təkrar.
  2. Zəif yer. 1–2 tapşırıq.
  3. Qalan vaxta yeni dərs hissəsi.
- **Yeni hissə (istifadəçinin qərarı, 9 Dek; dəqiqləşdi 9 Dek):** təkrar vaxtın 40%-inə qədərdirsə və hissə qalan vaxta sığırsa, yeni hissə bütöv gəlir; yoxsa o gün yeni hissə olmur. Amma ən geci 2 gündə bir bütöv hissə mütləq gəlir — təkrar ona yer verir. **Yarım hissə yoxdur:** dərs ortada dayanıb sonra davam edə bilmir (çıxanda irəliləyiş saxlanmır) və hissələr onsuz da kiçikdir (3–12 tapşırıq, Bölmə 5-də orta 5). İrəliləyiş dayanmır.

### 4.3 Məqsədə görə vurğu
- Dərslərin sırası və məzmunu **hamı üçün eynidir**.
- Yalnız pool tapşırıqları və Missiyalar məqsədə görə seçilir. Onlara situasiya etiketi əlavə olunur: `context: 'daily' | 'career' | 'travel' | 'education'`.
- “Digər” məqsədi = gündəlik.
- Etiketi olmayan tapşırıq hamı üçün uyğundur.

### 4.4 Buraxılan günlər
- Cəza və “seriya itdi” təzyiqi yoxdur.
- Plan yüngülləşir. Yığılan təkrar bir neçə günə bölünür ki, bir gündə yük birdən artmasın.

### 4.5 Həftəlik baxış
- Bu həftə: neçə dərs, nə möhkəmləndi, zəif yer.
- Gələn həftə üçün bir cümləlik təklif.
- Rəqəmlər yalnız yoxlanmış cavablardan hesablanır.

### 4.6 Öyrənən dəyişə bilər
- Dəqiqəni, məqsədi və başlanğıcı istənilən vaxt dəyişmək olur. Plan dərhal yenidən qurulur.

### 4.7 Kodda (9 Dek 2026)
- `src/utils/personalPlan.ts` — saf funksiyalar:
  - `taskSeconds` / `addTiming`: başlanğıc 30 san 5 ölçü kimi sayılır, sonra öyrənənin öz ortası; bir ölçü 5–120 san arasına kəsilir (telefonu masada unudan “10 dəqiqə yavaş” sayılmır). Orta son ~50 tapşırığa görədir, köhnələr tədricən azalır — sürətlənən öyrənənin ortası da dəyişir.
  - `dailyPlan` (saniyə ilə): təkrar = tapşırıq × öyrənənin tapşırıq müddəti; yeni hissə = hissənin kartları × öyrənənin kart müddəti (`cardSeconds`: öyrətmə kartları, izahlar, dərs sonu təkrarı daxil). Zəif yer ≤2, yalnız təkrar olan gün. Yeni hissə bütöv və ya heç; 2 gün hissə keçilməyibsə mütləq (`forced`).
  - **Gün seçilən vaxtdan uzun olmur:** təkrar yeni hissəyə yer verir, qalanı sonrakı günlərə (`spread`). Vaxtı çatan təkrar varsa, ən azı 1 təkrar tapşırığı qalır. İstisna: hissə bölünmür — bütöv hissə günün vaxtından uzundursa (çox yavaş öyrənən, 5 dəq), o gün hissə + 1 təkrar olur.
  - **Gündəlik təkrarın ölçüsü plandan gəlir** (`smartReview` `size` = təkrar + zəif yer + təzələmə əlavələri, `dueFirst` = təkrar; əvvəl həmişə ≤10 idi). Təzələmə əlavələri (solan bacarıq + vaxtı çatan söz, ≤4) yalnız artıq qalan vaxta düşür.
  - **Bu gün edilən iş gündən çıxılır:** bitən hər təkrar kartının ölçülən vaxtı (`DayLog.review`, `reviewSeconds`; Köməklə, yoxlanmamış və buraxılan da) və bu gün keçilən yeni hissənin vaxtı (`partSeconds`). Ona görə ardıcıllıq (əvvəl təkrar, ya əvvəl hissə) günü uzatmır; gündə bir yeni hissə; təkrarı yenidən açan yalnız günün qalanını alır. Gün bitibsə təkrar bağlanmır — könüllü məşq kimi adi ölçüdə açılır (Planımda “Bugünkü plan bitdi” + “Bir az da təkrar”).
  - “Təkrarsız gün bütöv hissə alır” istisnası yalnız bu gün heç təkrar olmayan gündür; təkrarı bitən gündə hissə yalnız qalan vaxta sığırsa (və ya 2 gün keçibsə) gəlir.
  - **Yeni hissə günü** (`planStore.newPartDay`) yalnız əvvəl keçilməmiş hissə bitəndə yazılır — köhnə dərsi təkrar keçmək yeni hissə sayılmır. Ekran yoxlaması (audit) heç nə saymır.
- `src/data/todayPlan.ts`: bugünkü plan saxlanan məlumatdan — seçilən dəqiqə (onboarding), öyrənənin sürəti (`planStore`), vaxtı çatan təkrar, zəif növ və qaydalar, cari bölmənin növbəti hissəsi (`nextLessonPart`, ana xəritə kimi), son yeni hissə günü (`lastNewDay`; “Bilirəm” ilə açılan hissə sayılmır).
  - `startSuggestion`: kurs A1-dir, hamı Bölmə 1-dən; “bilirəm” deyənə qısa yoxlamalar təklif olunur.
  - `goalFits`: etiketli pool tapşırığı başqa məqsədə aid olsa, ağıllı təkrar onu əlavə kimi götürmür; vaxtı çatmış tapşırıq heç vaxt atılmır (`smartReview` `goal`, `reviewSession` məqsədi onboarding-dən oxuyur; seçim yoxdursa məqsəd də yoxdur — hamısı uyğundur). Hələ heç bir tapşırıq etiketli deyil — davranış dəyişmir.
  - `weekSummary`: son 7 təqvim günü — cavab, düz %, (5-dən az cavabda % yoxdur), keçilən hissə (hər hissə üçün bir gün), bu həftə məşq edilib möhkəm olan və indi zəif olan növlər, bir cümlə təklif.
- `src/store/planStore.ts` (`@birtalk_plan_v1`): hər gün yoxlanmış müstəqil cavab sayı (35 gün saxlanır) və tapşırıq müddəti. Bal dəyişmir.
  - Sayılan cavablar səhv növlərinin saydığı cavablardır: Köməklə, dərs sonu təkrarı və yoxlanmamış cavab sayılmır; Bacarıq yoxlaması və imtahan cavabları sayılır (onlar da yoxlanmış müstəqil cavabdır). İki mesajlı tapşırıq 2 cavab sayılır.
  - Müddət: cavab verilən tapşırıq görünəndən **növbəti karta** qədər (nəticə, izah, cavab səsi daxil), kart başına bir dəfə (dərs sonu təkrarında eyni tapşırıq yeni kartdır) — planın dəqiqələri əsl dəqiqə olsun. Ayrıca bitən hər dərs hissəsinin bütün vaxtı ölçülür (hər kart ≤120 san kəsilir) və kartların sayına bölünür (`lessonTimed` → kart müddəti) — öyrətmə kartları və izahlar da hesaba düşür.
  - Yaddaş oxunmasa, o anın cavabları itir, saxlanmış dəyərin üstünə yazılmır.
- Yoxlama: `scripts/check-personal-plan.cjs`.
- **Ekran “Planım”** (9 Dek, maket v4 təsdiqlənmiş; telefonda yoxlanmayıb) — `src/components/plan/PlanScreen.tsx`, `/analysis` marşrutu (Analizin yeri; Analizin kartları “İrəliləyiş”in altında qalır). Bütün mətnlər və rəqəmlər `src/utils/planView.ts`-dən (saf), faktlar `plannedToday()`-dan (`reviewSession.ts`): planın təkrar / zəif yer / təzələmə sayı **təkrarın həqiqətən seçdiyi tapşırıqlardır** (`withPicks` — doldurulacaq tapşırıq tapılmayan yer vəd edilmir), vaxtı çatan say yalnız göstərilə bilən tapşırıqlardır — ekran, ana kart və sessiya eyni rəqəmi göstərir. Yoxlama: `scripts/check-plan-screen.cjs`.
  - **Bu gün:** başlıq “~N dəqiqə” (iş başlayandan sonra “~N dəqiqə qalıb”), “görülən / cəmi tapşırıq” (cəmi = görülən + qalan plan; hissənin tapşırıqları `DayLog.partTasks`), gün zolağı (görülən · təkrar · zəif yer · hissə · boş vaxt — seçilən dəqiqələrin payı), 3 sətir və “Niyə?” izahı (təkrar: günü keçənlər, təzələmə əlavələri, sonrakı günlərə paylanan; zəif yer: ən zəif növ/qayda; hissə: məcburi / təkrarsız gün / vaxt qalır; sığmayanda “Sabah mütləq gəlir” və ya “Ən gec birigün gəlir”), proqnoz (“Bölmə N: hazır K hissə qalıb — bu tempdə ~a–b günə keçilər”: gündə ən çox 1, 2 gündə ən az 1 hissə, bu gündən sayılır). İlk gün: “Təkrar hələ yoxdur”, proqnoz yox; ilk 5 ölçüyə qədər “vaxt təxminidir” qeydi.
  - **Düymə:** “Planı başla” (əvvəl təkrar, sonra hissə; iş başlayıbsa “Davam et”); gün bitibsə “Bir az da təkrar” (vaxtı çatan varsa, könüllü). Plandan açılan sessiya bitəndə (və ya çıxanda) Planıma qayıdır, nəticə düyməsi “Plana qayıt”.
  - **İrəliləyiş:** “Diqqət istəyir” (məşq edilən növlər: zəif → öyrənilir → möhkəm, 3-ü görünür, “Hamısı (N)”), “Sözlər” (möhkəm = növbəti yoxlama 14+ gün sonra, unudulmaq üzrə = vaxtı çatıb, qalanı öyrənilir), “Bu həftə” (son 7 gün düz/səhv sütunları, `weekSummary.next` cümləsi; keçilən hissəyə imtahan və “Bilirəm” ilə açılan hissə düşmür, cavab sayına Bacarıq yoxlaması və imtahan düşür — istifadəçi, 9 Dek), sonra Analizin kartları.
  - **“Planı dəyiş”** (sağ yuxarı düymə): gündə 5/10/15/20 dəqiqə və məqsəd; onboarding seçimlərinə (`@birtalk_onboarding_v1`) yazılır, digər seçimlər qorunur.
  - **Ana səhifə:** “Gündəlik təkrar” kartının altında plan sətri (“Bugünkü plan · ~N dəq · a / b tapşırıq”, toxun → Planım); kartdakı “Bu gün N ifadə” plandakı təkrar sayıdır (plan yoxdursa vaxtı çatanlar, ≤10). Kart 46 px hündürləşdi, xəritənin hündürlüyü bunu nəzərə alır. Yuxarıdakı qrafik düyməsi indi “Planım” açır.

## 5. “Mənim planım və irəliləyişim” ekranı

- **Yeni ekrandır, əvvəl maket hazırlanır** (qayda 8, 12). Harada olacağı maket addımında kod oxunduqdan sonra təklif olunur: Ana səhifə kartı və ya ayrıca səhifə.
- **Göstərir:**
  - bugünkü plan (3 sətir, dəqiqə ilə);
  - möhkəm / öyrənilir / zəif;
  - zəif yerlər sadə dillə (“ön sözlər”);
  - həftəlik baxış.
- Duolingo-ya bənzəməməlidir (BIRTALK §1.19): liqa, ürək, təzyiq yoxdur.

---

## 6. Sıra (hər addım ayrıca commit, check-all yaşıl)

1. ✅ Bu sənəd.
2. ✅ *(kodda edildi 9 Dek, telefonda yoxlanmayıb)* **Səhv növləri** (1-ci hissə):
   - tip və `mistakeStore`;
   - avtomatik növlər;
   - `check-error-kinds`;
   - Bölmə 5-in yanlış variantlarına `kind` yazılır. Bu məzmun dəyişikliyidir, qayda 13 ilə Sonnet agenti `git diff`-i yoxlayır.
3. ✅ *(kodda edildi 9 Dek, telefonda yoxlanmayıb)* **Söz yaddaşı** (2-ci hissə): `taskWords.ts`, `wordMemory.ts`, `wordMemoryStore`, `check-word-memory`; siqnallar dərs ekranında, Lüğətim testində və “Səhv sözlər”də.
4. ✅ *(kodda edildi 9 Dek, telefonda yoxlanmayıb)* **Ağıllı təkrar** (3-cü hissə): seçici, `check-smart-review`; “Bir az da məşq” (ekranı 6-cı addımda edildi).
5. ✅ *(kodda edildi 9 Dek, telefonda yoxlanmayıb)* **Fərdi plan məntiqi** (4-cü hissə): saf funksiyalar, test və vaxt ölçmə. Kod: §4.7.
6. ✅ *(kodda edildi 9 Dek, telefonda yoxlanmayıb)* **Ekran:** maket v4 təsdiqləndi → “Planım” ekranı, ana səhifə plan sətri, “Planı dəyiş”, “Bir az da məşq”. Kod: §4.7, `check-plan-screen`.

**Yoxlama:**
- Koda Opus agenti baxır: bütün təkrar və balı təsir edən məntiq. Məzmun etiketlərinə Sonnet agenti baxır.
- Qayda 20: işin sonunda bir agent baxır, düzəlişdən sonra eyni agent bütün işi yenidən yoxlayır.

**Paket:** yeni paket lazım deyil. `package.json`-a toxunulmur. Saxlanma mövcud AsyncStorage ilə olur, `store`-lardakı kimi.

## 7. Qərarlar (istifadəçi, 9 Dek 2026)

1. Təkrar yığılanda yeni dərsin payı tədricən azalır (§4.2).
2. “Bir az da məşq” könüllüdür, ağıllı təklif olunur, keçilən tapşırıq sabaha düşür (§3).
3. Səhv növləri siyahısına `plural`, `verb-s`, `do` əlavə olunur. Siyahı məlumatla böyüyür (§1).
