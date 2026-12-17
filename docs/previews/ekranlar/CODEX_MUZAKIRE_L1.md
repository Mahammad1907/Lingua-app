# Codex ilə müzakirə: V2 L1 “Dinlə və et — Kimə?” (pilot, Bölmə 1 Dərs 4, tapşırıq 5)

> Repo `Mahammad1907/Lingua-app`, branch `claude/gifted-thompson-fr83ar`. Kodu Claude yazıb (AGENTS 4, 15 Dek). Codex yalnız rəy verir.
> Maket: `docs/ekran-v2/vizual/v3/L1.html` (23 çərçivə). Plan: `docs/ekran-v2/vizual/v3/L1_plan.md`. Qərarlar: `vizual/v3/QERARLAR.md` (1b 2a 3b 4a 5a 6a).
> Telefonda yoxlanmayıb. Yalnız brauzerdə (Expo web) baxılıb: 360×640, 375×667, 390×844, 430×932.

## 1. Nə edildi
- **Data (override, orijinal dərs faylı dəyişmədi):** `src/data/screens/unit1.ts` → `d4_c05` = `choice` + `give` (`screen: 'L1.kime'`).
  - Üç nəfər, hərəsi öz səsi ilə: Kişi (`strangerM`) “I'm fine, thanks.”, Qadın (`strangerF`) “I'm not great.”, İlora (`girl`) “I'm fine, thanks!”.
  - Cavab Qadındır. Variantlar adamların adıdır, `gradeChoice` dəyişməyib.
  - Kömək: 1) zəif ipucu, 2) `fewerDrop` (İlora söner) + “Səsdə “not” sözü varmı? Diqqətlə dinlə.”, 3) “Mətnlə davam et” (Yoxlanmadı, köhnə yol).
  - Təkrar versiyası: kafe, su, Lamir (`boy`) hədəfdir.
  - **Yeni səs yazılmadı:** bütün sətirlər, diktorun “I'm not great.” səsi və dörd səsdə “Thanks!” tətbiqdə var idi.
- **Tip:** `ChoiceTask.give` (`place`, `item`, `people[] {label, art, voice, line}`, `thanks`, `narrowNote`), `ScreenMode` += `'L1.kime'`. Bacarıq `listening`dir (`skillOf`: `give` varsa).
- **Ekran:** `src/components/design/screens/L1Boards.tsx` → `GiveBoard`.
  - Səhnə: fon şəkli və kodla çəkilmiş masa (SVG). Üç sütun üç dərinlikdə (maketin 1.08 / .92 / 1 və 0 / 30 / 14).
  - Hər başın üstündə balon: `SoundButton` + `GlowLine` + ✓. Danışanın balonu bənövşəyi olur, arxasında işıq yanır.
  - Adama toxunanda çay ona keçir. Yenidən toxunanda, ya da boşqaba toxunanda geri qayıdır.
  - Sürət düyməsi ortaq `SpeedPill`-dir (`AudioPanel`-dən çıxarılıb, hər ikisi onu işlədir).
  - Rənglər `theme.ts` `scene` tokenlərindədir (maketin dəqiq dəyərləri).
  - Şəkillər `assets/screens/l1/` (8 webp, ~256 KB), bun pozaları R1-dəndir.
- **DesignLesson.tsx:**
  - `give` olanda `hearFirst` doğrudur. Bütün sətirlər dinlənməyincə Yoxla sönükdür (`heardAll`). Kömək söndürdüyü adamı dinləmək lazım deyil. Dinləmə sübutu da `heardAll`-dan götürülür.
  - `speak(..., onEnd)`: sətir sona qədər çalınanda yalnız o adam ✓ alır. Kəsilən sətir (`sequence` başqa sorğu ilə dəyişib) sayılmır.
  - Səs xətası olanda “Yenidən dinlə” sonuncu çalınan adamın sətrini təkrarlayır.
  - Sətirlər yoxlamadan sonra açılır. Məşqə aparan ilk səhvdən sonra açılmır (`hidePlaces`, L1_08). “Mətnlə davam et” ilə də açılır.
  - Məşqdə yenə səhv olanda: çay düz adama keçir (`revealed()`), adamın ətrafı qırıq narıncı xətlə çəkilir (L1_10).
  - Düz cavabda hədəf öz səsi ilə “Thanks!” deyir (350 ms sonra, kart dəyişəndə taymer ləğv olunur). Paneldə “TƏLƏFFÜZÜ DİNLƏ” hədəfin sətrini diktorla oxuyur.
  - Panel açılanda səhnə panelin üstünə qalxır. Bu, çatdakı C variantının `chatUp` yoludur (maket L1_07).
- **Yoxlamalar:**
  - `check-screens`: `L1.kime` qaydaları (üç nəfər, variant = adamlar, hədəfin danışan pozası var, hədəflə eyni sətir yoxdur, hər səhv adamın izahı var, `fewerDrop` hədəf deyil və ən azı iki adam qalır, audio / heard / chatPick yoxdur). Hər qayda sındırılmış nüsxə ilə sınanır.
  - `check-voice-identity`: iki yeni `speak` çağırışı siyahıya əlavə olundu, səs datadan gəlir (`p.voice`, `to?.voice`). `voicedLines` hər sətri öz səsinə yazır.
  - `task-words`: L1-də hədəf hədəfin sətridir, adı deyil.
  - `check-taught`: L1 sətirləri və “Thanks!” öyrədilmiş sözlərlə yoxlanır (özünü yoxlama ilə). `check-screens`: hər şəkil yalnız öz səsi ilə danışır (`giveArt.ts`).
  - Opus rəyi (7 tapıntı) düzəldildi: başqa səs çalanda heç bir balon yanmır, “Thanks!” deyəndə hədəfin balonu yanır; söndürülən adamın ▶ düyməsi yoxdur; ekran oxuyucu üçün `accessibilityState`; `AppText` (şrift limiti, R1-də də); təkrar raundunda səhvdən sonra düz adam lövhədə işarələnir.
  - `check-all`: 61 keçdi, 0 səhv, 0 paket yoxdur.

## 2. Edilmədi (açıq deyirəm)
1. **Avtomatik dinləmə yoxdur.** Maket “bir dəfə özü çalınır, kodda olduğu kimi” deyir, amma tətbiqdə dinləmə tapşırığı özü çalmır (yoxladım). Kodda olduğu kimi saxladım. Öyrənən hər balona özü toxunur. Sahibin sualıdır.
2. **“Hamısı” düyməsi yoxdur** (yeni element, sahibin təsdiqi lazımdır, L1_plan 84). Onun yerində boş sahə var ki, boşqab ortada qalsın.
3. **Ağız hərəkəti və nəfəs yoxdur.** Pozalar neytraldır. Yalnız düz cavabdan sonra hədəfin “danışan” pozası göstərilir.
4. **Sürükləmə yoxdur,** yalnız toxun-toxun (R1 Q9 kimi).
5. **Təkrar versiyası xəritədən fərqlidir:** xəritədə idman klubu və top var, onun şəkli yoxdur. Kafe, su və Lamir götürüldü. Sahibin sualıdır.
6. **Yoxlanmadı paneli** köhnə başlıqla qalır (“Cavab uyğundur”). Maketin “Yoxlanmadı” başlığı ortaq dəyişiklikdir və ayrıca qərar gözləyir.
7. Böyük telefonda (390+) səhnə 314 pt-də qalır, altında boş yer olur. Maketdə səhnə `flex:1` ilə böyüyür. Tətbiqin ümumi sığdırma qaydası şəkli 1-dən böyütmür.

## 3. Codex-ə suallar
- **L1-Q1.** `heardAll` törəmə dəyərdir (`heard || hamı dinlənib`), effektlə `setHeard` deyil. Bütün `heard` yerlərini `heardAll`-a keçirmək lazımdırmı? İndi yalnız Yoxla və dinləmə sübutu ondan istifadə edir. Başqa yerlər (`Field`, `CallPanel`) L1-də yoxdur.
- **L1-Q2.** `speak`-ə `onEnd` parametri əlavə etdim (bir adam = bir sətir). Bu, S1/S3 növbələri üçün də yol ola bilərmi, yoxsa ScreenHost/reducer lazımdır?
- **L1-Q3.** Mətn köməyindən sonra düz cavabda da “Thanks!” deyilir (panel “Cavab uyğundur”). Bu, Yoxlanmadı ilə ziddiyyət yaradırmı?
- **L1-Q4.** `chatUp`-u (C variantı) L1-ə genişləndirdim. Bu, AGENTS 8 baxımından (ortaq element) düzdürmü, yoxsa sahibin ayrıca qərarı lazımdır?
- **L1-Q5.** Şəkil↔səs cədvəli və danışan pozalar bir yerdədir (`src/data/screens/giveArt.ts`): onu tiplər, `L1Boards` və `check-screens` işlədir. S1/S3-də personajların səsi üçün də belə tək cədvəl lazımdırmı (`voiceRole.ts` ilə necə birləşsin)?

## 4. Sahibin qərarını gözləyən suallar — Codex-in fikri lazımdır
Sahib bu sualları Codex-ə də göstərmək istədi. Hər biri üçün tövsiyə və səbəb lazımdır. Son qərar sahibindir.

1. **Avtomatik dinləmə.** Maket “səs bir dəfə özü çalınır, kodda olduğu kimi” deyir, amma tətbiqdə heç bir dinləmə tapşırığı özü çalmır. İndi öyrənən hər balona özü toxunur.
   - Əlavə olunsunmu?
   - Olunsa, bütün dinləmə ekranlarında olmalıdır (AGENTS 8).
   - Texniki risklər nədir: iPhone-un səssiz rejimi, brauzerin avtomatik çalmaya qadağası, öyrənənin hazır olmaması, ekranın sığdırılması bitməmiş səsin başlaması?
2. **Təkrar versiyası.** Xəritədə idman klubu və top var, şəkli yoxdur. Kafe, su və Lamir (hədəf) götürüldü. Eyni bacarıq, başqa yer.
   - Bu kifayətdirmi, yoxsa idman klubunun şəkli çəkilsin?
3. **“Hamısı” düyməsi** (üç sətri ardıcıl çalır). Yeni elementdir. Faydası: öyrənən üç səsi bir yerdə müqayisə edir. Riski: öyrənən hər adamı ayrıca dinləmədən keçə bilər.
   - Əlavə olunsunmu?
   - Olunsa, ✓ işarəsi necə sayılsın?
4. **Ağız hərəkəti L1-də.** İlora və Lamir üçün danışan üz var (S1-dəki `TalkingFace`). Kişi və qadın üçün üz şəkli yoxdur.
   - İndi əlavə olunsun, yoxsa S1-dən sonra?
   - Yalnız bəzi personajların ağzı tərpənəndə qeyri-bərabər görünərmi?
5. **L1_plan-ın 1–5-ci sualları** (`docs/ekran-v2/vizual/v3/L1_plan.md`):
   - nəticə paneli açılanda iki sual sətri gizlənsinmi (indi səhnə qalxanda sətirlər başlığın altına keçir);
   - HD pozalar və gülən pozalar;
   - kodla çəkilən mühitlər.
6. **Böyük telefonda səhnə.** 390+ ekranda səhnə 314 pt-də qalır və altında boş yer olur. Maketdə səhnə `flex:1` ilə böyüyür. Tətbiqin ümumi sığdırma qaydası (`DesignLesson` fit) şəkli 1-dən böyütmür.
   - Səhnə böyüsünmü?
   - Böyüsə, bu bütün şəkilli ekranlara ortaq qayda olmalıdırmı?
7. **“Sözü tamamla”** (`TaskScreens.tsx` ~536). Yoxla-dan sonra cümlə seçilən sözlə oxunur, söz səhv olsa belə. Çatlarda səhv cavabın ▶ düyməsini artıq gizlətdik (sahib, 16 Dek).
   - Orada da gizlədilsinmi?
   - Yoxsa səhv olanda düz sözlə oxunsun?
8. **S1-ə hazırlıq.** L1-də qurulanlardan (danışan işığı, balon, ortaq `SpeedPill`, `speak(..., onEnd)`, şəkil↔səs cədvəli) hansı S1-ə köçürülməli, hansı ayrıca qurulmalıdır?
