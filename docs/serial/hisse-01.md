# BilTalk Audio-Serial — 1-ci hissə: “Yağışlı kafe” (Bölmə 1-dən sonra)

6 Dek 2026: köhnə “1-ci efir” (studiya, telefon zəngi, maskot aparıcı, yavaş təkrar) bu formata çevrildi. Qaydalar: `docs/SERIAL_HEKAYE.md`.

- **Məkan:** Bakı, kiçik kafe, yağışlı axşam
- **Fon:** kafe uğultusu + pəncərədə yağış (nitqdən ~25 dB aşağı)
- **Səslər:** Bili `{M}`, İlora `{G}`; sonda 1 sətir Lamir `{B}` — yalnız ingiliscə
- **Uzunluq:** ~1–1.5 dəq
- **Sözlər:** yalnız Bölmə 1-də öyrədilənlər: Hello, Hi, Goodbye, Bye, I'm, My name is, What's your name?, Nice to meet you, You too, How are you?, I'm fine / OK, thanks, And you?, Thank you, You're welcome, please, Excuse me, Sorry, No problem, I don't understand, Again, please, Slowly, please. Nida: Oh.
- **Səhnə kartı** (ekranda, səslənmir, vacib deyil): “Bakı. Yağışlı axşam. Kiçik bir kafe.”
- Mötərizədəki qeydlər səslənmir: səs modelinə emosiya göstərişi və ya səs effektidir.

---

**[SFX: qapı zəngi; yağış səsi bir anlıq güclənir; qapı bağlanır]**
**[SFX: addımlar, stul çəkilir]**

**{G}:** *(nəfəs-nəfəsə)* Excuse me…
**{M}:** Hi!
**{G}:** Hi!

**[SFX: fincan masadan düşür, cingilti]**

**{G}:** *(utanaraq)* Oh! Sorry! Sorry!
**{M}:** *(gülümsəyərək)* No problem!
**{G}:** Thank you.
**{M}:** You're welcome.

**{M}:** Hello! I'm {M}. What's your name?

**[SFX: qəhvə maşını güclü fısıldayır — {G}-nin cavabı az eşidilir]**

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

**[SFX: qapı zəngi, qapı açılır, küçə səsi]**
**{B}:** *(qapıda, bir az uzaqdan)* Excuse me… {G}? Hi!
**[SFX: qapı bağlanır — yalnız kafe uğultusu; son]**

---

## Köhnə efirdən nə dəyişdi

| Köhnə (radio) | Yeni (serial) |
|---|---|
| Dam altındakı studiya, maskot aparıcı | Real kafe, Bili adi personaj |
| İlora telefonla zəng edir | İlora kafeyə girir, üz-üzə tanışlıq; sonda tələsir, sürətli danışır → “Slowly, please” |
| Azərbaycanca ekran yazıları hekayəni danışır | Səs effektləri danışır (qapı, fincan, qəhvə maşını, telefon) |
| Xışıltı → “Again, please” | Qəhvə maşını → “Again, please” |
| Sonda maskotun “yavaş təkrar”ı | Yoxdur; təkrar hekayənin içində |
| Qarmaq ekran yazısı ilə | Qarmaq səslə: Lamir qapıda |

## Yoxlama

- [x] Studiya, aparıcı, azərbaycanca səs yoxdur.
- [x] Səhnə ekransız başa düşülür (qapı, yağış, fincan, telefon).
- [x] Sual, fasilə yoxdur; təkrar hekayənin içindədir.
- [x] İngiliscə sətirlərdə Bölmə 1-də öyrədilməyən söz yoxdur (+ “Oh” nidası) — əl ilə yoxlanıb.
- [ ] `check-taught` ilə avtomatik yoxlama — serial tətbiqə qoşulanda.
- [x] Qarmaq səslə: Lamirin səsi → 2-ci hissə.
- [ ] Pilot səsləndirmə (Gemini TTS) və istifadəçinin dinləməsi.
