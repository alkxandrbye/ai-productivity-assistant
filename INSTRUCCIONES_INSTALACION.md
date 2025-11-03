# 🔧 Instrucciones para Instalar y Ejecutar el Proyecto

## ⚠️ Problema Identificado

Estás ejecutando desde **Windows PowerShell** sobre una ruta UNC de WSL (`\\wsl.localhost\...`), lo cual causa problemas con npm y Node.js porque no pueden trabajar correctamente con rutas UNC.

## ✅ Solución: Ejecutar desde WSL

### Opción 1: Terminal de WSL (Recomendado)

1. **Abre una terminal de WSL** (Ubuntu 22.04)
   - Puedes usar: `wsl` desde PowerShell
   - O abrir "Ubuntu" desde el menú de Windows

2. **Navega al directorio del proyecto:**
```bash
cd ~/Personal-Proyects/ai-productivity-assistant
```

3. **Instala las dependencias:**
```bash
npm install
```

4. **Ejecuta el proyecto:**
```bash
npm run dev
```

### Opción 2: Desde PowerShell (usando wsl)

```powershell
# Ejecutar WSL y cambiar al directorio
wsl -d Ubuntu-22.04 bash -c "cd ~/Personal-Proyects/ai-productivity-assistant && npm install"

# Para ejecutar el servidor
wsl -d Ubuntu-22.04 bash -c "cd ~/Personal-Proyects/ai-productivity-assistant && npm run dev"
```

### Opción 3: Usar el script de instalación

Si estás dentro de WSL:

```bash
cd ~/Personal-Proyects/ai-productivity-assistant
chmod +x install.sh
./install.sh
```

## 📝 Verificar que funciona

Una vez instaladas las dependencias correctamente, deberías ver:

```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

## 🔍 Si aún hay problemas

1. **Verifica que Node.js esté instalado en WSL:**
```bash
node --version
npm --version
```

2. **Si no está instalado en WSL:**
```bash
# Instalar Node.js en WSL
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Limpia cache si es necesario:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 💡 Recomendación

Para evitar estos problemas en el futuro, **siempre ejecuta comandos npm/node desde dentro de WSL**, no desde Windows sobre rutas UNC.

