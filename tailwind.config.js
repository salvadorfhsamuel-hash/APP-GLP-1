/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Branding Tecnimede
        navy: {
          DEFAULT: '#141B4D',
          50: '#EEF0F6',
          100: '#D6DAEA',
          700: '#1E2766',
          900: '#0E1338',
        },
        gold: {
          DEFAULT: '#FFBD03',
          50: '#FFF8E1',
          100: '#FFEFB0',
          600: '#E0A500',
        },
        cloud: '#F6F7FB',
      },
      fontFamily: {
        heading: ['Bitter', 'Georgia', 'Cambria', 'serif'],
        body: ['Montserrat', 'system-ui', 'Segoe UI', 'sans-serif'],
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
