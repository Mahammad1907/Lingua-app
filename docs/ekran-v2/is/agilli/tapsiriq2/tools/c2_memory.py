"""Analyst C (Tapşırıq 2), task 4: long-term memory.

Usage: python3 -B c2_memory.py [--print]
1. Re-implements the review ladder of src/utils/spacedReview.ts (INTERVALS [1,3,7,14], STEADY 30, +1 / -2) to show at which
   ages (days since the lesson) a task is reviewed on each path, and which 'gap' (days since the last review) each review has.
   Only a simulation of the existing rule; nothing is changed.
2. Counts the review variants of the V2 map (is/map/out/*.json 'review_variant.change'): does the review put the same
   knowledge into another situation (place / person / channel / goal / role change), or only change a fact?
Writes the 'memory' block of ../C2_metrics.json.
"""
import json, os, re, sys
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from c2_common import load, OUT  # noqa

INTERVALS, STEADY = [1, 3, 7, 14], 30
MAX = len(INTERVALS)


def interval(stage):
    return STEADY if stage >= MAX else INTERVALS[max(0, stage)]


def path(start_stage, answers):
    """answers: list of True/False for successive on-time reviews. Returns [(age, gap, stageBefore, correct)]."""
    day, stage, out = 0, start_stage, []
    for ok in answers:
        gap = interval(stage)
        day += gap
        out.append({'age': day, 'gap': gap, 'stageBefore': stage, 'correct': ok})
        stage = min(MAX, stage + 1) if ok else max(0, stage - 2)
    return out


SITUATION = re.compile(r'\b(yer|adam|kanal|məqsəd|rol|personaj)\b')
FACT = re.compile(r'\b(fakt|polyarlıq|ad|əşya|söz|vaxt|ölkə|şəhər|say|rəqəm)\b')


def main():
    rows, csv_by, tags, D, parts = load()
    lesson_ids = [i for p in parts.values() if not p['exam'] for i in p['ids']]
    pool_ids = [i for i in rows if i not in csv_by]   # 799 map rows - 640 lesson/exam rows = pool
    sims = {
        'müstəqil düz (pillə 1), hamısı düz': path(1, [True] * 6),
        'çətin (pillə 0), hamısı düz': path(0, [True] * 6),
        'pillə 1, 3-cü təkrarda səhv': path(1, [True, True, False, True, True, True]),
    }
    def kind(i):
        rv = rows[i].get('review_variant')
        if not rv:
            return 'yoxdur'
        ch = rv.get('change', '')
        if re.search(r'\b(yer|kanal|məqsəd|rol)\b', ch):
            return 'başqa situasiya (yer/kanal/məqsəd)'
        if SITUATION.search(ch):
            return 'yalnız adam dəyişir'
        if FACT.search(ch):
            return 'yalnız fakt'
        return 'aydın deyil'
    speak = lambda i: rows[i]['screen'] in ('S1', 'S2', 'S3')
    def table(ids):
        return {'all': dict(Counter(kind(i) for i in ids)),
                'reviewToday': dict(Counter(kind(i) for i in ids if not speak(i))),
                'speaking': dict(Counter(kind(i) for i in ids if speak(i))),
                'speakingWithWrittenTwin': sum(1 for i in ids if speak(i) and rows[i].get('written_twin'))}
    detail = Counter()
    for i in lesson_ids:
        rv = rows[i].get('review_variant') or {}
        for k in set(re.findall(r'\b(yer|adam|kanal|məqsəd|rol|fakt|polyarlıq)\b', rv.get('change', ''))):
            detail[k] += 1
    out = {'ladder': sims, 'lessonTasks': len(lesson_ids), 'poolTasks': len(pool_ids),
           'lessonVariants': table(lesson_ids), 'poolVariants': table(pool_ids), 'lessonChangeParts': dict(detail),
           'speakingLesson': sum(1 for i in lesson_ids if speak(i)), 'examTasks': sum(len(p['ids']) for p in parts.values() if p['exam'])}
    path_ = os.path.join(OUT, 'C2_metrics.json')
    allm = json.load(open(path_, encoding='utf-8')) if os.path.exists(path_) else {}
    allm['memory'] = out
    allm.setdefault('meta', {})['memory'] = 'tools/c2_memory.py'
    json.dump(allm, open(path_, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if '--print' in sys.argv:
        for k, v in sims.items():
            print(k, [(x['age'], x['gap'], x['stageBefore']) for x in v])
        print(json.dumps({k: out[k] for k in out if k != 'ladder'}, ensure_ascii=False))


if __name__ == '__main__':
    main()
