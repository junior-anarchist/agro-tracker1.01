---
name: Agro-Tracker 2.0
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#414846'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#717976'
  outline-variant: '#c1c8c4'
  surface-tint: '#43655c'
  primary: '#01261f'
  on-primary: '#ffffff'
  primary-container: '#1a3c34'
  on-primary-container: '#83a69c'
  inverse-primary: '#aacec3'
  secondary: '#545f72'
  on-secondary: '#ffffff'
  secondary-container: '#d5e0f7'
  on-secondary-container: '#586377'
  tertiary: '#2d1e00'
  on-tertiary: '#ffffff'
  tertiary-container: '#483200'
  on-tertiary-container: '#be9953'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c5eadf'
  primary-fixed-dim: '#aacec3'
  on-primary-fixed: '#00201a'
  on-primary-fixed-variant: '#2b4d44'
  secondary-fixed: '#d8e3fa'
  secondary-fixed-dim: '#bcc7dd'
  on-secondary-fixed: '#111c2c'
  on-secondary-fixed-variant: '#3c475a'
  tertiary-fixed: '#ffdea5'
  tertiary-fixed-dim: '#e9c176'
  on-tertiary-fixed: '#261900'
  on-tertiary-fixed-variant: '#5d4201'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  forest-deep: '#0D211C'
  forest-muted: '#2D4F46'
  slate-surface: '#F1F5F9'
  gold-leaf: '#D4AF37'
  gold-glint: '#F9F1E0'
  danger: '#BC2F32'
  success: '#2D6A4F'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: 0em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  grid-margin: 2rem
  grid-gutter: 1.5rem
  section-gap: 3rem
  component-padding: 1.25rem
  bento-gap: 1rem
---

## Brand & Style

The design system embodies "Agricultural Intelligence." It moves away from standard SaaS aesthetics toward a high-fidelity, premium experience that feels like a precision instrument for modern farming. The brand personality is authoritative yet approachable, replacing generic professional cues with a sense of refined heritage and cutting-edge technology.

The chosen style is **Minimalism with Tonal Depth**. This approach leverages heavy whitespace and a restricted, high-contrast palette. It utilizes a "Bento Box" layout—a structured, modular grid that organizes complex data into digestible, high-impact panels. The interface avoids unnecessary decoration, relying instead on precise typography, hairline borders, and sophisticated layering to communicate value and exclusivity.

## Colors

The palette is anchored by "Forest Deep," a sophisticated dark green that replaces standard blacks for text and primary branding, providing a more organic, premium feel. 

- **Primary (Forest Green):** Used for core actions, active states, and brand iconography.
- **Secondary (Slate Gray):** Provides a neutral grounding for UI chrome, borders, and secondary text.
- **Tertiary (Gold):** Reserved exclusively for "Premium" features, AI-driven insights, and forecasting highlights. It should be used as a surgical accent rather than a primary fill.
- **Neutral:** A range of cool slates and stones. Backgrounds utilize a very light gray (#F8FAFC) to reduce eye strain while maintaining a crisp, paper-like quality.

The default mode is **light**, but the system is architected for a high-contrast dark mode where surfaces use deep forest-tinted grays rather than pure black.

## Typography

This design system uses a single, highly versatile typeface: **Inter**. To achieve a premium look, the scale relies on intentionality and tight tracking. 

For display and headline levels, tracking is reduced significantly (-0.02em to -0.04em) to create a "locked-in," editorial feel. Line heights are kept tight for headings to ensure visual impact, while body text uses a more generous 1.5–1.6x height to facilitate long-form data reading. 

Small labels use a slight increase in letter spacing and a medium-to-bold weight to maintain legibility in data-dense dashboards.

## Layout & Spacing

The system utilizes a **Bento Box Grid** model. This is a 12-column fluid grid on desktop that breaks down into modular, rectangular "tiles" or "pods." 

- **Desktop (1440px+):** 12 columns, 32px margins, 24px gutters.
- **Tablet (768px - 1439px):** 8 columns, 24px margins, 16px gutters.
- **Mobile (< 767px):** 4 columns, 16px margins, 12px gutters.

The "Bento" philosophy means that content is grouped into cards with varying spans (e.g., a 2x2 grid of small metrics next to a 4x2 chart). Whitespace is prioritized between major sections to prevent data fatigue. Elements within cards should follow a strict 4px or 8px baseline shift for perfect alignment.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layering** and **Soft Ambient Shadows**. 

Instead of traditional drop shadows, the design system uses multi-layered, low-opacity shadows (e.g., a 1px "sharp" shadow combined with a 15px "diffused" shadow) to create a natural lift. 

Backgrounds are typically at the lowest level. Cards sit on "Level 1" with a subtle 0.5px or 1px border in a muted slate. When a card is hovered, it transitions to "Level 2," where the shadow expands slightly and the border color shifts to a more defined tone. Modals and dropdowns occupy the highest level, utilizing backdrop blurs (glassmorphism) to maintain context with the layers beneath while ensuring absolute focus.

## Shapes

The shape language is refined and modern, utilizing a **Rounded (Level 2)** approach.

- **Standard UI Elements:** Buttons, input fields, and small chips use a 0.5rem (8px) radius.
- **Containers & Cards:** Dashboard cards and bento tiles use a larger 1rem (16px) radius to create a distinct, friendly container for data.
- **Large Components:** Modals and feature hero sections use 1.5rem (24px) for a soft, premium appearance.

The use of 16px for cards is a key differentiator from the previous version, providing a more balanced and modern silhouette that feels less "industrial" and more "designed."

## Components

### Buttons
- **Primary:** Forest green fill, white text, 8px radius. No gradient, but a subtle inner glow on top.
- **Secondary:** Transparent fill with a 0.5px slate border.
- **Premium:** Subtle gold gradient (linear, 45 degrees) with dark forest text. Used only for upgrades or high-value insights.

### Cards (The Bento Unit)
The primary layout component. 16px radius, 0.5px border (#E2E8F0), and a very soft 4% opacity shadow. Headers within cards should use the `label-sm` style for metadata and `headline-md` for the main title.

### Input Fields
Minimalist styling with 0.5px borders. Focus states use a 2px forest green ring with a soft outer glow. Height should be a consistent 44px for a premium feel.

### Chips & Badges
Small, pill-shaped elements for status (e.g., "Active," "Forecasted"). Use low-saturation background tints of the semantic colors (e.g., soft mint for success) with high-contrast text.

### Data Visualization
Charts should use a custom palette: Forest Green, Gold, Slate, and Teal. Grid lines in charts must be nearly invisible (0.5px, 5% opacity) to keep the focus on the data trend lines.