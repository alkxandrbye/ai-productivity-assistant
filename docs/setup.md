# Guía de Instalación y Configuración

**Proyecto:** Tutor de Entrevistas IA  
**Autor:** Erik Buitron  
**Fecha:** 2025-11-02  
**Versión:** 1.0.0

## 📋 Requisitos Previos

- **Node.js**: v18 o superior
- **npm**: v9 o superior (o yarn/pnpm)
- **Navegador moderno**: Chrome, Firefox, Edge, Safari (últimas versiones)

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd tutor-entrevistas-ia
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno (opcional)

Copia `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita `.env` si necesitas configurar URLs de API (para futuro backend):

```env
VITE_API_URL=http://localhost:3000/api
```

### 4. Iniciar servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏗️ Construcción para Producción

### Build

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

### Preview del build

```bash
npm run preview
```

## 📦 Dependencias Principales

### Producción

- **react** (^19.1.1): Framework UI
- **react-dom** (^19.1.1): Renderizado React
- **react-router-dom** (^6.28.0): Enrutamiento
- **@xenova/transformers** (^2.17.2): Modelos de IA locales
- **framer-motion** (^11.11.17): Animaciones
- **lucide-react** (^0.446.0): Iconos

### Desarrollo

- **vite** (^7.1.7): Build tool
- **typescript** (~5.9.3): Tipado estático
- **tailwindcss** (^3.4.13): Framework CSS
- **autoprefixer** (^10.4.20): Compatibilidad CSS
- **postcss** (^8.4.47): Procesamiento CSS

## ⚙️ Configuración de Vite

El proyecto usa Vite con las siguientes configuraciones:

- **Plugin React**: Habilitado
- **TypeScript**: Configurado con strict mode
- **HMR**: Hot Module Replacement activado

## 🎨 Configuración de TailwindCSS

Tailwind está configurado en `tailwind.config.js` con:

- **Colores personalizados**: Paleta del proyecto
- **Fuentes**: Inter y Poppins
- **Dark mode**: `class` strategy
- **Content**: Archivos `.tsx`, `.ts`, `.jsx`, `.js`

## 🤖 Modelo de IA

El proyecto usa el modelo:
- **`Xenova/distilbert-base-uncased-finetuned-sst-2-english`**

Este modelo se descarga automáticamente la primera vez que se ejecuta la evaluación. Se guarda en cache del navegador para futuras cargas.

### Notas sobre el modelo

- **Tamaño**: ~67MB (se descarga automáticamente)
- **Primera carga**: Puede tardar 10-30 segundos
- **Cargas siguientes**: Instantáneo (cache del navegador)
- **Offline**: Funciona sin conexión después de la primera descarga

## 🗄️ Almacenamiento Local

El proyecto usa **LocalStorage** para guardar:

- **Historial de evaluaciones**: `tutor-entrevistas-history`
- **Configuración**: `tutor-entrevistas-settings`

### Límites

- **LocalStorage**: ~5-10MB dependiendo del navegador
- **Índice**: Se recomienda limpiar historial periódicamente si es muy extenso

## 🔧 Solución de Problemas

### Error: "Cannot find module '@xenova/transformers'"

```bash
npm install @xenova/transformers
```

### Error: "Module not found" en imports

Verifica que todos los archivos estén en la estructura correcta y que los paths en imports sean correctos.

### El modelo no carga

- Verifica conexión a internet (primera carga)
- Revisa la consola del navegador para errores
- Intenta recargar la página

### Problemas con TailwindCSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## 📝 Scripts Disponibles

```json
{
  "dev": "vite",              // Servidor de desarrollo
  "build": "tsc -b && vite build",  // Build para producción
  "lint": "eslint .",        // Linter
  "preview": "vite preview"   // Preview del build
}
```

## 🌐 Compatibilidad de Navegadores

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+
- ❌ Internet Explorer (no compatible)

## 📚 Recursos Adicionales

- **Documentación React**: https://react.dev
- **Documentación Vite**: https://vite.dev
- **Documentación TailwindCSS**: https://tailwindcss.com
- **Transformers.js**: https://huggingface.co/docs/transformers.js

## 🆘 Soporte

Si encuentras problemas:

1. Revisa la consola del navegador (F12)
2. Verifica que todas las dependencias estén instaladas
3. Consulta la documentación en `docs/`
4. Abre un issue en el repositorio

