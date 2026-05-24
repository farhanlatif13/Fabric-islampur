/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dash-bg': '#171717',
        'dash-bg-deep': '#0f0f0f',
        'dash-surface': '#1b1b1b',
        'dash-surface-2': 'rgba(41, 41, 41, 0.84)',
        'dash-border-subtle': '#242424',
        'dash-border': '#2e2e2e',
        'dash-border-strong': '#363636',
        'dash-border-green': 'rgba(62, 207, 142, 0.3)',
        'dash-text': '#fafafa',
        'dash-text-secondary': '#b4b4b4',
        'dash-text-muted': '#898989',
        'dash-accent': '#3ecf8e',
        'dash-accent-link': '#00c573',
      },
      fontFamily: {
        sans: [
          'Circular',
          'Circular Std',
          'Inter',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          'Source Code Pro',
          'Office Code Pro',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      borderRadius: {
        pill: '9999px',
      },
    },
  },
  plugins: [],
}
