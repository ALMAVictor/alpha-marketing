/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Isto tem de estar correto
  ],
  theme: {
    extend: {
      colors: {
        'deepPurple': '#3B0062',
        'offBlack': '#1A1A1A',
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}