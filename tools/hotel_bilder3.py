# Bildaufbereitung Kapitel 3 (Ballsaal)
import cv2, numpy as np
from PIL import Image, ImageDraw
U='/mnt/user-data/uploads/'; O='/home/claude/escaperoom/www/books/hotel-am-nebelsee/img/'
rd=lambda h: cv2.imread(U+h+'-image.png')
base,low,opn,lit=rd('9a4e2182'),rd('8945cb43'),rd('21f3b585'),rd('96b35c1e')
# Bühnenbereich aus "offen"/"Kerze" in das Bild "Leuchter unten" setzen, Seil aus "unten" behalten
x0,y0,x1,y1=548,330,935,805
d=cv2.absdiff(low,base).max(axis=2)
rope=(d>38).astype(np.uint8)*255
rope=cv2.morphologyEx(rope,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
rope=cv2.dilate(rope,np.ones((7,7),np.uint8))
keep=np.zeros(rope.shape,np.float32); keep[y0:y1,x0:x1]=1
keep=cv2.GaussianBlur(keep,(0,0),6)            # weiche Kante des Bühnenbereichs
rp=cv2.GaussianBlur(rope.astype(np.float32)/255,(0,0),1.5)
w=(keep*(1-rp))[...,None]
for name,src in [('ballsaal_unten_offen',opn),('ballsaal_unten_licht',lit)]:
  comp=(src*w+low*(1-w)).astype(np.uint8); cv2.imwrite(O+name+'.jpg',comp,[cv2.IMWRITE_JPEG_QUALITY,80])
cv2.imwrite('/home/claude/work/rope_mask.png',(w[...,0]*255).astype(np.uint8))
for n,img in [('ballsaal',base),('ballsaal_unten',low),('ballsaal_offen',opn)]: cv2.imwrite(O+n+'.jpg',img,[cv2.IMWRITE_JPEG_QUALITY,80])
Image.open(U+'59b375a9-image.png').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro3.jpg',quality=84)
def icon(im,name,thr=20,dot=None):
  im=im.convert('RGBA'); a=np.array(im); a[a[...,3]<thr,3]=0; im=Image.fromarray(a)
  bb=im.getbbox(); im=im.crop(bb); s=max(im.size); pad=int(s*.06); c=Image.new('RGBA',(s+2*pad,s+2*pad)); c.paste(im,((s+2*pad-im.width)//2,(s+2*pad-im.height)//2))
  if dot:  # Farbaufkleber auf das Elfenbein der Taste
    big=c.resize((480,480),Image.LANCZOS); dr=ImageDraw.Draw(big); cx,cy,r=dot[1]
    dr.ellipse((cx-r,cy-r,cx+r,cy+r),fill=dot[0],outline=(60,40,20,180),width=2); c=big
  c.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True); c.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=86)
P=lambda h: Image.open(U+h+'-image.png')
for n,col in [('taste_orange','#ee8a1f'),('taste_hellblau','#5bb6e8'),('taste_dunkelblau','#2f53b8')]: icon(P('971d2c85'),n,dot=(col,(166,330,17)))
icon(P('15037dfc'),'kurbel'); icon(P('39654d0f'),'streich'); icon(P('7177c8de'),'kerze'); icon(P('d5eec22a'),'kerze_an',thr=60); icon(P('b74c8764'),'fibel')
# Grammophon-Kurbel aus dem Bild entfernen (für den Zustand "Kurbel genommen")
_im=cv2.imread(O+'ballsaal.jpg'); _m=np.zeros(_im.shape[:2],np.uint8); cv2.rectangle(_m,(869,956),(910,992),255,-1)
cv2.imwrite(O+'ballsaal_ohnekurbel.jpg',cv2.inpaint(_im,_m,4,cv2.INPAINT_TELEA),[cv2.IMWRITE_JPEG_QUALITY,80])
