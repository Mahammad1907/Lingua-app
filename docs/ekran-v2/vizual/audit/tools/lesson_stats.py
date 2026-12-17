# -*- coding: utf-8 -*-
import collections, json, sys
from common import *
m, b, p = load()
L = collections.OrderedDict()
for x in m:
    k = lesson_key(x); bt = b[x['Tapşırıq ID-si']]
    d = L.setdefault(k, {'rows': [], 'title': x['Dərs'], 'short': short_lesson(x)})
    d['rows'].append((x, bt))
if __name__ == '__main__':
    for k, d in L.items():
        pl = collections.Counter(place_of(x['Yeni situasiya mətni']) for x, _ in d['rows'])
        bg = collections.Counter(bt['bg'] for _, bt in d['rows'] if bt['bg'])
        tg = collections.Counter(bt['tag'][:2] for _, bt in d['rows'])
        fg = collections.Counter(f for _, bt in d['rows'] for f in tokens(bt['figures']))
        pr = collections.Counter(f for _, bt in d['rows'] for f in tokens(bt['props']))
        print(d['short'], d['title'].split(' (')[0], len(d['rows']), dict(tg))
        print('   yer:', dict(pl.most_common(5)), ' bg:', dict(bg.most_common(4)))
        print('   fig:', dict(fg.most_common(4)), ' pr:', dict(pr.most_common(3)))
