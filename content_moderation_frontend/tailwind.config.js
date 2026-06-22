/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0f172a', // deep navy slate
          800: '#1e293b',
          700: '#334155',
        },
        brand: {
          DEFAULT: '#3b82f6', // blue-500
          hover: '#2563eb', // blue-600
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
