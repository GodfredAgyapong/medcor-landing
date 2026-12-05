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
    ("src/assets/images/receptionist.png", 212, 88),
]

# (path, quality, largest CSS box it is drawn in, or None for object-cover
#  backgrounds, which are passed through at source size)
#
# The cap is derived as 2x that box, which is what a Retina screen needs. Set
# the box, not the pixel cap, so the arithmetic cannot drift. Figma exports at
# 4096px wide whatever the frame size, so most of these are downscales.
#
# Quality is higher for the UI screenshots: they contain small text, which
# shows lossy artefacts far sooner than a photograph does.
IMAGES = [
    ("src/assets/images/waitlist-background.png", 80, None),
    ("src/assets/images/benefits/open-beds.png", 90, (1022, 723)),
    ("src/assets/images/benefits/prices-upfront.png", 90, (550, 396)),
    ("src/assets/images/benefits/order-medicines.png", 90, (754, 533)),
    ("src/assets/images/benefits/book-a-bed.png", 90, (384, 831)),
    ("src/assets/images/family-care.png", 84, (711, 475)),
    ("src/assets/images/hero-app-mockup.png", 90, (754, 399)),
    ("src/assets/images/problem-no-bed-visibility.png", 84, (434, 647)),
    ("src/assets/images/problem-endless-calls.png", 84, (419, 629)),
    ("src/assets/images/problem-long-waits.png", 84, (626, 469)),
    ("src/assets/images/problem-care-for-parents.png", 84, (418, 626)),
    ("src/assets/images/emergency-icon.png", 90, (131, 87)),
    ("src/assets/images/solution-background.png", 85, None),
    ("src/assets/images/how-it-works-background.png", 85, None),
]


def kb(path):
    return os.path.getsize(path) / 1024


def encode(rel, quality, cap):
    """`cap` is a (width, height) ceiling. Never upscales."""
    path = os.path.join(ROOT, rel)
    if not os.path.exists(path):
        print("skip (missing):", rel)
        return 0.0

    before = kb(path)
    out = os.path.splitext(path)[0] + ".webp"

    img = Image.open(path)
    img = img.convert("RGBA" if "A" in img.getbands() else "RGB")
    # Scale so neither axis exceeds its ceiling, keeping the aspect ratio.
    # Done per axis: a single square ceiling lets the long side of a portrait
    # image pin the short side far below the resolution it needs.
    factor = min(cap[0] / img.size[0], cap[1] / img.size[1], 1.0)
    if factor < 1.0:
        img = img.resize(
            (max(1, round(img.size[0] * factor)), max(1, round(img.size[1] * factor))),
            Image.LANCZOS,
        )
    img.save(out, "WEBP", quality=quality, method=6)

    after = kb(out)
    print(f"{rel}: {before:9.1f} KB -> {after:8.1f} KB  ({img.size[0]}x{img.size[1]})")
    return before - after


def main():
    saved = 0.0
    for rel, rendered, quality in ICONS:
        saved += encode(rel, quality, (rendered * 2, rendered * 2))
    for rel, quality, box in IMAGES:
        # box is None for object-cover backgrounds: which axis binds depends on
        # the source aspect, not the box, so those are left at source size.
        cap = (box[0] * 2, box[1] * 2) if box else (10 ** 6, 10 ** 6)
        path = os.path.join(ROOT, rel)
        if box and os.path.exists(path):
            w, h = Image.open(path).size
            ratio = min(w / cap[0], h / cap[1])
            if ratio < 0.98:
                print(
                    f"WARNING {rel}: source {w}x{h} cannot fill {cap[0]}x{cap[1]}; "
                    f"it will render at {ratio * 2:.2f}x the CSS box and look soft"
                )
        saved += encode(rel, quality, cap)
    print()
    print(f"Total saved: {saved / 1024:.1f} MB (originals left in place)")


if __name__ == "__main__":
    main()
