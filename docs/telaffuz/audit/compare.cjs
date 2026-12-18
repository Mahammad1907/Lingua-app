const fs=require('fs');const D=__dirname;
const dict=require(D+'/dict.json');const inv=require(D+'/inventory.json');
const cmu=Object.create(null);for(const l of fs.readFileSync(D+'/cmudict.dict','utf8').split('\n')){const m=l.match(/^(\S+?)(\(\d\))? (.+?)(\s#.*)?$/);if(m)(cmu[m[1]]??=[]).push(m[3]);}
const A2I={AA:'ɑ',AE:'æ',AH:'ʌ',AO:'ɔ',AW:'aʊ',AY:'aɪ',B:'b',CH:'tʃ',D:'d',DH:'ð',EH:'ɛ',ER:'ər',EY:'eɪ',F:'f',G:'ɡ',HH:'h',IH:'ɪ',IY:'i',JH:'dʒ',K:'k',L:'l',M:'m',N:'n',NG:'ŋ',OW:'oʊ',OY:'ɔɪ',P:'p',R:'r',S:'s',SH:'ʃ',T:'t',TH:'θ',UH:'ʊ',UW:'u',V:'v',W:'w',Y:'j',Z:'z',ZH:'ʒ'};
const cmuIpa=a=>a.split(' ').map(p=>{const m=p.match(/^([A-Z]+)(\d)?$/);let s=A2I[m[1]];if(m[1]==='AH'&&m[2]==='0')s='ə';return (m[2]==='1'?'ˈ':'')+s}).join('');
// normalise: no syllable dots/length/secondary stress, r-colour → ər, e→ɛ outside eɪ, ɾ→t, ɫ→l, g→ɡ, oʊ variants; primary stress moved before the vowel
const norm=s=>{s=String(s).replace(/[\/\[\]().ˌ‿ ]/g,'').replace(/ː/g,'').replace(/ɝ|ɚ|ɜr|ɜ/g,'ər').replace(/əːr|ər/g,'ər').replace(/ɾ|t̬|t̮|ṱ/g,'t').replace(/·/g,'').replace(/y/g,'j').replace(/ɫ/g,'l').replace(/g/g,'ɡ').replace(/e(?!ɪ)/g,'ɛ').replace(/ɒ/g,'ɑ').replace(/əʊ/g,'oʊ');
  // move ˈ to directly before the next vowel
  s=s.replace(/ˈ([^aeiouæɑɔəɛɪʊʌ]*)/,'$1ˈ');const nuc=(s.match(/aɪ|aʊ|ɔɪ|eɪ|oʊ|[aeiouæɑɔəɛɪʊʌ]/g)||[]).length;return nuc<=1?s.replace(/ˈ/g,''):s;};
const toks=Object.keys(dict);const rows=[];let agreeAny=0,noSrc=0;
const lessonIpa={};for(const e of inv){for(const i of e.ipaVariants){for(const part of i.split(/\s*·\s*/)){if(e.words===1){(lessonIpa[e.key]??=new Set()).add(part);continue;}
  const ws=e.key.split(' '),ps=part.replace(/[\/]/g,'').trim().split(/\s+/);if(ws.length===ps.length)ws.forEach((w,k)=>(lessonIpa[w]??=new Set()).add('/'+ps[k]+'/'));}}}
for(const t of toks){const src=new Set([...(cmu[t]||[]).map(cmuIpa),...dict[t].cambridge_us,...dict[t].oxford_name].map(norm));
  const L=[...(lessonIpa[t]||[])];if(!L.length)continue;if(!src.size){noSrc++;rows.push(`${t}\t${L.join(' ¦ ')}\tMƏNBƏ YOXDUR`);continue;}
  const dsrc=new Set([...dict[t].cambridge_us,...dict[t].oxford_name].map(norm));
  const okD=L.every(x=>dsrc.has(norm(x)));if(okD)(globalThis.D1=(globalThis.D1||0)+1);else if(L.every(x=>src.has(norm(x))))(globalThis.C1=(globalThis.C1||[])).push(t);
  const ok=L.every(x=>x.split(/\s*·\s*/).some(y=>src.has(norm(y))));if(ok)agreeAny++;else rows.push(`${t}\t${L.join(' ¦ ')}\tCMU: ${(cmu[t]||[]).map(cmuIpa).join(', ')||'—'}\tCAM-US: ${dict[t].cambridge_us.join(', ')||'—'}\tOX-NAmE: ${dict[t].oxford_name.join(', ')||'—'}`);}
fs.writeFileSync(D+'/compare.tsv',rows.join('\n'));
console.log('tək söz (dərsdə IPA-sı olan):',Object.keys(lessonIpa).filter(t=>dict[t]).length,'mənbə ilə üst-üstə:',agreeAny,'fərqli və ya yoxlanmalı:',rows.length,'mənbəsiz:',noSrc);
console.log('lüğətlə (Cambridge/Oxford) üst-üstə:',globalThis.D1,'yalnız CMU ilə:',(globalThis.C1||[]).length,(globalThis.C1||[]).join(','));
const lz=Object.entries(lessonIpa).filter(([t,v])=>[...v].some(x=>/ː|ɒ|əʊ/.test(x)));console.log('§2a pozuntusu (ː/UK):',lz.map(([t,v])=>t+' '+[...v].join('|')).join(' ; '));
console.log('Cambridge tapdı:',toks.filter(t=>dict[t].cambridge_us.length).length,'Oxford tapdı:',toks.filter(t=>dict[t].oxford_name.length).length,'cəmi:',toks.length);
