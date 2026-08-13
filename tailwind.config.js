/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0a',
          950: '#080808',
          900: '#0f0f0f',
          800: '#161616',
          700: '#1e1e1e',
          600: '#2a2a2a',
          500: '#3a3a3a',
        },
        bone: {
          DEFAULT: '#f5f2ec',
          50: '#faf8f3',
          100: '#f5f2ec',
          200: '#ede8df',
          300: '#e0dace',
          400: '#c9c2b3',
        },
        stone: {
          DEFAULT: '#8a857c',
          light: '#a8a298',
          dark: '#6b6760',
        },
        bottle: {
          DEFAULT: '#1f3a2e',
          light: '#2d4f3f',
          dark: '#162a21',
        },
        gold: {
          DEFAULT: '#c9a668',
          light: '#dcc08c',
          dark: '#a8854f',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.25em',
        'wider-2': '0.15em',
      },
      maxWidth: {
        'prose-narrow': '38rem',
        'prose-wide': '48rem',
      },
      animation: {
        'fade-up': 'fadeUp 1.2s ease forwards',
        'fade-in': 'fadeIn 1.5s ease forwards',
        'line-grow': 'lineGrow 1.8s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        lineGrow: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
    },
  },
  plugins: [],
};
