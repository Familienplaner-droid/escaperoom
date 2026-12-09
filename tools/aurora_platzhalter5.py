# Die Aurora, Kapitel 5: Platzhalterbilder (nur Dateien, die es noch nicht gibt – echte Bilder bleiben unangetastet).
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
 'oben.jpg': [([60, 300, 700, 700], 'Gaszellen', (150, 140, 120)), ([620, 80, 440, 380], 'RISS\nin der Hülle', (60, 70, 110))],
 'oben_geflickt.jpg': [([60, 300, 700, 700], 'Gaszellen', (150, 140, 120)), ([620, 80, 440, 380], 'Flicken', (150, 120, 70))],
 'mitte.jpg': [([80, 330, 370, 900], 'Tür\nSegelmacher-\nkammer', (120, 80, 50)), ([540, 360, 460, 330], 'Ventiltafel\n12 Griffe', (190, 150, 70)), ([540, 780, 460, 370], 'Gasanzeige\n12 Säulen', (90, 110, 130))],
 'kiel5.jpg': [([100, 560, 400, 620], 'Wartungs-\nschrank', (110, 110, 120)), ([600, 420, 380, 440], 'Wartungs-\nplan', (200, 190, 160))],
 'anzeige_nah.jpg': [],
 'plan_nah.jpg': [],
 'schrank_zu.jpg': [([150, 250, 790, 950], 'Schrank zu\n(Sechskantmutter)', (110, 110, 120))],
 'schrank_offen.jpg': [([150, 250, 790, 950], 'Schrank offen\nÖl + Lack', (110, 130, 110))],
 'tuer_nah.jpg': [([300, 300, 500, 800], 'Tür', (120, 80, 50)), ([80, 260, 200, 260], 'Angel\noben', (150, 150, 160)), ([80, 980, 200, 260], 'Angel\nunten', (150, 150, 160))],
 'tuer_offen.jpg': [([150, 250, 800, 1000], 'Segelmacherkammer\n(Tür ab)', (150, 140, 120))],
}
for n, bs in S.items():
    im, d = base(n.replace('.jpg', ''), *(((200, 190, 160), (170, 160, 130)) if n == 'plan_nah.jpg' else ((40, 30, 20), (20, 14, 10)) if n == 'anzeige_nah.jpg' else ()))
    for r, t, c in bs: box(d, r, t, c)
    save(im, n)
for n, (t, c) in {'oel': ('Öl', (110, 110, 120)), 'lack': ('Spann-\nlack', (150, 120, 60)), 'segeltuch': ('Segel-\ntuch', (210, 200, 180)),
                  'flicken': ('Flicken', (180, 150, 90)), 'police': ('Police', (220, 210, 180))}.items():
    p = os.path.join(OUT, n + '.png')
    if os.path.exists(p): continue
    im = Image.new('RGBA', (256, 256)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([18, 18, 238, 238], radius=36, fill=c + (255,), outline=(240, 220, 170, 255), width=6)
    d.multiline_text((128, 128), t, font=F(34), fill=(255, 250, 235, 255), anchor='mm', align='center', stroke_width=2, stroke_fill=(0, 0, 0, 255))
    im.save(p)
print('fertig')
