/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Corporate Design System (Servion-inspired polish, original GS Connect Labs palette)
        corp: {
          navy: '#111B45',
          'navy-deep': '#0D1930',
          slate: '#253B56',
          blue: '#2875DB',
          'blue-hover': '#1E5EB3',
          'blue-soft': '#5EA2F5',
          cyan: '#24C5D8',
          teal: '#1B8D9C',
          'teal-soft': '#24C5D8',
          orange: '#F59A38',
          'orange-hover': '#E88820',
          canvas: '#F4F6FA',
          'canvas-alt': '#ECF0F6',
          surface: '#FFFFFF',
          line: '#E2E6EE',
          'line-strong': '#CBD3DF',
          ink: '#182230',
          muted: '#5D687A',
          subtle: '#8490A3',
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
        'corp-xs': '0 1px 2px rgba(17, 27, 69, 0.05)',
        'corp-sm': '0 3px 12px -3px rgba(17, 27, 69, 0.07)',
        'corp-md': '0 12px 30px -12px rgba(17, 27, 69, 0.14)',
        'corp-nav': '0 2px 16px -4px rgba(17, 27, 69, 0.09)',
        glow: '0 0 40px -10px rgba(82,116,203,0.5)',
        card: '0 10px 40px -15px rgba(7,14,34,0.6)',
      },
    },
  },
  plugins: [],
}
