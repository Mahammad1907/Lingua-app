// Bölmə 5 — repeat pool (docs/BIRTALK.md §2 ⚠ pool; docs/BOLME_5_XERITESI.md §3). 3–4 extra tasks per map lesson, on its
// last part: the same skill in another situation. They come in the daily review and the skill check, never inside the
// lesson, and never teach a new word (check-taught). Checked by check-pools.
import type { TaskWithReview } from '../designLessonTypes';
import { choiceTask, matchTask, sceneTask, task } from '../poolBuild';
import { ex, other } from '../unit1/build';

/** A matchTask as “Cavab cütü” (question → answer) instead of meaning pairs. */
const reply = <T extends ReturnType<typeof matchTask>>(m: T): T => ({ ...m, mode: 'reply', variants: [other('Bir sualın cavabı yerində deyil.', m.variants[0].explain)] }) as T;

export const unit5Pools: Record<string, TaskWithReview[]> = {
  // Dərs 1 — What's this? · It's a pen. · It's an umbrella. · bag · key · book · cup. Vəziyyətlər: mağaza vitrini; məktəb çantası; {B}-nin otağı.
  a1_en_b5_d1_2: [
    task('b5_d1_p1',
      choiceTask('Cavabı seç', 'umbrella “a” səsi ilə başlayır: an umbrella.', 'Mağaza vitrinində çətir var. Dostun səninlə ingiliscə məşq edir: “What\'s this?”\nNə cavab verirsən?', ["It's a umbrella.", "It's an umbrella.", "It's umbrella."], "It's an umbrella.",
        { "It's a umbrella.": ['umbrella “a” səsi ilə başlayır: an gəlir.', 'article'], "It's umbrella.": ['Əşyadan əvvəl an lazımdır.', 'article'] }, ex("It's an umbrella.", 'umbrella “a” səsi ilə başlayır, ona görə an gəlir.', "It's an umbrella. — düzdür; It's a umbrella. — olmur.", "What's this? — It's an umbrella."), { hint: 'Əşyanın adının ilk səsini de, sonra a və an-dan birini seç.' }),
      choiceTask('Cavabı seç', 'cup k səsi ilə başlayır: a cup.', 'Mağaza vitrinində fincan var. Dostun səninlə ingiliscə məşq edir: “What\'s this?”\nNə cavab verirsən?', ["It's an cup.", "It's cup.", "It's a cup."], "It's a cup.",
        { "It's an cup.": ['cup k səsi ilə başlayır: a gəlir.', 'article'], "It's cup.": ['Əşyadan əvvəl a lazımdır.', 'article'] }, ex("It's a cup.", 'cup k səsi ilə başlayır, ona görə a gəlir.', "It's a cup. — düzdür; It's an cup. — olmur.", "What's this? — It's a cup."), { hint: 'Əşyanın adının ilk səsini de, sonra a və an-dan birini seç.' })),
    task('b5_d1_p2',
      matchTask('Kim nə dedi?', 'Hər cümlədə başqa əşya və ya sual var.', [{ en: "It's a book.", az: 'Bu kitabdır.', from: 'G' }, { en: "It's a pen.", az: 'Bu qələmdir.', from: 'B' }, { en: "What's this?", az: 'Bu nədir?', from: 'F' }], ['Bu kimdir?'],
        'Hər cümlə başqa əşyanı deyir və ya soruşur.', "It's a book. — kitab; It's a pen. — qələm; What's this? — sual.", "What's this? — It's a book.", '{G} kiçik qardaşının məktəb çantasını açır. {G}, {B} və {F} içindəkilərə baxır.\nHər cümləyə mənasını qoş.'),
      matchTask('Kim nə dedi?', 'Hər cümlədə başqa əşya var.', [{ en: "It's a key.", az: 'Bu açardır.', from: 'B' }, { en: "It's an umbrella.", az: 'Bu çətirdir.', from: 'G' }, { en: "It's a bag.", az: 'Bu çantadır.', from: 'F' }], ['Bu kitabdır.'],
        'Hər cümlə başqa əşyanı deyir.', "It's a key. — açar; It's an umbrella. — çətir; It's a bag. — çanta.", "What's this? — It's a bag.", '{B} bacısının məktəb çantasını açır. {G}, {B} və {F} içindəkiləri göstərir.\nHər cümləyə mənasını qoş.')),
    task('b5_d1_p3',
      choiceTask('Nə soruşursan?', 'What’s this? — əşyanın nə olduğunu soruşur.', '{B:gen} otağında, masada tanımadığın bir əşya var.\n{B:abl} nə soruşursan?', ["What's this?", 'What this?', "Who's this?"], "What's this?",
        { 'What this?': ['Sualda is lazımdır: What’s this?', 'question'], "Who's this?": ['Who’s this? adamı soruşur, əşyanı yox.', 'question'] }, ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a book."), { hint: 'Düşün: soruşduğun şey adam deyil, əşyadır.' }),
      choiceTask('Nə soruşursan?', 'What’s this? — əşyanın nə olduğunu soruşur.', '{B:gen} otağında, rəfdə tanımadığın başqa bir əşya var.\n{B:abl} nə soruşursan?', ["Who's this?", "What's this?", 'What this?'], "What's this?",
        { 'What this?': ['Sualda is lazımdır: What’s this?', 'question'], "Who's this?": ['Who’s this? adamı soruşur, əşyanı yox.', 'question'] }, ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a pen."), { hint: 'Diqqət et: rəfdəki şey adam deyil — sualın düz qurulmasına bax.' })),
  ],

  // Dərs 2 — What's that? · It's Lamir's. · laptop · notebook · wallet. Vəziyyətlər: idman zalı; avtobus; ofis masası.
  a1_en_b5_d2: [
    task('b5_d2_p1',
      choiceTask('Cavabı seç', '{NE:B}’s — {B:gen}: ’s kimin olduğunu deyir.', 'İdman zalında skamyada pul kisəsi qalıb. {F} onu göstərib səndən soruşur: “Is this your wallet?”\nBu, {B:gen} pul kisəsidir. Nə cavab verirsən?', ["No, it's {NE:B}.", "No, it's {NE:B}'s.", "No, he's {NE:B}'s."], "No, it's {NE:B}'s.",
        { "No, it's {NE:B}.": ['Kimin olduğunu ’s deyir: {NE:B}’s.', 'possessive'], "No, he's {NE:B}'s.": ['Əşya üçün he yox, it deyilir.', 'pronoun'] }, ex("No, it's {NE:B}'s.", 'Kimin olduğunu ad + ’s ilə deyirsən; əşya üçün it.', "It's {NE:B}'s. — {B:gen}; It's {NE:B}. — başqa məna.", "Is this your wallet? — No, it's {NE:B}'s."), { speaker: 'F', hint: 'Pul kisəsi adam deyil — cavab nə ilə başlamalıdır? Adın sonunda nə olmalıdır?' }),
      choiceTask('Cavabı seç', '{NE:G}’s — {G:gen}: ’s kimin olduğunu deyir.', 'İdman zalında skamyada dəftər qalıb. {F} onu göstərib səndən soruşur: “Is this your notebook?”\nBu, {G:gen} dəftəridir. Nə cavab verirsən?', ["No, she's {NE:G}'s.", "No, it's {NE:G}.", "No, it's {NE:G}'s."], "No, it's {NE:G}'s.",
        { "No, it's {NE:G}.": ['Kimin olduğunu ’s deyir: {NE:G}’s.', 'possessive'], "No, she's {NE:G}'s.": ['Əşya üçün she yox, it deyilir.', 'pronoun'] }, ex("No, it's {NE:G}'s.", 'Kimin olduğunu ad + ’s ilə deyirsən; əşya üçün it.', "It's {NE:G}'s. — {G:gen}; It's {NE:G}. — başqa məna.", "Is this your notebook? — No, it's {NE:G}'s."), { speaker: 'F', hint: 'Dəftər adam deyil — cavab nə ilə başlamalıdır? Adın sonunda nə olmalıdır?' })),
    task('b5_d2_p2',
      choiceTask('Nə soruşursan?', 'What’s that? — uzaqdakı əşyanı soruşur.', 'Avtobusdasan. Arxa oturacaqda, səndən uzaqda bir əşya qalıb. {F} o oturacağın yanındadır.\n{F:abl} nə soruşursan?', ["What's this?", "What's that?", "Who's that?"], "What's that?",
        { "What's this?": ['Əşya uzaqdadır: that.', 'pronoun'], "Who's that?": ['Who’s adam üçündür; əşya üçün What’s.', 'question'] }, ex("What's that?", 'Uzaqdakı əşyanı What’s that? ilə soruşursan.', "What's this? — yaxında; What's that? — uzaqda.", "What's that? — It's a bag."), { hint: 'Soruşduğun şey adamdır, yoxsa əşya? Yaxında, yoxsa uzaqda?' }),
      choiceTask('Nə soruşursan?', 'What’s that? — uzaqdakı əşyanı soruşur.', 'Avtobusdasan. Qapının yanında, səndən uzaqda bir əşya qalıb. {G} qapının yanında dayanıb.\n{G:abl} nə soruşursan?', ["Who's that?", "What's that?", "What's this?"], "What's that?",
        { "What's this?": ['Əşya uzaqdadır: that.', 'pronoun'], "Who's that?": ['Who’s adam üçündür; əşya üçün What’s.', 'question'] }, ex("What's that?", 'Uzaqdakı əşyanı What’s that? ilə soruşursan.', "What's this? — yaxında; What's that? — uzaqda.", "What's that? — It's an umbrella."), { hint: 'Soruşduğun şey adamdır, yoxsa əşya? Yaxında, yoxsa uzaqda?' })),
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
        { "It's on your bag.": ['on — üstündə; içində — in.', 'preposition'], "It's in my bag.": ['Çanta {F:gen}, sənin yox: your bag.', 'possessive'] }, ex("It's in your bag.", 'Açar çantanın içindədir — in; çanta onundur — your.', "in your bag — sənin çantanın içində; on your bag — üstündə.", "Where's my key? — It's in your bag."), { hint: 'Açar çantanın harasındadır? Çanta kimindir — sənin, yoxsa onun?' }),
      choiceTask('Cavabı seç', 'Telefon onun çantasının içindədir: in your bag.', 'Maşındasınız. {G} telefonunu axtarır: “Where\'s my phone?”\nSən telefonu onun çantasının içində görürsən. Nə deyirsən?', ["It's in my bag.", "It's under your bag.", "It's in your bag."], "It's in your bag.",
        { "It's under your bag.": ['under — altında; içində — in.', 'preposition'], "It's in my bag.": ['Çanta {G:gen}, sənin yox: your bag.', 'possessive'] }, ex("It's in your bag.", 'Telefon çantanın içindədir — in; çanta onundur — your.', "in your bag — sənin çantanın içində; under your bag — altında.", "Where's my phone? — It's in your bag."), { hint: 'Telefon çantanın harasındadır? Çanta kimindir — sənin, yoxsa onun?' })),
    task('b5_d3_p2',
      choiceTask('Cavabı seç', 'Telefon masanın üstündədir: on the table.', 'Ofisdə {B} telefonunu axtarır: “Where\'s my phone?”\nTelefon masanın üstündədir. Nə deyirsən?', ["It's in the table.", "It's on table.", "It's on the table."], "It's on the table.",
        { "It's in the table.": ['in — içində; masanın üstü üçün on.', 'preposition'], "It's on table.": ['table-dən əvvəl the lazımdır.', 'article'] }, ex("It's on the table.", 'Üstündə — on; hər iki tərəfin bildiyi masadan əvvəl the.', "It's on the table. — düzdür; It's on table. — olmur.", "Where's my phone? — It's on the table."), { hint: 'Telefon masanın üstündədir — hansı söz “üstündə” deməkdir? the yerindədirmi?' }),
      choiceTask('Cavabı seç', 'Çanta masanın altındadır: under the table.', 'Ofisdə {F} çantasını axtarır: “Where\'s my bag?”\nÇanta masanın altındadır. Nə deyirsən?', ["It's under the table.", "It's on the table.", "It's under table."], "It's under the table.",
        { "It's on the table.": ['on — üstündə; altında — under.', 'preposition'], "It's under table.": ['table-dən əvvəl the lazımdır.', 'article'] }, ex("It's under the table.", 'Altında — under; hər iki tərəfin bildiyi masadan əvvəl the.', "It's under the table. — düzdür; It's under table. — olmur.", "Where's my bag? — It's under the table."), { hint: 'Çanta masanın altındadır — hansı söz “altında” deməkdir? the yerindədirmi?' })),
    task('b5_d3_p3',
      matchTask('Harada?', 'Hər cümlədə başqa yer var.', [{ en: "It's on the bed.", az: 'Çarpayının üstündədir.', from: 'G' }, { en: "It's in the box.", az: 'Qutunun içindədir.', from: 'F' }, { en: "It's under the chair.", az: 'Stulun altındadır.', from: 'B' }], ['Çarpayının altındadır.'],
        'on — üstündə, in — içində, under — altında; sonra əşya gəlir.', "on the bed — çarpayının üstündə; in the box — qutunun içində.", "Where's my phone? — It's on the bed.", 'Otel otağında hər kəs bir əşyasını axtarır. {G}, {F} və {B} yerini deyir.\nHər cümləyə mənasını qoş.'),
      matchTask('Harada?', 'Hər cümlədə başqa yer var.', [{ en: "It's under the bed.", az: 'Çarpayının altındadır.', from: 'F' }, { en: "It's on the chair.", az: 'Stulun üstündədir.', from: 'B' }, { en: "It's in the bag.", az: 'Çantanın içindədir.', from: 'G' }], ['Qutunun içindədir.'],
        'on — üstündə, in — içində, under — altında; sonra əşya gəlir.', "under the bed — çarpayının altında; on the chair — stulun üstündə.", "Where's my key? — It's in the bag.", 'Otel otağında çıxmazdan əvvəl hər kəs əşyasını axtarır. {G}, {F} və {B} yerini deyir.\nHər cümləyə mənasını qoş.')),
    // “Səhnəyə qoy” (9 Dec 2026): you cannot find your things; read the note and put them on their places in the drawn room.
    task('b5_d3_p4',
      sceneTask('Əşyalar haradadır?', 'Telefon stulun altındadır, açar masanın üstündədir.', '{F} kağıza yazıb: “Your phone is under the chair. Your key is on the table.”\nƏşyaları qeyddəki yerə qoy.',
        'under — altında, on — üstündə; sonra yer gəlir: the table, the chair.',
        { phone: ['phone', 'under the chair', 'Your phone is under the chair.'], key: ['key', 'on the table', 'Your key is on the table.'] },
        ex('Your phone is under the chair. Your key is on the table.', 'under — altında, on — üstündə; sonra yer: the table, the chair.', 'under the chair — stulun altında; on the table — masanın üstündə.', "Where's my phone? — It's under the chair.")),
      sceneTask('Əşyalar haradadır?', 'Açar masanın altındadır, telefon stulun üstündədir.', '{G} kağıza yazıb: “Your key is under the table. Your phone is on the chair.”\nƏşyaları qeyddəki yerə qoy.',
        'under — altında, on — üstündə; sonra yer gəlir: the table, the chair.',
        { key: ['key', 'under the table', 'Your key is under the table.'], phone: ['phone', 'on the chair', 'Your phone is on the chair.'] },
        ex('Your key is under the table. Your phone is on the chair.', 'under — altında, on — üstündə; sonra yer: the table, the chair.', 'under the table — masanın altında; on the chair — stulun üstündə.', "Where's my key? — It's under the table."))),
  ],

  // Dərs 4 — Where are my keys? · They're in your bag. · Here they are! · shoes · glasses · jacket; -s, It's ↔ They're.
  // Vəziyyətlər: məktəb; idman zalı; hava limanı.
  a1_en_b5_d4_2: [
    task('b5_d4_p1',
      choiceTask('Cavabı seç', 'Qələmlər çoxdur: They’re in your bag.', 'Məktəbdə dostun soruşur: “Where are my pens?”\nQələmlər onun çantasının içindədir. Nə deyirsən?', ["It's in your bag.", "They're in your bag.", "They're in my bag."], "They're in your bag.",
        { "It's in your bag.": ['It’s bir əşya üçündür; qələmlər çoxdur.', 'plural'], "They're in my bag.": ['Çanta dostunundur: your bag.', 'possessive'] }, ex("They're in your bag.", 'Çox əşya — They’re; çanta onundur — your.', "They're in your bag. — çox; It's in your bag. — bir.", "Where are my pens? — They're in your bag."), { hint: 'Qələm bir dənədir, yoxsa çox? Çanta kimindir?' }),
      choiceTask('Cavabı seç', 'Kitablar çoxdur: They’re in your bag.', 'Məktəbdə dostun soruşur: “Where are my books?”\nKitablar onun çantasının içindədir. Nə deyirsən?', ["They're in my bag.", "It's in your bag.", "They're in your bag."], "They're in your bag.",
        { "It's in your bag.": ['It’s bir əşya üçündür; kitablar çoxdur.', 'plural'], "They're in my bag.": ['Çanta dostunundur: your bag.', 'possessive'] }, ex("They're in your bag.", 'Çox əşya — They’re; çanta onundur — your.', "They're in your bag. — çox; It's in your bag. — bir.", "Where are my books? — They're in your bag."), { hint: 'Kitab bir dənədir, yoxsa çox? Çanta kimindir?' })),
    task('b5_d4_p2',
      choiceTask('Nə soruşursan?', 'Ayaqqabı çoxdur: Where are my shoes?', 'İdman zalında ayaqqabılarını tapa bilmirsən. {B} yanındadır.\n{B:abl} nə soruşursan?', ["Where's my shoes?", 'Where are my shoes?', 'Where my shoes?'], 'Where are my shoes?',
        { "Where's my shoes?": ['Where’s bir əşya üçündür.', 'plural'], 'Where my shoes?': ['Sualda are lazımdır.', 'question'] }, ex('Where are my shoes?', 'Çox əşya — Where are my + əşyalar?', "Where's my bag? — bir; Where are my shoes? — çox.", 'Where are my shoes?'), { hint: 'Where-dən sonra hansı söz gəlməlidir — is, are, yoxsa heç nə?' }),
      choiceTask('Nə soruşursan?', 'Açar çoxdur: Where are my keys?', 'İdman zalında açarlarını tapa bilmirsən. {F} yanındadır.\n{F:abl} nə soruşursan?', ['Where are my keys?', 'Where are my key?', "Where's my keys?"], 'Where are my keys?',
        { "Where's my keys?": ['Where’s bir əşya üçündür.', 'plural'], 'Where are my key?': ['Sözün sonunda -s lazımdır: keys.', 'plural'] }, ex('Where are my keys?', 'Çox əşya — Where are my + keys?', "Where's my key? — bir; Where are my keys? — çox.", 'Where are my keys?'), { hint: 'Açar çoxdur: Where-dən sonrakı sözə və açar sözünün sonuna bax.' })),
    task('b5_d4_p3',
      reply(matchTask('Harada?', 'Bir əşyaya It’s, çox əşyaya They’re ilə cavab verildi.', [{ en: "Where's my jacket?", az: "It's on the chair.", from: 'G' }, { en: 'Where are my glasses?', az: "They're in your bag.", from: 'F' }, { en: 'Is this your phone?', az: "No, it isn't.", from: 'B' }], ["I'm fine, thanks."],
        'Where’s sualına It’s, Where are sualına They’re, Is this…? sualına Yes/No ilə cavab verilir.', "Where's my jacket? — It's on the chair.; Where are my glasses? — They're in your bag.", "Where are my glasses? — They're in your bag.", 'Hava limanında hər kəs bir şey soruşur: {G}, {F} və {B}.\nHər suala cavabını qoş.')),
      reply(matchTask('Harada?', 'Bir əşyaya It’s, çox əşyaya They’re ilə cavab verildi.', [{ en: 'Where are my keys?', az: "They're on the table.", from: 'B' }, { en: "Where's my phone?", az: "It's in your bag.", from: 'G' }, { en: 'Is this your bag?', az: 'Yes, it is.', from: 'F' }], ["I'm fine, thanks."],
        'Where’s sualına It’s, Where are sualına They’re, Is this…? sualına Yes/No ilə cavab verilir.', "Where's my phone? — It's in your bag.; Where are my keys? — They're on the table.", "Where are my keys? — They're on the table.", 'Hava limanında uçuşdan əvvəl hər kəs bir şey soruşur: {G}, {F} və {B}.\nHər suala cavabını qoş.'))),
    // “Səhnəyə qoy” (9 Dec 2026): many things — are; read the note and put them on their places in the drawn room.
    task('b5_d4_p4',
      sceneTask('Əşyalar haradadır?', 'Açarlar stulun altındadır, eynək masanın üstündədir.', '{B} kağıza yazıb: “Your keys are under the chair. Your glasses are on the table.”\nƏşyaları qeyddəki yerə qoy.',
        'under — altında, on — üstündə; sonra yer gəlir: the table, the chair.',
        { keys: ['keys', 'under the chair', 'Your keys are under the chair.'], glasses: ['glasses', 'on the table', 'Your glasses are on the table.'] },
        ex('Your keys are under the chair. Your glasses are on the table.', 'under — altında, on — üstündə; sonra yer: the table, the chair.', 'Your keys are under the chair. — açarların stulun altındadır.', "Where are my keys? — They're under the chair.")),
      sceneTask('Əşyalar haradadır?', 'Eynək masanın altındadır, açarlar stulun üstündədir.', '{F} kağıza yazıb: “Your glasses are under the table. Your keys are on the chair.”\nƏşyaları qeyddəki yerə qoy.',
        'under — altında, on — üstündə; sonra yer gəlir: the table, the chair.',
        { glasses: ['glasses', 'under the table', 'Your glasses are under the table.'], keys: ['keys', 'on the chair', 'Your keys are on the chair.'] },
        ex('Your glasses are under the table. Your keys are on the chair.', 'under — altında, on — üstündə; sonra yer: the table, the chair.', 'Your glasses are under the table. — eynəyin masanın altındadır.', "Where are my glasses? — They're under the table."))),
  ],

  // Dərs 5 — It's black. · What color is it? · white · red · blue · green · brown; rəng tək işlənir.
  // Vəziyyətlər: mağaza; taksi; ofis.
  a1_en_b5_d5_2: [
    task('b5_d5_p1',
      choiceTask('Cavabı seç', 'Rəngin adı tək işlənir: It’s green.', 'Mağazada çantanı unutmusan. Satıcı çantanı axtarır və səndən soruşur: “What color is your bag?”\nSənin çantan yaşıldır. Nə deyirsən?', ["It's green color.", "It's green.", "It's a green."], "It's green.",
        { "It's green color.": ['color sözü lazım deyil.', 'literal'], "It's a green.": ['Tək rəngdən əvvəl a gəlmir.', 'article'] }, ex("It's green.", 'Rəngin adı tək işlənir: a və color lazım deyil.', "It's green. — düzdür; It's green color. — olmur.", "What color is your bag? — It's green."), { hint: 'Tək rəngdən əvvəl a, sonra color lazımdırmı?' }),
      choiceTask('Cavabı seç', 'Rəngin adı tək işlənir: It’s brown.', 'Mağazada gödəkcəni unutmusan. Satıcı gödəkcəni axtarır və səndən soruşur: “What color is your jacket?”\nSənin gödəkcən qəhvəyidir. Nə deyirsən?', ["It's a brown.", "It's brown color.", "It's brown."], "It's brown.",
        { "It's brown color.": ['color sözü lazım deyil.', 'literal'], "It's a brown.": ['Tək rəngdən əvvəl a gəlmir.', 'article'] }, ex("It's brown.", 'Rəngin adı tək işlənir: a və color lazım deyil.', "It's brown. — düzdür; It's a brown. — olmur.", "What color is your jacket? — It's brown."), { hint: 'Tək rəngdən əvvəl a, sonra color lazımdırmı?' })),
    task('b5_d5_p2',
      choiceTask('Nə deyirsən?', 'Telefon qara deyil, ağdır: No, it’s white.', 'Taksidə telefonunu unutmusan. Sürücü sənə yazır: “Is your phone black?”\nSənin telefonun ağdır. Nə deyirsən?', ["Yes, it's white.", "No, it's white.", 'No, my phone white.'], "No, it's white.",
        { "Yes, it's white.": ['Telefon qara deyil — No lazımdır.', 'situation'], 'No, my phone white.': ['is lazımdır: My phone is white.', 'be'] }, ex("No, it's white.", 'Sual “qaradır?” idi; telefon ağdır: No, it’s white.', "Is it black? — No, it's white.", "Is your phone black? — No, it's white."), { hint: 'Sualdakı rəng düzdürmü? Cümlədə is yerindədirmi?' }),
      choiceTask('Nə deyirsən?', 'Çanta mavi deyil, qaradır: No, it’s black.', 'Taksidə çantanı unutmusan. Sürücü sənə yazır: “Is your bag blue?”\nSənin çantan qaradır. Nə deyirsən?', ['No, my bag black.', "Yes, it's black.", "No, it's black."], "No, it's black.",
        { "Yes, it's black.": ['Çanta mavi deyil — No lazımdır.', 'situation'], 'No, my bag black.': ['is lazımdır: My bag is black.', 'be'] }, ex("No, it's black.", 'Sual “mavidir?” idi; çanta qaradır: No, it’s black.', "Is it blue? — No, it's black.", "Is your bag blue? — No, it's black."), { hint: 'Sualdakı rəng düzdürmü? Cümlədə is yerindədirmi?' })),
    task('b5_d5_p3',
      matchTask('Hansı rəng?', 'Hər cümlədə başqa əşya və rəng var.', [{ en: 'My cup is blue.', az: 'Fincanım mavidir.', from: 'G' }, { en: 'My bag is brown.', az: 'Çantam qəhvəyidir.', from: 'F' }, { en: 'My phone is white.', az: 'Telefonum ağdır.', from: 'B' }], ['Fincanım yaşıldır.'],
        'Əvvəl əşya, sonra rəng: My + əşya + is + rəng.', 'My cup is blue. — fincan, mavi; My bag is brown. — çanta, qəhvəyi.', 'My cup is blue.', 'Ofisdə hər kəs öz əşyasını tanıdır. {G}, {F} və {B} rəngini deyir.\nHər cümləyə mənasını qoş.'),
      matchTask('Hansı rəng?', 'Hər cümlədə başqa əşya və rəng var.', [{ en: 'My pen is green.', az: 'Qələmim yaşıldır.', from: 'B' }, { en: 'My key is red.', az: 'Açarım qırmızıdır.', from: 'G' }, { en: 'My book is black.', az: 'Kitabım qaradır.', from: 'F' }], ['Qələmim mavidir.'],
        'Əvvəl əşya, sonra rəng: My + əşya + is + rəng.', 'My pen is green. — qələm, yaşıl; My key is red. — açar, qırmızı.', 'My pen is green.', 'Ofisdə iş günü başlayır, hər kəs öz əşyasını tanıdır. {G}, {F} və {B} rəngini deyir.\nHər cümləyə mənasını qoş.')),
  ],
  // Dərs 6 — Can I have a pen, please? · Sure. · Here you go. · charger. Vəziyyətlər: otel; ofis/məktəb; kafe.
  a1_en_b5_d6: [
    task('b5_d6_p1',
      choiceTask('Nə deyirsən?', 'Nəzakətli xahiş: Can I have a key, please?', 'Oteldəsən, resepsiyadasan. Otağının açarı lazımdır.\nNə deyirsən?', ['Can I a key, please?', "It's a key, please.", 'Can I have a key, please?'], 'Can I have a key, please?',
        { 'Can I a key, please?': ['have lazımdır: Can I have…?', 'missing'], "It's a key, please.": ['Bu, xahiş deyil: “açardır” deyirsən.', 'reply'] }, ex('Can I have a key, please?', 'Xahiş: Can I have + a + əşya, please?', 'Can I have a key, please? — düzdür; Can I a key? — olmur.', 'Can I have a key, please? — Sure.'), { hint: 'Xahiş hansı sözlərlə başlayır? Can I-dən sonra nə gəlir?' }),
      choiceTask('Nə deyirsən?', 'Nəzakətli xahiş: Can I have a cup, please?', 'Kafedəsən, çay üçün fincan lazımdır.\nKafe işçisinə nə deyirsən?', ['Can I have a cup, please?', "It's a cup, please.", 'Can I a cup, please?'], 'Can I have a cup, please?',
        { 'Can I a cup, please?': ['have lazımdır: Can I have…?', 'missing'], "It's a cup, please.": ['Bu, xahiş deyil: “fincandır” deyirsən.', 'reply'] }, ex('Can I have a cup, please?', 'Xahiş: Can I have + a + əşya, please?', 'Can I have a cup, please? — düzdür; Can I a cup? — olmur.', 'Can I have a cup, please? — Sure.'), { hint: 'Xahiş hansı sözlərlə başlayır? Can I-dən sonra nə gəlir?' })),
    task('b5_d6_p2',
      choiceTask('Cavabı seç', 'Şarj cihazın yoxdur: Sorry, I don’t have a charger.', 'Ofisdə iş yoldaşın deyir: “Can I have a charger, please?”\nSənin şarj cihazın yoxdur. Nə deyirsən?', ['Sure. Here you go.', "Sorry, I don't have a charger.", "Sorry, I don't have charger."], "Sorry, I don't have a charger.",
        { 'Sure. Here you go.': ['Səndə şarj cihazı yoxdur — verə bilməzsən.', 'situation'], "Sorry, I don't have charger.": ['Əşyadan əvvəl a lazımdır.', 'article'] }, ex("Sorry, I don't have a charger.", 'Əşya səndə yoxdursa: Sorry, I don’t have a + əşya.', "Sure. Here you go. — var; Sorry, I don't have a charger. — yoxdur.", "Can I have a charger, please? — Sorry, I don't have a charger."), { hint: 'Səndə şarj cihazı varmı? Əşyadan əvvəl a lazımdırmı?' }),
      choiceTask('Cavabı seç', 'Qələmin var, verirsən: Sure. Here you go.', 'Məktəbdə sinif yoldaşın deyir: “Can I have a pen, please?”\nSənin iki qələmin var. Nə deyirsən?', ["Sorry, I don't have a pen.", 'Yes, it is.', 'Sure. Here you go.'], 'Sure. Here you go.',
        { "Sorry, I don't have a pen.": ['Səndə iki qələm var — verə bilərsən.', 'situation'], 'Yes, it is.': ['Yes, it is. — Is this…? sualının cavabıdır.', 'reply'] }, ex('Sure. Here you go.', 'Əşya səndə varsa: Sure. Here you go.', "Sure. Here you go. — var; Sorry, I don't have a pen. — yoxdur.", 'Can I have a pen, please? — Sure. Here you go.'), { hint: 'Səndə qələm varmı? Bu, “sənindir?” sualıdır, yoxsa xahiş?' })),
    task('b5_d6_p3',
      reply(matchTask('Cavab cütü', 'Hər suala uyğun cavab tapıldı.', [{ en: 'Can I have a pen, please?', az: 'Sure. Here you go.', from: 'G' }, { en: 'What color is it?', az: "It's red.", from: 'F' }, { en: "Where's my phone?", az: "It's on the table.", from: 'B' }], ['Yes, it is.'],
        'Can I have — xahiş, What color — rəng, Where — yer.', 'Can I have a pen, please? — Sure. Here you go.', 'Can I have a pen, please? — Sure. Here you go.', 'Dil kafesində hər kəs bir şey deyir: {G}, {F} və {B}.\nHər suala cavabını qoş.')),
      reply(matchTask('Cavab cütü', 'Hər suala uyğun cavab tapıldı.', [{ en: 'Can I have a tea, please?', az: 'Sure!', from: 'B' }, { en: 'Is this your bag?', az: "No, it isn't.", from: 'G' }, { en: 'Where are my keys?', az: "They're in your bag.", from: 'F' }], ["It's black."],
        'Can I have — xahiş, Is this…? — Yes/No, Where — yer.', 'Can I have a tea, please? — Sure!', 'Can I have a tea, please? — Sure!', 'Ofisdə hər kəs bir şey deyir: {B}, {G} və {F}.\nHər suala cavabını qoş.'))),
  ],
  // Dərs 7 — Where are you? · I'm at home. · I have your umbrella! · work · cafe. Vəziyyətlər: {G} ilə mesaj (işdədir); {B} ilə mesaj (evdədir); açarı tapmaq.
  a1_en_b5_d7: [
    task('b5_d7_p1',
      choiceTask('Cavabı seç', 'İşdə — at work, the olmadan.', '{G} işdədir. {F} ona yazır: “Where are you?”\n{G} nə yazır?', ["I'm at the work.", "I'm at work.", "I'm in work."], "I'm at work.",
        { "I'm at the work.": ['work-dan əvvəl the yoxdur: at work.', 'article'], "I'm in work.": ['İşdə — at: at work.', 'preposition'] }, ex("I'm at work.", 'at home, at work — the olmadan.', "I'm at work. — düzdür; I'm at the work. — olmur.", "Where are you? — I'm at work."), { hint: 'Yerdən əvvəl hansı söz gəlir? the lazımdırmı?' }),
      choiceTask('Cavabı seç', 'Evdə — at home, the olmadan.', '{B} evdədir. {G} ona yazır: “Where are you?”\n{B} nə yazır?', ["I'm in home.", "I'm at the home.", "I'm at home."], "I'm at home.",
        { "I'm in home.": ['Evdə — at: at home.', 'preposition'], "I'm at the home.": ['home-dan əvvəl the yoxdur: at home.', 'article'] }, ex("I'm at home.", 'at home — the olmadan.', "I'm at home. — düzdür; I'm in home. — olmur.", "Where are you? — I'm at home."), { hint: 'Yerdən əvvəl hansı söz gəlir? the lazımdırmı?' })),
    task('b5_d7_p2',
      choiceTask('Cavabı seç', 'Açar səndədir: Yes, I have your key!', '{B} sənə yazır: “Do you have my key?”\nOnun açarı sənin çantandadır. Nə yazırsan?', ['Yes, I have my key!', 'Yes, I have your key!', 'Yes, I have you key!'], 'Yes, I have your key!',
        { 'Yes, I have my key!': ['Açar onundur — your.', 'possessive'], 'Yes, I have you key!': ['“Sənin” — your, you yox.', 'possessive'] }, ex('Yes, I have your key!', 'Açar onundur, səndədir: I have your key!', 'I have your key! — onun açarı; I have my key! — öz açarın.', 'Do you have my key? — Yes, I have your key!'), { hint: 'Açar kimindir? “Sənin” ingiliscə necədir?' }),
      choiceTask('Cavabı seç', 'Çətir səndədir: Yes, I have your umbrella!', '{F} sənə yazır: “Do you have my umbrella?”\nOnun çətiri sənin maşınındadır. Nə yazırsan?', ['Yes, I have your umbrella!', 'Yes, it is!', 'Yes, I have my umbrella!'], 'Yes, I have your umbrella!',
        { 'Yes, I have my umbrella!': ['Çətir onundur — your.', 'possessive'], 'Yes, it is!': ['Yes, it is. — Is this…? sualının cavabıdır.', 'reply'] }, ex('Yes, I have your umbrella!', 'Çətir onundur, səndədir: I have your umbrella!', 'Do you have…? — Yes, I have…; Is this…? — Yes, it is.', 'Do you have my umbrella? — Yes, I have your umbrella!'), { hint: 'Çətir kimindir — sənin, yoxsa onun? Ona “sənin çətirin” deyirsən: your.' })),
    task('b5_d7_p3',
      reply(matchTask('Mesajlara cavab', 'Hər mesaja uyğun cavab tapıldı.', [{ en: 'Where are you?', az: "I'm at the cafe.", from: 'G' }, { en: 'Do you have my key?', az: 'Yes, I have your key!', from: 'B' }, { en: 'What color is your key?', az: "It's black.", from: 'F' }], ["I'm fine, thanks."],
        'Where — yer, Do you have…? — have ilə cavab, What color — rəng.', "Where are you? — I'm at the cafe.", "Where are you? — I'm at the cafe.", 'Sən kafedəsən. Telefonuna üç mesaj gəlir: {G}, {B} və {F} yazıb.\nHər mesaja uyğun cavabı seç.')),
      reply(matchTask('Mesajlara cavab', 'Hər mesaja uyğun cavab tapıldı.', [{ en: 'Where are you?', az: "I'm at home.", from: 'F' }, { en: 'Do you have my umbrella?', az: 'Yes, I have your umbrella!', from: 'B' }, { en: 'Is this your pen?', az: 'Yes, it is! Thanks!', from: 'G' }], ["It's black."],
        'Where are you? — yer, Do you have…? — have ilə cavab, Is this…? — Yes, it is.', "Where are you? — I'm at home.", "Where are you? — I'm at home.", 'Axşam evdəsən. Telefonuna üç mesaj gəlir: {F}, {B} və {G} yazıb ({G} qələmin şəklini də göndərib).\nHər mesaja uyğun cavabı seç.'))),
  ],
  // Dərs 8 — Bölmə söhbəti (yeni söz yoxdur). Vəziyyətlər: {B} ilə kafedə (qələm, şarj cihazı); {G} ilə səhər evdə açar axtarışı; {F} ilə mesaj (çantanın rəngi); itmiş əşyalar rəfində telefon.
  a1_en_b5_d8: [
    task('b5_d8_p1',
      choiceTask('Nə deyirsən?', 'Nəzakətli xahiş: Can I have a pen, please?', 'Kafedəsən, {G} ilə dərs edirsiniz. Sənin qələmin yoxdur, {G:gen} isə var.\n{G:abl} nə deyirsən?', ['Give me a pen.', 'Can I have a pen, please?', 'Can I a pen, please?'], 'Can I have a pen, please?',
        { 'Give me a pen.': ['Bu, əmr kimi kobud səslənir.', 'polite'], 'Can I a pen, please?': ['Can I-dən sonra have lazımdır.', 'missing'] }, ex('Can I have a pen, please?', 'Nəzakətli xahiş Can I have…? ilə olur.', 'Can I have a pen, please? — bir qələm olar?', 'Can I have a pen, please? — Sure. Here you go.'), { hint: 'Xahiş nəzakətli olmalıdır: Can I have… ilə başla, sonda please.' }),
      choiceTask('Nə deyir?', 'Dəftər yoxdursa: Sorry, I don’t have a notebook.', 'Kafedə {B} {G:abl} dəftər istəyir: “Can I have a notebook, please?”\n{G:gen} dəftəri yoxdur. {G} nə deyir?', ['Yes, it is.', 'Sure. Here you go.', "Sorry, I don't have a notebook."], "Sorry, I don't have a notebook.",
        { 'Sure. Here you go.': ['{G:gen} dəftəri yoxdur — verə bilməz.', 'situation'], 'Yes, it is.': ['Yes, it is. — Is this…? sualının cavabıdır.', 'reply'] }, ex("Sorry, I don't have a notebook.", 'Əşya yoxdursa: Sorry, I don’t have…', "Sorry, I don't have a notebook. — yoxdur; Sure. Here you go. — var.", "Can I have a notebook, please? — Sorry, I don't have a notebook."), { hint: '{G:gen} dəftəri var, yoxsa yox?' })),
    task('b5_d8_p2',
      reply(matchTask('Səhər söhbəti', 'Hər suala uyğun cavab tapıldı.', [{ en: 'Where are my keys?', az: "They're on the table.", from: 'G' }, { en: "Where's my bag?", az: "It's under the chair.", from: 'G' }, { en: 'Where are you?', az: "I'm at home.", from: 'B' }], ['Sure.'],
        'Çox əşya — They’re, bir əşya — It’s, sənin yerin — I’m at…', "Where are my keys? — They're on the table.", "Where's my bag? — It's under the chair.", 'Səhərdir, {G} tələsir, evdə açarlarını və çantasını axtarır; {B} də yazır.\nHər suala uyğun cavabı seç.')),
      reply(matchTask('Səhər söhbəti', 'Hər suala uyğun cavab tapıldı.', [{ en: 'Where are my glasses?', az: "They're in your bag.", from: 'G' }, { en: "Where's my cup?", az: "It's on the table.", from: 'G' }, { en: 'Where are you?', az: "I'm at home.", from: 'F' }], ['Here you go.'],
        'Çox əşya — They’re, bir əşya — It’s, sənin yerin — I’m at…', "Where are my glasses? — They're in your bag.", "Where's my cup? — It's on the table.", 'Bazar günüdür, {G} ilə evdəsiniz. {G} eynəyini və fincanını axtarır; {F} də yazır.\nHər suala uyğun cavabı seç.'))),
    task('b5_d8_p3',
      choiceTask('Cavabı seç', 'Telefon sənin deyil, səninki göydür: No, it isn’t. My phone is blue.', '{G} kafedən ağ telefonun şəklini göndərir: “Is this your phone?”\nSənin telefonun göydür. Nə yazırsan?', ['Yes, it is!', "No, it isn't. My phone blue.", "No, it isn't. My phone is blue."], "No, it isn't. My phone is blue.",
        { 'Yes, it is!': ['Şəkildəki telefon ağdır — sənin deyil.', 'situation'], "No, it isn't. My phone blue.": ['is lazımdır: My phone is blue.', 'be'] }, ex("No, it isn't. My phone is blue.", 'Sənin deyilsə: No, it isn’t; sonra səninkinin rəngi — is ilə.', "My phone is blue. — düzdür; My phone blue. — olmur.", "Is this your phone? — No, it isn't. My phone is blue."), { hint: 'Şəkildəki telefonun rəngi səninkinə uyğundur? Cümlədə is lazımdırmı?' }),
      choiceTask('Cavabı seç', 'Rəngi soruşur: It’s black.', '{F} sənə yazır: “I have a bag here. What color is your bag?”\nSənin çantan qaradır. Nə yazırsan?', ["It's a black.", "It's black.", 'Yes, it is.'], "It's black.",
        { "It's a black.": ['Rəngdən əvvəl a olmur.', 'article'], 'Yes, it is.': ['Sual rəngi soruşur, “hə/yox” yox.', 'reply'] }, ex("It's black.", 'Rəng adı tək işlənir: It’s black.', "It's black. — düzdür; It's a black. — olmur.", "What color is your bag? — It's black."), { hint: 'Sual nəyi soruşur? Rəngdən əvvəl a lazımdırmı?' })),
    task('b5_d8_p4',
      choiceTask('Nə deyirsən?', 'Telefonun rəfdədir — tapanda: Here it is!', 'Kafedəki itmiş əşyalar rəfində telefonunu axtarırsan. Birdən onu görürsən.\nNə deyirsən?', ['Here it is!', 'Here they are!', 'Here you go.'], 'Here it is!',
        { 'Here they are!': ['Telefon birdir — it.', 'pronoun'], 'Here you go.': ['Here you go. — verəndə deyilir; tapanda Here it is!', 'reply'] }, ex('Here it is!', 'Bir əşyanı tapanda: Here it is!', 'Here it is! — bir əşya; Here they are! — çox əşya.', "Where's my phone? — Oh, here it is!"), { hint: 'Neçə əşya tapdın? Tapırsan, yoxsa verirsən?' }),
      choiceTask('Nə soruşursan?', 'Telefonun kimin olduğunu soruşursan: Is this your phone?', 'İtmiş əşyalar rəfində ağ telefon var. {F} yanındadır — bəlkə onundur.\n{F:abl} nə soruşursan?', ['Is this your phone?', 'Where are you?', 'Is this my phone?'], 'Is this your phone?',
        { 'Where are you?': ['Bu, adamın harada olduğunu soruşur.', 'question'], 'Is this my phone?': ['{F:abl} soruşursan — “sənin”: your.', 'possessive'] }, ex('Is this your phone?', 'Kimin olduğunu Is this your…? ilə soruşursan.', 'Is this your phone? — sənindir?; Is this my phone? — mənimdir?', "Is this your phone? — Yes, it is!"), { hint: 'Kimin olduğunu soruşursan; “sənin” ingiliscə necədir?' })),
  ],
};
