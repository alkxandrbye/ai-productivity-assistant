# Arquitectura del Proyecto

**Proyecto:** Tutor de Entrevistas IA  
**Autor:** Erik Buitron  
**Fecha:** 2025-11-02  
**Versión:** 1.0.0

## 📋 Visión General

Tutor de Entrevistas IA es una aplicación web frontend desarrollada con React + TypeScript, que utiliza Transformers.js para ejecutar modelos de IA localmente en el navegador. El proyecto está diseñado para ser escalable y preparado para futuras integraciones con backend.

## 🏗️ Estructura de Carpetas

```
tutor-entrevistas-ia/
│
├── src/
│   ├── assets/              # Imágenes, íconos, fuentes
│   │
│   ├── components/          # Componentes reutilizables
│   │   ├── ui/             # Componentes UI base (Button, Card, Modal, Loader)
│   │   ├── layout/         # Componentes de layout (Navbar, Footer)
│   │   └── feedback/       # Componentes de retroalimentación (FeedbackCard)
│   │
│   ├── pages/              # Páginas principales
│   │   ├── Home.tsx        # Página de inicio
│   │   ├── Practice.tsx    # Página de práctica
│   │   ├── History.tsx     # Página de historial
│   │   └── About.tsx       # Página acerca de
│   │
│   ├── ia/                 # Lógica de IA local
│   │   └── evaluateResponse.ts  # Evaluación de respuestas con Transformers.js
│   │
│   ├── data/               # Datos estáticos
│   │   └── questionsData.ts     # Banco de preguntas y keywords
│   │
│   ├── types/              # Definiciones TypeScript
│   │   ├── evaluation.types.ts
│   │   ├── question.types.ts
│   │   ├── user.types.ts
│   │   └── api.types.ts    # Preparado para backend
│   │
│   ├── utils/              # Utilidades
│   │   ├── storage.ts      # Gestión de LocalStorage
│   │   ├── api.ts          # Funciones preparadas para backend
│   │   └── errors.ts       # Manejo de errores
│   │
│   ├── hooks/              # Custom hooks React
│   │   ├── useEvaluation.ts
│   │   └── useHistory.ts
│   │
│   ├── services/           # Servicios (preparado para backend)
│   │   ├── auth.service.ts
│   │   └── sync.service.ts
│   │
│   ├── styles/             # Estilos
│   │   ├── globals.css     # Tailwind + variables CSS
│   │   └── theme.ts        # Paleta de colores centralizada
│   │
│   ├── App.tsx             # Componente raíz con routing
│   ├── main.tsx            # Punto de entrada
│   └── index.css           # Importa estilos globales
│
├── docs/                   # Documentación
│   ├── architecture.md     # Este archivo
│   ├── design-guide.md
│   ├── changelog.md
│   └── setup.md
│
├── public/                 # Archivos públicos
├── .env.example            # Variables de entorno (preparado para backend)
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 🔄 Flujo de Datos

### Evaluación de Respuestas

1. **Usuario escribe respuesta** → `Practice.tsx`
2. **Hook `useEvaluation`** → Llama a `evaluateResponse()`
3. **`evaluateResponse.ts`**:
   - Compara keywords
   - Carga modelo Transformers.js
   - Analiza sentimiento
   - Calcula puntuación (1-5)
   - Genera retroalimentación
4. **Resultado guardado** → `storage.ts` (LocalStorage)
5. **UI actualizada** → `FeedbackCard.tsx`

### Almacenamiento

- **LocalStorage**: Historial de evaluaciones, configuración
- **Futuro**: Sincronización con backend mediante `api.ts`

## 🧩 Componentes Principales

### Pages

- **Home**: Landing page con información y características
- **Practice**: Interfaz principal de práctica con evaluación
- **History**: Vista de historial completo de evaluaciones
- **About**: Información del proyecto y tecnologías

### Components

#### UI Base
- **Button**: Botón reutilizable con variantes y animaciones
- **Card**: Tarjeta con bordes redondeados y sombras
- **Modal**: Modal con overlay y animaciones
- **Loader**: Indicador de carga animado

#### Layout
- **Navbar**: Barra de navegación superior fija
- **Footer**: Pie de página minimalista

#### Feedback
- **FeedbackCard**: Muestra retroalimentación y puntuación

## 🤖 Módulo de IA

### `evaluateResponse.ts`

**Modelo usado**: `Xenova/distilbert-base-uncased-finetuned-sst-2-english`

**Proceso de evaluación**:
1. Comparación de keywords (70% peso)
2. Análisis de sentimiento con IA (30% peso)
3. Cálculo de puntuación final (1-5)
4. Generación de retroalimentación textual

**Optimizaciones**:
- Cache del modelo para evitar recargas
- Pre-carga del modelo en background
- Fallback a evaluación simple si falla IA

## 📦 Estado y Persistencia

### Estado Local (React)
- `useState` para estado de componentes
- `useEvaluation` hook para gestión de evaluaciones
- `useHistory` hook para historial

### Persistencia (LocalStorage)
- Clave: `tutor-entrevistas-history`
- Formato: JSON con `UserHistory` interface

## 🔮 Preparación para Backend

El proyecto está estructurado para futuras integraciones:

- **`utils/api.ts`**: Funciones preparadas para llamadas HTTP
- **`types/api.types.ts`**: Tipos para requests/responses
- **`services/`**: Servicios para autenticación y sincronización
- **`.env.example`**: Variables de entorno para API URLs

## 🎨 Sistema de Estilos

- **TailwindCSS**: Framework de utilidades
- **Variables CSS**: Paleta de colores centralizada
- **Modo oscuro/claro**: Preparado (actualmente solo oscuro)
- **Responsive**: Mobile-first approach

## 📝 Convenciones

- **Nomenclatura**: PascalCase para componentes, camelCase para funciones
- **Tipos**: Todos los componentes y funciones tipados con TypeScript
- **Documentación**: JSDoc en todas las funciones principales
- **Commits**: Mensajes descriptivos (feat, fix, docs, etc.)

## 🚀 Próximas Mejoras

1. **Backend Integration**: Login, sincronización de historial
2. **Ranking**: Sistema de puntuación global
3. **Temas**: Más categorías de preguntas (React, Node.js, etc.)
4. **Exportación**: Exportar resultados a PDF
5. **Modo Claro**: Implementar toggle de tema

