// Script de inicialización temprana para Transformers.js
// Este script se carga ANTES de React para preparar el entorno
// NOTA: No intentamos inicializar Transformers.js aquí porque puede causar
//       errores de 'registerBackend'. La inicialización se hace de forma
//       segura en src/utils/safeTransformers.ts cuando se necesita.

(function() {
  'use strict';
  
  // Verificar que estamos en el navegador
  if (typeof window === 'undefined') return;
  
  // Solo marcar que la app está iniciando - no tocar Transformers.js aún
  window.__TRANSFORMERS_APP_READY__ = true;
  
  // Capturar errores globales de ONNX Runtime antes de que React los capture
  window.addEventListener('error', function(event) {
    if (event.message && (
      event.message.includes('registerBackend') ||
      event.message.includes('ort-web') ||
      event.filename?.includes('ort-web')
    )) {
      // Prevenir que el error se propague y rompa la app
      event.preventDefault();
      console.warn('⚠️ [Pre-init] Error de ONNX Runtime detectado - será manejado por la app');
      return true;
    }
    return false;
  }, true); // Usar capture phase para atraparlo temprano
})();

