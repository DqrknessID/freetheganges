/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        darkbase: 'rgb(var(--color-bg-base) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--color-bg-surface) / <alpha-value>)',
          elevated: 'rgb(var(--color-bg-surface-elevated) / <alpha-value>)',
          hover: 'rgb(var(--color-bg-surface-hover) / <alpha-value>)',
        },
        border: {
          subtle: 'rgb(var(--color-border-subtle) / <alpha-value>)',
          strong: 'rgb(var(--color-border-strong) / <alpha-value>)',
        },
        text: {
          primary: 'rgb(var(--color-text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-text-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-text-muted) / <alpha-value>)',
        },
        brand: {
          emerald: 'rgb(var(--color-brand-emerald) / <alpha-value>)',
          emeraldDark: 'rgb(var(--color-brand-emerald-dark) / <alpha-value>)',
          emeraldSoft: 'rgb(var(--color-brand-emerald-soft) / <alpha-value>)',
          cobalt: 'rgb(var(--color-brand-cobalt) / <alpha-value>)',
          cobaltDeep: 'rgb(var(--color-brand-cobalt-deep) / <alpha-value>)',
          cobaltSoft: 'rgb(var(--color-brand-cobalt-soft) / <alpha-value>)',
          crimson: 'rgb(var(--color-brand-crimson) / <alpha-value>)',
          crimsonDark: 'rgb(var(--color-brand-crimson-dark) / <alpha-value>)',
          crimsonSoft: 'rgb(var(--color-brand-crimson-soft) / <alpha-value>)',
        },
        accent: {
          cyan: 'rgb(var(--color-accent-cyan) / <alpha-value>)',
          green: 'rgb(var(--color-accent-green) / <alpha-value>)',
          amber: 'rgb(var(--color-accent-amber) / <alpha-value>)',
          red: 'rgb(var(--color-accent-red) / <alpha-value>)',
        },
      },
      backgroundColor: {
        base: 'rgb(var(--color-bg-base) / <alpha-value>)',
      },
      boxShadow: {
        'ink-sm': '2px 2px 0px var(--shadow-ink-color)',
        ink: '4px 4px 0px var(--shadow-ink-color)',
        'ink-lg': '6px 6px 0px var(--shadow-ink-color)',
        cobalt: '5px 5px 0px var(--shadow-cobalt-color)',
        emerald: '4px 4px 0px var(--shadow-emerald-color)',
      },
      fontFamily: {
        display: [
          '"Bricolage Grotesque"',
          '"Plus Jakarta Sans"',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        serif: [
          '"Bricolage Grotesque"',
          '"Plus Jakarta Sans"',
          'sans-serif',
        ],
        sans: [
          '"Plus Jakarta Sans"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          '"IBM Plex Mono"',
          'Consolas',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};
