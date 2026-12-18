// Bölmə 4 imtahanı (exam: true — Kömək və ipucu yoxdur, Təkrar turu yoxdur, keçid ≥70 %).
// Hər xəritə dərsindən (1–7) ən azı bir tapşırıq; dinlə + oxu + yaz + danış; yeni söz yoxdur.
import type { DesignLesson } from '../designLessonTypes';
import { ex, exact, other, pick } from '../unit1/build';
import { notices, own, resultTexts, said } from '../unit3/shared';
import { nameNoIs, nameOrder, noIt, NO_IT_MISTAKES, ownerNotIs, QUESTION_MISTAKES, wrongOwner } from './shared34';
import { AGE_NUMBER, ASK_AGE_MISTAKES, ASK_MISTAKES, HAVE_MISTAKES, haveReply } from './shared56';
import { anForConsonant, aForVowel, forField, heForShe, noArticle } from './shared78';

/** “Who's this?” / “Who's she?” about a woman. “Who this?” is not accepted. */
const WHO = String.raw`^(?:excuse me[,.]?\s*)?who(?:'s|’s|\s+is)\s+(?:this|she)\s*\??$`;
/** Photo caption: “This is my mother.” (also “She's my mother.”). */
const MY_MOTHER = String.raw`^(?:this\s+is|she(?:'s|’s|\s+is))\s+my\s+mother\s*[.!]?$`;

// Exam stage 1 (owner, 15 Dec 2026): a few sentences about a person, only Bölmə 4 words (name, age, job, family).
const SEP = String.raw`\s*[.,!]?\s*(?:and\s+|but\s+)?`;
const FIRST = String.raw`\p{L}[\p{L}'’-]*`;
const JOB = String.raw`(?:a\s+(?:teacher|student|doctor)|an\s+engineer)`;
const AGE_OR_JOB = String.raw`(?:${JOB}|${AGE_NUMBER}(?:\s+years\s+old)?)`;
const KIN1 = '(?:brother|son|daughter|friend|hus(?:band)|wi(?:fe))';
const KIN = String.raw`${KIN1}(?:\s+and\s+a\s+${KIN1})?`;
const DONT = String.raw`(?:don['’]?t|do\s+not)`;
/** One fact about a woman: “Her name is Nigar.”, “She's a student.”, “She's twenty.” */
const SHE_FACT = String.raw`(?:her\s+name\s+is\s+${FIRST}|she(?:'s|’s|\s+is)\s+${AGE_OR_JOB})`;
/** One more fact about the family. */
const FAMILY_FACT = String.raw`(?:${SHE_FACT}|his\s+name\s+is\s+${FIRST}|he(?:'s|’s|\s+is)\s+${AGE_OR_JOB}|i\s+have\s+a\s+${KIN}|i\s+${DONT}\s+have\s+a\s+${KIN})`;
/** “Do you have a sister?” → “Yes, I do. Her name is Nigar.” / “No, I don't. I have a brother.” + up to 3 more facts. */
const SISTER_MORE = String.raw`^(?:yes\s*[,.!]?\s*(?:i\s+do${SEP})?(?:i\s+have\s+a\s+sister${SEP})?${SHE_FACT}|no\s*[,.!]?\s*(?:i\s+${DONT}${SEP})?(?:i\s+${DONT}\s+have\s+a\s+sister${SEP})?(?:i\s+have\s+a\s+${KIN}|i\s+${DONT}\s+have\s+a\s+${KIN}))(?:${SEP}${FAMILY_FACT}){0,3}\s*[.!]?(?:\s*and\s+you\s*\??)?$`;
/** Photo caption with at least two facts: “This is my mother. Her name is Leyla. She's an engineer.” */
const MOTHER_MORE = String.raw`^(?:this\s+is|she(?:'s|’s|\s+is))\s+my\s+mother(?:\s*,\s*${FIRST})?${SEP}${SHE_FACT}(?:${SEP}${SHE_FACT}){1,2}\s*[.!]?$`;

export const exam: DesignLesson = {
  id: 'a1_en_b4_exam', order: 76, unit: 4, exam: true, title: 'Bölmə 4 imtahanı', section: 'Ailə və insanlar',
  notices,
  cards: [
    {
      type: 'intro', id: 'u4x_c01', badge: 'Bölmə 4 imtahanı', subtitle: 'Kömək yoxdur. Keçməsən, səhv bacarıqlar təkrara düşür və imtahanı yenidən verə bilərsən.', start: 'İmtahana başla',
      goals: [
        { icon: 'chat', text: 'Ailə, ad, yaş və peşə haqqında deyiləni anlayıram.' },
        { icon: 'wave', text: 'Kim olduğunu soruşur, ailəmi təqdim edir, yaşı soruşuram.' },
        { icon: 'bye', text: 'Ailəmdə kimin olduğunu, adını və peşəsini yazıram.' },
      ],
    },
    {
      type: 'voice', id: 'u4x_c02', replyBy: 'F', number: 2, title: 'Kim olduğunu soruş', why: 'Kim olduğunu soruşdun: Who’s this?',
      prompt: 'Parkda {f} ilə görüşürsən. Onun yanında tanımadığın bir qadın var.\n{F:abl} qadının kim olduğunu soruş.', reply: 'This is my friend.',
      rule: said(WHO, "Who's this?", "Who's she?"),
      variants: [
        { match: { pattern: String.raw`^who\s+(?:this|she)\b` }, short: 'Sualda is lazımdır: Who’s this?',
          explain: ex("Who's this?", 'Azərbaycancada “kimdir” bir sözdür; ingiliscə is ayrıca gəlir: Who’s.', "Who's this? — düzdür; Who this? — olmur.", "Who's this? — This is my friend.") },
        { match: { pattern: String.raw`^who(?:'s|’s|\s+is)\s+he\b` }, short: 'Qadın haqqında “she” deyilir.',
          explain: ex("Who's she?", 'Azərbaycancada ikisi də “o”dur, ingiliscə qadın üçün “she” gəlir.', "Who's she? — qadın; Who's he? — kişi.", "Who's she? — She's my sister.") },
        { match: { pattern: String.raw`^this\s+is\b` }, short: 'Bu cümlə təqdimdir, sual deyil.',
          explain: ex("Who's this?", 'Kim olduğunu soruşursan: Who’s this? This is isə cavabdır.', "Who's this? — sual; This is my friend. — cavab.", "Who's this? — This is my friend.") },
        other("Who's this?", ex("Who's this?", 'Kim olduğunu soruşanda Who’s this? deyilir.', "Who's this? — sual; This is my friend. — cavab.", "Who's this? — This is my friend.")),
      ],
    },
    {
      type: 'choice', id: 'u4x_c04', number: 4, title: 'Sözü tamamla', why: 'Bacının əri — her husband.',
      prompt: '{F} bacısını, sonra yanındakı kişini göstərir.\nHansı söz çatmır?', gap: { speaker: 'F', before: 'And this is', after: 'husband.' },
      options: ['his', 'her', "she's"], answer: 'her',
      variants: [
        pick('his', 'Ər qadınındır — her.', ex('And this is her husband.', 'Azərbaycancada ikisi də “onun”dur; ər bacınındır, qadının — her.', 'her husband — qadının əri; his wife — kişinin arvadı.', 'This is my sister. And this is her husband.')),
        pick("she's", 'She’s “odur” deməkdir, “onun” yox.', ex('And this is her husband.', '“Onun əri” üçün her lazımdır; she’s isə “odur” deməkdir.', "She's my sister. — odur; her husband — onun əri.", 'This is my sister. And this is her husband.')),
      ],
    },
    {
      type: 'write', id: 'u4x_c05', number: 5, keypad: true, title: 'Yaşı yığ', why: 'seven-TEEN — 17.',
      prompt: 'Tanış qızının yaşını deyir.\nEşitdiyin rəqəmi yığ.', audio: "My daughter? She's seventeen.", placeholder: 'Yaş',
      rule: exact('17'),
      variants: [
        { match: { pattern: '^70$' }, short: '17 və 70-i ayır.', explain: ex('17', 'Vurğu sondadır: seven-TEEN — 17.', 'seven-TEEN — 17; SEV-en-ty — 70.', "She's seventeen.") },
        other('Rəqəmləri bir-bir yoxla.', ex('17', 'seventeen — 17: vurğu sondadır.', 'seven-TEEN — 17; SEV-en-ty — 70.', "She's seventeen.")),
      ],
    },
    {
      type: 'write', id: 'u4x_c06', number: 6, title: 'Sualı qur', why: 'Sual Is this ilə başlayır.',
      prompt: '{F:gen} yanında kiçik qız var.\nSözlərdən sual qur: qızıdır?', placeholder: 'Sözlərə toxun',
      photo: { from: '{F} şəkil göndərdi', shows: 'dostun və yanında kiçik qız' },
      tiles: ['Is', 'this', 'you', 'daughter', 'This', 'your', 'is', '?'], rule: exact('Is this your daughter?'),
      variants: [
        ...QUESTION_MISTAKES('Is this your daughter?'),
        other('Sıra: Is this your daughter?', ex('Is this your daughter?', 'Əvvəl Is this, sonra your və ailə sözü.', 'Is this your daughter? — sual; This is my daughter. — cümlə.', 'Is this your son?')),
      ],
    },
    {
      type: 'voice', id: 'u4x_c07', speaker: 'F', number: 7, title: 'Qısa cavab ver', why: "Qısa “xeyr” cavabı verdin: No, it isn't.",
      prompt: 'Video zəngdə {f} sənin şəklinə baxır. Şəkildəki kişi sənin babandır, atan deyil.\nQısa cavab ver.', audio: 'Is this your father?', reply: 'Oh, OK!',
      rule: said(noIt('he', 'grandfather'), "No, it isn't.", "No, it isn't. He's my grandfather."),
      variants: [
        ...NO_IT_MISTAKES("No, it isn't."),
        other("No, it isn't.", ex("No, it isn't.", 'Şəkildəki adam soruşulan adam deyilsə, No, it isn’t deyirsən.', "Yes, it is. — bəli; No, it isn't. — xeyr.", "Is this your father? — No, it isn't. He's my grandfather.")),
      ],
    },
    {
      type: 'match', mode: 'reply', id: 'u4x_c08', number: 8, title: 'Cavab cütü', why: 'Hər suala uyğun qısa cavabı tapdın.',
      prompt: 'Ailə yeməyində üç nəfər sənə suallar verir. Masada kiçik oğlan da var.\nSuala toxun, sonra onun cavabını seç.',
      rows: [{ en: 'Do you have a brother?', az: 'Yes, I do.', from: 'F' }, { en: 'Is she your sister?', az: 'Yes, she is.', from: 'G' }, { en: 'How old is he?', az: "He's ten.", from: 'B' }],
      extra: ['Yes, I am.'],
      variants: [other('Bir sualın cavabı yerində deyil.', ex("Do you have a brother? — Yes, I do.; Is she your sister? — Yes, she is.; How old is he? — He's ten.", 'Do ilə suala do ilə, Is she ilə suala she is ilə, yaş sualına yaşla cavab verilir.', "Do you have a brother? — Yes, I do.; How old is he? — He's ten.", 'Is she your sister? — Yes, she is.'))],
    },
    {
      type: 'write', id: 'u4x_c09', number: 9, title: 'Cavab yaz', why: 'Do ilə suala do ilə cavab verdin və ailən haqqında yazdın.',
      prompt: '{F} çatda soruşur.\nDüzünü yaz (istəsən, uydura bilərsən) və bir cümlə də əlavə et: bacın varsa — onun haqqında, yoxdursa — ailən haqqında.', placeholder: 'Cavabını yaz',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Do you have a sister?' }] },
      rule: own(SISTER_MORE, "Yes, I do. Her name is Nigar. She's a doctor.", "No, I don't. I have a brother."),
      variants: [
        ...HAVE_MISTAKES("Yes, I do. / No, I don't."), ...ASK_MISTAKES,
        { match: { pattern: String.raw`^\W*no\b[\s\S]*\bi\s+have\s+a\s+(?:\p{L}+\s+and\s+a\s+)?sister\b|^\W*yes\b[\s\S]*\bi\s+(?:don['’]?t|do\s+not)\s+have\s+a\s+sister\b` }, short: 'Cavabın bir-birinə zidd olmasın.', explain: ex("No, I don't. I have a brother.", 'Əvvəl Yes / No dedin, sonra əksini yazdın.', "Yes, I do. — bacım var; No, I don't. — bacım yoxdur.", "Do you have a sister? — No, I don't."), kind: 'meaning' },
        { match: { pattern: haveReply('sister') }, short: 'Bir cümlə də əlavə et.', explain: ex("Yes, I do. Her name is Nigar. She's a doctor.", 'Qısa cavab düzdür; indi bacın (və ya ailən) haqqında bir cümlə də yaz: adı, yaşı və ya işi.', "Her name is Nigar. — onun adı; She's a doctor. — işi.", "This is my brother. His name is Elvin."), kind: 'missing' },
        other("Yes, I do. Her name is Nigar.", ex("Yes, I do. Her name is Nigar. She's a doctor.", 'Sual Do ilə başlayıb — cavabda da do gəlir; sonra bacın və ya ailən haqqında bir cümlə.', "Yes, I do. — var; No, I don't. — yoxdur.", "Do you have a sister? — Yes, I do.")),
      ],
    },
    {
      type: 'choice', id: 'u4x_c10', speaker: 'F', number: 10, title: 'Seç', why: 'Qadın haqqında she; engineer-dən əvvəl an.',
      prompt: 'Video zəngdə {f} ananın şəklinə baxıb soruşur: “What’s her job?” Anan mühəndisdir.\nNə deyirsən?',
      options: ["She's a engineer.", "He's an engineer.", "She's an engineer."], answer: "She's an engineer.",
      variants: [
        pick("She's a engineer.", 'engineer-dən əvvəl a yox, an gəlir.', ex("She's an engineer.", 'engineer e səsi ilə başlayır: belə sözdən əvvəl an gəlir.', "She's an engineer. — düzdür; She's a engineer. — olmur.", "He's a doctor.")),
        pick("He's an engineer.", 'Qadın haqqında “she” deyilir.', ex("She's an engineer.", 'Azərbaycancada ikisi də “o”dur, ingiliscə qadın üçün “she” gəlir.', "She's an engineer. — qadın; He's an engineer. — kişi.", "What's her job? — She's an engineer.")),
      ],
    },
    {
      type: 'two', id: 'u4x_c11', number: 11, title: 'İki mesaj yaz', why: 'Bacının adını və peşəsini yazdın.',
      prompt: 'Bacının adı Nigardır, həkimdir.\nİki mesaj yaz:\n1. Adı.\n2. Peşəsi.',
      thread: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: '👋' }], pills: ['Bu gün · 16:40', '16:41'], replies: ['😊', '👍'] },
      fields: [
        { id: 'u4x_c11a', label: 'Birinci mesaj', placeholder: 'Adı', rule: exact('Her name is Nigar.'), purpose: 'adını demək', empty: 'Birinci mesajı da yaz.' },
        { id: 'u4x_c11b', label: 'İkinci mesaj', placeholder: 'Peşəsi', rule: exact("She's a doctor.", 'She is a doctor.'), purpose: 'peşəsini demək', empty: 'İkinci mesajı da yaz.' },
      ],
      variants: [
        forField('u4x_c11a', ownerNotIs('her', 'Her name is Nigar.', 'This is my sister. Her name is Nigar.')),
        forField('u4x_c11a', wrongOwner('her', 'Her name is Nigar.', 'This is my sister. Her name is Nigar.')),
        forField('u4x_c11a', nameNoIs('Her name is Nigar.', 'This is my sister. Her name is Nigar.')),
        forField('u4x_c11a', nameOrder('Her name is Nigar.', 'This is my sister. Her name is Nigar.')),
        forField('u4x_c11a', other('Her name is Nigar.', ex('Her name is Nigar.', 'Qadının adını demək üçün Her name is yazırsan.', 'Her name is Nigar. — qadın; His name is Anar. — kişi.', 'This is my sister.'))),
        forField('u4x_c11b', heForShe("She's a doctor.", "He's a student.")),
        forField('u4x_c11b', noArticle("She's a doctor.", "She's doctor.", "He's a student.")),
        forField('u4x_c11b', anForConsonant("She's a doctor.", "She's an doctor.", 'doctor d səsi ilə başlayır: an yox, a gəlir.', "She's an engineer.")),
        forField('u4x_c11b', aForVowel("She's a doctor.", "She's a engineer.", "He's a doctor.")),
        forField('u4x_c11b', other("She's a doctor.", ex("She's a doctor.", 'Peşəni She\'s, a və peşə sözü ilə yazırsan.', "She's a doctor. — qadın; He's a doctor. — kişi.", "What's her job? — She's a doctor."))),
      ],
    },
    {
      type: 'voice', id: 'u4x_c12', replyBy: 'F', number: 12, title: 'Yaşını soruş', why: 'Kişinin yaşını soruşdun: How old is he?',
      prompt: 'Video zəngdə {f} atasının şəklini göstərir.\nAtasının neçə yaşında olduğunu soruş.', reply: "He's fifty-five.",
      rule: said(String.raw`^how\s+old\s+is\s+(?:he|your\s+father)\s*\??$`, 'How old is he?', 'How old is your father?'),
      variants: [
        ...ASK_AGE_MISTAKES('How old is he?'),
        { match: { pattern: String.raw`^how\s+old\s+is\s+she\b` }, short: 'Kişi haqqında “he” deyilir.',
          explain: ex('How old is he?', 'Azərbaycancada ikisi də “o”dur, ingiliscə kişi üçün “he” gəlir.', 'How old is he? — kişi; How old is she? — qadın.', 'How old is your father?') },
        other('How old is he?', ex('How old is he?', 'Yaşı soruşanda əvvəl How old, sonra is və kim.', 'How old is he? — o; How old are you? — sən.', 'How old is your father?')),
      ],
    },
    {
      type: 'profile', id: 'u4x_profile', heard: { who: 'F' }, number: 13, title: 'Profil kartı', why: "brother — qardaş; thirty-four — 34; a doctor — həkim.",
      prompt: 'Video zəngdə {f} albomdakı bir kişini göstərir.\nDinlə və kartı doldur.', audio: "This is my brother. He's thirty-four. He's a doctor.",
      rows: [{ id: 'who', label: 'Kim', options: ['father', 'son', 'brother'], answer: 'brother' }, { id: 'age', label: 'Yaş', number: true, answer: '34' },
        { id: 'job', label: 'Peşə', options: ['doctor', 'student', 'engineer'], answer: 'doctor' }],
      variants: [
        { field: 'who', ...pick('father', 'Səsdə father yox, brother deyilir.', ex('brother', 'Birinci cümlə This is my brother ilə bitir — qardaş.', 'brother — qardaş; father — ata.', 'This is my brother.')) },
        { field: 'who', ...pick('son', 'Səsdə son yox, brother deyilir.', ex('brother', 'Birinci cümlə This is my brother ilə bitir — qardaş.', 'brother — qardaş; son — oğul.', 'This is my brother.')) },
        { field: 'age', ...other('thirty-four — 34: əvvəl 30, sonra 4.', ex('34', 'Əvvəl onluq gəlir: thirty — 30, sonra four — 4.', 'thirty-four — 34; forty-three — 43.', "He's thirty-four.")) },
        { field: 'job', ...pick('student', 'Səsdə student yox, doctor deyilir.', ex('doctor', "Son cümlə He's a doctor-dur — həkim.", "He's a doctor. — həkim; He's a student. — tələbə.", "He's a doctor.")) },
        { field: 'job', ...pick('engineer', 'Səsdə an engineer yox, a doctor deyilir.', ex('doctor', 'Son cümlədə a doctor eşidilir; engineer olsaydı, an gələrdi.', "He's a doctor. — həkim; He's an engineer. — mühəndis.", "He's a doctor.")) },
        other('Kartı səslə yenidən yoxla.', ex('Kim — brother; Yaş — 34; Peşə — doctor', 'Hər cümlə kartın bir sətridir: kim, yaş, peşə.', "He's thirty-four. — yaş; He's a doctor. — peşə.", "What's his job? — He's a doctor.")),
      ],
    },
    {
      type: 'write', id: 'u4x_c13', number: 14, title: 'Şəklin altına yaz', why: 'Ananı təqdim etdin və onun haqqında yazdın.',
      prompt: 'Ailə şəkillərini {f:dat} göndərirsən. Şəkildə sənin anan var.\nŞəklin altına ən azı üç cümlə yaz: o kimdir, sonra adı, yaşı və ya işi (istəsən, uydura bilərsən).', placeholder: 'Yazını yaz',
      rule: own(MOTHER_MORE, "This is my mother. Her name is Leyla. She's an engineer.", "This is my mother. She's fifty. She's an engineer."),
      variants: [
        { match: { pattern: String.raw`^this\s+are\b` }, short: 'This ilə are olmur: is gəlir.',
          explain: ex('This is my mother.', 'Azərbaycancada “-dır” sonda gəlir; ingiliscə o, This-dən sonra ayrıca gəlir: is.', 'This is my mother. — düzdür; This are my mother. — olmur.', 'This is my family.') },
        { match: { pattern: String.raw`^this\s+is\s+mother\b|\bmother\s+my\b` }, short: 'mother-dən əvvəl my lazımdır.',
          explain: ex('This is my mother.', 'Azərbaycancada “anam” bir sözdür; ingiliscə “mənim” ayrıca gəlir: my.', 'This is my mother. — düzdür; This is mother. — olmur.', 'This is my family.') },
        { match: { pattern: String.raw`\byour\s+mother\b` }, short: 'Öz ananı göstərirsən — my.',
          explain: ex('This is my mother.', 'my — “mənim”, your — “sənin”.', 'This is my mother. — mənim; Is this your mother? — sənin.', 'This is my family.') },
        { match: { pattern: String.raw`\bhis\s+name\b|^(?:[\s\S]*[.!,]\s*)?he(?:'s|’s|\s+is)\b` }, short: 'Anan qadındır: her / she.',
          explain: ex("This is my mother. Her name is Leyla.", 'Qadın haqqında her (onun) və she (o) deyirik.', 'Her name is Leyla. — qadın; His name is Anar. — kişi.', "She's an engineer."), kind: 'pronoun' },
        { match: { pattern: String.raw`^(?:this\s+is|she(?:'s|’s|\s+is))\s+my\s+mother\b` }, short: 'Onun haqqında daha çox yaz.',
          explain: ex("This is my mother. Her name is Leyla. She's an engineer.", 'Şəkildəki adamı təqdim etdin; indi ən azı iki cümlə də yaz: adı, yaşı və ya işi.', "Her name is Leyla. — adı; She's fifty. — yaşı; She's an engineer. — işi.", "She's fifty."), kind: 'missing' },
        other("This is my mother. Her name is Leyla.", ex("This is my mother. Her name is Leyla. She's an engineer.", 'Ailə üzvünü This is my ilə təqdim edirsən, sonra onun haqqında yazırsan.', 'This is my mother. — ana; This is my father. — ata.', 'This is my family.')),
      ],
    },
    {
      type: 'match', id: 'u4x_c14', number: 15, title: 'Kim nə dedi?', why: 'Hər cümlənin mənasını tapdın.',
      prompt: 'Ailə albomundakı yazıları üç nəfər oxuyur.\nHər cümləyə mənasını qoş.',
      rows: [{ en: 'My parents are in London.', az: 'Valideynlərim Londondadır.', from: 'F' }, { en: 'This is my son.', az: 'Bu mənim oğlumdur.', from: 'G' }, { en: "I don't have a son.", az: 'Mənim oğlum yoxdur.', from: 'B' }],
      extra: ['Bu mənim qızımdır.'],
      variants: [other('Bir cümlənin mənası yerində deyil.', ex("My parents are in London. — Valideynlərim Londondadır.; This is my son. — Bu mənim oğlumdur.; I don't have a son. — Mənim oğlum yoxdur.", 'parents — valideynlər, son — oğul, I don’t have — yoxdur.', "This is my son. — oğul; This is my daughter. — qız.", 'I have a sister.'))],
    },
    {
      type: 'match', mode: 'order', id: 'u4x_c15', number: 16, title: 'Söhbəti sırala', why: 'Qarşılama, sual, təqdim və cavab düz sıradadır.',
      prompt: '{F} evinin qapısını açır, yanında kiçik oğlan var.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Hello! Welcome!', from: 'F' }, { en: '2', az: "Thank you! Who's this?", from: 'me' }, { en: '3', az: "This is my son. He's ten.", from: 'F' }, { en: '4', az: 'Hi! Nice to meet you!', from: 'me' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Hello! Welcome! → Thank you! Who's this? → This is my son. He's ten. → Hi! Nice to meet you!", 'Əvvəl qarşılama, sonra kim olduğunu soruşur, təqdim gəlir, sonda salam.', "Who's this? — sual; This is my son. — cavab.", 'Hello! Welcome!'))],
    },
  ],
  result: {
    done: ['Bölmə 4 imtahanı bitdi', 'Ailəni, his/her-i, your sualını, var/yoxu, yaşı və peşəni bir yerdə yoxladın.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Bu kimdir?', text: 'Kim olduğunu soruşmaq və tanışlıq söhbətini anlamaq', tasks: ['u4x_c02', 'u4x_c15'] },
      { group: 'Ailə', text: 'Ailə sözlərini eşidib anlamaq və ailə üzvünü yazmaq', tasks: ['u4x_c13', 'u4x_c14'] },
      { group: 'His / her', text: '“Onun” sözünü kişiyə və qadına görə seçmək', tasks: ['u4x_c04', 'u4x_c11a'] },
      { group: 'Your', text: 'Bəli/xeyr sualı qurmaq və qısa cavab vermək', tasks: ['u4x_c06', 'u4x_c07'] },
      { group: 'Var / yoxdur', text: 'Do sualına cavab vermək və qısa cavabları uyğunlaşdırmaq', tasks: ['u4x_c08', 'u4x_c09'] },
      { group: 'Yaş', text: 'Eşitdiyin yaşı yığmaq və yaşı soruşmaq', tasks: ['u4x_c05', 'u4x_c12', 'u4x_profile'] },
      { group: 'Peşə', text: 'Peşəni a və an ilə demək', tasks: ['u4x_c10', 'u4x_c11b'] },
    ],
    closing: 'Təbriklər! Bölmə 4-ün bacarıqlarını yoxladın.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [],
};
