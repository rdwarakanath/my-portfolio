/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#F8F5F0',
        'bg-dark': '#1C1C1C',
        'ink': '#1A1A1A',
        'ink-muted': '#6B7280',
        'amber': '#D4860B',
        'amber-light': '#F5E6C8',
        'amber-dark': '#A8650A',
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['"DM Sans"', 'sans-serif'],
        'mono': ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        'content': '1200px',
      },
      letterSpacing: {
        'widest-custom': '0.2em',
      },
    },
  },
  plugins: [],
}
