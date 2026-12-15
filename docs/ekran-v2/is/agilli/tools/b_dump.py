"""Print a compact one-task-per-line dump for manual reading (helper, not an output)."""
import sys
from b_load import load_tasks

unit = sys.argv[1] if len(sys.argv) > 1 else None
for t in load_tasks():
    if unit and t['unit'] != unit:
        continue
    roles = ';'.join(f"{p['role']}:{p['text'][:40]}" for p in t['partners'])
    sit = t['situation'].replace('\n', ' / ')
    vis = t['visual'].replace('\n', ' ')
    print(f"{t['id']}|{t['lesson']}#{t['order']}|{t['mode']}|{sit}|R[{roles}]|V[{vis[:170]}]")
