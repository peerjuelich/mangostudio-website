"""Writes the Google review figures of the first named estate agency into every page that shows them.
Source: content/bewertungen.json. Run from the project folder: python3 tools/bewertungen.py, then python3 tools/en/build.py and the build.
Fails loudly when a place is no longer found, so that no page keeps an old figure unnoticed."""
import json, re, statistics as st, sys
B = json.load(open('content/bewertungen.json')); M = B['monat']; A = B['antworten']
rnd = lambda x: int(x + .5)
med = {c: rnd(st.median(v)) for c, v in A.items()}; alle = rnd(st.median([x for v in A.values() for x in v]))
de = lambda n: f'{n:,}'.replace(',', '.'); en = lambda n: f'{n:,}'
N = r'(?:rund |etwa )?[\d.,]+'; miss = []
def patch(path, rules):
    s = open(path).read()
    for pat, new, least in rules:
        s, k = re.subn(pat, new, s)
        if k < least: miss.append(f'{path}: {pat[:70]}')
    open(path, 'w').write(s)
rows = lambda f: [(rf'(<td>{c}</td><td>){N}(</td></tr>)', rf'\g<1>{f(n)}\g<2>', 1) for c, n in med.items()]
total = [(rf'(<td>Alle sechs Städte</td><td>){N}(</td></tr>)', rf'\g<1>{de(alle)}\g<2>', 1)]
head = [(r'(Median der Google-Bewertungen des zuerst genannten Maklers, )\w+ \d{4}', rf'\g<1>{M}', 1)]
patch('content/wissen/wie-viele-google-bewertungen.md', rows(de) + total + head + [(r'(Das haben wir im )\w+ \d{4}( in sechs Städten gezählt)', rf'\g<1>{M}\g<2>', 1), (r'(nur den Erhebungszeitraum im )\w+ \d{4}', rf'\g<1>{M}', 1)])
patch('content/wissen/wie-lange-bis-chatgpt-empfiehlt.md', rows(de) + total + head)
patch('content/wissen/mehr-google-bewertungen.md', rows(de))
# The test report keeps its October column and shows the newest month beside it.
patch('content/wissen/makler-in-chatgpt.md', [(r'(<th>Oktober 2026</th><th>)\w+ \d{4}(</th>)', rf'\g<1>{M}\g<2>', 1)] + [(rf'(<td>{c}</td><td>{N}</td><td>){N}(</td></tr>)', rf'\g<1>{de(n)}\g<2>', 1) for c, n in med.items()] + [(rf'(<td>Alle sechs Städte</td><td>{N}</td><td>){N}(</td></tr>)', rf'\g<1>{de(alle)}\g<2>', 1)])
L, H, X = med['Lüneburg'], med['Hamburg'], med['Berlin']
patch('content/wissen/mehr-eigentuemeranfragen-makler.md', [(rf'(in Lüneburg ){N}( Google-Bewertungen, in Hamburg ){N}( und in Berlin )\d[\d.]*\d', rf'\g<1>{de(L)}\g<2>{de(H)}\g<3>{de(X)}', 1)])
patch('src/data/landing-more.js', [(rf'(In Lüneburg hatte das zuerst genannte Büro ){N}( Google-Bewertungen, in Hamburg ){N}( und in Berlin )\d[\d.]*\d', rf'\g<1>{de(L)}\g<2>{de(H)}\g<3>{de(X)}', 1)])
patch('src/data/landing.js', [(rf"(\['{c}', '){N}(', ')", rf'\g<1>{de(med[c])}\g<2>', 1) for c in ['Lüneburg', 'Hannover', 'Hamburg', 'München', 'Berlin']] + [(rf"(zuerst nennt', '){N}( bei Google', '){N}( bei Google')", rf'\g<1>{de(L)}\g<2>{de(H)}\g<3>', 1), (rf"(zuerst nennt', '){N}( bei Google', 'Deutlich)", rf'\g<1>{de(X)}\g<2>', 1)])
patch('tools/en/4.txt', [(rf'(in Lüneburg ){N}( Google-Bewertungen, in Hamburg ){N}( und in Berlin )\d[\d.]*\d(.*\t.*had ){N}( Google reviews in Lüneburg, ){N}( in Hamburg and ){N}( in Berlin)', rf'\g<1>{de(L)}\g<2>{de(H)}\g<3>{de(X)}\g<4>{en(L)}\g<5>{en(H)}\g<6>{en(X)}\g<7>', 1)])
print(M, med, 'alle', alle)
if miss: sys.exit('NOT FOUND:\n' + '\n'.join(miss))
