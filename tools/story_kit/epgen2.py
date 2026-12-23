import json,re,os
H="const st = (s, at, o = {}) => ({ t: 'stamp', s, at, y: 330, px: 72, ...o });\nconst w = (world, cam, o = {}) => ({ t: 'w3d', world, cam, ...o });\nconst Y = '#ffc43d', G = '#3ddc84', R = '#ff3b3b', O = '#ff9f43', B = '#62c2ff', V2 = '#b07ae0';\nconst sub = (s, at, o = {}) => st(s, at, { y: 450, px: 58, ...o });\nconst ttl = (s, px, y = 520) => ({ t: 'text', s, y, px, col: Y });\n"
def fit(t,mx): return min(mx,int(930/ (0.66*len(t))))
def ep2(n,title,nxt,rows,nw,ti=2):
    import os
    f=f'whatif/queue/story{n:03d}.json'; f=f if os.path.exists(f) else f'whatif/story{n:03d}.json'
    L=json.load(open(f))['lines']; V=[];C=[]
    pass
    assert len(rows)==len(L)-1,(n,len(rows),len(L))
    for i,(w,clk,sts,*x) in enumerate(rows):
        els=[f"w({w})"]+([f"{{ t: 'shade', a: {x[0]} }}"] if x and x[0] else [])
        if i==ti: els+=["st('EPISODE %d', 0, { col: R })"%n, "ttl(%s, %d)"%(json.dumps(title,ensure_ascii=False),fit(title,104))]
        words=[re.sub(r"[^a-z0-9]","",a.lower()) for a in L[i].split()]
        for k,(txt,cue,col) in enumerate(sts):
            cu=[re.sub(r"[^a-z0-9]","",a.lower()) for a in cue.split()]
            at=next((q for q in range(len(words)) if words[q:q+len(cu)]==cu),None); (at is None) and print('SOFT',n,i,cue,'|',L[i]); at=at or 0
            els.append("%s(%s, %d, { px: %d, col: %s })"%('st' if k==0 else 'sub',json.dumps(txt,ensure_ascii=False),at,fit(txt,86 if k==0 else 64),col))
        V.append("{ els: ["+", ".join(els)+"] }"); C.append(clk)
    V.append("{ els: [w(%s), st('EPISODE %d', 0, { y: 380, px: 80, col: R }), ttl(%s, %d, 560)] }"%(nw,n+1,json.dumps(nxt,ensure_ascii=False),fit(nxt,100))); C.append('COMING NEXT')
    open(f'whatif/web/plan_story{n:03d}.js','w').write(H+"export const V = [\n  "+",\n  ".join(V)+"\n];\nexport const CLK = "+json.dumps(C,ensure_ascii=False)+";\n")
