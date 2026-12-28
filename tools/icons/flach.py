# Peer, 28 December 2026: no glow on icons. Every gradient becomes one flat colour, shadows and light rims go. Run after build.py.
import re, glob
OWN = {'g': '#FF5E33', 'e': '#FF5E33', 'l': '#FFB899', 'p': '#FBEBDD', 'a': '#FBA63A', 'o': '#FBA63A', 'd': '#7F4527', 'm': '#D9AC88'}  # our own colours, unmixed
def rgb(c):
    c = c.strip().lstrip('#'); c = {'white':'ffffff','black':'000000'}.get(c, c)
    if len(c) == 3: c = ''.join(x*2 for x in c)
    return [int(c[i:i+2], 16) for i in (0, 2, 4)]
def attr(t, n, d=None):
    m = re.search(r'(?:^|[\s"])' + n + r'="([^"]*)"', t); return m[1] if m else d
for f in sorted(glob.glob('public/m/i/*.svg')):
    s = open(f, encoding='utf8').read(); flat = {}
    for m in re.finditer(r'<(linear|radial)Gradient\b([^>]*)>(.*?)</\1Gradient>', s, re.S):
        st = [(rgb(attr(x, 'stop-color', '#000')), float(attr(x, 'stop-opacity', '1') or 1), float((attr(x, 'offset', '0') or '0').rstrip('%') or 0)) for x in re.findall(r'<stop\b([^>]*)/?>', m[3])]
        # weight by opacity; the middle stop counts double because it carries the colour of the shape
        w = [max(o, .001) * (2.5 if 0 < i < len(st)-1 else 1) for i, (_, o, _) in enumerate(st)]; W = sum(w)
        c = [round(sum(k[0][j]*w[i] for i, k in enumerate(st))/W) for j in range(3)]; o = sum(k[1] for k in st)/len(st)
        k0 = attr(m[2], 'id')
        flat[k0] = (OWN[k0], 1) if k0 in OWN else ('#%02X%02X%02X' % tuple(c), o)
    s = re.sub(r'<(linear|radial)Gradient\b[^>]*>.*?</\1Gradient>', '', s, flags=re.S)
    s = re.sub(r'<filter\b.*?</filter>', '', s, flags=re.S); s = re.sub(r'\sfilter="[^"]*"', '', s)
    def use(m):
        c, o = flat[m[2]]; return f'{m[1]}="{c}"' + (f' {m[1]}-opacity="{o:.2f}"' if o < .97 else '')
    s = re.sub(r'(fill|stroke)="url\(#([^)]+)\)"', use, s)
    s = re.sub(r'<[a-z]+\b[^>]*>', lambda t: re.sub(r'\s(fill-opacity|stroke-opacity)="[^"]*"(?=.*\s\1=)', '', t[0], flags=re.S), s)  # never twice
    s = re.sub(r'(<[a-z]+\b[^>]*?) stroke="#fff" stroke-opacity="\.?\d+" stroke-width="\.\d+"', r'\1', s)  # light rim
    # painted reflections
    for d in ['M13.500 14A11', 'M50 106l-7', 'M56 72v26', 'M20 62A64', 'M20 5l4.300 11.700L20 21z', 'M16 12.500v8c0 3', 'M9 26.500a9', 'M38.500 88V57']: s = re.sub(r'<path d="' + re.escape(d) + r'[^>]*/>', '', s)
    if f.endswith('/pin.svg'): s = re.sub(r'<ellipse[^>]*/>', '', s)
    s = re.sub(r'<defs>\s*</defs>', '', s)
    assert 'url(#' not in s or 'clipPath' in s or 'mask' in s, f
    open(f, 'w', encoding='utf8').write(s)
