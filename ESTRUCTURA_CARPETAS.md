# 🗂️ ESTRUCTURA DE CARPETAS - COSMIC VOYAGER

## 📌 CARPETAS NECESARIAS PARA FUNCIONAR

### **ESENCIAL - SIN ESTAS NO FUNCIONA:**

```
✅ app/                    # Rutas y páginas de Next.js
   ├── page.tsx           # Página principal (/)
   ├── layout.tsx         # Layout raíz
   ├── globals.css        # Estilos globales
   ├── auth/              # Rutas de autenticación
   ├── gallery/           # Página galería
   ├── solar-system/      # Página sistema solar
   └── profile/           # Página perfil

✅ components/             # Componentes React reutilizables
   ├── layout/
   │   └── app-layout.tsx
   └── ui/
       └── space-background.tsx

✅ lib/                    # Lógica compartida
   ├── auth-store.ts      # Zustand store autenticación
   ├── favorites-store.ts # Zustand store favoritos
   ├── nasa.ts            # Funciones API NASA
   └── utils.ts           # Utilidades

✅ public/                 # Archivos estáticos (favicon, etc.)

✅ node_modules/           # Dependencias (se genera con npm install)
```

### **IMPORTANTE - CONFIGURACIÓN:**

```
✅ package.json            # Dependencias y scripts
✅ package-lock.json       # Lock de dependencias
✅ tsconfig.json           # Configuración TypeScript
✅ next.config.js          # Configuración Next.js
✅ tailwind.config.js      # Configuración Tailwind
✅ postcss.config.js       # Configuración PostCSS
✅ .gitignore              # Qué archivos NO versionar
```

### **GENERADAS AUTOMÁTICAMENTE (no necesitas crear):**

```
⚠️ .next/                  # Build de Next.js (se regenera)
⚠️ .bun/ o .cache/         # Cache de instalación (se regenera)
```

---

## 📁 CARPETAS A ELIMINAR (NO USADAS)

```
❌ features/               # NO USADA
❌ hooks/                  # NO USADA
❌ services/               # NO USADA
❌ stores/                 # VIEJA (ahora usamos /lib)
❌ types/                  # NO USADA
```

---

## 🌐 VARIABLES DE ENTORNO

### **.env** (PLANTILLA PÚBLICA)
Documenta qué variables de entorno necesita el proyecto.

```bash
# .env
NEXT_PUBLIC_NASA_API_KEY=Tu_clave_aqui
```

### **.env.local** (PRIVADA - NO VERSIONAR)
Contiene los valores reales de las variables. **NO debe estar en git**.

```bash
# .env.local (crear en local, NO subir a git)
NEXT_PUBLIC_NASA_API_KEY=hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI
```

### **.npmrc**
Configuración de npm. Ejemplo:

```
# .npmrc
legacy-peer-deps=true
shamefully-hoist=true
```

**Funciona para:**
- Descargar paquetes correctamente
- Resolver conflictos de dependencias
- Configurar registros de npm

---

## 📦 attached_assets

Carpeta especial de **Replit** para almacenar archivos que subes manualmente.

**Funciona para:**
- Guardar imágenes, PDFs, videos que subes en Replit
- Referenciar archivos en el código con `@assets/nombre-archivo.png`
- No es de tu proyecto, sino del workspace de Replit

---

## 📋 ARCHIVOS DEL PROYECTO

### **Creado por el usuario:**
- `DOCUMENTACION.md` - Guía completa del proyecto (OPCIONAL, para documentación)
- `ESTRUCTURA_CARPETAS.md` - Este archivo

### **Esenciales:**
- Todas las carpetas y archivos listados en "ESENCIAL"

---

## 🚀 CÓMO EJECUTAR

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Crear `.env.local` con variables:**
   ```bash
   NEXT_PUBLIC_NASA_API_KEY=tu_clave_nasa
   ```

3. **Ejecutar desarrollo:**
   ```bash
   npm run dev
   ```

4. **Acceder:** http://localhost:3000

---

## 📝 RESUMEN

| Carpeta | Necesaria | Razón |
|---------|-----------|-------|
| `app/` | ✅ SÍ | Rutas de Next.js |
| `components/` | ✅ SÍ | UI components |
| `lib/` | ✅ SÍ | Lógica (stores, APIs) |
| `public/` | ✅ SÍ | Assets estáticos |
| `node_modules/` | ✅ SÍ | Dependencias |
| `features/` | ❌ NO | No usada |
| `hooks/` | ❌ NO | No usada |
| `services/` | ❌ NO | No usada |
| `stores/` | ❌ NO | Reemplazada por `/lib` |
| `types/` | ❌ NO | No usada |
| `attached_assets/` | ⚠️ OPTIONAL | Solo para assets que subes |

---

## 🔧 ARCHIVOS CONFIG

| Archivo | Función |
|---------|---------|
| `.env.local` | Variables PRIVADAS (NO versionar) |
| `.env` | PLANTILLA de variables públicas |
| `.npmrc` | Configuración de npm/descargas |
| `.gitignore` | Qué archivos NO subir a git |
| `next.config.js` | Configuración de Next.js |
| `tsconfig.json` | Configuración de TypeScript |
| `tailwind.config.js` | Configuración de Tailwind CSS |
| `postcss.config.js` | Configuración de PostCSS |
| `package.json` | Dependencias y scripts |

¡Listo! Tu proyecto está limpio y funcional. 🚀
