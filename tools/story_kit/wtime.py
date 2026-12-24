import sys,re,threading,http.server,socketserver,subprocess,json
from functools import partial
from playwright.sync_api import sync_playwright
web=sys.argv[1]; frames=list(map(int,sys.argv[2].split(',')))
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,".js":"text/javascript"}
    def log_message(s,*a): pass
srv=socketserver.TCPServer(("127.0.0.1",0),partial(H,directory=web)); threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    br=p.chromium.launch(executable_path=__import__("os").environ.get("CP") or None,args=__import__("os").environ.get("XA","--use-angle=swiftshader").split()+["--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); pg=br.new_page(viewport={"width":1080,"height":1920}); pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_function("window.ready||window.err",timeout=240000)
    print(pg.evaluate("()=>{const g=document.createElement('canvas').getContext('webgl2');if(!g)return 'no gl';const e=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(e.UNMASKED_RENDERER_WEBGL)}"))
    for f in frames: print(f,pg.evaluate("f=>{const a=performance.now();window.renderFrame(f);const b=performance.now();const s=document.getElementById('c').toDataURL('image/jpeg',.97).length;return [Math.round(b-a),Math.round(performance.now()-b),s]}",f),flush=True)
    br.close()
