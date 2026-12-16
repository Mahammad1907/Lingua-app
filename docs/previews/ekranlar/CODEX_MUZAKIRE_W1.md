# Codex müzakirəsi — W1 “Səsli mesaja yaz” (pilot, 1-ci raund)

Branch: `claude/gifted-thompson-fr83ar`. Bu raundun commit-i bu faylla birlikdə gedir.
Pilot: **d4_c09** “Dinlə və yaz” (Bölmə 1, Dərs 4), rejim `W1.sesli`. Plan: `docs/ekran-v2/vizual/v3/W1_plan.md`.
Açar R1 ilə eynidir: `src/config/screensPilot.ts` (`SCREENS_ON[1]`). Orijinal dərs faylı (`lesson4.ts`) dəyişmədi.

**Yoxlanan:**
- check-all: 60 keçdi, 0 səhv, 0 paket yoxdur.
- tsc: yalnız 6 köhnə xəta.
- eslint: dəyişən 5 faylda yeni səhv və ya xəbərdarlıq yoxdur (əvvəl/sonra sayı eynidir).
- Brauzer: 360×640, 375×667, 390×844, 430×932 — düz, ilk səhv, məşqdə səhv, məşqdə düz, Kömək.
- Bir Opus yoxlaması (yalnız riskli hissələr).

**Telefonda yoxlanmayıb.** Klaviatura davranışı brauzerdə yoxlana bilmir.

---

## Nə edildi

**Məzmun eynidir.** Override köhnə kartdan qurulur (`src/data/screens/unit1.ts`, `sameContent`). Yalnız `screen` və `chat` əlavə olunur:
- `chat: { partner: 'Qonşu', from: 'other', lines: [], reply: '😊' }`.
- Mətn, qayda, ipucu, izahlar və təkrar versiyası köhnə kartdakı kimidir. `check-screens` bunu sahə-sahə yoxlayır (`title`, `why`, `prompt`, `audio`, `placeholder`, `rule`, `hint`, `variants`, `speaker`, `heard`, həm əsas, həm təkrar).

**Ekran** (`DesignLesson.tsx`, bayraq `w1`):
- Böyük başlıq yoxdur (V2 qaydası). Çipin altında dərsin öz sətri qalın: “Dinlə, mesajla cavab ver və sualı geri qaytar.” Bir sətir olanda da qalın olur — bu yalnız V2 ekranlarına təsir edir.
- Söhbət pəncərəsi tətbiqin ortaq `ChatThread`-idir: başlıqda avatar, “Qonşu”, “Onlayn”, Kömək.
- Səsli mesaj söhbətin ilk mesajıdır. Bu, tətbiqin `AudioPanel` kartıdır: ad, “Səsli mesaj · 0:03”, “1x”, ▶ və GlowLine. `ChatThread`-ə yeni `note` prop-u əlavə olundu. Ayrıca səs kartı çəkilmir.
- Səsli mesajın mətni yalnız yoxlanmış cavabdan sonra açılır. Məşqdə yenə gizlidir.
- Cavab ↑ ilə göndərilir. W1-də “Yoxla” düyməsi yoxdur.
- **↑ səs dinlənməyənə qədər bozdur**, klaviaturanın “Göndər”i də işləmir. Altda “Əvvəlcə səsi dinlə.” yazılır. Bu düzəliş səsli bütün çat yazılarına aiddir (qayda 8). Əvvəl `onSend` yolunda bu yoxlama yox idi.
- Göndərəndən sonra mesaj söhbətdə balon olur, sahə boşalır və rəngsiz qalır. Rəng balondadır.
- Placeholder dərsin öz “Cavabını yaz” sözüdür. “Sözü bura yaz...” W1-də götürüldü, çünki cavab cümlədir.

**Kömək — 3 pillə:**
1. İpucu (köhnə kartın).
2. “İlk sözü göstər” → “BELƏ BAŞLAYA BİLƏRSƏN: I'm”.
3. “Nümunəni göstər” → NÜMUNƏ ▶ “I'm fine, thanks. And you?”. Diktor oxuyur, səs faylı var. Altında “Bu, bir nümunədir. Öz cavabını yaza bilərsən.” və “Yazmağa qayıt” düyməsi.
- Dinləmə tapşırığında əvvəl “İlk söz” verilmirdi. W1.sesli-də verilir, çünki cavab eşidilənin özü deyil, ona cavabdır. İlk söz və nümunə dinləmə hissəsini açmır. `check-help` bunu yalnız W1.sesli üçün buraxır və W1-in pillələrini ayrıca yoxlayır.
- “Mətnlə davam et” əvvəlki kimi qalır.

**Dərhal məşq** (R1 ilə eyni ortaq kod, `screens/practice.ts`):
- **İlk səhv:** “Bir daha baxaq” və yalnız köhnə kartın qısa sətri (“Halını de və “And you?” soruş.”). Düz cavab yoxdur, “Mənə başa sal” və “Qaydaya bax” yoxdur. Əsas düymə “Yenidən cəhd et”, kiçik düymə “Davam et”. Nəticə əvvəlki kimi yazılır.
- **Məşq:** sahə və balon təmizlənir, çipin yanında “MƏŞQ” görünür, Kömək yoxdur. Səs təkrar dinlənmədən ↑ açıqdır, çünki artıq dinlənib.
- **Məşqdə düz:** “Düzgündür” + “Bu, məşqdir. Nəticən dəyişmir.”
- **Məşqdə kiçik səhv** (partial): “Fikrin aydındır!” + məşq qeydi. “Sabah bunu yenidən məşq edəcəyik” yazılmır.
- **Məşqdə səhv:** boz “Belə yaza bilərsən”, boz NÜMUNƏ qutusunda ▶ nümunə və mənası, “Mənə başa sal”. Balon qırmızı olmur.
- **Məşqdə yoxlanmayan mətn:** “Yoxlanmadı” çıxır, heç nə yazılmır, məşq davam edir.
- `ResultPanel`-ə `answersLabel` prop-u əlavə olundu. Verilsə, boz panel də cavab qutusunu göstərir. Verilməyəndə (R1) heç nə dəyişmir.

**Yoxlamalar:**
- `check-screens`: W1.sesli qaydaları (write, audio, chat, kafel/klaviş/hərf/şəkil yoxdur, nümunə cavab var) və “məzmun köhnə kartla eynidir” yoxlaması.
  - Öz-sınaqlar: 5 qayda pozuntusu və 2 məzmun dəyişikliyi. Hər biri öz mesajı ilə tutulur.
- `check-help`: W1 istisnası dəqiqdir (yalnız `screen === 'W1.sesli'`). W1-in pillələri `['first','sample']` olmalıdır.
- `check-partial` və `check-free-answers`: mətn axtarışı yeni koda uyğunlaşdı. Yoxlanan şey dəyişmədi.
- `check-voice-identity`: səsli mesajın ▶ və sürət düyməsi üçün 2 yeni `speak(audio, …, listeningTask)` çağırışı siyahıya əlavə olundu. Bu səsin öz sahibinin səsidir, köhnə dinləmə kartındakı kimi.

---

## Təxmini olanlar (koddan götürülməyib)

- Səsli mesaj kartında avatar və “Qonşu” sətri yoxdur. Qərar 10-da avatar var idi, amma 360–390 px-də “Səsli mesaj · 0:03” kəsilirdi. Kimin göndərdiyini söhbət başlığı göstərir. Cavabdan sonra 360 px-də “Səsli mesaj ·…” yenə kəsilir, çünki mətn ortaq `AudioPanel`-də böyük şriftə keçir.
- Məşq panelindəki NÜMUNƏ qutusunun rəngi (`#F7F6FC` / `#EEF0F5`, söhbətin öz rəngi) və etiketin boz rəngi (`d.inkSoft`).

## Sonraya qalan (2-ci mərhələ)

- “Bir hissə qaldı” → “Qalanını yaz”, ikinci mesaj (W1_07): situasiya hissələri datası lazımdır.
- Çox sətirli sahə (maks. 4 sətir).
- Ortaq klaviatura qaydası, 6 ekran üçün bir yerdə.
- Söhbətin ekranın aşağı ⅘-ni tutması (MessengerShell), divar kağızı, keçmiş mesajlar.
- Səsli mesajda danışan üz.
- Söz bankı pilləsi (Q20, Bölmə 1–2).

## Sahibin qərarını gözləyən (dəyişdirilməyib)

- KindChip “DİNLƏMƏ” qalır. “YAZI” olsun? (103)
- Düz cavabda mint “TƏLƏFFÜZÜ DİNLƏ” kartında səsli mesaj qalır; balondakı ▶ ilə əvəz olunsun? (sual 4)
- Avatar: tətbiqin neytral dairəsi. `bun` üzü gəlsin? (sual 1)

---

## Codex-ə suallar

**W1-Q1.** ↑-nın dinləmədən bağlı olması bütün səsli çat yazılarına aid edildi (qayda 8). Səsli çat yazısı hazırda yalnız W1-dədir. Razısan?

**W1-Q2.** Göndərəndən sonra sahə boşalır (yalnız W1). Köhnə çat ekranlarında mətn sahədə qalır. Hamısında eyni olsun, yoxsa V2-yə qədər belə qalsın?

**W1-Q3.** Məşqdə kiçik səhv (partial) narıncı “Fikrin aydındır!” panelini göstərir, məşq qeydi ilə. Boz neytral panel daha düz olardı?

**W1-Q4.** Kömək-in 2-ci pilləsi “I'm” sözünü verir. Bu, “halını de” hissəsinin başlanğıcını açır. Dinləməyə zərəri yoxdur, amma yazının yarısını yönləndirir. Saxlayaq?
