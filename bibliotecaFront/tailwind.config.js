import forms from '@tailwindcss/forms';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1B3A6B', light: '#2E6DB4' },
        accent: '#F97316',
        surface: '#F4F6FA',
        status: {
          available: '#22C55E',
          reserved: '#EF4444',
          unavailable: '#94A3B8',
          pending: '#F59E0B',
          checkin: '#8B5CF6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: [forms]
};
