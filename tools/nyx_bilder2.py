# Bildaufbereitung Station Nyx, Kapitel 2 (Hydrogarten). Aufruf: python3 tools/nyx_bilder2.py www/books/station-nyx/img/
import sys, colorsys
from PIL import Image, ImageFilter, ImageDraw, ImageChops
import numpy as np, cv2
from collections import deque
U='/mnt/user-data/uploads/'; O=sys.argv[1]
def up(f): return Image.open(U+f+'-image.png')
INIT=up('57518154').convert('RGB'); DONE=up('b0985721').convert('RGB')
INIT.save(O+'garten.jpg',quality=82,optimize=True)
hsv=lambda im: cv2.cvtColor(np.array(im),cv2.COLOR_RGB2HSV_FULL).astype(int)   # H 0..255
# --- Blüten umfärben (nur in der „erledigt“-Variante): hinten links magenta→blau, vorne links rot→weiß
D=np.array(DONE).copy(); Hs=hsv(DONE); h,s,v=Hs[...,0]*360/256,Hs[...,1]/255,Hs[...,2]/255
yy,xx=np.mgrid[0:1448,0:1086]
bl=(xx>=255)&(xx<=530)&(yy>=470)&(yy<690)&(s>.3)&(v>.35)&((h>285)|(h<5))
fl=(xx>=165)&(xx<=565)&(yy>=690)&(yy<=1160)&(s>.3)&(v>.45)&((h>320)|(h<18))
def soft(m,r=2): return np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)))/255
Hb=Hs.copy(); Hb[...,0]=np.where(bl,int(212/360*256),Hb[...,0])
blue=cv2.cvtColor(Hb.astype('uint8'),cv2.COLOR_HSV2RGB_FULL)
g=np.array(DONE.convert('L')).astype(float); white=np.dstack([np.clip(g*1.18+28,0,255)*k for k in (0.97,0.98,1.0)])
mb=soft(bl)[...,None]; mf=soft(fl)[...,None]
D=D*(1-mb)+blue*mb; D=D*(1-mf)+white*mf
DONE=Image.fromarray(D.astype('uint8'))
# --- Ranken: oben aus „erledigt“, darunter hängende Ranken aus dem Original herausretuschieren
ini=np.array(INIT); Hi=hsv(INIT); hi,si=Hi[...,0]*360/256,Hi[...,1]/255
vm=((hi>40)&(hi<175)&(si>.22))&(yy>=270)&(yy<=540)&(xx>=495)&~((xx>=872)&(xx<=950)&(yy>=295))&~((xx>=836)&(xx<872)&(yy>=345))
vm=cv2.dilate(vm.astype('uint8')*255,np.ones((7,7),np.uint8))
inp=cv2.inpaint(ini,vm,9,cv2.INPAINT_TELEA)
mix=inp.copy().astype(float); w=np.clip((yy-275)/30,0,1)[...,None]
mix=np.array(DONE).astype(float)*(1-w)+mix*w
win=((xx>=765)&(xx<832)&(yy>=270))[...,None]   # Fenster: aus der Variante (dort ohne Ranken)
mix=np.where(win,np.array(DONE).astype(float),mix)
RAN=Image.fromarray(mix.astype('uint8'))
def save(img,box,name,mask=None,f=10):
    x0,y0,x1,y1=box; c=img.crop(box).convert('RGBA'); W,H=c.size
    if mask is None:
        m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rectangle([f,f,W-1-f,H-1-f],fill=255)
        if x0==0: ImageDraw.Draw(m).rectangle([0,f,f,H-1-f],fill=255)
        if x1==1086: ImageDraw.Draw(m).rectangle([W-1-f,f,W-1,H-1-f],fill=255)
        if y0==0: ImageDraw.Draw(m).rectangle([f,0,W-1-f,f],fill=255)
        if y0==0 and x1==1086: ImageDraw.Draw(m).rectangle([W-1-f,0,W-1,f],fill=255)
        m=m.filter(ImageFilter.GaussianBlur(f/2))
    else: m=Image.fromarray(mask[y0:y1,x0:x1]).filter(ImageFilter.GaussianBlur(2))
    c.putalpha(m); c.save(O+name+'.webp',quality=86)
save(RAN,(495,0,1086,545),'p_ranken')
save(DONE,(115,395,262,515),'p_ventil')
dif=np.array(ImageChops.difference(INIT,DONE).convert('L').filter(ImageFilter.GaussianBlur(3)))>16
Hd=hsv(DONE); hd,sd=Hd[...,0]*360/256,Hd[...,1]/255
plant=(sd>.28)&((hd<75)|(hd>300)|((hd>75)&(hd<175)))
pm=dif&(yy>=585)&(yy<=900)&(xx>=55)&(xx<=285)&~(plant&(yy>740)&(xx>190))
save(DONE,(55,585,285,900),'p_pumpe',cv2.dilate(pm.astype('uint8')*255,np.ones((9,9),np.uint8)))
bm=dif&(xx>=168)&(xx<=862)&(yy>=470)&(yy<=1165)&~((xx>=598)&(yy>=690))
hatch=(xx>=420)&(xx<=770)&(yy<590)
bm=bm&(~hatch|plant)
save(DONE,(165,470,865,1165),'p_beete',cv2.dilate(bm.astype('uint8')*255,np.ones((7,7),np.uint8)))
save(DONE,(818,278,952,652),'p_reaktor')
save(DONE,(893,548,1078,712),'p_lade')
save(DONE,(415,318,772,600),'p_luke')
# --- Tisch: Schere und Notizbuch wegretuschieren
def tisch(poly,name,box):
    m=np.zeros((1448,1086),np.uint8); cv2.fillPoly(m,[np.array(poly,np.int32)],255)
    r=cv2.inpaint(ini,m,7,cv2.INPAINT_TELEA); save(Image.fromarray(r),box,name)
tisch([(190,1158),(240,1132),(340,1128),(352,1140),(345,1172),(270,1178),(205,1175)],'p_schere',(180,1115,365,1190))
tisch([(166,1262),(190,1197),(322,1203),(325,1305),(296,1312),(170,1300)],'p_notiz',(150,1185,340,1325))
# --- Nahansichten, Intro, Erinnerung
up('45163cd9').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro2.jpg',quality=84)
up('35ade2fb').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'erinnerung2.jpg',quality=84)
up('020a2790').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'rohrwand.jpg',quality=85)
sh=up('2e85e14f').convert('RGBA'); a=np.array(sh)[:,:,3]
for k,n in enumerate(['I','L','T']):
    xs=[(30,510),(530,1010),(1030,1510)][k]; sub=a[:,xs[0]:xs[1]]; ys=np.where(sub.max(1)>60)[0]; xx2=np.where(sub.max(0)>60)[0]
    sh.crop((xs[0]+xx2[0],ys[0],xs[0]+xx2[-1]+1,ys[-1]+1)).resize((220,220),Image.LANCZOS).save(O+'rohr_'+n+'.webp',quality=90)
pt=up('4e3dcca9').convert('RGBA'); a=np.array(pt)[:,:,3]
cols=np.where(a.max(0)>40)[0]; segs=[];s0=cols[0];p=cols[0]
for c in cols[1:]:
    if c>p+8: segs.append((s0,p)); s0=c
    p=c
segs.append((s0,p)); print('Blätter',segs)
for (x0,x1),n in zip(segs[:4],['weiss','blau','orange','pink']):
    rows=np.where(a[:,x0:x1+1].max(1)>40)[0]; c=pt.crop((x0,rows[0],x1+1,rows[-1]+1))
    if n=='orange':
        arr=np.array(c); Hh=cv2.cvtColor(arr[...,:3],cv2.COLOR_RGB2HSV_FULL).astype(int); Hh[...,0]=(Hh[...,0]+12)%256
        arr[...,:3]=cv2.cvtColor(Hh.astype('uint8'),cv2.COLOR_HSV2RGB_FULL); c=Image.fromarray(arr)
    c.resize((int(c.width*200/c.height),200),Image.LANCZOS).save(O+'blatt_'+n+'.webp',quality=90)
x0,x1=segs[4]; cx=(x0+x1)//2; rows=np.where(a[:,x0:x1+1].max(1)>40)[0]; cy=(rows[0]+rows[-1])//2
r=int((x1-x0)*0.30); c=pt.crop((cx-r,cy-r,cx+r,cy+r)); m=Image.new('L',c.size,0); ImageDraw.Draw(m).ellipse([4,4,2*r-4,2*r-4],fill=255)
m=m.filter(ImageFilter.GaussianBlur(3)); c.putalpha(ImageChops.multiply(c.getchannel('A'),m)); c.resize((120,120),Image.LANCZOS).save(O+'bluete_mitte.webp',quality=90)
# --- Icons
def icon(im,name,pad=.06):
    a=np.array(im)[:,:,3]; ys,xs=np.where(a>40); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=im.crop(box); s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True); sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
def deblob(f):
    im=np.array(up(f).convert('RGBA')).astype(int); v=im[:,:,:3].max(2); al=im[:,:,3]; H_,W_=v.shape
    bg=np.zeros((H_,W_),bool); q=deque([(0,0),(H_-1,0),(0,W_-1),(H_-1,W_-1)])
    while q:
        y,x=q.popleft()
        if bg[y,x] or not (al[y,x]<40 or v[y,x]<95): continue
        bg[y,x]=True
        for y2,x2 in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)):
            if 0<=y2<H_ and 0<=x2<W_ and not bg[y2,x2]: q.append((y2,x2))
    m=np.array(Image.fromarray(((~bg)*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.5)))
    im[:,:,3]=np.minimum(al,m); return Image.fromarray(im.astype('uint8'),'RGBA')
icon(up('f531142d').convert('RGBA'),'gartenschere'); icon(up('ee368aa1').convert('RGBA'),'ventilrad')
icon(up('551b82ff').convert('RGBA'),'algenstarter'); icon(deblob('689d729f'),'etikett'); icon(up('1ef33480').convert('RGBA'),'notiz')
