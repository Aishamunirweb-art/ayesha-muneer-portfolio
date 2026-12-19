/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#07061A',
        deep: '#0E0C28',
        card: '#14123A',
        haze: '#A7A6C9',
        mist: '#E9E8FF',
        violet: '#8B5CF6',
        electric: '#4F7BFF',
        pink: '#F0459B',
        aqua: '#2DD4E8',
        lime: '#3BE3A0',
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '74rem' },
    },
  },
  plugins: [],
}
