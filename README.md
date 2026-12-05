# Medcor — landing page

Landing page built from the Figma file, desktop
([`Local_Homepage_Desktop`](https://www.figma.com/design/3oUCUyvELTPymA8UrTAs6W/Medcor?node-id=2195-3903&m=dev))
and mobile
([`Local_Homepage_Mobile`](https://www.figma.com/design/3oUCUyvELTPymA8UrTAs6W/Medcor?node-id=2586-282&m=dev)).

Vite + React + Tailwind CSS v4.

Repository: https://github.com/GodfredAgyapong/medcor-landing
Live: https://medcor-landing-phi.vercel.app

(The team-scoped `…-godfred-agyapong-dankwahs-projects.vercel.app` alias sits
behind Vercel's SSO login; the URL above is the public one.)

Vercel builds `main` on every push, so pushing is deploying.

```powershell
npm run dev
```

```powershell
npm run build
```

## Two layouts, one breakpoint

The designs are two fixed canvases: 1440px for desktop and 390px for mobile.
`src/App.jsx` picks between them at **1024px**, via `src/hooks/useDesktopScale.js`:

- **Below 1024px** `src/mobile/MobilePage.jsx` renders. It is a flow layout that
  stretches to fill wider phones.
- **At 1024px and up** `src/desktop/DesktopPage.jsx` renders at its true 1440px
  width and is scaled down with a CSS transform to fit the window, so the
  desktop design is never reflowed and never clips. The scale comes from
  `clientWidth / 1440`, measured off `document.documentElement` so the
  scrollbar is excluded, and the wrapper reserves the scaled height so the page
  scrolls correctly.

Only one tree is mounted at a time, so a phone never downloads the desktop
imagery and vice versa.

## Desktop layout

The design is a fixed 1440px frame with 100px gutters, and the build matches it
section for section. Sections live in `src/desktop` and are composed in
`src/desktop/DesktopPage.jsx`:

| Component | Design node | Height |
|---|---|---|
| `NavBar` | `2195:4328` | 80 |
| `Hero` | `2195:4105` | 667 |
| `ProblemSection` (+ `Partners`) | `2203:4412` | 1071 |
| `SolutionSection` | `2206:5274` | 1307 |
| `FamilyCare` | `2230:50` | 667 |
| `HowItWorks` | `2248:102` | 747 |
| `BenefitsSection` | `2345:4695` | 1752 |
| `WaitlistCta` | `2415:4272` | 774 |
| `FaqSection` | `2419:4281` | 610 |
| `Footer` | `2449:4458` | 526 |

## Mobile layout

390px frame with 24px gutters, 8764px tall. Sections live in `src/mobile`.
Differences from desktop, all taken from the mobile design rather than invented:

- A hamburger that opens a full-screen menu (`MobileNav`), matching the
  `Local_Mobile_Menu_Open` frame.
- Partner logos become a hand-placed four-row cluster instead of one row.
- Problem cards are 280px wide and swipe horizontally.
- The Solution panel stacks a square video above the copy, and the category
  pills swipe.
- Why Medcor is five stacked cards rather than a bento grid, and has no dotted
  backdrop.
- The waitlist CTA becomes an "App Promo" section with the phone photo below
  the copy.
- The footer links are a 2x2 grid, and the mobile design lists different
  labels - "For Teams" with Accreditation.
- The footer wordmark shows in **full**, by request. The design clips it to a
  38px strip; here it is capped at the design's 93.37px and shrinks on narrower
  phones so it always fits between the gutters. This makes the mobile footer
  643px rather than the design's 588px.

Phones are not all 390px wide, so blocks the design pins to a fixed size are
expressed relative to the 24px gutter instead: the hero mockup, the partner
logo cluster (percentage positions inside an aspect-ratio box) and the Solution
panel all grow and shrink with the viewport. At 390px they land on their exact
design sizes — 366, 342 and 342 — and at 430px or 360px everything still lines
up on one gutter. Checked at 360, 390 and 430 with no horizontal scroll.

## Motion

Seven effects, all opacity/transform only so no section ever reflows — the
measured heights are unchanged. Every one sits inside
`prefers-reduced-motion: no-preference`, so the reduced-motion default is the
plain static page.

| Effect | Where | How |
|---|---|---|
| Section intro reveal | both layouts, 14 blocks desktop / 19 mobile | `Reveal` + `useInView`, fade up 16px staggered 60ms, fires once |
| Hero entrance | both | headline lines at 0/110ms, copy 220ms, buttons 320ms, mockup fades at 420ms |
| Partner marquee | desktop | two identical rows looping to -50%; pauses on hover/focus |
| Problem snap-scroll | both | `scroll-snap-type: x mandatory`; desktop adds prev/next arrows that step one card (420px) and fade out at each end |
| Solution crossfade | both | only the active panel renders; its copy is keyed so it re-animates, while the media sits outside that key so tabs sharing a clip reuse the same `<video>` and never restart |
| Bento hover | desktop | `scale: 1.03` on the screenshot inside its rounded window — the standalone `scale` property, which composes with the Tailwind `translate` two of those crops depend on |
| Video plays in view | both | `useInViewVideo` plays the How It Works clip while its section is on screen and pauses it off-screen; it replaced a scroll-scrub that looked frozen whenever the reader stopped scrolling |

Two traps worth remembering if you add more: animating `transform` on anything
carrying a Tailwind `translate-*`/`-translate-*` utility silently overwrites its
position, and React drops CSS custom properties set through inline `style`, so
per-element values go through real properties or utility classes.

## Design tokens

Figma variables are mapped to Tailwind theme tokens in `src/index.css`:

| Figma | Tailwind |
|---|---|
| Brand Green 900 / 500 / 100 / 50 | `brand-900` `brand-500` `brand-100` `brand-50` |
| Black 900 / 500 | `ink-900` `ink-500` |
| Grey 900 / 100 | `grey-900` `grey-100` |
| Inter | `font-sans` (the default) |
| Geist | `font-ui` (buttons and small UI labels) |
| Gelica | `font-display` (all headings) |

### The display font

Every heading in the design is set in **Gelica**, a licensed font that is not
bundled here. `--font-display` falls back to Newsreader (Google Fonts), the
closest free match in weight, contrast and x-height.

To swap in the real thing: drop the licensed web files into
`src/assets/fonts/`, uncomment the two `@font-face` blocks at the top of
`src/index.css`, and every heading picks it up — no component changes.

## Interactive behaviour

Pieces that are a single static state in Figma but behave as components here:

- **Solution section** — the six care categories are a real tab switcher.
  Content lives in `src/data/solutionCategories.js`.
- **How Medcor Works** — the four steps are an accordion. The expanded copy
  comes from the expanded variants in the Figma file (node `2249:442`).
- **FAQ** — the rows are wired as an accordion but every `answer` is `null`,
  because no answer copy exists in the design yet. A row with a null answer
  renders as the static row Figma shows. Fill `answer` in
  `src/components/FaqSection.jsx` and the row becomes expandable.
- **Problem cards** — the four cards are 1660px wide inside a 1440px frame, so
  they scroll horizontally.

## Assets

`src/assets` holds images imported by components; `public/videos` holds the two
animations (`bed-animation.mp4` in the Solution "Beds" panel,
`how-it-works-animation.mp4` in the How It Works section).

Figma exports photos and UI captures uncompressed — the waitlist background
alone was 13.8 MB. `scripts/optimize-assets.py` re-encodes them as WebP and
downscales icons to 2x their rendered size, which took the image payload from
25 MB to about 1.2 MB:

```powershell
python scripts/optimize-assets.py
```

It only adds files. The original PNGs are still on disk, unreferenced by the
build — delete them whenever you are happy with the result.

## Link preview

`public/og-image.png` is the card Slack, WhatsApp, X, LinkedIn and iMessage
show when the URL is pasted. 1200x630, the ratio every platform crops to, and
166 KB — under WhatsApp's 600 KB ceiling for an inline preview.

Regenerate it with:

```
python scripts/make-og-image.py
```

It composes at 2400x1260 and downsamples with Lanczos. Nothing is ever scaled
up: the product shot comes from the 4096px Figma export and the type is drawn
from real Newsreader and Inter files at 2x, so no part of the card is resampled
above its source. Inputs live in `design-source/og/` (gitignored).

The `og:image` and `twitter:image` tags in `index.html` are **absolute URLs** —
the platforms fetch the image from their own servers, so a relative path
resolves to nothing. If the site moves to a custom domain, update those two
tags, `og:url` and the canonical link.

## Image resolution

Every image is stored at **2x the largest CSS box it is drawn in**, which is
what a Retina screen asks for. `scripts/optimize-assets.py` derives the cap
from the box rather than taking a pixel number, so the arithmetic cannot
drift, and it prints a warning when a source is too small to reach 2x.

Two traps worth knowing, both of which bit this project:

- The script regenerates each `.webp` from the `.png` beside it. If that PNG
  is a low-resolution export, a high-resolution version pulled from Figma gets
  silently overwritten the next time the script runs. The sources in
  `src/assets/images/` are now the full-resolution Figma exports for exactly
  this reason.
- A single square ceiling is wrong for portrait images: the long side hits it
  first and pins the short side far below what it needs. The cap is applied per
  axis.

`object-cover` backgrounds are passed through at source size, because which
axis binds depends on the source's aspect ratio, not the box.

## Performance

Measured on the deployed site, desktop, before and after:

| | Before | After |
|---|---|---|
| Transfer before scrolling | 5064 KB | ~130 KB |
| JS (gzip) | 115 KB | 83 KB |
| CSS (gzip) | 13.4 KB | 6.9 KB |
| Video fetched on load | 3344 KB | 0 KB |

What changed:

- **Videos load on approach.** Both clips sat below the fold but downloaded
  eagerly — 3.3 MB before a visitor scrolled anywhere. `LazyVideo` and
  `useScrubbedVideo` now withhold `src` until the element is within 500px of
  the viewport.
- **Images load lazily**, except the hero mockup, which is the LCP element and
  is marked `fetchPriority="high"`.
- **Four images were 4-7x oversampled.** Figma exports at 4096px wide whatever
  the frame size, so `prices-upfront` was shipping 4096px wide for a 550px box.
  `scripts/optimize-assets.py` now caps every image at 2x its largest rendered
  box: 865 KB -> 264 KB across the four.
- **Assets are no longer inlined into the bundle.** Vite inlines anything under
  4 kB as a data URI, which had buried ~35 kB of icons and small WebPs in the
  main chunk and the stylesheet, on the critical path. `assetsInlineLimit: 0`
  makes them separate files that load lazily and cache on their own.
- **Fonts trimmed from 12 faces to 5.** Only Inter 400/500, Geist 500,
  Newsreader 400 and Finger Paint are used anywhere; the request asked for
  every weight of each family.
- **A 5.4 MB EPS was being deployed.** `public/Vectors/` held unused source art,
  which Vite copies verbatim into the build. Moved to `design-source/`.
- **`vercel.json`** sets a one-year immutable cache on `/videos` and `/assets`.

A code-split of the desktop and mobile trees was tried and reverted: it saved
only ~4 kB gzip because most of the bundle is shared, and cost an extra
round-trip on the critical path.

### Still to do: the videos

`how-it-works-animation.mp4` is 2.6 MB for a 715x485 box and
`specialist-animation.mp4` is 1.1 MB for 518x518. They are screen recordings at
far more resolution and bitrate than they are shown at. `npm run
optimize:videos` re-encodes them, capped at 2x their rendered size, audio
stripped, `faststart` on, and a keyframe every 10 frames on the scrubbed clip
so scroll scrubbing stays smooth. It needs ffmpeg. `--no-save` keeps it out of
`package.json`, so Vercel never downloads an 80 MB binary during a build:

```
npm i --no-save ffmpeg-static
npm run optimize:videos
```

Originals are moved to `public/videos/original/` rather than overwritten.
`medicine-animation.mp4` is also still deployed but unreferenced.

## Fidelity

Both layouts were verified against native-resolution renders of their Figma
frames.

**Desktop**: every section box, and the key elements inside each one, sit within
1px of their design coordinates, and the page is exactly 8127px tall — the same
as the frame.

**Mobile** at 390px: all nine sections match their design heights exactly, and
the page is 8765px against the frame's 8764px.

The design stacks three of its sections with a 2px overlap and two 4px gaps;
those offsets are reproduced so the totals line up, and they are invisible
because the adjoining backgrounds are the same colour.

Two text measurements confirm the type is right: the hero paragraph in Inter
renders 373px wide, identical to the reference, and the 64px headline renders
530px against real Gelica's 537px — a 1.3% difference, which is why Newsreader
is the chosen fallback.

## Deliberately left as the design has it

These look like slips in the Figma file. They are reproduced exactly rather
than silently corrected — change them here when you decide:

- The Medicines panel's button says "Find a specialist" and the Lab Scans
  panel's says "Find a hospital bed". See `src/data/solutionCategories.js`.
- The fifth Why Medcor card is "Emergency? Get help instantly". In Figma its
  illustration is a cropped phone frame, but only the prompt shows through the
  269px window, so it is built as markup. Figma renders frames at 1x, which
  would be soft on a 2x screen, and the mobile design already draws the same
  prompt as markup.
- Five of the six Solution panels have an empty media slot; only Beds has an
  animation. Drop files into `public/videos` and set `media` in
  `src/data/solutionCategories.js` when the rest are ready.
- The FAQ rows have no answer copy anywhere in the file, so they render as the
  static rows the design shows.

## Not built yet

Desktop only. The Figma file also has `Local_Homepage_Mobile` (`2586:282`) and
a mobile menu state (`2586:943`).
