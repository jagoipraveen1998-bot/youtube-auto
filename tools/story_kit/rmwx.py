import re,sys
# rmwx.py ep:line[:newwx] ...
for a in sys.argv[1:]:
    q=a.split(':'); n,l=int(q[0]),int(q[1]); p=f'/tmp/wt/whatif/web/plan_story{n:03d}.js'; s=open(p).read()
    i=s.index('export const V'); parts=re.split(r"(\n\s*\{ ?(?=els))",s[i:]); k=2+l*2; o=parts[k]; assert 'wx:' in o,(a,o[:80])
    if len(q)>2: o=re.sub(r"wx: '\w+'",f"wx: '{q[2]}'",o,count=1)
    else:
        o=re.sub(r"wx: '\w+', ","",o,count=1) if re.search(r"wx: '\w+', ",o) else re.sub(r",? ?\{ wx: '\w+' \}|, wx: '\w+'","",o,count=1)
    parts[k]=o; open(p,'w').write(s[:i]+''.join(parts)); print(a,o[:90])
