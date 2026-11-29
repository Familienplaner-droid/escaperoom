# Spielt „Station Nyx“ durch und macht Bildschirmfotos (Präfix n_).
# Aufruf: im Zielordner  python3 tools/playtest_nyx.py http://localhost:8765/ [de|en|fr|es|pt] [breite höhe]
from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1]; LANG=sys.argv[2] if len(sys.argv)>2 else 'de'
VW,VH=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (360,640)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':VW,'height':VH},device_scale_factor=3)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('response',lambda r: errs.append('404 '+r.url) if r.status==404 else None)
    pg.goto(url); pg.evaluate(f"localStorage.clear();localStorage.setItem('eb:lang','{LANG}');localStorage.setItem('eb:tutorial','1')"); pg.reload(); pg.evaluate('window.__trMiss=new Set()'); pg.wait_for_timeout(800)
    pg.screenshot(path='n_lib.png')
    pg.click('.bk[data-k="2"]'); pg.wait_for_timeout(300); pg.screenshot(path='n_book.png')
    pg.click('#bPlay'); pg.wait_for_timeout(2500); pg.screenshot(path='n_intro.png'); pg.click('#bIntro'); pg.wait_for_timeout(500)
    def hot(i): pg.click(f'.h[data-id="{i}"]', force=True); pg.wait_for_timeout(150)
    def item(i): pg.click(f'.slot[data-i="{i}"]'); pg.wait_for_timeout(60)
    def close():
        for m in pg.query_selector_all('.modal.on [data-close]'): m.click()
        pg.wait_for_timeout(150)
    def msg(t=''): print(t, pg.inner_text('#msg').replace('\n',' ')[:120])
    def hint(t=''):
        st=pg.evaluate("(async()=>{const e=await import('./js/engine.js'); return null})()")
    # ===== Kapitel 1 =====
    pg.screenshot(path='n_k1_start.png')
    # Abkürzungen prüfen
    hot('tuer'); msg('Tür ohne Strom:'); hot('kasten'); msg('Kasten zu:'); hot('konsole'); msg('Konsole dunkel:')
    hot('spind'); msg('Spind:'); hot('kabel'); msg('Kabel:'); hot('k1'); msg('Kapsel Sela:')
    hot('kapsel'); msg('Kapsel:')
    item('armband'); bb=pg.locator('.h[data-id="spinde"]').bounding_box(); pg.mouse.click(bb['x']+bb['width']*.9,bb['y']+bb['height']*.5); pg.wait_for_timeout(200); msg('Fremder Spind:')
    item('armband'); hot('tuer'); msg('Armband Tür ohne Strom:')
    item('armband'); hot('spind'); msg('Eigener Spind:')
    item('taschenlampe'); hot('kabel'); msg('Lampe Kabel:')
    item('taschenlampe'); hot('konsole'); msg('Konsole:'); pg.wait_for_timeout(300); pg.screenshot(path='n_k1_flash.png')
    item('multitool'); hot('k2'); msg('Multitool Kapsel:')
    item('multitool'); hot('kasten'); msg('Kasten:')
    item('schaltplan'); item('schaltplan'); pg.wait_for_timeout(300); pg.screenshot(path='n_schaltplan.png'); close()
    hot('kasten'); pg.wait_for_timeout(300); pg.screenshot(path='n_kasten_leer.png')
    # falsche Belegung
    for k,c in enumerate(['rot','blau','gruen','gelb','weiss']):
        pg.click(f'.nyxFuse[data-c="{c}"]'); pg.click(f'.nyxSlot[data-s="{k}"]'); pg.wait_for_timeout(60)
    pg.screenshot(path='n_kasten_voll.png')
    pg.click('#nyxGo'); pg.wait_for_timeout(900); print('Falsch:', pg.inner_text('.nyxMsg')[:90]); pg.screenshot(path='n_kasten_falsch.png')
    for k,c in enumerate(['rot','blau','gruen','gelb','weiss']):
        pg.click(f'.nyxFuse[data-c="{c}"]'); pg.click(f'.nyxSlot[data-s="{k}"]'); pg.wait_for_timeout(40)
    pg.click('#nyxGo'); pg.wait_for_timeout(200); print('Sperre:', pg.inner_text('.nyxMsg')[:70]); pg.click('.nyxSlot[data-s="0"]'); close()
    hot('med'); msg('Med:'); item('filterkappe'); item('taschenlampe'); pg.wait_for_timeout(200); msg('Kombi:')
    item('uvlampe'); hot('kabel2'); msg('UV:'); pg.wait_for_timeout(300); pg.screenshot(path='n_k1_uv.png')
    for h in ['luefter','lampe','k4','auge','panel']: hot(h); msg(h+':')
    pg.click('#bHint'); pg.wait_for_timeout(200); pg.click('#bHintGo'); pg.wait_for_timeout(200); pg.screenshot(path='n_hint.png'); pg.click('#bNo')
    hot('kasten'); pg.wait_for_timeout(300)
    for k in range(5):
        if pg.query_selector(f'.nyxSlot[data-s="{k}"] img'): pg.click(f'.nyxSlot[data-s="{k}"]'); pg.wait_for_timeout(40)
    for k,c in enumerate(['gelb','weiss','gruen','blau','rot']):
        pg.click(f'.nyxFuse[data-c="{c}"]'); pg.click(f'.nyxSlot[data-s="{k}"]'); pg.wait_for_timeout(60)
    pg.screenshot(path='n_kasten_richtig.png'); pg.click('#nyxGo'); pg.wait_for_timeout(700); msg('Strom:'); pg.screenshot(path='n_k1_strom.png')
    hot('k1'); msg('Kapsel Sela Strom:'); hot('tuer'); msg('Tür:')
    item('armband'); hot('panel'); msg('Armband:'); pg.wait_for_timeout(2200); pg.screenshot(path='n_kristall.png')
    close(); pg.wait_for_timeout(900)
    print('ENDE1:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='n_end1.png')
    miss=pg.evaluate("[...(window.__trMiss||[])]"); print('UNEXACT',len(miss)); [print('  ',m.replace(chr(10),' ')[:150]) for m in miss[:20]]
    print('ERR',errs); b.close()
