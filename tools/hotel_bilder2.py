# Bildaufbereitung Kapitel 2 (Zimmer 13)
import cv2, numpy as np
from PIL import Image
U='/mnt/user-data/uploads/'; O='/home/claude/escaperoom/www/books/hotel-am-nebelsee/img/'
def up(h): return Image.open(U+h+'-image.png')
rooms={'zimmer':'4a59117c','zimmer_mond':'73186720','zimmer_lotte':'0f21619b','zimmer_nebel':'9f561c42','zimmer_koffer':'3179c489'}
for n,h in rooms.items(): up(h).convert('RGB').save(O+n+'.jpg',quality=80,optimize=True,progressive=True)
up('7cf21054').convert('RGB').resize((600,800),Image.LANCZOS).save(O+'intro2.jpg',quality=84,optimize=True)
for n,h in {'puppenhaus':'e1118daa','puppenhaus_mond':'25710d49'}.items(): up(h).convert('RGB').resize((720,960),Image.LANCZOS).save(O+n+'.jpg',quality=84,optimize=True)
# Spieluhr vom Kaminsims entfernen (Inpainting) -> Zustandsbilder ohne Spieluhr
for n in ['zimmer','zimmer_mond']:
  im=cv2.imread(O+n+'.jpg'); m=np.zeros(im.shape[:2],np.uint8)
  cv2.rectangle(m,(128,548),(236,617),255,-1)
  out=cv2.inpaint(im,m,9,cv2.INPAINT_TELEA); cv2.imwrite(O+n+'_ohneuhr.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,80])
def icon(im,name,thr=20):
  im=im.convert('RGBA'); a=np.array(im); a[a[...,3]<thr,3]=0; im=Image.fromarray(a)
  bb=im.getbbox(); im=im.crop(bb); s=max(im.size); pad=int(s*.06); c=Image.new('RGBA',(s+2*pad,s+2*pad)); c.paste(im,((s+2*pad-im.width)//2,(s+2*pad-im.height)//2))
  c.resize((192,192),Image.LANCZOS).save(O+name+'.png',optimize=True); c.resize((480,480),Image.LANCZOS).save(O+'big/'+name+'.webp',quality=86)
icon(up('6140e275'),'spieluhr'); icon(up('cc4c8ef7'),'spieluhrschluessel',thr=80); icon(up('102491d0'),'puppe')
