# V2 qəbul ssenariləri (pilot üçün məcburi)

Mənbə: Codex cavabı, 15 dek 2026 (`docs/previews/ekranlar/CODEX_MUZAKIRE_6_EKRAN.md`, “Codex cavabı (15 dek)”).
Bu fayl yoxlama siyahısıdır, kod yox. Hər V2 ekranı pilota girməzdən əvvəl ona aid ssenarilər keçməlidir. Ssenarilər Node sınağı ilə yoxlanır (`check-*.cjs`, check-all-un içində). Telefonda yoxlanmalı olanlar ayrıca qeyd olunub.
Bal, XP, bonus və irəliləmə qaydaları dəyişmir. Ssenari 29 bunu yoxlayır.

“Vəziyyət” sütunu:
- **açıq**: hələ yoxlama yoxdur;
- **var**: yoxlama yazılıb, skriptin adı göstərilib;
- **telefon**: yalnız telefonda yoxlana bilər. Telefonda yoxlanmayan heç vaxt “keçdi” yazılmır (AGENTS 2).

## 1. 30 ssenari

| # | Ssenari | Gözlənən nəticə | Ekran | Vəziyyət |
|---|---|---|---|---|
| 01 | Düz cavab iki dəfə sürətlə göndərilir | bir nəticə | hamısı | açıq |
| 02 | Səhv cavab iki dəfə sürətlə göndərilir | bir səhv, bir müvafiq cərimə | hamısı | açıq |
| 03 | S2-də sual düz, hərəkət səhv | bir düzgün nəticə, sıfır əlavə cərimə | S2 | açıq |
| 04 | S2 hərəkət səhvindən sonra “Mətni göstər” | əvvəlki danışıq nəticəsi dəyişmir | S2 | açıq |
| 05 | L1-də ilk səhv, sonra ikinci səhv | ilki qiymətli səhv, ikincisi boz məşq | L1 | açıq |
| 06 | L1 üç səs tələb edir | yalnız biri dinlənəndə “Yoxla” açılmır | L1 | açıq |
| 07 | L1-də mətn köməyi | Yoxlanmadı | L1 | açıq |
| 08 | L1-də texniki nasazlıq | kredit də, cərimə də yoxdur | L1 | açıq |
| 09 | R1-də cavabdan əvvəl söz izahı | səs çıxmır | R1 | açıq |
| 10 | R1-də hədəfləri azaltma | həll həmişə mümkün qalır | R1 | açıq |
| 11 | W1.voiceMsg (Səsli mesaja yaz) | Yazı bacarığı sayılır | W1 | açıq |
| 12 | W1.two | bütün köhnə field ID-ləri qorunur | W1 | açıq |
| 13 | W1.draft dəyişmədən göndərilir | səhv | W1 | açıq |
| 14 | S1-də cavabın bir hissəsi deyilir | nəticə yazılmır, səhv vibrasiyası yoxdur | S1 | açıq |
| 15 | S1-də çatışmayan hissə tamamlanır | bir nəticə | S1 | açıq |
| 16 | S1-də əvvəldən yazılır | müstəqil yazı | S1 | açıq |
| 17 | “Özünü dinlə” → “Yazaraq yoxlat” | Köməklə yazı | S1, S2, S3 | açıq |
| 18 | S3-də bir növbə yazılıdır | yekun bacarıq yazı (DAN-11) | S3 | açıq |
| 19 | S3-də birinci səhv, sonra düzgün təkrar | T10 üzrə Köməklə | S3 | açıq |
| 20 | S3-də bağlanış səsi açılmır | ekran ilişmir, nəticə itmir | S3 | açıq |
| 21 | Kart dəyişəndən sonra köhnə recorder callback-i gəlir | rədd edilir | S1, S2, S3 | açıq |
| 22 | Eyni ID dərssonu təkrarda yenə görünür | əvvəlki timer yeni karta təsir etmir | hamısı | açıq |
| 23 | Mikrofon icazəsi soruşularkən Kömək açılır | mikrofon sonradan özbaşına başlamır | S1, S2, S3 | açıq + telefon |
| 24 | Audio timeout-dan sonra gecikmiş `done` gəlir | eşidilmiş sayılmır | L1, W1, S2, S3 | açıq |
| 25 | Dərsin son kartı səhvdir | retry növbəsi itmir | hamısı | açıq (aşağıda qeyd) |
| 26 | Dərsin son kartı yazılıdır | düzgün bacarıq halqasına düşür | hamısı | qismən (aşağıda qeyd) |
| 27 | Dərs 7-də tələb olunan yazılı kart | dərs həqiqətən tamamlanır | hamısı | **var**: `check-progression` (6 bölmənin 7-ci dərsi) |
| 28 | DEV audit | heç bir real istifadəçi məlumatı dəyişmir | hamısı | açıq |
| 29 | Kredit, XP və bonus | köhnə və yeni yığım eyni girişdə eyni nəticə verir | hamısı | açıq |
| 30 | Pilot söndürülür | köhnə ekranlar və irəliləmə problemsiz qayıdır | hamısı | açıq |

Qeydlər (15 Dek, Claude-un yoxlaması):
- **25:** `next()` `queue.length`-i sinxron oxuyur, `enqueue` isə `setQueue` ilə yazır (`DesignLesson.tsx`, `next` və `enqueue`). Son kartda səhvdən dərhal sonra keçid olsa, retry növbəsi boş görünə bilər. Bu, Codex risk 3-ün ikinci hissəsidir. **Düzəldilməyib**, sınaqla da yoxlanmayıb. Opus yoxlaması (15 Dek): kodda realdır, bu gün əlçatan deyil. `leaveMissingPart` son əsas kartda olsa, retry atlanar və dərs “tamamlanmadı” ilə bitərdi. Amma `cannotListen`/`skipVoice` növbəyə yazmır, yeganə situasiya kartı (u6d4_c08) da son deyil. V2 host-unda növbənin sinxron surəti saxlanmalıdır.
- **26:** son kartın cavabının `recordsRef`-də olması üçün düzəliş edilib (`update()` ref-i sinxron yazır, `check-design-lesson` yoxlayır, commit cbebb95). Halqaya düşmə (`skillAnswers`) ayrıca sınanmayıb.
- **27:** xəta köhnə kodda da var idi və düzəldilib (commit c73a31e). Köhnə qayda (köhnə paketin danışıq kartı yalnız səslə) də yoxlanır.

## 2. V2-yə aid əlavə risklər (Codex 1, 4–9, 11–19)

Risk 2 və 10 düzəldilib. Risk 3-ün birinci hissəsi (`update()` → `recordsRef`) düzəldilib, ikinci hissəsi (`enqueue` → `next`, ssenari 25) açıqdır. Bu, bu gün əlçatan deyil (yuxarıdakı qeyd), amma V2-də S1 “Bir hissə qaldı” və S3 dərsi bitirə bildikdə əlçatan olur. Risk 17 və 20 sənəd işi idi, edilib (15 Dek: xəritə və `is/map/check.cjs`). Qalanlar V2 kodu yazılarkən nəzərə alınmalıdır:

1. **two kartı (W1.two, W1.form):** `lessonTaskIds` kartın deyil, `fields[].id`-lərin nəticəsini tələb edir. UI-da bir nəticə olsa belə, host onu köhnə sahə ID-lərinə bir əməliyyatda yaymalıdır. Retry-da əvvəl düz olan sahə yenidən yazılmamalıdır. Ssenari 12.
4. **Yoxlanmadı iki mərhələdir:** müvəqqəti panel göstərmək hələ yekun nəticə deyil. Panel görünəndə `settleUnverified` çağırılmır, çünki öyrənən yenə danışa və ya yaza bilər. S3-də yoxlanmamış bir növbə bütün dialoqu bağlamır.
5. **S2 kilidi:** kilid yalnız nəticəni qoruyur, ekranı bağlamır. Hərəkət səhvi yerli məşqdir (DAN-12): store, `useHelp`, `enqueue`, streak, vibrasiya və XP-yə getmir. Ssenari 03–04.
6. **L1-də çox səs:** bir `heard` kifayət etmir. Tələb olunan hər sətir ayrıca izlənir. Reaksiya və nümunə səsi sayılmır. Bir sətrin xətası qalanların uğuru ilə örtülmür. Ssenari 06.
7. **Səs watchdog-u:** timeout sorğunu etibarsız etməlidir. Gecikmiş `done` və köhnə mənbənin `didJustFinish`-i yeni növbəyə aid sayılmır. Ssenari 24. Cihaz davranışı telefonda yoxlanmalıdır.
8. **Recorder-in gecikmiş başlaması:** hər `await`-dən sonra token, mounted, suspended və AppState yoxlanır. Ləğv edilmiş start mikrofonu açmır. Ssenari 21, 23.
9. **DEV audit:** fresh word (`register`, `addTaughtWords`) və `prefetchUnitAudio` audit şərti ilə bağlanmalıdır. Auditdən əvvəl və sonra lüğət, söz yaddaşı, plan, bonus, review və progress eyni qalır. Ssenari 28.
11. **Gündəlik təkrar ≠ dərssonu təkrar:** gündəlik təkrarda danışıq W1 yazılı əkizinə çevrilir (T2). Dərssonu təkrarda həmin ekranın review-u işləyir (TEX-3). 15 Dek-dən sonra əkiz sayı: 176 dərsdə, 31 pool-da (EKR-4c-dən əvvəl 175 + 31). Əkizlər əsas tapşırıq sayılmır.
12. **reviewTask spread:** review kartı əsas kartın üstünə yayılır. V2-də partner, sirr, audio, reaksiya, qaralama, şəkil, şaxələr və cavab məlumatı əsas versiyadan təsadüfən keçməməlidir. Yalnız açıq irsi sahələr keçir. S2 sirri və S3 şaxələri ayrıca yoxlanır.
13. **İmtahan və bacarıq yoxlaması:** S3-də yazılı növbə yekun task ID-də də görünməlidir (DAN-11), çünki bacarıq yoxlaması `all[i.taskId]?.written` oxuyur. Qismən cavab imtahanda və skillCheck-də yenidən aktivləşmir.
14. **S1 “Bir hissə qaldı”:** bu ayrıca fazadır (`held`), `wrong` deyil. Error vibrasiyası və səhv səsi olmur. S3-ün birinci neytral təkrarı və L1-in 10a paneli də belədir. Ssenari 14.
15. **Hədəfləri azaltma:** 4→2 yalnız bir düzgün hədəf olanda işləyir. Çox hədəfdə yalnız artıq yanlışlar silinir. Təhlükəsiz azaltma mümkün deyilsə, o pillə göstərilmir. Ssenari 10.
16. **S2 sirri:** sirr kart göstəriləndə bir dəfə seçilir, render zamanı dəyişmir. Auditdə deterministik toxum, gündəlik təkrarda gün qaydası işlədilir. Adlı personajın kanonu üstündür.
17. **Xəritə qərarları:** EKR-3, EKR-4c və u6d2_c07 (“Milk?” qəbul olunmur) 15 Dek-də tətbiq olundu. Generator xəritəni həqiqət mənbəyi kimi yalnız qərarlar tətbiq olunandan sonra götürür. T4, T10, T11, DAN-11, DAN-12 və TEX-3-ün xəritəyə tətbiqi ayrıca yoxlanmalıdır (açıq).
18. **check-screens:** üç yığım ayrıca yoxlanır: bayraqlar bağlı, yalnız pilot açıq, bütün override-lar açıq. `check-help` V2 ekranlarına uyğunlaşdırılmalıdır, çünki indi options üçün choice, sample üçün voice tələb edir. Hər yeni qayda qəsdən pozulmuş nümunədə qırmızı olmalıdır.
19. **Söz yaddaşı və səhv növləri:** `withScreens` `withKindTags`-dən sonra işləsə, yeni variantlar kind məlumatını almır. `TASK_WORDS` dailyTwin üçün göstərilən məzmundan qurulur. R1-in səslənməyən mətnləri də söz sayına daxildir.
