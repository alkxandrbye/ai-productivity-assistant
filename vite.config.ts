import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Excluir Transformers.js de la optimización de dependencias
  // Esto evita problemas con WebAssembly y Workers
  optimizeDeps: {
    exclude: ['@xenova/transformers'],
    // Incluir estas dependencias explícitamente para que Vite las procese correctamente
    include: [],
  },
  // Configurar Workers para ES modules
  worker: {
    format: 'es',
    plugins: () => [react()],
  },
  // Configuración de build
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: undefined,
        // Asegurar que los archivos .wasm se copien correctamente
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.wasm')) {
            return 'assets/[name][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
    // Configuración para archivos estáticos
    assetsInlineLimit: 0, // No inlinar archivos grandes (como .wasm)
  },
  // Configuración del servidor de desarrollo
  server: {
    fs: {
      strict: false,
    },
  },
  // Configuración para manejar assets
  assetsInclude: ['**/*.wasm'],
})
