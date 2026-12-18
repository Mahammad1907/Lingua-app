### 5-1  [B medium]
card: b5_d1_p2 (POOL main)   file: src/data/unit5/pools.ts:21
quote: "{G} oğlunun məktəb çantasını açır. {G}, {B} və {F} içindəkilərə baxır."
conflicts with: canon (İlora: likes tea/coffee/bananas; no child ever mentioned in Bölmə 1-4; only Lamir has a daughter) and the REVIEW "{B} qızının məktəb çantasını açır."
why illogical (learner's view): İlora suddenly has a son nobody has ever mentioned (a round-3 fix replaced "kiçik qardaşının" by "oğlunun"; full1-6 contain no other mention of a son of İlora).
fix: "{G} köhnə məktəb çantasını açır. {G}, {B} və {F} içindəkilərə baxır." (no new family fact)   needs new audio: no
seen before: yes (3-5-12) but the applied fix created a NEW fact = NEW

### 5-2  [C small]
card: u5d8_c09 (main)   file: src/data/unit5/lesson8.ts:213 (context :170 u5d8_c06, u5d8_c07 main)
quote: "{G} {B:abl} şarj cihazı istəyir. {B:gen} şarj cihazı yoxdur." (dialog0.from=G "Can I have a charger, please?", gap.speaker=B)
conflicts with: u5d8_c06 (main) "Where's {NE:B}? — He's at work." and u5d8_c07 (main) "{B} işdən sənə yazır"
why illogical (learner's view): In the same lesson (same day) Lamir is at work, yet here İlora asks him face to face for a charger. Result of the round-2 role swap in 5-1.
fix: prompt "{G} {B:abl} zəng edib şarj cihazı istəyir…" is not possible (audio is a dialog) -> simplest: swap the people: "{B} {G:abl} şarj cihazı istəyir. {G:gen} şarj cihazı yoxdur." (from=B, gap.speaker=G); or change u5d8_c06/c07 so Lamir is not "at work".   needs new audio: yes (speaker voices swap)
seen before: no (side effect of fixed 5-1 swap) = NEW

### 5-3  [C small]
card: u5d6_c10 (main) with u5d6_c04 (main) and u5d6_c01 intro   file: src/data/unit5/lesson6.ts:161 (c04 :74)
quote: c10 "Dərsdə {G} səndən dəftər istəyir. Sənin masanda ehtiyat iki dəftər var." / c04 "Dərs başlayır, çantan evdə qalıb. {F} yanında oturub. {F:abl} Can I have ilə bir şey istə: qələm, dəftər və ya kitab." / intro "Sənin qələmin yoxdur"
conflicts with: u5d6_c04
why illogical (learner's view): In c04 I have nothing with me (bag at home) and must borrow even a notebook; in c10 the same evening I have two spare notebooks on my desk.
fix: c10: ask for another object from the same category as the learner has, or change c04 prompt to "Dərs başlayır, qələmin yoxdur" and the choices to "pen / pencil..." (only pen); keep c10 notebooks.   needs new audio: no (c10 audio "Can I have a notebook, please?" stays)
seen before: yes (2-5-3, 3-5-8: "fixed" by adding "ehtiyat" but the contradiction with c04 is still in the data) = residue

### 5-4  [C small]
card: u5d5_c01 (intro) vs u5d4_c01 (intro)   file: src/data/unit5/lesson5.ts:75 ; lesson4.ts:56
quote: d4 "Həmin səhər. {F} artıq gedib, indi yalnız mesaj yazır." / d5 "Günortadan sonra dil kafesindəsiniz, {F} də gəlib."
conflicts with: each other
why illogical (learner's view): "Tessa has already gone, only messages" in the morning; the same day after noon she is sitting in the café with us (and in the evening lesson 6 too) with no word that she came back.
fix: d4 intro: "{F} artıq {G:gen} evindən çıxıb, indi yalnız mesaj yazır." (she left the flat, not the town) ; d5: "{F} də qayıdıb"   needs new audio: no
seen before: no

### 5-5  [C small]
card: u5d7_c05 (main) vs u5d7_c07 (main), intro u5d7_c01   file: src/data/unit5/lesson7.ts:112, 144, 72
quote: intro "Axşamdır, dil kafesində dərs bitib." ; c05 "Axşam evdəsən. {G} sənə yazır." ; c07 "Sən işdəsən. {F} sənə yazır." (F: "Hi! I'm at the cafe.")
conflicts with: each other
why illogical (learner's view): The same evening right after class I am at home in one task and at work in the next.
fix: c07 prompt "Sabah səhər işdəsən." or "Səhərdir, sən işdəsən." (as the REVIEW does)   needs new audio: no
seen before: no
