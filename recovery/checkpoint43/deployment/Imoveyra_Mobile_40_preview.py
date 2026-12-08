"""Temporary static-only mobile test server for Unified38. No document upload endpoint."""
from pathlib import Path
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import hashlib, json, mimetypes, threading
from urllib.parse import urlsplit

CORE = ('index.html','manifest.webmanifest','icon-192.png','icon-512.png','sw.js')
NEURAL = ('index.html','install.mjs','lab.mjs','ranking.mjs','bridge.mjs','vendor/transformers.min.js','vendor/ort-wasm-simd-threaded.jsep.mjs','vendor/ort-wasm-simd-threaded.jsep.wasm','vendor/LICENSE.txt','models/minilm/tokenizer_config.json','models/minilm/config.json','models/minilm/tokenizer.json','models/minilm/onnx/model_quantized.onnx')
# Exact assets from the successful Unified38 report, not user-provided paths.
EXPECTED = json.loads('''{"vendor/transformers.min.js": {"bytes": 888173, "sha256": "aa5002b70e789798da263f5f99c62bd3e8fcd0c119258a493c40c180648365fa"}, "vendor/ort-wasm-simd-threaded.jsep.mjs": {"bytes": 44484, "sha256": "08fb86ec433c78bfb032c5d84a68b8e8e5a8d81268fa39e24314179a5767a5b9"}, "vendor/LICENSE.txt": {"bytes": 11358, "sha256": "cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30"}, "vendor/ort-wasm-simd-threaded.jsep.wasm": {"bytes": 21596019, "sha256": "c46655e8a94afc45338d4cb2b840475f88e5012d524509916e505079c00bfa39"}, "models/minilm/tokenizer_config.json": {"bytes": 366, "sha256": "9261e7d79b44c8195c1cada2b453e55b00aeb81e907a6664974b4d7776172ab3"}, "models/minilm/config.json": {"bytes": 650, "sha256": "7135149f7cffa1a573466c6e4d8423ed73b62fd2332c575bf738a0d033f70df7"}, "models/minilm/tokenizer.json": {"bytes": 711661, "sha256": "da0e79933b9ed51798a3ae27893d3c5fa4a201126cef75586296df9b4d2c62a0"}, "models/minilm/onnx/model_quantized.onnx": {"bytes": 22972370, "sha256": "afdb6f1a0e45b715d0bb9b11772f032c399babd23bfc31fed1c170afc848bdb1"}, "index.html": {"bytes": 864, "sha256": "110364e581b84ecfee23365c77d314fd6710f3c694e69cbe8daf39f62170c90b"}, "install.mjs": {"bytes": 1935, "sha256": "2b3a87652089bc246cc1b9bcdc0838da75f43d3f3fdf193a5e8207bf006d37a3"}, "lab.mjs": {"bytes": 1814, "sha256": "3a059294be3d29fbfe90e947ddb5bb487d4366f533893e22d37fb29d42279c1f"}, "ranking.mjs": {"bytes": 2129, "sha256": "de438f0626cb58c19c7534a3c76cf02689b602cf105f96fbfb39aa2b0d3a99a5"}, "bridge.mjs": {"bytes": 2332, "sha256": "6aeed0b8f8bb3adda7f12645e98686a36e31ba9e5ad050ec4967e49ffdeea409"}, "sw.js": {"bytes": 3320, "sha256": "45b5c2ce4db0f09b94b929c809384a53d30cac2626c45c876cbf832b6459b70e"}}''')
CORE_HASHES = json.loads('''{"index.html": {"bytes": 73335, "sha256": "0f1de915c49856b2b80cadb832be514139f53706ee4cff3c7542c7f97489587a"}, "manifest.webmanifest": {"bytes": 575, "sha256": "aea47f39185c64465a9db3003f8dd974d42660303f8515667d4b5887a360998b"}, "icon-192.png": {"bytes": 671, "sha256": "f71dc9d6fa15be81fe572263d771ef7b6a0162e11c30b410e72acdc8daa6228a"}, "icon-512.png": {"bytes": 2278, "sha256": "d0decbcc98f9f5aa174088e20b3c1215b45fba4898246e507cf2939f1dccbb39"}, "sw.js": {"bytes": 1318, "sha256": "c92a8024519ae8ae99806949d8866b9295e30d613f9259666496c5c530217133"}}''')

def digest(path):
    b=path.read_bytes(); return {'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest()}

def make_server(root,port=0):
    site=(Path(root)/'site').resolve(); mapping={}
    for name,meta in CORE_HASHES.items():
        p=site/name
        if digest(p)!=meta: raise ValueError('Core integrity mismatch: '+name)
        mapping['/'+name]=p
    for name,meta in EXPECTED.items():
        p=site/'neural'/name
        if digest(p)!=meta: raise ValueError('Neural integrity mismatch: '+name)
        mapping['/neural/'+name]=p
    mapping['/']=mapping['/index.html']; mapping['/neural/']=mapping['/neural/index.html']
    class Handler(BaseHTTPRequestHandler):
        def log_message(self,*a): pass
        def do_GET(self): self.serve(True)
        def do_HEAD(self): self.serve(False)
        def do_POST(self): self.send_error(405)
        def serve(self,body):
            u=urlsplit(self.path)
            p=mapping.get(u.path) if not (u.query or u.fragment or u.netloc or u.scheme) else None
            if p is None: self.send_error(404); return
            mime={'.mjs':'text/javascript','.js':'text/javascript','.wasm':'application/wasm','.webmanifest':'application/manifest+json','.onnx':'application/octet-stream'}.get(p.suffix,mimetypes.guess_type(p.name)[0] or 'application/octet-stream')
            self.send_response(200); self.send_header('Content-Type',mime); self.send_header('Content-Length',str(p.stat().st_size)); self.send_header('Cache-Control','no-store'); self.send_header('X-Content-Type-Options','nosniff'); self.send_header('Referrer-Policy','no-referrer'); self.send_header('X-Robots-Tag','noindex, nofollow'); self.send_header('X-Frame-Options','SAMEORIGIN'); self.end_headers()
            if body:
                try:
                    with p.open('rb') as f:
                        while b:=f.read(65536): self.wfile.write(b)
                except (BrokenPipeError,ConnectionResetError): pass
    return ThreadingHTTPServer(('127.0.0.1',port),Handler)

# Run only by the founder in the existing Colab session. The URL is public, not an auth boundary.
def start_preview(root='/content/imoveyra-unified38'):
    import os,platform,queue,re,subprocess,tempfile,time,urllib.request
    server=make_server(root)
    tunnel=None; tmp=tempfile.TemporaryDirectory(prefix='imoveyra-mobile40-')
    thread=threading.Thread(target=server.serve_forever,daemon=True); thread.start()
    def stop():
        if tunnel is not None and tunnel.poll() is None:
            tunnel.terminate()
            try: tunnel.wait(timeout=8)
            except subprocess.TimeoutExpired: tunnel.kill();tunnel.wait()
        server.shutdown();server.server_close();thread.join(timeout=3);tmp.cleanup()
    try:
        arch={'x86_64':'amd64','aarch64':'arm64'}.get(platform.machine())
        if not arch: raise RuntimeError('Unsupported Linux architecture: '+platform.machine())
        # Official release API and matching asset digest. Fail closed if metadata unavailable.
        req=urllib.request.Request('https://api.github.com/repos/cloudflare/cloudflared/releases/latest',headers={'User-Agent':'Imoveyra-mobile-test'})
        with urllib.request.urlopen(req,timeout=45) as r: release=json.load(r)
        asset=next(a for a in release['assets'] if a['name']=='cloudflared-linux-'+arch)
        expected=asset.get('digest','') or ''
        if not expected.startswith('sha256:'): raise RuntimeError('Official release digest unavailable; do not run an unverified download.')
        binary=Path(tmp.name)/'cloudflared'
        with urllib.request.urlopen(asset['browser_download_url'],timeout=180) as r: data=r.read()
        if len(data)!=asset['size'] or 'sha256:'+hashlib.sha256(data).hexdigest()!=expected: raise RuntimeError('Tunnel binary integrity mismatch')
        binary.write_bytes(data);binary.chmod(0o700)
        # A clean HOME avoids interference from any prior tunnel configuration.
        tunnel=subprocess.Popen([str(binary),'tunnel','--no-autoupdate','--protocol','http2','--url',f'http://127.0.0.1:{server.server_port}'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,bufsize=1,env={**os.environ,'HOME':tmp.name})
        q=queue.Queue(); logs=[]
        def collect():
            for line in tunnel.stdout:
                logs.append(line.rstrip());q.put(line)
        threading.Thread(target=collect,daemon=True).start()
        deadline=time.monotonic()+90;url=None
        while time.monotonic()<deadline:
            if tunnel.poll() is not None and q.empty(): break
            try: line=q.get(timeout=1)
            except queue.Empty: continue
            match=re.search(r'https://[a-z0-9-]+\.trycloudflare\.com',line)
            if match and match.group(0)!='https://api.trycloudflare.com':url=match.group(0)+'/';break
        if not url:raise RuntimeError('Tunnel URL unavailable:\n'+'\n'.join(logs[-15:]))
        # Confirm the remote URL serves the exact frozen core, not a gateway error page.
        ok=False
        for _ in range(12):
            try:
                with urllib.request.urlopen(url,timeout=8) as r: data=r.read()
                if hashlib.sha256(data).hexdigest()==CORE_HASHES['index.html']['sha256']:ok=True;break
            except Exception: pass
            time.sleep(2)
        if not ok:raise RuntimeError('Public HTTPS preview failed content verification.\n'+'\n'.join(logs[-12:]))
        print('VERIFIED PREVIEW URL:',url,flush=True)
        print('Temporary public link — use only fictional documents; stop the preview when finished.',flush=True)
        return {'url':url,'stop':stop,'server':server,'tunnel':tunnel,'logs':logs}
    except BaseException:
        stop();raise
