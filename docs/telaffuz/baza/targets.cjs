// Lists every text that shows a reading/IPA: word-card parts, vocabulary words, Dinlə-təkrarla phrases.
const fs=require('fs');const ts=require('typescript');
require.extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:1,target:9,esModuleInterop:true,resolveJsonModule:true,jsx:2}}).outputText,f);
const R=process.cwd();const {rawDesignLessons}=require(R+'/src/data/designLessons.ts');const {withScreens}=require(R+'/src/data/screens/index.ts');
const {pronKey}=require(R+'/src/data/pronunciation/key.ts');
const T=new Map();const add=(text,kind,loc,ipa,reading,stress)=>{const k=pronKey(text);if(!k)return;const e=T.get(k)??{key:k,texts:new Set(),kinds:new Set(),locs:[],ipa:new Set(),reading:new Set(),stress:new Set()};e.texts.add(text);e.kinds.add(kind);e.locs.push(loc);if(ipa)e.ipa.add(ipa);if(reading)e.reading.add(reading);if(stress)e.stress.add(stress);T.set(k,e);};
const walk=(v,loc)=>{if(!v||typeof v!=='object')return;if(Array.isArray(v)){v.forEach((x,i)=>walk(x,loc+'['+i+']'));return;}
 if(v.type==='word'&&typeof v.word==='string'){const ws=v.word.split(/\s*·\s*/),ps=String(v.pronunciation||'').split(/\s*·\s*/),rs=String(v.reading||'').split(/\s*·\s*/);ws.forEach((w,i)=>add(w,'card',loc,ps.length===ws.length?ps[i]:undefined,rs.length===ws.length?rs[i]:undefined));}
 if(v.repeat&&typeof v.audio==='string')add(v.audio,'repeat',loc,undefined,v.repeat.reading,v.repeat.stress);
 for(const [k,x] of Object.entries(v)){if(k==='repeat')continue;walk(x,loc+'.'+k);}};
for(const raw of rawDesignLessons){for(const on of [false,true]){const l=on?withScreens(raw,{1:true,6:true},new Set()):raw;walk({c:l.cards,p:l.pool},l.id);}
 for(const v of raw.vocabulary||[])add(v.word,'vocab',raw.id,v.pronunciation,v.reading);}
const out=[...T.values()].map(e=>({key:e.key,texts:[...e.texts],kinds:[...e.kinds],n:e.locs.length,ipa:[...e.ipa],reading:[...e.reading],stress:[...e.stress]}));
fs.writeFileSync(process.argv[2],JSON.stringify(out,null,1));
console.log(out.length,'keys;',out.filter(e=>!e.key.includes(' ')).length,'single');
