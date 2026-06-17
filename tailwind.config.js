/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Branding Tecnimede — navy do logótipo como âncora,
        // gold/amber para CTAs e uma palette de acentos suaves
        // (lavanda · azul céu · verde fresco · magenta) inspirada
        // nas Theme Colors do guia visual Tecnimede.
        navy: {
          DEFAULT: '#141B4D',
          50: '#EEF0F6',
          100: '#D6DAEA',
          700: '#1E2766',
          900: '#0E1338',
        },
        gold: {
          DEFAULT: '#F5BC1F',
          50: '#FFF6DC',
          100: '#FFE9A8',
          600: '#D9A300',
        },
        lavender: {
          DEFAULT: '#A7A5D1',
          50: '#F1F0F8',
          100: '#E5E0EE',
          200: '#D2CEE6',
        },
        sky: {
          DEFAULT: '#2E83C2',
          50: '#E8F2FA',
          100: '#CFE3F4',
          light: '#67B6E2',
        },
        fresh: {
          DEFAULT: '#9FCD56',
          50: '#F1F8E1',
          600: '#6FA22A',
        },
        magenta: {
          DEFAULT: '#C944A3',
          50: '#FBEAF5',
        },
        cloud: '#F6F7FB',
      },
      fontFamily: {
        // Tipografia única Montserrat — diferenciação por peso.
        heading: ['Montserrat', 'system-ui', 'Segoe UI', 'sans-serif'],
        body: ['Montserrat', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        tecnimede: '0.08em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,27,77,0.06), 0 4px 16px rgba(20,27,77,0.06)',
        phone: '0 24px 60px rgba(20,27,77,0.25)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
};
