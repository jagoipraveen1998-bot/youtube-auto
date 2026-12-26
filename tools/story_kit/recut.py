import json,sys,subprocess,re
from pathlib import Path
sys.path.insert(0,'.')
FPS=30
def lines_of(n):
    spec=json.loads(Path(f"whatif/story{n:03d}.json").read_text()); J=json.loads(subprocess.run(["git","show",f"HEAD:whatif/out/story{n:03d}_words.json"],capture_output=True,check=True).stdout)
    words=[w for l in spec["lines"] for w in l.split()]; assert J["words"]==words,n
    T=[list(x) if x else None for x in (J["times"] or [None]*len(words))]; dur=J["dur"]
    for k in range(len(T)):
        if T[k] is None:
            a=next((T[j][1] for j in range(k-1,-1,-1) if T[j]),0.0); nb=next(((j,T[j][0]) for j in range(k+1,len(T)) if T[j]),(len(T),dur)); g=(nb[1]-a)/(nb[0]-k+1); T[k]=[a+g*.1,a+g*.9]
    out=[];i=0
    for li,l in enumerate(spec["lines"]):
        m=len(l.split()); out.append((l,0.0 if li==0 else max(round(T[i][0],3)-.12,0),T[i+m-1][1])); i+=m
    return out,dur
def find(L):
    for i,(l,a,b) in enumerate(L[1:7],1):
        if re.match(r"(This is )?(the story of (us|tomorrow)|episode)\b",l,re.I) : return i
if __name__=="__main__":
    tot=0
    for n in range(2,121):
        try: L,d=lines_of(n)
        except Exception as e: print(n,"ERR",str(e)[:60]); continue
        i=find(L)
        if i is None:
            c=[(k,l) for k,(l,_,_) in enumerate(L[:9]) if 'pisode' in l or 'story of' in l.lower()]; print(n,"-",round(d),c[:2]); continue
        print(n,i,f"{L[i][1]:.1f}-{L[i+1][1]:.1f}",L[i][0][:80]); tot+=1
    print(tot)
