# Spielt „Station Nyx“ durch und macht Bildschirmfotos (Präfix n_).
# Aufruf: im Zielordner  python3 tools/playtest_nyx.py http://localhost:8765/ [de|en|fr|es|pt] [breite höhe]
from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1]; LANG=sys.argv[2] if len(sys.argv)>2 else 'de'
VW,VH=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (360,640)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':VW,'height':VH},device_scale_factor=3)
    pg.add_init_script("new MutationObserver(()=>{const b=document.querySelector('.msgNext');if(b&&!b.dataset.t){b.dataset.t=1;setTimeout(()=>b.click(),60);}}).observe(document,{subtree:true,childList:true})")  # Kapitelende: „Weiter“ antippen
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
    pg.wait_for_selector('#sEnd.on', timeout=15000); print('ENDE1:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='n_end1.png')
    pg.click('#bNext'); pg.wait_for_timeout(2500); pg.screenshot(path='n_intro2.png')
    for _ in range(8):
        try: pg.click('#bIntro',timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(400)
        if pg.is_visible('#sGame'): break
    # ===== Kapitel 2 =====
    pg.screenshot(path='n_k2_start.png')
    hot('luke'); msg('Luke:'); hot('b_bl'); msg('Beet:'); hot('b_fr'); pg.wait_for_timeout(300); pg.screenshot(path='n_kaktus.png'); close()
    hot('pumpe'); msg('Pumpe:'); hot('ranken'); msg('Ranken:'); hot('ventil'); msg('Ventil:')
    hot('verteiler'); pg.wait_for_timeout(300); pg.screenshot(path='n_rohr_start.png'); pg.click('#nyxPump'); pg.wait_for_timeout(200); print('Pumpe ohne Ventil:', pg.inner_text('.nyxMsg')[:80]); close()
    hot('schere'); hot('notiz'); item('notiz'); item('notiz'); pg.wait_for_timeout(300); pg.screenshot(path='n_notiz.png'); close()
    item('gartenschere'); hot('pumpe'); msg('Schere Pumpe zu:')
    item('gartenschere'); hot('ranken'); msg('Ranken:'); item('ventilrad'); hot('pumpe'); msg('Rad Pumpe:')
    item('ventilrad'); hot('ventil'); msg('Ventil:')
    hot('verteiler'); pg.wait_for_timeout(200); pg.click('#nyxPump'); pg.wait_for_timeout(200); print('Pumpe verstopft:', pg.inner_text('.nyxMsg')[:80]); close()
    item('multitool'); hot('pumpe'); msg('Pumpe auf:'); item('gartenschere'); hot('pumpe'); msg('Filter:')
    hot('verteiler'); pg.wait_for_timeout(200); pg.click('#nyxPump'); pg.wait_for_timeout(500); pg.screenshot(path='n_rohr_falsch.png'); print('Rohr falsch:', pg.inner_text('.nyxMsg')[:100])
    pg.wait_for_timeout(2600)
    rot=pg.evaluate("(async()=>{const e=await import('./js/engine.js'); return e.state.f.rot})()")
    ziel=[[0,0,0,0],[0,0,1,3],[0,1,3,rot[2][3]]]
    for r in range(3):
        for c in range(4):
            for _ in range((ziel[r][c]-rot[r][c])%4): pg.click(f'.nyxTile[data-r="{r}"][data-c="{c}"]'); pg.wait_for_timeout(30)
    pg.click('#nyxPump'); pg.wait_for_timeout(600); pg.screenshot(path='n_rohr_ok.png'); pg.wait_for_timeout(1300); msg('Wasser:'); pg.screenshot(path='n_k2_wasser.png')
    hot('mantel'); msg('Mantel:'); item('etikett'); item('etikett'); pg.wait_for_timeout(300); pg.screenshot(path='n_etikett.png'); close()
    for bt in ['b_bl','b_br','b_fl']:
        hot(bt); pg.wait_for_timeout(300); pg.screenshot(path=f'n_bluete_{bt}.png'); close()
    hot('lade'); pg.wait_for_timeout(200)
    for k in '1234': pg.click(f'#pad [data-k="{k}"]')
    pg.click('#pad [data-k="OK"]'); pg.wait_for_timeout(300); print('falscher Code, offen?', pg.is_visible('#mSafe.on'))
    for k in '4369': pg.click(f'#pad [data-k="{k}"]')
    pg.click('#pad [data-k="OK"]'); pg.wait_for_timeout(400); msg('Code:')
    hot('luke'); msg('Luke:'); item('algenstarter'); hot('reaktor'); msg('Reaktor:'); pg.wait_for_timeout(300); pg.screenshot(path='n_k2_algen.png')
    pg.click('#bHint'); pg.wait_for_timeout(200); pg.screenshot(path='n_hint2.png'); pg.click('#bNo')
    hot('luke'); msg('Luke:'); pg.wait_for_timeout(2000); pg.screenshot(path='n_kristall2.png'); close(); pg.wait_for_timeout(900)
    pg.wait_for_selector('#sEnd.on', timeout=15000); print('ENDE2:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='n_end2.png')
    pg.click('#bNext'); pg.wait_for_timeout(2500); pg.screenshot(path='n_intro3.png')
    for _ in range(8):
        try: pg.click('#bIntro',timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(400)
        if pg.is_visible('#sGame'): break
    # ===== Kapitel 3 =====
    pg.screenshot(path='n_k3_start.png'); print('INV3', pg.evaluate("[...document.querySelectorAll('.slot')].map(s=>s.dataset.i)"))
    hot('tuer3'); pg.wait_for_timeout(200); pg.screenshot(path='n_pad.png'); close()
    hot('mikroskop'); msg('Mikro leer:'); hot('tablet'); pg.wait_for_timeout(300); pg.screenshot(path='n_tablet.png'); close()
    hot('whiteboard'); pg.wait_for_timeout(300); pg.screenshot(path='n_wb.png'); close()
    hot('kuehl'); msg('Kühl:'); item('probe'); hot('zentrifuge'); msg('Zentri gefroren:')
    item('probe'); hot('thermo'); msg('Thermo:'); item('probe_warm'); hot('zentrifuge'); msg('Unwucht:')
    hot('lade3'); msg('Lade:'); item('objekttraeger'); item('probe_warm'); pg.wait_for_timeout(200); msg('Kombi zu früh:')
    item('roehrchen'); hot('zentrifuge'); msg('Leer zentri:'); item('roehrchen'); hot('spuele'); msg('Spüle:')
    item('wasserroehrchen'); hot('zentrifuge'); msg('Wasser:'); item('probe_warm'); hot('zentrifuge'); msg('Zentri:')
    hot('flasche'); msg('Flasche:'); item('faerbung'); item('probe_zentri'); pg.wait_for_timeout(200); msg('Färb zu früh:')
    item('objekttraeger'); item('probe_zentri'); pg.wait_for_timeout(200); msg('Präparat:')
    item('praeparat'); hot('mikroskop'); msg('ungefärbt:')
    item('faerbung'); item('praeparat'); pg.wait_for_timeout(200); msg('Gefärbt:')
    item('praeparat_gef'); hot('mikroskop'); pg.wait_for_timeout(300); pg.screenshot(path='n_mikro_unscharf.png')
    pg.evaluate("(()=>{const r=document.querySelector('.nyxFok'); r.value=72; r.dispatchEvent(new Event('input'))})()"); pg.wait_for_timeout(200); pg.screenshot(path='n_mikro_scharf.png'); close()
    hot('tuer3'); pg.wait_for_timeout(200)
    for t in ['kreis','quadrat','dreieck','stern']: pg.click(f'.nyxKey[data-t="{t}"]')
    pg.wait_for_timeout(300); print('Falsch:', pg.inner_text('.nyxMsg')[:70]); pg.click('.nyxKey[data-t="kreis"]'); pg.wait_for_timeout(100); print('Sperre:', pg.inner_text('.nyxMsg')[:50])
    pg.wait_for_timeout(3100)
    for t in ['dreieck','stern','kreis','quadrat']: pg.click(f'.nyxKey[data-t="{t}"]')
    pg.wait_for_timeout(500); msg('Tür:'); pg.screenshot(path='n_k3_offen.png'); pg.wait_for_timeout(1500); pg.screenshot(path='n_kristall3.png'); close(); pg.wait_for_timeout(900)
    pg.wait_for_selector('#sEnd.on', timeout=15000); print('ENDE3:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='n_end3.png')
    pg.click('#bNext'); pg.wait_for_timeout(2500); pg.screenshot(path='n_intro4.png')
    for _ in range(8):
        try: pg.click('#bIntro',timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(400)
        if pg.is_visible('#sGame'): break
    # ===== Kapitel 4 =====
    pg.screenshot(path='n_k4_start.png'); print('INV4', pg.evaluate("[...document.querySelectorAll('.slot')].map(s=>s.dataset.i)"))
    hot('fenster4'); msg('Fenster hell:'); hot('holo'); msg('Holo:'); hot('navlade'); msg('Lade:')
    hot('funk'); pg.wait_for_timeout(200); pg.click('.nyxSend'); pg.wait_for_timeout(150); print('Senden ohne:', pg.inner_text('.nyxMsg')[:70]); close()
    hot('fach'); msg('Fach:'); item('logbuch'); item('logbuch'); pg.wait_for_timeout(300); pg.screenshot(path='n_logbuch.png'); close()
    item('multitool'); hot('navlade'); msg('Nav:'); item('chip'); hot('holo'); pg.wait_for_timeout(300); pg.screenshot(path='n_holo.png'); close()
    hot('schalter'); pg.wait_for_timeout(300); msg('Schalter:'); pg.screenshot(path='n_k4_dunkel.png')
    hot('fenster4'); pg.wait_for_timeout(300); pg.screenshot(path='n_fenster.png'); close()
    hot('haken'); msg('Haken:'); item('headset_kaputt'); hot('funk'); msg('kaputt:'); close()
    hot('kiste'); msg('Kiste:'); item('headset_kaputt'); item('isolierband'); pg.wait_for_timeout(200); msg('Kombi:')
    item('headset'); hot('funk'); pg.wait_for_timeout(200)
    def setd(v):
        cur=pg.evaluate("(async()=>{const e=await import('./js/engine.js'); return e.state.f.dial})()")
        for k in range(3):
            for _ in range((v[k]-cur[k])%10): pg.click(f'.nyxDial[data-k="{k}"]'); pg.wait_for_timeout(20)
    setd([2,4,6]); pg.click('.nyxSend'); pg.wait_for_timeout(200); print('Falsch:', pg.inner_text('.nyxMsg')[:60]); pg.screenshot(path='n_funk_falsch.png')
    pg.click('.nyxSend'); pg.wait_for_timeout(100); print('Sperre:', pg.inner_text('.nyxMsg')[:40]); pg.wait_for_timeout(3100)
    setd([6,2,4]); pg.screenshot(path='n_funk_ok.png'); pg.click('.nyxSend'); pg.wait_for_timeout(600); msg('Erde:')
    pg.click('#bHint'); pg.wait_for_timeout(200); pg.screenshot(path='n_hint4.png'); pg.click('#bNo')
    pg.wait_for_timeout(2200); pg.screenshot(path='n_kristall4.png'); close(); pg.wait_for_timeout(900)
    pg.wait_for_selector('#sEnd.on', timeout=15000); print('ENDE4:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='n_end4.png')
    pg.click('#bNext'); pg.wait_for_timeout(2500); pg.screenshot(path='n_intro5.png')
    for _ in range(8):
        try: pg.click('#bIntro',timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(400)
        if pg.is_visible('#sGame'): break
    # ===== Kapitel 5 =====
    pg.screenshot(path='n_k5_start.png'); print('INV5', pg.evaluate("[...document.querySelectorAll('.slot')].map(s=>s.dataset.i)"))
    hot('kern'); msg('Kern heiß:'); hot('hebel'); msg('Hebel:'); hot('term'); msg('Term:')
    item('multitool'); hot('rohr'); msg('MT Rohr:'); item('isolierband'); hot('rohr'); msg('Leck:')
    item('armband'); hot('term'); pg.wait_for_timeout(300); pg.screenshot(path='n_chronik.png'); close()
    item('multitool'); hot('rack'); msg('Rack:'); pg.wait_for_timeout(1200); pg.screenshot(path='n_kristall5.png'); close()
    hot('kern'); pg.wait_for_timeout(300)
    def place(order):
        for k in range(5):
            if pg.query_selector(f'.nyxRSlot[data-s="{k}"] span'): pg.click(f'.nyxRSlot[data-s="{k}"]'); pg.wait_for_timeout(30)
        for k,c in enumerate(order): pg.click(f'.nyxRK[data-k="{c}"]'); pg.click(f'.nyxRSlot[data-s="{k}"]'); pg.wait_for_timeout(30)
    place(['kristall1','kristall2','kristall3','kristall4','kristall5']); pg.screenshot(path='n_ring_voll.png')
    pg.click('#nyxLoad'); pg.wait_for_timeout(1000); print('Ring falsch:', pg.inner_text('.nyxMsg')[:70]); pg.wait_for_timeout(3200)
    place(['kristall2','kristall4','kristall5','kristall1','kristall3']); pg.screenshot(path='n_ring_ok.png'); pg.click('#nyxLoad'); pg.wait_for_timeout(500); msg('Ring:'); pg.screenshot(path='n_k5_ring.png')
    pg.click('#bHint'); pg.wait_for_timeout(200); pg.screenshot(path='n_hint5.png'); pg.click('#bNo')
    hot('hebel'); pg.wait_for_timeout(800); pg.screenshot(path='n_k5_neu.png'); pg.wait_for_timeout(3300); pg.screenshot(path='n_finale.png')
    pg.click('#dClose'); pg.wait_for_timeout(900)
    pg.wait_for_selector('#sEnd.on', timeout=15000); print('ENDE5:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='n_end5.png')
    miss=pg.evaluate("[...(window.__trMiss||[])]"); print('UNEXACT',len(miss)); [print('  ',m.replace(chr(10),' ')[:150]) for m in miss[:20]]
    print('ERR',errs); b.close()
