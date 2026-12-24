/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: '#80011F',
        deep: '#29231F',
        maroon: '#80011F',
        gold: '#D4AF37',
        'gold-light': '#D4AF37',
        'gold-dark': '#80011F',
        cream: '#F7F3EB',
        sand: '#F7F3EB',
        ink: '#29231F',
        muted: '#29231F',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
        marathi: ['"Tiro Devanagari Marathi"', 'serif'],
      },
    },
  },
  plugins: [],
};
