---
name: Valentine Mobile
colors:
  surface: '#fcf8fb'
  surface-dim: '#dcd9dc'
  surface-bright: '#fcf8fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f5'
  surface-container: '#f0edef'
  surface-container-high: '#eae7ea'
  surface-container-highest: '#e4e2e4'
  on-surface: '#1b1b1d'
  on-surface-variant: '#444748'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#aa304f'
  on-secondary: '#ffffff'
  secondary-container: '#fd6f8c'
  on-secondary-container: '#6f0028'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#002109'
  on-tertiary-container: '#009844'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#ffd9dd'
  secondary-fixed-dim: '#ffb2bd'
  on-secondary-fixed: '#400014'
  on-secondary-fixed-variant: '#8a1538'
  tertiary-fixed: '#66ff8e'
  tertiary-fixed-dim: '#3de273'
  on-tertiary-fixed: '#002109'
  on-tertiary-fixed-variant: '#005322'
  background: '#fcf8fb'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e4'
typography:
  display:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '600'
    lineHeight: 68px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 44px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  label-lg:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes an architectural, gallery-grade digital retail environment for high-end electronics. The visual language rejects the visual noise, cluttered badges, and frantic urgency patterns typical of standard consumer electronics storefronts in favor of quiet luxury, absolute clarity, and generous breathing room.

The aesthetic reflects precision-engineered industrial design:
- **Quiet Luxury & Spatial Discipline:** Generous negative space frames physical products as deliberate objects of craft. Every layout element serves product appreciation without decorative distraction.
- **Editorial Directness:** High-contrast typographic hierarchy paired with subdued framing. Large titles, tight line heights, and micro-tracked metadata convey quiet authority.
- **Restrained Interaction:** Micro-interactions are subtle, fast, and tactile. High-contrast solid charcoal affordances provide unambiguous calls to action, supported by ultra-precise hairline delineation.

## Colors

The palette is architectural, calibrated to showcase hardware finishes (titanium, ceramic, glass) with tonal fidelity.

- **Primary Canvas & Surfaces:** Pure white (`#FFFFFF`) and gallery warm-greys (`#FAF9F6`, `#F5F5F7`). Backgrounds remain strictly neutral to eliminate cast reflections onto photography.
- **Primary Ink & CTAs (`#111111`):** Absolute near-black used for primary interactive buttons, navigation anchors, and dominant headlines.
- **Secondary Ink (`#6E6E73` and `#86868B`):** Muted charcoal tones reserved for body exposition, supporting specifications, and breadcrumbs.
- **Brand Accent (`#881337`):** Restrained deep carmine burgundy used exclusively for delicate edition tags, brand watermarks, and editorial callouts. It must never dominate layout real estate or act as broad surface fills.
- **Direct Communication Channel (`#25D366`):** Dedicated exclusively to immediate WhatsApp inquiry triggers and customer liaison nodes. Never adapted for generic success states or checkout CTAs.
- **Structural Haarlines (`#E5E5EA`):** Ultra-fine, non-competing divisional borders providing structural containment without visual friction.

## Typography

Typography is set in **Hanken Grotesk**, balancing structural Swiss precision with contemporary digital crispness.

- **Scale & Tracking Disciplines:** Display and large headlines leverage tight negative letter-spacing (`-0.03em` to `-0.02em`) with compact line heights to create unified editorial typographic lockups.
- **Eyebrows & Product Metadata:** Handled strictly through `label-caps` in uppercase, pairing a generous tracking (`+0.08em`) with medium/semibold weights to anchor spec callouts and category headings cleanly above product titles.
- **Hierarchy Rules:** Never stack more than three typographic levels within a single card context. Let white space separate contextual groupings rather than heavy weight variations.

## Layout & Spacing

The layout operates on a standard 12-column responsive fluid grid bounded by a maximum content container width of 1360px to preserve photographic fidelity and typographic measure.

- **Breakpoints:**
  - **Desktop (1024px+):** 12 columns, `margin: 3rem`, `gutter: 1.5rem`. Generous vertical section padding ranging from `4rem` to `7rem` for editorial calm.
  - **Tablet (768px – 1023px):** 8 columns, `margin: 2rem`, `gutter: 1.25rem`. Two-up product grids with compressed hero heights.
  - **Mobile (Up to 767px):** 4 columns, `margin-mobile: 1.25rem`, `gutter-mobile: 1rem`. Single or structured two-column compact product grids. Full-bleed edge gutters for image swipe carousels.
- **Rhythm:** Macro vertical spacing relies on multiples of `1.5rem` (`space-lg`) and `2.5rem` (`space-xl`). Micro component spacing (within cards and actionable groups) utilizes strict `space-xs` (4px), `space-sm` (8px), and `space-md` (16px) rules.

## Elevation & Depth

Visual hierarchy is communicated through tonal layering and razor-thin hairline borders rather than heavy drop shadows.

- **Surface Tiers:**
  - **Base Canvas:** Pure `#FAF9F6` or `#FFFFFF`.
  - **Card Layer:** Solid `#FFFFFF` bordered with a 1px stroke of `#E5E5EA`.
  - **Floating UI & Navigation:** High-density frosted glass (`rgba(255, 255, 255, 0.82)`) with a `20px` background blur and a 1px boundary stroke of `#E5E5EA`.
- **Shadow Profiles:**
  - **Resting:** Shadows are absent by default. Structure is held by geometry and contrast.
  - **Elevated Surfaces / Modals:** Ambient diffuse shadow: `0 12px 36px -4px rgba(17, 17, 17, 0.05), 0 4px 12px -2px rgba(17, 17, 17, 0.02)`. No saturated or colored shadows.

## Shapes

The geometric vocabulary matches the machined radius curves of modern mobile hardware:

- **Buttons & Interactive Tags:** Finished with gentle, tactile curves (`roundedness: 2`, 8px) or complete pill forms (`9999px`) for contextual badges and filter controls.
- **Containers & Framing:** Product picture-frames and content containers employ disciplined 12px to 16px corner radii, preventing the playful blobby feel of high-curvature consumer apps while softening raw edges.
- **Inputs & Store Locator Cards:** Strict 8px corners, echoing modern tactile hardware interfaces.

## Components

### Buttons & Interactive Affordances
- **Primary Action:** Solid jet black (`#111111`) fill, pure white text, 8px radius or full pill depending on context, height 48px, horizontal padding `space-lg`. Micro-transition on hover: opacity 90%, scale 0.995.
- **Secondary Action:** Transparent base, 1px `#E5E5EA` border, `#111111` label. On hover, background shifts to `#F5F5F7`.
- **WhatsApp Concierge Button:** Dedicated fill of `#25D366` with white icon and type, pill shape, subtle ambient shadow. Used strictly for direct sales advisory, product reservations, and store queries.
- **Editorial Badges & Chips:** Compact pill geometries with high-tracking typography (`label-caps`). Burgundy accent applied as `#881337` text on a soft blush tone (`#FFF1F2`) with an optional 1px border.

### Product Photography Frames & Cards
- **Product Tiles:** Clean `#FFFFFF` or `#F5F5F7` surfaces with zero elevation and a 1px `#E5E5EA` outline. Ratio 1:1 or 4:5. Generous internal padding (`space-lg` to `space-xl`) keeping device silhouettes centered against clean fields.
- **Specs & Micro-Badges:** Positioned at the top right of product frames using `label-caps` in `#6E6E73`.

### Navigation Header
- **Floating Bar:** Fixed at top viewport, 56px height, background `rgba(255, 255, 255, 0.82)`, backdrop-filter `blur(20px)`, bottom border 1px `#E5E5EA`.
- **Brand Typography:** Sharp, uppercase tracked logotype with clean minimalist category navigation items in `#111111`.

### Store Location & Concierge Modules
- **New Banex Plaza, Wuse 2 Card:** Grounded physical boutique module. Clean layout with store hours, live operational status indicator (pulsing deep green dot for "Open Now"), integrated map view bounded in 1px `#E5E5EA`, and one-tap direct WhatsApp / phone contact affordances.

### Form Inputs & Selectors
- **Input Fields:** 48px height, `#FFFFFF` background, 1px `#E5E5EA` border, 8px radius. Active focus state transitions border to `#111111` with zero fuzzy glow rings. Text inputs set in `body-md`.
- **Radio & Device Spec Switchers (Storage, Finish):** Subtle outlined pills. Active state swaps to `#111111` background with white label text; inactive state features `#F5F5F7` fill with `#1D1D1F` type.