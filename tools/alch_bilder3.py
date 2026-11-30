# Bildaufbereitung Die Alchemistin, Kapitel 3.
# Aufruf: python3 tools/alch_bilder3.py <quellordner> www/books/die-alchemistin/img/
# Quellordner: 01 Raum Kuppel zu, 02 Kuppel offen, 03 Intro, 04 Deckengemälde, 05 Fernrohrblick, 06 Astrolabium-Schloss,
# 07 Kupfermünze, 08 Linse, 09 Sternenstaub, 10 Brief   (Variante „Astrolabium offen“ fehlt bisher)
import sys
import numpy as np
from PIL import Image
Q=sys.argv[1].rstrip('/')+'/'; O=sys.argv[2].rstrip('/')+'/'
def L(n): return Image.open(Q+n+'.png')
L('01').convert('RGB').save(O+'sternwarte.jpg',quality=82,optimize=True)
L('02').convert('RGB').save(O+'sternwarte_mond.jpg',quality=82,optimize=True)
L('03').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro3.jpg',quality=84)
L('04').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'decke.jpg',quality=84)
L('05').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'fernrohr.jpg',quality=84)
# Schloss-Skins der Engine sind quadratisch: mittig quadratisch zuschneiden
L('06').convert('RGB').crop((181,0,1267,1086)).resize((720,720),Image.LANCZOS).save(O+'astrolab.jpg',quality=84)
def icon(im,name,pad=.06):
    a=np.array(im)[:,:,3]; ys,xs=np.where(a>40); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=im.crop(box); s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True)
    sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
for n,name in (('07','muenze'),('08','linse'),('09','sternenstaub'),('10','brief')):
    icon(L(n).convert('RGBA'),name)
print('fertig')
