"""Draw the app icons in the darkroom style (see DESIGN.md).

Red safelight ground, a tilted bone print carrying the runner in ink,
and the week's 7-band test strip along the bottom of the print.
Run: python scripts/make-icons.py  (needs Pillow)
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

S = 2048  # draw large, downsample for clean edges
SAFE_HI, SAFE, SAFE_LO = (218, 58, 36), (196, 35, 27), (150, 23, 15)
PAPER, INK, INK2, AMBER = (246, 231, 218), (26, 10, 8), (44, 22, 18), (255, 162, 77)
OUT = Path(__file__).resolve().parent.parent / 'icons'


def ground():
    """Radial safelight wash, brightest upper-left like the app background."""
    small = Image.new('RGB', (256, 256))
    px = small.load()
    for y in range(256):
        for x in range(256):
            d = (((x - 64) / 256) ** 2 * 0.8 + ((y - 20) / 256) ** 2) ** 0.5 / 0.95
            d = min(d, 1.0)
            if d < 0.45:
                t = d / 0.45; a, b = SAFE_HI, SAFE
            else:
                t = (d - 0.45) / 0.55; a, b = SAFE, SAFE_LO
            px[x, y] = tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))
    return small.resize((S, S), Image.BICUBIC)


def line(d, pts, w):
    d.line(pts, fill=INK, width=w)
    for x, y in pts:
        d.ellipse((x - w / 2, y - w / 2, x + w / 2, y + w / 2), fill=INK)


def print_sheet():
    """The bone print, drawn upright; rotated later."""
    layer = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x0, y0, x1, y1 = 494, 444, 1554, 1604  # 1060 x 1160 sheet, centred
    d.rectangle((x0, y0, x1, y1), fill=PAPER)
    # Runner, in ink.
    w = 112
    d.ellipse((1068, 560, 1268, 760), fill=INK)                      # head
    line(d, [(1100, 840), (930, 1130)], w)                           # torso
    line(d, [(1080, 880), (1220, 1000), (1330, 930)], w)             # front arm
    line(d, [(1060, 900), (900, 900), (820, 1010)], w)               # back arm
    line(d, [(930, 1130), (1100, 1230), (1060, 1380)], w)            # front leg
    line(d, [(930, 1130), (820, 1290), (660, 1260)], w)              # back leg
    # Test strip: 7 bands, first three developed, today framed in amber.
    sy0, sy1 = 1440, 1540
    bx0, bx1, gap = 580, 1468, 10
    bw = (bx1 - bx0 - gap * 6) / 7
    d.rectangle((bx0 - 12, sy0 - 12, bx1 + 12, sy1 + 12), fill=INK)
    for i in range(7):
        a = bx0 + i * (bw + gap)
        fill = INK2 if i < 3 else PAPER
        d.rectangle((a, sy0, a + bw, sy1), fill=fill)
    a = bx0 + 3 * (bw + gap)
    d.rectangle((a - 8, sy0 - 30, a + bw + 8, sy1 - 6), outline=AMBER, width=18, fill=PAPER)
    return layer


def compose():
    img = ground().convert('RGBA')
    sheet = print_sheet().rotate(4, resample=Image.BICUBIC, center=(S / 2, S / 2))
    alpha = sheet.split()[3]
    shadow = Image.new('RGBA', (S, S), (26, 10, 8, 0))
    shadow.putalpha(alpha.point(lambda v: int(v * 0.55)))
    shadow = shadow.transform((S, S), Image.AFFINE, (1, 0, 0, 0, 1, -40)).filter(ImageFilter.GaussianBlur(48))
    img = Image.alpha_composite(img, shadow)
    img = Image.alpha_composite(img, sheet)
    return img.convert('RGB')


if __name__ == '__main__':
    big = compose()
    for name, size in [('icon-512.png', 512), ('icon-192.png', 192), ('apple-touch-icon.png', 180)]:
        big.resize((size, size), Image.LANCZOS).save(OUT / name, optimize=True)
        print('wrote', name)
