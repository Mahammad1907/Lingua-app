/**
 * Lesson scene pictures, keyed by the scene ids used in lesson data (`scenes: [...]`).
 * The full list of planned pictures is in docs/SEKIL_SIYAHISI.md.
 * When a picture is ready: put the file at the path given in that list and add one line here, e.g.
 *   'd1/meet-street': require('../../assets/scenes/meet-street.webp'),
 */
// 15 Dec 2026 (owner): the app holds no 3D art. Every 3D scene picture was deleted; new 2D art comes later.
// The scene ids stay in the lesson data — map each new 2D picture back here (the file must exist on disk).
export const SCENE_IMAGES: Record<string, number> = {};

/**
 * Temporary markers: while true, every place that waits for a picture shows a dashed frame with the
 * picture's number from docs/SEKIL_SIYAHISI.md. Off (15 Dec 2026): screens without art show no frame at all.
 */
export const SHOW_IMAGE_SLOTS = false;

/** Number and short description of each planned picture (docs/SEKIL_SIYAHISI.md). */
export const SCENE_NOTES: Record<string, string> = {
  'd1/word-hello': '1.11 · Biri tanışını görüb salam verir',
  'd1/meet-street': '1.2 · Küçədə tanışlar rastlaşır',
  'd1/word-goodbye': '1.12 · Biri gedərkən dönüb əl yelləyir',
  'd1/cafe-door-scene': '1.13 · Kafe: oğlan qapıdan çıxır, dönüb əl yelləyir; qızlar masada əl yelləyir',
  'd1/boy-leaving': '1.4 · Oğlan kafe qapısından çıxır, boş nitq balonu',
  'd1/visit-start': '1.5 · Görüşün əvvəli: qız qapını açır',
  'd1/visit-end': '1.6 · Görüşün sonu: oğlan əl yelləyib çıxır',
  'd1/meet-yard': '1.7 · Həyətdə səhər rastlaşma',
  'd1/boy-party-leaving': '1.8 · Oğlan qonaqlıqdan çıxır, boş nitq balonu',
  'd1/video-start': '1.9 · Video zəngin əvvəli',
  'd1/video-end': '1.10 · Video zəngin sonu',
  'd6/cafe-spill': '5.1 · Kafe: qəhvəni tökən oğlan',
  'd6/bus-stop': '5.2 · Dayanacaq: yol soruşan qız',
  'd8/party': '5.3 · Ziyafət: qapıdan çıxan oğlan',
  'd8/party-door': '5.4 · Ziyafətin girişi: yeni gələn qız',
  'd2/new-friend': '6.1 · Yeni tanışlar: qız özünü oğlana təqdim edir',
  'd2/new-classmates': '6.2 · Sinifdə yeni yoldaşlar tanış olur',
  'd2/registration': '6.3 · Qeydiyyat masası: işçi soruşur, oğlan cavab verir',
  'd2/game-profile': '6.4 · Telefonda oyun profili yaradılır',
  'd6/street-ask': '6.7 · Küçədə qız yoldan keçənə yaxınlaşır',
  'd6/foot-step': '6.8 · Avtobusda biri təsadüfən başqasının ayağına basır',
  'd8/party-meet': '6.9 · Ziyafətdə iki nəfər tanış olur',
  'd8/online-class': '6.10 · Onlayn dərs: ekranda yoldaşlar',
  'd2/word-im': '7.1 · Qız əlini sinəsinə qoyub özünü təqdim edir',
  'd2/word-my-name': '7.2 · Oğlan ad kartını göstərib adını deyir',
  'd3/word-whats-your-name': '7.3 · Oğlan yeni tanış olduğu qızdan adını soruşur',
  'd3/word-nice-to-meet': '7.4 · İki nəfər əl sıxır, gülümsəyir',
  'd3/word-you-too': '7.5 · Qız əl sıxarkən gülümsəyib cavab verir',
  'd4/word-how-are-you': '7.6 · İki dost rastlaşır, biri halını soruşur',
  'd4/word-im-fine': '7.7 · Oğlan gülümsəyib baş barmağını qaldırır',
  'd4/word-im-ok': '7.8 · Qız əli ilə “normal” işarəsi edir',
  'd4/word-not-well': '7.9 · Oğlan yorğun görünür, əli alnında',
  'd5/word-thank-you': '7.10 · Qız qapını saxlayan oğlana təşəkkür edir',
  'd5/word-welcome': '7.11 · Oğlan gülümsəyib “dəyməz” deyir',
  'd5/word-please': '7.12 · Kafedə qız çay istəyir',
  'd6/word-excuse-me': '7.13 · Qız yoldan keçənə yaxınlaşıb diqqətini çəkir',
  'd6/word-sorry': '7.14 · Oğlan təsadüfən qızın ayağına basır',
  'd6/word-no-problem': '7.15 · Qız gülümsəyib əlini yelləyir: eybi yox',
  'd7/word-dont-understand': '7.16 · Oğlan çaşqındır, başını qaşıyır',
  'd7/word-again': '7.17 · Qız əlini qulağına tutub “bir də” istəyir',
  'd7/word-slowly': '7.18 · Oğlan əli ilə “yavaş” işarəsi edir',
  'd8/party-talk': '7.19 · Ziyafət: qız və oğlan söhbət edir',
  // Bölmə 3 (rule 19, 15 Nov 2026): a few shared scenes reused across lessons, and mascot poses for the Yeni söz cards.
  'mascot/wave': 'M.1 · Maskot əl yelləyir',
  'mascot/point': 'M.2 · Maskot bir şeyi göstərir',
  'mascot/think': 'M.3 · Maskot düşünür, əli çənəsində',
  'mascot/globe': 'M.4 · Maskot kiçik qlobus tutub',
  'mascot/ask': 'M.5 · Maskot soruşur, əlini açıb',
  'mascot/happy': 'M.6 · Maskot sevinir, baş barmaq',
  // Bölmə 2 söz kartları (3 Dec 2026, audit): şəkil hələ yoxdur; işarədə id yox, bu qeyd görünsün.
  'u2/word-zero-one': '2.1 · Yeni söz: zero, one — liftin 0 və 1 düymələri',
  'u2/word-two-three': '2.2 · Yeni söz: two, three — liftin 2 və 3 düymələri',
  'u2/word-four-five': '2.3 · Yeni söz: four, five — liftin 4 və 5 düymələri',
  'u2/word-six-seven': '2.4 · Yeni söz: six, seven — iki taksi nömrə lövhəsi (6 və 7)',
  'u2/word-eight-nine': '2.5 · Yeni söz: eight, nine — otaq qapılarında 8 və 9',
  'u2/word-ten': '2.6 · Yeni söz: ten — otel otağının qapısında 10',
  'u2/word-its-number': '2.7 · Yeni söz: It’s zero five zero — qız telefon nömrəsini deyir, ekranda rəqəmlər',
  'u2/word-oh': '2.8 · Yeni söz: oh — telefon ekranında 0 rəqəmi',
  'u2/word-is-that-right': '2.9 · Yeni söz: Is that right? — oğlan yazdığı nömrəni qıza göstərib soruşur',
  'u2/word-thats-right': '2.10 · Yeni söz: Yes, that’s right. — qız başını tərpədib təsdiqləyir',
  'u2/word-letters-easy': '2.11 · Yeni söz: F, L, M, N, S, X — taxta hərf kubikləri (yazısız; hərfləri tətbiq üstünə yazır)',
  'u2/word-letters-ei': '2.12 · Yeni söz: E, I — iki hərf kubiki (yazısız)',
  'u2/word-letters-yz': '2.13 · Yeni söz: Y, Z — iki hərf kubiki (yazısız)',
  'u2/word-how-spell': '2.14 · Yeni söz: How do you spell it? — otel resepsiyası: işçi forma üzərində soruşur',
  'u2/word-its-baku': '2.15 · Yeni söz: It’s B-A-K-U. — oğlan hərfləri barmaqla sayır',
  'u2/word-can-spell': '2.16 · Yeni söz: Can you spell it, please? — hava limanı qeydiyyatı: işçi nəzakətlə soruşur',
  'u2/word-dot': '2.17 · Yeni söz: dot — e-poçt ünvanındakı nöqtə (ekran yazısız)',
  'u2/word-eleven': '2.18 · Yeni söz: eleven — 11 nömrəli oyunçu forması',
  'u2/word-twelve': '2.19 · Yeni söz: twelve — saat 12-ni göstərir',
  'u2/word-teen': '2.20 · Yeni söz: thirteen – nineteen — ad günü tortunda yaş şamları (13–19)',
  'u2/word-twenty': '2.21 · Yeni söz: twenty — 20 rəqəmli ad günü şarı',
  'u2/word-ty': '2.22 · Yeni söz: thirty, forty, fifty, sixty — dörd ad günü şarı (30, 40, 50, 60)',
  'u2/word-twenty-five': '2.23 · Yeni söz: twenty-five — 25 rəqəmli ad günü tortu',
  'u3/club': '3.1 · Dil klubu: qız, oğlan və bir neçə xarici gənc masa ətrafında tanış olur',
  'u3/airport': '3.2 · Hava limanı: uçuş tablosu qarşısında qız və oğlan çamadanla',
  'u3/passport': '3.3 · Pasport nəzarəti: oğlan pasportunu pəncərəyə uzadır',
  'u3/hostel': '3.4 · Hostel resepsiyası: qız qeydiyyat vərəqi doldurur',
  'u3/hostel-kitchen': '3.5 · Hostelin mətbəxi: oğlan xarici gənclə çay içir',
  'u3/videocall': '3.6 · Video zəng: qız noutbukda ekrandakı dostlarını göstərir',
  'u3/train': '3.7 · Qatar vaqonu: oğlan yanındakı sərnişinlə danışır',
  'u3/cafe': '3.8 · Kafe: qız və xarici tanış masada söhbət edir',
  'u3/map-class': '3.9 · Kurs sinfi: divarda sadə dünya xəritəsi, oğlan bir ölkəni göstərir',
  'u3/exchange': '3.10 · Dil mübadiləsi masası: üzərində kiçik kartlar, qız və xarici gənc',
  'u3/party': '3.11 · Dil klubunun ziyafəti: hamı ayaq üstə söhbət edir',
  'u4/family-dinner': '4.1 · Ailə yeməyi: uzun masa ətrafında ana, ata, nənə, baba və uşaqlar',
  'u4/videocall': '4.2 · Video zəng: qız noutbukda amerikalı dostu ilə ailə şəkillərinə baxır',
};

export function sceneImage(ids?: string[]): number | undefined {
  for (const id of ids ?? []) if (SCENE_IMAGES[id] !== undefined) return SCENE_IMAGES[id];
  return undefined;
}

/** The pictures that are still missing, for the temporary markers. */
export function missingScenes(ids?: string[]): string[] {
  if (!SHOW_IMAGE_SLOTS || !ids?.length || sceneImage(ids) !== undefined) return [];
  return ids.map(id => SCENE_NOTES[id] ?? id);
}
