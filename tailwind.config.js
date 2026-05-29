/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-deep': '#0A192F',
        'glass-bg': 'rgba(255, 255, 255, 0.08)',
        'glass-border': 'rgba(255, 255, 255, 0.2)',
        'colombia-yellow': '#FCD116',
        'colombia-blue': '#003893',
        'colombia-red': '#CE1126',
        'azul-profundo': '#0B1E3B',
        'dorado': '#FFD700',
        'colombia-amarillo': '#FCD116',
        'colombia-azul': '#003893',
        'colombia-rojo': '#CE1126',
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        'base': ['18px', { lineHeight: '1.5' }],
        'counter': ['48px', { lineHeight: '1', fontWeight: '700' }],
        'counter-sm': ['36px', { lineHeight: '1', fontWeight: '700' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
