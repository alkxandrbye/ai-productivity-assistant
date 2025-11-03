/**
 * Módulo: modelLoader.ts
 * Descripción: Cargador alternativo del modelo que evita problemas de inicialización
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

/**
 * Carga Transformers.js de forma completamente aislada
 * para evitar conflictos con el bundler de Vite
 */
export async function loadTransformersModule() {
  try {
    // Forzar recarga del módulo si es necesario
    const module = await import(
      /* @vite-ignore */
      '@xenova/transformers'
    );
    
    return {
      pipeline: module.pipeline,
      env: module.env,
    };
  } catch (error) {
    console.error('Error cargando módulo Transformers.js:', error);
    throw error;
  }
}

/**
 * Verifica si Transformers.js está disponible
 */
export async function isTransformersAvailable(): Promise<boolean> {
  try {
    const module = await import('@xenova/transformers');
    return typeof module.pipeline === 'function' && typeof module.env === 'object' && module.env !== null;
  } catch {
    return false;
  }
}

