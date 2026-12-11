# Die Aurora, Kapitel 6: Platzhalterbilder (nur Dateien, die es noch nicht gibt – echte Bilder bleiben unangetastet).
import os, subprocess
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(__file__), '..', 'www', 'books', 'aurora')
OUT = os.path.join(ROOT, 'img')
W, H = 1086, 1448
F = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
def base(name, top=(40, 30, 22), bot=(18, 12, 10)):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        k = y / H; d.line([(0, y), (W, y)], fill=tuple(int(top[i] * (1 - k) + bot[i] * k) for i in range(3)))
    d.text((W / 2, 40), 'PLATZHALTER – ' + name, font=F(32), fill=(240, 220, 170), anchor='mt'); return im, d
def box(d, r, label, col=(170, 120, 60)):
    x, y, w, h = r; d.rounded_rectangle([x, y, x + w, y + h], radius=18, fill=tuple(c // 2 for c in col), outline=col, width=5)
    d.multiline_text((x + w / 2, y + h / 2), label, font=F(28), fill=(250, 235, 200), anchor='mm', align='center')
def save(im, n):
    p = os.path.join(OUT, n)
    if os.path.exists(p): print('bleibt:', n); return
    im.save(p, quality=82)
STURM, MORGEN = (40, 50, 80), (230, 170, 90)
S = {
 'west6.jpg': [([110, 480, 520, 640], 'Höhenruder-\nrad', (120, 80, 50)), ([640, 300, 360, 380], 'Höhen-\nmesser', (190, 150, 70))],
 'nord6.jpg': [([120, 110, 840, 560], 'Fenster:\nGewitterfront', STURM), ([270, 700, 500, 600], 'Steuerrad\nmit KETTE', (120, 80, 50)), ([790, 760, 240, 420], 'Kompass', (190, 150, 70))],
 'nord6_frei.jpg': [([120, 110, 840, 560], 'Fenster:\nGewitterfront', STURM), ([270, 700, 500, 600], 'Steuerrad\n(frei)', (120, 80, 50)), ([790, 760, 240, 420], 'Kompass', (190, 150, 70))],
 'nord6_morgen.jpg': [([120, 110, 840, 560], 'Fenster:\nSonnenaufgang', MORGEN), ([270, 700, 500, 600], 'Steuerrad', (120, 80, 50)), ([790, 760, 240, 420], 'Kompass', (190, 150, 70))],
 'ost6.jpg': [([90, 240, 560, 660], 'Ballast-\nTafel', (90, 110, 130)), ([690, 560, 320, 640], 'Maschinen-\ntelegraf', (190, 150, 70))],
 'sued6.jpg': [([300, 280, 480, 1020], 'Tür\nKapitäns-\nkajüte', (120, 80, 50))],
 'kompass_nah.jpg': [], 'hoehe_nah.jpg': [], 'ballast_nah.jpg': [], 'tele_nah.jpg': [],
 'durch_start.jpg': [([150, 400, 786, 600], 'Aurora\nim Gewitter', STURM)],
 'landung_end.jpg': [([150, 400, 786, 600], 'Ada und Johanna\nauf der Gangway', MORGEN)],
}
for n, bs in S.items():
    im, d = base(n.replace('.jpg', ''))
    for r, t, c in bs: box(d, r, t, c)
    save(im, n)
# Morgen-Varianten der Innenwände: vorerst Kopie der Sturmbilder
for n in ('west6', 'ost6', 'sued6'):
    p = os.path.join(OUT, n + '_morgen.jpg')
    if not os.path.exists(p): Image.open(os.path.join(OUT, n + '.jpg')).save(p, quality=82)
p = os.path.join(OUT, 'mappe.png')
if not os.path.exists(p):
    im = Image.new('RGBA', (256, 256)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([18, 18, 238, 238], radius=36, fill=(120, 90, 50, 255), outline=(240, 220, 170, 255), width=6)
    d.multiline_text((128, 128), 'Beweis-\nmappe', font=F(34), fill=(255, 250, 235, 255), anchor='mm', align='center', stroke_width=2, stroke_fill=(0, 0, 0, 255))
    im.save(p)
os.makedirs(os.path.join(ROOT, 'video'), exist_ok=True)
for v, src in (('durchbruch6.mp4', 'durch_start.jpg'), ('landung6.mp4', 'landung_end.jpg')):
    p = os.path.join(ROOT, 'video', v)
    if os.path.exists(p): continue
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-i', os.path.join(OUT, src), '-vf', 'scale=720:1280,zoompan=z=\'1+on/400\':d=150:s=720x1280:fps=30',
                    '-t', '5', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', p], check=True)
print('fertig')
