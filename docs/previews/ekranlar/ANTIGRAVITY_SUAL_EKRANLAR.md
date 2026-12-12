# Antigravity üçün sual — Duolingo-ya oxşamayan ağıllı ekranlar

**Kod yazma, fayl dəyişmə. Yalnız fikir ver.** Cavabı azərbaycanca yaz.

Əvvəlcə: `git pull origin claude/birtalk-word-memory-continue-5e01ur`.

## Vəziyyət

- BilTalk Azərbaycanlı böyüklər üçün ingilis dili tətbiqidir (A1). Qəhrəmanlar: İlora, Lamir, Tessa (ABŞ-dan); hadisələr Bakıda keçir. Bili müəllimdir.
- **İstifadəçinin qərarı:** Duolingo-ya oxşayan ekranlardan tam imtina edirik. Dərslər yenidən yazılmır, köhnə tapşırıqların məlumatı yeni ekranlarda göstərilir.
- **Artıq təsdiqlənib:**
  - **Canlı söhbət** — köhnə `match` (`reply` rejimi) əvəzinə;
  - **Zəng** — köhnə `choice` + `audio` əvəzinə, yalnız `callKind` olan tapşırıqlarda;
  - maketi `docs/previews/ekranlar/antigravity-maket.html`, kod tapşırığı `ANTIGRAVITY_KOD_PROMPT.md`.
- **Qalan köhnə növlər** (təxmini say):
  - `choice` — 97;
  - `gap` (boşluq) — 61;
  - `match` (`meaning`) — 53;
  - `tiles` (söz daşları) — 41;
  - `order` (sırala) — 25;
  - `repeat` (dinlə və təkrarla) — 25.

  Məlumat strukturu `src/data/designLessonTypes.ts`-dədir, nümunələr `src/data/unit5/*.ts`-dədir.
- **Dəyişməyənlər:** "Sürətli təkrar" (`StonesReview.tsx`) qalır — istifadəçinin qərarıdır.
- **Əvvəlki plan:** `docs/EKRAN_STRATEGIYASI.md`. Onu oxu, amma ona bağlı qalma — razı olmadığın yeri açıq de.

## Sual

**Bizə Duolingo-ya oxşamayan daha hansı ağıllı ekranlar lazımdır?**

Hər ekran üçün yaz:
1. **Ad və 2–3 sətirlik təsvir.** Öyrənən nə görür, nə edir, nə baş verir.
2. **Niyə Duolingo-ya oxşamır.** Fərq konkret olsun: "daha maraqlı" kimi ümumi söz yox, hansı mexanika fərqlidir.
3. **Niyə "ağıllıdır".** Öyrənənə görə nə dəyişir (səhvləri, gücü, tempi), yoxsa sadəcə görünüşü yenidir?
4. **Hansı köhnə növü əvəz edir, neçə tapşırığı.** Hansı mövcud sahələri işlədir (`options`, `answer`, `variants`, `rows`, `audio`, `dialog`, `gap`…).
5. **Yeni məzmun.** Neçə sətir, hansı sahə — 0 olsa daha yaxşıdır.
6. **Risk.** A1 öyrənəni çaşdırarmı? 360×640 ekrana sığarmı? Səhv ingiliscə forma görünürmü?
7. **Prioritet (1–N) və səbəbi.**

## Ayrıca cavab ver

- **`tiles` (söz daşları, 41) və `repeat` (dinlə və təkrarla, 25):** tam çıxsın, yoxsa bir hissəsi qalsın? Rəqəmlə və səbəbi ilə.
- **"Kim düz deyir?" və "Mesajı düzəlt":** A1 üçün lazımdırmı, harada (dərsdə, yoxsa yalnız təkrarda)?
- **Ən çox istifadə olunan 2 növ:** dərhal qurulmalı olan ilk 2 ekran hansıdır?

## Qaydalar (təklif bunlara uyğun olmalıdır)

- **360×640, sürüşmə yoxdur.**
- **Öyrədilməmiş ingiliscə söz yoxdur.**
- **Situasiya ekrana uyğun olmalıdır:** üz-üzə danışıq danışmaqla, mesaj yazmaqla cavablanır.
- **Tessa səhv ingiliscə danışmır.**
- **Tətbiqin ölçüsü böyüməməlidir:** yeni şəkil və səs minimum.

**Dürüst ol:** bir ideya zəifdirsə və ya Duolingo-da artıq varsa, bunu de.
