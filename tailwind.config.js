/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Refined corporate color system (Homepage V1 Refinement)
        corp: {
          navy: '#101D32',
          'navy-deep': '#0C1728',
          slate: '#253B56',
          blue: '#2463B8',
          'blue-hover': '#1B4F96',
          'blue-soft': '#5A96E8',
          teal: '#2B8C91',
          'teal-soft': '#48B2B8',
          canvas: '#F7F8FA',
          'canvas-alt': '#F0F2F6',
          surface: '#FFFFFF',
          line: '#E2E6EC',
          'line-strong': '#CBD2DC',
          ink: '#202A36',
          muted: '#667085',
          subtle: '#8A94A6',
        },
        // Retained legacy tokens for compatibility with archived components
        navy: {
          50: '#eef2fb',
          100: '#d6e0f5',
          200: '#aec1eb',
          300: '#7e9bdd',
          400: '#5274cb',
          500: '#3556b4',
          600: '#264195',
          700: '#1d3278',
          800: '#152558',
          900: '#0d1838',
          950: '#070e22',
        },
        aws: {
          orange: '#ff9900',
          blue: '#232f3e',
          sky: '#3b82f6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
        'navy-gradient':
          'linear-gradient(135deg, #070e22 0%, #0d1838 45%, #152558 100%)',
      },
      boxShadow: {
        'corp-xs': '0 1px 2px rgba(16, 29, 50, 0.05)',
        'corp-sm': '0 2px 10px -2px rgba(16, 29, 50, 0.06)',
        'corp-md': '0 10px 28px -10px rgba(16, 29, 50, 0.1)',
        'corp-nav': '0 2px 16px -4px rgba(16, 29, 50, 0.08)',
        glow: '0 0 40px -10px rgba(82,116,203,0.5)',
        card: '0 10px 40px -15px rgba(7,14,34,0.6)',
      },
    },
  },
  plugins: [],
}
