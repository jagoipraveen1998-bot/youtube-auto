import re
E={
29:{0:"'tablet', 0, { pict: 1 }",2:"'tablet', 4",3:"'tablet', 2",4:"'nile', 1",5:"'nile', 3",6:"'farm', 1",7:"'tablet', 1",9:"'scriptorium', 1, { scroll: 1 }",11:"'rome', 0",12:"'persepolis', 3",13:"'tablet', 5, { pict: 1 }",14:"'athens', 2",15:"'scriptorium', 2, { scroll: 1 }"},
30:{4:"'tablet', 6",10:"'army', 1, { kind: 'persia' }",11:"'farm', 2",12:"'farm', 0",13:"'army', 0, { kind: 'greek' }",15:"'army', 2, { kind: 'persia' }"},
31:{3:"'army', 0, { kind: 'persia' }",4:"'persepolis', 3",7:"'persepolis', 3, { t0: 6 }",8:"'wheels', 7",9:"'wheels', 7, { t0: 5 }",10:"'wheels', 7, { t0: 11 }",11:"'sumer', 5",13:"'army', 2, { kind: 'persia' }",15:"'athens', 4"},
32:{0:"'athens', 4",4:"'athens', 5",5:"'athens', 4, { t0: 6 }",7:"'athens', 5, { t0: 6 }",9:"'sumer', 5",10:"'athens', 3, { t0: 10 }",12:"'athens', 5, { t0: 12 }",13:"'army', 1, { kind: 'greek' }",14:"'athens', 4, { t0: 12 }"},
33:{2:"'collapse', 2, { day: 1 }",5:"'scriptorium', 2, { scroll: 1 }",6:"'athens', 2",8:"'scriptorium', 0, { scroll: 1 }",15:"'army', 0, { kind: 'greek' }"},
34:{3:"'scriptorium', 0, { scroll: 1 }",6:"'army', 1, { kind: 'greek' }",7:"'nile', 3",8:"'persepolis', 3",9:"'army', 2, { kind: 'greek' }",11:"'army', 0, { kind: 'greek' }",12:"'sumer', 0",13:"'wheels', 7"},
35:{3:"'india', 0, { t0: 3 }",7:"'wheels', 2",8:"'india', 1, { t0: 4 }"},
36:{2:"'army', 1, { kind: 'zhou' }",3:"'wheels', 2",6:"'shang', 4",7:"'wheels', 0",11:"'shang', 2",13:"'terracotta', 1, { t0: 6 }"},
37:{6:"'rome', 0, { t0: 9 }",9:"'army', 0",11:"'army', 1",12:"'army', 2"},
38:{8:"'army', 1",9:"'army', 0",12:"'army', 0, { t0: 6 }",13:"'wheels', 7",15:"'army', 2"},
39:{4:"'army', 0",5:"'army', 1",10:"'army', 2",11:"'scriptorium', 0, { scroll: 1 }",12:"'scriptorium', 1, { scroll: 1 }"},
40:{10:"'judea', 0",2:"'sumer', 0",4:"'persepolis', 3",13:"'stars', 0, { t0: 20 }"},
41:{15:"'judea', 0, { t0: 4 }",16:"'judea', 1",5:"'collapse', 2, { day: 1 }",7:"'army', 0",12:"'rome', 2, { t0: 16 }",13:"'scriptorium', 1, { scroll: 1 }"},
42:{0:"'judea', 0",1:"'judea', 1",2:"'judea', 0, { t0: 6 }",3:"'judea', 2",4:"'judea', 1, { t0: 7 }",5:"'judea', 2, { t0: 6 }",6:"'scriptorium', 0, { scroll: 1 }",7:"'rome', 2",12:"'scriptorium', 0"},
}
for n,m in E.items():
    f=f'/home/claude/youtube-auto/whatif/web/plan_story0{n}.js'; t=open(f).read(); a=t.index('export const V'); b=t.index('export const CLK'); v=t[a:b]
    st=[x.start() for x in re.finditer(r"\n\s*\{ ?(?=els)",v)]+[len(v)]; out=v[:st[0]]
    for i in range(len(st)-1):
        r=v[st[i]:st[i+1]]
        if i in m:
            j=r.index("w("); d=0
            for k in range(j+1,len(r)):
                d+= r[k]=='('; d-= r[k]==')'
                if d==0: break
            r=r[:j]+"w("+m[i]+")"+r[k+1:]
        out+=r
    open(f'/tmp/wt/whatif/web/plan_story0{n}.js','w').write(t[:a]+out+t[b:])
