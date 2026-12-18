/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050508',
        surface: '#0D0B16',
        'surface-elevated': '#141122',
        primary: '#8B5CF6',
        violet: '#A855F7',
        'light-purple': '#C4B5FD',
        'muted-text': '#A1A1AA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.45)',
        'purple-soft': '0 10px 40px -10px rgba(139, 92, 246, 0.28)',
      },
    },
  },
  plugins: [],
};
