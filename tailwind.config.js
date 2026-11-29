/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FDF2F4',
          100: '#FCE7EB',
          200: '#F8D0D7',
          300: '#F1A9B6',
          400: '#E4748B',
          500: '#D14867',
          600: '#B62C4E',
          700: '#8A1E37',
          800: '#651C27', // Brand Deep Maroon
          900: '#48131B',
          950: '#2A0B10',
        },
        gold: {
          50: '#FCF9F2',
          100: '#F8F1DF',
          200: '#EFE0BE',
          300: '#E3CB96',
          400: '#D5B670',
          500: '#C9A45C', // Brand Luxury Gold
          600: '#B28843',
          700: '#8F6832',
          800: '#75532B',
          900: '#624527',
          950: '#382513',
        },
        cream: {
          50: '#FFFFFF',
          100: '#FFFDF9',
          200: '#FFF8ED', // Brand Warm Cream
          300: '#FCEFD8',
          400: '#F6E1BC',
          500: '#ECCE9B',
        },
        darkbrown: {
          DEFAULT: '#30231D',
          light: '#42322A',
          dark: '#211814',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(48, 35, 29, 0.12), 0 0 20px -5px rgba(201, 164, 92, 0.1)',
        'luxury-lg': '0 25px 50px -12px rgba(101, 28, 39, 0.25), 0 0 30px -5px rgba(201, 164, 92, 0.15)',
        'card': '0 10px 30px -10px rgba(48, 35, 29, 0.08)',
      }
    },
  },
  plugins: [],
}
