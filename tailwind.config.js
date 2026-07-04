/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary': {
          50: '#fdf2f6',
          100: '#fce7ef',
          200: '#fbcfe0',
          300: '#f8a6c4',
          400: '#f373a2',
          500: '#e9457f',
          600: '#d42663',
          700: '#b31650',
          800: '#951546',
          900: '#7d153f',
        },
        'cream': {
          50: '#fffdf8',
          100: '#fdf8ec',
          200: '#faf0d4',
          300: '#f5e4b3',
          400: '#edd087',
          500: '#e2b45a',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
      },
    },
  },
  plugins: [],
};