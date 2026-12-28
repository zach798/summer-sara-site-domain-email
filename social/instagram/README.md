# Instagram kit

Everything needed to open the Summer Sara Supplies Instagram account. Nothing here is posted, scheduled or connected to anything.

| File | What it is |
|---|---|
| `preview.jpg` | One sheet: profile image options, bio options, the nine-post grid on a phone |
| `setup-checklist.md` | The sign-up tap-through for iPhone, with every field to paste |
| `profile/` | Two profile images, 1080 x 1080 JPG |
| `posts/` | The first nine posts, 1080 x 1350 JPG, plus `captions.md` and four spares |
| `reels/` | Two Reels, covers, an honest read on quality, and a shot list for Sara |
| `build/` | The scripts that made all of it |

![Preview](preview.jpg)

## Remake it

From the repo root:

```
python3 social/instagram/build/make_posts.py
cd social/instagram/build
node shot.js profile-a.html ../profile/profile-a-wordmark.jpg 1080 1080
node shot.js preview.html ../preview.jpg 1600 1800
```

Needs Pillow, Playwright with Chromium, and a connection to Google Fonts for the site's three fonts. The Reels were cut with ffmpeg: each clip scaled to 1080 wide, set on the site's dark green, with a text layer rendered from `build/ov-*.html`.
