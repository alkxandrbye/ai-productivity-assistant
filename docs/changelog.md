# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/).

## [1.0.0] - 2025-11-02

### ✨ Añadido

- **Estructura inicial del proyecto**
  - Configuración de React + TypeScript + Vite
  - Configuración de TailwindCSS con paleta de colores personalizada
  - Estructura de carpetas organizada y escalable

- **Componentes UI Base**
  - `Button`: Botón reutilizable con variantes y animaciones
  - `Card`: Tarjeta con bordes redondeados y sombras
  - `Modal`: Modal con overlay y animaciones
  - `Loader`: Indicador de carga animado

- **Componentes de Layout**
  - `Navbar`: Barra de navegación superior fija con enlaces
  - `Footer`: Pie de página minimalista

- **Componentes de Feedback**
  - `FeedbackCard`: Muestra retroalimentación y puntuación con animaciones

- **Páginas Principales**
  - `Home`: Página de inicio con bienvenida y características
  - `Practice`: Interfaz principal para practicar entrevistas técnicas
  - `History`: Vista de historial completo de evaluaciones
  - `About`: Información del proyecto y tecnologías utilizadas

- **Módulo de IA**
  - `evaluateResponse.ts`: Evaluación de respuestas usando Transformers.js
  - Modelo: `Xenova/distilbert-base-uncased-finetuned-sst-2-english`
  - Sistema de puntuación (1-5) basado en keywords y análisis de sentimiento
  - Generación automática de retroalimentación textual

- **Banco de Preguntas**
  - `questionsData.ts`: 8 preguntas técnicas iniciales
  - Keywords esperadas por pregunta
  - Categorización (JavaScript, React, Bases de Datos, etc.)
  - Niveles de dificultad

- **Sistema de Almacenamiento**
  - `storage.ts`: Gestión de LocalStorage
  - Guardado de evaluaciones con timestamp
  - Historial completo con estadísticas

- **Hooks Personalizados**
  - `useEvaluation`: Hook para manejo de evaluaciones
  - `useHistory`: Hook para gestión de historial

- **Tipos TypeScript**
  - Definiciones completas para evaluaciones, preguntas, usuario y API
  - Preparado para integración futura con backend

- **Utilidades**
  - `api.ts`: Funciones preparadas para futuras llamadas a backend
  - `errors.ts`: Manejo centralizado de errores

- **Sistema de Estilos**
  - Paleta de colores centralizada
  - Variables CSS personalizadas
  - Diseño responsive y moderno
  - Scrollbar personalizado

- **Documentación Completa**
  - `architecture.md`: Estructura y arquitectura del proyecto
  - `design-guide.md`: Guía de diseño y estilos
  - `setup.md`: Instrucciones de instalación
  - `changelog.md`: Este archivo

- **Enrutamiento**
  - React Router configurado
  - Navegación entre páginas
  - Rutas: `/`, `/practice`, `/history`, `/about`

### 🔄 Preparado para Futuro

- Estructura de carpetas preparada para backend
- Tipos TypeScript para APIs
- Funciones de sincronización (mock)
- Variables de entorno configuradas

### 🎨 Diseño

- Paleta de colores específica implementada
- Tipografía: Inter y Poppins
- Animaciones con Framer Motion
- Diseño responsive mobile-first
- Modo oscuro (preparado para modo claro)

---

## [Unreleased]

### Planificado

- [ ] Integración con backend
- [ ] Sistema de autenticación
- [ ] Sincronización de historial entre dispositivos
- [ ] Ranking global de usuarios
- [ ] Más categorías de preguntas (Node.js, Python, etc.)
- [ ] Exportación de resultados a PDF
- [ ] Modo claro/oscuro toggle
- [ ] Preguntas personalizadas por usuario
- [ ] Modo cronometrado de práctica
- [ ] Estadísticas avanzadas y gráficos

---

## Tipos de Cambios

- **✨ Añadido**: Nueva funcionalidad
- **🔄 Cambiado**: Cambios en funcionalidad existente
- **🗑️ Deprecado**: Funcionalidad que será removida
- **❌ Removido**: Funcionalidad removida
- **🐛 Corregido**: Corrección de bugs
- **🔒 Seguridad**: Vulnerabilidades corregidas

