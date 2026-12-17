# Riduce i PNG di un tema a 200 colori (file molto più leggeri) senza
# sporcare le zone trasparenti. Uso: python3 tools/shrink-png.py src/themes/informatica/img
import sys, glob
from PIL import Image

for f in sorted(glob.glob(f"{sys.argv[1]}/*.png")):
    im = Image.open(f).convert('RGBA')
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            if px[x, y][3] < 10:
                px[x, y] = (0, 0, 0, 0)
    q = im.quantize(colors=200, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    pal = q.getpalette('RGBA')
    for i in range(3, len(pal), 4):
        if pal[i] < 12:
            pal[i] = 0
    q.putpalette(pal, 'RGBA')
    q.save(f)
