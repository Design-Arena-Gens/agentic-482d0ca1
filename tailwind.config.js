/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#c39d88',
          dark: '#8c6e5e',
          light: '#f5ebe5'
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif']
      },
      boxShadow: {
        card: '0 20px 35px -20px rgba(0,0,0,0.3)'
      },
      backgroundImage: {
        'hero-pattern':
          'linear-gradient(135deg, rgba(17, 20, 30, 0.92), rgba(17, 20, 30, 0.4)), url("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80")'
      }
    }
  },
  plugins: []
};
