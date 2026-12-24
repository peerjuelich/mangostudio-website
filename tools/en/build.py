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
for x,y in [('run on their own, even after', 'get handled, even after'), ('Receipts, quotes and data run on their own', 'Receipts, quotes and data entry, handled automatically'), ('Protection from attacks with and on AI', 'Protection from AI attacks, and for the AI you use'), ('protect your company from attacks with and on AI', 'protect your company from AI attacks, and the AI you use'), ('Protection from attacks with and on', 'Protection from attacks with and against'), ('in a structured, transparent way and at eye level', 'in a structured, transparent way and as equals'), ('Rather by WhatsApp', 'Or use WhatsApp'), ('so that it brings revenue, and makes sure brand and content convince', 'so that it brings in revenue, and makes sure the brand and content are convincing'), ('Calla REF makes its pilates app findable in three languages', "People can now find Calla REF's pilates app in three languages"), ('AI examples you operate yourself', 'AI examples you can try yourself'), ('Roof from the aerial photo', 'Measure a roof from an aerial photo'), ('New customer voices on a regular basis', 'New reviews on a regular basis'), ('texts that sell', 'copy that sells'), ('Texts by us', 'We write the copy'), ('Enquiries that arrive', 'Enquiries that reach you'), ('Moving without losses', 'Keep your rankings when you switch'), ('The entrance to the shop', "The shop's homepage"), ('What else you might ask us', 'Other questions you may have'), ("Who worked out the carrier's liability for your first truck?", 'Who is insuring your first truck?')]:
    T={a:b.replace(x,y) for a,b in T.items()}
T={a:re.sub(r'\bflat\b(?! rate)','apartment',b).replace('empty flats','empty apartments').replace(' an apartment',' an apartment').replace('a apartment','an apartment') for a,b in T.items()}
def ls(a,b):
    A=json.load(open(a)); return {A[int(l.split('|',1)[0])]:l.rstrip('\n').split('|',1)[1] for l in open(b)}
J=ls('/tmp/js.json','/home/claude/en/js.txt')
for l in open('/home/claude/mangostudio-website/tools/en/js2.txt'):
    if '\t' in l: a,b=l.rstrip('\n').split('\t'); J[a]=b
json.dump({'text':T,'js':J,'data':{**ls('/tmp/dj.json','/home/claude/en/data.txt'),', Altbau, ':', period building, floor ','. OG':''}},open('/home/claude/mangostudio-website/content/en.json','w'),ensure_ascii=False,indent=0)
print(len(T))
