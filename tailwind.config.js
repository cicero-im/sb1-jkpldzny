/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'cormorant': ['Cormorant', 'serif'],
      },
      colors: {
        'cicero': {
          cream: '#F9F7F4',
          scarlet: '#9D0208',
          'faded-scarlet': 'rgba(157, 2, 8, 0.08)',
          'soft-black': '#1A1A1A',
          'subtle-gray': '#E5E5E5',
        },
      },
    },
  },
  plugins: [],
};