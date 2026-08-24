/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        display: ['Lora', 'Plus Jakarta Sans', 'serif'],
        classical: ['Cinzel', 'Lora', 'serif'],
      },
      colors: {
        ink: '#0B132B',
        gold: {
          50: '#FDFBF7',
          100: '#F7F1E1',
          200: '#EBE0C3',
          300: '#DCCB9E',
          400: '#CEB47A',
          500: '#C5A059',
          600: '#A8833E',
          700: '#8A682D',
          800: '#6E5023',
          900: '#543D1A',
        },
        ivory: {
          50: '#FCFBF9',
          100: '#FAF8F5',
          200: '#F5F2EB',
          300: '#EEEADF',
          400: '#E5DFD3',
        },
        navy: {
          950: '#070C18',
          900: '#0B132B',
          800: '#0F172A',
          700: '#1A253E',
        },
        slate: { 25: '#FCFDFD', 150: '#CBD5E1' },
        emerald: { 450: '#10B981' },
      },
      boxShadow: {
        soft: '0 4px 20px rgba(11, 19, 43, 0.05)',
        lift: '0 12px 32px rgba(11, 19, 43, 0.10)',
        classic: '0 1px 3px rgba(11, 19, 43, 0.05), 0 10px 24px -5px rgba(11, 19, 43, 0.06)',
        gold: '0 4px 20px rgba(197, 160, 89, 0.15)',
        engraved: 'inset 0 1px 2px rgba(0, 0, 0, 0.12), 0 1px 0 rgba(255, 255, 255, 0.8)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
      },
    },
  },
  plugins: [],
};
