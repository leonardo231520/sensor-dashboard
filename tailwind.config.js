/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Habilita modo oscuro con clase 'dark'
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#2563eb', // Azul vibrante para modo claro
          dark: '#60a5fa',  // Azul claro para modo oscuro
        },
        secondary: {
          light: '#f9fafb', // Fondo claro
          dark: '#1f2937',  // Fondo oscuro
        },
        accent: {
          light: '#10b981', // Verde para estados positivos (claro)
          dark: '#059669',  // Verde para estados positivos (oscuro)
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Fuente moderna
      },
    },
  },
  plugins: [],
}