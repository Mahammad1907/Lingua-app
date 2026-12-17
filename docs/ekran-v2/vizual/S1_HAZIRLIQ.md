# S1 «Danış» — kod yazılmazdan əvvəl hazırlıq (17 Dek 2026)

Status: yalnız oxuma və yazı. Tətbiqin koduna toxunulmayıb, S1 kodu hələ təsdiqlənməyib.
Yalnız oxuduğum yazılıb. Təxmin olan yer «TƏXMİN» ilə işarələnib. Sətir nömrələri 17 Dek vəziyyətidir (kataloqdakı köhnə nömrələr sürüşüb: kataloq «Yazaraq cavab ver» üçün `DesignLesson.tsx:1265` yazır, indi `:1500`).

Mənbələr: `YENI_EKRANLAR_KATALOQU_V2.md` (S1 bölməsi ~218, sətir 43 və 111), `CODEX_MUZAKIRE_6_EKRAN.md`, `vizual/v3/S1_plan.md` + `S1.html` (18 kadr), `is/agilli/B_vizual_teq.csv`, `BUTUN_640_TAPSIRIQ_XERITESI.csv`, danışan üz pilotu, `DesignLesson.tsx`, `HoldToTalk.tsx`, `useLessonSpeech.ts`, L1/R1 lövhələri.

---


## 0. Sahibin S1 qərarları (17 Dek 2026 — bu bölmə əsasdır, aşağıdakı suallardan üstündür)
1. **Pilot:** əvvəl `d4_c10`, sonra `u6d4_c08`.
2. **Situasiya mətni (d4_c10, yeni):** “İlora səndən soruşur. Cavab ver, sonra sualı ona qaytar.”
3. **Qarşı tərəfin mətni** cavabdan əvvəl gizlənir. Təkrar dinləmə və sürət dəyişmək pulsuzdur (Kömək sayılmır).
4. **Kanallar** — hər birinin öz görünüşü: telefon zəngi → zəng interfeysi; video zəng → canlı görüntülü danışıq; üz-üzə → real məkan hissi. Ortaq idarəetmə elementləri (mikrofon, Kömək, Yaz, ▶/sürət, Yoxla/Davam et) hər üçündə eynidir. Əvvəl mövcud şəkillərdən istifadə olunur.
5. **İş sırası:** S1 hazırlığı və maketləri sürüşmə işi ilə paralel; S1 kodu sürüşmə düzəlişlərindən sonra.

## 1. İndi danışıq tapşırığı necə işləyir

### Fayllar
- Tapşırıq növü: `VoiceTask`, `src/data/designLessonTypes.ts:147` (`audio`, `sample`, `rule`, `reply`, `replyBy`, `repeat`, `situation`). `situation` (SituationSpec, :163) hazırda yalnız `src/data/unit6/lesson4.ts`-də (u6d4_c08) var.
- Mikrofon: `src/components/design/HoldToTalk.tsx` (`HoldToTalk` :17-31, `NativeHold` :46, `RecorderHold` :78, `MicView` :122). Orb: `VoiceOrb.tsx`.
- Səs tanıma: `src/hooks/useLessonSpeech.ts` (185 sətir), `src/utils/speechEngine.ts` (:7-11), `src/utils/speechTurn.ts`.
- Yazı yolu: `DesignLesson.tsx:1470-1473` (`Field`, «Yazılı cavab danışıq kimi sayılmır.»), kapsul «Yazaraq cavab ver» `:1500`.
- Tərəf-müqabil səsi: `AudioPanel` `:1304-1306` (`speak(audio, 0.85)`), `speak` `:577`. Situasiya reaksiyası `SituationTalk` `:1465`.
- Danışan üz pilotu: `TalkingFace.tsx`, `src/config/talkingPilot.ts` (yalnız `d4_c10`), `src/data/talkingFaces.ts`, `src/data/lipSync.ts`. Qoşulması: `DesignLesson.tsx:1244` (şərt: `voiceBubble` + pilot siyahısı + `speaker` G/B/F) və `:1303`.
- Başqa V2 ekranların nümunəsi: `src/components/design/screens/L1Boards.tsx` (`GiveBoard`), `R1Boards.tsx`; keçid `ScreenMode` (`designLessonTypes.ts:56`: indi yalnız `'R1.kime' | 'R1.cavabsiz' | 'W1.sesli' | 'L1.kime'`, S1 yoxdur), `SCENE_SCREENS` :59, `task.screen` yoxlamaları `DesignLesson.tsx:343, 427, 1281, 1292`; override faylları `src/data/screens/` (`index.ts` `withScreens`, `unit1.ts`); açar `src/config/screensPilot.ts` (`SCREENS_ON = {1: true}`).

### Addım-addım axın (köhnə `voice` kartı)
1. Kart açılır. Tərəf-müqabilin sətri (`audio`) `AudioPanel`-də mətnlə görünür, ▶ ilə və sürət həbi ilə çalınır (`:1304-1306`). Mətn cavabdan əvvəl göstərilir (S1_plan 8-ci ziddiyyət: bu, maketdən fərqlidir).
2. Mikrofon `HoldToTalk`: basılı saxla və ya bir toxun-bir də toxun (`MicView` pressIn/pressOut `:122+`; 350 ms-dən qısa basış tap rejimi).
3. İki yol, `speech.available`-a görə (`HoldToTalk.tsx:29`):
   - Native tanıma var (development build): `NativeHold` → `useLessonSpeech` → `engine.start({lang:'en-US', continuous:false, ...})` (`useLessonSpeech.ts:141`). İcazə `:128-130`. Susma/limit `SpeechTurn.tick` (8 s boş, 1,8 s susqunluq, 20 s tavan; `speechTurn.ts`). Yalnız final transkript `onFinal`-a gedir.
   - Native yoxdur (Expo Go, veb): `RecorderHold` — `expo-audio` ilə yazır (`:78+`), icazə `AudioModule.requestRecordingPermissionsAsync` (`:~110`), səs gələndən sonra 1,3 s susqunluq göndərir, 7 s səs yoxdursa dayandırır, 0,4 s-dən qısa yazı atılır. Nəticə `onRecording` (`DesignLesson.tsx:1148`).
4. `onSpoken` (`:1083`): `task.situation` varsa `answerSituation` (`:1103`), yoxdursa birbaşa `gradeText(task, text, true, ...)` (`designLesson.ts:252`).
5. `unknown/empty` → «Yoxlanmadı» paneli (`lesson.notices.voiceUnknown`), səhv sayılmır. Retry zamanı yalnız bildiriş.
6. `onRecording` (tanıma yoxdur): həmişə «Səsin yazıldı, amma bu cihazda yoxlanmadı…» (`:1148-1152`), `unverified` — qiymətlənmir. «Özünü dinlə» paneli kodda hələ yoxdur (S1_plan: yeni kod).
7. Düz/qismən cavabda `task.reply` 350 ms sonra səslənir (`:1097`); `situation` varsa `situationReply` ilə seçilir (`:1141+`).
8. «Keç» (`skipVoice` `:1074`): `unverified`, XP/nəticə yoxdur. «Yazaraq cavab ver» yalnız `situation` olan tapşırıqda (`:1500`); yazılı cavab `written: true`, yazı bacarığına gedir (`:740`, `:1870` DAN-10).

### Qiymətləndirmə (dəyişdirilməsi təklif olunmur)
- `gradeText` → `Graded` (`designLesson.ts:252`): `correct | partial | wrong | unknown | empty`, `kind` (məs. `missing`, `be`). `partialOpts` `:925-928`: qismən yalnız dərs/gündəlik təkrarda, imtahanda və Bacarıq yoxlamasında yox.
- Situasiyada hissə çatışmırsa «Bir hissə qaldı!» (`isMissingPart`, `designLesson.ts:486`): səhv deyil, qismən deyil, saxlanır, növbəti cavabla birləşir (`joinSituation`).
- İlk cavab saxlanır, retry məşqdir (`voiceRetry`, `onlyFirst`).
- Kömək pilləri `helpSteps` (`designLesson.ts:434`): hint → first (ilk söz) → sample; situasiyada `sample`-ın mətni dəyişir (`:419`). Kömək imtahanda və Bacarıq yoxlamasında yoxdur (`DesignLesson.tsx:~1255`).
- Yoxlanmadı/texniki hal bacarıq balından çıxarılır (`:735`, `skillAnswers :1862-1871`).

---

## 2. Maket/kataloq tələbi ilə kod arasındakı boşluqlar

1. `ScreenMode`-da S1 mexanikası yoxdur (`S1.cavab/novbe/ozun/basla/sekil/otur`). Override mexanizmi var (`withScreens`), amma S1 override növü, host, reducer və `SCENE_SCREENS` qeydi yoxdur.
2. Kanallar (üz-üzə, telefon, video, səsli mesaj) kodda danışıqda yoxdur. Yalnız dinləmədə `callKind` `'video'|'phone'|'voice'` (`designLessonTypes.ts:88`) və ortaq `CallPanel` (`parts.tsx:230`) var. S1 üçün kanal sahəsi və ya çevirmə lazımdır (S1_plan: «datada yeni sahə yox, `mode/channel/partner` artıq var» — bunu kodda yoxlamadım, TƏXMİN).
3. Tərəf-müqabilin mətni cavabdan əvvəl görünür (`AudioPanel title={<TapText/>}`). Maket onu reaksiyaya qədər gizlədir. Dəyişiklik lazımdır (S1_plan ziddiyyət 8).
4. «Özünü dinlə» paneli (öz yazın + nümunə) yoxdur. Yazıdan `uri` `onRecording`-də gəlir, amma atılır (`_recording`).
5. «Yazaraq cavab ver» yalnız `situation` olan tapşırıqda. Kataloq onu bütün danışıq ekranlarına yaymağı «yeni ümumiləşdirmə» sayır. Maket onu dairəvi «Yaz» düyməsinə çevirir (bütün danışıq ekranlarında, AGENTS 8; sahib sualı).
6. `situation` bloku (`parts`, `samples`, `replies`) yalnız u6d4_c08-də var. S1-in qalan 153 tapşırığında yoxdur. Maketdəki «Bir hissə qaldı», reaksiya, yazı yolu o tapşırıqlarda yeni məzmun (`parts/samples/reply`) tələb edir (AGENTS 13, 21). d4_c10-un özündə də yoxdur (S1_plan b).
7. Tərəf-müqabil kartı: kodda `AudioPanel` + avatar; maketdə böyük üz (`FACE_H = 220`, `TalkingFace.tsx`) və «masa vərəqi» (alt hissədə Yaz · Mikrofon · Kömək). Dairəvi Yaz və Kömək düymələri kodda yoxdur.
8. Danışan üz yalnız `d4_c10` üçün və yalnız `speaker` G/B/F olanda (`talkingPilot.ts:4`, `DesignLesson.tsx:1244`). Dinləyən poza (listen), gülümsəmə poza dəyişimi yox, yalnız `smile` ağız qatı (`TalkingFace.tsx:84`).
9. Klaviatura: kod sürüşməyə icazə verir (`canScroll = keyboardOpen || fitNow.scroll`, `:525`); maket səhnəni yığıb sahəni klaviaturanın üstündə saxlayır, «Yoxla»-nı sahənin içində ↑ edir. Ortaq qayda ayrıca qərar (S1_plan «Klaviatura — MUST»). `TalkingFace` klaviatura açıq olanda tamam çıxır (`:1303 !keyboardOpen`).
10. «Yoxlanmadı» əsas düyməsi: kod «Yoxlanmadı ilə davam et» (`:1497`), maket/mexanika «Davam et» (S1_plan: «Yoxlanmadı (MUST)» — maketlər «Davam et» göstərir; kodla fərq sahib sualıdır).
11. «Növbə sənindir» (növbə zolağı), «Sən başla» (uzaq plan), «Şəkildən de» (əlində şəkil, «görmür» nişanı), «Ötür» — bunların heç biri kodda yoxdur. Katalog «Düzəlt» (S6) S1 rejimləri siyahısındadır, amma `S1.correct` ehtiyatdadır, 0 tapşırıq (CODEX EKR-1).
12. Mikrofon halqası: maketdə «dinləyir» pozası və gözləmə döyüntüsü; kodda halqalar sabitdir (S1_plan c.2: «kodda gözləmə vəziyyəti yoxdur», sahib qərarı gözləyir).
13. Tessa «Me too!» (friend səsi yoxdur, `audioFiles.ts:714`) və «Excuse me! Water, please.» (heç bir səsdə yoxdur) S1 maketində «mövcud səs» kimi yazılıb — səhvdir (CODEX_MUZAKIRE:139). `check-voice-identity` yalnız `DesignLesson.tsx` və `TaskScreens.tsx` mətnini oxuyur (:139-142), yeni S1 faylı onun görmə sahəsindən kənarda qala bilər — host faylı əlavə edilsə qoruyucu da genişlənməlidir.
14. `SPEECH_DEBUG = true` (`speechEngine.ts:14`) — «müvəqqəti» diaqnostika; `NativeHold` səs izini ekranda göstərir (`HoldToTalk.tsx:~72`). Buraxılışdan əvvəl və S1 görünüşündə söndürülməlidir.

---

## 3. İlk S1 hansı tapşırıqlarla gedəcək (pilot namizədləri)

### Necə tapıldı
`docs/ekran-v2/is/agilli/B_vizual_teq.csv` (640 sətir, ağıllı vizual teq), `screen=S1` süzgəci → 154 sətir. Rejim və say cədvəli `BUTUN_640_TAPSIRIQ_XERITESI.csv` («Yeni ekran» S1) ilə üst-üstə düşür (154). Kataloq və CODEX sənədləri 153 yazır — 1 tapşırıq fərqi hələ açıq (S1_plan sual 8).
Sıra üçün `CODEX_MUZAKIRE_6_EKRAN.md:128`: `d4_c10, d4_c08, d4_c11` (U1), sonra `u6d4_c08`.

### Bölmələrə görə (B_vizual_teq, S1)
| Bölmə | S1 say |
|---|---|
| U1 | 23 |
| U2 | 28 |
| U3 | 27 |
| U4 | 26 |
| U5 | 27 |
| U6 | 23 |
| Cəmi | 154 |

Rejim: Cavab ver 76 · Növbə sənindir 26 · Özün haqqında 25 · Sən başla 15 · Şəkildən de 11 · Ötür 1. Teq: `yungul` 116 (kiçik avatar kifayət), `sahne` 38 (şəkil və əşya lazım).
Kanal təxmini (açar söz «telefon/zəng» situasiya mətnində, TƏXMİN): telefon ≈22 (U4-də 12, U5-də 4, U2-də 3, U3-də 2, U1-də 1). Qalan 132 «üz-üzə/digər».

### Namizədlər
| ID | Rejim | Niyə | Qeyd |
|---|---|---|---|
| `d4_c10` (U1 D4) | Cavab ver | Danışan üz pilotu artıq bu tapşırıqdadır (`talkingPilot.ts`), maketlər (S1_plan) bu tapşırıq üzərində çəkilib, İlora, səs və ağız qatları hazırdır | `situation` bloku yoxdur (`lesson4.ts:131-137`): «Bir hissə qaldı», reaksiya, yazı yolu işləməz. Ya blok yazılmalı (yeni məzmun), ya da başqa tapşırıq seçilməli |
| `d4_c11` (U1) | Sən başla | Eyni dərs, eyni üz (İlora) | Uzaq plan şablonu |
| `d4_c08` (U1) | Növbə sənindir | İlora + Lamir | Növbə zolağı şablonu, iki üz |
| `u6d4_c08` (U6) | Cavab ver | Yeganə `situation` blokulu real tapşırıq; hazır koda yaxın (qismən yoxlama, `answerSituation`) | Tapşırıq sahne teqidir: `bun_talk`, `pose_hold_item` (yeni poza), `cheese`, `plate`, `bg_cafe_table` |
| `u6d6_c11` (U6) | Cavab ver | Kataloq nümunəsi («Çox dadlıdır!»), İlora + `cake`, `plate` | Kataloq: 0 yeni səs; `cake`/`plate` hələ çəkilməyib (B_vizual_teq `new:cake`, `new:plate`) |
| `u6d4_c10` (U6) | Cavab ver | Əşyadan asılı (su/şirə) | Tessa + `pose_hold_item` — yeni şəkil |

Tövsiyə: ilk dilim `d4_c10` (mövcud şəkillər, danışan üz) üstündə qurula bilər, amma `situation` bloku olmadan S1-in əsas dəyəri (Bir hissə qaldı, reaksiya) sınanmaz. `u6d4_c08` ilə birlikdə iki nöqtə: biri üz-üzə sadə, biri sahne+əşya. Qərar sahibindədir (bax 7).
Qeyd: CODEX:128 `u6d5_c08`-i S1 siyahısında yazır, B_vizual_teq-də isə o L1 (`L1.hazirla`) — kiçik uyğunsuzluq.

---

## 4. Şəkil ehtiyacları

### Tətbiqdə (`assets/`) indi nə var
- `assets/characters/{girl,boy,friend}.webp` — 256×256 avatar.
- `assets/characters/talk/{ilora,lamir,tessa}/` — sakit baş-çiyin `base.webp` (~31 KB), ağız qatları `B,A,E,O,F`, `blink`, `smile` (cəmi 76 / 76 / 68 KB). `src/data/talkingFaces.ts` bunları `require` edir. Poza dəyişməz: bir `base` + qatlar.
- `assets/screens/l1/`: `bg_cafe_table`, `bg_course_morning`, `cafeman_neutral`, `ilora_neutral`, `lamir_neutral`, `lamir_talk`, `tea_cup`, `water_glass`.
- `assets/screens/r1/`: `bun_neutral`, `bun_talk`, `curly_neutral`, `glasses_neutral`, `backpack`, `bg_party_room`, `note_torn`, `sticky_note`.

### `docs/ekran-v2/vizual/cut/` (56 fayl, tətbiqdə YOXDUR)
`ilora_{neutral,talk,listen,smile,think,thanks,bye,puzzled}`, `lamir_` və `tessa_` eyni səkkiz poza, `bun_{neutral,talk}`, `glasses_{neutral,talk}`, `cafeman_{neutral,talk}`, `curly_{neutral,talk}`, fonlar `bg_cafe_table, bg_course_morning, bg_kitchen_table, bg_party_room`, əşyalar (`phone`, `notebook`, `keys`, `umbrella`, `cheese`, `coffee_*`, `croissant`, `envelope`, `business_card`, ...). Ölçü: hər poza ~20 KB, mənbə hündürlük ~419 px (S1_plan: yaxın planda 3x ekranda bulanıq).

### Personaj × poza (S1 üçün; `+` var, `−` yox, `kəsik` = yalnız cut)
| Personaj | S1 tapşırıq (B_vizual_teq, ilk fiqur) | neutral | talk | listen | smile |
|---|---|---|---|---|---|
| İlora | 39 | tətbiqdə (l1) + talk `base` | kəsik | kəsik | kəsik; `smile` qatı tətbiqdə |
| Lamir | 11 | tətbiqdə (l1) | tətbiqdə (l1) | kəsik | kəsik |
| Tessa | 18 | kəsik (tətbiqdə yalnız `talk/tessa/base`) | kəsik | kəsik | kəsik |
| glasses (yaşlı qadın) | 39 | tətbiqdə (r1) | kəsik | − | − |
| bun (gənc qadın) | 30 | tətbiqdə (r1) | tətbiqdə (r1) | − | − |
| cafeman | 13 | tətbiqdə (l1) | kəsik | − | − |
| curly | 4 | tətbiqdə (r1) | kəsik | − | − |

Cəmi: listen/smile 4 personaj üçün (bun, glasses, curly, cafeman) heç yerdə yoxdur — S1_plan 8 şəkil sayır, ~0.18-0.64 MB (86 S1 tapşırığı bu dörd adamladır). S1_plan HD üçün: İlora/Lamir/Tessa × neutral/listen/smile (9) ≈0.7-1.9 MB (cədvəldə 7 adam × 3 = 21 şəkil). Mən ölçmədim, rəqəmlər S1_plan-dan.
Yeni poza qeydləri B_vizual_teq-də: `pose_hold_item` (əşya tutan, u6d4_c08, u6d4_c10, d5_c04, 4 tapşırıq), `pose_back_turned`, `pose_foot_hurt` (d6_c12).

### Fonlar
| Kanal / yer | Tətbiqdə | Cut-da | Çatmır |
|---|---|---|---|
| Kurs səhər | `assets/screens/l1/bg_course_morning` | + | — |
| Kafe masası | `l1/bg_cafe_table` | + | — |
| Qonaq otağı | `r1/bg_party_room` | + | — |
| Mətbəx masası | − | `bg_kitchen_table` | tətbiqə köçürmək |
| Telefon zəngi | − (kodda `CallPanel`, `parts.tsx:230`) | — | maket: şəkil yox, ortaq kart (76 px avatar + nişan + vaxt) |
| Video zəng | − | — | maket: tündləşdirilmiş mətbəx + Lamir + «Sən» pəncərəsi (CSS), fon üçün `bg_kitchen_table` kifayət ola bilər (TƏXMİN) |
| Səsli mesaj | − | — | S1-in kadrı yoxdur; W1.sesli ayrıca ekrandır (`ChatTimeline`) |
| Yeni fonlar (B_vizual_teq `new:bg_*`) | − | − | `bg_home_door` 3, `bg_hotel` 2, `bg_bus_stop` 1, `bg_train` 1, `bg_street` 1 (S1 üçün); bütün 640 üçün daha çox (B_vizual_xulase) |
Fonsuz S1 tapşırığı 126 (S1_plan: yumşaq bölmə rəngli gradient planı).

### Ölçü
Tətbiqə yeni şəkil daxil olması AGENTS 16 (ölçü artmasın) üzrə sahibin razılığı olmadan olmaz. S1_plan d4_c10 pilotu üçün cut-dan ≈116 KB hesabladı (`bg_course_morning` 53, `ilora_neutral/listen/smile` 3×21), rejimlər üçün əlavə ≈122 KB. Mən faylları saymadım, bu S1_plan-ın rəqəmidir.

---

## 5. Texniki risklər

| Risk | Dəlil | Qeyd |
|---|---|---|
| Mikrofon icazəsi rədd | `HoldToTalk.tsx` (`RecorderHold` icazə mesajı), `useLessonSpeech.ts:128-130` («Mikrofon icazəsi verilmədi…») | Mesaj var, amma əvəzedici yol yalnız `situation` olanda («Yazaraq cavab ver»); digər voice kartlarında yalnız «Keç» (`skipVoice`) |
| Expo Go-da səs tanıma yoxdur | `speechEngine.ts:7-11`, `HoldToTalk.tsx:29`; CODEX:141 | Bütün S1 cavabları telefonda «Yoxlanmadı» olur, qiymətli yol yalnız yazı ilə sınanır. Development build lazım olduğunu AGENTS göstərir (native modul) |
| Veb | `speechEngine.ts` `Platform.OS==='web'` → null; `app.json` web output static | Veb-də yalnız `RecorderHold`; tətbiq əsas mobildir. Veb üçün S1-in nə edəcəyi yazılmayıb |
| Android 13+ yerli model | `useLessonSpeech.ts:90, 170` (`needsModel`, `downloadModel`), «İnternet ilə səs tanımaya icazə ver» düyməsi `HoldToTalk.tsx:~83` | S1 bu düyməni də göstərməli, yer tutur (360×640) |
| 360×640-da sürüşməsizlik | `DesignLesson.tsx:432-469` sığdırma dövrü; `canScroll :525`; `TalkingFace.tsx:44` (`hidden = dense && art < ART_MID`: ən sıx halda üz yox olur); CODEX:140 | S1 tam 496 pt büdcə üçün planlanıb (kataloq «təxmin»). Maket sürüşməsiz, kod iki halda sürüşür (klaviatura, sığmayan). Yeni host `body`-də və `ArtReport`/`useArtLayout` ilə qurulmalıdır (L1Boards.tsx:`useArtLayout` nümunəsi) |
| Klaviatura | `DesignLesson.tsx:278` (istifadəçi qərarı 25 Noy), `:1303 !keyboardOpen` (üz çıxır) | Maketlə uyğunsuzluq (bax 2.9). Telefonda sınanmayıb |
| Zəif Android | `TalkingFace.tsx`: 33 ms-lik `setInterval` (~30 dəfə/s), 7 qat həmişə `opacity` ilə qoşulu, Reanimated nəfəs; S1_plan: «Nəticə anı» ayarı, DAN-13 (zəif cihaz keçidi) | Telefonda ölçülməyib. Ağız yenilənməsi React state-dir (`setShape`), UI thread deyil — TƏXMİN: zəif cihazda gecikmə ola bilər |
| Ağız və səs gecikməsi | `TalkingFace.tsx:57-62` (`audioTimeOf` oxuyur 33 ms-də, `STEP_S=0.04`); `agiz/PLAN.md` «Telefonda gecikmə ölçülməlidir» | Ölçülməyib |
| Ağız yalnız öz səsi çalanda | `TalkingFace.tsx:56` (`ownAudioFor`; digər səs/expo-speech → `null` → bağlı ağız) | Yüklənən (U5+) fayl yoxdursa və `expo-speech` oxuyursa ağız hərəkət etməz |
| Səs vaxtı (tərəf-müqabil cavabı) | `speak :577`: watchdog `max(8000, ...)`, `reactTimer` 350 ms | Cavab səsi öz ▶-ni kəsmir; S1-də reaksiya, Özünü dinlə və tərəf-müqabil səsi üç mənbədir, bir-birini kəsməsi sınanmalıdır |
| Mikrofon yazısı bitəndən sonra audio rejimi | `HoldToTalk.tsx` `setAudioModeAsync({allowsRecording:false})` | «Özünü dinlə» çalma üçün rejim sıfırlanıb, `uri` ilə `useAudioPlayer` TƏXMİN işləyər, yoxlanmayıb |
| Əlçatanlıq | `TalkingFace.tsx:101` (`accessibilityElementsHidden`, `importantForAccessibility="no-hide-descendants"`: üz ekran oxuyucuya görünmür); `MicView` `accessibilityLabel` var (`HoldToTalk.tsx:~139`); `useReducedMotion` var (`TalkingFace`, `VoiceOrb.tsx:41`) | Hold-to-talk + tap rejimi var (tap/tap), amma hərəkət azaltma söndürülmüş ekran oxuyucu sınanmayıb. Sahibin 6-cı qərarı üçün ayrıca araşdırma lazımdır, bax 7 |
| Qoruyucu skriptlər | CODEX:139 (`check-voice-identity` yalnız 2 fayl), `bareUses :139-142` | Yeni S1 host faylı yoxlamadan kənarda qala bilər |
| `SPEECH_DEBUG = true` | `speechEngine.ts:14` | Telefonda ekranda səs izi göstərilir; S1 ekranında maketlə uyğun olmaz |
| Sayılma qaydası | `DesignLesson.tsx:740, 1870` (yazılı cavab = yazı) | Qaydalar sabit saxlanmalıdır (qiymətləndirmə dəyişmir). Yazılı + «Kömək» əlaqəsi: yazı Kömək sayılmır (qeyd `:1100-1102`) |

---

## 6. Test ssenariləri

Ölçülər: 360×640, 360×740, 375×667, 390×844, 430×932. Hər ölçüdə hər vəziyyət; «sürüşməsiz, mətn kəsilmir, `MAX_FONT_SCALE 1.3` ilə də sığır» (`AppText.tsx:8`).

Vəziyyətlər:
1. Başlanğıc: tərəf-müqabilin səsi öz-özünə çalınır, ağız hərəkət edir, mətn yoxdur (maket), Yaz/Mikrofon/Kömək görünür.
2. Gözləmə: səs bitib, «Sənin cavabın» yeri, mikrofon.
3. Yazır (dinləyir): orb, mətnlər gizli (`HoldToTalk.tsx` `hide`), İlora listen pozası; tap rejimi və basılı saxla rejimi.
4. Tanındı, düz: «Əla!», reaksiya səsi, XP/bal.
5. Tanındı, səhv: «Bir daha baxaq», nümunə yalnız ikinci səhvdən sonra, məşq boz (nəticə dəyişmir).
6. Qismən: «Fikrin aydındır!» (qismən) və «Bir hissə qaldı!» (hissə saxlanır, səhv vibrasiyası yoxdur, CODEX 14-15).
7. Mikrofon icazəsi yoxdur: mesaj, yazı yolu işləyir, bal və bacarıq düzgün sayılır.
8. Səs tanıma yoxdur (Expo Go): «Yoxlanmadı» + Özünü dinlə; XP və bal dəyişmir; «Keç».
9. Səs yoxdur / fayl yoxdur: `expo-speech` oxuyur və ya tərəf-müqabil mətni görünür (kataloq «texniki (8)»). Ağız hərəkət etmir.
10. Səs eşidilmədi: 7 s / 8 s boş (`RecorderHold`, `SpeechTurn`).
11. Kömək: İpucu → İlk söz → Nümunə; Kömək istifadə olunduqda nəticə «Köməklə»; «Mətni göstər» Yoxlanmadı.
12. Yenidən cəhd (retry): ilk cavab saxlanır, retry nəticəni dəyişmir.
13. Yazaraq cavab ver: klaviatura, «Yazılı cavab danışıq kimi sayılmır», yazı bacarığına gedir.
14. Tərəf-müqabil rejimləri: Növbə sənindir, Sən başla, Şəkildən de, Özün haqqında, Ötür; telefon zəngi kartı, video zəng kartı.
15. Zəif cihaz (Android orta/aşağı): kadr tezliyi, ağız-səs gecikməsi, yavaş açılış; «Nəticə anı»/DAN-13 keçidi.
16. Hərəkəti azalt açıq: üz, ağız, orb hərəkətsiz.
17. Ekran oxuyucu (TalkBack/VoiceOver): hər vəziyyətdə fokus sırası, mikrofon etiketi, nəticə panelinin oxunması.
18. Tətbiq arxa plana keçir / zəng gəlir: yazı dayanır (`AppState` dinləyicisi), mikrofon ölü qalmır.
19. Böyük sistem şrifti, qaranlıq rejim yoxdur (TƏXMİN: tətbiqdə qaranlıq rejim barədə oxumadım).
20. Təkrar dərs (pool) və gündəlik təkrar: S1 kartı override ilə də eyni görünür (`withScreens` `review` həmişə var).

Qeyd (AGENTS 2): bu siyahı plandır. Heç bir test icra olunmayıb, telefonda heç nə yoxlanmayıb.

---

## 7. Sahibə real suallar

1. **Pilot tapşırıq**: `d4_c10` (üz, şəkillər və danışan üz hazırdır, amma `situation` bloku yeni məzmundur) yoxsa `u6d4_c08` (blok var, amma yeni poza və əşya şəkilləri lazımdır)? Yoxsa ikisi birlikdə?
2. **Yeni məzmun**: d4_c10-a `situation` (parts/samples/reply) yazılsın? Maket «Bir hissə qaldı» və reaksiyanı göstərir, kodda d4_c10-da bu yoxdur.
3. **Şəkil həcmi**: ilk dilim üçün cut-dan ≈116-240 KB (S1_plan) tətbiqə daxil olsun? Yaxın plan HD pozalar gələnə qədər orta planla getmək (kadr 02b) qəbuldurmu? Sizin əvvəlki cavabınızla (neytral solğun nüsxələr, ümumi həcm göstərmək) bu rəqəmi ayrıca göstərəcəyəm.
4. **Kanallar**: telefon və video zəng S1-də üz-üzə kimi eyni ekranın görünüşü olsun (maket belədir) — yoxsa qalan kanallar üçün ayrıca fon şəkli çəkilsin? Telefon üçün koddakı `CallPanel` yenidən istifadə olunur.
5. **«Yazaraq cavab ver» → dairəvi «Yaz»**: bütün danışıq ekranlarında (S1, S2, S3) eyni olsun (AGENTS 8)? Yoxsa köhnə kapsul qalsın?
6. **Tərəf-müqabilin mətni**: cavabdan əvvəl gizlənsin (maket) yoxsa indiki kimi görünsün? Dəyişiklik bütün danışıq ekranlarına təsir edir.
7. **Əlçatanlıq (qərar 6)**: ekran oxuyucu üçün alternativ nə olsun — yazılı cavab yolu Kömək sayılmır, amma hazırda yazı yalnız `situation` olan tapşırıqda var. S1-in bütün tapşırıqlarına yazı yolu açılsınmı? Bu bacarıq hesabını (yazı) dəyişir, ona görə əvvəlcə qərar lazımdır.
8. **Pilot sayı**: CSV-də 154, kataloqda 153 — hansı artıqdır? (S1_plan sual 8; mən hansını gördüyümü tapa bilmədim.)
9. **«Yoxlanmadı» düyməsi**: kodda «Yoxlanmadı ilə davam et», maketdə «Davam et». Maketə uyğun dəyişsin?
10. **Qoruyucu**: `check-voice-identity` yeni S1 host faylını da oxusun (CODEX:139)? Bu qoruyucunu genişləndirmək pozmaq deyil, sizin razılığınız lazım ola bilər.
11. **Müvəqqəti həllər siyahısı**: ilk dilimdə S1 pozalarının «əl masada» yerləşməsi Paket 2-yə qədər müvəqqəti kimi qeyd olunacaq (sizin 5-ci qərarınız); `docs/YOXLAMA_VE_ISLER.md` «Müvəqqəti həllər» siyahısına yazılacaq.
