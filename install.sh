#!/bin/bash
# Script de instalación para ejecutar desde WSL

echo "📦 Instalando dependencias del proyecto..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencias instaladas correctamente"
    echo ""
    echo "🚀 Para ejecutar el proyecto, usa:"
    echo "   npm run dev"
else
    echo "❌ Error al instalar dependencias"
    exit 1
fi

