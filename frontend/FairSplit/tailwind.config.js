module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#0F172A', // slate-900
        glass: 'rgba(30, 41, 59, 0.7)',
        positive: '#10B981',
        negative: '#EF4444',
        primary: '#3B82F6',
        text: '#F8FAFC',
        subtext: '#94A3B8',
        border: 'rgba(255, 255, 255, 0.1)'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
}
