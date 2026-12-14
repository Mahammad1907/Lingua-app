# Mərhələ 1 — Audit

Bütün rəqəmlər koddan skriptlə çıxarılıb (`designLessons`, `skillOf`, `voicedLines`, `audio_manifest.json`, `audioFiles.ts`, `remoteAudioFiles.ts`).
Xam məlumat: `node scripts/audit-tasks.cjs <qovluq>` hər tapşırığın tam məzmununu, review versiyasını, qonşu kartlarını, bacarığını və səs vəziyyətini JSON-a yazır. Bu yalnız hesabatdır, check-all-a daxil deyil. 640 tapşırığın xəritəsi (Mərhələ 3) bu JSON-dan qurulacaq.

## 1. Saylar (dəqiq)

| Nə | Say | Qeyd |
|---|---|---|
| Dərs tapşırığı (unikal ID) | **640** | Təkrar ID yoxdur. |
| — onlardan imtahan tapşırığı | 85 | 6 bölmə imtahanı. **640-ın içindədir**, ayrıca sayılmır. |
| Dərs hissəsi (+ imtahan) | 79 + 6 = 85 | |
| Review versiyası (dərs tapşırıqlarında) | **555** | 640 − 85: imtahan tapşırıqlarının review-u yoxdur. |
| Pool tapşırığı (unikal ID) | **159** | Hamısının review versiyası var (159). |
| Bacarıq yoxlaması | 0 ayrıca tapşırıq | İş vaxtı hissələrdən və pool-dan yığılır (`skillCheckSession.ts`). Ayrıca xəritə lazım deyil. |
| Gündəlik təkrar | 0 ayrıca tapşırıq | Tapşırıqların review versiyalarından yığılır (`reviewSession.ts`). |

Bölmələr üzrə: B1 89 · B2 127 · B3 127 · B4 110 · B5 108 · B6 79.

## 2. Köhnə bacarıq balansı (təsdiqləndi)

| | Danışıq | Yazı | Dinləmə | Oxu |
|---|---|---|---|---|
| Dərs tapşırıqları (640) | 169 | 147 | 110 | 214 |
| Pool (159) | 0 | 3 | 28 | **128** |

Pool-un 80%-i oxudur (seçim və cütləmə). Pool dəyişmədən "0% Duolingo" alınmır.

## 3. Dərs hissələrinin ölçüsü

85 hissə: tapşırıq sayı 4–15, median 7. **35 hissədə ≤6 tapşırıq var.**
Nəticə: "hər hissədə ≥5 növ" kimi sərt müxtəliflik qaydası kiçik hissələrdə riyazi olaraq çətindir. Hədd hissənin ölçüsünə görə olmalıdır.

## 4. ChatGPT-nin ilkin audit rəqəmlərinin yoxlanması

| ChatGPT dedi | Yoxlama | Nəticə |
|---|---|---|
| 640 unikal ID | 640, təkrar yoxdur | ✔ düzdür |
| Bölmə 1-də aktiv sıraya görə 3 ardıcıl cüt (kataloq 11 deyir) | Real kart sırası ilə: 3 cüt (d1_c11a–c11b S1, d5_c02–c04 L1, d7_c02–c05 L1); bilavasitə qonşu kart kimi yalnız 1 | ✔ ChatGPT düzdür. Kataloqdakı "11" ID nömrəsinə görə sayılmışdı, kart sırasına görə yox — **kataloq V1-də səhv idi**. |
| 51 qeyri-müəyyən təyinat (34 "Sözü tamamla" B2–B4, 17 "Söhbəti tamamla" B5–B6) | "Sözü tamamla" B2–B4: 10+15+9 = 34 ✔. "Söhbəti tamamla" B5–B6: 23, onlardan bir qismi kataloqda ID ilə yazılıb | ✔ təxminən düzdür. V1 kataloqu bu sətirləri ID-siz, sayla bölmüşdü. Mərhələ 3-də hər ID ayrıca təyin olunacaq. |
| 53 ardıcıl cüt, 47 hissədə <5 növ, 58-də >30% pay | V1-in ID səviyyəsində xəritəsi yalnız Bölmə 1 üçün var | Mərhələ 3-də yeni ID xəritəsi ilə yenidən hesablanacaq. |
| 111 bacarıq dəyişikliyi | V1 kataloqunun öz hesabı | Mərhələ 3-də yenidən hesablanacaq. |

## 5. Səs

- Dərs tapşırıqlarının səslənən sətirlərinin hamısının faylı var. İstisna: Bölmə 2-də 9 sətir (review-da 10). Bunlar səslənmək üçün deyil, balon variantlarıdır ("One, two, three…", "T…").
- Diqqət: bu sətirlərdə öyrənənə "…" görünür (AGENTS qayda 5). Onlar köhnə ekranlardır (u2d1b_c09, u2d3a_c13, u2d7a_c09, u2d2_c10 review) və yeni ekrana keçəndə düzəlməlidir.

## 6. Səs tanıma — kritik fakt

- Telefonun daxili səs tanıması (`expo-speech-recognition`) **Expo Go-da yoxdur** (`speechEngine.ts`: `requireOptionalNativeModule`).
- Bulud yolu (`cloudSpeech.ts` → `server/speech-proxy`, Azure) **pilotdur, istehsalda deyil**:
  - README: "not production";
  - F0 tarifində 1 eyni vaxtlı sorğu;
  - repoda `EXPO_PUBLIC_SPEECH_PROXY_URL` yoxdur.
- Daha vacibi (hakim tapdı, kodda yoxlandı): bulud tanıması `recognizeRecording` yalnız köhnə `PacketLesson.tsx:285`-də çağırılır. İndiki dərs ekranı `DesignLesson.tsx` onu **heç çağırmır**. `onRecording` səsi yazıb dərhal "Səsin yazıldı, amma bu cihazda yoxlanmadı" deyir.
- Nəticə: proxy qurulsa belə, Expo Go-da 6 bölmənin hər danışıq cavabı **"Yoxlanmadı"** olur. Bunun yeganə istisnası yazılı yoldur. Danışıq ağırlıqlı kataloq üçün bu ən böyük texniki riskdir.
- İstifadəçidən soruşulmalıdır: telefonda danışıq tapşırıqları səsi tanıyırmı?
- Tələffüz: Azure-un qısa səs REST API-sinin "Pronunciation Assessment" imkanı var. Mövcud proxy-yə əlavə oluna bilər. İndi tətbiq yalnız mətn və etibar dərəcəsi alır, tələffüz ölçülmür.

## 6a. Danışıq tapşırıqları təkrara düşmür (dizaynerlər tapdı, kodda yoxlandı)

- `src/data/reviewSession.ts:28`: `reviewable = … && card.type !== 'voice'`. Şərhdə səbəb yazılıb: "mikrofon və tanıyıcı lazımdır, Expo Go-da yoxdur".
- Nəticə: dərsdəki `voice` tapşırıqları (danışıq) gündəlik aralıqlı təkrara heç düşmür. V2 danışığı artırırsa, bu boşluq da böyüyür.
- Həll yolu V2-də təklif olunur. Danışıq tapşırığının review versiyası yazılı kanalla göstərilə bilər. Belə tapşırıq writing kimi yazılır, intervallar dəyişmir.

## 7. İstifadəçinin sabit qərarları (V2 bunlara toxunmur)

Xal, XP, bonus, Bacarıq halqasının əmsalları, təkrar intervalları və mövcud irəliləmə sistemi dəyişmir. Yaddaş göstəriciləri (1/7/30 gün) yalnız ayrıca hesabat kimi təklif olunur.
