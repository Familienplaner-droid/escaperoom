# Bildaufbereitung Nachtzug nach Triest, Kapitel 5 (Lokomotive) + Cover.
# Aufruf: python3 tools/nachtzug_bilder5.py <quellordner> www/books/nachtzug/img/
# 01 Führerstand, 02 erledigt, 03 Signallaterne, 04 Intro, 05 Finale, 06 Cover, 07 Handschuhe, 08 Span, 09 brennender Span
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageChops, ImageDraw, ImageEnhance
Q = sys.argv[1].rstrip('/') + '/'; O = sys.argv[2].rstrip('/') + '/'
os.makedirs(O + 'big', exist_ok=True)
L = lambda n: Image.open(Q + n + '.png')
R, E = L('01').convert('RGB'), L('02').convert('RGB')
R.save(O + 'lok.jpg', quality=80, optimize=True)
def patch(box, name, thr=30, grow=10, blur=6):
    d = ImageChops.difference(R.crop(box), E.crop(box)).convert('L').point(lambda v: 255 if v > thr else 0)
    d = d.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(2 * grow + 1)).filter(ImageFilter.GaussianBlur(blur))
    c = E.crop(box).convert('RGBA'); c.putalpha(d); c.save(O + name + '.webp', quality=88)
def rect(box, name, blur=5, pad=6):
    x0, y0, x1, y1 = box; m = Image.new('L', (x1 - x0, y1 - y0), 0)
    ImageDraw.Draw(m).rectangle((pad, pad, x1 - x0 - pad, y1 - y0 - pad), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(blur)); c = E.crop(box).convert('RGBA'); c.putalpha(m); c.save(O + name + '.webp', quality=88)
patch((10, 650, 150, 965), 'p_hand')
patch((300, 680, 840, 1360), 'p_feuer', grow=12, blur=8)
rect((872, 586, 1082, 918), 'p_spind')
patch((830, 870, 1075, 1380), 'p_laterne', grow=12, blur=8)
L('03').convert('RGB').resize((720, 720), Image.LANCZOS).save(O + 'signallaterne.jpg', quality=84)
L('04').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'intro5.jpg', quality=84)
L('05').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'finale.jpg', quality=86)
L('06').convert('RGB').resize((600, 800), Image.LANCZOS).save(O + 'cover.jpg', quality=86)
def icon(im, name, pad=.06):
    a = np.array(im)[:, :, 3]; ys, xs = np.where(a > 40); c = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    s = int(max(c.size) * (1 + 2 * pad)); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(c, ((s - c.width) // 2, (s - c.height) // 2), c)
    sq.resize((192, 192), Image.LANCZOS).save(O + name + '.png', optimize=True); sq.resize((480, 480), Image.LANCZOS).save(O + 'big/' + name + '.webp', quality=88)
for n, name in (('07', 'handschuhe'), ('08', 'span'), ('09', 'span_brennt')): icon(L(n).convert('RGBA'), name)
# Signalbuch-Icon: Codebuch (Kap. 4) grau-blau umgefärbt
cb = Image.open(O + 'big/codebuch.webp').convert('RGBA'); r, g, b, a = cb.split()
grau = ImageEnhance.Color(Image.merge('RGB', (r, g, b))).enhance(0.05)
blau = Image.merge('RGB', [ch.point(lambda v, f=f: min(255, int(v * f))) for ch, f in zip(grau.split(), (0.75, 0.9, 1.25))])
sb = Image.merge('RGBA', (*blau.split(), a)); sb.save(O + 'big/signalbuch.webp', quality=88); sb.resize((192, 192), Image.LANCZOS).save(O + 'signalbuch.png', optimize=True)
print('fertig')
