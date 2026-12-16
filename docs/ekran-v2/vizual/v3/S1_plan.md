# S1 · Danış — V3 dizayn planı (pilot: d4_c10)

**Qərar 8/9, 16 Dek:** (8) “TƏLƏFFÜZÜ DİNLƏ” qutusuz — yaşıl başlıq və SayChip birbaşa paneldədir (ortaq qayda `base.css .phone .mint`); S1_06, S1_08 və interaktivin düz/köməklə panelləri 32 px aşağı başlayır, səhnə o qədər böyüyür, fiqur və cavab balonu 32 px aşağı enir (təxmini yerləşmə). (9) Tapşırıq mətni artıq bu qaydadadır: KindChip, 1-ci sətir vəziyyət (17/23, #475569), son sətir nə etməli (17/23 qalın, ink #1C1A2E) — tipoqrafiya indi ortaq `base.css`-dədir.

Fayllar: `S1.html` (18 kadr, 360×640), PNG-lər: `png/S1/*.png` (`check-maket.cjs` hər kadr üçün OK verdi, animasiyalı yoxlama da OK). Telefondakı real görünüş (deviceScaleFactor 3): `png/S1/3x/` (kadr 02, 02b, 16).
Tətbiqin koduna toxunulmayıb. Bütün rənglər, şrift ölçüləri, düymələr və nəticə paneli koddan götürülüb: `theme.ts`, `parts.tsx` (Capsule 343–350, MainButton 351–352, Field 398–408), `LessonSheets.tsx` (ResultPanel 33–135, stillər 219–262), `HoldToTalk.tsx` (başlıq 20 px, “İndi danışa bilmirəm”), `VoiceOrb.tsx` (halqalar), `DesignLesson.tsx` (Yoxlanmadı paneli 1275–1279, klaviatura 274–290, 1343–1345).

---

## a) Köhnə maketdən nə dəyişdi və niyə

| Köhnə (maketler_v2 S1) | Yeni (V3) | Niyə |
|---|---|---|
| Başlıq 32 px + ağ situasiya kartı + ~100 px səhnə, İloranın üzü ~20 px | Başlıq yoxdur. Səhnə kənardan-kənara, ekranın yuxarı 58%-i. İloranın üzü ~120 px, sinədən yuxarı | Brif §2: “personaj böyük, öyrənənə yaxın, üzü və emosiyası aydın”. Üz-üzə hissi yalnız böyük üzlə yaranır |
| Ağ situasiya kartı | 2 qısa sətir səhnənin üstündə, açıq şəffaf keçid (scrim) ilə, kart yoxdur | Brif §8, §11: “hər məlumat üçün ağ kart yaratma” |
| Balon səhnənin içində, ▶ balonda | İloranın səs sətri aşağı vərəqin ən üst sətridir: ad + dalğa + 1x + ▶. Danışanda dalğa (koddakı GlowLine: sakitdə nazik xətt, səs gedəndə ortası qabarır) hərəkət edir, ▶ yerində ⏸ görünür (`parts.tsx:190–191`), adın yanındakı nöqtə narıncı olur | Səs idarəsi səhnəyə “masanın kənarı” kimi bağlanır, üzün üstünü örtmür |
| Mikrofon səhnədən ayrı, böyük bənövşəyi blok | Ağ vərəq = “sənin tərəfin”. Üst sətir İloranındır, alt sətir sənindir: Yaz · Mikrofon · Kömək. Gözləmə anında İloranın sətrində koddakı “Sənin cavabın” yeri (`WaitBubble`, `TaskScreens.tsx:231–233`) çıxır | Mikrofon söhbətin “növbəsi” kimi oxunur, ayrı vidcet kimi yox |
| Danışma / dinləmə / gözləmə eyni görünürdü | 4 fərqli vəziyyət: danışır (ağız + isti işıq + dalğa), gözləyir (sakit nəfəs, “Sənin cavabın” yeri; mikrofonun narıncı döyüntüsü təklifdir — sahib qərarı gözləyir), dinləyir (`ilora_listen` pozası, sənin səsin onun sətrinə “axır”), reaksiya (`ilora_smile`, İloranın cavabı ağ balonda — koddakı `SituationTalk`) | Brif §2 və §9 |
| “Yazaraq cavab ver” kapsulu, “Kömək” kapsulu | Mikrofonun iki yanında dairəvi düymələr: “Yaz” və “Kömək” (ikon + qısa söz) | Bir əllə çatılır, ekranda yazı azalır |
| S1-in bütün rejimləri eyni şablon | 6 vizual şablon: üz-üzə, qrup/növbə, uzaq plan (sən başla), əlindəki şəkil, telefon zəngi, video zəng | Brif §1, §12 |

Qəbul meyarı (brif §1): başlıq gizlədiləndə də S1 tanınır — böyük üz + altdakı “masa vərəqi” + ortada mikrofon. S3 (söhbət tarixçəsi), W1 (mesaj lenti), L1 (çox personaj + əşya) bu kompozisiyanı işlətmir.

## b) Pilot tapşırığın qısa situasiyası (d4_c10)

- **Ekranda:** “İlora səndən soruşur.” / **“Cavab ver, sonra sualı ona qaytar.”**
- **Kod:** `src/data/unit1/lesson4.ts:131–132` — `prompt: '{G} soruşur.\nCavab ver və sualı geri qaytar.'`, `rule: answerBack` (feeling + askFeeling), qəbul: “I'm fine, thanks. And you?”, “I'm OK. And you?” … “I'm not great. And you?” (xəritə, sətir 32). **Düzəliş (audit, 16 Dek):** d4_c10 bu gün adi `voice` tapşırığıdır — `situation` bloku və `reply` sətri **yoxdur** (`lesson4.ts:131–137`). Ona görə kodda bu tapşırıqda: çip “DƏRS 4 · DANIŞIQ” olur, “Sənin cavabın” yeri (WaitBubble) çıxmır, “Bir hissə qaldı!” siyahısı açılmır (`DesignLesson.tsx:1282` `task.situation` tələb edir; yarımçıq cavab “Fikrin aydındır!” verir, `:1319`), “Yazaraq cavab ver” yoxdur (`:1278`), İloranın reaksiyası çəkilmir. Maketdəki kadr 02 (yer), 05–06, 08 (reaksiya), 09 (siyahı), 10 (“Yazaraq cavab ver”) üçün **d4_c10-a `situation` bloku (`parts`, `samples`, `replies`/`reply`) yazılmalıdır** — bu yeni məzmundur (AGENTS 13 baxışı, AGENTS 21), ya da pilot üçün `situation`-ı olan tapşırıq seçilməlidir. Maketdəki “I'm OK, thanks!” d4_c11-in təkrar variantının `reply` sətridir (`lesson4.ts:147`), d4_c10-un yox.
- **Yoxlama:** iki hissə qalır (hal + sual) → `Bir hissə qaldı` siyahısı ilə eyni dil (“Sualı ona qaytar”). İngiliscə cavab verilmir. “fine” məcbur edilmir, “I'm not great” da keçir.
- **Brifin nümunəsindən fərq:** “İlora halını soruşur” yazmadım — o “How are you?” sualını azərbaycanca tərcümə edir, dərsin açar ifadəsini qulaqla tanımaq itir. “Sən də soruş” əvəzinə “sualı ona qaytar” saxladım: daha dəqiqdir və ipucu (`hint`) ilə eyni sözlərdir.
- “Səhər kursda” sözləri çıxdı: səhnə (kurs dəhlizi, səhər işığı) bunu göstərir.

## c) Vəziyyətlər addım-addım

1. **İlora danışır (kadr 1).** Tapşırıq açılan kimi sətir bir dəfə özü çalınır (mexanika §3.1 addım 1). Ağız açılıb-bağlanır, arxada isti işıq, dalğa hərəkətdədir. Mətn yoxdur. ▶ və 1x pulsuzdur (1x → 0.75x → 0.5x → 1.25x).
2. **Gözləyir (kadr 2).** Sətir bitəndə: İlora sakit nəfəs alır, gözü səndədir. Sətirdə “Sənin cavabın” yeri (koddakı WaitBubble: mətn, rəng, ölçü koddan; ikon yoxdur). Mikrofonun xarici halqasının narıncı döyüntüsü təklifdir (kodda gözləmə vəziyyəti yoxdur, halqalar sabit lavandadır — sahib qərarı gözləyir).
3. **Sən danışırsan (kadr 3).** Basılı saxla (və ya bir toxun, sonra yenə toxun — `HoldToTalk` belədir). İlora `listen` pozasına keçir; onun sətrində “dinləyir” və sənin səs səviyyən; mikrofon bənövşəyi qalır, ağ ikon görünür, ətrafında halqalar dalğa kimi yayılır (ortaq görünüş `base.css` `.micrec`, S1/S2/S3-də eyni — sahib, 16 Dek); Yaz və Kömək sönür, “Basılı saxla və danış” gizlənir (kod: “while listening only the orb”, `HoldToTalk.tsx:159, 171`); “İndi danışa bilmirəm” gizlənmir, yarı şəffaf qalır (`DesignLesson.tsx:1345` `disabled={voiceBusy}` → opacity .5). 1.3 s susanda cavab göndərilir.
4. **Nəticə.** Expo Go-da səs tanınmır → **Yoxlanmadı + Özünü dinlə (kadr 10)** — bu, əsas yoldur. Mətn koddakı kimidir (`DesignLesson.tsx:984`): “Səsin yazıldı, amma bu cihazda yoxlanmadı. Yenidən danışa və ya yoxlanmadan davam edə bilərsən.” “Sənin səsin” ▶ (öz yazın), “Nümunə” ▶, “Yenidən cəhd et” (koddakı söz, `DesignLesson.tsx:1276`), “Yazaraq cavab ver” (T10: Köməklə); iki kapsul 360 px-də bir sıraya sığmır, kodda olduğu kimi iki sıraya düşür (`LessonSheets.tsx:266`), əsas düymə **“Davam et”** (sahibin qərarı 1, `QERARLAR.md`; kodda hələ “Yoxlanmadı ilə davam et”). İlora reaksiya vermir (reaksiya yalnız #1–#3-dən sonra, mexanika §1.4).
5. **Yazaraq cavab (kadr 4).** “Yaz” → klaviatura açılır. Səhnə kiçilir (İloranın üzü + onun ▶ sətri qalır), sahə klaviaturanın düz üstündədir, “Yoxla” sahənin içindəki ↑-dir; sahə koddakı `Field`-dir (hündürlük 60, boş olanda ↑ boz), yer tutucu “Cavabını ingiliscə yaz”, altında koddakı qeyd “Yazılı cavab danışıq kimi sayılmır.” (`DesignLesson.tsx:1247–1249`). Yazılı cavab yazı bacarığına gedir (DAN-10).
6. **Reaksiya (kadr 5).** Düzdürsə İlora gülümsəyir və “I'm OK, thanks!” deyir. Görünüş koddakı `SituationTalk`-dır (`TaskScreens.tsx:221–227, 1147–1161`): sənin cavabın sağda **yaşıl dolu balonda** (ağ yazı, ikon yoxdur), altında İloranın cavabı — 34 px avatar + ağ balon, balona toxunanda səslənir (ayrıca ▶ və “İlora: How are you?” təkrar sətri yoxdur). **Davranış dəyişikliyi (təklif):** panel yığılı açılır (“Cavaba bax”), səhnə görünür qalır — kodda panel açıq açılır (`collapsed=false`).
7. **Panellər** (indi yalnız yazılı cavabla; səs tanıma qoşulandan sonra danışıqda da): Düz “Əla!” (kadr 6), Köməklə “Düzgündür” + “Köməklə qeyd olundu” (kadr 8), Bir hissə qaldı (kadr 9, İlora `listen` pozasında gözləyir; əsas düymə narıncı “Qalanını de” — sahib, 16 Dek; kiçik “Davam et”), Bir daha baxaq (kadr 7: istiqamət verir, düz cavabı göstərmir; əsas düymə qırmızı “Yenidən cəhd et” (məşq, nəticəni dəyişmir), kiçik kapsul “Davam et”; İlora sakit qalır), boz məşq paneli (kadr 11: “Bu, məşqdir. Nəticən dəyişmir.” + nümunə).
8. **İndi danışa bilmirəm** → keçildi (mövcud `skipVoice`).

İnteraktiv kadr (17) bu axının hamısını göstərir. Simulyasiya edilənlər kadrın başlığında yazılıb: səs çalınmır (yalnız dalğa və ağız), mikrofon yazmır və tanımır, yazılı cavab sadə yerli qayda ilə yoxlanır (iki hissə; “I fine” üçün d4_c10-un yeganə variantının mətni çıxır: “Halını de və “And you?” soruş.” — `am / is / are` mətni datada yoxdur, `kind: 'be'` variantı yeni məzmun olardı, AGENTS 21).

## d) Bütün S1 rejimləri üçün vizual şablonlar (real saylar)

**Saylar (BUTUN_640_TAPSIRIQ_XERITESI.csv):** S1 = **154** dərs tapşırığı (brifdə 153 yazılıb; CSV-də 154 sətir var — yoxlamaq lazımdır). Cavab ver 76 · Növbə sənindir 26 · Özün haqqında 25 · Sən başla 15 · Şəkildən de 11 · Ötür 1. Bundan əlavə review 135 və pool 21 S1 sətri (POOL_VE_REVIEW).
**Bölmələrə görə:** U1 23, U2 28, U3 27, U4 26, U5 27, U6 23. Kanal (situasiya mətnində açar söz, təxmini): telefon/zəng ≈22, şəkil/kart/siyahı ≈33, qalanı üz-üzə.
**Tərəf-müqabil (B_vizual_teq.csv):** İlora 39, glasses (yaşlı qadın) 39, bun (gənc qadın) 30, Tessa 18, cafeman 13, Lamir 11, curly 4. 129 tapşırıqda bir adam, 22-də iki, 3-də üç. U3-də 27-dən 24-ü glasses/bun (yad adamlar).

| Şablon | Kompozisiya | Rejimlər / kanal | Təxmini say |
|---|---|---|---|
| **A. Üz-üzə yaxın plan** (kadr 1–11) | Bir böyük üz, fon bulanıq, altda masa vərəqi | Cavab ver (üz-üzə), Özün haqqında (üz-üzə, qeyri-rəsmi) | ~60 |
| **B. Rəsmi masa** (yalnız planda) | Adam masa/pəncərə arxasında, orta plan; sənin cavabından sonra forma kartında sahə dolur (ad, yaş, ölkə) | Özün haqqında: qəbul, pasport nəzarəti, idman zalı (u2d7b_c09, u3d2a_c13, u2x_c03…) | ~15 |
| **C. Qrup / növbə** (kadr 12) | İki adam yan-yana, aşağıda növbə zolağı “İlora → Lamir → Sən”, hər sətir təkrar dinlənir | Növbə sənindir 26, Ötür 1 (A → Sən → B) | ~27 |
| **D. Uzaq plan — sən başla** (kadr 13) | Geniş səhnə, adam kiçik və hələ söhbətdə deyil, tərəf-müqabil səsi yoxdur, mikrofon narıncı çağırır | Sən başla 15 | 15 |
| **E. Sənin əlində** (kadr 14) | Fakt ön planda (pasport, kart, şəkil, əşya), tərəf-müqabil arxada, “görmür” nişanı | Şəkildən de 11 + əşyadan asılı Cavab ver (məs. u6d4_c10 su/şirə) | ~20 |
| **F. Telefon zəngi** (kadr 15) | Üz yoxdur: koddakı ortaq zəng kartı (`CallPanel`: ağ kart, 76 px dairəvi avatar, “Telefon” nişanı, vaxt) | zəng kanalı (bütün rejimlərdə) | ~22 |
| **G. Video zəng** (kadr 16) | Tam ekran video, küncdə “Sən” pəncərəsi | review/pool variantları (məs. d4_c10 review: Lamir video zəng) | review-larda |

**Yorğunluğu azaltmaq qaydaları:**
1. Şablon rejim + kanaldan avtomatik seçilir (datada yeni sahə yox: `mode`, `channel`, `partner` artıq var). Ardıcıl iki S1-də eyni şablon olmasın: indi dərslərdə **11** ardıcıl S1 cütü var, **6**-sında eyni adam (məs. d4_c08→d4_c11 İlora, u3d2b_c15→c09 bun, u3d7_c15→c09 glasses). Bunlarda ikinci tapşırıq başqa plan alır (yaxın ↔ orta ↔ uzaq).
2. Kadr ölçüsü dəyişir: A yaxın, B/C orta, D uzaq, F/G kanal. Eyni adam olsa da ekran fərqli görünür.
3. Fon bölmə mövzusundan gəlir (U1 kurs, U2 otel/qeydiyyat, U3 hava limanı/qatar, U4 ev, U5 kafe/ev, U6 mətbəx/bazar). Fonsuz 123 tapşırıq üçün mövcud 4 fon + bölmə rəngli yumşaq gradient istifadə olunur.
4. U3-də glasses/bun çoxluğu (24/27): B (rəsmi masa) və F (zəng) bu bölmədə xüsusilə lazımdır, yoxsa “eyni qadın, eyni üz” hissi yaranır.
5. İmtahan hissələrində S1 3–4 dəfədir (U5, U6 imtahanı 4): imtahanda şablonlar növbə ilə A → F → C → E.

## e) Mövcud resurslar, yeni art, yeni kod, ziddiyyətlər, performans, oflayn

**Maketdə işlədilən art (tətbiqdə hələ yoxdur — bax aşağı):** `bg_course_morning`, `bg_kitchen_table`; `ilora_neutral/listen/smile/think`, `lamir_neutral`, `tessa_neutral`; `notebook`; ağız: `gen-maket.py` MOUTH cədvəli ilə neytral pozanın üstündə çəkilmiş ağız (ilora, tessa, bun, curly, glasses). **Ağız hərəkəti: neytral poza + çəkilmiş ağız** (danışarkən 8 dəfə/s). `talk` pozasına keçmirəm, çünki onun qolu açılır və hər sətirdə şəkil “sıçrayır”. Pasport, “Sən” pəncərəsi, masa, klaviatura, zəng ekranı CSS ilə çəkilib (tətbiqdə View + SVG).

**NEW ART NEEDED:**
| Nə | Say | Təxmini ölçü (webp) | Hansı tapşırıqlar |
|---|---|---|---|
| Yüksək keyfiyyətli pozalar (indiki 419 px hündürlük yaxın planda telefonda bulanıq olacaq; 2–3x ekran üçün ~900–1000 px lazımdır) | ən azı İlora, Lamir, Tessa × neutral/listen/smile = 9; bütün 7 adam × 3 = 21 | ~70–90 KB hər biri → 0.7–1.9 MB | A, C, G (yaxın planlar) |
| `smile` və `listen` pozaları bun, glasses, curly, cafeman üçün (indi yalnız neutral/talk var) | 8 | ~22 KB (indiki ölçüdə) / ~80 KB (HD) → 0.18–0.64 MB | 86 S1 tapşırığı bu 4 adamladır (reaksiya və dinləmə vəziyyəti) |
| Fonlar: `bg_home_door` 3, `bg_hotel` 2, `bg_bus_stop` 1, `bg_train` 1(+Ötür), `bg_airport_desk` ~3 | 5 | ~50 KB → 0.25 MB | B_vizual_teq `new:bg_*` sətirləri, u3d2a_c13 |
| Göz qırpma (bağlı göz qapağı parçası, hər adam üçün) — istəyə bağlı | 7 | ~3 KB → 0.02 MB | hamısı |
| **Cəmi** | | **≈1.2–2.8 MB** | U1–U4 üçün yalnız İlora/Lamir/Tessa HD tətbiqdə (~0.8 MB), qalanı bölmə səsi ilə yüklənsin (AGENTS 16) — sahibin razılığı lazımdır |

**Yeni kod (tətbiq mərhələsində):** S1 ScreenHost-da şablon seçimi; `FaceStage` (kəsik qutu + baş mərkəzi ilə yerləşdirmə, poza dəyişimi, ağız overlay-i — Reanimated `scaleY`); partner sətri komponenti (mövcud `GlowLine` + sürət həbi + ▶/⏸ — koddakı `AudioBar`; sahib qərarı gözləyir: ortaq `AudioPanel` qalsın, yoxsa bu sətir bütün danışıq ekranlarında olsun); mikrofonun yan düymələri; “Özünü dinlə” paneli (öz yazın `RecorderHold`-un `uri`-si ilə `useAudioPlayer`, Expo Go-da işləyir); növbə zolağı, zəng/video çərçivələri. Yeni paket yoxdur.

**Ziddiyyətlər və seçdiyim alternativ:**
1. **Klaviatura:** indi klaviatura açılanda heç nə kiçilmir, səhifə sürüşür (`DesignLesson.tsx:278–285`, `ArtFit = 1` 1413). Mənim təklifim: yazı kiçilmir, yalnız şəkil (səhnə) yığılır — bu AGENTS 9 (“əvvəl şəkillər kiçilir”) ilə uyğundur, amma indiki S1 kodundan fərqlidir. Sahib istəməsə: səhnə yerində qalır, səhifə sahəyə sürüşür (İlora görünməz olur).
2. **“Yoxla” düyməsi:** yazı rejimində indi sahənin altında böyük “Yoxla” var (1343). Klaviatura açıq olanda mən sahənin içindəki ↑ düyməsini (`Field onSend`, `parts.tsx:303`) istifadə etdim, çünki 640 px-də ikisi də sığmır. Klaviatura bağlı olanda böyük “Yoxla” qala bilər.
3. **“Yazaraq cavab ver” → “Yaz”:** dairəvi düymə altında qısa söz. Bu S1-ə xas yeni elementdir; AGENTS 8-ə görə başqa danışıq ekranlarında da eyni olmalıdır (S2, S3).
4. **Yoxlanmadı düyməsi:** ortaq qərar: koddakı “Yoxlanmadı ilə davam et” (1279) və kodun mətni (984). Mexanika §3.1-6 “Davam et” deyir — bu fərq sahibə sualdır (sual 9).
5. **Növ çipi (düzəliş, audit 16 Dek):** maketlər indi koddakı çipi göstərir — öz sətrində, “DƏRS 4 · DANIŞIQ” (`parts.tsx:79–85, 333–334`: 14 px extrabold, ikon 16; `kindOf` d4_c10 üçün “Danışıq” verir, çünki `situation` yoxdur — əvvəl burada yazılan “DƏRS 4 · SİTUASİYA” səhv idi; “Situasiya” yalnız `situation` bloku olan tapşırıqda çıxır, `DesignLesson.tsx:1542`). Çipdə vaxt, “Danış”, “Video” növü kodda yoxdur; “Zəng” yalnız dinləmə zəngindədir (`:1538`). Qısa çip (“DANIŞ”) istənilsə, bu altı maketin hamısı üçün bir sahib qərarıdır.
6. **Vizual teq:** d4_c10 faylda `yungul` (“kiçik avatar kifayətdir”). Mən **yaxın plan (portret)** seçdim: kanal üz-üzədir, U1-in pilot tapşırığıdır. Amma yaxın plan **HD poza gözləyir**; HD gələnə qədər pilot orta planla gedir (kadr 02b). Təklif: teq faylına üçüncü növ `portret` əlavə olunsun (bir adam + mövcud fon, rekvizitsiz).
7. Təsdiqlənmiş qərarlar dəyişmir: bir tapşırıq = bir nəticə; yazılı cavab = yazı; Yoxlanmadı + Özünü dinlə; “Bir daha baxaq” qırmızı, məşq boz; reaksiya yalnız düzdən sonra; xal/XP dəyişmir; tətbiq “AI” demir.
8. **Kod dəyişikliyi (əvvəl “dəyişmir” siyahısında idi — səhv):** “İngiliscə mətn cavabdan əvvəl görünmür”. Bu gün kod tərəf-müqabilin sətrini cavabdan əvvəl həmişə göstərir (`DesignLesson.tsx:1120–1121`, `AudioPanel title={<TapText text={audio} …/>}`, 22/28, sözlərə toxunmaq olur). Maketdəki kimi olması üçün: `title` reaksiyaya qədər gizlənir, səs çalınmasa (oflayn) göstərilir.

**Zəif Android (DAN-13):** ekranda 1 fon + 1 poza (hər biri 20–55 KB). Fonun bulanıqlığı bir dəfə (`blurRadius` və ya əvvəlcədən bulanıq fayl), hər kadrda yox. Hərəkətlər yalnız `transform/opacity` (Reanimated, UI thread): nəfəs, ağız, dalğa, mikrofon halqası. “Nəticə anı” ayarı söndürüləndə və ya cihaz zəif sayılanda: nəfəs, isti işıq, halqa döyüntüsü sönür; ağız və dalğa qalır (kimin danışdığını göstərir). `prefers-reduced-motion`/sistem ayarı da hamısını söndürür. Pozalar tapşırıq açılanda əvvəlcədən yüklənir ki, dəyişəndə boşluq olmasın.

**Oflayn:** U1–U4 səsləri tətbiqin içindədir. Şəkillər (`cut/*.webp`) hələ tətbiqdə **yoxdur** — əvvəlcə `assets/`-ə əlavə olunmalıdır (aşağıda “Art dürüstlüyü”); bundan sonra internetsiz işləyir. Danışıq Expo Go-da onsuz da “Yoxlanmadı”dır; “Özünü dinlə” telefondakı yazını oxuyur. U5+ səsi yüklənməyibsə və internet yoxdursa: tərəf-müqabilin sətrinin mətni göstərilir (vəziyyət 8, mexanika §3.1), danışıq adi qaydada davam edir.

**Toxunma və mətn:** ölçülər koddandır: sürət həbi 40×58 + `hitSlop 6` (`parts.tsx:389–392`), ▶/⏸ 52, yan düymələr 56 (təklif), mikrofon 87 (koddakı 112-nin sıx rejimi, ×0.78), əsas düymə 60, kiçik kapsullar 38 + `hitSlop 6`. Paneldəki ▶ çiplər kodda 40 px + `hitSlop 4` (= 48). Ən kiçik mətn: zəng kartının nişanı 11.5 px (koddakı `CallPanel`), qalanı ≥13 px; ingiliscə mətn ≥15 px.

## f) Özünüqiymətləndirmə və sahibə suallar

| Meyar (10 üzərindən) | Köhnə S1 | Yeni S1 |
|---|---|---|
| Vizual keyfiyyət | 5 | 8 |
| Orijinallıq | 4 | 7 |
| İstifadə rahatlığı | 7 | 8 |
| Digər ekranlardan fərqlənmə | 3 | 8 |
| Real həyat hissi | 4 | 8 |
| Öyrənməyə fayda | 6 | 7 |
| Koqnitiv yük (yüksək = yaxşı) | 6 | 8 |
| Oxunaqlılıq | 7 | 8 |
| Kiçik ekrana uyğunluq | 6 | 7 |
| Texniki reallaşdırılma | 9 | 6 |
| Monotonluq riski (yüksək = az risk) | 3 | 7 |

**Zəif tərəflər (açıq deyirəm):** yaxın plan indiki 419 px şəkillərlə telefonda bulanıq olacaq — HD art olmadan bu dizayn yarımçıqdır. Reaksiya pozası yalnız İlora/Lamir/Tessa üçün var; 86 tapşırıq (bun, glasses, curly, cafeman) indi reaksiyasız qalar. Şəkil yalnız sinədən yuxarıdır — “thanks” (əl sinədə) və “bye” (əl yuxarı) jestləri yarımçıq görünür. Ağız overlay-i yaxın planda sadə görünə bilər — telefonda baxmaq lazımdır. Bütün bunlar telefonda yoxlanmayıb, yalnız brauzerdə 360×640 ölçüdə yoxlanıb.

**Suallar:**
1. Əsas S1 üçün sinədən yuxarı yaxın plan (böyük üz) qəbuldurmu, yoxsa beldən yuxarı (üz kiçik, jest görünür)?
2. HD poza dəsti üçün ölçü büdcəsi: U1–U4-ə ~0.8 MB tətbiqə, qalanı yüklənən paketlə — razısınız?
3. bun/glasses/curly/cafeman üçün `smile` + `listen` pozaları (8 şəkil) çəkilsinmi?
4. Klaviatura açılanda səhnənin yığılması və “Yoxla”nın sahədəki ↑ olması qəbuldurmu?
5. “Yazaraq cavab ver” kapsulunun “Yaz” dairəvi düyməsinə çevrilməsi bütün danışıq ekranlarında olsunmu?
6. İloranın sətrinin mətni yalnız düz cavabdan sonra açılsın (indiki xəritə), yoxsa Yoxlanmadı/səhvdən sonra da?
7. Teq faylında `portret` növü əlavə olunsunmu (d4_c10 və digər üz-üzə Cavab ver)?
8. S1 sayı: CSV-də 154, brifdə 153 — hansı tapşırıq artıqdır?
9. Yoxlanmadı əsas düyməsi: kod “Yoxlanmadı ilə davam et”, mexanika §3.1-6 “Davam et”. Maketlər kodu göstərir — dəyişsinmi?
10. Pilot HD art gələnə qədər orta planla (kadr 02b) getsinmi?
11. Qiymətləndirilən səhvdə əsas düymə bütün ekranlarda “Yenidən cəhd et”, kiçik “Davam et” olsunmu (kod bu gün əksinədir)?

---

## Düzəliş raundu (3 qiymətləndirici + ortaq qərarlar)

**Art dürüstlüyü (MUST).** Tətbiqdə yalnız `assets/characters/{girl,boy,friend}.webp` (256×256) var (`TaskScreens.tsx:26`). Bütün `cut/*.webp` (56 fayl, **≈1.4 MB**) yalnız `docs/ekran-v2/vizual/cut`-dadır. Ona görə “pilot yeni art istəmir” demək səhv idi.
- **d4_c10 pilotu üçün lazım olan cut faylları:** `bg_course_morning` 53 KB, `ilora_neutral` 21, `ilora_listen` 21, `ilora_smile` 21 = **≈116 KB**. Rejim kadrları üçün əlavə: `ilora_think` 20, `lamir_neutral` 23, `tessa_neutral` 21, `notebook` 17, `bg_kitchen_table` 41 = ≈122 KB. Bunlar `assets/`-ə qoyulmalıdır — **sahibin razılığı lazımdır (AGENTS 16)**. Bütün cut dəsti tətbiqə girərsə: ≈1.4 MB (HD-dən əvvəl).
- **Ölçü dürüstlüyü:** mənbə pozalar 419 px hündürdür. Yaxın planda (H≈420 CSS px) 3x telefonda bu ~3x böyütmədir — `png/S1/3x/S1_02_cavab_gozleyir_3x.png` real yumşaqlığı göstərir. Ona görə yaxın plan kadrlarının başlığında **“HD poz lazımdır”** yazılıb. **HD fayllar (yaxın plan üçün):** İlora neutral/listen/smile = 3 fayl × ~80 KB ≈ 0.25 MB (pilot); rejimlər üçün Lamir + Tessa neutral = 2 × ~80 KB. Tam dəst (7 adam × 3) ≈1.7 MB.
- **Mövcud artla alternativ (yeni kadr 02b):** orta plan, beldən yuxarı, üz ~70 px — brifdəki “beldən yuxarı” ilə də uyğundur. 3x-də ~1.7x böyütmə, yüngül yumşaqlıq (`3x/S1_02b_…_3x.png`). Tövsiyə: pilot 02b ilə başlasın, HD gələndə yaxın plana keçsin. **Sahib, 16 Dek: yaxın plan daha təsirlidir — HD şəkillər hazır olanda yaxın plan əsas görünüşdür (QERARLAR 5).**

**Yoxlanmadı (MUST).** Bütün kadrlarda (10 və interaktiv) əsas düymə “Davam et” (qərar 1), mətn koddakı (`DesignLesson.tsx:984`).

**Klaviatura — ortaq qayda (MUST).** Səhnə kiçilir/kəsilir (mətn heç vaxt), sahə düz klaviaturanın üstündə, tərəf-müqabilin son sətri görünür qalır, klaviatura açıq olanda böyük “Yoxla” sahənin içindəki ↑ olur (kadr 04 buna uyğundur). Bu gün kod `KeyboardAvoidingView` + scroll işlədir (`DesignLesson.tsx:1405`, Android-də `behavior=undefined` → adjustResize). Bir dəfə, bütün ekranlar üçün ortaq yazılmalıdır: Keyboard dinləyiciləri və ya Reanimated `useAnimatedKeyboard` (yeni paket yox). **Telefonda yoxlanmalıdır.**

**Səs tanıma (ortaq qərar 5).** Expo Go-da əsas yol Yoxlanmadı-dır (kadr 10). Kadr 05–09 indi yazılı cavabla gəlir; “Nəticələr” bölməsinin başında bu açıq yazılıb. Yalnız-tanıma kadrı yoxdur.

**İlk səhv düz cavabı göstərmir (ortaq qərar 6).** Kadr 07 yalnız istiqamət verir. Nümunə yalnız ikinci (məşq) səhvdən sonra açılır (kadr 11, §2.3 addım 3).

**Mikrofon halqası (düzəliş, audit 16 Dek).** Ölçülər koddandır: `VoiceOrb.tsx:13, 84–89` ORB 112, halqalar 138/168, kölgə yoxdur; ikon 40 (`HoldToTalk.tsx:168`). 360×640-da yer azdır, ona görə **S1 koddakı sıx rejimdə çəkilib** (`DenseFit`, `HoldToTalk.tsx:163–164, 172`): hər şey ×0.78 → orb 87, halqalar 108/131, ikon 31, və ikinci sətir (“Buraxanda cavabın göndəriləcək.”) göstərilmir. Döyüntü yalnız şəffaflıqdır (ölçü dəyişmir).

**Zəng ekranları yüngülləşdi.** Kadr 15 və 16-da fon isti açıq (#FBF4EA → #F3E4D2), aşağı vərəq ağ, idarələr adi S1 kimi. Zəng kartı (kadr 15) koddakı ortaq `CallPanel`-dir (`parts.tsx:224–254`, 9 Dek təsdiqlənib): ağ kart, 76 px avatar + halə, ad 19 px, “Telefon” nişanı + vaxt; kartın öz səs zolağı çəkilməyib, səs idarəsi aşağıdakı sətirdədir (sahib qərarı gözləyir). Tünd yalnız video kartındadır (tündləşdirilmiş mətbəx + Lamir + “Sən” pəncərəsi). Bənövşəyi yalnız düymələrdədir.

**Video zəng şablonu (SHOULD).** S1_16 (video zəng) S1-ə məxsusdur. S3-ün 19-cu kadrı başqa çərçivə almalıdır (qrup zəngi, iki pəncərə) — bu S3-ün faylıdır, mən dəyişmədim.

**Qiymətləndirilən səhvdə düymələr.** L1/R1/W1 ilə bir qayda: əsas düymə “Yenidən cəhd et”, kiçik kapsul “Davam et” (öyrənən məşqə məcbur deyil). Qeyd: bu gün kodda danışıq səhvinin əsas çıxışı “Davam et”dir, “Yenidən cəhd et” kapsuldur — dəyişiklik bütün ekranlara aid **sahib qərarıdır** (sual 11).

**Rotasiya (SHOULD).** Kodda məcburi qayda təklifi: (1) ardıcıl iki S1-də eyni plan (A yaxın / B rəsmi / C qrup / D uzaq / E əşya / F zəng / G video) olmasın; (2) A şablonu bir dərsdə ən çox 1 dəfə; (3) U3-də glasses/bun tapşırıqlarının ən azı yarısı B və ya F alır. `check-variety.cjs`-ə qayda kimi əlavə oluna bilər.

**HoldToTalk variantları — bir sahib qərarı (SHOULD).**
| Variant | Harada | Ortaq olsun? |
|---|---|---|
| Orb ortada, yanlarda dairəvi “Yaz” və “Kömək” (S1) | S1, S2 sual fazası | Təklif: **bütün danışıq ekranları üçün ortaq** |
| Balonun içində 56 px orb (S2) | yalnız S2 hərəkət fazası | ekrana xas |
| Söhbət zolağında 72 px mikrofon (S3) | yalnız S3 | ekrana xas (söhbət interfeysi) |
Kod bu gün bir `HoldToTalk` işlədir (orb 112, sıx rejimdə ×0.78); qərar AGENTS 8-ə görə bir dəfə verilsin.

**Veb CSS → React Native (hər effekt):**
| Maketdə (veb) | Tətbiqdə (RN, mövcud paket) |
|---|---|
| Yuxarı şəffaf keçid (scrim), isti fon, kart gradientləri | `expo-linear-gradient` (~57.0, var) |
| Fon bulanıqlığı (`filter: blur`) | `expo-image` `blurRadius` (var) və ya əvvəlcədən bulanıq webp (~40 KB) — zəif cihazda ikincisi |
| Video fonunun tündləşməsi (`brightness`) | `LinearGradient` / yarı şəffaf qara `View` örtük |
| İsti işıq (radial-gradient spot) | `react-native-svg` `RadialGradient` (VoiceOrb.tsx-dakı `Blob` kimi) |
| Yazma halqaları (`.micrec`, 16 Dek; əvvəl conic-gradient “canlı orb” idi) | dairəvi `View` (borderRadius + border) + Reanimated `scale`/`opacity`; ikon görünür qalır (bu gün `HoldToTalk.tsx:168` yazarkən ikonu gizlədir, `VoiceOrb.tsx` bloblar çəkir — QERARLAR, 16 Dek, 1) |
| Orb halqaları, zəng halələri | dairəvi `View` (borderRadius) + Reanimated `opacity` (VoiceOrb.tsx:84–85 artıq belədir) |
| Kölgələr (`box-shadow`) | `theme.ts` `shadow` (iOS shadow* + Android `elevation`); yuxarı kölgə ResultPanel `elevation:12` kimi |
| Dalğa (GlowLine), ağız, nəfəs | `GlowLine.tsx` (svg) + Reanimated `scaleY`/`translateY` |
| Pasport, “Sən” pəncərəsi, klaviatura | adi `View` + `Text` (klaviatura sistemindir) |

**Zəif cihaz profili (DAN-13).** Normal: nəfəs, ağız, dalğa, isti işıq, orb döyüntüsü. **Zəif cihaz / “Nəticə anı” söndürülüb:** yalnız ağız hərəkəti + bir dalğa; nəfəs yox, işıq döyüntüsü yox, orb halqası sabit. Hamısı Reanimated shared value ilə UI thread-də; `setState` dövrləri yoxdur (maketdəki `setInterval` yalnız brauzer simulyasiyasıdır).

---

## Audit düzəlişləri (16 dekabr 2026) — maket koda uyğunlaşdırıldı

Maket koddan fərqlənən yerlərdə düzəldildi (hər bənddə kod sətri). Ortaq hissələr `base.css`-dəndir: `.kchip`, `.spd`, `.gl`, `.wait`, `.micrec`, `.rpmain/.rpacts/.rpsmall`.

**Maketdə düzəldi (kod dəyişmir):** növ çipi (öz sətrində, “DƏRS 4 · DANIŞIQ”); səs gedəndə ⏸ (`Icons.tsx:15`); dalğa = GlowLine (sakitdə nazik xətt, `GlowLine.tsx:51–73`); sürət həbi 40/58/18 və ▶ 52/24 (`parts.tsx:187–191, 389–392`); “Sənin cavabın” yeri (WaitBubble); mikrofon sıx rejimdə 87 px, kölgəsiz; yazarkən “İndi danışa bilmirəm” yarı şəffaf; cavab balonu yaşıl dolu, reaksiya avatar + ağ balon (`SituationTalk`); “Əla!” / “Düzgündür” panelində qısa sətir `task.why` (“Halını dedin və sualı qaytardın.”, `DesignLesson.tsx:1314`); “Köməklə qeyd olundu.” (`LessonSheets.tsx:77`); kiçik kapsullar 38 px; Yoxlanmadı-da “Yenidən cəhd et”; lavanda nümunə çipinin yazısı bənövşəyi (`LessonSheets.tsx:29`); “Cavaba bax” 8/16, düymədən 10 px yuxarı; yazı sahəsi 60 px, boz ↑, koddakı yer tutucu və qeyd; Kömək vərəqi koddakı `Sheet` + addımlar (tutacaq, tünd fon, 44 px ikon, 26 px başlıq, addım zolağı, 36 px ✕, ipucu 17 bold, “İlk sözü göstər” qutusu, söz qutusu, “▶ Səsi yenidən dinləmək pulsuzdur.”); avatarlar tətbiqin portretləri + rəngli halqa (`TaskScreens.tsx:28–38`); zəng kartı `CallPanel`; başlıq boşluğu 6/18/10 (`parts.tsx:335`); səhv panelinin mətni datadakı variantdan.

**Kömək vərəqində bir fərq:** d4_c10 üçün kod “İLK SÖZ” yox, **“BELƏ BAŞLAYA BİLƏRSƏN”** yazır (`firstWordOf` → `free: true`, çünki qayda `goals`-ludur — `designLesson.ts:406`, `DesignLesson.tsx:1371`); söz “I'm”, “…” yoxdur. Maket bunu göstərir.

**Kod dəyişikliyi olaraq qalanlar (maket təklifi göstərir):**
1. Tərəf-müqabilin ingiliscə sətri cavabdan əvvəl gizli (bu gün kod göstərir, `DesignLesson.tsx:1120–1121`) — §e-8.
2. Nəticə paneli düz cavabda yığılı açılır (bu gün açıq açılır).
3. Klaviatura açıq olanda “Yoxla” sahənin içindəki ↑ (QERARLAR 2).
4. Yoxlanmadı panelində “Özünü dinlə” qutusu, “Yazaraq cavab ver” (T10), əsas düymə “Davam et” (QERARLAR 1).
5. Yazarkən mikrofon ikonu görünür, halqalar yayılır (QERARLAR, “6 detal” 1); “Yenidən cəhd et” / “Qalanını de” düymələri (QERARLAR 6, 7).

**Yeni məzmun lazımdır (yazılanda AGENTS 13 baxışı):** d4_c10 üçün `situation` bloku (hissələr: “Halını dedin” / “Sualı ona qaytar”, nümunələr) və İloranın cavab sətri (`reply` / `situation.replies`); istənilsə `kind: 'be'` variantı (“I fine” üçün am / is / are izahı).

**Yeni ikon lazımdır:** kadr 14-dəki “görmür” (göz üstündən xətt) ikonu `Icons.tsx`-də yoxdur — maketdəki çəkiliş təxminidir. Kadr 16-da video ikonu çipdən çıxdı (kodda belə növ yoxdur).

**Sahib qərarı gözləyən (maketdə dəyişdirilmədi):** (a) səs kartı — ortaq `AudioPanel` (avatar, “kim · 0:02”) əvəzinə bir sətirlik “partner sətri”; (b) mikrofonun yanında dairəvi “Yaz” və “Kömək” düymələri (kodda Kömək kapsuldur, bənövşəyi yazı ilə; “Yazaraq cavab ver” yalnız Yoxlanmadı panelindədir); (c) gözləmə anında mikrofonun narıncı döyüntüsü. Kadr 15-də zəng kartının səs zolağı (a)-dan asılıdır, ona görə çəkilməyib. Kadr 03-dəki səs səviyyəsi sütunları (“dinləyir”) da təklifdir, kodda yoxdur.

**Təxmini qalanlar:** GlowLine maketdə CSS ilə çəkilib (kodda hər kadrda yenidən qurulan SVG zolağıdır); hündürlüyü koddakı 22 px-dir. Zəng kartının alt boşluğu 14 px-dir (kodda 8, çünki altında səs zolağı gəlir). Personaj şəkilləri (`cut/*.webp`) tətbiqdə hələ yoxdur.
