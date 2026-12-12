# Zəng — plan (6 dekabr 2026, istifadəçi ilə müzakirə)

Hələ kod yoxdur. **Sona saxlanır** (istifadəçi, 8 Dek): development build, server və yükləmə sistemi hazır olandan sonra. Yeni ekran növüdür → **əvvəl maket** (qayda 8). Ana səhifədəki “AI zəng · gündə 1 · 3 dəq · tezliklə” kartı və boş “AI müəllim” ekranı bu planın yeridir.

## 1. İki pillə

| Səviyyə | Ad | Necə işləyir | Xərc |
|---|---|---|---|
| **A1** | “İlora zəng edir” (məşq zəngi) | Əvvəlcədən yazılmış söhbət ağacı; bütün səslər əvvəlcədən yaradılır (dərslər kimi). Telefon səsi tanıyır, uyğun budağı seçir. Heç bir budağa uyğun gəlməyən cümlə → real AI-a gedir (bax §3). | demək olar ki, $0 |
| **A2-dən** | “AI zəng” | Real AI söhbət (yalnız öyrədilmiş sözlərlə) | ~1–2 sent / zəng |

Ad dürüst olsun: ssenarili zəng “AI zəng” adlandırılmır (istifadəçini aldatmamaq üçün).

## 2. Real zəng kimi hiss olunması

1. Hər düyünün 3–4 cavab variantı (təsadüfi) — zəng hər dəfə bir az fərqlidir.
2. Geniş anlama: bir mənanın bütün deyilişləri (“I'm fine / I'm OK / Fine, thanks / Good”), telefonun tanıma səhvlərinə dözümlü.
3. Anlamayanda təbii reaksiya, öyrədilmiş sözlərlə: “Sorry? I don't understand. Again, please.”; ikinci dəfə — personaj söhbəti özü irəli aparır.
4. Yaddaş: zəngin əvvəlində deyilən sonra xatırlanır.
5. Cavab 0.4–0.8 san gecikmə ilə (AI cavabı ilə eyni hiss olsun); dərhal “Hmm…”, “Oh!” (emosiya kitabxanası, `docs/SESLENDIRME.md`).
6. Telefon tembri, zəif xışıltı, zəng çalma səsi.
7. Hər bölmənin bir neçə zəng ssenarisi; hər gün başqası.
8. Öyrənənin adı səslənmir (hər adın səsi əvvəlcədən yaradıla bilməz).
9. İnternet zəifdirsə (3 san+): xışıltı + “Hello? … Sorry!”.

## 3. Çətin / gözlənilməz cümlə → real AI (qarışıq)

- Telefon cümləni heç bir budağa uyğunlaşdıra bilmirsə, cümlə serverə gedir: **Gemini Flash-Lite** qısa cavab yazır (yalnız öyrədilmiş sözlər, 1 cümlə, sonra mövzuya qayıt), cavab **Google TTS** ilə personajın öz səsində səslənir.
- Cavab əvvəl yazı kimi gəlir → səslənmədən əvvəl öyrədilməmiş söz yoxlanır.
- Yaradılan hər cavab keşlənir: eyni cavab ikinci dəfə pulsuzdur.
- Təxmini gecikmə 1–2 san; “Hmm…” ilə örtülür. **Telefonda yoxlanmalıdır.**
- API açarı yalnız serverdə (Supabase), istifadəçi başına gündəlik limit də orada.

## 4. Səhvlərin düzəldilməsi

İki rejim (zəngin əvvəlində seçim): **“Səhvlərimi dərhal düzəlt”** (standart) / **“Zəngdən sonra göstər”**.

Dərhal düzəliş:
1. Zəng bir anlıq dayanır; ekranda kart: “✏️ Belə olmalı idi: I**'m** fine, thanks. ▶” + 1 sətir izah.
2. **Bili (müəllim) izahı Azərbaycan dilində səslə deyir** (istifadəçi, 6 Dek: “iddialı olaq”); düzgün ingiliscə cümlə səslənir.
3. Personaj: “Again, please!” → öyrənən təkrarlayır → “Great!” → zəng davam edir. Yenə səhv: “No problem!”, davam.

Qaydalar: cəza yoxdur (ürək, xal, səhv səsi yox); tələffüz düzəldilmir (telefon tanıması etibarlı deyil); zəngdən sonra nəticə ekranı — ən çox 3 qeyd, ▶ səslə, qaydanın dərsinə keçid; ifadələr “Gündəlik təkrar”a düşür.

Səhvlərin tapılması: ssenaridə hər sualın düzgün cavabları ilə yanaşı tipik səhvlər (`docs/AZ_OYRENEN_SEHVLERI.md`) və hər birinin hazır izahı (səsi əvvəlcədən yaradılır, $0). Real AI işə düşəndə AI cavabla birlikdə “səhv və düzəliş” qaytarır (~0.2–0.4 sent, keşlənir).

## 5. Bilinin Azərbaycan dilində səsi — açıq sual

- Google Cloud Text-to-Speech-də **Azərbaycan dili yoxdur** (6 Dek yoxlandı, yalnız tr-TR).
- Variantlar: Gemini TTS (Bili eyni səslə iki dildə; dəstəyi və vurğusu sınanmalı) və ya Microsoft Azure az-AZ (Babək, Banu; başqa səs).
- Növbəti addım: Bilinin səsi ilə 3 nümunə cümlə → istifadəçi dinləyir.
- Bu, “səs yalnız ingiliscə” qaydasına istisnadır: **müəllimin izahları** Azərbaycan dilində səsli ola bilər; personajlar və Audio-Serial yalnız ingiliscə.

## 6. API seçimi

- İndi: telefonun öz səs tanıması ($0) + Gemini Flash-Lite + Google TTS (keşlə).
- A2-dən tam AI zəng üçün sonra **Gemini Live** sınanır (səsdən səsə, ~0.5 san, eyni səs adları; dəqiqəsi təxminən 1–3 sent — qiymət yoxlanmalı).
- Xərc təxmini: bir zəng ~1–2 sent; hər gün zəng edən istifadəçi ayda ~30–60 sent → real AI zəng pullu abunəyə və ya gündəlik limitə bağlanır.

## 7. Ardıcıllıq

1. Maket: gələn zəng → danışıq → düzəliş kartı → zəng bitdi / nəticə.
2. Bölmə 1 üçün 1 ssenari (öyrədilmiş sözlər, `check-taught`).
3. Kod (ssenari mühərriki, telefon tanıması, səslər).
4. Server: AI ehtiyatı, keş, limit.
5. Telefonda sınaq (gecikmə, tanıma).
