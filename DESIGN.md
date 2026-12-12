---
name: Mario Lacić Personal Site
description: A restrained editorial design system for direct, evidence-led professional contact.
colors:
  paper: "#f5f6fa"
  ink: "#10131c"
  muted: "#4a5163"
  hairline: "#d3d8e6"
  blue: "#1c3fb7"
  blue-deep: "#142e8f"
  tint: "#dfe4f5"
  on-blue: "#c9d2f2"
typography:
  display:
    fontFamily: 'Young Serif, Georgia, "Times New Roman", serif'
    fontSize: "clamp(3.25rem, 11vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: 'Young Serif, Georgia, "Times New Roman", serif'
    fontSize: "clamp(1.75rem, 3.2vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: 'Schibsted Grotesk, system-ui, sans-serif'
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: 'Schibsted Grotesk, system-ui, sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: 'Schibsted Grotesk, system-ui, sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  button:
    fontFamily: 'Schibsted Grotesk, system-ui, sans-serif'
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
  date:
    fontFamily: 'Schibsted Grotesk, system-ui, sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.6
    fontFeature: "tabular-nums"
  email:
    fontFamily: 'Red Hat Mono, ui-monospace, "SF Mono", Menlo, Consolas, monospace'
    fontSize: "clamp(1.375rem, 5.2vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.25
rounded:
  sm: "4px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  section: "clamp(3.5rem, 8vw, 6.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.blue-deep}"
    textColor: "{colors.paper}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.5rem"
    height: "3rem"
  button-ghost-hover:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.blue-deep}"
  button-small:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.125rem"
    height: "2.5rem"
---

# Design System: Mario Lacić Personal Site

## Overview

**Creative North Star: "The Signed Offer Sheet"**

This is a restrained editorial system that treats the interface like a clear, personal document: cool paper, near-black ink, and one contract-blue accent. Young Serif gives names and section headings a human, printed warmth; Schibsted Grotesk keeps supporting information direct and highly legible. The density is calm rather than sparse for its own sake: wide gutters, ruled rows, and open whitespace create an ordered reading path.

Depth comes from color blocks and linework rather than layered surfaces. The system is flat at rest, with no cards, shadows, or gradients. Interaction is compact and deliberate: bordered buttons, underlined links, visible focus, themed browser surfaces, and one restrained load-in moment. Print shifts the blue-led presentation back to ink and rules without changing the underlying structure.

Creative language, overview voice, color names, and component philosophy are derived from the direction contract and shipped build, not user-confirmed.

**Key Characteristics:**
- Cool paper, near-black ink, and one contract-blue family.
- Young Serif display warmth paired with Schibsted Grotesk utility.
- Hairline-ruled structure, flat surfaces, and compact 4px-radius controls.
- Responsive two-column-to-stacked composition with a single settle animation.

## Colors

The palette is a cool paper-and-ink base with one blue family carrying emphasis, links, controls, and the two full-width bands.

### Primary
- **Contract Blue** (`{colors.blue}`): The signature action color for buttons, links, focus, selection, rules in ordered sequences, and the full-width emphasis bands.
- **Deep Contract Blue** (`{colors.blue-deep}`): The pressed or hovered blue state and the strongest blue text treatment.
- **Blue Tint** (`{colors.tint}`): A quiet blue wash for ghost-button hover and restrained supporting surfaces.
- **Blue-Field Text** (`{colors.on-blue}`): Secondary text on blue bands, keeping the blue-field hierarchy within the same hue family.

### Neutral
- **Cool Paper** (`{colors.paper}`): The default page ground and the light foreground used on blue fields.
- **Near-black Ink** (`{colors.ink}`): Primary text, strong rules, and the most important neutral contrast.
- **Muted Slate** (`{colors.muted}`): Supporting metadata and secondary descriptions.
- **Hairline Periwinkle** (`{colors.hairline}`): Low-contrast dividers for ruled content rows.

### Named Rules
**The One-Ink Rule.** Keep emphasis inside one blue family. Do not introduce a second accent to compete with the contract blue.

## Typography

**Display Font:** Young Serif (with Georgia and Times New Roman fallbacks)
**Body Font:** Schibsted Grotesk (with system sans-serif fallbacks)
**Address Font:** Red Hat Mono, email address only (with system monospace fallbacks)

**Character:** Young Serif is warm, literary, and personal without becoming ornamental. Schibsted Grotesk supplies the plainspoken, information-first layer for roles, facts, controls, dates, and supporting copy.

### Hierarchy
- **Display** (`{typography.display}`): The primary name and other name-like display moments.
- **Headline** (`{typography.headline}`): Section headings and band titles.
- **Title** (`{typography.title}`): Job titles and ordered-step titles that need clear weight without competing with the serif voice.
- **Body** (`{typography.body}`): Default reading copy, descriptions, and supporting details; individual prose blocks are capped at roughly 36–38rem.
- **Label** (`{typography.label}`): Fact labels, muted metadata, and compact supporting text.
- **Date** (`{typography.date}`): Timeline dates with tabular numerals for stable alignment.

### Named Rules
**The Two-Voice Rule.** Use Young Serif for display and name-like text; use Schibsted Grotesk for supporting copy, controls, facts, and metadata.

**The Legible-Address Rule.** The email address is the one string a visitor must read exactly, so it is set in Red Hat Mono (500, slashed zero) and nowhere else. Young Serif's old-style figures make `00` read as `oo`, and the sans zero is too close to `O`. No other text uses the monospace voice.

## Layout

The page uses a centered wrapper capped at 70rem with a responsive gutter (`{spacing.gutter}`). Sections use the same generous vertical rhythm (`{spacing.section}`), while content-specific measures keep prose and ledes substantially narrower than the wrapper.

The hero is a single column until the wide breakpoint, then becomes an asymmetric 7:4 grid with a responsive column gap. The portrait remains a 4:5 rectangle and sits at the end of the wide grid. Fact rows are two columns on smaller screens and four columns at the wide breakpoint. Label-and-value sections use a 15rem label column from the split breakpoint; the deal sequence changes from a vertical list to five equal columns at the wide breakpoint.

At the compact breakpoint, the primary hero action takes a full row so the contact path remains clear. At print, the same grid and ruled rhythm are retained in a denser scale, while decorative browser-only controls and the portrait are removed.

## Elevation & Depth

This is a flat system: the shipped build defines no box shadows. Depth is conveyed by the cool-paper/ink contrast, two full-width blue bands, blue-field text hierarchy, and one-pixel rules. Buttons use borders and color changes for state rather than lift. Print removes blue fills and restores ink-led outlines so the hierarchy survives without color.

### Named Rules
**The Flat Surface Rule.** Surfaces stay flat at rest; color fields and rules establish hierarchy instead of cards, gradients, or shadow layers.

## Shapes

The form language is rectangular and lightly softened. Buttons and the portrait use a small 4px radius; buttons carry a 2px border so their states remain legible without elevation. Facts, experience entries, and background rows use full-width hairline rules rather than enclosed containers. Rounded cards, clipping, and decorative geometry are not part of the shipped vocabulary.

## Components

### Buttons
- **Shape:** Compact rectangular controls with a small radius (`{rounded.sm}`) and a 2px border.
- **Primary:** Contract blue background, cool-paper text, and the standard button typography with a 3rem height and horizontal padding from `{components.button-primary}`.
- **Hover / Focus:** Hover moves to deep contract blue; focus-visible uses a clear 3px blue outline with a 3px offset, switching to paper on blue bands.
- **Ghost:** Transparent background with a blue border and blue text; hover receives the blue tint. On blue bands, the ghost control reverses to a transparent paper-outlined treatment.
- **Small:** The top-bar action keeps the same language at a 2.5rem height and tighter horizontal padding.

### Navigation
- **Style:** A slim, non-sticky top bar places the serif ML mark at the start and the small primary email action at the end.
- **States:** The mark shifts to contract blue on hover; the action follows the primary button hover and focus treatment. There is no menu or card-like navigation surface.

### Bands
- **Role:** Two full-width contract-blue fields carry high-emphasis sequence and contact sections.
- **Content treatment:** Headings and primary controls use cool paper; supporting copy uses blue-field text. Selection and focus are inverted so browser states remain legible.

### Ruled Rows
- **Style:** Facts, experience entries, and background details are grouped by spacing plus full-width 1px rules, with the first row receiving a stronger ink rule.
- **Responsive behavior:** Labels stack above values on narrow screens and move into fixed label columns at the split breakpoint.

### Ordered Deal Sequence
- **Style:** An ordered five-step list uses a top rule, serif step number, and a small paper dot at each step. It stacks vertically on narrow screens and becomes five equal columns on wide screens.
- **Supporting text:** Step descriptions use blue-field text rather than a competing neutral.

### Contact Close
- **Style:** The contact close reuses the blue band, shows the email as a large monospace line with a slashed zero, written "name [at] domain [dot] com" (the real address is built by script on click and never appears in the HTML), and keeps secondary actions in the same button/link vocabulary.
- **Behavior:** The copy control is optional and reports its status in blue-field text; the printed version keeps the email while hiding interactive controls.

## Do's and Don'ts

### Do:
- **Do keep the palette to cool paper, near-black ink, muted slate, hairline, and the blue family.**
- **Do use Young Serif for display/name-like text and Schibsted Grotesk for supporting copy and controls.**
- **Do keep information groups legible through spacing and hairline rules.**
- **Do theme focus, selection, caret, scrollbar, reduced motion, and print behavior from the same system.**

### Don't:
- **Don't introduce a second accent color.**
- **Don't add cards, gradients, or decorative shadows.**
- **Don't replace the paired display and body faces with a generic system display face.**
- **Don't let responsive layouts or print output discard the ruled structure.**
