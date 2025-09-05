/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // You can add custom fonts here if you'd like
        // sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}