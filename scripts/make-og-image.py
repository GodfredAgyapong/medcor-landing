"""
Build the social preview card at public/og-image.png.

This is what Slack, WhatsApp, X, LinkedIn and iMessage show when the link is
pasted, so it has to read at a glance and stay sharp on a 2x screen.

Everything is composed at 2x (2400x1260) and downsampled with Lanczos, which
antialiases the type and the product shot far better than drawing at final
size. Nothing is ever scaled up: the mockup comes from the 4096px Figma export
and the text is drawn from real font files at 2x, so no part of the card is
resampled above its source resolution.

Inputs live in design-source/og/ (gitignored, not needed to build the site):
  Newsreader.ttf, Inter.ttf   the two families the site actually renders in
  mockup.png                  the hero product shot, alpha-trimmed

    python scripts/make-og-image.py
"""

import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "design-source", "og")
OUT = os.path.join(ROOT, "public", "og-image.png")

S = 2  # supersample factor
W, H = 1200 * S, 630 * S

GREEN = (40, 84, 48)  # brand green-500, the hero background
WHITE = (255, 255, 255)
PALE = (234, 238, 234)  # brand green-50
MUTED = (188, 202, 191)  # brand green-100

HEADLINE = ["Every kind of care,", "in one place"]
SUBLINE = "Find a specialist, a hospital bed, a lab test or your medicine in minutes."
WORDMARK = "Medcor"


def font(name, size, weight=400):
    f = ImageFont.truetype(os.path.join(SRC, name), size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:
        pass  # static build, or no variable-font support; the default is 400
    return f


def width_of(draw, text, f):
    box = draw.textbbox((0, 0), text, font=f)
    return box[2] - box[0]


def wrap(draw, text, f, limit):
    lines, line = [], ""
    for word in text.split():
        candidate = f"{line} {word}".strip()
        if width_of(draw, candidate, f) <= limit or not line:
            line = candidate
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def main():
    card = Image.new("RGB", (W, H), GREEN)
    draw = ImageDraw.Draw(card)

    margin = 80 * S
    text_width = 470 * S

    # --- product shot, right side, vertically centred -----------------------
    shot = Image.open(os.path.join(SRC, "mockup.png")).convert("RGBA")
    shot_w = 600 * S
    shot_h = round(shot.height * shot_w / shot.width)
    assert shot_w <= shot.width, "the mockup would be upscaled; use a larger source"
    shot = shot.resize((shot_w, shot_h), Image.LANCZOS)
    shot_x = W - margin - shot_w + 40 * S  # sits slightly closer to the edge
    card.paste(shot, (shot_x, (H - shot_h) // 2), shot)

    # --- wordmark -----------------------------------------------------------
    mark_font = font("Newsreader.ttf", 30 * S)
    draw.text((margin, 66 * S), WORDMARK, font=mark_font, fill=PALE)

    # --- headline -----------------------------------------------------------
    head_font = font("Newsreader.ttf", 56 * S)
    for line in HEADLINE:
        assert width_of(draw, line, head_font) <= text_width, f"headline overflows: {line}"

    line_height = 64 * S
    y = 232 * S
    for line in HEADLINE:
        draw.text((margin, y), line, font=head_font, fill=WHITE)
        y += line_height

    # --- subline ------------------------------------------------------------
    sub_font = font("Inter.ttf", 19 * S)
    y += 26 * S
    for line in wrap(draw, SUBLINE, sub_font, text_width):
        draw.text((margin, y), line, font=sub_font, fill=MUTED)
        y += 29 * S

    # --- the hero's own secondary call to action, to anchor the lower left ---
    pill_font = font("Inter.ttf", 17 * S, weight=500)
    label = "Join Waitlist"
    pad_x, pill_h = 24 * S, 46 * S
    pill_w = width_of(draw, label, pill_font) + pad_x * 2
    pill_y = y + 22 * S
    draw.rounded_rectangle(
        [margin, pill_y, margin + pill_w, pill_y + pill_h],
        radius=pill_h // 2,
        outline=PALE,
        width=max(1, round(1.5 * S)),
    )
    label_box = draw.textbbox((0, 0), label, font=pill_font)
    draw.text(
        (
            margin + pad_x,
            pill_y + (pill_h - (label_box[3] - label_box[1])) // 2 - label_box[1],
        ),
        label,
        font=pill_font,
        fill=PALE,
    )

    assert pill_y + pill_h < H - margin, "the card runs past the bottom"

    card = card.resize((1200, 630), Image.LANCZOS)
    card.save(OUT, "PNG", optimize=True)

    kb = os.path.getsize(OUT) / 1024
    print(f"{OUT}  1200x630  {kb:.0f} KB")


if __name__ == "__main__":
    main()
