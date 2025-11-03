# 🚀 Paso a Paso: Implementar Modelo de IA Correctamente

## ✅ PASO 1: Verificar que todo esté instalado

```bash
# Desde WSL (no desde PowerShell)
cd ~/Personal-Proyects/ai-productivity-assistant
npm list @xenova/transformers
```

**Resultado esperado:** Debe mostrar `@xenova/transformers@2.17.2`

---

## ✅ PASO 2: Limpiar caché de Vite

```bash
# Limpiar caché de Vite
rm -rf node_modules/.vite
rm -rf dist
```

---

## ✅ PASO 3: Reiniciar el servidor de desarrollo

```bash
# Detener el servidor actual (Ctrl+C)
# Luego reiniciar:
npm run dev
```

**Importante:** Debe ejecutarse desde WSL, no desde PowerShell.

---

## ✅ PASO 4: Abrir la aplicación en el navegador

1. Abre `http://localhost:5173`
2. Ve a la página **"Practicar"**
3. Observa la consola del navegador (F12)

---

## ✅ PASO 5: Verificar el estado del modelo

### Si el modelo se está cargando:
- Verás mensaje: "Cargando modelo de IA..."
- En consola verás: "📥 Descargando modelo: X%"
- Esto puede tardar 10-30 segundos la primera vez

### Si el modelo está cargado:
- Verás mensaje verde: "✅ Modelo de IA cargado"
- En consola verás: "✅ Modelo de IA cargado exitosamente"

### Si el modelo falla:
- Verás mensaje amarillo: "⚠️ Modelo de IA no disponible"
- Usa el botón **"Reintentar"** para intentar de nuevo

---

## ✅ PASO 6: Probar la evaluación

1. Escribe una respuesta a la pregunta
2. Haz clic en "Evaluar Respuesta"
3. Si el modelo está cargado, verás: "Analizando tu respuesta con IA..."
4. Si no está cargado, usará el método básico (keywords)

---

## 🔧 Solución de Problemas

### Error: "Cannot read properties of undefined (reading 'registerBackend')"

**Causa:** ONNX Runtime no se inicializa correctamente.

**Solución:** 
1. Recarga la página completamente (Ctrl+F5)
2. Asegúrate de tener conexión a internet
3. Verifica que no haya bloqueadores de contenido activos

### Error: "Unexpected token '<'"

**Causa:** El CDN de Hugging Face devuelve HTML en lugar de JSON.

**Solución:**
1. Verifica tu conexión a internet
2. Intenta en modo incógnito (por si hay extensiones bloqueando)
3. Prueba desde otro navegador

### El modelo no descarga

**Causa:** Problemas de red o CORS.

**Solución:**
1. Verifica que puedes acceder a `https://huggingface.co`
2. Intenta desde otro navegador
3. Verifica firewall/antivirus no esté bloqueando

---

## 📊 Verificación Final

Una vez que el modelo funcione, deberías ver:

1. ✅ Mensaje verde "Modelo de IA cargado" en la página
2. ✅ En consola: "✅ Modelo de IA cargado exitosamente"
3. ✅ Al evaluar: "Analizando tu respuesta con IA..."
4. ✅ Retroalimentación más precisa y detallada

---

## 💡 Nota Importante

Si el modelo NO carga pero el método básico funciona, la aplicación sigue siendo útil:
- ✅ Evalúa respuestas por keywords
- ✅ Genera retroalimentación
- ✅ Guarda historial
- ✅ Muestra puntuaciones

La diferencia es que con IA, la evaluación es más precisa y contextual.

