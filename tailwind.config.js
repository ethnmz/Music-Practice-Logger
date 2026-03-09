/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      colors: {
        accent:        'var(--accent)',
        'accent-dark': 'var(--accent-dark)',
        'accent-dim':  'var(--accent-dim)',
        'app-bg':      'var(--bg)',
        'app-surface': 'var(--surface)',
        'app-surface-2': 'var(--surface-2)',
        'app-text':    'var(--text)',
        'app-text-2':  'var(--text-2)',
        'app-text-3':  'var(--text-3)',
      },
    },
  },
  plugins: [],
}
