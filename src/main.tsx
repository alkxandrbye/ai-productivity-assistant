/**
 * Módulo: main.tsx
 * Descripción: Punto de entrada principal de la aplicación
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Capturar errores globales de ONNX Runtime para que no rompan la app
window.addEventListener('error', (event) => {
  if (event.message?.includes('registerBackend') || 
      event.message?.includes('ort-web') ||
      event.filename?.includes('ort-web')) {
    console.warn('⚠️ Error de ONNX Runtime detectado - El modelo de IA no estará disponible');
    console.warn('ℹ️ La aplicación seguirá funcionando con evaluación por keywords');
    // Prevenir que el error se propague
    event.preventDefault();
    return true;
  }
  return false;
});

// También capturar errores no capturados
window.addEventListener('unhandledrejection', (event) => {
  if (event.reason?.message?.includes('registerBackend') ||
      event.reason?.message?.includes('ort-web')) {
    console.warn('⚠️ Error de ONNX Runtime en Promise - El modelo de IA no estará disponible');
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

