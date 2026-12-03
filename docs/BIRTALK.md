# BilTalk — hər şey bir yerdə

Yığıldı: 25 noyabr 2026. Bu fayl əvvəlki dörd mənbəni birləşdirir: `AGENTS.md` (köhnə BilTalk bölmələri), `docs/BUTUN_QAYDALAR.md`, `docs/LAYIHE_DEFTERI.md`, `docs/YENI_SOHBET_UCUN.md`. O fayllar tarixçə üçün saxlanılır, amma **qüvvədə olan qaydalar yalnız buradadır**. Ziddiyyət olanda daha yeni qərar keçərlidir; köhnəlmişlər §8-dədir.

Ayrıca standart sənədləri (burada təkrarlanmır, linklə keçərlidir):
- `docs/DERS_STANDARTI.md` — dərs quruluşu (kart sayı istisna: §2.6)
- `docs/IZAH_STANDARTI.md` — “Mənə başa sal” izahları
- `docs/MENTIQ_YOXLAMASI.md` — vəziyyət və keyfiyyət yoxlamaları (L1–L21, Q1–Q6)
- `docs/AZ_OYRENEN_SEHVLERI.md` — səhv variantların mənbəyi
- `docs/SEKIL_SIYAHISI.md` — lazım olan bütün şəkillər
- `docs/BOLME_1..4_XERITESI.md`, `docs/A1_PLANI.md` — bölmə xəritələri və A1 planı
- `docs/dersler/` — Bölmə 1-in oxunaqlı mətni (`node scripts/export-unit1-docs.cjs` yaradır)
- `docs/BirTalk_Ders_1_Yekun.md` — Dərs 1-in təsdiqlənmiş mətni

---

## 0. Layihə və istifadəçi

- **BilTalk**: Azərbaycan dilində danışanlara ingilis dili öyrədən mobil tətbiq. A1, “CEFR A1 təsvirlərinə əsaslanır” — “CEFR sertifikatlı” deyilmir. Auditoriya **böyüklərdir** (kurs, iş, kafe, küçə — “sinifdə uşaq” yox).
- Kurs planı: A1 10 bölmə, A2 14, B1 18, B2 20. Hazırdır: **Bölmə 1–4** (`src/data/lesson1Design.ts`, `src/data/unit1..unit4/`).
- Repo `Mahammad1907/Lingua-app`, iş branch-i **`claude/lesson1-new-screens`** (bütün iş yalnız bura gedir).
- Stack: Expo, React Native, expo-router, zustand (AsyncStorage), expo-speech, expo-image, react-native-svg, reanimated, Nunito şrifti.
- İstifadəçi tək işləyir (müəllim, ana dilli yoxlayıcı, test edən adam yoxdur). Windows 10 PowerShell, iPhone (Expo Go), evdə Android telefon.
- **SDK:** istifadəçinin kompüterində yerli `sdk-58` branch-i var (iPhone Expo Go yalnız SDK 58 açır). O, işi belə gətirir: `git fetch origin` → `git merge origin/claude/lesson1-new-screens` → `npx expo start -c` (və ya `npx.cmd expo start -c --go`). Git “Unlink of file … (y/n)” → `n`, Metro-nu dayandır, yenidən.
- EAS hesabı `mahammad_07`, layihə `@mahammad_07/lingua-app`; `.env` EAS `preview` mühitində. Apple Developer hesabı yoxdur.

## 1. İstifadəçi ilə iş qaydası

1. **Azərbaycanca, qısa** yaz (telefondan oxuyur). Siyahı və aydın addımlar.
2. **Əvvəl nə edəcəyini de, “başla” deyəndən sonra başla.** Sual verəndə yalnız cavab ver, heç nəyi dəyişmə. Tək “Tamam / Yaxşı / Bəli” başlamaq əmri deyil. “Düzəlt”, “et”, “başla” — əmrdir.
3. İstifadəçi səhvləri bir-bir göndərir: “bitdi / hamısını et” deyənə qədər **yalnız nömrələyib qeyd et**, sonra hamısını birlikdə et. “Hələlik bunu et” — o bəndi dərhal.
4. **Qənaət (limit):** lazım olmayan faylı oxuma, şəkil render etmə, istənməyən ekran görüntüsünə baxma.
5. **Dürüstlük:** “edildi” deməzdən əvvəl kodda həqiqətən yoxla; nəyi yoxladığını və nəyi yoxlamadığını ayrıca de. **Telefonda yoxlanmayanı “yoxlandı” demə** — kod yoxlaması ≠ cihaz yoxlaması. Keçmişdə “edildi” yazılıb edilməyən bəndlər olub, istifadəçi bundan çox narazıdır.
6. İşin sonunda **hansı ekranlara baxacağını** siyahı ilə ver və yeniləmə əmrlərini yaz.
7. **Yeni ekran növü və ya böyük dizayn dəyişikliyi — əvvəlcə maket**, təsdiqdən sonra kod. Hər bölmə xəritəsində ən azı bir “Yeni ekran ideyası” olur.
8. Böyük məzmun işindən sonra **mətni yazmayan müstəqil yoxlayıcı** oxusun; hesabat süzülmədən göstərilsin.
9. İstifadəçinin qərarı olmadan təsdiqlənmiş şeyi dəyişmə. Dərs 1 dəyişsə — həm kodda, həm `docs/BirTalk_Ders_1_Yekun.md`-də.
10. **`package.json`, `package-lock.json`, SDK fayllarına icazəsiz toxunma.** Paket lazımdırsa əvvəl soruş; quraşdırma `npx expo install <paket>` ilə. `ios/`, `android/` əllə yaradılmır. `npm run reset-project` heç vaxt işlədilmir.
11. İstifadəçinin e-poçtu heç yerə yazılmır. Commit sonunda sessiyanın verdiyi attribution sətirləri.
12. Yeni qərar → bu fayla (müvafiq bölməyə + §7 tarixçəyə bir sətir).
13. **Kodu oxumadan vacib işdə özbaşına qərar vermə** (2 Dek 2026, istifadəçi). Mövcud ekran, element və ya məntiqə toxunan iş (o cümlədən maket) əvvəlcə həmin kodu oxuyaraq qurulur: ikon, rəng, ölçü, mətn və davranış yalnız koddan götürülür, göz qərarı çəkilmir/yazılmır. Koddan götürülə bilməyən hər şey təhvildə açıq deyilir (“təxminidir”). (Səbəb: bacarıq maketində ikonlar `HomeIcon`/`Icons`-dan götürülmədən təxmini çəkilmişdi.)
14. **Dizayn dondurulub** (2 Dek 2026, istifadəçi). §4 və §14a-da təsvir olunan ekranlar təsdiqlidir. Onlar yalnız belə dəyişir: (a) istifadəçi dəyişikliyi siyahı ilə istəyir, və ya (b) Claude dəyişiklik təklif edir — nə, niyə, əvvəl/sonra — və istifadəçi “başla” deyir. Təsdiqlənmiş qərarı geri qaytarmaq təklif olunanda köhnə qərarın tarixi və səbəbi xatırladılır (§7). Kiçik səhv düzəlişi (kəsilən yazı, yanlış rəng) dizayn dəyişikliyi sayılmır.
15. **Telefonda yoxlama qaydası** (2 Dek 2026). Ekrana, dizayna və ya dərs quruluşuna toxunan hər işin sonunda Claude “Telefonda yoxlanmalı” siyahısı verir və §9-a əlavə edir. İstifadəçi iPhone (Expo Go) və Android-də dərs menyusu (⚙) → **Ekran yoxlaması**nı işlədir, sığmayan ekranların siyahısını çata göndərir; yoxlanan bənd §9-dan silinir. Telefonda yoxlanmayan heç nə “yoxlandı” adlanmır.

## 2. Dərs məzmunu

> **⚠ HƏMİŞƏ YADDA SAXLA — YENİ SÖZLƏR NECƏ ÖYRƏDİLİR (Bölmə 5-dən etibarən)** (3 Dek 2026, istifadəçi: “hər sözü söz kartı ilə göstərmək mənasızdır”).
> 1. **Hər yeni söz “Lüğətim”ə düşür** — necə öyrədilməsindən asılı olmayaraq.
> 2. **“Yeni söz” kartı yalnız bəzi sözlərə:** dərsin əsas ifadələri (ayrıca öyrətməyə dəyən, dərsin özəyi olan). Dərsdə adətən 2–4 belə kart; hər yeni söz üçün kart **yazılmır**.
> 3. **Qalan yeni sözlər dərsin içində vurğulanır:** tapşırıq cümləsində **ilk görünəndə** bənövşəyi + alt xətt + kiçik “yeni” nişanı; toxunanda mənası və səsi açılır.
> 4. **`check-taught`** vurğunu öyrətmə sayır — yalnız sözün **ilk** görünüşü vurğulanıbsa və mənası yazılıbsa. Yoxlama zəiflədilmir.
> 5. **Bölmə 1–4 olduğu kimi qalır** (hər söz kartla); bu qayda yalnız yeni yazılan bölmələrə aiddir.
> Vəziyyət: qayda qəbul edilib; vurğunun maketi və kodu hələ edilməyib (§9).

> **⚠ HƏMİŞƏ YADDA SAXLA — TƏKRAR HOVUZU (`pool`)** (28 Nov 2026, istifadəçi): dərs təkrar keçiləndə eyni suallar gəlməməlidir.
> - **Bölmə 5-dən başlayaraq hər yeni dərsə `pool` yazılır** — 3–4 əlavə tapşırıq (eyni bacarıq, başqa vəziyyət), dərsin özü ilə birlikdə.
> - **Sonra Bölmə 1–4-ə də `pool` yazılacaq** (geriyə dönüb, ayrıca iş kimi — §9).
> - İndi işləyən: dərs bir dəfə bitəndən sonra təkrar keçiddə tapşırıqların təxminən yarısı ikinci versiyada (`review`) gəlir; seçim variantlarının sırası hər dəfə qarışır (şəkil nöqtələri və xəritə istisna); imtahan dəyişmir (`DesignLesson.tsx` → `swapped`, `shuffleOptions`).

1. **Öyrədilmədən soruşma (ən vacib).** Heç bir tapşırıq (seçim, səs, nümunə, qəbul siyahısı, izah, ipucu) əvvəl öyrədilməmiş ingilis sözünü göstərmir. Qeyddə keçən söz öyrədilmiş sayılmır. İfadə öz kartından əvvəl heç yerdə görünmür. (`check-taught`)
2. **Bir kartda bir ifadə**; yalnız eyni mənalı qısa cütlər birlikdə (Hello/Hi, Goodbye/Bye, Thank you/Thanks).
3. **Yeni söz kartında söz-söz izah** — həmişə: ifadədəki hər yeni söz ayrıca izah olunur; yeni sözlər rənglə, bilinənlər adi rəngdə; çətin səs (th, w) üçün qısa qeyd.
4. **Qısa formalar** (I'm, he's, what's …) ilk gəldiyi yerdə öyrədilir: ayrıca “Qısa forma” kartı və ya söz kartında `shortForm` bloku (səsli “What is → What's”), termin işlənmir.
5. **Müəllim izahı** (`type: 'explain'`): qayda olan yeni söz kartından sonra, tapşırıqlardan əvvəl; çətin mövzuda iki izah kartı, aralarında qısa tapşırıq. Hər izah avtomatik “Qaydalar” tabına düşür (`src/data/rules.ts`, `RULE_META` — sual formasında ad + ingilis nümunəsi).
6. **Hissə 8–12 ekran** (26 Noy 2026, istifadəçi: dərs uzun olmasın, amma heç nə çıxarılmasın). **Bölmə 1 bölünmür** (27 Noy 2026, istifadəçi): 8 dərsi bütövdür (13–14 ekran, `…_2` hissəsi yoxdur, 8–12 qaydası ona aid deyil); hissələr yalnız Bölmə 2-dən başlayır. 12 ekrandan uzun dərs (Bölmə 2–4) xəritədə eyni dairənin içində hissələrə bölünür (`number` + `part`, id `…_2`); qısa qalan hissəyə mövzuya uyğun yeni tapşırıq yazılır. Uzunluq dəyişir, ard-arda üç hissə eyni olmur. Yoxlama: `check-lesson-length`. Bölmə söhbəti (8) və imtahan öz uzunluğunda. `lesson.pool` (təkrara keçən tapşırıq) mexanizmi var; 2 Dek-dən B2 D3, D7, B3 D2, B4 D2-də doludur (§2.7).
7. **Xəritədə hər bölmə sabit 8 dərs**; çox material → dərs 2–3 hissəyə bölünür. **Bir dərsdə ən çox 3 hissə** (2 Dek 2026, istifadəçi); 4-cü addım **Bacarıq yoxlaması**dır (§2a). 4–5 hissəli dərslər (B2 D3, D7; B3 D2, D3; B4 D2) 3 hissəyə salındı (`src/data/regroup.ts`, `unitN/regrouped.ts`): kart sırası eyni, yalnız hissə sərhədləri dəyişdi; artıq gələn tapşırıqlar `pool`-a keçdi (heç nə silinmədi). Yoxlama: `check-lesson-length` (ən çox 3 hissə, izah kartı bir yerdə). Hər bölmənin sonunda **bölmə imtahanı**: Kömək yoxdur, keçid **≥70%**; keçilməyincə növbəti bölmə açılmır.
8. **Müxtəliflik:** eyni ekran növü dalbadal gəlmir (bir söhbətin növbələri istisna); iki dərs eyni 3 ekranla bitmir; açılış və məkan dəyişir. Hibrid: 12 noyabr ekranları + sonradan əlavə olunanlar, hər dərsdə hər iki qrupdan. Yeni ekran növləri yaradıla bilər (maketlə).
9. **Seçimdə 3 variant**; yanlışlar Azərbaycanlı öyrənənin real səhvlərindən; iki düzgün cavab olmaz.
10. **İpucu** hər tapşırıqda: bir cümlə, yol göstərir, cavabı (yarısını da) açmır, vəziyyətə uyğundur, Təkrarın yeni vəziyyətinə görə ayrıca yazılır, ekranda olmayandan danışmır. Toxun-yerləşdir ekranlarında (Kim nə dedi?, Cavab cütü, Söhbəti sırala) Kömək yoxdur.
11. **İzah** (`IZAH_STANDARTI.md`): 4 sətir — Uyğun / Səbəb / Qayda / Nümunə; yalnız ekrandakı iki formadan danış; “həmişə”, termin, IPA yoxdur.
12. **Səhvlər dərsin sonunda** yeni vəziyyətdə, eyni bacarıqla təkrar gəlir; sonsuz dövr yoxdur. **İki dəfə səhv** (ilk cəhd + dərsin sonundakı təkrar) edilən tapşırıq növbəti dərslərin **əvvəlində** “Keçən dərsdə səhv etmişdin” başlığı ilə gəlir (28 Nov 2026): ən çoxu 2 tapşırıq, hər dəfə o biri versiyada, düz cavabla siyahıdan çıxır, ən çoxu 3 dərs; imtahanda gəlmir; dərsin balına, təkrarına, cədvəlinə qarışmır (`src/store/carryStore.ts`). Keç / texniki problem / qiymətləndirilməyən cavab “Yoxlanmadı” qalır. Qəbul edilmiş kiçik yazı fərqi səhv deyil (düzəlişi göstərilir).
13. Nümunə əvvəlcədən yalnız Dərs 1–2-də görünür; sonra yalnız Kömək ilə.
14. **Yer tutucular:** öyrənənin görəcəyi mətndə “…” qalmır — `[ad]`, `[soyad]`, `[ölkə]`, `[şəhər]`, `[millət]`, `[yaş]`, `[dil]`, `[nömrə]`; mümkünsə konkret nümunə. Boşluq `______`. İcazəli: `Twelve…`, `L… A… N…`. (`check-placeholders`)
15. **Personajlar** (`src/config/characters.ts`, adlar hələ boşdur): maskot `{M}` (boş olanda “Dostun”), qız `{G}`, oğlan `{B}`, **xarici dost `{F}`** (qadın, ABŞ-dan, ingiliscə danışır; Bölmə 4-dən). Birdəfəlik xaricilər adsız “Yeni tanış”. Dördüncü adlı personaj yoxdur. Dostun adını bilirsən — ad soruşan “yeni tanış”dır. Adlar lüğət sözü deyil, vurğulanmır. Öyrənənin öz adı istənilən ad ola bilər; rol verilibsə o ad qorunur.
16. Maskot adı yalnız `src/utils/mascot.ts` → `MASCOT_NAME` (BirFox müvəqqəti; `check-mascot-name`). Tətbiq adı “BilTalk” da müvəqqətidir — mərkəzdən dəyişdirilə bilən olmalıdır.
17. **“Azeri” sözü qadağandır** — yalnız “Azerbaijani”.
18. Başlıq, tərcümə və ingilis cümləsi eyni zamandadır; “edə bilirəm” cümlələri həqiqətən edilən işi deyir.
19. **Vəziyyət ekrana uyğun olmalıdır** (G8): üz-üzə görüş / göstərmək / zəng → danışmaq; mesaj / çat / e-poçt → yazmaq; cavab real həyatda belə deyilir/yazılır; təlimat düz cavablardan birini kənarda qoymur. Bütün qaydalar: `MENTIQ_YOXLAMASI.md` (L1–L21). **Mesaj yazmaq tapşırığı (İki mesaj yaz) həmişə söhbət tipindədir** — `thread` (çat, qarşı tərəfin cavabı); forma/vərəq tapşırıqları istisnadır (28 Nov 2026, `check-message-chat`).
20. **İngilis təbiiliyi** (18 Nov, bütün yeni mətnə): sadə, yayğın dərslik forması; idiom/sabit birləşmə real işləndiyi yoxlanmadan girmir; hər bölmədən sonra ayrıca təbiilik yoxlayıcısı; B1–B2 real mətnə əsaslanır; “Şikayət et” düzəliş kanalıdır; bölmə təhvilində “ana dilli yoxlamasından keçməyib” yazılır.
21. **Dərslik qərarları (A1):** ad — “What's your name?”; “Nice to meet you.” adlardan sonra; “Excuse me” yalnız diqqət çəkmək / yad adam-işçi; anlamayanda “Sorry?”, “Say that again, please.”, “More slowly, please.”, “I don't understand.”; “I'm good / I'm fine, thanks. And you?”; “I'm not great.”; Mr. / Ms. nöqtə ilə. “Yes, I'm.” / “Yes, she's.” qəbul olunmur.

## 2a. Bacarıq sistemi (2 Dek 2026, istifadəçi — Duolingo-ya bənzəməsin, ulduz yoxdur)

- **4 bacarıq:** Dinləmə, Danışıq, Oxu, Yazı. Dərs dairəsinin ətrafındakı halqa 4 hissəyə bölünür (saat əqrəbi ilə: Dinləmə sağ yuxarıdan), hər hissə o bacarığın nəticəsi qədər dolur; rəng həmişəki firuzəyi-yaşıl (#2BA68C).
- **Tapşırıq → bacarıq** (`skillOf`, `src/utils/skills.ts`): voice → Danışıq (Dinlə və təkrarla da); “Hərfləri tut”/“Kodu yığ” → Dinləmə; yazılan söz, söz daşları, forma → Yazı; səsli seçim/sürüklə/profil → Dinləmə; səssiz seçim və Uyğunlaşdır → Oxu.
- **Səviyyələr:** Öyrənilir → **Bacarır** (bütün hissələr bitdi) → **Möhkəm** (Bacarıq yoxlaması ≥70%).
- **Bacarıq yoxlaması:** dərsin 4-cü addımı, əvvəldən açıqdır — istəyən hissələri keçmədən edə bilər; keçsə hissələr də bitmiş sayılır. Hər bacarıqdan 2 sual (ən çox 8), hissələrdən və `pool`-dan; əvvəlki səhvlər öndə; ard-arda eyni dəst gəlmir (keçən dəfəki tapşırıq o biri versiyada); Kömək yoxdur; hər bacarıq ayrıca hesablanır.
- **Yaddaşın solması:** 7 gün təkrar olunmayan bacarıq solmağa başlayır (21 gündə yarıya, ən azı qazanılanın 40%-i qalır); qazanılanın 80%-dən aşağı düşəndə Gündəlik təkrara düşür.
- **“Bacarıram”** (CEFR can-do): hər dərsə bir cümlə və kart üçün qısa forma (`src/data/canDo.ts`). Bölmə sonu (hesabat üslubu): “Bölmə tamamlandı”, 4 bacarıq zolağı (“Bacarıqların”), 8 dərs kartı 2 sütunda (ikon + qısa forma; Möhkəm ✓, Bacarır açıq rəngli + “Möhkəmləndir ›” → Bacarıq yoxlaması), sertifikat kartı (bölmə + tarix) və “Paylaş”. **Səviyyə yazısı heç yerdə yoxdur** (2 Dek 2026, istifadəçi: A1.1/A1.2 rəsmi CEFR bölgüsü deyil, ölçülmür); yalnız mövcud “EN · A1” kurs seçimi qalır. “CEFR sertifikatlı” deyilmir.
- **Vəziyyət (2 Dek):** məntiq + `check-skills` hazırdır; **ekranlar (halqa, Bacarıq yoxlaması, bölmə sonu) maket təsdiqindən sonra** yazılacaq. Maket: Claude artifaktı “BilTalk — Bacarıq sistemi maketləri”.

## 3. Tələffüz və səs

1. Səs hər yerdə **en-US**. Oxunuş Azərbaycan hərfləri ilə, Amerika tələffüzü, fonetik işarə yoxdur (“hau ar yu?”, “sari”); /æ/ = “ə”; **th** qalın narıncı, oxunuş sətri bənövşəyi (25 Nov: istifadəçi köhnə kartı geri istədi). IPA yalnız `pronunciation` sahəsində (söz pəncərəsi, Lüğətim).
2. **Sürət düyməsi** (1x → 0.75x → 0.5x → 1.25x) ekrandakı bütün normal səs düymələrinə aiddir; **hər yeni ekran 1x-dən başlayır** (28 Nov 2026); basanda dərhal yeni sürətlə yenidən oxuyur; 0.5x-də sözlər arası fasilə. Qəsdən yavaş düymələr öz sürətindədir.
3. **Səs tanıma:** telefonun öz tanıması (`expo-speech-recognition`) əsasdır. Expo Go-da işləmir → səsli cavablar “Yoxlanmadı” — normaldır. Sınaq Android development build ilə. Azure qurulmayıb, hələlik lazım deyil; pullu bulud variantı sonra.
4. Mikrofon: basılı saxla və danış (bir toxunuşla da işləyir), buraxanda bir dəfə göndərilir; texniki problem/səssizlik cəza deyil.
5. Hazır cümləni oxumaq müstəqil cavab sübutu deyil; mətni göstərmək (“Səsi başa düşmürəm”) həmin tapşırığın dinləmə sübutunu silir, ürək almır.

## 4. Ekran dizaynı

**4.1 Vacib qaydalar (G6–G7)**
1. **İrəli aparan düymələr** (“Davam et”, “Başa düşdüm”, “Yoxla”) və **yuxarıdakı irəliləyiş barı** — isti narıncı qradiyent `d.actionLight → d.action` (#F97316 → #EA580C, 25 Nov), bütün ekranlarda. **Cavab yoxlanandan sonrakı düymə:** düz — yaşıl, səhv — qırmızı.
2. **Dinləmə ikonu hər yerdə ▶**, bənövşəyi dairə: `SoundButton` / `SoundIcon` (`TaskScreens.tsx`); səsli mesaj kartının ▶-i də eyni rəngdə.
3. **Bir ekranda dəyişən ortaq element bütün ekranlarda dəyişir.** Ortaqlar: Header; ekran nişanı `KindChip` (“DƏRS 1 · YAZI / DİNLƏMƏ / DANIŞIQ / SEÇİM / YENİ SÖZ / MÜƏLLİM İZAHI …”); başlıq və tapşırıq cümləsi; kartlar (ağ, yumşaq `shadow`); səs düyməsi; Kömək; `ChoiceOption`, `Field`; köməkçi yazılar (`Capsule`); əsas düymə.
4. **Dərs ekranı sürüşmür** — iPhone və Android-də eyni (29 Nov 2026, sadə sistem): kart **təbii hündürlüyündə** ölçülür (heç nə onu dartmır); sığmayanda (1) şəkillər kiçilir (`fit.ts`, ArtFit, əvvəlcə ən az `ART_MID` 0.6), (2) yığcam sətirlər/boşluqlar — kartda bir dəfə, (3) şəkillər daha da kiçilir (ən az `ART_MIN` 0.4), (4) yenə sığmırsa yalnız onda sürüşmə (2 Dek 2026). **Bütöv kartı `scale` ilə kiçiltmək yoxdur.** Boş yer qalanda iş sahəsi (və ya öyrənmə kartı) ortaya düşür. Qısa Yeni söz/Öyrən kartında yalnız ifadə, ikonlar və əsas mətn böyüyür (ən çox 1.25×), en dəyişmir. Yeni kart ölçülənə qədər görünmür, ~120 ms-dən sonra hər halda görünür. Daşlar ekranı ekranı özü doldurur. **Klaviatura açıq olanda** heç nə kiçilmir (aydın oxunsun); səhifə özü aşağı sürüşür ki, yazı sahəsi düymənin düz üstündə görünsün (25 Nov). Hər yeni kart tam ölçüdən başlayır.

**4.2 Ümumi görünüş**
5. **Dizayn sistemi (25 Nov):** fon `#F6F7FB`; rol rəngləri — narıncı: bar + irəli düymələr; bənövşəyi (`#5B21B6`/`#6D28D9`): seçim, ▶, sürət, Kömək, fokus, mikrofon, başlıqdakı vurğu sözləri (başlığın birinci sözü tünd, qalanı bənövşəyi — `accentTitle`); yaşıl/qırmızı yalnız yoxlamadan sonra. Tapşırıq cümləsi çərçivəsiz, boz-göy (`d.slate`) alt başlıqdır (köhnə bənövşəyi sol xətli qutu yoxdur). Nunito. **Solğun mətn yoxdur:** mətn rəngləri ≥4.5:1 (`orangeText #A84A08`, `greenText #0F6E2A`, `redText #B42318`); narıncı/yaşıl dolğu yalnız fon və böyük düymə üçün.
6. Səs düymələrində yazı yoxdur, yalnız ikon.
7. **Yeni söz kartı** (25 Nov, son): yuxarıdakı ifadə kartı **köhnə təsdiqlənmiş görünüşdədir** — qalın bənövşəyi çərçivə, böyük ifadə (qısa cütlər bir sətirdə: “Hello! · Hi!”), bənövşəyi oxunuş + narıncı th, ▶ və yanında sürət düyməsi (tısbağa yoxdur; Öyrən kartında da eyni); altda yeni 4 sətirli kart (kvadrat ikonlar, boz etiketlər, alt qeyd zolağı) və söz-söz seqment düyməsi (çoxsözlü ifadədə sözlər, “·” ilə bir neçə ifadədə hər ifadə öz mənası ilə); kartlar yuxarıdan başlayır (ortaya yaymaq avto-kiçiltməni pozurdu); **adi ölçüdə geniş** sətirlər (böyük ikon, etiket, boşluq) — yalnız kart sığmayanda yığcam sətirlərə keçir, sonra lazım olsa kiçilir (Yeni söz və Öyrən, bütün dərslər); söz-söz sözləri ifadədəki kimi yazılır (I'm, OK); sürüşmür.
7a. **Öyrən kartı = Yeni söz kartı** (27 Nov): eyni ağ kart, ▶ | sürət kapsulu, altda Mənası · Qısa forma · Quruluşu · Nümunə · bir məsləhət. Köhnə maskotlu bənövşəyi banner silindi (kodda da yoxdur). Qısa forma Öyrən kartında `shortForm` ilə göstərilir.
8. **Müəllim izahı ekranı** (24 Nov dizaynı): `KindChip` “MÜƏLLİM İZAHI” + böyük başlıq; maskot balonu (ingilis formaları bənövşəyi); formalar yan-yana kartlarda (etiket, ▶, izah); istəyə görə Səmimi…Rəsmi şkalası; ağ izah kartı; altına girən “Diqqət:” qutusu; narıncı “Başa düşdüm →”.
9. **Mesajlaşma ekranı** (`ChatThread`, 24 Nov; 25 Nov: yaşıl onlayn nöqtəsi yoxdur; sahədə bənövşəyi ↑ — balon yerinə “oturur”, tanış “...” yazır; tanışın reaksiyası **yalnız Yoxla-dan sonra, düz cavabda** — Dərs 1-də yalnız emoji, sonrakı dərslərdə yalnız öyrədilmiş sözlər (`chat.reply`, `check-taught` yoxlayır); Yoxla-dan sonra öz balonunun yanında ▶). **“İki mesajı özün yaz” çat xətti** (`ChatTimeline.tsx`, `thread` sahəsi): hər mesaja vaxt pill-i, qırıq xətli gözləmə balonu, ↑ ilə göndər, ✎ ilə düzəlt, hamısı göndəriləndə Yoxla açılır. Köhnə: başlıqda avatar + yaşıl nöqtə, ad, “Onlayn”, Kömək; “Bu gün”; qarşı tərəfin mesajları saatla (sözsüz mesaj — 👋 🔑 📄 🎤 📷 — səslənmir); sənin balonun yalnız yazanda görünür, cavab bir yerdə (altdakı sahə); saat və ✓ yalnız Yoxla-dan sonra.
10a. **Səs kartı** (`AudioPanel`, 25 Nov, dinləmə və danışıq ekranlarında eyni): avatar, başlıq + alt yazı, müddət; ▶/⏸, **Glow Line** (`GlowLine.tsx` — soldan sağa dolmur; dayanıqda nazik xətt, oxuyanda ortası bənövşəyi→narıncı parıltı ilə dalğalanır, dalğa sürətə uyğun yavaşlayır), sürət pill-i. Tısbağa və ayırıcı xətt yoxdur. Danışıq ekranında qarşı tərəfin cümləsi bu kartın başlığıdır (toxunulan sözlər nöqtəli xətlə).
10b. **Danışıq ekranı** (25 Nov): səs kartının altında sıra — solda ağ “Nümunə: Hi! ▶” pill-i (yalnız Dərs 1–2 və ya Kömək ilə), sağda Kömək; ortada mikrofon: dayanıqda bənövşəyi dairə + halqalar + “Basılı saxla və danış”; danışarkən **yalnız AI Voice Orb** görünür — 1.3 dəfə böyüyür, kənara yayılan parıltı qatları ilə “dağılır”, səs ucaldıqca daha çox böyüyür; (ikon və yazı yox, `VoiceOrb.tsx`); orbun öz qısa səsləri var (`assets/sounds/orb-start.wav`, `orb-send.wav`, BilTalk üçün yaradılıb); **susanda cavab özü göndərilir** (Expo Go: mikrofon səviyyəsi ~1.3 s sakit; telefonun tanıması: özü bitir), basılı saxla-burax da işləyir; altda “İndi danışa bilmirəm” (köhnə “Keç” yerinə). Çat, danışıq, dinləmə ekranlarında şəkil/ŞƏKİL işarəsi göstərilmir (§5.3).
10. **Dinlə və anla:** “DƏRS 1 · DİNLƏMƏ”, başlıq, tapşırıq; səsli mesaj kartı (avatar, danışanın adı, “Səsli mesaj”, müddət, ▶, dalğa, sürət); sağda Kömək; dairəvi seçimlər; “İndi dinləyə bilmirəm”; narıncı Yoxla.
11a. **Nəticə paneli** (`ResultPanel`, 25 Nov): ağ alt panel (28px künc, tutacaq — toxunanda kiçilir), arxa fon tutqun, yaysız sakit sürüşür; ikon + başlıq + ⚑ bir sırada; XP yoxdur. Səhv: ❗ “Bir daha baxaq”, qırmızımtıl kart — çox hissəlidə hər hissə ✓/✕ sətri (öz cavabın üstüxətli → ▶ düz cavab), təkdə “UYĞUN CAVAB”: bir sətirdə ✕ ~~sənin cavabın~~ → ▶ çiplər; ▶ yalnız lüğətdə ingiliscə söz olan ifadəyə (Azərbaycanca variant səslənmir), dinləmədə “TƏLƏFFÜZÜ DİNLƏ” dinlənən səsi verir; “Qaydaya bax” | “Mənə başa sal” yan-yana; qırmızı qradiyent düymə. Düz: ✓ “Əla!” (Kömək işlənibsə “Düzgündür” + “Köməklə”), ingiliscə cavab varsa nanə rəngli “TƏLƏFFÜZÜ DİNLƏ” ▶ çipləri; yaşıl qradiyent (#16A34A→#15803D — ağ yazı oxunsun). Neytral “Yoxlanmadı” boz ikonla. Saxlanıb: yazı düzəlişi, mənası, “Təkrarla”, danışıqda “Yenidən cəhd et”.
11. Səhv cavab: qırmızı (bir dəfə vurğu, sonra sabit) — texniki/qeyri-müəyyən cavaba səhv effekti yoxdur; düz — yaşıl. “Mənə başa sal” overlay-də açılır, əsas ekranı uzatmır, yalnız X ilə bağlanır. Xəta bildirmə — bayraq ikonu (yalnız telefonda saxlanır).
12. Sözə toxunanda mənası çıxır və səslənir; yerləşdirilmiş sözə toxunanda geri qayıdır. Sözlər ilk öyrədildiyi kartda “Lüğətim”ə təkrarsız düşür.
13. Animasiyalar 300–600 ms, kiçik; Reduce Motion; ekran silkələnmir; kart nömrələri görünmür. **Canlı toxunuşlar (25 Nov):** yüngül titrəmə — seçim, ▶, sürət, Kömək/kapsullar, ↑; orta — mikrofon; uğur/xəta — Yoxla nəticəsi. Bar yay kimi dolur; yeni addım 8px aşağıdan çıxır; ▶ basanda 0.94; seçim kartı 0.98→1; Müəllim izahında ifadə kartı toxunanda böyüyür, lavanda parlayır, kiçik Glow Line; şkala nişanları yerinə sürüşür.
14a. **Ana səhifə (25 Nov dizaynı):** fon #F6F7FB; üst sətir — BilTalk (`APP_NAME`), `EN · A1` pill, statistika / ⚡ seriya / ★ xal ağ pill-ləri; **yapışqan bölmə başlığı** (BÖLMƏ n, ad, % halqası; maskot yoxdur — 2 Dek) ekrandakı bölməyə görə dəyişir, bölmələr arası başlıqlar yoxdur; tünd qradiyentli “Gündəlik təkrar” (#1E1B4B→#3B1E7A) narıncı “Başla” ilə; **hər bölmənin öz rəngi** (20 Nov qərarı, 25 Nov bərpa); **ada su kimi dolur** — bölmənin faizi qədər aşağıdan yuxarı, dalğalı səthlə, açıqdan xeyli tünd rəngə, bitəndə tam tünd (suyun altındakı yazılar ağ); dairələr maket kimi ağ haşiyəli, dolğusu faizlə açıqdan tünd bölmə rənginə (≥50% ağ ikon); dairə ətrafında **faiz halqası hər bölmədə eyni firuzəyi-yaşıl** (#2BA68C), doldaqca yüngül parıldayır; yol **rəngsiz** qırıq xətlər (yumşaq əyri), dərsin faizi qədər növbəti dairəyə doğru işıqlanır; yapışqan başlıqda BÖLMƏ n və halqa da bölmə rəngində; dərslər — duotone vektor ikonlu dairələr (`LessonIcon.tsx`, xəritə `ICONS` ApprovedHome-da; emoji yoxdur), nöqtəli yol dairənin aşağısından çıxıb növbətiyə yuxarıdan girir (yazılara toxunmur), yanında ad + % (hissəlidə “· 2 hissə”), kart və nömrə yoxdur; **bütün bölmə bir ekrana sığır** (Gündəlik təkrarın altında); ikonlar dolu, ağ detallı, adlara uyğun (Salam — yellənən əl, Necəsən? — gülümsəyən balon, Üzr — kədərli balon, Başa düşmürəm — baş + ?, Yaş — “18” …); cari dərs (son açılan, yoxsa ilk bitməmiş) böyük narıncı dairə + nəfəs alan halə;  AI zəng kartı yolda; bölmələr arasında **körpü yoxdur**, yalnız böyük qızılı kubok medalyonu (yazı və nöqtə yoxdur, toxunanda imtahan); dərsə toxunanda **alt panel** (ikon, DƏRS n · k HİSSƏ, başlıq, ✕, narıncı bar, hissə kartları — cari ağ/narıncı “Davam →”, digərləri boz/lavanda “Başla”; hissəsiz dərsdə tək narıncı düymə; panel yaysız, sakit sürüşür (0.26 s); söz siyahısı yoxdur; ▶ işlənmir — o, dinləmə ikonudur); düyünlərdə titrəmə + 0.93 yaylanma.
14. **Ana səhifə** (23 Nov): ada xəritəsi (`IslandHome`); hər dərs dairə + ad/% kartı; tünd “Gündəlik təkrar” kartı birinci bölmə başlığının altında; **AI zəng** kartı xəritənin içində 4-cü və 5-ci dərs arasında (“tezliklə”); son dərsdən yol bölmə imtahanının kubokuna, kubok bu bölmə ilə növbətinin arasında; hər bölmənin öz rəngi.
15. **Menyu** (21 Nov): Öyrən · Qaydalar · AI müəllim · Lüğətim · Profil.
16. **Qaydalar tabı:** qayda “Başa düşdüm” basılanda açılır; izahdan sonrakı tapşırıqlar qaydaya bağlıdır (Zəif / Öyrənilir / Möhkəm); səhv panelində “Qaydaya bax”; cədvəllər (Rəqəmlər, Əlifba, Qısa formalar, Nömrə və e-poçt, Ölkə və millət). (`check-rules`)
17. Onboarding (4 Nov təsdiq): ağ-bənövşəyi qarşılama, məqsəd, səviyyə, başlanğıc planı; narıncı kapüşonlu maskot.

## 5. Şəkillər

1. **Şəkillər ən sonda**, bir dəfəyə (B2-yə qədər bölmələr hazırlanandan sonra). İndi hər şəkil yerində narıncı “ŞƏKİL n · təsvir” işarəsi: kartda `scenes`, `src/config/sceneImages.ts` → `SCENE_NOTES`, `docs/SEKIL_SIYAHISI.md`-də sətir (`check-quality` Q5 yoxlayır). Buraxılışdan əvvəl işarələr gizlədilir.
2. Üslub (11 Nov): BilTalk-a məxsus **3D oyuncaq dünyası** (blokvari, yumşaq plastik, isti işıq). Qız — gümüşü həndəsi bob saç, bənövşəyi geyim; oğlan — qəhvəyi saç, narıncı geyim; maskot ayrıdır (narıncı başlıq/plaş, qəhvəyi üz, sarı gözlər). Şəkildə yazı/cavab yoxdur; şəkil cavabı açmır.
3. Hər ekranda şəkil yoxdur: söhbət, dinləmə, səsli cavab, Sözü tamamla, Kim nə dedi ekranlarında avatar/səs kartı var, şəkil yox. Eyni şəkil dalbadal təkrarlanmır; ortaq səhnələr (kafe, ziyafət, qeydiyyat) təkrar istifadə olunur.
4. Şəkil vəziyyətin yerini göstərir (L15); mətn dəyişəndə şəkil də yoxlanır.
5. **Şəkildə yazı yoxdur — yazını kod üstünə qoyur** (28 Noy 2026, istifadəçi: alman və rus kursları da eyni şəkilləri işlətsin). Lövhə, tablo, ekran, vərəq boş çəkilir; şəhər adı, hərf, kod, sətir dildən asılı olaraq tətbiqdə üstə yazılır. **Rəqəmlər istisnadır** (hər dildə eyni), şəkildə qala bilər. Əvvəl çəkilmiş yazılı şəkillər (Bölmə 2 tablo/qapı/parkinq, Bölmə 3 ISTANBUL/TBILISI) hələlik qalır, başqa dil gələndə yazısız versiyası çəkilir.
6. **İş üsulu (28 Noy):** səhnə şəkilləri Gemini-də, personajların referans şəkilləri ilə; promptlar `docs/BOLME<n>_SEKIL_PROMPTLARI.md`-də. Söz kartı ikonları 3×3 şəbəkə ilə bir şəkildə çəkilib kodla kəsilir. Bayraqlar kodla çəkilir (dəqiq). Fayllar `assets/lessons/<bölmə>/<ad>.webp` (səhnə 1200 px, ikon 320 px). Yeni söz kartında şəkil sözün solunda kiçik (64 px) görünür; millət sözlərinə və ifadələrə şəkil qoyulmur.

## 6. Kod xəritəsi və yoxlamalar

| Nə | Harada |
|---|---|
| Dərs axını, ekranın sığması, sürət | `src/components/design/DesignLesson.tsx`, `fit.ts` |
| Tapşırıq ekranları (TeacherView, ChatThread, LearnView/WordView, SoundButton, …) | `src/components/design/TaskScreens.tsx`, `NewTaskScreens.tsx` |
| Ortaq hissələr (Header, AudioPanel, ChoiceOption, Field, Capsule, KindChip, `ds`) | `src/components/design/parts.tsx` |
| Nəticə paneli, “Mənə başa sal”, Kömək | `src/components/design/LessonSheets.tsx` |
| Rənglər | `src/components/design/theme.ts` |
| Tiplər / qiymətləndirmə | `src/data/designLessonTypes.ts` / `src/utils/designLesson.ts`, `packetAnswer.ts` |
| Dərslər | `src/data/lesson1Design.ts`, `src/data/unit1..unit4/`, siyahı `src/data/designLessons.ts` |
| Müəllim izahları / qaydalar | `src/data/explainCards.ts` / `src/data/rules.ts` |
| Ana səhifə | `src/components/home/IslandHome.tsx`, `ApprovedHome.tsx`, `src/utils/homeCourse.ts` |
| İmtahan / təkrar | `src/utils/examResults.ts` / `spacedReview.ts`, `src/store/reviewStore.ts`, `src/data/reviewSession.ts` |
| Personaj adları / maskot adı | `src/config/characters.ts` / `src/utils/mascot.ts` |
| Şəkil yerləri | `src/config/sceneImages.ts` |
| Test girişi (bütün bölmələr açıq) | `src/config/testAccess.ts` → `[1, 2, 3, 4]` (buraxılışdan əvvəl `[]`) |

**Yoxlamalar — hər dəyişiklikdən sonra:**
```
node scripts/check-all.cjs        # hamısı birdən, qısa nəticə
node scripts/dump-tasks.cjs _b3_  # bölmənin bütün tapşırıqları bir siyahıda (insan yoxlaması üçün)
node scripts/export-unit1-docs.cjs  # Bölmə 1 dəyişəndə docs/dersler/
```
`check-all` bu mühitdə: 24 keçir, 4-ü paket olmadığı üçün işləmir (`react-test-renderer`, `zustand` — istifadəçinin kompüterində işləyir), 2 köhnə ekran yoxlaması (`check-chapter-journey`, `check-lesson-voice`) işlədilmir. Tam `tsc` burada işləmir (node_modules yoxdur).

## 7. Qərarlar tarixçəsi (qısa)

| Tarix | Qərar |
|---|---|
| 26–27 Okt | Səhv cavab: qırmızı kənar (bir vurğu, sonra sabit); kiçik yazı fərqi düzəlişlə qəbul; səhvlər dərs sonunda yeni vəziyyətdə; “Səsi başa düşmürəm” |
| 28–30 Okt | Azure sınağı (qurulmadı); maskot adı mərkəzdə `MASCOT_NAME`; Lopuki — namizəd |
| 2 Noy | Dərs ekranları sürüşməsin (ilk dəfə); dinləmə dalğasının yanında insan şəkli yox |
| 3–4 Noy | Qarşılama ekranı və onboarding (ağ-bənövşəyi); tətbiq adı müvəqqəti |
| 11 Noy | 3D oyuncaq dünyası üslubu; lüğətə ilk öyrədildikdə əlavə |
| 12–13 Noy | Yeni vahid dizayn (Dərs 1, sonra Bölmə 1); yeni ekran növləri; ana səhifə — ada; Nunito; hibrid ekranlar; Yeni söz kartı sadə, sürüşmür |
| 14 Noy | İzah standartı; 3 müstəqil yoxlama; Bölmə 2; dərsdə 4–6 vahid; oxunaqlı rənglər |
| 15 Noy | Bölmə 3; şəkillər ən sonda; söz-söz izah; “Azeri” qadağası |
| 18 Noy | Keçid 70%; təkrar sistemi 1/3/7/14 gün; xarici dost `{F}`; təbiilik qaydaları; Supabase, səsləndirmə, şəkillər — sonda |
| 19–20 Noy | Telefonun səs tanıması; SDK 58 (yerli `sdk-58`); Müəllim izahı kartı; qısa formalar; AI zəng — hər bölməyə, ən sonda, real API, 3 dəq/gündə 1 |
| 21 Noy | Bölmə 4; Qaydalar tabı və menyu; “…” qadağası |
| 23 Noy | Ana səhifə: Gündəlik təkrar yuxarıda, AI zəng xəritənin içində, imtahan bölmələr arasında; ekranlar iki platformada eyni və sabit; sürət düyməsi |
| 24 Noy | G6 (narıncı düymə və bar, ▶, cavabdan sonra yaşıl/qırmızı); yeni izah ekranı; G7 (ortaq elementlər, KindChip); G8 (vəziyyət ↔ ekran); mesajlaşma ekranı |
| 25 Noy | Vahid dizayn sistemi: fon #F6F7FB, narıncı qradiyent #F97316→#EA580C (hər yerdə), başlıqda bənövşəyi vurğu, çərçivəsiz tapşırıq cümləsi, Glow Line, AI Voice Orb, “İndi danışa bilmirəm”; sürət dövrü qalır (1x→0.75x→0.5x→1.25x) |
| 25 Noy | Orb: yalnız orb, susanda avto-göndər, öz səsləri; çatda ↑ + “...” + reaksiya yalnız düz cavabda (Dərs 1 emoji, sonra öyrədilmiş sözlər); “İki mesajı özün yaz” çat xətti; titrəmə və mikro-hərəkətlər hər ekranda |
| 25 Noy | “Söhbəti sırala” hibrid: hər söhbət ya cümlə rejimində (balonları sırala), ya söz rejimində (“Söhbəti tamamla” — sətirlər yerində, hər birində bir öyrədilmiş söz boş + 1–2 yanlış söz); kursda növbə ilə (`utils/orderGaps.ts`, dərsin sırası + tapşırığın sırası); vəziyyət yazısı yoxdur |
| 25 Noy | “xarici dost” sözü çıxarıldı: adsız xarici dost hər yerdə “dostun” kimi yazılır (ad seçiləndə adı); Uyğunlaşdır ekranlarında yalnız “Cümləyə toxun, sonra cavabını seç.” / “İfadəyə toxun, sonra mənasını seç.”; cavab xanası sıçramır (yaysız fade) |
| 25 Noy | Yeni söz/Öyrən: adi ölçüdə geniş, yığcam yalnız sığmayanda; lüğət: who's = kimdir |
| 25 Noy | Xəritə: maket görünüşü + su kimi dolan ada, faizlə tündləşən dairələr, eyni firuzəyi halqa (parıltılı), rəngsiz yol irəlilədikcə işıqlanır |
| 25 Noy | Xəritə: yol yazılara toxunmur, bölmə rəngləri + tündləşmə qayıtdı, körpü silindi (yalnız kubok), ikonlar adlara uyğun; Yeni söz kartları tam ölçüdə, söz-söz hərf ölçüsü |
| 25 Noy | `check-compile` əlavə olundu (check-all-un içində): təkrar import, elan olunmadan istifadə, təkrar sahə, sintaksis — tətbiq açılmazdan əvvəl tutulur; unit3 lesson2a təkrarında qatar səhnəsi saxlandı |
| 25 Noy | Düzəlişlər: xəritə bir ekrana, dolu ikonlar, yaysız panellər, hissəsiz dərsdə tək düymə, Yeni söz kartı köhnə çərçivəyə qayıtdı (th narıncı), söz-söz hər ifadəyə, orb böyüyür/yayılır/səsə cavab verir, “Salam verir.” artıq səslənmir |
| 25 Noy | Ana səhifə yeni dizaynı: yapışqan bölmə başlığı, ağ adalar, ikonlu düyünlər, narıncı cari dərs, ağ körpü + kubok, dərs alt paneli |
| 25 Noy | Yeni söz kartının yeni dizaynı (ağ kart, slot pill-ləri, ▶|sürət kapsulu, seqment söz-söz); th rəngi bənövşəyi |
| 25 Noy | Yeni nəticə paneli (ağ alt panel, ✓/✕ sətirləri, TƏLƏFFÜZÜ DİNLƏ, “Əla!”); “Daha çox soruş · tezliklə” yer tutucusu |
| 25 Noy | 4 bölmənin tam məntiq yoxlaması (~780 tapşırıq), `check-situation` L1–L21, `check-quality` Q1–Q6, `check-all`; qeydlər bu fayla yığıldı |
| 25 Noy | Tapşırıq mətnləri qısaldıldı (~140 yer): “Sözlərdən … qur” ekranlarında ən çoxu bir vacib fakt + əmr, uzun mətnlər ən çoxu 2 qısa cümlə. Müvəqqəti personaj adları (`temp`: Leyla, Kənan, Emily) — `{N:G}/{N:B}/{N:F}` əsl adı, yoxdursa müvəqqətini yazır; u4d1_c12 “Dostunu təqdim et” ad verir |
| 25 Noy | Yeni söz kartında təkrar yoxdur: ifadəni sadəcə təkrarlayan Quruluşu və yalnız söz-söz tərcümə olan qeyd gizlənir; sətirlər boş hündürlüyü bölür — altda boş yer qalmır. GlowLine `offset` xəbərdarlıqları düzəldi |
| 25 Noy | Düzəliş paneli tapşırıqdakı adı göstərir (`{NE:B}` — indi müvəqqəti Kənan, sonra personajın adı), Tom yox. Söhbəti tamamla: balon, avatar və söz düymələri böyüdü. Xəritə: dairələr 66/80, ortaya yaxın; su yuxarıdan aşağı, düz kənarla dolur; yolun rəngli zolağı çıxdı, yalnız qırıq xətlər yüngül parıldayır |
| 25 Noy | Yeni söz təsdiqlənmiş şəkilə qaytarıldı: ağ söz kartı, `▶ | sürət` bir kapsulda, sətirlər təbii ölçüdə (dartılma ləğv). Ekran böyüyəndə (klaviatura bağlananda) kart yenidən tam ölçüdən ölçülür |
| 25 Noy | “Hansı söz çatmır?” (choice + gap) yeni dizayn: cümlə ortada iri, boşluq bənövşəyi çərçivəli kapsul, altında Dinlə (yalnız yoxlamadan sonra) · Kömək, seçimlər aşağıda iri ağ kapsullar; avatar/balon yoxdur |
| 25 Noy | Tapşırıq mətni 20/27, tünd. “Dinlə və yaz” ekranlarında yalnız əmr (“Eşitdiyini yaz.” və s.) — vəziyyəti audio panel göstərir; check-situation L6/L16 bu ekranlara tətbiq olunmur. Səs mətnində danışan adı (“{F}: …”) silindi + oxunmaması üçün qoruma. “Ailə ağacı” tapşırıqları və ekranı tam çıxarıldı (u4d2a/u4d2b/u4d3/u4x); Dərs 3-də c13 c12-dən əvvələ keçdi |
| 25 Noy | İki tərəfli ölçü: qısa Yeni söz / Öyrən kartı bütöv böyüyür (ən çox 1.25×) ki, ekranı doldursun; uzun kart əvvəlki kimi kiçilir. Qısa forma sətrini təkrarlayan qeyd gizlənir |
| 26 Noy | Sınaq: “Şəkil göndərdi” — `photo` (PhotoCard, kodla çəkilmiş foto, soruşulan adamda narıncı “?”). İlk dəfə u4d4_c05 (+təkrar): mətn yalnız “Sözlərdən sual qur.” Bəyənilsə, digər “şəkildə … var” tapşırıqlarına yayılacaq |
| 26 Noy | Foto kartı: kodla çəkilmiş adamlar ləğv (istifadəçi bəyənmədi) — şəkil yeri boş çərçivə “Şəkil burada olacaq”; `photo: { from, who?, shows }` (`shows` gələcək şəkil üçün). Tətbiq: u4d3_c05, u4d4_c05, u4d6_c11, u4d7_c07, u4x_c06 (+təkrarlar); mətn: bir qısa fakt + əmr. check-situation: foto kartlı tapşırıq “kimə yazırsan” sualından azaddır |
| 26 Noy | Qısaltma (pool) geri qaytarıldı — istifadəçi heç nə çıxarılmasın dedi. Bölmə 1–4-də 12 ekrandan uzun 32 dərs ikiyə bölündü (67 dərs/hissə, hamısı 8–12 ekran); heç bir kart/söz itmədi (skriptlə yoxlandı), ~100 yeni mövzuya uyğun tapşırıq + 32 giriş kartı. Orderlər yenidən nömrələndi; modules.ts, ana səhifə (Bölmə 1 də number ilə qruplaşır), hissə sıra şəkilçisi (`ordinal`) |
| 26 Noy | Kənar (Gemini) yoxlamanın doğru tapıntıları düzəldi: hissələrdə köhnə “bu dərsin əvvəli/ilk kartı” ipucları → “1-ci hissədə…”; öz hissəsində məşq olunmayan sözlər məşqə salındı (And you?, oh, seventeen, fifty/sixty, grandfather); mətn düzəlişləri. Yeni `check-parts`: (A) sonrakı hissədə köhnə işarə olmasın, (B) hər söz kartı öz hissəsində ən azı bir tapşırıqda işlənsin |
| 26 Noy | check-parts hərf kartlarını yalnız düzgün cavab / eşidilən / ingiliscə sətirlərdə axtarır (artıq kafel və Azərbaycanca izah sayılmır). Tapılan boşluqlar düzəldi: F, N (u2d3a_c04 4 cüt), D (u2d3b_c03, u2d3b_c17 → D7), P (u2d3b_c05 → GPS), Q, Z (u2d3c_c12 → QZ, Z = “zi”) |
| 26 Noy | GitHub Actions: hər push-da check-all (`.github/workflows/check.yml`). BIRTALK-a dəyişməz qayda: check-all yaşıl olmadan commit yoxdur, check-taught/check-parts zəiflədilmir |
| 26 Noy | CI-nin tapdığı 2 gizli səhv düzəldi: lüğət vurğusu “[nömrə]” kimi yer tutucunu söz sayırdı (`lessonVocabulary` tokens); check-progression/vocabulary-persistence hissələrə uyğunlaşdı (hissələr DesignLesson tapşırıq id-ləri ilə başlayır; test girişi `TEST_OPEN_SECTIONS` yalnız testdə söndürülür) |
| 27 Noy | Tətbiq adı BilTalk oldu (`APP_NAME`; `app.json` hələ BirTalk). Bölmə 1-in 18 səhnə şəkli yerləşdi (`assets/lessons/d1,d2,d6,d8`, `sceneImages.ts`). “Dostuna kömək et” tapşırıqları maskot yerinə Kənanladır (`d1/boy-leaving`, `d1/boy-party-leaving`). “Səhnədə tap” qutusu 1.1 → 1.55 (16:9 şəkillərin kənarı kəsilməsin), 4 tapşırığın nöqtələri şəkillərə görə düzəldi. |
| 27 Noy | Ana səhifə (mockup): bölmə kartı **ağ**, bölmənin rəngi yuxarıdan faizlə dolur, nazik haşiyə bölmə rəngindədir; dərs dairələri hamısı ağ, bənövşəyi ikon (0%-də boz) və firuzəyi faiz halqası; yol dəyişməyib (faizə görə parıldayır). |
| 27 Noy | Öyrən kartları Yeni söz görünüşünə keçdi, köhnə maskotlu banner koddan silindi; “I am → I'm” kartında “[ad]” təkrarı və itən apostrof izahı düzəldi (Qısa forma sətri). |
| 27 Noy | Avatarlar 3D portretlərdir (`assets/characters/girl|boy.webp`; `friend.webp` {F} üçün hazırdır, `Who`-da hələ F yoxdur); köhnə çəkilmiş simvol silindi. Şəkil kiçiləndə 16:9 qalır (yalnız eni azalır, kəsilmir) və yer boşalanda geri böyüyür. |
| 27 Noy | Ümumi səhvlər (What’s is …, It’s that right) səhvi adlandırır, amma “Uyğun cavab” həmişə **tapşırığın öz cavabıdır** (əvvəl ad sualında “What's your phone number?” çıxırdı); `check-design-lesson` yoxlayır. |
| 27 Noy | **`check-wrong-answers`** (check-all-da): bütün dərslərin hər tapşırığı qəsdən səhv cavablanır (hər səhv variant, söz atılır/yeri dəyişir/artıq söz, tipik səhvlər); “Uyğun cavab” həmin tapşırığın qəbul etdiyi cümlə olmalıdır, səhv heç vaxt düz sayılmır. Kodda da qoruyucu var: başqa nümunəli ortaq izah tapşırığın öz cavabını göstərir (u3d4_c11 “Georgia” düzəldi). Kart keçidi: yeni kart ölçülüb oturana qədər görünmür, sonra bir dəfə yumşaq görünür (titrəmə yox); səhnə şəkilləri 1200 px. |
| 27 Noy | Yazılı sitat (“X mesajda yazır: “…””) danışıq kartı yox, **çat** kimi göstərilir (ad, avatar, mesaj; ▶ və dalğa yox); yazı tapşırığında cavab elə həmin çatda yazılır. Personaj öz adını yazır ({NE:G}/{NE:B}), “[ad]” yalnız öyrənənindir. `check-written-quotes` yoxlayır. |
| 27 Noy | Bölmə 1 təkrarları: üçüncü dəfə eyni cavabı istəyən tapşırıqlar silindi — d2_c07 (yazı “Hello! I'm [ad]”), d7_c06 (Kim nə dedi), d7_c12 (“I don't understand” danışıq). Qalan təkrarlar (Dərs 1, 4, 5) 8–12 ekran və “üç hissə eyni uzunluqda olmasın” qaydasına görə saxlanıldı. |
| 27 Noy | “Kim nə dedi?” sətirlərində maskot danışmır: 45 sətir qıvrım saçlı dosta (`F`, portret `friend.webp`, firuzəyi haşiyə) keçdi; `Who` = M·G·B·F·other. `check-written-quotes` maskot sətrini tutur. SVG-də `.55` → `0.55` (terminal xəbərdarlıqları). |
| 27 Noy | **Qadağa:** “Kim nə dedi?” tapşırığında bir personaj iki sətirdə danışmır (76 tapşırıq düzəldi: G · B · F · başqası); `check-written-quotes` tutur. Danışıq kartında səs dalğası (equalizer) silindi — yalnız ▶; `Waveform` komponenti koddan çıxdı. |
| 27 Noy | Şəkil səbəbsiz kiçilmirdi: yeni kart əvvəlki kartın hündürlüyü ilə ölçülürdü. İndi yerləşdirmə yeni kartın öz ölçüsünü gözləyir; boş yer qalanda şəkil və miqyas geri böyüyür. |
| 27 Noy | **Bölmə 1 köhnə vəziyyətə qayıtdı** (istifadəçi: çox asan olur, çətinləşəndən sonra bölərik): 8 dərs bütövdür, 12 ekrandan uzun olması problem deyil; bölmə zamanı əlavə edilmiş 24 tapşırıq və 7 “2-ci hissə” girişi silindi. Qalan yaxşı düzəlişlər (şəkillər, Kənan, I'm kartı, çat, F personajı, təkrarların silinməsi) saxlanıldı. `check-lesson-length` Bölmə 1-i yoxlamır. Bölmə 2–4 bölünmüş qalır. |
| 29 Noy | **Sürətli təkrar — ağıllı təkrar:** hər köhnə söz üçün pillə (səhv → 1 gün; düz → 3 → 7 → 14 → 30 gün), `carryStore.words`. Daşlara sözlər: vaxtı çatanlar (ən çox gecikən əvvəl) → heç görünməyənlər → vaxtı yaxın olanlar (`smartOrder`). 9+ söz vaxtı çatıbsa dərsdə **ikinci ekran** (sona yaxın, eyni söz təkrarlanmır); dərsdə ən çoxu 2 ekran. |
| 29 Noy | **Sürətli təkrar — addım daşları** (istifadəçinin Gemini dizaynı, bizim komponentlərlə): əvvəlki dərslərin **köhnə sözləri** 6 pillədə (düz söz + çaşdırıcı), bəzi dərslərdə əvvəldə, bəzilərində ortada (dərsə görə sabit); imtahan/təkrar sessiyası/ilk dərslərdə yox. Düz daş: basılma + yaşıl dolma, dalğa halqası, qığılcımlar, halqanın qövslə tullanması, yolun çəkilməsi; son: yol hədəfə çatır, parlayır, avtomatik davam. Səhv: titrəmə + xətt, pəncərə yox; səhv sözlər növbəti dəfə əvvəl gəlir (`carryStore.wordMisses`). Başlıq yoxdur, “Yoxla” yoxdur. `StonesReview.tsx`, `taughtWords`/`pickStones`. |
| 28 Noy | Uyğunlaşdır ekranında cavablar yenə kəsilirdi: hündürlük hesabı bəzi düzümlərdə səhv olur. İndi **ekrandakı real mövqe ölçülür** (`measureInWindow`: tapşırığın sonu ↔ alt düymənin üstü); çatırsa kart kiçilir (`visualCap`), ən kiçik ölçüdə də sığmırsa sürüşmə açılır — heç bir hissə əlçatmaz qalmır. |
| 28 Noy | “Keçən dərsdə səhv etmişdin”: iki dəfə səhv edilən tapşırıq növbəti dərslərin əvvəlində (maks. 2, o biri versiya, maks. 3 dərs) gəlir — `carryStore`, §2.12. |
| 28 Noy | **Təkrar keçid fərqlidir:** bitmiş dərs yenidən açılanda tapşırıqların ~yarısı `review` versiyasında gəlir (səhvi isə əsas versiyada qayıdır), seçim variantları hər dəfə qarışır. Qərar: Bölmə 5-dən hər dərsə `pool` yazılır, sonra Bölmə 1–4-ə (§2 xəbərdarlığı). |
| 28 Noy | Cavab düymələri “Yoxla”nın altında yarımçıq kəsilirdi: ortalanmış iş sahəsinin ölçüsü ~12 px səhv ola bilir. İndi kart yalnız altda **24 px ehtiyat yer** qalanda “sığır” sayılır (`FIT_SAFE`), yoxsa şəkil/kart kiçilir — kənara dəyən heç bir ekran qalmır. |
| 28 Noy | 10 mesaj tapşırığı (Bölmə 1, 2, 3, 4) adi sahələrlə çıxırdı, çünki `thread` könüllü idi və heç bir yoxlama tutmurdu. Hamısı söhbət tipinə keçdi; yeni `check-message-chat` belə tapşırıqda çat olmasa qırmızı çıxır. |
| 28 Noy | Ekran düzəlişləri (istifadəçi, telefonda): **vəziyyət mətni** hər tapşırıqda ağ kartda, bənövşəyi çərçivə + ikon, son sətir qalın (`SituationCard`, 25 Noy “çərçivəsiz sətir” qərarını əvəzləyir); **səs kartı bir sətir** (avatar · kim · sürət · ▶, altında Glow Line); dinləmə tapşırığında **Kömək çipin yanında**; Yeni söz kartında şəkil **sol yuxarı küncdə**, ifadə ortada; ipucu **sarı** zolaqda; öyrənmə kartları ekranın **ortasına** düşür; səhv paneli aşağı çəkilir, “Cavaba bax” ilə açılır; sürət hər ekranda 1x; `heard` sahəsi üz-üzə danışanı göstərir. |
| 28 Noy | Bölmə 2 (16 səhnə + 22 söz ikonu) və Bölmə 3 (7 səhnə + 17 söz ikonu, 10 bayraq kodla) şəkilləri yerləşdirildi. Yeni söz kartına kiçik şəkil qayıtdı (variant A). Qayda: şəkildə yazı yoxdur, yazını kod qoyur (§5.5). |
| 28 Noy | Tapşırıq ekranlarında maskot danışan kimi göstərilmir (səs paneli, balon, sitat): `speaker: 'mascot'` olan sətirlər qıvrım saçlı dost (`F`) portreti ilə çıxır. Maskot yalnız Müəllim izahında qalır. `check-written-quotes` koddakı `'M'` danışanını tutur. |
| 3 Dek | **Bölmə 2 pool** (`src/data/unit2/pools.ts`, ortaq qurucu `src/data/poolBuild.ts`): xəritə dərsinin son hissəsinə 3 tapşırıq (D7-yə 2, D3-də 11 var idi) — 20 tapşırıq, hər birinin `review` versiyası; dinləmə (rəqəm, nömrə, hərf-hərf, e-poçt, yaş), seçim, boşluq, uyğunlaşdır. Agent yoxlaması, düzəlişlər tətbiq olundu. Telefonda yoxlanmayıb. |
| 3 Dek | **Bölmə 1 pool** (`src/data/unit1/pools.ts`): hər dərsə 3 tapşırıq (24, hər birinin `review` versiyası var) — seçim, boşluq, dinləmə; dərsdəkindən başqa vəziyyət. `check-taught` indi `pool`-u da yoxlayır (dərsin bütün sözləri). Agentlə məzmun yoxlaması edildi, düzəlişlər tətbiq olundu. Telefonda yoxlanmayıb. |
| 3 Dek | İstifadəçi: dialoq kartlarında (Öyrən, `dialog`) başlıq yoxdur, sətirlər 16 pt, tərcümə sətrə toxunanda açılır (söz-söz baxış bu kartda yoxdur). “Uyğunlaşdır” (cümlə→məna): cümlələr bir ağ kartın sətirləridir (ayrı kartlar yox), cümlə 16 pt, yığcamda avatar/▶ 28, cavab düyməsi 38; tapşırıq sətri göstərilmir. Telefonda yoxlanmayıb. |
| 3 Dek | **Bölmə 2, 3, 4 pool** (`unit2/pools.ts`, `unit3/pools.ts`, `unit4/pools.ts`, ortaq `poolBuild.ts`; `withPools` ilə dərsin son hissəsinə qoşulur): hər dərsə 3 tapşırıq (dərs 2 və 3-də regroup-dan gələnlərlə birlikdə), hamısının `review` versiyası var; agent yoxlaması aparıldı. Bölmə 1–4 pool işi bitdi. |
| 3 Dek | **Səhvlər minimuma (istifadəçi):** yeni `scripts/check-pools.cjs` — pool tapşırıqlarında izah öz tapşırığına aiddir (cavab, nümunə, audio, boşluq cümləsi), izahda tapşırıqda olmayan ölkə/millət qalmayıb, ad və he/she/his/her cinsi uyğundur, təkrar versiya əsasın surəti deyil, uyğunlaşdırmada iki eyni məna / uyğun gələn artıq məna yoxdur; It’s ilə hərf-hərf deyilən söz tirelə yazılır (It’s B-A-K-U.). Səhvləri geri qaytarıb sınandı — dördü də tutuldu. **Qayda:** məzmun yazılandan/düzəldiləndən sonra commit-dən əvvəl agent dəyişən sətirləri (`git diff`) məna üçün oxuyur. Qeyd: `[ad]` öyrənənə bilərəkdən göstərilir (bənövşəyi yer, səsləndirmədə atlanır) — səhv deyil. |
| 3 Dek | **Yeni söz kartı, şəkilli söz** (istifadəçinin dizaynı): ağ kartda iki sütun — solda 104×104 açıq bənövşəyi çərçivədə şəkil (`#F3F0FF`, künc 18; sıx ekranda 80), sağda ifadə, oxunuş və [▶ \| 1x] kapsulu ortada. Küncdəki 48 pt şəkil silindi. Şəkilsiz söz: əvvəlki kimi tək sütun. Geri düyməsi və ▶ dəyişmədi. |
| 3 Dek | **Ekran yoxlaması 36 → 32; 1-ci mərhələ (12 ekran: kiçiklər, İki mesaj yaz, Söhbəti tamamla):** yığcam rejim sıxlaşdırıldı — boşluq cümləsi 26 pt (32 əvəzinə), seçim düymələri 48 pt, SayBubble avatar/▶ 32, dialoq aralığı 4, çat başlığı, forma, söz kartı sətirləri, uyğunlaşdırma sətirləri daha sıx; yalnız sığmayan ekranlarda. 5 uzun mətn qısaldıldı (agent yoxladı). Telefonda ölçülməyib — audit təkrar işlədilməlidir. |
| 2 Dek | **Şəkil hər ekranda eyni** (istifadəçi): `PictureBand` — sabit çərçivə 280×156 pt (`PIC_W`×`PIC_H`), ortada, küncləri 22 (kartlar kimi), şəkil çərçivəni doldurur (1200×805 şəkillərdə yuxarı/aşağıdan nazik kənar kəsilir), bulanıq fon və solan kənar yoxdur; heç vaxt kiçilmir (tapşırıq şəkli, Yeni söz/Öyrən kartı). Formada şəkil formanın başıdır, başlıq şəklin üstündə. **Kömək** hər ekranda növ çipinin yanında (söhbət/danışıq/boşluq ekranlarında öz yerində qalır). Səhnədə tap və xəritə əvvəlki kimi kiçilə bilir. Maket: dizayn kanvası “Şəkil ölçüsü”. Telefonda yoxlanmayıb. |
| 2 Dek | Ekran yoxlamasının 2-ci nəticəsi (1055 ekran: 58 sığmır, 31-də şəkil kiçik), Mərhələ A: sığma sırası şəkil → 0.6 → yığcam → 0.4 → sürüşmə (forma və seçimlərdə şəkil böyük qalsın); yığcam rejimdə (şrift eyni) Söhbəti sırala (boş yer 32, avatar kiçik), söz daşları (`TileTray`, `PickedChips`), `ProfileCard`, Yeni söz/Öyrən (dialoq sətirləri, ▶, qeyd zolağı, söz-söz), `ChatTimeline`; daşlar ekranı: “Başlanğıc” kəsilmir, gələcək daşlar şəffaf deyil (dalğalar sözün üstündən görünmür). Uzun izahlar (Mərhələ B) qalır. Telefonda yoxlanmayıb. |
| 30 Noy | Ekran yoxlamasının 1-ci nəticəsi (390×844: 1083 ekrandan 135-i sığmırdı) üzrə komponent düzəlişləri, hamısı yalnız yığcam rejimdə (`DenseFit`), şrift eyni: Söhbəti sırala (yer/balon 46→38), telefon klaviaturası (düymə 52→40), `SayBubble` bir sırada (avatar · cümlə · ▶, həmişə), `GapSentence`, Müəllim izahı (`TeacherView`, `FormCard`), forma (etiket sahənin yanında), `Field` 44, `DragBoard`, `ProfileCard`, söz kartında 3+ ifadə bir sətirdə axır; `ART_MIN` 0.55 → 0.4. Telefonda yenidən yoxlanmalıdır. |
| 30 Noy | **Ekran yoxlaması** (`src/app/audit.tsx`, yalnız `__DEV__`): dərs menyusu (⚙) → “Ekran yoxlaması” — bütün dərslərin bütün ekranlarını (əsas + 2-ci variant) telefonda bir-bir açır, sığma sistemini işlədir, ölçür; sonda sığmayanların siyahısı (Bölmə · dərs · № · başlıq · neçə pt artıq). Səs yox, irəliləyiş yazılmır. `DesignLesson` `audit` propu. |
| 30 Noy | “Mənə başa sal” iki mesajlı tapşırıqda yalnız birinci səhvi izah edirdi — indi hər səhv mesaj öz başlığı ilə (`ExplainSheet parts`). Apostrofu unudulmuş qısaltmalar (whats, thats, im, dont…; `NO_APOSTROPHE`, `packetAnswer.ts`) kiçik yazı səhvi sayılır: cavab keçir, “Apostrof unudulub” qeydi; its/were/well kimi əsl sözlərə toxunulmur. |
| 30 Noy | Danışıq ekranı sürüşürdü: `AudioPanel`-də danışılan cümlə sıranın **altına, tam enə** keçdi (6 sətir əvəzinə 2–3). Yığcam rejim indi bir yerdən gəlir: `DenseFit` konteksti (`parts.tsx`) — `SituationCard`, `ChoiceOption` (64→50), `Field` (60→50), `AudioPanel`, `ChatThread`/`ChatTimeline` (kiçik başlıq, “Bu gün” yox, min. hündürlük yox), mikrofon (dairə 0.78, ikinci ipucu sətri yox). Şrift ölçüləri eyni. Telefonda yoxlanmayıb. |
| 2 Dek (axşam) | **Bacarıq sistemi ekranları kodlandı** (maket təsdiqi, istifadəçi “başla”): xəritədə 4 qövslü bacarıq halqası (köhnə dərslər % ilə dolur; Möhkəm → firuzəyi dairə + ✓), dərs panelində Bacarıram cümləsi, **Bilik siqnalı** sətri (toxunanda izah — maketdəki ayrıca vərəq əvəzinə panelin içində açılır) və 4-cü kart **Bacarıq yoxlaması** (`/lesson/session?id=check:<bölmə>-<dərs>`, `src/data/skillCheckSession.ts`): Kömək yox, təkrar raund yox, sonda halqa + bacarıqlar + Bacarıram; keçəndə hissələr bitmiş sayılır (`completeBySkillCheck`, XP yoxdur). Dərs sonunda Bilik siqnalı kartı (dəyişibsə “Zəif → Orta”), ilk dəfə izah. Bölmə imtahanından keçəndə Bacarıqların + 8 dərs kartı (möhkəm olmayan kart yoxlamanı açır). Bacarıqlar `@biltalk_skills`-də (`src/store/skillStore.ts`); dərs bitəndə ilk cavablar, Gündəlik təkrar da bacarığı təzələyir. Sertifikat/“Paylaş” hələ yoxdur (paylaşma paketi yoxdur). Telefonda yoxlanmayıb. |
| 2 Dek (axşam) | **Ekran yoxlaması kiçik şəkilləri də tapır** (istifadəçi): sığışdırma şəkli 120 pt-dən aşağı və ya tam ölçüsünün 60%-dən kiçik edibsə, ekran siyahıya düşür (“şəkil 92 pt · 45% (kiçik)”); yuxarı zolaqda və nəticədə ayrıca say. Hər ekran üçün ən kiçik şəklin ekrandakı hündürlüyü `AuditRow.pic`-dədir. |
| 2 Dek (axşam) | İstifadəçi: **faizlər dərslərə qayıtdı** (ana səhifədə dərsin altında “45% · 3 hissə”, başlıqda “25% · 2/8 dərs”, paneldə %, hissə kartında %) — 13:48 qərarının bu hissəsi geri alındı; imtahan, Analiz, Lüğət testi, yerləşdirmə faizsiz qalır (soruşulub, cavab gözləyir). “Bacarır/Öyrənilir” yazısı xəritədən çıxdı. **Siqnal 📶** seçildi (ulduz/xal əvəzinə “bu dərsi nə qədər bilirsən”): 0 başlanmayıb · 1 <50% · 2 ≥50% · 3 bütün hissələr · 4 Bacarıq yoxlaması keçildi; təkrarlanmayanda bir xətt zəifləyir (`signalOf`, `SIGNAL_LABEL`); ekran maket təsdiqindən sonra. **Bacarıq yoxlaması:** ≥70% **və** hər bacarıqdan ən azı 1 düzgün cavab. |
| 2 Dek | **`<Mascot>` komponenti** (istifadəçi): maskot bir komponentdir, ekranlar yalnız halı deyir — idle (nəfəs), happy (iki tullanma), sad (baş əyilir), talk (danışarkən baş ritmlə tərpənir), travel (yırğalanma); Reduce Motion-da hərəkətsiz (`src/components/design/Mascot.tsx`). Qoşulub: dərs girişi (happy), dərs nəticəsi (bitdi → happy, bitmədi → sad), Müəllim izahında maskot avatarı səs gedəndə danışır (`Avatar talking`, `TeacherView playing`). Ağız: 3 şəkil (bağlı, yarı, açıq) `MOUTHS`-a qoyulanda danışarkən dəyişir — şəkillər hələ yoxdur. Sonra içi Rive ilə əvəz oluna bilər (ekranlar dəyişmir). Rive mağaza üçün məcburi deyil. Telefonda yoxlanmayıb. |
| 2 Dek | **Radio BilTalk** (istifadəçi; maket mərhələsi): hər bölmənin sonunda maskotun aparıcı olduğu 1 dəqiqəlik radio efiri — maskot səyahət edir (Bölmə 1 Bakı studiyası, 2 otel, 3 hava limanı/ölkələr, 4 qonaqlıq). Əvvəl yalnız dinlə (mətn gizli) → “Mətni göstər” → karaoke; sözə toxunanda söz vərəqi; sual yoxdur; sonda maskotun açıqçası və marşrut; xəritədə kubokun yanında Radio kartı. Yalnız öyrədilmiş sözlər (`check-taught`). **27 Noy qərarına istisna:** maskot Radio və səyahətdə aparıcıdır; dərs tapşırıqlarının səhnə şəkillərində əvvəlki kimi yoxdur. Real səslər bu xüsusiyyət üçün vacibdir. Kod yoxdur — maket təsdiqi gözləyir. |
| 2 Dek | Köhnə kod silindi (istifadəçi): heç bir ekranın işlətmədiyi `ConversationAvatar`, `GradientButton`, `GradientCard`, `LearningPath`, `LessonScene`, `ProgressRing`, `ScreenBackground`, köhnə `components/TapText`, `chapter/ChapterJourney` (+ `check-chapter-journey`, `docs/previews/ChapterPreview.fixture.tsx`), `types/index.ts`. `utils/chapterJourney.ts` qalır (`ChapterArtwork` işlədir). Köhnə dərs sistemi (`HomeDashboard`, `lesson/vocabulary`…`complete`, `module/check`) A1-dən başqa seçimlər və B1 paketi üçün qalır. |
| 2 Dek | **Əvvəlki bölmədən** (interleaving, istifadəçi): Bölmə 2-dən hər dərsin sonunda əvvəlki bölmələrin bitmiş dərslərindən tapşırıq gəlir — hissəli dərsdə 1, tək hissəlidə 2; mövcud tapşırıqlar (yeni məzmun yox), mümkünsə review versiyası, danışıq yox, öz dərsinə işarə edən ipucusu olan tapşırıq yox; bal/təkrar/cədvələ qarışmır, “Əvvəlki bölmədən” çipi ilə (`src/utils/mixedPractice.ts`, `check-mixed`). CI: `react-test-renderer` yalnız CI-da quraşdırılır (`package.json` dəyişmədən). Bununla `check-onboarding-flow` CI-da işləyir; `check-home-render` köhnə ana səhifəni yoxladığı üçün köhnə yoxlamalara keçdi (indiki xəritə üçün yeni yoxlama yazılmalıdır — §9). Qaydalar §1.14 (dizayn dondurulub), §1.15 (telefonda yoxlama). Telefonda yoxlanmayıb. |
| 2 Dek | **Ekranda faiz yoxdur** (istifadəçi): keçid həddi (70%) yalnız kodda qalır, heç yerdə yazılmır. Xəritədə dərsin altında səviyyə (“Bacarır”, “Öyrənilir · 1/3 hissə”), bölmə başlığında yalnız “2/8 dərs”, dərs panelində zolaq qalır, hissədə “Bitdi / Davam edir / Başlanmayıb”, imtahan nəticəsində “İmtahandan keçdin / Hələ keçmədin”, imtahan girişində 70% cümləsi silindi, Analiz halqasında söz (Möhkəm/Yaxşı/Məşq), Lüğət testində “Dəqiqlik” kartı və yerləşdirmə testində faiz silindi. Sayma (2/8, 6/8) qalır. Köhnə ekranlar (`HomeDashboard` — başqa dillər, `lesson/complete`, `module/check`) dəyişməyib. |
| 2 Dek | Ana səhifədən maskot çıxdı (yapışqan bölmə başlığında idi; `IslandHome.tsx`) — istifadəçi. |
| 2 Dek | **Ən çox 3 hissə** + **Bacarıq sistemi** (§2a). 5 dərs 3 hissəyə salındı (B2 D3 5→3, 11 tapşırıq `pool`-a; B2 D7, B3 D2, B3 D3, B4 D2 4→3, hər birindən ən çox 1 tapşırıq `pool`-a); hissə giriş/nəticə mətnləri yeniləndi; `u4d2b_c12` ipucu “2-ci hissədəki ‘ata-ana’ kartı”. `withExplains` izah kartını öz söz kartının yeni hissəsinə aparır. Yeni: `src/utils/skills.ts`, `src/data/canDo.ts`, `scripts/check-skills.cjs`. Ekranlar yoxdur — maket gözləyir. Telefonda yoxlanmayıb. |
| 30 Noy | “Uyğunlaşdır” sığmırdı (sürüşürdü): yığcam rejim `MatchBoard`/`OrderBoard`/`GapBoard` və `SituationCard`-a da çatır (avatar/▶/slot/daş kiçilir, boşluqlar azalır, şrift eyni). Bölmə 2 Dərs 2 “Cavab yaz” (`u2d2_c12`): tək “yes” artıq keçmir — “(Yes,) that's right.” / “Yes, it is.”; tək “yes/yeah” üçün “Tam cavab ver” izahı. Telefonda yoxlanmayıb. |
| 29 Noy | **Ekranın sığması sadələşdi** (1-ci addım): üç qat (hündürlük modeli, `visualCap`/`measureInWindow`, `free`/`onWork` işarələri) silindi; `flex:1`/`flexGrow` dartmaları çıxdı (`s.content`, `s.work`, tapşırıq kökü, `micArea`, “Hansı söz çatmır?”); `transform scale` (0.78) ləğv. Bir qayda: təbii hündürlük → şəkil → yığcam (bir dəfə) → sürüşmə; hər addım yeni ölçünü gözləyir. Telefonda yoxlanmayıb. |
| 27 Noy | Şəkil hələ də kiçik qalırdı: məzmun ekrana dartıldığı üçün (flexGrow) boş yer heç ölçülmürdü, şəkil 0.15 addımla kiçilib geri böyümürdü. İndi kartın sonunda işarə real hündürlüyü, hər şəkil öz ölçüsünü bildirir; şəkil boş yeri dolduran **dəqiq ölçünü bir addımda** alır (`fit.ts` `useArtLayout`, `ScenePicture`). 28 Noy: tapşırıq ekranında boş yer iş sahəsinin (`s.work`, ortalanır) içindədir — iki işarə ilə ölçülür (`onWork`). |

> **Dəyişməz qayda (26 Noy 2026):** dərs, hissə və ya tapşırıq dəyişəndə (o cümlədən dərsi hissələrə bölmək) `node scripts/check-all.cjs` tam yaşıl olmadan commit edilmir. `check-taught` (öyrədilməmiş söz) və `check-parts` (sonrakı hissədə köhnə “bu dərsin əvvəli” ipucu; öyrədilən söz/hərf öz hissəsinin düzgün cavabında məşq olunmalıdır) heç vaxt zəiflədilmir — səhv tapılırsa məzmun düzəlir, yoxlama yox. GitHub-da hər push `.github/workflows/check.yml` ilə avtomatik yoxlanır; commit qırmızıdırsa, əvvəl onu düzəlt.

Ətraflı tarixçə: `docs/LAYIHE_DEFTERI.md`, `docs/YENI_SOHBET_UCUN.md`, `docs/BUTUN_QAYDALAR.md` (köçürülmədən əvvəlki mətnlər).

## 8. Köhnəlmiş qərarlar (qarışdırma)

| Köhnə | Yerinə |
|---|---|
| İnsan personajları Əli / Leyla (26 Okt) | Adlar boşdur, `{G}` `{B}` (12 Noy); görünüş 3D üslubdan |
| Retro 2D personaj üslubu (3 Noy) | 3D oyuncaq dünyası (11 Noy) |
| Səs `en-GB` (11 Noy) | `en-US` (13 Noy) |
| Öyrətmə kartında “Davam et” yaşıl (12 Noy), izahda yaşıl “Başa düşdüm” (20 Noy) | Narıncı (24 Noy, G6); yaşıl yalnız düz cavabdan sonra |
| Narıncı #E06A00, tapşırıq cümləsi bənövşəyi sol xətli qutuda, sütunlu dalğa (soldan dolan), danışıqda “Keç” pill-i | 25 Noy dizayn sistemi (§4.5, §4.10a–b) |
| Səs düyməsi “play + tısbağa” (13 Noy), dinamik ikonu (24 Noy, qısa müddət) | ▶ (24 Noy, G6); yavaşlatma — sürət düyməsi |
| Keçid balı 80% | 70% (18 Noy) |
| Mövcud sürüşən ekranları qoru (26 Okt) | Ekran sabitdir (2 Noy, 23 Noy) |
| Ekranı kiçiltmə yalnız Android-də (20 Noy) | İki platformada eyni (23 Noy) |
| Ana səhifə A5 kartları, sonra adanın altında AI zəng / Təkrar / kubok (20 Noy) | 23 Noy düzülüşü (§4.14) |
| Menyuda “AI söhbət”, “Təkrar” | “AI müəllim”, Təkrar menyudan çıxdı (21 Noy) |
| Yeni söz kartında maskot | Maskot yoxdur (20 Noy) |
| Kart sayı 11–14 | Bölmə 1: bütöv dərs (bölünmür); Bölmə 2–4: hissə 8–12 ekran, uzun dərs hissələrə bölünür |
| Test girişi `[1, 2, 3]` | `[1, 2, 3, 4]` |
| “Bu dərsdə” giriş ekranı | Göstərilmir (imtahanlarda qalır) |

## 9. Gözləyən işlər

> **⚠ NÖVBƏTİ SÖHBƏTİN İŞİ — ekranın sığması (29 Nov 2026, istifadəçi: “dünəndən bəri bu xətanın qabağını ala bilmirik”).**
> **Problem:** `DesignLesson.tsx`-də sığma sistemi üç qatdır və bir-biri ilə ziddiyyət təşkil edir: (1) hündürlük modeli (`natural`, `shownHeight`, `free`/`onWork` işarələri, `CONTENT_PAD`, `FIT_SAFE`), (2) şəkil faktoru `art`, (3) real ölçmə `visualCap` (`measureInWindow`: `startRef`/`endRef`/`footerRef`). Telefonda görünən xətalar: cavab düymələri “Yoxla”nın altında kəsilir (Uyğunlaşdır, Söhbəti tamamla); **Nömrəni yığ** (Bölmə 2, Dərs 2) sığmır, kart kiçilmir, əvəzinə ekran sürüşür və klaviaturanın altında böyük boşluq qalır (`s.work` flex:1 uzanır).
> **Plan (istifadəçi razıdır, hissə-hissə, hər hissə ayrıca push):**
> 1. ✅ *(kodda edildi 29 Nov, telefonda yoxlanmayıb)* **Sistemi sadələşdir:** üç qatı sil, bir qayda: məzmun **təbii hündürlüyündə** (flex uzanmadan) bir dəfə ölçülür; ekrandan böyükdürsə əvvəl şəkil (`art`, `ART_MIN`-ə qədər), sonra bütün kart kiçilir; ən kiçikdə də sığmırsa yalnız onda sürüşmə. Hər yeni ekran ən yuxarıdan açılır. İş sahəsi məzmundan uzun olmasın (boşluq yığılmasın). Bütün tapşırıq növlərində yoxla (söz kartları, şəkilli, klaviatura, çat, daşlar).
> 2. ✅ *(kodda edildi 30 Nov, telefonda işlədilməyib)* **Avtomatik “Ekran yoxlaması”:** ayar (dişli) düyməsinin içində yalnız istifadəçinin görəcəyi rejim — bütün dərslərin bütün ekranlarını özü bir-bir açır, real ölçür, sonda siyahı: “sığmayan ekranlar: Bölmə X, Dərs Y, kart Z”.
> 3. **Sürətli təkrar (daşlar), `StonesReview.tsx`:** “Başlanğıc” nişanı yol sahəsinin altında kəsilir (`END`-i artır); dalğa xətləri sözlərin üstündən keçir — sıraların **arasına** köçür, daha solğun et.
> Qayda: hər addımdan əvvəl nə ediləcəyini de, “başla”nı gözlə.

**Yeni sözlərin dərs içində vurğulanması** (§2 ⚠, 3 Dek): əvvəl maket (bizim komponentlərlə), sonra kod — vurğu, toxunanda məna+səs, Lüğətim, `check-taught`. Bölmə 5 yazılmazdan əvvəl hazır olmalıdır.

**İstifadəçinin qərarı lazımdır**
1. Personaj adları (maskot, qız, oğlan, xarici dost) və tətbiqin yekun adı.
2. 4 istifadə olunmayan şəkil (`d1/greet-entrance`, `d1/farewell-door`, `u3/club`, `u3/passport`) — silinsin, yoxsa harasa qoyulsun.
3. Köhnə yoxlamalar `check-chapter-journey`, `check-lesson-voice` — silinsin?
5. ~~Bölmə 1–4 üçün `pool` tapşırıqları~~ — 3 Dek 2026-da yazıldı (cəmi ~108 tapşırıq).
4. A1 planı Bölmə 5–10 (`docs/A1_PLANI.md`; Bölmə 5 “Əşyalar və rənglər”, yeni ekran ideyası “Rəng/qiymət dükanı”).
5. `expo-asset` paketi (`npx expo install expo-asset`) — icazə; sonra yeni Android APK.

**Sonraya saxlanılıb (sıra ilə)**
6. Bölmə 5+ yazılması.
7. Şəkillər (hamısı birdən, `SEKIL_SIYAHISI.md`) və səsləndirmə (hər personaj üçün TTS səsi, fayllar buludda).
8a. **“Daha çox soruş”** (25 Nov qərarı): “Mənə başa sal” hazır, yoxlanmış izah olaraq qalır; altında AI ilə əlavə sual düyməsi — indi yalnız “tezliklə” yer tutucusu (`LessonSheets.tsx`), AI serveri qurulanda işə düşür (AI müəllim və AI zəng ilə eyni server; izahın və dərsin sözlərinə əsaslanır).
8. AI zəng: real AI API, pullu server; əvvəl maket (gələn zəng / danışıq / zəng bitdi); yalnız öyrədilmiş sözlərlə.
9. Supabase sinxronu (ilk variant: buluda saxla / bərpa et).
10. Mağaza auditi: hesab silmə, məxfilik siyasəti, işləməyən profil düymələri, “ŞƏKİL” işarələri, boş AI söhbət və işləməyən “Daha çox soruş” gizlənsin, test girişi `[]`, icazə mətnləri, yaş 13+ (`docs/BEYNELXALQ_AUDIT_2026-11-14.md`).

**Açıq texniki işlər**
11. Telefonda yoxlanmalı (23–25 Noy dəyişiklikləri; 25 Noy dizayn sistemi — Glow Line və Orb animasiyası, qradiyentlər): ana səhifə, sabit ekranlar, sürət düyməsi, Müəllim izahı, mesajlaşma, Dinlə və anla, KindChip, məntiq düzəlişləri.
12. Android səs tanıma diaqnostikası (`SPEECH_DEBUG`).
13. Xəritədə “Dəqiqlik %” saxlanmır.
14. Təbiilik qeydi: “He is fine” → “He's fine” (Bölmə 3 Dərs 5).
15. Ana dilli yoxlama mümkün deyil — G2 qaydaları məcburi (§2.20).
16. İstifadəçinin kompüterində `package-lock.json` vəziyyəti (`git status`).
