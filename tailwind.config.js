/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F7F5F0',
          dark: '#EFECE4',
          card: '#FDFBF7',
          border: '#E3DFD5',
          shadow: 'rgba(22, 22, 22, 0.06)'
        },
        ink: {
          DEFAULT: '#161616',
          muted: '#6B6860',
          subtle: '#8C8981',
          graphite: '#2E2E2E',
        },
        cassette: {
          orange: '#E85D2A',
          amber: '#F39C12',
          red: '#D9481E',
          dark: '#1C1A18',
          metallic: '#7D7A73',
          tape: '#2E1E12',
          gold: '#C8963E'
        }
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        handwriting: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        'paper-sm': '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)',
        'paper': '0 4px 14px -1px rgba(0,0,0,0.07), 0 2px 6px -1px rgba(0,0,0,0.04)',
        'paper-lg': '0 12px 30px -4px rgba(22, 22, 22, 0.08), 0 4px 12px -2px rgba(22, 22, 22, 0.04)',
        'tape': '0 8px 24px -3px rgba(232, 93, 42, 0.15), 0 4px 10px -2px rgba(0,0,0,0.1)',
        'dock': '0 20px 40px -10px rgba(22, 22, 22, 0.15), 0 0 0 1px rgba(227, 223, 213, 0.8)',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'spin-reverse-slow': 'spin-reverse 12s linear infinite',
        'reel-spin': 'spin 4s linear infinite',
        'reel-fast': 'spin 1s linear infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'spin-reverse': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        }
      }
    },
  },
  plugins: [],
}
