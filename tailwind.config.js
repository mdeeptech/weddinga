/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        sindoor:   '#B5002A',
        turmeric:  '#D4A017',
        ivory:     '#FDF6E3',
        marigold:  '#E87722',
        night:     '#1A1A2E',
        shankha:   '#FAF7F0',
      },
      fontFamily: {
        playfair:   ['"Playfair Display"', 'serif'],
        bengali:    ['"Noto Serif Bengali"', 'serif'],
        garamond:   ['"EB Garamond"', 'serif'],
        cormorant:  ['"Cormorant Garamond"', 'serif'],
      },
    },
  },
  plugins: [],
}
