# Dərs yükü auditi: köhnə və yeni (V2)

Bütün rəqəmləri skript hesablayıb: `node /tmp/claude-0/s/003599019786/scratchpad/v2/tools_docs/ders_yuku.cjs`.
Skript bu faylları da yazır: `ders_yuku.json` (hər hissə və dərs), `ders_yuku_brief_whatif.json` (brif hədəfləri və düzəlişlərin yoxlanışı), `ders_yuku_proxy.json`, `ders_yuku_course.json`, `ders_yuku_visual.json`, `ders_yuku_tables.md`.

Heç nə telefonda yoxlanmayıb. Dəqiqələr **təxmin**dir. Bal, XP, bonus, halqa, təkrar intervalları və irəliləməyə toxunulmur, yalnız təsvir olunur.

---

## 0. Qısa nəticə

- Tapşırıq sayı dəyişmir: 640 tapşırıq, 85 hissə (79 dərs hissəsi + 6 imtahan), 54 dərs.
- §7 hissə qaydaları pozulmur. Yoxlayıcı 0 xəta verir. Skript də hissələri ayrıca yoxladı, xəta tapmadı.
- Mikrofon tapşırığı 169-dan 202-yə, klaviatura tapşırığı 175-dən 198-ə qalxır (15 Dek: düzəliş 1 = EKR-4c tətbiq olundu, əvvəl 201 / 199). Ardıcıl 3 klaviatura köhnədə 2 hissədə var idi, yenidə yoxdur.
- Vaxt artır (təxmin): bütün hissələr birlikdə 446 → 506 dəq (+60 dəq). 8 dəqiqədən uzun dərs hissəsi 0 idi, indi 4-dür. 6 imtahanın 5-i 8 dəqiqədən uzundur.
- Dərs səviyyəsində 5 problem var (hissədə yox):
  - 2 dərsdə müstəqil danışıq 1-dir: U5 D7, U6 D7.
  - 3 dərsdə 4 bacarığın hamısı yoxdur: U1 D1, U2 D3, U6 D2.
  - U1 D1-də 7 yeni rejim və 4 ekran ilk dəfə görünür.
  - U2 D3-də L1 dərsin 9/18-ni tutur.
  - Ümumi 33 rejimdən 3-ü heç yerdə işlənmir.
- Proxy: bir dərsdə ən çox 8 sorğu, bir hissədə 6. Saatlıq 20 limitini tək dərs keçmir. Risk təkrar cəhdlərdə, təkrarlarda (review) və pool-da yığılandadır.
- Yeni səs azdır: 9 sətir (7 unikal). Yeni vizual çoxdur: 799 sətrin (640 tapşırıq + 159 pool) 633-ü yeni vizual istəyir.

---

## 1. Necə hesablandı

| Nə | Necə |
|---|---|
| Köhnə quruluş | Repodan: `designLessons.ts` → `resolveLesson` → `partCards` (`src/utils/designLesson.ts:107`). Tapşırıq siyahısı: `scratchpad/audit/tasks.json` (`extract.cjs`, eyni repodan). |
| Yeni quruluş | `map/out/*.json` (799 sətir). Sıra kart sırasıdır (`pos`). |
| Hissə və dərs | Hissə: tətbiqdə bir dəfəyə keçilən `lesson` id. Dərs: eyni gün nömrəsi (məs. `b3_d2a`, `b3_d2a_2`, `b3_d2b` = U3 D2). Plan gündə bir hissə göstərir (`src/data/todayPlan.ts:45–49`). |
| Mikrofon | Köhnə: `voice`. Yeni: S1, S2, S3. |
| Klaviatura | Köhnə: `write`, `two`. Yeni: W1, `L1.qeyd`, `S2.qeyd` (`check.cjs` ilə eyni). `S2.qeyd` həm mikrofon, həm klaviatura sayılır (4 tapşırıq). |
| Proxy sorğusu | Hər səsli növbə 1 sorğudur (`EKRAN_MEXANIKALARI_VE_REJIMLER.md:553`). S1 və S2: 1. S3: öyrənənin növbə sayı. Bu say `learner_action`-dan götürülüb: 5 S3-də 3 növbə var, 24-də 2 növbə. Təkrar cəhd sayılmayıb, ona görə bu, **ən az** saydır. |

### Vaxt təxmini (hamısı təxmin)

| Nə | Saniyə | Mənbə |
|---|---|---|
| Köhnə: hər kart (tapşırıq, izah, öyrən) | 30 | Tətbiqin öz ilk təxmini: `CARD_SECONDS = 30` (`src/utils/personalPlan.ts:28`) |
| Yeni: tapşırıq olmayan kart | 30 | Dəyişmir |
| S1 Danış (bütün rejimlər) | 25 | Kataloq §8, "Məşq vaxtına görə" |
| S2 Soruş və et | 40 | Kataloq §8 |
| S3 Mini dialoq | 75 | Kataloq §8 |
| L1 Dinlə və et | 30 | Kataloq §8 |
| R1 Oxu və et | 30 | Kataloq §8 |
| W1 Yaz | 50 | Kataloq §8 |

Kataloqda rejim üzrə ayrıca vaxt yoxdur. Ona görə hər rejim öz ekranının vaxtını alır.

Çəkili yük üçün kataloq §8-in çəkiləri götürüldü (təxmin): adi tapşırıq 1; `W1.iki`, `W1.forma` və köhnə `two` 1,5; S3 2,5.

**Qeyd:** köhnə tərəfdə hər tapşırıq 30 san sayılır, yeni tərəfdə isə ekrana görə. Ona görə fərqin bir hissəsi metodun özündən gəlir. Bunu ancaq telefonda ölçmək olar.

---

## 2. Ümumi müqayisə

| Göstərici | Köhnə | Yeni |
|---|---|---|
| Tapşırıq | 640 | 640 |
| Tapşırıq olmayan kart | 252 | 252 |
| Bütün hissələr, dəq (təxmin) | 446,0 | 506,3 |
| Yalnız tapşırıqlar, dəq (təxmin) | 320,0 | 380,3 |
| Çəkili yük | 652 | 687 |
| Mikrofon tapşırığı | 169 | 202 |
| Klaviatura tapşırığı | 175 | 198 |
| Ən uzun mikrofon ardıcıllığı (hissələrdə) | 2: 10 hissədə, 1: 71, 0: 4 | 2: 22 hissədə, 1: 63 |
| Ən uzun klaviatura ardıcıllığı | 3: **2 hissədə**, 2: 20, 1: 63 | 2: 25 hissədə, 1: 60 |
| Eyni bacarıq ardıcıl 3+ (A6) | 13 hissədə | 0 |
| Yan-yana eyni növ (köhnə: tip+bacarıq; yeni: ekran+rejim) | 46 cüt | 0 |
| Proxy sorğusu, dərs + imtahan (ən az) | 0 (bax §7) | 228 (199 dərs + 29 imtahan) |

Köhnədə ardıcıl 3 klaviatura olan yerlər (yenidə düzəlib):
- `a1_en_b2_d5`: u2d5_c05, u2d5_c14, u2d5_c07
- `a1_en_b4_d6_2`: u4d6_c11, u4d6_c12, u4d6_c13

---

## 3. Brif §14 hədəfləri (hissə üzrə, 79 dərs hissəsi)

Brif hədəfi: 5–8 dəqiqə, 7–10 tapşırıq, 3–5 yeni söz, ≥2 müstəqil danışıq.

| Hədəf | Köhnə | Yeni |
|---|---|---|
| 7–10 tapşırıq | 38 | 38 (say dəyişmir) |
| 7-dən az | 35 | 35 |
| 10-dan çox | 6 | 6 |
| 5–8 dəq (təxmin) | 45 | 54 |
| 5 dəqiqədən az | 34 | 21 |
| 8 dəqiqədən çox | 0 | 4: U1 D1 (8,3), U1 D4 (8,2), U1 D5 (8,3), U2 D8 (8,4) |
| Yeni söz 3–5 (`vocabulary`) | 48 | 48 (dəyişmir) |
| Yeni söz 3-dən az | 30 | 30 |
| Yeni söz 5-dən çox | 1 (`b2_d1a`: 6) | 1 |

- Ən qısa dərs hissəsi 4,2 dəqiqədir, ən uzunu 8,4 (təxmin).
- 4 uzun hissə hədəfdən cəmi 0,2–0,4 dəq artıqdır. Bu, təxminin xətası daxilindədir. U1 D4 həm də pilot dərsdir, orada ölçmək olar.
- Yeni qrammatika sayı hesablanmayıb: repoda hər hissəyə bağlı maşınla oxunan qrammatika sahəsi tapılmadı.

### İmtahanlar (təxmin)

| İmtahan | Köhnə dəq | Yeni dəq |
|---|---|---|
| U1 | 7,0 | 9,1 |
| U2 | 7,5 | 8,4 |
| U3 | 6,5 | 7,4 |
| U4 | 7,0 | 8,3 |
| U5 | 7,0 | 8,4 |
| U6 | 7,5 | 9,3 |

Brif imtahan üçün ayrıca hədd istəyir. Təklif (təxmin): imtahan ≤10 dəq. Bu həddlə heç bir düzəliş lazım deyil.

### Dərs (bütün hissələr birlikdə)

- 48 dərsdən 8 dəqiqədən uzun olanlar: köhnədə 21, yenidə 29.
- Amma dərs bir neçə günə bölünür (plan gündə bir hissə verir). Bir oturuşun yükü hissədir, dərs deyil.

---

## 4. Ən ağır yerlər

### Ən ağır 10 dərs (yeni dəqiqəyə görə)

| # | Dərs | Hissə | Tapşırıq | Dəq köhnə→yeni | Yük k→y | S3 | W1.iki/forma | Proxy |
|---|---|---|---|---|---|---|---|---|
| 1 | U3 D2 | 3 | 21 | 16,5→18,8 | 21,0→22,5 | 1 | 0 | 8 |
| 2 | U2 D3 | 3 | 18 | 17,5→18,4 | 18,0→19,5 | 1 | 0 | 8 |
| 3 | U2 D7 | 3 | 21 | 17,0→18,3 | 21,5→21,5 | 0 | 1 | 4 |
| 4 | U3 D3 | 3 | 21 | 16,5→17,4 | 21,5→22,0 | 0 | 2 | 5 |
| 5 | U4 D2 | 3 | 20 | 16,0→17,2 | 20,0→20,0 | 0 | 0 | 6 |
| 6 | U3 D5 | 3 | 17 | 14,0→16,0 | 17,0→19,0 | 1 | 1 | 7 |
| 7 | U2 D1 | 2 | 16 | 12,0→13,8 | 16,0→17,5 | 1 | 0 | 6 |
| 8 | U5 D4 | 2 | 15 | 10,0→11,6 | 15,0→16,5 | 1 | 0 | 7 |
| 9 | U5 D1 | 2 | 15 | 9,5→10,7 | 15,0→15,0 | 0 | 0 | 5 |
| 10 | U2 D5 | 2 | 12 | 8,5→10,3 | 12,5→14,0 | 1 | 1 | 5 |

### Ən ağır 10 hissə (bir oturuş)

| # | Hissə | n | Dəq köhnə→yeni | S3 ID | W1 sayı | Proxy |
|---|---|---|---|---|---|---|
| 1 | b6_exam | 15 | 7,5→9,3 | u6x_c09 | 4 | 6 |
| 2 | b1_exam | 14 | 7,0→9,1 | u1x_c10 | 4 | 5 |
| 3 | b2_d8 | 12 | 6,5→8,4 | u2d8_c09 | 4 | 4 |
| 4 | b2_exam | 15 | 7,5→8,4 | — | 3 | 4 |
| 5 | b5_exam | 14 | 7,0→8,4 | u5x_c10 | 3 | 6 |
| 6 | b1_v2_d1 | 10 | 6,5→8,3 | d1_c11b | 4 | 6 |
| 7 | b1_v2_d5 | 10 | 7,0→8,3 | d5_c12 | 2 | 4 |
| 8 | b4_exam | 14 | 7,0→8,3 | — | 4 | 4 |
| 9 | b1_v2_d4 | 9 | 7,0→8,2 | d4_c12 | 2 | 5 |
| 10 | b1_v2_d3 | 10 | 7,0→8,0 | — | 3 | 3 |

Dərs siyahısında U3 D2, U2 D3 və U2 D7 öndədir. Onların hər biri 3 hissəyə bölünür. Hissələrin heç biri 7 dəqiqədən uzun deyil.

Bir oturuşda ən ağır olanlar imtahanlar və U1-in ilk dərsləridir. Səbəbi bu ekranlardır: W1 (50 san) və S3 (75 san).

---

## 5. Mikrofon və klaviatura (hissə üzrə)

Hər hissənin sayı Əlavədəki "Hissələr" cədvəlindədir.

- Ardıcıl 3 mikrofon və ya 3 klaviatura heç bir hissədə yoxdur (§7, A3/A4).
- Ardıcıl 2 mikrofon 22 hissədə var, ardıcıl 2 klaviatura isə 25 hissədə. Bu, limit daxilindədir.
- Mikrofon payı artır (169 → 202). Proxy yoxdursa, bu tapşırıqların hamısı "Yoxlanmadı" olur (kataloq §1). Yazılı yol açıqdırsa, bu payın bir hissəsi faktiki olaraq klaviaturaya keçir. Bunu telefonda ölçmək lazımdır.
- Klaviatura vaxtı ən ağır yükdür (W1 = 50 san, təxmin). Ən çox W1 olan hissələr: U1 D1, U1 exam, U2 D8, U4 exam, U6 exam (hər birində 4).

---

## 6. §7 qaydaları

### Hissə səviyyəsi (A1–A5, B1–B3, C1–C2, D1–D2)

- `check.cjs all`: 640/640 tapşırıq və 159/159 pool xəritələnib, 0 xəta var.
- Skript də müstəqil yoxladı: 0 pozuntu. A5 (Düzəlt mikrofondan dərhal sonra) da 0-dır.

### Dərs səviyyəsi (yoxlayıcıda yoxdur, skript hesabladı)

| Qayda | Pozan dərslər | Köhnədə |
|---|---|---|
| F1: dərsdə ≥2 müstəqil danışıq (`S1.novbe` sayılmır) | **U5 D7** (1), **U6 D7** (1) | U6 D7-də danışıq 0 idi |
| Dərsdə 4 bacarığın hamısı (kataloq §8) | **U1 D1** (3), **U2 D3** (3, oxu yoxdur), **U6 D2** (3, oxu yoxdur) | U1 D2, U1 D6, U3 D4, U6 D7 (hər biri 3) |
| F4: ekran dərsdə ≤30% (sərt hesab) | **17 dərs** (hamısına 30%): U1 D1, D2, D4; U2 D3, D6, D8; U3 D2; U4 D3, D5, D6, D8; U5 D7; U6 D1, D2, D4, D6, D7. Üstəlik U2 imtahanı (L1 5/15). U2 D1–D7 hərf istisnası (50%) ilə: 15 dərs + U2 imtahanı = **16** (skriptin sayı; U2 D3 və U2 D6 düşür) | — |
| F4: §7 yuvarlaqlaşdırması ilə (⌈30%⌉; U2 D1–D7-də L1 üçün 50/40%) | **U1 D1** (W1 4, S1 4 / 10; U1 D1 istisnası, sual 12), **U2 D3** (L1 9/18; hər hissə ayrıca 3/6-dır) | — |
| F2: Qaralama ≤1, Düzəlt ≤1 | 0 | — |
| G1–G5 (Detektiv, Ötür U3 D5-dən, Başa düşmədim U1 D7-dən, Son qərar U2-dən, U1–U2-də qaralama yoxdur), imtahan qadağaları | 0 | — |

Sərt 30% hesabında 17 dərs pozur (hərf istisnası ilə 16: 15 dərs + U2 imtahanı). Bunun səbəbi var: §7 cədvəli 7–9 tapşırıqlı hissədə bir ekrana 3 icazə verir, bu da 33–43% edir. F4-ün özü də xəbərdarlıqdır (Ş). Ona görə F4-ü §7 cədvəli ilə eyni yuvarlaqlaşdırmaq lazımdır (sual 3).

### Yeni mexanika yükü

- Kursda ilk dəfə görünən rejim: U1 D1-də **7** (4 ekran), U1 D2-də 6, U1 D3-də 3. Qalan dərslərin hamısında ≤2.
- F3 rejimləri yox, idarəetmələri sayır. U1 D1-də idarəetmə 2-dir: mikrofon və klaviatura. `d1_c07b` `L1.qeyd` sahəsi klaviaturadır, S3 növbəsi isə mikrofon sayılır. Deməli F3 ödənir. Amma brif "B1 D1-də 5 yeni mexanika" yükünü yenidən soruşur. 7 rejim və 4 ekran bu sualın davamıdır.
- Dəqiq F3 hesabı üçün xəritədə "İdarəetmə" sütunu lazımdır (mexanika sənədi `:794`). Hazırda o sütun yoxdur.

### Kurs səviyyəsi (H1, məlumat üçün)

- Ekran payı: W1 24,2%, S1 23,9%, L1 23,9%, R1 20,5%, S2 3,9%, S3 3,6%. Heç biri 25%-dən çox deyil.
- 10%-dən çox olan rejimlər: `S1.cavab` 11,9%, `W1.cavab` 11,7%, `L1.tap` 11,7%. Bu, monotonluq sənədinin mövzusudur.
- Bu 3 rejim heç yerdə işlənmir (dərs və pool): `S1.duzelt`, `S3.duzelis`, `R1.detektiv`.

---

## 7. Proxy sorğuları (limit: saatda 20, `server/speech-proxy/README.md:28`)

| Göstərici | Say (ən az) |
|---|---|
| Köhnə dərs ekranı | 0. `DesignLesson` tanımanı çağırmır, `recognizeRecording` yalnız `PacketLesson.tsx:285`-dədir. Köhnə 169 `voice` tapşırığı isteğe bağlıdır (`lessonTaskIds` → `optional`, `designLesson.ts:109–113`). |
| Yeni: dərslər (imtahansız) | 199 |
| Yeni: imtahanlar | 29 |
| Yeni: pool (31 danışıq tapşırığı) | 38 |
| Bir dərsdə ən çox | 8 (U2 D3, U3 D2) |
| Bir hissədə ən çox | 6 (U1 D1, U4 D8, U5 exam, U6 D8, U6 exam) |
| 20-dən çox sorğusu olan dərs | 0 |

Dərsə görə sorğu sayı Əlavədəki "Dərslər" cədvəlindədir.

Risklər (sayı hesablanmayıb, çünki istifadəçi davranışından asılıdır):
- Hər "Məni səhv eşitdi · Yenidən danış" +1 sorğudur.
- Danışıq təkrarı yazılı əkizlə deyilsə (sual 1 "xeyr"), hər danışıq təkrarı +1 sorğudur. Kursda bu 176 tapşırıqdır, dərsdəki 20 S3-ün ikinci qiymətli növbəsi ilə (EKR-3; 3 S3 imtahandadır, təkrara düşmür) 196 sorğu edir (15 Dek yenidən hesablandı).
- Bir saatda 3 ağır hissə (3 × 6 = 18) və bir neçə təkrar limiti keçir.
- Limit prosesə görədir və yenidən başlatmada sıfırlanır. Eyni anda 1 sorğu işlənir (README). Bu, çox istifadəçi üçün yetərli deyil.

---

## 8. Yeni səs və vizual

### Səs
- Bütün xəritədə 9 yeni sətir var (7 unikal). Dərslərə bölgüsü: U1 D2 1, U1 D3 2, U3 D4 2, U4 D3 1, U5 D4 1, U5 D7 1, U6 D1 1.
- Səs yükü problem deyil. Kataloq yeni S3 şaxələri üçün ~60 sətir təxmin edir. Xəritə isə əsasən mövcud səsləri işlədib.

### Vizual
- 799 sətrin 633-ü yeni vizual istəyir. `SES_VE_VIZUAL_EHTIYACLAR.csv`-də 609 ayrı təsvir var, bunlardan yalnız 15-i birdən çox tapşırıqda işlənir.
- Açar sözlə bölgü (təxmin, "kodla / panel / lövhə / skelet / balon …"): 422 təsvir kod və komponentdir, 187-si şəkil və səhnədir. 113 təsvirdə "səhnə" sözü keçir.
- Eyni şey fərqli sözlərlə yazılıb (məs. "'Özünü dinlə' paneli" bir neçə formada). Ona görə real unikal say 609-dan azdır. Dəqiq say əl ilə birləşdirmədən sonra çıxacaq.

Ən çox şəkil və səhnə istəyən dərslər (dərs + onun pool-u, tapşırıq sayı):

| Dərs | Yeni vizuallı tapşırıq | Şəkil/səhnə (təxmin) | Kod | Bunun pool-dan gələni |
|---|---|---|---|---|
| U5 D3 | 17 | 11 | 6 | 4 |
| U3 D3 | 20 | 10 | 10 | 2 |
| U5 D4 | 18 | 10 | 8 | 4 |
| U5 imtahan | 13 | 10 | 3 | 0 |
| U4 D2 | 21 | 9 | 12 | 4 |
| U4 imtahan | 12 | 9 | 3 | 0 |
| U6 imtahan | 12 | 9 | 3 | 0 |
| U4 D8 | 12 | 8 | 4 | 2 |
| U3 D2 | 22 | 7 | 15 | 4 |
| U4 D3 | 10 | 7 | 3 | 2 |
| U4 D6 | 13 | 7 | 6 | 3 |

İmtahanlar 9–10 yeni şəkil istəyir. Halbuki imtahan yeni heç nə öyrətmir, ona görə dərsin səhnələrini təkrar işlədə bilər.

---

## 9. Problemlər və düzəlişlər

"Sonra" sütununu skript hesablayıb (`ders_yuku_brief_whatif.json`): hissə qaydaları təkrar yoxlanıb, hamısında 0 xəta var. Bunlar təklifdir, xəritəyə yazılmayıb. Bal, XP və intervallar dəyişmir.

| # | Problem | ID və düzəliş | Sonra | Qiymət (balansa təsiri) |
|---|---|---|---|---|
| 1 | U5 D7-də müstəqil danışıq 1-dir | **Tətbiq olundu (EKR-4c, 15 Dek, xəritədə).** `u5d7_c07` W1.sesli → **S1.ozun**, sərbəst cavabla: Tessa zəng edir (“Hi! I'm at the cafe. Where are you?”), sən öz yerini deyirsən. Şəkil yeri göstərmir (ofis şəkli çıxır). Öyrədilmiş istənilən yer qəbul olunur: I'm at work. / I'm at home. / I'm at the cafe. Səbəb: indiki situasiya “Sən işdəsən (şəkildə ofis)” cavabı əvvəlcədən verir (AGENTS 21), danışıqda bu olmamalıdır. Yazılı əkiz qalır. | Danışıq 2, vaxt 6,9 → 6,5 dəq, proxy 1 → 2 | U5 yazı 26 → 25 (hədəf 25), danışıq 34 → 35 (hədəf 32) |
| 2 | U6 D7-də müstəqil danışıq 1-dir | `u6d7_c11` W1.cavab → **S1.ozun**: İlora gec saatda zəng edir. | Danışıq 2, vaxt 6,4 → 6,0, proxy 1 → 2 | U6 yazı 19 → 18 (hədəf 17), danışıq 28 → 29 (hədəf 25, artıq yuxarıdır). Alternativ: 1-i saxlamaq (köhnədə 0 idi). Qərar sizindir. |
| 3 | U2 D3-də oxu yoxdur | `u2d3b_c03` S1.novbe → **R1.kime** (köhnə tapşırıq oxu idi, `match`) | Dərsdə 4 bacarıq, `b2_d3b`-də L1 3/6 (hərf istisnası) | U2 oxu +1, danışıq −1 (ikisi də hədəfə yaxınlaşır: 27 və 32) |
| 4 | U6 D2-də oxu yoxdur | `u6d2_c08` L1.kime → **R1.kime** (köhnə tapşırıq oxu idi) | 4 bacarıq, L1 2/6 → 1/6 | U6 oxu 16 → 17 (hədəf 19), dinləmə 16 → 15 (hədəf 18). Dinləmə azalır. Qərar sizindir. |
| 5 | U2 D8 8,4 dəq (ən uzun dərs hissəsi) | `u2d8_c11` W1.ilk → **R1.son** (köhnə tapşırıq oxu idi) | 8,4 → 8,1 dəq | U2 yazı 29 → 28 (hədəf 30) |
| 6 | U1 D1, D4, D5 8,2–8,3 dəq | Dəyişiklik yoxdur. U1 D4 pilotunda vaxtı ölçün. 8 dəqiqədən çox çıxarsa, əvvəlcə ən uzun tapşırığa baxın: S3 `d4_c12`, `d5_c12`, `d1_c11b` (75 san, təxmin). | — | — |
| 7 | U1 D1: 7 yeni rejim, 4 ekran, oxu yoxdur | Yalnız sual 12 "bəli" olarsa: `d1_c07b` L1.qeyd → **W1.sesli** (köhnə tapşırıq `write` idi). | 3 ekran, 6 yeni rejim. Amma vaxt 8,3 → 8,6 olur və bacarıq 3 → 2 düşür (dinləmə gedir). | U1 dinləmə 17 → 16 (hədəf 20). Ona görə tövsiyə etmirəm, sual 12-dən sonra baxın. |
| 8 | U2 D3-də L1 9/18 (dərs üzrə) | Hər hissə hərf istisnası daxilindədir. Dərs həddini §7 hissə həddinə bağlayın (sual 3). Dəyişiklik lazım deyil. | — | — |
| 9 | F4 sərt hesabda 17 dərs pozur (hərf istisnası ilə 16) | `check-variety` F4-ü ⌈30%⌉ ilə hesablasın (§7 cədvəli kimi). | 2 qalır: U1 D1 (istisna) və U2 D3 (#8) | — |
| 10 | İmtahanlar 8,3–9,3 dəq | İmtahan həddi ≤10 dəq (təxmin) olsun. | 6 imtahanın hamısı həddə düşür | — |
| 11 | İmtahanlarda 9–10 yeni şəkil var (U4–U6) | Məs. `u5x_c11` qatar səhnəsi, `u6x_c10`/`u6x_c15` kafe vitrini/piştaxta: bunlar dərsdəki eyni səhnələrdən götürülsün. Yeni art yalnız dərsdə yaransın. | İmtahan art-ı ≈0-a yaxın (təxmin) | — |
| 12 | 609 vizual təsvir birləşdirilməyib | Eyni panel və səhnələri bir ada salın (məs. "Özünü dinlə paneli", "give lövhəsi", "növbə göstəricisi"). | Real art siyahısı çıxır | — |
| 13 | Proxy təkrarlarla 20/saat-a çata bilər | Danışıq təkrarı üçün sual 1 "bəli" (yazılı əkiz). Təkrar cəhdi saymaq üçün istifadəçiyə qalan sorğu sayını göstərməyi düşünün. | Dərsdə ≤8 qalır | — |
| 14 | F3 üçün "İdarəetmə" sütunu yoxdur | Xəritəyə `control` sütunu əlavə edin (`L1.tap`: tap / place / map və s.). | Dəqiq F3 hesabı mümkün olur | — |

---

## 10. Əlavə: tam cədvəllər

Hesablama haqqında:
- "Kart": tətbiqin `partCards` sayıdır (tapşırıqlar + izah + öyrən).
- "Dəq": təxmindir (§1).
- "Proxy": ən az sorğu sayıdır.
- "Yeni vizual": dərs və onun pool-unda yeni vizual istəyən tapşırıq sayıdır. "Şəkil / kod" bölgüsü açar sözlə edilib (təxmin).

### Dərslər (54)

| Dərs | Hissə | Tapşırıq | Dəq köhnə→yeni (təxmin) | Ən ağır hissə dəq | Yük k→y | Mik k→y | Klav k→y | Proxy | Yeni səs | Yeni vizual (tapşırıq: art / kod) | İlk dəfə rejim |
|---|---|---|---|---|---|---|---|---|---|---|---|
| U1 D1 | 1 | 10 | 6,5→8,3 | 8,3 | 10,5→12,0 | 4→5 | 4→5 | 6 | 0 | 5: 2 / 3 | 7 |
| U1 D2 | 1 | 7 | 6,0→6,4 | 6,4 | 7,0→7,0 | 3→3 | 1→2 | 3 | 1 | 8: 0 / 8 | 6 |
| U1 D3 | 1 | 10 | 7,0→8,0 | 8,0 | 10,0→10,0 | 3→3 | 3→3 | 3 | 2 | 7: 1 / 6 | 3 |
| U1 D4 | 1 | 9 | 7,0→8,2 | 8,2 | 9,0→10,5 | 4→4 | 1→2 | 5 | 0 | 11: 1 / 10 | 1 |
| U1 D5 | 1 | 10 | 7,0→8,3 | 8,3 | 10,0→12,0 | 3→3 | 2→2 | 4 | 0 | 10: 1 / 9 | 1 |
| U1 D6 | 1 | 10 | 7,0→7,6 | 7,6 | 10,0→10,0 | 4→4 | 2→2 | 4 | 0 | 10: 2 / 8 | 0 |
| U1 D7 | 1 | 8 | 6,0→7,3 | 7,3 | 8,0→9,5 | 3→3 | 1→2 | 4 | 0 | 9: 2 / 7 | 1 |
| U1 D8 | 1 | 11 | 6,0→7,6 | 7,6 | 11,5→13,0 | 3→3 | 2→3 | 4 | 0 | 5: 2 / 3 | 1 |
| U1 EXAM | 1 | 14 | 7,0→9,1 | 9,1 | 14,5→16,0 | 4→4 | 4→4 | 5 | 0 | 7: 4 / 3 | 0 |
| U2 D1 | 2 | 16 | 12,0→13,8 | 6,9 | 16,0→17,5 | 4→5 | 5→6 | 6 | 0 | 14: 4 / 10 | 2 |
| U2 D2 | 2 | 10 | 8,0→8,8 | 4,6 | 10,5→10,5 | 2→2 | 4→4 | 2 | 0 | 8: 0 / 8 | 0 |
| U2 D3 | 3 | 18 | 17,5→18,4 | 6,2 | 18,0→19,5 | 3→7 | 5→6 | 8 | 0 | 24: 0 / 24 | 2 |
| U2 D4 | 2 | 11 | 8,0→8,6 | 4,3 | 11,0→11,0 | 2→4 | 4→5 | 4 | 0 | 10: 0 / 10 | 1 |
| U2 D5 | 2 | 12 | 8,5→10,3 | 5,3 | 12,5→14,0 | 3→4 | 5→4 | 5 | 0 | 11: 3 / 8 | 1 |
| U2 D6 | 2 | 12 | 8,5→9,3 | 5,1 | 12,5→12,5 | 2→2 | 5→5 | 2 | 0 | 9: 1 / 8 | 0 |
| U2 D7 | 3 | 21 | 17,0→18,3 | 6,6 | 21,5→21,5 | 3→4 | 8→8 | 4 | 0 | 19: 1 / 18 | 0 |
| U2 D8 | 1 | 12 | 6,5→8,4 | 8,4 | 12,5→14,0 | 3→3 | 5→6 | 4 | 0 | 11: 6 / 5 | 0 |
| U2 EXAM | 1 | 15 | 7,5→8,4 | 8,4 | 15,5→15,5 | 3→4 | 7→7 | 4 | 0 | 13: 5 / 8 | 0 |
| U3 D1 | 2 | 11 | 8,0→9,8 | 5,3 | 11,0→12,5 | 3→4 | 3→3 | 5 | 0 | 14: 5 / 9 | 1 |
| U3 D2 | 3 | 21 | 16,5→18,8 | 6,9 | 21,0→22,5 | 5→6 | 5→9 | 8 | 0 | 22: 7 / 15 | 0 |
| U3 D3 | 3 | 21 | 16,5→17,4 | 6,5 | 21,5→22,0 | 4→5 | 5→7 | 5 | 0 | 20: 10 / 10 | 0 |
| U3 D4 | 2 | 11 | 8,5→10,3 | 6,1 | 11,0→12,5 | 3→4 | 3→3 | 5 | 2 | 11: 2 / 9 | 0 |
| U3 D5 | 3 | 17 | 14,0→16,0 | 6,2 | 17,0→19,0 | 3→5 | 4→4 | 7 | 0 | 19: 0 / 19 | 2 |
| U3 D6 | 2 | 10 | 8,5→9,5 | 4,9 | 10,5→10,5 | 2→3 | 4→3 | 3 | 0 | 10: 0 / 10 | 0 |
| U3 D7 | 2 | 11 | 8,5→9,3 | 5,0 | 11,0→11,0 | 3→3 | 2→3 | 3 | 0 | 12: 1 / 11 | 0 |
| U3 D8 | 1 | 12 | 6,5→7,1 | 7,1 | 12,5→12,0 | 3→4 | 4→4 | 4 | 0 | 12: 1 / 11 | 0 |
| U3 EXAM | 1 | 13 | 6,5→7,4 | 7,4 | 13,5→13,5 | 3→4 | 5→4 | 4 | 0 | 10: 4 / 6 | 0 |
| U4 D1 | 2 | 11 | 8,5→9,2 | 4,8 | 11,0→11,0 | 3→3 | 3→3 | 3 | 0 | 9: 6 / 3 | 0 |
| U4 D2 | 3 | 20 | 16,0→17,2 | 6,6 | 20,0→20,0 | 6→6 | 6→7 | 6 | 0 | 21: 9 / 12 | 0 |
| U4 D3 | 2 | 9 | 8,5→9,0 | 4,8 | 9,0→9,0 | 2→2 | 2→2 | 2 | 1 | 10: 7 / 3 | 0 |
| U4 D4 | 2 | 11 | 8,5→9,5 | 5,3 | 11,0→11,0 | 3→3 | 3→3 | 3 | 0 | 7: 4 / 3 | 0 |
| U4 D5 | 2 | 11 | 8,5→9,8 | 5,2 | 11,5→11,5 | 2→4 | 5→4 | 4 | 0 | 11: 6 / 5 | 0 |
| U4 D6 | 2 | 13 | 9,0→10,2 | 5,7 | 13,5→13,5 | 2→4 | 6→5 | 4 | 0 | 13: 7 / 6 | 0 |
| U4 D7 | 2 | 9 | 8,0→9,3 | 5,0 | 9,5→11,0 | 3→3 | 2→3 | 4 | 0 | 10: 4 / 6 | 0 |
| U4 D8 | 1 | 12 | 6,5→7,6 | 7,6 | 12,5→13,5 | 3→5 | 4→4 | 6 | 0 | 12: 8 / 4 | 0 |
| U4 EXAM | 1 | 14 | 7,0→8,3 | 8,3 | 14,5→14,5 | 3→4 | 5→6 | 4 | 0 | 12: 9 / 3 | 0 |
| U5 D1 | 2 | 15 | 9,5→10,7 | 5,7 | 15,0→15,0 | 5→5 | 3→5 | 5 | 0 | 15: 3 / 12 | 0 |
| U5 D2 | 1 | 8 | 5,5→6,2 | 6,2 | 8,0→8,0 | 2→3 | 2→2 | 3 | 0 | 11: 3 / 8 | 0 |
| U5 D3 | 2 | 14 | 9,5→10,0 | 5,4 | 14,0→14,0 | 5→5 | 2→2 | 5 | 0 | 17: 11 / 6 | 0 |
| U5 D4 | 2 | 15 | 10,0→11,6 | 6,5 | 15,0→16,5 | 5→6 | 2→3 | 7 | 1 | 18: 10 / 8 | 0 |
| U5 D5 | 2 | 15 | 9,0→10,3 | 5,3 | 15,0→15,0 | 4→4 | 2→4 | 4 | 0 | 16: 0 / 16 | 0 |
| U5 D6 | 1 | 8 | 6,0→6,5 | 6,5 | 8,5→8,5 | 2→2 | 2→2 | 2 | 0 | 10: 0 / 10 | 0 |
| U5 D7 | 1 | 8 | 6,0→6,9 | 6,9 | 8,5→8,5 | 1→1 | 3→3 | 1 | 1 | 10: 0 / 10 | 0 |
| U5 D8 | 1 | 11 | 6,0→7,6 | 7,6 | 11,5→13,0 | 2→3 | 3→3 | 5 | 0 | 15: 3 / 12 | 0 |
| U5 EXAM | 1 | 14 | 7,0→8,4 | 8,4 | 14,0→15,5 | 5→5 | 3→3 | 6 | 0 | 13: 10 / 3 | 0 |
| U6 D1 | 1 | 7 | 5,5→5,6 | 5,6 | 7,0→7,0 | 3→3 | 1→1 | 3 | 1 | 9: 1 / 8 | 0 |
| U6 D2 | 1 | 6 | 5,0→5,3 | 5,3 | 6,0→6,0 | 2→3 | 1→1 | 3 | 0 | 8: 1 / 7 | 1 |
| U6 D3 | 1 | 8 | 5,5→6,0 | 6,0 | 8,0→8,0 | 2→2 | 1→2 | 2 | 0 | 9: 0 / 9 | 0 |
| U6 D4 | 1 | 7 | 5,0→5,8 | 5,8 | 7,0→8,5 | 4→4 | 1→1 | 5 | 0 | 9: 2 / 7 | 0 |
| U6 D5 | 1 | 9 | 5,5→6,8 | 6,8 | 9,5→11,0 | 3→3 | 1→2 | 4 | 0 | 10: 4 / 6 | 0 |
| U6 D6 | 1 | 8 | 5,0→5,4 | 5,4 | 8,0→8,0 | 3→3 | 1→2 | 3 | 0 | 10: 0 / 10 | 0 |
| U6 D7 | 1 | 8 | 5,5→6,4 | 6,4 | 8,5→8,5 | 0→1 | 4→3 | 1 | 0 | 7: 1 / 6 | 0 |
| U6 D8 | 1 | 11 | 6,0→7,5 | 7,5 | 11,5→13,0 | 4→4 | 2→3 | 6 | 0 | 8: 5 / 3 | 0 |
| U6 EXAM | 1 | 15 | 7,5→9,3 | 9,3 | 15,0→16,5 | 5→5 | 2→4 | 6 | 0 | 12: 9 / 3 | 0 |

### Hissələr (85)

| Hissə | Gün | n | Kart | Mik köhnə→yeni | Klav köhnə→yeni | Ən uzun mik k→y | Ən uzun klav k→y | Dəq köhnə→yeni (təxmin) | Çəkili yük k→y | Proxy |
|---|---|---|---|---|---|---|---|---|---|---|
| b1_v2_d1 | U1 D1 | 10 | 13 | 4→5 | 4→5 | 2→2 | 2→2 | 6,5→8,3 | 10,5→12,0 | 6 |
| b1_v2_d2 | U1 D2 | 7 | 12 | 3→3 | 1→2 | 2→2 | 1→1 | 6,0→6,4 | 7,0→7,0 | 3 |
| b1_v2_d3 | U1 D3 | 10 | 14 | 3→3 | 3→3 | 1→1 | 1→1 | 7,0→8,0 | 10,0→10,0 | 3 |
| b1_v2_d4 | U1 D4 | 9 | 14 | 4→4 | 1→2 | 2→2 | 1→1 | 7,0→8,2 | 9,0→10,5 | 5 |
| b1_v2_d5 | U1 D5 | 10 | 14 | 3→3 | 2→2 | 2→2 | 1→1 | 7,0→8,3 | 10,0→12,0 | 4 |
| b1_v2_d6 | U1 D6 | 10 | 14 | 4→4 | 2→2 | 2→2 | 2→2 | 7,0→7,6 | 10,0→10,0 | 4 |
| b1_v2_d7 | U1 D7 | 8 | 12 | 3→3 | 1→2 | 1→1 | 1→2 | 6,0→7,3 | 8,0→9,5 | 4 |
| b1_v2_d8 | U1 D8 | 11 | 12 | 3→3 | 2→3 | 1→1 | 2→2 | 6,0→7,6 | 11,5→13,0 | 4 |
| b1_exam | U1 EXAM | 14 | 14 | 4→4 | 4→4 | 1→1 | 1→1 | 7,0→9,1 | 14,5→16,0 | 5 |
| b2_d1a | U2 D1 | 8 | 12 | 2→3 | 2→2 | 1→2 | 1→1 | 6,0→6,9 | 8,0→9,5 | 4 |
| b2_d1b | U2 D1 | 8 | 12 | 2→2 | 3→4 | 1→1 | 2→2 | 6,0→6,8 | 8,0→8,0 | 2 |
| b2_d2 | U2 D2 | 4 | 8 | 1→1 | 2→2 | 1→1 | 1→1 | 4,0→4,3 | 4,0→4,0 | 1 |
| b2_d2_2 | U2 D2 | 6 | 8 | 1→1 | 2→2 | 1→1 | 1→1 | 4,0→4,6 | 6,5→6,5 | 1 |
| b2_d3a | U2 D3 | 6 | 12 | 0→2 | 2→2 | 0→1 | 1→1 | 6,0→6,2 | 6,0→6,0 | 2 |
| b2_d3b | U2 D3 | 6 | 12 | 0→2 | 2→3 | 0→1 | 1→1 | 6,0→6,2 | 6,0→6,0 | 2 |
| b2_d3c | U2 D3 | 6 | 11 | 3→3 | 1→1 | 1→1 | 1→1 | 5,5→6,1 | 6,0→7,5 | 4 |
| b2_d4 | U2 D4 | 4 | 8 | 0→1 | 2→2 | 0→1 | 2→2 | 4,0→4,3 | 4,0→4,0 | 1 |
| b2_d4_2 | U2 D4 | 7 | 8 | 2→3 | 2→3 | 1→2 | 1→1 | 4,0→4,3 | 7,0→7,0 | 3 |
| b2_d5 | U2 D5 | 6 | 9 | 1→2 | 4→3 | 1→1 | 3→1 | 4,5→5,3 | 6,5→6,5 | 2 |
| b2_d5_2 | U2 D5 | 6 | 8 | 2→2 | 1→1 | 1→1 | 1→1 | 4,0→5,0 | 6,0→7,5 | 3 |
| b2_d6 | U2 D6 | 5 | 8 | 1→1 | 2→2 | 1→1 | 2→2 | 4,0→4,3 | 5,0→5,0 | 1 |
| b2_d6_2 | U2 D6 | 7 | 9 | 1→1 | 3→3 | 1→1 | 1→1 | 4,5→5,1 | 7,5→7,5 | 1 |
| b2_d7a | U2 D7 | 6 | 12 | 1→2 | 3→3 | 1→1 | 2→2 | 6,0→6,2 | 6,0→6,0 | 2 |
| b2_d7a_2 | U2 D7 | 9 | 12 | 1→1 | 3→3 | 1→1 | 2→2 | 6,0→6,6 | 9,0→9,0 | 1 |
| b2_d7b | U2 D7 | 6 | 10 | 1→1 | 2→2 | 1→1 | 1→1 | 5,0→5,6 | 6,5→6,5 | 1 |
| b2_d8 | U2 D8 | 12 | 13 | 3→3 | 5→6 | 1→1 | 1→2 | 6,5→8,4 | 12,5→14,0 | 4 |
| b2_exam | U2 EXAM | 15 | 15 | 3→4 | 7→7 | 1→1 | 2→2 | 7,5→8,4 | 15,5→15,5 | 4 |
| b3_d1 | U3 D1 | 5 | 8 | 1→2 | 2→1 | 1→1 | 1→1 | 4,0→4,4 | 5,0→5,0 | 2 |
| b3_d1_2 | U3 D1 | 6 | 8 | 2→2 | 1→2 | 1→1 | 1→1 | 4,0→5,3 | 6,0→7,5 | 3 |
| b3_d2a | U3 D2 | 6 | 11 | 1→2 | 1→2 | 1→2 | 1→1 | 5,5→5,9 | 6,0→6,0 | 2 |
| b3_d2a_2 | U3 D2 | 7 | 10 | 1→1 | 2→4 | 1→1 | 1→2 | 5,0→5,9 | 7,0→7,0 | 1 |
| b3_d2b | U3 D2 | 8 | 12 | 3→3 | 2→3 | 2→2 | 1→1 | 6,0→6,9 | 8,0→9,5 | 5 |
| b3_d3a | U3 D3 | 6 | 11 | 1→1 | 1→2 | 1→1 | 1→1 | 5,5→5,8 | 6,0→6,0 | 1 |
| b3_d3a_2 | U3 D3 | 8 | 12 | 2→2 | 2→3 | 1→1 | 2→2 | 6,0→6,5 | 8,0→8,5 | 2 |
| b3_d3b | U3 D3 | 7 | 10 | 1→2 | 2→2 | 1→1 | 1→1 | 5,0→5,2 | 7,5→7,5 | 2 |
| b3_d4 | U3 D4 | 5 | 8 | 1→2 | 1→1 | 1→1 | 1→1 | 4,0→4,2 | 5,0→5,0 | 2 |
| b3_d4_2 | U3 D4 | 6 | 9 | 2→2 | 2→2 | 1→1 | 2→2 | 4,5→6,1 | 6,0→7,5 | 3 |
| b3_d5a | U3 D5 | 7 | 12 | 1→2 | 2→1 | 1→1 | 1→1 | 6,0→6,2 | 7,0→7,0 | 2 |
| b3_d5b | U3 D5 | 5 | 8 | 1→1 | 1→1 | 1→1 | 1→1 | 4,0→4,5 | 5,0→5,0 | 1 |
| b3_d5b_2 | U3 D5 | 5 | 8 | 1→2 | 1→2 | 1→1 | 1→2 | 4,0→5,3 | 5,0→7,0 | 4 |
| b3_d6 | U3 D6 | 5 | 9 | 1→2 | 2→1 | 1→2 | 1→1 | 4,5→4,9 | 5,0→5,0 | 2 |
| b3_d6_2 | U3 D6 | 5 | 8 | 1→1 | 2→2 | 1→1 | 1→1 | 4,0→4,6 | 5,5→5,5 | 1 |
| b3_d7 | U3 D7 | 4 | 8 | 1→1 | 1→1 | 1→1 | 1→1 | 4,0→4,3 | 4,0→4,0 | 1 |
| b3_d7_2 | U3 D7 | 7 | 9 | 2→2 | 1→2 | 2→2 | 1→1 | 4,5→5,0 | 7,0→7,0 | 2 |
| b3_d8 | U3 D8 | 12 | 13 | 3→4 | 4→4 | 1→2 | 1→1 | 6,5→7,1 | 12,5→12,0 | 4 |
| b3_exam | U3 EXAM | 13 | 13 | 3→4 | 5→4 | 1→1 | 2→2 | 6,5→7,4 | 13,5→13,5 | 4 |
| b4_d1 | U4 D1 | 5 | 9 | 1→1 | 2→2 | 1→1 | 1→1 | 4,5→4,8 | 5,0→5,0 | 1 |
| b4_d1_2 | U4 D1 | 6 | 8 | 2→2 | 1→1 | 1→1 | 1→1 | 4,0→4,4 | 6,0→6,0 | 2 |
| b4_d2a | U4 D2 | 6 | 11 | 2→2 | 2→2 | 2→2 | 1→1 | 5,5→6,0 | 6,0→6,0 | 2 |
| b4_d2a_2 | U4 D2 | 7 | 12 | 1→1 | 3→4 | 1→1 | 2→2 | 6,0→6,6 | 7,0→7,0 | 1 |
| b4_d2b | U4 D2 | 7 | 9 | 3→3 | 1→1 | 1→1 | 1→1 | 4,5→4,6 | 7,0→7,0 | 3 |
| b4_d3 | U4 D3 | 4 | 9 | 1→1 | 1→1 | 1→1 | 1→1 | 4,5→4,8 | 4,0→4,0 | 1 |
| b4_d3_2 | U4 D3 | 5 | 8 | 1→1 | 1→1 | 1→1 | 1→1 | 4,0→4,3 | 5,0→5,0 | 1 |
| b4_d4 | U4 D4 | 5 | 8 | 1→1 | 1→1 | 1→1 | 1→1 | 4,0→4,3 | 5,0→5,0 | 1 |
| b4_d4_2 | U4 D4 | 6 | 9 | 2→2 | 2→2 | 1→1 | 1→1 | 4,5→5,3 | 6,0→6,0 | 2 |
| b4_d5 | U4 D5 | 5 | 8 | 1→1 | 2→2 | 1→1 | 1→1 | 4,0→4,6 | 5,0→5,0 | 1 |
| b4_d5_2 | U4 D5 | 6 | 9 | 1→3 | 3→2 | 1→2 | 2→1 | 4,5→5,2 | 6,5→6,5 | 3 |
| b4_d6 | U4 D6 | 6 | 8 | 1→1 | 2→2 | 1→1 | 1→1 | 4,0→4,5 | 6,0→6,0 | 1 |
| b4_d6_2 | U4 D6 | 7 | 10 | 1→3 | 4→3 | 1→2 | 3→2 | 5,0→5,7 | 7,5→7,5 | 3 |
| b4_d7 | U4 D7 | 4 | 8 | 1→1 | 1→1 | 1→1 | 1→1 | 4,0→4,3 | 4,0→4,0 | 1 |
| b4_d7_2 | U4 D7 | 5 | 8 | 2→2 | 1→2 | 1→1 | 1→1 | 4,0→5,0 | 5,5→7,0 | 3 |
| b4_d8 | U4 D8 | 12 | 13 | 3→5 | 4→4 | 1→2 | 2→2 | 6,5→7,6 | 12,5→13,5 | 6 |
| b4_exam | U4 EXAM | 14 | 14 | 3→4 | 5→6 | 1→1 | 2→2 | 7,0→8,3 | 14,5→14,5 | 4 |
| b5_d1 | U5 D1 | 7 | 9 | 2→2 | 1→2 | 1→1 | 1→2 | 4,5→5,0 | 7,0→7,0 | 2 |
| b5_d1_2 | U5 D1 | 8 | 10 | 3→3 | 2→3 | 1→1 | 2→2 | 5,0→5,7 | 8,0→8,0 | 3 |
| b5_d2 | U5 D2 | 8 | 11 | 2→3 | 2→2 | 1→2 | 1→1 | 5,5→6,2 | 8,0→8,0 | 3 |
| b5_d3 | U5 D3 | 7 | 10 | 2→2 | 1→1 | 1→1 | 1→1 | 5,0→5,4 | 7,0→7,0 | 2 |
| b5_d3_2 | U5 D3 | 7 | 9 | 3→3 | 1→1 | 1→1 | 1→1 | 4,5→4,6 | 7,0→7,0 | 3 |
| b5_d4 | U5 D4 | 8 | 10 | 2→3 | 1→2 | 1→2 | 1→2 | 5,0→6,5 | 8,0→9,5 | 4 |
| b5_d4_2 | U5 D4 | 7 | 10 | 3→3 | 1→1 | 1→1 | 1→1 | 5,0→5,1 | 7,0→7,0 | 3 |
| b5_d5 | U5 D5 | 7 | 9 | 1→2 | 1→2 | 1→1 | 1→1 | 4,5→5,3 | 7,0→7,0 | 2 |
| b5_d5_2 | U5 D5 | 8 | 9 | 3→2 | 1→2 | 1→1 | 1→1 | 4,5→5,0 | 8,0→8,0 | 2 |
| b5_d6 | U5 D6 | 8 | 12 | 2→2 | 2→2 | 1→1 | 2→2 | 6,0→6,5 | 8,5→8,5 | 2 |
| b5_d7 | U5 D7 | 8 | 12 | 1→1 | 3→3 | 1→1 | 1→1 | 6,0→6,9 | 8,5→8,5 | 1 |
| b5_d8 | U5 D8 | 11 | 12 | 2→3 | 3→3 | 1→1 | 1→1 | 6,0→7,6 | 11,5→13,0 | 5 |
| b5_exam | U5 EXAM | 14 | 14 | 5→5 | 3→3 | 1→1 | 1→1 | 7,0→8,4 | 14,0→15,5 | 6 |
| b6_d1 | U6 D1 | 7 | 11 | 3→3 | 1→1 | 1→1 | 1→1 | 5,5→5,6 | 7,0→7,0 | 3 |
| b6_d2 | U6 D2 | 6 | 10 | 2→3 | 1→1 | 1→2 | 1→1 | 5,0→5,3 | 6,0→6,0 | 3 |
| b6_d3 | U6 D3 | 8 | 11 | 2→2 | 1→2 | 1→1 | 1→1 | 5,5→6,0 | 8,0→8,0 | 2 |
| b6_d4 | U6 D4 | 7 | 10 | 4→4 | 1→1 | 2→2 | 1→1 | 5,0→5,8 | 7,0→8,5 | 5 |
| b6_d5 | U6 D5 | 9 | 11 | 3→3 | 1→2 | 1→1 | 1→1 | 5,5→6,8 | 9,5→11,0 | 4 |
| b6_d6 | U6 D6 | 8 | 10 | 3→3 | 1→2 | 2→2 | 1→1 | 5,0→5,4 | 8,0→8,0 | 3 |
| b6_d7 | U6 D7 | 8 | 11 | 0→1 | 4→3 | 0→1 | 2→1 | 5,5→6,4 | 8,5→8,5 | 1 |
| b6_d8 | U6 D8 | 11 | 12 | 4→4 | 2→3 | 1→2 | 2→2 | 6,0→7,5 | 11,5→13,0 | 6 |
| b6_exam | U6 EXAM | 15 | 15 | 5→5 | 2→4 | 1→1 | 1→1 | 7,5→9,3 | 15,0→16,5 | 6 |
