# Instagram kit

Everything needed to open the Summer Sara Supplies Instagram account. Nothing here is posted, scheduled or connected to anything.

| File | What it is |
|---|---|
| `preview.jpg` | One sheet: the profile image, the bio, the nine-post grid on a phone, the three Reels |
| `setup-checklist.md` | The sign-up tap-through for iPhone, with every field to paste |
| `../avatar.jpg` | The profile image, shared by all three platforms |
| `posts/` | The first nine posts, 1080 x 1350 JPG, plus `captions.md` and four spares |
| `reels/` | Covers and captions for the three Reels. The video files are in `../tiktok/videos/` |
| `build/` | The scripts that made all of it |

![Preview](preview.jpg)

## Remake it

From the repo root:

```
python3 social/instagram/build/make_posts.py
cd social/instagram/build
node shot.js preview.html ../preview.jpg 1600 1800
```

Needs Pillow, Playwright with Chromium, and a connection to Google Fonts for the site's fonts. The profile image is made by `social/tools/avatar.js`. The Reels are made by the TikTok kit's tools.
