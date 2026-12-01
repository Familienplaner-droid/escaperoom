# Bildaufbereitung Nachtzug nach Triest, Kapitel 3 (Gepäckwagen).
# Aufruf: python3 tools/nachtzug_bilder3.py <quellordner> www/books/nachtzug/img/
# 01 hell, 02 dunkel, 03 erledigt, 04 Waage, 05 Bijou, 06 offener Koffer, 07 Telegrammformular, 08 Intro,
# 09 Streichhölzer, 10 Wurst, 11 Halsband, 12 Telegramm
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageChops, ImageDraw
Q = sys.argv[1].rstrip('/') + '/'; O = sys.argv[2].rstrip('/') + '/'
os.makedirs(O + 'big', exist_ok=True)
L = lambda n: Image.open(Q + n + '.png')
R, D, E = L('01').convert('RGB'), L('02').convert('RGB'), L('03').convert('RGB')
R.save(O + 'gepaeck.jpg', quality=80, optimize=True); D.save(O + 'gepaeck_d.jpg', quality=80, optimize=True)
def patch(src, a, box, name, thr=30, grow=10, blur=5):
    d = ImageChops.difference(a.crop(box), src.crop(box)).convert('L').point(lambda v: 255 if v > thr else 0)
    d = d.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(2 * grow + 1)).filter(ImageFilter.GaussianBlur(blur))
    c = src.crop(box).convert('RGBA'); c.putalpha(d); c.save(O + name + '.webp', quality=88)
patch(E, R, (185, 695, 270, 750), 'p_streich', grow=7, blur=3)
patch(E, R, (32, 575, 240, 725), 'p_jause')
patch(E, R, (755, 495, 1015, 705), 'p_hund')
patch(E, R, (398, 778, 708, 1192), 'p_koffer', grow=8)
# Streichholzschachtel im Dunkeln wegretuschieren: Stück Pult daneben darüberlegen
st = D.crop((128, 704, 178, 744)); m = Image.new('L', st.size, 0); ImageDraw.Draw(m).rectangle((4, 4, 46, 36), fill=255)
m = m.filter(ImageFilter.GaussianBlur(3)); c = Image.new('RGBA', (50, 40)); c.paste(st, (0, 0)); c.putalpha(m)
big = Image.new('RGBA', (60, 44)); big.paste(c, (5, 2)); big.save(O + 'p_streich_d.webp', quality=88)   # bei x=193,y=702
# Waage: gemaltes Laufgewicht entfernen (Balkenstück daneben kopieren), Skala/Gewicht zeichnet das Buch
W = L('04').convert('RGB'); W.paste(W.crop((430, 88, 520, 222)), (622, 88)); W.resize((960, 720), Image.LANCZOS).save(O + 'waage.jpg', quality=84)
L('05').convert('RGB').resize((720, 720), Image.LANCZOS).save(O + 'bijou.jpg', quality=84)
L('06').convert('RGB').resize((720, 720), Image.LANCZOS).save(O + 'koffer_offen.jpg', quality=84)
L('07').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'telegrammblatt.jpg', quality=82)
L('08').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'intro3.jpg', quality=84)
def icon(im, name, pad=.06):
    a = np.array(im)[:, :, 3]; ys, xs = np.where(a > 40); c = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    s = int(max(c.size) * (1 + 2 * pad)); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(c, ((s - c.width) // 2, (s - c.height) // 2), c)
    sq.resize((192, 192), Image.LANCZOS).save(O + name + '.png', optimize=True); sq.resize((480, 480), Image.LANCZOS).save(O + 'big/' + name + '.webp', quality=88)
for n, name in (('09', 'streichhoelzer'), ('10', 'wurst'), ('11', 'halsband'), ('12', 'telegramm')): icon(L(n).convert('RGBA'), name)
print('fertig')
