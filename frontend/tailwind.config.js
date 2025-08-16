/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'scale(1.1) translateX(0)' },
          '25%': { transform: 'scale(1.1) translateX(-4px)' },
          '75%': { transform: 'scale(1.1) translateX(4px)' },
        }
      },
      animation: {
        shake: 'shake 0.3s ease-in-out 3',
      }
    },
  },
  plugins: [],
}
