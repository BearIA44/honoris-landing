/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: '#0A0F1F',
        offwhite: '#FAFAFA',
        accent: {
          DEFAULT: '#4F46E5', // indigo-600
          dark: '#4338CA',    // indigo-700 — hover state
          light: '#818CF8',   // indigo-400 — for use on dark backgrounds
          soft: '#EEF2FF',    // indigo-50 — halos / hover backgrounds
        },
        ink: '#0A0F1F',
        muted: '#64748B',
        subtle: '#E2E8F0',
        // shadcn-style theme tokens (driven by CSS vars in index.css)
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        'muted-foreground': 'var(--color-muted-foreground)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      maxWidth: {
        container: '1280px',
      },
      keyframes: {
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        aurora: {
          from: { backgroundPosition: '50% 50%, 50% 50%' },
          to: { backgroundPosition: '350% 50%, 350% 50%' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 60s linear infinite',
        'spin-reverse': 'spin-reverse 90s linear infinite',
        aurora: 'aurora 60s linear infinite',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(10, 15, 31, 0.04), 0 8px 24px rgba(10, 15, 31, 0.06)',
        'soft-lg': '0 2px 4px rgba(10, 15, 31, 0.04), 0 24px 48px rgba(10, 15, 31, 0.08)',
      },
    },
  },
  plugins: [],
};
