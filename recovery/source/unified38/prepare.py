"""Reuse verified Browser34 files or obtain the exact pinned assets."""
from pathlib import Path
from urllib.request import urlopen
import base64,hashlib,io,json,tarfile
ROOT=Path(__file__).resolve().parent; SITE=ROOT/'site/neural'
REV='cb3d680149bf9a3209564e1b27ab3bb355b65707'
INTEGRITY='sha512-tsTk4zVjImqdqjS8/AOZg2yNLd1z9S5v+7oUPpXaasDRwEDhB+xnglK1k5cad26lL5/ZIaeREgWWy0bs9y9pPA=='
def get(url):
    with urlopen(url,timeout=180) as r:return r.read()
def info(b):return {'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest()}
def main():
    pinned=json.loads((ROOT/'pinned-assets.json').read_text()); archive=None; reused=[]; downloaded=[]
    for name,expected in pinned.items():
        dest=SITE/name; previous=Path('/content/imoveyra-browser34/site')/name
        candidates=[dest,Path('/content/imoveyra-persistent36/site')/name,previous]
        if name.endswith(('tokenizer.json','model_quantized.onnx')):candidates.append(Path('/content/edgelite-compact-lab/model')/Path(name).name)
        b=next((p.read_bytes() for p in candidates if p.is_file() and info(p.read_bytes())==expected),None)
        if b is not None:reused.append(name)
        else:
            if name.startswith('models/'):
                b=get(f'https://huggingface.co/Xenova/all-MiniLM-L6-v2/resolve/{REV}/'+name.split('models/minilm/',1)[1])
            else:
                if archive is None:
                    meta=json.loads(get('https://registry.npmjs.org/@huggingface%2ftransformers/3.8.1'))
                    raw=get(meta['dist']['tarball']); actual='sha512-'+base64.b64encode(hashlib.sha512(raw).digest()).decode()
                    if actual!=INTEGRITY:raise ValueError('Pinned npm integrity mismatch')
                    archive=tarfile.open(fileobj=io.BytesIO(raw),mode='r:gz')
                member='package/dist/'+Path(name).name
                if name.endswith('LICENSE.txt'):member=next(m.name for m in archive.getmembers() if m.isfile() and m.name.lower() in ('package/license','package/license.txt','package/license.md'))
                b=archive.extractfile(member).read()
            downloaded.append(name)
        if info(b)!=expected:raise ValueError('Pinned asset mismatch: '+name)
        dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(b)
    if archive:archive.close()
    files={**pinned,**{name:info((SITE/name).read_bytes()) for name in ['index.html','install.mjs','lab.mjs','ranking.mjs','bridge.mjs']}}
    template=(ROOT/'neural-worker.template.js').read_text(); tag=hashlib.sha256((template+json.dumps(files,sort_keys=True)).encode()).hexdigest()[:24]
    cache='imoveyra-unified38-neural-'+tag
    (SITE/'sw.js').write_text(template.replace('__ASSETS__',json.dumps(files,sort_keys=True)).replace('__CACHE__',cache))
    manifest={'cache':cache,'revision':REV,'files':files,'cached_asset_bytes':sum(x['bytes'] for x in files.values()),'reused':reused,'downloaded':downloaded,'worker':info((SITE/'sw.js').read_bytes())}
    (ROOT/'asset-manifest.json').write_text(json.dumps(manifest,indent=2));print(json.dumps(manifest,indent=2))
if __name__=='__main__':main()
