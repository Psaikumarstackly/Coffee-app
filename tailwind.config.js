/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FBF3EC',
          100: '#F5E3D3',
          200: '#EAC7A7',
          300: '#DFAB7C',
          400: '#D3925C',
          500: '#C17F52', // primary accent (buttons, active states)
          600: '#A96B42',
          700: '#8A5734',
          800: '#6B4327',
          900: '#4C2F1B',
        },
        ink: {
          900: '#141010', // near-black surface (onboarding/home header)
          800: '#211B18',
          700: '#2E2622',
        },
        cream: '#F7F4F1',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 8px 24px -8px rgba(20, 16, 16, 0.15)',
        nav: '0 -4px 16px -4px rgba(20, 16, 16, 0.08)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
