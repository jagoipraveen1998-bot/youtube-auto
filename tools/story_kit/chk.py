import sys,threading,http.server,socketserver,base64
from functools import partial
from playwright.sync_api import sync_playwright
web='/tmp/wt/whatif/web'
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,".js":"text/javascript"}
    def log_message(s,*a): pass
srv=socketserver.TCPServer(("127.0.0.1",0),partial(H,directory=web)); threading.Thread(target=srv.serve_forever,daemon=True).start()
from PIL import Image; import io
with sync_playwright() as p:
    ims=[]
    br=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for w in sys.argv[1:]:
        pg=br.new_page(); er=[]
        pg.on("pageerror",lambda e:er.append(str(e)[:200])); pg.on("console",lambda m:er.append(m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'favicon' not in m.text else None)
        pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/lib/"); pg.add_script_tag(type="module",content="import {drawWorld} from '/three_world.js'; window.dw=drawWorld;"); pg.wait_for_function("!!window.dw")
        try: d=pg.evaluate("(w)=>{const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const x=cv.getContext('2d');window.dw(x,w,2,{cam:0});const s=document.createElement('canvas');s.width=270;s.height=480;s.getContext('2d').drawImage(cv,0,0,270,480);return s.toDataURL('image/jpeg',.85)}",w); ims.append(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))))
        except Exception as e: er.append(str(e)[:200])
        print(w,[x for x in er if '404' not in x][:2],flush=True); pg.close()
    br.close(); n=len(ims); c=9; o=Image.new('RGB',(270*c,480*((n+c-1)//c)))
    for i,m in enumerate(ims): o.paste(m,(i%c*270,i//c*480))
    o.save('/tmp/chk.jpg',quality=85)
