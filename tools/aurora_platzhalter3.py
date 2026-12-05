# Die Aurora, Kapitel 3: Platzhalterbilder (nur Dateien, die es noch nicht gibt – echte Bilder bleiben unangetastet).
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
 'funk.jpg': [([200, 420, 700, 420], 'Funkgerät\n+ Morsetaste', (150, 120, 70)), ([80, 180, 240, 260], 'Merkblatt', (220, 210, 180)), ([380, 930, 330, 170], 'Schublade', (120, 80, 50))],
 'instrumente.jpg': [([80, 170, 360, 360], 'rundes\nFenster', (80, 100, 150)), ([470, 300, 560, 330], 'Windkompass +\nChronometer', (190, 150, 70)), ([120, 760, 860, 560], 'Kartenschrank', (120, 80, 50))],
 'kartentisch.jpg': [([80, 620, 920, 600], 'Kartentisch', (150, 120, 70))],
 'pritsche.jpg': [([150, 250, 600, 950], 'Vorhang\n(Funker schläft)', (110, 60, 60)), ([780, 300, 260, 600], 'Jacke', (60, 70, 110))],
 'geraet_kaputt.jpg': [([600, 300, 350, 400], 'Kabel\nDURCHGESCHNITTEN', (150, 60, 50)), ([300, 950, 450, 300], 'Morsetaste', (190, 150, 70))],
 'geraet_heil.jpg': [([600, 300, 350, 400], 'Kabel\ngeflickt', (60, 130, 70)), ([300, 950, 450, 300], 'Morsetaste', (190, 150, 70))],
 'schublade_zu.jpg': [([150, 400, 800, 700], 'Schublade zu\n(kleines Schloss)', (120, 80, 50))],
 'schublade_offen.jpg': [([150, 400, 800, 700], 'Schublade offen\n(leer)', (90, 70, 50))],
 'kartentisch_nah.jpg': [([120, 300, 700, 700], 'Seekarte', (180, 160, 120)), ([790, 420, 270, 420], 'Logbuch', (110, 60, 40)), ([150, 1050, 750, 250], 'Zirkel, Dreieck', (150, 150, 160))],
 'karte_nah.jpg': [],
 'instrumente_nah.jpg': [],
 'ende3.jpg': [([150, 300, 780, 700], 'Gewitterfront\nvor dem Fenster', (60, 70, 110))],
}
for n, bs in S.items():
    im, d = base(n.replace('.jpg', ''), *(((200, 185, 150), (170, 150, 110)) if n == 'karte_nah.jpg' else ()))
    if n == 'instrumente_nah.jpg':
        d.ellipse([70, 480, 510, 920], fill=(225, 210, 170), outline=(190, 150, 70), width=14); d.ellipse([600, 500, 1000, 900], fill=(235, 228, 205), outline=(190, 150, 70), width=14)
    for r, t, c in bs: box(d, r, t, c)
    save(im, n)
for n, (t, c) in {'schluesselchen': ('kleiner\nSchlüssel', (190, 150, 70)), 'zange': ('Zange', (160, 50, 40)), 'telegramm': ('Tele-\ngramm', (220, 210, 180)),
                  'kabel': ('Kabel', (60, 60, 60)), 'kabelAb': ('Kabel\nblank', (180, 110, 60)), 'funkspruch': ('Funk-\nspruch', (200, 190, 160))}.items():
    p = os.path.join(OUT, n + '.png')
    if os.path.exists(p): continue
    im = Image.new('RGBA', (256, 256)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([18, 18, 238, 238], radius=36, fill=c + (255,), outline=(240, 220, 170, 255), width=6)
    d.multiline_text((128, 128), t, font=F(34), fill=(255, 250, 235, 255), anchor='mm', align='center', stroke_width=2, stroke_fill=(0, 0, 0, 255))
    im.save(p)
print('fertig')
