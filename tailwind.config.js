/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#050505',
        offblack: '#0A0A0A',
        white: '#F2F2F2',
        subtle: '#888888',
        border: '#222222'
      },
      fontFamily: {
        sans: ['Inter Tight', 'sans-serif'],
        mono: ['Manrope', 'sans-serif'],
      },
      transitionDuration: {
        '400': '400ms',
      }
    },
  },
  plugins: [],
}
