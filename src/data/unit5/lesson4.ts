// Bölmə 5 · Dərs 4 — Açarlarım haradadır? (Where are my keys? · They're in your bag. · Here they are!)
// docs/BOLME_5_XERITESI.md. “Tələsik gün”: həmin səhər, İlora çıxmazdan əvvəl qapıda; {B} onu götürməyə gəlib, kömək edir
// (və səhv edir), sən də oradasan. {F} yalnız mesajla yazır.
// Götürür → Əlavə edir: Dərs 3-ün “Where's my phone? — It's on the table.”, “Here it is!” → 4a: çox əşya: -s, Where are…?
// → 4b: cavabda They're, tapanda Here they are!
// Kart: 4a — Where are my keys? · 4b — They're in your bag. · Here they are! (istifadəçi “başla”, 8 Dek 2026: 4b-də 3 vahid üçün)
// Vurğu: 4a — shoes · glasses · 4b — jacket. İzah: 4a — cəm -s; 4b — bir əşya It's, çox əşya They're (+ th səsi).
// Tipik səhvlər: “Where is my keys?”, “Where are my key?”, “They is”, cəm üçün “It's…”, “Here it is!” (cəm üçün), “Here are they!”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';

const SECTION = 'Əşyalar və rənglər';
/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;

/** Asking where one's things are: “Where are my keys?” (also with “Hi”, “Oh”, “Sorry”, “Excuse me” or a name). */
const whereAre = (things: string) =>
  String.raw`^(?:(?:hi|oh|sorry|excuse\s+me|${NAMES})[,!.]?\s*){0,2}where\s+are\s+my\s+${things}(?:[,\s]+${NAMES})?\s*\??$`;
/** Saying where things are: “They're on the table.”, “On the table.”, “Your/The keys are on the table.”, “Oh, they're on the table.” */
/** `spoken`: speech recognition may write they're as “there” or “their” (same sound) — accepted only in speaking tasks. */
const theyAt = (prep: 'on' | 'under' | 'in', place: string, things: string, spoken = false) =>
  String.raw`^(?:(?:oh|look|yes|${NAMES})[,!.]?\s*){0,2}(?:(?:they're|they\s+are|${spoken ? String.raw`there|their|` : ''}(?:your|the)\s+${things}\s+are)[,\s]+)?${prep}\s+${place}(?:[,\s]+${NAMES})?\s*[.!]?$`;
/** Handing over found things: “Here they are!” (also “They're here!”, “Oh, here they are!”, “Here they are, Ilora!”). */
const HERE_THEY = String.raw`^(?:(?:oh|look|yes|${NAMES})[,!.]?\s*){0,2}(?:here\s+they\s+are|they're\s+here|they\s+are\s+here)(?:[,\s]+${NAMES})?\s*[.!]?$`;

/** `one` — the single form, only where it was taught (shoe, glass are not: then the comparison uses bag). */
const whereAreMistakes = (things: string, one?: string): Variant[] => [
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}where(?:'s|\s+is)\s+my\b` }, short: `${things} -s ilə bitir: Where are…?`,
    explain: ex(`Where are my ${things}?`, 'Bir əşya üçün Where’s, çox əşya üçün Where are soruşursan.', `Where's my ${one ?? 'bag'}? — bir; Where are my ${things}? — çox.`, `Where are my ${things}?`), kind: 'plural' as const },
  ...(one ? [{ match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}where\s+are\s+my\s+${one}\s*\??$` }, short: `Sözün sonunda -s lazımdır: ${things}.`,
    explain: ex(`Where are my ${things}?`, `Çox əşya: ${one} → ${things}; Where are ilə sonu -s olan söz gəlir.`, `Where are my ${things}? — düzdür; Where are my ${one}? — olmur.`, `Where are my ${things}?`), kind: 'plural' as const }] : []),
  { match: { pattern: String.raw`^where\s+my\b` }, short: 'Sualda are lazımdır: Where are my…?',
    explain: ex(`Where are my ${things}?`, 'Azərbaycancada “haradadır” bir sözdür; ingiliscə are ayrıca gəlir.', `Where are my ${things}? — düzdür; Where my ${things}? — olmur.`, `Where are my ${things}?`), kind: 'question' as const },
];
const theyMistakes = (things: string, model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}they\s+(?:in|on|under)\b` }, short: 'they-dən sonra are lazımdır: They’re.',
    explain: ex(model, 'They’re = They are; are atılmır.', "They're on the table. — düzdür; They on the table. — olmur.", example), kind: 'be' as const },
  { match: { pattern: String.raw`\bthey\s+is\b` }, short: 'they ilə are gəlir: They’re = They are.',
    explain: ex(model, 'Çox əşya üçün they, onunla is yox, are gəlir.', "They're on the table. — düzdür; They is on the table. — olmur.", example), kind: 'be' as const },
  { match: { pattern: String.raw`^(?:\p{L}+[,!.]?\s+){0,2}(?:it's|it\s+is)\b` }, short: `${things}: They’re.`,
    explain: ex(model, 'Bir əşya üçün It’s, çox əşya üçün They’re deyirsən.', "It's on the table. — bir; They're on the table. — çox.", example), kind: 'plural' as const },
];
const hereTheyMistakes = (things: string, example: string): Variant[] => [
  { match: { pattern: String.raw`\bhere\s+it\s+is\b|\bit's\s+here\b|\bit\s+is\s+here\b` }, short: `${things}: Here they are!`,
    explain: ex('Here they are!', 'Bir əşya — Here it is!, çox əşya — Here they are!', 'Here it is! — bir; Here they are! — çox.', example), kind: 'plural' as const },
  { match: { pattern: String.raw`\bhere\s+are\s+they\b` }, short: 'Sıra belədir: Here they are!',
    explain: ex('Here they are!', 'Əvvəl here, sonra they are gəlir — Here it is! kimi.', 'Here they are! — düzdür; Here are they! — olmur.', example), kind: 'order' as const },
];

export const lesson4: DesignLesson = {
  id: 'a1_en_b5_d4', order: 82, unit: 5, number: 4, part: 1, title: 'Açarlarım haradadır?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d4_c01', badge: SECTION, subtitle: 'Həmin səhər. {F} artıq {G:gen} evindən çıxıb, indi yalnız mesaj yazır. {B} {G:acc} götürməyə gəlib, {G} qapıdadır — amma açarları, ayaqqabıları, eynəyi yenə yoxdur. {B} kömək edir, amma özü də səhv edir.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Bir neçə əşyanın harada olduğunu soruşa bilirəm.' },
        { icon: 'wave', text: 'Sözün sonuna -s gələndə çox əşya olduğunu bilirəm.' },
        { icon: 'bye', text: 'Ayaqqabı və eynək sözlərini tanıyıram.' },
      ],
    },
    {
      type: 'word', id: 'u5d4_c02', number: 2, scenes: ['mascot/ask'],
      word: 'Where are my keys?', pronunciation: '/wɛr ɑr maɪ kiz/', reading: 'uer ar may kiz?', az: 'Açarlarım haradadır?',
      structure: ['Where are my + əşyalar?'],
      notes: ['Bir əşya — Where’s my key?, çox əşya — Where are my keys? keys-in sonu “z” kimi səslənir.'],
      example: 'Where are my keys? — On the table.', exampleAz: 'Açarlarım haradadır? — Masanın üstündə.',
    },
    {
      type: 'choice', id: 'u5d4_c03', heard: { who: 'G' }, number: 3, title: 'Dinlə və anla', why: 'Where are my keys? — çox açar soruşulur: açarlarım.', hint: 'Sualın ortasındakı sözə (is, yoxsa are?) və sonuna qulaq as.',
      prompt: '{G} qapının yanında səndən nəsə soruşur.\nO nə soruşur?', audio: 'Where are my keys?',
      options: ['Açarım haradadır?', 'Açarlarım haradadır?', 'Bunlar sənin açarlarındır?'], answer: 'Açarlarım haradadır?',
      variants: [
        pick('Açarım haradadır?', 'Səsdə are və keys var — çox açar.', ex('Açarlarım haradadır?', 'Bir açar olsaydı, Where’s my key? deyərdi; səsdə are və sonu -s olan keys var.', "Where's my key? — açarım; Where are my keys? — açarlarım.", 'Where are my keys?'), 'hearing'),
        pick('Bunlar sənin açarlarındır?', 'Səs Where ilə başlayır — yer soruşulur.', ex('Açarlarım haradadır?', 'Səs Where ilə başlayır — harada olduğu soruşulur; “sənindir?” sualı Is ilə başlayır.', 'Where are my keys? — harada?', 'Where are my keys?'), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'Where are my books? — çox kitab soruşulur: kitablarım.', hint: 'Sualın ortasındakı sözə (is, yoxsa are?) və sonuna qulaq as.',
        prompt: 'Kafedə {B} səndən nəsə soruşur.\nO nə soruşur?', audio: 'Where are my books?',
        options: ['Bunlar sənin kitablarındır?', 'Kitabım haradadır?', 'Kitablarım haradadır?'], answer: 'Kitablarım haradadır?',
        variants: [
          pick('Kitabım haradadır?', 'Səsdə are və books var — çox kitab.', ex('Kitablarım haradadır?', 'Bir kitab olsaydı, Where’s my book? deyərdi; səsdə are və sonu -s olan books var.', "Where's my book? — kitabım; Where are my books? — kitablarım.", 'Where are my books?'), 'hearing'),
          pick('Bunlar sənin kitablarındır?', 'Səs Where ilə başlayır — yer soruşulur.', ex('Kitablarım haradadır?', 'Səs Where ilə başlayır — harada olduğu soruşulur; “sənindir?” sualı Is ilə başlayır.', 'Where are my books? — harada?', 'Where are my books?'), 'hearing'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d4_c04', replyBy: 'B', number: 4, title: 'Səslə soruş', why: 'Açarlarının harada olduğunu soruşdun: Where are my keys?', hint: 'Açar çoxdur: “harada” sözündən sonra is yox, başqa söz gəlir; açar sözünün sonunda -s.',
      prompt: 'Sən də çıxırsan, amma açarlarını tapa bilmirsən. {B} yanındadır.\n{B:abl} açarlarının harada olduğunu soruş.', reply: 'On the table!',
      rule: said(whereAre('keys'), 'Where are my keys?'),
      variants: [...whereAreMistakes('keys', 'key'), other('Where are my keys?', ex('Where are my keys?', 'Çox əşyanı Where are my + əşyalar? ilə soruşursan.', "Where are my keys? — çox; Where's my key? — bir.", 'Where are my keys?'))],
      review: {
        replyBy: 'F', title: 'Səslə soruş', why: 'Kitablarının harada olduğunu soruşdun: Where are my books?', hint: 'Kitab çoxdur: “harada” sözündən sonra is yox, başqa söz gəlir; kitab sözünün sonunda -s.',
        prompt: 'Kafedə kitablarını tapa bilmirsən. {F} yanındadır.\n{F:abl} kitablarının harada olduğunu soruş.', reply: 'Under the chair!',
        rule: said(whereAre('books'), 'Where are my books?'),
        variants: [...whereAreMistakes('books', 'book'), other('Where are my books?', ex('Where are my books?', 'Çox əşyanı Where are my + əşyalar? ilə soruşursan.', "Where are my books? — çox; Where's my book? — bir.", 'Where are my books?'))],
      },
    },
    {
      type: 'choice', id: 'u5d4_c05', number: 5, title: 'Sualı seç', why: 'Ayaqqabı ikidir — çox əşya: Where are my shoes?', hint: 'Ayaqqabılar iki dənədir — bir əşya, yoxsa çox? Where-dən sonra hansı söz gəlməlidir?',
      prompt: '{G} ayaqqabılarını axtarır.\nO nə soruşur?',
      options: ["Where's my shoes?", 'Where are my shoes?', 'Where my shoes?'], answer: 'Where are my shoes?',
      variants: [
        pick("Where's my shoes?", 'Where’s bir əşya üçündür.', ex('Where are my shoes?', 'shoes — çox əşya; onunla Where are gəlir.', "Where's my bag? — bir; Where are my shoes? — çox.", 'Where are my shoes?'), 'plural'),
        pick('Where my shoes?', 'Sualda are lazımdır.', ex('Where are my shoes?', 'Azərbaycancada “haradadır” bir sözdür; ingiliscə are ayrıca gəlir.', 'Where are my shoes? — düzdür; Where my shoes? — olmur.', 'Where are my shoes?'), 'question'),
      ],
      review: {
        title: 'Sualı seç', why: 'Açar çoxdur: Where are my keys?', hint: 'Açarlar bir dənədir, yoxsa çox? Where-dən sonra hansı söz gəlməlidir?',
        prompt: 'Kafedə {F} açarlarını axtarır.\nO nə soruşur?',
        options: ['Where my keys?', 'Where are my keys?', "Where's my keys?"], answer: 'Where are my keys?',
        variants: [
          pick("Where's my keys?", 'Where’s bir əşya üçündür.', ex('Where are my keys?', 'keys — çox əşya; onunla Where are gəlir.', "Where's my key? — bir; Where are my keys? — çox.", 'Where are my keys?'), 'plural'),
          pick('Where my keys?', 'Sualda are lazımdır.', ex('Where are my keys?', 'Azərbaycancada “haradadır” bir sözdür; ingiliscə are ayrıca gəlir.', 'Where are my keys? — düzdür; Where my keys? — olmur.', 'Where are my keys?'), 'question'),
        ],
      },
    },
    {
      type: 'choice', id: 'u5d4_c06', speaker: 'G', number: 6, title: 'Səhnədə tap', why: 'under the table — masanın altında.', hint: '{B:gen} cavabında iki söz vacibdir: harada (üstündə/altında) və nəyin (masa/stul).',
      prompt: '{G} soruşur: “Where are my shoes?” {B} deyir: “Under the table.”\nAyaqqabılar haradadır? Səhnədə toxun.',
      options: ['masanın üstü', 'stulun altı', 'masanın altı'], answer: 'masanın altı',
      drawn: { scene: 'room', spots: [
        { option: 'masanın üstü', pin: [84, 58], ring: [84, 76, 44, 14] },
        { option: 'stulun altı', pin: [220, 150], ring: [220, 142, 30, 22] },
        { option: 'masanın altı', pin: [84, 140], ring: [84, 134, 40, 24] }] },
      variants: [
        pick('masanın üstü', 'under — altında, on — üstündə.', ex('masanın altı', 'Cavabda under var — altında; table — masa.', 'under the table — masanın altında; on the table — masanın üstündə.', 'Under the table.'), 'preposition'),
        pick('stulun altı', 'table — masa, chair — stul.', ex('masanın altı', 'Cavabda table var — masa; under — altında.', 'under the table — masanın altında; under the chair — stulun altında.', 'Under the table.'), 'meaning'),
      ],
      review: {
        speaker: 'F', title: 'Səhnədə tap', why: 'under the chair — stulun altında.', hint: 'Cavabda iki söz vacibdir: harada (üstündə/altında) və nəyin (masa/stul).',
        prompt: 'Kafedə {F} soruşur: “Where are my pens?” {G} deyir: “Under the chair.”\nQələmlər haradadır? Səhnədə toxun.',
        options: ['masanın altı', 'masanın üstü', 'stulun altı'], answer: 'stulun altı',
        drawn: { scene: 'room', spots: [
          { option: 'masanın üstü', pin: [84, 58], ring: [84, 76, 44, 14] },
          { option: 'stulun altı', pin: [220, 150], ring: [220, 142, 30, 22] },
          { option: 'masanın altı', pin: [84, 140], ring: [84, 134, 40, 24] }] },
        variants: [
          pick('masanın altı', 'chair — stul, table — masa.', ex('stulun altı', 'Cavabda chair var — stul; under — altında.', 'under the chair — stulun altında; under the table — masanın altında.', 'Under the chair.'), 'meaning'),
          pick('masanın üstü', 'under — altında, on — üstündə.', ex('stulun altı', 'Cavabda under var — altında; chair — stul.', 'under the chair — stulun altında; on the table — masanın üstündə.', 'Under the chair.'), 'preposition'),
        ],
      },
    },
    {
      type: 'choice', id: 'u5d4_c07', number: 7, title: 'Söhbəti tamamla', why: 'glasses — eynək, çox əşya kimi deyilir: Where are my glasses?', hint: 'glasses-in sonunda -s var — sualın ortasında hansı söz gəlməlidir?',
      prompt: '{G} eynəyini tapa bilmir.\nHansı söz çatmır?',
      dialog: [{ from: 'G', text: 'My glasses!' }],
      gap: { speaker: 'G', before: 'Where', after: 'my glasses?' },
      options: ['are', 'is', 'am'], answer: 'are',
      variants: [
        pick('is', 'glasses çox əşya kimidir: are.', ex('are', 'Azərbaycancada “eynək” bir sözdür, ingiliscə glasses -s ilə bitir — çox əşya kimi deyilir: Where are.', 'Where are my glasses? — düzdür; Where is my glasses? — olmur.', 'Where are my glasses?'), 'plural'),
        pick('am', 'am yalnız I ilə gəlir.', ex('are', 'I am deyirik; əşyalar üçün are gəlir.', "I'm here. — I am; Where are my glasses? — are.", 'Where are my glasses?'), 'be'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'shoes çox əşyadır: Where are my shoes?', hint: 'shoes-un sonunda -s var — sualın ortasında hansı söz gəlməlidir?',
        prompt: 'İdman zalında {B} ayaqqabılarını tapa bilmir.\nHansı söz çatmır?',
        dialog: [{ from: 'B', text: 'My shoes!' }],
        gap: { speaker: 'B', before: 'Where', after: 'my shoes?' },
        options: ['am', 'are', 'is'], answer: 'are',
        variants: [
          pick('is', 'shoes çox əşyadır: are.', ex('are', 'Sonu -s olan çox əşya ilə Where are gəlir.', 'Where are my shoes? — düzdür; Where is my shoes? — olmur.', 'Where are my shoes?'), 'plural'),
          pick('am', 'am yalnız I ilə gəlir.', ex('are', 'I am deyirik; əşyalar üçün are gəlir.', "I'm here. — I am; Where are my shoes? — are.", 'Where are my shoes?'), 'be'),
        ],
      },
    },
    {
      type: 'write', id: 'u5d4_c08', number: 8, title: 'Mesaj yaz', why: 'Qələmlərinin harada olduğunu soruşdun: Where are my pens?', hint: 'Qələm çoxdur: Where-dən sonra hansı söz? Qələm sözünün sonunda nə olmalıdır?',
      prompt: 'Bu səhər {F} {G:gen} evində idi, sən də oradaydın. İndi qələmlərini tapa bilmirsən. {F} sənə yazıb.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi!' }], reply: 'On the table!' },
      tiles: ['Where', 'are', 'my', 'pens', '?', 'is', 'pen'], rule: said(whereAre('pens'), 'Where are my pens?'),
      variants: [...whereAreMistakes('pens', 'pen'), other('Where are my pens?', ex('Where are my pens?', 'Əvvəl Where are, sonra my və sonu -s olan söz.', "Where are my pens? — çox; Where's my pen? — bir.", 'Where are my pens?'))],
      review: {
        title: 'Mesaj yaz', why: 'Kitablarının harada olduğunu soruşdun: Where are my books?', hint: 'Kitab çoxdur: Where-dən sonra hansı söz? Kitab sözünün sonunda nə olmalıdır?',
        prompt: 'Dünən {G} ilə kafedə idin, indi kitablarını tapa bilmirsən. {G} sənə yazıb.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'Hi!' }], reply: 'In my bag!' },
        tiles: ['book', 'my', '?', 'Where', 'is', 'books', 'are'], rule: said(whereAre('books'), 'Where are my books?'),
        variants: [...whereAreMistakes('books', 'book'), other('Where are my books?', ex('Where are my books?', 'Əvvəl Where are, sonra my və sonu -s olan söz.', "Where are my books? — çox; Where's my book? — bir.", 'Where are my books?'))],
      },
    },
    {
      type: 'choice', id: 'u5d4_c09', speaker: 'B', number: 9, title: 'Düzünü seç', why: 'Açar çoxdur: Where are your keys?', hint: '{B} çox açar soruşur — ortadakı söz və sonundakı -s buna uyğundurmu?',
      prompt: '{B} {G:dat} kömək etmək istəyir, amma sualı səhv deyir: “Where is your keys?”\nDüz sual hansıdır?',
      options: ['Where is your key?', 'Where are your keys?', 'Where are your key?'], answer: 'Where are your keys?',
      variants: [
        pick('Where is your key?', '{G:gen} açarları çoxdur — bir açar yox.', ex('Where are your keys?', 'Açarlar çoxdur: Where are + keys.', "Where's your key? — bir; Where are your keys? — çox.", 'Where are your keys?'), 'plural'),
        pick('Where are your key?', 'Sözün sonunda -s lazımdır: keys.', ex('Where are your keys?', 'Where are ilə sonu -s olan söz gəlir.', 'Where are your keys? — düzdür; Where are your key? — olmur.', 'Where are your keys?'), 'plural'),
      ],
      review: {
        speaker: 'B', title: 'Düzünü seç', why: 'Kitab çoxdur: Where are your books?', hint: '{B} çox kitab soruşur — ortadakı söz və sonundakı -s buna uyğundurmu?',
        prompt: 'Kafedə {B} {F:dat} kömək etmək istəyir, amma sualı səhv deyir: “Where is your books?”\nDüz sual hansıdır?',
        options: ['Where are your books?', 'Where are your book?', 'Where is your book?'], answer: 'Where are your books?',
        variants: [
          pick('Where is your book?', '{F:gen} kitabları çoxdur — bir kitab yox.', ex('Where are your books?', 'Kitablar çoxdur: Where are + books.', "Where's your book? — bir; Where are your books? — çox.", 'Where are your books?'), 'plural'),
          pick('Where are your book?', 'Sözün sonunda -s lazımdır: books.', ex('Where are your books?', 'Where are ilə sonu -s olan söz gəlir.', 'Where are your books? — düzdür; Where are your book? — olmur.', 'Where are your books?'), 'plural'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d4_c10', replyBy: 'G', number: 10, title: 'Səslə soruş', why: 'Ayaqqabılarının harada olduğunu soruşdun: Where are my shoes?', hint: 'Ayaqqabı çoxdur — Where-dən sonra is yox; sözün sonunda -s.',
      prompt: 'Sən ayaqqabılarını qapının yanına qoymuşdun, indi orada yoxdur. {G} yanındadır.\n{G:abl} ayaqqabılarının harada olduğunu soruş.', reply: 'Under the chair!',
      rule: said(whereAre('shoes'), 'Where are my shoes?'),
      variants: [...whereAreMistakes('shoes'), other('Where are my shoes?', ex('Where are my shoes?', 'Çox əşyanı Where are my + əşyalar? ilə soruşursan.', "Where are my shoes? — çox; Where's my bag? — bir.", 'Where are my shoes?'))],
      review: {
        replyBy: 'B', title: 'Səslə soruş', why: 'Eynəyinin harada olduğunu soruşdun: Where are my glasses?', hint: 'glasses -s ilə bitir — Where-dən sonra is yox.',
        prompt: 'Kafedə eynəyini tapa bilmirsən. {B} yanındadır.\n{B:abl} eynəyinin harada olduğunu soruş.', reply: 'On the table!',
        rule: said(whereAre('glasses'), 'Where are my glasses?'),
        variants: [...whereAreMistakes('glasses'), other('Where are my glasses?', ex('Where are my glasses?', 'Eynəyi Where are my glasses? ilə soruşursan.', "Where are my glasses? — eynək; Where's my bag? — bir əşya.", 'Where are my glasses?'))],
      },
    },
  ],
  result: {
    done: ['Dərs 4 · 1-ci hissə tamamlandı', 'Artıq bir neçə əşyanı soruşursan: Where are my keys?'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Sualı eşidib anlamaq, düz sualı seçmək və yeri səhnədə tapmaq', tasks: ['u5d4_c03', 'u5d4_c05', 'u5d4_c06', 'u5d4_c07', 'u5d4_c09'] },
      { group: 'Yazı', text: 'Mesajla əşyaların harada olduğunu soruşmaq', tasks: ['u5d4_c08'] },
      { group: 'Danışıq', text: 'Bir neçə əşyanın yerini soruşmaq', tasks: ['u5d4_c04', 'u5d4_c10'] },
    ],
    closing: 'Növbəti hissə — cavab: They’re in your bag.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Where are my keys?', translation: 'Açarlarım haradadır?', example: 'Where are my keys? — On the table.', exampleAz: 'Açarlarım haradadır? — Masanın üstündə.', usageNote: 'Çox əşya: Where are…? Bir əşya: Where’s…?', pronunciation: '/wɛr ɑr maɪ kiz/', teachCard: 'u5d4_c02' },
    { word: 'shoes', translation: 'ayaqqabılar', reading: 'şuz', example: 'Where are my shoes?', exampleAz: 'Ayaqqabılarım haradadır?', usageNote: 'Bir cüt ayaqqabı — shoes (-s ilə).', pronunciation: '/ʃuz/', teachCard: 'u5d4_c05' },
    { word: 'glasses', translation: 'eynək', reading: 'qlesiz', example: 'Where are my glasses?', exampleAz: 'Eynəyim haradadır?', usageNote: 'Eynək ingiliscə -s ilə deyilir: my glasses are…', pronunciation: '/ˈɡlæsɪz/', teachCard: 'u5d4_c07' },
  ],
};

export const lesson4_2: DesignLesson = {
  id: 'a1_en_b5_d4_2', order: 83, unit: 5, number: 4, part: 2, title: 'Açarlarım haradadır?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d4_c20', badge: SECTION, subtitle: 'Axtarış qapıda davam edir. İndi sən də cavab verirsən: əşyalar çoxdursa, They’re…, tapanda — Here they are!', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Bir neçə əşyanın harada olduğunu deyə bilirəm.' },
        { icon: 'wave', text: 'Bir əşya üçün It’s, çox əşya üçün They’re deyirəm.' },
        { icon: 'bye', text: 'Tapdığım əşyaları verəndə “Budur!” deyirəm.' },
      ],
    },
    {
      type: 'word', id: 'u5d4_c21', number: 2, scenes: ['mascot/point'],
      word: "They're in your bag.", pronunciation: '/ðɛr ɪn jʊr bæɡ/', reading: '**th**er in yor beq', az: 'Sənin çantanın içindədir.',
      shortForm: { full: 'They are', short: "They're" },
      structure: ["They're + in / on / under + the + əşya."],
      notes: ['They’re — çox əşya üçün “-dadır”. th: “d” yox — dilin ucu dişlərin arasında, səsli (boğaz titrəyir).'],
      example: "Where are my keys? — They're in your bag.", exampleAz: 'Açarlarım haradadır? — Sənin çantanın içindədir.',
    },
    {
      type: 'voice', id: 'u5d4_c22', number: 3, title: 'Dinlə və təkrarla', why: 'Cümləni dedin: They’re in your bag.', hint: 'th-ni d kimi demə: dilin ucunu dişlərin arasına qoy.',
      prompt: '{B} {G:dat} deyir — açarlar çantanın içindədir.\nDinlə, sonra eyni cür de.', audio: "They're in your bag.", repeat: { stress: 'bag', note: 'they’re — th dilin ucu ilə dişlər arasında; “der” yox.', reading: '**th**er in yor BEQ' },
      rule: said(theyAt('in', 'your\\s+bag', 'keys', true), "They're in your bag."),
      variants: [...theyMistakes('Açarlar çoxdur', "They're in your bag.", "Where are my keys? — They're in your bag."), other("They're in your bag.", ex("They're in your bag.", 'Çox əşyanın yerini They’re ilə deyirsən.', "They're in your bag. — çox; It's in your bag. — bir.", "Where are my keys? — They're in your bag."))],
      review: {
        title: 'Dinlə və təkrarla', why: 'Cümləni dedin: They’re on the table.', hint: 'th-ni d kimi demə: dilin ucunu dişlərin arasına qoy.',
        prompt: 'Kafedə {G} {B:dat} deyir — kitablar masanın üstündədir.\nDinlə, sonra eyni cür de.', audio: "They're on the table.", repeat: { stress: 'table', note: 'they’re — th dilin ucu ilə dişlər arasında; “der” yox.', reading: '**th**er on **th**ə TEYBL' },
        rule: said(theyAt('on', 'the\\s+table', 'books', true), "They're on the table."),
        variants: [...theyMistakes('Kitablar çoxdur', "They're on the table.", "Where are my books? — They're on the table."), other("They're on the table.", ex("They're on the table.", 'Çox əşyanın yerini They’re ilə deyirsən.', "They're on the table. — çox; It's on the table. — bir.", "Where are my books? — They're on the table."))],
      },
    },
    {
      type: 'choice', id: 'u5d4_c23', speaker: 'G', number: 4, title: 'Cavabı seç', why: 'Gödəkcə birdir: It’s on the chair.', hint: 'Gödəkcə bir əşyadır, yoxsa çox? Cavab ona uyğun başlayır.',
      prompt: '{G} soruşur: “Where\'s my jacket?”\nGödəkcə stulun üstündədir. Nə deyirsən?',
      options: ["They're on the chair.", "It's on the chair.", "They is on the chair."], answer: "It's on the chair.",
      variants: [
        pick("They're on the chair.", 'They’re çox əşya üçündür; gödəkcə birdir.', ex("It's on the chair.", 'Bir əşya — It’s, çox əşya — They’re.', "It's on the chair. — bir; They're on the chair. — çox.", "Where's my jacket? — It's on the chair."), 'plural'),
        pick('They is on the chair.', 'they ilə is gəlmir; gödəkcə isə birdir.', ex("It's on the chair.", 'Gödəkcə bir əşyadır: It’s.', "It's on the chair. — düzdür; They is on the chair. — olmur.", "Where's my jacket? — It's on the chair."), 'plural'),
      ],
      review: {
        speaker: 'F', title: 'Cavabı seç', why: 'Ayaqqabılar çoxdur: They’re under the table.', hint: 'Ayaqqabılar iki dənədir — bir əşya, yoxsa çox? Cavab ona uyğun başlayır.',
        prompt: 'İdman zalında {F} soruşur: “Where are my shoes?”\nAyaqqabılar masanın altındadır. Nə deyirsən?',
        options: ["It's under the table.", 'They is under the table.', "They're under the table."], answer: "They're under the table.",
        variants: [
          pick("It's under the table.", 'It’s bir əşya üçündür; ayaqqabılar çoxdur.', ex("They're under the table.", 'Bir əşya — It’s, çox əşya — They’re.', "They're under the table. — çox; It's under the table. — bir.", "Where are my shoes? — They're under the table."), 'plural'),
          pick('They is under the table.', 'they ilə are gəlir: They’re.', ex("They're under the table.", 'They’re = They are; they ilə is gəlmir.', "They're under the table. — düzdür; They is under the table. — olmur.", "Where are my shoes? — They're under the table."), 'be'),
        ],
      },
    },
    {
      type: 'choice', id: 'u5d4_c24', number: 5, title: 'Söhbəti tamamla', why: 'Qələmlər çoxdur: They’re on the chair.', hint: '{G} nəyi soruşur — bir əşya, yoxsa çox?',
      prompt: '{B} qələmləri stulun üstündə görür.\nHansı söz çatmır?',
      dialog: [{ from: 'G', text: 'Where are my pens?' }],
      gap: { speaker: 'B', before: 'Oh!', after: 'on the chair.' },
      options: ["It's", "They're", 'They'], answer: "They're",
      variants: [
        pick("It's", 'It’s bir əşya üçündür; qələmlər çoxdur.', ex("They're", 'Çox əşya üçün They’re deyirsən.', "They're on the chair. — çox; It's on the chair. — bir.", "Where are my pens? — They're on the chair."), 'plural'),
        pick('They', 'they-dən sonra are lazımdır: They’re.', ex("They're", 'They’re = They are; are atılmır.', "They're on the chair. — düzdür; They on the chair. — olmur.", "Where are my pens? — They're on the chair."), 'be'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'Açarlar çoxdur: They’re on the table.', hint: '{B} nəyi soruşur — bir əşya, yoxsa çox?',
        prompt: 'Kafedə {F} açarları masanın üstündə görür.\nHansı söz çatmır?',
        dialog: [{ from: 'B', text: 'Where are my keys?' }],
        gap: { speaker: 'F', before: 'Oh!', after: 'on the table.' },
        options: ['They', "It's", "They're"], answer: "They're",
        variants: [
          pick("It's", 'It’s bir əşya üçündür; açarlar çoxdur.', ex("They're", 'Çox əşya üçün They’re deyirsən.', "They're on the table. — çox; It's on the table. — bir.", "Where are my keys? — They're on the table."), 'plural'),
          pick('They', 'they-dən sonra are lazımdır: They’re.', ex("They're", 'They’re = They are; are atılmır.', "They're on the table. — düzdür; They on the table. — olmur.", "Where are my keys? — They're on the table."), 'be'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d4_c25', number: 6, scenes: ['mascot/point'],
      word: 'Here they are!', pronunciation: '/hɪr ðeɪ ɑr/', reading: 'hir **th**ey ar!', az: 'Budur!',
      structure: ['Here they are!'],
      notes: ['Bir əşya — Here it is!, çox əşya — Here they are! İkisi də “Budur!” deməkdir.'],
      example: 'Where are my glasses? — Here they are!', exampleAz: 'Eynəyim haradadır? — Budur!',
    },
    {
      type: 'voice', id: 'u5d4_c26', speaker: 'G', number: 7, title: 'Səslə cavab', why: 'Eynəyi verdin: Here they are!', hint: 'Eynək artıq əlindədir — yerini demə; glasses çox əşya kimidir.',
      prompt: '{G} soruşur. Sən onun eynəyini stulun üstündən götürmüsən, əlindədir — ona uzadırsan.\nCavab ver.', audio: 'Where are my glasses?', reply: 'Oh, thank you!',
      rule: said(HERE_THEY, 'Here they are!'),
      variants: [...hereTheyMistakes('glasses -s ilə bitir', 'Where are my glasses? — Here they are!'), other('Here they are!', ex('Here they are!', 'Əşyalar əlindədirsə, yerini demirsən — verib Here they are! deyirsən.', 'Here they are! — budur; They are on the chair. — yerini deyir.', 'Where are my glasses? — Here they are!'))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Açarları verdin: Here they are!', hint: 'Açarlar artıq əlindədir — yerini demə; açar çoxdur.',
        prompt: 'Kafedə {B} soruşur. Sən onun açarlarını tapmısan, əlindədir — ona uzadırsan.\nCavab ver.', audio: 'Where are my keys?', reply: 'Oh, thanks!',
        rule: said(HERE_THEY, 'Here they are!'),
        variants: [...hereTheyMistakes('Açarlar çoxdur', 'Where are my keys? — Here they are!'), other('Here they are!', ex('Here they are!', 'Əşyalar əlindədirsə, yerini demirsən — verib Here they are! deyirsən.', 'Here they are! — budur; They are on the table. — yerini deyir.', 'Where are my keys? — Here they are!'))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'u5d4_c27', number: 8, title: 'Cavab cütü', why: 'Where’s sualına It’s, Where are sualına They’re, Is this…? sualına Yes/No ilə cavab verildi.', hint: 'Sualın əvvəlinə bax: Where’s, Where are, yoxsa Is this? Cavab ona uyğun başlayır.',
      prompt: 'Qapıda son sual-cavab: {G}, {B} və qonşu soruşur.\nHər suala cavabını qoş.',
      rows: [{ en: "Where's my jacket?", az: "It's on the chair.", from: 'G' }, { en: 'Where are my keys?', az: "They're in your bag.", from: 'B' }, { en: 'Is this your bag?', az: 'Yes, it is.', from: 'other' }],
      extra: ["I'm fine, thanks."],
      variants: [other('Bir sualın cavabı yerində deyil.', ex("Where's my jacket? — It's on the chair.; Where are my keys? — They're in your bag.; Is this your bag? — Yes, it is.", 'Where’s sualına It’s, Where are sualına They’re ilə cavab verilir; Is this…? sualına Yes, it is.', "Where's my jacket? — It's…; Where are my keys? — They're…", "Where are my keys? — They're in your bag."))],
      review: {
        title: 'Cavab cütü', why: 'Where’s sualına It’s, Where are sualına They’re, Is this…? sualına Yes/No ilə cavab verildi.', hint: 'Sualın əvvəlinə bax: Where’s, Where are, yoxsa Is this? Cavab ona uyğun başlayır.',
        prompt: 'Kafedə çıxmazdan əvvəl {F}, {G} və {B} soruşur.\nHər suala cavabını qoş.',
        rows: [{ en: 'Where are my books?', az: "They're on the table.", from: 'F' }, { en: "Where's my phone?", az: "It's in your bag.", from: 'G' }, { en: 'Is this your cup?', az: "No, it isn't.", from: 'B' }],
        extra: ["I'm fine, thanks."],
        variants: [other('Bir sualın cavabı yerində deyil.', ex("Where are my books? — They're on the table.; Where's my phone? — It's in your bag.; Is this your cup? — No, it isn't.", 'Where’s sualına It’s, Where are sualına They’re ilə cavab verilir; Is this…? sualına Yes/No.', "Where's my phone? — It's…; Where are my books? — They're…", "Where are my books? — They're on the table."))],
      },
    },
    {
      type: 'write', id: 'u5d4_c28', number: 9, title: 'Mesaj yaz', why: 'Kitabların yerini yazdın: They’re on the table.', hint: 'Kitablar çoxdur — cavab nə ilə başlayır? Sonra “üstündə” və masa.',
      prompt: '{F} sənə yazır. Onun kitabları səhər burada qalıb — sən onları masanın üstündə görürsən.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi! Where are my books?' }], reply: 'Oh, OK! Thanks!' },
      tiles: ["They're", 'on', 'the', 'table', '.', "It's", 'is'], rule: said(theyAt('on', 'the\\s+table', 'books'), "They're on the table."),
      variants: [...theyMistakes('Kitablar çoxdur', "They're on the table.", "Where are my books? — They're on the table."), other("They're on the table.", ex("They're on the table.", 'Əvvəl They’re, sonra on the table.', "They're on the table. — çox; It's on the table. — bir.", "Where are my books? — They're on the table."))],
      review: {
        title: 'Mesaj yaz', why: 'Ayaqqabıların yerini yazdın: They’re under the chair.', hint: 'Ayaqqabılar çoxdur — cavab nə ilə başlayır? Sonra “altında” və stul.',
        prompt: '{B} sənə yazır. Onun ayaqqabıları səhər burada qalıb — sən onları stulun altında görürsən.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi! Where are my shoes?' }], reply: 'Oh, OK! Thank you!' },
        tiles: ['under', "It's", 'chair', 'the', '.', "They're", 'is'], rule: said(theyAt('under', 'the\\s+chair', 'shoes'), "They're under the chair."),
        variants: [...theyMistakes('Ayaqqabılar çoxdur', "They're under the chair.", "Where are my shoes? — They're under the chair."), other("They're under the chair.", ex("They're under the chair.", 'Əvvəl They’re, sonra under the chair.', "They're under the chair. — çox; It's under the chair. — bir.", "Where are my shoes? — They're under the chair."))],
      },
    },
    {
      type: 'voice', id: 'u5d4_c29', speaker: 'G', number: 10, title: 'Səslə cavab', why: 'Kitabların yerini dedin: They’re in your bag.', hint: 'Kitablar çoxdur — cavab It’s ilə başlamır; sonra “içində” və kimin çantası.',
      prompt: '{G} qapıda soruşur. Sən görmüşdün: kitablarını öz çantasına qoymuşdu.\nCavab ver.', audio: 'Where are my books?', reply: 'Oh, yes! Thanks! Bye!',
      rule: said(theyAt('in', 'your\\s+bag', 'books', true), "They're in your bag."),
      variants: [...theyMistakes('Kitablar çoxdur', "They're in your bag.", "Where are my books? — They're in your bag."),
        { match: { pattern: String.raw`\bin\s+my\s+bag\b` }, short: 'Çanta onundur: your bag.', explain: ex("They're in your bag.", 'Çanta {G:gen}dır — ona danışırsan: your bag.', "in your bag — sənin çantanda; in my bag — mənim çantamda.", "Where are my books? — They're in your bag."), kind: 'possessive' as const },
        other("They're in your bag.", ex("They're in your bag.", 'Çox əşyanın yerini They’re ilə deyirsən.', "They're in your bag. — çox; It's in your bag. — bir.", "Where are my books? — They're in your bag."))],
      review: {
        speaker: 'F', title: 'Səslə cavab', why: 'Eynəyin yerini dedin: They’re on the table.', hint: 'glasses çox əşya kimidir — cavab It’s ilə başlamır; sonra “üstündə” və masa.',
        prompt: 'Kafedə {F} soruşur. Sən onun eynəyini masanın üstündə görürsən.\nCavab ver.', audio: 'Where are my glasses?', reply: 'Oh, thank you!',
        rule: said(theyAt('on', 'the\\s+table', 'glasses', true), "They're on the table."),
        variants: [...theyMistakes('glasses -s ilə bitir', "They're on the table.", "Where are my glasses? — They're on the table."), other("They're on the table.", ex("They're on the table.", 'Eynəyin yerini They’re ilə deyirsən.', "They're on the table. — düzdür; It's on the table. — bir əşya üçün.", "Where are my glasses? — They're on the table."))],
      },
    },
  ],
  result: {
    done: ['Dərs 4 · 2-ci hissə tamamlandı', 'Artıq çox əşyanın yerini deyirsən: They’re in your bag. — və tapanda Here they are!'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'It’s ilə They’re-i ayırmaq, söhbəti tamamlamaq', tasks: ['u5d4_c23', 'u5d4_c24', 'u5d4_c27'] },
      { group: 'Yazı', text: 'Mesajla əşyaların harada olduğunu demək', tasks: ['u5d4_c28'] },
      { group: 'Danışıq', text: 'They’re-i düz demək, tapdığını verəndə “Budur!” demək', tasks: ['u5d4_c22', 'u5d4_c26', 'u5d4_c29'] },
    ],
    closing: 'Növbəti dərs — rənglər: Hansı rəngdədir?', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: "They're in your bag.", translation: 'Sənin çantanın içindədir.', example: "Where are my keys? — They're in your bag.", exampleAz: 'Açarlarım haradadır? — Sənin çantanın içindədir.', usageNote: 'They’re = They are; çox əşya üçün.', pronunciation: '/ðɛr ɪn jʊr bæɡ/', teachCard: 'u5d4_c21' },
    { word: 'jacket', translation: 'gödəkcə', reading: 'cekit', example: "Where's my jacket?", exampleAz: 'Gödəkcəm haradadır?', usageNote: 'a jacket — bir əşya: It’s…', pronunciation: '/ˈdʒækɪt/', teachCard: 'u5d4_c23' },
    { word: 'Here they are!', translation: 'Budur!', example: 'Where are my glasses? — Here they are!', exampleAz: 'Eynəyim haradadır? — Budur!', usageNote: 'Çox əşya üçün; bir əşya üçün Here it is!', pronunciation: '/hɪr ðeɪ ɑr/', teachCard: 'u5d4_c25' },
  ],
};

// Müəllim izahı of the first part: plural -s (key → keys) and Where are…? It comes right after the card.
export const explains: { after: string; card: ExplainCard }[] = [
  { after: 'u5d4_c02', card: {
    type: 'explain', id: 'u5d4_c02t', number: 0,
    lead: 'Çox əşya? Sözün sonuna -s gəlir: key → keys.', focus: '-s',
    sections: [
      { title: 'Bir → çox', text: 'Azərbaycancada -lar, -lər, ingiliscə -s: açarlar — keys.', pairs: [{ en: 'key → keys', az: 'açar → açarlar' }, { en: 'book → books', az: 'kitab → kitablar' }, { en: 'pen → pens', az: 'qələm → qələmlər' }] },
      { title: 'Where’s, yoxsa Where are?', text: 'Bir əşya — Where’s (Where is), çox əşya — Where are.', build: { parts: ['Where are my', 'əşya + s', '?'], examples: [{ en: 'Where are my books?', az: 'Kitablarım haradadır?' }] } },
    ],
    attention: '“Where is my keys?” və “Where are my key?” olmur.',
  } },
];

// Müəllim izahı of the second part: one thing It's, many They're; th in they're.
export const explains2: { after: string; card: ExplainCard }[] = [
  { after: 'u5d4_c21', card: {
    type: 'explain', id: 'u5d4_c21t', number: 0,
    lead: 'Bir əşya — It’s, çox əşya — They’re.', focus: 'They’re',
    sections: [
      { title: 'Bir və çox', pairs: [{ en: "Where's my key? — It's on the table.", az: 'bir əşya: It’s' }, { en: "Where are my keys? — They're on the table.", az: 'çox əşya: They’re' }] },
      { title: 'They’re = They are', text: 'they ilə are gəlir, is yox.', build: { parts: ["They're", 'in / on / under', 'the + əşya'], examples: [{ en: "They're under the chair.", az: 'Stulun altındadır.' }] } },
      { title: 'th səsi', text: 'They’re-də th səsli deyilir (dh): dilin ucu dişlərin arasında, yüngülcə, boğaz titrəyir. “Der” və ya “zer” yox.' },
    ],
    attention: '“They is on the table.” olmur; çox əşya üçün “It\'s…” də olmur.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u5d4_c02t: { title: 'Çox əşya: -s və Where are…?', eg: 'key → keys', topic: 'order' },
  u5d4_c21t: { title: 'It’s, yoxsa They’re?', eg: "They're in your bag.", topic: 'short' },
};
