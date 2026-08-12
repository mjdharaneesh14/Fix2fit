/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          50: '#FAF9F6',
          100: '#F4F3EE',
          200: '#E6E4DD',
          300: '#D6D3C9',
          400: '#A39F93',
          500: '#5C736F',
          600: '#3A524E',
          700: '#2C423F',
          800: '#1A2E2B',
          900: '#111F1D',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
