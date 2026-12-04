# Radio BilTalk — 4 səhnə şəkli (4 dekabr 2026)

Hər bölmənin radio efiri üçün **1 fon şəkli**. Fon həm giriş ekranında (maskot uçub gəlir), həm studiya ekranında, həm karaoke zolağında, həm də açıqçada işlənir. Ümumilikdə **4 şəkil** lazımdır.

- **Ölçü:** **4:3** (məs. 1536×1152), fayl `.webp`, yer: `assets/radio/<ad>.webp`.
- **Kəsilmə:** şəkil karaoke ekranında 2:1 zolağa qədər kəsilir. Buna görə vacib hər şey **ortada** olmalıdır, yuxarı və aşağı kənarlarda vacib heç nə olmamalıdır.
- **Personaj yoxdur:** şəkildə **heç bir personaj olmur**. Maskotu tətbiq özü masanın arxasına qoyur ki, danışa, tullana və sevinə bilsin. Qonaq (Leyla) tətbiqdə kiçik kartda göstərilir.
- **Masanın yeri:** hər şəkildə masa və mikrofon **eyni yerdədir**: ortada, aşağı hissədə. Masanın üst kənarı şəklin təxminən aşağı **28%**-indədir, masanın arxası boşdur. Belə olanda maskot hər bölmədə eyni yerə düşür.

## Ümumi qayda (hər promptun əvvəlinə yapışdır)

> Same style as the Bölmə 1 pictures: warm, soft 2D illustrated background with small local details, gentle shading, no harsh lines. This is a BACKGROUND ONLY: no people, no characters, no animals, no mascot. In the lower middle of the picture there is a wooden desk facing the viewer, its top edge at about 28% from the bottom of the picture; on the desk, slightly right of centre, a dark grey studio microphone on a small stand. Directly behind the middle of the desk leave empty space (a character will be placed there later). On the wall behind, upper right, a small dark sign with the glowing words "ON AIR" in warm orange letters, big and readable. Soft warm late-afternoon light, cosy and calm. No other text, no logos. Horizontal 4:3 picture. Everything important in the middle; nothing important near the top or bottom edges.

## Hər şəkil üçün prompt

(Ümumi qaydanın üstünə əlavə et.)

1. `b1-studio` — **Bölmə 1, Bakı studiyası:** A small cosy radio studio in Baku. Cream walls with soft sound-absorbing panels, a big window on the left showing the Flame Towers and the Baku skyline in soft pastel tones. A potted plant in the left corner, headphones lying on the desk, a small warm desk lamp. Calm, friendly, cream and soft orange tones.
2. `b2-hotel` — **Bölmə 2, otel:** A corner of a warm hotel lobby turned into a little radio corner. Behind the desk: a reception counter far in the background with a key board (keys on hooks, no numbers), a suitcase standing near the desk, a large window with a city street. Potted plant, soft carpet. Cream, beige and soft teal tones.
3. `b3-airport` — **Bölmə 3, hava limanı:** A small radio desk inside a bright airport hall. Behind it: big glass windows with a plane on the runway, a departures board far in the background with blurred lines (no readable text), a travel suitcase and a backpack next to the desk. Light blue, cream and soft orange tones.
4. `b4-party` — **Bölmə 4, qonaqlıq:** A small radio desk in a cosy living room during a home party. Behind it: string lights on the wall, a few balloons, a table far behind with a cake and tea glasses (armudu), a window with evening sky. Warm, festive but calm; purple, cream and soft orange tones.

## Yoxlama (hər şəkil gələndə)

- Şəkildə heç bir insan və ya personaj yoxdur.
- Masa ortada, aşağıdadır, arxası boşdur. Masanın yeri 4 şəkildə də təxminən eynidir.
- "ON AIR" yazısı aydın oxunur, başqa yazı yoxdur.
- Üslub, rənglər və işıq Bölmə 1 şəkilləri ilə eynidir.

## Yerləşdirmə (hamısı hazır olanda)

Faylları `assets/radio/` qovluğuna qoy: `b1-studio.webp`, `b2-hotel.webp`, `b3-airport.webp`, `b4-party.webp`. Kodda yerləşdirməni mən edirəm.
