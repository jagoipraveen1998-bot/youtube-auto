import sys,threading,http.server,socketserver,base64,subprocess
from functools import partial
from playwright.sync_api import sync_playwright
web='/tmp/wt/whatif/web'; out=sys.argv[1]; W,H=720,1280
class Hd(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,".js":"text/javascript"}
    def log_message(s,*a): pass
srv=socketserver.TCPServer(("127.0.0.1",0),partial(Hd,directory=web)); threading.Thread(target=srv.serve_forever,daemon=True).start()
ff=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-framerate","30","-c:v","mjpeg","-i","-","-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p",out],stdin=subprocess.PIPE)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); pg=br.new_page(); pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/lib/"); pg.add_script_tag(type="module",content="import {drawWorld} from '/three_world.js'; window.dw=drawWorld;"); pg.wait_for_function("!!window.dw")
    for a in sys.argv[2:]:
        w,t0,d,ex=a.split('|'); 
        for i in range(int(float(d)*30)):
            u=pg.evaluate("([w,t,ex])=>{const c=window.cv||(window.cv=document.createElement('canvas'));c.width=1080;c.height=1920;window.dw(c.getContext('2d'),w,t,eval('({'+ex+'})'));return c.toDataURL('image/jpeg',.93)}",[w,float(t0)+i/30,ex]); ff.stdin.write(base64.b64decode(u.split(',')[1]))
        print(w,flush=True)
    br.close()
ff.stdin.close(); ff.wait()
