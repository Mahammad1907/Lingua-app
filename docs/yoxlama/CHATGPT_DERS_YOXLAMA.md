# ChatGPT üçün — BilTalk dərslərinin keyfiyyət yoxlaması (Bölmə 1–6)

> İstifadəçi bu mətni ChatGPT-yə yapışdırır və bir bölmənin faylını əlavə edir (`bolme1.txt` … `bolme6.txt`).
> **Hər bölmə üçün ayrıca söhbət aç.** Fayl böyükdür: hər cavabda **2 dərs** yoxla, sonra "davam" deyiləndə növbəti 2 dərsə keç.
> Fayl dəyişmə, kod yazma. Cavabı azərbaycanca yaz.

## Layihə

- **BilTalk** azərbaycanlı böyüklər üçün ingilis dili tətbiqidir, səviyyəsi **A1** (sıfırdan).
- **Personajlar:**
  - İlora (qız) və Lamir (oğlan) — azərbaycanlıdırlar;
  - Tessa — ABŞ-dandır, ingilis dili ana dilidir;
  - Bili — yalnız müəllimdir, izah verir, söhbətdə danışan tərəf deyil.
- Hadisələr Bakıda keçir. Dərslər bir-birinə bağlıdır: hər dərs əvvəlki dərslərin cümlələrini yenidən işlədir.

## Faylın quruluşu

- `## a1_en_b5_d1 — ad` — dərs. `### u5d1_c03 · choice · başlıq` — kart (tapşırıq və ya izah kartı).
- **Kart növləri:**
  - `intro` — dərsin girişi;
  - `word` — açar ifadə kartı;
  - `teach` və `explain` — izah kartları.
- **Tapşırıq növləri:**
  - `choice` — seçim;
  - `write` — yazı;
  - `voice` — danışıq;
  - `match` — uyğunlaşdırma və ya söhbət;
  - `two` — forma;
  - `drag` — yerləşdirmə;
  - `profile` — anket;
  - digərləri.
- **Sahələr:**
  - `prompt` — situasiya və tapşırıq;
  - `audio` — öyrənənin eşitdiyi;
  - `options` və `answer` — variantlar və düz cavab;
  - `rule.answers` — qəbul olunan yazılı və ya şifahi cavablar;
  - `hint` — kömək;
  - `why` — düz cavabdan sonra göstərilən 1 sətir;
  - `variants` — hər səhv cavab üçün izah: `short` qısa izahdır, `explain` uzun izahdır (`reason`, `rule`, `example`).
- **(TƏKRAR VERSİYASI)** — dərs təkrarlananda eyni bacarıq üçün gələn başqa situasiya.
- **(TƏKRAR HOVUZU)** — təkrar üçün əlavə tapşırıqlar.

## Nəyi yoxla

1. **İngiliscə:** təbiidirmi, native speaker belə deyərmi, A1 üçün uyğundurmu? Qrammatika səhvi varmı? Burada bir istisna var: səhv variant qəsdən səhvdir və bu, normaldır.
2. **Düz cavab həqiqətən tək düzdürmü?** Səhv variantlardan biri də situasiyada düz ola bilərmi? Bu, ən vacib yoxlamadır.
3. **İzah:** `why`, `short` və `explain` düzdürmü və **öz tapşırığına** aiddirmi? Səhv cavabın səbəbini düz izah edirmi?
4. **Azərbaycanca:** təbii səslənirmi? Hərfi tərcümə, qəliz ifadə, səhv şəkilçi varmı?
5. **Məntiq:** situasiya cavabla uyğundurmu? Kim kimə danışır? He/she və adlar düzdürmü? Məsələn, İlora qızdır, ona "he" deyilməz.
6. **Situasiya ekrana uyğundurmu:** üz-üzə danışıqda danışmaq, mesajda yazmaq olmalıdır. Telefon və ya video zəngdə səs eşidilir.
7. **Hint cavabı birbaşa verməməlidir.** Yalnız yol göstərir.
8. **Qəbul olunan cavablar (`rule.answers`):** təbii və düz bir cavab siyahıda yoxdursa, de. Öyrənən onu deyəcək və "səhv" alacaq.

## Layihənin qaydaları (bunları pozan hər şeyi qeyd et)

- **Öyrədilməmiş ingiliscə söz olmaz.** Söz əvvəlki dərslərin birində öyrədilməyibsə, bu dərsdə isə işarələnməyibsə, qeyd et. Bunu yalnız faylda görə bildiyin qədər yoxla.
- **Bakıdan başqa Azərbaycan şəhəri olmaz.**
- **Tessa səhv ingiliscə danışmaz.** Səhv cümləni yalnız İlora və ya Lamir deyə bilər, o da qəsdən.
- **Hər kartda bir ifadə olur.** Öyrənənə görünən yerdə "…" placeholder olmaz.

## Cavabın forması

Hər problem üçün bir sətir, cədvəl şəklində:

| Kart id | Ciddilik | Nə səhvdir | Təklif (dəqiq yeni mətn) |
|---|---|---|---|
| u5d3_c23 | 🔴 / 🟠 / 🟡 | … | … |

- 🔴 — səhvdir: yanlış ingiliscə, iki düz cavab, yanlış izah.
- 🟠 — çaşdırır və ya qeyri-təbiidir.
- 🟡 — xırda üslub məsələsi.

**Qaydalar:**
- Problem yoxdursa, kartı yazma.
- Əmin deyilsənsə, "əmin deyiləm" yaz və səbəbini qeyd et.
- Uydurma: faylda olmayan şeyi "var" kimi göstərmə.

Hər 2 dərsin sonunda bir sətirlə ümumi qiymət yaz (1–10) və səbəbini qeyd et.
