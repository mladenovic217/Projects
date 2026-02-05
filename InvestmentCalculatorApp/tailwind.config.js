/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        quicksand: ['Quicksand', 'sans-serif'],
        roboto: ['"Roboto Condensed"', 'sans-serif'],
      },
      colors: {
        emerald: {
          light: '#c2e9e0',
          dark: '#307e6c',
          brand: '#76c0ae',
        }
      }
    },
  },
  plugins: [],
}

