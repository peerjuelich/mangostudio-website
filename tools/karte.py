#!/usr/bin/env python3
# Turns an OpenStreetMap export (JSON) into the small model behind the Auftrags-Radar: python3 tools/karte.py export.json
# Metres from the centre, x east, z south. Data: OpenStreetMap contributors, ODbL.
import json, sys, math
d = json.load(open(sys.argv[1])); E = d['elements']
LA, LO = 53.24865, 10.4077; kx = math.cos(math.radians(LA)) * 111320; ky = 111320
N = {e['id']: ((e['lon'] - LO) * kx, -(e['lat'] - LA) * ky) for e in E if e['type'] == 'node'}
W = {e['id']: e for e in E if e['type'] == 'way'}
def pts(w): return [N[i] for i in w['nodes'] if i in N]
def area(p): return sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p))) / 2
def simp(p, tol=.35):
    if len(p) > 1 and p[0] == p[-1]: p = p[:-1]
    ch = True
    while ch and len(p) > 4:
        ch = False
        for i in range(len(p)):
            a, b, c = p[i - 1], p[i], p[(i + 1) % len(p)]; l = math.hypot(c[0] - a[0], c[1] - a[1]) or 1
            if abs((c[0] - a[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (c[1] - a[1])) / l < tol or math.hypot(b[0] - a[0], b[1] - a[1]) < .5: p = p[:i] + p[i + 1:]; ch = True; break
    return p
r1 = lambda v: round(v, 1)
flat = lambda p: [r1(c) for q in p for c in q]
B = []; seen = set()
def num(v):
    try: return float(str(v).split(';')[0].replace(',', '.').replace('m', ''))
    except: return 0
def build(p, t):
    p = simp(p)
    if len(p) < 3: return
    a = area(p)
    if abs(a) < 12: return
    if a < 0: p = p[::-1]
    cx = sum(q[0] for q in p) / len(p); cz = sum(q[1] for q in p) / len(p)
    if math.hypot(cx, cz * 1.12) > 300: return
    s = t.get('roof:shape', ''); k = {'gabled': 1, 'half-hipped': 1, 'gambrel': 1, 'quadruple_saltbox': 1, 'hipped': 2, 'pyramidal': 2, 'flat': 3, 'skillion': 3}.get(s, 0)
    o = {'across': 1, 'along': 2}.get(t.get('roof:orientation'), 0)
    ch = 1 if t.get('building') == 'church' or t.get('amenity') == 'place_of_worship' else 0
    B.append([flat(p), int(num(t.get('building:levels'))), k, o, ch, int(num(t.get('height')))])
for e in E:
    t = e.get('tags', {})
    if 'building' in t and t['building'] not in ('roof', 'no', 'construction', 'ruins'):
        if e['type'] == 'way' and len(e['nodes']) > 3: build(pts(e), t)
        elif e['type'] == 'relation':
            for m in e['members']:
                if m['type'] == 'way' and m.get('role') != 'inner' and m['ref'] in W and len(W[m['ref']]['nodes']) > 3 and W[m['ref']]['nodes'][0] == W[m['ref']]['nodes'][-1]: build(pts(W[m['ref']]), {**W[m['ref']].get('tags', {}), **t})
R = []; A = []; wd = {'primary': 9, 'secondary': 8.5, 'tertiary': 8, 'residential': 6.5, 'unclassified': 6.5, 'living_street': 6, 'pedestrian': 7, 'service': 3.6, 'footway': 1.8, 'path': 1.5}
for e in W.values():
    t = e.get('tags', {}); h = t.get('highway'); p = pts(e)
    if len(p) < 2: continue
    ring = e['nodes'][0] == e['nodes'][-1] and len(p) > 3
    g = t.get('leisure') in ('park', 'garden', 'pitch', 'playground') or t.get('landuse') in ('grass', 'cemetery', 'village_green', 'recreation_ground', 'flowerbed') or t.get('natural') in ('scrub', 'wood', 'grassland')
    if t.get('natural') == 'water' or t.get('waterway') == 'riverbank':
        if ring: A.append([2, flat(simp(p, .6))])
    elif h == 'pedestrian' and ring and t.get('area') == 'yes': A.append([0, flat(simp(p, .5))])
    elif g and ring: A.append([1, flat(simp(p, .6))])
    elif h in wd and not t.get('tunnel') and not t.get('indoor'): R.append([wd[h], flat(p)])
    elif t.get('waterway') in ('river', 'stream'): R.append([-14 if t['waterway'] == 'river' else -3, flat(p)])
for e in E:
    t = e.get('tags', {})
    if e['type'] == 'relation' and (t.get('natural') == 'water'):
        for m in e['members']:
            if m['type'] == 'way' and m['ref'] in W and m.get('role') != 'inner': A.append([2, flat(simp(pts(W[m['ref']]), .6))])
T = [flat([N[e['id']]]) for e in E if e['type'] == 'node' and e.get('tags', {}).get('natural') == 'tree']
json.dump({'b': B, 'r': R, 'a': A, 't': T}, open('src/scripts/stadt.json', 'w'), separators=(',', ':'))
print(len(B), len(R), len(A), len(T), [b[1:] + [round(abs(area(list(zip(b[0][::2], b[0][1::2])))))] for b in B if b[4]])
