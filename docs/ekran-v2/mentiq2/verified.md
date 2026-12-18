# Verified findings (adversarial pass)

Severity final: A = main path clear contradiction; B = noticeable or review/pool only; C = small. Group R21 = prompt dictates the answer content (pedagogy class). Line refs are src/data/... in the unit folders.

| id | verdict | old-audit id or new | severity (final) | group | one-line reason |
|---|---|---|---|---|---|
| 1-1 | confirmed | A1 | A | - | unit1.ts:166-170 people0 label Ofisiant gets the tea/water; owner-confirmed in old audit (A1) |
| 1-2 | partial | B-list (d6_c13) | B | - | lesson6.ts:155 "adını bilmirsən" vs screens/unit1.ts:225; may be another café (old audit says so) - only the Ali name reuse is extra |
| 1-3 | partial | new | C | - | lesson3.ts:159/lesson5.ts:112,124 "Qonşu qız" (G) vs "Qonşu oğlan" (B); "one neighbour = Nora" owner note (unit1.ts:210) covers only d4 cards; cross-lesson neighbours are not stated to be one person |
| 1-4 | partial | new | C | - | pools.ts:41,43 + lesson6.ts:155 reuse the name Ali for unrelated strangers; no card says they are the same person |
| 1-5 | partial | new | C | - | lesson5.ts:105 gap.speaker G voices "You're ___" while the neighbour thanked; speaker mapping ambiguous, minor |
| 1-6 | confirmed | new | C | - | lesson1Design.ts:192 face-to-face leave but a write card without message channel (rule 6) |
| 1-7 | confirmed | new | C | - | screens/unit1.ts:225-226 + S3Talk.tsx:273-274 role card titled "Ofisiant" shows "Dərsə tələsirsən" |
| 1-8 | refuted | new | C | - | lesson8.ts:147 is a REVIEW (deliberately another situation); "yenə" fits ("Ertəsi gün" is review framing) |
| 1-9 | refuted | new | C | - | screens/unit1.ts:86,105 never says İlora hosts; only "qeyd yazıb" - no ownership conflict with lesson8.ts:175 |
| 1-10 | confirmed | B-list (d6_c09) | B | - | lesson6.ts:111-112 partner "Otelin resepsiyası" but prompt = helper girl; old audit B |
| 1-11 | partial | new | C | - | lesson3.ts:121 "tanış oğlan" asks name; "tanış" can mean someone just met - weak |
| 1-12 | partial | new | C | - | lesson8.ts:41 "Nice to meet you!" without intro in scene; natural English, only d3 note says after names |
| 2-1 | confirmed | A10 | B | - | lesson2.ts:237,242 "çox sürətli deyildi" vs answer "More slowly"; REVIEW only (old audit rated A) |
| 2-2 | confirmed | B-list (u2d6_c05R) | B | - | lesson6.ts:84 REVIEW partner "OK, bye!" then asks email; review only |
| 2-3 | confirmed | C-list (u2d4_c07) | C | - | lesson4.ts:56,62 "çatda ... yazdı" but chat line is 🎤 |
| 2-4 | confirmed | C-list (u2d2_c13R) | C | - | lesson2.ts:203 reply 050 321 45 67 = learner's own (line 12,70); :215 reply 055 742 18 90 vs model check rule line 12 |
| 2-5 | confirmed | new | B | - | lesson2.ts:184,191 REVIEW says number correct but it is 055 219 03 88, not learner's 050 321 45 67 (line 179 main uses own number) |
| 2-6 | confirmed | new | B | - | lesson7a.ts:222 (17), :242 (18), lesson7b.ts:148 (32), exam.ts:114 (14): "sənin dolabın" changes in adjacent cards |
| 2-7 | confirmed | new | B | - | lesson5.ts:196 new teacher Hasanova vs :214 new teacher Abbasova (same lesson); also Aliyeva exam.ts:94, Guliyev/Aliyev manager :204/:219 |
| 2-8 | confirmed | new | C | - | lesson6.ts:10 MY="K-B" (the boy's, :221) vs paris5 (the girl's, :229) as learner's model answer |
| 2-9 | confirmed | new | C | - | lesson4.ts:166 learner = hotel guest vs :154 learner = receptionist |
| 2-10 | partial | new | C | - | lesson8.ts:47 REVIEW "iş yoldaşı" at course party; plausible guest, weak |
| 2-11 | refuted | new | C | - | lesson7b.ts:98-110,174; lesson8.ts:212: partners labelled "Yeni tanış"/"Kursda"; G/B are anonymous voice slots in Bölmə 2 (find2 note) - different people |
| 2-12 | confirmed | new | C | - | lesson4.ts:208-210 hint about "ey" and "i" but H-A-S-A-N-O-V has no E |
| 2-13 | partial | new | C | - | lesson4.ts:9 askSpell accepts "How do you spell it?" (taught in same lesson); prompt "nəzakətlə" - minor |
| 2-14 | confirmed | new | C | - | poolBuild.ts:22 default wrong-option feedback "Bu cavab vəziyyətə uyğun gəlmir." for every {} (b2 pools use {}) |
| 2-15 | refuted | new | C | - | lesson6.ts:184 asking spelling of an email handle "paris" is natural; spelled answer follows |
| 3-1 | confirmed | new | B | - | lesson5a.ts:86 man from Turkey vs :104 man from Georgia in the same call (:40 says one man) |
| 3-2 | partial | new | C | - | lesson5a.ts:133 woman Germany vs lesson5b.ts:223 "qızın rəfiqəsi" France; 5b card does not say it is the same woman |
| 3-3 | refuted | new | C | - | lesson5a.ts:104 voice card: prompt states what İlora asks; reply "Really? Thanks!" fits information given |
| 3-4 | partial | new | C | - | lesson6.ts:220 prompt neutral; shared.ts:26 FROM_LIVE has optional "but" so "I'm from Azerbaijan. I live in Baku." passes; only the model sample shows "but" |
| 3-5 | confirmed | new | B | - | lesson3a.ts:93,207 + lesson3b.ts:125 "Millətini yaz." but answer is the nationality heard in audio |
| 3-6 | partial | new | C | - | lesson1.ts:74,85,93 "Sən Tbilisidənsən/Londondansan" stated in prompt; only lesson2b.ts:108,118 and a few more say "rol oyunu" |
| 3-7 | confirmed | C-list (yad adam pasport) | C | - | lesson4.ts:66 Georgia-flag bag; :129 passenger reads passport |
| 3-8 | confirmed | B-list (u3d4_c15R) partly | C | - | lesson1.ts:75,239 and lesson4.ts:121 "İş yoldaşı" asks nationality/origin |
| 3-9 | refuted | new | C | - | lesson6.ts:70 guide asking each in turn: "And you?" is natural |
| 3-10 | partial | new | C | - | lesson1.ts:116 Anna from Berlin vs lesson3b.ts:239 SMITH ANNA USA; different people, common name |
| 3-11 | confirmed | C-list ("Say that slowly" də düzdür) | C | - | lesson1.ts:280 option slowly is valid English |
| 4-1 | confirmed | new | A | - | lesson5.ts:161 "Bacın yoxdur" vs lesson3.ts:116 sister Nigar (learner's) and :111/:117 uydurma marker used elsewhere |
| 4-2 | confirmed | new | B | - | lesson5.ts:166 REVIEW, pools.ts:85,89 "qardaşın yoxdur" vs learner's brother Elvin (lesson3.ts:63-64) |
| 4-3 | confirmed | new | B | - | exam.ts:106,125 sister Lina student vs lesson8.ts:39-41,232 doctor |
| 4-4 | confirmed | C-list (qohum adları dəyişir) | B | - | lesson3.ts:116 Nigar vs lesson8.ts:39,103 Lina; Elvin/Kamal (lesson8.ts:111,115; lesson4.ts:271) |
| 4-5 | confirmed | C-list (qohum adları) | C | - | lesson3.ts:112 Leyla, lesson8.ts:215 Aysu, exam.ts:181 Lala |
| 4-6 | confirmed | new | B | - | exam.ts:146 "He's sixty" vs lesson6.ts:230 "fifty-five" (Tessa's father) |
| 4-7 | confirmed | C-list partly (Tessanın qardaşı 34) | B | - | exam.ts:157 brother 34 doctor vs lesson6.ts:128 brother "Twenty!" |
| 4-8 | confirmed | new | B | - | lesson2b.ts:114 Baku vs :121 Paris (REVIEW) |
| 4-9 | confirmed | new | B | - | lesson3.ts:250 REVIEW "This is my husband." from B (male voice) |
| 4-10 | confirmed | new | B | - | pools.ts:96 G "I don't have a sister." vs lesson5.ts:68 G "I have a sister." |
| 4-11 | confirmed | new | B | - | pools.ts:96 and exam.ts:190 B "I don't have a brother." vs lesson2a.ts:156 B "This is my brother." |
| 4-12 | confirmed | A11 | A | - | lesson5.ts:230 asks "oğlu varmı?" after c03 son Leo (lesson5.ts:45); old audit A11 |
| 4-13 | confirmed | new | B | - | lesson5.ts:178 asks if Tessa has a brother; shown 3 times earlier (lesson3.ts:257) |
| 4-14 | confirmed | new | B | - | lesson1.ts:213 "hamı bir-birini tanıyır" but rows ask names / Nice to meet you |
| 4-15 | confirmed | new | C | - | lesson4.ts:114-116 prompt says Tessa asks, rows from F/G/B; "Is she Turkish?" no referent |
| 4-16 | confirmed | new | C | - | lesson4.ts:21 hard-coded explain "o, mənim qardaşımdır" shown for grandmother REVIEW (:260) |
| 4-17 | confirmed | new | C | hint | lesson3.ts:72 hint "kişi sözünü seç" gives the His answer |
| 4-18 | confirmed | new | C | - | lesson7.ts:235 no man/woman shown, thread only 👋 |
| 4-19 | confirmed | new | C | - | lesson6.ts:215-216 sister sixteen vs lesson6.ts:193 example/pools "twenty" |
| 4-20 | partial | new | C | - | exam.ts:98 match rows with fixed answers (son no, wife yes); learner family undefined in a Q&A match |
| 4-21 | confirmed | new | C | - | regrouped.ts:40 "son səhifələrini" vs lesson2b.ts:196,255 "ikinci səhifə" |
| 4-22 | confirmed | new | C | - | lesson3.ts:63 learner brother Elvin vs lesson3.ts:257 Tessa brother Elvin |
| 4-23 | confirmed | new | C | - | lesson5 c11 / lesson8 c06,c11 / exam.ts:188-190 prompt names Tessa, rows from F/G/B |
| 5-1 | confirmed | A6 | A | - | lesson8.ts:213-214 F has no charger vs lesson6.ts:175 F "I have a charger. Here you go." |
| 5-2 | confirmed | A7 | B | - | lesson8.ts:207 REVIEW B has charger vs lesson6.ts:144 B phone dying (REVIEW only) |
| 5-3 | confirmed | new | B | - | lesson6.ts:75 "çantan evdə qalıb" and intro :59 "qələmin yoxdur" vs :162 "iki dəftərin var" |
| 5-4 | confirmed | new | B | - | lesson5.ts:300 İlora cup blue vs lesson8.ts:151 red; B cup red (lesson5.ts:166) vs white (lesson8.ts:160) |
| 5-5 | confirmed | new | B | - | learner bag red (lesson5.ts:208 REVIEW), blue (:339 REVIEW), black (lesson8.ts:236 main, exam) |
| 5-6 | confirmed | B-list (u5d6_c11R) | B | - | lesson6.ts:180-182 REVIEW İlora white bag vs F white bag lesson5.ts:137 |
| 5-7 | confirmed | B-list (u5d4_c08) | B | - | lesson4.ts:167 "Dünən F sənin evində" vs intro :56 "Həmin səhər. F artıq gedib" |
| 5-8 | confirmed | B-list (u5d2_c03) | B | - | lesson2.ts:77 Tessa clears café tables |
| 5-9 | confirmed | new | B | - | pools.ts:178 phone red vs exam.ts:111 phone blue |
| 5-10 | partial | B-list (b5_d8_p3) partly | C | - | pools.ts:178 Tessa asks about a white phone (hers is white, lesson5.ts:176); the p4 black-phone guess is not contradictory |
| 5-11 | partial | new | C | - | lesson8.ts:172 "He's at work" vs :236 gym photo; different times possible |
| 5-12 | refuted | new | C | - | lesson2.ts REVIEW/exam.ts:45 are separate scenes; notebook of İlora not contradicted in main |
| 5-13 | confirmed | new | C | - | lesson1.ts:167-168 friends "tanış olur" + I'm Tom (G voice) |
| 5-14 | partial | new | C | - | lesson2.ts:193-195 "I'm Tom" row is from "other" (a stranger), friends meet again |
| 5-15 | partial | new | C | - | lesson5.ts:187-190 "daha bir çətir" - asks again after c07 told red; repeat-ish only |
| 5-16 | confirmed | C-list ("It's my table") | C | - | lesson3.ts:71-76 B says "It's my table." in a café |
| 5-17 | confirmed | C-list (qırmızı çətir) | C | - | lesson8.ts:118-121 learner umbrella red vs İlora umbrella red lesson5.ts:157 |
| 5-18 | partial | new | C | R21 | lesson2.ts c12 "Soruş: bu sənin noutbukundur?" dictates content; c08/c09 are gap/short drills where the answer is taught form - only c12 fits R21 |
| 6-1 | confirmed | A5 | B | - | pools.ts:103 Tessa likes bananas vs lesson3.ts:125 F "No, I don't." (pool only; old audit A) |
| 6-2 | confirmed | A12 | B | - | pools.ts:183 B no salad vs lesson5.ts:144 B orders salad (pool) |
| 6-3 | confirmed | A12 | B | - | pools.ts:183 G no coffee (REVIEW) vs lesson2.ts:132 G "Me too!" to coffee |
| 6-4 | confirmed | new | B | - | lesson2.ts:62 REVIEW B "I like juice" vs pools.ts:78 REVIEW B "I don't like juice" |
| 6-5 | partial | new | C | - | pools.ts:72 F juice vs lesson2.ts:132 F refuses juice; separate breakfast (pool) |
| 6-6 | confirmed | B-list (u6d6_c07) | B | - | lesson6.ts:120 plov vs :44 "şorba və tort" |
| 6-7 | confirmed | C-list (No thanks. I like milk) | C | - | lesson2.ts:89 sample "No, thanks. I like milk." |
| 6-8 | confirmed | new | C | - | lesson1.ts:149 host İlora asks guest "Can I have a cup, please?" |
| 6-9 | confirmed | new | B | R21 | lesson1.ts:186,192 "Sən şirə/su istəyirsən"; pools.ts:38,40 |
| 6-10 | confirmed | new | B | R21 | lesson3.ts:169,178 "Sən alma/banan istəyirsən" |
| 6-11 | confirmed | new | B | R21 | lesson4.ts:215,225; pools.ts:129 "Sən su/pendir istəyirsən" |
| 6-12 | confirmed | new | B | R21 | lesson5.ts:79,87,193,201 "Sən sendviç/qəhvə/salat istəyirsən" |
| 6-13 | confirmed | new | B | R21 | lesson8.ts:83,92,124,134; exam.ts:46 |
| 6-14 | partial | B-list partly (u6d3_c10R/c11R) | C | - | lesson3.ts match rows are generic Q&A pairs, tastes flip only in review; main path consistent |
| 6-15 | confirmed | new | C | - | pools.ts:61 "Şəkər sevmirəm" vs lesson2.ts REVIEW "Sən şəkər sevirsən" |
| 6-16 | confirmed | new | B | - | pools.ts:225-226 pool REVIEW pizza "No, I don't" / favourite cake vs lesson7.ts:158,160,183 pizza |
| 6-17 | confirmed | new | C | - | pools.ts:238 B "Me too! 🍵" vs lesson7.ts:138 B coffee |
| 6-18 | confirmed | new | C | - | lesson7.ts:184 B "Cake!" vs lesson8.ts:263 B "Soup!" |
| 6-19 | confirmed | B-list (u6d2_c10) | C | R21 | lesson2.ts:161-163 prompt dictates "Sən şirə sevirsən"; juice already bought |
| 6-20 | confirmed | B-list (u6d4_c08) | B | - | lesson4.ts:183 café vs home lesson; screens/unit6.ts:70 Ofisiant |
| 6-21 | confirmed | new | C | hint | lesson1.ts:86 hint contains "Yes, I do."; lesson3 / lesson4 hints name don't / am |
| 6-22 | refuted | new | C | - | exam.ts:46 no fact says Tessa is not in the office |
| 6-23 | confirmed | new | C | - | lesson6.ts:174-175 REVIEW restaurant guest B offers soup |
| 6-24 | refuted | new | C | - | lesson7.ts:129 F said pizza in group; here she answers her own question in a new chat - consistent |
| 6-25 | confirmed | new | C | - | pools.ts:65 B "qəhvə hazırlayır" asks "Coffee or juice?" |

## Refuted, with reason

- 1-8: lesson8.ts:147 is a REVIEW (deliberately another situation); "yenə" fits ("Ertəsi gün" is review framing)
- 1-9: screens/unit1.ts:86,105 never says İlora hosts; only "qeyd yazıb" - no ownership conflict with lesson8.ts:175
- 2-11: lesson7b.ts:98-110,174; lesson8.ts:212: partners labelled "Yeni tanış"/"Kursda"; G/B are anonymous voice slots in Bölmə 2 (find2 note) - different people
- 2-15: lesson6.ts:184 asking spelling of an email handle "paris" is natural; spelled answer follows
- 3-3: lesson5a.ts:104 voice card: prompt states what İlora asks; reply "Really? Thanks!" fits information given
- 3-9: lesson6.ts:70 guide asking each in turn: "And you?" is natural
- 5-12: lesson2.ts REVIEW/exam.ts:45 are separate scenes; notebook of İlora not contradicted in main
- 6-22: exam.ts:46 no fact says Tessa is not in the office
- 6-24: lesson7.ts:129 F said pizza in group; here she answers her own question in a new chat - consistent

## Counts
confirmed 75, partial 20, refuted 9, new (not in old audit, not refuted) 65; total 104