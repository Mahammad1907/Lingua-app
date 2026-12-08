// Bölmə 5 — repeat pool (docs/BIRTALK.md §2 ⚠ pool; docs/BOLME_5_XERITESI.md §3). 3–4 extra tasks per map lesson, on its
// last part: the same skill in another situation. They come in the daily review and the skill check, never inside the
// lesson, and never teach a new word (check-taught). Checked by check-pools.
import type { TaskWithReview } from '../designLessonTypes';
import { choiceTask, matchTask, task } from '../poolBuild';
import { ex } from '../unit1/build';

export const unit5Pools: Record<string, TaskWithReview[]> = {
  // Dərs 1 — What's this? · It's a pen. · It's an umbrella. · bag · key · book · cup. Vəziyyətlər: mağaza vitrini; məktəb çantası; {B}-nin otağı.
  a1_en_b5_d1_2: [
    task('b5_d1_p1',
      choiceTask('Cavabı seç', 'umbrella “a” səsi ilə başlayır: an umbrella.', 'Mağaza vitrinində çətir var. Dostun səninlə ingiliscə məşq edir: “What\'s this?”\nNə cavab verirsən?', ["It's a umbrella.", "It's an umbrella.", "It's umbrella."], "It's an umbrella.",
        { "It's a umbrella.": 'umbrella “a” səsi ilə başlayır: an gəlir.', "It's umbrella.": 'Əşyadan əvvəl an lazımdır.' }, ex("It's an umbrella.", 'umbrella “a” səsi ilə başlayır, ona görə an gəlir.', "It's an umbrella. — düzdür; It's a umbrella. — olmur.", "What's this? — It's an umbrella."), { hint: 'Əşyanın adının ilk səsini de, sonra a və an-dan birini seç.' }),
      choiceTask('Cavabı seç', 'cup k səsi ilə başlayır: a cup.', 'Mağaza vitrinində fincan var. Dostun səninlə ingiliscə məşq edir: “What\'s this?”\nNə cavab verirsən?', ["It's an cup.", "It's cup.", "It's a cup."], "It's a cup.",
        { "It's an cup.": 'cup k səsi ilə başlayır: a gəlir.', "It's cup.": 'Əşyadan əvvəl a lazımdır.' }, ex("It's a cup.", 'cup k səsi ilə başlayır, ona görə a gəlir.', "It's a cup. — düzdür; It's an cup. — olmur.", "What's this? — It's a cup."), { hint: 'Əşyanın adının ilk səsini de, sonra a və an-dan birini seç.' })),
    task('b5_d1_p2',
      matchTask('Kim nə dedi?', 'Hər cümlədə başqa əşya və ya sual var.', [{ en: "It's a book.", az: 'Bu kitabdır.', from: 'G' }, { en: "It's a pen.", az: 'Bu qələmdir.', from: 'B' }, { en: "What's this?", az: 'Bu nədir?', from: 'F' }], ['Bu kimdir?'],
        'Hər cümlə başqa əşyanı deyir və ya soruşur.', "It's a book. — kitab; It's a pen. — qələm; What's this? — sual.", "What's this? — It's a book.", '{G} kiçik qardaşının məktəb çantasını açır. {G}, {B} və {F} içindəkilərə baxır.\nHər cümləyə mənasını qoş.'),
      matchTask('Kim nə dedi?', 'Hər cümlədə başqa əşya var.', [{ en: "It's a key.", az: 'Bu açardır.', from: 'B' }, { en: "It's an umbrella.", az: 'Bu çətirdir.', from: 'G' }, { en: "It's a bag.", az: 'Bu çantadır.', from: 'F' }], ['Bu kitabdır.'],
        'Hər cümlə başqa əşyanı deyir.', "It's a key. — açar; It's an umbrella. — çətir; It's a bag. — çanta.", "What's this? — It's a bag.", '{B} bacısının məktəb çantasını açır. {G}, {B} və {F} içindəkiləri göstərir.\nHər cümləyə mənasını qoş.')),
    task('b5_d1_p3',
      choiceTask('Nə soruşursan?', 'What’s this? — əşyanın nə olduğunu soruşur.', '{B:gen} otağında, masada tanımadığın bir əşya var.\n{B:abl} nə soruşursan?', ["What's this?", 'What this?', "Who's this?"], "What's this?",
        { 'What this?': 'Sualda is lazımdır: What’s this?', "Who's this?": 'Who’s this? adamı soruşur, əşyanı yox.' }, ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a book."), { hint: 'Düşün: soruşduğun şey adam deyil, əşyadır.' }),
      choiceTask('Nə soruşursan?', 'What’s this? — əşyanın nə olduğunu soruşur.', '{B:gen} otağında, rəfdə tanımadığın başqa bir əşya var.\n{B:abl} nə soruşursan?', ["Who's this?", "What's this?", 'What this?'], "What's this?",
        { 'What this?': 'Sualda is lazımdır: What’s this?', "Who's this?": 'Who’s this? adamı soruşur, əşyanı yox.' }, ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a pen."), { hint: 'Diqqət et: rəfdəki şey adam deyil — sualın düz qurulmasına bax.' })),
  ],

  // Dərs 2 — What's that? · It's Lamir's. · laptop · notebook · wallet. Vəziyyətlər: idman zalı; avtobus; ofis masası.
  a1_en_b5_d2: [
    task('b5_d2_p1',
      choiceTask('Cavabı seç', '{NE:B}’s — {B:gen}: ’s kimin olduğunu deyir.', 'İdman zalında skamyada pul kisəsi qalıb. {F} onu göstərib səndən soruşur: “Is this your wallet?”\nBu, {B:gen} pul kisəsidir. Nə cavab verirsən?', ["No, it's {NE:B}.", "No, it's {NE:B}'s.", "No, he's {NE:B}'s."], "No, it's {NE:B}'s.",
        { "No, it's {NE:B}.": 'Kimin olduğunu ’s deyir: {NE:B}’s.', "No, he's {NE:B}'s.": 'Əşya üçün he yox, it deyilir.' }, ex("No, it's {NE:B}'s.", 'Kimin olduğunu ad + ’s ilə deyirsən; əşya üçün it.', "It's {NE:B}'s. — {B:gen}; It's {NE:B}. — başqa məna.", "Is this your wallet? — No, it's {NE:B}'s."), { hint: 'Pul kisəsi adam deyil — cavab nə ilə başlamalıdır? Adın sonunda nə olmalıdır?' }),
      choiceTask('Cavabı seç', '{NE:G}’s — {G:gen}: ’s kimin olduğunu deyir.', 'İdman zalında skamyada dəftər qalıb. {F} onu göstərib səndən soruşur: “Is this your notebook?”\nBu, {G:gen} dəftəridir. Nə cavab verirsən?', ["No, she's {NE:G}'s.", "No, it's {NE:G}.", "No, it's {NE:G}'s."], "No, it's {NE:G}'s.",
        { "No, it's {NE:G}.": 'Kimin olduğunu ’s deyir: {NE:G}’s.', "No, she's {NE:G}'s.": 'Əşya üçün she yox, it deyilir.' }, ex("No, it's {NE:G}'s.", 'Kimin olduğunu ad + ’s ilə deyirsən; əşya üçün it.', "It's {NE:G}'s. — {G:gen}; It's {NE:G}. — başqa məna.", "Is this your notebook? — No, it's {NE:G}'s."), { hint: 'Dəftər adam deyil — cavab nə ilə başlamalıdır? Adın sonunda nə olmalıdır?' })),
    task('b5_d2_p2',
      choiceTask('Nə soruşursan?', 'What’s that? — uzaqdakı əşyanı soruşur.', 'Avtobusdasan. Arxa oturacaqda, səndən uzaqda bir əşya qalıb. {F} o oturacağın yanındadır.\n{F:abl} nə soruşursan?', ["What's this?", "What's that?", "Who's that?"], "What's that?",
        { "What's this?": 'Əşya uzaqdadır: that.', "Who's that?": 'Who’s adam üçündür; əşya üçün What’s.' }, ex("What's that?", 'Uzaqdakı əşyanı What’s that? ilə soruşursan.', "What's this? — yaxında; What's that? — uzaqda.", "What's that? — It's a bag."), { hint: 'Soruşduğun şey adamdır, yoxsa əşya? Yaxında, yoxsa uzaqda?' }),
      choiceTask('Nə soruşursan?', 'What’s that? — uzaqdakı əşyanı soruşur.', 'Avtobusdasan. Qapının yanında, səndən uzaqda bir əşya qalıb. {G} qapının yanında dayanıb.\n{G:abl} nə soruşursan?', ["Who's that?", "What's that?", "What's this?"], "What's that?",
        { "What's this?": 'Əşya uzaqdadır: that.', "Who's that?": 'Who’s adam üçündür; əşya üçün What’s.' }, ex("What's that?", 'Uzaqdakı əşyanı What’s that? ilə soruşursan.', "What's this? — yaxında; What's that? — uzaqda.", "What's that? — It's an umbrella."), { hint: 'Soruşduğun şey adamdır, yoxsa əşya? Yaxında, yoxsa uzaqda?' })),
    task('b5_d2_p3',
      matchTask('Kimin nəyidir?', 'Hər cümlədə başqa sahib və əşya var.', [{ en: "It's {NE:F}'s laptop.", az: 'Bu, {F:gen} noutbukudur.', from: 'G' }, { en: "It's {NE:B}'s notebook.", az: 'Bu, {B:gen} dəftəridir.', from: 'F' }, { en: "It's {NE:G}'s cup.", az: 'Bu, {G:gen} fincanıdır.', from: 'B' }], ['Bu, {B:gen} fincanıdır.'],
        'Hər cümlədə ’s-dən əvvəlki ad sahibi, ondan sonrakı söz əşyanı deyir.', "{NE:F}'s laptop — {F:gen} noutbuku; {NE:B}'s notebook — {B:gen} dəftəri.", "It's {NE:B}'s notebook.", 'Ofisdə masanın üstündə əşyalar var. {G}, {F} və {B} kimin nəyi olduğunu deyir.\nHər cümləyə mənasını qoş.'),
      matchTask('Kimin nəyidir?', 'Hər cümlədə başqa sahib və əşya var.', [{ en: "It's {NE:G}'s wallet.", az: 'Bu, {G:gen} pul kisəsidir.', from: 'B' }, { en: "It's {NE:F}'s pen.", az: 'Bu, {F:gen} qələmidir.', from: 'G' }, { en: "It's {NE:B}'s book.", az: 'Bu, {B:gen} kitabıdır.', from: 'F' }], ['Bu, {G:gen} kitabıdır.'],
        'Hər cümlədə ’s-dən əvvəlki ad sahibi, ondan sonrakı söz əşyanı deyir.', "{NE:G}'s wallet — {G:gen} pul kisəsi; {NE:F}'s pen — {F:gen} qələmi.", "It's {NE:F}'s pen.", 'Ofisdə iş günü bitib, masada əşyalar qalıb. {G}, {F} və {B} kimin nəyi olduğunu deyir.\nHər cümləyə mənasını qoş.')),
  ],

  // Dərs 3 — Where's my phone? · It's on the table. · It's under the chair. · Here it is! · table · chair · box · bed; in/on/under.
  // Vəziyyətlər: maşın; ofis; otel otağı.
  a1_en_b5_d3_2: [
    task('b5_d3_p1',
      choiceTask('Cavabı seç', 'Açar onun çantasının içindədir: in your bag.', 'Maşındasınız. {F} açarını axtarır: “Where\'s my key?”\nSən açarı onun çantasının içində görürsən. Nə deyirsən?', ["It's on your bag.", "It's in your bag.", "It's in my bag."], "It's in your bag.",
        { "It's on your bag.": 'on — üstündə; içində — in.', "It's in my bag.": 'Çanta {F:gen}, sənin yox: your bag.' }, ex("It's in your bag.", 'Açar çantanın içindədir — in; çanta onundur — your.', "in your bag — sənin çantanın içində; on your bag — üstündə.", "Where's my key? — It's in your bag."), { hint: 'Açar çantanın harasındadır? Çanta kimindir — sənin, yoxsa onun?' }),
      choiceTask('Cavabı seç', 'Telefon onun çantasının içindədir: in your bag.', 'Maşındasınız. {G} telefonunu axtarır: “Where\'s my phone?”\nSən telefonu onun çantasının içində görürsən. Nə deyirsən?', ["It's in my bag.", "It's under your bag.", "It's in your bag."], "It's in your bag.",
        { "It's under your bag.": 'under — altında; içində — in.', "It's in my bag.": 'Çanta {G:gen}, sənin yox: your bag.' }, ex("It's in your bag.", 'Telefon çantanın içindədir — in; çanta onundur — your.', "in your bag — sənin çantanın içində; under your bag — altında.", "Where's my phone? — It's in your bag."), { hint: 'Telefon çantanın harasındadır? Çanta kimindir — sənin, yoxsa onun?' })),
    task('b5_d3_p2',
      choiceTask('Cavabı seç', 'Telefon masanın üstündədir: on the table.', 'Ofisdə {B} telefonunu axtarır: “Where\'s my phone?”\nTelefon masanın üstündədir. Nə deyirsən?', ["It's in the table.", "It's on table.", "It's on the table."], "It's on the table.",
        { "It's in the table.": 'in — içində; masanın üstü üçün on.', "It's on table.": 'table-dən əvvəl the lazımdır.' }, ex("It's on the table.", 'Üstündə — on; hər iki tərəfin bildiyi masadan əvvəl the.', "It's on the table. — düzdür; It's on table. — olmur.", "Where's my phone? — It's on the table."), { hint: 'Telefon masanın üstündədir — hansı söz “üstündə” deməkdir? the yerindədirmi?' }),
      choiceTask('Cavabı seç', 'Çanta masanın altındadır: under the table.', 'Ofisdə {F} çantasını axtarır: “Where\'s my bag?”\nÇanta masanın altındadır. Nə deyirsən?', ["It's under the table.", "It's on the table.", "It's under table."], "It's under the table.",
        { "It's on the table.": 'on — üstündə; altında — under.', "It's under table.": 'table-dən əvvəl the lazımdır.' }, ex("It's under the table.", 'Altında — under; hər iki tərəfin bildiyi masadan əvvəl the.', "It's under the table. — düzdür; It's under table. — olmur.", "Where's my bag? — It's under the table."), { hint: 'Çanta masanın altındadır — hansı söz “altında” deməkdir? the yerindədirmi?' })),
    task('b5_d3_p3',
      matchTask('Harada?', 'Hər cümlədə başqa yer var.', [{ en: "It's on the bed.", az: 'Çarpayının üstündədir.', from: 'G' }, { en: "It's in the box.", az: 'Qutunun içindədir.', from: 'F' }, { en: "It's under the chair.", az: 'Stulun altındadır.', from: 'B' }], ['Çarpayının altındadır.'],
        'on — üstündə, in — içində, under — altında; sonra əşya gəlir.', "on the bed — çarpayının üstündə; in the box — qutunun içində.", "Where's my phone? — It's on the bed.", 'Otel otağında hər kəs bir əşyasını axtarır. {G}, {F} və {B} yerini deyir.\nHər cümləyə mənasını qoş.'),
      matchTask('Harada?', 'Hər cümlədə başqa yer var.', [{ en: "It's under the bed.", az: 'Çarpayının altındadır.', from: 'F' }, { en: "It's on the chair.", az: 'Stulun üstündədir.', from: 'B' }, { en: "It's in the bag.", az: 'Çantanın içindədir.', from: 'G' }], ['Qutunun içindədir.'],
        'on — üstündə, in — içində, under — altında; sonra əşya gəlir.', "under the bed — çarpayının altında; on the chair — stulun üstündə.", "Where's my key? — It's in the bag.", 'Otel otağında çıxmazdan əvvəl hər kəs əşyasını axtarır. {G}, {F} və {B} yerini deyir.\nHər cümləyə mənasını qoş.')),
  ],
};
