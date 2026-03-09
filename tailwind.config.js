/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      colors: {
        'performance': {
          'excellent': '#10b981',
          'good': '#84cc16',
          'average': '#eab308',
          'poor': '#f97316',
          'very-poor': '#ef4444',
        }
      }
    },
  },
  plugins: [],
}