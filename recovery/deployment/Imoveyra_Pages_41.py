from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import hashlib, json
import Imoveyra_Mobile_40_preview as preview

def build_pages(root, out):
    site = Path(root) / 'site'
    expected = {**preview.CORE_HASHES, **{'neural/'+k:v for k,v in preview.EXPECTED.items()}}
    assets = {}
    for name, meta in expected.items():
        data = (site / name).read_bytes()
        if len(data) != meta['bytes'] or hashlib.sha256(data).hexdigest() != meta['sha256']:
            raise ValueError('Integrity mismatch: '+name)
        assets[name] = data
    def patch(name, old, new):
        text = assets[name].decode('utf-8')
        if text.count(old) != 1: raise ValueError('Unexpected source: '+name)
        assets[name] = text.replace(old, new).encode('utf-8')
    patch('sw.js', "['index.html','manifest.webmanifest'", "['./','manifest.webmanifest'")
    patch('sw.js', "'c1cbe1bf1b2d3254'", "'pages41-c1cbe1bf1b2d3254'")
    patch('neural/sw.js', 'new URL(path,scope).href', "new URL(path==='index.html'?'./':path,scope).href")
    patch('neural/sw.js', 'const CACHE = \'imoveyra-unified38-neural-', 'const CACHE = \'imoveyra-unified38-neural-pages41-')
    manifest=json.loads(assets['manifest.webmanifest']); manifest['start_url']='./'
    assets['manifest.webmanifest']=json.dumps(manifest,indent=2).encode()
    assets['_headers']=b'/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: SAMEORIGIN\n  Referrer-Policy: no-referrer\n'
    assets['404.html']=b'<!doctype html><meta charset="utf-8"><title>Not found</title><p>File not found.</p>'
    assets['robots.txt']=b'User-agent: *\nDisallow: /\n'
    for name,data in assets.items():
        if len(data)>25*1024*1024: raise ValueError('Pages asset too large: '+name)
    with ZipFile(out,'w',ZIP_DEFLATED) as z:
        for name,data in assets.items(): z.writestr(name,data)
    with ZipFile(out) as z:
        assert z.testzip() is None and set(z.namelist())==set(assets)
    print('Verified original files:',len(expected),'ZIP files:',len(assets),'ZIP bytes:',Path(out).stat().st_size)
    return out
