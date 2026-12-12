/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#05071a', 900: '#080b22', 800: '#0e1233', 700: '#181d48', 600: '#262d63' },
        violet: { 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed' },
        electric: { 400: '#60a5fa', 500: '#3b82f6' },
        sunset: { 300: '#ffb86b', 400: '#ff9a4d', 500: '#ff7a29' },
        blush: { 300: '#ff9ccb', 400: '#ff66ae', 500: '#f43f8e' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { tightest: '-0.045em' },
      maxWidth: { site: '76rem' },
    },
  },
  plugins: [],
}
