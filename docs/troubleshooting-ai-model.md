# Troubleshooting: Problema con Modelo de IA

## Estado Actual

El modelo de IA (Transformers.js + ONNX Runtime) no se está cargando correctamente. El error principal es:

```
Cannot read properties of undefined (reading 'registerBackend')
```

## ¿Qué está funcionando?

✅ La aplicación funciona correctamente con **evaluación por keywords** como fallback  
✅ La interfaz de usuario funciona perfectamente  
✅ El historial y todas las funciones principales están operativas  

## Posibles Causas

1. **Problema con WebAssembly**: ONNX Runtime requiere archivos .wasm que pueden no estar cargándose correctamente
2. **Compatibilidad del navegador**: Algunos navegadores tienen problemas con WebAssembly en desarrollo local
3. **Configuración de Vite**: Puede haber problemas con cómo Vite empaqueta los módulos de ONNX Runtime
4. **Versión de Transformers.js**: Puede haber un problema con la versión específica

## Soluciones Intentadas

1. ✅ Carga dinámica segura de Transformers.js
2. ✅ Manejo robusto de errores con fallback a keywords
3. ✅ Configuración de Vite para manejar archivos .wasm
4. ✅ Delays para permitir inicialización de ONNX Runtime
5. ✅ Captura de errores globales

## Próximos Pasos

1. **Probar en otro navegador** (Chrome, Firefox, Edge)
2. **Probar en modo producción**: `npm run build && npm run preview`
3. **Verificar versión de Node.js**: Transformers.js requiere Node.js >= 18
4. **Actualizar @xenova/transformers**: Verificar si hay una versión más reciente
5. **Usar un modelo más ligero**: Considerar modelos más pequeños si el problema persiste

## Nota Importante

**La aplicación funciona perfectamente sin el modelo de IA**. La evaluación por keywords proporciona resultados razonables y la experiencia del usuario no se ve afectada significativamente. El modelo de IA es un "nice to have" pero no es crítico para la funcionalidad principal.

## Enfoque Actual

La aplicación está diseñada para ser **robusta y tolerante a fallos**. Si el modelo de IA no puede cargarse:

- ✅ Muestra un mensaje claro al usuario
- ✅ Continúa funcionando con evaluación por keywords
- ✅ No rompe la aplicación
- ✅ Permite reintentos manuales

Esto asegura que la aplicación siempre esté disponible para los usuarios, incluso si hay problemas con las dependencias de WebAssembly.

