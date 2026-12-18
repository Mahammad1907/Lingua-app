# Codex müzakirəsi — W1.cavab “Cavab yaz” (Faza 1, 18 Dek 2026)

Plan: `docs/ekran-v2/FAZA1_PILOT_PLANI.md` §1 (`d4_c06`), §2 (`d4_p1`). Kod: `src/data/screens/unit1.ts` (`replyTask`, `FINE_MISTAKES`), qayda `scripts/check-screens.cjs` `W1.cavab`. Hər iki tapşırıq `SCREENS_WAITING`-dədir — öyrənən hələ görmür.

## Nə edir
W1.sesli-nin eyni ekranı, amma tərəfin mesajı **mətndir** (səsli mesaj yoxdur). Öyrənən halını sahəyə yazıb ↑ ilə göndərir. Yeni komponent yoxdur: `ChatThread`, `Field`, nəticə paneli, “Yenidən cəhd et” məşqi, balon ▶ (diktor, yazılış düzəldilmiş) W1.sesli-dəki kimidir.

- `d4_c06` (köhnə “Sözü tamamla” `I ___ fine`): Lamir yazır “Hi! How are you?”, əhval 😊. Təkrar: axşam İlora yazır.
- `d4_p1` (pool): dərsdən sonra Nora yazır (bun üzü), əhval 🙂. Təkrar: səhər Lamir.

## Qaydalar
- Hədəf köhnə kartındır: I + am. `I fine` / `I is fine` / `I are fine` → Səhv, `kind: 'be'` (Fikrin aydındır deyil — AGENTS 21.5).
- Qəbul: istənilən öz halı (`feeling` məqsədi): `I'm fine, thanks.`, `I am fine.`, `Fine, thanks.`, `I'm fine, thanks. And you?`. `Im fine` → Fikrin aydındır (apostrof).
- `How are you?` (hal demədən) → Səhv, `reply`. Başqa cavab → “Öz halını de.”
- Kömək: ipucu → İlk söz (`I'm`) → Nümunə. “Mətnlə davam et” yalnız səsli mesajda çıxır.
- Səs: çat sətirləri mövcud yazılardır (Lamir/İlora/Nora öz səsində), cavab ▶ diktordur. Yeni səs 0.
- `d4_c06`-da OK hələ öyrədilməyib (kart sırası) — nümunələr `fine` ilədir; pool dərsdən sonradır, OK işlənir.

## Vəziyyətlər (390×844 və 360×640, `docs/ekran-v2/faza1/ekranlar/W1cavab_*`)
01 sual · 02 `I fine` səhvi · 03 məşq · 04 məşq düz · 05 düz (👍) · 06 apostrof · 07 Kömək · təkrar (İlora) · pool (Nora, Lamir). 360×740, 375×667, 430×932-də də sürüşmə yoxdur.

## Açıq suallar
1. 😊 əhvalı ilə `I'm not great.` də qəbul olunur (d4_c12-dəki kimi: əhval situasiyadır, cavab deyil). Ziddiyyət kimi səhv sayılsın? Bunun üçün məqsəd `fine` olmalıdır, onda `I'm OK` da səhv sayılar.
2. `Hi, Lamir! I'm fine, thanks.` səhv sayılır: ümumi yoxlayıcı salamdan sonrakı adı “artıq söz” sayır (d4_c09-da da belədir). Yoxlayıcı düzəlişi ortaq koddur — ayrıca iş kimi açılsın?
