from pathlib import Path
import shutil
import urllib.request

import pymupdf
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
IMAGES = PUBLIC / "images"
MY = ROOT / "my-files"

IMAGES.mkdir(parents=True, exist_ok=True)

# Résumé
src_pdf = MY / "resume.pdf"
if not src_pdf.exists():
    src_pdf = Path(r"C:\Users\Shaik Firoz\Downloads\Shaik_Appapuram_Firoz_Resume.pdf")
shutil.copy2(src_pdf, PUBLIC / "resume.pdf")
doc = pymupdf.open(PUBLIC / "resume.pdf")
doc[0].get_pixmap(dpi=200).save(IMAGES / "resume-page.png")
print("resume-page.png", (IMAGES / "resume-page.png").stat().st_size)

# Profile square
src_photo = MY / "profile.jpg"
img = Image.open(src_photo).convert("RGB")
side = min(img.size)
left = (img.width - side) // 2
top = max(0, (img.height - side) // 5)  # bias toward the face
if top + side > img.height:
    top = img.height - side
sq = img.crop((left, top, left + side, top + side))
sq = ImageOps.exif_transpose(sq)
sq = sq.resize((800, 800), Image.Resampling.LANCZOS)
sq.save(IMAGES / "profile.png", format="PNG", optimize=True)
print("profile.png", sq.size)

# Favicon
sq.resize((128, 128), Image.Resampling.LANCZOS).save(PUBLIC / "favicon.png", format="PNG")

# OG image
og = Image.new("RGB", (1200, 630), (8, 12, 24))
draw = ImageDraw.Draw(og)
photo = sq.resize((480, 480), Image.Resampling.LANCZOS)
og.paste(photo, (60, 75))
try:
    font_lg = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 54)
    font_sm = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 28)
except OSError:
    font_lg = ImageFont.load_default()
    font_sm = font_lg
draw.text((580, 200), "Shaik Appapuram Firoz", font=font_lg, fill=(240, 236, 228))
draw.text((580, 280), "Java Full Stack Developer", font=font_sm, fill=(180, 190, 210))
draw.text((580, 330), "Chilakaluripeta, India", font=font_sm, fill=(140, 150, 170))
og.save(PUBLIC / "og-image.png", format="PNG")
print("og-image.png")

# Project screenshot from MoneyMosaic repo
url = "https://raw.githubusercontent.com/ShaikAppapuramFiroz/MoneyMosaic/master/screenshots/1.png"
dest = IMAGES / "project-sample.png"
try:
    urllib.request.urlretrieve(url, dest)
    print("project-sample.png from GitHub", dest.stat().st_size)
except Exception as e:
    print("screenshot skip", e)

print("done")
