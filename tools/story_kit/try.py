import json,sys,subprocess,glob,os,shutil
from PIL import Image
# args: world:cam:t0[:extra js] ...
S=[a.split(':',3) for a in sys.argv[1:]]; n=len(S)
json.dump({"id":"story900","scenes":"space","title":"t","lines":["one two three four"]*n,"sound":{"hits":{},"turn":"x","no_whoosh":[]},"slug":"t"},open('/tmp/wt/whatif/story900.json','w'))
open('/tmp/wt/whatif/web/plan_story900.js','w').write("export const V=["+",".join("{els:[{t:'w3d',world:'%s',cam:%s,t0:%s,%s}]}"%(x[0],x[1],x[2],x[3] if len(x)>3 else '') for x in S)+"];export const CLK="+json.dumps(["x"]*n)+";")
shutil.rmtree('/tmp/story900_frames',ignore_errors=True)
p=subprocess.run("cd /tmp/wt && timeout 560 python3 tools/whatif_render.py whatif/story900.json --board 2>&1 | grep -v accounts | grep -E 'Error:|js:' | cut -c1-200 | head -8",shell=True,capture_output=True,text=True); print(p.stdout[-1500:])
fs=sorted(glob.glob('/tmp/story900_frames/*.jpg')); W,H=340,604; c=min(n,6)
im=Image.new('RGB',(W*c,H*((n+c-1)//c)))
for i,f in enumerate(fs[:n]): im.paste(Image.open(f).resize((W,H)),(i%c*W,i//c*H))
im.save('/tmp/try.jpg',quality=88)
