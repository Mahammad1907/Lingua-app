# ChatGPT üçün — "Situasiya cavabı" ekranının müzakirəsi

> İstifadəçi bu mətni ChatGPT-yə yapışdırır və `claude-situasiya-maket.png` şəklini əlavə edir.
> **Kod yazma, fayl dəyişmə.** Yalnız rəy və öz təklifin. Cavabı azərbaycanca, qısa yaz.

## Layihə (qısa)

- **BilTalk** azərbaycanlı böyüklər üçün ingilis dili tətbiqidir (A1). Expo / React Native, telefon ekranı.
- Personajlar:
  - İlora (qız) və Lamir (oğlan) — azərbaycanlıdır;
  - Tessa — ABŞ-dandır, səhv ingiliscə danışmır.
- Hadisələr Bakıda keçir. Bili müəllimdir və yalnız izah verir.
- **Əsas qərar:** Duolingo-ya oxşayan ekranlardan tam imtina edirik. Hər ekran real həyatda bir işdir: **kim, harada, nə üçün**. Dərslər yenidən yazılmır: köhnə tapşırıqların məlumatı yeni ekranda göstərilir.
- **Artıq hazırdır:**
  - **Canlı söhbət** — növbə-növbə dialoq; səhv cavaba personaj “Sorry?” deyir;
  - **Zəng** — səsli mesaj və ya video zəng kartı.
- **Növbəti ekranların təsdiqlənmiş sırası:**
  1. Situasiya cavabı;
  2. Boşluq tamamla;
  3. Mesaj yazısı;
  4. Tərcüməçi ol;
  5. Missiya;
  6. Mesajı düzəlt.

## Nəyi əvəz edir

Köhnə "Cavabı seç / Seçim" tapşırığı. Situasiya mətnlə verilir, 3 ingiliscə cümlədən biri seçilir. Dərslərdə və təkrar hovuzlarında belə tapşırıq təxminən 140-dır.

Hər tapşırıqdakı məlumat:
- `prompt` — situasiya, içində partnyorun sualı sitat kimi;
- `options` — 3 variant;
- `answer`;
- `variants` — hər səhv variant üçün qısa və uzun izah;
- `why` — düz cavabdan sonra 1 sətir;
- `hint`;
- `review` — eyni bacarıq, başqa situasiya.

İki növ var:
- **Məna fərqi.** Variantların mənası fərqlidir: `It's in / on / under the box.`
- **Forma fərqi.** Variantlar yalnız qrammatikada fərqlənir: `It's a bag. / It's bag. / It's an bag.`

## Claude-un təklifi (şəkildə 5 kadr)

- **A.** Situasiya kartı. Altında söhbət kartında partnyorun sualı balonda (▶ ilə dinlənir) və boş "Sənin cavabın" balonu. Üz-üzə danışıqdır, ona görə cavab **əvvəl səslə** verilir (mikrofon). Aşağıda kiçik "Variantlara bax" düyməsi var.
- **B.** Səhv cavab: balon qırmızı və üstündən xətt çəkilir. Partnyor çaşır: “Sorry?” (öyrədilib). Bili köhnə izahı verir. Düymə: "Yenidən de".
- **C.** Düz cavab: balon yaşıl olur. Partnyor “Thanks!” deyir (öyrədilib). Köhnə `why` göstərilir.
- **D.** "Variantlara bax": köhnə 3 variant cavab balonu kimi görünür. Seçib "Göndər" basılır.
- **E.** Forma fərqi olan tapşırıqda mikrofon yoxdur. Variantlar birbaşa görünür, çünki səs tanıma "It's an bag" ilə "It's a bag"-ı çox güman ayırmır. Bu, telefonda yoxlanmayıb.

Yeni məzmun:
- Sitat `prompt`-dan mövcud `dialog` sahəsinə köçürülür. Bu, skriptlə edilə bilən mexaniki işdir.
- Reaksiya sətirləri: “Sorry?” və “Thanks!”.

## Qaydalar (təklifin bunlara uyğun olmalıdır)

- Ekran 360×640-dır və **sürüşmür**.
- **Öyrədilməmiş ingiliscə söz olmaz.** Reaksiyalar yalnız öyrədilmiş sözlərlə: “Sorry?”, “Thanks!”, “OK”, “Yes, please.” və s.
- **Situasiya ekrana uyğun olmalıdır:** üz-üzə → danış, mesaj → yaz.
- **Səhv ingiliscə cümlə səsləndirilmir.**
- İrəli düyməsi narıncıdır. Cavabdan sonra düymə yaşıl (düz) və ya qırmızı (səhv) olur. Dinləmə işarəsi ▶-dir. Emoji olmaz.
- Tətbiqin ölçüsü böyüməməlidir: yeni şəkil və səs minimum.

## Suallar

1. **Ümumi rəy:** bu ekran həqiqətən Duolingo-dan fərqlənirmi? Yoxsa sadəcə "üç variantlı seçim, balon dərisində"? Dürüst ol.
2. **Səs birinci:** A1 öyrənəni üçün ağır deyilmi? Variantlara keçid çox asan olsa, hamı mikrofonu keçməzmi? Bunun qarşısını necə almaq olar? Məsələn, ilk cəhd səslə, səhvdən sonra variantlar.
3. **Variantla cavab necə sayılsın:** Danışıq bacarığı sayılmasın, yoxsa "Köməklə" kimi?
4. **Forma tapşırıqları (E):** mikrofonsuz balon seçimi yaxşı həlldirmi? Yoxsa bunlar ayrıca "Mesajı düzəlt" və ya "Mesaj yazısı" ekranına keçsin?
5. **"Sual nə idi?" tapşırıqları.** Məsələn: İlora “It's a table!” deyir, Tessa əvvəl nə soruşmuşdu? Burada öyrənən söhbətin iştirakçısı deyil. Bu tapşırıqlar bu ekrana uyğundurmu, yoxsa başqa formada olsun?
6. **Sənin öz variantın:** bu ekranı necə qurardın? Kadr-kadr təsvir et (başlanğıc, səhv, düz). Yeni məzmunun həcmini yaz.
7. **Risklər:** 360×640-a sığma, çaşdırıcı yerlər, A1 üçün ağır olan nə var?

Sonda **3 ən vacib dəyişikliyi** prioritetlə yaz.
