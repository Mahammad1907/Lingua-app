# S2 — Soruş və et · v3 maket planı (15 dekabr 2026)

**Qərar 9, 16 Dek:** S2-nin tapşırıq mətni artıq qərara uyğundur (KindChip + Kömək, “Tessaya qəhvə hazırlayırsan.” adi, son sətir qalın); tipoqrafiya ortaq `base.css`-ə köçdü, görünüş dəyişmədi. Narıncı addım nişanı “1” S2-nin öz addım göstəricisidir, saxlanıb. S2-də “TƏLƏFFÜZÜ DİNLƏ” kartı yoxdur (qərar 8 toxunmur).

Fayllar: `v3/S2.html` (18 kadr: 17 statik + 1 interaktiv, 4 qrupda), PNG-lər `v3/png/S2/*.png`, 3× nümunələr `v3/png/S2_hd3x/`.
Yoxlama: `node check-maket.cjs v3/S2.html v3/png/S2` → 18 kadrın hamısı OK, animasiya keçidi OK.

**Düzəliş raundu (15 Dek, 3 qiymətləndirici):** bax §(g) sonda.
Tətbiq kodu dəyişməyib. Commit yoxdur.

---

## (a) Köhnə maketlə müqayisə: nə dəyişdi və niyə

| Köhnə (`png_kohne/S2-yeni.png`) | Yeni (v3) | Niyə |
|---|---|---|
| Başlıq 32 px + ağ situasiya kartı + 110 px səhnə + ayrıca "Yazaraq soruş" + 87 px orb. S1/S3 ilə eyni quruluş | Başlıq yoxdur. Çip + 2 qısa sətir (kartsız). Səhnə **297 px** (ekranın 46%-i). Altda **işlək masa**. Mikrofon öyrənənin **sual balonunun** içindədir | Brif §1: başlığı gizlədəndə də ekran tanınmalıdır. S2-nin imzası "masa + sual balonu"dur. S1-də böyük üz, S3-də söhbət tarixçəsi var |
| Tessanın üzü ~20 px | Tessa beldən yuxarı, üzü ~55–60 px. Beli masanın arxasında gizlənir | Brif §2–3, §9: üz və emosiya aydın görünsün |
| Fincan və süd qabı dekorasiya idi | Əşyalar fazaya görə dəyişir: bağlı (boz) → aktiv (parıltı) → götürülür (kölgə) → tökülür (rəng dəyişir) → Tessaya sürüşür | Brif §3: əşya tapşırığın işlək hissəsidir |
| Addım görünmürdü | Situasiyanın 2-ci sətri addım məşqçisidir: narıncı ① "Soruş", ② "Dinlə / hazırla" | İki fazalı mexanika (§3.2) öyrənənə aydın olsun |
| Tessanın cavabı balonda yox idi | Tessanın səs balonu: ad, sürət düyməsi “1x”, ▶/⏸, altında `GlowLine` (kodun `AudioBar` sırası və ölçüləri: `parts.tsx:182-194` — əvvəl 40×58 “1x”, sonra 52 px ▶ 24 px ikonla; səs gedəndə ▶ yerinə ⏸). Sözlər **boz zolaqdır**, hərəkətdən sonra açılır | Mexanika §3.2 addım 3: cavab mətni gizlidir |
| Nəticə hər dəfə tam panel | Düz və Köməklə sual: kompakt yaşıl zolaq, Tessa dərhal cavab verir. Səhv və Yoxlanmadı: tam `ResultPanel` | Həyat axını qırılmasın. Səhvdə izah lazımdır, ona görə orada tam panel qalır |
| Mikrofon böyük bənövşəyi orb (bütün ekranlarda eyni) | 56 px orb sual balonunun içində, yanında "Yaz" düyməsi. Balonun quyruğu Tessaya baxır | Brif §1 və §11: bənövşəyi azalır, mikrofon səhnə ilə bağlıdır. Davranış eynidir (basılı saxla, `HoldToTalk.tsx:144-157`) |

Dəyişməyənlər (ortaq dil): header (geri 52, irəliləmə zolağı, üç nöqtə, `parts.tsx:31-67`), `KindChip` (kodda həmişə "{DƏRS N} · {NÖV}": `parts.tsx:79-85`; maketdə "DƏRS 2 · SİTUASİYA" — səsli situasiya tapşırığının bugünkü növü, `DesignLesson.tsx:1542`; "SORUŞ VƏ ET" adı və ya prefiksin atılması altı maket üçün bir ortaq qərardır, sahibindir), Kömək kapsulu (38 px), narıncı əsas düymə (`parts.tsx:99-108`), panel (`LessonSheets.tsx:37-120`, stillər 231-262), ikonlar (`Icons.tsx`), rənglər (`theme.ts`), Nunito.

## (b) Pilot situasiya mətni (u6d2_c07)

Real tapşırıq (`BUTUN_640_TAPSIRIQ_XERITESI.csv:572`). Məqsəd: "Do you like + şey?" sualını özün qurmaq və qısa cavabı eşidib hərəkət etmək. Qəbul: `Do you like milk?` / `Tessa, do you like milk?` / `Do you like milk, Tessa?`. Tessa (friend səsi): "No, I don't." → "Oh, thanks!".

| | Mətn |
|---|---|
| Köhnə | "Tessaya qəhvə süzürsən. Süd qabı da yanındadır. / Bilmirsən, o südü sevir, ya yox. Soruş və hazırla." |
| Brif nümunəsi | "Tessaya qəhvə hazırlayırsan. Soruş, süd sevir?" |
| **Yeni** (16 Dek) | 1: "Tessaya qəhvə hazırlayırsan." 2: ① "Süd qatmazdan əvvəl onun zövqünü soruş." |
| 15 Dek variantı | 1: "Tessaya qəhvə süzürsən." 2: ① "Süd qatım? Zövqünü soruş." |

Yoxlama: "Süd qabı yanındadır" çıxdı, çünki şəkildə görünür. Əvvəlki "Südü sevir? Soruş" sualın tərcüməsi idi (AGENTS 21), ona görə məqsəd sətrinə çevrildi: öyrənən nə üçün soruşduğunu bilir (süd qatmaq), sualı özü qurur. "Zövqünü" sözü `like`-a yönəldir (xəritənin ipucu: "Tessanın zövqünü soruşursan"), ona görə qəbul olunmayan "Do you want milk?" riski azalır. İngiliscə söz yoxdur, cavab (No) verilmir.
Fazaya görə 2-ci sətir: ② "Dinlə: Tessa nə deyir?" → ② "Dinlədin. İndi qəhvəni hazırla." → "Tessa qəhvəni aldı."

## (c) Vəziyyətlər addım-addım (kadrlar)

Kadrlar 4 qrupdadır. **Əsas yol bu günkü Expo Go-dur** (səs tanıma yoxdur): 01 → 02 → 03 Yoxlanmadı → 04 Tessa cavab verir (neytral "Sualın yazıldı · Yoxlanmadı" balonu) → 05–08 → 09 yazaraq. Yoxlanan sual kadrları (10–13) ayrıca qrupdadır: bu gün yazılı sualda, səsli sualda isə yalnız səs tanıma qoşulandan sonra. Aşağıdakı nömrələr köhnə sıradır, mənası eynidir.

1. **01 Sualdan əvvəl.** Tessa `tessa_neutral`, nəfəs animasiyası. Əşyalar boz (bağlı olduqlarını bu göstərir, ayrıca kilid yazısı yoxdur). Altda sual balonu: orb, koddakı yazılar "Basılı saxla və danış" (20 px ExtraBold) və "Buraxanda cavabın göndəriləcək." (16 px; `HoldToTalk.tsx:158, 171-172, 181-182`), "Yaz". ("…və soruş" variantı ortaq mətni dəyişərdi — sahibin qərarıdır.) Altında "İndi danışa bilmirəm".
2. **02 Sual verilir.** Ortaq yazma görünüşü (`base.css` `.micrec`, sahib 16 Dek): düymə bənövşəyi qalır, ağ mikrofon ikonu görünür, ətrafında 3 halqa dalğa kimi yayılır (S1, S2, S3-də eyni; əvvəlki 1.08× böyümə və pulsasiya çıxdı). Balonda yazılar gizlənir, yeri qalır (`HoldToTalk.tsx:157-159`: `opacity 0`); kodda burada dalğa yoxdur, ona görə maketdən çıxdı (audit 16 Dek) — canlı hissə yalnız mikrofonun halqalarıdır (sahibin 1-ci detalı). Tessa `tessa_listen` (əli qulağında). "İndi danışa bilmirəm" 50% görünür (`disabled={voiceBusy}`).
3. **03 Tessa cavab verir.** Sual düzdür, danışıq nəticəsi **indi** yazılır (§1.5). Altda öyrənənin balonu: ✓ "Do you like milk?" "Əla! Sualın düzdür." Tessa danışır: ağız `tessa_neutral` üstündə çəkilmiş ağızdır (`gen-maket.py` MOUTH cədvəli, 8 dəfə/san açılıb-qapanır). Balonda sözlər boz zolaqdır, `GlowLine` ortadan qabarır, ▶ yerində ⏸ görünür (`parts.tsx:190-191`). "Tessaya ver" hələ bağlıdır.
4. **04 Əşyalar aktivləşir.** Süd qabı və fincan narıncı parıltı ilə 3 px qalxıb-enir (1 dəfə, sonra dayanır). Tessanın tərəfində kəsik xətli "Tessaya" yeri görünür. İpucu: "Südü qatmaq üçün qabı fincana çək. Hazırdırsa, ver." İpucu neytraldır və hər iki yolu deyir. Balondakı ▶ və “1x” ilə cavab pulsuz təkrar olunur (“1x” toxunanda 1x → 0.75x → 0.5x → 1.25x dövr edir və sətri yenidən səsləndirir: `DesignLesson.tsx:213, :1121`).
5. **05 Hazırlanır.** Süd qabı götürülüb: 1.12× böyüyür, −30° əyilir, altında kölgə var. Süd axını görünür, fincan kəsik halqa ilə hədəf olur. `coffee_black` → `coffee_milk` opacity ilə keçir (rəng açılır). "↺ Yeni fincan" ilə geri qayıtmaq olar.
6. **06 Düz hərəkət.** Südsüz fincan "Tessaya" yerinə sürüşür (0.8 s, yay effekti). Tessa `tessa_thanks`. Balonda mətn açılır: "No, I don't." / "Oh, thanks!". Altda **yalnız** narıncı "Davam et" var, ikinci nəticə kartı yoxdur. Bir tapşırıqda bir nəticə (sualda) olur; hərəkət uğurunu yalnız səhnə reaksiyası göstərir (təşəkkür pozası, yüngül sıçrayış, balonda açılan mətn). Səhv hərəkətdə boz məşq paneli qalır.
7. **07 Səhv hərəkət.** Südlü fincan verildi. Tessa `tessa_think` (yumşaq, utandırmır). **Boz panel** (fon `#F3F2F8`, boz nişan `#9A94B3`): "Bir də dinlə", "Tessa nə dedi? Yenidən dinlə və hazırla.", "Bu, məşqdir. Nəticən dəyişmir." Düymələr: ▶ "Yenidən dinlə" və tətbiqin yeganə sürət düyməsi “1x” (`parts.tsx:187-189`; 1x → 0.75x → 0.5x → 1.25x, toxunanda yenidən səslənir). **Düzəliş (audit 16 Dek):** əvvəl burada 🐢 "Yavaş" kapsulu var idi — tətbiqdə tısbağa və "Yavaş" yoxdur (`SlowButton` heç yerdə göstərilmir, `TaskScreens.tsx:128-146`), ona görə çıxdı. "Yenidən dinlə"nin ikonu (▶, kodda `retry`) sahibin qərarını gözləyir. İki dinləmədən sonra "Mətni göstər" çıxır (interaktivdə işləyir). Narıncı "Yenidən cəhd et" (ortaq qərar 6, 16 Dek; əvvəl "Yenidən hazırla"). Qırmızı, səhv səsi və ürək itkisi yoxdur (#10).
8. **08 Yazaraq sual.** Klaviatura açıqdır (260 px). Ortaq qayda (bütün ekranlar üçün eyni): səhnə kiçilir və ya kəsilir, mətn kiçilmir; sahə düz klaviaturanın üstündədir; əsas "Yoxla" klaviatura açıq olanda sahənin içindəki ↑ göndər düyməsinə çevrilir. **Düzəliş (audit 16 Dek):** tapşırığın hər iki sətri qalır (qərar 2: "mətn olduğu kimi qalır"; əvvəl 1-ci sətir silinmişdi) və Kömək itmir. **Yekun yoxlama (16 Dek):** klaviatura kadrları bir olmalıdır — S2_09 da S1_04, S3_09 və L1_21 kimi yuxarıda çip sətrini saxlayır: KindChip + yazılı “Kömək” kapsulu (Capsule small, `DesignLesson.tsx` ~1082, ~1101); sahənin yanındakı dəyirmi lampa çıxdı. Kiçilən yalnız səhnədir: 106 px (Tessanın üzü görünür, fincan yox) — maket minimumu 150 px-dən aşağı, çünki çip sətri + iki sətir + 260 px klaviatura 360×640-a başqa cür sığmır (kodda isə səhifə sürüşür). Sahə koddakı `Field`-dir: 20 px SemiBold, sol boşluq 20, sağ 64 (`parts.tsx:300, :408`); yer tutucu "Cavabını ingiliscə yaz" (`DesignLesson.tsx:1247`). Yazılı sual yazı bacarığı sayılır (§1.4). Bugünkü kod `KeyboardAvoidingView` (Android-də `behavior` yoxdur, adjustResize) + sürüşmə istifadə edir (`DesignLesson.tsx:1405`, `:278-285`). Bu qayda bir dəfə, ortaq yazılmalıdır: `Keyboard` dinləyiciləri və ya Reanimated `useAnimatedKeyboard` (yeni paket yoxdur). **Telefonda yoxlanmalıdır.**
9. **09 Bir daha baxaq** ("You like milk?", kind do). Panel açılanda üst sətirlər gizlənir, səhnə 150 px-ə kiçilir (AGENTS 9: əvvəl şəkil kiçilir). İlk səhvdə düz cavab göstərilmir (§1.6-6): "SƏNİN SUALIN ✕ ~~You like milk?~~", "Qaydaya bax", "Mənə başa sal", qırmızı "Yenidən cəhd et" (məşq cəhdi; ortaq qərar 6, 16 Dek; əvvəl "Bir də soruş"), onun üstündə öz sırasında kiçik "Davam et" (qərar 6; kodda kiçik `Capsule`, `DesignLesson.tsx:1329-1330`). Tessa reaksiya vermir (§1.4).
10. **10 Köməklə.** "İlk söz: Do" pilləsindən sonra düz sual. Zolaq: "Düzgündür · Köməklə qeyd olundu." Tessa yenə dərhal cavab verir.
11. **11 Yoxlanmadı.** Mətn koddandır (`DesignLesson.tsx:984`). Düymələr: "Özünü dinlə" (V2, yeni), koddakı "Yenidən cəhd et" (ikon `retry`) və "Yazaraq cavab ver" (ikon `edit`; `DesignLesson.tsx:1276-1278` — əvvəl maketdə "Yenidən danış" / "Yazaraq soruş" idi), narıncı "Davam et" (qərar 1; kodda bu gün "Yoxlanmadı ilə davam et", kodlaşdırmada dəyişəcək). Davam edəndə Tessa yenə cavab verir, hazırlamaq məşq olur (§3.2).
12. **12 Başqa sual** ("Do you like coffee?"). Tessa `tessa_puzzled`, səsi və balonu "Sorry?" deyir. "Sorry?" sirr deyil. Panel: "Bir daha baxaq", "Vəziyyətə diqqət: sual süd haqqında olmalıdır." (#6, kind situation). Düymələr 09-dakı kimi: kiçik "Davam et", qırmızı "Yenidən cəhd et". Səhnə 182 px-ə kiçilir; "Sorry?" balonu əşyaların üstündə qaldığı üçün süd qabı və fincan bir pillə də kiçilir (AGENTS 9).
- Yoxlanmadı paneli: mətn koddandır — "Səsin yazıldı, amma bu cihazda yoxlanmadı…" (`DesignLesson.tsx:984, :1279`); düymə "Davam et" (qərar 1, mexanika §3.2 kimi; kodda bu gün "Yoxlanmadı ilə davam et"). Bütün danışıq ekranlarında eyni olmalıdır.
- Səhv paneli ("Bir daha baxaq": 09, 12 və interaktiv): əsas düymə qırmızı "Yenidən cəhd et"; "Qaydaya bax / Mənə başa sal" sırasından sonra, əsas düymənin üstündə öz sırasında kiçik "Davam et" (qərar 6; `DesignLesson.tsx:1329-1330`). Maketdə "Davam et" Yoxlanmadı-dakı kimi davam edir: Tessa yenə cavab verir. Panel düymələri ortaqdır: `base.css` `.rpmain` (60 px, 20 px qalın), `.rpacts` / `.rpsmall` (38 px, 17 px ikon, bir mərkəzlənmiş sıra, ara 8: `LessonSheets.tsx:119, :266`), "Qaydaya bax / Mənə başa sal" `.rppills` (hər biri sıranın yarısı; "Qaydaya bax" neytral tondur, yazısı və ikonu bənövşəyi qalır: `parts.tsx:93-94, :345`). Panelin üst boşluğu 6, fərq kartı 14 / ara 10 (`LessonSheets.tsx:231, :240`). Boz məşq panelinin və Yoxlanmadı-nın narıncı əsas düyməsi də eyni ölçüdədir.
- "Milk?" (natamam): interaktivdə Tessa "Sorry?" deyir, toast "Sual qur: ondan soruş." (yekun yoxlama, 16 Dek: əvvəlki "Tam sual qur: Do you like …?" öyrənənə “…” göstərirdi və cavabın formasını verirdi; tapşırığın öz ipucu `lesson2.ts:108` “Sual Do ilə başlayır…” də formanı deyir, ona görə işlənmədi). Ürək getmir (xəritə qərarı, 15 Dek).

## (d) S2-nin bütün rejimləri üçün vizual şablonlar (real saylar)

Saylar `BUTUN_640_TAPSIRIQ_XERITESI.csv` və `POOL_VE_REVIEW_XERITESI.csv`-dəndir. Dərsdə 25 tapşırıq var: **S2.sec 20, S2.qeyd 4, S2.hazirla 1**. Bundan əlavə review 21 (sec 17, qeyd 3, hazirla 1) və pool 4 (sec 2, qeyd 2). Cəmi 50 S2 görünüşü.

Bütün şablonlarda ortaq iskelet eynidir: çip + ①/② sətri, yuxarıda səhnə, Tessa və ya tanışın səs balonu (sözlər gizli), altda sual balonu (mikrofon + Yaz). İkinci fazada alt hissə şablonun "iş alətinə" çevrilir. Şablon tapşırığın **real hərəkətindən** seçilir.

| Şablon | Rejim | Say | Tapşırıqlar | İş aləti (2-ci faza) | Kadr |
|---|---|---|---|---|---|
| **Masa** | sec + hazirla | 6 | d3_c10 (ad kartları), u1x_c05 (stəkanlar), u3d1_c16 (açıqcalar), u4d6_c09 (tortlar), u5d1_c21 (hədiyyə), **u6d2_c07** | masadakı əşyalar, sürüşdür və ver | 01–13 |
| **Otaq / yer** | sec | 5 | u3d6_c15 (xəritə), u5d2_c04, u5d3_c11, u5d4_c04, u5d5_c08 (rəf) | qapı ağzından görünən otaq, toxunma nöqtələri; seçim narıncı halqa, "Yoxla"dan sonra əşya orada görünür. L1 otağı ilə qarışmasın deyə kadr qapı çərçivəsindədir | 15 |
| **İnsanlar** | sec | 4 | u3d4_c12, u3d8_c08, u3x_c09, u4d1_c09 | 2–3 fiqur, kart və ya bayraq fiqura "yapışır" | 14 |
| **Qeyd vərəqi** | qeyd | 4 | u2d4_c12, u2x_c08, u3d2a_c05 (hərflər), u4d6_c15 (yaş, klaviatura) | `FormSheet` + `LetterBoard` / `PhoneKeypad` | 16 |
| **Şəkil göstərir** (zəngdə) | sec | 3 | u3d5b_c04, u4d4_c11 (albom), u4x_c12 | açıq fonlu zəng, böyük şəkil kartı, kodla çəkilən kartlar/bayraqlar. Tam qaranlıq video zəng S1-ə aiddir (bir şablon = bir ekran) | 17 |
| **Kart** (yüngül) | sec | 3 | d6_c13, u2d5_c10, u4d5_c09 | kiçik avatar + doldurulan kart (`ProfileCard`) | (çəkilməyib, "Qeyd vərəqi"nin sadə variantı) |

Yorğunluq və təkrar:
- S2 kursun 3.9%-idir. Bir dərsdə ən çox 2 dəfə gəlir (yalnız U4 D6: u4d6_c09 "Masa" + u4d6_c15 "Vərəq"). Onlar artıq fərqli şablondadır.
- Əsas risk **eyni üzdür**: tərəf-müqabil 12 dəfə `glasses`, 6 dəfə `bun` (`B_vizual_teq.csv`). Təklif: eyni bölmədə ardıcıl iki S2-də eyni yad üz olmasın (U3: 7 S2, onun 4-ü glasses). Bu, `check-variety`-yə bir sətirlik qayda kimi əlavə oluna bilər. Səs eyni qalır (strangerF), yalnız üz növbələşir. Bu, `B_vizual_xulase.md`-dəki növbələşmə qaydasının davamıdır.
- Eyni şablon ardıcıl iki S2-də gəlməsin: U5-də u5d3_c11 və u5d4_c04 (hər ikisi "Otaq", ardıcıl dərslər). Təklif: u5d4_c04 otaq yerinə "rəf / çanta" kompozisiyasında çəkilsin (fon `bg_party_room`, açar qapının yanında).
- Review eyni şablonu saxlayır, amma adamı və əşyanı dəyişir (u6d2_c07 review: İlora, çay, şəkər qabı — `tea_cup`, `teapot`, `sugar_bowl` hazırdır, yeni şəkil lazım deyil).

## (e) Mövcud resurslar, yeni şəkil, kod, ziddiyyətlər, performans, oflayn

**Art düzgün hesabı.** `cut/*.webp` şəkilləri **tətbiqdə yoxdur**. Onlar yalnız `docs/ekran-v2/vizual/cut`-dadır (56 fayl, ~1.34 MB). Tətbiqdə yalnız `assets/characters/{girl,boy,friend}.webp` (256×256) var (`TaskScreens.tsx:26`). Pilot üçün bu 9 fayl `assets/`-ə əlavə olunmalıdır (sahibin icazəsi, AGENTS 16):

| Fayl | KB |
|---|---|
| bg_kitchen_table.webp | 41 |
| tessa_neutral / listen / thanks / think / puzzled.webp | 21 / 22 / 22 / 20 / 25 |
| coffee_black / coffee_milk / milk_jug.webp | 16 / 15 / 14 |
| **Cəmi (indiki ölçüdə)** | **~220 KB** |

**HD lazımdır.** Tessa ekranda ~240 CSS px hündürlükdə çəkilir, mənbə 407 px-dir. 3× telefonda (1080p, dpr 2.6–3) bu ~1.8× böyütmə deməkdir və yumşaq görünəcək. 1× PNG-lər bunu gizlədir, ona görə nümunə: `v3/png/S2_hd3x/*@3x.png`. Belə kadrların başlığında "HD poz lazımdır" yazılıb. Pilot üçün HD: **5 Tessa pozası × ~830 px hündürlük, hər biri ~70–90 KB = ~400 KB** (indiki 5 pozanı əvəz edir, fərq ~+290 KB). Fon 720 px enində 336 px-ə ~1.4× — qəbul edilə bilər. Props 320 px → 96 px fincan: kifayətdir. Bütün `cut` dəstinin tətbiqə qoşulması ~1.34 MB-dır (HD-dən əvvəl); HD ilə S1/S2/S3/L1/R1 fiqurları üçün daha çox. Bu, ortaq qərardır. Masa kodda çəkilir (`expo-linear-gradient`, artıq istifadə olunur). Ağız hərəkəti: **neutral pozanın üstündə çəkilmiş ağız** (MOUTH cədvəli), danışanda poza dəyişmir. Reaksiyalar poza dəyişməklə verilir (listen, thanks, think, puzzled).

Personaj reaksiyaları (brif §9):
- İndi mümkün olanlar: danışarkən ağız; dinləyərkən `listen`; gözləyərkən nəfəs (1% miqyas); düzdən sonra `thanks`/`smile`; səhv hərəkətdə `think`; çaşqınlıq `puzzled`; sağollaşma `bye`.
- Yeni şəkil lazım olanlar: **göz qırpma** (Tessa üçün gözü yumulu kadr, 1 şəkil ~20 KB). Hər personaj üçün 1 şəkil: 8 × ~20 KB. İndi yoxdur, maketdə də göstərilmir. **Əşya qəbul etmə** (əli fincanda): 1 poza ~22 KB. İndi `thanks` istifadə olunur.

**Digər S2 şablonları üçün yeni şəkil** (`B_vizual_teq.csv`-dən, hamısı dərs tapşırıqlarındandır):

| Ehtiyac | Say | Təxmini ölçü (webp) | Tapşırıq | Mövcud əvəz |
|---|---|---|---|---|
| fon: dil klubu, qatar, klub xəritə divarı | 3 | ~150 KB | u3d1_c16, u3d4_c12, u3d6_c15 | `bg_party_room`, `bg_course_morning` (0 KB) |
| props: açıqca dəsti, metro kartı, tort, qələm, kitab | 5 | ~65 KB | u3d1_c16, u3d4_c12, u4d6_c09, u5d1_c21, u5d2_c04 | `business_card`, `envelope`, `notebook` qismən |
| yaşlı kişinin şəkli (video zəng) | 1 | ~20 KB | u4x_c12 | yoxdur |
| ailə şəkilləri dəsti | U4 ortaq dəst | (81 tapşırıqla bölünür) | u4d4_c11, u4d6_c09, u4d6_c15, u4x_c12 | yoxdur |

S2 üçün cəmi ~235 KB. Bayraqlar, ad kartları, hərf və rəqəm lövhəsi kodla çəkilir (0 KB). Tətbiq 44 MB səslə müqayisədə bu təsir çox kiçikdir.

**Yeni kod (maketdən sonra, təsdiqdən asılı):**
1. `ActEngine` iki fazalı axın: ask → answer (gizli mətn) → act → done (mexanika §3.2 "Çatışmayan kod").
2. `TableBoard`: masa, əşyalar, sürüşdürmə. `react-native-gesture-handler` + `Reanimated`, hər ikisi Expo Go-dadır. Toxunma ilə də işləyir: qaba toxun → tökülür, "Tessaya ver" düyməsi. Sürüşdürmə məcburi deyil.
3. Kompakt nəticə zolağı (düz və Köməklə üçün). Bu, `ResultPanel`-in yeni variantıdır. Rəng və ikon eynidir. Yalnız S2-də qalmamalıdır: **tapşırığın ortasında çıxan bütün verdiktlər üçün** təklif olunur (S2 sualı, S3 növbələri) — ortaq qərar 6 "tapşırığın ortasında tam panel yoxdur" ilə uyğundur. Səhv sual (Bir daha baxaq) və Yoxlanmadı tam panel olaraq qalır, çünki S2-də sual anı tapşırığın **yeganə nəticə anıdır** və öyrənən dayanıb yenidən soruşmalıdır; hərəkət isə nəticə deyil, məşqdir. **Yeni qərar tələb edir** (sual 1).
4. `HoldToTalk` variantları — sahibə **bir qərar** kimi:

| Ekran | Maketdəki variant | Təklif |
|---|---|---|
| S1 | böyük orb + yanında dəyirmi "Yaz" | **ortaq əsas** (bugünkü `HoldToTalk` 112 px-ə ən yaxın) |
| S2 | 56 px orb sual balonunun içində + "Yaz" | yalnız S2 variantı (ekranın aşağı yarısı masa üçün lazımdır) |
| S3 | 72 px mikrofon söhbət zolağında | yalnız S3 variantı |

Üçünün toxunma məntiqi eynidir (`HoldToTalk.tsx:144-157`: basılı saxla, qısa toxunuş = toxun-danış). Fərq yalnız ölçü və yerdir. AGENTS 8-ə görə sahib ya bir variant seçir, ya da bu iki ekran-variantına icazə verir (sual 2).
5. Boz "Bir də dinlə" paneli: `ResultPanel tone="neutral"` + boz fon.
6. Panel açıq olanda üst sətrin gizlənməsi. **Düzəliş (audit 16 Dek):** kodda panel açılanda yalnız `SituationCard` gizlənir (`DesignLesson.tsx:1108-1109`, Canlı söhbət / Zəng); `KindChip` həmişə qalır (`:1101-1102`), Kömək isə nəticə olduğu üçün gizlənir (`:1082`). Maketdə panel kadrlarında (03, 08, 12, 13) çip də gizlidir: 12-ci kadrda panel 402 px-dir, səhnə 150 px minimumdadır və çip sırasına yer qalmır. Çipin panel açıq olanda gizlənməsi **yeni ortaq qaydadır və sahibin qərarını gözləyir** (S3 ilə birlikdə).

**Ziddiyyətlər və seçilən alternativ:**
- *Klaviatura:* kod "heç nə kiçilmir, səhifə sürüşür" deyir (`DesignLesson.tsx:278-285`). Sadə sürüşmədə səhnənin yuxarısı, yəni Tessanın üzü gedir. Alternativ: səhnə kiçilmir, 150 px hündürlüyə **yuxarıdan kəsilir**, üz qalır. Bu, miqyas deyil, kəsikdir. Qaydaya uyğundur, amma yeni davranışdır.
- *Kömək kapsulu* kodda `small`-dur (38 px, 1 px `#E2E4EC` haşiyə, ikon dairəsi sürüşməsiz; `parts.tsx:343, 348-349`). Maket indi koddakı kimidir (audit 16 Dek; əvvəl 44 px çəkilmişdi). 44 px toxunma hədəfi istənilsə, bütün ekranlarda eyni olmalıdır (AGENTS 8). Qərar sahibindir.
- *LetterBoard* xanası kodda 48×58-dir. 7 hərf (TBILISI) 360 px-ə sığmır, kod onu iki sətrə bükür. Maketdə 33×42 sıx variant var. `DenseFit` kimi sıx rejim lazımdır.
- *Təsdiqlənmiş qərarlar dəyişmir:* danışıq nəticəsi sualdadır; hərəkət səhvi məşqdir; ilk səhvdə cavab yoxdur; Yoxlanmadı + Özünü dinlə; yazılı = yazı; "Bir daha baxaq" başlığı; boz məşq paneli; xal/XP dəyişmir.

**Veb effektlərinin RN əvəzi** (maketdəki CSS/JS → tətbiq):

| Maketdə (veb) | React Native / Expo Go |
|---|---|
| CSS `transition`/`@keyframes` (nəfəs, sıçrayış, fincanın sürüşməsi, qabın əyilməsi) | Reanimated `withTiming` / `withSpring` / `withRepeat`, yalnız `transform` və `opacity` |
| `filter: drop-shadow` (parıltı, götürülən qabın kölgəsi) | ayrıca kölgə `View` (yarımşəffaf oval, `opacity`/`scale` ilə) və ya `elevation`; filtr yoxdur |
| `filter: saturate/opacity` (bağlı boz əşyalar) | `opacity: .55` + üstündə yarımşəffaf boz örtük `View` |
| `container-type` / `cqh` vahidləri (Tessanın ölçüsü səhnəyə görə) | `onLayout` ilə səhnə hündürlüyünü ölçmək, ölçü JS-də hesablanır |
| süd axını (`.stream` animasiyası) | kiçik `View` + `withRepeat` opacity |
| rəng dəyişməsi (iki şəkil, opacity) | eyni: iki `Image` üst-üstə, `coffee_milk`-in opacity-si animasiya olunur |
| pointer events ilə sürüşdürmə | `react-native-gesture-handler` `Gesture.Pan()` + `Gesture.Tap()` (Expo Go-da var) |
| SVG dalğa və ikonlar | `react-native-svg` (artıq var: `Icons.tsx`, `VoiceOrb.tsx`) |
| gradient masa, düymələr | `expo-linear-gradient` (artıq istifadə olunur) |
| ağız hərəkəti (`setInterval` + scaleY) | Reanimated shared value, səs çalınarkən `withRepeat` təsadüfi hündürlük; `expo-audio` status ilə başlayır/dayanır |
| brauzer TTS (interaktiv simulyasiya) | tətbiqdə yazılmış "friend" səsi (`expo-audio`) |
| klaviatura kadrı | `Keyboard` dinləyiciləri və ya Reanimated `useAnimatedKeyboard` (bax §c-8) |

**Performans (DAN-13, zəif Android):** Bütün hərəkət `transform` və `opacity` ilə gedir (Reanimated, UI thread). Rəng dəyişməsi iki şəklin opacity keçididir, filtr yoxdur. Kölgələr statikdir (`elevation`). Ekranda eyni anda ən çox 1 animasiya var. "Zəif cihaz" və ya Reduce Motion açıq olanda: nəfəs, parıltı və axın söndürülür, fincan dərhal yerinə keçir, ağız hərəkəti qalır (məna daşıyır). Şəkillər: 1 fon (41 KB) + 5 poza (~21 KB) + 3 props (~15 KB). Yaddaşda ~0.2 MB webp.

**Oflayn:** Şəkillər əvvəlcə `assets/`-ə əlavə olunmalıdır (yuxarı bax); sonra oflayn işləyir. U6 səsləri yüklənəndə telefonda saxlanır (AGENTS 16). Səs yüklənməyibsə və ya açılmırsa: mexanika §3.2 "Səs açılmadı → transkript açılır, hərəkət məşq kimi davam edir". Balonda boz zolaqlar dərhal mətnə çevrilir, cərimə yoxdur. Səs tanıma bulud tələb edir. İnternet yoxdursa nəticə "Yoxlanmadı" olur, "Yazaraq soruş" isə tam işləyir.

## (f) Dürüst özünü qiymətləndirmə və sahibə suallar

Güclü tərəflər: S2 başlıqsız da tanınır (masa + sual balonu + ①/②). Tessa 3 dəfə böyük görünür. Əşyalar həqiqətən işləyir. Rəng dəyişməsi və sürüşmə nəticəni göstərir. Pilot mövcud `cut` şəkilləri ilə çəkilə bilir, amma onlar tətbiqə qoşulmalı və Tessa pozaları HD olmalıdır (~220 KB + HD ~+290 KB). Şablonlar 25 tapşırığın hamısını əhatə edir.

Zəif tərəflər və risklər:
- Tessanın fiquru gənc qız kimi görünür. Kanonda isə o, yetkin qadındır. Bu, mövcud art problemidir, S2-yə aid deyil, amma burada daha böyük göründüyü üçün daha çox gözə çarpır.
- Kompakt nəticə zolağı və 56 px orb yeni variantlardır. Kodda əlavə iş və qərar tələb edir.
- "Qeyd vərəqi" kadrında resepsiya fonu sadə CSS-dir. Real fon olmasa bu şablon ən zəif görünəndir.
- "Kart" şablonu (3 tapşırıq) ayrıca çəkilməyib.
- Telefonda yoxlanmayıb. Yalnız brauzerdə 360×640 kadrlar və avtomatik yoxlama var. Expo Go-da drag hissi ayrıca test tələb edir.
- İnteraktiv kadrda səs tanıma **simulyasiyadır** (sahədən kənar radio düymələri nəyin "deyildiyini" seçir). Tessanın səsi brauzerin TTS səsidir, tətbiqdə isə yazılmış "friend" səsi olacaq. Səhifədə `base.js`-in başqa ekranlar üçün demo döngüləri konsola 4 zərərsiz xəta yazır (həmin elementlər bu faylda yoxdur). `base.js` ortaq fayldır, ona toxunulmadı.

Sahibə suallar:
1. Düz və Köməklə sualdan sonra tam panel əvəzinə kompakt zolaq olsunmu? Təklif: bəli, Tessa dərhal cavab verir.
2. S2-də mikrofon sual balonunun içində 56 px olsunmu? Yoxsa bütün ekranlardakı böyük orb qalsın?
3. Klaviatura açılanda səhnə yuxarıdan kəsilsinmi (üz qalır)? Yoxsa indiki sürüşmə qalsın?
4. Səs uyğunsuzluğu: u5d3_c11-də Tessanın "It's on the table." sətri lazımdır, amma mövcud fayl strangerF-in "It's under the chair!" sətridir. u3d5b_c04-də isə "eşidir" strangerF-dir, mövcud fayl strangerM-dir. Kod yazılmazdan əvvəl `check-voice-identity` ilə həll olunsun?
5. Tessanın göz qırpması üçün 1 yeni şəkil (~20 KB) sifariş edilsinmi?
6. "Ad kartları" (d3_c10 kadrında "Nora | Ilora | Ali") — İlora adlı kart adsız tanış ilə qarışıqlıq yaratmırmı? Xəritədə belədir, toxunulmadı.

## (g) Düzəliş raundu (15 Dek) — nə dəyişdi

- **Gürcüstan bayrağı:** indi əsl beş xaçlı bayraqdır (böyük qırmızı xaç + 4 kiçik xaç, SVG). Kodda R1 ilə ortaq bir bayraq komponenti olsun.
- **Yoxlanmadı:** düymə "Davam et" (qərar 1; 15 Dek-də koddakı "Yoxlanmadı ilə davam et" idi), mətn koddandır (`DesignLesson.tsx:984, :1279`), dəyişməyib.
- **Əsas yol səs tanımasız:** kadrlar qruplandı: əsas yol (Yoxlanmadı → Tessa yenə cavab verir), ayrıca "yoxlanan sual" qrupu (yazılı və ya səs tanıma qoşulandan sonra). İnteraktiv kadrda default "səs tanınmadı"dır.
- **Situasiya mətni:** "Süd qatım? Zövqünü soruş." (tərcümə deyil, məqsəd). **Sahib, 16 Dek:** 1-ci sətir "hazırlayırsan"; 2-ci sətir tərcümə olmasın deyə "Süd qatmazdan əvvəl onun zövqünü soruş." (sahibin "Soruş, süd sevir?" variantı "Do you like milk?" sualının hərfi tərcüməsidir, AGENTS 21). 2-ci sətir iki sətrə bükülür: mətn kiçilmir, səhnə kiçilir; klaviatura kadrında (09) səhnə pəncərəsi 160 → 150 px oldu ki, yazı sahəsi klaviaturanın üstündə qalsın.
- **Bir anda bir işarə:** kilid yazısı çıxarıldı (boz əşyalar kifayətdir); sürüşdürmə başlayanda "Tessaya" yazısı gizlənir (05 və interaktiv).
- **İki verdikt yox:** düz hərəkətdən sonra heç bir nəticə kartı yoxdur (nə yaşıl, nə neytral zolaq); yalnız səhnə reaksiyası + narıncı "Davam et".
- **Otaq şablonu (15):** telefon əvvəlcədən görünmür; narıncı halqa öyrənənin seçimidir; "Yoxla" düyməsi əlavə olundu; kadr qapı çərçivəsində (L1 otağından fərq).
- **Şəkil göstərir (17):** tünd bənövşəyi zəng fonu açıq fona çevrildi (ortaq qərar 7, S1-in video zəngindən fərq).
- **Art düzgünlüyü və HD:** §(e)-də 9 fayl, ~220 KB, tətbiqə qoşulma şərti; HD Tessa (5 × ~70–90 KB) pilot üçün lazımdır; 3× nümunələr `png/S2_hd3x/`.
- **Klaviatura:** bir ortaq qayda (§c, 08), telefonda yoxlanmalıdır.
- **HoldToTalk və kompakt zolaq:** bir müqayisə cədvəli və "bütün ortadakı verdiktlər üçün" təklifi (§e).
- **Rədd edilən / qismən:** "Bir daha baxaq" və Yoxlanmadı S2-də tam panel olaraq qalır — səbəb §e-3 (sual anı S2-nin yeganə nəticə anıdır). Rejim yorğunluğu üçün "Kart" şablonu yenə ayrıca çəkilməyib.

Əlavə sual:
8. Yoxlanmadı düyməsi: kod "Yoxlanmadı ilə davam et", mexanika §3.2 "Davam et". **Cavablandı (qərar 1): "Davam et"**, maketdə də belədir.
