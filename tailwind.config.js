/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: '#e2f3e8',
        pinkish: '#ffd1ea',
        highlightYellow: '#fce9a8',
        coral: '#ff7676',
        purple: '#8b5cf6',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

