const fs=require('fs');const D=__dirname;
const raw=require(D+'/raw.json');
// CMU
const cmu=Object.create(null);for(const l of fs.readFileSync(D+'/cmudict.dict','utf8').split('\n')){const m=l.match(/^(\S+?)(\(\d\))? (.+?)(\s#.*)?$/);if(!m)continue;(cmu[m[1]]??=[]).push(m[3].trim());}
const A2I={AA:'ɑ',AE:'æ',AH:'ʌ',AO:'ɔ',AW:'aʊ',AY:'aɪ',B:'b',CH:'tʃ',D:'d',DH:'ð',EH:'ɛ',ER:'ɝ',EY:'eɪ',F:'f',G:'ɡ',HH:'h',IH:'ɪ',IY:'i',JH:'dʒ',K:'k',L:'l',M:'m',N:'n',NG:'ŋ',OW:'oʊ',OY:'ɔɪ',P:'p',R:'r',S:'s',SH:'ʃ',T:'t',TH:'θ',UH:'ʊ',UW:'u',V:'v',W:'w',Y:'j',Z:'z',ZH:'ʒ'};
const toIpa=a=>a.split(' ').map(p=>{const m=p.match(/^([A-Z]+)(\d)?$/);let s=A2I[m[1]];if(m[1]==='AH'&&m[2]==='0')s='ə';if(m[1]==='ER'&&m[2]==='0')s='ɚ';return (m[2]==='1'?'ˈ':m[2]==='2'?'ˌ':'')+s;}).join('');
const norm=w=>w.toLowerCase().replace(/\[ad\]|…|\.\.\./g,'').replace(/[’]/g,"'").replace(/[!?.,;:“”"()]/g,'').replace(/\s+/g,' ').trim();
const inv=Object.create(null);
const add=(key,rec)=>{if(!key)return;(inv[key]??={key,recs:[]}).recs.push(rec);};
for(const r of raw){
  if(r.type==='repeat'){add(norm(r.word||''),{loc:r.loc,kind:'repeat',reading:r.reading,stress:r.stress,note:r.note});continue;}
  const ws=String(r.word||'').split(/\s*·\s*/), ps=String(r.pronunciation||'').split(/\s*·\s*/), rs=String(r.reading||'').split(/\s*·\s*/);
  ws.forEach((w,i)=>add(norm(w),{loc:r.loc,kind:r.type==='word'?'card':(r.loc.includes('vocabulary')?'vocab':'other'),ipa:ws.length===ps.length?ps[i]:r.pronunciation,reading:r.reading?(ws.length===rs.length?rs[i]:r.reading):undefined}));
}
const out=Object.values(inv).sort((a,b)=>a.key.localeCompare(b.key));
for(const e of out){
  const toks=e.key.split(' ');
  e.words=toks.length;
  e.cmu=toks.map(t=>{const c=cmu[t.replace(/'/g,"'")];return c?`${t}: ${c.map(toIpa).join(' | ')}`:`${t}: ?`;}).join(' ‖ ');
  const ipas=[...new Set(e.recs.map(r=>r.ipa).filter(Boolean))], reads=[...new Set(e.recs.map(r=>r.reading).filter(Boolean))];
  e.ipaVariants=ipas;e.readingVariants=reads;
}
fs.writeFileSync(D+'/inventory.json',JSON.stringify(out,null,1));
console.log('unique keys',out.length,'single words',out.filter(e=>e.words===1).length,'phrases',out.filter(e=>e.words>1).length);
console.log('ipa conflicts',out.filter(e=>e.ipaVariants.length>1).length,'reading conflicts',out.filter(e=>e.readingVariants.length>1).length,'no reading',out.filter(e=>!e.readingVariants.length).length);
// unique single tokens across all keys
const toks=new Set();out.forEach(e=>e.key.split(' ').forEach(t=>toks.add(t)));console.log('unique tokens',toks.size,'not in cmu',[...toks].filter(t=>!cmu[t]).join(','));
