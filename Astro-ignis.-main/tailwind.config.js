/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-deep-space)',
        foreground: '#e0e0ff',
        primary: 'var(--color-cyan-bright)',
        secondary: 'var(--color-purple-electric)',
        accent: 'var(--color-magenta)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
        display: ['Orbitron', 'sans-serif'],
      },
      spacing: {
        'safe': 'env(safe-area-inset-bottom)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'neon-border': 'neon-border-glow 3s ease-in-out infinite',
        'hologram': 'hologram-flicker 0.15s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
