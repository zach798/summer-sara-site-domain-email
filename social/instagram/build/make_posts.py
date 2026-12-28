"""Crop and size the real photos for Instagram. Crop and resize only. No retouching, no AI.
Feed posts: 1080 x 1350 (4:5). Run from the repo root: python3 social/instagram/build/make_posts.py"""
from PIL import Image
SITE = 'site/images/'
NEW = 'content/from-sara/fish-tanks-and-shrimp/photos/'
OUT = 'social/instagram/'
W, H = 1080, 1350

def crop(src, out, cx=0.5, cy=0.5, zoom=1.0, size=(W, H)):
    """Largest box of the target shape, centered at (cx, cy) as a share of the photo, optional zoom in."""
    im = Image.open(src).convert('RGB')
    iw, ih = im.size
    r = size[0] / size[1]
    bw, bh = (iw, iw / r) if iw / ih < r else (ih * r, ih)
    bw, bh = bw / zoom, bh / zoom
    x = min(max(cx * iw - bw / 2, 0), iw - bw)
    y = min(max(cy * ih - bh / 2, 0), ih - bh)
    im = im.crop((round(x), round(y), round(x + bw), round(y + bh))).resize(size, Image.LANCZOS)
    im.save(OUT + out, quality=92, optimize=True)
    print(out, 'from', src, 'box %dx%d' % (bw, bh))

# Order = the order to post. Post 01 goes up first and ends up bottom right of the grid.
POSTS = [
    ('01-hi-im-sara.jpg',        SITE + 'beekeeper.jpg',        0.5, 0.42),
    ('02-moss-ball-jar.jpg',     SITE + 'moss-ball-jar.jpg',    0.5, 0.50),
    ('03-blue-shrimp.jpg',       NEW + '02-blue-shrimp-in-plants.jpg', 0.70, 0.62, 1.25),
    ('04-birds-nest-fern.jpg',   SITE + 'birds-nest-fern.jpg',  0.5, 0.70),
    ('05-goat-snuggles.jpg',     SITE + 'goat.jpg',             0.5, 0.40),
    ('06-cake-dome-forest.jpg',  SITE + 'cake-dome.jpg',        0.5, 0.55),
    ('07-planted-tank.jpg',      NEW + '01-tank-full-grown-front.jpg', 0.45, 0.5),
    ('08-hoya-on-a-log.jpg',     SITE + 'hoya-mount.jpg',       0.5, 0.45),
    ('09-retro-tv-desert.jpg',   SITE + 'tv-cabinet.jpg',       0.44, 0.5),
]
for out, src, cx, cy, *z in POSTS:
    crop(src, 'posts/' + out, cx, cy, *z)

# Spares, same size, not in the first nine.
crop(SITE + 'tv-closeup.jpg', 'posts/spares/spare-tv-inside.jpg', 0.5, 0.5)
crop(SITE + 'kangaroo-fern.jpg', 'posts/spares/spare-kangaroo-fern.jpg', 0.5, 0.5)
crop(NEW + '03-pink-stem-plant-at-surface.jpg', 'posts/spares/spare-pink-stems.jpg', 0.45, 0.5)
crop(NEW + '07-baby-shrimp-closeup.jpg', 'posts/spares/spare-baby-shrimp.jpg', 0.5, 0.62)

# Profile option B: square crop of the real photo of Sara from the site.
crop(SITE + 'sara.jpg', 'profile/profile-b-sara.jpg', 0.5, 0.36, size=(1080, 1080))
