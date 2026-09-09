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
        mac: {
          bg: '#0B0D11',
          surface: '#12161F',
          surfaceLighter: '#1A212D',
          surfaceBorder: '#232C3D',
          titanium: '#2A3444',
          accent: '#0A84FF',
          accentHover: '#0071E3',
          green: '#30D158',
          amber: '#FF9F0A',
          red: '#FF453A',
          purple: '#BF5AF2',
          cyan: '#64D2FF',
          textMuted: '#8E9AA8',
          textPrimary: '#F2F5F8',
          textSecondary: '#A2B0C0'
        }
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Inter"',
          'system-ui',
          'sans-serif'
        ],
        mono: [
          '"SF Mono"',
          '"JetBrains Mono"',
          '"Fira Code"',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace'
        ]
      },
      boxShadow: {
        'mac-card': '0 8px 32px 0 rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        'mac-bevel': 'inset 0 1px 1px rgba(255, 255, 255, 0.12), 0 2px 8px rgba(0, 0, 0, 0.5)',
        'mac-glow': '0 0 20px -3px rgba(10, 132, 255, 0.35)',
        'mac-green-glow': '0 0 20px -3px rgba(48, 209, 88, 0.35)',
        'mac-amber-glow': '0 0 20px -3px rgba(255, 159, 10, 0.35)',
        'mac-red-glow': '0 0 20px -3px rgba(255, 69, 58, 0.35)'
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'radar': 'radar 4s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        },
        radar: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        }
      }
    },
  },
  plugins: [],
}
