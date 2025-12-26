/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#151515',
          light: '#F9F9F9',
          gray: '#A09F9E',
          accent: '#EB5231',
          blue: '#B9CCDE',
        },
      },
      fontFamily: {
        suisse: ['Suisse', 'system-ui', 'sans-serif'],
        pitch: ['Pitch', 'monospace'],
      },
    },
  },
  plugins: [],
}
