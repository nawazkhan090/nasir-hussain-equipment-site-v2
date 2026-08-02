/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F1B2D',       // near-black navy for text
        navy: '#12294D',      // primary brand navy
        navyDeep: '#0A1830',  // darker navy for footer/hero panels
        steel: '#5B6B7C',     // steel gray secondary text
        steelLight: '#EEF1F4',
        signal: '#D6521A',    // industrial safety-orange accent
        signalDim: '#F2E7DE',
        line: '#E3E7EC',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'diagonal-sweep': 'linear-gradient(115deg, transparent 40%, #12294D 40%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        drawline: {
          '0%': { strokeDashoffset: 400 },
          '100%': { strokeDashoffset: 0 },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        drawline: 'drawline 1.6s ease forwards',
      },
    },
  },
  plugins: [],
}
