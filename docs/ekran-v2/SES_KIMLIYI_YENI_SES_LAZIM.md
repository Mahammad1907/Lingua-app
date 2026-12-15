# Səs kimliyi: yeni səs tələb edən tapşırıqlar

15 dekabr 2026. Bütün dərs, pool və review tapşırıqları sistemli yoxlandı (indiki mətndən danışan təyin olunub, telefonun hansı faylı çalacağı `lessonAudio.audioFor` qaydası ilə hesablanıb).

## Xülasə

| Vəziyyət | Hissə (əsas + review) | Nə lazımdır |
|---|---|---|
| Düzəldi (bu commit) | 50 (27 + 23), 38 tapşırıqda | — (64 sətir, fayllar artıq var idi) |
| Yeni səs yazıldı (sahib icazə verdi, 15 dek; commit a73dccc + 05f31f9) | 152 | 155 yeni səs (friend 72, boy 50, girl 33): 38-i tətbiqin içində (Bölmə 4), 117-si yüklənir (Bölmə 5: 75, Bölmə 6: 42). Data dəyişikliyi: `docs/ekran-v2/is/ses_kimliyi_2.patch` |
| Yazılmır (gözlə yoxlananda çıxdı) | 3 | u4d1_c12 (review) və u6d5_c05 (review): sətri adsız adam deyir (iş yoldaşı, işçi), indiki səs düzgündür. u6d1_c02 (əsas): V2 xəritəsi bu sətri dəyişir (ACIQ T6), qərardan sonra yazılır |
| `replyBy` ilə (kod hazırdır, 15 dek) | 23 (14 + 9) | “Səslə cavab”da personajın cavabı (aşağıda). Data `is/ses_kimliyi_3.patch`-dədir, səslər yazılanda tətbiq olunur |
| `audioFor` düzəldi (15 dek) | 4 | u5d1_c28: `speaker: 'F'` yazıldı (fayllar var idi). u5d1_c09, u5d3_c10 (review), u5d4_c08: `is/ses_kimliyi_3.patch`-dədir, səsləri 19 səsin içindədir (aşağıda) |
| Düzgündür, dəyişmir | 3 | danışan “İşçi”dir — adsız səs düzgündür |

Bölmə 1–3-də belə tapşırıq qalmayıb. Əvvəlki təxmin (158 hissə, 160 səs; Bölmə 4: 37, Bölmə 5–6: 123) yuxarıdakı 6 hissə çıxandan (“Yazılmır” sətrindəki 3 və `audioFor` sətrinə keçən 3) və mövcud fayllar sayılandan sonra dəqiqləşdi.
Səs yazıldıqdan sonra tapşırığa cədvəldəki sahə əlavə olunur (bu commitdəki 50 düzəliş kimi). Review-da danışan başqa adamdırsa, review-da ayrıca sahə yazılır və ya `undefined` ilə təmizlənir.
Danışan əvvəl avtomatik təyin olundu, sonra hər sətir gözlə yoxlandı (15 dek). Review-a sızma: 15 review-da danışan adsız adamdır. 14-nə `speaker: undefined` / `heard: undefined` yazıldı, u4d2a_c17 review-a isə `heard: { who: 'other', name: 'İş yoldaşın' }`. Tətbiqin öz kodu ilə ölçüldü: 1850 hissədən yalnız bu 152-nin səsi dəyişir, mətn heç birində dəyişmir. `audioFor` sırası ilə yoxlandı: səslər yazılandan sonra 152 hissənin hər sətri öz personajının faylını çalır. Ayrıca u4d2a_c17 review-da zəng kartı Lamiri göstərirdi (“oğlanın” sözünə görə), indi “İş yoldaşın” yazılır, səs dəyişmir.

## Kod xətası — düzəldi (15 dek 2026)

**Düzəldi:** `audioFor` indi personajın öz faylını (əvvəl tətbiqdəki, sonra yüklənən) diktordan əvvəl çalır. u5d1_c28-ə `speaker: 'F'` yazıldı. Aşağıdakı 6 köhnə hissə öz səsinə keçdi. u5d1_c09, u5d3_c10 review və u5d4_c08 `ses_kimliyi_3.patch`-dədir: onlara 3 friend səsi lazımdır (“Thank you!” artıq Bölmə 4-ün yeni səsləri arasındadır), yazılanda tətbiq olunur. Əvvəlki təsvir:


`audioFor` (src/utils/lessonAudio.ts) tətbiqdəki diktor faylını yüklənən dəqiq səsdən üstün tutur. Ona görə Tessanın “Thanks!” sətri (fayl var: friend, yüklənir) diktorla çalınır: u5d1_c28, u6d1_c02. Eyni səbəbdən u5d1_c09 (“Thank you!”), u5d3_c10 review və u5d4_c08 (“Hi!”) bu dəyişiklikdən çıxarıldı: yeni friend faylı yüklənsə də, tətbiqdəki diktor faylı çalardı. Onlar indiki kimi adsız qadın səsi ilə qalır. Köhnə hal (bu dəyişiklikdən deyil): 6 hissə bu gün də öz yüklənən faylı olsa da diktorla çalınır: u5d6_c12 review (friend “Thanks!”), u5d2_c08 (girl “No, it isn't.”), u5d2_c08 review (friend “No, it isn't.”), u5d1_c23 review (girl “Yes, it is.”), u6d2_c07 review (girl “No, I don't.”), u5d8_c08 (strangerM “Hi!”). Sıra düzələndə bunlar da öz səsi ilə çalınacaq. u5d1_c28-də başqa çatışmayan səs yoxdur (friend “What's this?” də var): kod düzələndən sonra ona `speaker: 'F'` yazmaq kifayətdir, ona görə 1-ci cədvəldə deyil. Təklif olunan sıra: tətbiqdə dəqiq səs → yüklənən dəqiq səs → tətbiqdə diktor → yüklənən digər.

## 1. Yeni səs lazımdır

| Bölmə | Tapşırıq | Personaj | Sahə | Çatışmayan səs |
|---|---|---|---|---|
| 4 | u4d1_c12 | Tessa (friend) | `chat.from` | friend:Who's this? |
| 4 | ~~u4d1_c12 (review)~~ | — | — | yazılmır: soruşan iş yoldaşıdır |
| 4 | u4d1_c16 | Tessa (friend) | `gap.speaker` | friend:Hi! This is my friend. |
| 4 | u4d2a_c03 | Tessa (friend) | `heard.who` | friend:Hi! This is my family. |
| 4 | u4d2a_c11 | Tessa (friend) | `gap.speaker` | friend:Hello! This is my sister. |
| 4 | u4d2a_c12 | Tessa (friend) | `speaker` | friend:Who's this? ; friend:Nice! |
| 4 | u4d2a_c17 | Tessa (friend) | `heard.who` | friend:Hi! This is my sister. |
| 4 | u4d2b_c03 | Tessa (friend) | `heard.who` | friend:My parents are in London. |
| 4 | u4d2b_c16 | Tessa (friend) | `gap.speaker` | friend:Hi! This is my son. |
| 4 | u4d3_c03 | Tessa (friend) | `heard.who` | friend:This is his family. |
| 4 | u4d3_c03 (review) | Lamir (boy) | `heard.who` | boy:He's my brother. This is his friend. |
| 4 | u4d3_c07 | Tessa (friend) | `gap.speaker` | friend:This is her family. |
| 4 | u4d3_c14 | Tessa (friend) | `heard.who` | friend:This is my sister. This is her husband. |
| 4 | u4d3_c14 (review) | Lamir (boy) | `heard.who` | boy:This is my brother. This is his wife. |
| 4 | u4d4_c03 | Tessa (friend) | `gap.speaker` | friend:Is she your sister? |
| 4 | u4d4_c09 | Tessa (friend) | `speaker` | friend:Is this your sister? |
| 4 | u4d4_c12 | Tessa (friend) | `heard.who` | friend:Who's she? |
| 4 | u4d4_c13 | Tessa (friend) | `chat.from` | friend:Who's he? |
| 4 | u4d4_c13 (review) | Tessa (friend) | `chat.from` | friend:Who's she? |
| 4 | u4d4_c15 | Tessa (friend) | `speaker` | friend:Is this your mother? |
| 4 | u4d4_c16 | Tessa (friend) | `heard.who` | friend:Is this your sister? |
| 4 | u4d5_c03 | Tessa (friend) | `gap.speaker` | friend:I have a son. His name is Leo. |
| 4 | u4d5_c10 | Tessa (friend) | `speaker` | friend:Do you have a brother? ; friend:OK, thanks! |
| 4 | u4d5_c13 | Tessa (friend) | `chat.from` | friend:I have a brother and a sister. And you? |
| 4 | u4d5_c16 | Tessa (friend) | `chat.from` | friend:I have a son. And you? |
| 4 | u4d6_c05 | İlora (girl) | `heard.who` | girl:Is this your son? How old is he? |
| 4 | u4d6_c10 | Tessa (friend) | `speaker` | friend:Is this your sister? How old is she? |
| 4 | u4d6_c13 | Tessa (friend) | `chat.from` | friend:Who's she? How old is she? |
| 4 | u4d7_c03 | Tessa (friend) | `heard.who` | friend:She's a teacher. |
| 4 | u4d8_c03 | Tessa (friend) | `heard.who` | friend:Is this your father? What's his job? |
| 4 | u4d8_c03 (review) | Tessa (friend) | `heard.who` | friend:Is this your mother? How old is she? |
| 4 | u4d8_c04 | Tessa (friend) | `speaker` | friend:Who's this? ; friend:Nice! |
| 4 | u4d8_c04 (review) | Tessa (friend) | `speaker` | friend:Who's this? ; friend:Nice! |
| 4 | u4d8_c08 | Tessa (friend) | `speaker` | friend:How old is she? ; friend:Really? Nice! |
| 4 | u4d8_c08 (review) | Tessa (friend) | `speaker` | friend:Really? Nice! |
| 4 | u4d8_c09 (review) | Tessa (friend) | `chat.from` | friend:Do you have a daughter? |
| 4 | u4x_c04 | Tessa (friend) | `gap.speaker` | friend:And this is her husband. |
| 4 | u4x_c07 | Tessa (friend) | `speaker` | friend:Is this your father? |
| 4 | u4x_c09 | Tessa (friend) | `chat.from` | friend:Do you have a sister? |
| 4 | u4x_c10 | Tessa (friend) | `speaker` (sitat) | friend:What’s her job? |
| 5 | b5_d2_p1 | Tessa (friend) | `speaker` (sitat) | friend:Is this your wallet? |
| 5 | u5d1_c03 (review) | Lamir (boy) | `heard.who` | boy:Hi! What's this? |
| 5 | u5d1_c09 | Tessa (friend) | `speaker` | sonra (`audioFor`): friend:Thank you! |
| 5 | u5d1_c24 (review) | Lamir (boy) | `speaker` (sitat) | boy:It's my book. |
| 5 | u5d2_c09 | Tessa (friend) | `speaker` | friend:Oh, OK. Thanks! |
| 5 | u5d2_c09 (review) | İlora (girl) | `speaker` | girl:Is this your key? |
| 5 | u5d2_c10 | İlora (girl) | `chat.from` | girl:Is this your wallet? |
| 5 | u5d2_c12 | Lamir (boy) | `chat.from` | boy:Hi! I don't have my laptop! ; boy:Yes, it is! Thank you! |
| 5 | u5d2_c12 (review) | Tessa (friend) | `chat.from` | friend:Hi! I don't have my umbrella! ; friend:Yes, it is! Thanks! |
| 5 | u5d3_c02 | İlora (girl) | `speaker` (sitat) | girl:It's a table! |
| 5 | u5d3_c02 (review) | Lamir (boy) | `speaker` (sitat) | boy:It's my table. |
| 5 | u5d3_c04 (review) | Lamir (boy) | `heard.who` | boy:Where's my bag? |
| 5 | u5d3_c08 | Tessa (friend) | `speaker` (sitat) | friend:It's under the chair. |
| 5 | u5d3_c09 | İlora (girl) | `speaker` | girl:Where's my key? |
| 5 | u5d3_c09 (review) | Lamir (boy) | `speaker` | boy:Where's my bag? |
| 5 | u5d3_c10 | Lamir (boy) | `chat.from` | boy:It's in my bag! |
| 5 | u5d3_c10 (review) | Tessa (friend) | `chat.from` | sonra (`audioFor`): friend:Hi! ; friend:It's on the table! |
| 5 | u5d3_c21 | İlora (girl) | `speaker` | girl:Where's my pen? |
| 5 | u5d3_c21 (review) | Lamir (boy) | `speaker` | boy:Where's my wallet? ; boy:Oh, thanks! |
| 5 | u5d3_c23 | İlora (girl) | `speaker` (sitat) | girl:Where's my notebook? |
| 5 | u5d3_c25 (review) | Lamir (boy) | `speaker` (sitat) | boy:It's on the bed. |
| 5 | u5d3_c27 | Lamir (boy) | `chat.from` | boy:Hi! Where's my wallet? ; boy:Oh, thank you! |
| 5 | u5d3_c27 (review) | İlora (girl) | `chat.from` | girl:Hi! Where's my umbrella? ; girl:Oh, OK! Thanks! |
| 5 | u5d3_c28 | İlora (girl) | `speaker` | girl:Where's my umbrella? |
| 5 | u5d3_c28 (review) | Tessa (friend) | `speaker` | friend:Where's my phone? ; friend:Oh, thank you! |
| 5 | u5d4_c03 (review) | Lamir (boy) | `heard.who` | boy:Where are my books? |
| 5 | u5d4_c06 | İlora (girl) | `speaker` (sitat) | girl:Where are my shoes? |
| 5 | u5d4_c06 (review) | Tessa (friend) | `speaker` (sitat) | friend:Where are my pens? |
| 5 | u5d4_c08 | Tessa (friend) | `chat.from` | sonra (`audioFor`): friend:Hi! ; friend:On the table! |
| 5 | u5d4_c08 (review) | İlora (girl) | `chat.from` | girl:In my bag! |
| 5 | u5d4_c09 | Lamir (boy) | `speaker` (sitat) | boy:Where is your keys? |
| 5 | u5d4_c09 (review) | Lamir (boy) | `speaker` (sitat) | boy:Where is your books? |
| 5 | u5d4_c23 (review) | Tessa (friend) | `speaker` (sitat) | friend:Where are my shoes? |
| 5 | u5d4_c26 | İlora (girl) | `speaker` | girl:Oh, thank you! |
| 5 | u5d4_c26 (review) | Lamir (boy) | `speaker` | boy:Oh, thanks! |
| 5 | u5d4_c28 | Tessa (friend) | `chat.from` | friend:Hi! Where are my books? ; friend:Oh, OK! Thanks! |
| 5 | u5d4_c28 (review) | Lamir (boy) | `chat.from` | boy:Hi! Where are my shoes? ; boy:Oh, OK! Thank you! |
| 5 | u5d4_c29 | İlora (girl) | `speaker` | girl:Where are my books? ; girl:Oh, yes! Thanks! Bye! |
| 5 | u5d4_c29 (review) | Tessa (friend) | `speaker` | friend:Oh, thank you! |
| 5 | u5d5_c03 | Tessa (friend) | `heard.who` | friend:It's a bag. It's black. |
| 5 | u5d5_c03 (review) | Lamir (boy) | `heard.who` | boy:It's a cup. It's black. |
| 5 | u5d5_c06 | Tessa (friend) | `speaker` (sitat) | friend:My bag is white. |
| 5 | u5d5_c06 (review) | Lamir (boy) | `speaker` (sitat) | boy:My bag is black. |
| 5 | u5d5_c10 | Lamir (boy) | `chat.from` | boy:Hi! I have your cup! What color is it? ; boy:OK! Thanks! |
| 5 | u5d5_c10 (review) | Tessa (friend) | `chat.from` | friend:Hi! I have your bag! What color is it? ; friend:OK! Thanks! |
| 5 | u5d5_c21 | Tessa (friend) | `speaker` | friend:What color is your bag? |
| 5 | u5d5_c22 | İlora (girl) | `speaker` (sitat) | girl:Is it red? |
| 5 | u5d5_c22 (review) | Lamir (boy) | `speaker` (sitat) | boy:Is it white? |
| 5 | u5d5_c25 | Tessa (friend) | `speaker` (sitat) | friend:It's brown. |
| 5 | u5d5_c25 (review) | İlora (girl) | `speaker` (sitat) | girl:It's brown. |
| 5 | u5d5_c26 | Lamir (boy) | `chat.from` | boy:Hi! Is Ilora's umbrella green? ; boy:OK! Thanks! |
| 5 | u5d5_c26 (review) | Tessa (friend) | `chat.from` | friend:Hi! Is your bag brown? ; friend:OK! Thanks! |
| 5 | u5d5_c28 | İlora (girl) | `speaker` | girl:Is it black? ; girl:Oh! It's Tessa's phone! |
| 5 | u5d5_c28 (review) | Lamir (boy) | `speaker` | boy:Is it black? ; boy:Oh! Thanks! |
| 5 | u5d6_c10 | İlora (girl) | `speaker` | girl:Can I have a notebook, please? |
| 5 | u5d6_c13 | Tessa (friend) | `chat.from` | friend:Hi! 👋 ; friend:Sure! 👍 |
| 5 | u5d6_c13 (review) | Lamir (boy) | `chat.from` | boy:Sure! 👍 |
| 5 | u5d7_c03 (review) | Lamir (boy) | `heard.who` | boy:Sorry! Where are you? |
| 5 | u5d7_c09 | İlora (girl) | `speaker` | girl:Where's my umbrella? |
| 5 | u5d7_c09 (review) | Lamir (boy) | `speaker` | boy:Where's my key? ; boy:Oh, thanks! |
| 5 | u5d8_c03 | Tessa (friend) | `heard.who` | friend:Hi! I have your umbrella. It's red! |
| 5 | u5d8_c03 (review) | İlora (girl) | `heard.who` | girl:Is this your bag? It's white. |
| 5 | u5d8_c04 | Tessa (friend) | `speaker` | friend:Here you go! |
| 5 | u5d8_c04 (review) | Lamir (boy) | `speaker` | boy:Is this your key? ; boy:Here you go! |
| 5 | u5d8_c05 | İlora (girl) | `speaker` (sitat) | girl:My cup is red. |
| 5 | u5d8_c05 (review) | Lamir (boy) | `speaker` (sitat) | boy:My cup is white. |
| 5 | u5x_c05 | Lamir (boy) | `speaker` | boy:Where's my bag? |
| 5 | u5x_c07 | Tessa (friend) | `speaker` | friend:Where are my shoes? |
| 5 | u5x_c08 | Lamir (boy) | `heard.who` | boy:My bag is brown. |
| 5 | u5x_c13 | Lamir (boy) | `speaker` | boy:Where's my wallet? ; boy:Oh, thanks! |
| 6 | b6_d2_p1 | Lamir (boy) | `speaker` (sitat) | boy:Do you like coffee? |
| 6 | b6_d2_p4 | Tessa (friend) | `speaker` (sitat) | friend:I don't like milk. Juice, please. |
| 6 | b6_d2_p4 (review) | Lamir (boy) | `speaker` (sitat) | boy:I don't like juice. Tea, please. |
| 6 | b6_d4_p2 | Lamir (boy) | `speaker` (sitat) | boy:I'm hungry. |
| 6 | b6_d4_p2 (review) | İlora (girl) | `speaker` (sitat) | girl:Bread or cheese? |
| 6 | b6_d4_p4 | İlora (girl) | `speaker` (sitat) | girl:I'm hungry. Can I have the cheese, please? |
| 6 | b6_d4_p4 (review) | Tessa (friend) | `speaker` (sitat) | friend:I'm hungry. Can I have the eggs, please? |
| 6 | b6_d5_p4 | Lamir (boy) | `heard.who` | boy:Can I have a sandwich, please? Water, please. That's all, thanks. |
| 6 | b6_d5_p4 (review) | Tessa (friend) | `heard.who` | friend:Can I have a salad, please? Tea, please. That's all, thanks. |
| 6 | b6_d5_p5 | Lamir (boy) | `speaker` (sitat) | boy:I'm hungry. I don't like salad. |
| 6 | b6_d5_p5 (review) | İlora (girl) | `speaker` (sitat) | girl:I'm thirsty. I don't like coffee. |
| 6 | b6_d6_p2 | Tessa (friend) | `speaker` (sitat) | friend:More cake? |
| 6 | u6d1_c02 | Tessa (friend) | `speaker` | sonra: V2 xəritəsi bu sətri dəyişir (ACIQ T6). friend:Thanks! faylı var, `audioFor` xətası |
| 6 | u6d1_c02 (review) | Lamir (boy) | `speaker` | boy:Hi! Do you have my charger? |
| 6 | u6d1_c04 | İlora (girl) | `heard.who` | girl:Tessa, tea or coffee? |
| 6 | u6d1_c06 (review) | Lamir (boy) | `speaker` | boy:Tea or coffee? |
| 6 | u6d1_c11 | Tessa (friend) | `speaker` | friend:Juice? |
| 6 | u6d1_c11 (review) | İlora (girl) | `speaker` | girl:Coffee? |
| 6 | u6d2_c03 | İlora (girl) | `heard.who` | girl:Oh, I like tea. |
| 6 | u6d2_c03 (review) | Lamir (boy) | `heard.who` | boy:I like juice. |
| 6 | u6d2_c05 (review) | Lamir (boy) | `speaker` | boy:Milk? |
| 6 | u6d2_c09 | Tessa (friend) | `speaker` | friend:Sugar? ; friend:Here you go! |
| 6 | u6d2_c09 (review) | Lamir (boy) | `speaker` | boy:Here you go! |
| 6 | u6d3_c03 | Tessa (friend) | `heard.who` | friend:Oh! I like apples. |
| 6 | u6d3_c03 (review) | Lamir (boy) | `heard.who` | boy:I like apples. |
| 6 | u6d3_c11 (review) | Tessa (friend) | `speaker` | friend:Oranges or bananas? |
| 6 | u6d4_c05 | Tessa (friend) | `heard.who` | friend:I'm thirsty. |
| 6 | u6d4_c05 (review) | Lamir (boy) | `heard.who` | boy:I'm hungry. |
| 6 | u6d4_c07 | İlora (girl) | `speaker` | girl:Bread? ; girl:Here you go! |
| 6 | u6d4_c07 (review) | Lamir (boy) | `speaker` | boy:Bread? ; boy:Here you go! |
| 6 | u6d4_c10 | Tessa (friend) | `speaker` | friend:Here you go! |
| 6 | u6d4_c10 (review) | Lamir (boy) | `speaker` | boy:Tea or water? ; boy:Here you go! |
| 6 | u6d5_c02 (review) | Lamir (boy) | `speaker` | boy:Are you thirsty? ; boy:Here you go! |
| 6 | ~~u6d5_c05 (review)~~ | — | — | yazılmır: sətri işçi deyir |
| 6 | u6d6_c02 | İlora (girl) | `speaker` | girl:Here you go! |
| 6 | u6d6_c07 | İlora (girl) | `heard.who` | girl:Oh, it's delicious! |
| 6 | u6d6_c11 | İlora (girl) | `speaker` | girl:OK! 😊 |
| 6 | u6d6_c11 (review) | Tessa (friend) | `speaker` | friend:More soup? ; friend:OK! 😊 |
| 6 | u6d8_c03 | Tessa (friend) | `heard.who` | friend:Hi! I'm hungry. Are you hungry? |
| 6 | u6d8_c03 (review) | Lamir (boy) | `heard.who` | boy:I'm thirsty. Are you thirsty? |
| 6 | u6d8_c08 | Tessa (friend) | `speaker` | friend:Do you like the sandwich? ; friend:Great! 😄 |
| 6 | u6d8_c08 (review) | Lamir (boy) | `speaker` | boy:Do you like the soup? |
| 6 | u6x_c02 | Tessa (friend) | `speaker` | friend:Here you go! |
| 6 | u6x_c04 | Lamir (boy) | `speaker` | boy:Milk? |
| 6 | u6x_c06 | Tessa (friend) | `heard.who` | friend:Oh! I like oranges. |
| 6 | u6x_c07 | İlora (girl) | `speaker` | girl:Great! |
| 6 | u6x_c10 | Lamir (boy) | `heard.who` | boy:I'm thirsty. Water, please. |
| 6 | u6x_c13 | İlora (girl) | `speaker` | girl:OK! 😊 |

## 2. “Səslə cavab”: personajın cavabı (`replyBy`, 15 dek 2026)

**Həll:** yeni sahə `replyBy` (`designLessonTypes.ts`, `voiceRole.ts`). O yalnız səsi verir; `speaker` kimi təlimatı personajın balonu etmir. 23 hissəyə yazılır. 4 review-da danışan adsız adamdır (u4d1_c13, u4d2b_c12, u4d5_c15, u4d6_c15 review-ları), onlara `replyBy: undefined` yazılır. Yeni səslər: bu 23 hissə + yuxarıdakı 3 hissə birlikdə 19 səs (id-lər `is/ses_kimliyi_3_ids.sh`-də). Əvvəlki təsvir:


Öyrənən əvvəl özü danışır, personaj sonra cavab verir; tapşırıqda `audio` yoxdur. Belə tapşırığa `speaker` yazılsa, ekran təlimatı personajın balonu kimi göstərir (`mascotTalks`, DesignLesson.tsx) — məs. “İlora deyir: İloradan … soruş”. Ona görə burada sahə əlavə olunmadı. Kodda cavab sətrinin səsi `speaker`-dən ayrı təyin olunmalıdır (Codex). Bəzi cavab səsləri var (məs. u5d6_c04: friend və boy “OK!”), çoxu isə yazılmalıdır.

| Bölmə | Tapşırıq | Personaj | İndi çalınan |
|---|---|---|---|
| 4 | u4d1_c09 (review) | Tessa (friend) | strangerF:This is my friend. |
| 4 | u4d1_c13 | Tessa (friend) | strangerF:Thank you! |
| 4 | u4d2b_c12 | Tessa (friend) | strangerM:Nice! |
| 4 | u4d4_c11 | Tessa (friend) | strangerF:Yes, it is! |
| 4 | u4d4_c11 (review) | Lamir (boy) | strangerF:No, it isn't. He's my friend. |
| 4 | u4d5_c15 | Tessa (friend) | strangerF:Oh, nice! |
| 4 | u4d6_c15 | Tessa (friend) | strangerF:Twenty! |
| 4 | u4x_c02 | Tessa (friend) | strangerF:This is my friend. |
| 4 | u4x_c12 | Tessa (friend) | strangerM:He's sixty. |
| 5 | u5d1_c21 | İlora (girl) | strangerF:It's a pen. |
| 5 | u5d1_c21 (review) | Lamir (boy) | strangerF:It's my key. |
| 5 | u5d2_c04 | Tessa (friend) | strangerF:It's a book! |
| 5 | u5d2_c04 (review) | İlora (girl) | strangerF:It's an umbrella! |
| 5 | u5d3_c11 | İlora (girl) | strangerF:It's under the chair! |
| 5 | u5d3_c11 (review) | Tessa (friend) | strangerF:It's on the chair! |
| 5 | u5d4_c04 | Lamir (boy) | strangerF:On the table! |
| 5 | u5d4_c04 (review) | Tessa (friend) | strangerF:Under the chair! |
| 5 | u5d4_c10 | İlora (girl) | strangerF:Under the chair! |
| 5 | u5d4_c10 (review) | Lamir (boy) | strangerF:On the table! |
| 5 | u5d5_c08 | Tessa (friend) | strangerF:It's white! |
| 5 | u5d5_c08 (review) | Lamir (boy) | strangerF:It's black! |
| 5 | u5d6_c04 | Tessa (friend) | strangerF:OK! |
| 5 | u5d6_c04 (review) | Lamir (boy) | strangerF:OK! |

## 3. Düzgündür, dəyişmir

- u6d5_c08: “Sure. Anything else?” — işçi deyir, adsız səs düzgündür.
- u6d5_c08 (review): “Sure. Anything else?” — işçi deyir, adsız səs düzgündür.
- u6d8_c05: “Milk?” — işçi deyir, adsız səs düzgündür.
