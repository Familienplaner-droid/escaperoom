# Bildaufbereitung Die Alchemistin, Kapitel 1.
# Aufruf: python3 tools/alch_bilder1.py <quellordner> www/books/die-alchemistin/img/
# Quellordner: 01..15.png in der Reihenfolge der Prompts (01 Raum hell, 02 dunkel, 03/04 „erledigt“, 05 Intro,
# 06 Misch-Nahansicht, 07 Rezeptpapier, 08 Notenstreifen-Papier, 09 Fingerhut, 10 Nadel, 11 Nadel+Faden,
# 12 Fläschchen, 13 Tinktur, 14 Rezeptzettel-Icon, 15 Notenstreifen-Icon)
import sys
import numpy as np, cv2
from PIL import Image, ImageFilter, ImageChops, ImageDraw
Q=sys.argv[1].rstrip('/')+'/'; O=sys.argv[2].rstrip('/')+'/'
def L(n): return Image.open(Q+n+'.png')
R,D,Re,De=[L(n).convert('RGB') for n in ('01','02','03','04')]
R.save(O+'labor.jpg',quality=82,optimize=True); D.save(O+'labor_d.jpg',quality=82,optimize=True)

def masked(src,a,b,box,name,thr=34,grow=7,blur=4,poly=None):
    """Patch aus src: nur dort, wo sich a und b unterscheiden (plus Rand), weich ausgeblendet."""
    x0,y0,x1,y1=box
    d=ImageChops.difference(a.crop(box),b.crop(box)).convert('L').point(lambda v:255 if v>thr else 0)
    d=d.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(2*grow+1))
    if poly: m=Image.new('L',d.size,0); ImageDraw.Draw(m).polygon([(x-x0,y-y0) for x,y in poly],fill=255); d=ImageChops.multiply(d,m)
    d=d.filter(ImageFilter.GaussianBlur(blur))
    c=src.crop(box).convert('RGBA'); c.putalpha(d); c.save(O+name+'.webp',quality=88)
    return box
def full(src,box,name,poly,blur=5):
    """Patch aus src in einem Vieleck, weich ausgeblendet (bei dunklen Bildern greift die Differenzmaske nicht sauber)."""
    x0,y0,x1,y1=box; m=Image.new('L',(x1-x0,y1-y0),0)
    ImageDraw.Draw(m).polygon([(x-x0,y-y0) for x,y in poly],fill=255)
    if x0==0: ImageDraw.Draw(m).rectangle([0,poly[0][1]-y0,blur*2,max(y for _,y in poly)-y0],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(blur)); c=src.crop(box).convert('RGBA'); c.putalpha(m); c.save(O+name+'.webp',quality=88)
# Nadel: im Original dünn wegretuschieren (Inpainting), sonst sähe man darunter schon die gekippte Waage
def needle_gone(img,a,b):
    box=(40,560,150,775); x0,y0,x1,y1=box
    d=np.array(ImageChops.difference(a.crop(box),b.crop(box)).convert('L'))>30
    line=np.zeros_like(d,np.uint8); cv2.line(line,(133-x0,573-y0),(60-x0,770-y0),1,16)
    m=(d&(line>0)).astype(np.uint8)*255; m=cv2.dilate(m,np.ones((7,7),np.uint8))
    src=cv2.cvtColor(np.array(img.crop(box)),cv2.COLOR_RGB2BGR)
    out=cv2.inpaint(src,m,6,cv2.INPAINT_TELEA); out=Image.fromarray(cv2.cvtColor(out,cv2.COLOR_BGR2RGB)).convert('RGBA')
    al=Image.fromarray(cv2.GaussianBlur(cv2.dilate(m,np.ones((9,9),np.uint8)),(0,0),3)); out.putalpha(al); return out
for img,a,b,s in ((R,R,Re,''),(D,D,De,'_d')):
    needle_gone(img,a,b).save(O+'p_nadel'+s+'.webp',quality=88)
    src=Re if s=='' else De
    full(src,(225,795,440,990),'p_fingerhut'+s,[(236,806),(430,806),(430,982),(236,982)])
    masked(src,a,b,(720,680,915,872),'p_zettel'+s,poly=[(738,812),(860,690),(912,712),(912,872),(800,872)])
    full(src,(0,270,435,740),'p_waage'+s,[(0,276),(418,276),(418,515),(402,540),(402,732),(0,732)])
print('Patches fertig')
L('05').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro1.jpg',quality=84)
L('06').convert('RGB').resize((960,720),Image.LANCZOS).save(O+'mischen.jpg',quality=84)
L('07').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'pergament.jpg',quality=80)
L('08').convert('RGBA').resize((1086,362),Image.LANCZOS).save(O+'notenstreifen.webp',quality=86)
def icon(im,name,pad=.06):
    a=np.array(im)[:,:,3]; ys,xs=np.where(a>40); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=im.crop(box); s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True)
    sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
for n,name in (('09','fingerhut'),('10','nadel'),('11','nadelfaden'),('12','flaeschchen'),('13','tinktur'),('14','rezept'),('15','noten')):
    icon(L(n).convert('RGBA'),name)
print('Icons fertig')
