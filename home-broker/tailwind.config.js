/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Acentos neon do terminal de trading
        up: '#00ff88',
        'up-dim': '#0a3d29',
        down: '#ff3b5c',
        'down-dim': '#3d0a16',
        chain: '#7c5cff',
        gold: '#ffb84d',
        // Tons de fundo (slate/zinc 950 vibes)
        panel: '#0b0e13',
        'panel-2': '#11151c',
        'panel-3': '#161b24',
        line: '#1f2632',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(0,255,136,0.15), 0 0 24px -6px rgba(0,255,136,0.25)',
        'glow-down': '0 0 0 1px rgba(255,59,92,0.15), 0 0 24px -6px rgba(255,59,92,0.25)',
      },
      keyframes: {
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        flash: {
          '0%': { backgroundColor: 'rgba(0,255,136,0.18)' },
          '100%': { backgroundColor: 'transparent' },
        },
      },
      animation: {
        pulseDot: 'pulseDot 1.4s ease-in-out infinite',
        flash: 'flash 0.8s ease-out',
      },
    },
  },
  plugins: [],
}
