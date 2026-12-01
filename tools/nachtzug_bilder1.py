# Bildaufbereitung Nachtzug nach Triest, Kapitel 1.
# Aufruf: python3 tools/nachtzug_bilder1.py <quellordner> www/books/nachtzug/img/
# Quellordner: 01..14.png in der Reihenfolge der Prompts (01 Abteil hell, 02 dunkel, 03/04 „erledigt“ hell/dunkel,
# 05 Intro, 06 Spiegelblick, 07 Reisewecker, 08 Papier, 09 Notizbuch, 10 Münze, 11 Zettel, 12 Puderdose,
# 13 Schuhlöffel, 14 Fahrplan)
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageChops, ImageDraw
Q = sys.argv[1].rstrip('/') + '/'; O = sys.argv[2].rstrip('/') + '/'
os.makedirs(O + 'big', exist_ok=True)
def L(n): return Image.open(Q + n + '.png')
R, D, Re, De = [L(n).convert('RGB') for n in ('01', '02', '03', '04')]
R.save(O + 'abteil.jpg', quality=80, optimize=True); D.save(O + 'abteil_d.jpg', quality=80, optimize=True)

def patch(src, a, b, box, name, thr=28, grow=9, blur=5, poly=None):
    """Patch aus src: dort, wo sich a und b unterscheiden (plus Rand), optional auf ein Vieleck begrenzt, weich ausgeblendet."""
    x0, y0, x1, y1 = box
    d = ImageChops.difference(a.crop(box), b.crop(box)).convert('L').point(lambda v: 255 if v > thr else 0)
    d = d.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(2 * grow + 1))
    if poly:
        m = Image.new('L', d.size, 0); ImageDraw.Draw(m).polygon([(x - x0, y - y0) for x, y in poly], fill=255)
        d = ImageChops.lighter(d, m) if poly == 'fill' else d
    d = d.filter(ImageFilter.GaussianBlur(blur))
    c = src.crop(box).convert('RGBA'); c.putalpha(d); c.save(O + name + '.webp', quality=88)
def rect(src, box, name, inner, blur=6):
    """Rechteck-Patch mit weichem Rand (inner = voll deckender Bereich)."""
    x0, y0, x1, y1 = box; m = Image.new('L', (x1 - x0, y1 - y0), 0)
    ImageDraw.Draw(m).polygon([(x - x0, y - y0) for x, y in inner], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(blur)); c = src.crop(box).convert('RGBA'); c.putalpha(m); c.save(O + name + '.webp', quality=88)

for a, b, s in ((R, Re, ''), (D, De, '_d')):
    # Gitter abgeschraubt: Bereich über der Gangtür (Bild reicht bis an den Rand, darum Rechteck)
    rect(b, (0, 0, 175, 262), 'p_gitter' + s, [(0, 0), (162, 0), (162, 250), (0, 250)], blur=4)
    patch(b, a, b, (470, 728, 540, 778), 'p_muenze' + s, thr=22, grow=6, blur=3)
    patch(b, a, b, (690, 1165, 865, 1305), 'p_loeffel' + s, thr=22, grow=8, blur=4)
    # Verbindungstür offen inkl. Lichtschein am Boden
    rect(b, (636, 330, 770, 1005), 'p_tuer' + s, [(648, 342), (756, 342), (756, 990), (648, 990)], blur=5)
print('Patches fertig')

L('05').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'intro1.jpg', quality=84)
L('06').convert('RGB').resize((720, 720), Image.LANCZOS).save(O + 'spiegel.jpg', quality=84)
L('07').convert('RGB').resize((720, 720), Image.LANCZOS).save(O + 'wecker.jpg', quality=84)
L('08').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'papier.jpg', quality=80)

def icon(im, name, pad=.06):
    a = np.array(im)[:, :, 3]; ys, xs = np.where(a > 40); box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    c = im.crop(box); s = int(max(c.size) * (1 + 2 * pad)); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(c, ((s - c.width) // 2, (s - c.height) // 2), c)
    sq.resize((192, 192), Image.LANCZOS).save(O + name + '.png', optimize=True)
    sq.resize((480, 480), Image.LANCZOS).save(O + 'big/' + name + '.webp', quality=88)
for n, name in (('09', 'notizbuch'), ('10', 'muenze'), ('11', 'zettel'), ('12', 'puderdose'), ('13', 'schuhloeffel'), ('14', 'fahrplan')):
    icon(L(n).convert('RGBA'), name)
print('Icons fertig')
