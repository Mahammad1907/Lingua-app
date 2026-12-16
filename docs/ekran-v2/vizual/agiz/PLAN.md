# Ağız hərəkəti (səsə uyğun dodaq) — plan

16 dekabr 2026. Sahib: “Personajın ağız hissəsini səsə uyğun edə bilərik?”, “Rive falan istəmirəm, öz imkanlarımızla”, “Başla”.

Tətbiqə yeni paket və ya animasiya sistemi əlavə olunmur. Hər şey bizim öz skriptlərimizlə, tətbiqdə isə artıq olan
Reanimated + adi şəkil ilə qurulur.

## Necə işləyir

1. **Ağız şəkilləri (ChatGPT, `../SEKIL_PROMPTLARI_4_AGIZ.txt`).** Hər personaja 6 forma: bağlı (X), azca açıq (B),
   geniş açıq (A), geniş “i” (E), dairəvi “o/u” (O), “f/v” (F). ChatGPT hər formanı personajın HD “sakit” şəklinin
   tam surəti kimi çəkir — yalnız ağız fərqlidir. Bizim kəsmə skriptimiz (şəkillər gələndə yazılır) “sakit” şəkillə
   fərqi tapır, yalnız ağız sahəsini kiçik şəkil kimi kəsir və yerini (x, y) yazır. Ağızdan kənarda fərq çıxsa,
   şəkil qəbul olunmur (“bilinməsin” qaydası).
2. **Səsin təhlili (`scripts/lipsync.py`).** Səs hazırlananda kompüterdə bir dəfə işləyir, tətbiqdə yox. Hər səs
   üçün qısa cədvəl çıxır, məs. `X1B3O2A4O6X4B2A2O2A3B2E6O4X2` — hərf ağız forması, rəqəm neçə 40 ms davam etdiyi.
   - Sükut → bağlı; fısıltılı samitlər → azca açıq (cümlədə f/v varsa “f/v” forması);
   - saitlər: səsin formantlarından (F1 — çənə nə qədər açıqdır, F2 — dodaq nə qədər yayılıb/yumrudur) A / E / O / B;
   - 80 ms-dən qısa titrəmələr silinir; hər cümlə bağlı ağızla başlayıb bitir.
   - Bir cədvəl ~30–80 bayt: bütün personaj səsləri üçün təxminən 50–100 KB mətn — tətbiq böyümür (AGENTS 16).
3. **Tətbiqdə (sonra, şəkillər gəldikdən sonra).** Kiçik `TalkingMouth` komponenti: səs oynayanda onun mövqeyinə
   (ms) baxıb cədvəldən formanı seçir və personajın üzünün üstündəki ağız şəklini dəyişir. Səs dayananda ağız bağlanır.
   Hərəkəti azalt (reduce motion) açıqdırsa ağız dəyişmir. Telefonda səs ilə ağız arasındakı gecikmə ölçülməlidir.

## İndi hazır olanlar

- `scripts/lipsync.py` — təhlil skripti (ffmpeg + numpy). Sınaq: İloranın 4, Lamirin 2 səsi; cədvəllər ağlabatan
  (sükutda bağlı, “How” geniş, “you” dairəvi, “meet” geniş “i”). Təxminidir: “What's” kimi “w” ilə başlayan sözdə
  bəzən dairəvi yerinə “i” çıxır — göz üçün danışıq təbii görünür, amma fonetik dəqiqlik 100 % deyil.
- `numune_video.py` → `ilora_agiz_numune.mp4` — İlora + 3 real səs (“Hello! How are you?”, “Nice to meet you!”,
  “I'm fine, thanks. And you?”). **Ağızlar müvəqqəti əl ilə çəkilib (təxmini)**, ChatGPT-nin HD ağızları gələndə
  onlarla əvəz olunur. Şəkil köhnə kiçik İlora şəklidir (419 px), ona görə bir az bulanıqdır.
- `../SEKIL_PROMPTLARI_4_AGIZ.txt` — 18 prompt (İlora, Lamir, Tessa × 6 forma).

## Növbəti addımlar

1. Sahib 2-ci HD paketi, sonra 4-cü ağız paketini ChatGPT-də çəkdirir.
2. Kəsmə skripti: “sakit” + 6 forma → ağız parçaları + yer; ağızdan kənar fərq yoxlaması.
3. Bütün personaj səsləri üçün cədvəllər (`src/data/lipSync.ts`, avtomatik yaradılır) + yoxlama (`check-all`-a).
4. `TalkingMouth` komponenti, əvvəl S1 pilotunda; telefonda sinxron yoxlaması.
5. Sonra: köməkçilər (4 nəfər) üçün də ağız paketi; Google TTS ilə yeni səslərdə söz vaxtları (daha dəqiq F və
   sözlərarası bağlanma).
