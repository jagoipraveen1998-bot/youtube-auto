import re,json,os,sys,datetime
os.chdir('/tmp/wt'); src=open('/tmp/epgen.py').read(); src=src.replace("if words[q:q+len(cu)]==cu),None)","if words[q:q+len(cu)]==cu or words[q].startswith(''.join(cu))),None)"); exec(src)
FX={'A move':0}
YA='/home/claude/ya2/'
sc=re.split(r'\n?#(?=\d+\|)',open('/tmp/ep/scripts2.txt').read())[1:]; S={}
for e in sc:
    h,*L=e.strip().split('\n'); f=h.split('|'); S[int(f[0])]=(f,L)
PL={int(b.split('\n',1)[0]):b.strip().split('\n')[1:] for b in re.split(r'(?m)^#(?=\d+\n)',open('/tmp/ep/plans2.txt').read())[1:]}
def scene(s):
    p=s.split(None,2); return "'%s', %s"%(p[0],p[1])+(", { %s }"%p[2].replace('=',': ').replace(',',', ') if len(p)>2 else '')
only=[int(a) for a in sys.argv[1:]] or sorted(S)
import unicodedata
bad=0
for n in only:
    f,L=S[n]; name=f[4]; title=f[1]; tag=[t for t in [f[3]]]
    spec={"id":f"story{n:03d}","scenes":"space","title":title,"voice":{"gemini_voice":"Charon","max_pause":0.35,"persona":"a warm, awe-filled documentary narrator, deep and calm, like a top history and science explainer channel","style":f"Start with the very first line, '{' '.join(L[0].split()[:4])}', and read every line in order, exactly once. Confident, clear documentary pace with a sense of wonder; every number lands; slow down slightly on reveals. Leave a short silent pause of about half a second after every line"},"lines":L,"sound":{"hits":{},"turn":f[5],"no_whoosh":[]},"slug":re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',name).encode('ascii','ignore').decode().lower()).strip('-')}
    for p in (f'/tmp/wt/whatif/story{n:03d}.json',YA+f'whatif/queue/story{n:03d}.json'):
        json.dump(spec,open(p,'w'),ensure_ascii=False,indent=1)
    d=datetime.date(2026,12,24)+datetime.timedelta(days=n)
    kw=f[3].split(); hs="#future #shorts #"+''.join(kw[:3])
    ht=title if len(title)<62 else title
    up={"video":f"whatif/out/story{n:03d}.mp4","publish_at":f"{d}T12:00:00Z","title":f"{title} (The Story of Tomorrow, Ep {n-100})","description":f"{L[0]}\n\n{L[3]} {L[4]}\n\nThe Story of Tomorrow · Episode {n-100} of 20. Predictions, year by year, from 2027 to the end of the Sun. Each one is marked: almost sure, likely, or a guess. These are predictions, not facts.\n\n{hs} #future\n\nThis series was planned and written with the help of AI.\n\nSources: {f[6]}\n\nAll visuals are original 3D animations, not real images.","tags":[f[3],"the story of tomorrow","future predictions","future of the world","science shorts","twist tales"],"category_id":"27"}
    assert len(up['title'])<=100,(n,len(up['title']))
    json.dump(up,open(YA+f'whatif/queue/meta/upload_story{n:03d}.json','w'),ensure_ascii=False,indent=1)
    json.dump({"video":f"whatif/out/story{n:03d}.mp4","caption":f"{title}\n\n{L[0]}\n\nThe Story of Tomorrow · Episode {n-100} of 20. Predictions, not facts.\n\n#twisttales #thestoryoftomorrow #future #{''.join(kw[:3])} #science #reels"},open(YA+f'whatif/pending/ig_story{n:03d}.json','w'),ensure_ascii=False,indent=1)
    R=PL[n]; rows=[]
    if len(R)!=17: print('ROWS',n,len(R)); bad=1; continue
    for i,r in enumerate(R[:16]):
        c=r.split('|')
        if n==89 and 'EAST | WEST' in r: c=[c[0],c[1],'EAST · WEST>divided>Y']
        st=[tuple(q.split('>')) for q in c[2].split(';')] if len(c)>2 and c[2] else []
        for t in st:
            assert len(t)==3,(n,i,t)
            cu=[re.sub(r"[^a-z0-9]","",a.lower()) for a in unicodedata.normalize('NFKD',t[1]).split()]; w=[re.sub(r"[^a-z0-9]","",a.lower()) for a in L[i].split()]
            if not any(w[q:q+len(cu)]==cu or w[q].startswith(''.join(cu)) for q in range(len(w))): print('CUE',n,i,t[1],'|',L[i]); bad=1
        rows.append((scene(c[0]),c[1],st)+((float(c[3]),) if len(c)>3 else ()))
    if bad: continue
    nx=S[n+1][0][4] if n<120 else 'THE STORY OF TOMORROW'
    ep(n,name,nx,rows,scene(R[16].split(None,1)[1]))
    p=f'whatif/web/plan_story{n:03d}.js'; q=open(p).read().replace(f"EPISODE {n}'",f"EPISODE {n-100}'").replace(f"EPISODE {n+1}'",f"EPISODE {n-99}'")
    if n==120: q=q.replace("st('EPISODE 21', 0, { y: 380, px: 80, col: R })","st('THANK YOU', 0, { y: 380, px: 96, col: G })").replace('"COMING NEXT"','"20 OF 20"')
    open(p,'w').write(q)
print('done')
