"""Manual accuracy check of the action and thinking-form labels (c2_labels.py).
40 tasks drawn with random.seed(2026); each one read by hand (CSV 'Öyrənənin görəcəyi iş' + mode).
VERDICTS lists only the labels judged WRONG, with the label it should have; everything else was judged right.
Usage: python3 -B c2_sample_check.py
"""
import random, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from c2_common import load  # noqa
from c2_labels import label_all  # noqa

WRONG_ACTION = {}  # none found
WRONG_THINK = {
    'u5x_c15': 'anlama',    # reads 3 replies and infers who has a pen: understanding, not plain recognition
    'u3d3b_c03': 'tanıma',  # W1.forma copies the nationality from a note: copying, not recall
}

rows, csv_by, tags, D, parts = load()
order = [i for p in parts.values() for i in p['ids']]
L = label_all(rows, csv_by, tags, order)
random.seed(2026)
sample = random.sample(order, 40)
assert set(WRONG_ACTION) <= set(sample) and set(WRONG_THINK) <= set(sample)
a_ok = sum(1 for i in sample if i not in WRONG_ACTION)
t_ok = sum(1 for i in sample if i not in WRONG_THINK)
print(f'sample {len(sample)}: action right {a_ok}/{len(sample)}, thinking form right {t_ok}/{len(sample)}')
