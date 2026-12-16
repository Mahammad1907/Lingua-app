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

## Real ağız və göz şəkilləri (16 Dek, ikinci mərhələ)

- ChatGPT-nin 21 şəkli gəldi (`../chatgpt/agiz/`: 3 personaj × 6 ağız + 3 göz qırpma); yoxlama
  `../chatgpt/YOXLAMA_HD2_HEREKET.md` sonunda — hamısı qəbul.
- `kes_qatlar.py` → `qatlar/<Ad>/{B,A,E,O,F,blink}.png` + `qatlar/qatlar.json` (yerləri). Bütün ağız formaları
  eyni sahəni örtür (birləşmiş maska), ona görə istənilən forma istənilən formadan sonra iz qoymadan gəlir.
  Ağızdan kənarda dəyişiklik varsa skript səhv verir. Cəmi ~740 KB, hamısı sənəd qovluğundadır (tətbiqə hələ girmir).
- `canli_numune.py` v2 → `ilora_canli_numune.mp4` (10 s, ~690 KB). Gemini rəyindən götürülənlər: real ağız qatları,
  formalar arası bir kadrlıq yumşaq keçid, təsadüfi göz qırpma (2,5–5 s, təxminən 4-dən biri ikiqat), nəfəs 1 %,
  yüngül yırğalanma ±0,6°, danışarkən baş ±1° və səsə görə 3 px başını yüngülcə tərpətmə, gülümsəyəndə qaşlar 3 px qalxır.
  Gemini-nin ±2° baş dönməsi götürülmədi: baş düz şəkildən kəsilir, çox dönsə boyun tikişi görünər.
- Sahibin rəyindən sonra (16 Dek): formalar arası yumşaq keçid silindi — iki fərqli ağız üst-üstə “qoşa ağız”
  göstərirdi, indi ağız birbaşa dəyişir (2D çizgi filmlərdəki kimi). `lipsync.py`: f/v ağzı artıq yalnız mətndə
  f/v olan yerin vaxtına yaxın fısıltıda verilir (əvvəl “thanks”-dakı “th” də f/v alırdı). İloranın 06 f/v şəkli
  başqa dodaq üslubunda çəkilmişdi; ChatGPT eyni gün nazik xət üslubunda yenidən çəkdi (küncdəki qalıq nöqtəni
  `kes_qatlar.py` örtür).
  Sonda: təbəssüm vaxtı bir göz qırpma və 9,2 s-də sakit bağlı təbəssümə qayıdış. Fon ayrıca sabit qatdır
  (ölçüldü: pəncərə və lampa pikselləri kadrlar arası tərpənmir).
- Sahibin 2-ci rəyindən sonra (16 Dek): videoda heç bir yarım-şəffaf qarışdırma qalmadı. Göz qırpma birbaşa:
  3 kadr (100 ms) bağlı göz; qırpmalar arası ən az 1,5 s, təbəssüm vaxtı ikiqat qırpma. Təbəssüm də ağız qatıdır:
  `kes_qatlar.py` gülən şəkildən yalnız ağzı (burna görə hizalayıb) kəsir — baş heç vaxt dəyişmir; keçid
  1 kadr azca açıq ağız → təbəssüm, qayıdış 2 kadr azca açıq → sakit ağız; qaşlar 1 → 2 → 3 px yerini dəyişir.
  Tessanın köhnə gülən şəkli burna görə üst-üstə düşmürdü (fərq 10); ChatGPT onu sakit şəklin üstündə yalnız ağzı
  dəyişərək yenidən çəkdi (commit 43f15a77): dəyişən 0,44 %, hamısı ağız sahəsində, burun fərqi 0 — qat kəsildi.
  Yoxlama: 300 kadrın hamısına baxıldı; göz üçün avtomatik ölçü (bəbək qaranlığı) — yarımbağlı kadr yoxdur.
- Bilinən həddi: “fine” kimi sözlərdə “a” səsi bəzən dairəvi (O) forma alır — səsdən formant ölçmək 100 % dəqiq deyil.
  Göz üçün danışıq təbii görünür; Google TTS söz vaxtları gələndə dəqiqləşə bilər.

## Növbəti addımlar

1. ✅ Ağız + göz paketi və kəsmə skripti (yuxarıda).
2. Sahib videoya baxır: hərəkət “bilinmir”mi?
3. ✅ Bütün personaj səsləri üçün cədvəllər: `src/data/lipSync.ts` (847 səs, 46 KB; `python3 scripts/build-lipsync.py`,
   hər səsləndirmədən sonra yenidən işlədilir) + `scripts/check-lipsync.cjs` (cədvəli olmayan səs → qırmızı).
4. ✅ Komponent `src/components/design/TalkingFace.tsx` (adı planda `TalkingMouth` idi), pilot yalnız `d4_c10`
   (`src/config/talkingPilot.ts`; boş qoyulsa pilot sönür). Şəkillər `assets/characters/talk/` — 3 personaj × (baza 600 px
   + 7 qat) = 168 KB webp (`scripts/build-talking-faces.py`). Tətbiq cəmi ~215 KB böyüyür (şəkil + cədvəl).
   - Ağız oynayan səsin öz vaxtına baxır (`lessonAudio.audioTimeOf`), sürət düyməsi də düz işləyir; başqa sətir
     (nümunə, diktor) oynayanda ağız bağlı qalır. Qırpma 100 ms, keçidsiz; nəfəs 1 %; düz cavabda təbəssüm qatı.
   - “Hərəkəti azalt” açıqdırsa üz sakitdir. Ekran sürüşmür: kiçik ekranda (yığcam sətirlər + şəkillər 60 %-dən
     kiçik lazım olanda) üz göstərilmir — brauzerdə 360×640 və 375×667-də üz yox, 390×844 və 430×932-də var.
   - Brauzerdə yoxlanıb (Expo web, Playwright): ▶ basılanda ağız formaları dəyişir, səs bitəndə bağlanır.
     Telefonda yoxlanmayıb; təbəssüm (düz cavab) brauzerdə yoxlanmadı.
5. Sonra: köməkçilər (4 nəfər) üçün də ağız paketi; Google TTS ilə yeni səslərdə söz vaxtları (daha dəqiq F və
   sözlərarası bağlanma).
