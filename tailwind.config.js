/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#111111',
          800: '#1a1a1a',
          700: '#2d2d2d',
        },
        brand: {
          accent: '#d4af37', // Gold accent for premium feel
          hover: '#f1c40f',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
