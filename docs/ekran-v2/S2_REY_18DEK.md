# S2 rəyi (Opus, 18 Dek) — yalnız oxunub, heç nə dəyişdirilməyib

Yoxlanan: askAct.ts, S2Act.tsx, DesignLesson.tsx S2 hissələri (1059-1072, 1736-1746, speak/stopAudio 677-720, exit 1315), check-screen-askact.cjs, check-screens.cjs S2 hissəsi.
`check-screen-askact` işlədildi: PASS. Reduktorun özündə qiymətləndirmə xətası tapılmadı (ilk səhv bir dəfə yazılır, düz ikinci dəfə yazılmır, tech/unknown nəticə yazmır, hərəkət səhvi yazılmır, done ⇒ stored).
SCREENS_WAITING: override yalnız `withScreens` → `designLessons.ts:23` yolu ilə gəlir, `u6d2_c07` süzülür; öyrənənə əlçatan deyil (yoxlandı).

## 1. YÜKSƏK — kəsilən partnyor səsi S2-ni ilişdirir
`S2Act.tsx:132` + `DesignLesson.tsx:684-718`, `:677`
| bug | `useS2Act` partnyor sətrinin sonunu yalnız `onEnd`-dən gözləyir. Amma `speak()` dayandırılan və ya yeni səslə əvəzlənən sətir üçün `onEnd` ÇAĞIRMIR (`request !== sequence.current` → heç nə; şərhi də belədir: “A newer sound reports nothing”). `stopAudio()` sequence-i artırır. Nəticədə `partnerSpeaking` həmişəlik `true` qalır; `partnerEnd/partnerFail` gəlmir. Üstəlik `:128` eyni sətri ikinci dəfə başlatmır, ona görə özü-özünə düzəlmir.
| ssenari A (tam ilişmə) | `answer` fazasında “No, I don't.” oxunarkən öyrənən X basır (`exit` → `stopAudio()` `:1317`), sonra Alert-də “Qal”/ləğv seçir. Faza `answer` qalır, footer-də yalnız “Dinlə: Tessa nə deyir?” yazısı var, heç bir düymə yoxdur → dərsdən çıxmaqdan başqa yol yoxdur. Eyni şey `check` fazasında “Oh, thanks!” zamanı: `done` heç vaxt gəlmir, “Davam et” çıxmır. `useFocusEffect` blur da (`:678`) eyni nəticəni verir.
| ssenari B | Expo Go: danışır → `onRecording` → `unknown` → Tessa “Sorry?” deyir. Öyrənən dərhal “İndi danışa bilmirəm” basır (`cantSpeak` özü `o.stopAudio()` çağırır, `S2Act.tsx:183`) və ya “Özünü dinlə” basır (`onPlayTake` → `stopAudio()`, `DesignLesson.tsx:1745`; düymə yalnız `recording`-də söndürülür). `partnerSpeaking` true qalır → danışıq rejimində mikrofon həmişəlik bağlı (`micLocked`). Sonra yazılı səhv sual: nəticə yazılır, wrongPanel açılır, amma “Sorry?” yenə başlamır (`:128` eyni sətir) və “Davam et” `disabled={st.partnerSpeaking}` (`:362`) həmişəlik sönük qalır. Yeganə çıxış: düz sual.
| düzəliş | Hook-a `playing` ötürülsün və ya `sayLine`-ı bükən bir “kəsildi” yolu olsun: hazırkı sətir tokeni dəyişmədən `playing` true→false olub `onEnd` gəlməyibsə `partnerFail` göndərilsin. Alternativ: S2 öz `stopAudio` çağırışlarından əvvəl (`cantSpeak`, `give`, `onPlayTake`) `partnerSpeaking`-dirsə `partnerFail` göndərsin, VƏ DesignLesson-un `exit`/blur yolu üçün ümumi həll lazımdır (yalnız lokal düzəliş A-nı həll etmir). Test: reduktor bunu tuta bilməz — hook səviyyəsində və ya ən azı “sətir kəsildi → partnerFail” qaydası üçün ayrıca sınaq.

## 2. ORTA — Kömək-in birinci addımı (ipucu) nəticəni “Köməklə” edir; köhnə kartda və S3-də belə deyil
`askAct.ts:118, :131`; `S2Act.tsx:184-187`
| bug | `help` (ipucu) → `helped=true` → `assisted = state.helped` → düz sual “Düzgündür · Köməklə”, `evidence.assisted=true` (`DesignLesson.tsx:1069`, `:941`). Köhnə `u6d2_c07` kartında `hintAssists` yoxdur → ipucu `meaningHint` vermir, assisted deyil. S3-də ipucu `kind: 'ordinary'`, yalnız Nümunə Köməklə edir (`S3Talk.tsx:196-197`). §4-ə görə ipucu ingiliscə cavabı vermir.
| ssenari | Öyrənən “Kömək”ə basır (yalnız “Belə sualı hansı köməkçi sözlə başlayırıq?”), sonra özü düz soruşur → nəticə Köməklə; dərsin `perfect:` +5 bonusu itir (`userStore.ts:188`), təkrar statusu `assisted` olur. Hesabatdakı “qaydalar zəiflədilməyib” doğrudur, amma qayda dəyişib (sərtləşib) və köhnə kart/S3 ilə uyğun deyil.
| düzəliş | Reduktorda ipucu və Nümunə ayrılsın (`help` → hint, ikinci addım → `sample`), `assisted` yalnız Nümunədən (və yazılı + özünü dinləmədən) gəlsin; ayrıca test. Yaxud sahibdən təsdiq alınsın.

## 3. AŞAĞI — Kömək səviyyəsi qeydə düşmür
`S2Act.tsx:184-187` / `DesignLesson.tsx:1004`
| bug | S2-nin Kömək-i `hintUsed`/`sampleShown`-u dəyişmir → `store()` `help: helpLevel` = 0 yazır, Nümunədən sonra da. | ssenari: Nümunə ilə düz → qeyddə `assisted: true, help: 0`. | düzəliş: `onStore`-a help səviyyəsi də ötürülsün (və ya hint/sample state-ə yazılsın).

## 4. AŞAĞI — reduktorun rədd etdiyi sualın verdikti `aux.graded`-ə yazılır
`S2Act.tsx:153-158`
| bug | `apply` patch-i reduktor `ask`-ı rədd edəndə də işləyir (`graded: a.graded ?? g`, `said`). | ssenari: nəzəri — rədd olunmuş ilk səhv verdikti sonra yazılan düz/partial nəticəyə `graded.kind` kimi qoşulur. UI-də mikrofon bağlı olduğu üçün indi çətin əlçatandır. | düzəliş: patch-də `s.seq === c.st.seq` (dəyişməyib) olarsa `graded/said` toxunulmasın.

## 5. AŞAĞI — testlər
- `check-screen-askact.cjs:~395` “store tərəfində sınıq nüsxə” boşdur: `assert.throws(() => assert.equal(2, 1))` yalnız assert kitabxanasını yoxlayır; `useS2Act`-in `storedFor` qoruyucusu və `onStore → store()` bağlantısı heç yoxlanmır. “7 sınıq nüsxə” sayı faktiki 6-dır.
- §5.8 `store()`-u təkrarlamır, birbaşa `recordTask` çağırır; təkrar raundunda real `evidence.assisted` həmişə `true`-dur (`reviewing`), testdə `false`. Müqayisə hər iki tərəfdə eyni olduğu üçün nəticə dəyişmir, amma real yolu yoxlamır.
- `check-screens.cjs` `S2_MIN_FOR_MIX` qaydası bu gün işə düşmür (2 versiya) və onun üçün sınıq nüsxə yoxdur — hesabatda qeyd olunub.
- 1-ci tapıntı heç bir testdə görünmür.

## 6. Kiçik UX (səhv deyil, qeyd)
- Məşq panelində “Yenidən cəhd et” (`retryAct`) ▶ oxunarkən basılsa heç nə olmur; düymə söndürülmür (`S2Act.tsx:370`).
- `done`-da balondakı ▶ (`AudioBar onPlay={t.replay}`) işləmir — reduktor `done`-da replay-i rədd edir.

## Yoxlandı, problem yoxdur
- Düz cavab qabaqcadan görünmür: fincan/qab hər iki cavabda eyni, düymələr eyni, balon zolaqları sabit uzunluqda, a11y etiketi “… danışır”; mətn yalnız `done`-da və ya `answerShown`-da.
- Yazılı yol: `cantSpeak` → Field → düz → answer → act → done; wrongPanel → retryAsk-dan sonra `typing` qalır.
- Hərəkət səhvi heç nə yazmır; `done` yalnız nəticə yazılandan sonra mümkündür.
- Timer (`START_DELAY`) təmizlənir; kart dəyişəndə köhnə sətrin sonu tokenlə atılır; take silinir.
- `cardKey` təkrar raundunda `r{step}` olur → `storedFor` və `box` köhnə vəziyyəti götürmür.

---
# Re-check (düzəlişlərdən sonra, 18 Dek) — yalnız oxunub

`check-screen-askact` PASS (2242 vəziyyət, 10 zəmanət, 11 sınıq nüsxə); `check-screens` ok.

| # | Nəticə |
|---|---|
| 1 | **Bağlandı.** `LineWatch`/`lineCutOff` (`askAct.ts:205-213`, `S2Act.tsx:125-161`). Ssenari A (X → ləğv, blur): `stopAudio` → `playing` false, `sawPlaying` true → `partnerFail` → `act` + “Yenidən dinlə / Mətni göstər”; “Oh, thanks!” kəsilsə → `done`. Ssenari B (“İndi danışa bilmirəm”, “Özünü dinlə”): “Sorry?” bitir, mikrofon açılır, “Davam et” işləyir. Səs hələ başlamamışdan dayandırılıbsa, 6 s sonra açılır. |
| 2 | **Bağlandı.** `help` yalnız ipucudur, `assisted = sampled || (yazılı + özünü dinləmə)` (`askAct.ts:138`); köhnə kart və S3 ilə eynidir. |
| 3 | **Bağlandı.** Çip `hintUsed`/`sampleShown` qoyur (`DesignLesson.tsx` çip sətri) → `helpLevel` 1/4. `sampleShown` evidence-də reduktorla uyğundur; `hintUsed` yalnız `hintAssists` ilə təsir edir (bu kartda yoxdur). |
| 4 | **Bağlandı.** Rədd olunan `ask` patch-i `s === before` ilə boşdur. |
| 5 | **Qəbul edilə bilər.** `resultToStore`/`storeArgs` ekranın özündə çağırılır və testdə real işləyir; bağlılıq mətn iynəsi ilə yoxlanır. `designStore` güzgüsü `store()`-un istifadəçi-store budaqlarına (adi: recordTask + partial; təkrar: `:review:` token / `settlePacketTask('needsPractice')`, assisted = reviewing) uyğundur. Risk: `store()` sonradan dəyişsə, güzgü özbaşına uyğunlaşmır. React/Zustand-sız test üçün məqbuldur. |
| 6 | **Bağlandı.** Məşq panelində ▶ oxunarkən `onContinue` yoxdur (ResultPanel `onContinue` olmasa düymə göstərmir); `done`-da ▶ gizlidir. |

## Yeni risklər yoxlandı — problem tapılmadı
- **6 s “heç başlamadı” limiti yavaş yükləmədə:** `speak()` `setPlaying(true)`-nu `playAudioFile`-dan (CDN yükləməsindən) ƏVVƏL çağırır (`DesignLesson.tsx:709-712`). Limit yalnız `Speech.stop()` + `setAudioModeAsync` vaxtını ölçür. Yavaş fayl yükləməsi düzgün sətri səhvə çevirmir. Yeni sətir köhnə səs oynayarkən başlasa, `playing` arada false olmur: köhnə `done/onStopped` köhnəlmiş request üçün `setPlaying(false)` çağırmır.
- **İki dəfə partnerFail:** `w.ended` həm `cutOff`-da, həm `onEnd`-də sinxron qoyulur və yoxlanır. `done/failed` `setPlaying(false)` və `onEnd`-i eyni sinxron addımda çağırır, ona görə izləyici effekti `ended`-i görür. Köhnə sətrin `cutOff`-u token yoxlaması ilə atılır.
- **Unmount zamanı taymerlər:** limit taymeri effekt təmizlənməsində silinir. Kart dəyişəndə `line++` və `watch=null` olur, gec `onEnd` atılır.
- **Audit:** `watch=null` olur, taymer və izləyici işə düşmür.

## Qeyd (səhv deyil)
- Çox nadir hal: `Speech.stop()`/`setAudioModeAsync` 6 s-dən çox ilişsə, sətir uğursuz sayılır (“Səs çalınmadı”). Səs sonradan çalınsa da `answerHeard` qoyulmur, öyrənən ▶ ilə yenidən dinləməlidir. Zərərsizdir: səhv sayılmır, çıxış yolu var.

Nəticə: **OK** — qalan problem yoxdur.
