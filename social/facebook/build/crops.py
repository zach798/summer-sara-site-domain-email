"""Cuts the Facebook images from the real photos in this repo. Crop and resize only.
Run from the repo root: python3 social/facebook/build/crops.py"""
from PIL import Image
S = 'site/images/'
C = 'content/from-sara/fish-tanks-and-shrimp/photos/'
O = 'social/facebook/'
# (source, crop box left/top/right/bottom, output size, output file)
JOBS = [
    (S+'cake-dome.jpg',      (0, 290, 1050, 1340),  (1080, 1080), 'profile/profile-b-cake-dome.jpg'),
    (S+'tv-closeup.jpg',     (0, 330, 1500, 989),   (1640, 720),  'cover/cover-a-tv-desert.jpg'),
    (C+'01-tank-full-grown-front.jpg', (0, 330, 2000, 1208), (1640, 720), 'cover/cover-b-planted-tank.jpg'),
    (S+'beekeeper.jpg',      (0, 20, 1050, 1332),   (1080, 1350), 'posts/post-1-meet-sara.jpg'),
    (S+'tv-cabinet.jpg',     (130, 0, 1330, 1200),  (1080, 1080), 'posts/post-2-retro-tv-desert.jpg'),
    (S+'cake-dome.jpg',      (0, 60, 1050, 1372),   (1080, 1350), 'posts/post-3-cake-dome-forest.jpg'),
    (C+'01-tank-full-grown-front.jpg', (250, 0, 1750, 1500), (1080, 1080), 'posts/post-4-planted-tank.jpg'),
    (S+'moss-ball-jar.jpg',  (0, 44, 1050, 1356),   (1080, 1350), 'posts/post-5-opening-soon.jpg'),
]
for src, box, size, out in JOBS:
    im = Image.open(src).convert('RGB').crop(box).resize(size, Image.LANCZOS)
    im.save(O+out, 'JPEG', quality=90, optimize=True, progressive=True)
    print(out, im.size)
