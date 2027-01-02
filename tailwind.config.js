/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './app/**/*.{vue,js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        // Semantic tokens — driven by CSS variables in main.css so the whole
        // UI (site and dashboard) adapts to dark/light. Use these everywhere.
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--c-surface-2) / <alpha-value>)',
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        // Body copy on the public pages: between fg and muted, so paragraphs
        // carry weight instead of fading into the ground.
        soft: 'rgb(var(--c-soft) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        // The flame. It follows the ground: bright on soot, burnt down on ash and
        // on paper, so that links stay readable. `on-brand` is the text colour
        // that sits on a solid brand fill.
        brand: {
          DEFAULT: 'rgb(var(--c-brand) / <alpha-value>)',
          light: '#FFD36B',
          dark: '#E8420B',
          600: '#F04C05',
          700: '#A63300',
        },
        'on-brand': 'rgb(var(--c-on-brand) / <alpha-value>)',
        accent: '#FF6412',
        no: 'rgb(var(--c-no) / <alpha-value>)',
        ok: 'rgb(var(--c-ok) / <alpha-value>)',
        // Fixed colours: a window of code stays black on ash too.
        term: {
          bg: '#17120F',
          panel: '#0D0A08',
          line: '#3A312A',
          fg: '#F1EFEB',
          soft: '#DCD5CC',
          muted: '#A79F97',
          amber: '#FFB01F',
        },
        bone: '#F1EFEB',
        ink: '#17120F',
        flame: '#FF6412',
      },
      fontSize: {
        // The smallest text of the panel. The public pages do not use it.
        xs: ['0.8125rem', { lineHeight: '1.15rem' }],
      },
      boxShadow: {
        glow: '0 -6px 46px -10px rgba(255, 100, 18, 0.6)',
        'glow-sm': '0 -2px 26px -8px rgba(255, 100, 18, 0.5)',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        head: ['"Burn Caps"', '"Grenze Gotisch"', 'Georgia', 'serif'],
        mono: ['"Sometype Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        term: ['"Sometype Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
