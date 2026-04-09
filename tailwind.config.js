/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: {
          950: '#080808',
          900: '#0A0A0A',
          800: '#121212',
          700: '#1A1A1A',
          600: '#222222',
        },
        silver: {
          DEFAULT: '#C0C0C0',
          light: '#D4D4D4',
          dark: '#999999',
          muted: '#777777',
        },
        gold: {
          DEFAULT: '#B8962E',
          light: '#D4B04A',
          dark: '#957820',
          muted: '#7A6420',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
