#!/bin/bash

# Script para subir el proyecto a GitHub
# Autor: Erik Buitron
# Fecha: 2025-01-11

echo "🚀 Configurando conexión con GitHub..."
echo ""

# Colores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar que estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: No se encontró package.json. Asegúrate de estar en el directorio del proyecto."
    exit 1
fi

# Verificar si Git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Error: Git no está instalado. Por favor instálalo primero."
    exit 1
fi

echo "✅ Git está instalado"
echo ""

# Verificar estado de Git
echo "📊 Estado actual del repositorio:"
git status --short | head -10
echo ""

# Verificar remote
echo "🔗 Verificando configuración del remote..."
REMOTE_URL=$(git remote get-url origin 2>/dev/null)
if [ -z "$REMOTE_URL" ]; then
    echo "⚠️  No hay remote configurado. Configurando..."
    git remote add origin https://github.com/alkxandrbye/ai-productivity-assistant.git
    echo "✅ Remote configurado: https://github.com/alkxandrbye/ai-productivity-assistant.git"
else
    echo "✅ Remote ya configurado: $REMOTE_URL"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📝 INSTRUCCIONES PARA AUTENTICACIÓN"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Para subir tu código a GitHub necesitas autenticarte."
echo ""
echo "${YELLOW}OPCIÓN 1: Token de Acceso Personal (Recomendado)${NC}"
echo ""
echo "1. Ve a: https://github.com/settings/tokens"
echo "2. Click en 'Generate new token (classic)'"
echo "3. Dale un nombre (ej: 'ai-productivity-assistant')"
echo "4. Selecciona el scope 'repo' (marca la casilla)"
echo "5. Click en 'Generate token'"
echo "6. ${GREEN}COPIA EL TOKEN${NC} (solo se muestra una vez)"
echo ""
echo "Luego ejecuta:"
echo "${GREEN}git push -u origin master${NC}"
echo ""
echo "Cuando pida:"
echo "  Username: ${YELLOW}alkxandrbye${NC}"
echo "  Password: ${YELLOW}PEGA EL TOKEN AQUÍ${NC} (NO tu contraseña de GitHub)"
echo ""
echo "${YELLOW}OPCIÓN 2: GitHub CLI${NC}"
echo ""
echo "Si tienes GitHub CLI instalado:"
echo "  ${GREEN}gh auth login${NC}"
echo "  Luego: ${GREEN}git push -u origin master${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Verificar si hay cambios sin commitear
if [ -n "$(git status --porcelain)" ]; then
    echo "⚠️  Hay cambios sin commitear."
    read -p "¿Quieres hacer commit de todos los cambios? (s/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Ss]$ ]]; then
        echo "📦 Haciendo commit de todos los cambios..."
        git add .
        git commit -m "feat: actualizar proyecto con mejoras en evaluación de respuestas

- Mejora en lógica de evaluación (80% keywords + 20% longitud)
- Sistema robusto de manejo de errores con Transformers.js
- Retroalimentación más específica y detallada
- Optimizaciones en UI y experiencia de usuario"
        echo "✅ Commit realizado"
    fi
else
    echo "✅ No hay cambios sin commitear"
fi

echo ""
echo "📤 Para hacer push, ejecuta:"
echo "${GREEN}git push -u origin master${NC}"
echo ""
echo "Si la rama en GitHub se llama 'main' en lugar de 'master', usa:"
echo "${GREEN}git push -u origin master:main${NC}"
echo ""

