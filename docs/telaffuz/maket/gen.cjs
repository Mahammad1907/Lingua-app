// Builds the before/after mockup page. Tokens from src/components/design/theme.ts and TaskScreens.tsx styles.
const fs=require('fs');const F='../../../assets/fonts/';
const T={ink:'#1C1A2E',inkSoft:'#6B6F82',purple:'#5B21B6',purpleSoft:'#EDE9FE',orangeText:'#A84A08',border:'#E2E4EC',bg:'#F6F7FB',spTint:'#FFF1E6'};
// BEFORE: exact current rendering: whole reading Nunito-ExtraBold 17 purple, **x** orange extrabold.
const before=r=>r?r.split(/(\*\*[^*]+\*\*)/).map(p=>p.startsWith('**')?`<span style="color:${T.orangeText}">${p.slice(2,-2)}</span>`:p).join(''):'<span style="color:#b00;font-family:NR">(oxunuş yoxdur)</span>';
// AFTER: base Nunito-SemiBold; CAPS syllable → ExtraBold (stress = case + weight, colour not needed); {x} = special sound → orange on a light pill.
const after=r=>r.split(/(\{[^}]+\}|[A-ZÇƏĞIİÖŞÜ]{2,}|\b[A-ZÇƏĞIİÖŞÜ]\b)/).map(p=>{
  if(p.startsWith('{'))return `<span class="sp">${p.slice(1,-1)}</span>`;
  if(/^[A-ZÇƏĞIİÖŞÜ]+$/.test(p)&&p.length>1)return `<b>${p}</b>`;return p;}).join('').replace(/<\/span>([A-ZÇƏĞIİÖŞÜ]+)/g,'</span><b>$1</b>');
const W=[
 ['favorite','“feyvərit” (izahda) · **fey**vərit (cümlədə)','FEY-və-rit','alt.: FEYV-rit','sevimli'],
 ['thanks','**th**ənks','{th}ənks','—','sağ ol'],
 ['water','uotır','{W}O-dər','alt.: {W}A-dər · {W}O-tər','su'],
 ['bananas','bıne-nız','bə-NƏ-nəz','—','bananlar'],
 ['coffee','kofi','KO-fi','alt.: KA-fi','qəhvə'],
 ['thirteen','**th**ırtin','{th}ər-TİİN','—','on üç'],
 ['brother','bra**th**ər','BRA-{dh}ər','—','qardaş'],
 ['umbrella','','am-BRE-lə','—','çətir'],
 ['chocolate','çoklıt','ÇOK-lət','alt.: ÇO-kə-lət','şokolad'],
 ['sugar','şuqır','ŞU-qər','—','şəkər'],
];
const S=[
 ['Nice to meet you.','meet','nays tu mit yu','nays tə MİİT yuu'],
 ['What\'s your name?','name','uats yor neym?','{w}ats yər NEYM?'],
 ['They\'re in your bag.','bag','**th**er in yor BEQ','{dh}er in yər BƏQ'],
 ['It\'s an umbrella.','umbrella','its ə-nam-BRE-lə','its ən‿am-BRE-lə'],
 ['My favorite drink is tea.','tea','may feyvərit drink iz ti','may feyvrit drink iz Tİİ'],
];
const phrase=(t,st,u)=>t.replace(new RegExp('\\b'+st+'\\b'),`<span style="color:${T.orangeText}${u?';text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px':''}">${st}</span>`);
const css=`@font-face{font-family:NR;src:url(${F}Nunito-Regular.ttf)}@font-face{font-family:NS;src:url(${F}Nunito-SemiBold.ttf)}@font-face{font-family:NB;src:url(${F}Nunito-Bold.ttf)}@font-face{font-family:NX;src:url(${F}Nunito-ExtraBold.ttf)}
body{margin:0;background:${T.bg};font-family:NS;color:${T.ink}}h1{font-family:NX;font-size:22px;margin:16px}h2{font-family:NX;font-size:16px;margin:18px 16px 6px;color:${T.inkSoft};letter-spacing:1px}
.row{display:flex;gap:14px;margin:0 16px 12px;align-items:stretch}.col{flex:1;min-width:0}.lab{font-family:NX;font-size:12px;letter-spacing:1px;color:#64748B;margin:0 0 4px 4px}
.card{background:#fff;border-radius:24px;padding:16px 10px;text-align:center;box-shadow:0 2px 8px rgba(28,26,46,.06);height:calc(100% - 20px);box-sizing:border-box}
.w{font-family:NX;font-size:30px;line-height:36px}.p{font-family:NX;font-size:26px;line-height:34px}
.rb{font-family:NX;font-size:17px;color:${T.purple};margin-top:6px}
.ra{font-family:NS;font-size:17px;color:${T.purple};margin-top:6px;letter-spacing:.2px}.ra b{font-family:NX;font-weight:normal;letter-spacing:.6px}
.sp{color:${T.orangeText};font-family:NX;background:${T.spTint};border-radius:3px;box-shadow:inset 0 -2px 0 ${T.orangeText}}
.alt{font-family:NS;font-size:13px;color:${T.inkSoft};margin-top:4px}.az{font-family:NS;font-size:13px;color:${T.inkSoft};margin-top:2px}
.key{margin:6px 16px 14px;background:#fff;border-radius:16px;padding:12px 14px;font-size:14px;line-height:21px;border:1px solid ${T.border}}`;
let h=`<!doctype html><meta charset=utf-8><style>${css}</style><h1>Tələffüz oxunuşu — indi / təklif</h1>
<div class=key><b style="font-family:NX">Təklif olunan qayda:</b> vurğulu heca <span class=ra style="margin:0"><b>BÖYÜK + QALIN</b></span> (rəngsiz də seçilir) · hecalar defislə · Azərbaycan dilində olmayan səs <span class=sp>th</span> <span class=sp>dh</span> <span class=sp>w</span> <span class=sp>ng</span> narıncı + fon (rəngsiz də seçilir) · təkhecalı sözdə vurğu yazılmır · cümlədə yalnız əsas vurğu, zəif formalarla (tə, yər, ən) · ‿ = sözlər birləşir.</div>
<h2>10 SÖZ — “YENİ SÖZ” KARTI</h2>`;
for(const [w,b,a,alt,az] of W) h+=`<div class=row><div class=col><div class=lab>İNDİ</div><div class=card><div class=w>${w}</div><div class=rb>${before(b)}</div></div></div><div class=col><div class=lab>TƏKLİF</div><div class=card><div class=w>${w}</div><div class=ra>${after(a)}</div>${alt!=='—'?`<div class=alt>${after(alt)}</div>`:''}</div></div></div>`;
h+=`<h2>5 CÜMLƏ — “DİNLƏ VƏ TƏKRARLA”</h2>`;
for(const [t,st,b,a] of S) h+=`<div class=row><div class=col><div class=lab>İNDİ</div><div class=card><div class=p>${phrase(t,st)}</div><div class=rb>${before(b)}</div></div></div><div class=col><div class=lab>TƏKLİF</div><div class=card><div class=p>${phrase(t,st,1)}</div><div class=ra>${after(a)}</div></div></div></div>`;
fs.writeFileSync(__dirname+'/maket.html',h);
// phone-size page: after only, single column, real widths
let m=`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><style>${css} .card{height:auto;margin:0 16px 10px}</style>`;
for(const [w,,a,alt] of W) m+=`<div class=card><div class=w>${w}</div><div class=ra>${after(a)}</div>${alt!=='—'?`<div class=alt>${after(alt)}</div>`:''}</div>`;
for(const [t,st,,a] of S) m+=`<div class=card><div class=p>${phrase(t,st,1)}</div><div class=ra>${after(a)}</div></div>`;
fs.writeFileSync(__dirname+'/phone.html',m);
