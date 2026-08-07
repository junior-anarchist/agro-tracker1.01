---
name: Agro-Tracker Global
colors:
  surface: '#f4fbf4'
  surface-dim: '#d4dcd5'
  surface-bright: '#f4fbf4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef6ee'
  surface-container: '#e5eeff'
  surface-container-high: '#e2eae3'
  surface-container-highest: '#dde5dd'
  on-surface: '#161d19'
  on-surface-variant: '#414844'
  inverse-surface: '#2b322d'
  inverse-on-surface: '#ebf3eb'
  outline: '#717973'
  outline-variant: '#c1c8c2'
  surface-tint: '#3e6653'
  primary: '#00160c'
  on-primary: '#ffffff'
  primary-container: '#012d1d'
  on-primary-container: '#6d9681'
  inverse-primary: '#a5d0b8'
  secondary: '#944a23'
  on-secondary: '#ffffff'
  secondary-container: '#fd9e70'
  on-secondary-container: '#76340d'
  tertiary: '#1d0e00'
  on-tertiary: '#ffffff'
  tertiary-container: '#392100'
  on-tertiary-container: '#c57e00'
  error: '#EF4444'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c0edd4'
  primary-fixed-dim: '#a5d0b8'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#264e3c'
  secondary-fixed: '#ffdbcc'
  secondary-fixed-dim: '#ffb694'
  on-secondary-fixed: '#351000'
  on-secondary-fixed-variant: '#76330d'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f4fbf4'
  on-background: '#161d19'
  surface-variant: '#dde5dd'
  forest-green-muted: '#2D6A4F'
  earth-brown-light: '#A16207'
  success: '#10B981'
  warning: '#F59E0B'
  info: '#3B82F6'
  premium-gold-gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)'
typography:
  h1:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h1-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  h2:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
  max-width: 1440px
---

## Brand & Style
The brand identity is "Agricultural Intelligence"—a fusion of grounded, earth-centric utility and high-tech data precision. The target audience includes modern farm managers and agronomists who require immediate, actionable data in challenging field environments.

The visual style is **Corporate / Modern** with a strong emphasis on **Tonal Utility**. It avoids unnecessary ornamentation in favor of clear information hierarchy, using a nature-inspired palette (Forest Greens and Earth Browns) to create a professional, trustworthy environment. The interface feels "institutional yet accessible," prioritizing legibility and status-at-a-glance.

## Colors
The palette is rooted in a deep "Forest Green" primary (`#012d1d`) used for high-level branding and primary actions. Secondary "Earth Brown" and "Premium Gold" are utilized for specialized status indicators and upsell moments, reflecting the lifecycle of crops and high-value agricultural data.

Functional colors are critical:
- **Success (Green):** Indicates healthy crop status.
- **Warning (Amber):** Signals irrigation needs or urgent tasks.
- **Surface Strategy:** Uses a cool-toned slate/blue-tinted neutral (`#f8f9ff` to `#d3e4fe`) for backgrounds to allow the warmer organic colors of the brand to stand out.

## Typography
We use **Inter** exclusively for its utilitarian clarity and excellent legibility in data-dense environments. 

- **Headlines:** Use high weights (600-700) and tight letter spacing to create a sense of authority.
- **Data Points:** Metrics use `h2-mobile` sizing even on desktop for immediate impact.
- **Labels:** Medium weight (500) is used for UI labels and metadata to distinguish them from standard body text.
- **Scale:** On mobile, top-level headings scale down significantly (from 48px to 32px) to ensure layout integrity.

## Layout & Spacing
The system uses a **Fixed Grid** approach with a maximum container width of 1440px. 

- **Structure:** A standard 64px (16rem) side navigation persists on desktop, while mobile utilizes a bottom navigation bar and a hidden hamburger drawer.
- **Rhythm:** A 4px baseline unit drives all spacing. Standard components use `md` (16px) internal padding, while layout sections are separated by `lg` (24px) or `xl` (32px) margins.
- **Bento Logic:** Dashboard metrics are organized in a responsive grid that collapses from 3 columns (desktop) to 2 columns or a 1-column stack (mobile) depending on content priority.

## Elevation & Depth
The system utilizes **Tonal Layers** combined with **Low-contrast outlines**.

- **Surfaces:** The base background is `surface` (`#f8f9ff`). Interactive cards and containers use `surface-container-lowest` (`#ffffff`) to "pop" forward visually.
- **Borders:** Subtle `outline-variant` borders (1px) define component boundaries instead of heavy shadows.
- **Shadows:** When used, shadows are extremely soft (`shadow-sm`) to provide just enough lift to indicate interactivity.
- **Interactivity:** Elements use a subtle Y-axis translation (`hover:-translate-y-[2px]`) rather than significant elevation changes to maintain a clean, flat aesthetic.

## Shapes
The shape language is "Modern Rounded." 

- **Cards/Containers:** Use `rounded-xl` (0.75rem or 12px) to soften the data-heavy layout and make the software feel more approachable.
- **Buttons/Inputs:** Use `rounded-lg` (0.5rem or 8px) for a precise, functional look.
- **Icons:** Material Symbols are used with a consistent 24px bounding box.
- **Pills:** Status badges (e.g., "Healthy") use a `full` radius for distinct visual categorization from square-shaped layout blocks.

## Components
- **Buttons:** Primary buttons use the `premium-gold-gradient` for high-visibility calls to action. Secondary buttons use an outlined style with `forest-green-muted` text.
- **Status Badges:** Use a 20% opacity background of the status color (Success/Warning) with a 30% opacity border and bold text.
- **Cards:** White background, 1px border, and 12px corner radius. They should include a subtle hover state with a 2px lift.
- **Inputs:** Checkboxes use a 4px corner radius and the `forest-green-muted` fill when active.
- **Icon Containers:** Use `surface-container` (soft blue-grey) as a background for icons to create a focal point within cards without using high-contrast colors.
- **Navigation:** Side navigation items use a 4px right-border accent to indicate the active state, paired with a subtle weight increase in typography.