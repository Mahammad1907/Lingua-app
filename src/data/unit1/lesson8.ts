// Bölmə 1 · Dərs 8 — Bölmə söhbəti. No new words: the whole section in one party, listening, writing and speaking mixed.
// If the microphone fails the voice cards can be skipped; the written cards still cover every goal.
import type { DesignLesson } from '../designLessonTypes';
import { ex, exact, goal, insteadOf, other, pick } from './build';

const greetIntro = goal(['greet', 'introduce'], ["Hi! I'm [ad]", 'Hello! My name is [ad]']);
const askName = goal(['askName'], ["What's your name?"]);
const help = goal(['dontUnderstand', 'repeat'], ["Sorry? I don't understand. Say that again, please."]);

export const lesson8: DesignLesson = {
  id: 'a1_en_b1_v2_d8', order: 8, unit: 1, number: 8, title: 'Bölmə söhbəti', section: 'İlk tanışlıq',
  notices: {
    soundFailed: 'Səs açılmadı. Yenidən dinlə və ya mətnlə davam et.',
    unknown: 'Cavabı yoxlaya bilmədim. Bir az fərqli yaz və ya yenidən cəhd et.',
    voiceUnknown: 'Səsini aydın eşitmədim. Yenidən de.',
    micFailed: 'Mikrofon açılmadı. Keçə bilərsən.',
    review: 'Səhv etdiyin tapşırıqlara yeni vəziyyətdə qayıdırıq.',
  },
  cards: [
    {
      type: 'intro', id: 'd8_c01', badge: 'Bölmə söhbəti', subtitle: 'Ziyafətdə hamı ilə tanış olursan. Öyrəndiklərin bir yerdə.', start: 'Söhbətə başla',
      goals: [
        { icon: 'wave', text: 'Qısa tanışlıq söhbəti apara bilirəm.' },
        { icon: 'chat', text: 'Başa düşməyəndə kömək istəyə bilirəm.' },
        { icon: 'bye', text: 'Söhbəti nəzakətlə bitirə bilirəm.' },
      ],
    },
    {
      type: 'teach', id: 'd8_c02', number: 2, scenes: ['d8/party-talk'], title: 'Ziyafətdə',
      lead: 'Qız və oğlan ziyafətdə tanış olur. Hər cümləni dinlə:',
      phrases: [
        { en: 'Hi! How are you?', az: 'Salam! Necəsən?' },
        { en: "I'm fine, thanks. And you?", az: 'Yaxşıyam, sağ ol. Bəs sən?' },
        { en: "I'm OK. What's your name?", az: 'Normalam. Adın nədir?' },
        { en: "I'm [ad]. Nice to meet you!", az: 'Mən [ad]-am. Tanış olduğuma şadam!' },
      ],
      notes: ['Bu söhbətdə ilk dörd dərsin hamısı var. Sən də belə danışa bilirsən.'],
    },
    {
      type: 'choice', id: 'd8_c03', number: 3, title: 'Dinlə və cavab seç', why: 'Nice to meet you → You too!', hint: 'Dərs 3-də tanışlığın xoş sözünə necə cavab verilirdi?',
      prompt: 'Ziyafətdə oğlan adını dedi və sənə deyir.\nNecə cavab verərsən?', audio: 'Nice to meet you!', options: ['Please.', 'You too!', 'Sorry!'], answer: 'You too!',
      variants: [
        pick('Please.', '“Please” xahişdir.', ex('You too!', '“Please” xahişdir, tanışlığa cavab deyil.', 'Nice to meet you → You too!', 'Nice to meet you! — You too!')),
        pick('Sorry!', 'Səhv etməmisən.', ex('You too!', '“Sorry” üzrdür, burada isə tanışlığa cavab verirsən.', 'Nice to meet you → You too!', 'Nice to meet you! — You too!')),
      ],
      review: {
        title: 'Dinlə və cavab seç', why: 'Thank you → You’re welcome.', hint: 'Dərs 5-də təşəkkürə necə cavab verilirdi?', prompt: 'Qıza su verdin. O sənə təşəkkür edir.\nNecə cavab verərsən?', audio: 'Thank you!', options: ["You're welcome.", 'You too!', 'Say that again, please.'], answer: "You're welcome.",
        variants: [other('Təşəkkürə cavab: You’re welcome.', ex("You're welcome.", '“You too” tanışlığa cavabdır, “Say that again, please” təkrar xahişidir.', 'Thank you → You’re welcome.', "Thanks! — You're welcome."))],
      },
    },
    {
      type: 'choice', id: 'd8_c04', number: 4, title: 'Sözü tamamla', why: 'Halından sonra təşəkkür.', hint: 'Dərs 4-ün cavabını xatırla: halın, sonra təşəkkür.',
      prompt: 'Qız halını deyir.\nHansı söz çatmır?', gap: { speaker: 'G', before: "I'm fine,", after: '. And you?' }, options: ['please', 'thanks', 'sorry'], answer: 'thanks',
      variants: [other('Halından sonra “thanks”.', ex('thanks', 'Sual verənə təşəkkür edirsən: I’m fine, thanks.', 'Halın + thanks + And you?', "I'm fine, thanks. And you?"))],
      review: {
        title: 'Sözü tamamla', why: 'Nice to meet you.', hint: 'Dərs 3-də tanışlıqda deyilən xoş sözü xatırla.', prompt: 'Oğlan tanış olur.\nHansı söz çatmır?', gap: { voice: 'strangerM', before: 'Nice to', after: 'you!' }, options: ['meet', 'welcome', 'understand'], answer: 'meet',
        variants: [other('Nice to meet you.', ex('meet', '“Nice to meet you” — Tanış olduğuma şadam.', 'Nice to meet you!', 'Nice to meet you! — You too!'))],
      },
    },
    {
      type: 'match', id: 'd8_c05', number: 5, title: 'Kim nə dedi?', why: 'İki “bağışlayın”ı ayırdın.', hint: 'İki “bağışlayın”ı ayır: biri diqqət çəkir, biri üzrdür.',
      prompt: 'Hər cümləyə mənasını qoş.',
      rows: [{ en: 'Excuse me.', az: 'Bağışlayın (diqqət).', from: 'B' }, { en: 'Sorry!', az: 'Bağışlayın (səhv).', from: 'other', voice: 'strangerF' }, { en: 'No problem.', az: 'Eybi yox.', from: 'G' }],
      extra: ['Sağ ol.'],
      variants: [other('Bir cümlənin mənası yerində deyil.', ex('Excuse me. — Bağışlayın (diqqət).; Sorry! — Bağışlayın (səhv).; No problem. — Eybi yox.', 'Excuse me diqqət çəkir, Sorry üzrdür, No problem üzrə cavabdır.', 'Diqqət → Excuse me; səhv → Sorry.', 'Sorry! — No problem.'))],
      review: {
        title: 'Kim nə dedi?', why: 'Hər cümlə öz yerində.', hint: 'Əvvəl ən əmin olduğun cümləni yerinə qoy.', prompt: 'Hər cümləyə mənasını qoş.',
        rows: [{ en: 'Hello!', az: 'Salam!', from: 'G' }, { en: "I don't understand.", az: 'Başa düşmürəm.', from: 'B' }, { en: 'Goodbye!', az: 'Görüşənədək!', from: 'other' }],
        extra: ['Daha yavaş, zəhmət olmasa.'],
        variants: [other('Bir cümlənin mənası yerində deyil.', ex('Hello! — Salam!; I don’t understand. — Başa düşmürəm.; Goodbye! — Görüşənədək!', 'Salam, kömək istəmək və sağollaşma fərqli işlərdir.', 'Hello! — görüşün əvvəli; Goodbye! — görüşün sonu.', "Hello! Sorry? I don't understand. Goodbye!"))],
      },
    },
    {
      type: 'choice', id: 'd8_c06', number: 6, title: 'Səhnədə tap', why: 'Gedən sağollaşır.', hint: 'Kim gedir?',
      prompt: 'Ziyafətdə üç nəfər var.\nKim “Goodbye!” deyir?', scenes: ['d8/party'],
      spots: [{ option: 'Tort kəsən qız', x: 14, y: 49 }, { option: 'Qapıdan çıxan oğlan', x: 84, y: 52 }, { option: 'Musiqiyə qulaq asan adam', x: 50, y: 65 }],
      options: ['Tort kəsən qız', 'Qapıdan çıxan oğlan', 'Musiqiyə qulaq asan adam'], answer: 'Qapıdan çıxan oğlan',
      variants: [other('Gedən adam sağollaşır.', ex('Qapıdan çıxan oğlan', 'O, ziyafətdən gedir — “Goodbye!” deyir.', 'Ayrılarkən: Goodbye! / Bye!', 'Goodbye!'))],
      review: {
        title: 'Səhnədə tap', why: 'Yeni gələn salam verir.', hint: 'Kim indi gəldi?', prompt: 'Ziyafətin girişində üç nəfər var.\nKim “Hello!” deyir?', scenes: ['d8/party-door'],
        spots: [{ option: 'Paltosunu geyinən oğlan', x: 24, y: 52 }, { option: 'Masada oturan adam', x: 87, y: 62 }, { option: 'Yenicə içəri girən qız', x: 50, y: 56 }],
        options: ['Paltosunu geyinən oğlan', 'Masada oturan adam', 'Yenicə içəri girən qız'], answer: 'Yenicə içəri girən qız',
        variants: [other('Yeni gələn salam verir.', ex('Yenicə içəri girən qız', 'O, indi gəldi — görüş başlayır.', 'Gələndə: Hello! / Hi!', 'Hello!'))],
      },
    },
    {
      type: 'two', id: 'd8_c07', number: 7, scenes: ['d8/party-meet'], title: 'İki mesaj yaz', why: 'Özünü təqdim etdin və onun adını soruşdun.', hint: 'Birinci mesajda özünü təqdim et, ikincidə onun adını soruş.',
      prompt: 'Ziyafətdə gördüyün yeni adama sonra yazırsan:\n1. Salam ver, adını de.\n2. Onun adını soruş.',
      thread: { partner: 'Yeni tanış', from: 'other', lines: [{ from: 'other', text: '👋', voice: 'strangerF' }], pills: ['Bu gün · 21:10', '21:11'], replies: ['😊', '👍'], voice: 'strangerF' },
      fields: [
        { id: 'd8_c07a', label: 'Birinci mesaj', placeholder: 'Salam + adın', rule: greetIntro, purpose: 'salam verib adını demək', empty: 'Birinci mesajı da yaz.' },
        { id: 'd8_c07b', label: 'İkinci mesaj', placeholder: 'Onun adını soruş', rule: askName, purpose: 'adını soruşmaq', empty: 'İkinci mesajı da yaz.' },
      ],
      variants: [
        { field: 'd8_c07a', match: { other: true }, explain: ex("Hi! I'm [ad]", 'Bu mesajda salam və adın lazımdır.', 'Salam + I’m / My name is + adın.', 'Hello! My name is [ad]') },
        { field: 'd8_c07b', match: { other: true }, explain: ex("What's your name?", 'Bu mesajda onun adını soruşmalısan.', 'What’s your name?', "Hi! I'm [ad]. What's your name?") },
      ],
      review: {
        scenes: ['d8/online-class'],
        title: 'İki mesaj yaz', why: 'Özünü təqdim etdin və onun adını soruşdun.', hint: 'Birinci mesajda özünü təqdim et, ikincidə onun adını soruş.',
        prompt: 'Onlayn dərsdə yeni yoldaşa yazırsan:\n1. Salam ver, adını de.\n2. Onun adını soruş.',
        thread: { partner: 'Dərs yoldaşı', from: 'other', lines: [{ from: 'other', text: '👋', voice: 'strangerF' }], pills: ['Bu gün · 19:20', '19:21'], replies: ['😊', '👍'], voice: 'strangerF' },
        fields: [
          { id: 'd8_c07a', label: 'Birinci mesaj', placeholder: 'Salam + adın', rule: greetIntro, purpose: 'salam verib adını demək', empty: 'Birinci mesajı da yaz.' },
          { id: 'd8_c07b', label: 'İkinci mesaj', placeholder: 'Onun adını soruş', rule: askName, purpose: 'adını soruşmaq', empty: 'İkinci mesajı da yaz.' },
        ],
        variants: [
          { field: 'd8_c07a', match: { other: true }, explain: ex("Hello! My name is [ad]", 'Bu mesajda salam və adın lazımdır.', 'Salam + I’m / My name is + adın.', "Hi! I'm [ad]") },
          { field: 'd8_c07b', match: { other: true }, explain: ex("What's your name?", 'Bu mesajda onun adını soruşmalısan.', 'What’s your name?', "What's your name?") },
        ],
      },
    },
    {
      type: 'match', mode: 'order', id: 'd8_c08', number: 8, title: 'Söhbəti sırala', why: 'Salam, hal, ad və xoş söz — bütöv söhbət.', hint: 'Söhbət salamla və ya sualla başlayır, sonra ona cavab gəlir.',
      prompt: 'Ziyafətdə tanışlıq.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Hi! How are you?', from: 'other', voice: 'strangerF' }, { en: '2', az: "I'm fine, thanks. And you?", from: 'me' }, { en: '3', az: "I'm OK. What's your name?", from: 'other', voice: 'strangerF' }, { en: '4', az: "I'm [ad]. Nice to meet you!", from: 'me' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Hi! How are you? → I'm fine, thanks. And you? → I'm OK. What's your name? → I'm [ad]. Nice to meet you!", 'Əvvəl salam və ya sual gəlir, sonra ona cavab verilir.', 'How are you? — əvvəl sual; I’m fine, thanks. And you? — sonra cavab.', "Hi! How are you? → I'm fine, thanks. And you? → I'm OK. What's your name? → I'm [ad]. Nice to meet you!"))],
      review: {
        title: 'Söhbəti sırala', why: 'Ad sualı, cavab və xoş sözlər düz sıradadır.', hint: 'Söhbət salamla və ya sualla başlayır, sonra ona cavab gəlir.', prompt: 'Başqa tanışlıq.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: "Hello! What's your name?", from: 'other', voice: 'strangerM' }, { en: '2', az: 'My name is [ad]', from: 'me' }, { en: '3', az: 'Nice to meet you.', from: 'other', voice: 'strangerM' }, { en: '4', az: 'You too.', from: 'me' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Hello! What's your name? → My name is [ad] → Nice to meet you. → You too.", 'Əvvəl salam və ya sual gəlir, sonra ona cavab verilir.', 'What’s your name? — əvvəl sual; My name is [ad] — sonra cavab.', "Hello! What's your name? → My name is [ad] → Nice to meet you. → You too."))],
      },
    },
    {
      type: 'write', id: 'd8_c09', number: 9, title: 'Kömək istə', why: 'Başa düşmədiyini deyib təkrar istədin.',
      prompt: 'Qız qarışıq yazdı, başa düşmədin.\nBunu de və bir də yazmasını xahiş et.', placeholder: 'Cavabını yaz',
      chat: { partner: 'Ziyafətdə qız', from: 'other', lines: [{ from: 'other', text: "Hiwhat'syourname?", voice: 'strangerF' }] }, rule: help,
      hint: 'Əvvəl başa düşmədiyini de, sonra təkrar xahiş et.', hintAssists: false,
      variants: [other('İki hissə lazımdır.', ex("Sorry? I don't understand. Say that again, please.", 'Başa düşmədiyini de və xahiş et.', 'I don’t understand + Say that again, please.', "I don't understand. Say that again, please."))],
      review: {
        title: 'Kömək istə', why: 'Başa düşmədiyini deyib təkrar istədin.', prompt: 'Oğlan qarışıq yazdı, başa düşmədin.\nBunu de və bir də yazmasını xahiş et.', placeholder: 'Cavabını yaz',
        chat: { partner: 'Ziyafətdə oğlan', from: 'other', lines: [{ from: 'other', text: 'Hellohowareyou?', voice: 'strangerM' }] }, rule: help,
        hint: 'Əvvəl başa düşmədiyini de, sonra təkrar xahiş et.', hintAssists: false,
        variants: [other('İki hissə lazımdır.', ex("Sorry? I don't understand. Say that again, please.", 'Başa düşmədiyini de və xahiş et.', 'I don’t understand + Say that again, please.', "I don't understand. Say that again, please."))],
      },
    },
    {
      type: 'voice', id: 'd8_c10', number: 10, speaker: 'G', title: 'Söhbət: salam və hal', why: 'Salam verdin, halını dedin və soruşdun.', hint: 'Üç hissə: salam, öz halın, sualı geri qaytar.',
      prompt: '{G} ziyafətdə səni görür.\nSalam ver, halını de və onu da soruş.', audio: 'Hi! How are you?', rule: goal(['greet', 'feeling', 'askFeeling'], ["Hi! I'm fine, thanks. And you?"]),
      variants: [
        insteadOf('farewell', 'Görüş yeni başlayır.', ex("Hi! I'm fine, thanks. And you?", 'Sağollaşma sonda olur.', 'Salam + halın + And you?', "Hello! I'm OK. And you?")),
        other('Üç hissə: salam, halın, sual.', ex("Hi! I'm fine, thanks. And you?", '{G} salam verib halını soruşdu.', 'Salam + halın + And you?', "Hello! I'm OK. And you?")),
      ],
      review: {
        speaker: 'G', title: 'Söhbət: salam və hal', why: 'Salam verdin, halını dedin və soruşdun.', hint: 'Üç hissə: salam, öz halın, sualı geri qaytar.', prompt: 'Ertəsi gün {g} yenə soruşur.\nSalam ver, halını de və onu da soruş.', audio: 'Hello! How are you?', rule: goal(['greet', 'feeling', 'askFeeling'], ["Hello! I'm OK. And you?"]),
        variants: [other('Üç hissə: salam, halın, sual.', ex("Hello! I'm OK. And you?", '{G} salam verib halını soruşdu.', 'Salam + halın + And you?', "Hi! I'm fine, thanks. And you?"))],
      },
    },
    {
      type: 'voice', id: 'd8_c11', number: 11, title: 'Söhbət: tanışlıq', why: 'Adını dedin və tanışlığa şad olduğunu bildirdin.', hint: 'İki hissə: əvvəl adın, sonra xoş söz.',
      prompt: 'Yeni tanışın deyir: “Hi! What’s your name?”\nAdını de və tanışlığa şad ol.', audio: "Hi! What's your name?", rule: goal(['meet', 'introduce'], ["I'm [ad]. Nice to meet you!"]),
      variants: [other('İki hissə: adın + xoş söz.', ex("I'm [ad]. Nice to meet you!", 'Əvvəl adını deyirsən, sonra tanışlığa şad olduğunu bildirirsən.', 'I’m [ad] + Nice to meet you!', "My name is [ad]. Nice to meet you!"))],
      review: {
        title: 'Söhbət: tanışlıq', why: 'Adını dedin və tanışlığa şad olduğunu bildirdin.', hint: 'İki hissə: əvvəl adın, sonra xoş söz.', prompt: 'Yeni qonaq deyir: “Hello! What’s your name?”\nAdını de və tanışlığa şad ol.', audio: "Hello! What's your name?", rule: goal(['meet', 'introduce'], ["My name is [ad]. Nice to meet you!"]),
        variants: [other('İki hissə: adın + xoş söz.', ex("My name is [ad]. Nice to meet you!", 'Əvvəl adını deyirsən, sonra tanışlığa şad olduğunu bildirirsən.', 'My name is [ad] + Nice to meet you!', "I'm [ad]. Nice to meet you!"))],
      },
    },
    {
      type: 'match', mode: 'reply', id: 'd8_c13', number: 13, title: 'Cavab cütü', why: 'Hər cümləyə uyğun cavabı tapdın.', hint: 'Hər cümləyə uyğun cavabı tap, bir cavab artıqdır.',
      prompt: 'Hər deyilənə bir cavab var.\nCümləyə toxun, sonra onun cavabını seç.',
      rows: [{ en: 'Sorry!', az: 'No problem.', from: 'B' }, { en: 'Thank you!', az: "You're welcome.", from: 'G' }, { en: 'Nice to meet you!', az: 'You too!', from: 'other', voice: 'strangerF' }],
      extra: ['Excuse me.'],
      variants: [other('Bir cümlənin cavabı yerində deyil.', ex("Sorry! — No problem.; Thank you! — You're welcome.; Nice to meet you! — You too!", 'Üzrə, təşəkkürə və xoş sözə fərqli cavab verilir.', 'Sorry! → No problem; Thank you! → You’re welcome.', 'Sorry! — No problem.'))],
      review: {
        title: 'Cavab cütü', why: 'Hər cümləyə uyğun cavabı tapdın.', hint: 'Hər cümləyə uyğun cavabı tap, bir cavab artıqdır.', prompt: 'Başqa söhbətlər.\nCümləyə toxun, sonra onun cavabını seç.',
        rows: [{ en: "I'm sorry!", az: 'No problem.', from: 'G' }, { en: 'How are you?', az: "I'm OK.", from: 'B' }, { en: "What's your name?", az: 'My name is [ad]', from: 'other', voice: 'strangerF' }],
        extra: ['Please.'],
        variants: [other('Bir cümlənin cavabı yerində deyil.', ex("I'm sorry! — No problem.; How are you? — I'm OK.; What's your name? — My name is [ad]", 'Üzrə, hal sualına və ad sualına fərqli cavab verilir.', 'I’m sorry! → No problem; How are you? → I’m OK.', "I'm sorry! — No problem."))],
      },
    },
    {
      type: 'voice', id: 'd8_c12', number: 12, speaker: 'G', title: 'Söhbət: sağollaşma', why: 'Təşəkkürə cavab verib sağollaşdın.', hint: 'Əvvəl təşəkkürə cavab ver, sonra sağollaş.',
      prompt: 'Ziyafət sənin evindədir və bitir. {G} deyir: “Thank you! Bye!”\nCavab ver və sağollaş.', audio: 'Thank you! Bye!', rule: goal(['welcome', 'farewell'], ["You're welcome. Bye!"]),
      variants: [
        insteadOf('greet', 'Ziyafət bitir — salam yox, sağollaşma.', ex("You're welcome. Bye!", 'Görüş bitir.', 'You’re welcome + Bye!', "You're welcome. Goodbye!")),
        other('İki hissə: cavab və sağollaşma.', ex("You're welcome. Bye!", '{G} təşəkkür edib sağollaşdı.', 'You’re welcome + Bye!', "You're welcome. Goodbye!")),
      ],
      review: {
        speaker: 'G', title: 'Söhbət: sağollaşma', why: 'Təşəkkürə cavab verib sağollaşdın.', hint: 'Əvvəl təşəkkürə cavab ver, sonra sağollaş.', prompt: 'Qonaqlar gedir. {G} deyir: “Thanks! Goodbye!”\nCavab ver və sağollaş.', audio: 'Thanks! Goodbye!', rule: goal(['welcome', 'farewell'], ["You're welcome. Goodbye!"]),
        variants: [other('İki hissə: cavab və sağollaşma.', ex("You're welcome. Goodbye!", 'Təşəkkürə cavab verib sağollaşırsan.', 'You’re welcome + Goodbye!', "You're welcome. Bye!"))],
      },
    },
  ],
  result: {
    done: ['Bölmə 1 tamamlandı', 'Artıq ingiliscə qısa tanışlıq söhbəti apara bilirsən.'],
    incomplete: 'Bölmə söhbəti tam bitmədi. Yoxlanmayan hissələrə sonra qayıda bilərsən.',
    goals: [
      { group: 'Tanıma', text: 'Söhbətdə eşitdiyini anlamaq', tasks: ['d8_c08', 'd8_c03', 'd8_c04', 'd8_c05', 'd8_c06'] },
      { group: 'Yazı', text: 'Tanışlıq mesajları və kömək istəmək', tasks: ['d8_c07a', 'd8_c07b', 'd8_c09'] },
      { group: 'Danışıq', text: 'Söhbətin salam, tanışlıq və sağollaşma hissələrində cavab vermək', tasks: ['d8_c10', 'd8_c11', 'd8_c12'] },
    ],
    closing: 'Növbəti bölmə: şəxsi məlumat — hərflər, rəqəmlər, yaş.', button: 'Ana səhifəyə qayıt',
    technical: 'Səs problemi oldu. Bu hissə yoxlanmadı.', unverified: 'Yoxlanmadı',
  },
  vocabulary: [],
};
