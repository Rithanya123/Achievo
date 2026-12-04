/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        hackIndia: {
          orange: '#FF6F00',
          orangeLight: '#FF8F00',
          orangeDark: '#E65100',
          orangeGlow: 'rgba(255, 111, 0, 0.4)',
          green: '#00E676',
          greenLight: '#69F0AE',
          greenDark: '#00B0FF',
          greenEmerald: '#10B981',
          greenGlow: 'rgba(0, 230, 118, 0.4)',
          dark: '#080C14',
          cardDark: '#0F172A',
          surface: '#131D31'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cabinet Grotesk', 'Outfit', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        serif: ['Cinzel', 'Playfair Display', 'serif']
      },
      animation: {
        'light-sweep': 'sweep 4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'border-beam': 'border-beam calc(var(--duration)*1s) infinite linear',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2.5s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        sweep: {
          '0%': { transform: 'translateX(-150%) skewX(-25deg)', opacity: '0' },
          '20%': { opacity: '0.9' },
          '50%': { transform: 'translateX(250%) skewX(-25deg)', opacity: '0' },
          '100%': { transform: 'translateX(250%) skewX(-25deg)', opacity: '0' }
        },
        'border-beam': {
          '100%': { offsetDistance: '100%' }
        },
        'pulse-glow': {
          '0%': { boxShadow: '0 0 15px rgba(255,111,0,0.25), 0 0 30px rgba(0,230,118,0.2)' },
          '100%': { boxShadow: '0 0 35px rgba(255,111,0,0.5), 0 0 60px rgba(0,230,118,0.45)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}
