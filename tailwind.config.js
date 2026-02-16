/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D4AF37', // CrossFit Hanegev Gold
        secondary: '#00AEEF', // CrossFit Hanegev Blue
        dark: '#111827',
        surface: '#1F2937', // gray-800
      },
    },
  },
  plugins: [],
}
