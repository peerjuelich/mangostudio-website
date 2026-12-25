# every internal link of the built site, page by page: does its target exist?
import re,os,sys,glob,html,urllib.parse
R=(sys.argv+['dist'])[1]; bad={}; n=0
red=open(R+'/_redirects').read().split() if os.path.exists(R+'/_redirects') else []
ids={}
def file(p):
    p=p.rstrip('/') or '/index'
    for c in (p,p+'.html',p+'/index.html'):
        if os.path.isfile(R+c): return R+c
for f in glob.glob(R+'/**/*.html',recursive=True):
    s=open(f).read(); ids[f]=set(re.findall(r'\bid="([^"]+)"',s))
for f in ids:
    s=re.sub(r'<script[\s\S]*?</script>','',open(f).read())
    for h in re.findall(r'<a\b[^>]*?\shref="([^"]*)"',s):
        h=html.unescape(h); h=h.replace('https://mangostudio.ai','',1)
        if re.match(r'(https?:|mailto:|tel:|//)',h): continue
        n+=1; p,_,a=h.partition('#'); p=urllib.parse.unquote(p.split('?')[0])
        t=f if not p else (file(p) if p.startswith('/') else None)
        if not t:
            if p in red: continue
            bad.setdefault(h,[]).append(f[len(R):])
        elif a and a not in ids.get(t,()): bad.setdefault(h+' (no anchor)',[]).append(f[len(R):])
print(n,'links,',len(bad),'broken targets')
for k,v in list(bad.items())[:40]: print(k,'|',len(v),v[:2])
