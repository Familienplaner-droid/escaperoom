# Bildaufbereitung Station Nyx, Kapitel 3 (Labor). Aufruf: python3 tools/nyx_bilder3.py www/books/station-nyx/img/
import sys
from PIL import Image, ImageFilter, ImageDraw
import numpy as np
U='/mnt/user-data/uploads/'; O=sys.argv[1]
def up(f): return Image.open(U+f+'-image.png')
INIT=up('14e0e34e').convert('RGB'); DONE=up('657d32c1').convert('RGB')
INIT.save(O+'labor.jpg',quality=82,optimize=True)
def save(img,box,name,f=10):
    x0,y0,x1,y1=box; c=img.crop(box).convert('RGBA'); W,H=c.size
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rectangle([f,f,W-1-f,H-1-f],fill=255)
    if x0==0: ImageDraw.Draw(m).rectangle([0,f,f,H-1-f],fill=255)
    if x1==1086: ImageDraw.Draw(m).rectangle([W-1-f,f,W-1,H-1-f],fill=255)
    c.putalpha(m.filter(ImageFilter.GaussianBlur(f/2))); c.save(O+name+'.webp',quality=86)
# Kühlschrank: unten nicht über die Spüle (die fehlt in der Variante)
c=DONE.crop((0,300,262,800)).convert('RGBA'); m=Image.new('L',c.size,0); d=ImageDraw.Draw(m)
d.rectangle([0,0,252,290],fill=255); d.rectangle([0,290,172,490],fill=255)
c.putalpha(m.filter(ImageFilter.GaussianBlur(4))); c.save(O+'p_kuehl.webp',quality=86)
save(DONE,(0,815,232,1185),'p_lade3'); save(DONE,(500,330,765,830),'p_tuer3')
save(DONE,(985,285,1050,425),'p_flasche',f=8)
up('c83462d7').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro3.jpg',quality=84)
up('8a65aa8d').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'erinnerung3.jpg',quality=84)
up('fe269ed7').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'mikroskop.jpg',quality=86)
def icon(im,name,pad=.08):
    a=np.array(im)[:,:,3]; ys,xs=np.where(a>40); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=im.crop(box); s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True); sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
def sheet(f,names,gap=8):
    im=up(f).convert('RGBA'); a=np.array(im)[:,:,3]; cols=np.where(a.max(0)>40)[0]; segs=[]; s0=cols[0]; p=cols[0]
    for c in cols[1:]:
        if c>p+gap: segs.append((s0,p)); s0=c
        p=c
    segs.append((s0,p)); assert len(segs)==len(names),segs
    for (x0,x1),n in zip(segs,names):
        rows=np.where(a[:,x0:x1+1].max(1)>40)[0]; icon(im.crop((x0,rows[0],x1+1,rows[-1]+1)),n)
sheet('61db829c',['probe','probe_warm','probe_zentri','roehrchen','wasserroehrchen'])
# Objektträger liegen schräg und überlappen in x → nach zusammenhängenden Flächen trennen
import cv2
im=up('840b45d4').convert('RGBA'); a=np.array(im)
n,lab,st,_=cv2.connectedComponentsWithStats((a[:,:,3]>40).astype('uint8'))
big=sorted([k for k in range(1,n) if st[k,4]>20000],key=lambda k:st[k,0])
for k,name in zip(big,['objekttraeger','praeparat','praeparat_gef']):
    m=cv2.dilate((lab==k).astype('uint8'),np.ones((5,5),np.uint8)).astype(bool); b=a.copy(); b[~m,3]=0
    x,y,w,h=st[k,:4]; icon(Image.fromarray(b).crop((x,y,x+w,y+h)),name)
icon(up('3b0ff91d').convert('RGBA'),'faerbung')
