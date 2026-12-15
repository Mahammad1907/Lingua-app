#!/usr/bin/env python3
# Numbers for ACIQ_SUALLAR_VE_QERARLAR.md. Reads map/in + map/out (the verified mapping),
# plus outputs of ders_yuku.cjs / monotonluq.cjs (cited where used). Writes aciq_suallar.json.
import json, glob, os, re, math, collections as C
V='/tmp/claude-0/s/003599019786/scratchpad/v2'; M=V+'/map'; T=V+'/tools_docs'
SK={'S1':'speaking','S2':'speaking','S3':'speaking','L1':'listening','R1':'reading','W1':'writing'}
MODES='S1.cavab S1.basla S1.ozun S1.sekil S1.otur S1.duzelt S1.novbe S2.sec S2.qeyd S2.hazirla S3.budaq S3.baslat S3.temir S3.duzelis L1.tap L1.kime L1.qeyd L1.hazirla L1.qerar L1.ferq R1.kime R1.hara R1.son R1.cavabsiz R1.detektiv W1.cavab W1.ilk W1.sesli W1.iki W1.forma W1.sekil W1.xeber W1.qaralama'.split()
TARGET={1:(27,21,20,21),2:(32,30,38,27),3:(37,30,29,31),4:(32,27,26,25),5:(32,25,26,25),6:(25,17,18,19)}  # catalog §8
ORD=['speaking','writing','listening','reading']
rows=[]
for f in sorted(glob.glob(M+'/out/*.json')):
    ch=os.path.basename(f)[:-5]; out=json.load(open(f)); inn={r['id']:r for r in json.load(open(M+'/in/'+ch+'.json'))}
    for r in out:
        i=inn[r['id']]; rows.append(dict(r, chunk=ch, unit=i['unit'], lesson=i['lesson'], exam=i.get('exam',False), pool=ch.endswith('_pool'),
            oldskill=i['skill'], oldtype=i['type'], pos=i.get('pos'), day=(None if i.get('exam') or ch.endswith('_pool') else int(re.search(r'_d(\d+)',i['lesson']).group(1)))))
main=[r for r in rows if not r['pool']]; pool=[r for r in rows if r['pool']]
R={'rows':len(rows),'main':len(main),'lesson':sum(not r['exam'] for r in main),'exam':sum(r['exam'] for r in main),'pool':len(pool)}
R['old']=dict(C.Counter(r['oldskill'] for r in main)); R['new']=dict(C.Counter(r['skill'] for r in main))
R['units']={u:{'new':[sum(1 for r in main if r['unit']==u and r['skill']==s) for s in ORD],'old':[sum(1 for r in main if r['unit']==u and r['oldskill']==s) for s in ORD],'target':TARGET[u]} for u in range(1,7)}
sc=C.Counter(r['screen'] for r in main); R['screens']={k:[v,round(100*v/len(main),1)] for k,v in sc.most_common()}
mc=C.Counter(r['mode'] for r in main); R['modes_over10']={k:[v,round(100*v/len(main),1)] for k,v in mc.items() if v/len(main)>0.10}
R['modes_over8']={k:[v,round(100*v/len(main),1)] for k,v in mc.items() if v/len(main)>0.08}
R['unused_modes']=[m for m in MODES if m not in mc and not any(p['mode']==m for p in pool)]
R['unused_main_only']=[m for m in MODES if m not in mc]
R['mode_count_used']=len([m for m in MODES if m in mc])
R['S3_by_unit']={u:sum(1 for r in main if r['unit']==u and r['screen']=='S3') for u in range(1,7)}; R['S3']=sc['S3']
R['speak_share_unit']={u:round(100*R['units'][u]['new'][0]/sum(R['units'][u]['new']),1) for u in range(1,7)}
# assumptions referenced in risk
q=C.Counter(); 
for r in rows:
    for n in set(re.findall(r'\bQ(\d{1,2})\b', r.get('risk',''))): q[int(n)]+=1
R['risk_Q']=dict(sorted(q.items()))
kan=[r['id'] for r in rows if 'kanon gözləyir' in r.get('risk','').lower()]; R['kanon_gozleyir']=[len(kan),kan]
# required/optional (designLesson.ts:111-112: voice -> optional)
def opt_old(r): return r['oldtype']=='voice'
def opt_new(r): return r['screen'] in ('S1','S2','S3')
for lab,sel in (('lesson',lambda r:not r['exam']),('exam',lambda r:r['exam'])):
    xs=[r for r in main if sel(r)]
    R['req2opt_'+lab]=sum(1 for r in xs if not opt_old(r) and opt_new(r)); R['opt2req_'+lab]=sum(1 for r in xs if opt_old(r) and not opt_new(r))
R['opt2req_ids']=[r['id'] for r in main if opt_old(r) and not opt_new(r)]
# reviews / written twins
R['review_rows']=sum(1 for r in rows if r.get('review_variant')); R['twin_rows']=sum(1 for r in rows if r.get('written_twin'))
R['twin_lesson']=sum(1 for r in main if r.get('written_twin')); R['twin_pool']=sum(1 for r in pool if r.get('written_twin'))
R['speak_lesson_nonexam']=sum(1 for r in main if not r['exam'] and r['skill']=='speaking')
R['speak_pool']=sum(1 for r in pool if r['skill']=='speaking')
# new audio (unique role+text)
na={}
for r in rows:
    for a in (r.get('new_audio') or []): na.setdefault((a.get('role'),a.get('text','').strip()),set()).add(r['unit'])
R['new_audio_unique']=len(na); R['new_audio_by_unit']={u:sum(1 for v in na.values() if u in v) for u in range(1,7)}
# lesson days
days=C.defaultdict(list)
for r in main:
    if not r['exam']: days[(r['unit'],r['day'])].append(r)
def dstat(u,d):
    xs=days[(u,d)]; c=C.Counter(x['skill'] for x in xs); return {'n':len(xs),**{s:c.get(s,0) for s in ORD}}
R['days_n']=len(days)
for u,d in ((6,7),(5,7),(6,2),(2,3),(1,1)): R[f'U{u}D{d}']=dstat(u,d)
R['days_missing_skill']=[f'U{u}D{d}:{[s for s in ORD if not any(x["skill"]==s for x in xs)]}' for (u,d),xs in sorted(days.items()) if len({x['skill'] for x in xs})<4]
strict=[];ceil_=[]
for (u,d),xs in sorted(days.items()):
    n=len(xs); top=C.Counter(x['screen'] for x in xs).most_common(1)[0]
    if top[1]/n>0.30: strict.append(f'U{u}D{d} {top[0]} {top[1]}/{n}')
    if top[1]>math.ceil(0.30*n): ceil_.append(f'U{u}D{d} {top[0]} {top[1]}/{n}')
R['day_over30_strict']=[len(strict),strict]; R['day_over30_ceil']=[len(ceil_),ceil_]
# U6 move what-ifs
R['U6_listening_now']=R['units'][6]['new'][2]; R['U6_speaking_now']=R['units'][6]['new'][0]
for i in ('u6d7_c11','u6d2_c08','d1_c07b','u6d5_c08','u6d2_c07','u6d6_c06','u5d7_c09','d8_c04','u6d8_c05','u4d8_c05','u4d3_drag','u4d8_c07','u4d8_c12','u5d8_c06'):
    m=[r for r in rows if r['id']==i and not r['pool']] or [r for r in rows if r['id']==i]
    if m: r=m[0]; R['id_'+i]={'unit':r['unit'],'mode':r['mode'],'old':r['oldskill'],'new':r['skill'],'new_audio':r.get('new_audio'),'risk':r.get('risk','')[:200]}
# other scripts' outputs (cited)
dy=json.load(open(T+'/ders_yuku.json')); px=json.load(open(T+'/ders_yuku_proxy.json'))
over8=[(x['label'],round(x['maxPartMin'],2)) for x in dy['DAYS'] if not x['exam'] and x['maxPartMin']>8]
R['maxpart_old_over8']=[(x['label'],x.get('oldMaxPartMin')) for x in dy['DAYS'] if not x['exam'] and (x.get('oldMaxPartMin') or 0)>8]
ex=[round(x['newMin'],2) for x in dy['DAYS'] if x['exam']]; R['exam_old_min']=[round(x['oldMin'],2) for x in dy['DAYS'] if x['exam']]
R['minutes_over8_lessondays']=over8; R['exam_min_range']=[min(ex),max(ex)]; R['total_min']=[dy['S']['totals']['oldMin'],dy['S']['totals']['newMin']]
R['proxy']=px; R['review_daily_with_twin']=R['lesson']; R['review_daily_without_twin']=R['lesson']-R['twin_lesson']; R['mic']=[dy['S']['totals']['oldMic'],dy['S']['totals']['newMic']]
R['roles_U3']=json.load(open(T+'/monotonluq_roles.json'))['res'][2]; R['voice70_U3']=json.load(open(T+'/monotonluq_voice70.json'))['U3']['newLines']
R['ctrl_pairs']=json.load(open(T+'/monotonluq_ctrl.json'))['n']
R['revprod']=json.load(open(T+'/monotonluq_revprod.json'))
json.dump(R,open(T+'/aciq_suallar.json','w'),ensure_ascii=False,indent=1,default=list)
for k,v in R.items(): print(k,':',json.dumps(v,ensure_ascii=False,default=list)[:400])
# what-ifs (only counts; nothing is changed in the mapping)
def whatif(moves):
    t={u:list(R['units'][u]['new']) for u in range(1,7)}
    for i,newskill in moves:
        r=[x for x in main if x['id']==i][0]; t[r['unit']][ORD.index(r['skill'])]-=1; t[r['unit']][ORD.index(newskill)]+=1
    return t
R['whatif_u6d7_c11_to_S1']=whatif([('u6d7_c11','speaking')])[6]
R['whatif_u6d2_c08_to_R1']=whatif([('u6d2_c08','reading')])[6]
R['whatif_d1_c07b_to_W1']=whatif([('d1_c07b','writing')])[1]
R['U1D1_listening_ids']=[r['id'] for r in days[(1,1)] if r['skill']=='listening']
R['over8_oldday']={x['label']:x['oldMin'] for x in dy['DAYS'] if x['label'] in [a for a,_ in over8]}
R['course_speak_pct']=[round(100*R['old']['speaking']/640,1),round(100*R['new']['speaking']/640,1)]
R['proxy_partmax']=dy['S']['partProxyMax']; R['proxy_over20']=dy['S']['proxyOver20']
json.dump(R,open(T+'/aciq_suallar.json','w'),ensure_ascii=False,indent=1,default=list)
for k in ('whatif_u6d7_c11_to_S1','whatif_u6d2_c08_to_R1','whatif_d1_c07b_to_W1','U1D1_listening_ids','over8_oldday','course_speak_pct','proxy_partmax','proxy_over20'): print(k,':',R[k])
chg={r['lesson'] for r in main if not r['exam'] and opt_old(r)!=opt_new(r)}
R['parts_req_changed']=[len(chg),len({r['lesson'] for r in main if not r['exam']})]
R['req2opt_by_unit']={u:sum(1 for r in main if not r['exam'] and r['unit']==u and not opt_old(r) and opt_new(r)) for u in range(1,7)}
R['S1sekil']=mc['S1.sekil']
json.dump(R,open(T+'/aciq_suallar.json','w'),ensure_ascii=False,indent=1,default=list)
print('parts_req_changed',R['parts_req_changed'],R['req2opt_by_unit'],'S1.sekil',R['S1sekil'])
