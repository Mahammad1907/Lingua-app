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
      matchTask('Kim nə dedi?', 'Hər cümlədə başqa əşya var.', [{ en: "It's my key.", az: 'Bu mənim açarımdır.', from: 'B' }, { en: "It's an umbrella.", az: 'Bu çətirdir.', from: 'G' }, { en: "It's a bag.", az: 'Bu çantadır.', from: 'F' }], ['Bu kitabdır.'],
        'Hər cümlə başqa əşyanı deyir.', "It's my key. — açar; It's an umbrella. — çətir; It's a bag. — çanta.", "What's this? — It's a bag.", '{B} bacısının məktəb çantasını açır. {G}, {B} və {F} içindəkiləri göstərir.\nHər cümləyə mənasını qoş.')),
    task('b5_d1_p3',
      choiceTask('Nə soruşursan?', 'What’s this? — əşyanın nə olduğunu soruşur.', '{B:gen} otağında, masada tanımadığın bir əşya var.\n{B:abl} nə soruşursan?', ["What's this?", 'What this?', "Who's this?"], "What's this?",
        { 'What this?': 'Sualda is lazımdır: What’s this?', "Who's this?": 'Who’s this? adamı soruşur, əşyanı yox.' }, ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a book."), { hint: 'Düşün: soruşduğun şey adam deyil, əşyadır.' }),
      choiceTask('Nə soruşursan?', 'What’s this? — əşyanın nə olduğunu soruşur.', '{B:gen} otağında, rəfdə tanımadığın başqa bir əşya var.\n{B:abl} nə soruşursan?', ["Who's this?", "What's this?", 'What this?'], "What's this?",
        { 'What this?': 'Sualda is lazımdır: What’s this?', "Who's this?": 'Who’s this? adamı soruşur, əşyanı yox.' }, ex("What's this?", 'Əşyanın nə olduğunu What’s this? ilə soruşursan.', "What's this? — əşya; Who's this? — adam.", "What's this? — It's a pen."), { hint: 'Diqqət et: rəfdəki şey adam deyil — sualın düz qurulmasına bax.' })),
  ],
};
