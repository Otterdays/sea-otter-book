---
name: The Sea Otter — A Natural History, Reviewed
description: A reviewed natural-history field monograph — a page-turning book whose corrections sit in the margin beside the prose they qualify.
colors:
  kelp-ink: "#0b1f24"
  kelp-ink-raised: "#10292f"
  stage-deep: "#081a1f"
  salt-paper: "#eff1e9"
  salt-paper-shade: "#e7eae0"
  ink-text: "#15282d"
  ink-secondary: "#41565a"
  ink-tertiary: "#5d7074"
  kelp-green: "#1e5a4c"
  kelp-deep: "#133f36"
  kelp-soft: "#9fc2b5"
  urchin-violet: "#59387f"
  urchin-violet-soft: "#cbb9e4"
  sea-star-ochre: "#8a5a12"
  sea-star-bright: "#d9a55a"
  cold-slate: "#3f5b66"
  cover-gold: "#e8cf9f"
  mist-dek: "#cddfd2"
  mist-body: "#c9dad3"
  mist-foot: "#a8c3b9"
  kelp-mist: "#b6cfc6"
  kelp-dim: "#8fada4"
  dialog-mist: "#a9c1b8"
  hud-key: "#9cb6ac"
  hud-label: "#dbe5de"
  credit-mist: "rgba(250, 250, 245, 0.86)"
  hairline: "rgba(21, 40, 45, 0.16)"
  hairline-strong: "rgba(21, 40, 45, 0.36)"
  hairline-light: "rgba(239, 241, 233, 0.24)"
typography:
  display:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, Georgia, serif"
    fontSize: "calc(6.2 * var(--sp))"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  book-body:
    fontFamily: "Literata, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "calc(1.18 * var(--sp))"
    fontWeight: 400
    lineHeight: 1.58
    letterSpacing: "0em"
  label:
    fontFamily: "Hanken Grotesk, Avenir Next, Segoe UI, system-ui, sans-serif"
    fontSize: "calc(0.71 * var(--sp))"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.13em"
rounded:
  hairline: "2px"
  soft: "3px"
  dialog: "4px"
  full: "9999px"
components:
  tool-button:
    textColor: "{colors.salt-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.soft}"
    padding: "9px 12px"
  tool-button-hover:
    backgroundColor: "rgba(239, 241, 233, 0.08)"
    textColor: "{colors.salt-paper}"
  verdict-stamp-verified:
    textColor: "{colors.kelp-green}"
    backgroundColor: "rgba(30, 90, 76, 0.05)"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "calc(0.42 * var(--sp)) calc(0.55 * var(--sp))"
  verdict-stamp-nuanced:
    textColor: "{colors.sea-star-ochre}"
    backgroundColor: "rgba(138, 90, 18, 0.06)"
  verdict-stamp-corrected:
    textColor: "{colors.urchin-violet}"
    backgroundColor: "rgba(89, 56, 127, 0.06)"
  verdict-stamp-rebuilt:
    textColor: "{colors.cold-slate}"
    backgroundColor: "rgba(63, 91, 102, 0.07)"
  nav-arrow:
    backgroundColor: "rgba(10, 28, 33, 0.55)"
    textColor: "{colors.salt-paper}"
    rounded: "{rounded.full}"
    size: "48px"
  nav-arrow-hover:
    backgroundColor: "{colors.salt-paper}"
    textColor: "{colors.kelp-ink}"
---

# Design System: The Sea Otter — A Natural History, Reviewed

## Overview

**Creative North Star: "The Reviewed Field Monograph"**

The book is presented as a physical object on a dark museum table: deep kelp-ink surroundings, a salt-mist paper spread with a visible gutter, and editorial typography you would find in a natural-history society's special publication. Everything on the paper behaves like print — running heads, folios, plates with captions, pull-quotes set off by rules. The review layer is part of the book's body, not a software overlay: each claim's verdict appears as a rubber-stamp label at the foot of the page, right beside the prose it checks.

The visual system has two materials. **The table** is ink-dark, quiet, and slightly watery (a flat top-lit tide gradient from deep teal to kelp ink — no radial glows), carrying only tool chrome: a slim top bar, a lower reading-progress strip, circular page arrows, and a jump-to dialog. **The paper** is warm salt-mist, printed in dark ink-green with Bodoni Moda display serifs, Literata text, and Hanken Grotesk labels. Verdicts are colour-coded stamps — kelp green for Verified, sea-star ochre for Nuanced, urchin violet for Corrected, cold slate for Rebuilt — and nothing else on the paper uses those hues as fill.

The world is deliberately bookish, not app-like: no gradients in text, no glass cards, no emoji icon systems. Depth comes from paper edges, a gutter shadow, hairline rules, and one authored motion moment: a single blank leaf sweeping across the gutter when a desktop reader turns to the next spread. On phones the book becomes a single tall page per leaf, swipeable, with the page-turning mechanism simplified to a quick lateral settle.

**Key Characteristics:**
- Two-material split: dark kelp stage (chrome) vs. mist-paper pages (content).
- Print-derived layout grammar: running heads, folios, plates, rules, stamps — rebuilt responsively.
- Four semantic verdict colours, used only for stamps and their marks.
- Typography does the decorating: three typefaces, hairline rules, almost no boxes.
- One authored motion beat (the turning leaf); every other transition is a short state fade.

## Colors

The palette is a tidal shore at dusk: near-black kelp inks hold the stage, salt-mist paper holds the reading surface, and three saturated accents carry the fact-check verdicts.

### Primary
- **Kelp Green** (`#1e5a4c`, deep `#133f36`, soft `#9fc2b5`): the Verified verdict, drop caps, internal links, selection highlight, and the reading-progress fill. Soft kelp appears on dark surfaces for secondary text (brand subtitle, back-cover labels).
- **Urchin Violet** (`#59387f`, soft `#cbb9e4`): reserved for Corrected stamps and the corrected claims they mark.

### Secondary
- **Sea-Star Ochre** (`#8a5a12`, bright `#d9a55a`): the Nuanced verdict, focus rings, the validator key on dark chrome, and the gold italic half of the cover title.
- **Cold Slate** (`#3f5b66`): the Rebuilt verdict, used when a claim had to be remade rather than corrected.

### Neutral
- **Kelp Ink** (`#0b1f24`, raised `#10292f`, stage `#081a1f`): the table, top bar, HUD, dialog, covers' dark panels.
- **Salt-Mist Paper** (`#eff1e9`, shade `#e7eae0`): page stock for all interior pages; verso darkens very slightly toward the gutter.
- **Ink Text** (`#15282d`), **Ink Secondary** (`#41565a`), **Ink Tertiary** (`#5d7074`): body, apparatus (captions, running heads, sources), and footnotes on paper.
- **Hairlines** (`rgba(21, 40, 45, 0.16)`, strong `0.36`, light-on-dark `0.24`): all structure is ruled, never boxed with heavy borders.
- **Dark-Surface Tints** (`cover-gold #e8cf9f`, `mist-dek #cddfd2`, `mist-body #c9dad3`, `mist-foot #a8c3b9`, `kelp-mist #b6cfc6`, `kelp-dim #8fada4`, `dialog-mist #a9c1b8`, `hud-key #9cb6ac`, `hud-label #dbe5de`, `credit-mist rgba(250,250,245,0.86)`): the lightened inks used for type and credits on the dark cover, back cover, dialog, HUD, and top bar. All clear 4.5:1 on their dark grounds; the cover and back-cover panels are plain diagonal linear gradients, never radial halos.

**The Four-Stamp Rule.** Violet, ochre, and slate never appear as fills behind prose; they exist only as the ink of a verdict stamp (and its matching tint < 7% alpha), focus ring, or validator accent. If a colour is not a verdict, it is kelp or ink.

## Typography

**Display Font:** Bodoni Moda (with Bodoni 72, Didot, Georgia, serif)
**Body Font:** Literata (with Iowan Old Style, Palatino Linotype, Georgia, serif)
**Label Font:** Hanken Grotesk (with Avenir Next, Segoe UI, system-ui, sans-serif)

**Character:** High-contrast Bodoni gives titles the authority of a 19th-century natural-history plate; sturdy Literata keeps long passages comfortable in a field guide; Hanken Grotesk handles every piece of apparatus — running heads, stamps, captions, sources, controls — with crisp uppercase tracking. All three are self-hosted WOFF2 with `font-display: swap`.

### Hierarchy
- **Cover / Chapter Title** (Bodoni Moda 500–600, `calc(5.9–6.4 * var(--sp))` ≈ 61–67 px on the 1040 px desktop spread, line-height 0.95–1.0, tracking −0.02em): cover title, chapter opener titles, appendix titles. Italic segment in ochre on dark covers, kelp deep on paper.
- **Headline** (Bodoni Moda 500, `calc(2.6–3.0 * var(--sp))` ≈ 27–31 px, line-height 1.05): page headings (`h3`) that open a section within a chapter.
- **Standfirst / Lead** (Literata 400 italic or Roman, `calc(1.46 * var(--sp))` ≈ 15 px, line-height 1.45): the italic introduction under a chapter title and the opening paragraph of a section.
- **Body** (Literata 400, `calc(1.18 * var(--sp))` ≈ 12.3 px on the desktop spread, 15.8 px on mobile, line-height 1.58, ~55–70 characters per line): essay prose, hyphenated where needed. A two-line Bodoni drop cap opens most sections.
- **Pull-quote** (Bodoni Moda italic 500, `calc(1.62 * var(--sp))` ≈ 17 px, line-height 1.3): set between two hairline rules.
- **Apparatus / Label** (Hanken Grotesk 600–800, 10–12 px, tracking 0.12–0.19em, uppercase): running heads, stamps, review references, captions, TOC descriptions, HUD (11 px), top-bar controls and subtitle (11 px), dialog footnote (12 px).
- **Reference & ledger microcopy** (Hanken Grotesk 400, 0.76–0.98 × `--sp`): sources, fact-check paragraphs, credit lists, ledger claims/findings, dialog descriptions.

**The Page-Scale Rule.** All interior type is sized in `--sp`, which equals 1% of the spread's inline width (`container-type: inline-size` on the spread). Every page therefore scales as one proportional object on desktop, exactly like a printed book reduced to fit the window; phone layouts swap to fixed pixel sizes so body text never drops below ~15.8 px.

## Layout

**Desktop (≥ 961 px).** A fixed stage centres the active `.spread` — a 1040 × 720 unit grid (1040 : 720, i.e. 13 : 9) — between a 56 px top bar and a 46 px reading HUD. Spreads are two equal pages split by a 50% gutter shadow; a spread is either a classic two-page essay pairing (verso + recto), a full-spread cover/back cover, or a chapter spread with a full-bleed plate. Layout inside a page is a single column: `page-inner` supplies padding of `3.0 × --sp` top, `4.2 × --sp` sides, `4.2 × --sp` bottom; the `flow` flex column holds running head → heading → prose → pull-quote → fact-check note, with the review note pinned to the foot of the page by `margin-top: auto`. Chapter openers use a split composition: a plate (or paper-framed engraving) occupying the top ~42% with the title block below. Full-bleed plates run edge to edge with a bottom gradient scrim for the caption, credit and folio.

**Tablet (≤ 960 px).** The two-page spread is replaced by a single-page book layout: the spread becomes a single column capped at 560 px, only the current leaf is shown in book mode, pages grow taller than the viewport when needed, and navigation moves into the HUD (bottom bar with label + prev/next). The top bar condenses to icons (Print keeps its word; the brand subtitle hides below 960 px). All compact-phone tweaks inside this block are raised only at ≤ 760 px.

**Phone (≤ 760 px styling applies inside the ≤ 960 block).** Pages are full-width single leaves with 21 px side padding, minimum height `100svh − topbar − hud − 34px`, and fixed type sizes (body 15.8 px, headings 30/21 px, review 12.6 px, labels/kickers 9.5–13 px). Tall pages scroll; every page turn resets scroll to the top. Cover and back cover stack art and copy in a flex column; on a typical phone both fit one screen (back-cover art is 22svh / 160 px minimum, copy padding 20/16 px). The page-turn leaf animation and side arrows are removed; the HUD keeps label + two circular buttons.

**Scroll view (always available, default without JavaScript).** `body[data-mode="scroll"]` shows all 21 spreads in a centred vertical column (1040 px max, 32 px gutter on desktop; 560 px on tablet), with a "Reading view" masthead above. The HUD, side arrows, and turn leaf disappear; the top bar tool button toggles between "Scroll view" and "Book view".

**Print.** `@page { size: 11in 7.6in; margin: 0 }` — each spread prints as one landscape sheet in source order, chrome hidden, pages flattened with no radius or shadow, plate gradients retained for caption legibility.

## Elevation & Depth

Depth is physical and restrained: the stage is a flat dark field; the book is a single raised paper object. On desktop the spread floats on a three-layer contact shadow (`0 1px 0 rgba(255,255,255,0.08)`, `0 18px 34px -12px rgba(0,0,0,0.55)`, `0 48px 90px -30px rgba(0,0,0,0.6)`), with a pseudo-element gutter shading from darker at the spine to transparent across each inner margin. Interior elements are flat: rules, tinted backgrounds (< 8% alpha), and the hairline page edge — no cards or elevated tiles inside the paper. The only other shadows belong to temporary chrome: circular nav arrows over the stage, the jump-to dialog (`0 30px 80px -20px rgba(0,0,0,0.8)`) with a blurred dark backdrop, and the sweeping turn leaf (`0 14px 40px -8px rgba(0,0,0,0.55)`). Dark stage and cover panels use flat or gently diagonal linear gradients only — no radial glows.

### Shadow Vocabulary
- **Book rest** (`0 1px 0 rgba(255,255,255,0.08), 0 18px 34px -12px rgba(0,0,0,0.55), 0 48px 90px -30px rgba(0,0,0,0.6)`): the active spread on the dark stage.
- **Book in scroll flow** (`0 12px 30px -14px rgba(0,0,0,0.55)`): lighter contact shadow, reduced on tablet/phone.
- **Dialog** (`0 30px 80px -20px rgba(0,0,0,0.8)`): jump-to dialog only.
- **Turn leaf** (`0 14px 40px -8px rgba(0,0,0,0.55)`): the single animated leaf during a forward page turn.

**The Paper-Is-Flat Rule.** Inside a page, nothing floats. No drop shadows, no cards, no rounded panels; hierarchy comes from type scale, hairlines, and small caps alone.

## Shapes

Forms are editorial and rectilinear: 2–3 px radii on paper and stamps, 4 px on the dialog, and perfect circles only for navigation arrows and the tiny verdict dots in the Contents legend. Stamps are sharp-cornered 1.5 px outlined labels, like inked rubber stamps. The turn sheet closes on a 2 px outer corner. Rules are always 1 px, in three strengths of the same ink. Plates are unframed or, for the one archival engraving, set inside a paper-toned frame (`#e3e6db` with a hairline). No shape in the system is ornamental; every radius stays under 4 px except the circular controls.

## Components

### Top bar & tool buttons
- **Character:** quiet chrome on dark glass-ink; a masthead, not a navbar.
- **Shape:** full-width 56 px bar (52 px phone), 1 px light hairline at the bottom, background `rgba(8, 24, 29, 0.94)` with 8 px backdrop blur.
- **Brand:** "The Sea Otter" in Bodoni Moda italic 21 px salt-paper, followed by a letterspaced Hanken Grotesk uppercase subtitle in kelp-soft; whole lockup is a button back to the cover.
- **Tool button:** transparent, 3 px radius, 15 px line icons, uppercase 11 px Hanken Grotesk 600 with 0.13em tracking; hover fills `rgba(239,241,233,0.08)` with a `rgba(239,241,233,0.16)` hairline. At ≤ 960 px labels hide except Print.

### Verdict stamp
- **Character:** a rubber stamp in the margin — small, bold, unmissable, never decorative.
- **Shape:** inline-flex, 1.5 px `currentColor` border, 2 px radius, uppercase Hanken Grotesk 800 at 0.71 × `--sp`, tracking 0.14em, padding 0.42 × `--sp` by 0.55 × `--sp`.
- **Variants:** Verified = kelp green on 5% kelp tint; Nuanced = sea-star ochre on 6% tint; Corrected = urchin violet on 6% tint; Rebuilt = cold slate on 7% tint. Contrast of each ink on its tinted paper meets WCAG AA (≥ 4.5:1 at label sizes).
- **Usage:** always inside a fact-check note next to a `review-ref` ("Fact sheet §7 · Rafts & paw-holding") and above the reviewer's paragraph; also repeated in the Contents legend, Appendix A ledger rows, and the back-cover band.

### Fact-check note (review block)
- **Character:** the signature component — a reviewer's footnote that belongs to the page.
- **Shape:** full-width block at the foot of the flow, separated by a `hairline-strong` top rule, 0.9–0.95 × `--sp` vertical rhythm, no background, no border box.
- **Content:** header row (stamp + uppercase reference), one short paragraph in Hanken Grotesk `0.98 × --sp` / 1.44 in `#2c4348` (hyphens off), and a source line in `0.84 × --sp` ink-tertiary.
- **Behaviour:** pushed to the page foot with `margin-top: auto`; on overflowing phone pages it simply follows the prose. Never modal, never hover-only.

### Contents list & jump-to dialog
- **On the page:** editorial table of contents — Bodoni title rows with italic part numbers, a small uppercase page folio at right, one-line Hanken description beneath, hairline rules between rows; the whole row is a button. Appendix B (Selected Sources) groups its citations under `h3` subheads so the outline runs h2 → h3 → paragraphs.
- **Dialog (`<dialog>`):** 620 px max, 4 px radius, `#0d252b` surface, rgba dark backdrop with 3 px blur; header "Jump *to…*" in Bodoni with a circular close button; rows mirror the page TOC (16.5 px Bodoni title, 11.5 px description, ochre folio), hover tinted `rgba(239,241,233,0.07)`. Opens with C / Contents, closes on Esc, backdrop click, or selection.

### Navigation: side arrows, HUD, turn leaf
- **Side arrows:** 48 px circles fixed in the outer stage margins; `rgba(10,28,33,0.55)` fill, light hairline, salt-paper chevron; hover inverts to salt-paper with ink icon; disabled state 28% opacity.
- **HUD:** fixed 46 px bottom strip (`rgba(8,24,29,0.95)`) carrying uppercase location label ("CH. 4 · THE KEYSTONE QUESTION / PAGES 13–14"), a 2 px progress track filled in ochre-soft → kelp, 11 px key hints (← → C S) with dark-surface `<kbd>` chips (`#dbe5de` on 9% paper tint — the paper-page `kbd` style is never reused on dark chrome), and compact nav arrows. Hidden in scroll view and on print; on ≤ 960 px it becomes label + two 44 px nav buttons.
- **Turn leaf:** a single 25%-wide paper-gradient sheet that sweeps left across the gutter (`rotateY(0 → −118deg)`, 0.62 s, cubic-bezier(0.3, 0.1, 0.2, 1)) on desktop forward turns; suppressed for reduced-motion and touch layouts. Spreads also settle with a 0.52 s 24 px slide/fade on desktop (0.34 s on mobile).

### Data components
- **Ledger (Appendix A):** 16 numbered rows — 1.8 em Bodoni numeral, uppercase topic, stamp, then "Claim" and "Finding" lines in Hanken Grotesk with bold labels, hairline separators, ending in a bold-rule verdict band ("16 claims: 10 verified · 3 nuanced · 2 corrected · 1 rebuilt").
- **Cascade diagram (Chapter Four):** four numbered ruled steps (Sea otters → Crabs → Sea hares → Algae → Eelgrass) with small tinted outcome tags (Otter up, Crabs down, Sea hares up, Algae down, Recovery) coloured kelp green.
- **Lists:** timeline (bold Bodoni year in ochre-kelp + event), status list (name + state chip), threat list (name + explanation), plain/taxon lists, numbered quick-fact list with Bodoni numerals and hairline rows.

## Do's and Don'ts

### Do:
- **Do** keep every correction inside the prose flow as a fact-check note at the foot of the page — the correction is part of the reading, not a tooltip or toast.
- **Do** size interior type, spacing, padding and plate heights from `--sp` (1% of spread width) on desktop, and switch to fixed readable sizes at ≤ 960 px.
- **Do** use the four verdict colours strictly for verdicts (and focus/validator accents); keep everything else kelp, ink, or paper.
- **Do** separate structure with 1 px hairlines and whitespace; let Bodoni headlines and small-caps labels carry hierarchy.
- **Do** keep body contrast at or above 4.5:1 and preserve the visible ochre `:focus-visible` ring on every control.
- **Do** make the no-JavaScript state the full scroll-mode book, and keep all assets (fonts, photos, scripts) local and relative so `file://` works.
- **Do** keep the single turn-leaf motion moment on desktop forward turns; everything else is a short opacity/slide fade, and all motion collapses under `prefers-reduced-motion`.

### Don't:
- **Don't** use gradient-filled text, glassmorphism cards, neumorphic tiles, or emoji as icon systems.
- **Don't** add floating widgets, share rails, newsletter modals, or anything that overlays the reading surface; chrome lives only in the top bar, HUD, dialog, and stage margins.
- **Don't** box review notes or ledger rows in filled cards — hairlines and white space only.
- **Don't** use the violet, ochre-bright, or slate as general-purpose UI accents; they are verdicts, not decoration.
- **Don't** reduce tracking below −0.04em on display type or set body text below 12 px on desktop (15.8 px on phone).
- **Don't** use radial-gradient halos on dark surfaces; depth on dark panels comes from a flat diagonal linear gradient or a single solid shift.
- **Don't** reuse paper `kbd` chips on the dark HUD or dialog; use the dark-surface chip styling so contrast stays above 4.5:1.
- **Don't** put text over photography without the dark bottom scrim, and never place the credit without its licence/attribution.
