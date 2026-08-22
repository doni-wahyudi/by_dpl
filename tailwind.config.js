/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6F1',
        sand: '#F0E6D8',
        terracotta: '#C07850',
        'terracotta-dark': '#A06040',
        emerald: '#2D6A4F',
        'emerald-dark': '#1B4332',
        charcoal: '#2C2C2C',
        'warm-gray': '#6B5E54',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
