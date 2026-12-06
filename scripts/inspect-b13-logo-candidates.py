from urllib.request import Request,urlopen
from urllib.parse import urljoin
from html import unescape
from pathlib import Path
import re,json,io
from PIL import Image

out=Path('reports/b13-logo-candidates')
out.mkdir(parents=True,exist_ok=True)
def get(url):
    req=Request(url,headers={'User-Agent':'Mozilla/5.0 (compatible; ProductAssetAudit/1.0)'})
    with urlopen(req,timeout=35) as r:
        return r.read(),r.headers.get('Content-Type','')

entries=[]
def save(url,name):
    try:
        raw,typ=get(url)
        im=Image.open(io.BytesIO(raw));im.load()
        if im.width<40 or im.height<30:raise ValueError('image too small')
        if im.width>6000 or im.height>6000:raise ValueError('suspicious image dimensions')
        im.convert('RGBA').save(out/name)
        entries.append({'file':name,'url':url,'size':[im.width,im.height],'mode':im.mode,'status':'downloaded'})
        print('DOWNLOADED',name,im.size,url)
    except Exception as e:
        entries.append({'file':name,'url':url,'status':'failed','reason':str(e)[:250]})
        print('FAILED',name,str(e)[:200])

# This exact asset appears on the platform's own official pages.
save('https://assets.designs.ai/images/dsai-logo/mobile.webp','designsai-official-candidate.png')
save('https://designs.ai/favicon.ico','designsai-site-favicon.png')
save('https://designs.ai/images/dsai-logo/mobile.webp','designsai-site-logo.png')

# Discover only from the official web site; never borrow unrelated images.
try:
    raw,_=get('https://www.doodly.com/')
    doc=unescape(raw.decode('utf-8','replace'))
    urls=set()
    for match in re.findall(r'(?:src|data-src|content)\\s*=\\s*["\\x27]([^"\\x27]+\\.(?:png|webp|svg)(?:\\?[^"\\x27]*)?)',doc,re.I):
        if 'logo' in match.lower() and 'doodly' not in match.lower().replace('doodly.com',''):
            urls.add(urljoin('https://www.doodly.com/',match))
    # Site itself publicly identifies its logo as logowhite.png.
    for term in ['logowhite','logo','brand']:
        positions=[m.start() for m in re.finditer(term,doc,re.I)][:12]
        for position in positions:
            print('HTML FRAGMENT',term,repr(doc[max(0,position-160):position+200]))
    for match in re.findall(r'[a-zA-Z0-9_./:%?=&-]*logo[a-zA-Z0-9_./:%?=&-]*\\.(?:png|webp|svg)',doc,re.I):
        if len(match)<240: urls.add(urljoin('https://www.doodly.com/',match))
    candidates=sorted(urls,key=lambda x:(0 if 'logowhite' in x.lower() else 1,len(x)))
    print('OFFICIAL DOODLY LOGO CANDIDATES',json.dumps(candidates[:12]))
    for i,url in enumerate(candidates[:5]):
        if '.svg' in url.lower():continue
        save(url,f'doodly-official-candidate-{i+1}.png')
except Exception as e:
    print('DOODLY DISCOVERY FAILED',str(e)[:350])
    entries.append({'file':'doodly','status':'discovery-failed','reason':str(e)[:350]})
(out/'manifest.json').write_text(json.dumps(entries,indent=2))
