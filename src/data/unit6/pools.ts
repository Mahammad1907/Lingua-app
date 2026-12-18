// Bölmə 6 — repeat pool (docs/BIRTALK.md §2 ⚠ pool; docs/BOLME_6_XERITESI.md §3). 3–4 extra tasks per map lesson: the same
// skill in another situation. They come in the daily review and the skill check, never inside the lesson, and never teach
// a new word (check-taught). Checked by check-pools.
import type { DrawnSpot, Explanation, TaskWithReview, Variant } from '../designLessonTypes';
import { choiceTask, matchTask, task } from '../poolBuild';
import { ex, other, pick } from '../unit1/build';
import { said } from '../unit3/shared';
import { favMistakes, myFavorite } from './lesson7';
import { v } from './shared';

/** A matchTask as “Canlı söhbət” (question → answer) instead of meaning pairs. */
const reply = <T extends ReturnType<typeof matchTask>>(m: T): T => ({ ...m, mode: 'reply', variants: [other('Bir sualın cavabı yerində deyil.', m.variants[0].explain)] }) as T;

// ---------- New screens (12 Dec 2026, approved mockups; user: süfrə only in Dərs 2 and Dərs 4) ----------
// Süfrə (TableArt, src/components/design/TaskScreens.tsx): pins and rings from the approved mockup. The bottom row's pins
// stand at y 62 (mockup 68): at 68 the eggs pin touched the egg plate (check-drawn keeps pins 25 units from a drawn thing).
const TOP: Record<string, Omit<DrawnSpot, 'option'>> = {
  çay: { pin: [34, 48], ring: [37, 96, 25, 22] }, süd: { pin: [126, 48], ring: [126, 95, 20, 23] }, şirə: { pin: [218, 48], ring: [218, 95, 20, 23] },
};
const BOTTOM: Record<string, Omit<DrawnSpot, 'option'>> = {
  çörək: { pin: [80, 62], ring: [80, 103, 25, 15] }, pendir: { pin: [172, 62], ring: [172, 103, 25, 14] }, yumurta: { pin: [264, 62], ring: [264, 101, 26, 16] },
};
const table = (row: typeof TOP, options: string[]) => ({ scene: 'table' as const, spots: options.map(option => ({ option, ...row[option] })) });
/** “Qutuya qoy” / “Vərəqdə işarələ”: one explanation per item or option (variant `field`), all heard on the recording. */
const each = (field: string, short: string, explain: Explanation): Variant => ({ field, ...other(short, explain, 'hearing') });

const LIKE_A = ex('alma → Sevir, portağal → Sevir, banan → Sevmir', 'I like — sevirəm; I don’t like — sevmirəm.', "I like oranges. — portağal sevirəm; I don't like bananas. — banan sevmirəm.", "I like apples. I like oranges. I don't like bananas.");
const LIKE_B = ex('portağal → Sevir, banan → Sevmir, limon → Sevir', 'I like — sevirəm; I don’t like — sevmirəm.', "I like bananas. — banan sevirəm; I don't like bananas. — banan sevmirəm.", "I like oranges. I don't like bananas. I like lemons.");
const ORDER_A = "Can I have a sandwich, please? Water, please. That's all, thanks.";
const ORDER_B = "Can I have a sandwich, please? Tea, please. That's all, thanks.";
const SHEET_A = ex('sendviç, su', '{B} iki şey istədi: a sandwich və water. That’s all — başqa heç nə.', 'sandwich — sendviç; water — su; salad — salat; coffee — qəhvə.', ORDER_A);
const SHEET_B = ex('sendviç, çay', '{F} iki şey istədi: a sandwich və tea. That’s all — başqa heç nə.', 'sandwich — sendviç; tea — çay; juice — şirə; cheese — pendir.', ORDER_B);

export const unit6Pools: Record<string, TaskWithReview[]> = {
  // Dərs 1 — Tea or coffee? · Coffee, please. · No, thanks. · water · juice. Vəziyyətlər: ofis; qatar; {B:gen} evi.
  a1_en_b6_d1: [
    task('b6_d1_p1',
      choiceTask('Cavabı seç', 'Seçim sualına seçdiyin şeylə cavab verirsən: Coffee, please.', 'Ofisdə həmkarın səndən soruşur: “Tea or coffee?”\nNəzakətlə necə cavab verirsən?', ['Yes, please.', 'Coffee, please.', 'Please, coffee.'], 'Coffee, please.',
        { 'Yes, please.': ['Bu, hə/yox sualı deyil — seçdiyin şeyi de.', 'reply'], 'Please, coffee.': ['Anlaşılır, amma please adətən sonda deyilir — belə daha təbiidir.', 'order'] }, ex('Coffee, please.', 'or — “yoxsa”: cavabda seçdiyin şeyin adı, sonda please.', 'Coffee, please. — düzdür; Yes, please. — burada olmur.', 'Tea or coffee? — Coffee, please.'), { hint: 'Sualda or var — bu, seçim sualıdır. please harada gəlir?' }),
      choiceTask('Cavabı seç', 'Seçim sualına seçdiyin şeylə cavab verirsən: Water, please.', 'Ofisdə iclas başlayır. Həmkarın səndən soruşur: “Water or juice?”\nNəzakətlə necə cavab verirsən?', ['Please, water.', 'Yes, please.', 'Water, please.'], 'Water, please.',
        { 'Yes, please.': ['Bu, hə/yox sualı deyil — seçdiyin şeyi de.', 'reply'], 'Please, water.': ['Anlaşılır, amma please adətən sonda deyilir — belə daha təbiidir.', 'order'] }, ex('Water, please.', 'or — “yoxsa”: cavabda seçdiyin şeyin adı, sonda please.', 'Water, please. — düzdür; Yes, please. — burada olmur.', 'Water or juice? — Water, please.'), { hint: 'Sualda or var — bu, seçim sualıdır. please harada gəlir?' })),
    task('b6_d1_p2',
      choiceTask('Cavabı seç', 'Nəzakətlə imtina etdin: No, thanks.', 'Qatardasan. Vaqonda işçi sənə su təklif edir: “Water?”\nSən su istəmirsən. Nəzakətlə necə imtina edirsən?', ['No.', 'No, thanks.', "No, I don't."], 'No, thanks.',
        { 'No.': ['Tək No quru səslənir.', 'polite'], "No, I don't.": ['No, I don’t. — Do you…? sualının cavabıdır.', 'reply'] }, ex('No, thanks.', 'İstəmədiyin təklifə nəzakətlə No, thanks. deyirsən.', "No, thanks. — nəzakətli; No. — quru; No, I don't. — başqa sualın cavabı.", 'Water? — No, thanks.'), { hint: 'Bu, təklifdir. Nəzakətli “yox” hansıdır?' }),
      choiceTask('Cavabı seç', 'Nəzakətlə imtina etdin: No, thanks.', 'Qatardasan. Vaqonda işçi sənə qəhvə təklif edir: “Coffee?”\nSən qəhvə istəmirsən. Nəzakətlə necə imtina edirsən?', ["No, it isn't.", 'No.', 'No, thanks.'], 'No, thanks.',
        { 'No.': ['Tək No quru səslənir.', 'polite'], "No, it isn't.": ['No, it isn’t. — Is this…? sualının cavabıdır.', 'reply'] }, ex('No, thanks.', 'İstəmədiyin təklifə nəzakətlə No, thanks. deyirsən.', "No, thanks. — nəzakətli; No. — quru; No, it isn't. — başqa sualın cavabı.", 'Coffee? — No, thanks.'), { hint: 'Bu, təklifdir. Nəzakətli “yox” hansıdır?' })),
    task('b6_d1_p3',
      reply(matchTask('Söhbət', '{B:gen} hər sözünə uyğun cavab verdin.', [{ en: 'Juice or water?', az: 'Juice, please.', from: 'B' }, { en: 'Tea?', az: 'No, thanks.', from: 'B' }, { en: 'Is this your phone?', az: 'Yes, it is.', from: 'B' }], ['Here you go.'],
        'Seçim sualına — seçdiyin şey; təklifə — No, thanks.; Is this…? — Yes, it is.', 'Juice or water? — Juice, please.; Tea? — No, thanks.', 'Juice or water? — Juice, please.', 'Sən {B:gen} evinə qonaq gəlmisən. {B} təklif edir və soruşur.\nHər sözünə uyğun cavabı seç.')),
      reply(matchTask('Söhbət', '{G:gen} hər sözünə uyğun cavab verdin.', [{ en: 'Tea or juice?', az: 'Tea, please.', from: 'G' }, { en: 'Can I have your pen?', az: 'Sure. Here you go.', from: 'G' }, { en: 'Water?', az: 'No, thanks.', from: 'G' }], ['Yes, it is.'],
        'Seçim sualına — seçdiyin şey; xahişə — Sure. Here you go.; təklifə — No, thanks.', 'Tea or juice? — Tea, please.; Water? — No, thanks.', 'Water? — No, thanks.', 'Ofisdə nahar fasiləsidir. {G} sənə təklif edir və xahiş edir.\nHər sözünə uyğun cavabı seç.'))),
  ],
  // Dərs 2 — I like coffee. · I don't like milk. · Do you like tea? · sugar. Vəziyyətlər: ofis; kafe; {G} ilə mesaj.
  a1_en_b6_d2: [
    task('b6_d2_p1',
      choiceTask('Cavabı seç', 'Do you like…? sualına do ilə cavab verirsən: Yes, I do.', 'Ofisdə {B} qəhvə hazırlayır və səndən soruşur: “Do you like coffee?”\nSən qəhvə sevirsən. Nə deyirsən?', ['Yes, I like.', 'Yes, I do.', 'Yes, I am.'], 'Yes, I do.',
        { 'Yes, I like.': ['Qısa cavabda like təkrar olunmur.', 'do'], 'Yes, I am.': ['Yes, I am. — Are you…? sualının cavabıdır.', 'do'] }, ex('Yes, I do.', 'Sual do ilə başlayır — qısa cavabda da do.', 'Do you like coffee? — Yes, I do.', 'Do you like coffee? — Yes, I do.'), { speaker: 'B', hint: 'Sual Do ilə başlayır. Cavabda hansı söz gəlir?' }),
      choiceTask('Cavabı seç', 'Nəzakətlə imtina etdin və səbəbini dedin.', 'Kafedə işçi sənə süd təklif edir: “Milk?”\nSən süd sevmirsən. Nə deyirsən?', ["No, thanks. I not like milk.", "No, thanks. I don't like milk.", "No, thanks. I'm not like milk."], "No, thanks. I don't like milk.",
        { "No, thanks. I not like milk.": ['“Sevmirəm” deyəndə don’t lazımdır.', 'do'], "No, thanks. I'm not like milk.": ['like ilə am işlənmir.', 'be'] }, ex("No, thanks. I don't like milk.", 'Sevmirəm — I don’t like.', "I don't like milk. — düzdür; I not like milk. — olmur.", "Milk? — No, thanks. I don't like milk."), { speaker: undefined, hint: 'Sevmirəm ingiliscə necədir? am lazımdır, yoxsa don’t?' })),
    task('b6_d2_p2',
      choiceTask('Düz cümləni seç', 'Sevmirəm — I don’t like.', '{F} sənə süd təklif edir. Sən demək istəyirsən: “Süd sevmirəm.”\nHansı cümlə düzdür?', ["I'm not like milk.", 'I no like milk.', "I don't like milk."], "I don't like milk.",
        { "I'm not like milk.": ['like ilə am işlənmir.', 'be'], 'I no like milk.': ['“Sevmirəm” deyəndə don’t lazımdır.', 'do'] }, ex("I don't like milk.", 'Sevmirəm — I don’t like + şey.', "I don't like milk. — düzdür; I no like milk. — olmur.", "Milk? — No, thanks. I don't like milk."), { hint: '“Sevmirəm” deyəndə like-dan əvvəl hansı söz gəlir?' }),
      choiceTask('Düz cümləni seç', 'Sevirəm — I like.', 'Kafedə {B} soruşur ki, çay sevirsənmi. Sən demək istəyirsən: “Çay sevirəm.”\nHansı cümlə düzdür?', ['I like tea.', 'I am like tea.', 'Me like tea.'], 'I like tea.',
        { 'I am like tea.': ['like ilə am işlənmir.', 'be'], 'Me like tea.': ['Cümlənin əvvəlində “mən” — I, me yox.', 'pronoun'] }, ex('I like tea.', 'Sevirəm — I like + şey; am yoxdur, əvvəldə I gəlir.', 'I like tea. — düzdür; I am like tea. — olmur.', 'Do you like tea? — Yes, I do. I like tea.'), { hint: 'like özü “sevirəm” deməkdir. Ona nəsə lazımdır?' })),
    task('b6_d2_p3',
      reply(matchTask('Mesajlar', '{G:gen} hər mesajına uyğun cavab verdin.', [{ en: 'Do you like tea?', az: 'Yes, I do.', from: 'G' }, { en: 'Do you like milk?', az: "No, I don't.", from: 'G' }, { en: 'Tea or coffee?', az: 'Tea, please.', from: 'G' }], ['Yes, I am.'],
        'Do you like…? — Yes, I do.; Do you like…? — Yes, I do. / No, I don\'t.; seçim sualına — seçdiyin şey.', "Do you like tea? — Yes, I do.; Do you like milk? — No, I don't.", 'Do you like tea? — Yes, I do.', 'Axşam {G} sənə çay dəvəti yazır.\nHər mesajına uyğun cavabı seç.')),
      reply(matchTask('Söhbət', '{B:gen} hər sözünə uyğun cavab verdin.', [{ en: 'Do you like milk?', az: "No, I don't.", from: 'B' }, { en: 'Sugar?', az: 'Yes, please.', from: 'B' }, { en: 'Coffee or juice?', az: 'Coffee, please.', from: 'B' }], ['Yes, I like.'],
        "Do you like…? — No, I don't.; təklifə — Yes, please.; seçim sualına — seçdiyin şey.", "Do you like milk? — No, I don't.; Sugar? — Yes, please.", "Do you like milk? — No, I don't.", 'Ofisdə {B} içki hazırlayır və səndən soruşur.\nHər sözünə uyğun cavabı seç.'))),
    task('b6_d2_p4',
      { type: 'choice', speaker: 'F', title: 'Səhnədə tap', why: 'I don’t like milk. — süd sevmir; Tea, please. — çay istəyir.', hint: '{F} iki şey deyir: nəyi sevmir və nə istəyir.',
        prompt: 'Səhər yeməyidir. {F} deyir: “I don\'t like milk. Tea, please.”\n{F:dat} nə verəcəksən? Süfrədə toxun.',
        options: ['çay', 'süd', 'şirə'], answer: 'çay', drawn: table(TOP, ['çay', 'süd', 'şirə']),
        variants: [
          pick('süd', '{F} süd sevmir: I don’t like milk. O, çay istəyir: Tea, please.', ex('çay', 'I don’t like — sevmirəm: {F} südü sevmir, çay istəyir.', "I like milk. — süd sevirəm; I don't like milk. — süd sevmirəm.", "I don't like milk. Tea, please."), 'do'),
          pick('şirə', '{F} şirə demədi. O, çay istəyir: Tea, please.', ex('çay', 'Tea, please. — çay istəyir.', 'tea — çay; milk — süd; juice — şirə.', "I don't like milk. Tea, please."), 'meaning'),
        ] },
      { type: 'choice', speaker: 'B', title: 'Səhnədə tap', why: 'I don’t like milk. — süd sevmir; Juice, please. — şirə istəyir.', hint: '{B} iki şey deyir: nəyi sevmir və nə istəyir.',
        prompt: 'Bazar günü səhər yeməyidir. {B} deyir: “I don\'t like milk. Juice, please.”\n{B:dat} nə verəcəksən? Süfrədə toxun.',
        options: ['çay', 'süd', 'şirə'], answer: 'şirə', drawn: table(TOP, ['çay', 'süd', 'şirə']),
        variants: [
          pick('süd', '{B} süd sevmir: I don’t like milk. O, şirə istəyir: Juice, please.', ex('şirə', 'I don’t like — sevmirəm: {B} südü sevmir, şirə istəyir.', "I like milk. — süd sevirəm; I don't like milk. — süd sevmirəm.", "I don't like milk. Juice, please."), 'do'),
          pick('çay', '{B} çay demədi. O, şirə istəyir: Juice, please.', ex('şirə', 'Juice, please. — şirə istəyir.', 'juice — şirə; tea — çay; milk — süd.', "I don't like milk. Juice, please."), 'meaning'),
        ] }),
  ],
  // Dərs 3 — I like apples. · It's an orange. · bananas · lemons. Vəziyyətlər: mağaza; {B:gen} çantası; mesaj.
  a1_en_b6_d3: [
    task('b6_d3_p1',
      choiceTask('Düz cümləni seç', 'Ümumiyyətlə sevəndə cəm: I like oranges.', 'Mağazada meyvə alırsan. {F:dat} demək istəyirsən: “Portağal sevirəm.”\nHansı cümlə düzdür?', ['I like orange.', 'I like oranges.', 'I am like oranges.'], 'I like oranges.',
        { 'I like orange.': ['Ümumiyyətlə sevəndə cəm: oranges.', 'plural'], 'I am like oranges.': ['like ilə am işlənmir.', 'be'] }, ex('I like oranges.', 'Meyvəni ümumiyyətlə sevəndə sonuna -s gəlir.', 'I like oranges. — düzdür; I like orange. — olmur.', 'Do you like oranges? — Yes, I do. I like oranges.'), { hint: 'Bir portağalı yox, portağalı ümumiyyətlə sevirsən.' }),
      choiceTask('Düz cümləni seç', 'Ümumiyyətlə sevəndə cəm: I like apples.', 'Kafedə meyvə şirəsi içirsən. {B:dat} demək istəyirsən: “Alma sevirəm.”\nHansı cümlə düzdür?', ['I am like apples.', 'I like apples.', 'I like the apples.'], 'I like apples.',
        { 'I like the apples.': ['Ümumiyyətlə sevəndə the olmur.', 'article'], 'I am like apples.': ['like ilə am işlənmir.', 'be'] }, ex('I like apples.', 'Meyvəni ümumiyyətlə sevəndə sonuna -s gəlir.', 'I like apples. — düzdür; I like the apples. — burada olmur.', 'Do you like apples? — Yes, I do. I like apples.'), { hint: 'Almanı ümumiyyətlə sevirsən. the və am lazımdır?' })),
    task('b6_d3_p2',
      choiceTask('Cavabı seç', 'Sait səsdən əvvəl an: It’s an apple.', 'Ofisdə {B} sənin masandakı meyvəni göstərib soruşur: “What\'s this?”\nBu, almadır. Nə deyirsən?', ["It's a apple.", "It's an apple.", "It's apple."], "It's an apple.",
        { "It's a apple.": ['apple sait səslə başlayır — an.', 'article'], "It's apple.": ['Bir şeyin adından əvvəl a/an lazımdır.', 'article'] }, ex("It's an apple.", 'Bir meyvə — a/an; sait səsdən əvvəl an.', "It's an apple. — düzdür; It's a apple. — olmur.", "What's this? — It's an apple."), { speaker: 'B', hint: 'apple sait səslə başlayır. a, yoxsa an?' }),
      choiceTask('Cavabı seç', 'Sait səsdən əvvəl an: It’s an orange.', 'Mağazada {F} səninlə oyun oynayır: meyvəni göstərib soruşur: “What\'s this?”\nBu, portağaldır. Nə deyirsən?', ["It's orange.", "It's a orange.", "It's an orange."], "It's an orange.",
        { "It's a orange.": ['orange sait səslə başlayır — an.', 'article'], "It's orange.": ['It’s orange. — “narıncıdır” (rəng). Meyvə: an orange.', 'article'] }, ex("It's an orange.", 'Bir meyvə — an + orange; an olmasa, rəng olur.', "It's an orange. — portağaldır; It's orange. — narıncıdır.", "What's this? — It's an orange."), { speaker: 'F', hint: 'orange sait səslə başlayır. Meyvə, yoxsa rəng?' })),
    task('b6_d3_p3',
      reply(matchTask('Mesajlar', '{G:gen} hər mesajına uyğun cavab verdin.', [{ en: 'Do you like lemons?', az: "No, I don't.", from: 'G' }, { en: 'Apples or bananas?', az: 'Apples, please.', from: 'G' }, { en: "What's this?", az: "It's an orange.", from: 'G' }], ['Yes, I like.'],
        "Do you like…? — No, I don't.; seçim sualına — seçdiyin şey; What's this? — It's an…", "Do you like lemons? — No, I don't.; Apples or bananas? — Apples, please.", "Do you like lemons? — No, I don't.", '{G} mağazadan sənə mesaj yazır, şəkil göndərir.\nHər mesajına uyğun cavabı seç.')),
      reply(matchTask('Söhbət', '{B:gen} hər sözünə uyğun cavab verdin.', [{ en: 'Do you like apples?', az: 'Yes, I do.', from: 'B' }, { en: 'Oranges or lemons?', az: 'Oranges, please.', from: 'B' }, { en: 'Tea?', az: 'No, thanks.', from: 'B' }], ["It's a orange."],
        'Do you like…? — Yes, I do.; seçim sualına — seçdiyin şey; təklifə — No, thanks.', 'Do you like apples? — Yes, I do.; Tea? — No, thanks.', 'Oranges or lemons? — Oranges, please.', 'Ofisdə {B} meyvə qabını gətirib səndən soruşur.\nHər sözünə uyğun cavabı seç.'))),
    task('b6_d3_p4',
      { type: 'drag', heard: { who: 'F' }, title: 'Qutuya qoy', why: 'I like — sevir; I don’t like — sevmir: alma və portağal sevir, banan sevmir.', hint: 'Hər meyvədə qulaq as: like — sevir, don’t like — sevmir.',
        prompt: 'Bazarda {F} meyvə dadır.\nHər meyvəni öz qutusuna qoy.', audio: "I like apples. I like oranges. I don't like bananas.",
        people: [{ id: 'alma', label: 'alma' }, { id: 'portağal', label: 'portağal' }, { id: 'banan', label: 'banan' }], chips: ['Sevir', 'Sevmir'], boxes: { Sevir: '👍', Sevmir: '👎' },
        answers: { alma: 'Sevir', portağal: 'Sevir', banan: 'Sevmir' },
        variants: [
          each('alma', '{F} almanı sevir: I like apples.', LIKE_A), each('portağal', '{F} portağalı sevir: I like oranges.', LIKE_A), each('banan', '{F} bananı sevmir: I don’t like bananas.', LIKE_A),
        ] },
      { type: 'drag', heard: { who: 'B' }, title: 'Qutuya qoy', why: 'I like — sevir; I don’t like — sevmir: portağal və limon sevir, banan sevmir.', hint: 'Hər meyvədə qulaq as: like — sevir, don’t like — sevmir.',
        prompt: 'Ofisdə {B} meyvə qabına baxır.\nHər meyvəni öz qutusuna qoy.', audio: "I like oranges. I don't like bananas. I like lemons.",
        people: [{ id: 'portağal', label: 'portağal' }, { id: 'banan', label: 'banan' }, { id: 'limon', label: 'limon' }], chips: ['Sevir', 'Sevmir'], boxes: { Sevir: '👍', Sevmir: '👎' },
        answers: { portağal: 'Sevir', banan: 'Sevmir', limon: 'Sevir' },
        variants: [
          each('portağal', '{B} portağalı sevir: I like oranges.', LIKE_B), each('banan', '{B} bananı sevmir: I don’t like bananas.', LIKE_B), each('limon', '{B} limonu sevir: I like lemons.', LIKE_B),
        ] }),
  ],
  // Dərs 4 — I'm hungry. · I'm thirsty. · bread · cheese · eggs. Vəziyyətlər: idmandan sonra; ofis; mesaj.
  a1_en_b6_d4: [
    task('b6_d4_p1',
      choiceTask('Düz cümləni seç', 'Acam — I’m hungry.', 'İdman zalından çıxırsan. {B:dat} demək istəyirsən: “Acmışam.”\nHansı cümlə düzdür?', ['I hungry.', "I'm hungry.", 'I have hungry.'], "I'm hungry.",
        { 'I hungry.': ['am lazımdır: I’m hungry.', 'be'], 'I have hungry.': ['Acam — I’m hungry; have yox.', 'literal'] }, ex("I'm hungry.", 'hungry “ac” deməkdir; “-am” hissəsini I’m verir.', "I'm hungry. — düzdür; I have hungry. — olmur.", "I'm hungry. — Me too!"), { hint: 'Acam — I’m + hungry. have lazımdır?' }),
      choiceTask('Düz cümləni seç', 'Susamışam — I’m thirsty.', 'İdmandan sonra {F:dat} demək istəyirsən: “Susamışam.”\nHansı cümlə düzdür?', ['I have thirsty.', 'I thirsty.', "I'm thirsty."], "I'm thirsty.",
        { 'I thirsty.': ['am lazımdır: I’m thirsty.', 'be'], 'I have thirsty.': ['Susamışam — I’m thirsty; have yox.', 'literal'] }, ex("I'm thirsty.", 'thirsty “susuz” deməkdir; “-am” hissəsini I’m verir.', "I'm thirsty. — düzdür; I have thirsty. — olmur.", "I'm thirsty. Water, please."), { hint: 'Susamışam — I’m + thirsty. have lazımdır?' })),
    task('b6_d4_p2',
      choiceTask('Cavabı seç', 'Sən də acsan: Me too!', 'Ofisdə günortadır. {B} deyir: “I\'m hungry.”\nSən də acsan. Nə deyirsən?', ['I too!', 'Me too!', 'Yes, I do.'], 'Me too!',
        { 'I too!': ['“Mən də” — Me too!', 'pronoun'], 'Yes, I do.': ['Yes, I do. — Do you…? sualının cavabıdır.', 'reply'] }, ex('Me too!', 'Qısa “mən də” — Me too!', "I'm hungry. — Me too!", "I'm hungry. — Me too!"), { speaker: 'B', hint: '“Mən də” ingiliscə iki sözdür.' }),
      choiceTask('Cavabı seç', 'Seçdin: Cheese, please.', 'Ofisdə nahar fasiləsidir. {G} soruşur: “Bread or cheese?”\nNəzakətlə necə cavab verirsən?', ['Yes, please.', 'Please, cheese.', 'Cheese, please.'], 'Cheese, please.',
        { 'Yes, please.': ['Bu, hə/yox sualı deyil — seçdiyin şeyi de.', 'reply'], 'Please, cheese.': ['Anlaşılır, amma please adətən sonda deyilir — belə daha təbiidir.', 'order'] }, ex('Cheese, please.', 'or — “yoxsa”: cavabda seçdiyin şeyin adı, sonda please.', 'Cheese, please. — düzdür; Yes, please. — burada olmur.', 'Bread or cheese? — Cheese, please.'), { speaker: 'G', hint: 'Sualda or var — bu, seçim sualıdır.' })),
    task('b6_d4_p3',
      reply(matchTask('Mesajlar', '{B:gen} hər mesajına uyğun cavab verdin.', [{ en: 'Are you hungry?', az: 'Yes, I am.', from: 'B' }, { en: 'Water or juice?', az: 'Water, please.', from: 'B' }, { en: "I'm thirsty.", az: 'Me too!', from: 'B' }], ['Yes, I do.'],
        'Are you…? — Yes, I am.; seçim sualına — seçdiyin şey; “susamışam” deyənə — Me too!', 'Are you hungry? — Yes, I am.; I\'m thirsty. — Me too!', 'Are you hungry? — Yes, I am.', 'Axşam {B} sənə mesajlar yazır.\nHər mesajına uyğun cavabı seç.')),
      reply(matchTask('Mesajlar', '{F:gen} hər mesajına uyğun cavab verdin.', [{ en: 'Are you thirsty?', az: 'Yes, I am.', from: 'F' }, { en: 'Bread or cheese?', az: 'Cheese, please.', from: 'F' }, { en: "I'm hungry.", az: 'Me too!', from: 'F' }], ["I'm too!"],
        'Are you…? — Yes, I am.; seçim sualına — seçdiyin şey; “acmışam” deyənə — Me too!', 'Are you thirsty? — Yes, I am.; I\'m hungry. — Me too!', "I'm hungry. — Me too!", '{F} kafedən sənə mesajlar yazır.\nHər mesajına uyğun cavabı seç.'))),
    task('b6_d4_p4',
      { type: 'choice', speaker: 'G', title: 'Səhnədə tap', why: 'Can I have the cheese, please? — pendir istəyir.', hint: 'Cümlənin sonuna qulaq as: {G} nəyi istəyir?',
        prompt: '{G} idmandan gəlib. {G} deyir: “I\'m hungry. Can I have the cheese, please?”\nO nə istəyir? Süfrədə toxun.',
        options: ['çörək', 'pendir', 'yumurta'], answer: 'pendir', drawn: table(BOTTOM, ['çörək', 'pendir', 'yumurta']),
        variants: [
          pick('çörək', 'Cümlədə bread yox, cheese var: pendir.', ex('pendir', 'cheese — pendir; bread — çörək.', 'Can I have the cheese, please? — pendiri verə bilərsən?', "I'm hungry. Can I have the cheese, please?"), 'meaning'),
          pick('yumurta', 'Cümlədə eggs yox, cheese var: pendir.', ex('pendir', 'cheese — pendir; eggs — yumurta.', 'Can I have the cheese, please? — pendiri verə bilərsən?', "I'm hungry. Can I have the cheese, please?"), 'meaning'),
        ] },
      { type: 'choice', speaker: 'F', title: 'Səhnədə tap', why: 'Can I have the eggs, please? — yumurta istəyir.', hint: 'Cümlənin sonuna qulaq as: {F} nəyi istəyir?',
        prompt: 'Səhər {F} işə gedir. {F} deyir: “I\'m hungry. Can I have the eggs, please?”\nO nə istəyir? Süfrədə toxun.',
        options: ['çörək', 'pendir', 'yumurta'], answer: 'yumurta', drawn: table(BOTTOM, ['çörək', 'pendir', 'yumurta']),
        variants: [
          pick('çörək', 'Cümlədə bread yox, eggs var: yumurta.', ex('yumurta', 'eggs — yumurta; bread — çörək.', 'Can I have the eggs, please? — yumurtaları verə bilərsən?', "I'm hungry. Can I have the eggs, please?"), 'meaning'),
          pick('pendir', 'Cümlədə cheese yox, eggs var: yumurta.', ex('yumurta', 'eggs — yumurta; cheese — pendir.', 'Can I have the eggs, please? — yumurtaları verə bilərsən?', "I'm hungry. Can I have the eggs, please?"), 'meaning'),
        ] }),
  ],
  // Dərs 5 — Anything else? · That's all, thanks. · sandwich · salad. Vəziyyətlər: vağzal kafesi; ofisin kafesi; dostun üçün sifariş.
  a1_en_b6_d5: [
    task('b6_d5_p2',
      choiceTask('Cavabı seç', 'Nəzakətlə dedin ki, başqa heç nə lazım deyil.', 'Ofisin kafesində işçi qəhvəni verir: “Anything else?”\nSənə başqa heç nə lazım deyil. Nəzakətlə nə deyirsən?', ["It's all, thanks.", 'No.', "That's all, thanks."], "That's all, thanks.",
        { "It's all, thanks.": ['Bu qədər — That’s all.', 'literal'], 'No.': ['Yalnız “No.” sərt səslənir. thanks əlavə et.', 'polite'] }, ex("That's all, thanks.", 'Başqa heç nə istəmirsənsə: That’s all, thanks.', "That's all, thanks. — düzdür; It's all. — olmur.", "Anything else? — That's all, thanks."), { hint: 'Kafedə “bu qədər, sağ ol” necə deyilir?' }),
      choiceTask('Cavabı seç', 'Su da istədin: Yes, water, please.', 'Ofisin kafesində işçi sendviçi verir: “Anything else?”\nSən su da istəyirsən. Nə deyirsən?', ['Yes.', "That's all, thanks.", 'Yes, water, please.'], 'Yes, water, please.',
        { 'Yes.': ['Yes dedin. Nə istədiyini də de.', 'missing'], "That's all, thanks.": ['Sən su da istəyirsən — onu de.', 'situation'] }, ex('Yes, water, please.', 'Başqa nəsə istəyirsənsə: Yes, + istədiyin şey + please.', 'Anything else? — Yes, water, please.', 'Anything else? — Yes, water, please.'), { hint: 'Sən nəsə də istəyirsən. Yes-dən sonra nə gəlir?' })),
    task('b6_d5_p3',
      reply(matchTask('Kafedə', 'İşçinin hər sözünə uyğun cavab verdin.', [{ en: 'Anything else?', az: "That's all, thanks.", from: 'other' }, { en: 'Are you hungry?', az: 'Yes, I am.', from: 'other' }, { en: 'Tea or coffee?', az: 'Coffee, please.', from: 'other' }], ['Yes, I do.'],
        'Başqa heç nə istəmirsənsə — That’s all, thanks.; Are you…? — Yes, I am.; seçim sualına — seçdiyin şey.', "Anything else? — That's all, thanks.", 'Are you hungry? — Yes, I am.', 'Vağzalın kafesində işçi sənə suallar verir.\nHər sözünə uyğun cavabı seç.')),
      reply(matchTask('Mesajlar', '{F:gen} hər mesajına uyğun cavab verdin.', [{ en: 'Coffee or tea?', az: 'Tea, please.', from: 'F' }, { en: 'Anything else?', az: 'Yes, a sandwich, please.', from: 'F' }, { en: 'Are you thirsty?', az: 'Yes, I am.', from: 'F' }], ["No, I don't."],
        'Seçim sualına — seçdiyin şey; başqa nəsə istəyirsənsə — Yes, + şey + please.; Are you…? — Yes, I am.', 'Anything else? — Yes, a sandwich, please.', 'Coffee or tea? — Tea, please.', '{F} kafedən sənin üçün sifariş verir və sənə yazır.\nHər mesajına uyğun cavabı seç.'))),
    task('b6_d5_p4',
      { type: 'choice', heard: { who: 'B' }, title: 'Vərəqdə işarələ', why: '{B} sendviç və su istədi: Can I have a sandwich, please? Water, please.', hint: '{B} neçə şey istəyir? please-dən əvvəlki sözlərə qulaq as.',
        prompt: 'Kafedə {B} sifariş verir.\n{B} nə istədi? Vərəqdə işarələ.', audio: ORDER_A,
        options: ['sendviç', 'salat', 'qəhvə', 'su'], answer: 'sendviç, su', sheet: { title: 'SİFARİŞ', subtitle: 'Dil kafesi · {B}', answers: ['sendviç', 'su'] },
        variants: [
          each('sendviç', '{B} sendviç istədi: Can I have a sandwich, please?', SHEET_A),
          each('salat', '{B} salat istəmədi. O dedi: Can I have a sandwich, please?', SHEET_A),
          each('qəhvə', '{B} qəhvə istəmədi. O dedi: Water, please. That’s all, thanks.', SHEET_A),
          each('su', '{B} su da istədi: Water, please.', SHEET_A),
        ] },
      { type: 'choice', heard: { who: 'F' }, title: 'Vərəqdə işarələ', why: '{F} sendviç və çay istədi: Can I have a sandwich, please? Tea, please.', hint: '{F} neçə şey istəyir? please-dən əvvəlki sözlərə qulaq as.',
        prompt: 'Hava limanının kafesində {F} sifariş verir.\n{F} nə istədi? Vərəqdə işarələ.', audio: ORDER_B,
        options: ['çay', 'sendviç', 'pendir', 'şirə'], answer: 'çay, sendviç', sheet: { title: 'SİFARİŞ', subtitle: 'Hava limanı kafesi · {F}', answers: ['çay', 'sendviç'] },
        variants: [
          each('çay', '{F} çay da istədi: Tea, please.', SHEET_B),
          each('sendviç', '{F} sendviç istədi: Can I have a sandwich, please?', SHEET_B),
          each('pendir', '{F} pendir istəmədi. O dedi: Can I have a sandwich, please?', SHEET_B),
          each('şirə', '{F} şirə istəmədi. O dedi: Tea, please. That’s all, thanks.', SHEET_B),
        ] }),
    task('b6_d5_p5',
      choiceTask('Menyudan seç', '{F} acdır və salat sevmir: sendviç uyğundur.', 'Kafedə {F} deyir: “I\'m hungry. I don\'t like salad.”\nMenyuda ona yemək seç.', ['Sandwich', 'Salad', 'Coffee', 'Juice'], 'Sandwich',
        { Salad: ['{F} salat sevmir: I don’t like salad. O acdır, ona sendviç lazımdır.', 'meaning'], Coffee: ['{F} acdır: ona yemək lazımdır. Coffee — içkidir.', 'situation'], Juice: ['{F} acdır: ona yemək lazımdır. Juice — içkidir.', 'situation'] },
        ex('Sandwich', 'I’m hungry — acam: yemək lazımdır. I don’t like salad — salat olmaz.', "hungry — ac; I don't like salad. — salat sevmirəm.", "I'm hungry. I don't like salad. — A sandwich, please."),
        { speaker: 'F', menu: true, hint: '{F} acdır — ona yemək lazımdır. Hansını sevmir?' }),
      choiceTask('Menyudan seç', '{G} susayıb və süd sevmir: şirə uyğundur.', 'Ofisin kafesində {G} deyir: “I\'m thirsty. I don\'t like milk.”\nMenyuda ona içki seç.', ['Salad', 'Milk', 'Sandwich', 'Juice'], 'Juice',
        { Milk: ['{G} süd sevmir: I don’t like milk. O susayıb, ona şirə lazımdır.', 'meaning'], Salad: ['{G} susayıb: ona içki lazımdır. Salad — yeməkdir.', 'situation'], Sandwich: ['{G} susayıb: ona içki lazımdır. Sandwich — yeməkdir.', 'situation'] },
        ex('Juice', 'I’m thirsty — susamışam: içki lazımdır. I don’t like milk — süd olmaz.', "thirsty — susamış; I don't like milk. — süd sevmirəm.", "I'm thirsty. I don't like milk. — Juice, please."),
        { speaker: 'G', menu: true, hint: '{G} susayıb — ona içki lazımdır. Hansını sevmir?' })),
  ],
  // Dərs 6 — It's delicious! · I'm full. · soup · cake. Vəziyyətlər: {F:gen} evində tort; restoranda şorba; doymaq.
  a1_en_b6_d6: [
    task('b6_d6_p1',
      choiceTask('Düz cümləni seç', 'Doymuşam — I’m full.', 'Restoranda yeməyini bitirmisən. Ofisianta demək istəyirsən: “Doymuşam.”\nHansı cümlə düzdür?', ['I full.', 'I have full.', "I'm full."], "I'm full.",
        { 'I full.': ['am lazımdır: I’m full.', 'be'], 'I have full.': ['Doymuşam — I’m full; have yox.', 'literal'] }, ex("I'm full.", 'full “tox, doymuş” deməkdir; “-am” hissəsini I’m verir.', "I'm full. — düzdür; I have full. — olmur.", "More soup? — No, thanks. I'm full."), { hint: 'hungry kimi: I’m + söz. have lazımdır?' }),
      choiceTask('Düz cümləni seç', 'Yeməyi tərifləyirsən: It’s delicious!', '{F:gen} evində tort dadırsan. Demək istəyirsən: “Çox dadlıdır!”\nHansı cümlə düzdür?', ["It's delicious!", 'It delicious!', "It's a delicious!"], "It's delicious!",
        { 'It delicious!': ['’s lazımdır: It’s delicious!', 'be'], "It's a delicious!": ['delicious-dan əvvəl a gəlmir.', 'article'] }, ex("It's delicious!", 'It’s = It is; sonra delicious.', "It's delicious! — düzdür; It delicious. — olmur.", "Oh, it's delicious!"), { hint: 'It’s + delicious. Arada söz lazımdır?' })),
    task('b6_d6_p2',
      choiceTask('Cavabı seç', 'Nəzakətlə imtina etdin: No, thanks. I’m full.', '{F:gen} evində axşam yeməyidir. {F} soruşur: “More cake?”\nSən doymusan. Nə deyirsən?', ['No.', "Yes, I'm full.", "No, thanks. I'm full."], "No, thanks. I'm full.",
        { 'No.': ['Yalnız “No.” quru səslənir: No, thanks.', 'polite'], "Yes, I'm full.": ['Yes desən, sənə yenə tort qoyacaqlar.', 'situation'] }, ex("No, thanks. I'm full.", 'Nəzakətlə imtina: No, thanks. və səbəb — I’m full.', "More cake? — No, thanks. I'm full.", "More cake? — No, thanks. I'm full."), { speaker: 'F', hint: 'Daha istəmirsən. Nəzakətlə necə deyirsən?' }),
      choiceTask('Cavabı seç', 'Razılaşdın və acdığını dedin.', 'Restorandasan. Ofisiant soruşur: “Soup?”\nSən acsan. Nə deyirsən?', ["Yes, please. I'm full.", "Yes, please. I'm hungry.", "No, thanks. I'm hungry."], "Yes, please. I'm hungry.",
        { "Yes, please. I'm full.": ['Sən acsan: hungry. full — tox.', 'meaning'], "No, thanks. I'm hungry.": ['Acsansa, şorbanı istəyirsən: Yes, please.', 'situation'] }, ex("Yes, please. I'm hungry.", 'Razılaşırsan və acdığını deyirsən.', "I'm hungry. — acmışam; I'm full. — doymuşam.", "Soup? — Yes, please. I'm hungry."), { speaker: undefined, hint: 'hungry — ac, full — tox. Sən hansısan?' })),
    task('b6_d6_p3',
      reply(matchTask('Süfrə arxasında', '{B:gen} hər sözünə uyğun cavab verdin.', [{ en: 'More soup?', az: "No, thanks. I'm full.", from: 'B' }, { en: 'Do you like the cake?', az: "Yes! It's delicious!", from: 'B' }, { en: 'Tea?', az: 'Yes, please.', from: 'B' }], ['Yes, I am.'],
        'Doymusansa — No, thanks. I’m full.; Do you like…? — tərif; təklifə — Yes, please.', "More soup? — No, thanks. I'm full.", "Do you like the cake? — Yes! It's delicious!", '{B:gen} evində axşam yeməyidir. {B} sənə suallar verir.\nHər sözünə uyğun cavabı seç.')),
      reply(matchTask('Mesajlar', '{G:gen} hər mesajına uyğun cavab verdin.', [{ en: 'Are you hungry?', az: "No, I'm not. I'm full.", from: 'G' }, { en: 'Do you like soup?', az: 'Yes, I do.', from: 'G' }, { en: 'Tea or coffee?', az: 'Tea, please.', from: 'G' }], ['Yes, I am full.'],
        'Doymusansa — No, I’m not. I’m full.; Do you like…? — Yes, I do.; seçim sualına — seçdiyin şey.', "Are you hungry? — No, I'm not. I'm full.", 'Tea or coffee? — Tea, please.', '{G} sənə mesajlar yazır.\nHər mesajına uyğun cavabı seç.'))),
  ],
  // Dərs 7 — What's your favorite food? · My favorite drink is tea. · pizza · chocolate. Vəziyyətlər: {B} ilə mesaj; {G} ilə mesaj; sevimli içki.
  a1_en_b6_d7: [
    task('b6_d7_p1',
      choiceTask('Düz cümləni seç', 'Yazdın: My favorite food is pizza.', '{B} soruşur: “What\'s your favorite food?”\nSən ən çox pizzanı sevirsən. Hansı cavab düzdür?', ['My favorite food pizza.', 'My favorite food is pizza.', 'My the favorite food is pizza.'], 'My favorite food is pizza.',
        { 'My favorite food pizza.': ['is lazımdır: My favorite food is…', 'be'], 'My the favorite food is pizza.': ['my ilə the birlikdə gəlmir.', 'article'] }, ex('My favorite food is pizza.', 'My favorite + food + is + ad.', 'My favorite food is pizza. — düzdür; My favorite food pizza. — olmur.', "What's your favorite food? — My favorite food is pizza."), { speaker: 'B', hint: 'My favorite + food + ? + pizza.' }),
      choiceTask('Düz cümləni seç', 'Yazdın: My favorite drink is coffee.', '{G} soruşur: “What\'s your favorite drink?”\nSən ən çox qəhvəni sevirsən. Hansı cavab düzdür?', ['My favorite drink are coffee.', 'Favorite drink is coffee.', 'My favorite drink is coffee.'], 'My favorite drink is coffee.',
        { 'My favorite drink are coffee.': ['Bir içki — is: My favorite drink is…', 'be'], 'Favorite drink is coffee.': ['my lazımdır: My favorite…', 'possessive'] }, ex('My favorite drink is coffee.', 'My favorite + drink + is + ad.', 'My favorite drink is coffee. — düzdür; My favorite drink are coffee. — olmur.', "What's your favorite drink? — My favorite drink is coffee."), { speaker: 'G', hint: 'Ən sevdiyim — my favorite. Sonra is.' })),
    task('b6_d7_p2',
      choiceTask('Sualı seç', 'Soruşdun: What’s your favorite drink?', 'Mesajda {B:abl} ən sevdiyi içkini soruşmaq istəyirsən.\nNə yazırsan?', ["What's you favorite drink?", "What's your favorite drink?", 'My favorite drink is tea.'], "What's your favorite drink?",
        { "What's you favorite drink?": ['“Sənin” — your: What’s your…?', 'possessive'], 'My favorite drink is tea.': ['Bu, cavabdır. Sən soruşursan.', 'situation'] }, ex("What's your favorite drink?", 'Soruşanda: What’s your favorite + drink?', "What's your favorite drink? — ən sevdiyin içki nədir?", "What's your favorite drink? — Tea!"), { hint: 'Soruşursan: What’s your…?' }),
      choiceTask('Sualı seç', 'Soruşdun: What’s your favorite food?', 'Mesajda {G:abl} ən sevdiyi yeməyi soruşmaq istəyirsən.\nNə yazırsan?', ['My favorite food is cake.', "What's your favorite food?", 'What your favorite food?'], "What's your favorite food?",
        { 'What your favorite food?': ['’s lazımdır: What’s your…?', 'be'], 'My favorite food is cake.': ['Bu, cavabdır. Sən soruşursan.', 'situation'] }, ex("What's your favorite food?", 'Soruşanda: What’s your favorite + food?', "What's your favorite food? — ən sevdiyin yemək nədir?", "What's your favorite food? — Cake!"), { hint: 'Soruşursan: What’s your…?' })),
    task('b6_d7_p3',
      reply(matchTask('Mesajlar', '{B:gen} hər mesajına uyğun cavab verdin.', [{ en: "What's your favorite drink?", az: 'My favorite drink is coffee.', from: 'B' }, { en: 'Do you like chocolate?', az: 'Yes, I do.', from: 'B' }, { en: "What's your favorite food?", az: 'My favorite food is pizza.', from: 'B' }], ['Yes, I am.'],
        'What’s your favorite…? — My favorite… is…; Do you like…? — Yes, I do.', "What's your favorite drink? — My favorite drink is coffee.", 'Do you like chocolate? — Yes, I do.', 'Axşam {B} sənə mesajlar yazır.\nHər mesajına uyğun cavabı seç.')),
      reply(matchTask('Mesajlar', '{G:gen} hər mesajına uyğun cavab verdin.', [{ en: 'Do you like pizza?', az: 'Yes, I do.', from: 'G' }, { en: "What's your favorite food?", az: 'My favorite food is pizza.', from: 'G' }, { en: "What's your favorite drink?", az: 'My favorite drink is coffee.', from: 'G' }], ['My favorite is food.'],
        'Do you like…? — Yes, I do.; What’s your favorite…? — My favorite… is…', "What's your favorite food? — My favorite food is pizza.", "What's your favorite drink? — My favorite drink is coffee.", '{G} sənə mesajlar yazır.\nHər mesajına uyğun cavabı seç.'))),
    task('b6_d7_p4',
      { type: 'write', title: 'Mesaj yaz', why: 'Yazdın: My favorite food is pizza.', hint: 'My favorite + food + is + yeməyin adı.',
        prompt: 'Ən sevdiyin yemək pizzadır.\n{F:dat} cavab yaz.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "What's your favorite food?" }], reply: 'Me too! 🍕' },
        tiles: ['My', 'favorite', 'food', 'is', 'drink', 'pizza'], emoji: ['🍕', '😋'], rule: said(myFavorite('food', 'pizza'), 'My favorite food is pizza.'),
        variants: [...favMistakes('food', 'My favorite food is pizza.', "What's your favorite food? — My favorite food is pizza."),
          v(String.raw`\bdrink\b`, 'Pizza içki deyil, yeməkdir: food. drink — içki.', 'My favorite food is pizza.', 'food — yemək; drink — içki.', 'My favorite food is pizza.', "What's your favorite food? — My favorite food is pizza.", 'meaning'),
          other('My favorite food is pizza.', ex('My favorite food is pizza.', 'My favorite + food + is + ad.', 'My favorite food is pizza. — ən sevdiyim yemək pizzadır.', "What's your favorite food? — My favorite food is pizza."))] },
      { type: 'write', title: 'Mesaj yaz', why: 'Yazdın: My favorite drink is coffee.', hint: 'My favorite + drink + is + içkinin adı.',
        prompt: 'Ən sevdiyin içki qəhvədir.\n{B:dat} cavab yaz.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "What's your favorite drink?" }], reply: 'Oh, nice! ☕' },
        tiles: ['My', 'favorite', 'drink', 'is', 'food', 'coffee'], emoji: ['☕', '😊'], rule: said(myFavorite('drink', 'coffee'), 'My favorite drink is coffee.'),
        variants: [...favMistakes('drink', 'My favorite drink is coffee.', "What's your favorite drink? — My favorite drink is coffee."),
          v(String.raw`\bfood\b`, 'Qəhvə yemək deyil, içkidir: drink. food — yemək.', 'My favorite drink is coffee.', 'food — yemək; drink — içki.', 'My favorite drink is coffee.', "What's your favorite drink? — My favorite drink is coffee.", 'meaning'),
          other('My favorite drink is coffee.', ex('My favorite drink is coffee.', 'My favorite + drink + is + ad.', 'My favorite drink is coffee. — ən sevdiyim içki qəhvədir.', "What's your favorite drink? — My favorite drink is coffee."))] }),
  ],
};
