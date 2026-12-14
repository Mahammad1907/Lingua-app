# Antigravity üçün tapşırıq 3 — Canlı söhbət və Zəng ekranlarının kodu

Maket təsdiqləndi (istifadəçi, 9 Dek 2026): `docs/previews/ekranlar/antigravity-maket.html` (v2).
İndi bu iki ekranın **kodunu** yaz.

## 0. Başlamazdan əvvəl

1. `git pull origin claude/birtalk-word-memory-continue-5e01ur`. İş yalnız bu budaqda gedir.
2. Bu faylları oxu:
   - `AGENTS.md`;
   - `docs/BIRTALK.md`: §1 (qaydalar), §2 (dərs qaydaları);
   - `docs/EKRAN_STRATEGIYASI.md` §10 (qərar);
   - `docs/MENTIQ_YOXLAMASI.md`;
   - `docs/YOXLAMA_SIYAHISI.md`.
3. **Toxunma:**
   - `package.json`, `package-lock.json`, `app.json`, SDK faylları, `ios/` və `android/`;
   - öz kompüterindəki commit olunmamış dəyişikliklər (`LaunchSplash.tsx`, `_layout.tsx`, `launch-hybrid.wav`, `Lingua-preview/`).

   Commit-ə yalnız bu tapşırığın fayllarını sal (`git add <fayl>`, `git add -A` yox).
4. Yeni paket əlavə etmə. Yeni səs faylı yaratma və tətbiqə qoşma (qayda 16: tətbiqin ölçüsü böyüməsin).

## 1. Canlı söhbət — `match`, `mode: 'reply'`

Bu tip tapşırıqlar ~27 ədəddir: dərslərdə, imtahanlarda (`unit1/exam.ts`, `unit3/exam.ts`), `review` variantlarında və pool-larda.

**Hazırkı yer:**
- `src/components/design/DesignLesson.tsx` ~985-ci sətir: `MatchBoard`;
- `src/components/design/TaskScreens.tsx` ~309-cu sətir: `MatchBoard`, `reply` rejimi.

**Nə edilir:**
- **Komponent.** Yeni komponent: `src/components/design/LiveChat.tsx`. `mode: 'reply'` olan bütün tapşırıqlar `MatchBoard` yerinə bu komponentlə göstərilir. `meaning` və `order` rejimləri dəyişmir.
- **Görünüş və mətnlər maketdən götürülür.** Komponentlər mövcud koddan işlədilir: `Avatar`, `SoundButton` (▶), `KindChip`, `ChoiceOption`, `MainButton`, `ResultPanel` (`LessonSheets.tsx`) və `ChatTimeline` üslubu. Rəng və ölçülər `theme.ts`-dəndir. Yeni oxşar komponent yazma.
- **Növbələr.** `rows` sırası ilə hər dəfə bir sual gəlir. Sualın balonu danışanın avatarı (`from`) və adı ilə göstərilir, balonda ▶ var. Kartın başlığı "Kafedə söhbət" deyil. Başlıq ümumidir: "Söhbət" + `N / M`.
- **Variantlar.** Variantlar hələ verilməmiş `az` cavablarından və `extra`-dan yığılır. Maketdəki kimi ən çox 3 variant olur, onlardan biri mütləq düz cavabdır. Variantların sırası sabit qaydadır, hər açılışda təsadüfi dəyişmir.
- **Səhv seçim:**
  - Öyrənənin balonu qırmızı olur və üstündən xətt çəkilir. Səhv cümlə səsləndirilmir.
  - Qarşı tərəf reaksiya verir. Yeni sahə `MatchTask.wrongReact?: string` əlavə olunur, standart dəyəri `"Sorry?"`-dir.
  - Reaksiya **yalnız bu söz o dərsə qədər öyrədilibsə** göstərilir. "Sorry?" Bölmə 1, Dərs 7-də öyrədilir. Ondan əvvəlki dərslərdə reaksiya göstərilmir, yalnız nəticə vərəqi çıxır.
  - Nəticə vərəqi (`ResultPanel`) söhbəti örtmür. Maketdəki kimi yığcam olur, düyməsi "Yenidən seç"-dir. Öyrənən eyni növbədə yenidən seçir.
- **Qiymətləndirmə dəyişmir:**
  - Tapşırıqda ən azı bir səhv seçim olubsa, tapşırıq **səhv** sayılır. Bu, indiki səhv cavabla eyni yolla olur, eyni funksiyalarla: səhv növü (`variants`), təkrar növbəsi, bacarıq halqası, `carry`, statistika.
  - Yenidən seçmək nəticəni "düz"ə çevirmir.
  - Mövcud qiymətləndirmə yolunu tap və işlət, yenisini yazma.
  - Səhv olan növbədə izah olaraq hazırkı `variants` mətni göstərilir.
- **Son.** 3 növbə yaşıl olur və "Əla!" vərəqi açılır (mətni `why`-dandır). "TƏLƏFFÜZÜ DİNLƏ" kartında düz cavablar ▶ ilə dinlənilir.
- **Hər yerdə işləməlidir:** dərsdə, Gündəlik təkrarda (`review:` / `extra:` sessiyaları), pool-da, imtahanda və təkrar raundunda (`!reviewing` yolu).

## 2. Zəng — `choice` + `audio`, yalnız `callKind` olan tapşırıqlar

- **Yeni sahələr** (`src/data/designLessonTypes.ts`, `ChoiceTask`):
  - `callKind?: 'video' | 'phone' | 'voice'`;
  - `callReact?: { who: 'G' | 'B' | 'F' | 'other'; text: string }`.
- **Zəng ekranı yalnız `callKind` verilmiş tapşırıqda açılır.** Başqa dinləmə tapşırıqları dəyişmir. Avtomatik təxmin etmə: prompt-dan "zəng" sözünü axtarıb ekranı dəyişmə.
- **`callKind` əlavə et:**
  - `u4d5_c05`-ə (pilot);
  - prompt-unda açıq-aydın video zəng, telefon zəngi və ya səsli mesaj olan **dinləmə** `choice` tapşırıqlarına. Hər birini özün oxu. Üz-üzə danışıq olan tapşırığa əlavə etmə (`MENTIQ_YOXLAMASI.md`).
  - Siyahını hesabatda ver: id və prompt-un ilk sətri.
- **Görünüş maketdəki kimidir:**
  - başlıq "Zəng"-dir, `KindChip` "ZƏNG" olur (ikon `phone`);
  - danışanın böyük avatarı (~76 px), adı və "Video zəng" / "Telefon" / "Səsli mesaj" nişanı;
  - kodun öz səs kartı içindədir: ▶, sürət 1x, `GlowLine`;
  - cümlənin yazısı **yalnız cavabdan sonra** görünür.
- **Səhv cavab:** hazırkı nəticə vərəqi olduğu kimi qalır. Orada "Yenidən dinlə" kiçik düyməsi var, əsas düymə qırmızı "Davam et"-dir. Qiymətləndirmə dəyişmir.
- **Düz cavab:** `callReact` varsa, onun balonu (avatar + mətn + ▶) göstərilir. `u4d5_c05` üçün `{ who: 'F', text: 'Oh, OK!' }`.
  - `callReact.text`-də öyrədilməmiş söz ola bilməz, bunu `check-taught` yoxlamalıdır.

## 3. Səs

- "Sorry?", "Oh, OK!" kimi reaksiya sətirləri üçün **yeni səs faylı yaratma**.
- `src/data/audioFiles.ts`-də yazısı ola bilər. Yoxdursa, tətbiq yazısı olmayan sətrə nə edirsə, eyni şeyi et.
- Hesabatda yazısı olmayan sətirləri siyahıla.

## 4. Ekran sığması (qayda 9)

- Dərs ekranları sürüşmür, iPhone və Android-də eynidir.
- Mövcud `DenseFit` / `TalkFit` / `fit.ts` mexanizmini işlət: əvvəl şəkillər kiçilir, sonra kart.
- Ən uzun `reply` tapşırığını və ən uzun zəng prompt-unu 360×640-da yoxla: brauzerdə `npx expo start --web` və ya mövcud `scripts/`-dəki ölçmə yolu ilə.
- Nə yoxlanılıb, nə yoxlanılmayıb, dürüst yaz. Telefonda test etmisənsə belə yazma, əgər etməmisənsə.

## 5. Yoxlamalar

- **Yeni skript:** `scripts/check-live-screens.cjs`. Onu `check-all`-a əlavə et. Digər `check-*.cjs` skriptləri kimi yazılır: TS require zamanı, zustand/AsyncStorage mock. Yoxlayır ki:
  1. hər `mode: 'reply'` tapşırığında ən azı bir növbə üçün düz cavab variantlarda var, variantlar 2–3 ədəddir və təkrarlanmır;
  2. `wrongReact` göstərilən hər dərsdə onun sözləri o dərsə qədər öyrədilib (`check-taught` məntiqi işlədilir, kopyalanmır);
  3. `callKind` yalnız `choice` + `audio` olan tapşırıqdadır;
  4. `callReact.text` öyrədilmiş sözlərdən ibarətdir;
  5. `DesignLesson` `reply` rejimini `LiveChat` ilə göstərir. Bu struktur yoxlamadır: köhnə `MatchBoard` reply yolu qalmamalıdır.
- `check-taught` və `check-parts` **heç vaxt zəiflədilmir**. Problem çıxsa, məzmunu düzəlt.
- `node scripts/check-all.cjs` tam yaşıl olmalıdır (Linux-da GitHub CI də işləyir).
  - Windows-da CRLF/yol fərqinə görə düşən 3 skripti də düzəlt, əgər səbəb skriptin özündədirsə: məs. `\r\n` nəzərə alınmır və ya yol `/` ilə yazılıb. Səbəb səndə yerli mühitdirsə, düzəltmə, sadəcə yaz.
- Dəyişən fayllar üçün `npx tsc --noEmit` və `npx expo lint`. Yeni xəta olmamalıdır.

## 6. Sənədlər

- **`docs/BIRTALK.md`:** kod xəritəsinə `LiveChat.tsx` və Zəng ekranını əlavə et, `callKind`, `callReact` və `wrongReact` qaydalarını 1–2 sətirlə yaz.
- **`docs/YOXLAMA_VE_ISLER.md` §1 (telefonda yoxlanmalı):**
  - Canlı söhbət: B5 D2 tapşırıq 11, səhv seçim + yenidən seç;
  - Zəng: B4 D5 tapşırıq 5;
  - kiçik ekran.

## 7. Commit və hesabat

Commit-lər kiçik və mənalı olsun (azərbaycanca). Sonra push et.

Hesabat (azərbaycanca, qısa):
1. Commit-lər və dəyişən fayllar.
2. `check-all` nəticəsi (rəqəmlə), tsc və lint.
3. `callKind` verilən tapşırıqların siyahısı.
4. Sığma: nə ölçüldü, harada.
5. Yazısı olmayan səs sətirləri.
6. Bilərəkdən etmədiklərin və açıq suallar.

Bundan sonra Claude işi bir Opus agentlə yoxlayacaq. Onun tapdığı səhvləri sən düzəldəcəksən.
