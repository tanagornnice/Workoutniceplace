"""Draw the ก้าว app icons (see DESIGN.md).

The mark is a single-stroke geometric ก in ink on a white page, with the
app's signal-orange dot sitting where the tone mark of ก้าว goes.
Run: python scripts/make-icons.py  (needs Pillow), then re-embed provenance:
  impeccable embed-prompt icons/<file>.png --prompt "<origin>"
Also writes icons/logo.svg, the same mark as a vector.
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw

S = 2048
PAGE, INK, SIGNAL = (255, 255, 255), (17, 17, 17), (255, 90, 31)
OUT = Path(__file__).resolve().parent.parent / 'icons'

# Geometry in a 0..1 box, shared by the raster and the SVG.
W = 0.075                     # stroke width
X0, X1 = 0.30, 0.64           # stems (shifted left so the dot balances)
YT, YB = 0.36, 0.70           # arch top / baseline
R = (X1 - X0) / 2             # arch radius
CX, CY = (X0 + X1) / 2, YT + R
HOOK = [(X0 + 0.02, CY - 0.075), (X0 - 0.065, CY - 0.005)]   # ก's head flick, leaving the shoulder down-left
DOT = (X1 + 0.06, YT - 0.075, 0.052)                        # tone-mark dot: x, y, r


def stroke_points(n=64):
    pts = [(X0, YB), (X0, CY)]
    for i in range(n + 1):
        a = math.pi + math.pi * i / n          # left -> over the top -> right
        pts.append((CX + R * math.cos(a), CY + R * math.sin(a)))
    pts += [(X1, YB)]
    return pts


def raster():
    img = Image.new('RGB', (S, S), PAGE)
    d = ImageDraw.Draw(img)
    w = int(W * S)
    def P(p): return (p[0] * S, p[1] * S)
    # Stamp round dabs along each path: seamless joins and round caps.
    for path in (stroke_points(256), HOOK):
        pts = [P(p) for p in path]
        for (ax, ay), (bx, by) in zip(pts, pts[1:]):
            n = max(1, int(math.hypot(bx - ax, by - ay) / 3))
            for i in range(n + 1):
                x, y = ax + (bx - ax) * i / n, ay + (by - ay) * i / n
                d.ellipse((x - w / 2, y - w / 2, x + w / 2, y + w / 2), fill=INK)
    x, y, r = DOT
    d.ellipse(((x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S), fill=SIGNAL)
    return img


def svg():
    k = 1000
    main = f"M{X0*k:.1f} {YB*k:.1f} V{CY*k:.1f} A{R*k:.1f} {R*k:.1f} 0 0 1 {X1*k:.1f} {CY*k:.1f} V{YB*k:.1f}"
    hook = f"M{HOOK[0][0]*k:.1f} {HOOK[0][1]*k:.1f} L{HOOK[1][0]*k:.1f} {HOOK[1][1]*k:.1f}"
    x, y, r = DOT
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {k} {k}">'
            f'<title>ก้าว</title><rect width="{k}" height="{k}" fill="#fff"/>'
            f'<path d="{main} {hook}" fill="none" stroke="#111" stroke-width="{W*k:.1f}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<circle cx="{x*k:.1f}" cy="{y*k:.1f}" r="{r*k:.1f}" fill="#ff5a1f"/></svg>\n')


if __name__ == '__main__':
    big = raster()
    for name, size in [('icon-512.png', 512), ('icon-192.png', 192), ('apple-touch-icon.png', 180)]:
        big.resize((size, size), Image.LANCZOS).save(OUT / name, optimize=True)
        print('wrote', name)
    (OUT / 'logo.svg').write_text(svg(), encoding='utf-8')
    print('wrote logo.svg')
