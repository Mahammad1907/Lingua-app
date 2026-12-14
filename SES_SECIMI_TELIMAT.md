# Qalan 3 səsin seçimi (narrator, strangerF, strangerM)

Branch: `claude/lesson1-narrator-voices-vgffwx` (`claude/lesson1-new-screens`-in son halından başladılıb).

**Faylı aç:** https://colab.research.google.com/github/Mahammad1907/Lingua-app/blob/claude/lesson1-narrator-voices-vgffwx/colab/ses_secimi.ipynb

1. **Runtime → Change runtime type → T4 GPU** seç.
2. **Runtime → Run all** bas. Təxminən 10–15 dəqiqə çəkməlidir.
3. Hər rol üçün 6 namizəd çıxacaq: 3 fərqli səs təsviri, hər birindən 2 cəhd (a, b).

| Rol | Variantlar | Nümunə cümlə |
|---|---|---|
| narrator | N1 qadın · N2 kişi · N3 cinsi bilinməyən, müəllim tonu | "Good morning. This is my friend. Coffee, please. Thank you, see you later." |
| strangerF | F1 nəzakətli, ~40 · F2 isti kafe işçisi, ~45 · F3 qəbul işçisi, ~35 | "Hello, what would you like? A small coffee? That is three dollars, please." |
| strangerM | M1 nəzakətli, ~40 · M2 rahat, bir az bəm, ~45 · M3 sakit, ~35 | "Hi, I am your new neighbor. Nice to meet you. Where are you from?" |

4. Bəyəndiyin kodları yaz, məsələn: `narrator: N2a, strangerF: F1b, strangerM: M2a`. Sonda yüklənən `secim.zip`-i də göndər.

Heç biri xoşuna gəlməsə, dəftərin sonunda öz səs təsvirini yazıb sınamaq üçün ayrıca xana var.

Seçimdən sonra: fayllar `assets/voices/`-a, mətn və təsvirlər `src/config/voices.ts`-ə yazılır, sonra manifest skriptinə keçilir.
