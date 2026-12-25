"""Add the motion layer to the catalog build: scroll reveals, the vine, tank taps,
the wandering isopod and the secret TV channel.

Run: python3 tools/motion_edits.py site/index.html site/index.html
The CSS and JS live in tools/motion/. This script drops them into the page and makes
five exact swaps in the TV code. It stops if any swap does not match.
"""
import pathlib
import sys

src, dst = sys.argv[1], sys.argv[2]
here = pathlib.Path(__file__).parent / "motion"
html = open(src, encoding="utf-8").read()
before = html
assert "motion layer" not in html, "the motion layer is already in this page"


def swap(old, new):
    global html
    found = html.count(old)
    assert found == 1, f"expected 1 match, found {found}: {old[:70]!r}"
    html = html.replace(old, new)


# The CSS goes in ahead of the reduced-motion block so that block still has the last word.
swap("@media (prefers-reduced-motion: reduce){",
     (here / "motion.css").read_text(encoding="utf-8") + "\n@media (prefers-reduced-motion: reduce){")

# The JS goes at the end of the page script, inside it, so it can use the page's own helpers.
swap("  route();\n})();\n", "  route();\n\n" + (here / "motion.js").read_text(encoding="utf-8") + "})();\n")

# 5. Secret TV channel: one more turn of the knob past the last piece lands on the goat.
swap("  const CHANNELS = PIECES.map(",
     "  const GOAT_TV = { secret: true, img: 'goat.jpg', pos: '40% 25%', "
     "alt: 'Sara holding a sleepy baby goat on a sunny day', piece: { title: 'The Goat Channel' } };\n"
     "  const CHANNELS = PIECES.map(")
swap("    const c = CHANNELS[ch];", "    const c = CHANNELS[ch] || GOAT_TV;")
swap("    const label = 'CH ' + String(ch + 1).padStart(2, '0');",
     "    const label = c.secret ? 'CH ??' : 'CH ' + String(ch + 1).padStart(2, '0');")
swap("    $('#tvTitle').textContent = c.piece.title;",
     "    $('#tvTitle').textContent = c.piece.title;\n"
     "    $('#tvLink').textContent = c.secret ? 'Meet Sara' : 'See it in the shop';")
swap("    ch = (ch + 1) % CHANNELS.length;",
     "    ch = (ch + 1) % (CHANNELS.length + 1);\n"
     "    if (ch === CHANNELS.length) toast('You found the secret channel. All goat, all the time.', 3400);")
swap("  $('#tvLink').addEventListener('click', () => showPiece(CHANNELS[ch].id));",
     "  $('#tvLink').addEventListener('click', () => CHANNELS[ch] ? showPiece(CHANNELS[ch].id) : go('meet'));")

assert html.count("\u2014") == before.count("\u2014"), "an em dash was added"
open(dst, "w", encoding="utf-8").write(html)
print("ok", len(html))
