/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'card': '#FFFFFF',
        'primary': '#030213',
        'secondary': '#717182',
        'danger': '#D4183D',
        'muted': '#717182',
      },
      borderRadius: {
        'lg': '12.75px',
        'md': '8.75px',
        'sm': '6.75px',
      },
      boxShadow: {
        'dialog': '0px 10px 15px 0px rgba(0, 0, 0, 0.1), 0px 4px 6px 0px rgba(0, 0, 0, 0.1)',
      },
      maxWidth: {
        '7xl': '1120px',
      }
    },
  },
  plugins: [],
}
