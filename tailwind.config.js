/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0b1220',
        panel: '#111827',
        electric: '#22d3ee',
        brand: '#2563eb',
        soft: '#f8fafc',
        sand: '#f8f1e7'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(34,211,238,0.12), 0 18px 60px rgba(37,99,235,0.24)',
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at top left, rgba(34,211,238,0.16), transparent 28%), radial-gradient(circle at 80% 20%, rgba(37,99,235,0.18), transparent 24%), linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0))'
      }
    },
  },
  plugins: [],
};
