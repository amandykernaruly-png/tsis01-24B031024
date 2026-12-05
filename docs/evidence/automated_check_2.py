import json,re
from playwright.sync_api import sync_playwright
import pathlib
HERE=pathlib.Path(__file__).resolve().parent
base=(HERE.parent.parent/"src"/"index.html").as_uri()
r={}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1280,'height':800}); pg.goto(base)
    for l in ['kk','ru','en']:
        pg.click(f'[data-testid="lang-{l}"]')
        r[f'edu_{l}']=pg.inner_text('[data-section=education]')
        r[f'prj_{l}']=pg.inner_text('[data-section=projects]')
        r[f'pv_{l}']=pg.inner_text('[data-section=privacy]')
        r[f'untranslated_{l}']=pg.evaluate('''()=>{const l=document.documentElement.lang;return [...document.querySelectorAll("[data-i18n]")].filter(e=>!e.textContent.trim()).length}''')
        r[f'title_{l}']=pg.title()
    r['mailto']=pg.get_attribute('#email','href')
    ids=pg.eval_on_selector_all('a[href^="#"]','e=>e.map(a=>a.getAttribute("href").slice(1))')
    r['broken_anchors']=[i for i in ids if not pg.query_selector('#'+i)]
    r['n_anchors']=len(ids)
    txt=pg.inner_text('body')
    r['phone_like']=re.findall(r'(\+?\d[\d\s\-()]{8,}\d)',txt)
    b.close()
print(json.dumps(r,ensure_ascii=False,indent=1))
