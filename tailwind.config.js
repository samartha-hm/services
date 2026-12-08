/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#F8F7F3',
        stoneband: '#EFECE6',
        ink: '#161614',
        muted: '#52514C',
        hairline: '#E2DFD7',
        forest: {
          700: '#14532D',
          800: '#0F3F22',
          50: '#EEF5F0',
        },
      },
    },
  },
  plugins: [],
};
