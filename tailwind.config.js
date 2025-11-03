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
        // Paleta de colores específica del proyecto (usando variables CSS para modo claro/oscuro)
        'bg-main': 'var(--color-bg-main)',
        'primary': 'var(--color-primary)',
        'secondary': 'var(--color-secondary)',
        'accent-correct': 'var(--color-accent-correct)',
        'accent-error': 'var(--color-accent-error)',
        'text-main': 'var(--color-text-main)',
        'text-secondary': 'var(--color-text-secondary)',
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

