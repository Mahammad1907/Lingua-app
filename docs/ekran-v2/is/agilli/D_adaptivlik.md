# D. Səhvdən sonra nə olur və dərs necə uyğunlaşa bilər (V2)

> **Status:** analiz və təklif. Kod dəyişməyib. Heç nə telefonda yoxlanmayıb.
> **Dəyişməyənlər:** bal, XP, bonuslar, Bacarıq halqasının əmsalları, təkrar intervalları, irəliləmə qaydası. Bunlara toxunan hər fikir §6-da ayrıca, **SAHİBİN QƏRARI** kimi yazılıb.
> T1–T11 bağlıdır. Burada yenidən açılmır, yalnız onlara uyğun təklif verilir.
> Bu sənəd `ADAPTIV_OYRENME_PLANI.md`-nin üstündə qurulur. Plan əsasən **gündəlik təkrara** baxır. Bu sənəd **dərsin içinə** baxır.

Rəqəmləri yenidən almaq üçün (ikisi də yalnız oxuyur, heç nə yazmır):

```
node docs/ekran-v2/is/agilli/tools/d_live.cjs      # canlı kod: src/data/designLessons.ts
python3 -B docs/ekran-v2/is/agilli/tools/d_v2.py   # V2 xəritəsi: CSV + is/map/out/*.json
```

---

## 0. Qısa xülasə

- Bu gün səhvdən sonra dörd şey olur:
  1. Panel "Bir daha baxaq" çıxır və **düz cavabı dərhal göstərir**.
  2. Qeydlər yazılır: səhv növü, qayda, söz yaddaşı, enerji −1.
  3. Tapşırıq dərsin sonunda **"Təkrar" raunduna** düşür (başqa situasiya ilə).
  4. Təkrarda da səhv olsa, növbəti dərslərin əvvəlinə **daşınır** ("Keçən dərsdə səhv etmişdin").
- Yerində "bir də cəhd et" çox azdır. Səsli olmayan 409 tapşırığın yalnız 29-unda (Canlı söhbət) var. Qalan 380-ində səhvdən sonra yalnız "Davam et" var. Danışığın məşq cəhdi Expo Go-da açılmır, çünki danışıq qiymətlənmir (yazılı cavab verilən 1 Situasiya tapşırığı istisnadır).
- **Uğur seriyası** heç nəyi dəyişmir. Yalnız irəliləmə zolağı narıncı olur.
- "Bir az da məşq" pool-u yalnız **həmin hissədən** götürür. Canlı kodda, Expo Go şəraitində, 79 hissədən ən çox 30-unda işə düşə bilər.
- Planın kod işlərindən (K2–K6) heç biri kodda yoxdur. Kodda isə planda olmayan 7 mexanizm var (§3.2).
- Təklif: 5 kiçik qayda (Q1, Q2, Q4–Q6; Q3 yazdığı üçün SQ3-ə keçib). Seriya üçün bilərəkdən qayda yoxdur (Q7). Hamısı yalnız dərsin yaddaşında işləyir. Məcburi tapşırıqlar və onların sırası dəyişmir. Əlavə tapşırıq yalnız **məşqdir**: bal, halqa, səhv növü, cədvəl yazmır.

---

## 1. Bu gün nə olur (canlı kod, fayl:sətir)

Hər nəticənin store-lara təsiri artıq `EKRAN_MEXANIKALARI_VE_REJIMLER.md` §1.3-dədir. Burada onu təkrarlamıram. Burada **ardıcıllıq** var: öyrənən nə görür, sonra nə olur. Sətir nömrələri bu günkü koddandır (orada köhnəliblər, §3.3).

`DL` = `src/components/design/DesignLesson.tsx`.

### 1.1 Bir tapşırıq daxilində

| Hal | Öyrənən nə görür | Arxada nə olur | Fayl:sətir |
|---|---|---|---|
| Səhv cavab (dərs, ilk cəhd) | Qırmızı "Bir daha baxaq". Qısa izah, **düz cavab dərhal** (UYĞUN CAVAB), "Qaydaya bax", "Mənə başa sal", "Təkrarla: …". Düymə yalnız "Davam et" (zəng tapşırığında əlavə "Yenidən dinlə", bu, cavabı dəyişmir). | `recordTask(false)`: `wrong+1`, **enerji −1**. `TaskRecord.first='wrong'`, `help` pilləsi. Qayda zəifləyir. Səhv növü yazılır (yalnız müstəqil cavab). Söz yaddaşı geri düşür. Plan sayğacı. "Bir az da məşq" üçün yaddaş. Tapşırıq təkrar növbəsinə. | panel `DL:1322–1331`, `LessonSheets.tsx:102–118`; `userStore.ts:145–158`; `DL:711, 714–715, 717, 722, 732, 751–753`; `errorKinds.ts:51–55`; `mistakeStore.ts:44–51` |
| Səhv, Canlı söhbət | "Bir daha baxaq" + "Yenidən seç". Növbə yenidən seçilir. | İlk səhv bir dəfə yazılır. Sonrakı düz seçim nəticəni düzə çevirmir. | `DL:821–843, 1270–1274` |
| Səhv, danışıq | "Yenidən cəhd et" (məşq). İkinci cəhd yalnız paneli yeniləyir. | İlk verdikt qalır. **Expo Go-da bu hal yoxdur**: tanıyıcı yoxdur, səs "Yoxlanmadı" olur. | `DL:917–933, 1322–1331`; `HoldToTalk.tsx:29–31` |
| Kiçik düzəliş | Narıncı "Fikrin aydındır!", düzəliş, "Sabah bunu yenidən məşq edəcəyik." | Düz sayılır, təkrar raunduna düşmür. Qayda və növ (be / apostrophe) zəifləyir. Cədvəldə "çətin" → sabah. Halqa 0.5. | `DL:1319–1321, 701–703, 639, 1593` |
| Bir hissə qaldı (Situasiya) | Narıncı ✓/○ siyahı, "Yenidən danış/yaz". | Heç nə yazılmır. "Davam et" → səhv, növ `missing`, təkrar raunduna. | `DL:953–958, 972–979, 1282–1286` |
| Köməklə düz | Yaşıl "Düzgündür" + "Köməklə qeyd olundu." | Səhv növü yazılmır. "Mükəmməl" bonusu itir. Halqa 0.5. Cədvəldə "çətin" → sabah. | `DL:689, 1312–1315`; `userStore.ts:141–144, 188`; `errorKinds.ts:53`; `skills.ts:56`; `DL:639` |
| Danışığı keçmək | "İndi danışa bilmirəm". | `recordTask(null)` + `skipped`. Təkrar raunduna düşmür. Danışıq cədvələ heç düşmür. | `DL:908–915, 1345, 637`; `reviewSession.ts:28` |
| Dinləməni keçmək | "İndi dinləyə bilmirəm". | "Yoxlanmadı". Təkrar raunduna düşmür. **Amma** cədvələ "çətin" kimi düşür: pillə 0, `lapses: 1`. | `DL:902–906, 756–761, 639`; `spacedReview.ts:32–33` |
| Səs tanınmadı | Boz "Yoxlanmadı", "Yenidən cəhd et", "Yoxlanmadı ilə davam et". | Heç bir növ, qayda, enerji yazılmır. | `DL:921–924, 980–985, 1275–1279` |
| Kömək açmaq | 1 ipucu → 2 ilk söz → 3 variantları azalt → 4 nümunə. | Ən yüksək pillə `help` kimi yazılır. Telefona yazılmır. Onu oxuyan yeganə yer təkrar raundudur (böyüyünü saxlayır). | `DL:685, 1354–1360, 1368–1389, 746`; `designLesson.ts:377–378, 422–430` |

### 1.2 Dərs boyunca və dərsdən sonra

| Hal | Nə olur | Fayl:sətir |
|---|---|---|
| Dərs sonu "Təkrar" raundu | Bütün səhv tapşırıqlar əsas axından sonra gəlir, **review versiyası** ilə (başqa situasiya). Çip "Təkrar". Kömək pillələri sıfırdan başlayır. Cavab həmişə "Köməklə" sayılır, səhv növü yazmır. | `DL:671–672, 199–203, 680–682, 1098, 744–749`; `errorKinds.ts:53` |
| Təkrarda düz | Tapşırıq həll olunur. Nəticə ekranında status **"Köməklə"**. | `DL:746`; `designLesson.ts:473` |
| Təkrarda da səhv | `needsPractice` qeyd olunur. Dərs **yenə tamamlanır**, dərsin XP-si verilir (ilk bitəndə), "Mükəmməl" yoxdur. Tapşırıq daşınır (aşağı). | `DL:747`; `userStore.ts:177–178` |
| Eyni tapşırıqda 2 səhv (ilk + təkrar) | Növbəti dərslərin əvvəlində "Keçən dərsdə səhv etmişdin": ən çox 2 tapşırıq, versiya hər dəfə dəyişir. Düz cavabdan və ya 3 dəfədən sonra silinir. Yalnız məşqdir: bal, növ, cədvəl yazmır. Bacarıq yoxlaması bunları birinci götürür. | `DL:646–651, 130–140, 704–708, 663, 1097`; `carryStore.ts:8–9, 49–63, 71–72`; `skillCheckSession.ts:158` |
| Eyni növdə 2+ səhv (bir dərsdə) | Dərs bitəndə "Bir az da məşq" kartı: həmin növün 1–2 pool tapşırığı, könüllü. Pool yalnız **bu hissədən**. "Sabaha saxla" → sabahkı təkrar. | `DL:364, 369–381, 1009`; `smartReview.ts:117–144`; `ExtraOffer.tsx:15–33` |
| Eyni növdə səhv (günlər üzrə) | Növ "zəif" olur (son səhv 28 gün içində və ya səhv çox). Gündəlik təkrarda həmin növün pool tapşırığı birinci. Planımda "zəif yer". | `errorKinds.ts:83–99`; `smartReview.ts:80, 86–87`; `todayPlan.ts:268` |
| Eyni bacarıq zəif | Yalnız **vaxta görə** solma. Düz faizinə görə qayda yoxdur. | `skills.ts:61–77`; `reviewSession.ts:115–118` |
| Uğur seriyası | Ardıcıl düz cavab sayılır. 3+ olanda zolaq narıncı olur. **Başqa heç nə.** | `DL:214, 703, 1407`; `parts.tsx:55` |
| Dərsdən çıxmaq | "İrəliləyiş saxlanmayacaq." Cəhd silinir. **Amma** səhv növü, qayda, söz yaddaşı, plan sayğacı artıq yazılıb, silinmir. | `DL:987–996, 711–735`; `userStore.ts:130–135` |
| Gündəlik təkrarda səhv | Təkrar raundu yoxdur. Pillə −2. Səhv növü yazılır (müstəqil cavabdır). | `DL:681, 737–742`; `spacedReview.ts:37–40` |
| İmtahan, Bacarıq yoxlaması | Kömək yoxdur, təkrar raundu yoxdur, daşınma yoxdur. | `DL:1082, 681`; `skillCheckSession.ts:1–3` |

---

## 2. Bu günkü məntiqin boşluqları (qısa)

1. **Səhvdən dərhal sonra öyrənmə anı itir.** Panel düz cavabı verir, öyrənən "Davam et" basır. Özü düzəltməyə imkan yoxdur (380 tapşırıq).
2. **Növ səviyyəsində dərsdə heç nə olmur.** Eyni növdə 2–3 səhv olsa da, dərs eyni gedir. Kömək yalnız dərsin sonunda (təklif kimi) gəlir.
3. **Kömək pilləsi dərsdə oxunmur.** Öyrənən hər tapşırıqda Köməyi təzədən açır. Təkrar raundunda da sıfırdan açır.
4. **"Bir az da məşq" çox az hissədə mümkündür** (pool yalnız həmin hissədən, §4.1).
5. **Seriya heç nə vermir** — bu düzdür (plan: dayaq tez gizlədilmir), amma sənədlərdə açıq yazılmayıb.

---

## 3. Planla müqayisə (`ADAPTIV_OYRENME_PLANI.md`)

### 3.1 Planda var, kodda yoxdur

| Planda | Kodda | Sübut |
|---|---|---|
| A5 / K3: versiya pilləkəni (1 gün yaxın → 14 gün yeni personaj → 30 gün dayaqsız) | Yoxdur. Təkrar həmişə eyni `review` versiyasını göstərir. | `reviewSession.ts:43` (`reviewTask`) |
| A6 / K4 / K5: Kömək asılılığı, `@birtalk_retention_v1`, `helpShare` | Yoxdur. | `src/`-də `retention_v1`, `helpShare` tapılmadı |
| A7 / K2: `focus` cütləri (-teen/-ty, he/she, on/under) | Yoxdur. `focus` yalnız Öyrən kartının rəngli sözüdür. | `designLessonTypes.ts:196–197`; `smartReview.ts`-də yoxdur |
| K6: səbəb çipi "Səhvlərinə görə seçilib" | Yoxdur. | `src/`-də tapılmadı |
| `check-adaptive.cjs`, `check-retention.cjs` | Yoxdur. | `scripts/`-də tapılmadı |
| Mexanika §2.3 + kataloq: ilk səhvdə düz cavab yox, "Bir də cəhd et" (məşq), ikinci səhvdə nümunə | Yalnız danışıqda var (Expo Go-da açılmır). Qalanında panel düz cavabı dərhal verir. | `DL:1324` (`answers`), `DL:1322–1331` |
| V2 Kömək: Yaz-da "Nümunə" pilləsi | V2-də 133/133 Yaz tapşırığında var. Kodda `sample` yalnız `voice` üçündür: 129 `write` tapşırığında 0. | `designLesson.ts:428`; §4 |
| V2 Kömək: söz bankı (Q20, T10 qəbul) | V2-də 43 Yaz tapşırığı (U1 20, U2 23). `helpSteps`-də belə pillə yoxdur. | `designLesson.ts:422–430` |
| V2 Kömək: L1/R1 lövhələrində "Hədəfləri azalt" | V2-də 246 tapşırıq (L1 133 + R1 113). Kodda yalnız adi seçimdə: 94 tapşırıq. | `designLesson.ts:415–419` |
| A8: məqsəd etiketi (`context`) | Kod var, etiket yoxdur (plan da belə deyir). | `designLessonTypes.ts:39–41` |

### 3.2 Kodda var, planda yoxdur (və ya plan başqa deyir)

| Kodda | Plan nə deyir | Qeyd |
|---|---|---|
| Dərs sonu "Təkrar" raundu, review versiyası ilə (`DL:199–203, 680–682`) | ADAPTIV-də adı yoxdur. Mexanika §2.3-5: "qalır". | Tapşırıqdakı nümunə "səhv tapşırığın review versiyası dərsin sonuna" **artıq kodda var**. |
| "Keçən dərsdə səhv etmişdin" (`carryStore.ts`) | ADAPTIV-də yoxdur. | Adaptivdir: səhvə görə dərsin axınını dəyişir. |
| Enerji −1 hər səhvdə (`userStore.ts:158`) | ADAPTIV-də yoxdur. | `DL`-də enerjini yoxlayan və dərsi bağlayan yer tapılmadı. |
| Seriya rəngi (`parts.tsx:55`) | Yoxdur. | Yalnız görünüş. |
| Dərs axını artıq fərdidir: daşınan (səhvə görə, ≤2), "Əvvəlki bölmədən" (təsadüfi), təkrar açılan dərsdə tapşırıqların ~yarısı review versiyası ilə (təsadüfi), söz daşları (söz addımına görə) | ADAPTIV §6 və `AGILLI_OYRENIM.md:112, 144`: "dərslərin sırası və məzmunu hamı üçün eynidir". | Faktiki qayda belədir: **məcburi tapşırıqlar və sırası** hamı üçün eynidir. Əlavələr fərdidir. Bu sənədin təklifləri də bu qaydaya uyur. `DL:122–127, 130–153, 164–198` |
| Dinləmədə "Yoxlanmadı" (keçmək, mətnlə, texniki) cədvələ `lapses: 1` ilə düşür, `dueItems` isə lapses-ə görə sıralayır | ADAPTIV §3.1: "Yoxlanmadı … heç bir təsir yoxdur". | Səhv növünə təsir yoxdur (düzdür). Amma təkrar sırasında səhv kimi önə çıxır. Mexanika §1.3 bunu "sabah" kimi yazır, lapses-i yazmır. `DL:639`; `spacedReview.ts:32–33, 47` |
| Dərsdən çıxanda yazılmış səhv növləri silinmir | Yoxdur. | `DL:711–735` dərhal yazır; `userStore.ts:130–135` yalnız cəhdi silir. |

### 3.3 Sənədlərdə köhnəlmiş sətir nömrələri

Kod dəyişib, sətirlər 8–13 sətir aşağı sürüşüb. Məna eynidir.

| Sənəd | Deyir | İndi |
|---|---|---|
| ADAPTIV §1 | `helpLevel` `DesignLesson.tsx:677` | `:685` |
| ADAPTIV §1 | "Köməklə" şərti `:681` | `:689` |
| ADAPTIV §1.1 | `help` yazılır `:732, 744`; oxunur `:738` | `:740, 752`; `:746` |
| ADAPTIV §4.2 | İmtahanda Kömək yox `:1070` | `:1082` |
| Mexanika §1.3 | `enqueue` `:674`; daşınma `:641–646`; `skipVoice` `:900` | `:682`; `:646–651`; `:908` |
| Mexanika §1.6-6 | səhv paneli cavabı verir `:1311` | `:1324` |
| QƏRARLAR T11 | "Bir daha baxaq" `:1257` | `:1270` (Canlı söhbət), `:1324` (adi səhv) |

ADAPTIV-dəki rəqəmlər yoxlanıldı və **düzdür**: 19 səhv növü (`errorKinds.ts:7–12`); V2 pool-da yazı 67, dinləmə 42, danışıq 31, oxu 19 (cəmi 159); 6 `hintAssists` tapşırığı.

---

## 4. Rəqəmlər (skriptdən)

### 4.1 Canlı kod (`d_live.cjs`)

| Nə | Rəqəm |
|---|---|
| Dərs hissəsi (imtahansız) | 79 |
| Tapşırıq | 555 (choice 168, voice 146, write 129, match 87, two 20, drag 3, profile 2) |
| Hissədə tapşırıq | ən az 4, orta (median) 7, ən çox 12 |
| `review` versiyası olan tapşırıq | 555 / 555 |
| Canlı söhbət (yerində "Yenidən seç") | 29 |
| Seçim tapşırığında 3+ variant | 168 / 168 |
| Kömək düyməsi var | 441; yoxdur 114 (match 87, təkrar-danışıq 27) |
| Kömək pillələri | ipucu 531, nümunə 117 (yalnız voice), variantları azalt 94, ilk söz 86 |
| `hintAssists` (ipucu "Köməklə" edir) | 6 |
| Səhv növü (`kind`) olan tapşırıq | 362; olmayan 193 |
| Pool | 159 tapşırıq, 51 hissədə; 122-sində növ var |

**"Bir az da məşq" nə qədər mümkündür.** Eyni növdə 2 səhv yalnız o hissədə ola bilər ki, həmin növü 2+ tapşırıq məşq edir. Expo Go-da danışıq növ yazmır, ona görə əsas sətir "danışıqsız"dır.

| Pool haradan | Cüt (hissə + növ): pool tapılır | Hissə: ən az bir cüt pool ilə |
|---|---|---|
| Bu gün: yalnız həmin hissə (`DL:373`) | 43 / 97 | **30 / 79** |
| Həmin xəritə dərsinin bütün hissələri | 61 / 97 | 44 / 79 |
| Bölmənin **bu hissəyə qədər** olan hissələri | 69 / 97 | **45 / 79** |
| Bütün bölmə (sonrakı hissələr də) | 85 / 97 | 52 / 79 |

Danışığı da saysaq (proxy olanda): 172 cüt, 64 hissə; bu gün 74 cüt / 34 hissə, "bu hissəyə qədər" ilə 115 cüt / 49 hissə.

### 4.2 V2 xəritəsi (`d_v2.py`)

| Nə | Rəqəm |
|---|---|
| CSV sətri | 640 = 555 dərs + 85 imtahan; pool (159) yalnız JSON-dadır |
| Hissə | 79; hissədə 4–12 tapşırıq, median 7 |
| Ekran (dərs) | S1 135, W1 133, L1 133, R1 113, S2 21, S3 20 |
| Mikrofon ekranı (S1–S3) | 176; onlardan 91-inin mətnində "Yazaraq cavab ver" var |
| Müəllif səhv növü yazıb ("→ kind …") | 453 / 555; yazmayıb 102 |
| Siyahıda olmayan növ | 1: `nationality` (u3d4_c16) — `ERROR_KINDS`-də yoxdur, düzəlməlidir |
| Kömək pillə sayı | 3 pillə 512 tapşırıq, 4 pillə 43 |
| Kömək son pilləsi | nümunə 309 (S1–S3, W1), mətni göstər 133 (L1), sözün mənası 113 (R1) |
| `review_variant` | dərsdə 555 / 555; pool-da 159 / 159 |
| Yazılı əkiz | 176 (bütün mikrofon tapşırıqları) |
| Pool | 159: W1 67, L1 42, S1 21, R1 19, S3 6, S2 4; növü olan 116 |

**Q2 üçün pool (V2).** Mikrofonsuz (proxy-dən əvvəl): 59 hissədə 122 cüt var.

| Pool haradan | Cüt: pool tapılır | Cüt: **anlama** (L1/R1) pool tapılır | Hissə |
|---|---|---|---|
| Eyni dərs (d) | 55 / 122 | 32 / 122 | 42 / 79 |
| Bölmənin bu dərsə qədərki pool-u | 85 / 122 | 54 / 122 | 48 / 79 |

Mikrofon da saysaq: 203 cüt, 68 hissə; "bu dərsə qədər" ilə 126 cüt / 57 hissə.

---

## 5. Ağıllı dərs: təklif olunan qaydalar

### 5.0 Ümumi çərçivə (hər qaydaya aiddir)

- **Harada:** yalnız adi dərs hissəsində. Gündəlik təkrar, imtahan, Bacarıq yoxlaması, "Bir az da məşq" sessiyası və ekran yoxlaması xaricdir.
- **Yaddaş:** yalnız dərsin öz yaddaşı (`wrongSeen`, `recordsRef` kimi). Telefona heç nə yazılmır. YAD-16 ("dərsin Kömək pilləsi saxlanmasın") ilə uyğundur. Yeni store yoxdur.
- **Məcburi tapşırıqlar və sırası dəyişmir.** Əlavə tapşırıq yalnız əsas axından sonra, "Təkrar" raundunda gəlir.
- **Əlavə tapşırıq = məşq.** "Keçən dərsdə səhv etmişdin" kimi işləyir (`DL:704–708`): bal, halqa, səhv növü, qayda, cədvəl, plan yazmır.
- **Sabit cümlə (hər qaydada):** bal, XP, bonus, halqa əmsalı, təkrar intervalı və irəliləmə dəyişmir. Dolayı təsir var: öyrənən daha çox düz cavab verə bilər. Düsturlar isə eynidir.
- **Görünüş:** yeni panel və sətirlər şəkilsizdir (mövcud ResultPanel, Kömək vərəqi). Əlavə tapşırıq öz vizualı ilə gəlir. Yeni şəkil lazım deyil.
- **Mətn:** "AI", "alqoritm", "süni intellekt" yoxdur. İttiham yoxdur.

### Q1. Səhvdən sonra yerində məşq cəhdi, ikinci səhvdə nümunə

| | |
|---|---|
| **Tətik** | Dərsdə ilk cəhd qiymətlənən səhvdir ("Bir daha baxaq"). Canlı söhbət (onun öz "Yenidən seç"i var) xaric. |
| **Hərəkət** | 1) Panel istiqamət verir (`variant.short` və ya `ERROR_KIND_LABEL`), **düz cavabı hələ göstərmir**. Əsas düymə "Bir də cəhd et", ikinci düymə "Davam et". 2) Məşq cəhdi düzdürsə: "Düzdür. Bu, məşq idi: tapşırıq sonda bir də gələcək." 3) Məşq cəhdi də səhvdirsə: boz panel (T11 qaydası: qırmızı işarə və səhv səsi yox), Köməyin son pilləsi açıq gəlir, düz cavab görünür, "Bu, məşqdir. Nəticən dəyişmir." |
| **Data** | `variant.short`, `kind`, V2 `komek[]` son pilləsi: nümunə 309, mətni göstər 133, məna 113 (555-in hamısı). Kodda Yaz-ın nümunə pilləsi hələ yoxdur (§3.1); o gələnə qədər 3-cü addımda sadəcə düz cavab göstərilir (bugünkü panel kimi). |
| **Dəyişmir** | İlk verdikt artıq yazılıb (`DL:751–753`). Məşq cəhdi `store()` çağırmır (`voiceRetry` kimi, `DL:927–929`). `enqueue` eynidir: tapşırıq yenə "Təkrar" raunduna düşür. Enerji, növ, qayda, halqa, cədvəl əlavə yazılmır. |
| **Planda** | Mexanika §2.3 və kataloq "Ortaq Kömək pillələri": qərar var, kod yoxdur. |
| **Risk** | Dərs uzanır: səhv tapşırıq 3 dəfə görünür (ilk, məşq, Təkrar). Məşq könüllüdür. Vaxtı telefonda ölçmək lazımdır. Seçimdə məşq asandır (bir variant gedib); 168 seçimin hamısında 3+ variant var, ona görə ən azı 2 variant qalır. |

### Q2. Eyni növdə 2 səhv → "Təkrar" raunduna başqa bir nümunə

| | |
|---|---|
| **Tətik** | Bu hissədə eyni `kind` ilə 2 müstəqil səhv (`wrongSeen`, `DL:717`). `apostrophe` xaric (`errorKinds.ts:94–96` kimi). |
| **Hərəkət** | "Təkrar" raundunun **əvvəlinə** həmin növdən 1 pool tapşırığı (əsas versiya). Sonra öyrənənin öz səhv tapşırıqları gəlir. Seçim: əvvəl anlama ekranı (L1/R1, daha asan), yoxdursa istehsal. Mənbə: bu hissənin və bölmənin **əvvəlki** hissələrinin pool-u (öyrədilməmiş söz olmasın). Hər növə 1, hissəyə ən çox 2. Çip: "Bir az məşq" (`DL:1097`-dəki çip kimi). |
| **Data** | pool, `kind`. Canlı kod: 69/97 cüt, 45/79 hissə. V2: 85/122 cüt, 54-ündə anlama tapşırığı var. |
| **Dəyişmir** | Məşqdir: `carriedOf` yolu ilə gedir, heç nə yazmır. Öyrənənin öz tapşırığının Təkrarı, onun nəticəsi və daşınması eynidir. |
| **Sonra** | Bu pool tapşırığı həmin dərsin "Bir az da məşq" təklifinə düşmür. Sabahkı gündəlik təkrar onun **review versiyasını** göstərir (`reviewSession.ts:43`; V2 pool-da review 159/159), ona görə situasiya yenə yeni olur. |
| **Planda** | Yoxdur. Plan A1/A2 yalnız gündəlik təkrara və dərsin sonuna baxır. |
| **Risk** | Pool tapşırığı dərsdə görünür, ADAPTIV §5.1-dəki "pool dərsdə görünməyib" üstünlüyü əsas versiya üçün itir (review versiyası qalır). Hissə səviyyəsində V2 pool-u ID-yə görə "d" ilə bağlanır; eyni "d"-nin sonrakı hissəsinin sözləri `check-taught` ilə yoxlanmalıdır. |

### Q3. "Bir az da məşq" pool-u bölmə üzrə

> **Yoxlamadan sonra düzəliş:** "Məşq et" cavabları `gradeReview` ilə təkrar cədvəlinə yazılır. Ona görə Q3 "heç nə yazmır" qaydasına (R39, §7 testi) uyğun deyil və **SQ3-ə (sahibin qərarı)** keçirilib. Yazmayan variant: əlavə kartlar yalnız məşq olsun.

| | |
|---|---|
| **Tətik** | Mövcuddur, dəyişmir: eyni növdə 2+ səhv (`EXTRA_MIN = 2`, `smartReview.ts:117`). |
| **Hərəkət** | Namizəd pool: həmin hissə **və bölmənin əvvəlki bitmiş hissələri** (cədvəldə olanlar). Yalnız `DL:373`-dəki `from` dəyişir. `extraPractice` özü dəyişmir. Q2-də işlənən tapşırıq çıxarılır. |
| **Data** | pool, `kind`, mövcud cədvəl. Canlı kod (Expo Go): 30 → 45 hissə (79-dan). |
| **Dəyişmir** | Kart, mətn, "Məşq et" / "Sabaha saxla" eynidir. "Məşq et" cavabları bu gün olduğu kimi mövcud `gradeReview` ilə yazılır (`smartReview.ts:109–112`). Interval cədvəli eynidir. |
| **Planda** | A2 var. Mənbənin genişlənməsi yoxdur. |
| **Risk** | Köhnə hissənin pool tapşırığı dünən göstərilmiş ola bilər. Gündəlik təkrardakı "dünən göstərilən seçilmir" qaydası (`smartReview.ts:78`) burada da tətbiq olunmalıdır. |

### Q4. Dərsdə Kömək asılılığı: ipucu özü görünsün

| | |
|---|---|
| **Tətik** | Ardıcıl 3 istehsal tapşırığında Kömək pilləsi ≥2 açılıb (`helpLevel`, `DL:685`). |
| **Hərəkət** | Növbəti istehsal tapşırığında **İpucu** (pillə 1) Kömək açılmadan kartın altında görünür. Pillə 2–4 əvvəlki kimi düymə ilədir. Çıxış: 2 ardıcıl müstəqil düz cavab. |
| **Data** | `help`, `komek[0]` (V2-də hər tapşırığın 1-ci pilləsi İpucudur); canlı kodda ipucu 531 tapşırıqda var. |
| **Dəyişmir** | Pillə 1 nəticəni "Köməklə" etmir (T10 qərarı). 6 `hintAssists` tapşırığında qayda **işləmir**, çünki orada ipucu "Köməklə" edir. Heç nə telefona yazılmır. |
| **Planda** | A6-nın dərs tərəfi. A6 yalnız təkrara baxır və yazır; Q4 heç nə yazmır. |
| **Risk** | Az. Öyrənən ipucunu istəmədən görür. Mətn qısadır və cavabı vermir (AGENTS 21). |

### Q5. Danışığı keçən öyrənənə yazılı yol öndə

| | |
|---|---|
| **Tətik** | Bu hissədə 2 dəfə "İndi danışa bilmirəm" (`skipVoice`, `DL:908`). |
| **Hərəkət** | Növbəti danışıq tapşırığında "Yazaraq cavab ver" mikrofonun yanında ilk baxışda görünür (yalnız yazılı yolu olan tapşırıqda). Xəbərdarlıq yoxdur. "Səslə cəhd et" çağırışı yoxdur (T1, ADAPTIV §5.3). |
| **Data** | Canlı kodda yazılı yol 1 tapşırıqdadır (Situasiya pilotu). V2 mətnində 176 danışıq tapşırığının 91-ində var. |
| **Dəyişmir** | Yazılı cavab mövcud qayda ilə yazı sayılır (`DL:1593`, DAN-10). Məcburilik T4 (B) ilə eynidir. |
| **Planda** | Yoxdur. ADAPTIV §5.3 əks istiqaməti (danışığa çağırış) bağlayır; bu, ona zidd deyil. |
| **Risk** | Bacarıq balansı: yazı payı artar, danışıq azalar. Ancaq öyrənən onsuz da keçir, yəni danışıq onsuz da sayılmırdı. |

### Q6. "Təkrar" raundunda Kömək qaldığı yerdən

| | |
|---|---|
| **Tətik** | "Təkrar" raundunda tapşırıq; ilk cəhddə Kömək pilləsi ≥2 idi. |
| **Hərəkət** | Kömək vərəqi ilk cəhddə açılan pilləyə qədər açıq gəlir. Pillələr **yeni versiya** üçün hesablanır (ilk söz və nümunə review versiyasınındır). |
| **Data** | `TaskRecord.help` (indi "heç nə oxumur", `designLesson.ts:377`). Bu, onun dərsdə ilk oxucusu olar, yalnız yaddaşda. |
| **Dəyişmir** | Təkrar cavabı onsuz da "Köməklə"dir (`reviewing`, `DL:689`), növ yazmır (`errorKinds.ts:53`), halqa yalnız ilk cavabı sayır (`DL:1593`). `help` artıq böyüyü saxlayır (`DL:746`). |
| **Planda** | Yoxdur. |
| **Risk** | Az. Öyrənən Köməyi bağlaya bilər. |

### Q7. Uğur seriyası: bilərəkdən qayda yoxdur

- Bu gün seriya yalnız zolağın rəngini dəyişir (`parts.tsx:55`). Belə qalsın.
- Səbəb: ADAPTIV §4.3 — "az kömək istifadə edənə dayaq **tez gizlədilmir**". Seriyaya görə nümunəni, ipucunu və ya öyrətmə kartını gizlətmək bu qaydaya ziddir.
- Seriyanın yeganə işi: Q4-ün dayağını söndürmək (2 ardıcıl müstəqil düz).
- Tapşırıqdakı nümunə ("seriyadan sonra nümunə addımını keç") §6-da SQ2 kimi yazılıb, çünki bonusa toxunur.

### 5.8 Qaydaların xülasəsi

| # | Tətik | Hərəkət | Data | Yazır? |
|---|---|---|---|---|
| Q1 | 1-ci səhv | istiqamət + "Bir də cəhd et"; 2-ci səhvdə nümunə | `short`, `kind`, `komek` son pillə | yox |
| Q2 | eyni növdə 2 səhv | Təkrar raundunun əvvəlinə 1 pool tapşırığı (anlama üstün) | pool, `kind` | yox |
| Q3 | mövcud (2+ səhv) | "Bir az da məşq" pool-u bölmə üzrə | pool, cədvəl | mövcud `gradeReview` — **yazır**, ona görə SQ3-ə (sahibin qərarı) keçirildi; yazmayan variant: yalnız məşq |
| Q4 | 3 ardıcıl Kömək ≥2 | İpucu özü görünür | `help`, `komek[0]` | yox |
| Q5 | 2 dəfə danışığı keçmək | "Yazaraq cavab ver" öndə | yazılı yol | mövcud DAN-10 |
| Q6 | Təkrarda, ilk cəhddə Kömək ≥2 | açılmış pillələr açıq | `help` | yox |
| Q7 | seriya | heç nə (yalnız rəng; Q4-ü söndürür) | — | yox |

---

## 6. SAHİBİN QƏRARI (bal, XP, bonus, halqa, interval və ya irəliləməyə toxunur)

Bunlar yuxarıdakı qaydalardan **ayrıdır**. Heç biri tövsiyə kimi verilmir. Sahib istəsə, ayrıca maket və yoxlama ilə baxılır.

| # | Fikir | Nəyə toxunur | Fayl:sətir |
|---|---|---|---|
| SQ1 | Q1-də məşq cəhdi düz olsa, tapşırıq "Təkrar" raunduna düşməsin (həll olunsun). | Dərsin tamamlanması, nəticə statusu ("Köməklə" / "Yenidən məşq lazımdır"), daşınma. | `userStore.ts:155, 177–178`; `designLesson.ts:473`; `DL:646–651` |
| SQ2 | Seriyadan sonra U1 D1–D2-də ekrandakı nümunə gizlənsin. | Bu gün ekrandakı nümunə cavabı "Köməklə" edir. Gizlənsə: halqa 0.5 → 1, "Mükəmməl" bonusu mümkün olur. | `DL:299, 689`; `skills.ts:56`; `userStore.ts:188` |
| SQ3 | Q2 / Q3 əlavələrinin cavabı halqaya, səhv növünə və ya cədvələ yazılsın. | Halqa, zəif növ, təkrar intervalları. | `DL:704–708`; `skillStore.ts:173–176`; `smartReview.ts:109–112` |
| SQ4 | Uzun seriya və ya az səhv → "Bilirəm" ilə hissəni keçmək. | İrəliləmə. | `userStore.ts:213–226` |
| SQ5 | Enerji: səhvdə azalmasın, ya da bitəndə dərsi bağlasın. | Bal sistemi. Bu gün azalır, amma heç nəyi bağlamır. | `userStore.ts:100–103, 158` |
| SQ6 | Dinləmədə "Yoxlanmadı" cədvələ `lapses: 0` ilə düşsün. | Təkrar sırası (lapses). | `DL:639`; `spacedReview.ts:32–33, 47` |
| SQ7 | Q1 məşq cəhdi imtahanda da olsun. | İmtahan balı. Kataloq §9: imtahanda təkrar cəhd yoxdur. | `DL:681, 1082` |

---

## 7. Kod yazılanda: necə yoxlanacaq

Bir saf funksiya. Heç nə yazmır, yalnız qərar qaytarır. `DesignLesson.tsx` onu oxuyur.

```ts
// src/utils/lessonAdapt.ts — pure; session memory only; never writes a store.
export interface AdaptState {
  wrongKinds: ErrorKind[];          // independent first answers, in order (wrongSeen)
  helpRun: number;                  // production tasks in a row with Kömək step >= 2
  rightRun: number;                 // independent right answers in a row
  voiceSkips: number;               // “İndi danışa bilmirəm” in this part
}
export interface AdaptDecision {
  practiceRetry: boolean;           // Q1
  retryFront: string[];             // Q2: pool task ids put before the learner's own retry tasks
  hintInline: boolean;              // Q4
  typedFirst: boolean;              // Q5
}
export function lessonAdapt(s: AdaptState, ctx: { exam: boolean; skillCheck: boolean; review: boolean }): AdaptDecision;
```

Yoxlama (`check-lesson-adapt.cjs`, `check-all.cjs` özü tapır):
- Eyni cavab ardıcıllığı ilə iki işləmə: qaydalar açıq və bağlı. `userStore` (cəhd, XP, mükafatlar, enerji), `skillStore`, `reviewStore`, `mistakeStore`, `rulesStore`, `wordMemoryStore`, `planStore` **eyni** olmalıdır. Fərq yalnız ekranda və əlavə məşq kartlarında ola bilər.
- İmtahan, Bacarıq yoxlaması və gündəlik təkrarda `lessonAdapt` heç nə qaytarmır.
- Q2 pool tapşırığı öyrədilməmiş söz işlətmir (`check-taught`).
- Telefonda ayrıca yoxlanmalıdır: dərsin uzanması (Q1), çipin aydınlığı (Q2).

---

## 8. Açıq suallar

1. **Q1 vaxtı.** Səhv tapşırıq 3 dəfə görünür. Hissə nə qədər uzanır? Pilotda ölçmək lazımdır.
2. **Q2 çipinin mətni.** "Bir az məşq" uyğundurmu, yoxsa "Başqa bir nümunə"?
3. **Q2 yeri.** Pool tapşırığı "Təkrar" raundunun əvvəlinə, yoxsa səhv növünün tapşırığından dərhal əvvələ?
4. **u3d4_c16.** "kind nationality" siyahıda yoxdur. `situation`, `meaning` və ya `literal`-dan hansı?
5. **Q5.** V2-də yazılı yol bütün 176 danışıq tapşırığında olacaqmı? (Mexanika §1.6-2 belə deyir, mətnlər 91-ində adını çəkir.)
6. **§3.2, "dərs hamı üçün eynidir".** Sənədlərdə bu cümlə "məcburi tapşırıqlar və sırası hamı üçün eynidir" kimi dəqiqləşdirilsinmi?
