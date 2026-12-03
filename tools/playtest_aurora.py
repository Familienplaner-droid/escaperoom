# Spielt „Die Aurora“ durch (bisher Kapitel 1) und macht Bildschirmfotos (360×640, Faktor 3).
# Aufruf: im Zielordner  python3 tools/playtest_aurora.py http://localhost:8765/ [de|en|fr|es|pt]
from playwright.sync_api import sync_playwright
import sys
url = sys.argv[1]; LANG = sys.argv[2] if len(sys.argv) > 2 else 'de'
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 360, 'height': 640}, device_scale_factor=3)
    pg.add_init_script("new MutationObserver(()=>{const b=document.querySelector('.msgNext');if(b&&!b.dataset.t){b.dataset.t=1;setTimeout(()=>b.click(),60);}}).observe(document,{subtree:true,childList:true})")
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'fonts' not in m.text else None)
    pg.goto(url); pg.evaluate(f"localStorage.clear();localStorage.setItem('eb:lang','{LANG}')"); pg.reload(); pg.evaluate('window.__trMiss=new Set()'); pg.wait_for_timeout(800)
    k = pg.evaluate("[...document.querySelectorAll('.bk[data-k]')].length") - 1
    pg.click(f'.bk[data-k="{k}"]'); pg.wait_for_timeout(300); pg.screenshot(path='a_book.png')
    pg.click('#bPlay'); pg.wait_for_timeout(2500); pg.screenshot(path='a_film.png'); print('FILM on:', pg.evaluate("document.getElementById('film').classList.contains('on')"))
    pg.click('#film'); pg.wait_for_timeout(300); pg.screenshot(path='a_intro.png'); pg.click('#bIntro'); pg.wait_for_timeout(500)
    for _ in range(5): pg.click('#tutNext'); pg.wait_for_timeout(150)
    pg.wait_for_timeout(1500); pg.screenshot(path='a_sued.png')
    def hot(i): pg.click(f'.h[data-id="{i}"]', force=True); pg.wait_for_timeout(150)
    def item(i): pg.click(f'.slot[data-i="{i}"]'); pg.wait_for_timeout(60)
    def msg(): return pg.inner_text('#msg').replace('\n', ' ')
    def nav(d): pg.click(f'.vNav[data-d="{d}"]'); pg.wait_for_timeout(700)
    def back(): pg.click('#bZoomOut'); pg.wait_for_timeout(750)
    def close():
        for m in pg.query_selector_all('.modal.on [data-close]'): m.click()
    def view(): return pg.evaluate("JSON.stringify([window.__s=undefined])") and pg.inner_text('#roomTitle')
    # Lupe zeigt auch die Pfeile
    hot('hutschachtel'); hot('stapel'); hot('schrank'); hot('haken'); pg.click('#bLook'); pg.wait_for_timeout(300); pg.screenshot(path='a_lupe.png'); print('LUPE:', msg())
    # Wischen nach rechts = West
    box = pg.query_selector('#stage').bounding_box()
    pg.mouse.move(box['x'] + 300, box['y'] + 200); pg.mouse.down(); pg.mouse.move(box['x'] + 80, box['y'] + 210, steps=6); pg.mouse.up(); pg.wait_for_timeout(250); pg.screenshot(path='a_pan.png'); pg.wait_for_timeout(500)
    pg.screenshot(path='a_west.png'); hot('ecke'); print('ECKE:', msg()); hot('saecke'); item('notizbuch'); hot('saecke'); print('NOTIZ:', msg())
    nav(1); hot('tuer'); print('TÜR:', msg()); hot('pult'); hot('plan'); pg.wait_for_timeout(800); pg.screenshot(path='a_bauplan.png'); hot('plan2'); back()
    nav(1); pg.wait_for_timeout(2500); pg.screenshot(path='a_ost.png'); hot('koffer'); pg.wait_for_timeout(800); pg.screenshot(path='a_stapel.png')
    hot('hutkoffer'); hot('mamakoffer'); pg.wait_for_timeout(800); hot('schloss'); pg.wait_for_timeout(200); pg.screenshot(path='a_schloss.png')
    pg.click('#rings button[data-r="0"][data-d="1"]'); pg.click('#bLockOpen'); pg.wait_for_timeout(300); print('FALSCH:', msg())
    for r, n in ((0, 3), (1, 1), (2, 2)):
        for _ in range(n): pg.click(f'#rings button[data-r="{r}"][data-d="1"]')
    pg.click('#bLockOpen'); pg.wait_for_timeout(400); print('KOFFER:', msg()); hot('inhalt'); pg.screenshot(path='a_koffer.png'); back(); back()
    hot('bullauge'); pg.wait_for_timeout(5000); pg.screenshot(path='a_bullauge.png'); hot('draussen'); back()
    nav(-1); nav(-1)
    item('stablampe'); hot('ecke'); print('LEINE:', msg()); item('englaender'); hot('saecke'); pg.wait_for_timeout(300); pg.screenshot(path='a_west2.png')
    hot('luke'); pg.wait_for_timeout(800); hot('hebel')
    print('HEBEL:', msg()); item('leine'); hot('schacht'); print('NO:', msg()); item('stablampe'); hot('schacht'); pg.wait_for_timeout(300); pg.screenshot(path='a_luke.png')
    pg.click('#bHint'); pg.wait_for_timeout(200); pg.click('#bHintGo'); pg.wait_for_timeout(200); print('HINT:', pg.inner_text('#hintBody')[:120].replace('\n', ' ')); pg.click('#bNo')
    item('leine'); item('haken'); item('leineHaken'); hot('schacht'); print('ENDE:', msg())
    pg.wait_for_timeout(3600); pg.screenshot(path='a_endpan.png'); print('PAN on:', pg.evaluate("document.getElementById('film').classList.contains('on')"))
    pg.wait_for_selector('#sEnd.on', timeout=15000); pg.screenshot(path='a_end.png'); print(pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon'))
    pg.click('#bToBook'); pg.wait_for_timeout(300); pg.screenshot(path='a_book2.png'); print('FILME:', pg.evaluate("document.querySelectorAll('.chap .film').length"))
    miss = pg.evaluate("[...(window.__trMiss||[])]"); print('UNEXACT', len(miss)); print('ERR', errs); b.close()
