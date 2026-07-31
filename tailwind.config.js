/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: '#1E4B4A',
        sage: '#A8C3A0',
        paper: '#FBFCF8',
        mist: '#EEF4EC',
        ink: '#183130',
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'Avenir Next', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        soft: '20px',
        bubble: '28px',
      },
      boxShadow: {
        soft: '0 24px 70px rgba(30, 75, 74, 0.12)',
        card: '0 12px 40px rgba(30, 75, 74, 0.10)',
      },
    },
  },
  plugins: [],
};
