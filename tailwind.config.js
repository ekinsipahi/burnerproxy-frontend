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
        // BurnerProxy amber. The default follows the theme: phosphor amber on
        // the dark ground, a burnt amber on paper so text links stay readable.
        // `on-brand` is the text colour that sits on a solid brand fill.
        brand: {
          DEFAULT: 'rgb(var(--c-brand) / <alpha-value>)',
          light: '#FFC94D',
          dark: '#D99500',
          600: '#E69E00',
          700: '#B37D00',
        },
        'on-brand': 'rgb(var(--c-on-brand) / <alpha-value>)',
        accent: '#FF7A1A',
        // Fixed terminal colours: a terminal stays dark in both themes.
        term: {
          bg: '#0E0C09',
          panel: '#171410',
          line: '#332C20',
          fg: '#EFE8D8',
          soft: '#D2C9B6',
          muted: '#A89F8B',
          amber: '#FFB000',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(255, 176, 0, 0.45)',
        'glow-sm': '0 0 20px -6px rgba(255, 176, 0, 0.4)',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Display / label / code face of the public site. `font-mono` is left
        // alone on purpose: the dashboard sets proxy strings in it, and the
        // wide Martian Mono would push those lines out of their boxes.
        term: ['"Martian Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
