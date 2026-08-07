import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#01261f',
          foreground: '#ffffff',
          container: '#1a3c34',
          fixed: '#c5eadf',
          'fixed-dim': '#aacec3',
        },
        secondary: {
          DEFAULT: '#545f72',
          foreground: '#ffffff',
          container: '#d5e0f7',
        },
        tertiary: {
          DEFAULT: '#2d1e00',
          foreground: '#ffffff',
          container: '#483200',
          fixed: '#ffdea5',
          'fixed-dim': '#e9c176',
        },
        destructive: {
          DEFAULT: '#ba1a1a',
          foreground: '#ffffff',
          container: '#ffdad6',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: '#D4AF37',
          foreground: '#ffffff',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        success: '#2D6A4F',
        danger: '#BC2F32',
        gold: {
          leaf: '#D4AF37',
          glint: '#F9F1E0',
        },
        forest: {
          deep: '#0D211C',
          muted: '#2D4F46',
        },
        slate: {
          surface: '#F1F5F9',
        },
        surface: {
          dim: '#d8dadc',
          bright: '#f7f9fb',
          'container-lowest': '#ffffff',
          'container-low': '#f2f4f6',
          container: '#eceef0',
          'container-high': '#e6e8ea',
          'container-highest': '#e0e3e5',
        },
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      spacing: {
        'grid-margin': '2rem',
        'grid-gutter': '1.5rem',
        'section-gap': '3rem',
        'component-padding': '1.25rem',
        'bento-gap': '1rem',
      },
      boxShadow: {
        bento: '0 4px 6px -1px rgba(0, 0, 0, 0.04)',
        'bento-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
