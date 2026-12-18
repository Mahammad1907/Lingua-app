# Codex müzakirəsi — W1.qaralama “Qaralamanı düzəlt” (Faza 1, 18 Dek 2026)

Plan: `docs/ekran-v2/FAZA1_PILOT_PLANI.md` §1 (`u6d6_c06`), §2 (`d4_p2`); qaydalar `EKRAN_MEXANIKALARI_VE_REJIMLER.md` §3.6 `W1.draft`. Kod: `WriteTask.draft`, `DesignLesson.tsx` (`draftText`), `gradeText` (dəyişməmiş qaralama), `check-screens` `W1.qaralama`, `check-taught` (qaralama oxunur). Hər iki tapşırıq `SCREENS_WAITING`-dədir.

## Nə edir
W1.cavab-ın eyni ekranı; öyrənənin cavabı sahədə **qaralama** kimi yazılıb gəlir, içində bir səhv var. Öyrənən düzəldib ↑ ilə göndərir. Yeni UI elementi yoxdur (sahə əvvəlcədən doludur).

- `u6d6_c06` (köhnə “Söhbəti tamamla”): ertəsi gün İlora yazır “Hi! I have soup and bread. Are you hungry? 🍲”, qaralama `No, thanks. I have full.` (literal). Təkrar: Tessa kafedən, `Sorry! I have full.` Qayda və izahlar dərsin `u6d6_c08`-indəndir (eyni məqsəd), ona görə qiymətləndirmə yenidən yazılmayıb.
- `d4_p2` (pool, köhnə `And ___?`): İlora soruşur, qaralama `I fine, thanks. And you?` (be). Təkrar: Lamir, `I'm OK. And your?` (possessive).

## Qaydalar (yoxlanır)
- Qaralama: boş deyil, emoji yox, nümunə cavabla eyni deyil, çatın mesajı deyil; yoxlayıcı onu **öz-özünə** `draft.kind` səhvi sayır; qaralama tapşırığı söz öyrətmir (`teachCard` yox); qaralamanın bütün sözləri öyrədilib.
- Dəyişmədən göndərmək (durğu/boşluq fərqi də) → həmişə Səhv, `draft.kind` — `gradeText`-də qoruyucu.
- “Yenidən cəhd et” məşqində qaralama sahəyə qayıdır; yoxlanandan sonra cavab dəyişmir.
- Qaralama səslənmir; cavab ▶ diktordur, səhv cavab oxunmur. Çat sətirləri mövcud yazılardır. Yeni səs 0.

## Vəziyyətlər (390×844 və 360×640, `docs/ekran-v2/faza1/ekranlar/W1qaralama_*`)
01 qaralama · 02 dəyişmədən göndərildi (səhv) · 03 düz (OK! 😄) · 04 Kömək · təkrar (Tessa) · pool `d4_p2`: məşqdə qaralama qayıdır, məşq düz, təkrar (Lamir). 5 ölçüdə sürüşmə yoxdur.

## Açıq suallar
1. CSV-də `u6d6_c06` Lamirin qaralaması idi (o, qrupa göndərir). Ekranda sağdakı balon həmişə öyrənənindir, ona görə öyrənənin öz qaralaması etdim. Lamir variantı lazımdırsa, qrup çatı göstərişi lazım olacaq (yeni UI).
2. `No. I'm full.` `u6d6_c08`-in qaydası ilə düz sayılır (CSV `polite` səhvi istəyirdi). Dərsin öz qaydası saxlanılsın?
3. `literal` izahı (`Doymuşam — I’m full; have yox.`) birinci səhvdən sonra cavabı göstərir — c08-də də belədir. Qaralama ekranında daha yumşaq sətir lazımdır?
4. `d4_p2`-də yalnız `And you?` yazmaq Səhvdir (“Halını da de.”), “Bir hissə qaldı” deyil — CSV təklifi “Köməklə” idi.
