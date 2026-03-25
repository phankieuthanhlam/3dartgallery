/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        dark: {
          primary: '#000000',
          secondary: '#0d0d0d',
          tertiary: '#1a1a1a',
          quaternary: '#2a2a2a',
          gallery: '#444444',
        }
      },
      animation: {
        'fade-in-scale': 'fadeInScale 1s ease-out',
        'canvas-enter': 'canvasEnter 1.2s ease-out 0.2s both',
      },
      keyframes: {
        fadeInScale: {
          'from': { opacity: '0', transform: 'scale(0.8)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
        canvasEnter: {
          'from': { opacity: '0', transform: 'scale(0.9) rotate(-5deg)' },
          'to': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
      },
      cursor: {
        grab: 'grab',
        grabbing: 'grabbing',
      },
    },
  },
  plugins: [],
}
