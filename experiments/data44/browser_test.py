from pathlib import Path
from playwright.sync_api import sync_playwright
import json
p=Path(__file__).resolve().parent
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    context=browser.new_context(offline=True,viewport={'width':360,'height':800},accept_downloads=True)
    page=context.new_page();errors=[];network=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:network.append(r.url) if r.url.startswith(('http:','https:')) else None)
    page.set_content((p/'Imoveyra_Data_44.html').read_text());page.click('#demo');page.click('#analyze');assert page.locator('#report').is_visible();assert 'age — numeric' in page.locator('#results').inner_text();assert 'Analysis complete.' in page.locator('#status').inner_text();print('PASS demo offline')
    with page.expect_download() as d:page.click('#export')
    report=json.loads(Path(d.value.path()).read_text());assert report['columns'][0]['statistics']['mean']==30;assert report['columns'][2]['statistics']['mean']==5;assert report['columns'][1]['categories'][0]['count']==3;print('PASS exported statistics')
    page.locator('#missing0').fill('[]');assert page.locator('#report').is_hidden();print('PASS stale results invalidated')
    page.locator('#file').set_input_files({'name':'test.csv','mimeType':'text/csv','buffer':b'x,y\n1,<img src=x onerror=alert(1)>\nNA,other'})
    page.locator('#role0').select_option('numeric');page.locator('#role1').select_option('category');page.click('#analyze');assert 'invalid numeric values: 1' in page.locator('#results').inner_text();assert page.locator('#results img').count()==0;print('PASS imported text inert, invalid numerical blocked')
    page.locator('#missing0').fill('["NA"]');page.click('#analyze');assert 'invalid numeric values' not in page.locator('#results').inner_text();print('PASS user missing code')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');print('PASS 360px viewport')
    page.click('#clear');assert page.locator('#report').is_hidden() and page.locator('#settings').is_hidden();print('PASS clear')
    assert not errors and not network,(errors,network);print('PASS zero external HTTP requests and page errors');browser.close()
