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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
