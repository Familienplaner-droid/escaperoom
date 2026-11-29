# Bildaufbereitung Station Nyx, Kapitel 4 (Brücke). Aufruf: python3 tools/nyx_bilder4.py www/books/station-nyx/img/
# Gegenstände hatten Hintergrund: freigestellt mit rembg (isnet-general-use), dann nur das größte zusammenhängende Objekt behalten.
import sys, os
from PIL import Image, ImageFilter, ImageDraw
import numpy as np, cv2
U='/mnt/user-data/uploads/'; O=sys.argv[1]
def up(f): return Image.open(U+f+'-image.png')
L=up('5cf69c36').convert('RGB'); D=up('89a7e324').convert('RGB'); Le=up('d348ac50').convert('RGB'); De=up('073bf73a').convert('RGB')
L.save(O+'bruecke.jpg',quality=82,optimize=True); D.save(O+'bruecke_dunkel.jpg',quality=82,optimize=True)
def save(img,box,name,f=10):
    x0,y0,x1,y1=box; c=img.crop(box).convert('RGBA'); W,H=c.size
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rectangle([f,f,W-1-f,H-1-f],fill=255)
    if x0==0: ImageDraw.Draw(m).rectangle([0,f,f,H-1-f],fill=255)
    if x1==1086: ImageDraw.Draw(m).rectangle([W-1-f,f,W-1,H-1-f],fill=255)
    c.putalpha(m.filter(ImageFilter.GaussianBlur(f/2))); c.save(O+name+'.webp',quality=86)
for src,sfx in [(Le,'_h'),(De,'')]:
    save(src,(780,640,905,785),'p_fach'+sfx); save(src,(845,755,1060,915),'p_nav'+sfx)
    save(src,(0,1000,305,1325),'p_kiste'+sfx); save(src,(0,515,110,845),'p_haken'+sfx)
up('8728ab5a').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro4.jpg',quality=84)
up('8964dc0d').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'erinnerung4.jpg',quality=84)
up('9af0213d').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'holo.jpg',quality=86)
up('c4853f90').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'funkpult.jpg',quality=86)
up('dccad8b2').convert('RGB').resize((900,600),Image.LANCZOS).save(O+'fenster.jpg',quality=86)
def icon(im,name,pad=.07):
    a=np.array(im); al=cv2.morphologyEx(a[:,:,3],cv2.MORPH_OPEN,np.ones((7,7),np.uint8)); a[:,:,3]=np.minimum(a[:,:,3],cv2.dilate(al,np.ones((5,5),np.uint8)))
    n,lab,st,_=cv2.connectedComponentsWithStats((al>110).astype('uint8')); k=1+int(np.argmax(st[1:,4]))
    keep=cv2.dilate((lab==k).astype('uint8'),np.ones((9,9),np.uint8)).astype(bool); a[~keep,3]=0
    # zweite große Fläche (z. B. abgerissenes Kabelende) ebenfalls behalten
    for j in range(1,n):
        if j!=k and st[j,4]>st[k,4]*.08: a[cv2.dilate((lab==j).astype('uint8'),np.ones((9,9),np.uint8)).astype(bool),3]=np.array(im)[:,:,3][cv2.dilate((lab==j).astype('uint8'),np.ones((9,9),np.uint8)).astype(bool)]
    im=Image.fromarray(a); ys,xs=np.where(a[:,:,3]>40); c=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    s=int(max(c.size)*(1+2*pad)); sq=Image.new('RGBA',(s,s),(0,0,0,0)); sq.paste(c,((s-c.width)//2,(s-c.height)//2),c)
    sq.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True); sq.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=88)
RB=sys.argv[2] if len(sys.argv)>2 else '/home/claude/work/rb/'
for n in ['logbuch','chip','headset_kaputt','headset','isolierband']:
    im=np.array(Image.open(RB+n+'.png').convert('RGBA'))
    if n in ('chip','headset_kaputt','headset'):   # heller Lichtstreif vom Hintergrund
        im[:,{'chip':1268,'headset_kaputt':1292,'headset':1292}[n]:,3]=0
        if n=='chip': im[:345,1190:,3]=0
        else: im[355:445,1255:,3]=0
    icon(Image.fromarray(im),n)
