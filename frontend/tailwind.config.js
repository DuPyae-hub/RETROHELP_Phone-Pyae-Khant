/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#111214',
        offwhite: '#F7F6F3',
        subtlered: '#B12D2D',
      },
      fontFamily: {
        inter: ['Inter', 'Noto Sans Myanmar', 'Myanmar MN', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

