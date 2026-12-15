# Adaptiv öyrənmə planı (V2)

> Status: **PLAN.** Kod yazılmayıb. Heç nə telefonda yoxlanmayıb.
> Brif: `docs/ekran-v2/00_CHATGPT_TAPSIRIGI.md` §13 (Adaptiv öyrənmə), §10–11 (qiymətləndirmə, Kömək), §26 (əsas prinsip).
> Qərar sənədləri (bu plan onlara zidd getmir): `YENI_EKRANLAR_KATALOQU_V2.md`, `EKRAN_MEXANIKALARI_VE_REJIMLER.md`, `UZUNMUDDETLI_YADDAS.md`.
> Əsas şərt: `docs/AGILLI_OYRENIM.md` — pullu xarici AI yoxdur. Hər şey telefonda, qaydalarla işləyir. Tətbiq heç vaxt "süni intellekt" demir.

---

## 0. Qısa xülasə

- Adaptivlik **yalnız seçimdir**: hansı əlavə tapşırıq, hansı review versiyası, "Bir az da məşq" təklif olunsun.
- **Bal, XP, bonus, Bacarıq halqası, təkrar intervalları, irəliləmə qaydaları dəyişmir.** Dərslərin sırası və məzmunu hamı üçün eynidir.
- Əsas sistem artıq kodda var: səhv növləri → zəif növ → pool tapşırığı → "Bir az da məşq" (`src/utils/smartReview.ts`, `src/utils/errorKinds.ts`, `src/store/mistakeStore.ts`).
- V2 ekranları bu sistemə **eyni yolla** məlumat verir: hər yanlış variantın səhv növü (`kind`) var.
- Kömək pilləsi (`help` 0–4) bu gün yazılır, amma **heç nə onu oxumur** və telefona saxlanmır. V2 onu yalnız iki yerdə oxuyur: Kömək asılılığı qaydası və Yaddaş hesabatı. Bal üçün yox.
- Yeni məlumat minimumdur: bir yerli qeyd (`@birtalk_retention_v1`, `UZUNMUDDETLI_YADDAS.md` §8.3-dəki eyni qeyd). İkinci yeni store yoxdur.

---

## 1. Bu gün kodda nə var (oxunub)

| Nə | Fayl və sətir | Nə edir |
|---|---|---|
| Səhv növləri | `src/utils/errorKinds.ts:7–12` | 19 növ: 18 əsas + `apostrophe` (apostrof sürüşməsi). |
| Öyrənənə görünən adlar | `src/utils/errorKinds.ts:16–36` | Məs. `pronoun` → "he / she / it, this / that", `hearing` → "Dinləyib anlamaq". |
| Nə sayılır | `src/utils/errorKinds.ts:51–56` (`kindRecord`) | Yalnız müstəqil cavab. Dərs sonu təkrar raundu, Köməklə cavab və daşınan tapşırıq **sayılmır**. |
| Növün gücü | `src/utils/errorKinds.ts:61, 83–89` | Köhnə cavabın çəkisi 14 gündə yarıya düşür. Son səhv 28 gün içindədirsə və ya səhv çoxdursa → zəif. Düz səhvdən ~2.5 çoxdursa → möhkəm. |
| Saxlanma | `src/store/mistakeStore.ts:10, 45–51` | `@birtalk_mistakes_v1`. Bal dəyişmir. |
| Ağıllı təkrar | `src/utils/smartReview.ts:19–22, 62–106` (zəif növ `:86–87`) | Sessiyada: vaxtı keçmiş ≤6, zəif növ/qayda ≤2 (pool tapşırığı birinci), solan bacarıq ≤2, vaxtı çatan söz ≤2. Vaxtı keçmiş yoxdursa, təkrar da yoxdur. |
| Sessiya ölçüsü | `src/utils/spacedReview.ts:13` | `SESSION_SIZE = 10` (plan varsa ölçünü plan verir). |
| "Bir az da məşq" | `src/utils/smartReview.ts:117–131`, `src/components/design/ExtraOffer.tsx` | Eyni növ bir sessiyada 2+ dəfə səhvdirsə, həmin növün 1–2 pool tapşırığı. Könüllü. Bal dəyişmir. "Sabaha saxla" → `bringTomorrow` (`smartReview.ts:134`). |
| Bacarıq halqası | `src/utils/skills.ts:54–57` | Düz = 1, Köməklə düz = 0.5. Solma vaxta görədir. |
| Danışıq təkrara düşmür | `src/data/reviewSession.ts:28` | `type !== 'voice'`. Səbəb: Expo Go-da tanıyıcı yoxdur. |
| Kömək pilləsi | `src/utils/designLesson.ts:377–378, 386–388` | `help`: 0 yox, 1 ipucu, 2 ilk söz, 3 variantları azalt, 4 nümunə. Kodda şərh: "Stored only; nothing reads it yet." |
| Pillə necə hesablanır | `src/components/design/DesignLesson.tsx:677` | Açılan ən yüksək pillə. |
| Nə "Köməklə" edir | `src/components/design/DesignLesson.tsx:681` | İlk söz, variantları azaltmaq, nümunə, söz mənasına baxmaq, dərs sonu təkrarı. İpucu yalnız `hintAssists` olan tapşırıqda. |
| Planım: zəif yer | `src/utils/planView.ts:77–81` | "Son cavablarında … səhv var. Eyni qaydadan, başqa vəziyyətdə 1 tapşırıq." |
| Məqsəd etiketi | `src/data/designLessonTypes.ts:40` | `context: daily / career / travel / education`. Hələ heç bir tapşırıq etiketli deyil (`AGILLI_OYRENIM.md` §4.7). |

### 1.1 `help` haqqında yoxlama (vacib)

- `help` iki yerə yazılır: `TaskRecord` (`DesignLesson.tsx:732, 744`) və cəhdin `TaskEvidence`-i (`DesignLesson.tsx:682`; sahə `src/utils/lessonEvidence.ts:7–8`, şərh: "Stored only for now").
- Onu oxuyan **yeganə** yer: dərs sonu təkrarında köhnə və yeni pillənin böyüyünü götürmək (`DesignLesson.tsx:738`). Bu da yenə yazmaq üçündür.
- `smartReview`, `mistakeStore`, `skillStore`, `planStore` `help`-i oxumur (axtarılıb, tapılmayıb).
- Cəhdlər (`attempts`) telefona yazılmır: `saveToStorage` siyahısında yoxdur (`src/store/userStore.ts:88–91`). Yəni dərs bitəndən sonra `help` **itir**.
- Nəticə: brifin "köməkdən çox istifadə edirsə" qaydası üçün bu gün məlumat yoxdur.

### 1.2 "Səhvlərinə görə seçilib" yazısı

- Bu ifadə `docs/AGILLI_OYRENIM.md`-də var. `src/` içində yoxdur (axtarılıb).
- Bu gün öyrənən səbəbi iki yerdə görür: Planım "zəif yer" sətri (`planView.ts:78–81`) və "Bir az da məşq" kartı (`ExtraOffer.tsx:21–26`).
- Təkrar kartının özündə "niyə bu tapşırıq" yazısı yoxdur.

---

## 2. Zəncir: səhvdən məşqə

```
yanlış variant (kind) → kindRecord (yalnız müstəqil) → mistakeStore
   → weakKinds → smartReview: həmin növün pool tapşırığı
   → eyni sessiyada 2+ dəfə → "Bir az da məşq"
```

Nümunə (Bölmə 3, he/she):
1. Öyrənən qadın haqqında "He's from Iran." deyir. Variantda `kind: 'pronoun'`.
2. `mistakeStore`-da `pronoun` zəif olur.
3. Sabahkı təkrarda `pronoun` növlü pool tapşırığı gəlir.
4. Eyni sessiyada ikinci dəfə səhv olsa, sonda kart: "Bu dərsdə “he / she / it, this / that” mövzusunda 2 dəfə səhv etdin." Altında "Sən: He's from Iran." / "Düz: She's from Iran."

Bu zəncir dəyişmir. V2 yalnız ona daha yaxşı məlumat və daha yaxşı pool verir.

---

## 3. V2 ekranları sistemə nə verir

Qayda: **hər V2 ekranının hər yanlış variantında `kind` olur** (`other` istisna). Bunu `scripts/check-error-kinds.cjs` bu gün də tələb edir (`AGILLI_OYRENIM.md` §1). Nəticə vəziyyətləri `EKRAN_MEXANIKALARI_VE_REJIMLER.md` §1.2–1.3-dəki kimidir.

### 3.1 Nəticə → adaptiv sistem

| Nəticə | Səhv növü (`mistakeStore`) | Bacarıq halqası | `help` | Adaptiv seçimə təsir |
|---|---|---|---|---|
| Müstəqil düz | tapşırığın bütün növləri güclənir | +1 | 0 və ya 1 | növ möhkəmlənir |
| Köməklə düz | **yazılmır** | +0.5 | 2–4 | yalnız Kömək asılılığı qaydasına (§4.3) |
| Kiçik düzəliş | `be` və ya `apostrophe` zəifləyir | +0.5 | 0–1 | `apostrophe` zəif yer kimi heç vaxt təklif olunmur (`errorKinds.ts:94–96`) |
| Dil səhvi | öz növü zəifləyir | +0 | istənilən | zəif növ → pool |
| Situasiyaya uyğun deyil | `situation` / `reply` / `polite` | +0 | istənilən | zəif növ → pool |
| Bir hissə qaldı → "Davam et" | `missing` | +0 | — | zəif növ → pool |
| Yoxlanmadı, Texniki, Keçildi | **heç nə** | sayılmır | — | **heç bir təsir yoxdur** |
| Soruş və et: hərəkətdə səhv | **heç nə** | — | — | heç bir təsir yoxdur |

Əsas qayda (dəyişmir): "Yoxlanmadı", texniki problem və keçilən tapşırıq heç vaxt səhv sayılmır və öyrənəni "zəif" göstərmir.

### 3.2 Ekrana görə tipik səhv növləri

| Ekran | Tipik növlər | Qeyd |
|---|---|---|
| S1 Danış | `be`, `pronoun`, `order`, `polite`, `situation` | Expo Go-da danışıq "Yoxlanmadı" olur, növ yazılmır. Yazılı yolda (`written`) növ yazılır. |
| S2 Soruş və et | `question`, `do` (Bölmə 6), `polite` | Yalnız sual anı yazılır. Hərəkət yazılmır. |
| S3 Mini dialoq | `reply`, `situation`, `polite` | Təmir ifadəsi ("Sorry?") səhv deyil. |
| L1 Dinlə və et | `hearing`; he/she → `pronoun`; on/under → `preposition` | "Fərqi eşit" rejimində əlavə `focus` etiketi (§5.4). |
| R1 Oxu və et | `situation`, `meaning`, `possessive` | |
| W1 Yaz | `article`, `be`, `plural`, `spelling`, `literal`, `question` | "Qaralamanı düzəlt" rejimi növü dəqiq tutur. |
| P1 Tələffüz | — | Balsızdır. Heç nə yazmır. |

### 3.3 Danışıq haqqında dürüst qeyd

- Bu gün dərs ekranı bulud tanımasını çağırmır (`01_AUDIT.md` §6). Ona görə danışıq cavabı adaptiv sistemə **heç nə vermir**.
- Danışığın zəifliyini sistem **ölçə bilmir**. "Danışığın zəifdir" deyə bilməz. Bunu öyrənənə demək də olmaz.
- Proxy işə düşəndə (kataloq, sual 2) danışıq da yuxarıdakı cədvəllə işləyir. Əlavə kod lazım deyil.

---

## 4. Kömək: pillələr və azalma

### 4.1 Pillələr (qərar: mexanika §2.1)

| Ekran | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Danış, Soruş və et, Mini dialoq, Yaz | İpucu — **köməklə deyil** | İlk söz — köməklə | Söz bankı (yalnız Yaz, Bölmə 1–2; sual 20) — köməklə | Nümunə və səs — köməklə |
| Dinlə və et, Oxu və et | İpucu — **köməklə deyil** | Hədəfləri azalt — köməklə | Mətni göstər (sual 15) / sözün mənası — köməklə | — |

Pulsuz (heç nə dəyişmir): yenidən dinləmək, Yavaş, təmir ifadələri, yeni söz vurğusu, "Özünü dinlə", P1.

### 4.2 Köməyin azalması (fading) — hamı üçün eyni

Bu qaydalar kataloq §9 və `UZUNMUDDETLI_YADDAS.md` §6.1-dədir. Burada yalnız xülasədir.

| Harada | Ekranda dayaq | Kömək düyməsi |
|---|---|---|
| Dərs, ilk istehsal (Bölmə 1, Dərs 1–2) | nümunə ekranda ola bilər | var |
| Dərsin qalanı | məqsəd sətri ekranda, nümunə Kömək içində | var |
| Təkrar 1 / 3 / 7 gün | məqsəd sətri ekranda | var |
| Təkrar 14 gün | məqsəd sətri Köməyin 1-ci pilləsinə köçür | var |
| Təkrar 30 gün | əsas versiya, nümunə ekranda yox | var |
| İmtahan, Bacarıq yoxlaması | dayaq yox | **yox** (`DesignLesson.tsx:1070`) |

Səhvdən sonra (mexanika §2.3):
1. İlk səhv yazılır. Düz cümlə göstərilmir, istiqamət göstərilir (`variant.short` və ya növün adı).
2. "Bir də cəhd et" — məşqdir, nəticəni dəyişmir.
3. İkinci səhvdən sonra nümunə açılır.

Kömək düyməsi imtahan və Bacarıq yoxlamasından başqa həmişə əlçatandır. Azalma **kilidlə yox**, dayağın yerini dəyişməklə olur.

### 4.3 Adaptiv əlavə: Kömək asılılığı (təklif, istifadəçi qərarı)

Bu, `help`-i oxuyan yeganə adaptiv qaydadır.

- **Siqnal:** son 20 təkrar cavabında Kömək pilləsi ≥2 olanların payı (təxmin). İpucu (1) sayılmır.
- **Qayda:** pay ≥50%-dirsə (təxmin), məqsəd sətri 14 gündə də ekranda qalır. Pay <30%-ə düşəndə adi qayda qayıdır (təxmin). Bu, `UZUNMUDDETLI_YADDAS.md` §6.3 ilə eynidir.
- **Dəyişməyən:** nəticə, bal, interval, pillə keçidi. Yalnız ekranda nə görünəcəyi dəyişir.
- **Məlumat:** yeni yerli qeyd `@birtalk_retention_v1` (`UZUNMUDDETLI_YADDAS.md` §8.3) artıq "Kömək pilləsi 0–4" sahəsini saxlayır. Ayrıca store lazım deyil.
- **Dərsdə:** dərsin `help`-i telefona yazılmır (§1.1). İlk versiyada qayda yalnız təkrar cavablarına baxır. Dərsi də saymaq açıq sualdır.
- **Əks istiqamət yoxdur:** az kömək istifadə edənə dayaq **tez** gizlədilmir. 14 gün sərhədi hamı üçün minimumdur.

---

## 5. Nə adaptasiya olunur

Hamısı **seçimdir**. Hamısı telefonda, saf funksiyalarla.

| # | Siqnal | Nə edir | Vəziyyət |
|---|---|---|---|
| A1 | Zəif səhv növü / qayda | Təkrarda həmin növün pool tapşırığı (≤2) | **Kodda var** (`smartReview.ts:86–87`) |
| A2 | Eyni növ bir sessiyada 2+ dəfə | "Bir az da məşq": 1–2 pool tapşırığı, könüllü | **Kodda var** (`smartReview.ts:121`) |
| A3 | Solan bacarıq (vaxta görə) | Təkrarda həmin bacarığın tapşırığı (≤2) | **Kodda var** (`smartReview.ts:90`) |
| A4 | Vaxtı çatan söz | Sözün olduğu tapşırıq (≤2) | **Kodda var** (`smartReview.ts:92–101`) |
| A5 | Review pilləsi (`item.stage`) | Versiya pilləkəni: 1 gün yaxın versiya → 14 gün yeni personaj → 30 gün dayaqsız | Qərar (kataloq §9). Kod yoxdur |
| A6 | Kömək asılılığı | Məqsəd sətri 14 gündə ekranda qalır | Təklif (§4.3) |
| A7 | `focus` cütü (-teen/-ty, he/she, on/under) | "Bir az da məşq" içində eyni fokuslu pool tapşırığı önə keçir | Qərar (mexanika §3.4, `L1.contrast`). Kod yoxdur |
| A8 | Məqsəd (onboarding) | Etiketli pool tapşırığı başqa məqsədə aiddirsə, əlavə kimi seçilmir | **Kodda var**, amma etiket yoxdur |

### 5.1 Brifin §13 tələbləri necə qarşılanır

| Brif deyir | Cavab |
|---|---|
| Zəif bacarıq üzrə əlavə məşq | A3. Bu gün yalnız "solma" (vaxt) var. Düz faizinə görə zəif bacarıq — açıq sual 3. |
| Təkrarlanan səhv növünə uyğun tapşırıq | A1, A2. |
| Köməkdən çox istifadə → mərhələli müstəqilləşdirmə | A6 + hamı üçün azalma (§4.2). |
| Uğurlu cavablarda daha real, mürəkkəb situasiya | A5. Düz cavab pilləni +1 aparır (mövcud qayda). Növbəti pillədə versiya özü daha uzaqdır. Yeni qayda lazım deyil. |
| Çətinlik çox yüksəlirsə, sadələşdirmə | A5. Səhv cavab pilləni −2 aparır (mövcud qayda). Öyrənən avtomatik yaxın versiyaya və ekrandakı məqsəd sətrinə qayıdır. |
| Köhnə səhvi başqa kontekstdə yoxlamaq | A1-də pool tapşırığı birinci seçilir (`smartReview.ts:80`). Pool dərsdə görünməyib, ona görə kontekst başqadır. Dünən göstərilən əlavə bu gün seçilmir. |

### 5.2 Brifin nümunələri

| Nümunə | Sistem nə edə bilər | Hədd |
|---|---|---|
| "Dinləməsi yaxşı, danışığı zəifdir" | Bu gün heç nə. | Danışıq ölçülmür (§3.3). Proxy olmadan bu iddia edilmir. |
| "Sözləri tanıyır, cümlə qura bilmir" | Təklif: oxu/dinləmə yaxşı, yazı zəifdirsə, təkrarda eyni ifadənin Yaz versiyası. | Açıq sual 3 ilə birlikdə. |
| "Yazıda yaxşıdır, tələffüzdə çətinlik çəkir" | Heç nə. | Tələffüz ölçülmür. P1 balsızdır. |
| "Do suallarında səhv edir" | A1/A2, növ `do`. | `do` Bölmə 6-da var (məs. `src/data/unit6/lesson2.ts:114`: "Do you like coffee? — Yes, I do."). |
| "13 və 30-u qarışdırır" | A2 + A7 (`focus: teen-ty`), L1 "Fərqi eşit". | Rəqəmlər Bölmə 2, Dərs 7-də öyrədilir. |
| "he və she-ni qarışdırır" | A1/A2 (`pronoun`) + A7 (`focus: he-she`). | Bölmə 3, Dərs 5. |
| "Eyni səhvi günlər sonra yenə edir" | `mistakeStore`: son səhv 28 gün zəif saxlayır. Yaddaş hesabatı "təkrar səhv" göstərir (`UZUNMUDDETLI_YADDAS.md` §8). | Hesabat ayrıcadır, bal yoxdur. |

### 5.3 Yazılı yola tez-tez keçmək

- Pedaqogiya təklifi: öyrənən danışıq əvəzinə çox yazırsa, yumşaq "Səslə cəhd et" çağırışı.
- Bu gün Expo Go-da danışıq heç vaxt yoxlanmır. Belə çağırış öyrənəni boş yerə narahat edər.
- Ona görə: **proxy işləməyənə qədər çağırış yoxdur.** Cəza heç vaxt yoxdur. Açıq sual 4.

---

## 6. Nə heç vaxt adaptasiya olunmur

| Sabit | Harada |
|---|---|
| Bal, XP, "Mükəmməl" bonusu, gündəlik və seriya bonusları | `src/store/userStore.ts:165–200` ("Mükəmməl" `:185`), `src/utils/rewards.ts` |
| Bacarıq halqasının əmsalları (1 / 0.5) | `src/utils/skills.ts:56` |
| Təkrar intervalları 1 / 3 / 7 / 14 / 30 | `src/utils/spacedReview.ts:9–10` |
| Pillə keçidi (düz +1, səhv −2), cədvələ qeydiyyat | `src/utils/spacedReview.ts` |
| "Köməklə düz pilləni qaldırmasın" | Rədd edilib (kataloq §3) |
| Məcburi tapşırıqlar, dərsin tamamlanması | `src/store/userStore.ts:175`, `src/utils/designLesson.ts:111–112` (danışıq optional) |
| Dərslərin sırası və məzmunu | hamı üçün eyni (`AGILLI_OYRENIM.md` §4.3) |
| İmtahan, Bacarıq yoxlaması | Kömək yoxdur, seçim yoxdur |
| Nəyin "Köməklə" sayıldığı | mexanika §2.6 |
| Bacarıq yoxlaması səhv növünə yazılmır | `AGILLI_OYRENIM.md` §2 |

Qayda: adaptiv funksiya bu dəyərlərdən **heç birini yaza bilməz**. Yalnız oxuyur və siyahı qaytarır.

---

## 7. Öyrənənə görünən sözlər

Qısa, Azərbaycanca, ittihamsız. Heç vaxt "AI", "süni intellekt", "alqoritm" yoxdur.

| Harada | Mətn | Vəziyyət |
|---|---|---|
| Təkrar kartı, səbəb `kind` və ya `rule` | "Səhvlərinə görə seçilib" | Təklif. Kiçik çip, kartın yuxarısında. Əvvəl maket. |
| Təkrar kartı, səbəb `skill` | "Bu bacarığı çoxdandır məşq etmirsən" | Təklif |
| Təkrar kartı, səbəb `word` | "Bu sözü təzələyək" | Təklif |
| Təkrar kartı, səbəb `due` | çip yoxdur | — |
| "Bir az da məşq" kartı | "Bu dərsdə “…” mövzusunda N dəfə səhv etdin." + "Eyni qaydadan, başqa vəziyyətdə N tapşırıq — ~M dəqiqə." | **Kodda var** (`ExtraOffer.tsx:21–26`) |
| Planım, zəif yer | "Son cavablarında … səhv var." | **Kodda var** (`planView.ts:80–81`) |

Qadağalar:
- "Sən zəifsən", "danışığın pisdir" kimi ifadələr yoxdur.
- Yoxlanmamış cavabdan faiz və ya hökm çıxarılmır.
- Səbəb həmişə doğrudur: çip yalnız `smartReview`-un həqiqi səbəbini (`PickReason`, `smartReview.ts:39`) göstərir.

---

## 8. Telefonda saxlanan məlumat

Heç nə serverə getmir. Hamısı AsyncStorage-dədir.

| Açar | Nə saxlayır | Vəziyyət |
|---|---|---|
| `@birtalk_mistakes_v1` (`mistakeStore.ts:10`) | hər növün çəkili düz/səhv sayı | var |
| `@birtalk_review_schedule` (`reviewStore.ts:8`) | hər maddənin pilləsi, növbəti günü | var |
| `@biltalk_skills` (`skillStore.ts:8`) | bacarıq halqası | var |
| `@birtalk_rules_v1` (`rulesStore.ts:7`) | qaydaların gücü | var |
| `@birtalk_word_memory_v1` (`wordMemoryStore.ts:9`) | sözlərin pilləsi | var |
| `@birtalk_plan_v1` (`planStore.ts:10`) | günlük cavab sayı və vaxt | var |
| `@birtalk_retention_v1` | hər qiymətlənmiş təkrar cavabı: gün, açar, nəticə, **Kömək pilləsi**, səhv növü, `focus`, versiya | **yeni** (`UZUNMUDDETLI_YADDAS.md` §8.3; ölçü ~90 KB, təxmin) |

- "Bir az da məşq" üçün öyrənənin öz cavabı yalnız sessiyanın yaddaşındadır, yazılmır (`AGILLI_OYRENIM.md` §3).
- Yeni paket lazım deyil.

---

## 9. Kodda nə lazımdır (minimum)

| # | İş | Fayl | Ölçü |
|---|---|---|---|
| K1 | V2 ekranlarının hər yanlış variantına `kind` | V2 tapşırıq məlumatı | məzmun işi |
| K2 | `focus` sahəsi və "Bir az da məşq" içində üstünlük | `smartReview.ts` (`extraPractice`) | kiçik |
| K3 | Versiya pilləkəni | `reviewSession.ts` (`buildReviewLesson`) | `UZUNMUDDETLI_YADDAS.md` §3.7 |
| K4 | Retention qeydi (Kömək pilləsi daxil) | yeni store | `UZUNMUDDETLI_YADDAS.md` §8.3 |
| K5 | Kömək asılılığı: `helpShare(log)` saf funksiya, nəticəsi K3-ə ötürülür | yeni saf funksiya | kiçik, istifadəçi qərarı |
| K6 | Təkrar kartında səbəb çipi | təkrar ekranı | maket + kiçik |

Sıra: K1 → K2 → K3 → K4 → K5 → K6. Hər addımdan sonra `node scripts/check-all.cjs`.

---

## 10. Yoxlamalar (`scripts/check-*.cjs`)

`check-all.cjs` qovluqdakı bütün `check-*.cjs` fayllarını özü işlədir (`scripts/check-all.cjs:18`). Yeni skript avtomatik daxil olur.

| Skript | Nə əlavə olunur |
|---|---|
| `check-error-kinds.cjs` (var) | V2 ekranlarının hər yanlış variantında `kind`; siyahıda olmayan növ yoxdur. |
| `check-smart-review.cjs` (var) | `focus` üstünlüyü; səbəb çipi yalnız həqiqi `PickReason`-dan gəlir. |
| `check-help.cjs` (var) | V2-də İpucu nəticəni "Köməklə" etmir; imtahanda Kömək yoxdur. |
| `check-retention.cjs` (yeni, `UZUNMUDDETLI_YADDAS.md` §8.3) | Qeyd heç bir başqa store-a yazmır. |
| `check-adaptive.cjs` (yeni, təklif) | Eyni cədvəllə adaptiv siqnal olan və olmayan iki işləmə: `stage`, `dueDay`, XP, halqa **eynidir**; yalnız seçim və versiya fərqlənir. Kömək asılılığı həddləri. "Yoxlanmadı" heç bir növü zəiflətmir. |

Bu skriptlər yalnız kodu yoxlayır. Telefonda davranış ayrıca yoxlanmalıdır.

---

## 11. Brif §26 ilə əlaqə

| Sual | Bu plan nə verir |
|---|---|
| Köməkdən getdikcə az istifadə edirmi? | Kömək pilləsi ilk dəfə saxlanır (K4), trend Yaddaş hesabatında görünür. |
| Öyrəndiyini başqa situasiyada işlədə bilirmi? | Zəif növ başqa kontekstdə (pool) yoxlanır; versiya pilləkəni. |
| Bir həftə, bir ay sonra xatırlayırmı? | Retention qeydi (`UZUNMUDDETLI_YADDAS.md`). |
| Tələffüz daha anlaşıqlı olurmu? | **Ölçülmür.** Proxy və tələffüz qiymətləndirməsi olmadan cavab yoxdur. |

---

## 12. Risklər

- **Pool hazır deyil.** Köhnə pool-da 128/159 tapşırıq oxu idi (`01_AUDIT.md` §2). V2 pool-da isə oxu 19/159-dur (yazı 67, dinləmə 42, danışıq 31; `POOL_VE_REVIEW_XERITESI.csv`). Zəif növ üçün uyğun pool tapşırığı tapılmaya bilər. Kataloq §9 pool-u çevirir.
- **Danışıq ölçülmür.** Danışıqla bağlı adaptivlik proxy-dən asılıdır.
- **`hearing` geniş növdür.** İki fərqli dinləmə səhvi "Bir az da məşq"i açır. `focus` yalnız sessiya daxilində daraldır.
- **Səbəb çipi yeni elementdir.** AGENTS qaydası: əvvəl maket.
- **Həddlər təxmindir** (20 cavab, 50%, 30%). Pilotdan sonra baxılmalıdır.

---

## Açıq suallar

1. **Kömək asılılığı (§4.3).** Qəbuldurmu: son 20 təkrar cavabının ≥50%-i köməklədirsə (təxmin), məqsəd sətri 14 gündə də ekranda qalsın?
2. **Dərsin Kömək pilləsi.** Bu gün dərs bitəndə `help` itir. Dərs cavablarının Kömək pilləsi də telefonda saxlanılsınmı, yoxsa yalnız təkrar kifayətdir?
3. **Zəif bacarıq faizlə.** Bu gün yalnız "solma" (vaxt) var. Müstəqil düz faizi ən aşağı olan bacarığa da əlavə tapşırıq verilsinmi (məs. son 30 cavab, ən az 10 — təxmin)? Danışıq ölçülməyənə qədər danışıq bu hesabdan çıxır.
4. **"Səslə cəhd et" çağırışı.** Proxy işə düşəndən sonra, yazıya tez-tez keçən öyrənənə yumşaq çağırış olsunmu?
5. **Səbəb çipi (§7).** Təkrar kartında "Səhvlərinə görə seçilib" çipi göstərilsinmi? Mətnlər uyğundurmu?
6. **`check-adaptive.cjs`.** Ayrıca skript olsun, yoxsa yoxlamalar `check-smart-review.cjs`-ə əlavə olunsun?
7. **Fokus cütləri.** Kataloq 3 cüt seçib (-teen/-ty, he/she, on/under). his/her və this/that da əlavə olunsunmu?
