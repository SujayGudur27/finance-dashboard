export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        obsidian: { 900: '#080C14', 800: '#0D1422', 700: '#131D30', 600: '#1A2640' },
        gold: { 400: '#D4AF37', 300: '#E8C96A', 200: '#F5E199' },
        emerald: { 500: '#10B981' },
        rose: { 500: '#F43F5E' },
        slate: { 400: '#94A3B8', 300: '#CBD5E1' },
      },
      boxShadow: {
        glass: '0 4px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        gold: '0 0 20px rgba(212,175,55,0.15)',
      },
    },
  },
};