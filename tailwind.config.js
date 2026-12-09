/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'tree-black': '#0a0a0a',
        'tree-white': '#f5f5f0',
        'tree-green': {
          DEFAULT: '#2e4a2e',
          dark: '#1e381e',
        },
        'tree-brown': '#a3825e',
        'sjc-gold': {
          DEFAULT: '#F59E0B',
          light: '#FDE68A',
          dark: '#B45309',
        },
        'sjc-emerald': {
          DEFAULT: '#10B981',
          light: '#6EE7B7',
          dark: '#047857',
        },
        'sjc-crimson': {
          DEFAULT: '#EF4444',
          dark: '#B91C1C',
        },
        'sjc-navy': {
          DEFAULT: '#0F172A',
          dark: '#020617',
          light: '#1E293B',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.4)',
        'glow-gold': '0 0 25px -5px rgba(245, 158, 11, 0.45)',
        'glow-crimson': '0 0 25px -5px rgba(239, 68, 68, 0.45)',
        'glow-cyan': '0 0 25px -5px rgba(6, 182, 212, 0.45)',
      }
    },
  },
  plugins: [],
};
