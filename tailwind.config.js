/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF9F3',
        sand: '#F5E9DF',
        sanddeep: '#EDDCCB',
        gold: { DEFAULT: '#EAB533', deep: '#C9961A', soft: '#F8E8BF', wash: '#FBF1D8' },
        cream: { DEFAULT: '#F6E8D8', deep: '#EFD9C0' },
        orange: { DEFAULT: '#F07824', deep: '#D9621A', soft: '#FBE3D2' },
        navy: { DEFAULT: '#171D2A', soft: '#1F2738', deep: '#0F1420' },
        ink: { DEFAULT: '#1A1A1A', soft: '#252525', muted: '#6F675F', faint: '#A2988E' },
        line: 'rgba(26,26,26,0.08)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
        fa: ['"Vazirmatn Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { xl2: '24px', xl3: '32px', xl4: '40px' },
      boxShadow: {
        card: '0 2px 18px -8px rgba(37,37,37,0.10)',
        soft: '0 18px 50px -30px rgba(37,37,37,0.30)',
        lift: '0 30px 70px -38px rgba(37,37,37,0.45)',
        gold: '0 14px 34px -16px rgba(234,181,51,0.65)',
        island: '0 18px 40px -18px rgba(37,37,37,0.28)',
      },
      maxWidth: { shell: '120rem' },
      // Full 0–100 opacity scale so the fine tint steps used across the UI
      // (e.g. border-ink/12, bg-gold/15) resolve in utilities and @apply.
      opacity: Object.fromEntries(Array.from({ length: 101 }, (_, i) => [i, String(i / 100)])),
      transitionTimingFunction: { silk: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        thread: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        floaty: 'floaty 7s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        thread: 'thread 1.1s cubic-bezier(0.22,1,0.36,1) forwards',
      },
    },
  },
  plugins: [],
}
