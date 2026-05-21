import type { Config } from 'tailwindcss';

/**
 * Tailwind v3 config — wraps CSS-variable RGB triplets in rgb(... / <alpha-value>)
 * so opacity modifiers (e.g. `bg-bone-warm/40`, `border-ink/10`) work correctly.
 * Tokens are defined in `styles/tokens.css`.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bone: 'rgb(var(--bone) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        gilt: 'rgb(var(--gilt) / <alpha-value>)',
        'bone-warm': 'rgb(var(--bone-warm) / <alpha-value>)',
        'bone-shadow': 'rgb(var(--bone-shadow) / <alpha-value>)',
        'ink-soft': 'rgb(var(--ink-soft) / <alpha-value>)',
        'ink-mute': 'rgb(var(--ink-mute) / <alpha-value>)',
        'gilt-deep': 'rgb(var(--gilt-deep) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        scripture: ['var(--font-scripture)', 'Georgia', 'serif'],
      },
      fontSize: {
        eyebrow: ['0.72rem', { lineHeight: '1.2', letterSpacing: '0.18em' }],
        micro: ['0.78rem', { lineHeight: '1.4', letterSpacing: '0.04em' }],
        body: ['1rem', { lineHeight: '1.65', letterSpacing: '-0.005em' }],
        lede: ['1.18rem', { lineHeight: '1.55', letterSpacing: '-0.01em' }],
        subhead: ['clamp(1.4rem, 2.2vw, 1.85rem)', { lineHeight: '1.3', letterSpacing: '-0.015em' }],
        header: ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        display: ['clamp(3rem, 7vw, 6rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        hero: ['clamp(3.5rem, 11vw, 10rem)', { lineHeight: '0.92', letterSpacing: '-0.045em' }],
      },
      spacing: {
        'macro-sm': 'clamp(4rem, 8vh, 7rem)',
        macro: 'clamp(6rem, 12vh, 11rem)',
        'macro-lg': 'clamp(8rem, 18vh, 16rem)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
        pageTurn: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
        reverent: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      transitionDuration: {
        editorial: '700ms',
        pageTurn: '1200ms',
        reverent: '1800ms',
      },
      maxWidth: {
        prose: '38rem',
        reading: '52rem',
        wide: '78rem',
      },
    },
  },
  plugins: [],
};

export default config;
