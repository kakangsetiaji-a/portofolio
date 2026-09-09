/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          void: '#05060a',
          panel: '#0a0d16',
          panel2: '#0d1120',
          border: '#1b2136',
          text: '#e6e9f2',
          muted: '#8b93a7',
        },
        accent: {
          DEFAULT: '#2c67ed',
          soft: '#5c8dff',
          dim: '#16305f',
        },
        nebula: '#7c5cff',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(44, 103, 237, 0.35)',
        'glow-sm': '0 0 18px rgba(44, 103, 237, 0.45)',
      },
      backgroundImage: {
        nebula: 'radial-gradient(circle at 30% 20%, rgba(44,103,237,0.18), transparent 55%), radial-gradient(circle at 75% 65%, rgba(124,92,255,0.12), transparent 50%)',
      },
    },
  },
  plugins: [],
}
