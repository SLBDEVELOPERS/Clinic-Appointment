/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        clinic: {
          bg: '#f4f7fb',
          primary: '#0f9fd8',
          primaryDark: '#0c7cc4',
          text: '#1f2933',
          muted: '#6b8095'
        }
      },
      boxShadow: {
        card: '0 2px 8px rgba(15, 76, 129, 0.08)',
        soft: '0 3px 10px rgba(15, 159, 216, 0.25)'
      },
      borderRadius: {
        xl: '1rem'
      }
    }
  },
  plugins: []
}
