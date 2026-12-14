# Antigravity üçün tapşırıq 4 — Canlı söhbət və Zəng: Opus rəyinə görə düzəlişlər

Əvvəlcə bunu işlət: `git pull origin claude/birtalk-word-memory-continue-5e01ur`.

Əvvəlki tapşırığın qaydaları qüvvədədir (`ANTIGRAVITY_KOD_PROMPT.md` §0):
- yalnız bu tapşırığın fayllarını commit et;
- `package.json`, `app.json` və SDK fayllarına toxunma;
- yeni paket və ya yeni səs faylı əlavə etmə;
- `check-taught` və `check-parts` zəiflədilmir.

## Vacib düzəlişlər

1. **Səhvdən sonra "Əla!" çıxmasın.** Yer: `DesignLesson.tsx` ~774, ~799, ~1173.
   - Problem: Canlı söhbətdə bir növbədə səhv seçim olub, sonra öyrənən yenidən seçib bitirib. Tapşırıq düzgün olaraq səhv sayılır və təkrar raunduna düşür. Amma sonda yaşıl "Əla!" vərəqi, uğur titrəməsi (haptic) və `why` mətni çıxır.
   - Düzəliş: ilk səhv yaddaşda qalsın (məs. `liveHadWrong`). Bu halda sonda belə olsun:
     - başlıq: **"Düzgündür"**;
     - alt mətn: **"Bir səhvin var idi — bu tapşırıq təkrarda yenə gələcək."**;
     - uğur titrəməsi olmur;
     - "TƏLƏFFÜZÜ DİNLƏ" kartı qalır.
   - Səhv olmayanda əvvəlki kimi "Əla!".

2. **Adsız danışana "Yeni tanış" yazılmasın.** Yer: `src/utils/liveChat.ts` ~84.
   - Problem: `from: 'other'` (və ya `from` yoxdursa) olan sətirdə "Yeni tanış" yazılır. Amma bəzi prompt-larda həmin adam başqa birisidir: `u5d1_c10` "qonşu", `u5d4_c27` review "qonşu", `u5d5_c27` "kafe işçisi". Ekran prompt-a zidd çıxır.
   - Düzəliş: `other` olan sətirdə ad yazılmır, yalnız avatar görünür (köhnə `MatchBoard`-dakı kimi).

3. **Canlı söhbətdə Kömək düyməsi olmasın.** Yer: `DesignLesson.tsx` ~971, `(task.mode === 'reply' && Boolean(task.hint))`.
   - Problem: köhnə "Cavab cütü" ipuçları ("Əvvəl … sualını tap", "bir cavab artıqdır") növbə-növbə gələn söhbətə uyğun deyil.
   - Düzəliş: `reply` rejimində Kömək düyməsi göstərilmir. Bu, əvvəlki vəziyyətdir. Məzmuna toxunma.

4. **Ekrana sığma (qayda 9).**
   - Opus kodun ölçülərindən təxmin edib, amma ölçməyib: 3-cü növbədə, sıx (dense) rejimdə hündürlük ~488 px alınır, yer isə ~440 px var. Deməli, 360×640-da ekran sürüşə bilər. Səhv vəziyyəti (vərəq + qırmızı balon + "Sorry?") də sərhəddədir.
   - Düzəliş:
     - bitmiş növbələr tək zolaq kimi göstərilsin: yalnız sonuncu bitmiş növbə görünür, əvvəlkilər `✓ 1` sayğacı ilə;
     - sıx rejimdə variant sətirləri kiçik olsun.
   - **Ölç:** ən uzun `reply` tapşırığı + 3-cü növbə + səhv vəziyyəti, 360×640 və 375×667 ölçülərində. Ölçmək üçün veb versiyadan (`npx expo start --web`) və ya `scripts/`-dəki ölçmə yolundan istifadə et.
   - Nə ölçüldü, nə ölçülmədi — dürüst yaz.

## Kiçik düzəlişlər

5. **Variantların ehtiyat yolu.** Yer: `liveChat.ts` ~43.
   - Ehtiyat yolu artıq verilmiş cavabı variant kimi təklif etməsin.
   - ~34-cü sətirdə düz cavab da `trim` olunsun (" X" və "X" ikisi birdən çıxmasın).

6. **`check-live-screens.cjs`-də iki tavtoloji yoxlama** (~45, ~93): eyni təmiz funksiyanı iki dəfə çağırıb nəticəni müqayisə etmək və sabiti özü ilə müqayisə etmək. Bunları ya real yoxlama ilə əvəz et, ya da sil.
   - Məs. əlavə et: `liveChatWrongReact` Bölmə 1, Dərs 5 (`d5_c13`) üçün boş, Dərs 8 üçün "Sorry?" qaytarır.

7. **Zəngdə yoxlamadan sonra digər variantlar itir.** Yer: `DesignLesson.tsx` ~1087.
   - Bu, başqa `choice` ekranlarından fərqli davranışdır (qayda 8).
   - Düzəliş: variantların hamısı qalsın, seçilən qırmızı və ya yaşıl görünsün, düz variant da göstərilsin — digər seçim ekranlarındakı kimi.

8. **Cümlə iki dəfə görünür.** "Mətnlə davam et" açılıbsa (`textVisible`, ~1015), yoxlamadan sonra cümlə iki yerdə çıxır. Bir dəfə görünsün.

9. **`CallPanel` səs çubuğunu kopyalayıb.**
   - Hazırda: `CallPanel` (`parts.tsx` ~242) `AudioPanel`-in sürət düyməsini, ▶ və `GlowLine`-ı kopyalayıb, ▶ isə 22 px-dir (`AudioPanel`-də 24).
   - Düzəliş: ortaq `AudioBar` alt-komponenti çıxar və hər ikisi onu işlətsin. Belə olsa ▶ ölçüsü eyni olar.

## Sonda

1. `node scripts/check-all.cjs` tam yaşıl olmalıdır.
2. Dəyişən fayllarda `npx tsc --noEmit` və `npx expo lint` yeni xəta verməməlidir.
3. Kiçik commit-lər et (azərbaycanca), sonra push et.
4. Hesabat ver:
   - commit-lər;
   - hər bənd: düzəldildi / düzəldilmədi və səbəbi;
   - sığma ölçüsü — rəqəmlərlə;
   - `check-all` nəticəsi.

Sonra Claude eyni Opus agentlə bütün işi yenidən yoxlayacaq.
