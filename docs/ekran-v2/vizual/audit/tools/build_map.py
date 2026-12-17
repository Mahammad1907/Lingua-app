# -*- coding: utf-8 -*-
"""VIZUAL_XERITE_640.csv qurur. Girisler: 640 xerite + B_vizual_teq + lesson_concepts (teklif). Yalniz oxuyur."""
import csv, collections, re, os
from common import *
from lesson_stats import L
from lesson_concepts import parse
CONC, CORDER = parse()
m, b, p = load()

PLACE_BG = {
 'kafe': 'bg_cafe_table', 'kurs/sinif': 'bg_course_morning', 'ziyafət/ad günü': 'bg_party_room',
 'ev/mətbəx': 'bg_kitchen_table', 'otaq/rəf/dolab': 'kod:DrawnScene_room',
 'hava limanı': 'hd2:19-Airport.png', 'otel/resepsiya': 'hd2:16-Hotel.png', 'hostel': 'hd2:16-Hotel.png',
 'avtobus/dayanacaq': 'hd2:17-Bus-stop.png', 'qatar': 'hd2:18-Train.png',
 'idman zalı': 'new:bg_gym', 'ofis': 'new:bg_office', 'dil klubu': 'new:bg_language_club',
 'küçə/metro/park': 'new:bg_street', 'mağaza/bazar/kassa': 'new:bg_market', 'xəritə': 'kod:CountryMap',
 'qeydiyyat masası': 'bg_course_morning', 'masa/qapı': '',
}
CONC_BG = {'kurs': 'bg_course_morning', 'foye': 'bg_course_morning', 'kafe': 'bg_cafe_table', 'kassa': 'new:bg_cafe_counter',
 'party': 'bg_party_room', 'mətbəx': 'bg_kitchen_table', 'evqapı': 'hd2:15-Apartment.png', 'otel': 'hd2:16-Hotel.png',
 'hostel': 'hd2:16-Hotel.png', 'dayanacaq': 'hd2:17-Bus-stop.png', 'qatar': 'hd2:18-Train.png', 'hava': 'hd2:19-Airport.png',
 'gym': 'new:bg_gym', 'ofis': 'new:bg_office', 'klub': 'new:bg_language_club', 'küçə': 'new:bg_street', 'bazar': 'new:bg_market',
 'otaq': 'kod:DrawnScene_room', 'rəf': 'kod:DrawnScene_shelf', 'masa': 'kod:DrawnScene_table', 'xəritə': 'kod:CountryMap', 'çat': '', 'albom': ''}
BG_FAMILY = {  # fon -> yer ailesi (uygunluq olcusu ucun)
 'bg_cafe_table': {'kafe', 'mağaza/bazar/kassa'}, 'new:bg_cafe_counter': {'kafe', 'mağaza/bazar/kassa'},
 'bg_course_morning': {'kurs/sinif', 'qeydiyyat masası', 'masa/qapı'}, 'bg_party_room': {'ziyafət/ad günü'},
 'bg_kitchen_table': {'ev/mətbəx', 'otaq/rəf/dolab', 'masa/qapı'}, 'new:bg_gym': {'idman zalı', 'otaq/rəf/dolab'},
 'new:bg_language_club': {'dil klubu', 'xəritə'}, 'new:map_club_wall': {'dil klubu', 'xəritə'}, 'new:bg_home_door': {'ev/mətbəx', 'masa/qapı', 'ziyafət/ad günü', 'küçə/metro/park'},
 'new:bg_train': {'qatar', 'hostel'}, 'new:bg_street': {'küçə/metro/park', 'avtobus/dayanacaq'}, 'new:bg_hotel': {'otel/resepsiya', 'hostel'},
 'new:bg_airport': {'hava limanı'}, 'new:bg_market': {'mağaza/bazar/kassa', 'kafe'}, 'new:bg_office': {'ofis'},
 'new:bg_bus_stop': {'avtobus/dayanacaq'}, 'new:bg_hostel_reception': {'hostel', 'otel/resepsiya'},
 'kod:CountryMap': {'xəritə', 'dil klubu', 'hostel', 'hava limanı', 'qatar', 'avtobus/dayanacaq', 'kurs/sinif'}, 'new:map_club_wall': {'dil klubu', 'xəritə', 'kafe'}, 'new:map_city': {'xəritə', 'küçə/metro/park', 'kafe'},
 'kod:DrawnScene_room': {'otaq/rəf/dolab', 'ev/mətbəx', 'masa/qapı'}, 'kod:DrawnScene_shelf': {'otaq/rəf/dolab', 'kafe', 'ev/mətbəx'}, 'kod:DrawnScene_table': {'ev/mətbəx', 'masa/qapı', 'otaq/rəf/dolab'},
}
CROPS = ['tam kadr', 'sol-yaxın kəsik', 'sağ-yaxın kəsik', 'yuxarı-geniş kəsik']

def files_for(tokens_str):
    out = []
    for t in tokens(tokens_str):
        if t.startswith('kod:') or t.startswith('new:'): continue
        if t in ART: out += ART[t]
    return out

rows = []
lesson_state = {}
prev_first_bg = None
for k, d in L.items():
    short = d['short']; c = CONC[short]
    seq = d['rows']
    prev_sahne = None; cams = []; places = []; bgcount = collections.Counter(); vcount = collections.Counter(); prevfig = None
    first_sahne_done = False
    for i, (x, bt) in enumerate(seq):
        tag = bt['tag']; screen = ekran(x['Yeni ekran']); mode = mode_code(x['Yeni rejim'])
        text = x['Yeni situasiya mətni']
        place = place_of(text); psrc = 'xəritə mətni'
        if place == 'göstərilmir' and bt['bg']:
            fam = BG_FAMILY.get(bt['bg'], set()); place = sorted(fam)[0] if fam else 'göstərilmir'; psrc = 'B-teq (fon)'
        if place == 'göstərilmir':
            psrc = 'təklif'; place = 'göstərilmir (təklif: dərsin əsas yeri: %s)' % c['main'][1].split(',')[0]
        # fon
        bg = bt['bg']; bsrc = 'B-teq'
        if tag == 'sahne' and not bg:
            pp = place_of(text)
            alt = PLACE_BG.get(pp, '')
            if not alt: alt = CONC_BG.get(c['main'][0], '')
            bg = alt; bsrc = 'təklif' if alt else 'yoxdur'
            fon_txt = ('təklif: ' + alt) if alt else 'yoxdur (B-də boş; təklif yoxdur)'
        elif tag == 'sahne': fon_txt = bg
        elif tag == 'yungul': fon_txt = 'yoxdur (çat/avatar)'; bsrc = 'B-teq'
        else: fon_txt = 'yoxdur'; bsrc = 'B-teq'
        # personajlar
        figs = bt['figures']; fsrc = 'B-teq'
        if not figs:
            nm = [n for n in ('İlora', 'Lamir', 'Tessa') if re.search(n[:3].lower(), text.lower())]
            if tag == 'sekilsiz': fsrc = 'B-teq'; fig_txt = 'yoxdur'
            elif nm and tag != 'sekilsiz': fig_txt = 'mətndə adı çəkilən: ' + ', '.join(nm) + ' (B-də fiqur yoxdur)'; fsrc = 'xəritə mətni'
            else: fig_txt = 'yoxdur'
        else: fig_txt = figs
        cam = camera(tag, screen, mode, figs, bt['props'], bg if tag == 'sahne' else '')
        # interaktiv
        inter = mode_object(mode); props = bt['props']
        inter_txt = inter + ((' | əşya: ' + props) if props else '')
        # movcud sekiller
        ex = []
        if tag != 'sekilsiz':
            ex += files_for(figs) + files_for(props)
            if bt['bg'] and not bt['bg'].startswith(('kod:', 'new:')): ex += files_for(bt['bg'])
        ex = list(dict.fromkeys(ex))
        hdnote = []
        if bg.startswith('hd2:'): hdnote.append('hd2 qaralaması: ' + bg[4:] + ' (tətbiqdə yoxdur)')
        if bt['bg'].startswith('new:') and bt['bg'][4:] in HD_BG: hdnote.append('hd2 qaralaması: ' + HD_BG[bt['bg'][4:]] + ' (tətbiqdə yoxdur)')
        kod = [t[4:] for t in tokens(bt['figures'] + '|' + bt['props'] + '|' + bt['bg']) if t.startswith('kod:')]
        if kod: hdnote.append('kodla çəkilir: ' + ', '.join(dict.fromkeys(kod)))
        # yeni sekil
        needs = [t[4:] for t in tokens(bt['figures'] + '|' + bt['props'] + '|' + bt['bg']) if t.startswith('new:')]
        missing = [t for t in tokens(bt['figures'] + '|' + bt['props'] + '|' + bt['bg']) if not t.startswith(('new:', 'kod:')) and t not in ART]
        if tag == 'sahne' and bsrc == 'təklif' and bg.startswith('new:'): needs.append(bg[4:] + ' (təklif)')
        needs = list(dict.fromkeys(needs))
        need_txt = ('B-teq/təklif: ' + ', '.join(needs)) if needs else 'yoxdur'
        if missing: need_txt += ' | DİQQƏT fayl yoxdur: ' + ', '.join(missing)
        # variant (teklif)
        var = ''
        if tag == 'sahne':
            n = vcount[bg]; vcount[bg] += 1
            var = '%s | %s | işıq: %s' % (CROPS[n % 4], 'fiqur yeri: ' + ('sol' if n % 2 == 0 else 'sağ'), c['light'].split(',')[0])
        # review fərqi
        rv = ''
        # uygunluq olcusu
        mism = ''
        if tag == 'sahne' and bt['bg'] in BG_FAMILY:
            tp = place_of(text)
            if PHYSICAL(tp) and tp not in BG_FAMILY[bt['bg']]: mism = 'uyğunsuz: mətn=%s, fon=%s' % (tp, bt['bg'])
            else: mism = 'uyğun'
        # risk
        score = 0; why = []
        if tag == 'sekilsiz': risk = ('yox', 'şəkil yoxdur')
        else:
            if tag == 'sahne':
                rb = bt['bg']
                if rb: bgcount[rb] += 1
                if prev_sahne and rb and prev_sahne['bg'] == rb: score += 1; why.append('əvvəlki səhnə ilə eyni fon (%s)' % rb)
                if prev_sahne and figs and prev_sahne['figs'] == sorted(tokens(figs)): score += 1; why.append('əvvəlki səhnə ilə eyni fiqur dəsti')
                if rb and bgcount[rb] >= 3: score += 1; why.append('dərsdə bu fon %d-cü dəfə' % bgcount[rb])
                if not first_sahne_done and prev_first_bg and rb and rb == prev_first_bg: score += 1; why.append('əvvəlki dərsin ilk səhnəsi ilə eyni fon')
                first_sahne_done = True
            if len(cams) >= 3 and all(cc == cam for cc in cams[-3:]): score += 1; why.append('eyni kamera 4 tapşırıq ardıcıl (%s)' % cam)
            if tag == 'yungul' and i > 0 and figs and seq[i-1][1]['figures'] == figs: score += 1; why.append('əvvəlki tapşırıqla eyni avatar/poza')
            if len(places) >= 3 and PHYSICAL(place_of(text)) and all(pp == place_of(text) for pp in places[-3:]): score += 1; why.append('eyni yer 4 tapşırıq ardıcıl (%s)' % place_of(text))
            risk = (['yox', 'aşağı', 'orta', 'yüksək', 'yüksək'][min(score, 4)], '; '.join(why) or 'təkrar əlaməti yoxdur')
        if tag == 'sahne':
            prev_sahne = {'bg': bt['bg'], 'figs': sorted(tokens(figs))}
        cams.append(cam); places.append(place_of(text))
        # review variantdan vizual ferq
        rv_row = None
        rows.append(dict(
            id=x['Tapşırıq ID-si'], ders=short, bolme=x['Bölmə'], ekran=screen, rejim=x['Yeni rejim'],
            tag=tag, mekan=place, fon=fon_txt, fig=fig_txt, cam=cam, inter=inter_txt,
            hereket=x['Yeni rejim'].split(' ', 1)[1] if ' ' in x['Yeni rejim'] else mode,
            exist=' ; '.join(ex + hdnote) or 'yoxdur', need=need_txt, var=var, mism=mism,
            risk=risk[0], why=risk[1], psrc=psrc, bsrc=bsrc, fsrc=fsrc, review=x['Review variantı'], score=score,
            bg_raw=bt['bg'], bg_eff=bg, figs_raw=figs, place_raw=place_of(text), conc_main=c['main'][0],
        ))
    prev_first_bg = next((r['bg_raw'] for r in rows if r['ders'] == short and r['tag'] == 'sahne' and r['bg_raw']), prev_first_bg)

# review farqi (Review variantı sutunundan)
def changes(rv):
    mm = re.search(r'Dəyişən:\s*(.*?)(?:\sSituasiya:|$)', rv or '', re.S)
    if not mm: return [], ''
    seg = mm.group(1)
    keys = re.findall(r'(?:^|;\s*)([a-zəıöüçşğA-ZƏİÖÜÇŞĞ ]+?):', seg)
    return [k.strip() for k in keys], seg
for r in rows:
    ks, seg = changes(r['review'])
    if not ks: r['rvfark'] = 'review variantı xəritədə yoxdur'
    else: r['rvfark'] = seg.strip()[:160]
    r['rvkeys'] = ks

HEAD = ['Bölmə', 'Dərs günü', 'Tapşırıq ID', 'Ekran', 'Rejim', 'Vizual növ (B)', 'Məkan', 'Fon', 'Personajlar', 'Kamera planı', 'İnteraktiv əşya', 'Əsas hərəkət',
        'Mövcud şəkillər', 'Yeni şəkil ehtiyacı', 'Təkrar versiyasının vizual fərqi', 'Monotonluq riski', 'Mənbə',
        'Təklif: dərs kimliyi (əsas yer)', 'Təklif: fon variantı (kəsik/yer/işıq)', 'Ölçü: fon-mətn uyğunluğu']
def out_row(r):
    risk = '%s: %s' % (r['risk'], r['why'])
    src = 'Məkan=%s; Fon=%s; Personajlar=%s; Vizual növ=B-teq; Kamera=təklif (qayda); Əşya=B-teq+rejimdən; Hərəkət=xəritə rejimi; Fərq=xəritə (Review variantı); Risk=hesablanıb (qayda); Variant=təklif' % (r['psrc'], r['bsrc'], r['fsrc'])
    return [r['bolme'], r['ders'], r['id'], r['ekran'], r['rejim'], r['tag'], r['mekan'], r['fon'], r['fig'], r['cam'], r['inter'], r['hereket'],
            r['exist'], r['need'], r['rvfark'], risk, src, CONC[r['ders']]['main'][1], r['var'] or '—', r['mism'] or '—']
if __name__ == '__main__':
    with open(OUT + '/VIZUAL_XERITE_640.csv', 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.writer(f); w.writerow(HEAD)
        for r in rows: w.writerow(out_row(r))
    print(len(rows), collections.Counter(r['risk'] for r in rows))
