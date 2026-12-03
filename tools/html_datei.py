"""Baut die ganze App als EINE HTML-Datei (z. B. für Schüler, ohne Server, per Doppelklick).

    python3 tools/html_datei.py [ziel.html] [--qualitaet 72]

Alle Bilder, Schriften, Übersetzungen und der Code stecken in der Datei. Bilder werden dafür
neu komprimiert (Qualität einstellbar), die Originale im Repo bleiben unverändert.
Funktionsweise: Der Code wird mit esbuild zu einem Modul gebündelt. Ein kleines Vorschalt-Skript
ersetzt zur Laufzeit jeden Pfad wie "books/…/img/x.jpg" (in innerHTML, src, href, style) durch eine
Blob-URL aus den eingebetteten Daten und beantwortet fetch() für die Übersetzungsdateien.
"""
import base64, io, json, os, re, subprocess, sys
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..')
WWW = os.path.join(ROOT, 'www')
args = sys.argv[1:]
Q = 72
if '--qualitaet' in args:
    i = args.index('--qualitaet'); Q = int(args[i + 1]); del args[i:i + 2]
OUT = args[0] if args else os.path.join(ROOT, 'dist', 'questory.html')

MIME = {'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp', 'svg': 'image/svg+xml',
        'gif': 'image/gif', 'woff2': 'font/woff2', 'json': 'application/json', 'mp3': 'audio/mpeg', 'ogg': 'audio/ogg'}


CACHE = os.path.join(ROOT, 'dist', '.cache'); os.makedirs(CACHE, exist_ok=True)


def squeeze(path, ext, raw):
    import hashlib
    key = os.path.join(CACHE, hashlib.sha1(raw).hexdigest() + f'_w{Q}.' + ext)
    if os.path.exists(key): return open(key, 'rb').read()
    out = _squeeze(ext, raw); open(key, 'wb').write(out); return out


def _squeeze(ext, raw):
    """Alle Bilder als WebP neu kodieren (Transparenz bleibt). Der Pfad im Spiel bleibt gleich,
    nur der Datentyp der Blob-URL ändert sich – Browser erkennen das Format selbst."""
    if ext not in ('jpg', 'jpeg', 'png', 'webp'): return raw
    try:
        im = Image.open(io.BytesIO(raw)); b = io.BytesIO()
        im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
        im.save(b, 'WEBP', quality=Q, method=4)
        return b.getvalue() if len(b.getvalue()) < len(raw) else raw
    except Exception:
        return raw


# Spezialbücher (nur App) auslassen: Ordnerliste steht in www/books/index.js (SPECIAL_DIRS)
_idx = open(os.path.join(WWW, 'books', 'index.js'), encoding='utf-8').read()
_m = re.search(r"SPECIAL_DIRS\s*=\s*\[([^\]]*)\]", _idx)
SPECIAL = [d.strip().strip("'\"") + '/' for d in (_m.group(1).split(',') if _m else []) if d.strip()]

assets = {}
for dp, _, fs in os.walk(WWW):
    for f in fs:
        ext = f.rsplit('.', 1)[-1].lower()
        if ext in ('js', 'html', 'css', 'txt', 'md') or ext not in MIME: continue
        p = os.path.join(dp, f); rel = os.path.relpath(p, WWW).replace(os.sep, '/')
        if any(rel.startswith(d) for d in SPECIAL): continue
        raw = open(p, 'rb').read()
        data = squeeze(p, ext, raw)
        mime = 'image/webp' if data[:4] == b'RIFF' else MIME[ext]
        assets[rel] = [mime, base64.b64encode(data).decode()]

# Einstieg: app.js plus Test-Zugang zur Engine (window.__questoryEngine, nur für automatische Durchspiel-Tests)
ENTRY = "import * as E from './engine.js'; window.__questoryEngine = E; import './app.js';"
bundle = subprocess.run([os.path.join(ROOT, 'node_modules/.bin/esbuild'), '--bundle', '--format=esm', '--minify', '--target=es2022', '--loader=js'],
                        cwd=os.path.join(WWW, 'js'), input=ENTRY, check=True, capture_output=True, text=True).stdout
bundle = bundle.replace('</script', '<\\/script')

css = open(os.path.join(WWW, 'css/app.css'), encoding='utf-8').read()
def css_url(m):
    rel = os.path.normpath(os.path.join('css', m.group(2))).replace(os.sep, '/')
    a = assets.get(rel)
    return f'url("data:{a[0]};base64,{a[1]}")' if a else m.group(0)
css = re.sub(r'url\((["\']?)([^)"\']+)\1\)', css_url, css)

SHIM = r"""
window.__questoryStudent=true;
(()=>{const A=JSON.parse(document.getElementById('questory-assets').textContent),U={};
const url=p=>{if(U[p])return U[p];const a=A[p];if(!a)return null;const s=atob(a[1]),n=s.length,b=new Uint8Array(n);for(let i=0;i<n;i++)b[i]=s.charCodeAt(i);const o=URL.createObjectURL(new Blob([b],{type:a[0]}));(window.__questoryPath||(window.__questoryPath={}))[o]=p;return U[p]=o;};
const RX=/(?:\.\/)?((?:books|img|fonts|i18n)\/[\w\-\/.%]+?\.(?:jpe?g|png|webp|svg|gif|woff2|json|mp3|ogg))(?=[^\w\-\/.]|$)/g;
const fix=v=>typeof v==='string'&&v.indexOf('/')>=0?v.replace(RX,(m,p)=>url(decodeURIComponent(p))||m):v;
window.__questoryAsset=fix;
const wrap=(proto,prop)=>{const d=Object.getOwnPropertyDescriptor(proto,prop);if(!d||!d.set)return;Object.defineProperty(proto,prop,{...d,set(v){d.set.call(this,fix(v));}});};
wrap(Element.prototype,'innerHTML');wrap(Element.prototype,'outerHTML');
wrap(HTMLImageElement.prototype,'src');wrap(HTMLSourceElement.prototype,'src');wrap(HTMLMediaElement.prototype,'src');wrap(HTMLLinkElement.prototype,'href');
const sp=CSSStyleDeclaration.prototype,sP=sp.setProperty;sp.setProperty=function(k,v,pr){return sP.call(this,k,fix(v),pr);};
const PX=new WeakMap();for(const C of [HTMLElement,SVGElement]){const d=Object.getOwnPropertyDescriptor(C.prototype,'style');if(!d)continue;
 Object.defineProperty(C.prototype,'style',{configurable:true,enumerable:d.enumerable,get(){const t=d.get.call(this);let x=PX.get(t);if(!x){x=new Proxy(t,{get(o,k){const v=o[k];return typeof v==='function'?v.bind(o):v;},set(o,k,v){o[k]=fix(v);return true;}});PX.set(t,x);}return x;},set(v){d.set.call(this,fix(v));}});}
const sA=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){return sA.call(this,k,fix(v));};
const sAN=Element.prototype.setAttributeNS;Element.prototype.setAttributeNS=function(ns,k,v){return sAN.call(this,ns,k,fix(v));};
const iAH=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(w,h){return iAH.call(this,w,fix(h));};
new MutationObserver(ms=>{for(const m of ms){const el=m.target,v=el.getAttribute('style');if(v&&RX.test(v)){RX.lastIndex=0;sA.call(el,'style',fix(v));}RX.lastIndex=0;}}).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['style']});
const F=window.fetch;window.fetch=function(u,o){const s=String(u).replace(/^\.\//,'');const a=A[s];
 if(a){return Promise.resolve(new Response(new Blob([Uint8Array.from(atob(a[1]),c=>c.charCodeAt(0))],{type:a[0]}),{status:200}));}
 if(/^(books|img|fonts|i18n)\//.test(s))return Promise.resolve(new Response('',{status:404}));return F?F.apply(this,arguments):Promise.reject(new Error('offline'));};
})();
"""

html = open(os.path.join(WWW, 'index.html'), encoding='utf-8').read()
icon = assets.get('img/icon-192.png')
icon_url = f'data:{icon[0]};base64,{icon[1]}' if icon else ''
html = re.sub(r'<link rel="(icon|apple-touch-icon)" href="[^"]+">', lambda m: f'<link rel="{m.group(1)}" href="{icon_url}">', html)
html = html.replace('<link rel="stylesheet" href="css/app.css">', '<style>' + css + '</style>')
payload = json.dumps(assets, separators=(',', ':')).replace('</', '<\\/')
html = html.replace('<script type="module" src="js/app.js"></script>',
                    f'<script type="application/json" id="questory-assets">{payload}</script>\n'
                    f'<script>{SHIM}</script>\n<script type="module">{bundle}</script>')
# statische Bildpfade im HTML direkt einsetzen
html = re.sub(r'(src|href)="((?:books|img)/[^"]+)"',
              lambda m: f'{m.group(1)}="data:{assets[m.group(2)][0]};base64,{assets[m.group(2)][1]}"' if m.group(2) in assets else m.group(0), html)
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
open(OUT, 'w', encoding='utf-8').write(html)
print(f'{OUT}: {os.path.getsize(OUT) / 1e6:.1f} MB, {len(assets)} Dateien eingebettet (Qualität {Q})')
