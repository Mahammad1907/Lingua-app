"""Shared loader for Agent B (visual tag) scripts.

Reads the 640-task master CSV and the per-lesson JSON map files and joins them by id.
Run any script from any directory; paths are resolved from this file.
"""
import csv
import glob
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
V2 = os.path.abspath(os.path.join(HERE, '..', '..', '..'))          # docs/ekran-v2
MASTER = os.path.join(V2, 'BUTUN_640_TAPSIRIQ_XERITESI.csv')
MAP_DIR = os.path.join(V2, 'is', 'map', 'out')
OUT_DIR = os.path.abspath(os.path.join(HERE, '..'))                  # docs/ekran-v2/is/agilli


def load_master():
    with open(MASTER, encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def load_map():
    """Return {id: (file_stem, task_dict)} for every task in map/out (lessons, exams, pools)."""
    out = {}
    for path in sorted(glob.glob(os.path.join(MAP_DIR, 'u*_*.json'))):
        stem = os.path.basename(path)[:-5]
        with open(path, encoding='utf-8') as f:
            for t in json.load(f):
                out[t['id']] = (stem, t)
    return out


def load_tasks():
    """Join master rows with map tasks. Returns a list of dicts in master order."""
    master = load_master()
    mp = load_map()
    tasks = []
    for r in master:
        tid = r['Tapşırıq ID-si']
        stem, t = mp[tid]
        unit, lesson = stem.split('_', 1)
        tasks.append({
            'id': tid,
            'unit': unit.upper(),            # U1..U6
            'lesson': lesson,                # d1..d8 | exam
            'order': int(r['Aktiv sıra']),
            'screen': t['screen'],
            'mode': t['mode'],
            'skill': t['skill'],
            'situation': t.get('situation_az') or '',
            'action': t.get('learner_action') or '',
            'result': t.get('action_result') or '',
            'visual': t.get('visual') or '',
            'partners': t.get('partner_lines') or [],
            'shown': t.get('shown_english') or [],
            'goal': t.get('goal') or '',
            'csv_unit': r['Bölmə'],
            'csv_visual': r['Lazım olan vizual'],
        })
    return tasks
