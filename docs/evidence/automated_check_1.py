import json, re, os
from playwright.sync_api import sync_playwright
import pathlib
HERE=pathlib.Path(__file__).resolve().parent
base=(HERE.parent.parent/"src"/"index.html").as_uri()
res={}
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={'width':1280,'height':800})
    errs=[]; pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto(base)
    for l in ['kk','ru','en']:
        pg.click(f'[data-testid="lang-{l}"]')
        res[f'lang_{l}']=(pg.get_attribute('html','lang'), pg.title(), pg.inner_text('#intro .role'))
    res['sections']=[s for s in ['intro','education','subjects','activities','projects','plans','contact','privacy'] if pg.query_selector(f'[data-section="{s}"]')]
    res['meta']=(pg.query_selector('meta[charset]') is not None, pg.query_selector('meta[name=viewport]') is not None)
    res['imgs_noalt']=pg.eval_on_selector_all('img','e=>e.filter(i=>!i.alt).length')
    res['http_assets']=pg.eval_on_selector_all('[src],[href]','e=>e.map(x=>x.getAttribute("src")||x.getAttribute("href")).filter(u=>u&&u.startsWith("http://"))')
    res['errors']=errs
    # persistence
    pg.click('[data-testid="lang-kk"]'); pg.reload(); res['persist']=pg.get_attribute('html','lang')
    pg.screenshot(path=str(HERE/'desktop_kk.png'),full_page=True)
    m=b.new_page(viewport={'width':375,'height':800}); m.goto(base)
    for l in ['kk','ru','en']:
        m.click(f'[data-testid="lang-{l}"]')
        res[f'mobile_scroll_{l}']=m.evaluate('document.documentElement.scrollWidth')
    m.screenshot(path=str(HERE/'mobile_en.png'),full_page=True)
    # untranslated check: any element with data-i18n missing key
    keys=m.eval_on_selector_all('[data-i18n]','e=>e.map(x=>x.dataset.i18n)')
    res['n_keys']=len(keys)
    b.close()
print(json.dumps(res,ensure_ascii=False,indent=1))
