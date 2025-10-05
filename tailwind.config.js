// tailwind.config.js
import forms from '@tailwindcss/forms';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: { 900: '#0F1522', 800: '#151C2B', 700: '#1C2435' },
        surface: { 900: '#1B2231', 800: '#20283A' },
        border: '#2A3347',
        text: { primary: '#E8ECF2', muted: '#AAB4C6', dim: '#8A93A8' },
        brand: { 400: '#7C5CFF', 500: '#6B4CFF', 600: '#5C3BFF', 700: '#4E2BFF' },
        accent: { pink: '#F43F5E', fuchsia: '#C026D3' },
      },
      borderRadius: {
        pill: '9999px',
        xl: '18px',
        '2xl': '24px',
      },
      boxShadow: {
        // two-layer soft shadow = more depth, less “outlined” look
        soft: '0 12px 30px -8px rgba(108,76,255,0.25), 0 6px 18px -10px rgba(0,0,0,0.35)',
        inner:
          'inset 0 1px 0 rgba(255,255,255,0.04), inset 0 -1px 0 rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [forms, animate],
};