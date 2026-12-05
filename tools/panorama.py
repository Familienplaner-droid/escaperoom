# Teilt ein Panorama (zwei nebeneinanderliegende Wände, Seitenverhältnis 3:2) in zwei Ansichten à 1086 × 1448.
# Aufruf: python3 tools/panorama.py panorama.png links.jpg rechts.jpg
# Das Bild wird zuerst auf 2172 × 1448 gebracht (mittig zugeschnitten, falls das Seitenverhältnis abweicht).
import sys
from PIL import Image
src, left, right = sys.argv[1:4]
im = Image.open(src).convert('RGB')
W, H = 2172, 1448
s = max(W / im.width, H / im.height)
im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
x, y = (im.width - W) // 2, (im.height - H) // 2
im = im.crop((x, y, x + W, y + H))
im.crop((0, 0, W // 2, H)).save(left, quality=84, optimize=True, progressive=True)
im.crop((W // 2, 0, W, H)).save(right, quality=84, optimize=True, progressive=True)
print('fertig:', left, right)
