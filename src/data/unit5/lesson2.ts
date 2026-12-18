// Bölmə 5 · Dərs 2 — Bu sənindir? (What's that? · It's Lamir's.) — docs/BOLME_5_XERITESI.md
// “Tələsik gün”, günorta: dil kafesində dərs bitib, masalarda əşyalar qalıb. {B} artıq gedib; {F}, {G} və sən əşyaların
// kimin olduğunu tapırsınız. Axşam {B} yazır: noutbuku yanında deyil.
// Götürür → Əlavə edir: Dərs 1-in əşyaları və “What's this? — It's a …” + Bölmə 4-ün “Is this your …? — Yes, it is. /
// No, it isn't.” → yeni: uzaqdakı əşya üçün What's that?, sahiblik ’s (Lamir's).
// Kart: What's that? · It's Lamir's. Vurğu (yeni söz tapşırığın içində): laptop · notebook · wallet.
// Tipik səhvlər: “It's Lamir bag” (’s atılır), “the bag of Lamir” (kalka), “Lamirs” (yazıda), “Is this you pen?”,
// əşya üçün “he”, uzaqdakı əşya üçün “What's this?”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, exact, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';

const SECTION = 'Əşyalar və rənglər';

/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
const WHO: Record<'B' | 'F' | 'G', string> = {
  B: String.raw`(?:{NE:B}|lameer|lamear|lemir|la\s+mir|lamia)`,
  F: String.raw`(?:{NE:F}|tesa|tessah)`,
  G: String.raw`(?:{NE:G}|elora|alora|illora)`,
};
/** Asking about a thing far away: “What's that?” / “What is that?” (also “What is it?”, with “Excuse me” or the friend's name — checklist 9b). */
const WHATS_THAT = String.raw`^(?:(?:excuse\s+me|${WHO.F}|${WHO.G})[,!.]?\s*)?what(?:'s\s+that|\s+is\s+(?:that|it))(?:[,\s]+${WHO.F}|[,\s]+${WHO.G})?\s*\??$`;
/** Saying whose a thing is (spoken): “It's Lamir's.”, “No, it isn't. It's Lamir's.”, “No, it's Lamir's cup.”.
 *  Speech recognition does not hear the apostrophe, so “Lamirs” counts in speech; “It's Lamir.” does not. */
const owned = (who: keyof typeof WHO, thing: string) =>
  String.raw`^(?:no[,.!]?\s*(?:(?:it\s+isn't|it\s+is\s+not|it's\s+not)[,.!]?\s*)?)?(?:(?:it's|it\s+is|that's|that\s+is|this\s+is)\s+)?${WHO[who]}'?s(?:\s+${thing})?\s*[.!]?$`;

/** Typical mistakes when saying whose a thing is (`model` is the right answer, `name` the owner in English text). */
const ownerMistakes = (who: keyof typeof WHO, name: string, thing: string, model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`\bof\s+${WHO[who]}\b` }, short: `Belə deyilir: ${name}'s ${thing}.`,
    explain: ex(model, `Azərbaycancada sahib əşyadan əvvəl gəlir — ingiliscə də elə: ad + ’s + əşya. Başqa söz lazım deyil.`, `${name}'s ${thing} — ad + ’s + əşya.`, example), kind: 'possessive' as const },
  { match: { pattern: String.raw`^(?:no[,.!]?\s*)?(?:he|she)(?:'s|\s+is)\b` }, short: 'Əşya üçün he/she yox, it deyilir.',
    explain: ex(model, 'He və she adam üçündür; əşya haqqında It’s ilə danışırsan.', `${model} — düzdür; He's ${name}'s. — olmur.`, example), kind: 'pronoun' as const },
  { match: { pattern: String.raw`\b${WHO[who]}\b(?!['’])` }, short: `Kimin olduğunu ’s deyir: ${name}'s.`,
    explain: ex(model, `Azərbaycancada “-ın, -in” şəkilçisi var; ingiliscə adın sonuna ’s gəlir.`, `${name}'s — düzdür; It's ${name}. — başqa məna verir.`, example), kind: 'possessive' as const },
];
const thatMistakes: Variant[] = [
  { match: { pattern: String.raw`^what(?:'s|\s+is)\s+this\b` }, short: 'Əşya uzaqdadır: that.',
    explain: ex("What's that?", 'this — yaxındakı əşya (bu), that — uzaqdakı əşya (o).', "What's this? — yaxında; What's that? — uzaqda.", "What's that? — It's an umbrella."), kind: 'pronoun' as const },
  { match: { pattern: String.raw`^what\s+that\b` }, short: 'Sualda is lazımdır: What’s that?',
    explain: ex("What's that?", 'Azərbaycancada “nədir” bir sözdür; ingiliscə is ayrıca gəlir: What’s = What is.', "What's that? — düzdür; What that? — olmur.", "What's that? — It's an umbrella."), kind: 'question' as const },
  { match: { pattern: String.raw`^who(?:'s|\s+is)\s+that\b` }, short: 'Who’s — adam üçündür; əşya üçün What’s.',
    explain: ex("What's that?", 'Əşyanı What’s that? ilə soruşursan; Who’s that? adamı soruşur.', "What's that? — əşya; Who's that? — adam.", "What's that? — It's an umbrella."), kind: 'question' as const },
];
/** Asking if a thing is someone's, in a message: “Is this your laptop?” (also “Is it…”, “Is that…”, “Lamir, is this…”, “…, Lamir?”, “Hi! Is this…”). */
const askYour = (who: keyof typeof WHO, thing: string) =>
  String.raw`^(?:(?:hi|hello)[,!.]?\s*)?(?:${WHO[who]}[,!.]?\s*)?is\s+(?:this|that|it)\s+your\s+${thing}(?:[,\s]+${WHO[who]})?\s*\??$`;
const askYourMistakes = (thing: string): Variant[] => [
  { match: { pattern: String.raw`\byou\s+${thing}\b` }, short: 'Sahiblik üçün your lazımdır.',
    explain: ex(`Is this your ${thing}?`, 'you — sən; your — sənin. Əşyadan əvvəl your gəlir.', `Is this your ${thing}? — düzdür; Is this you ${thing}? — olmur.`, `Is this your ${thing}?`), kind: 'possessive' as const },
  { match: { pattern: String.raw`^this\s+is\s+your\b` }, short: 'Sualda is əvvələ keçir: Is this…?',
    explain: ex(`Is this your ${thing}?`, 'Azərbaycancada sual intonasiya ilə qurulur; ingiliscə is cümlənin əvvəlinə keçir.', `Is this your ${thing}? — sual; This is your ${thing}. — xəbər.`, `Is this your ${thing}?`), kind: 'question' as const },
];

export const lesson2: DesignLesson = {
  id: 'a1_en_b5_d2', order: 79, unit: 5, number: 2, title: 'Bu sənindir?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d2_c01', badge: SECTION, subtitle: 'Dil kafesində dərs bitib, masalarda əşyalar qalıb. {B} artıq gedib. {F}, {G} və sən əşyaların kimin olduğunu tapırsınız.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Uzaqdakı əşyanın nə olduğunu soruşa bilirəm.' },
        { icon: 'wave', text: 'Əşyanın kimin olduğunu deyə bilirəm.' },
        { icon: 'bye', text: 'Noutbuk, dəftər və pul kisəsi sözlərini tanıyıram.' },
      ],
    },
    {
      type: 'word', id: 'u5d2_c02', number: 2, scenes: ['mascot/ask'],
      word: "What's that?", pronunciation: '/wʌts ðæt/', reading: 'uats **th**et?', az: 'O nədir?',
      shortForm: { full: 'What is', short: "What's" },
      structure: ["What's that?"],
      notes: ['this — bu (yaxında), that — o (uzaqda). Uzaqdakı əşyanı göstərib soruşursan.'],
      example: "What's that? — It's an umbrella.", exampleAz: 'O nədir? — O, çətirdir.',
    },
    {
      type: 'choice', id: 'u5d2_c03', heard: { who: 'F' }, number: 3, title: 'Dinlə və anla', why: 'What’s that? — uzaqdakı əşyanın nə olduğunu soruşur.', hint: 'Sualın sonundakı sözə qulaq as: this, yoxsa başqa söz?',
      prompt: '{F} kafedə qalan əşyalara baxır və birini göstərib soruşur.\nO nə soruşur?', audio: "What's that?",
      options: ['O nədir?', 'Bu nədir?', 'Bu kimdir?'], answer: 'O nədir?',
      variants: [
        pick('Bu nədir?', 'Səsdə this yoxdur.', ex('O nədir?', 'Bu nədir? — What’s this?; səsdə that var — uzaqdakı əşya.', "What's this? — bu; What's that? — o.", "What's that?"), 'hearing'),
        pick('Bu kimdir?', 'Səsdə Who’s və this yoxdur.', ex('O nədir?', 'Bu kimdir? — Who’s this?; səsdə What’s that? var — uzaqdakı əşya haqqındadır.', "What's that? — əşya; Who's this? — adam.", "What's that?"), 'hearing'),
      ],
      review: {
        heard: { who: 'G' }, title: 'Dinlə və anla', why: 'What’s that? — uzaqdakı əşyanın nə olduğunu soruşur.', hint: 'Sualın əvvəlinə və sonuna qulaq as: nə, yoxsa kim? bu, yoxsa o?',
        prompt: 'Kafedə {G} rəfin ən yuxarısındakı bir şeyi göstərib soruşur.\nO nə soruşur?', audio: "What's that?",
        options: ['Bu kimdir?', 'O nədir?', 'Bu nədir?'], answer: 'O nədir?',
        variants: [
          pick('Bu nədir?', 'Səsdə this yoxdur.', ex('O nədir?', 'Bu nədir? — What’s this?; səsdə that var — uzaqdakı əşya.', "What's this? — bu; What's that? — o.", "What's that?"), 'hearing'),
          pick('Bu kimdir?', 'Səsdə Who’s və this yoxdur.', ex('O nədir?', 'Bu kimdir? — Who’s this?; səsdə What’s that? var — uzaqdakı əşya haqqındadır.', "What's that? — əşya; Who's this? — adam.", "What's that?"), 'hearing'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d2_c04', replyBy: 'F', number: 4, title: 'Səslə soruş', why: 'Uzaqdakı əşyanı soruşdun: What’s that?', hint: 'Əşya yaxında deyil — “bu” yox, “o” lazımdır.',
      prompt: 'Uzaqdakı masanın üstündə bir əşya qalıb, onu yaxşı görmürsən. {F} o masanın yanındadır.\n{F:abl} onun nə olduğunu soruş.', reply: "It's a book!",
      rule: said(WHATS_THAT, "What's that?"),
      variants: [...thatMistakes, other("What's that?", ex("What's that?", 'Uzaqdakı əşyanı What’s that? ilə soruşursan.', "What's this? — yaxında; What's that? — uzaqda.", "What's that? — It's a book."))],
      review: {
        replyBy: 'G', title: 'Səslə soruş', why: 'Uzaqdakı əşyanı soruşdun: What’s that?', hint: 'Əşya səndən uzaqdadır — sualın sonunda hansı söz gəlir?',
        prompt: 'Kafedə pəncərənin yanındakı masada bir əşya var, səndən uzaqdadır. {G} o masanın yanındadır.\n{G:abl} onun nə olduğunu soruş.', reply: "It's an umbrella!",
        rule: said(WHATS_THAT, "What's that?"),
        variants: [...thatMistakes, other("What's that?", ex("What's that?", 'Uzaqdakı əşyanı What’s that? ilə soruşursan.', "What's this? — yaxında; What's that? — uzaqda.", "What's that? — It's an umbrella."))],
      },
    },
    {
      type: 'choice', id: 'u5d2_c05', speaker: 'G', number: 5, title: 'Cavabı seç', why: 'laptop l səsi ilə başlayır: It’s a laptop.', hint: 'Əşyanın adı hansı səslə başlayır? Ondan əvvəl nə gəlməlidir?',
      prompt: 'Masanın bu başında, sənin yanında noutbuk qalıb. {G} masanın o başındadır, onu yaxşı görmür və soruşur: “What\'s that?”\nNə cavab verirsən?',
      options: ["It's a laptop.", "It's laptop.", "It's an laptop."], answer: "It's a laptop.",
      variants: [
        pick("It's laptop.", 'Əşyadan əvvəl a lazımdır.', ex("It's a laptop.", 'Azərbaycancada çox vaxt “bir” demirik; ingiliscə bir əşyadan əvvəl a atılmır.', "It's a laptop. — düzdür; It's laptop. — olmur.", "What's that? — It's a laptop."), 'article'),
        pick("It's an laptop.", 'laptop l səsi ilə başlayır: a gəlir.', ex("It's a laptop.", 'laptop l səsi ilə başlayır; an yalnız söz a, e, i, o, u kimi səslə başlayanda gəlir.', "It's a laptop. — düzdür; It's an laptop. — olmur.", "What's that? — It's a laptop."), 'article'),
      ],
      review: {
        speaker: 'F', title: 'Cavabı seç', why: 'laptop l səsi ilə başlayır: It’s a laptop.', hint: 'Əşyanın adının ilk səsinə bax, sonra a və an-dan birini seç.',
        prompt: 'Kafedə qonşu masada noutbuk var. {F} onu uzaqdan göstərib soruşur: “What\'s that?”\nNə cavab verirsən?',
        options: ["It's an laptop.", "It's a laptop.", "It's laptop."], answer: "It's a laptop.",
        variants: [
          pick("It's laptop.", 'Əşyadan əvvəl a lazımdır.', ex("It's a laptop.", 'Azərbaycancada çox vaxt “bir” demirik; ingiliscə bir əşyadan əvvəl a atılmır.', "It's a laptop. — düzdür; It's laptop. — olmur.", "What's that? — It's a laptop."), 'article'),
          pick("It's an laptop.", 'laptop l səsi ilə başlayır: a gəlir.', ex("It's a laptop.", 'laptop l səsi ilə başlayır; an yalnız söz a, e, i, o, u kimi səslə başlayanda gəlir.', "It's a laptop. — düzdür; It's an laptop. — olmur.", "What's that? — It's a laptop."), 'article'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d2_c06', number: 6, scenes: ['mascot/point'],
      word: "It's {NE:B}'s.", pronunciation: '/ɪts ˈlɑːmɪrz/', reading: 'its lamirz', az: 'Bu, {B:gen}dir.',
      structure: ["It's + ad + 's."],
      notes: ['’s adın sonuna gəlir və kimin olduğunu deyir: {NE:B}’s — {B:gen}.'],
      example: "Is this your bag? — No, it isn't. It's {NE:B}'s.", exampleAz: 'Bu sənin çantandır? — Xeyr. Bu, {B:gen}dir.',
    },
    {
      type: 'choice', id: 'u5d2_c08', number: 8, title: 'Söhbəti tamamla', why: '{NE:B}’s — {B:gen}: ’s kimin olduğunu deyir.', hint: 'Dəftər kimindir? Adın sonunda ’s necə yazılır?',
      prompt: '{F} masadakı dəftəri götürüb {G:dat} göstərir. Bu, {B:gen} dəftəridir.\nHansı söz çatmır?',
      dialog: [{ from: 'F', text: 'Is this your notebook?' }, { from: 'G', text: "No, it isn't." }],
      gap: { speaker: 'G', before: "It's", after: 'notebook.' },
      options: ["{NE:B}'s", '{NE:B}', '{NE:B}s'], answer: "{NE:B}'s",
      variants: [
        pick('{NE:B}', 'Kimin olduğunu ’s deyir.', ex("{NE:B}'s", 'Azərbaycancada “-ın, -in” şəkilçisi var; ingiliscə adın sonuna ’s gəlir.', "It's {NE:B}'s notebook. — düzdür; It's {NE:B} notebook. — olmur.", "It's {NE:B}'s notebook."), 'possessive'),
        pick('{NE:B}s', '’s-də apostrof (’) yazılır.', ex("{NE:B}'s", 'Sahiblikdə s-dən əvvəl apostrof yazılır: {NE:B}’s.', "{NE:B}'s — düzdür; {NE:B}s — olmur.", "It's {NE:B}'s notebook."), 'spelling'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: '{NE:B}’s — {B:gen}: ’s kimin olduğunu deyir.', hint: 'Noutbuk kimindir? Adın sonunda ’s necə yazılır?',
        prompt: '{G} kafedə qalan noutbuku {F:dat} göstərir. Bu, {B:gen} noutbukudur.\nHansı söz çatmır?',
        dialog: [{ from: 'G', text: 'Is this your laptop?' }, { from: 'F', text: "No, it isn't." }],
        gap: { speaker: 'F', before: "It's", after: 'laptop.' },
        options: ['{NE:B}s', "{NE:B}'s", '{NE:B}'], answer: "{NE:B}'s",
        variants: [
          pick('{NE:B}', 'Kimin olduğunu ’s deyir.', ex("{NE:B}'s", 'Azərbaycancada “-ın, -in” şəkilçisi var; ingiliscə adın sonuna ’s gəlir.', "It's {NE:B}'s laptop. — düzdür; It's {NE:B} laptop. — olmur.", "It's {NE:B}'s laptop."), 'possessive'),
          pick('{NE:B}s', '’s-də apostrof (’) yazılır.', ex("{NE:B}'s", 'Sahiblikdə s-dən əvvəl apostrof yazılır: {NE:B}’s.', "{NE:B}'s — düzdür; {NE:B}s — olmur.", "It's {NE:B}'s laptop."), 'spelling'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d2_c09', speaker: 'F', number: 9, title: 'Səslə cavab', why: 'Fincanın kimin olduğunu dedin: It’s {NE:B}’s.', hint: 'Əvvəl “xeyr” de, sonra kimin olduğunu — adın sonunda ’s.',
      prompt: '{F} masadakı fincanı götürüb səndən soruşur. Bu, {B:gen} fincanıdır.\nCavab ver.', audio: 'Is this your cup?', reply: 'Oh, OK. Thanks!',
      rule: said(owned('B', 'cup'), "No, it isn't. It's {NE:B}'s."),
      variants: [...ownerMistakes('B', '{NE:B}', 'cup', "No, it isn't. It's {NE:B}'s.", "Is this your cup? — No, it isn't. It's {NE:B}'s."), other("No, it isn't. It's {NE:B}'s.", ex("No, it isn't. It's {NE:B}'s.", 'Fincan sənin deyil: əvvəl No, it isn’t., sonra kimin olduğu — ad + ’s.', "It's {NE:B}'s. — {B:gen}; It's my cup. — mənim.", "Is this your cup? — No, it isn't. It's {NE:B}'s."))],
      review: {
        speaker: 'G', title: 'Səslə cavab', why: 'Açarın kimin olduğunu dedin: It’s {NE:F}’s.', hint: 'Əvvəl “xeyr” de, sonra kimin olduğunu — adın sonunda ’s.',
        prompt: '{G} kafedə masadakı açarı göstərib səndən soruşur. Bu, {F:gen} açarıdır.\nCavab ver.', audio: 'Is this your key?', reply: 'Oh, OK!',
        rule: said(owned('F', 'key'), "No, it isn't. It's {NE:F}'s."),
        variants: [...ownerMistakes('F', '{NE:F}', 'key', "No, it isn't. It's {NE:F}'s.", "Is this your key? — No, it isn't. It's {NE:F}'s."), other("No, it isn't. It's {NE:F}'s.", ex("No, it isn't. It's {NE:F}'s.", 'Açar sənin deyil: əvvəl No, it isn’t., sonra kimin olduğu — ad + ’s.', "It's {NE:F}'s. — {F:gen}; It's my key. — mənim.", "Is this your key? — No, it isn't. It's {NE:F}'s."))],
      },
    },
    {
      type: 'write', id: 'u5d2_c10', number: 10, title: 'Mesaj yaz', why: 'Pul kisəsinin kimin olduğunu yazdın: {NE:B}’s.', hint: 'Əvvəl “xeyr”, sonra kimin olduğu — adın sonunda ’s.',
      prompt: 'Sən kafedən çıxmısan. {G} kafedə qalan pul kisəsinin şəklini göndərib soruşur. Sən bilirsən: bu, {B:gen} pul kisəsidir.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Is this your wallet?' }] },
      tiles: ['No,', "it's", "{NE:B}'s", '.', '{NE:B}', 'is'], rule: exact("No, it's {NE:B}'s.", "No, it's {NE:B}'s wallet."),
      variants: [...ownerMistakes('B', '{NE:B}', 'wallet', "No, it's {NE:B}'s.", "Is this your wallet? — No, it's {NE:B}'s."),
        { match: { pattern: String.raw`^no,?\s+is\b` }, short: 'is-dən əvvəl it lazımdır: it’s.',
          explain: ex("No, it's {NE:B}'s.", 'Azərbaycancada “-dır” sözə qoşulur; ingiliscə it ayrıca deyilir: it’s = it is.', "No, it's {NE:B}'s. — düzdür; No, is {NE:B}'s. — olmur.", "Is this your wallet? — No, it's {NE:B}'s."), kind: 'missing' as const },
        other("No, it's {NE:B}'s.", ex("No, it's {NE:B}'s.", 'Əvvəl No, sonra it’s və ad + ’s.', "It's {NE:B}'s. — {B:gen}; It's my wallet. — mənim.", "Is this your wallet? — No, it's {NE:B}'s."))],
      review: {
        title: 'Mesaj yaz', why: 'Dəftərin kimin olduğunu yazdın: {NE:G}’s.', hint: 'Əvvəl “xeyr”, sonra kimin olduğu — adın sonunda ’s.',
        prompt: '{F} kafedə qalan dəftərin şəklini göndərib soruşur. Sən bilirsən: bu, {G:gen} dəftəridir.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Is this your notebook?' }] },
        tiles: ['{NE:G}', 'is', "it's", 'No,', '.', "{NE:G}'s"], rule: exact("No, it's {NE:G}'s.", "No, it's {NE:G}'s notebook."),
        variants: [...ownerMistakes('G', '{NE:G}', 'notebook', "No, it's {NE:G}'s.", "Is this your notebook? — No, it's {NE:G}'s."),
          { match: { pattern: String.raw`^no,?\s+is\b` }, short: 'is-dən əvvəl it lazımdır: it’s.',
            explain: ex("No, it's {NE:G}'s.", 'Azərbaycancada “-dır” sözə qoşulur; ingiliscə it ayrıca deyilir: it’s = it is.', "No, it's {NE:G}'s. — düzdür; No, is {NE:G}'s. — olmur.", "Is this your notebook? — No, it's {NE:G}'s."), kind: 'missing' as const },
          other("No, it's {NE:G}'s.", ex("No, it's {NE:G}'s.", 'Əvvəl No, sonra it’s və ad + ’s.', "It's {NE:G}'s. — {G:gen}; It's my notebook. — mənim.", "Is this your notebook? — No, it's {NE:G}'s."))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u5d2_c11', number: 11, title: 'Cavab cütü', why: 'Hər suala uyğun cavabı tapdın.', hint: 'Əvvəl “sənindir?” sualını tap — onun cavabında kimin olduğu deyilir.',
      prompt: 'Bu gün kafedə eşitdiyin suallar və cavablar.\nCümləyə toxun, sonra ona uyğun cavabı seç.',
      rows: [{ en: "What's that?", az: "It's a wallet.", from: 'F' }, { en: 'Is this your notebook?', az: "No, it's {NE:B}'s.", from: 'G' }, { en: "Who's this?", az: 'This is my friend.', from: 'other' }],
      extra: ["I'm fine, thanks."],
      variants: [other('Bir cavab yerində deyil.', ex("What's that? — It's a wallet.; Is this your notebook? — No, it's {NE:B}'s.; Who's this? — This is my friend.", 'Əşyanı soruşana It’s a wallet; “sənindir?” sualına No və kimin olduğu; adamı soruşana This is my friend.', "Is this your notebook? — No, it's {NE:B}'s.", "Is this your notebook? — No, it's {NE:B}'s."))],
      review: {
        title: 'Cavab cütü', why: 'Hər suala uyğun cavabı tapdın.', hint: 'Əvvəl “Bu sənindir?” sualını tap.',
        prompt: 'Axşam dostlar kafedə yenə görüşür. Masadakı əşyalardan danışırlar, bir qonaq da yanlarına gəlib.\nCümləyə toxun, sonra ona uyğun cavabı seç.',
        rows: [{ en: "What's that?", az: "It's a laptop.", from: 'G' }, { en: 'Is this your cup?', az: "No, it's {NE:F}'s.", from: 'B' }, { en: "Who's this?", az: 'This is my friend.', from: 'other', voice: 'strangerF' }],
        extra: ['You too.'],
        variants: [other('Bir cavab yerində deyil.', ex("What's that? — It's a laptop.; Is this your cup? — No, it's {NE:F}'s.; Who's this? — This is my friend.", 'Əşyanı soruşana It’s a laptop; “sənindir?” sualına No və kimin olduğu; adamı soruşana This is my friend.', "Is this your cup? — No, it's {NE:F}'s.", "Is this your cup? — No, it's {NE:F}'s."))],
      },
    },
    {
      type: 'write', id: 'u5d2_c12', number: 12, title: 'Mesaj yaz', why: 'Noutbukun onun olub-olmadığını soruşdun: Is this your laptop?', hint: 'Sualda is əvvəldə gəlir; “sənin” — your.',
      prompt: 'Axşamdır. {B} sənə yazır. Kafedə qalan noutbuk indi səndədir — şəklini ona göndərdin. Onun olub-olmadığını bilmək istəyirsən.\nMesaj yaz.', placeholder: 'Mesajını yaz',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! I don't have my laptop!" }], reply: 'Yes, it is! Thank you!' },
      rule: said(askYour('B', 'laptop'), 'Is this your laptop?', 'Is it your laptop?'),
      variants: [...askYourMistakes('laptop'), other('Is this your laptop?', ex('Is this your laptop?', 'Sənindir? sualı: Is this your + əşya?', 'Is this your laptop? — sual; This is my laptop. — xəbər.', 'Is this your laptop? — Yes, it is.'))],
      review: {
        title: 'Mesaj yaz', why: 'Çətirin onun olub-olmadığını soruşdun: Is this your umbrella?', hint: 'Sualda is əvvəldə gəlir; “sənin” — your.',
        prompt: 'Axşamdır. {F} sənə yazır. Kafedə qalan çətir indi səndədir — şəklini ona göndərdin. Onun olub-olmadığını bilmək istəyirsən.\nMesaj yaz.', placeholder: 'Mesajını yaz',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: "Hi! I don't have my umbrella!" }], reply: 'Yes, it is! Thanks!' },
        rule: said(askYour('F', 'umbrella'), 'Is this your umbrella?', 'Is it your umbrella?'),
        variants: [...askYourMistakes('umbrella'), other('Is this your umbrella?', ex('Is this your umbrella?', 'Sənindir? sualı: Is this your + əşya?', 'Is this your umbrella? — sual; This is my umbrella. — xəbər.', 'Is this your umbrella? — Yes, it is.'))],
      },
    },
  ],
  result: {
    done: ['Dərs 2 tamamlandı', 'Artıq uzaqdakı əşyanı soruşur və kimin olduğunu deyirsən: What’s that? — It’s {NE:B}’s.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Sualı eşidib başa düşmək, düz cavabı və çatışmayan sözü tapmaq', tasks: ['u5d2_c03', 'u5d2_c05', 'u5d2_c08', 'u5d2_c11'] },
      { group: 'Yazı', text: 'Mesajla əşyanın kimin olduğunu demək və soruşmaq', tasks: ['u5d2_c10', 'u5d2_c12'] },
      { group: 'Danışıq', text: 'Uzaqdakı əşyanı soruşmaq və kimin olduğunu demək', tasks: ['u5d2_c04', 'u5d2_c09'] },
    ],
    closing: 'Növbəti dərs — əşya haradadır: masanın üstündə, stulun altında.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: "What's that?", translation: 'O nədir?', example: "What's that? — It's an umbrella.", exampleAz: 'O nədir? — O, çətirdir.', usageNote: 'Yaxındakı əşya üçün this, uzaqdakı üçün that.', pronunciation: '/wʌts ðæt/', teachCard: 'u5d2_c02' },
    { word: "It's {NE:B}'s.", translation: 'Bu, {B:gen}dir.', example: "Is this your bag? — No, it isn't. It's {NE:B}'s.", exampleAz: 'Bu sənin çantandır? — Xeyr. Bu, {B:gen}dir.', usageNote: '’s adın sonuna gəlir: kimin olduğunu deyir.', pronunciation: '/ɪts ˈlɑːmɪrz/', teachCard: 'u5d2_c06' },
    { word: 'laptop', translation: 'noutbuk', reading: 'leptap', example: "What's that? — It's a laptop.", exampleAz: 'O nədir? — O, noutbukdur.', usageNote: 'a laptop — l səsi ilə başlayır.', pronunciation: '/ˈlæptɑːp/', teachCard: 'u5d2_c05' },
    { word: 'notebook', translation: 'dəftər', reading: 'noutbuk', example: 'Is this your notebook?', exampleAz: 'Bu sənin dəftərindir?', usageNote: 'notebook — dəftər; noutbuk (kompüter) isə laptop-dur.', pronunciation: '/ˈnoʊtbʊk/', teachCard: 'u5d2_c08' },
    { word: 'wallet', translation: 'pul kisəsi', reading: 'ualit', example: 'Is this your wallet?', exampleAz: 'Bu sənin pul kisəndir?', usageNote: 'a wallet — w səsi ilə başlayır.', pronunciation: '/ˈwɑːlɪt/', teachCard: 'u5d2_c10' },
  ],
};

// Müəllim izahı: ’s — kimin olduğu (Lamir's = Lamirin), It's-dəki ’s ilə fərqi; this ↔ that.
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u5d2_c06', card: {
    type: 'explain', id: 'u5d2_c07t', number: 0,
    lead: '{NE:B}’s = {B:gen}. ’s kimin olduğunu deyir.', focus: "'s",
    sections: [
      { title: 'Kimin?', text: 'Adın sonuna ’s gəlir — Azərbaycancadakı -ın, -in kimi. Sonra əşya gəlir.', pairs: [{ en: "{NE:B}'s bag", az: '{B:gen} çantası' }, { en: "{NE:F}'s cup", az: '{F:gen} fincanı' }, { en: "{NE:G}'s key", az: '{G:gen} açarı' }] },
      { title: 'İki ’s-i qarışdırma', text: 'It’s-dəki ’s — is-dir. {NE:B}’s-dəki ’s — kimin olduğudur. Əşya üçün he yox, it deyirik.', build: { parts: ["It's", "ad + 's"], examples: [{ en: "It's {NE:B}'s.", az: 'Bu, {B:gen}dir.' }] } },
      { title: 'this və that', pairs: [{ en: "What's this?", az: 'yaxındakı əşya: bu' }, { en: "What's that?", az: 'uzaqdakı əşya: o' }] },
    ],
    attention: '“It\'s {NE:B} bag.” və “the bag of {NE:B}” olmur: ad + ’s + əşya — {NE:B}\'s bag.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u5d2_c07t: { title: '’s: əşyanın kimin olduğunu necə deyirəm?', eg: "Lamir's bag", topic: 'order' },
};
