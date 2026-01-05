/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wb-purple': '#cb11ab', // Wildberries inspired purple
      }
    },
  },
  plugins: [],
}
