# Bildaufbereitung Kapitel 1 (Hotel am Nebelsee). Eingaben: hochgeladene ChatGPT-Bilder in /mnt/user-data/uploads/
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFilter
U='/mnt/user-data/uploads/'; O='/home/claude/escaperoom/www/books/hotel-am-nebelsee/img/'
def up(h): return Image.open(U+h+'-image.png')
rooms={'lobby':'c02d87a5','lobby_hell':'31f84d4e','lobby_uhr':'a8cd6678','lobby_hell_uhr':'8549abbb','lobby_kabine':'bef93011','lobby_lotte':'75161caa'}
for n,h in rooms.items(): up(h).convert('RGB').save(O+n+'.jpg',quality=80,optimize=True,progressive=True)
up('e52ada62').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro1.jpg',quality=84,optimize=True)
def icon(im,name,big=True):
  im=im.convert('RGBA'); a=np.array(im); a[a[...,3]<20,3]=0; im=Image.fromarray(a)
  bb=im.getbbox(); im=im.crop(bb); s=max(im.size); pad=int(s*.06); c=Image.new('RGBA',(s+2*pad,s+2*pad)); c.paste(im,((s+2*pad-im.width)//2,(s+2*pad-im.height)//2)); 
  c.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True)
  if big: c.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=86)
for n,h in {'sicherung':'0de2ab5f','uhrschluessel':'e2bb7626','liftschluessel':'4193faa7','zimmerschluessel':'8bf4a517'}.items(): icon(up(h),n)
# Notenblatt: gedruckte Linien entfernen -> leeres Papier
sh=up('755076c8').convert('RGBA'); a=np.array(sh); rgb=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2BGR)
g=cv2.cvtColor(rgb,cv2.COLOR_BGR2GRAY); m=np.zeros_like(g)
for y in range(g.shape[0]):
  row=g[y,100:985]
  if (row<110).mean()>.5: m[y,90:995]=255
m=cv2.dilate(m,np.ones((5,3),np.uint8))
clean=cv2.inpaint(rgb,m,5,cv2.INPAINT_TELEA); a[...,:3]=cv2.cvtColor(clean,cv2.COLOR_BGR2RGB)
blank=Image.fromarray(a); blank.save('noten_leer_full.png')
top=blank.crop((0,0,1086,760)); top.save(O+'noten_blatt.webp',quality=86)
icon(blank,'notenblatt',big=False)
# Schlüsselbrett
up('79fd6b25').convert('RGB').resize((900,675),Image.LANCZOS).save(O+'brett.jpg',quality=84)
import numpy as np, random
from PIL import Image, ImageDraw, ImageFilter
O='/home/claude/escaperoom/www/books/hotel-am-nebelsee/img/'
random.seed(7)
def torn_mask(w,h,side,pos,amp=14,step=9):
  # side='bottom' -> keep above jagged line at y=pos ; 'left'/'right' -> vertical tear at x=pos
  m=Image.new('L',(w,h),0); d=ImageDraw.Draw(m); pts=[]
  if side=='bottom':
    for x in range(0,w+step,step): pts.append((x,pos+random.randint(-amp,amp)))
    d.polygon([(0,0),(w,0)]+pts[::-1][:0]+list(reversed(pts))[::-1][::-1][::-1] if False else [(0,0),(w,0)]+list(reversed(pts)),fill=255)
  else:
    for y in range(0,h+step,step): pts.append((pos+random.randint(-amp,amp),y))
    poly=[(0,0)]+pts+[(0,h)] if side=='left' else [(w,0)]+pts+[(w,h)]
    d.polygon(poly,fill=255)
  return m.filter(ImageFilter.GaussianBlur(.8)), pts
# Notenblatt-Streifen mit gerissener Unterkante
full=Image.open('noten_leer_full.png').crop((0,0,1086,780))
m,_=torn_mask(1086,780,'bottom',740)
a=np.array(full); a[...,3]=np.minimum(a[...,3],np.array(m)); im=Image.fromarray(a).resize((760,546),Image.LANCZOS)
im.save(O+'noten_blatt.webp',quality=82)
# Zeichnung zerreißen
z=Image.open('/mnt/user-data/uploads/795717b7-image.png').convert('RGBA')
w,h=z.size
random.seed(3); mL,pts=torn_mask(w,h,'left',735,amp=18,step=14)
L=z.copy(); L.putalpha(mL)
mR=Image.eval(mL,lambda v:255-v); R=z.copy(); R.putalpha(mR)
# Ganze Zeichnung mit zarter Rissnaht
F=z.convert('RGB'); d=ImageDraw.Draw(F); d.line(pts,fill=(150,120,85),width=3)
F.resize((760,570),Image.LANCZOS).save(O+'zeichnung.webp',quality=84)
def save_half(im,name):
  bb=im.getbbox(); c=im.crop(bb); c.resize((int(c.width*570/c.height),570),Image.LANCZOS).save(O+name+'.webp',quality=84)
  s=max(c.size); p=Image.new('RGBA',(s,s)); p.paste(c,((s-c.width)//2,(s-c.height)//2)); p.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True)
save_half(L,'zeichnung_l'); save_half(R,'zeichnung_r')
s=max(w,h); p=Image.new('RGBA',(s,s)); p.paste(Image.open(O+'zeichnung.webp').resize((w,h)).convert('RGBA'),(0,(s-h)//2)); p.resize((192,192),Image.LANCZOS).save(O+'zeichnung.png',optimize=True)
# Vorschau
bg=Image.new('RGB',(1600,620),(40,40,40)); bg.paste(Image.open(O+'zeichnung_l.webp'),(0,0),Image.open(O+'zeichnung_l.webp')); r=Image.open(O+'zeichnung_r.webp'); bg.paste(r,(800,0),r); bg.save('chk_halves.jpg')
