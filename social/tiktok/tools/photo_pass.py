"""Slow push over four of Sara's shrimp photos. Writes 1080x1920 frames.
Each shot is (file, start box, end box); a box is (center x, center y, height) in source pixels.
The pail rim shows in a corner of 05 and 06. It was checked at full size: pattern only, no brand name."""
import sys, os
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
SHOTS = [
    ("02-blue-shrimp-in-plants.jpg",   (1450, 760, 1450), (1600, 800, 1150)),
    ("05-pail-shrimp-closeup-a.jpg",   (860, 1050, 1950), (800, 1100, 1650)),
    ("06-pail-shrimp-closeup-b.jpg",   (900, 1050, 1950), (850, 1200, 1650)),
    ("07-baby-shrimp-closeup.jpg",     (790, 1000, 2000), (900, 950, 1500)),
]
FPS, HOLD, FADE = 30, 75, 12   # 2.5 s a photo, 0.4 s cross fade
def frame(im, a, b, t):
    t = t * t * (3 - 2 * t)                     # ease
    cx, cy, h = (a[i] + (b[i] - a[i]) * t for i in range(3))
    w = h * 9 / 16
    cx = min(max(cx, w / 2), im.width - w / 2); cy = min(max(cy, h / 2), im.height - h / 2)
    box = (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
    return im.resize((1080, 1920), Image.LANCZOS, box=box)
n = 0; prev_tail = []
for name, a, b in SHOTS:
    im = Image.open(os.path.join(src, name)).convert("RGB")
    total = HOLD + FADE
    frames = [frame(im, a, b, i / (total - 1)) for i in range(total)]
    for i, f in enumerate(frames[:HOLD]):
        if i < len(prev_tail):
            f = Image.blend(prev_tail[i], f, (i + 1) / (FADE + 1))
        f.save(os.path.join(out, "%04d.jpg" % n), quality=95); n += 1
    prev_tail = frames[HOLD:]
