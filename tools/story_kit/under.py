import sys,threading,http.server,socketserver
from functools import partial
from playwright.sync_api import sync_playwright
web='/tmp/wt/whatif/web'
class Hd(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,".js":"text/javascript"}
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/three_world.js'):
            b=open(web+'/three_world.js').read().replace("  w.move(t, e);\n  drawNature(","  w.move(t, e); if (window.PRB) { const c = w.cam || w.camera, h = w.scene.userData.h; window.PRB = [c.position.x, c.position.y, c.position.z, h ? h(c.position.x, c.position.z) : -999]; return; }\n  drawNature(").encode(); s.send_response(200); s.send_header('Content-Type','text/javascript'); s.end_headers(); s.wfile.write(b); return
        super().do_GET()
srv=socketserver.TCPServer(("127.0.0.1",0),partial(Hd,directory=web)); threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    br=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); pg=br.new_page(); pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/lib/"); pg.add_script_tag(type="module",content="import {drawWorld} from '/three_world.js'; window.dw=drawWorld;"); pg.wait_for_function("!!window.dw")
    for w in sys.argv[1:]:
        for c in range(13):
            for t in (0,5):
                r=pg.evaluate("([w,c,t])=>{window.PRB=1;const x=document.createElement('canvas').getContext('2d');try{window.dw(x,w,t,{cam:c})}catch(e){return [0,0,0,-998,String(e).slice(0,80)]}return window.PRB}",[w,c,t])
                if r[3]>-900 and r[1]<r[3]+0.35: print(w,c,t,[round(q,1) for q in r[:4]],flush=True)
    br.close()
