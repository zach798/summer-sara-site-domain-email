# TikTok setup kit: Summer Sara Supplies

**Status: nothing is posted. No account exists yet.** Everything here is ready for Zach to tap through on his iPhone.

![Preview](preview.jpg)

| File | What it is |
|---|---|
| `setup-checklist.md` | Sign-up steps, every field with the text to paste, account type pick, open decisions |
| `profile/` | Two square profile images, 1080 x 1080 JPG |
| `videos/` | Three vertical videos, 1080 x 1920, no sound, 3.4 to 4 MB each |
| `shot-list-for-sara.md` | Eight vertical shots for Sara to film this week |
| `preview.jpg` | One sheet with all of it |
| `tools/` | The scripts that made the images and videos |

## Profile image

**Decided: A, the wordmark.** Zach's call, Dec 28, 2026.

- **A, `profile-a-wordmark.jpg` (the one to use).** The site's own wordmark: the snake mark, "Summer Sara" and "SUPPLIES", on the site's cream. Same fonts and colors as `site/index.html`. Reads at thumbnail size.
- **B, `profile-b-terrarium.jpg` (not picked, kept as a spare).** A square crop of `site/images/cake-dome.jpg`, a real piece. Pretty at full size, hard to read as a tiny circle.
- Not offered: Sara's own photo. `site/images/sara.jpg` is only 312 x 416, too small to crop for this. Shot 8 on the shot list fixes that.

## The three videos

The source clips are 720p landscape. I tried three ways to make them vertical and looked at each one.

| Way | Verdict |
|---|---|
| Straight vertical crop (blown up 2.7 times) | **Does not hold up.** Soft and smeary. Not used |
| Whole landscape clip over a blurred fill | Sharp but tiny. The tank is a strip across the middle of the phone. Reads like a repost. Not used |
| 4:5 window over a blurred fill (blown up 1.5 times) | **Holds up on a phone.** Fills most of the screen. A little soft if you look hard. Used for videos 1 and 2 |
| Slow push over still photos | **Best of the lot.** The photos are 2000 pixels, so there is room to move. Used for video 3 |

Blunt version: videos 1 and 2 are good enough to open the account. They are not as sharp as a clip shot vertical on the same phone. Once Sara films from the shot list, those will beat these.

### 1. The grown tank (`videos/01-the-grown-tank.mp4`, 5 sec)

- Source: `videos/01-tank-full-grown-pan.mp4`
- On screen: **Real plants.** / for the fish, too
- Caption: `One of Sara's tanks, all grown in. Every plant in there is alive.`
- Music mood: soft and warm, a little dreamy. Slow guitar or easy keys. No beat drop.
- The edges of the tank are cut off. That was the trade for a bigger, sharper picture.

### 2. Just planted (`videos/02-just-planted.mp4`, 8 sec)

- Source: `videos/04-tank-freshly-planted-shrimp-closeup.mp4`, seconds 11 to 19
- On screen: **Just planted.** / cloudy water and all
- Caption: `Just planted. The water is still cloudy and the shrimp are already out looking around.`
- Music mood: calm and patient. Something that sounds like a slow morning.
- The cloudy water makes this one look softer than it is. That is the water, not the edit.

### 3. Meet the shrimp (`videos/03-meet-the-shrimp.mp4`, 10 sec)

- Source: photos 02, 05, 06 and 07
- On screen: **Meet the shrimp.** / there are plenty
- Caption: `Sara keeps plenty of shrimp. Here are a few up close. Look for the baby at the end.`
- Music mood: light and a bit playful. Plucky, bouncy, not silly.
- Photo 04 (the one with the store name on the pail) is not used. A corner of the pail rim shows in photos 05 and 06. I checked it at full size: pattern only, no name.

Hashtags, if any: two or three plain ones at most, like `#terrarium #plantedtank #shrimp`. No wall.

## Fact and guess

Fact, with the file it came from:
- Brand name, wordmark, colors, fonts, "Real plants only", "for the fish, too", "plenty of shrimp", "Little living worlds, made by hand": `site/index.html`
- What each clip and photo shows, their sizes and lengths: `content/from-sara/fish-tanks-and-shrimp/README.md`, and I looked at every one used
- Shrimp are on the gravel in the freshly planted clip: same README, and visible in the video

Guess, check with Sara before posting:
- "Every plant in there is alive." The site says she only uses real plants, so this should be true of this tank. ASK SARA.
- That the full tank and the freshly planted tank are the same tank on the same day. No caption says so. ASK SARA.
- The small pale one in photo 07 is a baby. The content README calls it one. ASK SARA.
- Every plant and animal name. None are used anywhere. ASK SARA.

## Fonts

Two, both from the site: Shrikhand for the big line, Bricolage Grotesque for the small line. The site's handwriting font is not used.

## Remake it

Needs ffmpeg, Pillow, Playwright with Chromium, and the two font files (`shrikhand-latin-400-normal.woff2` from the npm package `@fontsource/shrikhand`, `bricolage-grotesque-latin-standard-normal.woff2` from `@fontsource-variable/bricolage-grotesque`) in one folder.

```
mkdir build
FONT_DIR=fonts node social/tiktok/tools/render_text.js build
social/tiktok/tools/build_videos.sh build .
```

The profile JPGs and `preview.jpg` take two more small steps (convert `build/profile-a.png` to JPG, crop `site/images/cake-dome.jpg` square, grab one frame per video as `build/frame-01.jpg` to `frame-03.jpg`, then run `tools/preview.js build social/tiktok`).

On-screen text lives in `tools/onscreen-text.json`. Change a line there and rerun.
