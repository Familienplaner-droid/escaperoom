# Bildaufbereitung Die Alchemistin, Kapitel 4.
# Aufruf: python3 tools/alch_bilder4.py <quellordner> www/books/die-alchemistin/img/
# Quellordner: 01 Gasse, 02 „erledigt“, 03 Intro, 04 Glasofen, 05 Käfigschloss, 06 Feder, 07 Holzspan, 08 Fingerhut mit Wasser, 09 Wachstrank
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
Q=sys.argv[1].rstrip('/')+'/'; O=sys.argv[2].rstrip('/')+'/'
def L(n): return Image.open(Q+n+'.png')
R,Re=L('01').convert('RGB'),L('02').convert('RGB')
R.save(O+'gasse.jpg',quality=82,optimize=True)
def full(src,box,name,poly,blur=5):
    x0,y0,x1,y1=box; m=Image.new('L',(x1-x0,y1-y0),0)
    ImageDraw.Draw(m).polygon([(x-x0,y-y0) for x,y in poly],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(blur)); c=src.crop(box).convert('RGBA'); c.putalpha(m); c.save(O+name+'.webp',quality=88)
full(Re,(790,25,1010,395),'p_kaefig',[(800,35),(1000,35),(1000,388),(800,388)])
full(Re,(440,140,590,290),'p_korvin',[(452,150),(580,150),(580,282),(452,282)])
full(Re,(780,840,1086,1075),'p_spaene',[(792,850),(1086,850),(1086,1068),(792,1068)])
L('03').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro4.jpg',quality=84)
L('04').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'ofen.jpg',quality=84)
L('05').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'kaefigschloss.jpg',quality=84)
def icon(im,name,pad=.06):
    a=np.array(im)[:,:,3]; ys,xs=np.where(a>40); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=im.crop(box); s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True)
    sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
for n,name in (('06','feder'),('07','holzspan'),('08','wasser'),('09','wachstrank')):
    icon(L(n).convert('RGBA'),name)
print('fertig')
