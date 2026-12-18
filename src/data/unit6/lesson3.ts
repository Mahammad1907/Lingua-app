// Bölmə 6 · Dərs 3 — Bazarda (I like apples. · It's an orange.)
// docs/BOLME_6_XERITESI.md. Səhər yeməyindən sonra {G}, {F} və sən Bakıda bazardasınız. {F} meyvələrin adını soruşur,
// hər kəs nəyi sevdiyini deyir. {B} kafedən yazır (c10). Bir hissəli dərsdir (2 kart + bananas, lemons).
// Götürür → Əlavə edir: Dərs 2-nin I like / I don't like / Do you like…? — Yes, I do., Dərs 1-in seçim sualı, Bölmə 5-in a/an və
// cəm -s, What's this? → meyvələr: ümumiyyətlə sevəndə cəm (I like apples), bir ədəd — an orange.
// Kart: I like apples. · It's an orange. Vurğu: bananas, lemons (cəm — ümumiyyətlə sevəndə belə deyilir). İzah: ümumiyyətlə sevəndə cəm; içki -s almır; an + sait; orange həm də rəngdir.
// Ekranlar: dinləmə (c03), Söhbəti tamamla (c05), səslə cavab (c06, c11), cümlə seç (c07), Söhbəti sırala (c08), Canlı söhbət (c09), mesaj (c10).
// Tipik səhvlər: “I like apple”, “I like the apples”, “It's a orange”, “It's orange.” (meyvə üçün); oxunuş: orange — “orınc”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, onlyWhen, other, pick, spokenSafe } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';
import { LEAD, NAMES, NEG, SECTION, contradiction, likeOrNot, dontLike, doMistakes, like, likeMistakes, noIDont, v, yesIDo } from './shared';

/** Choosing: “Apples, please.”, “Apples.”, “Apples, thanks, Ilora.” */
const choose = (thing: string) => String.raw`${LEAD}${thing}(?:[,\s]+(?:please|thanks|thank\s+you))?(?:[,\s]+${NAMES})?\s*[.!]*$`;
/** In general you like many: “I like apples”, not “I like apple” / “I like the apples”. */
const pluralMistakes = (one: string, many: string, model: string, example: string): Variant[] => [
  v(String.raw`\blike\s+(?:an?\s+)?${one}\s*[.!]*$`, `Ümumiyyətlə sevəndə cəm deyirsən: ${many}.`, model, 'Bir meyvəni yox, bu meyvəni ümumiyyətlə sevirsən — sonuna -s gəlir.', 'I like apples. — düzdür; I like apple. — olmur.', example, 'plural'),
  v(String.raw`\blike\s+the\s+${many}\b`, `Ümumiyyətlə sevəndə the olmur: I like ${many}.`, model, 'the konkret, göz qabağındakı şeylər üçündür. Ümumiyyətlə sevəndə the yoxdur.', `I like ${many}. — ümumiyyətlə sevirəm.`, example, 'article'),
];

export const lesson3: DesignLesson = {
  id: 'a1_en_b6_d3', order: 92, unit: 6, number: 3, title: 'Bazarda', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u6d3_c01', badge: SECTION, subtitle: 'Səhər yeməyindən sonra {G}, {F} və sən Bakıda bazara gəlirsiniz. Piştaxtalarda meyvə çoxdur.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Hansı meyvəni sevdiyimi deyə bilirəm.' },
        { icon: 'wave', text: 'Meyvənin nə olduğunu deyə bilirəm.' },
        { icon: 'bye', text: 'Mesajla sevmədiyimi yaza bilirəm.' },
      ],
    },
    {
      type: 'word', id: 'u6d3_c02', number: 2, scenes: ['mascot/point'],
      word: 'I like apples.', pronunciation: '/aɪ laɪk ˈæpəlz/', reading: 'ay layk epılz', az: 'Alma sevirəm.',
      structure: ['I like + şeylər (-s).'],
      notes: ['apple — alma. Ümumiyyətlə sevəndə cəm deyirsən: apples. Sonu “z” kimi səslənir: Ə-pəlz.'],
      example: 'Do you like apples? — Yes, I do. I like apples.', exampleAz: 'Alma sevirsən? — Hə. Alma sevirəm.',
    },
    {
      type: 'choice', id: 'u6d3_c03', heard: { who: 'F' }, number: 3, title: 'Dinlə və anla', why: 'I like apples. — “alma sevirəm”.', hint: 'İki sözə qulaq as: like — “sevirəm”, apples — “almalar”.',
      prompt: '{F} piştaxtada qırmızı almaları görür. {F} {G:dat} deyir.\n{F} nə deyir?', audio: 'Oh! I like apples.',
      options: ['Bir alma olar?', 'Alma sevirəm.', 'Bu, almadır.'], answer: 'Alma sevirəm.',
      variants: [
        pick('Bir alma olar?', 'Səsdə Can I have…? yoxdur — I like var.', ex('Alma sevirəm.', 'I like — “sevirəm”.', 'I like apples. — alma sevirəm; Can I have a cup? — fincan olar?', 'Oh! I like apples.'), 'hearing'),
        pick('Bu, almadır.', 'Səsdə It’s yoxdur — I like var.', ex('Alma sevirəm.', 'I like — “sevirəm”.', "I like apples. — alma sevirəm; It's my cup. — bu, mənim fincanımdır.", 'Oh! I like apples.'), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'I like apples. — “alma sevirəm”.', hint: 'İki sözə qulaq as: like — “sevirəm”, apples — “almalar”.',
        prompt: 'Ofisdə nahar fasiləsidir. {B} çantasından alma çıxarıb deyir.\n{B} nə deyir?', audio: 'I like apples.',
        options: ['Alma sevirəm.', 'Alma sevmirəm.', 'Bir alma olar?'], answer: 'Alma sevirəm.',
        variants: [
          pick('Alma sevmirəm.', 'Səsdə don’t yoxdur.', ex('Alma sevirəm.', 'I like — sevirəm; I don’t like — sevmirəm.', "I like apples. — sevirəm; I don't like apples. — sevmirəm.", 'I like apples.'), 'hearing'),
          pick('Bir alma olar?', 'Səsdə Can I have…? yoxdur — I like var.', ex('Alma sevirəm.', 'I like — “sevirəm”.', 'I like apples. — alma sevirəm; Can I have a cup? — fincan olar?', 'I like apples.'), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u6d3_c04', number: 4, scenes: ['mascot/point'],
      word: "It's an orange.", pronunciation: '/ɪts ən ˈɔrɪndʒ/', reading: 'its ın orınc', az: 'Bu, portağaldır.',
      structure: ["It's an + şey."],
      notes: ['orange — portağal; o sait səsdir, ona görə an. orange həm də rəngdir: narıncı. Oxunuşu “oranj” yox, “O-rinc”.'],
      example: "What's this? — It's an orange.", exampleAz: 'Bu nədir? — Portağaldır.',
    },
    {
      type: 'choice', id: 'u6d3_c05', number: 6, title: 'Söhbəti tamamla', why: 'Meyvənin adını an ilə dedin: It’s an orange.', hint: 'orange sait səslə başlayır. Bir meyvə — a, yoxsa an?',
      prompt: '{F} və {G} oyun oynayır: {F} meyvəni göstərir, {G} adını ingiliscə deyir. Bu, portağaldır.\nHansı cavab uyğundur?',
      dialog: [{ from: 'F', text: "What's this?" }],
      gap: { speaker: 'G', before: '', after: '' },
      options: ["It's a orange.", "It's an orange.", "It's orange."], answer: "It's an orange.",
      variants: [
        pick("It's a orange.", 'orange sait səslə başlayır — an.', ex("It's an orange.", 'Sait səsdən əvvəl an gəlir.', "It's an orange. — düzdür; It's a orange. — olmur.", "What's this? — It's an orange."), 'article'),
        pick("It's orange.", 'It’s orange. — “narıncıdır” (rəng). Meyvənin adı: an orange.', ex("It's an orange.", 'Meyvəni deyəndə an + orange; an olmasa, rəng olur.', "It's an orange. — portağaldır; It's orange. — narıncıdır.", "What's this? — It's an orange."), 'article'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'Meyvənin adını an ilə dedin: It’s an apple.', hint: 'apple sait səslə başlayır. Bir meyvə — a, yoxsa an?',
        prompt: 'Ofisdə {B} uzaqdan {G:gen} masasındakı meyvəni görür və soruşur. Bu, almadır.\nHansı cavab uyğundur?',
        dialog: [{ from: 'B', text: "What's this?" }],
        gap: { speaker: 'G', before: '', after: '' },
        options: ["It's an apple.", "It's apple.", "It's a apple."], answer: "It's an apple.",
        variants: [
          pick("It's a apple.", 'apple sait səslə başlayır — an.', ex("It's an apple.", 'Sait səsdən əvvəl an gəlir.', "It's an apple. — düzdür; It's a apple. — olmur.", "What's this? — It's an apple."), 'article'),
          pick("It's apple.", 'Bir şeyin adından əvvəl a/an lazımdır.', ex("It's an apple.", 'Bir meyvə — an apple.', "It's an apple. — düzdür; It's apple. — olmur.", "What's this? — It's an apple."), 'article'),
        ],
      },
    },
    {
      type: 'voice', id: 'u6d3_c06', speaker: 'F', number: 7, title: 'Səslə cavab', why: 'Suala uyğun cavab verdin.', hint: 'Sual Do ilə başlayır: əvvəl qısa cavab (do ilə), sonra istəsən tam cümlə — meyvənin adı cəmdə.',
      prompt: '{F} bazarda meyvə alır və səndən soruşur.\nSualı dinlə və öz cavabını de.', audio: 'Do you like apples?', reply: 'OK!', choices: ['yes', 'no'],
      rule: said(likeOrNot('apples', 'oranges'), 'Yes, I do. I like apples.', 'Yes, I do.', "No, I don't.", "No, I don't. I don't like apples.", "I don't like apples."),
      variants: [contradiction('apples', 'Yes, I do. I like apples.', 'Do you like apples? — Yes, I do.'), ...onlyWhen(NEG, [...spokenSafe(pluralMistakes('apple', 'apples', 'Yes, I do. I like apples.', 'Do you like apples? — Yes, I do. I like apples.')), ...doMistakes('Yes, I do.', 'Do you like apples? — Yes, I do.'), ...likeMistakes('Yes, I do. I like apples.', 'Do you like apples? — Yes, I do. I like apples.')], true),
        ...onlyWhen(NEG, [...spokenSafe(pluralMistakes('apple', 'apples', "No, I don't. I don't like apples.", 'Do you like apples? — Yes, I do. I like apples.')), ...doMistakes("No, I don't.", 'Do you like apples? — Yes, I do.'), ...likeMistakes("No, I don't. I don't like apples.", 'Do you like apples? — Yes, I do. I like apples.')]),
        other('Yes, I do. I like apples.', ex("Yes, I do. I like apples. / No, I don't.", 'Do you like apples? — Yes, I do. və ya No, I don’t. Ümumiyyətlə sevəndə cəm.', 'Yes, I do. I like apples. — hə, alma sevirəm.', 'Do you like apples? — Yes, I do.'))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Suala uyğun cavab verdin.', hint: 'Sual Do ilə başlayır: əvvəl qısa cavab (do ilə), sonra istəsən tam cümlə — meyvənin adı cəmdə.',
        prompt: 'Mağazada {B} meyvə alır və səndən soruşur.\nSualı dinlə və öz cavabını de.', audio: 'Do you like oranges?', reply: 'OK!', choices: ['yes', 'no'],
        rule: said(likeOrNot('oranges', 'apples'), 'Yes, I do. I like oranges.', 'Yes, I do.', "No, I don't.", "No, I don't. I don't like oranges.", "I don't like oranges."),
        variants: [contradiction('oranges', 'Yes, I do. I like oranges.', 'Do you like oranges? — Yes, I do.'), ...onlyWhen(NEG, [...spokenSafe(pluralMistakes('orange', 'oranges', 'Yes, I do. I like oranges.', 'Do you like oranges? — Yes, I do. I like oranges.')), ...doMistakes('Yes, I do.', 'Do you like oranges? — Yes, I do.'), ...likeMistakes('Yes, I do. I like oranges.', 'Do you like oranges? — Yes, I do. I like oranges.')], true),
        ...onlyWhen(NEG, [...spokenSafe(pluralMistakes('orange', 'oranges', "No, I don't. I don't like oranges.", 'Do you like oranges? — Yes, I do. I like oranges.')), ...doMistakes("No, I don't.", 'Do you like oranges? — Yes, I do.'), ...likeMistakes("No, I don't. I don't like oranges.", 'Do you like oranges? — Yes, I do. I like oranges.')]),
          other('Yes, I do. I like oranges.', ex("Yes, I do. I like oranges. / No, I don't.", 'Do you like oranges? — Yes, I do. və ya No, I don’t. Ümumiyyətlə sevəndə cəm.', 'Yes, I do. I like oranges. — hə, portağal sevirəm.', 'Do you like oranges? — Yes, I do.'))],
      },
    },
    {
      type: 'choice', id: 'u6d3_c07', number: 8, title: 'Düz cümləni seç', why: 'Ümumiyyətlə sevəndə cəm: I like bananas.', hint: 'Bananı ümumiyyətlə sevir. the lazımdır? am lazımdır?',
      prompt: '{G} demək istəyir ki, ümumiyyətlə banan sevir: “Banan sevirəm.”\nHansı cümlə düzdür?',
      options: ['I like the bananas.', 'I am like bananas.', 'I like bananas.'], answer: 'I like bananas.',
      variants: [
        pick('I like the bananas.', 'Ümumiyyətlə sevəndə the olmur.', ex('I like bananas.', 'the göz qabağındakı konkret şeylər üçündür. Bananı ümumiyyətlə sevəndə the yoxdur.', 'I like bananas. — banan sevirəm (ümumiyyətlə).', 'Do you like bananas? — Yes, I do. I like bananas.'), 'article'),
        pick('I am like bananas.', 'like ilə am işlənmir.', ex('I like bananas.', 'like özü “sevmək” deməkdir — am lazım deyil.', 'I like bananas. — düzdür; I am like bananas. — olmur.', 'Do you like bananas? — Yes, I do. I like bananas.'), 'be'),
      ],
      review: {
        title: 'Düz cümləni seç', why: 'Ümumiyyətlə sevəndə cəm: I like oranges.', hint: 'Bir portağalı yox, portağalı ümumiyyətlə sevir. Sonda nə gəlir?',
        prompt: 'Kafedə {F} portağal şirəsi içir və demək istəyir: “Portağal sevirəm.”\nHansı cümlə düzdür?',
        options: ['I like oranges.', 'I like orange.', 'I am like oranges.'], answer: 'I like oranges.',
        variants: [
          pick('I like orange.', 'Ümumiyyətlə sevəndə cəm: oranges.', ex('I like oranges.', 'Bu meyvəni ümumiyyətlə sevirsən — sonuna -s gəlir.', 'I like oranges. — düzdür; I like orange. — başqa mənadır.', 'Do you like oranges? — Yes, I do. I like oranges.'), 'plural'),
          pick('I am like oranges.', 'like ilə am işlənmir.', ex('I like oranges.', 'like özü “sevmək” deməkdir — am lazım deyil.', 'I like oranges. — düzdür; I am like oranges. — olmur.', 'Do you like oranges? — Yes, I do. I like oranges.'), 'be'),
        ],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u6d3_c08', number: 9, title: 'Söhbəti sırala', why: 'Sual, cavab, yeni təklif və cavab düz sıradadır.', hint: 'Əvvəl banan sualı və “yox” cavabı, sonra başqa meyvə təklifi.',
      prompt: 'Bazarda {F} və {G} piştaxtanın yanındadır.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Do you like bananas?', from: 'G' }, { en: '2', az: "No, I don't.", from: 'F' }, { en: '3', az: 'Oranges?', from: 'G' }, { en: '4', az: 'Yes! I like oranges.', from: 'F' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Do you like bananas? → No, I don't. → Oranges? → Yes! I like oranges.", 'Əvvəl sual və cavab, sonra yeni təklif və cavab.', "Do you like bananas? — No, I don't.", 'I like oranges. — Me too!'))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, cavab, ikinci sual və cavab düz sıradadır.', hint: 'Əvvəl “bu nədir?”, sonra adı; “sevirsən?” sualından sonra cavab.',
        prompt: 'Ofisdə {B} {G:gen} masasındakı meyvəni görür.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: "What's this?", from: 'B' }, { en: '2', az: "It's an orange.", from: 'G' }, { en: '3', az: 'Do you like oranges?', from: 'B' }, { en: '4', az: 'Yes, I do!', from: 'G' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("What's this? → It's an orange. → Do you like oranges? → Yes, I do!", 'Əvvəl sual və cavab, sonra ikinci sual və cavab.', "What's this? — It's an orange.", 'Do you like oranges? — Yes, I do!'))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u6d3_c09', number: 10, title: 'Söhbət', why: '{F:gen} hər sözünə uyğun cavab verdin.',
      prompt: 'Bazarda {F} sənə suallar verir.\nHər sözünə uyğun cavabı seç.',
      rows: [{ en: 'Do you like bananas?', az: 'Yes, I do.', from: 'F' }, { en: 'Is this your bag?', az: 'Yes, it is.', from: 'F' }, { en: 'Apples or oranges?', az: 'Apples, please.', from: 'F' }],
      extra: ['Yes, I am.'],
      variants: [other('Bir cavab yerində deyil.', ex("Do you like bananas? — Yes, I do.; Is this your bag? — Yes, it is.; Apples or oranges? — Apples, please.", 'Do you like…? — Yes, I do.; Is this…? — Yes, it is.; seçim sualına — seçdiyin şey.', 'Do you like bananas? — Yes, I do.', 'Apples or oranges? — Apples, please.'))],
      review: {
        title: 'Söhbət', why: '{B:gen} hər sözünə uyğun cavab verdin.',
        prompt: 'Ofisdə {B} uzaqdan sənin masandakı meyvə qabını görür və sənə suallar verir.\nHər sözünə uyğun cavabı seç.',
        rows: [{ en: 'Bananas or apples?', az: 'Bananas, please.', from: 'B' }, { en: 'Do you like lemons?', az: "No, I don't.", from: 'B' }, { en: "What's this?", az: "It's an apple.", from: 'B' }],
        extra: ['Yes, I like.'],
        variants: [other('Bir cavab yerində deyil.', ex("Bananas or apples? — Bananas, please.; Do you like lemons? — No, I don't.; What's this? — It's an apple.", 'Seçim sualına — seçdiyin şey; Do you like…? — No, I don’t.; What’s this? — It’s an…', 'Bananas or apples? — Bananas, please.', "What's this? — It's an apple."))],
      },
    },
    {
      type: 'write', id: 'u6d3_c10', number: 11, title: 'Mesaj yaz', why: 'Yazdın: No, I don’t.', hint: 'Sual Do ilə başlayır. Cavabda hansı köməkçi söz gəlir?',
      prompt: '{B} kafedə limonlu çay sifariş etmək istəyir, sənə də alacaq. O sənə yazır. Sən limon sevmirsən.\nCavab yaz.', placeholder: 'Mesajını yaz',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! I'm at the cafe. Do you like lemons? 🍋" }], reply: 'Oh, OK!' },
      rule: said(`(?:${noIDont('lemons')})|(?:${dontLike('lemons')})`, "No, I don't.", "No, I don't like lemons."),
      variants: [...doMistakes("No, I don't.", "Do you like lemons? — No, I don't."), ...likeMistakes("No, I don't like lemons.", "Do you like lemons? — No, I don't like lemons."), ...pluralMistakes('lemon', 'lemons', "No, I don't like lemons.", "Do you like lemons? — No, I don't like lemons."),
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?yes\b`, 'Sən limon sevmirsən — No.', "No, I don't.", 'Sevmirsənsə: No, I don’t.', "No, I don't. — sevmirəm; Yes, I do. — sevirəm.", "Do you like lemons? — No, I don't.", 'situation'),
        other("No, I don't.", ex("No, I don't.", 'Do you like…? sualına “yox” — No, I don’t.', "No, I don't. — yox, sevmirəm.", "Do you like lemons? — No, I don't."))],
      review: {
        title: 'Mesaj yaz', why: 'Yazdın: No, I don’t.', hint: 'Sual Do ilə başlayır. Cavabda hansı köməkçi söz gəlir?',
        prompt: 'Axşamdır. {G} sənə limonlu çay hazırlamaq istəyir və yazır. Sən limon sevmirsən.\nCavab yaz.', placeholder: 'Mesajını yaz',
        chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi! Do you like lemons? 🍋' }], reply: 'Oh, OK!' },
        rule: said(`(?:${noIDont('lemons')})|(?:${dontLike('lemons')})`, "No, I don't.", "No, I don't like lemons."),
        variants: [...doMistakes("No, I don't.", "Do you like lemons? — No, I don't."), ...likeMistakes("No, I don't like lemons.", "Do you like lemons? — No, I don't like lemons."), ...pluralMistakes('lemon', 'lemons', "No, I don't like lemons.", "Do you like lemons? — No, I don't like lemons."),
          other("No, I don't.", ex("No, I don't.", 'Do you like…? sualına “yox” — No, I don’t.', "No, I don't. — yox, sevmirəm.", "Do you like lemons? — No, I don't."))],
      },
    },
    {
      type: 'voice', id: 'u6d3_c11', speaker: 'G', number: 12, title: 'Səslə cavab', why: 'Seçdiyin meyvənin adını dedin.', hint: 'Yes demə — seçdiyin meyvəni de, sonda please. Meyvələr cəmdir.',
      prompt: '{G} meyvə almaq istəyir və səndən soruşur.\nİkisindən birini seç və cavab ver.', audio: 'Apples or bananas?', reply: 'OK!', choices: ['apples', 'bananas'],
      rule: said(`(?:${choose('apples')})|(?:${choose('bananas')})`, 'Apples, please.', 'Bananas, please.'),
      variants: [
        v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b`, 'Bu, hə/yox sualı deyil — seçim sualıdır: Apples, please.', 'Apples, please.', 'or — “yoxsa”: cavabda seçdiyin şeyin adı gəlir.', 'Apples, please. — düzdür; Yes, please. — olmur.', 'Apples or bananas? — Apples, please.', 'reply'),
        ...onlyWhen(String.raw`\bapples?\b`, [v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:an?\s+)?apple\b(?!s)`, 'Bir alma yox, almalar: Apples, please.', 'Apples, please.', 'Sualda apples cəmdir — cavabda da apples.', 'Apples, please. — düzdür.', 'Apples or bananas? — Apples, please.', 'plural')]),
        ...onlyWhen(String.raw`\bbananas?\b`, [v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:an?\s+)?banana\b(?!s)`, 'Bir banan yox, bananlar: Bananas, please.', 'Bananas, please.', 'Sualda bananas cəmdir — cavabda da bananas.', 'Bananas, please. — düzdür.', 'Apples or bananas? — Bananas, please.', 'plural')]),
        ...onlyWhen(String.raw`\b(?:apples?|bananas?)\b`, [v(String.raw`\b(?:oranges?|lemons?)\b`, 'Sual iki meyvə təklif edir — onlardan birini seç.', 'Apples, please.', 'Sual iki meyvə təklif edir — cavabda onlardan birinin adını deyirsən.', 'Apples, please. / Bananas, please. — seçim cavabı.', 'Apples or bananas? — Apples, please.', 'situation')], true),
        other('Apples, please.', ex('Apples, please. / Bananas, please.', 'Seçim sualına seçdiyin şeyin adı ilə cavab verirsən.', 'Apples, please. — alma, zəhmət olmasa.', 'Apples or bananas? — Apples, please.'))],
      review: {
        speaker: 'F', title: 'Səslə cavab', why: 'Seçdiyin meyvənin adını dedin.', hint: 'Yes demə — seçdiyin meyvəni de, sonda please. Meyvələr cəmdir.',
        prompt: 'Mağazada {F} meyvə alır və səndən soruşur.\nİkisindən birini seç və cavab ver.', audio: 'Oranges or bananas?', reply: 'OK!', choices: ['oranges', 'bananas'],
        rule: said(`(?:${choose('bananas')})|(?:${choose('oranges')})`, 'Bananas, please.', 'Oranges, please.'),
        variants: [
          v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:yes|sure|ok(?:ay)?)\b`, 'Bu, hə/yox sualı deyil — seçim sualıdır: Bananas, please.', 'Bananas, please.', 'or — “yoxsa”: cavabda seçdiyin şeyin adı gəlir.', 'Bananas, please. — düzdür; Yes, please. — olmur.', 'Oranges or bananas? — Bananas, please.', 'reply'),
          ...onlyWhen(String.raw`\bbananas?\b`, [v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:an?\s+)?banana\b(?!s)`, 'Bir banan yox, bananlar: Bananas, please.', 'Bananas, please.', 'Sualda bananas cəmdir — cavabda da bananas.', 'Bananas, please. — düzdür.', 'Oranges or bananas? — Bananas, please.', 'plural')]),
          ...onlyWhen(String.raw`\boranges?\b`, [v(String.raw`^(?:\p{L}+[,!.]?\s+)?(?:an?\s+)?orange\b(?!s)`, 'Bir portağal yox, portağallar: Oranges, please.', 'Oranges, please.', 'Sualda oranges cəmdir — cavabda da oranges.', 'Oranges, please. — düzdür.', 'Oranges or bananas? — Oranges, please.', 'plural')]),
          ...onlyWhen(String.raw`\b(?:oranges?|bananas?)\b`, [v(String.raw`\b(?:apples?|lemons?)\b`, 'Sual iki meyvə təklif edir — onlardan birini seç.', 'Bananas, please.', 'Sual iki meyvə təklif edir — cavabda onlardan birinin adını deyirsən.', 'Oranges, please. / Bananas, please. — seçim cavabı.', 'Oranges or bananas? — Bananas, please.', 'situation')], true),
          other('Bananas, please.', ex('Bananas, please. / Oranges, please.', 'Seçim sualına seçdiyin şeyin adı ilə cavab verirsən.', 'Bananas, please. — banan, zəhmət olmasa.', 'Oranges or bananas? — Bananas, please.'))],
      },
    },
  ],
  result: {
    done: ['Dərs 3 tamamlandı', 'Artıq hansı meyvəni sevdiyini və meyvənin nə olduğunu deyirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: '“Sevirəm” cümləsini anlamaq, düz cümləni və cavabları seçmək', tasks: ['u6d3_c03', 'u6d3_c05', 'u6d3_c07', 'u6d3_c08', 'u6d3_c09'] },
      { group: 'Danışıq', text: 'Meyvəni sevdiyini demək və seçmək', tasks: ['u6d3_c06', 'u6d3_c11'] },
      { group: 'Yazı', text: 'Mesajla sevmədiyini yazmaq', tasks: ['u6d3_c10'] },
    ],
    closing: 'Növbəti dərs — acmışam, susamışam.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'I like apples.', translation: 'Alma sevirəm.', example: 'Do you like apples? — Yes, I do. I like apples.', exampleAz: 'Alma sevirsən? — Hə. Alma sevirəm.', usageNote: 'Ümumiyyətlə sevəndə cəm: apples. apple — alma.', pronunciation: '/aɪ laɪk ˈæpəlz/', teachCard: 'u6d3_c02' },
    { word: "It's an orange.", translation: 'Bu, portağaldır.', example: "What's this? — It's an orange.", exampleAz: 'Bu nədir? — Portağaldır.', usageNote: 'orange — portağal, həm də narıncı rəng. Oxunuşu: O-rinc.', pronunciation: '/ɪts ən ˈɔrɪndʒ/', teachCard: 'u6d3_c04' },
    { word: 'bananas', translation: 'banan (cəm)', reading: 'bıne-nız', example: 'I like bananas.', exampleAz: 'Banan sevirəm.', usageNote: 'Bir ədəd: a banana. Vurğu ortadadır: bı-NE-nız.', pronunciation: '/bəˈnænəz/', teachCard: 'u6d3_c07' },
    { word: 'lemons', translation: 'limon (cəm)', reading: 'lemınz', example: "Do you like lemons? — No, I don't.", exampleAz: 'Limon sevirsən? — Yox.', usageNote: 'Bir ədəd: a lemon. Vurğu birinci hecadadır: LE-mınz.', pronunciation: '/ˈlɛmənz/', teachCard: 'u6d3_c10' },
  ],
};

// Müəllim izahı: in general you like many (plural); drinks take no -s; an before a vowel sound; orange is also a color.
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u6d3_c04', card: {
    type: 'explain', id: 'u6d3_c04t', number: 0,
    lead: 'Meyvəni ümumiyyətlə sevəndə cəm deyirsən: I like apples.', focus: 'apples',
    sections: [
      { title: 'Ümumiyyətlə sevirəm', text: 'Bir almanı yox, almanı ümumiyyətlə sevirsən — sonuna -s gəlir. İçki isə -s almır.', pairs: [{ en: 'I like apples.', az: 'Alma sevirəm.' }, { en: 'I like oranges.', az: 'Portağal sevirəm.' }, { en: 'I like coffee.', az: 'Qəhvə sevirəm.', tag: '-s yoxdur' }] },
      { title: 'Bir meyvə', text: 'Bir meyvəni göstərəndə: a və ya an. Sait səsdən əvvəl — an.', pairs: [{ en: "It's an apple.", az: 'Bu, almadır.' }, { en: "It's an orange.", az: 'Bu, portağaldır.' }] },
      { title: 'orange — iki məna', text: 'It’s an orange — meyvədir; It’s orange — rəngdir. Cəmdə (I like oranges) yenə meyvədir.', pairs: [{ en: "It's an orange.", az: 'Portağaldır.' }, { en: "It's orange.", az: 'Narıncıdır.' }] },
    ],
    attention: '“I like apple” olmur: ümumiyyətlə sevəndə cəm — I like apples.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u6d3_c04t: { title: 'Nə vaxt apples, nə vaxt an apple?', eg: "I like apples. It's an orange.", topic: 'short' },
};
