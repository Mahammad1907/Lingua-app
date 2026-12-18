# Yekun kod rəyi (Opus, 18 Dek) — yalnız oxunub, heç nə dəyişdirilməyib

Yoxlamalar işlədildi: check-screen-askact PASS (§5.8b daxil), check-voice-identity PASS, check-letter-case ok,
check-remote-images **QIRMIZI** (aşağıda, gözlənilən ardıcıllıq məsələsi).

## ORTA

### M1. Azərbaycan cavabında ingilis klaviaturasının böyük “I” hərfi indi rədd olunur (regressiya)
`src/utils/letterCase.ts:11`, `src/utils/answerCheck.ts:71-86, 97-107`
- bug: az üçün `I → ı`. Öyrənən ingilis klaviaturasında `İ` yerinə `I` yazanda (cümlə əvvəlində böyük hərf) əvvəllər `toLowerCase()` → `i` idi və qəbul olunurdu. İndi `ı` olur.
- ssenari (işlədilib): `isAnswerCorrect('Iki','iki','az')` → **false**; `'Iş'/'iş'` → **false** (≤3 hərf, səhvə icazə 0). Uzun sözlərdə (`Isti`, `Ingiltərə`) keçir, amma yazı səhvi icazəsini xərcləyir. Bunun təsir etdiyi yerlər: `VocabularyTest` en→az və `placementTests` (`answerLang: 'az'`).
- düzəliş: hədəf (düz cavab) az qaydası ilə kiçildilsin. Öyrənənin yazdığı `I` isə hər iki cür sınansın (`ı` və `i`), biri uyğun gəlsə düzdür. Beləliklə dil qaydaları qarışmır və klaviatura cəzalandırılmır. `check-letter-case`-ə `Iki/iki`, `Iş/iş` testi əlavə edilsin. Əks hal da qalsın: `ılan ≠ ilan`, əgər hədəf `İlan`-dırsa.

### M2. KindChip: tam etiket ekran oxuyucusuna çatmaya bilər
`src/components/design/parts.tsx` (görünən `s.kind` View-u, `accessibilityLabel={…full…}`)
- bug: etiket `accessible` olmayan View-dadır. iOS-da RN `accessibilityLabel`-i yalnız `accessible` element üçün istifadə edir, ona görə VoiceOver içindəki Text-i oxuyur. Əvvəl bu fərq etmirdi, çünki görünən mətn tam idi. İndi görünən mətn qısa forma ola bilər (“DƏRS 3 · DANIŞIQ”) və “1-ci hissə” ekran oxuyucusunda itir. Sahibin tələbi: “tam məlumat ekran oxuyucusunda saxlanılsın”.
- düzəliş: həmin View-a `accessible` və `accessibilityRole="text"` əlavə edilsin. Görünən Text içəridə qala bilər.

## AŞAĞI

### L1. Zədəli şəkil yenidən yüklənəndən sonra da gizli qalır; S2 kölgə və effektləri şəkilsiz çəkir
`src/components/design/RemoteImage.tsx:12-16`, `S2Act.tsx` `useHas`
- bug: `broken` lokal yol URI-si ilə yadda qalır. URI sabitdir (`cache/images/shared/<id>.webp`). Fayl atılıb yenidən yüklənəndə (`notify`) eyni URI qayıdır, `broken === uri` olduğu üçün komponent remount olunana qədər fallback göstərir. Bu vaxt S2-də `useHas` true qaytarır, ona görə `Contact` kölgəsi, süd axını və şəkər dənələri fincansız çəkilir (“heç nədən axın”).
- düzəliş: `broken` ilə birlikdə `version` də saxlanılsın (və ya `RemoteImage` `key={version}` ilə qurulsun). Yaxud `useHas` `broken`-i nəzərə alsın.

### L2. Südlü fincan şəkli olmasa, süd qəhvəni açmır
`S2Act.tsx` (`hasCup` yalnız `cupArt.src`-ni yoxlayır)
- ssenari: `coffee_black` yüklənib, `coffee_milk` yüklənməyib (bir yükləmə alınmayıb). Süd tökülür, amma rəng dəyişmir. Səhv sayılmır, tapşırıq həll olunur, sadəcə sahibin “süd açır” qaydası görünmür.
- düzəliş: süd effekti üçün `hasMixed` şərti, və ya `mixed` olmayanda heç olmasa axın göstərilməsin.

### L3. KindChip ölçü keşi şrift ölçüsü dəyişəndə köhnəlir
`parts.tsx` `chipWidths` (modul səviyyəsində Map)
- ssenari: tətbiq açıq ikən sistem şrift ölçüsü (Dynamic Type) böyüdülür. Köhnə enlər seçimi səhv edə bilər və `numberOfLines={1}` olduğu üçün “…” çıxa bilər. Nadir haldır.
- düzəliş: açara `PixelRatio.getFontScale()` əlavə edilsin.

### L4. check-remote-images hazırda qırmızıdır (kod xətası deyil, ardıcıllıq)
- 4 şəkil `ready: true`-dur, amma `images-remote/` commit olunmayıb və `REMOTE_IMAGES_BASE` köhnə commit-dir. Telefon belə qalsa 404 alar (oflayn kimi zərərsiz davranır). Lazımi ardıcıllıq: əvvəl şəkillər commit olunur, sonra `REMOTE_IMAGES_BASE` həmin commit-ə dəyişdirilir, sonra check-all yaşıl olur. Push olunmamış commit raw.githubusercontent-də görünməz.

## Yoxlandı, problem tapılmadı
- **S2 yekunu:** çayda şəkər rəngi dəyişmir (çayda `mixed` yoxdur, yalnız dənələr və halqa var). Süd qəhvəni açır (`coffee_milk` şəklinin özü görünür). Kodla çəkilmiş fincan, qab və fiqur qalmayıb; kodla yalnız kölgə, axın, dənə, halqa və hərəkət çəkilir. Tökmə həndəsəsi (əvvəl translate, sonra mərkəz ətrafında rotate) düz hesablanıb. Şəkil yoxdursa, heç nə çəkilmir: düymələr, cavab və nəticə işləyir, səhv yazılmır. `SCREENS_WAITING` hələ `u6d2_c07`-ni saxlayır. Manifest gözləyən ekranın sətirlərini əvvəlcədən siyahıya alır; ekran açılanda dublikat olmur (Map). §5.8b real kartı real qiymətləndirici ilə yoxlayır.
- **Uzaq şəkillər:** `.part` faylı, sonra `moveSync` ilə ad dəyişmə. Yarımçıq fayl heç vaxt görünmür. `inflight` eyni faylın iki dəfə yüklənməsinin qarşısını alır. Səhv sayğacı, bölmə üzrə tək işləmə, `finally` təmizləmə yerindədir. Yükləmə ilə `useRemoteImage` arasında race yoxdur: `notify` yalnız ad dəyişəndən sonra gəlir. Unmount təhlükəsizdir (`useSyncExternalStore` abunəni silir).
- **KindChip:** “…” işlənmir (`numberOfLines` 1/2, kiçilmə ən azı 0.8-ə qədər). Yuva (slot) enini görünən çip deyil, gizli “ghost” mətn verir, ona görə ölçü salınıb-dayanmır. Bütün ekranlar eyni komponenti istifadə edir; `TaskScreens` massiv context-i düzgün ötürür. İlk kadrda çip `opacity: 0` olur, kart onsuz da fade ilə açıldığı üçün yanıb-sönmə görünmür.
- **Üçüncü yad adam səsi:** `VoiceRole`, `StrangerVoice`, `SV`, TEMPO/RATE, `ROLES`, `STRANGER` siyahılarının hamısı yenilənib. `roleOfWho` `strangerM2`-ni heç vaxt təxmin etmir. `LipRole` lazım deyil, çünki bu adamın şəkli yoxdur. `tts-generate` `cloudVoice`-u götürür, manifest `clip` boş olsa da rolu qəbul edir. 19 fayl tətbiqin içindədir (Bölmə 2). check-voice-identity PASS.

---
# Re-check (düzəlişlərdən sonra)
- **M1 bağlandı.** `Iki/iki`, `Iş/iş`, `Ingiltərə/ingiltərə` → true (işlədildi); check-letter-case ok.
  Yeni yanlış müsbət cavab yoxdur. I→İ variantı köhnə `toLowerCase()` (I→i) ilə eyni çıxır. Ona görə qəbul olunan cavablar = köhnə ∪ az-düzgün. Əvvəl rədd olunan heç bir səhv cavab indi qəbul olunmur. Yalnız `Ilan`→`ilan` kimi qeyri-müəyyənlik qalır, o da əvvəldən var idi və klaviaturadan qaçılmazdır.
  Kiçik qeyd: bütün `I` hərfləri birlikdə dəyişir. Bir cavabda iki fərqli niyyətli `I` olsa (`Işıq Isti`), hər söz səhv icazəsinə düşür. ≤3 hərfli sözdə rədd oluna bilər. Bu çox nadirdir, problem kimi saymıram.
- **M2 bağlandı.** `accessible accessibilityRole="text"` + tam etiket.
- **L1 bağlandı, dövr yoxdur.** `onError` → `discard` (fayl silinir, `uri` undefined olur) → `setBroken(uri#version)`. Yeni versiya yalnız yükləmə və ya atma ilə gəlir. Silmə uğursuz olsa belə, hər `notify` ən çoxu bir təkrar cəhd verir, sonsuz dövr olmur.
- **L2 bağlandı.** Qəhvədə `hasMixed` olmasa, qab, axın və effekt yoxdur. Düymələr və tapşırıq işləyir.
- **L3 bağlandı.** Açarda `getFontScale` var.
- **L4** commit ardıcıllığı — koordinatorda.
Nəticə: **OK**.
