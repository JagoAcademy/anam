/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {
      colors: {
        'rpt-navy': '#061838',
        'rpt-blue': '#0055D4',
        'rpt-cyan': '#00B8FF',
        'rpt-silver': '#CBD5E1',
        // Alias agar class lama tetap aman jika masih tersisa
        'anam-dark': '#061838',
        'anam-blue': '#0055D4',
        'anam-cyan': '#00B8FF',
        'anam-orange': '#0284C7',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
