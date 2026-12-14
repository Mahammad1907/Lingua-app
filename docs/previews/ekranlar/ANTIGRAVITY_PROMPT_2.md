# Antigravity üçün tapşırıq 2 — birləşmiş maket (Canlı söhbət + Zəng)

Əvvəlcə: `git pull origin claude/birtalk-word-memory-continue-5e01ur`.

**Kod yazma, dərs faylını dəyişmə.** Yalnız bir fayl yarat:
`docs/previews/ekranlar/birlesmis-maket.html`.
Sonra yalnız bu faylı commit və push et. Yerli dəyişikliklərinə (`app.json`, `package.json` və s.) toxunma.

## Əsas: sənin `antigravity-maket.html` faylın

Görünüş olduğu kimi qalır, çünki o, koddan düzgün götürülüb:
- real nəticə vərəqi (`LessonSheets.tsx`);
- səs kartı: sürət düyməsi 1x və GlowLine;
- Kömək düyməsi, "İndi dinləyə bilmirəm" düyməsi;
- yerli Nunito şrifti, avatarlar;
- avtomatik sığma yoxlaması.

## Claude maketindən götürüləcək davranış (`claude-maket.html`)

Bunlar istifadəçinin seçimidir. Hər ikisi koddakı komponentlərlə çəkilməlidir.

### 1. Canlı söhbət (u5d2_c11)
- **Söhbət növbə ilə gəlir.** Kartda yalnız indiki sual və ondan əvvəlki cavablar görünür. Cavab verildikdən sonra növbəti sual gəlir.
- **Kartın başlığı:** "Kafedə söhbət" + `1 / 3`. Orada tək bir ad ("Tessa") yazılmır, çünki söhbətdə 3 nəfər danışır. Kim danışırsa, onun adı balonun üstündə görünür.
- **Səhv cavab (1B):**
  - öyrənənin balonu qırmızı və üstündən xətt çəkilmiş görünür;
  - qarşı tərəf real reaksiya verir: "Sorry?" balonu (▶ ilə). Bu söz Bölmə 1, Dərs 7-də öyrədilib;
  - sonra izah gəlir. Vərəq söhbəti **örtməməlidir**: ya yığcam vərəq, ya da söhbətin altında qısa izah;
  - öyrənən **eyni növbədə yenidən seçir**. Söhbət səhvlə irəli getmir.
- **Düz cavab:** balon yaşıl olur.
- **Son (1C):** 3 növbə yaşıl görünür, "Əla!" vərəqi çıxır. Söhbət görünən qalmalıdır.

### 2. Zəng (u4d5_c05)
- **Köhnə ekranın kopyası olmasın.** Başlıq "Dinlə və anla" olmasın, "Zəng" olsun.
- **Səs kartı zəng kimi görünsün:**
  - İloranın böyük avatarı (təxminən 76 px), adı, "Video zəng" yazısı və vaxt;
  - kodun öz səs kartı (▶, 1x, GlowLine) bu kartın içində olsun;
  - yeni dizayn elementlərini "təxmini" siyahısında qeyd et.
- **Cümlənin yazısı yalnız cavabdan sonra görünür.**
- **Düz cavabdan sonra (2C):** zəngdə Tessanın qısa reaksiyası görünür: avatar + "Oh, OK!". Bu ifadə Bölmə 3-dən işlənir.
- **Səhv cavabda (2B):** "Yenidən dinlə" düyməsi. Səhv ingiliscə cümlə səslənmir.

## Düzəldiləcək qüsurlar (sənin maketində)
- 1A: "What's that?" balonu 1 sətirdə qalsın.
- 1A: "Cavabını aşağıdan seç" yazısı kartın kənarında kəsilməsin. Yazı "Cavabın…" olsun, əlavə söz olmasın.

## Qaydalar
- Əvvəlki tapşırığın (`ANTIGRAVITY_PROMPT.md`) bütün qaydaları qüvvədədir:
  - 360×640, sürüşmə yoxdur;
  - emoji yoxdur;
  - ikonlar yalnız `Icons.tsx`-dən;
  - öyrədilməmiş söz yoxdur;
  - Tessa səhv ingiliscə danışmır;
  - Bili danışan tərəf deyil.
- Hər yeni mətn sətrini və hər yeni sahəni ayrıca siyahıla. Bunlar dərs məlumatına əlavə ediləcək.

## Təhvil verəndə yaz (azərbaycanca, qısa)
1. Sığma nəticəsi: 6/6 kadr.
2. Təxmini olanlar (koddan götürülə bilməyənlər).
3. Yeni məzmun: hansı sətirlər, hər səhv variant üçün nə qədər.
4. Commit nömrəsi.
