/** @type {import('tailwindcss').Config} */
// Design rules live in .claude/skills/academeet-frontend-design/SKILL.md
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // The default palette, gradients and blur are replaced, not extended, so
  // off-system styles simply do not exist.
  corePlugins: {
    gradientColorStops: false,
    backdropBlur: false,
    blur: false,
  },
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      canvas: '#F7F8FD',
      surface: '#FFFFFF',
      ink: { DEFAULT: '#1D2142', soft: '#4B5072', faint: '#666B8C' },
      line: '#E3E6F2',
      control: '#8B91B2',
      brand: {
        50: '#F0F2FF',
        100: '#E1E5FF',
        200: '#C5CCFF',
        400: '#7785FF',
        600: '#4B57D9',
        700: '#3B46BD',
      },
      // The cat's eyes. Marks where you are, always with ink text on it.
      sun: { 200: '#FFE0A0', 400: '#FFC95C' },
      green: { 50: '#E5F6EF', 600: '#0F7550' },
      amber: { 50: '#FFF3D9', 600: '#855300' },
      red: { 50: '#FDEDEE', 600: '#BC2F3A', 700: '#9C2430' },
    },
    fontFamily: {
      sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
    },
    fontSize: {
      xs: ['0.8125rem', '1.125rem'],
      sm: ['0.9375rem', '1.375rem'],
      base: ['1rem', '1.5rem'],
      lg: ['1.125rem', '1.625rem'],
      xl: ['1.375rem', '1.75rem'],
      '2xl': ['1.75rem', '2.125rem'],
      '3xl': ['2.25rem', '2.625rem'],
      '4xl': ['2.875rem', '3rem'],
      '5xl': ['4rem', '4.125rem'],
    },
    borderRadius: { none: '0', sm: '6px', DEFAULT: '10px', md: '12px', lg: '16px', xl: '20px', '2xl': '28px', full: '9999px' },
    boxShadow: {
      none: 'none',
      pop: '0 12px 32px rgb(29 33 66 / 0.14)',
    },
    backgroundImage: { none: 'none' },
    keyframes: {
      fade: { from: { opacity: '0' }, to: { opacity: '1' } },
      rise: { from: { opacity: '0', transform: 'translateY(14px)' } },
      spin: { to: { transform: 'rotate(360deg)' } },
    },
    animation: {
      fade: 'fade 120ms ease-out',
      rise: 'rise 320ms cubic-bezier(0.2, 0.8, 0.2, 1) backwards',
      spin: 'spin 800ms linear infinite',
    },
    extend: {},
  },
  plugins: [],
};
