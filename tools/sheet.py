"""One JPG contact sheet from the review screenshots. Usage: python3 tools/sheet.py preview"""
import sys
from PIL import Image, ImageDraw, ImageFont

folder = sys.argv[1]
panels = [("phone-home.jpg", "Home"), ("crop-piece-card.jpg", "A piece: price + Ask to buy"),
          ("crop-guide-card.jpg", "A guide: price + Coming soon"), ("crop-footer.jpg", "Footer: new email")]
H, PAD, LABEL = 1500, 40, 70
try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 34)
except OSError:
    font = ImageFont.load_default()
images = []
for name, label in panels:
    im = Image.open(f"{folder}/{name}").convert("RGB")
    scale = min(H / im.height, 1.0)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    images.append((im, label))
width = sum(im.width for im, _ in images) + PAD * (len(images) + 1)
sheet = Image.new("RGB", (width, H + LABEL + PAD * 2), "#FFF3C4")
draw = ImageDraw.Draw(sheet)
x = PAD
for im, label in images:
    draw.text((x, PAD), label, fill="#2B1D14", font=font)
    sheet.paste(im, (x, PAD + LABEL))
    x += im.width + PAD
sheet.save(f"{folder}/summer-sara-catalog-preview.jpg", quality=86)
print(sheet.size)
