# Bildaufbereitung Station Nyx, Kapitel 5 (MIRAs Kern) + Cover/Finale. Aufruf: python3 tools/nyx_bilder5.py www/books/station-nyx/img/
import sys
from PIL import Image, ImageFilter, ImageDraw
U='/mnt/user-data/uploads/'; O=sys.argv[1]
def up(f): return Image.open(U+f+'-image.png')
INIT=up('3befde60').convert('RGB'); DONE=up('db7ee14f').convert('RGB')
INIT.save(O+'kern.jpg',quality=82,optimize=True); DONE.save(O+'kern_hell.jpg',quality=82,optimize=True)
def save(img,box,name,f=14):
    x0,y0,x1,y1=box; c=img.crop(box).convert('RGBA'); W,H=c.size
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rectangle([f,f,W-1-f,H-1-f],fill=255)
    if x0==0: ImageDraw.Draw(m).rectangle([0,f,f,H-1-f],fill=255)
    if x1==1086: ImageDraw.Draw(m).rectangle([W-1-f,f,W-1,H-1-f],fill=255)
    c.putalpha(m.filter(ImageFilter.GaussianBlur(f/2))); c.save(O+name+'.webp',quality=86)
save(DONE,(0,220,340,440),'p_rohr'); save(DONE,(0,525,190,760),'p_term'); save(DONE,(870,285,1075,690),'p_rack')
for f,n in [('14371e62','intro5'),('1461bd3a','erinnerung5'),('9c60a715','finale'),('0f035953','cover')]:
    up(f).convert('RGB').resize((600,800),Image.LANCZOS).save(O+n+'.jpg',quality=85)
up('18f5b1c4').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'ring.jpg',quality=86)
up('fac249b0').convert('RGB').resize((720,720),Image.LANCZOS).save(O+'terminal.jpg',quality=86)
