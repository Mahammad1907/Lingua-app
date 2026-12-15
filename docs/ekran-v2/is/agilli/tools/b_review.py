"""Print tagged rows with situation for manual review (helper). Usage: b_review.py <mode-prefix|unit> [tag]"""
import csv, os, sys
from b_load import load_tasks, OUT_DIR
sel = sys.argv[1] if len(sys.argv) > 1 else ''
tagf = sys.argv[2] if len(sys.argv) > 2 else ''
T = {t['id']: t for t in load_tasks()}
for r in csv.DictReader(open(os.path.join(OUT_DIR, 'B_vizual_teq.csv'), encoding='utf-8')):
    if sel and not (r['mode'].startswith(sel) or r['unit'] == sel):
        continue
    if tagf and r['tag'] != tagf:
        continue
    t = T[r['id']]
    roles = ','.join(sorted({p['role'] for p in t['partners']}))
    print(f"{r['id']}|{r['mode']}|{r['tag']}|F[{r['figures']}]|P[{r['props']}]|B[{r['bg']}]|{r['reason'][:30]}|{roles}|{t['situation'][:110].replace(chr(10),' / ')}")
