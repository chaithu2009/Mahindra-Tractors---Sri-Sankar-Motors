/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050506',
        charcoal: '#101013',
        mahindraRed: '#E31837',
        metallicSilver: '#A5AAB3',
        warmGold: '#D9A441',
      },
      fontFamily: {
        display: ['"Montserrat"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Oriya"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'metallic-gradient': 'linear-gradient(135deg, #FFFFFF 0%, #D1D5DB 52%, #8A8F98 100%)',
        'red-glow': 'radial-gradient(circle at center, rgba(227, 24, 55, 0.28) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};
