// usage: node pseudo.cjs <dist> <mode:az|de|ru> <WxH> <out.json> [pages]
const fs=require('fs'),path=require('path'),http=require('http');
const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const [dist,mode,size,out,pg]=process.argv.slice(2); const [W,H]=size.split('x').map(Number); const PAGES=Number(pg||4);
const TYPES={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.json':'application/json','.ttf':'font/ttf','.svg':'image/svg+xml'};
const server=http.createServer((q,r)=>{let f=path.resolve(dist,'.'+decodeURIComponent(q.url.split('?')[0]));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)&&fs.existsSync(f+'.html'))f+='.html';if(!fs.existsSync(f))f=path.join(dist,'index.html');r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
const INIT=`(${function(MODE){
  if(MODE!=='az'){
    const AZ=/[əğıöüşçƏĞİÖÜŞÇ]/; const UI=/^(Yaz|Keç|Sən|Yoxla|Davam|et|Təkrar|Bağla|Dinlə|Bax|Aç|Kömək|Mətni|göstər|Nümunə)$/;
    const DE=['Antwort','möglich','keit','Zuord','nung','Über','prüf','ung','Nachricht','Verlauf','Eingabe','Sprach','Aufgabe','Ergeb','nis','Anzeige','Wieder','holung'];
    const RU=['пожалуйста','проверка','ответ','сообщение','повторить','продолжить','подсказка','показать','задание','вариант'];
    const word=w=>{ if(w.length<2) return w; const up=w===w.toUpperCase()&&w!==w.toLowerCase();
      const L=MODE==='de'?(w.length<=4?w.length+4:w.length<=7?Math.round(w.length*1.5):Math.round(w.length*1.35)):(w.length<=5?w.length+3:Math.round(w.length*1.25));
      const P=MODE==='de'?DE:RU; let s='',i=w.charCodeAt(0)%P.length; while(s.length<L){s+=P[i%P.length];i++;} s=s.slice(0,L).toLowerCase();
      return up?s.toUpperCase():(w[0]===w[0].toUpperCase()?s[0].toUpperCase()+s.slice(1):s); };
    const tr=t=>t.replace(/[A-Za-zƏəĞğİıÖöÜüŞşÇç]+/g,m=>m);
    const conv=t=>t.replace(/[A-Za-zƏəĞğİıÖöÜüŞşÇç]+/g,word);
    const done=new WeakMap(); const seen=new WeakSet();
    const fix=n=>{ if(n.nodeType!==3) return; const v=n.nodeValue; if(!v||!v.trim()) return; if(done.get(n)===v) return;
      if(!n.parentElement||!n.parentElement.closest('#fit-lesson')) return; if(n.parentElement.closest('[data-pseudo-skip]')) return;
      const words=v.split(/[^A-Za-zƏəĞğİıÖöÜüŞşÇç]+/).filter(Boolean);
      if(AZ.test(v)||words.every(w=>UI.test(w))){ const nv=conv(v); done.set(n,nv); n.nodeValue=nv; } else done.set(n,v); };
    const walk=r=>{ const tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT); let n; while((n=tw.nextNode())) fix(n); };
    new MutationObserver(ms=>{ for(const m of ms){ if(m.type==='characterData') fix(m.target); m.addedNodes.forEach(a=>{ if(a.nodeType===3) fix(a); else if(a.nodeType===1) walk(a); }); } }).observe(document,{subtree:true,childList:true,characterData:true});
  }
  // overflow scanner
  window.__ovf={}; let t=null;
  const scan=()=>{ const root=document.getElementById('fit-lesson'); if(!root) return; const vw=innerWidth; const bar=(document.body.innerText.match(/Yoxlanılır (\d+)\/(\d+)/)||[])[1]||'?';
    root.querySelectorAll('*').forEach(el=>{ if(!el.offsetParent&&getComputedStyle(el).position!=='fixed') return; const r=el.getBoundingClientRect(); if(r.width===0||r.height===0) return; { let a=el,hid=false; while(a&&a!==root){ const cs=getComputedStyle(a); if(cs.opacity==='0'||a.getAttribute('aria-hidden')==='true'||cs.visibility==='hidden'){hid=true;break;} a=a.parentElement;} if(hid) return; }
      const txt=(el.innerText||'').replace(/\s+/g,' ').trim().slice(0,50);
      const leaf=el.children.length===0||Array.from(el.childNodes).some(c=>c.nodeType===3&&c.nodeValue.trim());
      const add=(k,extra)=>{ const key=k+'|'+txt; if(!window.__ovf[key]){ let a=el,anc=[]; while(a&&a!==root&&anc.length<6){ const l=a.getAttribute('aria-label')||a.getAttribute('role'); if(l) anc.push(l.slice(0,30)); a=a.parentElement;} window.__ovf[key]={kind:k,txt,run:bar,anc:anc.join(' < '),tag:el.tagName,...extra}; } };
      if(leaf&&txt){
        if(r.right>vw+1||r.left<-1) add('offscreen',{l:Math.round(r.left),r:Math.round(r.right)});
        if(el.scrollWidth>el.clientWidth+1&&getComputedStyle(el).overflow!=='visible') add('clipX',{sw:el.scrollWidth,cw:el.clientWidth});
        // child text sticking out of its button/chip
        const p=el.closest('[role=button],[tabindex]'); if(p&&p!==el){ const pr=p.getBoundingClientRect(); if(r.right>pr.right+1||r.left<pr.left-1) add('outOfButton',{tr:Math.round(r.right),pr:Math.round(pr.right)}); }
        // broken words
        const tn=Array.from(el.childNodes).filter(c=>c.nodeType===3);
        for(const n of tn){ const re=/\S{7,}/g; let m; while((m=re.exec(n.nodeValue))){ const rg=document.createRange(); rg.setStart(n,m.index); rg.setEnd(n,m.index+m[0].length); const rects=Array.from(rg.getClientRects()); if(rects.length>1&&Math.abs(rects[0].top-rects[rects.length-1].top)>4&&!(/[-–—\/]/.test(m[0]))) add('wordBroken',{word:m[0]}); } }
        if(getComputedStyle(el).textOverflow==='ellipsis'&&el.scrollWidth>el.clientWidth+1) add('ellipsis',{sw:el.scrollWidth,cw:el.clientWidth});
      }
      if(el.getAttribute('role')==='button'||el.getAttribute('tabindex')==='0'){ if(txt&&(r.width<44-1||r.height<44-1)&&r.width>1) add('small',{w:Math.round(r.width),h:Math.round(r.height)}); }
    }); };
  new MutationObserver(()=>{ clearTimeout(t); t=setTimeout(scan,200); }).observe(document,{subtree:true,childList:true,characterData:true,attributes:true});
  setInterval(scan,400);
}})(${JSON.stringify(mode)})`;
(async()=>{ await new Promise(r=>server.listen(0,r)); const base='http://localhost:'+server.address().port; const browser=await chromium.launch();
 const mk=async()=>{const p=await browser.newPage({viewport:{width:W,height:H}}); await p.addInitScript(INIT); return p;};
 let p=await mk(); await p.goto(base+'/audit?from=0&to=0'); await p.waitForFunction(()=>globalThis.__fitAudit&&globalThis.__fitAudit.done,null,{timeout:120000}); const total=await p.evaluate(()=>globalThis.__fitAudit.total); await p.close();
 const LIM=Number(process.env.LIMIT||0); const tot=LIM?Math.min(total,LIM):total; const step=Math.ceil(tot/PAGES); const parts=await Promise.all(Array.from({length:PAGES},async(_,i)=>{const f=i*step,t=Math.min(tot,(i+1)*step); if(t<=f) return {checked:0,rows:[],ovf:{}}; const p=await mk(); await p.goto(`${base}/audit?from=${f}&to=${t}`); await p.waitForFunction(()=>globalThis.__fitAudit&&globalThis.__fitAudit.done,null,{timeout:3*3600*1000,polling:2000}); const r=await p.evaluate(()=>({a:globalThis.__fitAudit,o:window.__ovf})); await p.close(); return {checked:r.a.checked,rows:r.a.rows,ovf:r.o,from:f};}));
 await browser.close(); server.close();
 const res={mode,size,checked:parts.reduce((a,p)=>a+p.checked,0),rows:parts.flatMap(p=>p.rows),ovf:parts.flatMap(p=>Object.values(p.ovf).map(o=>({...o,run:(p.from||0)+Number(o.run||0)})))};
 fs.writeFileSync(out,JSON.stringify(res,null,1)); const cnt={}; res.ovf.forEach(o=>cnt[o.kind]=(cnt[o.kind]||0)+1);
 console.log(mode,size,'checked',res.checked,'auditRows',res.rows.length,'cut',res.rows.filter(r=>r.cut&&r.cut.length).length,JSON.stringify(cnt)); })();
