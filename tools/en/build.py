# Turns the translation lists into content/en.json: { page text } and { program text }.
import json,glob,re
K=json.load(open('/home/claude/en_keys.json')); T={}
for f in sorted(glob.glob('/home/claude/en/[0-9]*.txt')):
    for l in open(f):
        l=l.rstrip('\n')
        if '|' in l: i,t=l.split('|',1); T[K[int(i)]]=t
for l in open('/home/claude/mangostudio-website/tools/en/4.txt'):
    if '\t' in l: a,b=l.rstrip('\n').split('\t'); T[a]=b
T={a:re.sub(r'\b([Pp])eriod flat','\\1eriod apartment',b.replace('Mrs ','Ms ')) for a,b in T.items()}
def ls(a,b):
    A=json.load(open(a)); return {A[int(l.split('|',1)[0])]:l.rstrip('\n').split('|',1)[1] for l in open(b)}
json.dump({'text':T,'js':ls('/tmp/js.json','/home/claude/en/js.txt'),'data':ls('/tmp/dj.json','/home/claude/en/data.txt')},open('/home/claude/mangostudio-website/content/en.json','w'),ensure_ascii=False,indent=0)
print(len(T))
