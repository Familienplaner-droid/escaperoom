# Bildaufbereitung Station Nyx, Kapitel 1. Aufruf: python3 tools/nyx_bilder1.py www/books/station-nyx/img/  (Quellbilder unter U= anpassen)
import sys
from PIL import Image, ImageFilter, ImageDraw
import numpy as np
from collections import deque
U='/mnt/user-data/uploads/'; O=sys.argv[1]
def up(f): return Image.open(U+f+'-image.png')
# Räume
D=up('728a7c81').convert('RGB'); De=up('a0fcf38d').convert('RGB'); L=up('f3c16eef').convert('RGB'); Le=up('8b075884').convert('RGB')
D.save(O+'kryo.jpg',quality=82,optimize=True); L.save(O+'kryo_hell.jpg',quality=82,optimize=True)
def patch(src,box,name,f=10):
    x0,y0,x1,y1=box; c=src.crop(box).convert('RGBA'); w,h=c.size
    m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rectangle([f,f,w-1-f,h-1-f],fill=255)
    # Kanten, die am Bildrand liegen, nicht ausblenden
    if x0==0: ImageDraw.Draw(m).rectangle([0,f,f,h-1-f],fill=255)
    if x1==1086: ImageDraw.Draw(m).rectangle([w-1-f,f,w-1,h-1-f],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(f/2)); c.putalpha(m); c.save(O+name+'.webp',quality=88)
for s,sfx in [(De,''),(Le,'_h')]:
    patch(s,(0,305,195,540),'p_med'+sfx); patch(s,(0,530,135,1125),'p_spind'+sfx); patch(s,(965,795,1086,1145),'p_kasten'+sfx)
patch(Le,(840,440,1025,1140),'p_tuer_h')
up('d006f95e').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro1.jpg',quality=84)
up('d19f8043').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'erinnerung1.jpg',quality=84)
up('b513f6b6').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'sicherungskasten.jpg',quality=85)
# Sicherungen einzeln
sh=up('4985e965').convert('RGBA'); a=np.array(sh)[:,:,3]
cols=np.where(a.max(0)>30)[0]; segs=[];s=cols[0];p=cols[0]
for c in cols[1:]:
    if c>p+5: segs.append((s,p)); s=c
    p=c
segs.append((s,p)); print('fuse segs',segs)
fz=[]
for (x0,x1),n in zip(segs,['rot','blau','gruen','gelb','weiss']):
    rows=np.where(a[:,x0:x1+1].max(1)>30)[0]; c=sh.crop((x0,rows[0],x1+1,rows[-1]+1)); fz.append(c)
    c.resize((int(c.width*330/c.height),330),Image.LANCZOS).save(O+'fuse_'+n+'.webp',quality=90)
def black_cut(im,T=38):
    rgb=np.array(im.convert('RGB')).astype(int); v=rgb.max(2); h,w=v.shape
    bg=np.zeros((h,w),bool); q=deque()
    for x in range(w):
        for y in (0,h-1): q.append((y,x))
    for y in range(h):
        for x in (0,w-1): q.append((y,x))
    while q:
        y,x=q.popleft()
        if bg[y,x] or v[y,x]>=T: continue
        bg[y,x]=True
        if y>0:q.append((y-1,x))
        if y<h-1:q.append((y+1,x))
        if x>0:q.append((y,x-1))
        if x<w-1:q.append((y,x+1))
    al=np.where(bg,np.clip((v-10)/(T-10),0,1)*0.85,1.0)
    al=np.array(Image.fromarray((al*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2)))
    out=np.dstack([rgb.astype('uint8'),al]); return Image.fromarray(out,'RGBA')
def icon(im,name,pad=.06):
    a=np.array(im)[:,:,3]; ys,xs=np.where(a>40); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=im.crop(box); s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True)
    sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
icon(up('6a0b887a').convert('RGBA'),'armband')
icon(black_cut(up('f64b2c0b')),'taschenlampe')
icon(black_cut(up('804e35d0')),'multitool')
icon(black_cut(up('c215fae8')),'uvlampe')
icon(black_cut(up('debdbb28')),'schaltplan')
icon(black_cut(up('c6fe1be3'),T=60),'kristall',pad=.1)
fk=up('0f249666').convert('RGBA'); icon(fk,'filterkappe')
# Sicherungen-Icon: fünf Sicherungen gefächert
S=Image.new('RGBA',(900,900),(0,0,0,0))
for k,c in enumerate(fz):
    c2=c.resize((int(c.width*560/c.height),560),Image.LANCZOS).rotate((k-2)*-14,expand=True,resample=Image.BICUBIC)
    S.alpha_composite(c2,(450-c2.width//2+(k-2)*120,450-c2.height//2+abs(k-2)*25))
icon(S,'sicherungen')
# Filterkappe: dunklen „Schatten-Klecks“ entfernen (vom transparenten Rand aus alles Dunkle wegfluten)
im=np.array(up('0f249666').convert('RGBA')).astype(int); v=im[:,:,:3].max(2); al=im[:,:,3]; h,w=v.shape
bg=np.zeros((h,w),bool); q=deque([(0,0),(h-1,0),(0,w-1),(h-1,w-1)])
while q:
    y,x=q.popleft()
    if bg[y,x] or not (al[y,x]<40 or v[y,x]<95): continue
    bg[y,x]=True
    for yy,xx in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)):
        if 0<=yy<h and 0<=xx<w and not bg[yy,xx]: q.append((yy,xx))
m=np.array(Image.fromarray(((~bg)*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.5)))
im[:,:,3]=np.minimum(al,m); icon(Image.fromarray(im.astype('uint8'),'RGBA'),'filterkappe')
# Kasten (hell): nur dort aus der „erledigt“-Variante nehmen, wo sich auch im Dunkeln etwas geändert hat
# (sonst schaut man durch die offene Tür)
from PIL import ImageChops
box=(965,795,1086,1145)
dm=ImageChops.difference(D.crop(box),De.crop(box)).convert('L').point(lambda v:255 if v>22 else 0)
dm=dm.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
ImageDraw.Draw(dm).rectangle([0,0,992-box[0],1000-box[1]],fill=0)
dm=dm.filter(ImageFilter.GaussianBlur(1.5))
c=Le.crop(box).convert('RGBA'); c.putalpha(dm); c.save(O+'p_kasten_h.webp',quality=88)
