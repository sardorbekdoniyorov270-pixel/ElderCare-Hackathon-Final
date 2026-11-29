/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          850: '#11524e',
          900: '#176B67'
        }
      }
    },
  },
  plugins: [],
}
