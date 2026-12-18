# Codex müzakirəsi — S1.basla “Sən başla” (Faza 1, d4_c11) — 18 Dek 2026

Status: kod yazılıb, kart `SCREENS_WAITING`-dədir (öyrənən görmür). Ekran görüntüləri (real web export, 390×844 və 360×640): `docs/ekran-v2/faza1/ekranlar/S1_basla_*.png`.

## Nə edir
- S1 “Danış” ekranının üçüncü başlanğıcı: **öyrənən birinci danışır**. Kart açılanda heç nə səslənmir.
- İloranın yaxın üzü (TalkingFace) görünür, masa yoxdur: d4_c10 kurs masasında, d4_c08 iki nəfərlik masadadır (monotonluq).
- Tapşırıq: “Səhər kursun qapısında İloranı görürsən. Söhbəti sən başlat: salam ver və onun halını soruş.” Təkrar: “Ertəsi səhər…”.
- Düz cavabdan sonra İlora köhnə kartın cavabını öz səsi ilə deyir (`I'm fine, thanks!` / `I'm OK, thanks!`); ağzı bu səsə görə tərpənir, gülüş danışıq bitəndən sonra gəlir.
- İki hissə: salam / hal sualı. Biri deyilsə — “Bir hissə qaldı!”, ikincisi ona qoşulur. `I'm fine, thanks.` — səhv (öz halını deyir, sual vermir).

## Vəziyyətlər (görüntülər)
`01_sual` (səssiz başlanğıc), `02_bir_hisse` (yalnız “Hi!”), `03_duz` (İloranın cavabı), `t_01_sual` / `t_04_sehv` (təkrar versiyası, səhv cavab).

## Qaydalar (check-screens `S1.basla`)
- `audio` / `overheard` / `dialogue` / `act` olmaz; `reply` məcburidir; `speaker` adla (G/B/F) verilir.
- S1-in ortaq qaydaları (`s1Common`): kim danışır datadadır, nümunələr düz sayılır, hissələr ≥ 2, tapşırıq mətni cavabı vermir.
- Məzmun köhnə kartındır (`sameContent`): qayda, ipucu, izahlar və `reply` sözbəsöz eynidir; yalnız tapşırıq mətni, situasiya və kanal yenidir.
- Sınıq nüsxələr: əvvəlcədən səs, reply-siz, personajsız, situasiyasız, cavabı verən mətn, dəyişmiş ipucu, dəyişmiş reaksiya.

## Codex üçün suallar
1. Başlanğıcda İloranın sətri olmadığı üçün “Mətni göstər” yoxdur. Doğrudur?
2. Yaxın üz + iki sətirlik tapşırıq mətni 360×640-da sürüşmədən sığır. Üz kifayət qədər böyükdür?
3. Gülüş reaksiya səslənəndən sonra gəlir (danışarkən ağız tərpənir). Bu qayda bütün S1-ə tətbiq olunub (d4_c10 da). Etiraz var?
