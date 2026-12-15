// Generates S2.html (Soruş və et) — static, self-contained mockup page. Only external: Google Fonts Nunito.
const fs = require('fs');
const OUT = process.argv[2];

// ---------- icons (paths copied from src/components/design/Icons.tsx) ----------
const IC = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  dots: null,
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z"/><path d="M12 0.5v0M3 5l1 1M21 5l-1 1"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M8.5 21h7"/>',
  micOff: '<path d="M15 9.5V6a3 3 0 00-5.6-1.5M9 9v2a3 3 0 004.6 2.5M5.5 11a6.5 6.5 0 0010.6 5M18.5 11c0 .8-.1 1.5-.4 2.2M12 17.5V21M8.5 21h7M4 4l16 16"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  sparkle: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 15.5h5M10 9h2"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
  retry: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  turtle: '<path d="M4 14c0-4 3.6-7 8-7s8 3 8 7H4z"/><path d="M8 9.5l2 4.5M16 9.5l-2 4.5M12 7v7"/><path d="M20 13.5c1.2 0 2-.8 2-2s-1-1.8-2-1.5"/><path d="M6.5 14v2.5M17.5 14v2.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 017 0v3"/>', // not in Icons.tsx (approximate)
};
function icon(name, size = 22, color = '#5B21B6', stroke = 2) {
  if (name === 'dots') return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.8" fill="${color}"/><circle cx="12" cy="12" r="1.8" fill="${color}"/><circle cx="12" cy="19" r="1.8" fill="${color}"/></svg>`;
  if (name === 'play') return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="${color}"/></svg>`;
  if (name === 'bang') return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="M12 6v8" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"/><circle cx="12" cy="18" r="1.4" fill="${color}"/></svg>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${IC[name]}</svg>`;
}

// ---------- illustrations (cups from the approved G1 mockup) ----------
const cupBody = (fill) => `<path d="M14 14h30v14a12 12 0 01-12 12h-6a12 12 0 01-12-12z" fill="#fff" stroke="#3B2F2F" stroke-width="2"/><path d="M16 18h26v9a10 10 0 01-10 10h-6a10 10 0 01-10-10z" fill="${fill}"/><path d="M44 18h3a5 5 0 010 10h-3" fill="none" stroke="#3B2F2F" stroke-width="2"/>`;
const steam = `<path d="M24 6c0 3 3 3 3 6M32 6c0 3 3 3 3 6" stroke="#A3A8B8" stroke-width="2" fill="none" stroke-linecap="round"/>`;
const ART = {
  milk: (w = 64) => `<svg viewBox="0 0 64 48" width="${w}" height="${w * .75}">${cupBody('#C9A27E')}<path d="M52 10h8v20a3 3 0 01-3 3h-2a3 3 0 01-3-3z" fill="#F8FAFC" stroke="#3B2F2F" stroke-width="2"/><path d="M52 16h8" stroke="#CBD5E1" stroke-width="2"/></svg>`,
  black: (w = 64) => `<svg viewBox="0 0 64 48" width="${w}" height="${w * .75}">${cupBody('#5B3A29')}${steam}</svg>`,
  sugar: (w = 64) => `<svg viewBox="0 0 64 48" width="${w}" height="${w * .75}">${cupBody('#5B3A29')}<rect x="51" y="29" width="9" height="9" rx="1.5" fill="#fff" stroke="#3B2F2F" stroke-width="1.8"/><rect x="53" y="19" width="9" height="9" rx="1.5" fill="#fff" stroke="#3B2F2F" stroke-width="1.8"/></svg>`,
};

// ---------- avatars (named = initial in the app's portrait ring colours; stranger = the app's neutral person mark) ----------
function av(who, size = 30) {
  if (who === 'S') return `<span class="av" style="width:${size}px;height:${size}px;background:#EDE9FE;align-items:flex-end"><svg width="${size * .7}" height="${size * .7}" viewBox="0 0 40 40"><circle cx="20" cy="15" r="8" fill="#B9A9E8"/><path d="M5 40c1-9 7-14 15-14s14 5 15 14z" fill="#B9A9E8"/></svg></span>`;
  const m = { F: ['T', '#14B8A6', '#0F766E'], G: ['İ', '#5B21B6', '#5B21B6'] }[who];
  return `<span class="av" style="width:${size}px;height:${size}px;border:2px solid ${m[1]};background:#FFF1DA;color:${m[2]};font-size:${Math.round(size * .46)}px">${m[0]}</span>`;
}

// ---------- shell parts ----------
const header = (p) => `<div class="hdr"><span class="round">${icon('back', 20, '#1C1A2E', 2.4)}</span><span class="track"><span class="fill" style="width:${p}%"></span></span><span class="dots">${icon('dots', 22, '#6B6F82')}</span></div>`;
const chip = (label) => `<div class="kind">${icon('mic', 16, '#5B21B6')}<span>${label}</span></div>`;
const helpBtn = `<span class="cap soft"><span class="capi">${icon('bulb', 17, '#5B21B6')}</span>Kömək</span>`;
const chipRow = (label = 'DƏRS 2 · DANIŞIQ', help = true) => help ? `<div class="chipRow">${chip(label)}${helpBtn}</div>` : `<div class="chipRow solo">${chip(label)}</div>`;
const situation = (l1, l2) => `<div class="sit"><span class="sicon">${icon('doc', 18, '#5B21B6')}</span><div class="stx"><div class="st1">${l1}</div><div class="st2">${l2}</div></div></div>`;
const wave = (n = 9, h = [8, 14, 10, 18, 9, 15, 7, 12, 9]) => `<span class="wave">${h.slice(0, n).map(x => `<i style="height:${x}px"></i>`).join('')}</span>`;
const skeleton = (who, name) => `<div class="inRow">${av(who, 34)}<div><div class="who">${name}</div><div class="skel"><i style="width:86px"></i><i style="width:48px"></i></div></div></div>`;
function partnerCard(who, name) {
  return `<div class="pcard">${av(who, 48)}<div class="pmeta"><div class="pline"><span class="pname">${name}</span><span class="hidtag">${icon('lock', 13, '#6B6F82')}Cavab gizlidir</span></div><div class="skel line"><i style="width:92px"></i><i style="width:44px"></i></div></div></div>`;
}
const pick = (art, label, cls = '') => `<div class="pick ${cls}">${cls.includes('locked') ? `<span class="lockb">${icon('lock', 14, '#6B6F82')}</span>` : ''}${art}<span>${label}</span></div>`;
const picks = (a, b) => `<div class="picks">${a}${b}</div>`;
const mic = `<div class="sp"></div><div class="micw"><div class="orb">${icon('mic', 34, '#fff', 2.2)}</div><div class="mt">Basılı saxla və danış</div><div class="ms">Buraxanda cavabın göndəriləcək.</div></div>`;
const links = `<div class="links"><span class="ghost">${icon('edit', 18, '#6B6F82')}Yazaraq cavab ver</span><span class="ghost">Keç</span></div>`;
const me = (text, tone = '') => `<div class="me ${tone}">${text}</div>`;
const meAct = (art, text) => `<div class="meAct">${art}<span>${text}</span></div>`;
const inSay = (who, name, text, play = false) => `<div class="inRow">${av(who, 34)}<div><div class="who">${name}</div><div class="inB">${play ? `<span class="pp">${icon('play', 12, '#5B21B6')}</span>` : ''}${text}</div></div></div>`;
const inAudio = (who, name, secs = '0:02', ring = false) => `<div class="inRow">${av(who, 34)}<div><div class="who">${name}</div><div class="aud${ring ? ' ring' : ''}"><span class="playb">${icon('play', 20, '#fff')}</span>${wave()}<span class="tm">${secs}</span><span class="spd">1x</span></div></div></div>`;
const conv = (inner) => `<div class="conv">${inner}</div>`;
const mainBtn = (label, tone = '') => `<div class="main ${tone}">${label}</div>`;
const sayChip = (t, lav = false) => `<span class="say${lav ? ' lav' : ''}">${icon('play', 14, '#5B21B6')}${t}</span>`;

function panel({ tone, title, short, body = '', pills = '', actions = '', button }) {
  const badge = { correct: ['#22C55E', icon('check', 20, '#fff', 3)], wrong: ['#EF4444', icon('bang', 22, '#fff', 3)], neutral: ['#9A94B3', icon('bang', 22, '#fff', 3)], listen: ['#9A94B3', icon('play', 18, '#fff')] }[tone];
  return `<div class="panel"><div class="grab"><i></i></div><div class="trow"><span class="badge" style="background:${badge[0]}">${badge[1]}</span><span class="ttl">${title}</span><span class="flag">${icon('flag', 20, '#A3A8B8')}</span></div>${short ? `<div class="short">${short}</div>` : ''}${body}${pills ? `<div class="pills">${pills}</div>` : ''}${actions ? `<div class="acts">${actions}</div>` : ''}${button}</div>`;
}
const pillCap = (label, ic, tone = 'neutral') => `<span class="pill ${tone}">${ic ? icon(ic, 17, '#5B21B6') : ''}${label}</span>`;

// ---------- frames ----------
const SIT = situation('Tessaya qəhvə verirsən.', 'Südlü, yoxsa südsüz? Soruş.');
const PICK_LOCKED = picks(pick(ART.milk(), 'Südlü qəhvə', 'locked'), pick(ART.black(), 'Südsüz qəhvə', 'locked'));
const frames = [];
const F = (id, cap, line, html) => frames.push({ id, cap, line, html });

F('S2-A', 'S2 · A — Başlanğıc', 'Sual fazası: Tessanın cavabı boz skeletdir, hərəkət kartları bağlıdır. Əsas idarə mikrofondur.',
  header(42) + chipRow() + SIT + partnerCard('F', 'Tessa') + PICK_LOCKED + mic + '<div class="sp"></div>' + links);

F('S2-B', 'S2 · B — Kömək', 'Pillə 1 İpucu (ingiliscə söz vermir), pillə 2 İlk söz. Nümunə növbəti düymədədir.',
  header(42) + chipRow() + SIT + partnerCard('F', 'Tessa') + PICK_LOCKED + mic + '<div class="sp"></div>' + links +
  `<div class="dim"></div><div class="sheet"><div class="handle"></div><div class="shTop"><span class="shIcon">${icon('bulb', 24, '#5B21B6')}</span><span class="shTitle">Kömək</span><span class="steps"><i class="on"></i><i class="on"></i><i></i></span><span class="xbtn">${icon('close', 16, '#64748B')}</span></div>
  <div class="hbody">Dərsin kartındakı çay sualını xatırla. Çayın yerinə süd.</div>
  <div class="hlab">İLK SÖZ</div><div class="hword">Do</div>
  <div class="hnote">İlk sözə baxdın — nəticə “Köməklə” qeyd olunacaq.</div>
  <div class="hnext">Nümunəni dinlə və təkrarla</div></div>`);

F('S2-C', 'S2 · C — Aktiv: dinlə və et', 'Sual düzdür, danışıq nəticəsi indi yazılır. Tessanın cavabı yalnız səsdir (mətn gizli); öyrənən qəhvəni seçir.',
  header(50) + chipRow('DƏRS 2 · DANIŞIQ', false) + SIT +
  conv(me('Do you like milk?', 'ok') + inAudio('F', 'Tessa')) +
  `<div class="ask2">Eşitdiyinə görə qəhvəni ver.</div>` +
  picks(pick(ART.milk(84), 'Südlü qəhvə', 'big'), pick(ART.black(84), 'Südsüz qəhvə', 'big sel')) + '<div class="sp"></div>' + mainBtn('Yoxla'));

F('S2-D', 'S2 · D — Düzgün nəticə', 'Südsüz qəhvə verildi: Tessanın cavabının mətni indi açılır, o “Oh, thanks!” deyir. Yaşıl panel.',
  header(58) + chipRow('DƏRS 2 · DANIŞIQ', false) +
  conv(me('Do you like milk?', 'ok') + inSay('F', 'Tessa', 'No, I don’t.', true) + meAct(ART.black(30), 'Südsüz qəhvə') + inSay('F', 'Tessa', 'Oh, thanks!', true)) +
  panel({ tone: 'correct', title: 'Əla!', short: 'Soruşdun və düz hərəkət etdin.', body: `<div class="mint"><b>TƏLƏFFÜZÜ DİNLƏ</b><div class="chips">${sayChip('Do you like milk?')}</div></div>`, button: mainBtn('Davam et', 'green') }));

F('S2-E', 'S2 · E — Hərəkətdə məşq səhvi', 'Südlü qəhvə verildi: boz neytral “Bir də dinlə”, qırmızı yoxdur, heç nə yazılmır. ▶ və sürət pulsuzdur.',
  header(58) + chipRow('DƏRS 2 · DANIŞIQ', false) +
  conv(me('Do you like milk?', 'ok') + inAudio('F', 'Tessa', '0:02', true)) +
  picks(pick(ART.milk(), 'Südlü qəhvə', 'neu'), pick(ART.black(), 'Südsüz qəhvə')) +
  panel({ tone: 'listen', title: 'Bir də dinlə', short: 'Tessanın cavabına bir də qulaq as. Səsi yavaşlatmaq da olar.', pills: pillCap('Mətni göstər', 'doc') + pillCap('Davam et'), button: mainBtn('Yenidən seç') }));

F('S2-F', 'S2 · F — Dil səhvi', '“You like milk?”: ilk cəhd Səhv yazılır. Düz cümlə ilk səhvdə verilmir, yalnız istiqamət. Tessa cavab vermir.',
  header(50) + chipRow('DƏRS 2 · DANIŞIQ', false) +
  conv(me('You like milk?', 'bad') + skeleton('F', 'Tessa')) +
  panel({ tone: 'wrong', title: 'Bir daha baxaq', short: 'Sualın əvvəlində bir söz çatmır.',
    body: `<div class="diff"><b>SƏNİN SUALIN</b><div class="one">${icon('close', 16, '#EF4444', 2.8)}<span class="struck">You like milk?</span></div></div>`,
    pills: pillCap('Qaydaya bax', 'layers') + pillCap('Mənə başa sal', 'sparkle', 'soft'), actions: pillCap('Davam et'), button: mainBtn('Yenidən cəhd et', 'red') }));

F('S2-G', 'S2 · G — Situasiyaya uyğun deyil', '“Do you like coffee?” düz sualdır, amma başqa məlumatı soruşur. Balda səhv kimidir, izah fərqlidir.',
  header(50) + chipRow('DƏRS 2 · DANIŞIQ', false) +
  conv(me('Do you like coffee?', 'bad') + skeleton('F', 'Tessa')) +
  panel({ tone: 'wrong', title: 'Bir daha baxaq', short: 'Sual düz qurulub, amma başqa şeyi soruşdun.',
    body: `<div class="diff"><b>VƏZİYYƏTƏ DİQQƏT</b><div class="one"><span class="en">Do you like <s>coffee</s>?</span></div><div class="dnote">Qəhvəni yox, südü soruş.</div></div>`,
    actions: pillCap('Davam et'), button: mainBtn('Yenidən cəhd et', 'red') }));

F('S2-H', 'S2 · H — Yoxlanmadı · Özünü dinlə', 'Səs bu cihazda yoxlanmadı: heç nə yazılmır. Öz səsin ▶ və nümunə ▶. Davam etsən Tessa yenə cavab verir (məşq).',
  header(50) + chipRow('DƏRS 2 · DANIŞIQ', false) +
  conv(`<div class="meRec">${icon('mic', 16, '#5B21B6')}${wave(7)}<span class="tm">0:02</span></div>` + skeleton('F', 'Tessa')) +
  panel({ tone: 'neutral', title: 'Yoxlanmadı', short: 'Səsin bu cihazda yoxlanmadı.',
    body: `<div class="self"><b>ÖZÜNÜ DİNLƏ</b><div class="srow"><span class="playb">${icon('play', 20, '#fff')}</span><span class="slab">Sənin səsin</span>${wave(7)}<span class="tm">0:02</span></div><div class="srow"><span class="playb soft">${icon('play', 20, '#5B21B6')}</span><span class="slab">Nümunə</span><span class="sen">Do you like milk?</span></div></div>`,
    actions: `<span class="pill soft tight">${icon('mic', 16, '#5B21B6')}Yenidən danış</span><span class="pill soft tight">${icon('edit', 16, '#5B21B6')}Yazaraq cavab ver</span>`, button: mainBtn('Yoxlanmadı ilə davam et') }));

const KB = (() => {
  const row = (keys, pad = 0) => `<div class="kr" style="padding:0 ${pad}px">${keys.split('').map(k => `<span class="k">${k}</span>`).join('')}</div>`;
  return `<div class="kb">${row('qwertyuiop')}${row('asdfghjkl', 16)}<div class="kr"><span class="k wide">⇧</span>${'zxcvbnm'.split('').map(k => `<span class="k">${k}</span>`).join('')}<span class="k wide">⌫</span></div><div class="kr"><span class="k wide2">?123</span><span class="k">,</span><span class="k space"></span><span class="k">.</span><span class="k wide2 go">↵</span></div></div>`;
})();
F('S2-I', 'S2 · I — Yazılı alternativ', 'Klaviatura açıqdır, ekran yenə 360×640-a sığır. Yazılı sual yazı bacarığı kimi qeyd olunur.',
  header(42) + chipRow() + SIT + `<div class="pmini">${skeleton('F', 'Tessa')}</div>` +
  `<div class="flab">Sənin sualın</div><div class="field">Do you like milk?<span class="caret"></span><span class="send">${icon('up', 22, '#fff', 2.4)}</span></div><div class="fnote">Yazılı cavab yazı bacarığı kimi qeyd olunur.</div>` + KB);

F('S2-J', 'S2 · J — Review versiyası', 'Adam, yer və fakt dəyişir: ofisdə İlora, şəkər. Kanon: İlora şəkəri sevmir (u6d8_c05) → “No, I don’t.”',
  header(30) + chipRow('BACARIQ YOXLAMASI · DANIŞIQ', false) + situation('Ofisdə İloraya qəhvə verirsən.', 'Şəkərli, yoxsa şəkərsiz? Soruş.') + partnerCard('G', 'İlora') +
  picks(pick(ART.sugar(), 'Şəkərli qəhvə', 'locked'), pick(ART.black(), 'Şəkərsiz qəhvə', 'locked')) + mic + '<div class="sp"></div>' + links);

F('S2-L', 'S2 · L — Şaxə: cavab “Yes”', 'Adsız qonşu: sirr toxumla seçilir (Yes / No). Bu dəfə “Yes, I do.” → düz hərəkət südlü qəhvədir. Panel kiçildilib.',
  header(58) + chipRow('DƏRS 2 · DANIŞIQ', false) +
  conv(me('Do you like milk?', 'ok') + inSay('S', 'Qonşu', 'Yes, I do.', true) + meAct(ART.milk(30), 'Südlü qəhvə') + inSay('S', 'Qonşu', 'Oh, thanks!', true)) +
  picks(pick(ART.milk(), 'Südlü qəhvə', 'okp'), pick(ART.black(), 'Südsüz qəhvə', 'dimp')) +
  `<div class="info">${icon('retry', 18, '#5B21B6')}<span>Qonşunun cavabı hər dəfə başqa ola bilər. Diqqətlə dinlə.</span></div>` + '<div class="sp"></div>' +
  `<div class="collapsed"><span class="reopen">${icon('up', 18, '#5B21B6', 2.4)}Cavaba bax</span>${mainBtn('Davam et', 'green')}</div>`);

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
F('S2-M-qeyd', 'S2 · Rejim: Soruş və qeyd et', 'B2 D2: nömrəni soruşur, cavab yalnız səsdir, rəqəm klaviaturası ilə yazır (klaviatura açıq).',
  header(64) + chipRow('DƏRS 2 · DANIŞIQ', false) +
  conv(me('What’s your phone number?', 'ok') + inAudio('S', 'Kurs yoldaşı', '0:05')) + `<div class="ask2">Eşitdiyin nömrəni yaz.</div>` +
  `<div class="kpad"><div class="disp"><span class="dlab">Telefon nömrəsi</span><span class="dval">055 281 4<span class="caret big"></span></span></div><div class="keys">${KEYS.map(k => k === '' ? '<span class="key sp0"></span>' : `<span class="key${k === '⌫' ? ' er' : ''}">${k}</span>`).join('')}</div></div>` +
  '<div class="sp"></div>' + mainBtn('Yoxla', 'off'));

// ---------- page ----------
const CSS = `
*{box-sizing:border-box}
body{margin:0;background:#E9EAF2;font-family:Nunito,sans-serif;color:#1C1A2E}
h1{font:800 22px Nunito;margin:24px 24px 4px}
p.n{margin:0 24px 14px;color:#475569;font:600 14px/20px Nunito;max-width:1150px}
.row{display:flex;gap:24px;padding:8px 24px 28px;flex-wrap:wrap;align-items:flex-start}
figure{margin:0;width:360px}
figcaption{margin:0 0 8px;min-height:58px}
figcaption b{display:block;font:800 15px Nunito;color:#1C1A2E}
figcaption span{display:block;font:600 13px/18px Nunito;color:#475569}
.phone{width:360px;height:640px;background:#F6F7FB;border-radius:28px;overflow:hidden;display:flex;flex-direction:column;gap:8px;padding:0 16px 14px;position:relative;box-shadow:0 8px 30px rgba(91,75,154,.18)}
.sp{flex:1}
/* header (parts.tsx Header) */
.hdr{display:flex;align-items:center;gap:12px;padding:8px 2px 0;flex:none}
.round{width:44px;height:44px;border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(91,75,154,.08)}
.track{flex:1;height:10px;border-radius:5px;background:#E5E7EB;overflow:hidden}
.fill{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#F97316,#EA580C)}
.dots{width:44px;height:44px;display:flex;align-items:center;justify-content:center}
/* KindChip + Kömək capsule */
.chipRow{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;flex:none}
.chipRow.solo{min-height:30px}
.kind{display:flex;gap:6px;align-items:center;background:#EDE9FE;border-radius:999px;padding:5px 12px;color:#5B21B6;font:800 14px Nunito;letter-spacing:.6px;white-space:nowrap}
.cap{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 8px;border-radius:999px;border:1px solid #E2E4EC;background:#EDE9FE;color:#5B21B6;font:600 14px Nunito;box-shadow:0 3px 10px rgba(91,75,154,.08);white-space:nowrap}
.capi{width:28px;height:28px;border-radius:14px;background:#EDE9FE;display:flex;align-items:center;justify-content:center}
/* SituationCard */
.sit{display:flex;gap:12px;align-items:flex-start;background:#fff;border-radius:18px;border:1.5px solid #DDD6FE;padding:10px 14px;flex:none}
.sicon{width:34px;height:34px;border-radius:10px;background:#F3F0FB;display:flex;align-items:center;justify-content:center;flex:none}
.stx{flex:1}.st1{font:600 17px/23px Nunito;color:#475569}.st2{font:800 17px/23px Nunito;color:#1C1A2E}
/* partner + hidden card */
.av{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;overflow:hidden;flex:none;font-family:Nunito;font-weight:900}
.pcard{background:#fff;border-radius:22px;border:1px solid #EEF0F5;box-shadow:0 3px 10px rgba(91,75,154,.08);padding:10px 12px;display:flex;align-items:center;gap:10px;flex:none}
.pmeta{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}.pline{display:flex;align-items:center;justify-content:space-between;gap:8px}.pname{font:800 18px/22px Nunito;color:#1C1A2E}
.hidtag{display:inline-flex;align-items:center;gap:4px;font:700 13px Nunito;color:#6B6F82;background:#F1F2F6;border-radius:999px;padding:4px 10px;white-space:nowrap}
.skel{display:flex;flex-direction:column;gap:7px;background:#F1F2F6;border:1.5px dashed #CBCFDC;border-radius:18px 18px 18px 6px;padding:10px 14px;align-self:flex-start}
.skel i{display:block;height:9px;border-radius:5px;background:#DCDFE7}
.skel.line{flex-direction:row;gap:8px;padding:9px 14px}
/* action cards */
.picks{display:flex;gap:10px;flex:none}
.pick{flex:1;position:relative;background:#fff;border:2px solid #E7E5F4;border-radius:18px;padding:8px 6px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;font:800 15px Nunito;color:#1C1A2E;box-shadow:0 3px 0 #E7E5F4;min-height:84px}
.pick.big{min-height:124px;justify-content:center;font-size:16px;gap:6px}
.pick.locked{opacity:.5;box-shadow:none;border-style:dashed}
.lockb{position:absolute;top:6px;right:8px}
.pick.sel{border-color:#5B21B6;box-shadow:0 3px 0 #5B21B6;background:#F5F3FF}
.pick.okp{border-color:#22C55E;box-shadow:0 3px 0 #22C55E;background:#F0FDF4}
.pick.neu{border-color:#A3A8B8;box-shadow:0 3px 0 #CBCFDC;background:#F1F2F6}
.pick.dimp{opacity:.45}
/* mic (HoldToTalk, dense orb) */
.micw{display:flex;flex-direction:column;align-items:center;padding-top:24px;flex:none}
.orb{width:80px;height:80px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#C4B5FD,#7C3AED 46%,#5B21B6 72%);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 13px rgba(196,181,253,.28),0 0 0 27px rgba(196,181,253,.16)}
.mt{font:800 20px Nunito;color:#0F172A;margin-top:28px}
.ms{font:600 16px Nunito;color:#6B6F82;margin-top:2px}
.links{display:flex;justify-content:space-between;align-items:center;flex:none}
.ghost{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;font:600 16px Nunito;color:#6B6F82}
/* conversation */
.conv{background:#fff;border-radius:22px;border:1px solid #EEF0F5;box-shadow:0 3px 10px rgba(91,75,154,.08);padding:10px 12px;display:flex;flex-direction:column;gap:6px;flex:none}
.me{align-self:flex-end;background:#5B21B6;color:#fff;border-radius:18px 18px 6px 18px;padding:7px 14px;font:700 16px/22px Nunito}
.me.ok{background:#0F6E2A}.me.bad{background:#B42318}
.meAct{align-self:flex-end;display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #CBCFDC;border-radius:18px 18px 6px 18px;padding:3px 14px 3px 8px;font:700 15px Nunito;color:#1C1A2E}
.meRec{align-self:flex-end;display:flex;align-items:center;gap:8px;background:#F5F3FF;border:1.5px solid #6D28D9;border-radius:18px 18px 6px 18px;padding:7px 14px}
.inRow{display:flex;gap:8px;align-items:flex-end}
.who{font:800 13px Nunito;color:#6B6F82;margin:0 0 2px 4px}
.inB{display:inline-flex;gap:8px;align-items:center;min-height:44px;background:#F7F6FC;border-radius:18px 18px 18px 6px;padding:6px 14px 6px 8px;font:700 16px/22px Nunito;color:#1C1A2E}
.pp{width:30px;height:30px;border-radius:15px;background:#EDE9FE;display:inline-flex;align-items:center;justify-content:center;padding-left:2px}
.aud{display:inline-flex;align-items:center;gap:8px;background:#F7F6FC;border-radius:18px 18px 18px 6px;padding:4px 4px 4px 4px}
.aud.ring{box-shadow:0 0 0 3px #C4B5FD}
.playb{width:44px;height:44px;border-radius:22px;background:#5B21B6;display:inline-flex;align-items:center;justify-content:center;padding-left:3px;flex:none}
.playb.soft{background:#EDE9FE}
.wave{display:inline-flex;gap:3px;align-items:center}.wave i{display:block;width:3px;border-radius:2px;background:#A78BFA}
.tm{font:700 13px Nunito;color:#6B6F82}
.spd{min-width:54px;height:44px;border-radius:999px;background:#EDE9FE;color:#5B21B6;font:800 16px Nunito;display:inline-flex;align-items:center;justify-content:center}
.ask2{font:700 16px Nunito;color:#334155;text-align:center;flex:none}
/* buttons */
.main{min-height:56px;border-radius:999px;display:flex;align-items:center;justify-content:center;color:#fff;font:700 20px Nunito;background:linear-gradient(135deg,#F97316,#EA580C);box-shadow:0 6px 14px rgba(234,88,12,.28);flex:none}
.main.green{background:linear-gradient(135deg,#16A34A,#15803D);box-shadow:0 6px 14px rgba(22,154,58,.28)}
.main.red{background:linear-gradient(135deg,#EF4444,#DC2626);box-shadow:0 6px 14px rgba(220,38,38,.28)}
.main.off{background:#E5E4F0;color:#9A94B3;box-shadow:none}
/* ResultPanel (LessonSheets.tsx) */
.panel{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:0 22px 18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 -4px 18px rgba(15,23,42,.12)}
.grab{align-self:center;padding:6px 20px 0}.grab i{display:block;width:40px;height:5px;border-radius:3px;background:#D9DCE5}
.trow{display:flex;align-items:center;gap:10px}
.badge{width:38px;height:38px;border-radius:19px;display:flex;align-items:center;justify-content:center;flex:none}
.ttl{font:800 26px Nunito;color:#0F172A}
.flag{margin-left:auto;width:44px;height:44px;display:flex;align-items:center;justify-content:center}
.short{font:600 17px/24px Nunito;color:#475569}
.mint{background:#ECFDF5;border:1px solid #A7F3D0;border-radius:18px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}
.mint b{font:800 13px Nunito;letter-spacing:.8px;color:#0F6E2A}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.say{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:999px;background:#fff;box-shadow:0 3px 10px rgba(91,75,154,.1);font:800 17px Nunito;color:#0F172A}
.say.lav{background:#EDE9FE;box-shadow:none}
.diff{background:#FFF9F9;border:1px solid #FDE2E4;border-radius:18px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.diff b{font:800 13px Nunito;letter-spacing:.8px;color:#B42318}
.one{display:flex;align-items:center;gap:8px}
.struck{font:600 16px Nunito;color:#E57373;text-decoration:line-through}
.en{font:800 17px Nunito;color:#0F172A}.en s{color:#B42318;text-decoration-thickness:2px}
.dnote{font:600 14px/20px Nunito;color:#475569}
.pills,.acts{display:flex;gap:10px}
.acts{justify-content:center}
.pill{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border-radius:999px;font:600 14px Nunito;color:#5B21B6;white-space:nowrap}
.acts .pill{flex:none;padding:0 18px}
.pill.neutral{background:#F8F7FC;border:1px solid #E6E3F0}
.pill.soft{background:#EDE9FE;border:1px solid #E2E4EC}
.acts .pill.tight{padding:0 12px;gap:6px}
.self{background:#F7F6FC;border:1px solid #EEF0F5;border-radius:18px;padding:12px 12px;display:flex;flex-direction:column;gap:8px}
.self b{font:800 13px Nunito;letter-spacing:.8px;color:#6B6F82}
.srow{display:flex;align-items:center;gap:10px}
.slab{font:700 15px Nunito;color:#1C1A2E;white-space:nowrap}
.sen{font:800 16px Nunito;color:#5B21B6;white-space:nowrap}
.collapsed{display:flex;flex-direction:column;gap:10px;flex:none}
.reopen{align-self:center;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px;border-radius:999px;background:#EDE9FE;font:700 15px Nunito;color:#5B21B6}
.info{display:flex;gap:8px;align-items:flex-start;background:#fff;border:1px solid #E2E4EC;border-radius:14px;padding:9px 12px;font:600 14px/19px Nunito;color:#475569;flex:none}
.info svg{flex:none;margin-top:1px}
/* Kömək sheet */
.dim{position:absolute;inset:0;background:rgba(15,23,42,.25)}
.sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:10px 20px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 3px 10px rgba(91,75,154,.08)}
.handle{align-self:center;width:40px;height:5px;border-radius:3px;background:#E2E8F0}
.shTop{display:flex;align-items:center;gap:10px}
.shIcon{width:44px;height:44px;border-radius:22px;background:#EDE9FE;display:flex;align-items:center;justify-content:center}
.shTitle{font:800 22px Nunito;color:#0F172A}
.steps{margin-left:auto;display:flex;gap:6px}.steps i{display:block;width:22px;height:6px;border-radius:3px;background:#E5E7EB}.steps i.on{background:#5B21B6}
.xbtn{width:44px;height:44px;border-radius:22px;background:#F1F5F9;display:flex;align-items:center;justify-content:center}
.hbody{font:400 16px/23px Nunito;color:#1C1A2E}
.hlab{font:800 13px Nunito;letter-spacing:.8px;color:#6B6F82;margin-top:2px}
.hword{align-self:flex-start;border:1.5px dashed #5B21B6;background:#F7F5FF;border-radius:16px;padding:8px 18px;font:800 20px Nunito;color:#0F172A}
.hnote{font:600 14px/20px Nunito;color:#475569}
.hnext{border:2px solid #5B21B6;background:#F7F5FF;border-radius:16px;min-height:52px;display:flex;align-items:center;padding:0 18px;font:700 17px Nunito;color:#0F172A}
/* written alternative */
.pmini{flex:none;padding:0 2px}
.flab{font:700 14px Nunito;color:#6B45C8;margin-bottom:-4px;flex:none}
.field{position:relative;min-height:60px;border-radius:18px;border:2px solid #5B21B6;background:#fff;padding:0 64px 0 18px;display:flex;align-items:center;font:600 20px Nunito;color:#1C1A2E;box-shadow:0 0 10px rgba(124,58,237,.22);flex:none}
.caret{display:inline-block;width:2px;height:24px;background:#5B21B6;margin-left:2px}
.caret.big{height:30px;vertical-align:-4px}
.send{position:absolute;right:8px;top:6px;width:44px;height:44px;border-radius:22px;background:#5B21B6;display:flex;align-items:center;justify-content:center}
.fnote{font:600 14px/19px Nunito;color:#475569;flex:none}
.kb{position:absolute;left:0;right:0;bottom:0;height:212px;background:#E3E6EC;padding:8px 4px 10px;display:flex;flex-direction:column;gap:8px}
.kr{display:flex;gap:4px;justify-content:center}
.k{flex:1;height:40px;border-radius:6px;background:#fff;box-shadow:0 1px 0 #B9BEC8;display:flex;align-items:center;justify-content:center;font:600 18px Nunito;color:#1C1A2E}
.k.wide{flex:1.5;background:#CDD2DA}.k.wide2{flex:1.6;background:#CDD2DA;font-size:14px}.k.space{flex:5}.k.go{background:#5B21B6;color:#fff}
/* phone keypad (TaskScreens.tsx PhoneKeypad) */
.kpad{display:flex;flex-direction:column;align-items:center;gap:8px;flex:none}
.disp{align-self:stretch;border-radius:20px;border:2px solid #5B21B6;background:#fff;padding:4px 18px;display:flex;flex-direction:column}
.dlab{font:700 14px Nunito;color:#6B45C8}
.dval{font:800 28px/34px Nunito;letter-spacing:2px;color:#1C1A2E}
.keys{width:264px;display:flex;flex-wrap:wrap;justify-content:space-between;row-gap:6px}
.key{width:80px;height:44px;border-radius:22px;background:#fff;border:1.5px solid #E2E4EC;display:flex;align-items:center;justify-content:center;font:800 24px Nunito;color:#1C1A2E}
.key.er{background:#EDE9FE;border-color:#EDE9FE;color:#5B21B6;font-size:20px}
.key.sp0{background:transparent;border:0}
`;

const html = `<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BilTalk — S2 Soruş və et (maket V2)</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet"><style>${CSS}</style></head><body>
<h1>S2 — Soruş və et · maket (pilot u6d2_c07, B6 Dərs 2)</h1>
<p class="n">Öyrənən soruşur, cavabı yalnız səslə eşidir (mətn gizli) və eşitdiyinə görə qəhvəni verir. Danışıq nəticəsi sual anında yazılır, hərəkət addımı yazılmır. Maketdir — telefonda yoxlanmayıb.</p>
<div class="row">
${frames.map(f => `<figure><figcaption><b>${f.cap}</b><span>${f.line}</span></figcaption><div class="phone" data-frame="${f.id}">${f.html}</div></figure>`).join('\n')}
</div></body></html>`;
fs.writeFileSync(OUT, html);
console.log('wrote', OUT, frames.length, 'frames');
