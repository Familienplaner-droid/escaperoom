# Die Aurora, Kapitel 4: Platzhalterbilder (nur Dateien, die es noch nicht gibt – echte Bilder bleiben unangetastet).
import os
from PIL import Image, ImageDraw, ImageFont
OUT = os.path.join(os.path.dirname(__file__), '..', 'www', 'books', 'aurora', 'img')
W, H = 1086, 1448
F = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
def base(name, top=(60, 25, 30), bot=(20, 10, 12)):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        k = y / H; d.line([(0, y), (W, y)], fill=tuple(int(top[i] * (1 - k) + bot[i] * k) for i in range(3)))
    d.text((W / 2, 40), 'PLATZHALTER – ' + name, font=F(32), fill=(240, 220, 170), anchor='mt'); return im, d
def box(d, r, label, col=(170, 120, 60)):
    x, y, w, h = r; d.rounded_rectangle([x, y, x + w, y + h], radius=18, fill=tuple(c // 2 for c in col), outline=col, width=5)
    d.multiline_text((x + w / 2, y + h / 2), label, font=F(28), fill=(250, 235, 200), anchor='mm', align='center')
def save(im, n):
    p = os.path.join(OUT, n)
    if os.path.exists(p): print('bleibt:', n); return
    im.save(p, quality=82)
S = {
 'luke.jpg': [([200, 40, 500, 240], 'Luke im Kiel', (110, 110, 130)), ([100, 360, 280, 380], 'leerer Haken\n(Gurt = Ebene)', (90, 80, 70)), ([540, 280, 200, 800], 'leere\nHalterung', (90, 80, 70)), ([780, 700, 300, 400], 'Tankhahn', (150, 60, 50))],
 'steg.jpg': [([0, 560, 1086, 160], 'Sicherungsleine', (150, 150, 160)), ([560, 380, 420, 520], 'Gondeltür', (120, 90, 60)), ([0, 1060, 1086, 388], 'Netz unter dem Steg', (60, 60, 70))],
 'unten.jpg': [([590, 720, 100, 80], 'Kappe', (150, 120, 60))],
 'unten_leer.jpg': [],
 'gondel.jpg': [([160, 520, 760, 560], 'Motor', (100, 100, 110)), ([120, 1060, 850, 280], '5 Hebel', (150, 60, 50)), ([640, 180, 380, 220], 'Schild', (190, 150, 70)), ([60, 330, 330, 300], 'Zündmagnet', (60, 60, 70)), ([860, 500, 200, 520], 'Ersatz-\nrohr', (150, 150, 160))],
 'schild_nah.jpg': [],
 'magnet_ohne.jpg': [([200, 350, 690, 690], 'Magnet\nOHNE Kappe', (60, 60, 70))],
 'magnet_mit.jpg': [([200, 350, 690, 690], 'Magnet\nmit Kappe', (60, 90, 70))],
 'tank_zu.jpg': [([200, 350, 690, 690], 'Tankhahn zu\n(verbeult)', (150, 60, 50))],
 'tank_offen.jpg': [([200, 350, 690, 690], 'Tankhahn offen', (60, 120, 70))],
 'prop_start.jpg': [([250, 400, 600, 600], 'Propeller steht', (120, 120, 130))],
 'prop_end.jpg': [([250, 400, 600, 600], 'Propeller dreht', (160, 160, 170))],
}
for n, bs in S.items():
    im, d = base(n.replace('.jpg', ''), *(((20, 25, 40), (8, 10, 18)) if n in ('luke.jpg', 'steg.jpg', 'unten.jpg', 'unten_leer.jpg') else ()))
    if n == 'schild_nah.jpg': d.rounded_rectangle([90, 520, 996, 920], radius=20, fill=(200, 160, 80), outline=(120, 90, 40), width=8)
    for r, t, c in bs: box(d, r, t, c)
    save(im, n)
for n, (t, c) in {'gurt': ('Gurt', (110, 70, 40)), 'landehaken': ('Lande-\nhaken', (150, 120, 70)), 'zuendkappe': ('Zünd-\nkappe', (60, 60, 60)),
                  'rohr': ('Rohr', (150, 150, 160)), 'langerHebel': ('langer\nHebel', (120, 120, 130))}.items():
    p = os.path.join(OUT, n + '.png')
    if os.path.exists(p): continue
    im = Image.new('RGBA', (256, 256)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([18, 18, 238, 238], radius=36, fill=c + (255,), outline=(240, 220, 170, 255), width=6)
    d.multiline_text((128, 128), t, font=F(34), fill=(255, 250, 235, 255), anchor='mm', align='center', stroke_width=2, stroke_fill=(0, 0, 0, 255))
    im.save(p)
for n, sz, c in (('gurt_fx', (230, 330), (110, 70, 40)), ('landehaken_fx', (160, 760), (150, 120, 70))):
    p = os.path.join(OUT, n + '.png')
    if os.path.exists(p): continue
    im = Image.new('RGBA', sz); d = ImageDraw.Draw(im)
    d.rounded_rectangle([10, 10, sz[0] - 10, sz[1] - 10], radius=20, fill=c + (230,), outline=(240, 220, 170, 255), width=4)
    d.text((sz[0] / 2, sz[1] / 2), n.split('_')[0], font=F(26), fill=(255, 255, 255, 255), anchor='mm')
    im.save(p)
print('fertig')
