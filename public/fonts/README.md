# Gelica

Every heading in the Figma file is set in **Gelica** (Dave Rowland Type, sold
through The Type Founders; also on Adobe Fonts). It is a licensed font, so the
files are not in this repository and cannot be.

Until they are here, headings render in **Newsreader**, the closest free stand-in,
and the site does not look like the design.

## To fix it — two routes

### 1. Self-host (needs a web licence from the foundry)

Drop these two files into this folder, exactly these names:

    public/fonts/Gelica-Regular.woff2
    public/fonts/Gelica-Medium.woff2

Nothing else to change. `src/index.css` already declares them, so the next
reload picks Gelica up everywhere.

While the files are missing the browser requests them once per visit and gets a
404, then falls back to Newsreader. That is the price of making this a
drag-and-drop; delete the `@font-face` blocks in `src/index.css` if you would
rather not ship the 404.

### 2. Adobe Fonts (included with Creative Cloud)

Gelica is in the Adobe Fonts library. Create a web project containing Gelica,
then put the kit stylesheet in `index.html`:

    <link rel="stylesheet" href="https://use.typekit.net/YOUR_KIT_ID.css" />

Adobe's web-project family name is `gelica` (lowercase), which the font stack in
`src/index.css` already lists ahead of the fallbacks. Self-hosting the files
from an Adobe kit is not permitted — that needs route 1.
