/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        // Placeholder palette — will be tuned once the real spec's design direction is known.
        primary: {
          50: '#f0f7f6',
          100: '#d9ece9',
          200: '#b5d9d3',
          300: '#86c0b8',
          400: '#59a49a',
          500: '#3d8a80',
          600: '#2e6e66',
          700: '#285853',
          800: '#234744',
          900: '#1f3b39',
          950: '#0f2624',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
