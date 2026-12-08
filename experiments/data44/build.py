from pathlib import Path
import hashlib,base64
root=Path(__file__).resolve().parent
js='\n'.join((root/x).read_text() for x in ['profile.js','analysis.js','ui.js'])
assert '</script' not in js.lower()
h=base64.b64encode(hashlib.sha256(js.encode()).digest()).decode()
html=(root/'template.html').read_text().replace('SCRIPT_HASH',h).replace('SCRIPT_CONTENT',js)
(root/'Imoveyra_Data_44.html').write_text(html)
print('Standalone HTML bytes:',len(html.encode()))
