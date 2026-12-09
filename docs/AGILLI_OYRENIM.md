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

- **Siyahı.** Səhv növləri 10–12 sabit növdən ibarətdir. İlk təklif:

  | Növ | Növ |
  |---|---|
  | `be` (am / is / are) | `question` (sual forması) |
  | `article` (a / an / the) | `spelling` (hərf səhvi) |
  | `order` (söz sırası) | `meaning` (söz mənası qarışıb) |
  | `preposition` (ön söz) | `hearing` (eşidib qarışdırdı) |
  | `pronoun` (he / she / it) | `polite` (nəzakət, yerinə uyğun söz) |
  | `missing` (söz düşüb) | |

  Son siyahı `AZ_OYRENEN_SEHVLERI.md` və mövcud izahlar oxunduqdan sonra qəti olur.

- **Növ haradan gəlir:**
  1. Yanlış cavab variantına (`Variant`) yeni sahə əlavə olunur: `kind?: ErrorKind`. Məzmunu yazan bunu əl ilə qoyur. Təxmin edilmir.
  2. Bəzi növlər avtomatik tapılır: hərf səhvi `answerCheck`-dən, söz sırası “eyni sözlər, başqa sıra” halından.
  3. Növ tapılmayan səhv `unknown` olur. Belə səhv qaydaya və bacarığa sayılır, növə sayılmır.

- **Saxlanma.** Yeni `store/mistakeStore.ts` hər növ üçün düz və səhv sayını saxlayır. Köhnə səhvlərin çəkisi zamanla azalır, `rulesStore` kimi. Yalnız **müstəqil ilk cavab** sayılır. Köməklə cavab düz sayılmır, səhv də sayılmır.

- **Yoxlama skripti** `check-error-kinds.cjs`:
  - Bölmə 5+ dərslərində hər yanlış variantın `kind`-i olmalıdır. Yoxdursa skript səhv verir.
  - Bölmə 1–4 üçün yalnız hesabat verir.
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

- **Tapşırıq → söz əlaqəsi.** Skriptlə qurulan bir siyahı olacaq (`data/taskWords.ts`). Mənbə `check-taught`-un söz tanıma qaydasıdır.
  - ⚠️ Bu qayda hələ oxunmayıb. Yazmazdan əvvəl `scripts/lib`-dəki kod oxunur, sonra qərar verilir.

- **Təkrarda söz necə gəlir.** Söz təkbaşına, situasiyasız gəlmir. Ya sözün olduğu tapşırığın başqa versiyası gəlir, ya da Lüğətim testi. Bu, ekran strategiyasındakı ≤15% situasiyasız tapşırıq hədəfi ilə uyğundur.

## 3. Ağıllı təkrar

**Məqsəd:** Gündəlik təkrar təsadüfi olmasın. Öyrənənin ehtiyacına görə seçilsin.

- **Seçici:** `utils/smartReview.ts`, saf funksiya, testi yazılır. Sessiyada ən çox 10 tapşırıq olur. Sıra belədir:
  1. Vaxtı keçmiş tapşırıqlar. Ən çox gecikən birinci gəlir. Ən çox 6 tapşırıq.
  2. Zəif səhv növü və ya zəif qayda. Həmin növə və qaydaya aid tapşırıqdan pool versiyası seçilir. 2 tapşırıq.
  3. Solan bacarıq. Məsələn, danışıq solubsa, danışıq tapşırığı gəlir. 1–2 tapşırıq.
  4. Vaxtı çatan sözlər (2-ci hissə), tapşırığın içində.

- **Təkrarlanmasın.** Eyni tapşırıq bir sessiyada iki dəfə gəlmir. Dünən göstərilən versiya bu gün göstərilmir.

- **Dərsin sonunda.** Bir səhv növü dərsdə 2+ dəfə səhv olubsa, sonda “Bir az da məşq” gəlir: o növdən 1–2 pool tapşırığı. Bu hissə **könüllüdür**, keçmək olar. Dərsin balına təsir etmir.

- **Dəyişməyənlər:** dərsin özü və sırası. Sürətli təkrar (addım daşları) da olduğu kimi qalır.

## 4. Fərdi plan

**Məqsəd:** hər öyrənənin öz başlanğıcı, öz gündəlik yükü, öz vurğusu olsun.

### 4.1 Başlanğıc nöqtəsi
- Səviyyə seçimi və ya test nəticəsinə görə hansı bölmədən başlamaq **təklif olunur**.
- Atlanan bölmə üçün qısa “Bilirəm” yoxlaması var (mövcud bacarıq yoxlaması). Keçsə, bölmə açılır. Keçməsə, plan oradan başlayır. Cəza yoxdur.

### 4.2 Gündəlik plan
- Plan seçilən dəqiqəyə görə qurulur: 5 / 10 / 15 / 20 dəqiqə.
- Tapşırığın orta müddəti əvvəlcə **təxmini 30 saniyə** götürülür. Sonra telefonda öyrənənin öz orta müddəti ölçülür və plan ona uyğunlaşır.
- Bölgü:
  1. Vaxtı çatan təkrar. Vaxtın ən çox 40%-i.
  2. Zəif yer. 1–2 tapşırıq.
  3. Qalan vaxta yeni dərs hissəsi.
- Təkrar çox yığılıbsa (vaxtın 70%-indən çox), o gün yeni dərs təklif olunmur. Ən geci 2 gündə bir yeni hissə yenə gəlir ki, irəliləyiş dayanmasın.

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
2. **Səhv növləri** (1-ci hissə):
   - tip və `mistakeStore`;
   - avtomatik növlər;
   - `check-error-kinds`;
   - Bölmə 5-in yanlış variantlarına `kind` yazılır. Bu məzmun dəyişikliyidir, qayda 13 ilə Sonnet agenti `git diff`-i yoxlayır.
3. **Söz yaddaşı** (2-ci hissə): əvvəl `check-taught` söz tanıması oxunur.
4. **Ağıllı təkrar** (3-cü hissə): seçici, “Bir az da məşq”, `check-smart-review` testi.
5. **Fərdi plan məntiqi** (4-cü hissə): saf funksiyalar, test və vaxt ölçmə.
6. **Ekran:** maket → təsdiq → kod.

**Yoxlama:**
- Koda Opus agenti baxır: bütün təkrar və balı təsir edən məntiq. Məzmun etiketlərinə Sonnet agenti baxır.
- Qayda 20: işin sonunda bir agent baxır, düzəlişdən sonra eyni agent bütün işi yenidən yoxlayır.

**Paket:** yeni paket lazım deyil. `package.json`-a toxunulmur. Saxlanma mövcud AsyncStorage ilə olur, `store`-lardakı kimi.

## 7. Sənin qərarını gözləyənlər

1. Təkrar çox yığılanda o gün yeni dərs təklif olunmasın? Təklif: **bəli**, amma 2 gündən bir yeni hissə yenə gəlsin.
2. Dərs sonundakı “Bir az da məşq” könüllü olsun? Təklif: **bəli**.
3. Səhv növlərinin siyahısı (1-ci hissə): əlavə etmək və ya çıxarmaq istədiyin növ var?
