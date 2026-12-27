# The invented quarter behind the address card (Quelle.astro): blocks, houses with shadows, trees, a canal and a park. -> public/m/viertel.svg and viertel-dark.svg
import random, math
from shapely.geometry import LineString, Polygon, box, Point
from shapely.ops import unary_union
from shapely import affinity
random.seed(11); W, H = 960, 720
S = {  # name: (points, width, label position 0..1)
 'Marktstraße': ([(-20, 316), (220, 296), (480, 306), (740, 330), (990, 286)], 30, .2), 'Mühlengasse': ([(208, -20), (232, 160), (226, 296), (250, 480), (238, 760)], 17, .16),
 'Am Kanal': ([(-20, 566), (180, 548), (420, 566), (700, 540), (990, 566)], 20, .3), 'Lindenweg': ([(540, -20), (520, 150), (536, 308), (560, 430), (548, 560)], 18, .2),
 'Schulstraße': ([(-20, 132), (222, 150), (520, 146), (700, 118)], 16, .24), 'Gartenweg': ([(392, 146), (384, 300), (398, 430), (404, 566)], 11, .64), 'Kirchgasse': ([(700, 118), (742, 330), (752, 440), (760, 548)], 15, .6), 'Hafengasse': ([(80, 312), (92, 440), (84, 556)], 11, 0), 'Turmweg': ([(700, 118), (860, 60), (990, 70)], 14, 0),
 'Feldgasse': ([(240, 440), (398, 432), (556, 426), (752, 440)], 10, 0) }
def smooth(p, n=3):
    for _ in range(n): p = [p[0]] + [q for a, b in zip(p, p[1:]) for q in ((a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25), (a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75))] + [p[-1]]
    return p
L = {n: LineString(smooth(p)) for n, (p, w, l) in S.items()}
road = unary_union([L[n].buffer(S[n][1] / 2) for n in S]); water = Polygon(smooth([(-20, 604), (180, 588), (420, 606), (700, 580), (990, 604)], 3) + [(990, 668), (700, 640), (420, 668), (180, 650), (-20, 668)])
park = Polygon(smooth([(772, 330), (800, 322), (985, 290), (990, 540), (780, 540), (768, 440), (772, 330)])).buffer(-6); pond = Polygon([(p[0] * 58 + 882, p[1] * 34 + 452) for p in [(math.cos(t) * (1 + .16 * math.sin(3 * t)), math.sin(t)) for t in [i / 30 * 6.283 for i in range(30)]]])
frame = box(-20, -20, W + 20, H + 20); land = frame.difference(road.buffer(5)).difference(water.buffer(12)).difference(park.buffer(6))
blocks = [b for b in land.geoms if b.area > 900]
houses, trees = [], []
for b in blocks:
    ring = b.buffer(-3).difference(b.buffer(-30 if b.area > 9000 else -60)); x0, y0, x1, y1 = b.bounds
    ang = 0; cuts = []; x = x0
    # the ring of a block is cut into houses along both axes
    while x < x1: x += random.choice([26, 32, 38, 46]); cuts.append(LineString([(x, y0 - 9), (x + random.uniform(-3, 3), y1 + 9)]).buffer(.9))
    y = y0 + 34
    while y < y1 - 34: cuts.append(LineString([(x0 - 9, y), (x1 + 9, y + random.uniform(-3, 3))]).buffer(.9)); y += random.choice([28, 36, 44])
    for h in getattr(ring.difference(unary_union(cuts)), 'geoms', [ring]):
        if h.area > 150 and random.random() > .1:
            h = h.simplify(1.2).buffer(-.6)
            if h.geom_type == 'Polygon' and not h.is_empty: houses.append((h, random.choice([5, 7, 7, 9, 12])))
    yard = b.buffer(-38)
    for _ in range(int(yard.area / 900)):
        p = Point(random.uniform(x0, x1), random.uniform(y0, y1))
        if yard.contains(p): trees.append((p.x, p.y, random.uniform(6, 10)))
green = park.difference(pond.buffer(12))
for _ in range(150):
    p = Point(random.uniform(760, 985), random.uniform(290, 545))
    if green.buffer(-6).contains(p) and all(math.hypot(p.x - a, p.y - b) > (r + 5) for a, b, r in trees[-70:]): trees.append((p.x, p.y, random.uniform(7, 13)))
for n in ('Marktstraße', 'Am Kanal'):
    for i in range(1, 30):
        p = L[n].interpolate(i / 30, normalized=True); q = L[n].interpolate(min(1, i / 30 + .004), normalized=True); a = math.atan2(q.y - p.y, q.x - p.x) + math.pi / 2; o = S[n][1] / 2 + 3
        if 0 < p.x < W and road.buffer(-3).distance(Point(p.x + math.cos(a) * o, p.y + math.sin(a) * o)) > 1: trees.append((p.x + math.cos(a) * o, p.y + math.sin(a) * o, 5.5))
def d(g):
    return ''.join('M' + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in list(r.coords)[:-1]) + 'z' for p in getattr(g, 'geoms', [g]) for r in [p.exterior, *p.interiors])
def draw(dark):
    c = dict(bg='#26231F', block='#302C28', road='#4A443D', line='#5C554C', wat='#1E3338', wat2='#2A464C', park='#28301F', path='#454736', top=['#4B443C', '#544C43', '#5D544A'], side='#1B1815', tx='#D9D0C4', halo='#26231F', tree=['#3C4A2C', '#51623B', '#6B7E4E'], sh='#000', edge='#6E6457') if dark else dict(bg='#ECE5DA', block='#E6DDD0', road='#FFFFFF', line='#E9D9C0', wat='#AFCDD2', wat2='#C8DEE1', park='#CFDDBB', path='#EFEBD9', top=['#FBF6EE', '#F6EDE1', '#F1E4D4'], side='#C9B49C', tx='#5E5347', halo='#FFFFFF', tree=['#7E9A62', '#96B277', '#B3CB95'], sh='#6B4A2C', edge='#FFFFFF')
    o = f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {W} {H}"><defs><linearGradient id="w" x2="0" y2="1"><stop stop-color="{c["wat"]}"/><stop offset="1" stop-color="{c["wat2"]}"/></linearGradient></defs><rect width="{W}" height="{H}" fill="{c["bg"]}"/><path d="{d(unary_union(blocks))}" fill="{c["block"]}"/><path d="{d(water)}" fill="url(#w)" stroke="{c["side"]}" stroke-opacity=".5" stroke-width="2"/><path d="{d(park)}" fill="{c["park"]}"/>'
    o += f'<path d="M776 420C830 380 860 400 900 394S960 350 986 344M800 536c10-60 40-60 34-120" fill="none" stroke="{c["path"]}" stroke-width="6" stroke-linecap="round"/><path d="{d(pond)}" fill="url(#w)"/>'
    for i in range(7): x = 60 + i * 140; o += f'<path d="M{x} {628 + (i % 2) * 8}q16-6 32 0t32 0" fill="none" stroke="#fff" stroke-opacity="{.12 if dark else .6}" stroke-width="2" stroke-linecap="round"/>'
    for n in S: o += f'<path d="{"M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in L[n].simplify(.8).coords)}" fill="none" stroke="{c["road"]}" stroke-width="{S[n][1]}" stroke-linejoin="round"/>'
    o += f'<path d="{"M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in L["Marktstraße"].simplify(.8).coords)}" fill="none" stroke="{c["line"]}" stroke-width="2" stroke-dasharray="14 12"/>'
    for x in (238, 548, 758): o += f'<path d="M{x - 9} 570h18v92h-18z" fill="{c["road"]}"/>'  # bridges
    sh = side = ''; tops = {k: '' for k in c['top']}; ridge = ''
    for i, (h, z) in enumerate(houses):
        sh += d(affinity.translate(h, z * 1.15, z * 1.3)); side += d(affinity.translate(h, 0, 1.5)); t = affinity.translate(h, -z * .32, -z * .42); tops[c['top'][i % 3]] += d(t); x0, y0, x1, y1 = t.bounds
        if t.area > 420: a = t.centroid; ridge += f'M{x0 + 7:.0f} {a.y:.0f}H{x1 - 7:.0f}' if x1 - x0 > y1 - y0 else f'M{a.x:.0f} {y0 + 7:.0f}V{y1 - 7:.0f}'
    o += f'<path d="{sh}" fill="{c["sh"]}" fill-opacity="{.42 if dark else .2}"/><path d="{side}" fill="{c["side"]}"/>' + ''.join(f'<path d="{v}" fill="{k}" stroke="{c["edge"]}" stroke-width=".8" stroke-opacity="{.5 if dark else .9}"/>' for k, v in tops.items()) + f'<path d="{ridge}" stroke="{c["side"]}" stroke-opacity=".55" stroke-width="1.2"/>'
    o += ''.join(f'<circle cx="{x + r * .5:.0f}" cy="{y + r * .6:.0f}" r="{r:.1f}" fill="{c["sh"]}" fill-opacity=".2"/><circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="{c["tree"][0]}"/><circle cx="{x - r * .16:.1f}" cy="{y - r * .2:.1f}" r="{r * .74:.1f}" fill="{c["tree"][1]}"/><circle cx="{x - r * .32:.1f}" cy="{y - r * .38:.1f}" r="{r * .34:.1f}" fill="{c["tree"][2]}"/>' for x, y, r in trees)
    for n in S:
        if not S[n][2]: continue
        p = L[n].interpolate(S[n][2], normalized=True); q = L[n].interpolate(S[n][2] + .03, normalized=True); a = math.degrees(math.atan2(q.y - p.y, q.x - p.x)); a = a - 180 if a > 90 else a; 
        o += f'<text x="{p.x:.0f}" y="{p.y + 5:.0f}" transform="rotate({a:.1f} {p.x:.0f} {p.y:.0f})" text-anchor="middle" font-family="Inter Tight,Arial,sans-serif" font-size="{17 if S[n][1] > 25 else 14}" font-weight="600" fill="{c["tx"]}" stroke="{c["halo"]}" stroke-width="4" stroke-opacity=".85" paint-order="stroke" stroke-linejoin="round">{n}</text>'
    o += f'<text x="872" y="392" text-anchor="middle" font-family="Inter Tight,Arial,sans-serif" font-size="17" font-weight="600" fill="{c["tx"]}" stroke="{c["park"]}" stroke-width="5" paint-order="stroke">Stadtpark</text>'
    return o + '</svg>'
for n, k in (('viertel', 0), ('viertel-dark', 1)): open(f'public/m/{n}.svg', 'w').write(draw(k))
