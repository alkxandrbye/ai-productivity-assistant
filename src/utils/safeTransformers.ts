/**
 * Módulo: safeTransformers.ts
 * Descripción: Cargador seguro de Transformers.js que maneja errores de inicialización
 * Autor: Erik Buitron
 * Fecha: 2025-11-02
 */

// Cache del módulo para evitar recargas
let transformersModule: any = null;
let loadPromise: Promise<any> | null = null;

/**
 * Carga Transformers.js de forma segura manejando errores de ONNX Runtime
 * NO intenta configurar backends manualmente - deja que Transformers.js lo maneje
 */
export async function loadTransformersSafely() {
  // Si ya está cargado, retornarlo
  if (transformersModule) {
    return transformersModule;
  }

  // Si ya hay una carga en progreso, esperarla
  if (loadPromise) {
    return loadPromise;
  }

  // Crear una nueva promesa de carga
  loadPromise = (async () => {
    try {
      console.log('🔄 Importando @xenova/transformers...');
      
      // Importar el módulo con timeout
      const module = await Promise.race([
        import('@xenova/transformers'),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Timeout')), 15000)
        ),
      ]) as any;

      // Verificar que tenga las funciones necesarias
      if (!module || !module.pipeline || !module.env) {
        throw new Error('Módulo incompleto');
      }

      // Configurar env básico ANTES de cualquier otra operación
      // Esto debe hacerse inmediatamente después del import
      try {
        // Configurar usando las opciones correctas de Transformers.js v2.x
        module.env.allowLocalModels = false;
        module.env.useBrowserCache = true;
        module.env.useCustomCache = false;
        
        // Configurar el directorio de caché para evitar problemas
        if (typeof module.env.setCacheDir === 'function') {
          module.env.setCacheDir('./node_modules/.cache/huggingface');
        }
        
        console.log('📝 Configuración de env aplicada');
      } catch (envError: any) {
        // Si falla la configuración de env, continuar de todas formas
        console.warn('⚠️ No se pudo configurar env completamente:', envError?.message || envError);
      }

      // Esperar más tiempo para que ONNX Runtime se inicialice completamente
      // ONNX Runtime puede necesitar tiempo extra en algunos navegadores
      await new Promise(resolve => setTimeout(resolve, 1000));

      transformersModule = module;
      console.log('✅ Transformers.js cargado exitosamente');
      return module;
      
    } catch (error: any) {
      const errorMsg = error?.message || String(error);
      
      // Capturar específicamente el error de registerBackend
      if (errorMsg.includes('registerBackend') || 
          errorMsg.includes('Cannot read properties of undefined')) {
        console.warn('⚠️ ONNX Runtime no está disponible - el modelo de IA no funcionará');
        console.warn('ℹ️ La aplicación usará evaluación por keywords como fallback');
      } else {
        console.error('❌ Error cargando Transformers.js:', errorMsg);
      }
      
      transformersModule = null;
      loadPromise = null;
      return null;
    }
  })();

  return loadPromise;
}

/**
 * Verifica si Transformers.js está disponible
 */
export function isTransformersAvailable(): boolean {
  return transformersModule !== null;
}

/**
 * Resetea el estado del cargador (útil para testing o reintentos)
 */
export function resetTransformersLoader() {
  transformersModule = null;
  loadPromise = null;
}

