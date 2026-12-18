# S2 “Soruş və hazırla” — hesabat (18 Dek)

Commit edilməyib. Telefonda yoxlanmayıb. Ekran `SCREENS_WAITING`-dədir: tətbiqdə köhnə kart qalır, S2 kodu öyrənənə görünmür.

## 1. Tapılan və düzələn xətalar (`src/utils/screens/askAct.ts`)
1. **İlk qiymətli səhv sual itirdi (§5.1):** köhnə reduktor səhv suala yalnız “Sorry?” deyirdi. Sonrakı düz sual “düz” kimi yazılırdı (`firstCorrect: true`, `wrong: 0`). Köhnə test bunu düz sayırdı. İndi ilk yoxlanmış sual nəticədir. Səhvdirsə, bir dəfə səhv kimi yazılır, S1/T10 qaydası kimi. Səhv paneli açılır: “Yenidən cəhd et” sualı məşq kimi yenidən verdirir, “Davam et” isə Tessanın cavab verməsinə keçir. Sonrakı düz sual heç nə yazmır. Dərs yenə təkrar raundunda tamamlanır: XP və düz sayı köhnə kartdakı “səhv → təkrarda düz” yolu ilə eynidir.
2. **Səs xətasında kor hərəkət (§5.4):** köhnə reduktorda Tessanın səsi çalınmasa (`partnerEnd` səs xətası ilə gəlirdi), öyrənən cavabı eşitmədən hərəkət edə bilirdi. İndi bunun üçün `partnerFail` var. Hərəkət `canAct` ilə yalnız cavab eşidiləndə (`answerHeard`) və ya mətn açılanda (`answerShown`) mümkündür. ▶ “Yenidən dinlə” və “Mətni göstər” (`showAnswer`, yalnız səs xətasından sonra) əlavə olunub.
3. **Texniki xəta ayrıdır (§5.3):** `tech` hərəkəti mikrofon xətası üçündür. Nəticə yazmır, “Sorry?” demir, yalnız bildiriş göstərir (`notice`).
- Yeni hərəkətlər: `tech`, `retryAsk`, `continue`, `partnerFail`, `showAnswer`. Yeni sahələr: `wrongPanel`, `notice`, `answerHeard/answerFailed/answerShown`. `AskResult.correct` artıq `boolean`-dır.
- Qiymətləndirmə, XP və keçid qaydaları zəiflədilməyib. Yoxlanmamış səs heç vaxt düz sayılmır. Keçmək (skip) yoxdur. Kömək yenə “Köməklə” edir.

## 2. Testlər (`scripts/check-screen-askact.cjs`) — hər zəmanət ayrıca adlı testdir
- §5.1 ilk qiymətli səhv sualın nəticəsi itmir
- §5.2 yoxlanmamış səs qiymətli səhv sayılmır
- §5.3 səhv sual texniki xəta ilə qarışdırılmır
- §5.4 səs xətasında cavab eşidilmədən hərəkət yoxdur; yenidən dinləmə və mətn var
- §5.5 hərəkət səhvi yalnız yerli məşqdir
- §5.6 düz sualın nəticəsi ikinci dəfə yazılmır
- §5.7 məcburi S2 yazılı yolla da tamamlanır (mikrofon xətası, yoxlanmamış səs və səs xətası olan yol da daxil)
- §5.8 U6 D2 dərsinin tamamlanması və XP real store-da yoxlanır: yazılı S2 = normal XP (30), 1 yazı. İlk səhv sualdan sonra təkrar raundu köhnə kartın “səhv → düz” yolu ilə eyni XP, düz sayı və ürək verir. Yoxlanmamış və keçilmiş tapşırıq dərsi tamamlamır.
- “Bəli” cavabı da işləyir (`rightChoice: 'added'`).
- Sınıq nüsxələr: əvvəlki 3-ə 3 yeni əlavə olunub, hər biri öz testində yıxılır: ilk səhvi itirən, texniki xətanı səhv sayan, eşidilməmiş cavabla hərəkət edən. Store tərəfində 1 sınıq nüsxə var. Cəmi 7.
- Nəticə: `PASS: S2 askAct — 1618 reachable states reach done by writing; 8 owner guarantees (§5.1 … §5.8); … 7 broken copies fail`.

## 3. İpucu və kanon (§4)
- `src/data/screens/unit6.ts:36, :51`: əsas və təkrar ipucu sahibin mətnidir: “Belə sualı hansı köməkçi sözlə başlayırıq?”. “Köməkçi söz” ifadəsi U6 ipuclarında artıq işlənir (`unit6/lesson2.ts:118`, `lesson3.ts:151`). İngiliscə cavabı vermir.
- `scripts/check-screens.cjs:223` `S2_CANON = { F: { milk: false }, G: { sugar: false } }`. S2 cavabı kanona uyğun olmalıdır, kanonda olmayan cüt xəta verir (`:206-210`). 3 yeni sınıq nüsxə testi var (`:624-626`): Tessa “Yes” desə, İlora şəkərə “Yes” desə, cüt kanonda olmasa.
- `:340`: S2 versiyaları ≥4 olanda hamısında düz hərəkət “heç nə əlavə etmə” ola bilməz. Bu gün cəmi 2 versiya var (Tessa südü, İlora şəkəri sevmir — kanon), ona görə hər ikisi “plain”dir və qayda hələ işə düşmür.

## 4. Komponent — `src/components/design/screens/S2Act.tsx` (437 sətir, yeni)
- `useS2Act` (:80): reduktor, partnyorun sətirləri öz səsində (sətir tokeni ilə; köhnə səsin sonu yeni sətri pozmur), nəticəni bir dəfə yazmaq (`onStore`), danışıq və yazılı sual. Tanınmayan səs “Sorry?” alır, səhv sayılmır. Mikrofon mesajı texniki bildirişdir. “Özünü dinlə” var. Kömək əvvəl ipucunu, sonra diktorla “Nümunə”ni verir. Süd/şəkər qatmaq, “Yeni fincan”, fincanı vermək.
- `S2Stage` (:256): masa səhnəsi qalır. Danışanda personaja yüngül yaxınlaşma var (1.06×). Masa və əşyalar yaxınlaşmadan kənardadır, görünür qalır. Animasiyalar (Reanimated, yeni paket yoxdur): süd qabı əyilir, süd axır, qəhvənin rəngi açılır (çayda şəkər qatanda rəng tündləşir). Fincan Tessaya sürüşür. Səhv hərəkətdən sonra fincan geri qayıdır. Tessa “Oh, thanks!” deyir, sonra gülümsəyir. Balonda sözlər boz zolaqdır, sonda və ya səs xətasında “Mətni göstər”lə açılır. Düz sualdan sonra səhnənin küncündə kompakt yaşıl zolaq çıxır (“Düzgündür: Do you like milk?”); tam panel səhnəni bölmür. Reduce motion açıq olanda animasiya yoxdur.
- Düz cavab qabaqcadan görünmür: fincan və qab hər iki cavabda eyni görünür. “Süd qat” və “Tessaya ver” eyni ölçüdə və eyni tondadır.
- `S2Footer` (:351): sual paneli (Yaz · sətir · kiçik mikrofon), “İndi danışa bilmirəm” (yazıya keçir, keçmək deyil), hərəkət düymələri, səs xətası qutusu, səhv sual paneli (qırmızı “Yenidən cəhd et” + kiçik “Davam et”), boz məşq paneli (“Bir də dinlə”), sonda “Davam et”.
- Rənglər: tema və S3 stilləri. Əşya rəngləri `props_coffee.webp`-dən (16 rəngə kvantlama) və `tea_cup.webp`-dən ölçülüb (`PROP`, :46).

## 5. DesignLesson qoşulması (`src/components/design/DesignLesson.tsx`, +38/−3)
- :63 import; :1062 `useS2Act` (onStore → `store()`; yazılı sual “written”; Köməklə `talkAssisted`); :1468 çip sətrində Kömək/Nümunə; :1509-1514 səhnə və yazı sahəsi; :1558 və :1693 köhnə mikrofon və nümunə sırası S2-də yoxdur; :1706 `sheetUp`; :1740 footer; :1981 “Mənə başa sal” səhv sualın izahını göstərir.
- Açar: S2 yalnız tapşırıqda `screen: 'S2.hazirla'` və `act` olanda işə düşür. `SCREENS_WAITING` override-ı tətbiqə qoymur, ona görə öyrənənə görünmür.

## 6. Ortaq fayllara toxunuşlar (minimal)
- `src/components/design/TalkingFace.tsx`: `useFace` və `FaceLayers` export edildi (2 söz). Başqa dəyişiklik yoxdur.
- `scripts/check-voice-identity.cjs`: `SPEAKER_CALLS`-a S2-nin partnyor sətri üçün bir sətir əlavə edildi (S3-dəki çağırışın eynisi).
- `scripts/check-screens.cjs`: yalnız S2 hissəsi (kanon, paylanma, 3 test).

## 7. Şəkilləri gözləyənlər
- Tessanın masa pozası: indi onun yaxın üzü (`talk/tessa/base`) masanın arxasında dayanır, ağız, göz və təbəssüm qatları ilə. Poza gələndə `PartnerFigure` (:243) onu `TABLE_ART`-dan götürəcək.
- Fincan, süd qabı, şəkər qabı: indi kodla çəkilmiş formalardır. `props_coffee.webp` kəsikləri gələndə `Cup`/`Adder` (:207, :226) şəkillə əvəzlənir.
- Yer fonu: indi qəhvə üçün `bg_cafe_counter`, çay üçün `bg_course_lounge` istifadə olunur. Uyğun fon seçilməlidir.
- Ölçülər (masa payı 27 %, fincan ölçüsü) şəkillərə görə yenidən ölçülməlidir. 360×640-da sığma auditi aparılmayıb.

## 8. Səslər (§3) — gözləyir, yazılmayıb
4 diktor sətri yazılmayıb: “Do you like milk?”, “Do you like sugar?”, “Do you like tea?”, “Do you like sugar? — Yes, I do.”. Səbəb: S2 `SCREENS_WAITING`-də olduğu üçün override dərsə qoyulmur. `build-audio-manifest` bu sətirləri siyahıya almır, ona görə fayl yazılsa, heç yerə bağlanmazdı. Bölmə 6 səsləri isə `audio-remote/en/unit6`-ya (CDN) gedir, tətbiqə yox. Ekran açılanda bu ardıcıllıq lazımdır: manifest → `tts-generate.py --only` → `process-audio.py` → `check-voice-identity`. Hələlik “Nümunə” expo-speech ilə oxunur. Başqa səs dəyişdirilməyib.

## 9. Yoxlamalar
- `check-all` ilk sətri: **`check-all: 62 keçdi, 2 səhv, 0 paket yoxdur, 2 köhnə (işlədilmədi)`**.
  - 2 səhv S2-dən deyil, paralel işlənən mətn düzəlişlərindəndir:
    - `check-remote-audio`: `audio_manifest` köhnədir. Bunu yoxladım: mənim `unit6.ts` dəyişikliyim geri qaytarılmış surətdə də manifest köhnə çıxır.
    - `check-voice-identity`: yeni xəta `u2d5_c10@review` (“It's Mahmudova.”, Bölmə 2-nin məlumatı).
  - DesignLesson-un `speak()` siyahısı keçir.
- `check-screen-askact`, `check-screens`, `check-design-lesson`, `check-help`, `check-character-facts`, `check-compile` (308 fayl) keçir.
- tsc burada tam işləmir (node_modules yoxdur). `S2Act.tsx` və `askAct.ts` strict rejimdə ayrıca yoxlanıb: yalnız React tipləri olmadığı üçün 2 `implicit any` çıxır.
- Rəyçi agent çağırılmayıb (bu agentdə alət yox idi). Kod məntiqi üçün Opus yoxlaması tövsiyə olunur: `askAct.ts`, `S2Act.tsx:80-198`, `DesignLesson.tsx:1058-1072, 1736-1746`.

## 10. Opus rəyinin düzəlişləri (s2_review.md, 1–6)
1. **YÜKSƏK — kəsilən sətir ilişdirmə (təsdiqləndi):** `speak()` dayandırılan və ya əvəzlənən sətir üçün `onEnd` çağırmır. Bu hallarda belə olur: X/çıxış, blur, “Özünü dinlə”, “İndi danışa bilmirəm”, Nümunə səsi. Hook indi sətri özü izləyir: `LineWatch` + `lineCutOff` (`askAct.ts`, sonda). Səs çalınıb dayanıbsa və sonu gəlməyibsə, ya da 6 s-də heç başlamayıbsa, `partnerFail` göndərilir. Nəticədə mikrofon açılır, “Davam et” işləyir, ▶ və “Mətni göstər” qalır, kəsilən “Oh, thanks!” kartı bitirir. Hook `playing`-i DesignLesson-dan alır. Test `§5.4a`: `lineCutOff` halları və bütün əlçatan “danışır” vəziyyətlərindən çıxış. 2 sınıq nüsxə: yalnız sonu gözləyən izləyici, xətadan sonra danışmağa davam edən reduktor.
2. **İpucu Köməklə etmirdi (düzəldi):** `help` indi yalnız ipucudur. Yeni `sample` addımı (Nümunə) Köməklə edir, köhnə kart (hintAssists yoxdur) və S3 kimi. Test `§2` və sınıq nüsxə var.
3. **Kömək səviyyəsi:** DesignLesson-da Kömək düyməsi `hintUsed` (1), Nümunə `sampleShown` (4) qoyur. `store()` düzgün `help` yazır. `sampleShown` həm də evidence-də assisted verir, reduktorla uyğundur.
4. **Rədd olunan sual:** `apply` patch-i əvvəlki vəziyyəti də alır. Reduktor rədd edibsə, `said/graded/msg` yazılmır.
5. **Testlər:**
   - Store tərəfi indi həqiqi yoxlanır: `resultToStore` (S2Act-in storedFor qoruyucusu) və `storeArgs` (DesignLesson onStore → `store()`) təmiz funksiyalara çıxarıldı və ekran kodu onları çağırır.
   - §5.8 `store()`-un istifadəçi-store hissəsinin güzgüsündən keçir: təkrar raundunda assisted = true, səhvdə `settlePacketTask('needsPractice')`.
   - Sınıq qoruyucu (storedFor-u unudan) 1-dən çox yazır və tutulur. DesignLesson/S2Act-in bu funksiyalara bağlılığı mətn yoxlaması ilə təsdiqlənir.
   - Diqqət: `store()`-un özü işlədilmir, onun istifadəçi-store hissəsi güzgü kimi təkrarlanıb.
   - `check-screens`: `s2MixProblems` funksiyası, 3 sınıq nüsxə testi (4 “plain” → tutulur, 1 “added” → keçir, 2 versiya → qayda düşmür).
6. **UX:** məşq panelində “Yenidən cəhd et” ▶ oxunarkən gizlənir. `done`-da balondakı ▶ göstərilmir.

Nəticə: `PASS: S2 askAct — 2242 reachable states …; 10 owner guarantees (§2, §5.4a, §5.1…§5.8); … 11 broken copies fail`.
Ortaq fayl dəyişikliyi əlavə olunmayıb. `src/data/unit*` və text-fit komponentlərinə toxunulmayıb.

**check-all (düzəlişlərdən sonra): `check-all: 64 keçdi, 0 səhv, 0 paket yoxdur, 2 köhnə (işlədilmədi)`.**
