/**
 * Módulo: theme.ts
 * Descripción: Paleta de colores centralizada del proyecto
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

export const colors = {
  bgMain: '#0F172A',        // Azul oscuro elegante, base neutra
  primary: '#3B82F6',       // Azul brillante, tono de confianza
  secondary: '#06B6D4',     // Cian suave para detalles
  accentCorrect: '#10B981', // Verde para respuestas correctas
  accentError: '#EF4444',   // Rojo suave para errores
  textMain: '#F8FAFC',      // Blanco azulado, buena legibilidad
  textSecondary: '#94A3B8', // Gris azulado para subtítulos
} as const;

export const fonts = {
  sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
} as const;

export const borderRadius = {
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
} as const;

