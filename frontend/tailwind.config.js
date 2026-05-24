/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E8654A',
        background: '#FFFBF5',
        surface: '#FFFFFF',
        text: '#2D2A26',
        secondary: '#8B8178',
        border: '#F0E6DC',
        'primary-light': '#FDF0ED',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        geist: ['Geist', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}
