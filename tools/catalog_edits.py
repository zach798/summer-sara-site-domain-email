"""Turn the Dec 24 preview build into the catalog launch build.

Each edit is an exact, single-match replacement so nothing else in the page moves.
Run: python3 tools/catalog_edits.py original/index.html site/index.html
"""
import re
import sys

src, dst = sys.argv[1], sys.argv[2]
original = open(src, encoding="utf-8").read()
html = original
EMAIL = "gardenhoe@summersarasupplies.com"


def swap(old, new, count=1):
    global html
    found = html.count(old)
    assert found == count, f"expected {count} match(es), found {found}: {old[:70]!r}"
    html = html.replace(old, new)


# 1. Ribbon: say what is true on launch day.
swap("<span>Sneak peek for Sara. Prices, policies and product details are placeholders.</span>",
     "<span>The shop is opening soon. For now, message Sara to claim a piece.</span>")

# 2. Search description the artifact host asks for, right after the title.
swap("<title>Summer Sara Supplies</title>\n",
     "<title>Summer Sara Supplies</title>\n"
     '<meta name="claude:search" content="Summer Sara Supplies is a small shop site for handmade real-plant terrariums, '
     "moss-ball jars and mounted ferns, plus how-to guides. Visitors browse finished pieces, guides and a critter room, "
     'then message the maker to buy. Bright retro look with a console TV on the home page.">\n')

# 3. Header: the cart stays in the page but hidden; an Ask Sara button takes its place.
swap('<button class="cart-btn" type="button" id="cartBtn" aria-haspopup="dialog" aria-controls="drawer">',
     '<button class="cart-btn" type="button" data-go="meet" data-topic="hi">Ask Sara</button>\n'
     '    <button class="cart-btn" type="button" id="cartBtn" aria-haspopup="dialog" aria-controls="drawer" hidden>')
swap(".cart-btn svg{width:20px;height:20px}",
     ".cart-btn svg{width:20px;height:20px}\n.cart-btn[hidden]{display:none}")

# 4. One switch for catalog mode, plus the contact address.
swap('  const SITE = {"newBadgeDays": 30,',
     "  // Catalog launch: no cart or checkout yet. Set CATALOG to false when payments are connected.\n"
     "  const CATALOG = true;\n"
     f"  const CONTACT = '{EMAIL}';\n"
     '  const SITE = {"newBadgeDays": 30,')

# 5. Pieces: price stays on the card, the button messages Sara.
swap("""      : p.price == null
      ? `<button class="btn" type="button" data-go="meet" data-topic="piece" data-about="${esc(p.title)}">Ask about it</button>`""",
     """      : p.price == null || CATALOG
      ? `<button class="btn${p.price == null ? '' : ' btn-pink'}" type="button" data-go="meet" data-topic="piece" data-about="${esc(p.title)}">${p.price == null ? 'Ask about it' : 'Ask to buy'}</button>`""")

# 6. Guides and the bundle: prices stay, the button takes a name for the list.
swap("""<div class="card-foot"><button class="btn btn-pink" type="button" data-add-guide="${g.id}">Add to cart</button></div>""",
     """<div class="card-foot">${CATALOG
          ? `<span class="small-note">Coming soon</span><button class="btn btn-pink" type="button" data-go="meet" data-topic="guide" data-about="the ${esc(g.title)} guide">Tell me when it's ready</button>`
          : `<button class="btn btn-pink" type="button" data-add-guide="${g.id}">Add to cart</button>`}</div>""")
swap("""<button class="btn btn-pink" type="button" data-add-bundle>Add bundle</button>""",
     """${CATALOG
          ? `<button class="btn btn-pink" type="button" data-go="meet" data-topic="guide" data-about="The Whole Lab bundle">Tell me when it's ready</button>`
          : `<button class="btn btn-pink" type="button" data-add-bundle>Add bundle</button>`}""")
swap("""    <div class="grid-cards" id="guideGrid"></div>""",
     """    <div class="notice" style="margin:24px 0 0">
      <svg viewBox="0 0 20 20" aria-hidden="true"><use href="#sprout"/></svg>
      <p>Sara is writing the guides right now. Tap "Tell me when it's ready" on the one you want and she'll let you know when it's done.</p>
    </div>
    <div class="grid-cards" id="guideGrid"></div>""")
swap('<a class="btn btn-pink" href="#guides">Shop how-to guides</a>',
     '<a class="btn btn-pink" href="#guides">See the how-to guides</a>')

# 7. Workbench: the three sample entries come out. The tab hides itself until there is a real one.
html, n = re.subn(r"  const BENCH = \[\n.*?\n  \];\n", "  const BENCH = [];\n", html, count=1, flags=re.S)
assert n == 1, "BENCH block not found"
swap("  $('#freshSec').hidden = !bench.length;\n",
     "  $('#freshSec').hidden = !bench.length;\n"
     "  $$('a[href=\"#workbench\"]').forEach(a => { a.hidden = !bench.length; });\n")

# 8. Contact form: opens the visitor's email app with the message filled in.
swap("""    status.textContent = "Preview only: messages don't send yet. When the site goes live, this lands in Sara's inbox.";""",
     """    const topic = $('#c-topic'), label = topic.options[topic.selectedIndex].text;
    const body = `${$('#c-msg').value.trim()}\\n\\nFrom: ${name.value.trim()}\\nReply to: ${email.value.trim()}`;
    location.href = `mailto:${CONTACT}?subject=${encodeURIComponent('Summer Sara Supplies: ' + label)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Your email app should open with this message ready to send. If it doesn't, write to ${CONTACT}.`;""")
swap("""        <p>Ask about a piece, a custom build for your critter, or a workshop for your group. Sara answers every message herself.</p>
      </div>""",
     f"""        <p>Ask about a piece, a custom build for your critter, or a workshop for your group. Sara answers every message herself.</p>
        <p>Or write to <a href="mailto:{EMAIL}" style="overflow-wrap:anywhere">{EMAIL}</a></p>
      </div>""")

# 9. Footer: the newsletter sign-up is off until there is a list to put people on.
swap("""    <form id="signupForm" novalidate>""",
     f"""    <div>
      <h3>Say hi</h3>
      <p>Questions, custom builds, workshops. Sara answers every message herself.</p>
      <p style="margin-top:12px"><a href="mailto:{EMAIL}" style="color:var(--footer-ink);font-weight:750;overflow-wrap:anywhere">{EMAIL}</a></p>
    </div>
    <!-- Field Notes sign-up is off until there is a list to put people on. -->
    <form id="signupForm" novalidate hidden>""")

assert html.count("\u2014") == original.count("\u2014"), "an em dash was added"
open(dst, "w", encoding="utf-8").write(html)
print("ok", len(html), "sample entries left:", html.count('"sample": true'))
