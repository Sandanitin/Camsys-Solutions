/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#add8e6',
          100: '#87ceeb',
          200: '#4682b4',
          300: '#3498db',
          400: '#2e6c9e',
          500: '#0ea5e9', // Main sky blue
          600: '#0369a1',
          700: '#034f84',
          800: '#023858',
          900: '#012f4b',
        },
        secondary: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6B7280', // Main gray from logo
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} 
