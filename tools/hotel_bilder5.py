# Bildaufbereitung Kapitel 5 (Dachterrasse)
import cv2, numpy as np
from PIL import Image
U='/mnt/user-data/uploads/'; O='/home/claude/escaperoom/www/books/hotel-am-nebelsee/img/'
rd=lambda h: cv2.imread(U+h+'-image.png').astype(np.float32)
B=rd('ec0805d9'); LIT=rd('d83f14a7'); LAD=rd('6f4401b1'); BOX=rd('ddb869ed'); PIA=rd('212ab634')
H,W=B.shape[:2]
def rect(x,y,w,h,soft=8):
  m=np.zeros((H,W),np.float32); m[y:y+h,x:x+w]=1; return cv2.GaussianBlur(m,(0,0),soft)
def diffmask(V,R,thr=26,grow=11,soft=4):
  d=np.abs(V-B).max(axis=2); m=((d>thr)*(R>.5)).astype(np.uint8)
  m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)); m=cv2.dilate(m,np.ones((grow,grow),np.uint8))
  return np.minimum(cv2.GaussianBlur(m.astype(np.float32),(0,0),soft),R)
M_BOX=rect(60,850,330,400); M_LAD=rect(860,120,226,730)
M_PIA=rect(80,560,250,260)
M_LIT=np.clip(rect(380,250,520,800,20)*(1-M_LAD),0,1)            # Schild + rote Spiegelung, ohne Leiterbereich
M_LITL=diffmask(LIT,M_LAD,thr=30)                                  # roter Schimmer im Leiterbereich
def comp(box,lit,lad,pia):
  img=B.copy(); L=lambda V,M: V*M[...,None]+img*(1-M[...,None])
  if box: img=L(BOX,M_BOX)
  if lit: img=L(LIT,M_LIT)
  if lad: img=L(LAD,M_LAD)
  if lit and lad: img=L(LIT,M_LITL*.0+0)  # Leiterbild behält eigenes Licht
  elif lit: img=L(LIT,M_LAD)
  if pia: img=L(PIA,M_PIA)
  return img.astype(np.uint8)
out=[]
for box in (0,1):
 for lit in (0,1):
  if lit and not box: continue
  for lad in (0,1):
   for pia in (0,1):
    if pia and not (lit and lad): continue
    k=f'{box}{lit}{lad}{pia}'; cv2.imwrite(O+f'dach_{k}.jpg',comp(box,lit,lad,pia),[cv2.IMWRITE_JPEG_QUALITY,78]); out.append(k)
print(out)
Image.open(U+'79723fb1-image.png').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro5.jpg',quality=84)
Image.open(U+'7a0c0c0a-image.png').convert('RGB').save(O+'finale.jpg',quality=82)
Image.open(U+'1af6a780-image.png').convert('RGB').resize((480,640),Image.LANCZOS).save(O+'foto.webp',quality=84)
Image.open(U+'e52ada62-image.png').convert('RGB').save(O+'cover.jpg',quality=82)
# Blick vom Wasserturm + leuchtende Buchstaben als Einzel-Ebenen
T=cv2.imread(U+'7dbefb31-image.png'); T=cv2.resize(T,(900,675),interpolation=cv2.INTER_AREA); cv2.imwrite(O+'turmblick.jpg',T,[cv2.IMWRITE_JPEG_QUALITY,82])
s=900/1448; boxes={'H':(515,383,613,522),'O':(643,381,735,522),'T':(765,383,853,522),'E':(888,383,973,522),'L':(1006,383,1095,524)}
g=cv2.cvtColor(T,cv2.COLOR_BGR2GRAY).astype(np.float32)
info={}
for k,(x0,y0,x1,y1) in boxes.items():
  x0,y0,x1,y1=[int(round(v*s)) for v in (x0,y0,x1,y1)]
  pad=22; X0,Y0,X1,Y1=x0-pad,y0-pad,x1+pad,y1+pad
  sub=g[y0:y1,x0:x1]; fog=np.median(np.concatenate([g[y0-6:y0-2,x0:x1].ravel(),g[y0:y1,x1+2:x1+6].ravel(),g[y0:y1,x0-6:x0-2].ravel()]))
  m=np.zeros((Y1-Y0,X1-X0),np.float32); m[pad:pad+(y1-y0),pad:pad+(x1-x0)]=(sub<fog-14)
  m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
  n,lab,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8))   # nur den Buchstaben behalten, Krümel weg
  keep=np.zeros_like(m)
  for i in range(1,n):
    if st[i,cv2.CC_STAT_AREA]>300: keep[lab==i]=1
  m=keep
  if k=='L': m[:int(470*s)-Y0, int(1052*s)-X0:]=0   # dunkler See oben rechts neben dem L gehört nicht dazu
  crop=T[Y0:Y1,X0:X1].astype(np.float32); lum=cv2.cvtColor(crop.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)/255
  red=np.zeros_like(crop); red[...,2]=np.clip(120+lum*500,0,255); red[...,1]=np.clip(20+lum*260,0,255)*np.clip(lum*2.2,0,1); red[...,0]=np.clip(10+lum*120,0,255)*np.clip(lum*2,0,1)
  glow=cv2.GaussianBlur(m,(0,0),9)*.75
  a=np.maximum(m*.96,glow); rgb=red*m[...,None]+np.array([40,50,255],np.float32)*(1-m[...,None])
  rgba=np.dstack([rgb,a*255]).astype(np.uint8)
  cv2.imwrite(O+f'turm_{k}.png',rgba); info[k]=(X0,Y0,X1-X0,Y1-Y0)
print(info)
def icon(h,name):
  im=Image.open(U+h+'-image.png').convert('RGBA'); a=np.array(im); a[a[...,3]<20,3]=0; im=Image.fromarray(a)
  bb=im.getbbox(); im=im.crop(bb); s=max(im.size); pad=int(s*.06); c=Image.new('RGBA',(s+2*pad,s+2*pad)); c.paste(im,((s+2*pad-im.width)//2,(s+2*pad-im.height)//2))
  c.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True); c.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=86)
icon('57aa688c','zange')
