# Bildaufbereitung Nachtzug nach Triest, Kapitel 2 (Speisewagen).
# Aufruf: python3 tools/nachtzug_bilder2.py <quellordner> www/books/nachtzug/img/
# 01 Raum, 02 erledigt, 03 Tische von oben, 04 Löschblatt, 05 Zahlenschloss, 06 Intro, 07 Icon Rechnungen, 08 Icon Löschblatt
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
Q = sys.argv[1].rstrip('/') + '/'; O = sys.argv[2].rstrip('/') + '/'
os.makedirs(O + 'big', exist_ok=True)
L = lambda n: Image.open(Q + n + '.png')
R, E = L('01').convert('RGB'), L('02').convert('RGB')
R.save(O + 'speisewagen.jpg', quality=80, optimize=True)
def rect(box, name, inner, blur=6):
    x0, y0, x1, y1 = box; m = Image.new('L', (x1 - x0, y1 - y0), 0)
    ImageDraw.Draw(m).polygon([(x - x0, y - y0) for x, y in inner], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(blur)); c = E.crop(box).convert('RGBA'); c.putalpha(m); c.save(O + name + '.webp', quality=88)
rect((318, 742, 592, 866), 'p_serviette', [(326, 750), (584, 750), (584, 858), (326, 858)])
rect((372, 420, 480, 512), 'p_spiess', [(380, 428), (472, 428), (472, 504), (380, 504)], blur=4)
rect((452, 456, 624, 540), 'p_mappe', [(460, 464), (616, 464), (616, 532), (460, 532)], blur=4)
rect((636, 236, 852, 672), 'p_tuer2', [(646, 246), (842, 246), (842, 662), (646, 662)])
L('03').convert('RGB').resize((960, 720), Image.LANCZOS).save(O + 'tische.jpg', quality=84)
L('04').convert('RGB').resize((720, 540), Image.LANCZOS).save(O + 'loeschblatt_nah.jpg', quality=84)
L('05').convert('RGB').resize((720, 720), Image.LANCZOS).save(O + 'postschloss.jpg', quality=84)
L('06').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'intro2.jpg', quality=84)
def icon(im, name, pad=.06):
    a = np.array(im)[:, :, 3]; ys, xs = np.where(a > 40); c = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    s = int(max(c.size) * (1 + 2 * pad)); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(c, ((s - c.width) // 2, (s - c.height) // 2), c)
    sq.resize((192, 192), Image.LANCZOS).save(O + name + '.png', optimize=True); sq.resize((480, 480), Image.LANCZOS).save(O + 'big/' + name + '.webp', quality=88)
icon(L('07').convert('RGBA'), 'rechnungen'); icon(L('08').convert('RGBA'), 'loeschblatt')
print('fertig')
