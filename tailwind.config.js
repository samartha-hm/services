/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#F7F5EF',
        stoneband: '#EDE8DE',
        ink: '#161713',
        muted: '#55524A',
        hairline: '#E2DDD2',
        ochre: {
          50: '#FBF4E7',
          100: '#F6E8CD',
          200: '#F0D49E',
          300: '#E9BA66',
          400: '#DF9E3B',
          500: '#C98328',
          600: '#A8681D',
        },
        forest: {
          50: '#EDF4EE',
          100: '#DBE9DD',
          200: '#BDD5C1',
          300: '#91B79A',
          600: '#1E6040',
          700: '#15452C',
          800: '#0F3422',
          900: '#0B2819',
          950: '#071B11',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(18, 26, 20, 0.04), 0 10px 28px -18px rgba(18, 26, 20, 0.18)',
        frame: '0 30px 70px -34px rgba(7, 27, 17, 0.55), 0 10px 24px -14px rgba(7, 27, 17, 0.28)',
        light: '0 24px 60px -28px rgba(0, 0, 0, 0.42)',
      },
    },
  },
  plugins: [],
};
