# Summer Sara Supplies: site, domain, email

The website for Summer Sara Supplies: real-plant terrariums, moss-ball jars, mounted ferns and how-to guides.

**Status: not live yet.** The catalog launch build is ready. The domain is not bought and nothing is deployed.

![Catalog launch build](preview/summer-sara-catalog-preview.jpg)

## What is in here

| Folder | What it is |
|---|---|
| `site/` | The catalog launch build. One page (`index.html`) plus photos. This is what goes live. |
| `original/` | The Dec 24 preview page, untouched. It has the cart and the sample entries. Kept so the launch build can be remade from it. |
| `tools/` | The scripts that made the launch build and the review screenshots. |
| `preview/` | One JPG showing the launch build. |

## Catalog launch: what it means

Prices show on every card. There is no cart and no checkout yet.

- Finished pieces: **Ask to buy** opens the contact form with the piece name filled in.
- How-to guides: **Coming soon**, with a **Tell me when it's ready** button.
- The cart is hidden behind one switch. In `site/index.html`, `const CATALOG = true;` turns catalog mode on. Set it to `false` when payments are connected.
- The Workbench tab hides itself until there is a real entry to show.
- The contact form opens the visitor's email app with the message ready to send. It does not send by itself yet.

Prices are suggested prices until Sara sends her real ones.

## Launch plan

| Piece | Plan | Done? |
|---|---|---|
| Domain | summersarasupplies.com | Not bought |
| Hosting | Cloudflare, static site from `site/` | Not set up |
| Email | gardenhoe@summersarasupplies.com, forwarded to Sara's inbox | Not set up |
| Contact form | Upgrade from "open email app" to a real send | Not started |

## Motion and hidden extras

These are on the `claude/scroll-animations-easter-eggs` branch until they are approved.

| What | Where | How to see it |
|---|---|---|
| Blocks rise into place | Every page | Scroll |
| A vine grows down the page edge | Home | Scroll |
| Rings, bubbles and darting fish | Critter Room tank | Tap the water |
| A wandering isopod | Any page | Wait about 15 seconds, then poke it |
| The Goat Channel | Home TV | Turn the channel knob past the last piece |

All of it switches off for visitors whose phone or computer is set to reduce motion. The code is in `tools/motion/`.

![Motion preview](preview/summer-sara-motion-preview.jpg)

## Remake the launch build

```
sh tools/build.sh
```

That runs two steps: `tools/catalog_edits.py` makes the catalog version from `original/`, then `tools/motion_edits.py` adds the motion layer. Every change is an exact text swap, and each script stops if a swap does not match. Nothing else in the page moves.

To check the motion layer in a real browser, serve `site/` as shown below and run `node tools/motion_check.js http://127.0.0.1:8765 preview`.

## Remake the screenshots

```
python3 -m http.server 8765 --bind 127.0.0.1 --directory site
node tools/shoot.js http://127.0.0.1:8765 preview
node tools/crops.js http://127.0.0.1:8765 preview
python3 tools/sheet.py preview
```

Needs Playwright with Chromium, and Pillow for the sheet.

## Known gap

`original/index.html` was built from content files and a build script that are not in this repo yet. Until they are, edit `tools/catalog_edits.py` and remake `site/`, or the two will drift apart.
