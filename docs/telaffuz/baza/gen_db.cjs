// Draft readings per docs/telaffuz/STANDART_EN.md from CMUdict phones (+ lesson IPA). Output: draft en.json + review sheet.
const fs=require('fs');const D=__dirname;
const targets=require(D+'/targets.json');
const cmu=Object.create(null);for(const l of fs.readFileSync(D+'/cmudict.dict','utf8').split('\n')){const m=l.match(/^(\S+?)(\(\d\))? (.+?)(\s#.*)?$/);if(m)(cmu[m[1]]??=[]).push(m[3].trim().split(' '));}
const VOW=/^(AA|AE|AH|AX|AQ|AO|AW|AY|EH|ER|EY|IH|IY|OW|OY|UH|UW)\d$/;
const ONS=new Set(['P R','B R','T R','D R','K R','G R','F R','TH R','SH R','P L','B L','K L','G L','F L','S L','T W','D W','K W','G W','TH W','P Y','B Y','K Y','F Y','M Y','HH Y','V Y']); // s+stop stays in the coda inside a word: siks-TİİN, MİS-tər
const C={B:'b',CH:'ç',D:'d',DH:'**dh**',F:'f',G:'q',HH:'h',JH:'c',K:'k',L:'l',M:'m',N:'n',P:'p',R:'r',S:'s',SH:'ş',T:'t',TH:'**th**',V:'v',W:'**w**',Y:'y',Z:'z',ZH:'j'};
const V=(p,s,last)=>({AQ:'ə',AX:'a',AA:'a',AE:'ə',AH:s==='0'?'ə':'a',AO:'o',AW:'au',AY:'ay',EH:'e',ER:'ər',EY:'ey',IH:'i',IY:(s==='1'||(s==='2'&&!last)?'ii':'i'),OW:'ou',OY:'oy',UH:'u',UW:'uu'})[p];
const upAz=s=>s.replace(/i/g,'İ').toUpperCase().replace(/\*\*([A-ZİÇƏŞÖÜĞ]+)\*\*/g,'**$1**');
let NOFLAP=false;
function word(ph,ipa){
  ph=restress(ph,ipa); // ph: array of ARPAbet phones → syllabified reading with caps on primary stress
  const idx=ph.map((p,i)=>VOW.test(p)?i:-1).filter(i=>i>=0);
  if(!idx.length)return {r:ph.map(p=>C[p]||'?').join(''),n:0};
  // phone renderings with flap + ŋ rules
  const out=ph.map((p,i)=>{if(/^IY/.test(p)&&ph[i+1]==='R')return 'i';if(VOW.test(p))return V(p.slice(0,-1),p.slice(-1),i===idx[idx.length-1]&&i>=ph.length-2);
    if(p==='NG')return /^(K|G)$/.test(ph[i+1]||'')?'n':'**ng**';
    if(!NOFLAP&&p==='T'&&i>0&&(VOW.test(ph[i-1])&&/[12]$/.test(ph[i-1])||ph[i-1]==='R'&&i>1&&VOW.test(ph[i-2])&&/[12]$/.test(ph[i-2]))&&VOW.test(ph[i+1]||'')&&/0$/.test(ph[i+1]))return 'd';
    return C[p];});
  // syllable boundaries: between nuclei, maximal legal onset
  const bounds=[];for(let k=0;k<idx.length-1;k++){const a=idx[k],b=idx[k+1];const cl=ph.slice(a+1,b);let take=0;
    for(let t=Math.min(3,cl.length);t>=1;t--){const on=cl.slice(cl.length-t).join(' ');if(t===1?cl[cl.length-1]!=='NG':ONS.has(on)){take=t;break;}}
    bounds.push(b-take);}
  // ER followed directly by a vowel: ə + r to next syllable
  const syl=[];let start=0;[...bounds,ph.length].forEach((end,k)=>{syl.push({from:start,to:end,stress:ph[idx[k]].slice(-1)});start=end;});
  let parts=syl.map(s=>out.slice(s.from,s.to).join(''));
  for(let k=0;k<syl.length-1;k++){const nIdx=idx[k];if(ph[nIdx].startsWith('ER')&&syl[k].to===nIdx+1&&syl[k+1].from===idx[k+1]&&parts[k].endsWith('ər')){parts[k]=parts[k].slice(0,-1);parts[k+1]='r'+parts[k+1];}}
  if(idx.length>1)parts=parts.map((p,k)=>syl[k].stress==='1'?upAz(p):p);
  return {r:parts.join('-'),n:idx.length};
}
const OVR={umbrella:'am-BRE-lə',chocolate:'ÇOK-lət',really:'Rİ-li',understand:'an-dər-STƏND',guliyev:'quliyev',hasanova:'hasanova'};
const IPA_FIX={number:'/ˈnʌmbɚ/',really:'/ˈrɪli/',to:'/tu/',a:'/ə/',an:'/æn/',the:'/ðə/',can:'/kæn/',and:'/ænd/',of:'/ʌv/',for:'/fɔr/',your:'/jʊr/',at:'/æt/',are:'/ɑr/',from:'/frʌm/',have:'/hæv/',do:'/du/',you:'/ju/'};
const LET={a:'ey',b:'bii',c:'sii',d:'dii',e:'ii',f:'ef',g:'cii',h:'eyç',i:'ay',j:'cey',k:'key',l:'el',m:'em',n:'en',o:'ou',p:'pii',q:'kyuu',r:'ar',s:'es',t:'tii',u:'yuu',v:'vii',w:'DA-bəl-yuu',x:'eks',y:'**w**ay',z:'zii'};
const IN_PHRASE={favorite:'feyvrit'};
const MANUAL_PHRASE={"it's {ne b}'s":'its lamirz',"it's an umbrella":'its ən‿am-BRE-lə',"where are you":'**w**er AR yuu',"and you":'ənd YUU',
 "i'm fine thanks and you":'aym FAYN, **th**ənks, ənd YUU',"i speak azerbaijani and a little english":'ay spiik ə-zər-bay-CA-ni ənd ə lidəl İN-qliş',
 "i'm from istanbul but i live in baku":'aym frəm is-tan-BUUL, bat ay liv in ba-KUU',"tea or coffee":'Tİİ ər KO-fi',"how do you spell it":'hau də yə SPEL it',
 "the usa":'**dh**ə yuu-es-EY',"i'm from the usa":'aym frəm **dh**ə yuu-es-EY',"mr guliyev":'mistər quliyev',"ms hasanova":'miz hasanova',
 "three please":'**TH**Rİİ, pliiz',"no thanks":'nou, **TH**ƏNKS',"thirteen – nineteen":'**th**ər-TİİN – nayn-TİİN',
 // one nuclear stress only: with two (ə-zər-bay-CA-ni … İN-qliş) the line wrapped and the card scrolled at 360×640 (fit CI, 18 Dec 2026); unstressed little = lidl (Oxford NAmE /ˈlɪt̮l/, syllabic l)
 "i speak azerbaijani and a little english":'ay spiik əzərbaycani ənd ə lidl İN-qliş'};
// Names whose stress waits for the owner (Lamir, Quliyev, Həsənova): shown without a stress mark, status manual.
const OWNER_WAIT=new Set(["it's {ne b}'s","mr guliyev","ms hasanova"]);
const STRESS_OVR={"i speak azerbaijani and a little english":'English',"i'm from istanbul but i live in baku":'Baku'};
const NUC_OVR={"she's an engineer":'engineer'};
function ipaPhones(ipa){ // lesson IPA → ARPAbet-like phones with stress digits; null if a symbol is unknown
  let s=ipa.replace(/[\/\s.]/g,'').replace(/ː/g,'').replace(/ɜr|ɝ/g,'Ɐ').replace(/ər|ɚ/g,'Ʌ').replace(/g/g,'ɡ');
  const T=[['tʃ','CH'],['dʒ','JH'],['aɪ','AY'],['aʊ','AW'],['ɔɪ','OY'],['eɪ','EY'],['oʊ','OW'],['Ɐ','ER*'],['Ʌ','ER?'],['i','IY'],['ɪ','IH'],['ɛ','EH'],['e','EH'],['æ','AE'],['ɑ','AA'],['ɒ','AA'],['ɔ','AO'],['ʌ','AX'],['ə','AQ'],['ʊ','UH'],['u','UW'],
   ['b','B'],['d','D'],['ð','DH'],['f','F'],['ɡ','G'],['h','HH'],['k','K'],['l','L'],['m','M'],['n','N'],['ŋ','NG'],['p','P'],['r','R'],['ɹ','R'],['s','S'],['ʃ','SH'],['t','T'],['θ','TH'],['v','V'],['w','W'],['j','Y'],['z','Z'],['ʒ','ZH']];
  const out=[];let st='0';
  while(s.length){if(s[0]==='ˈ'){st='1';s=s.slice(1);continue;}if(s[0]==='ˌ'){st='2';s=s.slice(1);continue;}
    const m=T.find(([k])=>s.startsWith(k));if(!m)return null;s=s.slice(m[0].length);let a=m[1];
    if(/^(AY|AW|OY|EY|OW|IY|IH|EH|AE|AA|AO|AX|AQ|AH|UH|UW|ER)/.test(a)){a=a.replace(/[*?]$/,'');out.push(a+st);st='0';}else out.push(a);}
  const vs=out.filter(x=>VOW.test(x));if(vs.length===1){const i=out.indexOf(vs[0]);out[i]=out[i].slice(0,-1)+'1';}
  return out;}
function restress(ph,ipa){ // put the primary stress where the lesson IPA has ˈ (when the syllable counts agree); one primary only
  ph=[...ph];const idx=ph.map((p,i)=>VOW.test(p)?i:-1).filter(i=>i>=0);
  let want=-1;if(ipa){const s=ipa.replace(/[\/\s]/g,'');const nuc=[...s.matchAll(/aɪ|aʊ|ɔɪ|eɪ|oʊ|[aeiouæɑɔəɛɪʊʌɚɝɜ]/g)];
    if(nuc.length===idx.length){const p=s.indexOf('ˈ');if(p>=0)want=nuc.findIndex(m=>m.index>p);}}
  const ones=idx.filter(i=>ph[i].endsWith('1'));if(want<0)want=ones.length?idx.indexOf(ones[ones.length-1]):-1;
  if(want>=0)idx.forEach((i,k)=>{const d=ph[i].slice(-1);if(k===want)ph[i]=ph[i].slice(0,-1)+'1';else if(d==='1')ph[i]=ph[i].slice(0,-1)+'2';});
  return ph;}
const special={"[ad]":"[ad]"};
const lookup=t=>{const c=cmu[t]||cmu[t.replace(/'/g,"'")];return c?c[0]:null;};
const W={},miss=new Set();const IPA={};for(const e of targets){const toks=e.key.split(' ');for(const i of e.ipa){const ps=i.replace(/[\/]/g,'').trim().split(/\s+/);if(e.key.includes(' ')&&ps.length===toks.length)toks.forEach((t,k)=>{IPA[t]??=ps[k];});else if(!e.key.includes(' '))IPA[e.key]??=i;}}
const wordReading=t=>{if(W[t])return W[t];if(/^\[.*\]$|^\{.*\}/.test(t))return W[t]={r:t,n:0,src:'slot'};
  if(OVR[t])return W[t]={r:OVR[t],n:9,src:'maket'};
  let ph=lookup(t);if(!ph&&IPA[t]&&ipaPhones(IPA[t]))ph=[];if(!ph&&t.includes('-')){const ps=t.split('-').map(lookup);if(ps.every(Boolean)){const r=ps.map(x=>word(x));// compound: primary stress on last part
      return W[t]={r:r.map((x,i)=>i<r.length-1?x.r.replace(/[A-ZİÇƏŞÖÜĞ]/g,c=>c==='İ'?'i':c.toLowerCase()):(x.n<2?upAz(x.r):x.r)).join('-'),n:9,src:'cmu-compound'};}}
  if(!ph){miss.add(t);return W[t]={r:'??'+t,n:1,src:'missing'};}
  const ip=(IPA_FIX[t]||IPA[t])&&ipaPhones(IPA_FIX[t]||IPA[t]);if(ip)return W[t]={...word(ip),src:'ipa',ipa:IPA[t]};
  return W[t]={...word(ph,IPA[t]),src:'cmu'};};
const WEAK={a:'ə',an:'ən',the:'**dh**ə',to:'tə',your:'yər',and:'ənd',can:'kən',have:'həv',of:'əv',for:'fər',are:'ər',at:'ət',from:'frəm'};
const {pronKey}=require('/home/user/Lingua-app/src/data/pronunciation/key.ts');
const FUNC=new Set(['a','an','the','to','your','and','can','have','of','for','are','at','from','i','i\'m','you','my','is','it','it\'s','he','she','he\'s','she\'s','we','they','they\'re','this','that','me','his','her','our','do','does','in','on','am','be','what','what\'s','where','where\'s','how','who','who\'s','please','yes','no','not','don\'t','a','or','but','with']);
const lower=s=>s.replace(/[A-ZİÇƏŞÖÜĞ]/g,c=>c==='İ'?'i':c==='I'?'ı':c.toLowerCase());
const db={words:{},phrases:{}};const sheet=[];
for(const e of targets){const toks=e.key.split(' ');
  if(toks.length===1&&!/[·–]/.test(e.texts[0])){const w=wordReading(toks[0]);db.words[e.key]={reading:w.r,src:w.src};sheet.push(`W\t${e.key}\t${w.r}\tindiki: ${e.reading.join(' ¦ ')}\tIPA: ${e.ipa.join(' ¦ ')}`);continue;}
  const st=e.stress[0]?.toLowerCase();
  const segs=e.texts[0].split(/\s*·\s*/);
  if(MANUAL_PHRASE[e.key]){db.phrases[e.key]={reading:MANUAL_PHRASE[e.key],status:OWNER_WAIT.has(e.key)?'manual':'checked',...(STRESS_OVR[e.key]?{stress:STRESS_OVR[e.key]}:{})};sheet.push(`P\t${e.key}\t${MANUAL_PHRASE[e.key]}\tmanual`);continue;}
  const outSegs=segs.map(seg=>seg.split(/(?<=[.?!])\s+/).map(sent=>phraseReading(sent,st,e.key)).join(' '));
  const r=outSegs.join(' · ').replace(/\s+/g,' ').trim();
  db.phrases[e.key]={reading:r};if(NUC_OVR[e.key])db.phrases[e.key].stress=NUC_OVR[e.key];
  sheet.push(`P\t${e.key}\t${r}\tindiki: ${e.reading.join(' ¦ ')}\tvurğu: ${e.stress.join(',')||'-'}`);}
function phraseReading(sent,st,key){
  const raw=sent.split(/\s+/).filter(Boolean);const toks=raw.map(w=>pronKey(w));
  const letters=toks.length>1&&toks.every(t=>/^[a-z]$/.test(t)||t==='');
  const isSlot=t=>/^\[.*\]$|^\{/.test(t)||/^[–-]$/.test(t)||t==='';
  let nuc=-1;const want=(NUC_OVR[key]||st||'').toLowerCase();
  if(want){nuc=toks.findIndex(t=>t===want);if(nuc<0)nuc=toks.findIndex(t=>want.length>1&&t.includes(want));}
  const last=toks[toks.length-1];
  if(nuc<0&&!letters&&(/^(yes|no)$/.test(toks[0])||last==='from')&&/^(am|is|are|do|don't|isn't|not|from)$/.test(last))nuc=toks.length-1;
  const wordList=!letters&&toks.length>1&&raw.slice(0,-1).every(w=>/,$/.test(w));
  if(wordList)return raw.map((w,i)=>{const t=toks[i];const r=wordReading(t).r;return r+(/,$/.test(w)?',':'');}).join(' ')+((sent.match(/[?!]$/)||[''])[0]);
  if(nuc<0&&!letters&&!want){for(let i=toks.length-1;i>=0;i--)if(!FUNC.has(toks[i])&&!isSlot(toks[i])){nuc=i;break;}}
  const rd=toks.map((t,i)=>{if(isSlot(t))return raw[i].replace(/[.?!,]+$/,'');
    if(letters){return LET[t]||t;}
    if(/^[a-z](-[a-z])+$/.test(t))return t.split('-').map(x=>LET[x]).join('-');
    const w=wordReading(t);if(i===nuc)return w.n<2?upAz(w.r):w.r;
    if(WEAK[t]&&i!==toks.length-1)return WEAK[t];if(IN_PHRASE[t])return IN_PHRASE[t];return lower(w.r).replace(/-/g,'');});
  return rd.map((x,i)=>x+((raw[i].match(/[,]$/)||[''])[0])).join(' ')+((sent.match(/[?!]$/)||[''])[0]);}
fs.writeFileSync(D+'/db_draft.json',JSON.stringify(db,null,1));fs.writeFileSync(D+'/db_sheet.tsv',sheet.join('\n'));
console.log('words',Object.keys(db.words).length,'phrases',Object.keys(db.phrases).length,'missing',[...miss].join(','));
// ---- build the base file ----
const dict=require(D+'/dict.json');
const normCmp=s=>{s=String(s).replace(/[\/\[\]().ˌ‿ ]/g,'').replace(/ː/g,'').replace(/ɝ|ɚ|ɜr|ɜ/g,'ər').replace(/ɾ|t̬|t̮|ṱ/g,'t').replace(/·/g,'').replace(/y/g,'j').replace(/ɫ/g,'l').replace(/g/g,'ɡ').replace(/e(?!ɪ)/g,'ɛ').replace(/ɒ/g,'ɑ').replace(/əʊ/g,'oʊ');s=s.replace(/ˈ([^aeiouæɑɔəɛɪʊʌ]*)/,'$1ˈ');const n=(s.match(/aɪ|aʊ|ɔɪ|eɪ|oʊ|[aeiouæɑɔəɛɪʊʌ]/g)||[]).length;return n<=1?s.replace(/ˈ/g,''):s;};
function ipa2a(ipa){ // §2a: CMU style, no ː, ɝ stressed / ɚ unstressed, ɛ not e, ɑ not ɒ
  ipa='/'+ipa.replace(/^\/|\/$/g,'')+'/';if((ipa.match(/aɪ|aʊ|ɔɪ|eɪ|oʊ|[aeiouæɑɔəɛɪʊʌɚɝɜ]/g)||[]).length===1)ipa=ipa.replace(/ˈ/g,'');
  let s=ipa.replace(/ː/g,'').replace(/ɒ/g,'ɑ').replace(/əʊ/g,'oʊ').replace(/g/g,'ɡ').replace(/e(?!ɪ)/g,'ɛ').replace(/ɜr|ɝ/g,'ɝ').replace(/ər/g,'ɚ');
  const body=s.replace(/^\/|\/$/g,'');const syl=body.split('ˈ');
  if(syl.length===2){const m=syl[1].match(/^[^aeiouæɑɔəɛɪʊʌɚɝ]*ɚ/);if(m)syl[1]=syl[1].replace('ɚ','ɝ');s='/'+syl.join('ˈ')+'/';}
  else if(!body.includes('ˈ')&&(body.match(/aɪ|aʊ|ɔɪ|eɪ|oʊ|[aeiouæɑɔəɛɪʊʌɚɝ]/g)||[]).length===1)s=s.replace('ɚ','ɝ');
  return s;}
const ALTS={twenty:['T**W**E-ni'],nationality:['nə-şə-NƏ-lə-di'],orange:['OR-inc'],favorite:['FEYV-rit'],coffee:['KA-fi'],water:['**W**A-dər'],chocolate:['ÇO-kə-lət'],really:['Rİİ-ə-li'],either:[],sure:['şər'],your:['yor','yər'],iran:['ay-RƏN','i-RƏN']};
const base={lang:'en',accent:'en-US',standard:'docs/telaffuz/STANDART_EN.md',words:{},phrases:{}};
for(const k of Object.keys({...W}))if(W[k].src!=='slot'&&/^[a-z][a-z'\-]*$/.test(k)&&!db.words[k])db.words[k]={};
for(const [k,v] of Object.entries(db.words)){
  const ipaRaw=IPA_FIX[k]||IPA[k];const ipa=ipaRaw?ipa2a(ipaRaw):undefined;
  NOFLAP=true;delete W[k];const nf=wordReading(k).r;NOFLAP=false;delete W[k];const r=wordReading(k).r;
  const alts=[...(ALTS[k]||[])];if(nf!==r&&!alts.includes(nf))alts.push(nf);
  const dsrc=[];if(ipa&&dict[k]){if(dict[k].cambridge_us.some(x=>normCmp(x)===normCmp(ipa)))dsrc.push('cambridge-us');if(dict[k].oxford_name.some(x=>normCmp(x)===normCmp(ipa)))dsrc.push('oxford-name');}
  const status=/^(guliyev|hasanova)$/.test(k)?'manual':dsrc.length?'dict':'cmu';
  const ipaF=ipa||(lookup(k)?'/'+lookup(k).map(p=>p).join(' ')+'/':undefined);
  base.words[k]={ipa,reading:r,...(alts.length?{alts}:{}),status,...(dsrc.length?{sources:dsrc}:{})};
}
for(const [k,v] of Object.entries(db.phrases))base.phrases[k]={...v,status:v.status||'checked'};
fs.writeFileSync(D+'/en.json',JSON.stringify(base,null,1));
const st={};Object.values(base.words).forEach(w=>st[w.status]=(st[w.status]||0)+1);console.log('status',st,'noipa',Object.entries(base.words).filter(([k,w])=>!w.ipa).map(([k])=>k).join(','));
