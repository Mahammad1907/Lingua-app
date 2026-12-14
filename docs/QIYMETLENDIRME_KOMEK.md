# Qiymətləndirmə və mərhələli kömək — kod analizi və təklif (14 Dek 2026)

> Status: **TƏKLİF — istifadəçinin təsdiqini gözləyir.** Tətbiq kodu dəyişməyib.
> Maket: `docs/previews/ekranlar/claude-komek-maket.html` (+ `.png`), nümunə tapşırıq `u6d4_c10`.
> Mənbə: ChatGPT-nin pedaqoji planı (1–6 bəndlər), ölçmə `docs/OLCME_ISTEHSAL.md`.

## 1. Qiymətləndirmə — indi necə işləyir

**Koddan ekrana yol:**

1. `assessPacketAnswer` (`src/utils/packetAnswer.ts`) 4 nəticə verir: `correct`, `partial`, `wrong`, `unknown`.
2. `gradeText` (`src/utils/designLesson.ts:186`) bunları 3 nəticəyə çevirir:
   - `correct`;
   - `unknown` — yalnız səhv məlum xəta növünə uyğun gəlmirsə;
   - qalan hər şey — `wrong`.

   Yəni **`partial` ekrana heç vaxt çatmır, `wrong` olur.** Ekranda "kiçik səhv" vəziyyəti yoxdur.
3. **Ekran** (`ResultPanel`, `LessonSheets.tsx`):
   - yaşıl — "Əla!" / "Düzgündür";
   - qırmızı — səhv: ✕ sənin cavabın → ▶ düz cavab;
   - neytral — "Yoxlanmadı" (`unknown`).

**Kiçik səhvə ən yaxın mövcud imkan.** Yazı səhvi düzəlişi (`spellingCorrections`): cavab `correct` sayılır və altında belə görünür: "Kiçik yazı düzəlişi: X → Y". Bu, yalnız yazılışa aiddir, qrammatikaya yox.

**Real yoxlayıcıda sınaq (14 Dek):**

| Cavab | Tapşırıq | İndi | ChatGPT-nin istədiyi |
|---|---|---|---|
| Water please. I'm thirsty. (vergülsüz) | u6d4_c10 səs | ✅ correct | correct |
| Water, please. I thirsty. | u6d4_c10 səs | ❌ wrong (`be`) | 🟠 partial |
| Yes, I hungry. | u6d5_c02 səs | ❌ wrong (`be`) | am/is/are məşqində wrong |
| No, its red. | u5d5_c26 yazı | ❌ wrong | 🟠 yazıda partial |
| My favorite food is a pizza. | u6d7_c11 yazı | ✅ correct | correct |
| My favorite food is phone. | u6d7_c11 yazı | ❌ wrong (düzəldildi, 13 Dek) | wrong |
| Im thirsty / its white | səs | ⚪ unknown | danışıqda correct (telefon onsuz da apostrof yazır) |

**Səhvin təkrara yazılması artıq var:**
- `kind` — səhv növü (`be`, `article`, `preposition`…). Yalnız müstəqil ilk cavabda yazılır.
- "Bir az da məşq" — eyni növ dərsdə 2+ dəfə səhv olunanda təklif olunur.
- Ağıllı təkrar səhv növünə görə tapşırıq seçir.

`partial` gəlsə, eyni `kind` mexanizmindən istifadə edəcək.

## 2. Kömək — indi necə işləyir

- **"Kömək" düyməsi** (`DesignLesson.tsx:982`) əvvəldən açıqdır. Yalnız imtahanda və bəzi ekranlarda (uyğunlaşdırma, səhnə) olmur.
- **Pəncərədə:**
  - `hint` dərhal görünür; `hintAssists: true` olan tapşırıqda nəticə "Köməklə" qeyd olunur;
  - "Nümunəni göstər" — danışıq tapşırığında;
  - "Mətnlə davam et" — dinləmədə;
  - söz mənasına baxmaq da "Köməklə" sayılır.
- **▶ yenidən dinləmə** pulsuzdur, nəticəyə təsir etmir.
- **Köməyin qeydi ikilidir:** `assisted: true/false`. Dərəcə yoxdur.
- **Təkrar** (`spacedReview.ts`): pillələr 1 / 3 / 7 / 14 / 30 gündür.
  - Tapşırıq müstəqil düz cavablanıbsa, 3 gün sonra gəlir.
  - Səhv cavablanıbsa və ya "Köməklə" olubsa, sabah gəlir.
  - `unknown` heç nəyi dəyişmir — bu artıq ChatGPT-nin istədiyi kimidir.
- **XP** köməkdən asılı deyil: dərs bitəndə həmişə verilir. Yalnız "mükəmməl dərs" bonusu (+5) köməksizə verilir. XP artıq müstəqillik ölçüsündən ayrıdır.

## 3. Nə çatışmır

1. **🟠 `partial` ekranı və qaydası.** Hansı səhv kiçikdir, hansı əsasdır — bu, tapşırığın məqsədindən asılıdır. "I hungry" am/is/are dərsində əsas səhvdir, kafe söhbətində isə kiçik səhvdir. Tapşırıqda məqsəd sahəsi yoxdur.
2. **Dərəcəli kömək.** "İlk söz" addımı yoxdur. Danışıq və yazı tapşırıqlarında variant addımı da yoxdur, çünki onların variant siyahısı yoxdur.
3. **Müstəqillik xalı (0–3).** İndi yalnız `assisted` var.
4. **Təkrar müddətinin xala bağlanması:** 3 → 7 gün, 2 → 3 gün, 1 → 1 gün, 0 → dərsin sonu və sabah.

## 4. Təklif — qərar lazım olan yerlər

**A. `partial` qaydası (1-ci mərhələ, kiçik):** `partial` yalnız bu iki halda verilir.
- **Yazıda apostrof və böyük hərf səhvi:** its → it's, im → I'm. Mövcud yazı düzəlişi mexanizminə əlavə olunur. Danışıqda bu səhv olmur, telefon onsuz da apostrofla yazır.
- **Söhbət və situasiya tapşırıqlarında `be` növü səhv** ("I thirsty"), **əgər tapşırığın öz məqsədi am/is/are deyilsə.** Məqsədi koddan almaq olar: dərsin `result.goals` siyahısında və ya tapşırığın `why` mətnində am/is/are varsa, səhv `wrong` olaraq qalır. Bu, ehtiyatlı qaydadır: şübhəli halda `wrong`.

Qalan bütün səhvlər indiki kimi `wrong` qalır.

**B. Kömək addımları (maket B–D):**
- tək düymə, 4 addımlı zolaq;
- tətbiq olunmayan addım keçilir: variant yalnız seçim tapşırığında olur;
- ilk söz cavabın hamısıdırsa ("Thanks!"), o addım göstərilmir.

"İlk söz" `rule.answers[0]`-dan götürülür, yeni məzmun yazmaq lazım deyil.

**C. Xal:**
- köməksiz — 3;
- `hint` — 2;
- ilk söz — 1;
- variant və ya nümunə — 0.

Xal `TaskEvidence`-ə `help: 0–3` kimi əlavə olunur. XP dəyişmir.

**D. Təkrar müddəti:** xala görə ilk qeydiyyat (`registerItem`):
- 3 xal → 7 gün (pillə 2);
- 2 xal → 3 gün (pillə 1);
- 1 və 0 xal → sabah (pillə 0);
- 0 xal → əlavə olaraq dərsin sonundakı təkrarda.

## 5. Risklər

- **🟠 nəticəni çox yerdə vermək səhvi vərdişə çevirə bilər.** Ona görə 1-ci mərhələdə yalnız 2 hal var (A).
- **Rəng qaydası (AGENTS 7):** cavabdan sonra düymə yaşıl və ya qırmızı olur. 🟠 üçün narıncı düymə yeni istisnadır və sənin təsdiqin lazımdır. Narıncı onsuz da "irəli" rəngidir (`d.action`).
- **"Kömək" pəncərəsi bütün ekranlarda ortaqdır (qayda 8).** Dəyişiklik hər tapşırıq növündə yoxlanmalıdır: seçim, yazı, danışıq, forma, söhbət.
- **Səs tanıma:** ilk söz göstəriləndə öyrənən yalnız o sözü deyə bilər. Bu, `unknown` və ya `wrong` olur, xal 1 qalır, ziyanı yoxdur.
- **Köhnə istifadəçi məlumatı** (`assisted`) yeni xala çevrilir: `assisted` → 1, müstəqil düz → 3.

## 6. Mərhələlər (hər biri ayrıca təsdiq + `check-all` + bir yoxlayıcı agent)

1. **Qiymətləndirmə:** `partial` (A) — yoxlayıcı, `ResultPanel`-in narıncı vəziyyəti, testlər.
2. **Kömək addımları** (B) — "Kömək" pəncərəsi, addım zolağı.
3. **Xal və təkrar** (C, D) — `TaskEvidence.help`, `registerItem`.
4. **Sərbəst cavablar** — "Yaddaşdan" tapşırıqlarının namizəd cədvəli: ID, indiki mətn, təklif. Əvvəl cədvəl, sonra təsdiq.
5. **Spontan prototip** — mövcud söhbət ekranında 1 gözlənilməz növbə, Bölmə 6.
6. **7 günlük göstərici** — serversiz plan: ağıllı təkrar 7-ci gün başqa situasiya ilə `review` versiyası verir, `help === 3` nəticəsi telefonda saxlanır.

Hər mərhələdən əvvəl və sonra `node scripts/measure-production.cjs` işlədilir.
