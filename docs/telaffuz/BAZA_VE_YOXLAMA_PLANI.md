# Ortaq tələffüz bazası və `check-pronunciation`

**Qurulub (2-ci mərhələ, 18 Dek 2026).** Aşağıdakı §1–§5 1-ci mərhələnin planıdır (tarix üçün saxlanılıb). Qurulan forma planından bir neçə yerdə fərqlənir:
- Baza: `src/data/pronunciation/en.json` — 214 söz (197 `dict`, 17 `cmu`), 164 cümlə (`checked`; 3-ü `manual`: Lamir, Quliyev, Həsənova adlarının vurğusu sahibin qərarını gözləyir), 26 hərf adı (`AlphabetBoard`).
- Dərs faylları dəyişmədi: oxunuşu `withPronunciation` (`src/data/pronunciation/index.ts`) dərs siyahısı qurulanda qoyur. Səbəb: başqa söhbət eyni dərs fayllarında işləyir, ~60 faylda sahə dəyişmək konflikt yaradardı.
- `pron-suggest` skripti yazılmadı; bazanı yaradan skript arxivdədir (`baza/gen_db.cjs`). Yeni söz qaydası: `STANDART_EN.md` §7.
- Görünüş: `src/components/design/Reading.tsx` (Yeni söz kartı, söz pəncərəsi, Lüğətim, Əlifba lövhəsi); "Dinlə və təkrarla" vurğusu `src/data/pronunciation/stress.ts` (`splitStress`) — 22 görünməyən vurğu indi görünür.
- `scripts/check-pronunciation.cjs` check-all-a avtomatik qoşulur (CI daxil).

## 1. İndiki vəziyyət (koddan)
- Tələffüz 4 yerdə saxlanır:
  - **Yeni söz kartında:** `WordCard.pronunciation` (IPA) və `WordCard.reading`.
  - **Dərsin lüğətində:** `vocabulary[].pronunciation` və `vocabulary[].reading`.
  - **"Dinlə və təkrarla" kartında:** `repeat.reading` və `repeat.stress`.
  - **İzah mətnlərinin içində:** sərbəst yazı (“feyvərit”, bı-NE-nız, KO-fi, under-STAND).
- Eyni söz hər dərsdə əllə təkrar yazılır, ortaq mənbə yoxdur. Fərqlər buradan yaranır.
- IPA Yeni söz kartında göstərilmir (`LearnView`: `void ipa`). Yalnız Lüğətimdə çıxır (`DesignLesson.tsx` ~2013).
- Oxunuşun görünüşü `Reading` komponentindədir (`TaskScreens.tsx` ~985). Hamısı ExtraBold-dur, **…** hissəsi narıncıdır.

## 2. Baza (təklif)
Fayl: `src/data/pronunciation/en.json` (dilə görə ayrı fayl: `de.json`, `ru.json`). Tətbiqə yalnız istifadə olunan sözlər düşür, kiçik bir JSON olur.

```jsonc
{
  "lang": "en", "accent": "en-US", "standard": "docs/telaffuz/STANDART_EN.md",
  "words": {
    "favorite": {
      "ipa": "/ˈfeɪvɚɪt/", "reading": "FEY-və-rit",
      "alts": [{ "reading": "FEYV-rit", "ipa": "/ˈfeɪvrɪt/", "when": "tez danışıqda, cümlədə" }],
      "pos": "adj", "silent": null,
      "cmu": "F EY1 V ER0 IH0 T",
      "status": "cmu",            // pending → cmu → dict (Cambridge US / Oxford NAmE; MW yalnız əl ilə) → expert (sahib/ekspert dinlədi); manual = lüğətdə yoxdur (adlar, hərf-hərf deyilən sözlər), səbəbi yazılır
      "sources": ["cmudict"], "checked": "2026-12-18"
    },
    "read#present": { "ipa": "/rid/", "reading": "riid", "pos": "verb" },   // meyə/nitq hissəsinə görə fərqli tələffüz
    "read#past":    { "ipa": "/rɛd/", "reading": "red",  "pos": "verb" }
  },
  "phrases": {
    "nice to meet you": { "reading": "nays tə MİİT yuu", "stress": ["meet"], "weak": ["to→tə"], "status": "cmu" }
  }
}
```
- **Söz** bir dəfə yazılır. Dərs kartı `reading` sahəsini yazmır, oxunuşu bazadan götürür. Kartda `reading` qalarsa, bazadakı ilə eyni olmalıdır.
- **İfadə və cümlə** ayrıca girişdir. Onun oxunuşu sözlərdən avtomatik yığılmır: zəif formalar, əsas vurğu və birləşmə əllə yazılır, sonra yoxlanır.
- **Eyni yazılan, fərqli deyilən söz** (`read#past`, `live#adj`) açarla ayrılır. Kart hansı mənanı işlədirsə, onu göstərir.
- **İzah mətnlərindəki oxunuşlar** (“feyvərit”) `{{pron:favorite}}` kimi işarə ilə bazadan götürülür, ya da bazaya uyğunluğu yoxlanılır.

## 3. `scripts/check-pronunciation.cjs` (plan)
Yoxlama `check-all` tərəfindən avtomatik götürülür. `check-all` qovluqdakı bütün `check-*.cjs` fayllarını işlədir, yəni GitHub-da da hər push-da işləyəcək.

**Məcburi xəta** (yalnız etibarlı müəyyən olunanlar):
1. Yeni söz kartında, lüğətdə, "Dinlə və təkrarla"da, Bölmə 5+ "yeni söz" vurğusunda olan söz və ya ifadənin bazada girişi yoxdur.
2. Dərsdəki `reading` və ya `pronunciation` bazaya ziddir. Yalnız bazadakı `alts` qəbul olunur.
3. Format pozulub:
   - icazəli hərflərdən kənar simvol var (ı, g, x, w xüsusi işarəsiz);
   - çoxhecalı söz girişində BÖYÜK heca tam bir deyil;
   - təkhecalı söz girişində böyük hərf var. Bu qayda yalnız söz girişlərinə aiddir, cümlələrə yox: cümlədə MİİT kimi böyük heca normaldır;
   - `**…**` içində th, dh, w, ng və onların böyük formasından (**TH**, **W**) başqa şey var;
   - IPA slash-sız yazılıb, ya da UK simvolu var: ɒ, əʊ, ɪə, eə, ʊə, ɜː. Sözün sonundakı /ə/ xəta **deyil**: banana, umbrella, America US-də də ə ilə bitir.
   - IPA standartın §2a yazılışına uymur: ː, /ər/, /ɜr/.
   - Latın böyük "I" var (Azərbaycan dilində o, ı-nın böyüyüdür; olmalıdır İ).
4. IPA-dakı əsas vurğu (ˈ) ilə oxunuşdakı BÖYÜK heca fərqli hecadadır. Oxunuşda heca defislə ayrılan qrupla sayılır. IPA-da hər sait nüvəsi bir heca sayılır, diftonq bir dəfə. Alternativlər öz IPA-ları ilə tutuşdurulur. Heca sayı uyğun gəlməsə, xəta yox, xəbərdarlıq verilir.
5. Bazada `lang`/`accent` kursun dili ilə uyğun deyil. DE/RU faylının `standard` sahəsi öz sənədini göstərmir. Ya da DE/RU faylında EN işarələri var (**w**, **dh**).
6. Status `pending` olan giriş dərsdə işlədilir. Yəni yeni söz yoxlanmadan əlavə olunub.
   - CMUdict-də və lüğətlərdə olmayan sözlər üçün `manual` statusu var: adlar (Lamir, Guliyev, Hasanova), hərf-hərf deyilən sözlər (B-A-K-U). Belə girişdə səbəb və kimin yoxladığı yazılır.
   - Lüğətdə ayrıca girişi olmayan törəmə və birləşmə formaları (where's, years, twenty-five) `manual` olmur. Onların statusu tərkib hissələrindən götürülür: where + 's, year + s, twenty + five.

**Xəbərdarlıq** (xəta deyil, hesabata düşür; fonetik ekspertizanı əvəz etmir):
- IPA CMUdict-dən fərqlidir və bazada `alts`-da da yoxdur.
- Hələ `dict`/`expert` statusu almamış sözlərin siyahısı.
- Səs faylı ilə yazılı oxunuş arasında yoxlanmamış cütlər. Bunları qulaqla dinləmək lazımdır, avtomatik "yoxlandı" sayılmır.

**Yeni söz üçün köməkçi:** `scripts/pron-suggest.cjs <söz>`. Bu skript CMUdict-dən IPA götürür, standarta görə qaralama oxunuş təklif edir və girişi `pending` statusu ilə yazır. İnsan yoxlayıb statusu qaldırır. CMUdict repoya tam qoyulmur. Lazım olanda yüklənir (`raw.githubusercontent.com`, açıqdır). Yoxlama yalnız girişdəki `cmu` sahəsi ilə işləyir.

## 4. Gələcək dərslər üçün qayda (BIRTALK.md-yə əlavə olunacaq)
1. Dərs yazılmazdan əvvəl sözlər bazada axtarılır. Söz varsa, oxunuşu təkrar yazılmır.
2. Söz yoxdursa, `pron-suggest` ilə giriş açılır, yoxlanır, sonra dərsə düşür. `check-pronunciation` `pending` statusunu buraxmır.
3. Cümlənin oxunuşu ayrıca yazılır: zəif formalar, əsas vurğu, birləşmə.
4. DE və RU üçün ayrıca standart sənədi (`STANDART_DE.md`, `STANDART_RU.md`) və ayrıca qayda modulu yazılır. İngilis qaydaları onlara keçmir.

## 5. Səs faylları
Səs faylları avtomatik dəyişdirilmir. Yazılı oxunuşla səs arasında fərq ehtimal olunan yerlər `AUDIT_HESABATI.md` §5-dədir. Onlar dinlənmədən "yoxlanıb" sayılmır.
