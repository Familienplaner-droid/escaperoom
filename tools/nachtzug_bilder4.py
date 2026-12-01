# Bildaufbereitung Nachtzug nach Triest, Kapitel 4 (Salonwagen).
# Aufruf: python3 tools/nachtzug_bilder4.py <quellordner> www/books/nachtzug/img/
# 01 Raum, 02 erledigt, 03 Sekretär-Medaillons, 04 Briefkopf/Wappen, 05 Lupenblick, 06 Hundeporträt, 07 Intro,
# 08 Lupe, 09 Police, 10 Codebuch
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
Q = sys.argv[1].rstrip('/') + '/'; O = sys.argv[2].rstrip('/') + '/'
os.makedirs(O + 'big', exist_ok=True)
L = lambda n: Image.open(Q + n + '.png')
R, E = L('01').convert('RGB'), L('02').convert('RGB')
R.save(O + 'salon.jpg', quality=80, optimize=True)
def rect(box, name, blur=5, pad=6):
    x0, y0, x1, y1 = box; m = Image.new('L', (x1 - x0, y1 - y0), 0)
    ImageDraw.Draw(m).rectangle((pad, pad, x1 - x0 - pad, y1 - y0 - pad), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(blur)); c = E.crop(box).convert('RGBA'); c.putalpha(m); c.save(O + name + '.webp', quality=88)
rect((160, 668, 318, 752), 'p_fach')
rect((922, 872, 1058, 968), 'p_lupe', blur=4)
rect((484, 921, 810, 1094), 'p_mappe4')
L('03').convert('RGB').resize((960, 480), Image.LANCZOS).save(O + 'sekretaer.jpg', quality=84)
L('04').convert('RGB').resize((720, 540), Image.LANCZOS).save(O + 'briefkopf.jpg', quality=84)
L('05').convert('RGB').resize((720, 720), Image.LANCZOS).save(O + 'lupenblick.jpg', quality=84)
L('06').convert('RGB').resize((720, 720), Image.LANCZOS).save(O + 'portraet.jpg', quality=84)
L('07').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'intro4.jpg', quality=84)
def icon(im, name, pad=.06):
    a = np.array(im)[:, :, 3]; ys, xs = np.where(a > 40); c = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    s = int(max(c.size) * (1 + 2 * pad)); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(c, ((s - c.width) // 2, (s - c.height) // 2), c)
    sq.resize((192, 192), Image.LANCZOS).save(O + name + '.png', optimize=True); sq.resize((480, 480), Image.LANCZOS).save(O + 'big/' + name + '.webp', quality=88)
for n, name in (('08', 'lupe'), ('09', 'police'), ('10', 'codebuch')): icon(L(n).convert('RGBA'), name)
print('fertig')
# Einzelne Medaillons als große Tasten
S3 = L('03').convert('RGB')
for k, x in enumerate((260, 513, 763, 1013, 1263, 1517)):
    S3.crop((x - 122, 418 - 122, x + 122, 418 + 122)).resize((200, 200), Image.LANCZOS).save(O + f'med{k}.webp', quality=86)
print('Medaillons fertig')
