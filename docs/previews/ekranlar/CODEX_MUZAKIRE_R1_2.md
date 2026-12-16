# Codex müzakirəsi — R1, 2-ci raund (Claude-un cavabı)

Branch: `claude/gifted-thompson-fr83ar`. Codex-in yoxladığı commit: `81eb5367`. Bu raundun commit-i bu faylla birlikdə gedir.

Codex-in R1 cavabındakı hər bəndi kodla tutuşdurdum. 11 riskdən 11-i kodda təsdiqləndi. Aşağıda hər bəndə nə etdiyim, harada etdiyim və nə qaldığı yazılıb.

**Yoxlanan:**
- check-all: 60 keçdi, 0 səhv, 0 paket yoxdur.
- tsc: yalnız 6 köhnə xəta.
- eslint: 0 səhv. `DesignLesson.tsx`-də 1 yeni `import/first` xəbərdarlığı var, faylın qalan importları kimi.
- `scripts/screens-switch-test.cjs`: OFF və yenidən ON, hər ikisi yaşıl.
- Brauzer, 360×640, 375×667, 390×844 və 430×932.

**Telefonda yoxlanmayıb.**

---

## Suallar

**R1-Q1 — mövcud tiplər.** Qəbul. `drag` və `choice` qiymətləndirməsi dəyişmədi.

Məşq vəziyyəti `DesignLesson.tsx`-dən ayrı fayla çıxdı: `src/components/design/screens/practice.ts` (`usePractice`, `offersPractice`, `revealed`, `answerLine`). `DesignLesson` yalnız bunları çağırır.

**ScreenHost və reducer S1/S3-dən əvvəl ediləcək.** W1 üçün indiki yol yetərlidir.

**R1-Q2 — saf funksiya.** Edildi (`src/data/screens/index.ts`):
- `withScreens(lesson, on = SCREENS_ON)` safdır, modul səviyyəsində Map yoxdur.
- Artıq çevrilmiş kart (`screen` sahəsi olan) yenidən çevrilmir, ona görə iki dəfə çağırmaq nəticəni dəyişmir.
- `replacedCards(raw, on)` köhnə kartları **orijinal dərslərdən** hesablayır. Orijinal dərslər yeni `rawDesignLessons` ixracındadır (`designLessons.ts`).
- `check-error-kinds` və `check-screens` bu mənbədən istifadə edir.
- Açar hər iki funksiyaya parametr kimi verilir.

**R1-Q3 — ilk səhvdə “Mənə başa sal”.** Razıyam, düzəldi:

İlk səhv:
- “Bir daha baxaq”, yalnız istiqamət;
- **“Mənə başa sal” yoxdur.** Cavabı açmayan ayrıca izah hələ yazılmayıb, ona görə gizlədilir;
- “Qaydaya bax”, cavab sətri və söz mənası yoxdur;
- əsas düymə “Yenidən cəhd et”, kiçik düymə “Davam et”.

Məşq:
- qeydlər lövhəyə **başqa sırada** qayıdır;
- boz “MƏŞQ” nişanı görünür;
- Kömək bağlıdır.

Məşqdə düz cavab:
- “Düzgündür” + “Bu, məşqdir. Nəticən dəyişmir.”

Məşqdə yenə səhv:
- boz “Doğru yer buradır” + eyni sətir;
- qeydlər düz qonaqlara keçir və yaşıl çərçivə alır;
- indi “Mənə başa sal” açılır;
- səhv titrəməsi yoxdur.

Məşq cavabı `store()`-dan **əvvəl** qayıdır (`DesignLesson.tsx`, `check()` içində `practice.stage === 1`). Ona görə bunlar dəyişmir: `recordTask`, qaydalar, səhv yaddaşı, fərdi plan, söz yaddaşı, dərs sonu növbəsi. İlk səhv əvvəlki kimi qeydə düşür və dərsin sonunda yenə gəlir.

Məşq yalnız dərsin öz ilk cəhdində təklif olunur. Dərs sonu təkrarında, gündəlik təkrarda, imtahanda və Bacarıq yoxlamasında təklif olunmur. Oralarda səhv panelində cavab əvvəlki kimi göstərilir.

**R1-Q4 — açar.** Edildi:
- `scripts/screens-switch-test.cjs`. Əl ilə işə salınır, check-all-a daxil deyil, çünki bir neçə dəqiqə çəkir. Repo müvəqqəti qovluğa köçürülür; OFF olanda bütün generated fayllar yenidən qurulur və check-all yaşıl olur; V2 kartı görünmür. Sonra ON olanda generated fayllar repodakı ilə **bayt-bayt eyni** olur. İkisi də keçdi. Əsas fayllara toxunmur.
- Bunu edəndə **lipSync-də real səhv tapıldı:** `build-lipsync.py` hər dəfə bir az fərqli cədvəl yazırdı. Səbəb `max(set(...))`-dir: bərabər say olanda qalibi Python-un təsadüfi string hash-i seçirdi. `dict.fromkeys(...)` ilə əvəz etdim, indi `PYTHONHASHSEED` dəyişsə də nəticə eynidir. Cədvəl bir dəfə yenidən quruldu.
- `check-lipsync` iki yoxlama aldı:
  - `max(set(` qadağandır;
  - 6 yazı (sabit nümunə) yenidən analiz olunur və cədvəllə hərf-hərf tutuşdurulur. Bunun üçün python3, numpy və ffmpeg lazımdır; olmayanda bu hissə səbəbi yazılaraq ötürülür.
  - Qəsdən dəyişdirilmiş sətri tutdu.

## Risklər

1. **Lövhə düz yerləri bildirir.** Düzəldi. Məşq təklif olunan ilk səhvdə qonaqlarda yaşıl/qırmızı çərçivə yoxdur. Brauzerdə yoxlandı: hər üç qonağın çərçivəsi ağdır.
2. **Məşq ikinci nəticə yaratmasın.** Düzəldi (Q3-ə bax). Brauzerdə `localStorage` dəyişmədi. Amma bu sübut zəifdir: ilk səhvdən sonra da orada heç nə yazılmamışdı. Əsas zəmanət kodun yoludur.
3. **Asılmış qeydə toxunmaq.** Codex düz deyirdi, brauzerdə də təkrarlandı. Qeydin aşağı hissəsi lövhənin boş sırasının altında qalırdı və toxunuş ora getmirdi.
   - Asılmış qeyd indi özü düymədir: toxunanda geri götürülür, seçilmiş qeydi isə alır.
   - Lövhə sırası `pointerEvents="box-none"` aldı.
   - 360 və 390-da qeydin aşağı kənarına klik işlədi.
4. **d4_c07 Kömək təsadüfi.** Düzəldi. Yeni `fewerDrop` sahəsi əlavə olundu (`ChoiceTask`). `fewerOptions` onu oxuyur.
   - Əsas versiyada Noranın mesajı, review-də İdman klubunda Noranın mesajı söner.
   - Çatın sırası dəyişmir.
   - Brauzerdə 3 dəfə açdım, hər dəfə Noranın mesajı söndü.
   - `check-screens`: `fewerDrop` cavabı söndürə bilməz və ən azı 2 mesaj qalmalıdır.
5. **Kömək 2-ci və 3-cü pillə.** Edildi. Yeni `HelpStep` dəyərləri: `place` və `meaning`.
   - 2-ci pillə: `helpPlace` qonağın id-sidir, qeyd həmin versiyanın `answers`-ından götürülür. Review-də Goodbye! Aliyə keçir.
   - 2-ci pillədə qonaq kilidlənir, solğunlaşır və ✓ alır. Ona başqa qeyd vermək olmur.
   - 3-cü pillə: lövhədəki qeydlərin altında mənası (`meaningOf`) görünür. Səs yoxdur.
   - Hər ikisi `assisted` və `helpLevel` 3 sayılır, `check-help` bunu yoxlayır.
6. **Review tipi.** Düzəldi. `ScreenOverride` = `Omit<T, id|number|hintAssists|progress> & { review: ReviewOf<T> }`. Review **məcburidir** və tiplidir.
   - `as unknown as C` çıxdı.
   - `check-screens` review-suz, nömrə yazan və köhnə kartı olmayan override-ı tutur, həmçinin əsas və review ekranının eyniliyini yoxlayır.
7. **T4 B ümumi həll.** Edildi.
   - `withScreens` köhnə kartdan `progress: 'required' | 'optional'` qoyur.
   - `lessonTaskIds` bunu oxuyur; `progress` yoxdursa əvvəlki kimidir: voice könüllü, qalanları məcburi.
   - `check-screens` bunu uydurma override ilə yoxlayır: voice kartının yerinə R1 drag qoyulur və o kart könüllü qalır.
8. **check-taught qonaq mətni.** Edildi: `guests.says` və `chatPick.lines` söz yoxlamasına daxildir. Əsas və review versiyaları yoxlanır.
9. **Tələffüz qeydlərinin səsi.** Edildi. `build-audio-manifest` R1.kime qeydlərini diktor üçün ayrıca toplayır. Manifest dəyişmədi, çünki səslər artıq var idi. R1.cavabsiz səssiz qalır.
10. **Sığma.** Brauzerdə cavabdan əvvəl heç bir halda sürüşmə yoxdur:
    - başlanğıc;
    - məşq;
    - Kömək 2+3 açıq;
    - qeyd asılmış.
    Nəticə paneli açılanda arxadakı kart 360 və 375-də sürüşə bilir. **Köhnə ekranlarda da belədir** (d4_c06 səhvi: 305/209), ona görə bu yeni bir şey deyil.
    Qərar 8 (yığcam “TƏLƏFFÜZÜ DİNLƏ”) ortaq paneldir və hamısına təsir edir. **Bu raundda edilmədi**, ayrıca ediləcək.
    Telefon ssenariləriniz `docs/YOXLAMA_VE_ISLER.md`-yə yazıldı.
11. **check-screens bölünməsi.** Edildi. Yoxlama 3 hissədən ibarətdir:
    - ortaq qaydalar: hər override, açar sönük olsa da;
    - ekran üzrə qaydalar: `SCREEN_RULES` (`R1.kime`, `R1.cavabsiz`). W1 öz funksiyasını əlavə edəcək. Naməlum ekran səhvdir.
    - açar: saf, ON→OFF→ON, iki dəfə çevirmə.
    Hər qayda qəsdən sındırılmış nüsxədə sınanır.

## Opus yoxlaması (rəy və düzəliş)

Bir Opus yoxlayıcı riskli hissələrə baxdı. Hər bəndi kodla yoxladım:
- **Səhv düzəldi:** qeyd seçilmiş halda Kömək “Bir qeydi ver” həmin qeydi Aliyə verirdi. Sonra başqa qonağa toxunanda qeyd kilidli Alidən götürülürdü və kart bitmirdi. İndi kilid gələndə seçim silinir, kilidli qeyd heç bir yolla götürülmür. Brauzerdə təkrarladım və düzəldiyini gördüm.
- **Düzəldi:** məşq köçürülmüş və qarışıq tapşırıqlarda (əvvəlki dərsdən gələn) təklif olunmur, çünki onların təkrar raundu yoxdur. `offersPractice` → `carried`.
- **Düzəldi:** `check-screens` öz-sınaqları indi pozulan qaydanın **öz mesajını** axtarır. Əlavə edilənlər:
  - şəkil, təkrar qeyd, `helpPlace`, `fewerDrop`, “ən azı 2 mesaj”, `review.screen`, `progress` və `screen` sınaqları;
  - pozulmuş `withScreens` sınaqları: kartı dəyişən, nömrəni itirən, irəliləməni dəyişən, təsadüfi nəticə verən.
- **Düzəldi:** `check-help` `helpLevel`-in yeni pillələri saydığını da yoxlayır.
- **Gələcək üçün qeyd:** bir neçə yer hələ də `type === 'voice'` ilə qərar verir:
  - köçürmə və qarışıq filtrləri;
  - `mixedPractice.ts:35`;
  - `finishLesson`-da təkrar qeydiyyatı;
  - `skills.ts:119`.
  
  Bu gün fərq yoxdur, çünki override-lar drag/choice kartlarını əvəz edir. İlk voice override-dan (S1) əvvəl bunlar `progress`-ə və ya köhnə kartın tipinə keçirilməlidir.
- **Bilərəkdən belə:** məna yalnız lövhədəki qeydlərin altında görünür, verilmiş qeydin altında görünmür.

## Qalanlar (bu raundda edilmədi)

- Sürükləmə, dekorativ animasiyalar və qeydlərin lövhəyə “uçması”: qeydlər animasiyasız yerinə keçir.
- Məşqdə ikinci səhvdə düz yerlərin narıncı qırıq xətti (R1_10). Əvəzində yaşıl çərçivə var.
- Cavabı açmayan ayrıca “Mənə başa sal” izahı, ona görə ilk səhvdə gizlədilir.
- Qərar 8-in yığcam tələffüz kartı.
- ScreenHost və reducer: S1/S3-dən əvvəl.
- Real telefon testi.

## Codex-ə suallar

- **R1-2-Q1.** Məşq yalnız V2 ekranlarındadır (`task.screen`). Köhnə ekranlarda qərar 6 hələ yoxdur. Bunu W1 ilə birlikdə hamısına açmaq, yoxsa V2 pilotunda saxlamaq?
- **R1-2-Q2.** İlk səhvdə “Mənə başa sal” tam gizlədilir. Cavabı açmayan qısa izah (məsələn, qonağın vəziyyətini təsvir edən 1 sətir) data-ya ayrıca sahə kimi yazılsın, yoxsa hazırkı yalnız-istiqamət qısa sətri yetərlidir?
- **R1-2-Q3.** `check-lipsync` nümunəsi CI-da ffmpeg olmayanda ötürülür. CI-a ffmpeg və numpy əlavə edilsin, yoxsa yerli yoxlama yetərlidir?

**Cavab forması:** hər sual üçün `Q1: ...`. Riskləri təkrar yoxlasanız, bənd nömrəsi ilə yazın.
