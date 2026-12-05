"""
Asset optimisation for the Figma exports.

Figma exports photos and UI captures at 2-3x with no compression, which left a
few single images over 6 MB. This script writes an optimised .webp next to each
source file:

  * icons are downscaled to 2x their rendered size,
  * photos and UI captures are re-encoded at a sensible quality.

It only ADDS files - the original PNGs are left untouched, and nothing in the
build references them once the imports point at the .webp versions. Delete the
originals by hand whenever you are happy with the result.

Run from the project root:  python scripts/optimize-assets.py
"""

import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# (path relative to project root, rendered size in CSS px, quality)
ICONS = [
    ("src/assets/icons/check-badge.png", 24, 90),
    ("src/assets/icons/benefit-dot.png", 16, 90),
    ("src/assets/icons/steps/step-1.png", 32, 90),
    ("src/assets/icons/steps/step-2.png", 32, 90),
    ("src/assets/icons/steps/step-3.png", 32, 90),
    ("src/assets/icons/steps/step-4.png", 32, 90),
    ("src/assets/images/receptionist.png", 152, 88),
]

# (path relative to project root, quality, longest edge in px)
#
# The cap is 2x the largest box the image is ever drawn in, across both
# layouts. Figma exports at 4096px wide regardless, which was shipping some of
# these at 4-7x their rendered size.
IMAGES = [
    ("src/assets/images/waitlist-background.png", 80, 4096),
    ("src/assets/images/benefits/open-beds.png", 85, 2044),
    ("src/assets/images/benefits/prices-upfront.png", 85, 1100),
    ("src/assets/images/benefits/order-medicines.png", 85, 1508),
    ("src/assets/images/benefits/book-a-bed.png", 85, 1662),
    ("src/assets/images/family-care.png", 82, 1422),
    ("src/assets/images/hero-app-mockup.png", 88, 1508),
    ("src/assets/images/problem-no-bed-visibility.png", 82, 1294),
    ("src/assets/images/problem-endless-calls.png", 82, 1258),
    ("src/assets/images/problem-long-waits.png", 82, 1252),
    ("src/assets/images/problem-care-for-parents.png", 82, 1252),
    ("src/assets/images/solution-background.png", 85, 2879),
    ("src/assets/images/how-it-works-background.png", 85, 2880),
]


def kb(path):
    return os.path.getsize(path) / 1024


def encode(rel, quality, max_size=None):
    path = os.path.join(ROOT, rel)
    if not os.path.exists(path):
        print("skip (missing):", rel)
        return 0.0

    before = kb(path)
    out = os.path.splitext(path)[0] + ".webp"

    img = Image.open(path)
    img = img.convert("RGBA" if "A" in img.getbands() else "RGB")
    if max_size and max(img.size) > max_size:
        img.thumbnail((max_size, max_size), Image.LANCZOS)
    img.save(out, "WEBP", quality=quality, method=6)

    after = kb(out)
    print(f"{rel}: {before:9.1f} KB -> {after:8.1f} KB")
    return before - after


def main():
    saved = 0.0
    for rel, rendered, quality in ICONS:
        saved += encode(rel, quality, max_size=rendered * 2)
    for rel, quality, cap in IMAGES:
        saved += encode(rel, quality, max_size=cap)
    print(f"\nTotal saved: {saved / 1024:.1f} MB (originals left in place)")


if __name__ == "__main__":
    main()
