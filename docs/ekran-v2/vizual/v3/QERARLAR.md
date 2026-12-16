# Sahibin maket qərarları (15 dekabr 2026)

Sahib: "peşəkar yanaşma ilə et, özündən yeni şey uydurma". Seçim: **1b 2a 3b 4a 5a 6a**.

| # | Mövzu | Qərar |
|---|---|---|
| 1 | "Yoxlanmadı" panelinin əsas düyməsi | **"Davam et"** (qısa fel; izah paneldə). Kodda bu gün "Yoxlanmadı ilə davam et" (DesignLesson.tsx ~1279) — kodlaşdırmada dəyişəcək |
| 2 | Klaviatura açılanda | Şəkil/səhnə kiçilir, mətn olduğu kimi qalır, yazı sahəsi klaviaturanın üstündə, "Yoxla" sahənin içində ↑ olur. Bir ortaq həll (bütün ekranlar) |
| 3 | ChatGPT şəkilləri tətbiqə | Əvvəlcə yalnız U1–U4 üçün lazım olanlar (~0.8 MB), qalanı sonra |
| 4 | W1 ilk səhvdən sonra | Düz cavab göstərilmir, "Bir də yaz" məşqi; nümunə məşqdən sonra |
| 5 | HD şəkil gələnə qədər pilot | Orta plan (mövcud art, kiçik üz); HD gələndə yaxın plan |
| 6 | Səhv panelində düymələr (bütün ekranlar) | Əsas düymə **"Yenidən cəhd et"**, "Davam et" kiçik düymə |

Plan fayllarındakı bu mövzulara aid "sahibə sual" bəndləri bu cədvəllə bağlanıb.

## Sahibin 6 detalı (16 dekabr 2026)

Sahib dizayn istiqamətini təsdiqlədi; bu 6 detal düzəldildikdən sonra pilot kodlaşdırılır.

| # | Detal | Nə edildi |
|---|---|---|
| 1 | S1 — danışarkən mikrofon rəngli dairəyə çevrilirdi | Ortaq görünüş `base.css` `.micrec`: düymə bənövşəyi qalır, **ağ mikrofon ikonu görünür**, ətrafında 3 halqa (lavanda, bənövşəyi, narıncı) dalğa kimi yayılır. S1, S2, S3-də eyni. **Kodda:** mikrofon tək ortaq hissədir (`HoldToTalk.tsx` + `VoiceOrb.tsx`, `DesignLesson.tsx`-də bir yerdə qoşulur) — dəyişiklik bütün “Danış” ekranlarına birdən düşür. Bu gün yazarkən ikon gizlənir — bu, sahibin 25 Noyabr qərarıdır (`HoldToTalk.tsx:157`: “only the orb… no icon, no words”; `:168` `active ? null : <Icon …/>`). **Sahibin 16 Dek istəyi bu qaydanın ikon hissəsini əvəz edir:** ikon görünür; yazılar (“Basılı saxla və danış” və s.) yazarkən əvvəlki kimi gizli qalır. `VoiceOrb.tsx`-in rəngli ləkələri dalğa halqaları ilə əvəz olunur (4-cü sətirdəki “mic stays centred” şərhi indiki koda uyğun deyil, o da düzəlir). |
| 2 | S1 — yaxın plan daha təsirlidir | Qərar 5 ilə eyni: HD şəkillər gələnə qədər orta plan, gələndə **yaxın plan əsas görünüşdür**. Kadrlar dəyişmədi. |
| 3 | S2 — tapşırıq mətni | 1-ci sətir “Tessaya qəhvə hazırlayırsan.” (sahibin variantı). 2-ci sətir sahibin “Soruş, süd sevir?” variantı yox, “Süd qatmazdan əvvəl onun zövqünü soruş.” — “Soruş, süd sevir?” hədəf sualın (“Do you like milk?”) hərfi tərcüməsidir, AGENTS 21 bunu qadağan edir (S2_plan.md, “Yoxlama”). Sahib istəsə dəyişdirilir. |
| 4 | S3 — vizual sıxlıq | Ad, situasiya və əhval (😊, ⏰ “Dərsə tələsirsən”) bir kartda; status yazıları (“indi danışacaq” və s.) və “Sən” çıxdı; növbə zolağında ⏰ yoxdur, yalnız növbə; “Növbə 1/2” bir dəfə; boş “Sənin növbən” balonları çıxdı. 14-cü kadrda “Qaydaya bax” əvvəl “Dərs 4-də qayda kartı yoxdur, tətbiq onu göstərməz” deyə çıxarılmışdı — **bu səbəb səhv idi** (kod tutuşdurması, 16 Dek): `withExplains` Dərs 4-ün izah kartını `d4_c04t` (“And you?”) d4_c04-dən sonra əlavə edir (`explainCards.ts:52, :335-347`), `rules.ts` onu sonrakı tapşırıqlara bağlayır, `DesignLesson.tsx:1325` “Qaydaya bax”ı göstərir. Pill geri qaytarıldı: S3_14, W1_08, L1_08 və interaktivlərdə “Qaydaya bax” + “Mənə başa sal”. Tərəfdaşın “1x” / ▶ balonu qalır — sətri yenidən və yavaş dinləməyin yeganə yolu (tətbiqin sürət düyməsi: 1x → 0.75x → 0.5x → 1.25x; tısbağa tətbiqdə yoxdur, kod tutuşdurması 16 Dek) (S3_plan.md, 16 Dek). |
| 5 | R1 — qeydlər üzü örtürdü | Qeyd kartın aşağısından, çənədən aşağıda asılır; nəticə kadrlarında personaj orta planda (qərar 5), baş tam görünür (R1_plan.md, 16 Dek). |
| 6 | Ortaq düymələr | Səhv panelinin əsas düyməsi hər ekranda **“Yenidən cəhd et”** (S2 “Bir də soruş” və W1 “Yenidən yaz” dəyişdi). **Kodda bu, bir sözdən böyük dəyişiklikdir:** (a) adi səhv panelinin əsas düyməsi bu gün “Davam et”dir (`DesignLesson.tsx` ~1329 `onContinue={situRetry ? retrySituation : next}` — yalnız situasiya tapşırığında təkrar cəhd var); qərar 6 təkrar cəhdi hər səhv panelinin əsas düyməsi edir, “Davam et” isə kiçik `Capsule` olur (`actions`); (b) ~1329 yazılı cavabda “Yenidən yaz” → “Yenidən cəhd et”; (c) Canlı söhbətin səhv paneli ~1274 `continueLabel="Yenidən seç"` → “Yenidən cəhd et”. Panel düymələrinin görünüşü bütün maketlərdə bir oldu (`base.css` `.rpmain` / `.rpacts` / `.rpsmall`, koddakı `MainButton` və `Capsule small` ölçüləri). “Bir hissə qaldı!” (partial) panelinin düyməsi qərar 6-ya daxil deyil — onun üçün ayrıca qərar 7 (aşağıda). |

## Qərar 7 — “Bir hissə qaldı!” panelinin əsas düyməsi (sahib, 16 dekabr 2026: “Başla”)

Əsas düymə **“Qalanını de”** (danışanda) / **“Qalanını yaz”** (yazanda); kiçik “Davam et” qalır (çatışmayan hissəsiz keçmək).
Səbəb: bu panel səhv deyil (narıncı, “Bir hissə qaldı!”), ona görə səhv panelinin “Yenidən cəhd et” sözü işlənmir; kodda yalnız çatışmayan
hissəni demək kifayətdir (`DesignLesson.tsx` ~1281), “Yenidən danış” isə hamısını təkrar demək kimi oxunurdu; düymə paneldəki “○ …” sətri ilə
eyni fellə danışır. Maketlərdə: S1_09 və S1 interaktiv, W1_07 və W1 interaktiv. **Kodda:** `DesignLesson.tsx:1285`
`continueLabel={typing ? 'Yenidən yaz' : 'Yenidən danış'}` → `typing ? 'Qalanını yaz' : 'Qalanını de'`.

## Qərar 8–10 — açıq 3 dizayn sualı (sahib ChatGPT ilə məsləhətləşdi, 16 dekabr 2026: “1A — 2A — 3A”, “Başla profüssional et”)
Sual mətni: `CHATGPT_3_SUAL.md`.

**Qərar 8 (1A) — “TƏLƏFFÜZÜ DİNLƏ” kartı yığcam olur, bütün ekranlarda.** Cümlə düymələri (SayChip) mətnin uzunluğu qədərdir, yan-yana
düzülür, sığmayanda alt sətrə keçir — kodda bu artıq belədir (`LessonSheets.tsx` `chips: flexWrap`). Şrift 17 pt qalır.
Ölçmə (16 Dek): 360 px telefonda “Hello!” + “What's your name?” bir sətrə sığmır (312 px lazımdır, 286 px var), ona görə 3 cümlə 360-da
3 sətir, 390 px+ telefonda 2 sətir olur. Yer üçün ideal həll (Claude, sahib “ən ideali necədir” dedi): **yaşıl qutu çıxır** — yaşıl başlıq
“TƏLƏFFÜZÜ DİNLƏ” və düymələr birbaşa panelin içindədir (qutunun 14 px iç boşluğu, çərçivəsi və fonu yoxdur, ~30 px qənaət). Toxunma sahəsi:
düymə 40 pt görünür, `hitSlop` 4 ilə 48 pt toxunulur (≥ 44 pt, ChatGPT-nin şərti) — düymə böyüdülmür. **Kodda:** `LessonSheets.tsx` `mint`
stili → fon/çərçivə/padding yox, `gap: 8`.

**Qərar 9 (2A) — başlıq və situasiya sadə mətndir, bütün dərs ekranlarında.** Quruluş: KindChip (“DƏRS 4 · DANIŞIQ”) + Kömək sırası, altında
2–3 sətir mətn: 1-ci sətir vəziyyət (17/23, adi, #475569), son sətir nə etməli (17/23, qalın, mürəkkəb rəng). Böyük başlıq (32 pt) və ağ
SituationCard yeni ekranlarda yoxdur. Mətnlər dərsin öz mətnindəndir; tapşırıq cavabın məzmununu vermir (AGENTS 21 — ChatGPT nümunəsindəki
“sən də onun halını soruş” işlənmir). **Kodda:** `DesignLesson.tsx` başlıq (`ds.title`) + `SituationCard` → yeni sadə mətn bloku (V2 pilot).

**Qərar 10 (3A) — W1-də üz düymə deyil.** Səsli mesaj tətbiqin AudioPanel quruluşundadır (`DesignLesson.tsx:1134`, `parts.tsx` AudioPanel): sırada avatar (yalnız şəkil) ·
ad və müddət · “1x” · ▶ (52 pt), səs xətti (GlowLine) sıranın altında — kod necə çəkirsə elə (dalğa · 1x · ▶ sırası yalnız zəngin AudioBar-ındadır). ▶ qaydası (AGENTS 7) hər yerdə eyni qalır.

**Əlavə prinsip (ChatGPT):** ortaq idarəetmə (mikrofon, dinləmə, Kömək, nəticə paneli, naviqasiya) hər ekranda eynidir; tapşırıq mühiti
(personaj, səhnə, dialoq, əşya, lövhə, mesajlaşma) ekrana görə dəyişir; minimum mətn; minimum vizual maneə.

**Açıq qalan (16 Dek, yoxlayıcı):** L1 və R1-in ekran etiketi “DİNLƏ VƏ ET” / “OXU VƏ ET” kodun növ adı deyil və “DƏRS 4 ·” önü yoxdur (S1, S2, W1-də var): Kömək ilə bir sətrə sığmır (331/320 px). V2 növ adları (dinlə və et, oxu və et) koddakı `kindOf`-a əlavə olunmalıdır, ya da etiket qısaldılmalıdır — pilot kodlaşdırılanda həll olunur.
