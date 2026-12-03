// Bölmə 1 — repeat pool (docs/BIRTALK.md §2, rule 11; 3 Dec 2026). 3 extra tasks per lesson: same skill, another
// situation, so a repeated lesson does not ask the same questions. They come in the daily review and the skill check,
// never inside the lesson itself. Only words the lesson has taught (scripts/check-taught.cjs checks the pool too).
import type { DesignTask, Explanation, TaskWithReview } from '../designLessonTypes';
import { ex, pick } from './build';

type Choice = Extract<DesignTask, { type: 'choice' }>;
type Extra = Partial<Omit<Choice, 'type' | 'id' | 'number'>>;
/** A choice task whose every wrong option gets the same explanation (short line per option). */
function choiceTask(title: string, why: string, prompt: string, options: string[], answer: string,
  shorts: Record<string, string>, explain: Explanation, more: Extra = {}): Omit<Choice, 'id' | 'number'> {
  // A listening task shows its own (Azerbaijani) answer as “Uyğun cavab”; the English stays in the rule and the example.
  const shown = more.audio ? { ...explain, answers: answer } : explain;
  return {
    type: 'choice', title, why, prompt, options, answer, ...more,
    variants: options.filter(o => o !== answer).map(o => pick(o, shorts[o] ?? 'Bu cavab vəziyyətə uyğun gəlmir.', shown)),
  };
}
function task(id: string, main: Omit<Choice, 'id' | 'number'>, review: Omit<Choice, 'id' | 'number'>): TaskWithReview {
  const { type: _t, ...r } = review;
  return { ...main, id, number: 90, review: r } as TaskWithReview;
}

export const unit1Pools: Record<string, TaskWithReview[]> = {
  // Dərs 1 — Hello / Hi / Goodbye / Bye
  a1_en_b1_v2_d1: [
    task('d1_p1',
      choiceTask('Dinlə və anla', 'Hello — salam.', 'Kursa gəldin, müəllim səni görür.\nO nə edir?', ['Salam verir.', 'Sağollaşır.', 'Təşəkkür edir.'], 'Salam verir.',
        {}, ex('Hello! — Salam!', 'Hello görüşün əvvəlində deyilir.', 'Hello / Hi — salam; Goodbye / Bye — sağollaşma.', 'Hello!'), { audio: 'Hello!' }),
      choiceTask('Dinlə və anla', 'Bye — hələlik.', 'Dostun avtobusa minir.\nO nə edir?', ['Sağollaşır.', 'Salam verir.', 'Təşəkkür edir.'], 'Sağollaşır.',
        {}, ex('Bye! — Hələlik!', 'Bye görüşün sonunda deyilir.', 'Hello / Hi — salam; Goodbye / Bye — sağollaşma.', 'Bye!'), { audio: 'Bye!' })),
    task('d1_p2',
      choiceTask('Nə deyirsən?', 'Görüşün sonunda Goodbye deyilir.', 'Dərs bitdi, sinifdən çıxırsan.\nNə deyirsən?', ['Goodbye!', 'Hello!', 'Hi!'], 'Goodbye!',
        { 'Hello!': 'Hello salamdır, sən isə gedirsən.', 'Hi!': 'Hi salamdır, sən isə gedirsən.' }, ex('Goodbye! / Bye!', 'Gedəndə sağollaşırsan.', 'Gələndə — Hello / Hi; gedəndə — Goodbye / Bye.', 'Goodbye!')),
      choiceTask('Nə deyirsən?', 'Görüşün əvvəlində Hi deyilir.', 'Səhər qonşunu həyətdə görürsən.\nNə deyirsən?', ['Hi!', 'Bye!', 'Goodbye!'], 'Hi!',
        { 'Bye!': 'Bye sağollaşmadır, sən isə indi görüşürsən.', 'Goodbye!': 'Goodbye sağollaşmadır, sən isə indi görüşürsən.' }, ex('Hi! / Hello!', 'Görüşəndə salam verirsən.', 'Gələndə — Hello / Hi; gedəndə — Goodbye / Bye.', 'Hi!'))),
    task('d1_p3',
      choiceTask('Son söz', 'Söhbətin sonunda Bye deyilir.', 'Telefonda dostunla danışırsan, söhbət bitir.\nSon sözün hansıdır?', ['Bye!', 'Hi!', 'Hello!'], 'Bye!',
        {}, ex('Bye! / Goodbye!', 'Söhbət bitəndə sağollaşırsan.', 'Hello / Hi — əvvəldə; Goodbye / Bye — sonda.', 'Bye!')),
      choiceTask('İlk söz', 'Söhbətin əvvəlində Hello deyilir.', 'Dostun zəng edir, telefonu açırsan.\nİlk sözün hansıdır?', ['Hello!', 'Goodbye!', 'Bye!'], 'Hello!',
        {}, ex('Hello! / Hi!', 'Söhbət başlayanda salam verirsən.', 'Hello / Hi — əvvəldə; Goodbye / Bye — sonda.', 'Hello!'))),
  ],
  // Dərs 2 — I'm [ad] / My name is [ad]
  a1_en_b1_v2_d2: [
    task('d2_p1',
      choiceTask('Sözü tamamla', 'My name is — mənim adım.', 'Oğlan özünü təqdim edir.\nCümləsində hansı söz çatmır?', ['name', 'I', 'am'], 'name',
        {}, ex('name', 'My name is — “mənim adım”dır, “name” ad deməkdir.', 'My name is + adın.', 'My name is [ad]'), { gap: { speaker: 'B', before: 'My', after: 'is [ad]' } }),
      choiceTask('Sözü tamamla', 'My name is — mənim adım.', 'Qız yeni qrupda özünü təqdim edir.\nCümləsində hansı söz çatmır?', ['name', 'am', 'I'], 'name',
        {}, ex('name', 'My name is — “mənim adım”dır, “name” ad deməkdir.', 'My name is + adın.', 'Hello! My name is [ad]'), { gap: { speaker: 'G', before: 'Hello! My', after: 'is [ad]' } })),
    task('d2_p2',
      choiceTask('Mənasını tap', 'My name is — mənim adım.', 'Hansı cümlə “Mənim adım [ad]-dır” deməkdir?', ['My name is [ad]', 'Bye, [ad]!', 'Hi, [ad]!'], 'My name is [ad]',
        { 'Bye, [ad]!': 'Bu, sağollaşmadır.', 'Hi, [ad]!': 'Bu, salamdır.' }, ex('My name is [ad]', 'Adını deyəndə My name is işlənir.', 'My name is + adın.', 'My name is [ad]')),
      choiceTask('Mənasını tap', 'I’m — mən ...-am.', 'Hansı cümlə “Mən [ad]-am” deməkdir?', ["I'm [ad]", 'Hello, [ad]!', 'Goodbye, [ad]!'], "I'm [ad]",
        { 'Hello, [ad]!': 'Bu, salamdır.', 'Goodbye, [ad]!': 'Bu, sağollaşmadır.' }, ex("I'm [ad]", 'Özünü təqdim edəndə I’m işlənir.', 'I’m + adın.', "I'm [ad]"))),
    task('d2_p3',
      choiceTask('Dinlə və anla', 'I’m ilə adını deyir.', 'Yeni yoldaşın danışır.\nO nə edir?', ['Salam verir və özünü təqdim edir.', 'Sağollaşır.', 'Təşəkkür edir.'], 'Salam verir və özünü təqdim edir.',
        {}, ex("Hello! I'm [ad]", 'Hello salamdır, I’m ilə adını deyir.', 'Salam + I’m + adın.', "Hello! I'm [ad]"), { audio: "Hello! I'm" }),
      choiceTask('Dinlə və anla', 'My name is ilə adını deyir.', 'Qonşu qız danışır.\nO nə edir?', ['Özünü təqdim edir.', 'Sağollaşır.', 'Salam verir.'], 'Özünü təqdim edir.',
        {}, ex('My name is [ad]', 'My name is ilə adını deyir.', 'My name is + adın.', 'My name is [ad]'), { audio: 'My name is' })),
  ],
  // Dərs 3 — What's your name? / Nice to meet you. / You too.
  a1_en_b1_v2_d3: [
    task('d3_p1',
      choiceTask('Nə soruşursan?', 'What’s your name? — adın nədir?', 'Kursda yeni yoldaşın adını bilmirsən.\nNə soruşursan?', ["What's your name?", 'Nice to meet you.', 'You too.'], "What's your name?",
        { 'Nice to meet you.': 'Bu, “tanış olduğuma şadam” deməkdir, sual deyil.', 'You too.': 'Bu, cavabdır, sual deyil.' }, ex("What's your name?", 'Adını bilmək üçün sual verirsən.', 'What’s your name? — adın nədir?', "Hi! What's your name?")),
      choiceTask('Nə soruşursan?', 'What’s your name? — adın nədir?', 'Ziyafətdə bir qızla danışırsan, adını bilmirsən.\nNə soruşursan?', ["What's your name?", 'You too.', 'Nice to meet you.'], "What's your name?",
        { 'Nice to meet you.': 'Bu, “tanış olduğuma şadam” deməkdir, sual deyil.', 'You too.': 'Bu, cavabdır, sual deyil.' }, ex("What's your name?", 'Adını bilmək üçün sual verirsən.', 'What’s your name? — adın nədir?', "Hello! What's your name?"))),
    task('d3_p2',
      choiceTask('Cavab ver', 'Nice to meet you — You too.', 'Yeni tanışın deyir: “Nice to meet you.”\nNə cavab verirsən?', ['You too.', "What's your name?", 'Bye!'], 'You too.',
        { "What's your name?": 'O adını soruşmadı.', 'Bye!': 'Söhbət yenicə başlayır.' }, ex('You too.', 'Nice to meet you cümləsinə You too ilə cavab verilir.', 'Nice to meet you. — You too.', 'Nice to meet you. — You too.')),
      choiceTask('Cavab ver', 'Nice to meet you — You too.', 'Müəllim deyir: “Nice to meet you!”\nNə cavab verirsən?', ['You too!', 'Goodbye!', "What's your name?"], 'You too!',
        { "What's your name?": 'O adını soruşmadı.', 'Goodbye!': 'Söhbət yenicə başlayır.' }, ex('You too!', 'Nice to meet you cümləsinə You too ilə cavab verilir.', 'Nice to meet you. — You too.', 'Nice to meet you! — You too!'))),
    task('d3_p3',
      choiceTask('Dinlə və anla', 'What’s your name? — adın nədir?', 'Qız sənə yaxınlaşır.\nO nə edir?', ['Adını soruşur.', 'Adını deyir.', 'Sağollaşır.'], 'Adını soruşur.',
        {}, ex("What's your name?", 'What’s your name? — adın nədir?', 'What’s your name? — sual; My name is — cavab.', "What's your name?"), { audio: "What's your name?" }),
      choiceTask('Dinlə və anla', 'Nice to meet you — tanış olduğuma şadam.', 'Yeni tanışın danışır.\nO nə deyir?', ['Tanış olduğuna şad olduğunu deyir.', 'Adını soruşur.', 'Sağollaşır.'], 'Tanış olduğuna şad olduğunu deyir.',
        {}, ex('Nice to meet you.', 'Nice to meet you — tanış olduğuma şadam.', 'Nice to meet you. — You too.', 'Nice to meet you.'), { audio: 'Nice to meet you.' })),
  ],
  // Dərs 4 — How are you? / I'm fine / OK, thanks. And you?
  a1_en_b1_v2_d4: [
    task('d4_p1',
      choiceTask('Cavab ver', 'How are you? sualına halını deyirsən.', 'Dostun soruşur: “How are you?”\nNə cavab verirsən?', ["I'm fine, thanks.", 'My name is [ad].', 'Nice to meet you.'], "I'm fine, thanks.",
        { 'My name is [ad].': 'O adını yox, halını soruşur.', 'Nice to meet you.': 'Bu, tanışlıqda deyilir.' }, ex("I'm fine, thanks. / I'm OK, thanks.", 'How are you? halını soruşur.', 'How are you? — I’m fine / I’m OK.', "I'm fine, thanks. And you?")),
      choiceTask('Cavab ver', 'How are you? sualına halını deyirsən.', 'Qonşu soruşur: “Hi! How are you?”\nNə cavab verirsən?', ["I'm OK, thanks.", "What's your name?", 'You too.'], "I'm OK, thanks.",
        { "What's your name?": 'O adını yox, halını soruşur.', 'You too.': 'Bu, Nice to meet you cümləsinə cavabdır.' }, ex("I'm OK, thanks. / I'm fine, thanks.", 'How are you? halını soruşur.', 'How are you? — I’m fine / I’m OK.', "I'm OK, thanks. And you?"))),
    task('d4_p2',
      choiceTask('Sözü tamamla', 'And you? — bəs sən?', 'Qız cavab verir və səndən də soruşur.\nCümləsində hansı söz çatmır?', ['you', 'I', 'my'], 'you',
        {}, ex('you', 'And you? — bəs sən?', 'I’m fine, thanks. And you?', "I'm fine, thanks. And you?"), { gap: { speaker: 'G', before: "I'm fine, thanks. And", after: '?' } }),
      choiceTask('Sözü tamamla', 'And you? — bəs sən?', 'Oğlan cavab verir və səndən də soruşur.\nCümləsində hansı söz çatmır?', ['you', 'my', 'I'], 'you',
        {}, ex('you', 'And you? — bəs sən?', 'I’m OK. And you?', "I'm OK. And you?"), { gap: { speaker: 'B', before: "I'm OK. And", after: '?' } })),
    task('d4_p3',
      choiceTask('Dinlə və anla', 'How are you? — necəsən?', 'Yoldaşın sənə yaxınlaşır.\nO nə edir?', ['Halını soruşur.', 'Adını soruşur.', 'Sağollaşır.'], 'Halını soruşur.',
        {}, ex('How are you?', 'How are you? — necəsən?', 'How are you? — hal; What’s your name? — ad.', 'Hi! How are you?'), { audio: 'How are you?' }),
      choiceTask('Dinlə və anla', 'And you? — bəs sən?', 'Dostun cavab verir.\nO nə deyir?', ['Normal olduğunu deyir və səndən də soruşur.', 'Adını deyir.', 'Sağollaşır.'], 'Normal olduğunu deyir və səndən də soruşur.',
        {}, ex("I'm OK. And you?", 'I’m OK — normalam; And you? — bəs sən?', 'How are you? — I’m OK. And you?', "I'm OK. And you?"), { audio: "I'm OK. And you?" })),
  ],
  // Dərs 5 — Thank you / Thanks / You're welcome / please
  a1_en_b1_v2_d5: [
    task('d5_p1',
      choiceTask('Nə deyirsən?', 'Kömək edəndə təşəkkür edirsən.', 'Yoldaşın yerə düşən dəftərini qaldırıb sənə verir.\nNə deyirsən?', ['Thank you!', 'Hello!', "You're welcome!"], 'Thank you!',
        { 'Hello!': 'Bu, salamdır.', "You're welcome!": 'Bu, təşəkkürə cavabdır — təşəkkür edən sənsən.' }, ex('Thank you! / Thanks!', 'Sənə kömək etdilər, təşəkkür edirsən.', 'Thank you / Thanks — təşəkkür; You’re welcome — cavab.', 'Thank you!')),
      choiceTask('Nə deyirsən?', 'Kömək edəndə təşəkkür edirsən.', 'Satıcı unutduğun telefonu sənə qaytarır.\nNə deyirsən?', ['Thanks!', 'Goodbye!', "You're welcome!"], 'Thanks!',
        { 'Goodbye!': 'Bu, sağollaşmadır.', "You're welcome!": 'Bu, təşəkkürə cavabdır — təşəkkür edən sənsən.' }, ex('Thanks! / Thank you!', 'Sənə kömək etdilər, təşəkkür edirsən.', 'Thank you / Thanks — təşəkkür; You’re welcome — cavab.', 'Thanks!'))),
    task('d5_p2',
      choiceTask('Cavab ver', 'Thank you — You’re welcome.', 'Yoldaşına kömək etdin, o deyir: “Thank you!”\nNə cavab verirsən?', ["You're welcome!", 'Thank you!', 'Nice to meet you.'], "You're welcome!",
        { 'Thank you!': 'Təşəkkür edən odur, sən cavab verirsən.', 'Nice to meet you.': 'Bu, tanışlıqda deyilir.' }, ex("You're welcome!", 'Təşəkkürə You’re welcome ilə cavab verilir.', 'Thank you! — You’re welcome!', "Thank you! — You're welcome!")),
      choiceTask('Cavab ver', 'Thanks — You’re welcome.', 'Qonşu qız üçün qapını açıq saxladın, o deyir: “Thanks!”\nNə cavab verirsən?', ["You're welcome!", 'Thanks!', 'You too.'], "You're welcome!",
        { 'Thanks!': 'Təşəkkür edən odur, sən cavab verirsən.', 'You too.': 'Bu, Nice to meet you cümləsinə cavabdır.' }, ex("You're welcome!", 'Təşəkkürə You’re welcome ilə cavab verilir.', 'Thanks! — You’re welcome!', "Thanks! — You're welcome!"))),
    task('d5_p3',
      choiceTask('Sözü tamamla', 'Thank you — təşəkkür edirəm.', 'Qız təşəkkür edir.\nCümləsində hansı söz çatmır?', ['you', 'your', 'my'], 'you',
        {}, ex('you', 'Thank you — iki söz birlikdə deyilir.', 'Thank you! / Thanks!', 'Thank you!'), { gap: { speaker: 'G', before: 'Thank', after: '!' } }),
      choiceTask('Sözü tamamla', 'You’re welcome — buyurun, dəyməz.', 'Oğlan təşəkkürə cavab verir.\nCümləsində hansı söz çatmır?', ['welcome', 'name', 'my'], 'welcome',
        {}, ex('welcome', 'Təşəkkürə You’re welcome ilə cavab verilir.', 'Thank you! — You’re welcome!', "You're welcome!"), { gap: { speaker: 'B', before: "You're", after: '!' } })),
  ],
  // Dərs 6 — Excuse me / Sorry! / No problem.
  a1_en_b1_v2_d6: [
    task('d6_p1',
      choiceTask('Nə deyirsən?', 'Excuse me — diqqət çəkmək üçün.', 'Avtobusda yanındakı adamdan nəsə soruşmaq istəyirsən.\nNecə başlayırsan?', ['Excuse me', 'No problem.', 'You too.'], 'Excuse me',
        { 'No problem.': 'Bu, üzrə cavabdır.', 'You too.': 'Bu, Nice to meet you cümləsinə cavabdır.' }, ex('Excuse me', 'Yad adama müraciət edəndə Excuse me deyilir.', 'Excuse me — diqqət; Sorry — üzr.', 'Excuse me')),
      choiceTask('Nə deyirsən?', 'Excuse me — diqqət çəkmək üçün.', 'Müəllim başqası ilə danışır, sən sual vermək istəyirsən.\nNecə başlayırsan?', ['Excuse me', 'Thanks!', 'No problem.'], 'Excuse me',
        { 'No problem.': 'Bu, üzrə cavabdır.', 'Thanks!': 'Hələ təşəkkür üçün səbəb yoxdur.' }, ex('Excuse me', 'Birinin diqqətini çəkəndə Excuse me deyilir.', 'Excuse me — diqqət; Sorry — üzr.', 'Excuse me'))),
    task('d6_p2',
      choiceTask('Nə deyirsən?', 'Sorry — üzr istəyirəm.', 'Təsadüfən yoldaşının çantasını yerə saldın.\nNə deyirsən?', ['Sorry!', 'Thank you!', 'You too.'], 'Sorry!',
        { 'Thank you!': 'Təşəkkür yox, üzr lazımdır.', 'You too.': 'Bu, Nice to meet you cümləsinə cavabdır.' }, ex('Sorry!', 'Səhv edəndə üzr istəyirsən.', 'Sorry — üzr; Excuse me — diqqət.', 'Sorry!')),
      choiceTask('Nə deyirsən?', 'Sorry — üzr istəyirəm.', 'Dostunun kitabını təsadüfən yerə saldın.\nNə deyirsən?', ['Sorry!', 'Thanks!', 'No problem.'], 'Sorry!',
        { 'Thanks!': 'Təşəkkür yox, üzr lazımdır.', 'No problem.': 'Bu, üzrə cavabdır — üzr istəyən sənsən.' }, ex('Sorry!', 'Səhv edəndə üzr istəyirsən.', 'Sorry — üzr; No problem — cavab.', 'Sorry!'))),
    task('d6_p3',
      choiceTask('Cavab ver', 'Sorry — No problem.', 'Yoldaşın səhvən sənin stulunu itələdi və deyir: “Sorry!”\nNə cavab verirsən?', ['No problem.', 'Thank you!', 'Excuse me'], 'No problem.',
        { 'Thank you!': 'Təşəkkür üçün səbəb yoxdur.', 'Excuse me': 'Bu, diqqət çəkmək üçündür.' }, ex('No problem.', 'Üzrə No problem ilə cavab verilir.', 'Sorry! — No problem.', 'Sorry! — No problem.')),
      choiceTask('Cavab ver', 'Sorry — No problem.', 'Qonşu səhvən səni itələdi və deyir: “Sorry!”\nNə cavab verirsən?', ['No problem.', 'You too.', 'Hello!'], 'No problem.',
        { 'You too.': 'Bu, Nice to meet you cümləsinə cavabdır.', 'Hello!': 'Bu, salamdır.' }, ex('No problem.', 'Üzrə No problem ilə cavab verilir.', 'Sorry! — No problem.', 'Sorry! — No problem.'))),
  ],
  // Dərs 7 — Sorry? I don't understand. / Say that again, please. / More slowly, please.
  a1_en_b1_v2_d7: [
    task('d7_p1',
      choiceTask('Xahiş et', 'More slowly, please — daha yavaş.', 'Müəllim çox tez danışır.\nNə xahiş edirsən?', ['More slowly, please.', 'Thank you!', 'Nice to meet you.'], 'More slowly, please.',
        { 'Thank you!': 'Bu, təşəkkürdür, xahiş deyil.', 'Nice to meet you.': 'Bu, tanışlıqda deyilir.' }, ex('More slowly, please.', 'Tez danışanda yavaş danışmağı xahiş edirsən.', 'More slowly, please — yavaş; Say that again, please — təkrar.', 'More slowly, please.')),
      choiceTask('Xahiş et', 'More slowly, please — daha yavaş.', 'Telefonda dostun çox tez danışır.\nNə xahiş edirsən?', ['More slowly, please.', 'No problem.', 'Goodbye!'], 'More slowly, please.',
        { 'No problem.': 'Bu, üzrə cavabdır.', 'Goodbye!': 'Bu, sağollaşmadır.' }, ex('More slowly, please.', 'Tez danışanda yavaş danışmağı xahiş edirsən.', 'More slowly, please — yavaş; Say that again, please — təkrar.', 'More slowly, please.'))),
    task('d7_p2',
      choiceTask('Xahiş et', 'Say that again, please — bir daha deyin.', 'Qonşu nəsə dedi, amma eşitmədin.\nNə deyirsən?', ['Say that again, please.', 'No problem.', 'You too.'], 'Say that again, please.',
        { 'No problem.': 'Bu, üzrə cavabdır.', 'You too.': 'Bu, Nice to meet you cümləsinə cavabdır.' }, ex('Say that again, please.', 'Eşitməyəndə təkrar deməyi xahiş edirsən.', 'Say that again, please — təkrar; More slowly, please — yavaş.', 'Sorry? Say that again, please.')),
      choiceTask('Xahiş et', 'Say that again, please — bir daha deyin.', 'Otaq səs-küylüdür, müəllimin sözünü eşitmədin.\nNə deyirsən?', ['Say that again, please.', 'Thanks!', 'Bye!'], 'Say that again, please.',
        { 'Thanks!': 'Bu, təşəkkürdür, xahiş deyil.', 'Bye!': 'Bu, sağollaşmadır.' }, ex('Say that again, please.', 'Eşitməyəndə təkrar deməyi xahiş edirsən.', 'Say that again, please — təkrar; More slowly, please — yavaş.', 'Say that again, please.'))),
    task('d7_p3',
      choiceTask('Dinlə və anla', 'I don’t understand — başa düşmürəm.', 'Yoldaşın sənə cavab verir.\nO nə deyir?', ['Başa düşmədiyini deyir.', 'Təşəkkür edir.', 'Sağollaşır.'], 'Başa düşmədiyini deyir.',
        {}, ex("Sorry? I don't understand.", 'I don’t understand — başa düşmürəm.', 'Başa düşməyəndə: Sorry? I don’t understand.', "Sorry? I don't understand."), { audio: "Sorry? I don't understand." }),
      choiceTask('Dinlə və anla', 'Say that again, please — təkrar xahişi.', 'Qız sənə nəsə deyir.\nO nə istəyir?', ['Təkrar deməyi xahiş edir.', 'Yavaş danışmağı xahiş edir.', 'Üzr istəyir.'], 'Təkrar deməyi xahiş edir.',
        {}, ex('Say that again, please.', 'Say that again — bir daha de.', 'Say that again, please — təkrar; More slowly, please — yavaş.', 'Say that again, please.'), { audio: 'Say that again, please.' })),
  ],
  // Dərs 8 — Bölmə söhbəti (all of Bölmə 1)
  a1_en_b1_v2_d8: [
    task('d8_p1',
      choiceTask('Sən də soruş', 'And you? — bəs sən?', 'Dostun halını soruşdu, sən cavab verdin.\nİndi sən də onun halını soruşursan:', ['And you?', "What's your name?", 'Say that again, please.'], 'And you?',
        { "What's your name?": 'Adını yox, halını soruşursan.', 'Say that again, please.': 'Onu eşitdin, təkrar lazım deyil.' }, ex('And you?', 'Halını deyəndən sonra And you? ilə soruşursan.', 'I’m fine, thanks. And you?', "I'm fine, thanks. And you?")),
      choiceTask('Sən də soruş', 'And you? — bəs sən?', 'Yoldaşın “How are you?” deyə soruşdu, sən “I’m OK.” dedin.\nİndi sən də soruşursan:', ['And you?', 'Nice to meet you.', 'No problem.'], 'And you?',
        { 'Nice to meet you.': 'Bu, tanışlıqda deyilir.', 'No problem.': 'Bu, üzrə cavabdır.' }, ex('And you?', 'Halını deyəndən sonra And you? ilə soruşursan.', 'I’m OK. And you?', "I'm OK. And you?"))),
    task('d8_p2',
      choiceTask('Dinlə və anla', 'Excuse me — diqqət çəkmək üçün.', 'Mağazada bir qadın arxadan sənə nəsə deyir.\nO nə edir?', ['Diqqətini çəkir.', 'Təşəkkür edir.', 'Salam verir.'], 'Diqqətini çəkir.',
        {}, ex('Excuse me', 'Excuse me ilə diqqət çəkilir.', 'Excuse me — diqqət; Sorry — üzr.', 'Excuse me'), { audio: 'Excuse me' }),
      choiceTask('Dinlə və anla', 'No problem — eybi yox.', 'Üzr istədin, oğlan cavab verir.\nO nə deyir?', ['Eybi olmadığını deyir.', 'Üzr istəyir.', 'Sağollaşır.'], 'Eybi olmadığını deyir.',
        {}, ex('No problem.', 'No problem — eybi yox.', 'Sorry! — No problem.', 'Sorry! — No problem.'), { audio: 'No problem.' })),
    task('d8_p3',
      choiceTask('Nə deyirsən?', 'Thank you — kömək üçün.', 'Küçədə bir adam sənə yolu göstərdi.\nNə deyirsən?', ['Thank you!', 'Sorry!', "You're welcome!"], 'Thank you!',
        { 'Sorry!': 'Üzr üçün səbəb yoxdur.', "You're welcome!": 'Bu, təşəkkürə cavabdır.' }, ex('Thank you! / Thanks!', 'Kömək edənə təşəkkür edirsən.', 'Thank you — təşəkkür; Sorry — üzr.', 'Thank you!')),
      choiceTask('Nə deyirsən?', 'Sorry — səhv üçün.', 'Yoldaşının adını səhv dedin.\nNə deyirsən?', ['Sorry!', 'Thanks!', 'You too.'], 'Sorry!',
        { 'Thanks!': 'Təşəkkür üçün səbəb yoxdur.', 'You too.': 'Bu, Nice to meet you cümləsinə cavabdır.' }, ex('Sorry!', 'Səhv edəndə üzr istəyirsən.', 'Sorry — üzr; Thank you — təşəkkür.', 'Sorry!'))),
  ],
};
