# -*- coding: utf-8 -*-
"""TEKLIF (olculmus deyil): her ders ucun vizual kimlik. Sehv/tekrar yoxlamasi build skriptlerindedir.
Format: id || ana yer (id:izah) || alt-sehnler (id:izah ; ...) || isiq || kamera qarisigi || esas esyalar || sekiller (movcud adlar, hd2:, kod:, +yeni) || cont(1=hekaye davami)"""
RAW = """
U1.d1 || kurs:Kursun qapısı, Bakı küçəsi, səhər || kafe:Kafenin çıxışı, vidalaşma ; çat:Axşam evdə telefon çatı || səhər, soyuq-mavi || açılış orta; qapıda yaxın; çat || çanta, telefon || bg_course_morning, bg_cafe_table, ilora_bye, ilora_talk, phone || 0
U1.d2 || foye:Qeydiyyat masası və ad kartları (kursun foyesi) || kurs:Sinif dairəsi, oturaq; party:Tanışlıq gecəsinin qapısı (axşam, qısa) || gün, parlaq || açılış yaxın (ad kartı); orta; geniş sinif || ad kartı, palto || bg_course_morning, lamir_talk, +name_badge, +coat || 0
U1.d3 || party:Tanışlıq gecəsi, ad soruşma || mətbəx:Büfe/çay masasında yaxın plan ; çat:Gecə çatı || axşam, isti || açılış geniş; orta cütlük; yaxın büfe || ad kartı, çay || bg_party_room, bg_kitchen_table, glasses_talk, cafeman_talk, tea_cup || 0
U1.d4 || kurs:Sinifdə cütlük işi: Necəsən? || mətbəx:Ev səhəri, qəhvə-çay; çat:Qısa mesaj || gün, neytral || açılış orta; yaxın; orta || qeyd vərəqi, fincan || bg_course_morning, ilora_talk, bun_talk, note_folded, tea_cup || 0
U1.d5 || kafe:Kafe masası, günorta, təşəkkür/xahiş || kassa:Kassada çay sifarişi; kurs:Kurs masasında kitab uzatma || günorta, isti-sarı || açılış orta; yaxın əşya; orta || çay, kitab, telefon || bg_cafe_table, bg_course_morning, cafeman_talk, tea_cup, phone, +book || 0
U1.d6 || küçə:Küçə kəsişməsi, buludlu, üzr istəmək || otel:Otel qəbulu; kafe:Yıxılan stəkan || buludlu, boz-mavi || açılış geniş; orta; yaxın || qələm, kitab, stəkan || +bg_street, hd2:16-Hotel.png, bg_cafe_table, curly_neutral, +pen || 0
U1.d7 || kafe:Səs-küylü kafe, axşam, başa düşmürəm || çat:Telefonda zəif səs; party:Qonaq sualı || axşam, narıncı || açılış yaxın (qulaq); orta; çat || telefon, menyu || bg_cafe_table, lamir_puzzled, phone || 0
U1.d8 || party:Bölmənin qapanış ziyafəti || mətbəx:Çay masası; foye:Qapıda vidalaşma || axşam→gecə || açılış geniş; orta; yaxın vidalaşma || çay, palto, ad kartı || bg_party_room, tessa_bye, ilora_talk, tea_cup || 0
U1.exam || kurs:İmtahan günü: səhər kurs || kafe:Günorta kafe; küçə:Axşam küçə; ofis:İş müsahibəsi || səhərdən axşama || hər sətir başqa plan || iş əşyaları, çay || bg_course_morning, bg_cafe_table, +bg_street, +bg_office || 0
U2.d1a || otel:Otel lobisi və lift (mərtəbə, otaq nömrəsi) || kafe:Sifariş sayı: 2 fincan; gym:Dolab nömrəsi || gün, daxili || açılış orta; lift paneli yaxın || açar, lift paneli || hd2:16-Hotel.png, bg_cafe_table, keys, +lift_panel || 0
U2.d1b || dayanacaq:Bakı avtobus dayanacağı, səhər || kassa:Bilet kassası; küçə:Avtobusda yer nömrəsi || səhər, soyuq || açılış geniş; orta; bilet yaxın || bilet, avtobus || hd2:17-Bus-stop.png, +ticket, +bus || 0
U2.d2 || kurs:Kurs masası, nömrə mübadiləsi (vizit kartı) || kafe:Yan masada telefon; çat:Nömrə çatı || gün || açılış yaxın (kart+telefon); orta || vizit kartı, telefon || bg_course_morning, business_card, phone, curly_talk || 0
U2.d2_2 || çat:Telefon: nömrəni yoxla, axşam evdə || kurs:Lövhədə nömrə; küçə:Küçədə zəng || axşam, mavi ekran işığı || çat və yaxın || telefon || phone, ilora_talk || 1
U2.d3a || kurs:Lövhə və əlifba kartları, səhər || qatar:Qatar bileti hərfləri; hava:Tablo || səhər || açılış orta; yaxın kart; geniş lövhə || əlifba kartı, bilet || bg_course_morning, hd2:18-Train.png, +alphabet_cards || 0
U2.d3b || hava:Hava limanı: qapılar və tablo (USA, GPS) || ofis:Parkinq və mühafizə (BMW); dayanacaq:Avtobus nişanı || parlaq gün || açılış geniş; orta; yaxın tablo || tablo, bilet || hd2:19-Airport.png, +door, glasses_talk || 0
U2.d3c || kassa:Bilet kassası və növbə (OK, HD, QR) || hava:Qeydiyyat; kurs:Qısa hərf oyunu || günorta || açılış yaxın (şüşə arxası); orta növbə || QR kart, bilet || +bg_cafe_counter, +ticket, bun_neutral, cafeman_neutral || 0
U2.d4 || otel:Gecə resepsiya, şəhər adını hərf-hərf || hava:Gec gələn qonaq; party:Kart masası || gecə, isti lampa || açılış yaxın; orta || pasport, açar || hd2:16-Hotel.png, bun_talk, keys, +passport || 0
U2.d4_2 || otel:Səhər lobi, hərf-hərf xahiş || foye:Qeydiyyat masası; kurs:Qısa mini söhbət || səhər, parlaq || açılış geniş; orta; yaxın || açar, çay || hd2:16-Hotel.png, bun_talk, lamir_talk, tea_cup || 1
U2.d5 || foye:Qeydiyyat masası: ad və soyad || kurs:Forma doldurma; çat:Ad yazma || gün || açılış yaxın (forma); orta || forma, ad kartı || bg_course_morning, glasses_talk, +name_badge || 0
U2.d5_2 || kurs:Müəllim masası: Mr./Ms. || ofis:Ofis qapısındakı lövhə; foye:Qonaq adı || günorta, rəsmi || açılış orta; yaxın lövhə || ad lövhəsi, qapı || bg_course_morning, glasses_neutral, +door, +name_badge || 0
U2.d6 || ofis:Ofis masası: e-poçt || otel:Qonaq e-poçtu; çat:Təsdiq məktubu || parlaq ofis işığı || açılış orta; yaxın ekran || laptop, zərf || +bg_office, bun_talk, envelope, phone || 0
U2.d6_2 || ofis:Gec işləmək: e-poçt ünvanı || otel:Biznes guşəsi; çat:Mesaj || axşam, lampa || açılış yaxın; orta || zərf, telefon || +bg_office, tessa_neutral, envelope || 1
U2.d7a || gym:Soyunma otağı, dolab nömrələri 11–20 || gym:Qəbul masası açarı; çat:Zal qrupu || daxili, kölgəli || açılış yaxın (dolab); orta || açar, su || +bg_gym, +locker_wall, keys, water_glass || 0
U2.d7a_2 || gym:Məşq zalı: matlar, çəkilər, yaş sualı || otaq:Dolab sırası; çat:Nömrə || parlaq || açılış geniş; orta || mat, çəki || +bg_gym, +dumbbell_rack, cafeman_talk || 1
U2.d7b || kafe:Ad günü kafe masası: şamlar (yaş) || gym:Qəbul masası; çat:Təbrik || axşam, isti || açılış orta; yaxın tort || tort, şam || bg_cafe_table, +cake, glasses_neutral || 0
U2.d8 || kurs:Dil kursuna qeydiyyat, səhər || foye:Forma masası; party:Tanışlıq || səhər || açılış geniş; orta; yaxın || telefon, zərf || bg_course_morning, bun_talk, phone, envelope || 0
U2.exam || hava:İmtahan günü: hava limanı → otel → zal || otel:Resepsiya; gym:Qəbul || gün→axşam || hər sətir başqa plan || bilet, açar || hd2:19-Airport.png, hd2:16-Hotel.png, +bg_gym || 0
U3.d1 || klub:Dil klubu, divar xəritəsi və bayraqlar, səhər || kafe:Klub kafesi; çat:Yeni üzv || səhər, soyuq-mavi || açılış geniş xəritə; orta; yaxın kart || açıqca, ad kartı || +bg_language_club, +map_club_wall, glasses_talk, +postcard || 0
U3.d1_2 || klub:Klub masası: açıqca və ad kartları, axşam || xəritə:Xəritə önündə iki nəfər || axşam, isti || açılış yaxın; orta || açıqca, telefon || +bg_language_club, glasses_talk, ilora_talk, +postcard || 1
U3.d2a || hostel:Hostel ümumi otağı, axşam, bayraq oyunu || klub:Divar xəritəsi; hava:Gəliş tablosu || axşam, isti || açılış orta; yaxın bayraq; geniş || bayraq nişanı, kürək çantası || hd2:16-Hotel.png, bun_talk, kod:flag_badges, backpack || 0
U3.d2a_2 || hava:Hava limanı gəliş zalı, gün || qatar:Qatar vağzalı; xəritə:Ölkələr xəritəsi || parlaq || açılış geniş; orta || çamadan, bilet || hd2:19-Airport.png, bun_talk, kod:CountryMap, +suitcase || 0
U3.d2b || xəritə:Ölkələr xəritəsi stendi (CountryMap) || hava:Çıxış qapısı; hostel:Yoldaş || günorta || açılış geniş xəritə; orta || bayraq, pin || kod:CountryMap, kod:flag_badges, pushpin, bun_talk || 0
U3.d3a || hostel:Hostel qəbulu, pasport || mətbəx:Ev masası; çat:Qısa mesaj || gün, daxili || açılış yaxın pasport; orta || pasport, qeyd || hd2:16-Hotel.png, +bg_hostel_reception, +passport, curly_talk || 0
U3.d3a_2 || klub:Millət kartları masası, axşam || hostel:Hostel qapısı; avtobus:Qısa yol || axşam || açılış orta; yaxın kart || kart, bayraq || +bg_language_club, glasses_talk, kod:flag_badges || 0
U3.d3b || hostel:Hostel yataq otağı və koridor, gecə || klub:Qrup şəkli; kurs:Qeyd || gecə, zəif lampa || açılış yaxın; orta || pasport, qeyd || hd2:15-Apartment.png, glasses_neutral, note_folded || 0
U3.d4 || qatar:Qatar vaqonu: Sən ... -dansan? || hostel:Hostel resepsiyası; xəritə:Marşrut xəritəsi || gün, pəncərə işığı || açılış geniş vaqon; orta || bilet, pasport || hd2:18-Train.png, bun_talk, kod:CountryMap || 0
U3.d4_2 || hostel:Hostel ümumi mətbəx, gecə söhbəti || qatar:Vağzal; çat:Mesaj || gecə, isti || açılış orta; yaxın || çay, bayraq || bg_kitchen_table, bun_talk, lamir_talk, tea_cup || 0
U3.d5a || çat:Videozəng: o haradandır? gec axşam || qatar:Vağzal; hostel:Resepsiya || axşam, mavi ekran || açılış çat; yaxın; orta || telefon, pasport || ilora_smile, glasses_neutral, phone || 0
U3.d5b || mətbəx:Hostel mətbəxi, bayraq maqnitləri || çat:Video; klub:Kart || səhər || açılış orta; yaxın || bayraq maqniti, telefon || bg_kitchen_table, ilora_listen, lamir_listen, kod:flag_badges || 0
U3.d5b_2 || klub:Klub: pasport və ad kartı, gün || hostel:Otaq yoldaşı; otaq:Rəf || gün || açılış yaxın; orta || pasport, ad kartı || +bg_language_club, glasses_talk, +passport || 0
U3.d6 || kafe:Klub yanı kafe: Harada yaşayırsan? || xəritə:Divar xəritəsi; kurs:Sinif || günorta || açılış orta; yaxın xəritə || xəritə, pin || bg_cafe_table, +map_club_wall, bun_talk, pushpin || 0
U3.d6_2 || dayanacaq:Tur avtobusu, Bakı || xəritə:Şəhər xəritəsi; kafe:Qısa dayanma || gün, açıq hava || açılış geniş; orta || bilet, xəritə || hd2:17-Bus-stop.png, +bus, kod:CountryMap, bun_talk || 0
U3.d7 || klub:Dil mübadiləsi masası: Dillər || çat:Mesaj || axşam || açılış orta; yaxın || kart, kitab || +bg_language_club, glasses_talk, kod:flag_badges || 0
U3.d7_2 || çat:Onlayn dil dərsi, zəng || klub:Masa; kafe:Qısa fasilə || axşam, mavi ekran || açılış çat; yaxın || laptop, qulaqlıq || ilora_talk, lamir_talk || 0
U3.d8 || party:Dil klubu gecəsi: bütün ölkələr || xəritə:Bayraq divarı; klub:Qrup şəkli || axşam, isti || açılış geniş; orta; yaxın || bayraq, şirniyyat || bg_party_room, kod:CountryMap, bun_talk, kod:flag_badges || 0
U3.exam || hostel:İmtahan: hostel qəbulu || klub:Klub; hava:Çıxış || gün→axşam || hər sətir başqa plan || pasport, bayraq || hd2:16-Hotel.png, +bg_language_club, kod:CountryMap || 0
U4.d1 || evqapı:Tessa evə gəlir, qapı və giriş || party:Qonaqlar; küçə:Qonşu qadın qapıda || gün, isti || açılış orta qapı; yaxın şəkil || açar, şəkil çərçivəsi || hd2:15-Apartment.png, tessa_neutral, +family_photos, hereket:17-Grandmother.png || 0
U4.d1_2 || mətbəx:Ev mətbəxində şəkil tanışlığı || kurs:Şəkil kartı; çat:Mesaj || səhər, parlaq || açılış orta; yaxın || albom səhifəsi, çay || bg_kitchen_table, +family_photos, tea_cup || 0
U4.d2a || albom:Telefon qalereyası: ailə şəkilləri, axşam || çat:Qrup çatı; kurs:Sinif || axşam, ekran işığı || açılış yaxın; çat || telefon || phone, +family_photos, lamir_talk || 0
U4.d2a_2 || kurs:Sinif divarında ailə şəkilləri || xəritə:Ailə ağacı; foye:Şəkil asmaq || gün || açılış geniş divar; orta || şəkil, pin || bg_course_morning, +family_photos, bun_talk, pushpin || 0
U4.d2b || otaq:Qonaq otağı: albom vərəqləmək || albom:Rəf şəkilləri; mətbəx:Çay || axşam, isti || açılış orta; yaxın || albom, çay || kod:DrawnScene_room, +family_photos, tessa_listen || 0
U4.d3 || mətbəx:his/her: soyuducuda şəkil, ev masası || otaq:Şəkil çərçivəsi; çat:Mesaj || səhər || açılış yaxın; orta || şəkil, maqnit || bg_kitchen_table, +family_photos, cafeman_talk || 0
U4.d3_2 || otaq:Divan və foto çərçivələri || mətbəx:Qapı yanı; çat:Mesaj || axşam, isti || açılış yaxın çərçivə; orta || çərçivə || kod:DrawnScene_room, +family_photos, tessa_talk || 0
U4.d4 || kurs:Bu sənin anandır? Kursda dost telefon şəkli || çat:Mesaj; kafe:Qısa görüş || gün || açılış orta; yaxın şəkil || telefon || bg_course_morning, bun_talk, tessa_neutral, phone || 0
U4.d4_2 || albom:Albom səhifələri: ana, ata, baba || çat:Mesaj; otaq:Divan || axşam, lampa || açılış yaxın albom; orta || albom || +family_photos, glasses_talk, tessa_neutral || 0
U4.d5 || küçə:Park yolu: qardaş, bacı, uşaq arabası || çat:Video; kurs:Qısa || gün, açıq hava || açılış geniş; orta || arabası, top || +bg_street, glasses_talk, ilora_talk, hereket:18-Grandfather-boy.png || 0
U4.d5_2 || kafe:Kafe: qardaş/bacı sualı, günorta || çat:Mesaj; kurs:Sinif || günorta || açılış orta; yaxın || telefon, fincan || bg_cafe_table, glasses_talk, tessa_neutral || 0
U4.d6 || party:Ad günü: Neçə yaşındadır? tort və şamlar || kafe:Qonaq masası; kurs:Dərs || axşam, isti || açılış geniş; yaxın tort || tort, şam || bg_party_room, +cake, +grandpa, +family_photos || 0
U4.d6_2 || mətbəx:Babanın ad günü evdə: tort mətbəx masasında || party:Qonaqlar; çat:Təbrik || axşam→gecə || açılış yaxın tort; orta || tort, şam || bg_kitchen_table, +cake, bun_talk || 1
U4.d7 || ofis:Peşə: iş yeri (ofis, iş əşyaları) || albom:Şəkil; mətbəx:Ev || parlaq gün || açılış orta; yaxın əşya || iş əşyaları || +bg_office, +job_items, bun_talk, tessa_listen || 0
U4.d7_2 || kafe:Peşə söhbəti: kafe, ofisiant və müəllim || kurs:Qısa; çat:Mesaj || günorta || açılış orta; yaxın || iş əşyası || bg_cafe_table, tessa_neutral, cafeman_talk || 0
U4.d8 || otaq:Ailə söhbəti: video zəng və qonaq otağı || albom:Şəkil; party:Qonaq || axşam, isti || açılış orta; çat; yaxın || telefon, albom || kod:DrawnScene_room, +family_photos, bun_talk, tessa_neutral || 0
U4.exam || evqapı:İmtahan: qonaqlıq, qapıdan otağa || albom:Albom; küçə:Görüş || gün→axşam || hər sətir başqa plan || şəkil, açar || hd2:15-Apartment.png, +family_photos, +bg_street || 0
U5.d1 || masa:Masanın üstü: açar, çanta, qələm (Bu nədir?), yaxın || mətbəx:Ev masası; çat:Mesaj || gün, yaxın işıq || açılış yaxın; orta || açar, çanta, qələm || kod:DrawnScene_table, keys, backpack, +pen, tessa_talk || 0
U5.d1_2 || rəf:Kitab və əşya rəfi || masa:Masa; otaq:Otaq || gün || açılış yaxın rəf; orta || kitab, qələm || kod:DrawnScene_shelf, +book, ilora_talk || 0
U5.d2 || kafe:Kafe masasında itmiş əşya: çətir, stəkan, noutbuk || masa:Yaxın əşya; çat:Mesaj || günorta || açılış orta; yaxın əşya || çətir, stəkan, noutbuk || bg_cafe_table, umbrella, tea_cup, +laptop || 0
U5.d3 || otaq:İloranın otağı: Telefonum haradadır? || kafe:Qısa; çat:Mesaj || axşam, lampa || açılış orta; yaxın stul altı || telefon, stul || kod:DrawnScene_room, ilora_think, phone || 0
U5.d3_2 || mətbəx:Mətbəx variantı: yerləşdirmə, çanta || otaq:Otaq; çat:Mesaj || səhər || açılış orta; yaxın || çanta, qutu || bg_kitchen_table, ilora_think, backpack, +box || 1
U5.d4 || evqapı:Giriş dəhlizi: Açarlarım haradadır? ayaqqabı, çanta || otaq:Otaq; çat:Mesaj || səhər tələsik || açılış orta; yaxın açar || açar, ayaqqabı || hd2:15-Apartment.png, keys, backpack, +shoes || 0
U5.d4_2 || otaq:Yataq otağı variantı: açar axtarışı || çat:Mesaj; evqapı:Qapı || axşam || açılış orta; yaxın || açar, çanta || kod:DrawnScene_room, ilora_think, lamir_talk, backpack || 0
U5.d5 || rəf:Mağaza/ev rəfi: Hansı rəngdədir? || kafe:Kafe; çat:Şəkil || gün || açılış yaxın rəf; orta || çanta, çətir, fincan || kod:DrawnScene_shelf, backpack, umbrella, glasses_talk || 0
U5.d5_2 || kafe:Kafe: rəng sualı, günorta || rəf:Rəf; çat:Şəkil || günorta || açılış orta; yaxın || çətir, çanta || bg_cafe_table, umbrella, tessa_talk || 0
U5.d6 || kurs:Kurs masası: Bir qələm olar? qələm, kitab, şarj || kafe:Kafe; çat:Mesaj || səhər || açılış orta; yaxın || qələm, kitab, şarj || bg_course_morning, +pen, +book, +charger, tessa_listen || 0
U5.d7 || xəritə:Şəhər xəritəsi, yağış: Çətirin məndədir! || küçə:Yağışlı küçə; çat:Zəng || yağışlı, boz || açılış geniş xəritə; orta || çətir, xəritə || +map_city, umbrella, tessa_talk || 0
U5.d8 || kafe:Bölmə sonu: kafe və qayıdış || kurs:Kurs; rəf:Rəf; otaq:Otaq || günorta→axşam || hər sətir başqa plan || çanta, çətir || bg_cafe_table, kod:DrawnScene_shelf, kod:DrawnScene_room, bg_course_morning || 0
U5.exam || ofis:İtmiş əşyalar masası || otaq:Otaq; rəf:Rəf; masa:Masa || gün || hər sətir başqa plan || telefon, kitab || +bg_office, kod:DrawnScene_room, phone, notebook || 0
U6.d1 || mətbəx:Ev mətbəxi səhər: Çay, yoxsa qəhvə? || evqapı:Qapıda qonaq; çat:Mesaj || səhər, isti || açılış orta; yaxın qəhvə || çay, qəhvə || bg_kitchen_table, tea_cup, coffee_black, tessa_talk || 0
U6.d2 || otaq:Qonaq otağı divanı: qəhvə sevirəm, axşam || mətbəx:Qəhvə qabı; kassa:Qəhvə alma || axşam, isti || açılış orta; yaxın || qəhvə qabı || kod:DrawnScene_room, coffee_black, +coffee_pot, bun_talk || 0
U6.d3 || bazar:Bazar: meyvə və sifariş, günorta || kafe:Kafe; çat:Mesaj || gün, açıq hava || açılış geniş; orta; yaxın meyvə || meyvə, qutu || +bg_market, +fruit_set, tessa_talk || 0
U6.d4 || mətbəx:Soyuducu işığı, gec axşam: Acmışam || qatar:Səfər; kafe:Qısa || gecə, soyuducu işığı || açılış yaxın; orta || su, pendir, boşqab || bg_kitchen_table, water_glass, cheese, +plate || 0
U6.d5 || kafe:Kafedə sifariş: kassa və masa || mətbəx:Qısa; çat:Mesaj || günorta || açılış orta; yaxın menyu || sendviç, salat || +bg_cafe_counter, bg_cafe_table, glasses_talk, +sandwich || 0
U6.d6 || mətbəx:Nənənin mətbəxi: Çox dadlıdır! nahar masası || party:Ailə masası; çat:Foto || günorta, isti-sarı || açılış orta; yaxın şorba || şorba, tort || bg_kitchen_table, +grandma, +soup_bowl, tessa_thanks || 0
U6.d7 || çat:Ən sevdiyin yemək: çat və yemək şəkilləri || kafe:Kafe; mətbəx:Mətbəx || axşam || açılış çat; yaxın şəkil || telefon, yemək foto || ilora_talk, lamir_talk, phone, +food_photos || 0
U6.d8 || kafe:Bölmə sonu: kafe və kassa || bazar:Bazar; mətbəx:Ev || axşam || hər sətir başqa plan || qəhvə, çay, sendviç || +bg_cafe_counter, tessa_talk, bun_talk, coffee_black || 0
U6.exam || ofis:Nahar fasiləsi: ofis mətbəxi, kofe, tort || kafe:Kafe; bazar:Bazar; mətbəx:Ev || gün || hər sətir başqa plan || qəhvə, tort || +bg_office, +bg_cafe_counter, coffee_black, +cake || 0
"""
def parse():
    out = {}
    order = []
    for line in RAW.strip().splitlines():
        f = [x.strip() for x in line.split('||')]
        k, main, subs, light, cam, props, art, cont = f
        mid, mdesc = main.split(':', 1)
        sl = []
        for s in subs.split(';'):
            s = s.strip()
            if s:
                a, b = s.split(':', 1); sl.append((a.strip(), b.strip()))
        out[k] = dict(main=(mid, mdesc), subs=sl, light=light, cam=cam, props=props,
                      art=[a.strip() for a in art.split(',') if a.strip()], cont=cont == '1')
        order.append(k)
    return out, order
