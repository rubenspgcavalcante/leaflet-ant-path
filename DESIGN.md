---
name: Leaflet Ant Path
description: A surveyor route atlas for inspecting animated Leaflet paths.
colors:
  primary: "#62d900"
  field: "#e9eee7"
  paper: "#f7f9f4"
  paper-raised: "#ffffff"
  ink: "#1a271e"
  muted: "#58685c"
  rule: "#aebcaf"
  rule-strong: "#788b7a"
  route: "#287a10"
  focus: "#2269ab"
typography:
  display:
    fontFamily: '"Barlow Condensed", ui-sans-serif, system-ui, sans-serif'
    fontSize: "clamp(2.4rem, 4vw, 3.7rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: '"Barlow Condensed", ui-sans-serif, system-ui, sans-serif'
    fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "2px"
  md: "3px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "22px"
components:
  instrument:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "18px"
  control:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "40px"
---

# Design System: Leaflet Ant Path

## Overview
**Creative North Star: “The Surveyor’s Route Atlas”**

The demo presents a route survey in progress. Its map is the field plate and the moving ant path is the measured signal. Coordinate marks, compact instrument labels, and chart rules frame the live route without competing with it.

The top navigation acts as a narrow chart index. Route settings sit beside the map on wide screens, then move below it on narrow screens; the generated usage example follows both. Light and dark themes shift the paper, ink, and grid together. Barlow Condensed gives headings a compact instrument-panel character, while system UI keeps controls and explanatory text familiar. The self-hosted Barlow Condensed files are provided with the SIL Open Font License in [docs/app/fonts/OFL.txt](docs/app/fonts/OFL.txt).

**Key Characteristics:**
- Map-led route inspection
- Outlined field plates and instrument panels
- Logo green for route signal and active states
- Compact coordinate and chart labeling

## Colors
The palette pairs muted green paper and ink with a high-visibility logo green route signal.

### Primary
- **Logo Green** (#62d900): Brand signal, selection, and loading indicator in the light theme.
- **Route Green** (#287a10): Animated route and active navigation marker in the light theme. The home demo starts at weight 5 with a semi-transparent `#287A10CC` path color and 0.9 Leaflet opacity; both the route color and pulse color use alpha-aware pickers.

### Neutral
- **Field** (#e9eee7): Page canvas in light mode.
- **Paper** (#f7f9f4): Main plates and panels.
- **Raised Paper** (#ffffff): Form controls and elevated content surfaces.
- **Ink** (#1a271e): Primary text.
- **Muted Ink** (#58685c): Supporting labels and metadata.
- **Rule** (#aebcaf): Divisions and subtle borders.
- **Strong Rule** (#788b7a): Panel outlines and control borders.
- **Focus Blue** (#2269ab): Keyboard focus outline.

### Named Rules
**The Route Signal Rule.** Reserve bright green for the route, active indicators, and key interaction feedback; keep large surfaces in paper and field tones.

The dark theme uses field `#101914`, paper `#17231b`, raised paper `#1d2b21`, ink `#ecf3e9`, muted ink `#b1c1b2`, rules `#435548` and `#728976`, brand `#78e817`, route `#6ae531`, and focus `#8bc7ff`. Map tiles are filtered for dark presentation, with grid and labels shifting to lighter contrast.

## Typography
**Display / Body / Label Fonts:** Barlow Condensed (500, 600, 700) for headings; system UI sans-serif for body and controls; monospace for coordinate readouts. The font is self-hosted as Latin WOFF2 assets and licensed under SIL OFL at [docs/app/fonts/OFL.txt](docs/app/fonts/OFL.txt).

### Hierarchy
- **Display** (700, clamp(2.4rem, 4vw, 3.7rem), line-height 1): Docs and examples page titles.
- **Headline** (700, clamp(1.8rem, 2.8vw, 2.5rem), line-height 1.05): Route survey heading.
- **Title** (700, 1.45rem): Instrument panel heading.
- **Body** (400, 1rem, 1.5): General interface and explanatory content.
- **Label** (650–700, .65–.92rem): Controls, navigation, route status, and coordinates; coordinate values use tabular monospace numerals.

## Layout
The primary content uses a centered maximum width of 1560px with 28px desktop gutters (56px total subtraction), narrowing to 14px gutters at 760px. The header index is 76px tall on wide screens and 64px on narrow screens. The survey board uses a fluid map column and a 280–330px instrument rail, with 18px gap; below 1050px it tightens to a 250–295px rail and 12px gap. At 760px and below, the rail stacks under the map.

The map height is clamped between 440px and 760px on desktop, then uses up to 66svh on narrow screens with a 360px minimum (320px below 440px). Code follows the survey board. Use the established 8, 12, 18, and 22px spacing steps for compact controls, panel gaps, and section padding.

## Elevation & Depth
The interface is primarily flat: outlines and tonal surfaces establish hierarchy, and most cards have no shadow. The mobile navigation dropdown uses a restrained `0 14px 22px rgb(18 29 21 / 14%)` shadow; the color picker uses `0 12px 30px rgb(16 25 20 / 18%)`. Do not add broad floating-card elevation to the survey plate.

## Shapes
Use square corners for plates, cards, and controls, with 2px radii on small controls and 3px on header actions. Full one-pixel rules divide panels and sections. The map is clipped to its rectangular frame and receives a thin inset survey border. Avoid pill shapes except where native content already requires a circular icon or marker.

## Components
**Navigation.** A compact horizontal chart index uses the logo, route links, theme toggle, and repository link. Active links use a green underline on wide screens and a green left rule in the mobile dropdown. At 760px, links collapse behind a bordered menu control.

**Survey plate and map.** A bordered paper panel frames the “Route survey” title, animated-path key, Leaflet map, coordinates, and geometry/status footer. The map dominates the initial view; retain the inset boundary, fine grid, attribution, and visible route. Leaflet zoom controls use 34px square surfaces with outlined edges and no shadow.

**Instrument panel.** A matching outlined panel contains a reset action, pause/reverse/hardware acceleration checkboxes, a path geometry select, sliders, color pickers, and install guidance. Controls use raised paper, 2px corners, and strong rules. Sliders use a 3px rail and 15px green outlined handle. Keep labels close to the control they describe.

**Usage section and code.** A separate outlined paper section follows the map and controls. Tabs select code examples; the code surface is deep green-black with light text and a visible border. On narrow screens, headings stack and code text/padding reduce for fit.

**Documentation and examples.** Use the same outlined paper language, flat cards, green-tinted card headers, and ruled separators. Documentation navigation becomes wrapping bordered links on narrow screens; example cards form a responsive grid.

Keyboard focus uses a 3px solid focus color with 3px offset. Keep native semantic controls and labels, named map/control regions, visible map attribution, and clear active states. Reduced-motion preferences shorten transitions and disable continuous animation; do not rely on motion alone to communicate route state.

## Do's and Don'ts

### Do:
- **Do** keep the map and animated route as the first and largest proof of the product.
- **Do** use the light and dark token pairs together so field, paper, ink, rules, map grid, and route remain legible.
- **Do** preserve the visible 3px focus outline and reduced-motion handling.
- **Do** use Barlow Condensed for headings and system UI for body/control text.

### Don't:
- **Don't** place generic hero content ahead of the route survey.
- **Don't** replace outlined chart panels with nested rounded cards or heavy shadows.
- **Don't** use the bright brand green as a large background surface.
