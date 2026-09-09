/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mac: {
          bg: '#F8FAFC',
          surface: '#FFFFFF',
          surfaceLighter: '#F1F5F9',
          surfaceBorder: '#E2E8F0',
          titanium: '#64748B',
          accent: '#0071E3',
          accentHover: '#0066CC',
          green: '#16A34A',
          amber: '#D97706',
          red: '#DC2626',
          purple: '#7C3AED',
          cyan: '#0284C7',
          textMuted: '#64748B',
          textPrimary: '#0F172A',
          textSecondary: '#475569'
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
        'mac-card': '0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 16px rgba(0, 0, 0, 0.02)',
        'mac-elevated': '0 4px 20px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)',
        'mac-button': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'mac-primary': '0 1px 2px rgba(0, 113, 227, 0.3), 0 4px 12px rgba(0, 113, 227, 0.15)'
      }
    },
  },
  plugins: [],
}
