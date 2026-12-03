# Spielt „Das Auge des Jaguars“ durch und macht Bildschirmfotos.
import re
# Aufruf: im Zielordner  python3 tools/playtest_jaguar.py http://localhost:8765/ [de|en|fr|es|pt] [breite höhe]
from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1]; LANG=sys.argv[2] if len(sys.argv)>2 else 'de'
VW,VH=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (360,640)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':VW,'height':VH},device_scale_factor=3)
    pg.add_init_script("new MutationObserver(()=>{const b=document.querySelector('.msgNext');if(b&&!b.dataset.t){b.dataset.t=1;setTimeout(()=>b.click(),60);}}).observe(document,{subtree:true,childList:true})")  # Kapitelende: „Weiter“ antippen
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('response',lambda r: errs.append('404 '+r.url) if r.status==404 else None)
    pg.goto(url); pg.evaluate(f"localStorage.clear();localStorage.setItem('eb:lang','{LANG}');localStorage.setItem('eb:tutorial','1')"); pg.reload(); pg.evaluate('window.__trMiss=new Set()'); pg.wait_for_timeout(800)
    pg.screenshot(path='j_lib.png')
    pg.click('.bk[data-k="1"]'); pg.wait_for_timeout(300); pg.screenshot(path='j_book.png')
    pg.click('#bPlay'); pg.wait_for_timeout(2500); pg.screenshot(path='j_intro.png'); pg.click('#bIntro'); pg.wait_for_timeout(500)
    def hot(i): pg.click(f'.h[data-id="{i}"]', force=True); pg.wait_for_timeout(150)
    def item(i): pg.click(f'.slot[data-i="{i}"]'); pg.wait_for_timeout(60)
    def close():
        for m in pg.query_selector_all('.modal.on [data-close]'): m.click()
        pg.wait_for_timeout(150)
    def msg(t=''): print(t, pg.inner_text('#msg').replace('\n',' ')[:110])
    pg.screenshot(path='j_k1_dunkel.png')
    item('feldbuch'); item('feldbuch'); pg.wait_for_timeout(300); pg.screenshot(path='j_feldbuch.png'); close()
    # Abkürzungen prüfen
    hot('kiste'); msg('Kiste dunkel:'); hot('karte'); msg('Karte dunkel:'); hot('kissen'); msg('Kissen dunkel:')
    hot('mappe'); hot('blechkiste'); hot('dosen'); hot('becher')
    item('dose'); item('karbidlampe'); msg('Kombi-nein:')
    item('dose'); item('federmesser'); item('karbid'); item('karbidlampe')
    item('lampeK'); hot('leck'); msg('Lampe am Leck:')
    item('becher'); hot('leck'); item('lampeK'); item('becherW'); msg('Lampe:')
    pg.wait_for_timeout(300); pg.screenshot(path='j_k1_handlicht.png')
    item('karbidlampeAn'); hot('karte'); msg('Karte Handlicht:')
    item('karbidlampeAn'); hot('laterne'); pg.wait_for_timeout(400); pg.screenshot(path='j_k1_hell.png')
    hot('kissen'); item('seite1'); item('seite1'); pg.wait_for_timeout(300); pg.screenshot(path='j_seite1.png'); close()
    hot('karte'); pg.wait_for_timeout(400); pg.screenshot(path='j_karte.png'); close()
    hot('kiste'); pg.wait_for_timeout(200)
    for k in '1234': pg.click(f'#pad [data-k="{k}"]')
    pg.click('#pad [data-k="OK"]'); pg.wait_for_timeout(300); print('falscher Code, Tresor offen?', pg.is_visible('#mSafe.on'))
    for k in '4317': pg.click(f'#pad [data-k="{k}"]')
    pg.click('#pad [data-k="OK"]'); pg.wait_for_timeout(400); msg('Code:'); pg.screenshot(path='j_k1_kiste.png')
    hot('kiste'); msg('Inhalt:')
    pg.click('#bHint'); pg.wait_for_timeout(200); pg.click('#bHintGo'); pg.wait_for_timeout(200); pg.screenshot(path='j_hint.png'); pg.click('#bNo')
    item('feldbuch'); item('feldbuch'); pg.wait_for_timeout(200); close()
    item('roehre'); hot('funk'); pg.wait_for_timeout(1800); pg.screenshot(path='j_funk.png'); pg.click('#dClose'); pg.wait_for_timeout(900)
    print('ENDE:', pg.inner_text('#endTitle')); pg.screenshot(path='j_end.png')
    pg.click('#bNext'); pg.wait_for_timeout(2500); pg.screenshot(path='j_intro2.png')
    for _ in range(8):
        if pg.is_visible('.h[data-id="tuer"]'): break
        try: pg.click('#bIntro',timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(500)
    # ===== Kapitel 2 =====
    pg.screenshot(path='j_k2_start.png')
    hot('tuer'); msg('Tür vorher:'); hot('relief'); msg('Relief vorher:')
    hot('rucksack'); hot('stumpf'); item('machete'); hot('lianen'); item('machete'); hot('stapel')
    item('kalebasse') if False else None
    hot('bruecke'); msg('Brücke kaputt:')
    item('liane'); hot('bruecke'); msg('Liane:'); hot('bruecke'); msg('Halb:')
    item('planken'); hot('bruecke2'); msg('Planken:')
    hot('nische'); item('kalebasse'); hot('wasser'); msg('Wasser oben:')
    item('kalebasse'); hot('treppe')
    item('kalebasseW'); hot('relief'); msg('Relief zu weit:')
    hot('bruecke'); msg('Rüber:'); pg.wait_for_timeout(300); pg.screenshot(path='j_k2_bruecke.png')
    item('kalebasseW'); hot('relief'); msg('Relief:')
    hot('relief'); pg.wait_for_timeout(300); pg.screenshot(path='j_relief.png'); close()
    hot('tuersturz'); pg.wait_for_timeout(300); pg.screenshot(path='j_sturz.png'); close()
    hot('tuer'); pg.wait_for_timeout(300); pg.screenshot(path='j_schloss.png')
    pg.click('#jPress'); pg.wait_for_timeout(300); msg('Falsch:')
    want=['fledermaus','jaguar','frosch','affe']; order=['jaguar','affe','tukan','schlange','frosch','fledermaus']
    hot('tuer'); pg.wait_for_timeout(200)
    for i,w in enumerate(want):
        for _ in range(6):
            cur=pg.get_attribute(f'.jDisc[data-i="{i}"] img','src').split('kopf_')[1].split('.')[0]
            if cur==w: break
            pg.click(f'.jDisc[data-i="{i}"]'); pg.wait_for_timeout(40)
    pg.screenshot(path='j_schloss2.png'); pg.click('#jPress'); pg.wait_for_timeout(700); msg('Tür:'); pg.screenshot(path='j_k2_offen.png')
    pg.wait_for_timeout(3000)
    print('ENDE2:', pg.inner_text('#endTitle'))
    pg.click('#bNext'); pg.wait_for_timeout(1500); pg.screenshot(path='j_intro3.png')
    for _ in range(8):
        try: pg.click('#bIntro',timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(400)
        if pg.is_visible('#sGame'): break
    # ===== Kapitel 3 =====
    pg.screenshot(path='j_k3_start.png')
    hot('himmel'); msg('Himmel ohne Kompass:'); hot('rad'); msg('Rad ohne Griff:'); hot('maul'); msg('Maul dunkel:')
    hot('stele'); msg('Stele Wurzeln:'); item('machete'); hot('stele'); hot('stele'); msg('Stele dunkel:')
    hot('halter'); item('fackel'); item('karbidlampeAn'); msg('Fackel:')
    hot('krug'); hot('stele'); pg.wait_for_timeout(300); pg.screenshot(path='j_stele.png'); close()
    item('fackelAn'); hot('maul'); hot('maul'); msg('Jade:')
    item('kompass'); hot('himmel'); pg.wait_for_timeout(300); pg.screenshot(path='j_himmel.png'); close()
    item('feldbuch'); item('feldbuch'); pg.wait_for_timeout(300); pg.screenshot(path='j_feldbuch3.png'); close()
    item('jadegriff'); hot('rad'); pg.wait_for_timeout(300); pg.screenshot(path='j_k3_griff.png')
    hot('rad'); pg.wait_for_timeout(300); pg.screenshot(path='j_rad.png')
    pg.click('#jTurn'); pg.wait_for_timeout(300); msg('Rad falsch:')
    hot('rad'); pg.wait_for_timeout(300)
    st=pg.evaluate("(async()=>{const e=await import('./js/engine.js'); return e.state.f.rad})()")
    o=(0-st[0])%6; n=(10-st[1])%13
    bb=pg.locator('#jOutHit').bounding_box()
    for _ in range(o): pg.mouse.click(bb['x']+bb['width']/2, bb['y']+bb['height']*0.07); pg.wait_for_timeout(60)
    for _ in range(n): pg.click('#jInHit',force=True); pg.wait_for_timeout(60)
    pg.wait_for_timeout(600); pg.screenshot(path='j_rad2.png'); pg.click('#jTurn'); pg.wait_for_timeout(900); msg('Rad:'); pg.screenshot(path='j_k3_offen.png')
    pg.wait_for_timeout(3000)
    print('ENDE3:', pg.inner_text('#endTitle'))
    pg.click('#bNext'); pg.wait_for_timeout(1500); pg.screenshot(path='j_intro4.png')
    for _ in range(8):
        try: pg.click('#bIntro',timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(400)
        if pg.is_visible('#sGame'): break
    # ===== Kapitel 4 =====
    pg.screenshot(path='j_k4_start.png')
    hot('spiegel'); msg('Spiegel dunkel:'); hot('kohle'); msg('Kohle dunkel:'); hot('schutt'); msg('Schutt dunkel:')
    item('fackelAn'); hot('halter'); msg('Licht:'); pg.wait_for_timeout(300); pg.screenshot(path='j_k4_hell.png')
    hot('seite'); hot('jaguar'); msg('Jaguar:'); hot('spiegel'); msg('Spiegel:')
    item('machete'); hot('schutt'); item('spiegelplatte'); hot('sockel4'); msg('Sockel:')
    item('kalebasse'); hot('becken'); item('kalebasseW'); hot('spiegel'); msg('Putzen:')
    hot('spiegel'); msg('ohne Staub:')
    hot('kohle'); item('asche'); hot('strahl'); msg('Staub:'); pg.wait_for_timeout(300); pg.screenshot(path='j_k4_staub.png')
    hot('spiegel'); pg.wait_for_timeout(300); pg.screenshot(path='j_spiegel.png')
    pg.click('#jLicht'); pg.wait_for_timeout(1700); pg.screenshot(path='j_spiegel_falsch.png'); msg('Falsch:')
    hot('spiegel'); pg.wait_for_timeout(300)
    st=pg.evaluate("(async()=>{const e=await import('./js/engine.js'); return e.state.f.spiegel})()")
    for i,w in enumerate([0,1,1,0]):
        for _ in range((w-st[i])%4): pg.click(f'.jM[data-i="{i}"]',force=True); pg.wait_for_timeout(60)
    pg.click('#jLicht'); pg.wait_for_timeout(700); pg.screenshot(path='j_spiegel_ok.png'); pg.wait_for_timeout(1000); msg('Licht:')
    pg.screenshot(path='j_k4_offen.png'); hot('jaguar'); msg('Linse:'); pg.wait_for_timeout(3200)
    print('ENDE4:', pg.inner_text('#endTitle'))
    pg.click('#bNext'); pg.wait_for_timeout(1500); pg.screenshot(path='j_intro5.png')
    for _ in range(8):
        try: pg.click('#bIntro',timeout=1500)
        except Exception: pass
        pg.wait_for_timeout(400)
        if pg.is_visible('#sGame'): break
    # ===== Kapitel 5 =====
    pg.screenshot(path='j_k5_start.png')
    hot('wand'); msg('Wand:'); hot('amalia'); pg.wait_for_timeout(300); pg.screenshot(path='j_amalia.png'); close()
    item('feldbuch'); item('feldbuch'); pg.wait_for_timeout(200); pg.screenshot(path='j_feldbuch5.png'); close()
    item('machete'); hot('schale'); item('kalebasse'); hot('schale'); item('federmesser'); hot('schale'); msg('Schale:')
    hot('hebel'); msg('Hebel falsch:'); hot('schale'); pg.wait_for_timeout(300); pg.screenshot(path='j_waage.png')
    pg.click('.jPan[data-k="kalebasse"]'); pg.wait_for_timeout(300); pg.click('.jPan[data-k="federmesser"]'); pg.wait_for_timeout(300); close()
    item('fackelAn'); hot('schale'); item('kompass'); hot('schale'); pg.screenshot(path='j_k5_schale.png')
    hot('hebel'); msg('Hebel:'); pg.wait_for_timeout(300); pg.screenshot(path='j_k5_frei.png')
    item('linse'); hot('auge'); msg('Auge:'); item('machete'); hot('spalt'); msg('Spalt:'); pg.wait_for_timeout(300); pg.screenshot(path='j_k5_sonne.png')
    hot('wand'); pg.wait_for_timeout(300); pg.click('#jDraw'); pg.wait_for_timeout(300); msg('Karte falsch:')
    hot('wand'); pg.wait_for_timeout(300)
    idx=pg.evaluate("[...document.querySelectorAll('.jSt')].length")
    for i in range(8): pg.click(f'.jSt[data-i="{i}"]',force=True); pg.wait_for_timeout(50)
    pg.screenshot(path='j_karte5.png'); pg.click('#jDraw'); pg.wait_for_timeout(1300); pg.screenshot(path='j_karte5_ok.png'); pg.wait_for_timeout(800); msg('Karte:')
    pg.wait_for_timeout(3500)
    print('ENDE5:', pg.inner_text('#endTitle'), '| next:', pg.is_visible('#bNext')); pg.screenshot(path='j_end5.png')
    miss=pg.evaluate("[...(window.__trMiss||[])]"); print('UNEXACT',len(miss)); [print("  ",re.findall(r".{40}(?:[äöüß]|\b(?:der|die|das|und|nicht|ist)\b).{40}",re.sub(r"<[^>]*>"," ",m))[:3]) for m in miss[:20]]
    print('ERR',errs); b.close()
