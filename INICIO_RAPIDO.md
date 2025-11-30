# 🚀 CÓMO INICIAR LA APP - GUÍA RÁPIDA

## 📌 EN REPLIT (MÁS FÁCIL)

### **1️⃣ El servidor ya está configurado automáticamente**

La aplicación **ya tiene un "Start application" workflow** que ejecuta automáticamente `npm run dev`.

**Solo necesitas:**
1. ✅ Hacer clic en el botón **"Run"** (▶️) en Replit
2. ✅ Esperar a que compile (1-2 minutos)
3. ✅ Ver la aplicación en la ventana de vista previa

---

## 💻 EN TU MÁQUINA LOCAL (VS Code)

### **Prerequisitos:**
- Node.js instalado (v18+)
- npm instalado
- Git (opcional)

### **Pasos:**

#### **1️⃣ Descargar el proyecto**
```bash
# Si tienes el link de descarga
# O clona desde git si tienes el repositorio
```

#### **2️⃣ Entrar a la carpeta del proyecto**
```bash
cd cosmic-voyager
```

#### **3️⃣ Instalar dependencias**
```bash
npm install
```
**¿Qué hace?** Descarga todos los paquetes necesarios en `node_modules/`

#### **4️⃣ Crear archivo `.env.local`**
Copia el contenido de `.env` y crea un archivo llamado `.env.local`:

```bash
# .env.local (crear en la raíz del proyecto)
NEXT_PUBLIC_NASA_API_KEY=hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI
NEXT_PUBLIC_API_URL=http://localhost:3000
```

#### **5️⃣ Ejecutar en modo desarrollo**
```bash
npm run dev
```

**¿Qué ves?**
```
> next dev

  ▲ Next.js 14.x
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 1234ms
```

#### **6️⃣ Abrir en el navegador**
```
http://localhost:3000
```

---

## 📊 COMANDOS DISPONIBLES

```bash
# Desarrollo (incluye auto-reload)
npm run dev

# Compilar para producción
npm run build

# Ejecutar versión producción
npm start

# Verificar código (linter)
npm run lint
```

---

## ✅ VERIFICAR QUE FUNCIONA

Cuando inicies la app, deberías ver:

1. **Pantalla de Login/Register** (si no estás logueado)
2. **Dashboard "Control de Misión"** (después de loguearte)
3. **Barra lateral con 4 opciones:**
   - Control de Misión
   - Galería Espacial
   - Sistema Solar
   - Mi Perfil

---

## 🐛 PROBLEMAS COMUNES

### **Error: "Cannot find module"**
```bash
# Solución: Reinstala dependencias
rm -rf node_modules
npm install
```

### **Puerto 3000 ya está en uso**
```bash
# Solución: Next.js usa el siguiente puerto disponible automáticamente
# O especifica otro puerto:
npm run dev -- -p 3001
```

### **Variables de entorno no funcionan**
```bash
# Verifica que .env.local existe en la raíz
# Y reinicia el servidor (Ctrl+C y npm run dev)
```

### **Las imágenes no cargan**
```bash
# Verifica tu conexión a internet
# Algunos navegadores pueden bloquear imágenes externas
# Abre la consola del navegador (F12) para ver errores
```

---

## 📱 ACCESO

### **En Replit:**
```
https://tuproyecto.replit.dev
```

### **En Local:**
```
http://localhost:3000
```

---

## 🎯 CREDENCIALES DE PRUEBA

Puedes crear una cuenta nueva o probar con:
- **Usuario:** `explorer`
- **Email:** `explorer@nasa.gov`
- **Contraseña:** `123456`

(La autenticación es visual sin base de datos, así que cualquier contraseña que escribas funciona)

---

## 📋 CHECKLIST DE INICIO

- [ ] Dependencias instaladas (`npm install`)
- [ ] Archivo `.env.local` creado
- [ ] Servidor iniciado (`npm run dev`)
- [ ] Puedo ver http://localhost:3000
- [ ] Puedo hacer login/register
- [ ] Puedo navegar por las páginas
- [ ] Las imágenes cargan correctamente

---

## 🎬 RESUMEN SUPER RÁPIDO

```bash
# Copia y pega esto:
cd cosmic-voyager
npm install
npm run dev

# Luego abre en el navegador:
# http://localhost:3000
```

¡Y listo! 🚀

---

## ❓ ¿NECESITAS AYUDA?

- Revisa la consola del navegador (F12) para errores
- Revisa la terminal de comandos para errores de npm
- Lee `DOCUMENTACION.md` para más detalles sobre el proyecto
- Lee `ESTRUCTURA_PROYECTO.md` para entender las carpetas

¡Disfruta explorando el cosmos! 🌌✨
