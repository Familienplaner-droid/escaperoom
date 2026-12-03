# Spielt „Die Alchemistin von Prag“ durch und macht Bildschirmfotos (Präfix a_).
# Aufruf: im Zielordner  python3 tools/playtest_alch.py http://localhost:8765/ [de|en|fr|es|pt] [breite höhe]
from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1]; LANG=sys.argv[2] if len(sys.argv)>2 else 'de'
VW,VH=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (360,640)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':VW,'height':VH},device_scale_factor=3)
    pg.add_init_script("new MutationObserver(()=>{const b=document.querySelector('.msgNext');if(b&&!b.dataset.t){b.dataset.t=1;setTimeout(()=>b.click(),60);}}).observe(document,{subtree:true,childList:true})")  # Kapitelende: „Weiter“ antippen
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('response',lambda r: errs.append('404 '+r.url) if r.status==404 else None)
    pg.goto(url); pg.evaluate(f"localStorage.clear();localStorage.setItem('eb:lang','{LANG}');localStorage.setItem('eb:tutorial','1')"); pg.reload(); pg.evaluate('window.__trMiss=new Set()'); pg.wait_for_timeout(800)
    pg.screenshot(path='a_lib.png')
    pg.click('.bk[data-k="3"]'); pg.wait_for_timeout(300); pg.screenshot(path='a_book.png')
    pg.click('#bPlay'); pg.wait_for_timeout(4000); pg.screenshot(path='a_intro.png'); pg.click('#bIntro'); pg.wait_for_timeout(500)
    def hot(i): pg.click(f'.h[data-id="{i}"]', force=True); pg.wait_for_timeout(180)
    def item(i): pg.click(f'.slot[data-i="{i}"]'); pg.wait_for_timeout(60)
    def close():
        for m in pg.query_selector_all('.modal.on [data-close]'): m.click()
        pg.wait_for_timeout(150)
    def msg(t=''): print(t, pg.inner_text('#msg').replace('\n',' ')[:150])
    def hint(t):
        pg.click('#bHint'); pg.wait_for_timeout(150)
        # Hinweisstufen direkt freischalten (ohne Werbung), damit alle Stufen sichtbar sind
        pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('eb:die-alchemistin'));return 0})()")
        if pg.query_selector('#bHintGo') and 'Werbung' not in pg.inner_text('#bHintGo'): pg.click('#bHintGo'); pg.wait_for_timeout(200)
        print('HINT',t, pg.inner_text('#hintBody').replace('\n',' | ')[:300]); pg.click('#bNo'); pg.wait_for_timeout(100)
    def mix(ks):
        hot('tinkturen'); pg.wait_for_timeout(250)
        for k in ks: pg.click(f'.alFl[data-k="{k}"]'); pg.wait_for_timeout(120)
    # ===== Kapitel 1 =====
    pg.screenshot(path='a_k1_start.png')
    hint('Start')
    # Abkürzungen / falsche Wege prüfen
    hot('kante'); msg('Kante hell:'); hot('waage'); msg('Waage:'); hot('tinkturen'); pg.wait_for_timeout(250); pg.screenshot(path='a_mix_ohne.png'); close()
    hot('korvin'); msg('Korvin 0:'); hot('flasche'); msg('Flasche:'); hot('buch'); msg('Buch:')
    hot('zettel'); msg('Zettel:'); item('rezept'); item('rezept'); pg.wait_for_timeout(300); pg.screenshot(path='a_rezept.png'); close()
    hot('korvin'); msg('Korvin 1:')
    hot('fingerhut'); msg('Fingerhut:'); hot('nadel'); msg('Nadel:')
    item('fingerhut'); hot('waage'); msg('Fingerhut Waage:')
    item('nadel'); hot('waage'); msg('Nadel Waage:'); pg.wait_for_timeout(300); pg.screenshot(path='a_k1_waage.png')
    hint("nach Waage")
    # Mischen bei Licht, falsch
    mix([0,1,2]); pg.wait_for_timeout(1100); print('Falsch:', pg.inner_text('.alMsg')[:120]); pg.screenshot(path='a_mix_falsch.png')
    pg.click('.alFl[data-k="2"]'); pg.wait_for_timeout(100); print('Sperre:', pg.inner_text('.alMsg')[:80]); close()
    item('fingerhut'); hot('kerze'); msg('Kerze:'); pg.wait_for_timeout(300); pg.screenshot(path='a_k1_dunkel.png')
    hot('korvin'); msg('Korvin 2:'); hint('dunkel')
    pg.wait_for_timeout(4000)
    mix([2,0,2]); pg.wait_for_timeout(700); pg.screenshot(path='a_mix_richtig.png'); pg.wait_for_timeout(1500); msg('Mischung:')
    item('fingerhut'); hot('tiegel'); msg('Fingerhut Tiegel:')
    item('nadelfaden') if pg.query_selector('.slot[data-i="nadelfaden"]') else None
    item('flaeschchen'); hot('tiegel'); msg('Fläschchen Tiegel:'); pg.wait_for_timeout(300); pg.screenshot(path='a_k1_tinktur.png')
    item('nadel'); hot('kante'); msg('Nadel Kante dunkel:')
    item('nadel'); hot('garn'); msg('Garn:')
    item('nadelfaden'); hot('kante'); msg('Faden ohne Licht:')
    hint('vor Ritze')
    item('tinktur'); hot('kante'); msg('Tinktur Kante:'); pg.wait_for_timeout(300); pg.screenshot(path='a_k1_ritze.png')
    hot('korvin'); msg('Korvin 4:')
    item('tinktur'); item('tinktur'); pg.wait_for_timeout(300); pg.screenshot(path='a_tinktur_nah.png'); close()
    item('nadelfaden'); hot('kante'); msg('Abseilen:'); pg.wait_for_timeout(1000); pg.screenshot(path='a_k1_abseilen.png'); pg.wait_for_timeout(3000)
    print('ENDE1:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='a_end1.png')
    print('Inventar:', pg.evaluate("JSON.parse(localStorage.getItem('eb:die-alchemistin')).inv"))
    # ===== Kapitel 2 =====
    pg.click('#bNext'); pg.wait_for_timeout(4000); pg.screenshot(path='a_intro2.png'); pg.click('#bIntro'); pg.wait_for_timeout(500)
    pg.screenshot(path='a_k2_start.png'); hint('K2 Start')
    hot('tor'); msg('Tor zu:'); hot('falle'); msg('Falle:'); hot('tafel'); msg('Tafel dunkel:'); hot('tasse'); msg('Tasse:')
    hot('spalt'); msg('Korvin:'); hot('perle'); msg('Perle:')
    hot('pipa'); pg.wait_for_timeout(300); pg.screenshot(path='a_pipa.png'); close()
    item('fingerhut'); hot('tasse'); msg('Fingerhut Tasse dunkel:')
    hot('zaun'); msg('Zaun:'); item('zahnstocher'); hot('falle'); msg('Falle:'); pg.wait_for_timeout(300)
    item('knopf') if pg.query_selector('.slot[data-i="knopf"]') else None
    item('mandel'); hot('pipa'); pg.wait_for_timeout(200); close(); msg('Mandel:')
    item('karte'); item('karte'); pg.wait_for_timeout(300); pg.screenshot(path='a_karte.png'); close()
    item('karte'); hot('tor'); msg('Karte Tor zu:')
    item('tinktur'); hot('tasse'); msg('Tinktur Tasse:'); item('fingerhut'); hot('tasse'); msg('Fingerhut Tasse:')
    pg.screenshot(path='a_k2_mitte.png')
    item('knopf'); hot('pipa'); pg.wait_for_timeout(200); close(); msg('Knopf:')
    item('noten2'); item('noten2'); pg.wait_for_timeout(300); pg.screenshot(path='a_noten2.png'); close()
    item('tinktur'); hot('tafel'); pg.wait_for_timeout(300); pg.screenshot(path='a_tafel.png'); close(); msg('Tafel:')
    pg.screenshot(path='a_k2_tor.png'); hint('K2 Weg')
    def weg(ks):
        hot('tor'); pg.wait_for_timeout(300)
        for k in ks: pg.click(f'.alKn[data-k="{k}"]'); pg.wait_for_timeout(80)
    weg(['a1','a2','b2','c2','E']); pg.screenshot(path='a_weg_falsch_vor.png'); pg.click('#alGo'); pg.wait_for_timeout(300); print('Weg falsch:', pg.inner_text('.alMsg')[:120])
    weg_k=['a3','b3','b2','b1','c1','E']
    for k in weg_k: pg.click(f'.alKn[data-k="{k}"]'); pg.wait_for_timeout(80)
    pg.click('#alGo'); pg.wait_for_timeout(200); print('Sperre:', pg.inner_text('.alMsg')[:80]); close(); pg.wait_for_timeout(5000)
    weg(weg_k); pg.screenshot(path='a_weg_richtig.png'); pg.click('#alGo'); pg.wait_for_timeout(500); msg('Weg:'); pg.wait_for_timeout(3000)
    print('ENDE2:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='a_end2.png')
    print('Inventar:', pg.evaluate("JSON.parse(localStorage.getItem('eb:die-alchemistin')).inv"))
    # ===== Kapitel 3 =====
    pg.click('#bNext'); pg.wait_for_timeout(4000); pg.screenshot(path='a_intro3.png'); pg.click('#bIntro'); pg.wait_for_timeout(500)
    pg.screenshot(path='a_k3_start.png'); hint('K3 Start')
    for h in ['decke','klappe','rad','okular','luecke','sand','korvin','astro']:
        hot(h); msg(h+':'); close()
    item('muenze') if pg.query_selector('.slot[data-i="muenze"]') else None
    item('fingerhut'); hot('luecke'); msg('Fingerhut Lücke:')
    item('fingerhut'); hot('sand'); msg('Sand:')
    item('muenze'); hot('rad'); msg('Münze Rad:')
    item('muenze'); hot('korvin'); msg('Münze Korvin:'); hot('korvin'); msg('Korvin 2:')
    hot('rad'); msg('Rad:'); pg.wait_for_timeout(300); pg.screenshot(path='a_k3_mond.png')
    hot('decke'); pg.wait_for_timeout(400); pg.screenshot(path='a_decke.png'); close()
    hot('okular'); msg('Okular:')
    item('tinktur'); hot('luecke'); msg('Lücke:'); item('linse'); hot('okular'); msg('Linse:')
    hot('okular'); pg.wait_for_timeout(300); pg.screenshot(path='a_fern_unscharf.png')
    pg.fill('.alFok','67'); pg.dispatch_event('.alFok','input'); pg.wait_for_timeout(300); pg.screenshot(path='a_fern_scharf.png'); print('Fernrohr:', pg.inner_text('.alTxt')[:100]); close()
    hot('korvin'); msg('Korvin vor Astro:')
    hot('astro'); pg.wait_for_timeout(300); pg.screenshot(path='a_astro.png')
    pg.click('#bLockOpen'); pg.wait_for_timeout(300); msg('Astro falsch:')
    def setring(k,target,start):
        for _ in range((target-start)%7): pg.click(f'#rings button[data-r="{k}"][data-d="1"]'); pg.wait_for_timeout(40)
    setring(0,4,0); setring(1,6,1); setring(2,5,2); pg.screenshot(path='a_astro_richtig.png'); pg.click('#bLockOpen'); pg.wait_for_timeout(500); msg('Astro:')
    item('brief'); item('brief'); pg.wait_for_timeout(300); pg.screenshot(path='a_brief.png'); close()
    hot('korvin'); msg('Flug:'); pg.wait_for_timeout(3000)
    print('ENDE3:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='a_end3.png')
    print('Inventar:', pg.evaluate("JSON.parse(localStorage.getItem('eb:die-alchemistin')).inv"))
    # ===== Kapitel 4 =====
    pg.click('#bNext'); pg.wait_for_timeout(4000); pg.screenshot(path='a_intro4.png'); pg.click('#bIntro'); pg.wait_for_timeout(500)
    pg.screenshot(path='a_k4_start.png'); hint('K4 Start')
    for h in ['brunnen','ofen','spaene','zettel','tafel','haus1','haus2','haus3']:
        hot(h); pg.wait_for_timeout(250); pg.screenshot(path=f'a_k4_{h}.png'); close(); msg(h+':')
    item('fingerhut'); hot('brunnen'); msg('Fingerhut Brunnen:')
    hot('kaefig'); pg.wait_for_timeout(300); pg.screenshot(path='a_kaefig.png')
    pg.click('#bLockOpen'); pg.wait_for_timeout(300); msg('Käfig falsch:')
    def setd(k,n):
        for _ in range(n): pg.click(f'#rings button[data-r="{k}"][data-d="1"]'); pg.wait_for_timeout(30)
    setd(0,5); setd(1,4); setd(2,2); pg.screenshot(path='a_kaefig_richtig.png'); pg.click('#bLockOpen'); pg.wait_for_timeout(500); msg('Käfig:')
    pg.screenshot(path='a_k4_frei.png')
    item('fingerhut'); hot('brunnen'); msg('Brunnen:')
    hot('ofen'); pg.wait_for_timeout(300); pg.click('.alBalg'); pg.wait_for_timeout(150); print('Balg kalt:', pg.inner_text('.alMsg')); close()
    item('holzspan'); hot('ofen'); msg('Holz:')
    def brau(seq):
        hot('ofen'); pg.wait_for_timeout(300)
        for n,hz in seq:
            cur=pg.evaluate("JSON.parse(localStorage.getItem('eb:die-alchemistin')).f.hitze")
            while cur<hz: pg.click('.alBalg'); pg.wait_for_timeout(60); cur+=1
            while cur>hz: pg.click('.alKlappe'); pg.wait_for_timeout(60); cur-=1
            pg.screenshot(path=f'a_ofen_{n}.png') if n==3 else None
            pg.click(f'.alZb[data-n="{n}"]'); pg.wait_for_timeout(120)
    brau([(1,2),(2,4),(3,5),(4,2),(5,3)]); pg.wait_for_timeout(1200); print('Brau falsch:', pg.inner_text('.alMsg')[:120]); pg.screenshot(path='a_ofen_falsch.png'); close()
    pg.wait_for_timeout(5200)
    brau([(1,2),(2,4),(3,5),(4,1),(5,3)]); pg.wait_for_timeout(1300); pg.screenshot(path='a_ofen_richtig.png'); pg.wait_for_timeout(2500); msg('Trank:'); pg.wait_for_timeout(1200); pg.screenshot(path='a_k4_gross.png'); pg.wait_for_timeout(3500)
    print('ENDE4:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='a_end4.png')
    print('Inventar:', pg.evaluate("JSON.parse(localStorage.getItem('eb:die-alchemistin')).inv"))
    # ===== Kapitel 5 =====
    pg.click('#bNext'); pg.wait_for_timeout(4000); pg.screenshot(path='a_intro5.png'); pg.click('#bIntro'); pg.wait_for_timeout(500)
    pg.screenshot(path='a_k5_start.png'); hint('K5 Start')
    for h in ['gitter','fackel','relief','schalen','golem','glas','kloeppel','glocke']:
        hot(h); msg(h+':'); close()
    item('trankrest'); hot('glas'); msg('Trank Glas wach:')
    hot('tasche'); msg('Tasche:')
    item('zunder'); hot('fackel'); msg('Fackel:'); pg.wait_for_timeout(300); pg.screenshot(path='a_k5_licht.png')
    hot('gitter'); msg('Korvin:')
    hot('relief'); pg.wait_for_timeout(400); pg.screenshot(path='a_relief.png'); close()
    hot('schalen'); pg.wait_for_timeout(300); pg.click('.alSb[data-k="2"]'); pg.wait_for_timeout(150); print('ohne Klöppel:', pg.inner_text('.alMsg')); close()
    hot('kloeppel'); msg('Klöppel:')
    item('noten4'); item('streifen5'); msg('Kombi:'); item('wiegenlied'); item('wiegenlied'); pg.wait_for_timeout(400); pg.screenshot(path='a_wiegenlied.png'); close()
    hint('K5 Lied')
    def lied(ks):
        hot('schalen'); pg.wait_for_timeout(300)
        for k in ks: pg.click(f'.alSb[data-k="{k}"]'); pg.wait_for_timeout(120)
    lied([4,5,2,3,1]); pg.wait_for_timeout(900); print('Lied falsch:', pg.inner_text('.alMsg')[:100]); pg.screenshot(path='a_schalen_falsch.png')
    pg.click('.alSb[data-k="4"]'); pg.wait_for_timeout(100); print('Sperre:', pg.inner_text('.alMsg')[:60]); close(); pg.wait_for_timeout(5200)
    lied([4,5,2,3,6]); pg.wait_for_timeout(900); pg.screenshot(path='a_schalen_richtig.png'); pg.wait_for_timeout(2200); msg('Lied:'); pg.screenshot(path='a_k5_schlaf.png')
    item('trankrest'); hot('glas'); msg('Finale:'); pg.wait_for_timeout(4500)
    print('ENDE5:', pg.inner_text('#endTitle'), '|', pg.inner_text('#endSoon')); pg.screenshot(path='a_end5.png')
    print('Fehler:', errs); print('trMiss:', pg.evaluate('[...window.__trMiss].slice(0,20)'))
    b.close()
