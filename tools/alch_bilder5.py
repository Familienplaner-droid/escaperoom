# Bildaufbereitung Die Alchemistin, Kapitel 5 + Cover.
# Aufruf: python3 tools/alch_bilder5.py <quellordner> www/books/die-alchemistin/img/
# Quellordner: 01 Gewölbe dunkel, 02 mit Fackel, 03 Intro, 04 Steinrelief, 05 Klangschalen, 06 Schlussbild, 07 Cover,
# 08 Zunderkästchen, 09 Klöppel, 10 Fackel (nicht verwendet), 11 Notenblatt (5 Streifen)
# Bild „Golem schläft“ fehlt bisher: geschlossene Augen werden per Inpainting als Patch erzeugt (p_schlaf).
import sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
Q=sys.argv[1].rstrip('/')+'/'; O=sys.argv[2].rstrip('/')+'/'
def L(n): return Image.open(Q+n+'.png')
L('01').convert('RGB').save(O+'kata_d.jpg',quality=82,optimize=True)
R=L('02').convert('RGB'); R.save(O+'kata.jpg',quality=82,optimize=True)
# (nicht mehr verwendet, seit kata_s.jpg da ist) Augen zu: helle Augenpixel im Ausschnitt wegretuschieren, dann Lidstrich
box=(395,345,515,400); x0,y0,x1,y1=box
src=cv2.cvtColor(np.array(R.crop(box)),cv2.COLOR_RGB2BGR); hsv=cv2.cvtColor(src,cv2.COLOR_BGR2HSV)
m=((hsv[:,:,2]>150)&(hsv[:,:,1]>60)).astype(np.uint8)*255
m[:, :5]=0; m=cv2.dilate(m,np.ones((5,5),np.uint8))
out=cv2.inpaint(src,m,5,cv2.INPAINT_TELEA)
cv2.line(out,(414-x0,380-y0),(438-x0,379-y0),(10,22,40),2,cv2.LINE_AA); cv2.line(out,(465-x0,370-y0),(485-x0,366-y0),(10,22,40),2,cv2.LINE_AA)
p=Image.fromarray(cv2.cvtColor(out,cv2.COLOR_BGR2RGB)).convert('RGBA')
al=Image.new('L',p.size,0); ImageDraw.Draw(al).rectangle([6,6,p.width-7,p.height-7],fill=255); p.putalpha(al.filter(ImageFilter.GaussianBlur(4)))
p.save(O+'p_schlaf.webp',quality=90)
# Klöppel aus der Glocke genommen (p_kloeppel), Hintergrund ist das dunkle Glockeninnere
box=(780,1200,980,1448); x0,y0,x1,y1=box
src=cv2.cvtColor(np.array(R.crop(box)),cv2.COLOR_RGB2BGR); m=np.zeros(src.shape[:2],np.uint8)
cv2.line(m,(925-x0,1218-y0),(872-x0,1330-y0),255,42); cv2.ellipse(m,(868-x0,1358-y0),(52,56),0,0,360,255,-1); cv2.ellipse(m,(855-x0,1410-y0),(30,34),0,0,360,255,-1)
# Glockeninneres 95 px weiter links als Füllung verwenden (Struktur passt besser als Inpainting)
fill=np.array(R.crop((x0-95,y0,x1-95,y1)))
p=Image.fromarray(fill).convert('RGBA')
p.putalpha(Image.fromarray(cv2.GaussianBlur(cv2.dilate(m,np.ones((9,9),np.uint8)),(0,0),5))); p.save(O+'p_kloeppel.webp',quality=88)
L('03').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro5.jpg',quality=84)
L('04').convert('RGB').resize((960,720),Image.LANCZOS).save(O+'relief.jpg',quality=84)
L('05').convert('RGB').resize((960,720),Image.LANCZOS).save(O+'schalen.jpg',quality=84)
L('06').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'finale.jpg',quality=86)
L('07').convert('RGB').save(O+'cover.jpg',quality=84,optimize=True)
nb=L('11').convert('RGBA').resize((600,800),Image.LANCZOS); nb.save(O+'notenblatt.webp',quality=88)
def icon(im,name,pad=.06):
    a=np.array(im)[:,:,3]; ys,xs=np.where(a>40); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=im.crop(box); s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True)
    sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
for n,name in (('08','zunder'),('09','kloeppel'),('11','wiegenlied')):
    icon(L(n).convert('RGBA'),name)
# 12 = Golem schläft (nachgeliefert) → eigenes Raumbild kata_s.jpg (deckungsgleich mit 02, Klöppel-Patch passt)
import os
if os.path.exists(Q+'12.png'): L('12').convert('RGB').save(O+'kata_s.jpg',quality=82,optimize=True)
print('fertig')
