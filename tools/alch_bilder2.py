# Bildaufbereitung Die Alchemistin, Kapitel 2.
# Aufruf: python3 tools/alch_bilder2.py <quellordner> www/books/die-alchemistin/img/
# Quellordner: 01 Raum, 02 „erledigt“, 03 Pípa nah, 04 Intro, 05 Zahnstocher, 06 Zuckermandel, 07 Gangkarte, 08 Silberknopf, 09 Bernstein
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
Q=sys.argv[1].rstrip('/')+'/'; O=sys.argv[2].rstrip('/')+'/'
def L(n): return Image.open(Q+n+'.png')
R,Re=L('01').convert('RGB'),L('02').convert('RGB')
R.save(O+'maeuse.jpg',quality=82,optimize=True)
def full(src,box,name,poly,blur=5):
    x0,y0,x1,y1=box; m=Image.new('L',(x1-x0,y1-y0),0)
    ImageDraw.Draw(m).polygon([(x-x0,y-y0) for x,y in poly],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(blur)); c=src.crop(box).convert('RGBA'); c.putalpha(m); c.save(O+name+'.webp',quality=88)
full(Re,(130,690,275,835),'p_zaun',[(140,698),(265,698),(265,826),(140,826)])
full(Re,(0,895,580,1260),'p_falle',[(0,905),(150,905),(330,980),(570,1150),(570,1250),(0,1250)])
full(Re,(665,470,815,610),'p_bernstein',[(675,478),(808,478),(808,602),(675,602)])
full(Re,(835,275,1086,650),'p_tor',[(850,290),(1086,285),(1086,640),(850,640)],blur=6)
L('04').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro2.jpg',quality=84)
L('03').convert('RGB').resize((600,600),Image.LANCZOS).save(O+'pipa.jpg',quality=84)
def icon(im,name,pad=.06):
    a=np.array(im)[:,:,3]; ys,xs=np.where(a>40); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=im.crop(box); s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True)
    sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
for n,name in (('05','zahnstocher'),('06','mandel'),('07','karte'),('08','knopf'),('09','bernstein')):
    icon(L(n).convert('RGBA'),name)
print('fertig')
