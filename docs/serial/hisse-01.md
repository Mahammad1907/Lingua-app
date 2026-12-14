# BilTalk Audio-Serial — 1-ci hissə: “Yağışlı kafe” (Bölmə 1-dən sonra)

6 Dek 2026: köhnə “1-ci efir” (studiya, telefon zəngi, maskot aparıcı, yavaş təkrar) bu formata çevrildi. 7 Dek: hekayə xətti “Bilinin kafesi” oldu — kafe Bilinin nənəsinindir və bağlanmaq üzrədir; son Lamirin səsi yox, ev sahibinin açarlarıdır. Qaydalar: `docs/SERIAL_HEKAYE.md`.

- **Məkan:** Bakı, Bilinin nənəsinin kiçik kafesi, yağışlı axşam; kafe boşdur, Bili piştaxtanın arxasındadır
- **Fon:** kafe uğultusu + pəncərədə yağış (nitqdən ~25 dB aşağı)
- **Səslər:** Bili `{M}`, İlora `{G}`; sonda 1 sətir ev sahibi (birdəfəlik kişi, `strangerM`) — yalnız ingiliscə
- **Uzunluq:** ~1–1.5 dəq
- **Sözlər:** yalnız Bölmə 1-də öyrədilənlər: Hello, Hi, Goodbye, Bye, I'm, My name is, What's your name?, Nice to meet you, You too, How are you?, I'm fine / OK, thanks, And you?, Thank you, You're welcome, please, Excuse me, Sorry, No problem, I don't understand, Again, please, Slowly, please. Nida: Oh.
- **Səhnə kartı** (ekranda, səslənmir, vacib deyil): “Bakı. Yağışlı axşam. Bilinin nənəsinin kafesi — bu gün yenə boşdur.”
- Mötərizədəki qeydlər səslənmir: səs modelinə emosiya göstərişi və ya səs effektidir.

---

**[SFX: yağış; boş kafe; divar saatının tıqqıltısı]**
**{M}:** *(tək, yavaşca ah çəkir)*
**[SFX: qapı zəngi; yağış səsi bir anlıq güclənir; qapı bağlanır]**
**[SFX: addımlar, stul çəkilir]**

**{G}:** *(nəfəs-nəfəsə)* Excuse me…
**{M}:** *(təəccüblə, sevinclə — müştəri!)* Hi!
**{G}:** Hi!

**[SFX: İlora piştaxtadakı fincanı düşürür, cingilti]**

**{G}:** *(utanaraq)* Oh! Sorry! Sorry!
**{M}:** *(gülümsəyərək)* No problem!
**{G}:** Thank you.
**{M}:** You're welcome.

**{M}:** Hello! I'm {M}. What's your name?

**[SFX: Bili onun üçün qəhvə hazırlayır; qəhvə maşını güclü fısıldayır — {G}-nin cavabı az eşidilir]**

**{G}:** My name is {G}.
**{M}:** Sorry? I don't understand. Again, please.
**{G}:** *(daha ucadan, gülərək)* My name is {G}!
**{M}:** {G}! Nice to meet you.
**{G}:** You too!

**{M}:** How are you, {G}?
**{G}:** I'm OK, thanks. And you?
**{M}:** I'm fine, thank you.

**[SFX: {G}-nin telefonu zəng çalır]**

**{G}:** *(telefona, tez)* Hi! … OK, OK. Bye!
**{G}:** *({M}-yə, tələsik, çox sürətlə)* Sorry, {M}! Nice to meet you! Bye!
**{M}:** *(çaşqın)* Sorry? Slowly, please.
**{G}:** *(gülür, yavaş)* Nice… to… meet… you.
**{M}:** *(gülür)* You too!

**[SFX: yağış zəifləyir]**

**{G}:** Bye, {M}!
**{M}:** Goodbye, {G}!

**[SFX: qapı bağlanır; yenə yalnız yağış və saat; Bili fincanları yığır]**
**[SFX: qapı zəngi; ağır addımlar; açar dəstəsinin cingiltisi]**
**Ev sahibi:** *(sakit, ciddi)* Excuse me. {M}? … Sorry.
**{M}:** *(uzun sükutdan sonra, alçaq səslə)* Oh… OK.
**[SFX: açarlar piştaxtaya qoyulur; qapı bağlanır — yalnız yağış; son]**

---

## Köhnə efirdən nə dəyişdi

| Köhnə (radio) | Yeni (serial) |
|---|---|
| Dam altındakı studiya, maskot aparıcı | Real kafe, Bili adi personaj |
| İlora telefonla zəng edir | İlora kafeyə girir, üz-üzə tanışlıq; sonda tələsir, sürətli danışır → “Slowly, please” |
| Azərbaycanca ekran yazıları hekayəni danışır | Səs effektləri danışır (qapı, fincan, qəhvə maşını, telefon) |
| Xışıltı → “Again, please” | Qəhvə maşını → “Again, please” |
| Sonda maskotun “yavaş təkrar”ı | Yoxdur; təkrar hekayənin içində |
| Qarmaq ekran yazısı ilə | Qarmaq səslə: ev sahibi açarları gətirir — kafe bağlanır? (7 Dek; əvvəl: Lamir qapıda) |

## Səs mənzərəsi

| Qat | Necə | Fərqi |
|---|---|---|
| Fon | pəncərəyə dəyən yağış (bütün hissə boyu), divar saatı (bütün hissə boyu) | Serialın ilk, sakit şəkli: boş kafe |
| Güclənir | qapı açılanda yağış bir anlıq artır | — |
| Effektlər | qapı zəngi (imza), qapı, fincan, açar, espresso maşınının uğultusu | — |
| Miks | `scripts/serial_mix.py`: danışıqda fon −6 dB, effektlər −3 dB; 3.5 s fade-in | — |

## Yoxlama

- [x] Studiya, aparıcı, azərbaycanca səs yoxdur.
- [x] Səhnə ekransız başa düşülür (qapı, yağış, fincan, telefon).
- [x] Sual, fasilə yoxdur; təkrar hekayənin içindədir.
- [x] İngiliscə sətirlərdə Bölmə 1-də öyrədilməyən söz yoxdur (+ “Oh” nidası) — əl ilə yoxlanıb.
- [x] Avtomatik söz yoxlaması: `node scripts/check-serial.cjs` (7 Dek, `check-all`-da).
- [x] Qarmaq səslə: ev sahibinin açarları və “Sorry.” → 2-ci hissə (pul sayılır).
- [x] Səsləndirmə (7 Dek): Chirp + emosiya kitabxanası + Wikimedia CC0 fon səsləri → `audio/serial/hisse-01.mp3` (82 san; 8 Dek yeni miks), skript `scripts/serial-hisse-01.py`. Bilinin “(gülür) You too!” gülüşü çıxarıldı — öskürək kimi səslənirdi (Gemini rəyi); ev sahibinin sətri üç hissədə (fasilələrlə), Bilinin “Oh…” emosiya kitabxanasındandır.
- [ ] İstifadəçinin dinləməsi.
