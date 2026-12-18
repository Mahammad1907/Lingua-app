import json,re,time,subprocess,sys,html,os
D='/tmp/claude-0/s/316845319468/scratchpad/tel'
inv=json.load(open(D+'/inventory.json'))
toks=sorted({t for e in inv for t in e['key'].split(' ') if re.fullmatch(r"[a-z][a-z'\-]*",t)})
UA='Mozilla/5.0 (X11; Linux x86_64)'
def get(url):
    r=subprocess.run(['curl','-s','-L','-m','30','-A',UA,url],capture_output=True)
    return r.stdout.decode('utf8','ignore')
def strip(s): return html.unescape(re.sub(r'<[^>]+>','',s))
out={}

for t in toks:
    if t in out: continue
    w=t.replace("'",'-') if False else t
    slug=t.replace("'","-")
    cam=get(f'https://dictionary.cambridge.org/us/dictionary/english/{slug}')
    i=cam.find('class="pos-header dpos-h"'); cam=cam[i:i+6000] if i>=0 else ''   # headword block only (not derived words)
    cus=[strip(m) for m in re.findall(r'class="us dpron-i[^"]*">(?:(?!dpron-i).)*?<span class="ipa[^"]*">(.*?)</span>/</span>',cam,re.S)]
    cus=list(dict.fromkeys(cus))[:4]
    ox=get(f'https://www.oxfordlearnersdictionaries.com/definition/american_english/{slug}_1')
    j=ox.find('class="sense'); ox=ox[:j] if j>=0 else ox   # headword pronunciations sit before the first sense
    oxs=list(dict.fromkeys(re.findall(r'NAmE</span><span class="separator">/</span><span class="wrap">/</span>(.*?)<span class="wrap">',ox)))[:4]
    out[t]={'cambridge_us':cus,'oxford_name':[strip(x) for x in oxs]}
    json.dump(out,open(D+'/dict.json','w'),ensure_ascii=False,indent=0)
    time.sleep(0.7)
print(len(toks),'tokens;',sum(1 for v in out.values() if v['cambridge_us']),'cambridge;',sum(1 for v in out.values() if v['oxford_name']),'oxford')
