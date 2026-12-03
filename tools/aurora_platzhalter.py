# Die Aurora: Platzhalterbilder für den Prototyp (werden durch die echten ChatGPT-Bilder ersetzt).
# ACHTUNG: überschreibt echte Bilder! Für Kapitel 1 nicht mehr ausführen – nur als Vorlage für neue Kapitel.
# Jede Fläche steht dort, wo das Objekt im echten Bild sein soll (Koordinaten wie in book.js).
# Aufruf: python3 tools/aurora_platzhalter.py
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT = os.path.join(os.path.dirname(__file__), '..', 'www', 'books', 'aurora', 'img')
VID = os.path.join(os.path.dirname(__file__), '..', 'www', 'books', 'aurora', 'video')
W, H = 1086, 1448
F = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)


def base(top, bot, name):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        k = y / H; d.line([(0, y), (W, y)], fill=tuple(int(top[i] * (1 - k) + bot[i] * k) for i in range(3)))
    for x in range(0, W, 120):   # Holz-/Stahlrippen
        d.line([(x, 0), (x + 40, H)], fill=(0, 0, 0), width=2)
    d.text((W / 2, 40), 'PLATZHALTER – ' + name, font=F(34), fill=(240, 220, 170), anchor='mt')
    return im, d


def box(d, r, label, col=(150, 110, 60), round_=False):
    x, y, w, h = r
    (d.ellipse if round_ else d.rounded_rectangle)([x, y, x + w, y + h], **({} if round_ else {'radius': 18}), fill=tuple(c // 2 for c in col), outline=col, width=5)
    d.multiline_text((x + w / 2, y + h / 2), label, font=F(30), fill=(250, 235, 200), anchor='mm', align='center')


def save(im, n): im.save(os.path.join(OUT, n), quality=82)


MAH, BRASS, STEEL = (70, 40, 28), (190, 150, 70), (90, 100, 120)

# SÜD
for leer in (0, 1):
    im, d = base((40, 28, 30), (18, 12, 14), 'Süd: Hutschachteln')
    box(d, [40, 420, 300, 720], 'Stapel\nHutschachteln', (160, 90, 110))
    box(d, [372, 860, 360, 380], 'Adas große\nHutschachtel', (200, 140, 160), True)
    box(d, [760, 470, 300, 760], 'Schrankkoffer\ndes Barons\nv. A.', MAH)
    d.line([(380, 250), (710, 250)], fill=BRASS, width=10); d.text((545, 225), 'Garderobenstange', font=F(24), fill=BRASS, anchor='mm')
    if not leer: box(d, [480, 170, 150, 190], 'S-\nHaken', STEEL)
    save(im, 'sued_leer.jpg' if leer else 'sued.jpg')
# WEST
for st in ('west', 'west_frei', 'west_offen'):
    im, d = base((32, 28, 26), (14, 12, 12), 'West: Postluke')
    box(d, [30, 300, 330, 620], 'Ballastnetz\n(Sandsäcke)', (150, 130, 90))
    d.rectangle([760, 780, 1060, 1240], fill=(6, 5, 6)); d.text((910, 800), 'dunkle Ecke', font=F(24), fill=(60, 60, 60), anchor='mt')
    if st == 'west': box(d, [250, 860, 600, 400], 'Postsäcke\n(Riemen + Flügelmutter)', (120, 110, 80))
    else: box(d, [330, 960, 420, 300], 'Postluke ' + ('OFFEN' if st == 'west_offen' else 'zu'), (40, 40, 40) if st == 'west_offen' else STEEL)
    save(im, st + '.jpg')
# NORD
im, d = base((36, 30, 34), (16, 13, 14), 'Nord: Tür')
box(d, [380, 300, 330, 800], 'Tür zum Gang\n(von außen\nverriegelt)', MAH)
box(d, [40, 700, 320, 470], 'Pult des\nGepäckmeisters', (130, 90, 50))
box(d, [720, 300, 320, 300], 'Bauplan\n(gerahmt)', (60, 90, 150))
box(d, [790, 900, 200, 280], 'Feuereimer\n(Sand)', (170, 50, 40))
save(im, 'nord.jpg')
# OST
im, d = base((30, 32, 40), (14, 14, 18), 'Ost: Koffer + Bullauge')
box(d, [40, 560, 580, 780], 'Kofferstapel', (150, 100, 60))
box(d, [720, 320, 260, 260], 'Bullauge', (90, 110, 150), True)
save(im, 'ost.jpg')
# Nahszenen
im, d = base((25, 50, 95), (15, 35, 70), 'Nah: Bauplan (Linien kommen als SVG)')
for x in range(80, W, 60): d.line([(x, 360), (x, 1060)], fill=(45, 75, 125), width=1)
for y in range(360, 1060, 60): d.line([(80, y), (1000, y)], fill=(45, 75, 125), width=1)
d.rectangle([60, 340, 1026, 1080], outline=(150, 110, 60), width=24)
save(im, 'bauplan_nah.jpg')
im, d = base((40, 32, 28), (18, 14, 12), 'Nah: Kofferstapel')
box(d, [200, 180, 680, 330], 'Hutkoffer (Krokodil)', (110, 120, 80))
box(d, [140, 520, 800, 340], 'Koffer mit Aufklebern', (130, 80, 60))
box(d, [260, 880, 560, 400], 'Mamas Werkzeugkoffer\nJ.F.', (90, 70, 50))
save(im, 'stapel_nah.jpg')
for st in ('zu', 'offen', 'leer'):
    im, d = base((40, 30, 24), (20, 14, 10), 'Nah: Mamas Koffer ' + st)
    if st == 'zu': box(d, [140, 300, 800, 860], '', (90, 70, 50)); box(d, [380, 560, 330, 300], '3 Zahlen-\nrädchen', BRASS)
    else:
        box(d, [180, 380, 720, 640], 'Werkzeug\n' + ('Stablampe + Engländer\nobenauf' if st == 'offen' else '(leeres Fach:\nVentilschlüssel)'), (90, 70, 50))
    save(im, f'koffer_{st}.jpg')
im, d = base((30, 28, 30), (12, 10, 12), 'Nah: Bullauge')
d.ellipse([213, 370, 873, 1030], fill=(18, 24, 40), outline=BRASS, width=40)
save(im, 'bullauge_nah.jpg')
for st in ('zu', 'offen'):
    im, d = base((30, 28, 26), (14, 12, 12), 'Nah: Postluke ' + st)
    if st == 'zu': box(d, [240, 500, 600, 600], 'Klappe', STEEL); box(d, [700, 620, 260, 260], 'Hebel', BRASS)
    else: d.rectangle([240, 500, 840, 1100], fill=(4, 4, 6), outline=STEEL, width=12)
    save(im, f'luke_{st}.jpg')
# Intro, Ende, Cover
for n, t in (('intro1.jpg', 'Intro: Luftschiffhalle bei Nacht'), ('ende1.jpg', 'Kapitelende: Kiel-Laufgang'), ('cover.jpg', 'Cover: Die Aurora im Gewitter')):
    im, d = base((20, 30, 55), (5, 8, 16), t)
    d.ellipse([140, 520, 950, 820], fill=(150, 150, 160), outline=(220, 220, 230), width=6)
    d.text((545, 670), 'AURORA', font=F(70), fill=(60, 60, 70), anchor='mm')
    save(im, n)
# Icons
ICONS = {'notizbuch': ('Notiz-\nbuch', (120, 60, 40)), 'stablampe': ('Stab-\nlampe', (160, 160, 170)), 'englaender': ('Eng-\nländer', (140, 140, 150)),
         'leine': ('Leine', (190, 170, 120)), 'haken': ('S-\nHaken', (100, 100, 110)), 'leineHaken': ('Leine +\nHaken', (170, 150, 110))}
for n, (t, c) in ICONS.items():
    im = Image.new('RGBA', (192, 192)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([14, 14, 178, 178], radius=30, fill=c + (255,), outline=(240, 220, 170, 255), width=5)
    d.multiline_text((96, 96), t, font=F(30), fill=(255, 250, 235, 255), anchor='mm', align='center')
    im.save(os.path.join(OUT, n + '.png'))
# Lampe (Sprite für den Effekt)
im = Image.new('RGBA', (150, 190)); d = ImageDraw.Draw(im)
d.line([(75, 0), (75, 70)], fill=(30, 25, 20, 255), width=4)
d.polygon([(30, 130), (120, 130), (95, 70), (55, 70)], fill=(170, 130, 60, 255), outline=(90, 60, 20, 255))
d.ellipse([58, 118, 92, 160], fill=(255, 230, 160, 255))
im.save(os.path.join(OUT, 'lampe_fx.png'))
# Platzhalter-Video (Kamerafahrt über das Intro-Bild)
os.makedirs(VID, exist_ok=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-i', os.path.join(OUT, 'intro1.jpg'), '-vf',
                "scale=1086:1448,zoompan=z='1+0.0015*on':d=270:s=720x960:fps=30,format=yuv420p", '-t', '9', '-c:v', 'libx264',
                '-preset', 'veryfast', '-crf', '30', '-an', '-movflags', '+faststart', os.path.join(VID, 'intro1.mp4')], check=True)
print('fertig')
