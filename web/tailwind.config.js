/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--color-ink)',
        surface: 'var(--color-surface)',
        muted: 'var(--color-muted)',
        accent: 'var(--color-accent)',
        highlight: 'var(--color-highlight)',
        border: 'var(--color-border)',
        card: 'var(--color-card)',
        'card-hover': 'var(--color-card-hover)',
      },
      fontFamily: {
        serif: ['"LXGW WenKai"', '"Source Han Serif SC"', '"Noto Serif SC"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        reader: '760px',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
      },
      transitionDuration: {
        page: '250ms',
      },
    },
  },
  plugins: [],
};
