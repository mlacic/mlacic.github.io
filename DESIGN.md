---
name: Personal Site
description: A compact, evidence-led personal site for clear professional contact.
colors:
  paper: "#f4f7fa"
  ink: "#0f1b24"
  muted: "#45566a"
  hairline: "#cfdae3"
  navy: "#12384d"
  navy-deep: "#0b2736"
  tint: "#dce9f3"
  on-navy: "#bfd3e0"
  sun: "#f2b33d"
  sun-deep: "#e8a22a"
typography:
  display:
    fontFamily: 'Young Serif, Georgia, "Times New Roman", serif'
    fontSize: "clamp(2.25rem, 9vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: 'Young Serif, Georgia, "Times New Roman", serif'
    fontSize: "clamp(1.375rem, 2.4vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  role:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "clamp(1rem, 2vw, 1.25rem)"
    fontWeight: 600
    lineHeight: 1.3
  title:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 400
  steps:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  button:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
  button-small:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1
  date:
    fontFamily: 'Schibsted Grotesk, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 600
  address:
    fontFamily: 'Red Hat Mono, ui-monospace, "SF Mono", Menlo, Consolas, monospace'
    fontSize: "clamp(1rem, 4.2vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  sm: "0.25rem"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  section: "clamp(2.25rem, 5vw, 3.75rem)"
components:
  button-primary:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.sun-deep}"
    textColor: "{colors.navy}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-ghost-hover:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.navy-deep}"
  button-band-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-small:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.navy}"
    typography: "{typography.button-small}"
    rounded: "{rounded.sm}"
    padding: "0 1rem"
    height: "2.25rem"
---

# Design System: Personal Site

## Overview

**Creative North Star: "The Working Deal Sheet"**

The Working Deal Sheet treats the page as a compact, human account of how work gets done: cool paper for reading, navy for structure, and amber reserved for actions. The circular portrait keeps the document personal without turning it into a profile card. Young Serif carries the name and section headings; Schibsted Grotesk keeps roles, facts, controls, and supporting copy direct and legible.

The build is flat and ruled. Navy bands hold the deal sequence and contact close, while a sky tint separates the About and Background pair from the main paper surface. A shared dot-on-line top edge connects deal steps and experience roles. The current role gets three evidence columns; earlier roles stay lighter in an auto-fit row. The contact address has its own monospace treatment because it must be read exactly.

Creative North Star, overview voice, and colour names were derived from the shipped build, not user-confirmed.

**Key Characteristics:**
- Cool paper, ink, muted slate, and hairline structure with navy as the organising colour.
- Amber pressable controls with navy text; ghost controls use navy or paper outlines according to the surface.
- Young Serif display warmth paired with Schibsted Grotesk utility and one monospace address voice.
- A compact portrait-led hero, ruled facts, three-column current-role proof, and a repeated dot-on-line progression motif.

## Colors

The palette is a cool paper-and-ink base where navy carries structure and links, sky provides one quiet surface family, and amber is reserved for things a visitor can press or for visible state.

### Primary
- **Deep Fjord Navy** (`{colors.navy}`): Structural bands, links, rules, progression dots, the paper-surface focus ring, caret, and scrollbar.
- **Deep Fjord Navy** (`{colors.navy-deep}`): Stronger hover and active text within the navy family.

### Secondary
- **Press Amber** (`{colors.sun}`): Filled buttons and focus or selection states on navy bands. It is functional, not decorative.
- **Deep Press Amber** (`{colors.sun-deep}`): Hover state for filled controls.

### Tertiary
- **Quiet Sky** (`{colors.tint}`): The cool surface wash for About and Background, and the hover surface for ghost controls.
- **Navy-field Sky** (`{colors.on-navy}`): Supporting copy on navy bands, keeping secondary text inside the same cool colour family.

### Neutral
- **Cool Paper** (`{colors.paper}`): The default page ground and light text on navy fields.
- **Deep Ink** (`{colors.ink}`): Primary text and the strongest ruled boundary.
- **Muted Slate** (`{colors.muted}`): Supporting descriptions, places, and section leads.
- **Cool Hairline** (`{colors.hairline}`): Low-contrast dividers and inactive ruled structure.

### Named Rules
**The Amber-Only Action Rule.** Amber belongs to things that can be pressed or to a focus/selection response on a navy field; it is never a decorative accent.

**The Navy Structure Rule.** Navy owns bands, links, rules, and progression marks. Do not replace its structural job with a second accent.

## Typography

**Display Font:** Young Serif (with Georgia and Times New Roman fallbacks)
**Body Font:** Schibsted Grotesk (with system sans-serif fallbacks)
**Address Font:** Red Hat Mono, contact address only (with system monospace fallbacks)

**Character:** Young Serif is warm and personal without becoming ornamental. Schibsted Grotesk supplies the plainspoken information layer for roles, facts, dates, controls, and supporting copy. Red Hat Mono is reserved for the one address visitors need to read exactly.

### Hierarchy
- **Display** (`{typography.display}`): The name in the hero, set beside the circular portrait.
- **Headline** (`{typography.headline}`): Section headings and navy-band titles.
- **Role** (`{typography.role}`): The prominent role line below the name.
- **Title** (`{typography.title}`): Experience titles and ordered-step titles.
- **Body** (`{typography.body}`): Reading copy, descriptions, proof values, and supporting details; prose stays in narrower measures than the page wrapper.
- **Lede** (`{typography.lede}`): The hero introduction.
- **Label and date** (`{typography.label}`, `{typography.date}`): Fact labels, compact metadata, and experience dates.
- **Steps** (`{typography.steps}`): Supporting descriptions in the deal sequence.
- **Button** (`{typography.button}`): Pressable control labels; the top-bar variant uses `{typography.button-small}`.
- **Address** (`{typography.address}`): The contact address only.

### Named Rules
**The Two-Voice Rule.** Use Young Serif for display and name-like text; use Schibsted Grotesk for supporting copy, controls, facts, and metadata. The address is the deliberate monospace exception.

**The Legible-Address Rule.** The contact address is the one string a visitor must read exactly, so it is set in Red Hat Mono and nowhere else. No other text uses the monospace voice.

## Layout

The page uses a centered wrapper capped at 70rem with a responsive gutter (`{spacing.gutter}`). All main sections and navy bands share the compact vertical rhythm `{spacing.section}`. The top bar is a slim row; the hero keeps its portrait and name together, then places the lede and actions below.

On compact screens the hero facts are a 2x2 grid below the copy. From 56rem, the hero becomes a two-column layout with a 17rem facts column: the portrait grows from 5rem to 8.5rem beside the name, and the four facts become ruled rows to the right. Below 30rem, the first hero action takes a full row.

The five deal steps stack on narrow screens and become equal columns from 56rem. Experience keeps the current role full width; from 56rem its metadata sits in a 14rem column beside three proof columns, while earlier roles use an auto-fit row with a 15rem minimum. About and Background share one tinted section and become a 7:5 side-by-side layout from 56rem. The contact band becomes a 1:2 two-column layout at the same breakpoint.

The build has no vertical career rail. Full-width rules, dots, and compact gaps carry the progression cue instead. Print styles compress the rhythm, remove browser-only controls and the portrait, and keep the information structure usable on paper.

## Elevation & Depth

This is a flat system: the shipped build defines no box shadows or gradients. Depth comes from paper/ink contrast, navy bands, the quiet sky surface, 1px rules, and circular progression dots. Buttons change border and fill colours rather than lifting. Focus rings supply a clear state without shadow depth, and one staggered hero settle provides the only authored motion when reduced motion is not requested.

### Named Rules
**The Flat Surface Rule.** Keep surfaces flat at rest; use tonal fields, rules, and progression dots to establish hierarchy instead of cards, gradients, or shadow layers.

## Shapes

The form language is rectangular and lightly softened where controls need a boundary. Buttons use a small 4px radius and a 2px border. The portrait is a real image clipped to a circle, while progression dots are circular. Facts, roles, proof columns, and background rows use spacing plus full-width 1px rules rather than enclosed cards.

Focus rings are 3px outlines with a 3px offset: navy on paper and amber on navy bands. Links keep an underline with a deliberate offset; no decorative geometric mask or ornamental border is added beyond the implemented portrait and progression dots.

## Components

### Buttons
The controls are compact, tactile actions with a clear primary/secondary hierarchy.
- **Shape:** Lightly softened rectangular controls with a 4px radius (`{rounded.sm}`), 2px borders, and a 2.75rem minimum height.
- **Primary:** Amber background, navy text, standard button typography, and `0 1.25rem` horizontal padding from `{components.button-primary}`.
- **Hover / Focus:** Primary hover uses deep amber. Focus-visible uses a 3px navy outline on paper and a 3px amber outline on navy bands, both with a 3px offset.
- **Ghost:** Transparent background with a navy outline and navy text; hover uses the quiet sky surface. On navy bands, the outline and text switch to paper and the hover uses a restrained paper tint.
- **Small:** The top-bar action keeps the filled language at a 2.25rem minimum height and `0 1rem` horizontal padding.

### Top Bar
The top bar is a slim, non-sticky navigation row rather than a navigation panel.
- **Style:** A centered wrapper places the serif mark at the start and one small amber email action at the end, with `0.625rem` vertical padding.
- **States:** The mark shifts from ink to navy on hover; the action follows the small primary button states. There is no menu surface or card-like navigation container.

### Hero Identity and Facts
The hero's identity block makes the portrait part of the heading rather than a separate profile tile.
- **Portrait:** A real image is clipped to a circle, 5rem wide on compact screens and 8.5rem wide from 56rem.
- **Placement:** The circle sits beside the h1 at every width. The facts sit below the copy as a 2x2 grid on compact screens and become four ruled rows in the wide hero's right column.
- **Surface:** The portrait frame falls back to the quiet sky tint beneath the image.

### Ordered Deal Sequence
The five-step sequence is the signature navy-band component.
- **Structure:** Each step has a ruled top edge, a serif sequence number, and a small paper dot. It stacks vertically on narrow screens and becomes five equal columns from 56rem.
- **Content treatment:** Step headings use paper; supporting descriptions use `{colors.on-navy}`. The same dots-on-a-line top-edge geometry is used by experience roles.

### Experience Roles
Experience uses evidence and progression rules rather than cards or a rail.
- **Current role:** A full-width ruled entry holds metadata at the side from 56rem and three proof columns for accounts, stakeholders, and commercial judgment.
- **Earlier roles:** Three ruled entries flow into an auto-fit row with a 15rem minimum and keep their dates, titles, companies, and concise lists readable.
- **Motif:** Every role has a ruled top edge and a circular marker; the current role uses a filled navy dot and earlier roles use paper fill with a navy outline.

### Contact Close
The contact close repeats the page's primary action path in a navy band.
- **Content:** A serif heading, direct supporting copy, a large monospace address, and the same filled/ghost/link vocabulary as the hero.
- **States:** The copy action reports its status in navy-field supporting text. Band focus uses amber so controls remain visible against navy.
- **Responsive behavior:** The band stays stacked until 56rem, then uses a 1:2 grid while the address wraps safely and the action row can wrap without changing hierarchy.

## Do's and Don'ts

### Do:
- **Do assign navy to structural bands, links, rules, and progression marks; use amber only for pressable or stateful controls.**
- **Do use Young Serif for display/name-like text, Schibsted Grotesk for the information layer, and Red Hat Mono only for the address.**
- **Do keep the real portrait circular, the facts ruled, the current role evidence-led, and the earlier roles in the responsive auto-fit row.**
- **Do theme focus, selection, caret, scrollbar, reduced motion, and print behavior from the same palette.**
- **Do repeat the dot-on-line motif where it explains progression: the deal sequence and the experience roles.**

### Don't:
- **Don't use amber as a decorative wash, illustration colour, or surface unrelated to an action or state.**
- **Don't introduce cards, gradients, decorative shadows, or a second accent family.**
- **Don't replace the loaded Young Serif and Schibsted Grotesk pairing with a generic system display treatment.**
- **Don't replace the real circular portrait with a monogram or abstract placeholder on the shipped hero.**
- **Don't restore a vertical career rail or turn the ruled top edges into unrelated ornament.**
