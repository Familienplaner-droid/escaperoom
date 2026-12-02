# Bildaufbereitung Kapitel 4 (Wäscherei/Keller): Zustandsbilder per Differenzmasken zusammensetzen
# Aufruf: python3 tools/hotel_bilder4.py cb50199a bc3c302d   (Hash von "Keller ohne Werkzeug" und "Feuer ohne Werkzeug")
import cv2, numpy as np, sys
from PIL import Image
U='/mnt/user-data/uploads/'; O='/home/claude/escaperoom/www/books/hotel-am-nebelsee/img/'
rd=lambda h: cv2.imread(U+h+'-image.png').astype(np.float32)
B=rd('a14e29fb'); LINE=rd('fbd77aa7'); DOOR=rd('4c8e3dd6'); FIRE=rd('641ef62f'); MANG=rd('50790eb7'); LOTTE=rd('8621552b')
NT_HASH=sys.argv[1] if len(sys.argv)>2 else None; NTF_HASH=sys.argv[2] if len(sys.argv)>2 else None
def inpaint_tools(img):
  m=np.zeros(img.shape[:2],np.uint8)
  cv2.fillPoly(m,[np.array([[360,640],[392,636],[410,830],[462,960],[440,985],[380,975],[372,850]],np.int32)],255)
  cv2.fillPoly(m,[np.array([[12,282],[44,280],[122,1050],[100,1056]],np.int32)],255)
  m=cv2.dilate(m,np.ones((9,9),np.uint8)); return cv2.inpaint(img.astype(np.uint8),m,7,cv2.INPAINT_TELEA).astype(np.float32)
NT=rd(NT_HASH) if NT_HASH else inpaint_tools(B)          # Keller ohne Stange/Schaufel
NTF=rd(NTF_HASH) if NTF_HASH else inpaint_tools(FIRE)    # Feuer ohne Stange/Schaufel
H,W=B.shape[:2]
def rect(x,y,w,h,soft=8):
  m=np.zeros((H,W),np.float32); m[y:y+h,x:x+w]=1; return cv2.GaussianBlur(m,(0,0),soft)
def diffmask(V,R,thr=30,grow=9,soft=3):
  d=np.abs(V-B).max(axis=2); m=((d>thr)*R).astype(np.uint8)
  m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)); m=cv2.dilate(m,np.ones((grow,grow),np.uint8))
  return cv2.GaussianBlur(m.astype(np.float32),(0,0),soft)
R_LINE=rect(330,130,590,450); sheets=diffmask(LINE,(R_LINE>.5).astype(np.uint8))   # Laken unten
R_DOOR=rect(565,440,290,415)*(1-sheets)
R_FIRE=np.maximum(rect(40,90,330,520),rect(40,560,520,540))*(1-sheets)*(1-R_DOOR)
R_MANG=diffmask(MANG,(rect(550,640,530,620)>.5).astype(np.uint8),thr=28)
R_POLE=rect(0,270,135,800,5); R_SHOV=rect(345,620,140,385,5)
def comp(line,door,pole,shov,fire,mang):
  img=B.copy()
  L=lambda V,M: (V*M[...,None]+img*(1-M[...,None]))
  if line: img=L(LINE,R_LINE)
  if door: img=L(DOOR,R_DOOR)
  if pole: img=L(NT,R_POLE)
  if shov: img=L(NT,R_SHOV)
  if fire: img=L(NTF,R_FIRE); img=L(NTF,R_POLE*(1-sheets)); img=L(NTF,R_SHOV)
  if mang: img=L(MANG,R_MANG)
  return img.astype(np.uint8)
# Zustände: Datei-Name = keller_<l><d><p><s><f><m>
done=set()
for line in (0,1):
 for door in (0,1):
  if door and not line: continue
  for pole in (0,1):
   if line and not pole: continue      # Leine runter nur mit Stange
   for shov in (0,1):
    for fire in (0,1):
     if fire and not (door and shov and pole): continue
     for mang in (0,1):
      if mang and not fire: continue
      k=f'{line}{door}{pole}{shov}{fire}{mang}'
      cv2.imwrite(O+f'keller_{k}.jpg',comp(line,door,pole,shov,fire,mang),[cv2.IMWRITE_JPEG_QUALITY,78]); done.add(k)
print(sorted(done))
cv2.imwrite(O+'keller_lotte.jpg',LOTTE.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,80])
Image.open(U+'4a0bcaa0-image.png').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro4.jpg',quality=84)
Image.open(U+'dcafae5b-image.png').convert('RGB').resize((900,675),Image.LANCZOS).save(O+'manometer.jpg',quality=84)
def icon(h,name,thr=20):
  im=Image.open(U+h+'-image.png').convert('RGBA'); a=np.array(im); a[a[...,3]<thr,3]=0; im=Image.fromarray(a)
  bb=im.getbbox(); im=im.crop(bb); s=max(im.size); pad=int(s*.06); c=Image.new('RGBA',(s+2*pad,s+2*pad)); c.paste(im,((s+2*pad-im.width)//2,(s+2*pad-im.height)//2))
  c.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True); c.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=86)
for h,n in [('344dcfd2','waeschestange'),('b1a5f2fa','schuppenschluessel'),('4ae3a7d7','schaufel'),('d6cb6646','schaufel_kohle'),('b9228273','zeitung'),('064d3f27','fidibus')]: icon(h,n)
