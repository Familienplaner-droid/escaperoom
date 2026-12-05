# Die Aurora, Kapitel 2: Platzhalterbilder (nur Dateien, die es noch nicht gibt – echte Bilder bleiben unangetastet).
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
 'fenster.jpg': [([60, 170, 966, 590], 'Panoramafenster\n(Wolken, Blitze)', (80, 100, 150)), ([220, 840, 650, 430], 'Kapitänstisch', (170, 120, 60))],
 'bar.jpg': [([60, 170, 966, 450], 'Flaschenregal', (120, 90, 60)), ([420, 600, 560, 420], 'Tresen mit\nRegistrierkasse', (190, 150, 70))],
 'eingang.jpg': [([50, 360, 330, 870], 'Garderobe', (130, 90, 60)), ([410, 580, 200, 580], 'Speise-\nkarten-\nständer', (190, 150, 70)), ([670, 290, 330, 870], 'Dienstür\n(Anker)', (120, 70, 40))],
 'fluegel.jpg': [([160, 580, 760, 440], 'Flügel', (40, 40, 40)), ([250, 1020, 580, 280], 'unter dem Flügel', (20, 20, 20))],
 'tisch.jpg': [([380, 240, 330, 300], 'Kapitän\n(Mütze)', (150, 120, 60)), ([720, 560, 330, 330], 'Baron\n(Monokel)', (150, 60, 60)), ([380, 940, 330, 320], 'Mama\n(Rechen-\nschieber)', (60, 110, 150)), ([36, 560, 330, 330], 'Funker\n(Kopfhörer)', (60, 130, 90)), ([420, 590, 250, 260], 'Bowle\n+ Kelle', (190, 150, 70))],
 'tisch_ohne_kelle.jpg': [([380, 240, 330, 300], 'Kapitän', (150, 120, 60)), ([720, 560, 330, 330], 'Baron', (150, 60, 60)), ([380, 940, 330, 320], 'Mama', (60, 110, 150)), ([36, 560, 330, 330], 'Funker', (60, 130, 90)), ([420, 590, 250, 260], 'Bowle\nohne Kelle', (120, 100, 60))],
 'bar_nah.jpg': [([40, 280, 260, 330], 'Zettel', (220, 210, 180)), ([300, 500, 500, 520], 'Kasse\nOHNE Kurbel', (190, 150, 70))],
 'bar_nah_kurbel.jpg': [([40, 280, 260, 330], 'Zettel', (220, 210, 180)), ([300, 500, 500, 520], 'Kasse\nmit Kurbel', (190, 150, 70))],
 'bar_nah_offen.jpg': [([40, 280, 260, 330], 'Zettel', (220, 210, 180)), ([300, 500, 500, 520], 'Kasse\nLade OFFEN', (190, 150, 70))],
 'unter_fluegel.jpg': [([600, 760, 200, 120], 'Kurbel', (120, 100, 60))],
 'unter_fluegel_leer.jpg': [],
 'ende2.jpg': [([380, 300, 330, 600], 'Gang zur\nFunkstation', (120, 100, 70))],
}
for n, bs in S.items():
    im, d = base(n.replace('.jpg', ''), *(((15, 12, 14), (5, 4, 5)) if 'unter' in n else ()))
    for r, t, c in bs: box(d, r, t, c)
    save(im, n)
for n, (t, c) in {'schlafpulver': ('Schlaf-\npulver', (220, 220, 210)), 'kelle': ('Kelle', (190, 190, 200)), 'spazierstock': ('Stock', (40, 30, 30)),
                  'kellenStock': ('Stock +\nKelle', (90, 80, 80)), 'kurbel': ('Kurbel', (190, 150, 70)), 'dienstschluessel': ('Dienst-\nschlüssel', (170, 140, 60))}.items():
    p = os.path.join(OUT, n + '.png')
    if os.path.exists(p): continue
    im = Image.new('RGBA', (256, 256)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([18, 18, 238, 238], radius=36, fill=c + (255,), outline=(240, 220, 170, 255), width=6)
    d.multiline_text((128, 128), t, font=F(34), fill=(255, 250, 235, 255), anchor='mm', align='center', stroke_width=2, stroke_fill=(0, 0, 0, 255))
    im.save(p)
print('fertig')
