/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#0a0c10',
          900: '#0e1116',
          800: '#141821',
          700: '#1b202c',
          600: '#262d3d',
        },
        glass: {
          DEFAULT: 'rgba(255,255,255,0.05)',
          border: 'rgba(255,255,255,0.09)',
          strong: 'rgba(255,255,255,0.1)',
        },
        ink: {
          0: '#f4f6fa',
          1: '#c7cedb',
          2: '#8a93a6',
          3: '#5b6376',
        },
        mint: {
          DEFAULT: '#5eead4',
          dim: '#2dd4bf',
          glow: 'rgba(94,234,212,0.35)',
        },
        signal: {
          DEFAULT: '#ff6a3d',
          dim: '#e85a2e',
          glow: 'rgba(255,106,61,0.4)',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        window: '0 20px 60px -15px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)',
        'window-active': '0 24px 70px -12px rgba(0,0,0,0.7), 0 0 0 1px rgba(94,234,212,0.18)',
        dock: '0 -1px 0 rgba(255,255,255,0.06)',
        glow: '0 0 30px rgba(94,234,212,0.25)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.55 },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        pulseSoft: 'pulseSoft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
