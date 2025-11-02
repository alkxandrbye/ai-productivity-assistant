/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Paleta de colores específica del proyecto
        'bg-main': '#0F172A',        // Azul oscuro elegante
        'primary': '#3B82F6',        // Azul brillante
        'secondary': '#06B6D4',      // Cian suave
        'accent-correct': '#10B981',  // Verde para correcto
        'accent-error': '#EF4444',    // Rojo para error
        'text-main': '#F8FAFC',      // Blanco azulado
        'text-secondary': '#94A3B8', // Gris azulado
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}

