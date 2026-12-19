# Codex müzakirəsi — S1.sekil “Şəkildən de” (Faza 2 C, u2d3a_c04) — 19 Dek 2026

Status: kod yazılıb, kart `SCREENS_WAITING`-dədir (Bölmə 2-nin açarı da bağlıdır). Görüntülər (5 ölçü): `docs/ekran-v2/faza2/ekranlar/C/S1sekil_*.webp`.

## Nə edir
- Köhnə kart “Hərfi oxunuşuna qoş” (cütləşdirmə) idi. İndi: Lamir kursun qapısından zəng edir (`Hello!`, boy, öz-özünə səslənir). Kod kartı yalnız öyrənəndədir, o, 4 hərfi (F L X N) ingiliscə deyir, Lamir `Thanks!` deyir.
- Təkrar: İlora (`Hi!` / `Thank you!`, girl), kod N F M S.
- Kart ortaq kitabxanadan peşəkar şəkildir (`assets/art/props/code_card_blank.webp`). Kod yalnız hərfləri xanalara yazır (kartın -0,75° meylinə uyğun). Kanon: Tessa yoxdur (CSV-dəki “friend” Lamir/İlora ilə əvəzləndi).
- Yanlış cavabın paneli açıq olanda kart gizlənir (panel düz kodu göstərir); panel endiriləndə qayıdır. Səbəb: 360×640-da 23 pt sürüşmə idi.

## Qiymətləndirmə
- `pattern`: hərflər sıra ilə, boşluqlu/vergüllü/bitişik, `It's …` ilə. Başqa sıra — səhv. `xe` — ayrıca variant (“X ingiliscə eks oxunur”).

## check-screens `S1.sekil`
- speaker G/B, `channel: 'phone'`, `reply` məcburi; `shown.art = codeCard`, 1–4 xana, bir simvol; kartdakı kod düz sayılır, tərs sıra düz sayılmır; tapşırıq mətni/ipucu kodu vermir; S1 ortaq qaydaları.
- Sınıq nüsxələr: şəkilsiz, üz-üzə, kodu yazan mətn, sırasız pattern, kartla uyğun olmayan cavab, 5 xana, təşəkkürsüz.

## Açıq sual
- Səsli cavabda nitq tanıma hərfləri necə yazır (F / "ef")? Pattern yalnız tək hərfləri qəbul edir; cihazda yoxlanmayıb.

## Yeni səs: yoxdur (boy Hello!/Thanks!, girl Hi!/Thank you! mövcuddur).
