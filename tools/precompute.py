# pré-calcule les meilleurs builds pour les réglages par défaut (toutes les classes)
# usage : precompute.py <page.html> <sortie precomp.json> <version> [nombre de navigateurs en parallèle]
#   la page peut être la version téléchargeable (index.html) : les données du Google Sheet sont alors téléchargées (Internet nécessaire)
#   navigateur : variable CHROME (chemin), sinon Google Chrome sous Linux, sinon le Chromium de Playwright
import sys,json,re,os,pathlib
from playwright.sync_api import sync_playwright
from concurrent.futures import ThreadPoolExecutor
page,out,version=sys.argv[1:4]
URL=pathlib.Path(page).resolve().as_uri()
EXE=os.environ.get('CHROME') or ('/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None)
def launch(p): return p.chromium.launch(executable_path=EXE,args=['--no-sandbox']) if EXE else p.chromium.launch()
def ready(pg):
    # version téléchargeable sans données : bouton « Télécharger les données » puis rechargement
    pg.wait_for_timeout(500)
    if pg.evaluate("document.querySelector('main').hidden&&!!document.getElementById('dlBtn')"):
        with pg.expect_navigation(timeout=600000): pg.click('#dlBtn')
        pg.wait_for_function("!document.querySelector('main').hidden",timeout=600000)
    pg.wait_for_function("document.getElementById('busy').textContent===''",timeout=600000)
D=None
VER=[]
def job(arg):
    wi,chunk=arg
    res={}
    import os
    pf=f'{out}.part{wi}'
    if os.path.exists(pf): res=json.load(open(pf))
    with sync_playwright() as p:
        b=launch(p);pg=b.new_page()
        pg.goto(URL); ready(pg)
        pg.evaluate("localStorage.clear()")
        done={tuple(v['_t']) for v in res.values() if '_t' in v}
        for cls,obj,lvl in chunk:
            if (cls,obj,lvl) in done: continue
            pg.evaluate("o=>{const e=document.getElementById('obj');e.value=o;e.dispatchEvent(new Event('input'))}",obj); pg.fill('#lvl',str(lvl)); pg.evaluate(f"STC_pick({json.dumps(cls)})")
            pg.wait_for_timeout(80); pg.wait_for_function("document.getElementById('busy').textContent===''",timeout=600000)
            r=pg.evaluate("STC_last()"); VER[:]=[r['version']]; r['build']['_t']=[cls,obj,lvl]; res[r['key']]=r['build']; json.dump(res,open(pf,'w'))
            print(cls,obj,lvl,flush=True)
        b.close()
    return res
with sync_playwright() as p:
    b=launch(p);pg=b.new_page();pg.goto(URL);ready(pg)
    classes=pg.evaluate("STC.D.classes.map(c=>[c.name,c.promoted])"); b.close()
import os
ONLY=[x for x in os.environ.get('ONLY','').split(',') if x]  # classes à recalculer (vide = toutes)
tasks=[(c,o,l) for c,pr in classes for o in ('power','threat') for l in ([50,100] if pr else [40,50]) if not ONLY or c in ONLY]
N=int(sys.argv[4]) if len(sys.argv)>4 else 4
chunks=[(i,tasks[i::N]) for i in range(N)]
builds={}
with ThreadPoolExecutor(N) as ex:
    for r in ex.map(job,chunks): builds.update({k:{x:y for x,y in v.items() if x!='_t'} for k,v in r.items()})
version=VER[0] if VER else version
json.dump({'version':version,'builds':builds},open(out,'w'),separators=(',',':'))
print('builds',len(builds))
for i in range(N):
    try: os.remove(f'{out}.part{i}')
    except OSError: pass
