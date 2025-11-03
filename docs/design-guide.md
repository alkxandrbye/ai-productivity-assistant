# Guía de Diseño

**Proyecto:** Tutor de Entrevistas IA  
**Autor:** Erik Buitron  
**Fecha:** 2025-11-02  
**Versión:** 1.0.0

## 🎨 Paleta de Colores

### Colores Principales

| Elemento | Color | Hex | Uso |
|----------|-------|-----|-----|
| Fondo principal | Azul oscuro elegante | `#0F172A` | Background base de la aplicación |
| Color primario | Azul brillante | `#3B82F6` | Botones principales, enlaces activos |
| Color secundario | Cian suave | `#06B6D4` | Detalles, botones secundarios |
| Acento correcto | Verde | `#10B981` | Respuestas correctas, feedback positivo |
| Acento error | Rojo suave | `#EF4444` | Errores, feedback negativo |
| Texto principal | Blanco azulado | `#F8FAFC` | Texto principal sobre fondo oscuro |
| Texto secundario | Gris azulado | `#94A3B8` | Subtítulos, descripciones |

### Variables CSS

Las variables están definidas en `src/styles/globals.css`:

```css
:root {
  --color-bg-main: #0F172A;
  --color-primary: #3B82F6;
  --color-secondary: #06B6D4;
  --color-accent-correct: #10B981;
  --color-accent-error: #EF4444;
  --color-text-main: #F8FAFC;
  --color-text-secondary: #94A3B8;
}
```

### Clases Tailwind Personalizadas

Configuradas en `tailwind.config.js`:

- `bg-bg-main`, `text-text-main`, etc.
- Uso directo: `bg-primary`, `text-secondary`

## 📐 Tipografía

### Familia de Fuentes

- **Primaria**: Inter (Google Fonts)
- **Secundaria**: Poppins (Google Fonts)
- **Fallback**: system-ui, sans-serif

```css
font-family: 'Inter', 'Poppins', system-ui, sans-serif;
```

### Tamaños

- **Títulos principales**: `text-4xl`, `text-5xl`, `text-6xl`
- **Títulos de sección**: `text-2xl`, `text-3xl`
- **Texto normal**: `text-base`
- **Texto pequeño**: `text-sm`, `text-xs`

## 🎭 Componentes UI

### Botones

**Variantes**:
- `primary`: Azul brillante (#3B82F6)
- `secondary`: Cian (#06B6D4)
- `outline`: Borde con fondo transparente
- `danger`: Rojo (#EF4444)

**Tamaños**:
- `sm`: `px-4 py-2 text-sm`
- `md`: `px-6 py-3 text-base` (default)
- `lg`: `px-8 py-4 text-lg`

### Cards

- **Background**: `bg-slate-800`
- **Border**: `border border-slate-700`
- **Border radius**: `rounded-2xl` (1.5rem)
- **Padding**: `p-6`
- **Shadow**: `shadow-lg`

### Inputs y Textareas

- **Background**: `bg-slate-900`
- **Border**: `border border-slate-700`
- **Focus**: `focus:ring-2 focus:ring-primary`
- **Border radius**: `rounded-xl`

## ✨ Animaciones

### Framer Motion

Todas las animaciones usan Framer Motion con transiciones suaves:

```typescript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.3 }}
```

### Transiciones CSS

- **Hover**: `transition-colors duration-200`
- **Scale**: `hover:scale-105` (botones)
- **Rotate**: Animaciones de iconos

## 📱 Responsive Design

### Breakpoints (Tailwind default)

- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

### Estrategia

- **Mobile-first**: Diseño base para móviles
- **Grid responsivo**: `grid md:grid-cols-3`
- **Navegación adaptativa**: Menú simplificado en móvil

## 🎯 Principios de Diseño

### Espaciado

- **Consistente**: Múltiplos de 4px (0.25rem)
- **Secciones**: `py-8`, `py-12`
- **Componentes**: `gap-4`, `gap-6`

### Bordes y Sombras

- **Bordes redondeados**: `rounded-xl` (cards), `rounded-lg` (botones)
- **Sombras suaves**: `shadow-lg`, `shadow-xl`
- **Bordes sutiles**: `border-slate-700`

### Contraste

- **Textos principales**: Alto contraste sobre fondo oscuro
- **Textos secundarios**: Contraste medio para jerarquía
- **Acentos**: Colores brillantes para llamar atención

## 🌓 Modo Oscuro/Claro (Preparado)

El sistema está preparado para modo claro aunque actualmente solo usa modo oscuro:

```css
.light {
  --color-bg-main: #F8FAFC;
  --color-text-main: #0F172A;
  /* ... */
}
```

## 📊 Iconografía

**Biblioteca**: Lucide React

- **Tamaños estándar**: 20px (small), 24px (medium), 32px (large)
- **Colores**: Usar clases de texto (`text-primary`, etc.)
- **Consistencia**: Mismo estilo en toda la app

## 🎨 Ejemplos de Uso

### Card con contenido

```tsx
<Card className="p-6">
  <h3 className="text-xl font-semibold text-text-main mb-2">Título</h3>
  <p className="text-text-secondary">Descripción</p>
</Card>
```

### Botón con icono

```tsx
<Button variant="primary" icon={Play} size="lg">
  Comenzar
</Button>
```

## 🔄 Mejoras Futuras

1. **Modo claro completo**: Implementar toggle
2. **Temas personalizados**: Permitir customización de colores
3. **Dark mode automático**: Detectar preferencias del sistema
4. **Animaciones avanzadas**: Más microinteracciones

