# Ekran strategiyası — BilTalk (9 dekabr 2026)

> Status: **TƏKLİF — istifadəçinin təsdiqini gözləyir.** Təsdiqdən əvvəl kodda heç nə dəyişmir.
> Məqsəd: BilTalk Duolingo-ya bənzəməsin (BIRTALK §1.19). Böyük adam real həyatdakı kimi **bir iş görür**. Sırf “söz tap”, “cüt tap” kimi ekranlar olmur.

## 1. İndiki vəziyyət (kodda sayılıb, 654 tapşırıq)

| Növ | Say | Növ | Say |
|---|---|---|---|
| voice | 110 | letters | 15 |
| choice | 97 | keypad | 14 |
| choice-listen | 81 | two | 11 |
| gap | 61 | scene | 10 |
| match | 53 | form | 8 |
| tiles | 41 | drag | 3 |
| chat | 33 | profile | 3 |
| write | 33 | map | 2 |
| pairs | 27 | place (Səhnəyə qoy) | 2 |
| repeat | 25 | | |
| order | 25 | | |

- Təxminən **41%-i açıq Duolingo üslubundadır**: situasiyasız seçim, cüt tapma, söz daşı, təkrar et.
- İstehsal (danış/yaz) payı təxminən **30–33%**-dir. Bu, əl ilə sayılıb və təxminidir.

## 2. Qayda: hər ekran bir real iş

Hər tapşırıq 3 suala cavab verməlidir:
- **Kim?** Personaj və ya öyrənən özü.
- **Harada / nə ilə?** Qeyd, mesaj, zəng, sənəd, otaq, xəritə.
- **Nə üçün?** Nəticədə nə baş verir: əşya yerinə qoyulur, mesaj gedir, forma dolur və s.

Situasiya ekrana uyğun olmalıdır: üz-üzə → danış, mesaj → yaz (`MENTIQ_YOXLAMASI.md`).

## 3. 5 ailə + Söz — 17 ekran növü

**Söz** ailə deyil, köməkçidir. Açar ifadələr üçün “Yeni söz” kartı var, qalan yeni sözlər tapşırığın içində işarələnir (qayda 14). Bu, ekran sayına daxil deyil.

### A. Cavab ver — istehsal (5)

| Ekran | Hal | Nə edir |
|---|---|---|
| Danışıq (`voice`) | qalır | Situasiyada səsli cavab. |
| Yazı (`write`) | qalır | Mesaj və ya qeyd yazır. |
| Rəqəm yığ (`keypad`) | qalır | Telefon nömrəsi, qiymət, saat. |
| Anket (`form` + `profile`) | **birləşir** | Real forma doldurur: qeydiyyat, profil. |
| **Zəng** | 🆕 | Telefonda səsi eşidir, danışaraq cavab verir. |

### B. Başa düş və et (6)

| Ekran | Hal | Nə edir |
|---|---|---|
| Səhnə (`scene`) | qalır | Şəkildə deyilənə uyğun olanı tapır. |
| Səhnəyə qoy (`place`) | qalır | Qeyddəki kimi əşyanı yerinə qoyur. |
| Xəritə (`map`) | qalır | Yol tapır. |
| Yerləşdir (`drag`) | qalır | Adamları və ya əşyaları yerinə düzür. |
| **Real sənəd** | 🆕 | Bilet, menyu, qəbz, elan oxuyub suala cavab tapır. |
| **Etiket qoy** | 🆕 | Şəkildə və ya sənəddə əşyalara ad yapışdırır. |

### C. Müqayisə et (2)

| Ekran | Hal | Nə edir |
|---|---|---|
| Boşluq (`gap`) | qalır, ancaq situasiya içində | Mesajdakı və ya dialoqdakı boşluğu doldurur. |
| **Kim düz deyir?** | 🆕 | 2–3 personaj eyni şeyi deyir, düz deyəni seçir və səbəbini görür. |

### D. Düzəlt (2)

| Ekran | Hal | Nə edir |
|---|---|---|
| Hərflər (`letters`) | qalır | Adı və ya sözü düz yazır (ad, ünvan). |
| **Mesajı düzəlt** | 🆕 | Dostun səhv mesajındakı xətanı tapıb düzəldir. |

### E. Söhbət (2)

| Ekran | Hal | Nə edir |
|---|---|---|
| Söhbət (`chat`) | qalır | Yazışmada növbəti cavabı verir və ya söhbəti sıralayır. |
| **Canlı söhbət** | 🆕 (`two` bura keçir) | Bir neçə növbəli dialoq. Öyrənən danışır və ya yazır, personaj cavab verir. |

**Cəmi: 11 qalan/birləşən + 6 yeni = 17.**

## 4. Çıxan 7 növ və onları nə əvəz edir

| Çıxan | Say | Əvəz edən |
|---|---|---|
| `choice` | 97 | Kim düz deyir?, Real sənəd, Söhbət içində cavab seçimi |
| `choice-listen` | 81 | Zəng, səsli Səhnə, Etiket qoy (eşidib yapışdır) |
| `match` | 53 | Etiket qoy |
| `tiles` | 41 | Yazı (Kömək altında söz bankı), Mesajı düzəlt |
| `pairs` | 27 | Etiket qoy, Söz kartı |
| `order` | 25 | Söhbət (sıralama), Mesajı düzəlt (söz sırası) |
| `repeat` | 25 | Zəng və Danışıq (situasiyada deyir) |

Köhnə tapşırıqlar silinmir, **çevrilir**: eyni cümlə və eyni bacarıq qalır, ekran dəyişir (mərhələ 5).

## 5. Missiya — hər dərsin sonu

- Dərsin sonunda 1 kiçik real iş olur. Dərsin cümlələri birlikdə işlədilir: qeyd qoymaq, zəng etmək, mesaja cavab vermək.
- Missiya yeni ekran deyil. Mövcud 17 ekrandan 2–3-ü bir hekayədə ardıcıl gəlir və bir nəticə verir. Məsələn: “Açarı tapdın — F-ə yaz ki, tapdın.”
- Qayda 18 ilə uyğundur: missiya zəncirin “bu dərs nə əlavə etdi” addımını yoxlayır.

## 6. Davamlı dünya

- Eyni personajlar (F, G, B) və eyni yerlər (ev, otaq, iş, Bakı) bütün dərslərdə qalır. Şəhər yalnız Bakıdır (`check-cities`).
- Əşyalar dünyada yaddaşda qalır. Dərs 3-də stulun altına qoyulan telefon sonrakı dərsdə xatırlana bilər.
- Səhnəyə qoy, Xəritə və Real sənəd eyni şəkilləri təkrar işlədir. Yeni şəkil az lazım olur, tətbiq böyümür (qayda 16).

## 7. Metriklər (skriptlə yoxlanacaq)

| Metrik | Hədəf | İndi (təxmini) |
|---|---|---|
| Situasiyasız tapşırıq | **≤ 15%** | ~41% |
| İstehsal (danış / yaz / yığ / düzəlt) | **≥ 50%** | ~30–33% |

- Yeni skript `scripts/check-screens.cjs` olacaq.
- Əvvəlcə yalnız Bölmə 5+ üçün **məcburi** olacaq. Köhnə bölmələr üçün yalnız hesabat verəcək, çevrildikdən sonra onlar da məcburi olacaq.

## 8. Mərhələlər

1. **Bu sənəd** → istifadəçi təsdiqi.
2. **Maketlər**: yeni ekranlar üçün maket. İlk maket **Missiya** olacaq, sonra Zəng, Real sənəd, Kim düz deyir?, Mesajı düzəlt, Canlı söhbət, Etiket qoy. Hər biri ayrıca təsdiqlənir.
3. **Pilot**: Bölmə 5 Dərs 7 (Where are you? — mesaj) və pool-lar yeni ekranlarla qurulur.
4. **Metrik skripti** (`check-screens`) check-all-a əlavə olunur.
5. **Köhnə bölmələrin çevrilməsi**: Bölmə 1–4 tədricən, hər bölmə ayrıca icazə ilə.

## 9. Dəyişməyənlər

- **Sürətli təkrar (addım daşları) dəyişmədən qalır** — istifadəçinin qərarıdır (9 Dek 2026).
- Bölmə imtahanı, Gündəlik təkrar, Bacarıq yoxlaması (çərçivə kimi) qalır. İçindəki tapşırıqlar yeni ekranlardan gəlir.
- `check-taught`, `check-parts` zəiflədilmir.

## 10. Qərar — ilk iki ekran (istifadəçi, 9 Dek 2026)

- **Duolingo-oxşar ekranlardan tam imtina; dərslər 0-dan yazılmır** — köhnə tapşırıqlar yeni ekranda göstərilir.
- **Canlı söhbət** (`match`, `mode: 'reply'`) və **Zəng** (`choice` + `audio`, yalnız `callKind` olan tapşırıq) maketi təsdiqləndi: `docs/previews/ekranlar/antigravity-maket.html` (v2, commit `c7eefa9`; şəkil `antigravity-maket.png`). Claude və Antigravity maketləri birləşdirildi: görünüş koddan (Antigravity), davranış (növbə-növbə, personaj reaksiyası “Sorry?” / “Oh, OK!”, zəngin öz başlığı) Claude-dan.
- Kodu Antigravity yazır (tapşırıq: `docs/previews/ekranlar/ANTIGRAVITY_KOD_PROMPT.md`), sonda Claude bir Opus agentlə yoxlayır.
- Sonraya: təkrar dinləmədə 0.75x; Zəng → “özün cavab ver” zənciri (Missiya); təkrarda 3-cü növbə səslə; səhv yaddaşına görə distraktor (ayrıca yoxlama ilə).

## 11. Qərar — növbəti ekranların sırası (istifadəçi təsdiqlədi, 10 Dek 2026)
Claude və Antigravity təklifləri birləşdirildi. Sıra (mötərizədə — indiki tapşırıqlardan neçəsinə uyğun gəlir):
1. **Situasiya cavabı** (~140) — vəziyyət verilir, öyrənən özü cavab qurur.
2. **Boşluq tamamla** (~86) — mövcud `gap` rejimi genişlənir.
3. **Mesaj yazısı** (41, söz daşlarını əvəz edir) — Bölmə 1–2-də söz zolağı açıq qalır.
4. **Tərcüməçi ol** (49).
5. **Missiya** — dərsin sonunda 2–3 ekran bir hekayədə (§5).
6. **Mesajı düzəlt** — yalnız təkrarda.
- “Kim düz deyir?” çıxarıldı. `repeat` (25) tələffüz məşqi kimi qalır. `order` mövcud boşluq rejimi ilə işlənir. Uyğunlaşma (adaptivlik) əvvəlcə yalnız gündəlik təkrarda.
- Müxtəliflik: ekrana kontekst “dərisi”; `check-screens` qaydaları — eyni ekran ard-arda iki dəfə gəlmir, dərsdə ≥5 növ, bir ekran ≤30%.
- Hər yeni ekran: əvvəl maket, təsdiq, sonra kod (AGENTS qayda 8).

## 12. Qayda — hər bölməyə öz mövzu ekranı (istifadəçi təsdiqlədi, 10 Dek 2026)
Hər bölmədə **1 mövzu ekranı** olur — bölmənin mövzusuna uyğun, kodla çəkilmiş səhnə (Bölmə 5-in itmiş əşyalar rəfi və otağı kimi; şəkil faylı yox — tətbiqin ölçüsü böyümür, AGENTS qayda 16). Yeni ekran növü deyil: mövcud tapşırıq növünün (məs. “Səhnədə tap”) bölməyə xas səhnəsidir. Hər yeni səhnə əvvəl maketlə təsdiqlənir. Bölmə 1–4-ə sonradan əlavə olunur.

## 13. Komanda (istifadəçi, 13 Dek 2026)
- **Antigravity ləğv olundu.** Kodu **Codex** yazır (öz `codex/...` budağında, tapşırıq faylı `docs/previews/ekranlar/CODEX_<ad>.md`), sonda Claude bir Opus agentlə yoxlayır. Köhnə `ANTIGRAVITY_*.md` faylları tarixçə kimi qalır.
- **Maketlər ChatGPT ilə müzakirə olunur:** Claude maket + müzakirə mətni hazırlayır (`CHATGPT_*.md`), istifadəçi ChatGPT-nin cavabını gətirir, Claude birləşdirir, istifadəçi təsdiqləyir.
- Situasiya cavabı: Claude maketi `docs/previews/ekranlar/claude-situasiya-maket.html`, müzakirə `CHATGPT_SITUASIYA_MUZAKIRE.md`.
