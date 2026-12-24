import re,subprocess,os,sys
from PIL import Image,ImageDraw
D='/tmp/wxt'; os.makedirs(D,exist_ok=True)
for n in range(int(sys.argv[1]),int(sys.argv[2])+1):
    s=open(f'/tmp/wt/whatif/web/plan_story{n:03d}.js').read()
    v=s[s.index('export const V'):s.index('export const CLK')]
    rows=re.split(r"\n\s*\{ ?(?=els)",v)[1:]
    ix=[i for i,r in enumerate(rows) if 'wx:' in r]
    if not ix: continue
    subprocess.run(['python3','tools/whatif_render.py',f'whatif/story{n:03d}.json','--board'],cwd='/tmp/wt',capture_output=True)
    b=Image.open(f'/tmp/story{n:03d}_board.jpg')
    for i in ix:
        x,y=(i%9)*230,(i//9)*409; t=b.crop((x,y,x+230,y+409)); ImageDraw.Draw(t).text((8,385),f"E{n} L{i} {re.search(r"wx: '(\w+)'",rows[i])[1]}",fill=(255,60,255)); t.save(f'{D}/{n:03d}_{i:02d}.png')
    print(n,flush=True)
