# Outlines for the small maps on the client pages -> src/data/karten.json
# Hamburg and Berlin districts, towns by postcode: © OpenStreetMap contributors (ODbL), via click_that_hood and yetzt/postleitzahlen.
# States and Colombian departments: Natural Earth (public domain). The Sierra Nevada is the mountain range between the towns named below.
import json, math, sys, re
from shapely.geometry import shape, Polygon, box
from shapely.ops import unary_union
T = sys.argv[1]  # folder with the downloaded files
J = lambda f: json.load(open(f'{T}/{f}'))
def feats(f, key='name'): return {x['properties'].get(key): shape(x['geometry']).buffer(0) for x in J(f)['features']}
W = 1000
class M:
    def __init__(s, b): s.x0, s.y0, s.x1, s.y1 = b; s.k = math.cos(math.radians((s.y0 + s.y1) / 2)); s.f = W / ((s.x1 - s.x0) * s.k); s.h = round((s.y1 - s.y0) * s.f); s.b = box(*b)
    def pt(s, x, y): return (x - s.x0) * s.k * s.f, (s.y1 - y) * s.f
    def path(s, g, tol=.7):
        g = g.intersection(s.b); out = ''
        for p in getattr(g, 'geoms', [g]):
            if p.geom_type != 'Polygon': continue
            for r in [p.exterior, *p.interiors]:
                q = Polygon([s.pt(*c[:2]) for c in r.coords]).simplify(tol)
                if q.is_empty or q.area < 6 or q.geom_type != 'Polygon': continue
                out += 'M' + 'L'.join((f'{x:.1f} {y:.1f}' if tol < .5 else f'{x:.0f} {y:.0f}') for x, y in list(q.exterior.coords)[:-1]) + 'z'
        return out
    def mid(s, g): c = g.intersection(s.b).representative_point(); return [round(v) for v in s.pt(c.x, c.y)]
def build(b, base, areas, views=None, tol=.7, labels=None):
    m = M(b); o = {'h': m.h, 'b': [m.path(g, tol) for g in base], 'a': {n: [m.path(g, tol), *m.mid(g)] for n, g in areas.items()}}
    if views: o['v'] = views  # middle of the picture and how wide it reaches, per area
    if labels: o['l'] = [[n, *m.mid(g)] for n, g in labels.items()]
    return o
O = {}
hh = feats('g_hamburg.geojson'); city = {k: v for k, v in hh.items() if v.centroid.x > 9.5}
ten = ['Blankenese', 'Rissen', 'Ottensen', 'Nienstedten', 'Othmarschen']; near = ten + ['Sülldorf', 'Iserbrook', 'Osdorf', 'Groß Flottbek', 'Lurup', 'Bahrenfeld']
O['elbvororte'] = build((9.688, 53.512, 9.972, 53.618), list(city.values()), {k: hh[k] for k in ten}, labels={k: hh[k] for k in ['Sülldorf', 'Iserbrook', 'Osdorf', 'Groß Flottbek', 'Lurup', 'Bahrenfeld', 'Finkenwerder']})
all_ = unary_union(list(city.values())).buffer(.0004)
O['hamburg'] = build((9.66, 53.385, 10.40, 53.75), list(city.values()), {'Hamburg': all_, 'Bramfeld': hh['Bramfeld']}, {'Hamburg': [490, 425, 1560], 'Bramfeld': [560, 330, 760]}, tol=.9, labels={'Altona': hh['Altona-Altstadt'], 'Harburg': hh['Harburg'], 'Bergedorf': hh['Bergedorf']})
be = feats('g_berlin.geojson'); u = lambda *n: unary_union([be[k] for k in n]).buffer(.0003)
plz = {}
for f in json.load(open(f'{T}/plzk.json')):
    c = f['properties'].get('postcode') or f['properties'].get('plz') or f['properties'].get('postal_code'); plz.setdefault(c, []).append(shape(f['geometry']).buffer(0))
town = lambda t: unary_union([g for c, l in plz.items() if t(c) for g in l]).buffer(.0003)
st = {x['properties']['name']: shape(x['geometry']).buffer(0) for x in J('ne1.json')['features'] if x['properties']['adm0_a3'] in ('DEU',)}
print([k for k in st])
berlin = unary_union(list(be.values())).buffer(.0004)
area = {'Pankow': u('Blankenburg', 'Blankenfelde', 'Buch', 'Französisch Buchholz', 'Heinersdorf', 'Karow', 'Niederschönhausen', 'Pankow', 'Prenzlauer Berg', 'Rosenthal', 'Stadtrandsiedlung Malchow', 'Weißensee', 'Wilhelmsruh'), 'Charlottenburg-Wilmersdorf': u('Charlottenburg', 'Charlottenburg-Nord', 'Grunewald', 'Halensee', 'Schmargendorf', 'Westend', 'Wilmersdorf'), 'Teltow': town(lambda c: c == '14513'), 'Falkensee': town(lambda c: c == '14612'), 'Steglitz-Zehlendorf': u('Dahlem', 'Lankwitz', 'Lichterfelde', 'Nikolassee', 'Steglitz', 'Wannsee', 'Zehlendorf', 'Schlachtensee'), 'Oranienburg': town(lambda c: c == '16515'), 'Leipzig': town(lambda c: c[:2] == '04'), 'Dresden': town(lambda c: c[:2] == '01')}
B = [522, 335, 330]; S = [470, 880, 760]
O['berlin'] = build((11.2, 50.2, 15.2, 53.4), [Polygon(max(getattr(st['Brandenburg'], 'geoms', [st['Brandenburg']]), key=lambda g: g.area).exterior)] + [st[k] for k in ( 'Sachsen', 'Sachsen-Anhalt', 'Thüringen')] + [berlin], area, {**{k: B for k in area}, 'Leipzig': S, 'Dresden': S}, tol=.16)
co = {x['properties']['name'] or 'x': shape(x['geometry']).buffer(0) for x in J('ne1.json')['features'] if x['properties']['adm0_a3'] == 'COL'}
sn = Polygon([(-74.20, 11.22), (-73.95, 11.31), (-73.57, 11.24), (-73.28, 11.17), (-73.02, 10.88), (-73.02, 10.70), (-73.25, 10.47), (-73.55, 10.28), (-73.80, 10.12), (-73.98, 10.30), (-74.13, 10.58), (-74.16, 10.98)]).buffer(.05).simplify(.004)
O['kolumbien'] = build((-79.3, -4.4, -66.6, 12.7), list(co.values()), {'Huila': co['Huila'], 'Sierra Nevada': sn, 'Kolumbien': unary_union([v for k, v in co.items() if v.centroid.x > -79.3]).buffer(.01)}, {'Huila': [350, 760, 900], 'Sierra Nevada': [480, 230, 800], 'Kolumbien': [529, 690, 2700]}, tol=.8)
json.dump(O, open('src/data/karten.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for k, v in O.items(): print(k, v['h'], sum(map(len, v['b'])), {n: a[1:] + [len(a[0])] for n, a in v['a'].items()})
