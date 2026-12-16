# S3 · Mini dialoq — V3 maket planı (pilot `d4_c12`) · düzəliş raundu

Fayllar: `S3.html` (22 kadr, 1-i interaktiv; cilalama raundu: iki tərəfli səhnə + növbə paneli + çip), PNG-lər: `png/S3/*.png`. Yoxlama: `node check-maket.cjs v3/S3.html v3/png/S3` — 22 kadrın hamısı OK, animasiya keçidi də OK. İnteraktiv kadr Playwright ilə sınanıb: səsli yol, yazılı yol və T10 yolları işləyir, JS xətası yoxdur.
Tətbiqin koduna toxunulmayıb. **Telefonda yoxlanmayıb**, yalnız brauzerdə 360×640 ölçüsündə baxılıb.

---

## Audit, 16 Dek 2026 — maket koda uyğunlaşdırıldı

Maket tətbiqin kodu ilə tutuşduruldu; aşağıdakılar koddan götürüldü (bu bölmə aşağıdakı köhnə sətirləri əvəz edir, onlar da yerində düzəldilib):

- **Tısbağa yoxdur.** Tətbiqdə yeganə sürət idarəsi “1x” düyməsidir (`parts.tsx:179-190` AudioBar, `DesignLesson.tsx:213`: 1x → 0.75x → 0.5x → 1.25x, hər toxunuş sətri yenidən çalır). Tanışın balonu indi: səs işarələri · “1x” · 52 px ▶ (çalınanda ❚❚, 24 px ikon). Narıncı halqa və “yavaş təkrar” yazısı yoxdur — yavaş vəziyyəti düymənin yazısı “0.75x” göstərir. Səs işarələri “)))” və 🔒 sətri sahibin qərarını gözləyir (kodun ortaq göstəricisi GlowLine-dır); işarələr yalnız kiçildi (30 → 20 px) ki, düymə sığsın.
- **Çip:** “DƏRS 4 · DANIŞIQ” (`parts.tsx:79-85` KindChip + `DesignLesson.tsx:1542, 1550`); rejim kadrlarında dərsin öz nömrəsi (18: DƏRS 1, 19: DƏRS 7, 20 və 21: DƏRS 8).
- **Bağlı mikrofon:** eyni bənövşəyi dairə, yarı şəffaf (.5), ikon ağ (`VoiceOrb.tsx:71`, `HoldToTalk.tsx:168`) — boz dairə yox. **“Əvvəl dinlə” yeni davranışdır:** kodda danışıq tapşırığında mikrofon dinləməyi gözləmir (`DesignLesson.tsx:1252`); sahibin təsdiqi lazımdır.
- **Yazarkən:** aşağıdakı yazı gizlidir, yeri qalır (`HoldToTalk.tsx:170-172`; QERARLAR detal 1). “Barmağını burax — göndərilir” kodda yox idi, silindi. Səhnədəki “Danışırsan…” balonu qalıb — kodda yoxdur, **sahib baxsın** (detal 1 ilə).
- **“Yoxlanmadı” paneli (kadr 8):** kiçik “↻ Yenidən cəhd et” əlavə olundu (`DesignLesson.tsx:1276`, əsas düymənin üstündə). “▶ Sən / ▶ Nümunə” ortaq dinləmə çipidir (`LessonSheets.tsx:24-31` SayChip, 40 px). Sığması üçün bu paneldə aralıqlar sıxdır (təxmini).
- **Səhv paneli (kadr 14):** düz növbədə “düz” sözü yox, sənin cavabın və ağ ▶ çipi (`LessonSheets.tsx:98`; kodda çip mətni də təkrarlayır, burada yer üçün yalnız ▶ — təxmini). Bənövşəyi çipin yazısı #5B21B6, “Mənə başa sal” 38 px.
- **Bir hissə qalanda (kadr 10):** kiçik “Davam et” + “İndi danışa bilmirəm” yox, yalnız sakit “Davam et” (`DesignLesson.tsx:1341-1345`).
- **“İndi danışa bilmirəm”:** 16 px, ikon 19, hündürlük 44 (`parts.tsx:343-350`).
- **Klaviatura (kadr 9):** çip sətri və yazılı “Kömək” kapsulu yerində qalır (ikon-düymə variantı kodda yoxdur); sahə 60 px, kənar boşluq 20, ↑ 22 px; altında “Yazılı cavab danışıq kimi sayılmır.” (`DesignLesson.tsx:1245-1249`). Səhnə 150 px-ə düşdü; yalnız bu kadrda balonun 🔒 sətri sığmır (təxmini, sahib baxsın).
- **“İndi” vurğusu:** sarı (#FCD34D) tema rəngi deyildi; balon halqası və səhnə işığı lavanda (#C4B5FD), zolaqdakı cari düyün bənövşəyi (#7C3AED).
- **Açılan sətirlərin ▶ düyməsi (kadr 7):** 40 px düymədə 18 px ikon; “Sən” üçün yumşaq lavanda dairə (`TaskScreens.tsx:116-121`, ağ variant yoxdur).
- **Kadr 15:** “Belə eşitdik” (köhnə `PacketLesson.tsx:348`-dəki yazı); **yeni addımdır, kod lazımdır** — yeni dərs ekranında mikrofon cavabı özü göndərir (`HoldToTalk.tsx:28`).
- **Edilmədi:** nəticə panellərində (kadr 8, 12, 13, 14) çip sətri hələ gizlidir. Kodda KindChip həmişə görünür, amma 360×640-da səhnə (150 px) + panel + çip sətri sığmır (kadr 8 və 14-də boş yer 0 px-dir); ortaq qayda sahibdən/digər ekranlarla birlikdə gözlənilir. İnteraktiv kadrda panel səhnənin üstünə açıldığı üçün çip görünür, “Kömək” gizlənir (`DesignLesson.tsx:1082`).
- **Sahibin qərarını gözləyir (dəyişmədi):** “)))” və 🔒 (yuxarıda), 60 px mikrofonlu növbə paneli və dəyirmi “Yaz” düyməsi (kodda ortaq mikrofon 112 px, yazmağa keçid “Yazaraq cavab ver” kapsuludur).

---

## Sahib, 16 Dek 2026 — sıxlıq azaldıldı

Sahib: “Eyni anda rol kartı, emojilər, növbə göstəricisi, səs balonu, status və mikrofon görünür. Təkrarlanan məlumatları azaltmaq lazımdır.” İndi hər fakt bir dəfə görünür:

- **Qərar 9, 16 Dek:** situasiya cümləsi (“Kursda yeni tanışla indicə adlarınızı dediniz.”) ağ kartdan çıxdı — çip sırasının altında adi mətndir (17/23, #475569), əvvəlki kimi yalnız ilk sətirdən əvvəl görünür (kadr 1, interaktivin başlanğıcı); kartda ad və əhval qalır. Qalın “nə etməli” sətri S3-də yoxdur: söhbət iki növbədir, dərsin sətri (“İkisinə də cavab ver.”) yalnız 1-ci növbəyə aiddir və tərəfdaşın cümləsinə istinad edir — sahibin qərarı lazımdır. **Qərar 8:** S3_12, S3_13 və interaktivdə “TƏLƏFFÜZÜ DİNLƏ” qutusuz; S3_12/S3_13-də səhnə 188/182 px oldu.
- **Bir kart (3 kart birləşdi):** ad nişanı (“Kursdan tanış”), rol kartı (“Əhvalın: 😊”, “Dərsə tələsirsən ⏰”) və “MİNİ DİALOQ” kartı indi səhnənin sağında bir kartdır: ad · situasiya cümləsi (yalnız ilk sətirdən əvvəl, kadr 1) · incə xətt · halın və səbəbin. 2-ci növbədə ⏰ sətri narıncı yanır. Sonda (kadr 7) və nəticədə kartda yalnız ad qalır. Rejimlərdə də eyni kart: Lamir + tapşırıq sətirləri (18, 19), Tessa + fakt ikonları (20), Katib (forma vərəqi altında, 21).
- **Silindi:** “MİNİ DİALOQ” başlığı (çip “DƏRS 4 · DANIŞIQ” deyir); bütün status nişanları (“indi danışacaq”, “danışır”, “səni dinləyir”, “səni gözləyir”, “yavaş deyir”, “tez danışır”, “sağollaşır”, “söhbət bitdi”) — bunu balon, zolaq, panel və ya nəticə artıq deyir, tanış danışanda yumşaq işıq qalır; “🎙 Sən” nişanı; zolaqdakı ⏰ düyünü (zolaq indi yalnız kimin növbəsidir: o → sən | sən → o); paneldə təkrar ⏰ (“Dərsə tələsirsən ⏰ — sənin növbən” → “Basılı saxla və danış”, “Rol kartına bax ⏰” → “Rol kartına bax”); “Növbə 2/2 · bitdi” → “Növbə 2/2”. “Növbə x/2” yalnız paneldə, bir dəfə.
- **Balon yalnız danışan olanda:** tanış danışır → onun balonu; sən danışırsan → yalnız sənin “Danışırsan…” balonun. Boş “Sənin növbən” balonları (kadr 6, 18) və sənin keçmiş sətirlərin (“▶ Sən 0:03”, “You too!”, “Hello!”, “Sorry?”, budaqdakı cavab) səhnədə qalmır; nişanlar (“yoxlanmadı · davam edir”, “Bir də de”) qalır. ✓/○ (kadr 10, interaktiv) səhnədə deyil, aşağıdakı paneldə bir sətirdir: “✓ xoş söz · ○ halını da de” — tanışın balonunun altında onun sətrinə aid nişan kimi oxunurdu və paneldəki “Halını da de” ilə təkrarlanırdı (yoxlama, 16 Dek 2026). **İstisna (sahib baxsın):** 1-ci növbədə danışan yoxdursa tanışın sətri “1x” / ▶ balonunda qalır (kadr 9, 10, 21, interaktiv): mətn bağlıdır, sətri yenidən və yavaş dinləməyin yeri budur. Sonda açılan mətn (kadr 7) dəyişmədi.
- **Səhnə kiçilmədi:** ad nişanı başın üstündən getdi, tanış 62 px yuxarı qalxdı. Klaviatura kadrında (9) çip sətri və “Kömək” kapsulu qalır (audit: kodda Kömək həmişə yazılı kapsuldur), səhnə 150 px.
- **Səs yazılanda:** S3-ün öz görünüşü (orb böyüyür, kölgə, öz halqaları) silindi, ortaq `.micrec` (base.css): mikrofon bənövşəyi qalır, ikonu görünür, ətrafında dalğa halqaları (kadr 3, interaktiv).
- **Səhv paneli (qərar 6):** kadr 14 və interaktiv — əsas “Yenidən cəhd et”, kiçik “Davam et”. Kadr 14-də və interaktivdə “Qaydaya bax” geri qaytarıldı (kod tutuşdurması, 16 Dek): əvvəl “lesson4-də explain kartı yoxdur, kod onu göstərməz” deyə çıxarılmışdı — bu səhv idi. lesson4.ts-də explain kartı yoxdur, amma `withExplains` Dərs 4-ün izah kartını `d4_c04t` (“And you?”) d4_c04-dən sonra əlavə edir (`explainCards.ts:52, :335-347`), `rules.ts` onu sonrakı tapşırıqlara (d4_c12 də daxil) bağlayır, `DesignLesson.tsx:1325` `onRule`-u verir. “Qaydaya bax” (neytral) və “Mənə başa sal” (soft) bir sətirdə, hərəsi yarı (`LessonSheets.tsx:63, 118`). Düz növbənin ▶ çipi kodda olduğu kimi mətni ilə çəkildi (`LessonSheets.tsx:24-30, :98`): sətir sarılır, çip öz sətrinə düşür; “Davam et” bütün ekranlardakı kimi öz sətrindədir (ortaq `.rpacts` / `.rpsmall`, əsas düymə `.rpmain red`, base.css; kod: `LessonSheets.tsx` ResultPanel — “Qaydaya bax / Mənə başa sal” sətri → kiçik düymələr sətri → əsas düymə). Səhnə artıq 150 px-dədir, ona görə yalnız bu paneldə aralıqlar sıxdır: 6 px (kodda 12), alt boşluq 18 px (kodun minimumu), fərq kartının daxili boşluğu 6 px — **təxmini**, koddan deyil (kodda səhnə 150 px-dən aşağı kiçilərdi). Digər nəticə panellərinin əsas düyməsi də `.rpmain` ölçüsündədir (60 px, 20 px qalın), öz rəngi ilə.

Bu bölmə aşağıda (a) cədvəlinin “Status”, “İki tərəf”, “Növbələr” sətirlərini, (b)-dəki rol kartı və situasiya sətrini, (c)-nin 3-cü (“orb böyüyür”) və 6-cı (“Sənin növbən” balonu) addımlarını əvəz edir. Yoxlama: 22 kadr OK, animasiya keçidi OK; interaktiv kadr Playwright ilə sınandı (səsli “yoxlanmadı” yolu, yazılı yol, səhv paneli), JS xətası yoxdur. Telefonda yoxlanmayıb.

---

## (a) Nə dəyişdi və niyə

**Birinci V3 (rədd edildi):** S3 messencer kimi görünürdü: kontakt başlığı, səs mesajı balonları (dalğa ilə), bənövşəyi çat lenti. Başlıqlar gizlədiləndə W1-dən ayrılmırdı. Üstəlik danışıq tapşırığına “mesaj” kanalının görünüşünü verirdi (AGENTS 6).

**İndiki həll — “üz-üzə söhbət, səhnə əsasdır”:**

| Hissə | İndi | Niyə |
|---|---|---|
| Səhnə | Hər vəziyyətdə ekranda qalır. Normal vəziyyətdə hündürlüyü ~310 px, nəticədə 150 px, klaviatura açıq olanda 150 px. Tanış beldən yuxarı görünür. Üz normalda ~90 px, kiçik səhnədə ~60 px. | Kiminlə danışdığın həmişə görünür (brif §4) |
| Sətirlər | Komiks nitq balonları: tanışın balonunun ucu ağzına, sənin balonunun ucu aşağıya, sənə doğru baxır. Dalğa forması yoxdur. Tanışın balonunda səs işarələri “)))”, sürət düyməsi “1x” və ▶ (çalınanda ❚❚) var — tətbiqin AudioBar-ı; tısbağa tətbiqdə yoxdur. Mətn bağlıdır (🔒 “mətn sonda açılır”). | Səs mesajı yox, deyilən söz. W1-in səs mesajı forması burada işlənmir. |
| Növbələr | Aşağıda **növbə zolağı** var: o → sən ǀ ⏰ → sən → o. Hər düyündə nişan: ✓ = düz, boz = yoxlanmadı, bənövşəyi halqa = indi. Əvvəlki növbələr yalnız zolaqda qalır. | Çat sıraları yoxdur. “Növbə 1/2, 2/2” zolaqda təbii görünür. |
| Status | Tanışın ad nişanında görünür: danışır, səni dinləyir, səni gözləyir, yavaş deyir, sağollaşır, söhbət bitdi. Danışanda səhnədə yumşaq lavanda işıq yanır. | Danışma, dinləmə və gözləmə ayrılır |
| Ad | “Kursdan tanış” | Adlar artıq deyilib, “Yeni tanış” situasiyaya zidd idi. Öyrədilmiş ad datada yoxdur (strangerF), uydurmadım. |
| Mikrofon | **Növbə paneli** (S3-ün özünə məxsus): üstdə növbə zolağı, altda bir sətir — kiçik “Yaz” ikonu (44) · ipucu (“Əvvəl dinlə”, “Basılı saxla və danış”, “Rol kartına bax”…) + “Növbə 1/2” · kiçik mikrofon (60). Növbənin kimdə olduğunu zolaq və bu sətir deyir; səhnədə boş “Sənin növbən” balonu yoxdur. Növbə səndə olanda panel bənövşəyi çərçivə ilə “yanır”. Kömək yuxarıda, çipin sağında. | S1-dən fərqlənmək üçün (cilalama raundu): S1-in böyük mərkəzi orbu və Yaz · orb · Kömək sırası S3-də yoxdur |
| Çip | Ortaq çip “DƏRS 4 · DANIŞIQ” solda (kodun KindChip-i: “DƏRS n · NÖV”), Kömək sağda (ortaq yerləşmə). Yekun panel açılanda maketdə çip sətri gizlənir ki, tanış səhnədə qalsın — **kodda belə deyil:** KindChip həmişə görünür, yalnız SituationCard gizlənir (`DesignLesson.tsx:1101, 1109`); 360×640-da ikisi birlikdə sığmır, ortaq qayda gözlənilir. | Ortaq dil |
| İki tərəf | Səhnə “iki çəkiliş”dir: solda tanış (adı və statusu başının üstündə), sağda yarımşəffaf “söhbət tərəfi” — rol kartı, nitq balonları və aşağıda “🎙 Sən” nişanı; sənin balonların oradan çıxır. | Söhbətin iki tərəfi bir baxışda görünür |
| Nəticə | Dialoqun ortasında heç bir tam panel yoxdur. Yekun panel yalnız sonda, bir dəfə açılır, tanış da üstdə qalır. | Bir tapşırıq = bir nəticə |

Başlıq gizlədilmiş test: S1 = bütün ekran bir üz + mərkəzi böyük orb + Yaz/Kömək dairələri. S3 = iki tərəfli səhnə (tanış · balonlar və “Sən”) + aşağıda növbə paneli (düyünlər + kiçik mikrofon). W1 = mesaj lenti və klaviatura.

---

## (b) Pilot tapşırığın situasiyası (`d4_c12`)

Mənbələr: `BUTUN_640_TAPSIRIQ_XERITESI.csv` sətir 37 və `src/data/unit1/lesson4.ts:152`.

- Ekranda 2 sətir var (qərar 9, 16 Dek): “Kursda yeni tanışla indicə adlarınızı dediniz.” və qalın “Hər dediyinə cavab ver.” (sahib seçdi, 16 Dek; dərsdəki “İkisinə də cavab ver.” yalnız 1-ci replikaya aid idi; cavabın məzmununu vermir — AGENTS 21). Bu sətir yalnız başlanğıcda görünür (kadr 1).
- Rol kartı bütün söhbət boyu qalır: “Əhvalın: 😊” və “Dərsə tələsirsən ⏰”. 2-ci növbədə ⏰ sətri narıncı yanır.
- Brif nümunəsini (“Yeni biri ilə tanış olursan. Söhbət et və sağollaş.”) götürmədim. Səbəb: adlar artıq deyilib, “sağollaş” isə 2-ci növbənin cavabını əvvəlcədən verir.
- Qəbul olunan cavablar dəyişmir: “You too! / Nice to meet you too! + I'm fine (thanks) / I'm OK (+ And you?)” və “Bye! / Goodbye! / OK, bye!”. Situasiyada ingiliscə söz yoxdur.

---

## (c) Vəziyyətlər addım-addım

**Əsas yol — Expo Go, səs tanıma yoxdur (ortaq qərar 5)**
1. Başlanğıc: mikrofon bağlıdır (eyni bənövşəyi dairə, yarı şəffaf — `VoiceOrb.tsx:71`), altda “Əvvəl dinlə” yazılıb. “Əvvəl dinlə” yeni davranışdır (kodda danışıq tapşırığı dinləməyi gözləmir), sahibin təsdiqi lazımdır.
2. Tanış danışır: ağız hərəkət edir, balonda “1x” və ❚❚ var (dayananda ▶).
3. Sən danışırsan: mikrofon bənövşəyi qalır, ətrafında dalğa halqaları (ortaq `.micrec`), aşağıdakı yazı gizlənir (`HoldToTalk.tsx:170-172`); səhnədə “Danışırsan…” balonu çıxır (kodda yoxdur, sahib baxsın).
4. Səs yoxlanmır. Panel açılmır: balonun altında kiçik “yoxlanmadı · davam edir” nişanı çıxır. Söhbət **kanonik yolla** gedir: ⏰ yanır, 2-ci növbə başlayır. Zolaqda 1-ci növbə boz qalır.
5. “Başa düşmədim”: Expo Go səsli “Sorry?” sözünü tanıya bilmir. Ona görə balonda sürət düyməsi “1x” var (pulsuz yardım, mexanika §2.2; tətbiqin yeganə sürət idarəsi, tısbağa yoxdur). Toxunanda “0.75x” olur, tanış sətri yavaş təkrarlayır (sonra 0.5x, 1.25x, 1x), heç nə yazılmır.
6. İkinci növbə: səhnədə balon yoxdur (danışan yoxdur); növbənin səndə olduğunu zolaq və aşağıdakı panel deyir (“Basılı saxla və danış”).
7. Bağlanış: tanış “Bye!” deyib əl yelləyir (bun_talk). Tanışın sətirləri açılır, sənin səsin səs olaraq qalır.
8. Yekun “Yoxlanmadı”, sonda bir dəfə. Mətn və düymə koddan götürülüb (ortaq qərar 1):
   - mətn: “Səsin yazıldı, amma bu cihazda yoxlanmadı. Yenidən danışa və ya yoxlanmadan davam edə bilərsən.” (`DesignLesson.tsx:984`)
   - düymə: “Davam et” (sahibin qərarı 1, `QERARLAR.md`; kodda hələ “Yoxlanmadı ilə davam et”)
   - kiçik düymə: “↻ Yenidən cəhd et” (`DesignLesson.tsx:1276`), əsas düymənin üstündə
   - Özünü dinlə: hər növbədə “▶ Sən” və “▶ Nümunə” (ortaq SayChip).

**Yazaraq cavab və nəticələr:** kadr 9 klaviatura, 10 “halını da de” (✓/○ nişanı aşağıdakı paneldə, bir sətirdə; tam panel yox), 11 “Bir də de · bu, məşqdir” (boz nişan, panel yox), 12 Əla, 13 Düzgündür + Köməklə, 14 Bir daha baxaq.

**Yalnız səs tanıma olanda (dev build / proxy, Expo Go-da yoxdur):** kadr 15 “Belə eşitdik” təsdiqi (yeni addım, kod lazımdır), 16 “And you?” budağı → “OK, thanks!”, 17 səsli “Sorry?”.

**Yekun nəticə (T10-a tabe):**
1. Bir növbədə ilk cəhd səhvdirsə, ekranda yalnız boz “Bir də de · məşq” nişanı çıxır.
2. Təkrar cəhd düzdürsə, bütün dialoq **Köməklə** sayılır (“Düzgündür”).
3. Qırmızı “Bir daha baxaq” yalnız təkrar da səhv olanda çıxır.
4. Kömək ≥2 (İlk söz, Nümunə) də dialoqu Köməklə edir. İpucu Köməklə saymır.
5. Hər hansı növbə yoxlanmayıbsa və səhv yoxdursa, nəticə “Yoxlanmadı” olur.

Kadr 14-də nümunə (“Bye!”) göstərilir. Bu, T10-a görə qırmızı paneldən əvvəl həmişə bir məşq cəhdi olduğu üçün mümkündür: ilk səhvdə düz cavab göstərilmir (§3.6).

**Məzmun və kod işi:** mexanika §3.3-ün nəticə birləşdirmə sırası T10-a uyğunlaşdırılmalıdır. İndi §3.3 belə yazır: “ilk yoxlanmış səhv → səhv; Bir də de yalnız məşqdir”. T10 ilə bu ziddiyyət təşkil edir. Ekran T10-a tabedir. Sənəd düzəlişi ayrıca iş kimi `docs/YOXLAMA_VE_ISLER.md`-ə yazılmalıdır.

---

## (d) 23 S3 tapşırığı üçün şablonlar

Saylar `B_vizual_teq.csv`-dən götürülüb:
- **23 tapşırıq:** `S3.budaq` 16, `S3.baslat` 4, `S3.temir` 3.
- **Fiqurlar:** glasses 7, bun 5, ilora 5, lamir 3, tessa 3.
- **Əlavə:** 20 review və 6 pool. Qayda D1: hissədə ≤1 S3.

| Şablon | Nə fərqlidir | Tapşırıqlar | Say |
|---|---|---|---|
| A · Görüş (kadr 1–14) | fon + rol kartı (😊, ⏰, bayraq) | d4_c12, d8_c10, u3d2b_c13, u3d4_c07, u3d5b_c08 | 5 |
| B · Sən başlat (18) | ilk düyün sənindir, fiqur dinləyir; vaxt nişanı yalnız rol kartında, 2-ci növbə ayırıcısı sonra çıxır | d1_c11b, u3d1_c12, u5d4_c10, u5x_c10 | 4 |
| C · Tez / səs-küy (19) | “çox tez danışır”, səs-küy xətləri, sürətli yellənmə | d7_c13, u1x_c10, u2d1a_c12 | 3 |
| D · Masa / əşya (20) | real əşya + fakt kartı ikonla | d5_c12, u4d7_c13, u4d8_c12, u5d8_c06, u6d4_c07, u6d5_c12, u6d8_c07, u6x_c09 | 8 |
| E · Qeydiyyat masası (21) | masada forma vərəqi, sətir dolur (yalnız görünüş) | u2d3c_c11, u2d5_c12, u2d8_c09 | 3 |

- **Video zəng şablonu S3-dən çıxarıldı.** S1_16 ilə eyni idi. Video zəng S1-ə qalır, S3 review-da kanal pilləsi (`ladder.channel`) S1-in zəng şablonunu işlədir.
- **Yorğunluğu azaltmaq:**
  - U1-də şablonlar növbələşir: B → A → D → C → A → C.
  - U6-dakı 4 D-ni fon ayırır: süfrə və kafe.
  - glasses-li 7 tapşırıqda review adamı dəyişir.

---

## (e) Resurslar, kod, qərarlarla toqquşmalar

### Art (ortaq qərar 3)

`cut/*.webp` tətbiqdə **yoxdur**. Tətbiqdə yalnız `assets/characters/{girl,boy,friend}.webp` var (256×256, `TaskScreens.tsx:26`).

**Pilotun lazım olan faylları:**

| Fayl | Ölçü |
|---|---|
| `bun_neutral.webp` | 17 KB |
| `bun_talk.webp` | 18 KB |
| `bg_course_morning.webp` | 53 KB |
| **Cəmi** | **88 KB** |

**Rejim kadrları üçün əlavə fayllar:**
- lamir_listen 21, lamir_talk 28, lamir_neutral 23
- tessa_talk 24, tessa_neutral 21
- glasses_neutral 22
- bg_cafe_table 49, bg_kitchen_table 41
- notebook 17

Bunların cəmi ~246 KB-dır. Bütün cut dəsti (56 fayl) ~1.4 MB edir. Hamısı `assets/`-ə əlavə olunmalıdır, bunun üçün sahibin razılığı lazımdır (AGENTS 16).

**HD pozalar.** Fiqurlar səhnədə 330–372 CSS px hündürlükdədir. Mənbə şəkillər isə 395–420 px-dir, ona görə 3x telefonda yumşaq görünəcək. Bu kadrlar başlıqda “HD poz lazımdır” ilə işarələnib.
- **Pilot üçün:** bun_neutral HD, bun_talk HD (~1100 px hündürlük). 2 fayl, ~150 KB.
- **Bütün S3 rejimləri üçün:** lamir_listen, lamir_talk, tessa_talk, glasses_neutral HD. Əlavə 4 fayl, ~300 KB.
- **Cəmi:** 6 HD fayl, ~450 KB.
- Nəticə kadrlarında (150 px səhnə) mənbə kifayətdir.

**İstəyə bağlı pozalar:**
- bun_listen, bun_smile, bun_bye: 3 fayl, ~55 KB, HD-də ~200 KB. bun-un dinləmə pozası yoxdur, indi bu vəziyyət yüngül əyilmə ilə göstərilir.
- glasses_listen, glasses_smile, glasses_bye: eyni ölçüdə.

**Ağız:** bun, ilora, tessa və glasses üçün neutral şəkil üzərində çəkilmiş ağız işlənir (gen-maket MOUTH). Lamir üçün ağız ölçüsü yoxdur, ona görə neutral↔talk pozası dəyişir.

### Yeni kod (Mərhələ 2)

- **Yeni komponentlər:**
  - `DialogueRunner`: mexanika §3.3, T10 sırası ilə
  - `DialogueScene`: fiqur, nitq balonları, ad nişanı, rol kartı
  - `TurnTrack`: növbə zolağı
  - kiçik nişanlar: `TurnMark`
- **Yeni paket yoxdur.**

### Klaviatura (ortaq qərar 2)

Bir ortaq qayda təklif edirəm:
- Səhnə kiçilir və ya kəsilir, mətn isə kiçilmir.
- Sahə düz klaviaturanın üstündədir.
- Tanışın son sətri görünür qalır.
- Böyük düymə əvəzinə sahənin içində ↑ göndər düyməsi olur.

Bu gün kod belə işləyir: `KeyboardAvoidingView` + scroll (`DesignLesson.tsx:~1405`, Android-də `behavior=undefined`, adjustResize-a güvənir). Bu qayda bir dəfə, ortaq yazılmalıdır: Keyboard dinləyiciləri və ya Reanimated `useAnimatedKeyboard` ilə, yeni paket olmadan. **Telefonda yoxlanmalıdır.**

### HoldToTalk variantları (sahib seçir)

| Ekran | Görünüş | Təklif |
|---|---|---|
| S1 | Yaz · böyük orb · Kömək, başlıq “Basılı saxla və danış” | **ortaq standart** |
| S3 | növbə paneli: zolaq + bir ipucu sətri (“Basılı saxla və danış” + “Növbə 1/2”) + 60 px mikrofon, Yaz kiçik ikon, Kömək yuxarıda; boş “Sənin növbən” balonu yoxdur | yalnız S3 (HoldToTalk məntiqi eynidir: basılı saxla, burax, yoxlanmadı yolu) |
| S2 | nitq balonunun içində 56 px orb | yalnız S2 |

### Toqquşmalar

- **Mexanika §3.3 ↔ T10:** ekran T10-a uyğunlaşdırılıb. Sənəd düzəldilməlidir.
- **“Yazaraq yoxlat” (Yoxlanmadı panelində):** S3-ün yekun panelindən çıxarıldım. Səbəblər:
  - panel 360×640-a sığmırdı;
  - bitmiş dialoqu sonda yazmaq mənasızdır.
  
  Dialoq zamanı hər növbədə “Yaz” düyməsi var.
- **Bağlı ortaq düzəliş — Yoxlanmadı paneli:** mexanika sənədi (§3.1-6) “Davam et” yazır, kod isə “Yoxlanmadı ilə davam et” yazır. Kodun mətnini götürdüm, ortaq qərar 1 belədir. Bu fərq sahibə sual kimi qalır.

### Performans və oflayn

**Zəif Android (DAN-13):**
- Ekranda 1 fon və 1 fiqur var.
- Hərəkət yalnız `transform/opacity` ilə gedir.
- Ağız yalnız səs çalınanda hərəkət edir.
- Səs işarələri və halqalar yalnız aktiv elementdə işləyir.
- “Hərəkəti azalt” ayarı açıqdırsa, hamısı dayanır.

**Oflayn:**
- U1–U4 səsləri tətbiqin içindədir.
- Art isə əvvəlcə `assets/`-ə əlavə olunmalıdır (yuxarıya bax). Yalnız ondan sonra səhnə internetsiz işləyir.
- Səs tanıma yoxdursa, əsas yol kadr 4 və 8-dir. Bu yol internetsiz də işləyir.

---

## (f) Özünü qiymətləndirmə və suallar

**Güclü tərəflər:**
- S3 artıq W1-ə və S1-ə bənzəmir: səhnə, nitq balonları və növbə zolağı onu ayırır.
- Əsas yol səs tanımasız işləyir.
- Dialoqun ortasında panel yoxdur.
- T10 məntiqi interaktiv kadrda da işləyir.

**Zəif tərəflər:**
- Sağ sütunda yer azdır (~154 px). Uzun ingiliscə sətirlər (məs. “Nice to meet you! How are you?”) 3 sətirə bölünür.
- 3 növbəli dialoqda (u5d8_c06) zolaqda 7 düyün olacaq. Sığır, amma sıxdır.
- Böyük fiqurlar HD poza olmadan yumşaq görünəcək.
- bun-un dinləmə və sağollaşma pozaları yoxdur.
- Telefonda yoxlanmayıb.

**Data qeydləri:** səs ilə fiqur bəzi tapşırıqlarda uyğun gəlmir. AGENTS 22 ilə yoxlanmalıdır:
- `u5x_c10`: fiqur İlora, səs strangerF.
- `u4d8_c12`: fiqur bun, səs `friend`.
- `u3d5b_c08`: 3 səs, 1 fiqur.

**Sahibə suallar:**
1. Mexanika §3.3-ün T10-a uyğun yenidən yazılması təsdiqlənirmi? “Sorry?” T10-dakı “təkrar”a daxil deyil (pulsuz yardımdır, nəticə dəyişmir). Belə qəbul edirsinizmi?
2. Yoxlanmadı panelinin düyməsi “Yoxlanmadı ilə davam et” (kod) olsun, yoxsa “Davam et” (mexanika)? Eyni seçim 6 ekranın hamısına tətbiq olunacaq.
3. Pilot üçün art `assets/`-ə əlavə olunsunmu? Minimum 88 KB, HD ilə ~240 KB. Bütün S3 rejimləri üçün ~0.7 MB.
4. Tanışın mətni söhbət bitəndə açılsın (indiki maket), yoxsa hər növbədən sonra?
5. Qeydiyyat şablonunda forma vərəqi yalnız görünüş olaraq dolsun? Öyrənənin özünün doldurması ikinci bacarıq olardı, ona görə bunu tövsiyə etmirəm.
