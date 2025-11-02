# Tutor de Entrevistas IA

**Una aplicación web inteligente y gratuita para practicar entrevistas técnicas con retroalimentación automática generada por IA.**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-Open%20Source-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![React](https://img.shields.io/badge/React-19.1-blue)

## 🎯 Objetivo

Tutor de Entrevistas IA es una aplicación web diseñada para ayudar a desarrolladores a practicar entrevistas técnicas. Utiliza **Transformers.js** para ejecutar modelos de IA localmente en el navegador, proporcionando retroalimentación automática sin necesidad de APIs pagas o conexión a servidores externos.

## ✨ Características

- 🤖 **IA Local**: Evaluación con modelos ejecutándose directamente en tu navegador
- ⚡ **Instantáneo**: Retroalimentación inmediata sobre tus respuestas
- 📊 **Historial**: Guarda todas tus prácticas y puntuaciones localmente
- 🆓 **100% Gratuito**: Sin necesidad de registro ni APIs pagas
- 🌐 **Offline**: Funciona completamente sin conexión después de la primera carga
- 🎨 **Diseño Moderno**: Interfaz elegante y responsiva
- 📝 **Documentación Completa**: Todo el proyecto está documentado

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js v18 o superior
- npm v9 o superior

### Instalación

1. Clona el repositorio:
```bash
git clone <repository-url>
cd tutor-entrevistas-ia
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre `http://localhost:5173` en tu navegador

Para más detalles, consulta la [Guía de Instalación](docs/setup.md).

## 🛠️ Tecnologías

- **React 19** + **TypeScript**: Framework y tipado estático
- **Vite**: Build tool rápido
- **TailwindCSS**: Estilos y diseño responsivo
- **Transformers.js**: Ejecución de modelos de IA en el navegador
- **Framer Motion**: Animaciones suaves
- **Lucide React**: Iconos modernos
- **React Router**: Enrutamiento

## 📁 Estructura del Proyecto

```
tutor-entrevistas-ia/
├── src/
│   ├── components/      # Componentes reutilizables
│   ├── pages/          # Páginas principales
│   ├── ia/             # Lógica de IA
│   ├── data/            # Banco de preguntas
│   ├── types/           # Tipos TypeScript
│   ├── utils/           # Utilidades
│   └── hooks/           # Custom hooks
├── docs/                # Documentación
└── public/              # Archivos públicos
```

Para más detalles, consulta la [Arquitectura](docs/architecture.md).

## 🎨 Diseño

El proyecto utiliza una paleta de colores moderna y elegante:

- **Fondo principal**: Azul oscuro (#0F172A)
- **Color primario**: Azul brillante (#3B82F6)
- **Color secundario**: Cian (#06B6D4)
- **Acentos**: Verde (#10B981) para correcto, Rojo (#EF4444) para errores

Para más detalles, consulta la [Guía de Diseño](docs/design-guide.md).

## 📚 Documentación

- [Arquitectura](docs/architecture.md) - Estructura y diseño del proyecto
- [Guía de Diseño](docs/design-guide.md) - Paleta de colores y principios UI/UX
- [Guía de Instalación](docs/setup.md) - Instrucciones de setup
- [Changelog](docs/changelog.md) - Registro de cambios

## 🔮 Futuras Mejoras

- [ ] Integración con backend para sincronización
- [ ] Sistema de autenticación y ranking global
- [ ] Más categorías de preguntas (Node.js, Python, etc.)
- [ ] Exportación de resultados a PDF
- [ ] Modo claro/oscuro toggle
- [ ] Estadísticas avanzadas y gráficos

## 👤 Autor

**Erik Buitron**

- GitHub: [@tu-usuario](https://github.com)
- Email: [tu-email](mailto:tu-email)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia Open Source.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🙏 Agradecimientos

- [Transformers.js](https://huggingface.co/docs/transformers.js) por hacer posible la IA local
- [Xenova](https://github.com/xenova) por los modelos optimizados
- La comunidad de React y TypeScript

---

⭐ Si este proyecto te resulta útil, considera darle una estrella en GitHub.
